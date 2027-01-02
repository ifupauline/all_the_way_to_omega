import re,glob,pathlib,collections
HERE=pathlib.Path(__file__).resolve().parent
REPO=HERE.parent.parent
SEL={'0':[1,2,3,4,5,6],'I':[1,2,5,6,7,9,10,11,12,13,17,18],'II':[2,3,4,8,12,13,14],'IV':[1,2,3,4,5,11,12],'V':[1,2,3,4,5,6,7,8,9,10,11,12,13,14,16,17,18,19],'VI':[1,2,3,5,6,9,10,11],'VII':[1,2,3,7,8,9,10,11,13,14,17,23],'VIII':[5,6,7,9,10,13,14,15,16,17,18,23,24,29]}
ORD=['0','I','II','III','IV','V','VI','VII','VIII','C']
def path(b,k):
    f=glob.glob(str(REPO/f'books/book-{b}/{k:02d}-*.tex')); return pathlib.Path(f[0])
def arg(s,i):
    """s[i]=='{' -> (content, index after)"""
    d=0;j=i
    while True:
        c=s[j]
        if c=='\\': j+=2; continue
        if c=='{': d+=1
        elif c=='}':
            d-=1
            if d==0: return s[i+1:j],j+1
        j+=1
def blocks(s):
    """split a section file at its \\head{..} / mistakes / takeaway / exercisehead"""
    cut=[0]+[m.start() for m in re.finditer(r'^\\(?:head\{|begin\{mistakes\}|takeaway\{|exercisehead\{|hinthead)',s,re.M)]+[len(s)]
    out=[]
    for a,b in zip(cut,cut[1:]):
        t=s[a:b]; m=re.match(r'\\head\{',t); name=arg(t,5)[0] if m else re.match(r'\\?(?:begin\{)?(\w*)',t).group(1) if a else 'top'
        out.append((name,t))
    return out
CORE={}
for f in ('core-I-V.txt','core-VI-VIII.txt'):
    for l in open(HERE/f):
        m=re.match(r'(\w+)\.(\d+) \| (.*)',l)
        if m: CORE[m.group(1),int(m.group(2))]=[x.strip() for x in m.group(3).split(',')]
