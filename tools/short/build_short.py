import sys
from plan2 import *
try: from edits import *
except ImportError: pass
OUT=REPO/'short'
NUM={'0':10,'I':8,'II':8}
NB={'0':'Book 0','I':'Book I','II':'Book II','IV':'Book IV','V':'Book V','VI':'Book VI','VII':'Book VII','VIII':'Book VIII','III':'Book III'}
def items(s,cmd,na):
    out=[]
    for m in re.finditer(r'\\'+cmd+r'(?=\{)',s):
        j=m.end();a=[]
        for _ in range(na): 
            while s[j] in ' \n': j+=1
            x,j=arg(s,j); a.append(x)
        out.append((a,s[m.start():j]))
    return out
def fix(s,b): return s.replace('\\bookid',b)
def apply_edits(s,q,name):
    for o,n in EDITS.get(q+name,[]):
        if o.startswith('RE:'):
            s,c=re.subn(re.sub(' +',lambda _:r'\s+',o[3:]),n,s,count=1); DONE.add((q+name,o))
            if not c: print('NO MATCH',q+name,o[:150])
            continue
        # spaces may be line breaks; «X» is any reference with the text X
        names=re.findall('«([^»]*)»',o); G=[]
        rx=''
        for z in re.split('(«[^»]*»)',o):
            if z.startswith('«'): rx+=r'(\\xref\{[^}]*\}\{'+r'\s+'.join(map(re.escape,z[1:-1].split()))+r'\})'
            else: rx+=r'\s+'.join(re.escape(w) for w in re.split(r'\s+',z))
        M=list(re.finditer(rx,s)); assert len(M)==1,(q+name,len(M),o[:90]); m=M[0]
        r=dict(zip(names,m.groups()))
        new=re.sub('«([^»]*)»',lambda z:r.get(z.group(1)) or MK(z.group(1),q),n)
        s=s[:m.start()]+new+s[m.end():]; DONE.add((q+name,o))
    return s
DONE=set()
def MK(t,q):
    b=q.split('.')[0]; n=t.split()[-1]
    return r'\xref{%s-%s-%s}{%s}'%('sec' if 'ection' in t else 'ex' if 'xercise' in t else 'it',b,n,t)
def statements(t):
    o=[]
    for m in re.finditer(r'\\nexttarget\{[^}]*\}\s*\\statement(?=\{)',t):
        j=m.end();
        for _ in range(4): _,j=arg(t,j)
        o.append(t[m.start():j])
    return o
# ---- theory
USED=set();TH={};ORDER=[(b,k) for b in ALL for k in ALL[b]]
TITLE={}
for b,k in ORDER:
    q=f'{b}.{k}';p=path(b,k);s=apply_edits(p.read_text(),q,'')
    full={n:t for n,t in blocks(s)}
    keepn=[n for n,_ in kept_blocks(b,k)]
    out=[];stm=STMT.get(q,{})
    for n,t in blocks(s):
        nn=norm(n)
        if n in('exercisehead','hinthead'): continue
        if n=='takeaway' and q in TAKE: out.append((n,'\\takeaway{'+TAKE[q]+'}\n\n')); continue
        if n=='mistakes' and q in MDROP:
            for d in MDROP[q]:
                hit=0
                for m in reversed(list(re.finditer(r'\\mistake(?=\{)',t))):
                    a,j=arg(t,m.end()); _,j=arg(t,j)
                    if d=='*' or re.sub(r'\s+',' ',a).startswith(d): t=t[:m.start()]+t[j:].lstrip('\n'); hit+=1
                assert hit,(q,d)
            if '\\mistake{' in t: out.append((n,t))
            continue
        if n in keepn: out.append((n,t)); continue
        ss=[st for st in statements(t) if re.search(r'\{it-\\bookid-([^}]*)\}',st).group(1) in stm]
        USED.update((q,re.search(r'\{it-\\bookid-([^}]*)\}',st).group(1)) for st in ss)
        if ss:
            nh=re.sub(r'^Proof[^:]*: *(.)',lambda m:m.group(1).upper(),re.sub(r' \((?:Theorem|Lemma|Proposition|Corollary)[^)]*\)$','',re.sub(r'\s+',' ',n)))
            thm=any(not st.split('statement{')[1].startswith('Definition') for st in ss)
            out.append(('stmt',f'\\head{{{nh}}}\n\n'+'\n\n'.join(ss)+('\n\n\\note{The proof is in the full book.}' if thm else '')+'\n\n'))
    TH[b,k]=out
    i=s.index('\\sectionpage')+12; a=[]
    for _ in range(3): x,i=arg(s,i); a.append(x)
    a[1]=RETITLE.get(q,a[1]); TITLE[b,k]=a[1]; TH[b,k]=[('top',a)]+out[1:] 
    TH[b,k].insert(1,('pre',s[i:][:len(blocks(s)[0][1])-i] if len(blocks(s)[0][1])>i else ''))
un=[(q,n) for q,v in STMT.items() for n in v if (q,n) not in USED]; assert not un,un
# box texts
def text_of(b,k): return ''.join(t for n,t in TH[b,k][1:])+''.join(BOX.get(f'{b}.{k}',[]) )
have=set()
for b,k in ORDER:
    have.add(f'sec-{b}-{k}')
    have|={fix(x,b) for m in re.findall(r'\\nexttarget\{([^}]*)\}|\\target\{([^}]*)\}|\\label\{([^}]*)\}',text_of(b,k)) for x in m if x}
# ---- exercises
EX={};HI={};AN={}
for b,k in ORDER:
    s=apply_edits(path(b,k).read_text(),f'{b}.{k}','x') if f'{b}.{k}x' in EDITS else path(b,k).read_text()
    EX[b,k]={a[0]:(a,t) for a,t in items(s,'exercise',4)}
    HI[b,k]={a[0]:t for a,t in items(s,'hint',2)}
    A=apply_edits((REPO/f'books/book-{b}/answers/{k:02d}.tex').read_text(),f'{b}.{k}','a')
    AN[b,k]={a[0]:t for a,t in items(A,'answer',3)}
def refs(s,b): return [fix(x,b) for x in re.findall(r'\\xref\{([^}]*)\}',s)]
CHO={};allex=lambda:{f'ex-{b}-{n}' for (b,k),v in CHO.items() for n in v}
ESS=re.compile(r'(?:(?:[Pp]roofs? (?:of \([a-z]\) )?(?:is|are)|is|are|by|By|in|proves|proof:|Proof:|see)\s+|and\s+|--)$')
need=collections.defaultdict(list)
for b,k in ORDER:
    for n,t in TH[b,k][1:]:
        t2=re.sub(r'\s+',' ',t)
        for m in re.finditer(r'(.{0,60})\\xref\{ex-([^-}]+)-([^}]*)\}',t2):
            pre=m.group(1)
            if re.search(r'[Pp]roofs? (of \(\w\) )?(is|are)[^.]*$|[Pp]roof:[^.]*$',pre) : need[m.group(2)].append(m.group(3))
def sec(n): return int(re.match(r'\d*',n).group(0) or 0)
for b,k in ORDER:
    q=f'{b}.{k}';E=EX[b,k]; N=NUM.get(b,5)
    if q in PART: N=3 if b in '0III' else 2
    if q in('IV.6','VI.4'): N=4
    if q in NOEX: CHO[b,k]=[]; continue
    must=[n for n in E if n in need[b] or n in FORCE.get(q,[])]
    core=CORE.get((b,k),[])
    def cost(n):
        r=refs(E[n][1]+HI[b,k].get(n,'')+AN[b,k][n],b)
        c=sum(3 for x in r if not x.startswith('ex-') and x not in have)
        c+=sum(3 for x in r if x.startswith('ex-') and x.split('-')[2]!=n and x.split('-')[2] not in ch and not(x.split('-')[2] in core and x.split('-')[1]==b))
        return c+(0 if n in core else 2)+len(AN[b,k][n])/2500+(1 if E[n][0][1]=='★' else 0)
    ch=list(must)
    while len(ch)<min(N,len(E)):
        ch.append(min((n for n in E if n not in ch and n not in NOPICK.get(q,[])),key=cost))
    CHO[b,k]=sorted(ch,key=lambda n:int(n.split('.')[1]) if n.split('.')[1].isdigit() else 99)
have|=allex()
# ---- references that stay only in the full book
LOST=collections.Counter();LOSTC=[]
XR=r'\\xref\{[^}]*\}\{(?:[^{}]|\{[^{}]*\})*\}'
def clean_refs(s,b,where):
    def miss(l): l=fix(l,b); return l not in have
    # brackets that only point to things left out
    def par(m):
        ls=re.findall(r'\\xref\{([^}]*)\}',m.group(0))
        return '' if all(miss(l) for l in ls) else m.group(0)
    s=re.sub(r'\s*\((?:see |compare |cf\. |by |also )?'+XR+r'(?:(?:,\s+|\s+and\s+|;\s+|--|,\s+and\s+|\s+or\s+|\s+below|\s+above)*'+XR+r')*\)',par,s)
    s=re.sub(r'\\xref\{(?:it|sec)-III-[^}]*\}\{[^{}]*\}',r'\\xref{sec-III-5}{'+('the box in section 1' if b=='V' else 'Book V, section 1')+'}',s) if b!='V' or not where.startswith('V.1a') else s
    def one(m):
        if not miss(m.group(1)): return m.group(0)
        LOST[fix(m.group(1),b)]+=1; LOSTC.append((where,fix(m.group(1),b),re.sub(r'\s+',' ',s[max(0,m.start()-110):m.end()+30])))
        return r'\full{'+m.group(2)+'}'
    s=re.sub(r'\\xref\{([^}]*)\}\{((?:[^{}]|\{[^{}]*\})*)\}',one,s)
    return re.sub(r'(\\full\{[^{}]*\}) below',r'\1',s)
def top(b,k):
    n,t,src=TH[b,k][0][1]; i=src.find('\\lab{You need}'); parts=[]
    a=src[:i] if i>=0 else src; a=a.replace('\\par','').strip()
    if i>=0:
        u=src[i+14:]
        for m in re.finditer(r'\\xref\{sec-(\w+)-(\d+)\}\{[^}]*\}',u):
            bb,kk=m.group(1),m.group(2)
            if f'sec-{bb}-{kk}' not in have or (ORD.index(bb),int(kk))>=(ORD.index(b),k): continue
            r=u[m.end():]; g=''
            mm=re.match(r'\s*\(',r)
            if mm:
                d=0
                for j,c in enumerate(r[mm.end()-1:]):
                    d+=(c=='(')-(c==')')
                    if d==0: g=' '+r[mm.end()-1:][:j+1]; break
                g=re.sub(XR,lambda z:z.group(0),g)
            parts.append(r'\xref{sec-%s-%s}{%ssection %s}%s'%(bb,kk,'' if bb==b else NB[bb]+', ',kk,g))
    if f'{b}.{k}' in NEED: parts=[NEED[f'{b}.{k}']]
    line=a+(('\\par' if a else '')+'\\lab{You need} '+'; '.join(parts) if parts else '')
    lab='\\gdef\\seclabel{In short}' if f'{b}.{k}' in PART else ''
    return f'{lab}\\sectionpage{{{n}}}{{{t}}}{{{line}}}\n'
if __name__=='__main__':
    import shutil
    shutil.rmtree(OUT,ignore_errors=True)
    BK={b:[] for b in ALL}
    for b,k in ORDER:
        d=OUT/f'book-{b}'; (d/'answers').mkdir(parents=True,exist_ok=True)
        q=f'{b}.{k}'; slug=path(b,k).stem
        s=top(b,k)
        L=TH[b,k][1:]
        bx=''.join(BOX.get(q,[]))
        # the box stands before the idea
        body=PRE[q]+'\n\n' if PRE.get(q) else '';placed=False
        for n,t in L:
            if bx and not placed and n not in('pre','The question'): body+=bx+'\n\n'; placed=True
            body+=t
        s+=body
        if CHO[b,k]:
            s=s.rstrip()+'\n\n\\exercisehead{Exercises}\n\n'+'\n'.join(EX[b,k][n][1] for n in CHO[b,k])
            h=[HI[b,k][n] for n in CHO[b,k] if n in HI[b,k]]
            if h: s+='\n\n\\hinthead\n\n'+'\n'.join(h)
        (d/f'{slug}.tex').write_text(clean_refs(s,b,q).rstrip()+'\n')
        if CHO[b,k]:
            a=f'\\answerhead{{sec-\\bookid-{k}}}{{{k}}}{{{TITLE[b,k]}}}\n\n'+'\n'.join(AN[b,k][n] for n in CHO[b,k])
            (d/'answers'/f'{k:02d}.tex').write_text(clean_refs(a,b,q+'a')+'\n')
        BK[b].append((k,slug))
    un=[x for q,v in EDITS.items() for x in v if (q,x[0]) not in DONE]; assert not un,un[:3]
    print('sections',len(ORDER),'exercises',sum(map(len,CHO.values())),'marks F',sum(LOST.values()),'labels',len(LOST))
    # Books
    parts={}
    for b in ALL:
        seq=[];src=(REPO/f'books/book-{b}.tex').read_text()
        for m in re.finditer(r'\\input\{books/book-\w+/([^}]*)\}',src):
            x=m.group(1)
            if x.startswith('part-'): seq.append(('part',x))
            elif re.match(r'\d\d-',x): 
                if int(x[:2]) in ALL[b]: seq.append(('sec',x))
            elif x=='after13' and False: seq.append(('sec2',x))
        o=[]
        for i,(t,x) in enumerate(seq):
            if t=='part' and (i+1==len(seq) or seq[i+1][0]=='part'): continue
            o.append((t,x))
        parts[b]=o; L=[f'\\input{{short/book-{b}/front}}']
        for t,x in o:
            if t=='part': (OUT/f'book-{b}'/(x+'.tex')).write_text((REPO/f'books/book-{b}/{x}.tex').read_text())
            if t=='sec2': (OUT/f'book-{b}'/(x+'.tex')).write_text(clean_refs((REPO/f'books/book-{b}/{x}.tex').read_text().split('\\exercisehead')[0],b,'V.after13'))
            L.append(f'\\input{{short/book-{b}/{x}}}')
        L.append('\\answerspage')
        L+= [f'\\input{{short/book-{b}/answers/{k:02d}}}' for k in ALL[b] if CHO[b,k]]
        (OUT/f'book-{b}.tex').write_text('\n'.join(L)+'\n')
        import front
        (OUT/f'book-{b}'/'front.tex').write_text(clean_refs(front.book(b),b,b+'.front'))
    front.rest(OUT,ALL,TITLE,parts,have,clean_refs,PART)
    open(HERE/'only-in-full-book.txt','w').write('\n'.join(' | '.join(x) for x in LOSTC))
