from lib import *
SEL.update({'II':[1,2,3,4,8,12,13,14],'VII':[1,2,3,7,8,9,10,11,12,14,23]})
ALLDROP=('Looking ahead','In practice')
DROP={ # beginnings of block names that the short book leaves out
'I.11':['Three points','Proof, step by step: three points'],'I.12':['Example: a polynomial'],
'II.4':['The centre'],'II.12':['The size of a conj'],'II.13':['Images and preimages'],'II.14':['Making a group abelian'],
'IV.2':['The order topology','Open rays','Comparing topologies','Example','Two topologies'],
'IV.3':['When the order','A basis for a product','Products of subspaces'],
'IV.4':['Limit points and','The closure adds','What the Hausdorff','Example: a closure in'],
'IV.5':['Maps into a product'],
'V.3':['Example: the determinant'],'V.7':['Definition by recursion','Example: powers of 2'],
'V.8':['Proof, step by step: Cantor','The category of sets is not','A note on history'],
'V.13':['Colimits of algebras'],'V.14':['Forgetful functors','Proof, step by step','Example: spaces and groups'],
'VI.1':['Two languages','Unique readability','Proof, step by step: unique','Subformulas'],
'VI.2':['Normal forms','Proof, step by step: normal'],
'VI.5':['Free variables after','Proof, step by step: free var'],
'VI.6':['Closed terms','Proof, step by step: closed','Renaming and prenex','Isomorphic structures','The identity axioms'],
'VI.9':['Classical logic inside'],'VI.10':['The disjunction property','Proof of Theorem 10.13'],'VI.11':['Proof of Theorem 11.12'],
'VII.7':['Images are stable','Proof of Theorem 7.10'],'VII.8':['Proof of Lemma 8.8','When is'],
'VII.9':['Classical logic in Gold','Boolean algebras','Validity in a topos','Two truth values','In general'],
'VII.11':['The external side'],
'VIII.5':['Covering a ring','Proof, step by step: composites of Z','Dense and atomic','Example: covering the integers'],
'VIII.6':['The atomic topology'],
'VIII.7':['Continuous group','The orbits form','Continuous','Example: the Schanuel'],
'VIII.9':['Injective objects','Power objects are injective'],
'VIII.10':['Example: all topologies'],
'VIII.13':["Freyd's topos",'Proof, step by step: choice fails'],
'VIII.14':['The internal axiom','Proof of Theorem 14.6'],
'VIII.15':['Homomorphisms of groups','Proof of Theorem 15.8','Example: orbits'],
'VIII.16':['Five ways','The factorisation is unique','Factoring through','Proof of Theorem 16.12'],
'VIII.17':['Proof of Theorem 17.10'],
'VIII.23':['Proof, step by step: open'],
'VIII.29':['Kernels over','Proof of Theorem 29.7'],
}
def clean(n): return re.sub(r'\$|\\\(|\\\)|\\[a-zA-Z]+\{?|[{}]','',n).strip()
used=collections.Counter()
def keep(b,k,n):
    if n.startswith(ALLDROP): return False
    for d in DROP.get(f'{b}.{k}',[]):
        if clean(n).startswith(d) or n.startswith(d): used[f'{b}.{k}',d]+=1; return False
    return True
def kept_blocks(b,k): return [(n,t) for n,t in blocks(path(b,k).read_text()) if keep(b,k,n)]
