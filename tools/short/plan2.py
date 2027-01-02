import plan
from plan import *
# short versions of sections that are not kept whole: beginnings of the blocks that stay
Q=['The question','The idea']
PART={
'I.8':Q+['Counterexamples and','Example: when squares'],
'I.16':Q+['Congruence','Calculating with'],
'II.6':Q+['The symmetric group','How to write','Example: the square inside'],
'II.9':Q+['Powers','The order of an element','Why these three','Example: orders'],
'II.10':Q+['Only one cyclic'],
'II.11':['From the rule','Two relations on a group'],
'II.16':Q+['What a ring is','Extra features','Divisors of zero','The group of units'],
'IV.6':Q+['Metrics and balls','The topology of a metric','Continuity with','Sums, products'],
'IV.8':Q+['What connected means','The connected subsets'],
'V.15':Q+['The cones on','Constant diagrams','A limit is a rep','Maps between','Limits as an adjoint'],
'V.22':Q+['The definition','How to compute it','Extension along','Proof of Theorem 22.6'],
'VI.4':Q+['Soundness','Consistent sets','Enlarging','A valuation','Completeness','Proof, step by step: compl'],
'VI.7':Q+['The quantifier rules','Why the cond','The identity rules','Derivations','Soundness: only'],
'VI.8':['The question','Completeness','Compactness'],
'VII.4':Q+['Bundles over','Elements are sections','What a set looks','Sheaves over','The truth values of'],
'VII.5':Q+['M-sets','Left ideals','The topos of','Proof, step by step: the Ω','Elements are fixed','Example: the topos','Groups have'],
'VII.6':Q+['Power objects','Inside and outside','Toposes from','Comprehension'],
'VII.21':Q+['The definition','Uniqueness as','Induction'],
'VII.27':Q+['The fundamental','Images are stable','Substitution has'],
'VII.28':Q+['Geometric morphisms','Three examples','There is only one way','Points','Example: the points'],
'VII.29':Q+['Sequents','Geometric formulas and','Inverse images preserve','Proof, step by step: inverse'],
'VIII.1':Q+['Presheaves and stages','Sieves','Truth values','Exponentials','Proof, step by step: exp','Implication and neg'],
'VIII.2':Q+['The sheaf condition','Covering sieves','A sheaf cannot tell','Proof, step by step: sheaves via'],
'VIII.8':Q+['Power objects','Inverse images','Singletons','Direct images','Finite colimits','One notion','Exponentials from'],
'VIII.12':['The natural numbers and','Double negation makes','Proof of Theorem 12.3'],
'VIII.16':Q+['Surjections and emb','When does','Points: turning','Example: the one'],
}
SEL['VIII'].remove(16)
for d in ('Validity in a topos','Two truth values','In general','Classical logic in Gold'): DROP['VII.9'].remove(d)
DROP.pop('VIII.16'); DROP.pop('VII.7',None)
DROP.pop('VII.7',None)
PART['I.14']=Q+['Divisors','Division with','Primes']
PART['VIII.3']=Q+['From spaces over','From presheaves to','Sections of an','Sheaves are the same']
PART['VIII.4']=['Pulling a sheaf','Inverse image is','Every continuous']
PART['VIII.22']=Q+["Barr's theorem",'Coherent toposes',"Deligne's theorem"]
PART['VIII.19']=['Rings in a category','Local rings']
ALL={}
for b in ORD:
    ks=sorted(set(SEL.get(b,[]))|{int(q.split('.')[1]) for q in PART if q.split('.')[0]==b})
    if ks: ALL[b]=ks
def norm(n): return re.sub(r'\s+',' ',clean(n.replace('\n',' ')))
def kept_blocks(b,k):
    B=blocks(path(b,k).read_text()); q=f'{b}.{k}'
    if q not in PART: return [(n,t) for n,t in B if keep(b,k,n)]
    P=PART[q]; out=[];hit=set()
    for n,t in B:
        if n in('top','exercisehead','hinthead','takeaway','mistakes'): out.append((n,t)); continue
        for p in P:
            if norm(n).startswith(p) and norm(n) not in ('Local rings believe in Zariski covers','Geometric morphisms into a sheaf topos'): out.append((n,t)); hit.add(p); break
    assert hit==set(P),(q,set(P)-hit,[norm(n) for n,_ in B])
    return out
# second round: proved twice, or used by nothing later
def more(q,*a): DROP.setdefault(q,[]).extend(a)
more('IV.11','Example: a three-point'); more('IV.12','Proof: the line over','Example: recovering','Back to points')
more('V.19','Proof of Theorem 19.4')
more('VI.5','Example: the language of ordered'); more('VI.10','Proof of Lemma 10.12')
more('VI.11','Example: the','Proof of Proposition 11.13','Counter-models')
DROP['VI.11'].remove('Example: the'); DROP['VI.11'].append('Example: the V')
more('VII.8','Surjective and','The three properties','Example: M')
more('VIII.9','Quotients by','Proof, step by step: equiv','Every epic')
more('VIII.10','Sheafification','Proof, step by step: the assoc','Subobjects of')
PART['VI.4']=Q+['Soundness','Consistent sets','Completeness']
PART['VII.29']=['Geometric formulas and','Inverse images preserve','Proof, step by step: inverse']

DROP['VII.8'].remove('Example: M'); DROP['VIII.9'].remove('Injective objects'); DROP['VI.1'].append('zz') if 0 else None
more('VIII.23','zz') if 0 else None

DROP['IV.4'].remove('Limit points and'); DROP['IV.2'].remove('Two topologies')
