from lib import *
import importlib
NAME={'0':('Before We Start','The school algebra you need'),'I':('Thinking Like a Mathematician','Sets, functions, logic and proofs'),'II':('Abstract Algebra','Groups, subgroups, homomorphisms and quotients'),'IV':('Topology','Open sets, continuous maps, and open sets as truth values'),'V':('Categories','Functors, adjoints, representables and limits'),'VI':('Logic','Formal proofs, models, and logic without excluded middle'),'VII':('Toposes and Logic','Worlds of sets with their own logic'),'VIII':('Sheaves, Geometry and Logic','Sheaves on a site, the internal language, classifying toposes')}
import json
try: from text import INTRO,OPENING
except ImportError: INTRO,OPENING={}, ''
def notation(b):
    s=(REPO/f'books/book-{b}/front.tex').read_text().split('\\contentspage')[0]
    m=re.search(r'\\subhead\{Notation\}.*',s,re.S); t=m.group(0).strip()
    for o,n in NOTE.get(b,[]):
        assert re.search(o,t),(b,o); t=re.sub(o,lambda _:n,t,count=1)
    return t
NOTE={'V':[(r'Two differences with earlier Books:(.|\n)*',r'One difference with Book II: here a ring always has a unity 1.')],
 'VIII':[(r',\s+\\\(B\(G\)\\\) the topos of continuous right(.|\n)*?group \\\(G\\\)(?= )',''),(r' \(in \\xref\{sec-VIII-28\}(.|\n)*?groupoid \\\(G\\\)\)',''),(r', \\\(𝒵\\\) the\s+Zariski topos','')]}
def book(b): return f'\\booktitle{{Book {b}}}{{{NAME[b][0]}}}{{{NAME[b][1]}}}{{}}\n{INTRO.get(b,"")}\n\n{notation(b)}\n\\clearpage\n'
ADD={'cyclic group':[('sec-II-10','II\\,§10')],'completeness, of predicate logic':[('it-VI-8.7','VI\\,8.7')],'completeness, of propositional logic':[('it-VI-4.9','VI\\,4.9')],'left exact functor':[('sec-VII-28','VII\\,§28')],'locally constant':[('sec-VII-23','VII\\,§23')],'plus construction':[('sec-VIII-6','VIII\\,§6')]}
def rest(OUT,ALL,TITLE,parts,have,clean_refs,PART):
    (OUT/'opening.tex').write_text(OPENING)
    c=['\\wholecontents']
    for b in ALL:
        c.append(f'\\bookline{{book-{b}}}{{Book {b} – {NAME[b][0]}}}{{{NAME[b][1]}}}')
        for t,x in parts[b]:
            if t=='part':
                s=(REPO/f'books/book-{b}/{x}.tex').read_text(); i=s.index('\\partpage')+9; r,i=arg(s,i); nm,_=arg(s,i); c.append(f'\\tocpart{{part-{b}-{r}}}{{Part {r} – {nm}}}')
            elif t=='sec2': c.append('\\tocextra{special-V-after13}{A first look at a topos}')
            else: k=int(x[:2]); c.append(f'\\tocline{{sec-{b}-{k}}}{{{k}}}{{{TITLE[b,k]}'+('\\toclabel{in short}' if f'{b}.{k}' in PART else '')+'}')
        c.append(f'\\tocextra{{answers-{b}}}{{Answers}}')
    c.append('\\bookline{symbols}{List of symbols}{}\n\\bookline{index}{Index}{}\n\\wholecontentsend')
    (OUT/'contents.tex').write_text('\n'.join(c)+'\n')
    # index and symbols: lines whose place is kept
    ix=(REPO/'back/index.tex').read_text().split('\n'); o=[]
    for l in ix:
        if l.startswith('\\idxentry'):
            w,i=arg(l,9); r,_=arg(l,i)
            R=[x for x in re.findall(r'\\xref\{[^}]*\}\{[^}]*\}\\,\\idxpg\{[^}]*\}',r) if re.match(r'\\xref\{([^}]*)\}',x).group(1) in have]
            def there(x):
                m=re.match(r'\\xref\{sec-(\w+)-(\d+)\}',x)
                if not m: return True
                b,k=m.group(1),int(m.group(2)); f=list((OUT/f'book-{b}').glob(f'{k:02d}-*.tex'))
                if not f: return False
                t=re.sub(r'\s+',' ',f[0].read_text()).lower()
                ws=[z for z in re.findall(r'[a-zà-öø-ÿ]{4,}',re.sub(r'\\\(.*?\\\)|\$.*?\$','',w).lower()) if z not in('with','from','that','into')]
                return all(z[:max(5,len(z)-3)] in t for z in ws)
            R=[x for x in R if there(x)]
            if w in ADD: R=[r'\xref{%s}{%s}\,\idxpg{%s}'%(l,d,l) for l,d in ADD[w]]
            if R: o.append('\\idxentry{%s}{%s}'%(w,', '.join(R)))
        else: o.append(l)
    o=[l.replace('\\begin{multicols}{2}\\raggedright','\\begingroup\\setlength{\\parskip}{0.5pt}\\begin{multicols}{2}\\raggedright').replace('\\end{multicols}','\\end{multicols}\\endgroup') for l in o]
    o2=[l for i,l in enumerate(o) if not(l.startswith('\\indexletter') and (i+1<len(o) and not o[i+1].startswith('\\idxentry')))]
    (OUT/'index.tex').write_text('\n'.join(o2)); 
    sy=(REPO/'back/symbols.tex').read_text(); sy=sy.replace(' Symbols that change their meaning from one Book to another are in the map of the Books, section 2.','')
    def tab(m):
        rows=[r for r in re.split(r'(?<=\\\\)\n',m.group(2)) if r.strip()]
        keep=[]
        for r in rows:
            ls=re.findall(r'\\xref\{([^}]*)\}',r)
            if not ls or any(x in have for x in ls): keep.append(re.sub(r'(?:, |; )?\\xref\{([^}]*)\}\{[^}]*\}',lambda z:z.group(0) if z.group(1) in have else '',r))
        return '' if not keep else m.group(1)+'\n'.join(keep)+m.group(3)
    out=[];i=0
    for m in re.finditer(r'\\symtable(?=\{)',sy):
        x,j=arg(sy,m.end()); h=sy[i:m.start()]; i=j
        t=tab(re.match(r'(\s*)(.*?)(\s*)$',x,re.S))
        if t: out.append(h+'\\symtable{'+t+'}')
    (OUT/'symbols.tex').write_text(''.join(out)+sy[i:])
    figs='\n'.join(f'\\input{{figures/book-{b}}}' for b in ('0','I','II','III','IV','V','VI','VII','VIII'))
    bks='\n'.join(f'\\clearpage\\samepagefalse\\setcounter{{footnote}}{{0}}\\renewcommand{{\\bookid}}{{{b}}}\\renewcommand{{\\bookname}}{{Book {b} · {NAME[b][0]}}}\n\\input{{short/book-{b}}}\n' for b in ALL)
    (REPO/'short.tex').write_text(f'''% The Short Way to Ω: the strictly necessary part of All the Way to Ω.  Build:  latexmk short.tex   (XeLaTeX, three runs)
% The files in short/ are made from the files in books/; see tools/short/README.md.
\\input{{preamble}}
\\input{{preamble-whole}}
\\input{{short/preamble-short}}
\\input{{figures/common}}
{figs}
\\hypersetup{{pdftitle={{The Short Way to Ω}},pdfauthor={{ifupauline and Claude (AI model by Anthropic)}}}}
\\begin{{document}}
\\renewcommand{{\\bookid}}{{W}}\\renewcommand{{\\bookname}}{{The Short Way to $\\Omega$}}
\\wholetitle
\\input{{short/opening}}
\\input{{short/contents}}

{bks}
\\clearpage\\renewcommand{{\\bookid}}{{W}}\\renewcommand{{\\bookname}}{{The Short Way to $\\Omega$}}\\input{{short/symbols}}
\\input{{short/index}}
\\end{{document}}
''')
    tail=(REPO/'main.tex').read_text()[-900:]
    (OUT/'preamble-short.tex').write_text(r'''% Changes for the short book
\renewcommand{\wholetitle}{\thispagestyle{empty}\vspace*{0.25\textheight}{\centering{\fontsize{40}{48}\selectfont\bfseries The Short Way to {\color{ac}$\Omega$}\par}\vspace{12pt}{\fontsize{17}{23}\selectfont\itshape From school algebra to topos theory\par}\vspace{44pt}{\large \bookauthors\par}\vfill{\sffamily\footnotesize\color{gr}\edition\par}}\clearpage}
\renewcommand{\edition}{January 2027 · Licence CC BY-NC-SA 4.0\\[3pt]The strictly necessary part of \emph{All the Way to $\Omega$}.\\[3pt]Written by Claude under the direction of ifupauline, and checked by AI reviews only.\\No mathematician has refereed this book.\\[3pt]github.com/ifupauline/all\_the\_way\_to\_omega}
\fancyfoot[L]{\footnotesize\sffamily\color{gr}\hyperref[contents]{The Short Way to $\Omega$}}
% in the short book, a section does not start a new page
\usepackage{etoolbox}
\newcommand{\sectiongap}{\par\Needspace{23\baselineskip}\vspace{34pt plus 12pt}}
\patchcmd{\sectionpage}{\clearpage}{\sectiongap}{}{\errmessage{patch failed}}
\patchcmd{\partpage}{\clearpage}{\par\Needspace{22\baselineskip}\vspace{44pt plus 12pt}}{}{\errmessage{patch failed}}
% a place that is only in the full book
\newcommand{\full}[1]{\href{https://github.com/ifupauline/all_the_way_to_omega/blob/main/All_the_Way_to_Omega.pdf}{\color{gr}#1\textsuperscript{\sffamily\bfseries F}}}
% what is borrowed from a section that is left out
\newcommand{\borrowed}[2]{\par\begin{tcolorbox}[enhanced,breakable,frame hidden,colback=bg,sharp corners,boxrule=0pt,left=11pt,right=10pt,top=8pt,bottom=8pt,before skip=11pt,after skip=11pt,parbox=false,before upper={\soft\setlength{\parskip}{5pt}}]{\sffamily\small\lab{#1}\par}\vspace{2pt}#2\end{tcolorbox}}
''')
