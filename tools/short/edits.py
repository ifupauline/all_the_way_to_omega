# statements kept without their proof (numbers of items in blocks that are left out)
STMT={'IV.3':['3.12'],'IV.4':['4.14'],'IV.5':['5.10'],'IV.6':['6.7','6.11'],'IV.8':['8.4'],'IV.12':['12.13'],
'V.8':['8.9'],'V.15':['15.7'],'V.22':['22.4'],
'VI.1':['1.5','1.6'],'VI.5':['5.11'],'VI.6':['6.4'],'VI.8':['8.3','8.4','8.5'],'VI.11':['11.10'],
'VII.6':['6.6'],'VII.9':['9.3','9.4','9.5','9.6'],'VII.11':['11.5'],'VII.28':['28.2','28.9','28.10','28.11'],
'VIII.5':['5.8'],'VIII.9':['9.10'],'VIII.10':['10.9'],'VIII.16':['16.12']}
FORCE={'I.17':['17.11'],'II.12':['12.7'],'V.12':['12.15']}
NOEX={'VIII.22','VIII.19','I.14'}
BOX={'V.1':[r'''\target{it-III-7.2}\target{it-III-10.1}\target{it-III-10.15}\target{sec-III-11}\target{it-III-11.16}\target{sec-III-5}\borrowed{Borrowed from linear algebra}{Some examples in this Book use vector spaces. Here is all they need. (You can also skip those examples: nothing else depends on them.)

A \emph{field} \(k\) is a commutative ring with \(1 ≠ 0\) in which every element except 0 has an inverse for the multiplication, for example \(ℚ\) or \(ℝ\). A \emph{vector space} over \(k\) is an abelian group \(V\), written with \(+\), whose elements (the \emph{vectors}) can also be multiplied by elements of \(k\), with \(a(v + w) = av + aw\), \((a + b)v = av + bv\), \((ab)v = a(bv)\) and \(1v = v\). The main example is \(k^{n}\), the lists of \(n\) elements of \(k\), added and multiplied place by place.

A function \(T\;{:}\;V → W\) is \emph{linear} if \(T(v + w) = T(v) + T(w)\) and \(T(av) = aT(v)\). Linear maps are the homomorphisms of vector spaces.

A \emph{basis} of \(V\) is a set \(B\) of vectors such that every vector is a sum \(a_{1}b_{1} + \cdots + a_{n}b_{n}\) of multiples of different elements of \(B\) in exactly one way (terms with \(a_{i} = 0\) do not count). In \(k^{2}\), the vectors \((1, 0)\) and \((0, 1)\) form a basis: \((x, y) = x(1, 0) + y(0, 1)\). If \(V\) has a finite basis, all its bases have the same number of elements, the \emph{dimension} of \(V\).

\emph{The linear map lemma.} If \(B\) is a basis of \(V\), every function \(B → W\) extends to exactly one linear map \(V → W\). Indeed the only choice is \(a_{1}b_{1} + \cdots + a_{n}b_{n} ↦ a_{1}f(b_{1}) + \cdots + a_{n}f(b_{n})\), and it is linear.

The linear maps \(V → k\) form a vector space \(V^{*}\), the \emph{dual} of \(V\). A vector \(v\) gives a linear map \(V^{*} → k\), \(φ ↦ φ(v)\): this defines a linear map \(Λ_{V}\;{:}\;V → V^{**}\). It is an isomorphism when \(V\) has a finite basis.}''']}
# corrections: (old, new); «Theorem 1.2» stands for any reference with this text
EDITS={
'I.11':[('dispose of them, as in step 1 of the walkthrough.','dispose of them.'),(' And give extreme configurations their own case: «Theorem 11.4» needs a separate argument when two of the points coincide.',''),(r'Two refinements help. Compute once','One refinement helps. Compute once'),(r"\mistake{\emph{A missing case.} The ``proof'' in «exercise 11.9» forgets",r"\mistake{\emph{A missing case.} A ``proof'' forgets")],
'I.13':[(' (the conjecture of «section 4»)','')],
'II.6':[(' «Section 7» defines cycles precisely.','')],
'II.16':[('several theorems below («Theorem 18.5», «Theorem 19.4»)','several later theorems')],
'IV.2':[(' than in linear algebra («Book III, section 5»)',' than elsewhere in mathematics')],
'IV.5':[('the pasting lemma («Theorem 5.9») and maps into a product («Theorem 5.10»), are proved below.','are the pasting lemma («Theorem 5.9») and the theorem on maps into a product («Theorem 5.10»).')],
'IV.12':[('They are like the filters of «Definition 10.5», but made of open sets, and','They are made of open sets, and')],
'V.1':[(', unlike «Book II, Definition 16.1» and «Definition 17.4»',', unlike «Book II, Definition 16.1»')],
'V.2':[('(Leinster 1.2.12; «Book III, section 11» writes \\(V^{\\prime}\\) and \\(T^{\\prime}\\))','(Leinster 1.2.12)')],
'V.19':[('«Theorem 19.4», with its proof below, says','This theorem, whose proof is in the full book, says')],
'VI.2':[('So step 2 of the walkthrough gives the DNF',"So it has the same table as the formula that says ``we are in the first row, or in the last'':")],
'VI.4':[('The walkthrough proves «Lemma 4.8» and «Theorem 4.9».','The proof of «Lemma 4.8» is in the full book. «Theorem 4.9» follows: if \\(Γ ⊬ φ\\), then \\(Γ ∪ \\{¬φ\\}\\) is consistent («Lemma 4.3» (d)), so by «Lemma 4.8» some valuation makes \\(Γ\\) true and \\(φ\\) false, and \\(Γ ⊭ φ\\). The other direction is «Theorem 4.1».')],
'VI.10':[("``if'' is proved in «Lemma 10.12» below.","``if'' follows from «Lemma 10.12», whose proof is in the full book.")],
'VII.9':[('«Section 13» shows that it is always a Heyting algebra.','It is always a Heyting algebra («Corollary 12.4»).')],
'VII.12':[(': the logic of subobjects is intuitionistic, as «section 13» develops.',': the logic of subobjects is intuitionistic.')],
'VII.27':[('«Section 17» gave every topos its own \\(∀\\) and \\(∃\\). Is there',"Every topos has its own ``for all'' and ``there exists''. Is there")],
'VIII.8':[('The walkthrough proves it. Exponentials are','The proof is in the full book. Exponentials are')],
'VIII.10':[('This section proves both, and shows','This section proves the first, states the second («Theorem 10.9»), and shows')],
'VIII.13':[('The first half of this section answers the first question with a counterexample. The second half introduces the language that answers the second.','The answer to the first question is no; the counterexample, Freyd\'s topos, is in the full book. This section introduces the language that answers the second.'),
 ("\\emph{Choice can fail.} Freyd's topos shows that this failure has nothing to do with strange logic. \\(ℱ\\) has classical logic and only two truth values, and still a sequence of non-empty sets \\(F_{0}\\), \\(F_{1}\\), \\(F_{2}\\), \\(\\ldots\\) whose product is empty. The reason is concrete: \\(F_{n+1}\\) has no elements at the stages {[}0{]}, \\(\\ldots\\), \\([n]\\), so no stage has elements of all the \\(F_{n}\\) at once. \\figVIIIthirteenStairs",''),
 ('In «Book VII, sections 17» and «18», the language was first-order and talked about one chosen structure. Here every','Every')],
'VIII.14':[(' This also proves the two clauses, for \\(⇒\\) and \\(∀\\), that «Book VII, Theorem 25.8» left unproved.','')],
'VIII.17':[('«Sections 18» and «19» turn this','«Section 18» turns this'),(' This was stated without proof in «Book VII, Theorem 28.10».','')],
'VIII.24':[('«Section 18» classified torsors and objects, and «section 19» rings and local rings. Each time','«Section 18» classified torsors and objects. Each time'),(' This proves «Book VII, Theorem 29.6» («section 29»), which was only stated there.','')],
'VIII.23':[('«Book VII, section 29», introduced models of many-sorted theories in a topos and proved that inverse images preserve geometric truth.','«Book VII, section 29», proved that inverse images preserve geometric truth.')],
}
# mistakes (beginning of the title) left out of a short version, because they speak of things that are left out
MDROP={'I.16':[r'\emph{Cancelling',r'\emph{Reducing exp',r'\emph{Reading Fermat'],'II.10':['Assuming \\(ℤ_','Speaking of'],'II.11':['Arguing','Checking'],'II.16':['Using','Cancelling'],
'IV.6':['Using sequences'],'IV.8':['Expecting comp','Treating'],'V.22':['Thinking that'],'VI.4':['Applying','Reading comp','Thinking a cons'],
'VI.8':['Forgetting the w','Reading comp'],'VII.28':['Thinking that every'],'VII.29':['Believing','Confusing','Concluding'],'VIII.8':['Treating','Thinking that Beck'],
'VIII.12':['Calling','Stopping','Confusing','Taking'],'VIII.16':['Thinking that'],'I.14':[r"\emph{``If",r'\emph{Treating 1'],'VIII.4':['Computing'],'VIII.22':['*'],'VIII.19':['*'],'VIII.2':['Taking'],'VII.24':[],'VII.27':[]}
TAKE={
'I.16':r'Two integers are congruent modulo \(n\) when \(n\) divides their difference. Sums and products respect this, so you may reduce modulo \(n\) at every step.',
'I.14':r'Divisibility is about writing \(b = ak\). Division with a unique remainder is the basic tool.',
'II.10':r'A cyclic group is \(ℤ\) or \(ℤ_{n}\) in disguise.',
'II.11':r'In a group, the cosets of a subgroup and the conjugacy classes are classes of equivalence relations.',
'II.16':r'A ring is an abelian group with an associative and distributive multiplication. In a field, every non-zero element also has an inverse for the multiplication.',
'IV.6':r'A metric defines open sets through balls. In a metric space, continuity can be tested with \(ε\) and \(δ\).',
'IV.8':r'A space is connected when it cannot be split into two disjoint non-empty open pieces. The connected subsets of \(ℝ\) are exactly the intervals.',
'VI.4':r'\(Γ ⊢ φ\) if and only if \(Γ ⊨ φ\): what can be derived is exactly what is true in every valuation.',
'VI.8':r"Gödel's completeness theorem: \(Γ ⊢ φ\) if and only if \(Γ ⊨ φ\). Compactness follows because derivations are finite.",
'VII.21':r"A natural numbers object is the universal ``start and step'' object, unique up to unique isomorphism. Recursion defines arrows out of it, and its uniqueness gives induction.",
'VII.24':r"A Grothendieck topos is the category of sheaves on a site, a category with a notion of cover. A Lawvere--Tierney topology \(j\;{:}\;Ω → Ω\) expresses the same idea inside any topos, as ``locally''.",
'VII.28':r'A geometric morphism \(f\;{:}\;ℱ → ℰ\) is an adjoint pair \(f^{*} ⊣ f_{*}\) with \(f^{*}\) left exact, the topos form of a continuous map. A point is a geometric morphism from \(\mathbf{Set}\).',
'VII.29':r'Geometric formulas use only \(⊤\), \(∧\), \(⊥\), \(∨\), \(∃\) and equality. Inverse images preserve their truth.',
'VIII.1':r'In \(\operatorname{PSh}(𝒞)\), limits, unions and intersections are computed stage by stage. Truth values (sieves), exponentials, implication and negation take every later stage into account.',
'VIII.2':r'A sheaf on \(X\) is a presheaf that sees no difference between an open set and a covering sieve of it.',
'VIII.4':r'A continuous map \(f\) moves sheaves both ways: \(f_{*}\) is given by a formula on open sets, \(f^{*}\) is given by stalks, and \(f^{*} ⊣ f_{*}\).',
'VIII.8':r'A topos is a category with finite limits in which subobjects of \(B × A\) correspond to arrows \(A → P(B)\). Exponentials and finite colimits follow.',
'VIII.12':r'Double negation sheaves always form a Boolean topos.',
'VIII.16':r'The embeddings into \(ℰ\) are the inclusions \(\operatorname{Sh}_{j}(ℰ) → ℰ\). Points of \(\operatorname{PSh}(𝒞)\) are flat functors \(𝒞 → \mathbf{Set}\).',
'VIII.19':r'A local ring is defined by conditions that make sense in every topos, so there are local rings in every topos of sheaves.',
'VIII.22':r'To check a geometric statement in a Grothendieck topos, one may use classical logic (Barr). To check it in a coherent topos, one may look at the points (Deligne).',
}
RETITLE={'VIII.5':'Grothendieck topologies','VIII.7':'$Ω$ for sites, and subsheaves','VIII.9':'Images, slices and internal Heyting algebras','VIII.12':'Natural numbers and double negation','VIII.13':'The Mitchell–Bénabou language','VIII.15':'Geometric morphisms and tensor products','VIII.16':'Embeddings and points','VIII.19':'Local rings','VIII.4':'Inverse images of sheaves','VII.29':'Geometric logic','II.11':'Two relations on a group','VII.8':'Extensionality and bivalence'}
PRE={
'II.11':r'\xref{sec-I-18}{Book I, section 18}, showed that an equivalence relation on a set cuts the set into classes, and that the classes form a partition. Here are the two equivalence relations on a group that we need.',
'VII.29':r'A statement about sets is often a statement about some objects and arrows. Which statements stay true when a geometric morphism carries these objects to another topos? This section answers the question. \xref{sec-VIII-23}{Book VIII, section 23}, continues it.',
'VIII.4':r'A continuous map \(f\;{:}\;X → Y\) moves sheaves in both directions. This section explains how. It is the model of every geometric morphism.',
'VIII.12':r'This section collects two facts for later use: every topos of sheaves has natural numbers, and the sheaves for double negation obey classical logic.',
'VIII.19':r'\xref{sec-VIII-29}{Section 29} argues inside a topos about rings. It uses the two definitions and the proposition of this section.',
}
EDITS.update({
'II.6':[(r'RE:\n?\\xref\{sec-II-7\}\{Section 7\} defines cycles precisely[^.]*\.','')],
'VI.2':[(r'RE:\\emph\{Normal forms of (.|\n)*?definition of \\\(↔\\\)\s+suggests\.','')],
'VIII.22':[('This section proves both.','This section states both. The proofs are in the full book.'),
 (r'RE:The route is: strings(.|\n)*?\\figVIIItwentytwoRoute\n',''),
 (r'RE:This is \\xref\{it-VII-28\.9\}(.|\n)*?now with a proof\. \(\\\(B\\\) may be\s+\\\(\\\{0\\\}\\\), when \\\(ℰ\\\) is degenerate\.\)',r'(\\(B\\) may be \\(\\{0\\}\\), when \\(ℰ\\) is degenerate.)'),
 (r'RE:The Zariski topos is coherent(.|\n)*?So\s+is the','The'),
 (r'RE:\(a\) For a complete Boolean algebra \\\(B\\\), every geometric morphism(.|\n)*?In\s+particular \\\(ℰ\\\) has enough points\.\}',r'Then \\(ℰ\\) has enough points: there is a set of points \\(p\\) of \\(ℰ\\) such that an arrow \\(f\\) of \\(ℰ\\) is an isomorphism as soon as every \\(p^{*}(f)\\) is a bijection.}'),
 (r'RE:\\figVIIItwentytwoExtend\n','')],
'VIII.19':[(r'RE:, and the empty cover of the\s+ring \\\(\\\{0\\\}\\\) would have to be left out of the Zariski topology','')],
})
MDROP['VIII.5']=[]
STMT.pop('VII.28'); STMT['VII.28']=['28.2','28.9','28.10','28.11']; STMT['VIII.3']=['3.8','3.9']
FORCE['V.15']=['15.15']
PRE['VIII.3']=''
RETITLE['VIII.3']='Sheaves as spaces over $X$'
TAKE['VIII.3']=r'A sheaf on \(X\) is the same thing as a space over \(X\) that is locally a copy of \(X\): the sheaf of its sections gives it back, and the germs are its points.'
MDROP['IV.2']=['Reversing']; MDROP['VIII.24']=[]
EDITS['IV.6']=[(' Compare topologies with «Lemma 6.6», not by comparing the numbers \\(d(x, y)\\).','')]
EDITS['VI.9']=[(r'RE:\(This is not about derivability(.|\n)*?if ZFC is consistent\.\)','')]
EDITS['VII.24']=[(r'RE:\\xref\{sec-VII-26\}\{Section 26\}[^.]*\.','')]
EDITS['VII.27'].append((r'RE:\s*\(\\xref\{it-VII-27\.7\}\{Theorem\s+27\.7\},\s+Example\)',''))
EDITS['VII.28']=[(r'RE:,\s+where\s+\\\(B\\\)\s+is a site as in\s+\\xref\{it-VII-26\.7\}\{Definition\s+26\.7\}','')]
EDITS['VIII.9']=[(r"RE:\\xref\{it-VIII-9\.9\}\{Theorem\s+9\.9\} below proves a fact(.|\n)*?\n\n","\n\n")]
EDITS['VIII.14'].append((r'RE:\s*\(compare\s+\\xref\{it-VII-25\.10\}\{[^}]*\}\)',''))
EDITS['VIII.17']+=[(r'RE:\\xref\{sec-VIII-21\}\{Section\s+21\} replaces[^.]*\.',''),(r'RE:\\xref\{sec-VII-14\}\{Book\s+VII, sections\s+14\}\s+and\s+\\xref\{sec-VII-15\}\{15\}',r'\\xref{sec-VII-14}{Book VII, section 14}')]
EDITS['VIII.22'].append((r'RE:In \\\(\\operatorname\{Sh\}\(B\)\\\) every\s+epimorphism splits(.|\n)*?excluded middle\.',''))
EDITS['VIII.23'].append((r'RE:This\s+agrees\s+with\s+the\s+Example of\s+\\xref\{sec-VIII-21\}\{section\s+21\}\.',''))
STMT['VII.28']=['28.2','28.10','28.11']
EDITS['VII.28']=[]
for q in ('VII.24',):
    for D in (STMT,MDROP,TAKE,RETITLE,PRE,EDITS): D.pop(q,None)
EDITS['VII.23']=[(r'RE:We do not prove the \\\(Ω\\\)-axiom here; it follows from the(.|\n)*?below\.',r'We do not prove the \\(Ω\\)-axiom here; \\xref{sec-VIII-7}{Book VIII, section 7}, proves it for all toposes of sheaves.'),
 (r'RE:\\xref\{sec-VII-24\}\{Section 24\}\s+turns this theorem into a definition: sheaves for any topology \\\(j\\\)\.',r'\\xref{sec-VIII-10}{Book VIII, section 10}, turns this theorem into a definition: sheaves for any such arrow \\(j\\).')]
EDITS['VIII.5']=[(r'RE:\\xref\{sec-VII-24\}\{Book VII, section 24\} did this with covering families,\s+for a category with pullbacks\. Here we use sieves: no',r'We describe covers by sieves: no'),
 (r'RE:\\xref\{it-VII-24\.1\}\{[^}]*\} asked for(.|\n)*?version\.\n','')]
EDITS['VIII.6']=[(r'RE:\\xref\{it-VII-24\.2\}\{[^}]*\} defined sheaves with\s+families of arrows and pullbacks\. Sieves make both unnecessary\.\n',''),
 (r'RE:So the sheaves of \\xref\{sec-VII-24\}\{[^}]*\} are the\s+sheaves of \\xref\{it-VIII-6\.1\}\{Definition 6\.1\}\. The','The')]
EDITS['VIII.7']=[(r'RE:This proves the last statement of\s+\\xref\{it-VII-24\.8\}\{[^}]*\}\. ','')]
EDITS['VIII.10']=[(r'RE:\\xref\{it-VII-24\.7\}\{[^}]*\} stated that(.|\n)*?This section proves both, and shows',r'The sheaves for \\(j\\) form a topos, and they have a left exact associated sheaf functor. This section proves the first fact, states the second (\\xref{it-VIII-10.9}{Theorem 10.9}), and shows'),
 (r'RE:\(\\xref\{it-VII-24\.3\}\{[^}]*\}; Mac Lane','(Mac Lane'),
 (r'RE:The first property is equivalent to\s+\\\(j ∘ \{\\operatorname\{true\}\} = \\operatorname\{true\}\\\) by\s+\\xref\{it-VII-24\.4\}\{[^}]*\}\.',
  r'The first property is equivalent to \\(j ∘ {\\operatorname{true}} = \\operatorname{true}\\). Indeed, for \\(A = E\\) it says \\(j ∘ {\\operatorname{true}_{E}} = \\operatorname{true}_{E}\\). Conversely, if this holds for every object, let \\(m\\;{:}\\;A ↣ E\\) be the inclusion. Then \\(m^{-1}(\\operatorname{cl}(A)) = \\operatorname{cl}(m^{-1}(A))\\) is all of \\(A\\), and this says \\(A ⊆ \\operatorname{cl}(A)\\).')]
EDITS['VIII.22'].append((r'RE:\s*\(\\xref\{it-VII-28\.6\}\{[^}]*\}\s+\(\\xref\{sec-VII-28\}\{section\s+28\}\),\s+says \\emph\{finitary site\}\.\)',''))
EDITS['VIII.22'][3]=(EDITS['VIII.22'][3][0],EDITS['VIII.22'][3][1]) 
EDITS['II.6']=[(r'RE:\\xref\{sec-II-7\}\{Section 7\} defines cycles precisely\s+\(\\xref\{it-II-7\.1\}\{Definition 7\.1\}\)\.','')]
EDITS['VIII.16']=EDITS.get('VIII.16',[])+[(r'RE:\\xref\{it-VII-28\.6\}\{[^}]*\} asked in addition that a\s+continuous functor be left exact\. Here the two conditions are kept\s+apart\. \(Mac Lane(.|\n)*?Lemma VII\.5\.3\.\)',''),
 (r'RE:A continuous map factors as a surjection onto its\s+image(.|\n)*?Then\s+we\s+describe\s+the\s+maps\s+from\s+the\s+one-point\s+topos,\s+the\s+points\.',r'What are the ``subspaces'"''"r' of a topos \\(ℰ\\)? They turn out to be the toposes \\(\\operatorname{Sh}_{j}(ℰ)\\) of \\xref{sec-VIII-10}{section 10}. And what are the points of a topos? They are the maps from the one-point topos.'),
 (r'RE:\n\\figVIIIsixteenFactor\n','\n')]
EDITS['VIII.17']+=[(r'RE:This proves the reduction theorem that Book VII only stated\s+\(\\xref\{it-VII-28\.7\}\{[^}]*\}\), and more: \\\(𝒞\\\) need not\s+have finite limits\.\n','')]
EDITS['VIII.23'].append((r'RE:\\\(\\operatorname\{Sh\}\(B\)\\\) is Boolean\s+\(\\xref\{it-VII-28\.9\}\{[^}]*\}\s+\(\\xref\{sec-VII-28\}\{section\s+28\}\)\)',r'\\(\\operatorname{Sh}(B)\\) is Boolean (\\xref{sec-VIII-22}{section 22})'))
EDITS['VIII.22'][2]=(EDITS['VIII.22'][2][0],r'(\\(B\\) may be \\(\\{0\\}\\), when \\(ℰ\\) is degenerate.) The topos \\(\\operatorname{Sh}(B)\\) is Boolean: its truth values are the elements of \\(B\\).')
def ed(q,*a): EDITS.setdefault(q,[]).extend(a)
NOPICK={'II.14':['14.12'],'IV.2':['2.12'],'VIII.6':['6.14'],'VIII.23':['23.11'],'VIII.13':['13.3'],'V.6':['6.3'],'VIII.5':['5.14']}
for b,v in {'II.16':[],'VIII.5':['Taking as'],'IV.3':['Assuming the order'],'VIII.7':['Reading'],'VIII.10':['Taking'],'VIII.23':['Expecting'],'VIII.12':MDROP['VIII.12'],'V.7':[]}.items(): MDROP[b]=v
MDROP['II.16']=[]
MDROP['IV.2']=['Reversing','Forgetting the end']
TAKE.update({
'IV.5':r'A map is continuous when preimages of open sets are open; a homeomorphism matches the open sets of two spaces exactly, and a map into a product is continuous exactly when its components are.',
'VI.2':r'A valuation gives every formula a truth value by recursion from the values of the proposition symbols. Tautologies, consequence and equivalence are defined by quantifying over all valuations.',
'VI.9':r'Intuitionistic logic is natural deduction without RAA, and it is the logic of proofs in the BHK sense, where \(∨\) and \(∃\) must be witnessed. RAA, excluded middle and double negation elimination are equivalent additions that turn it into classical logic.',
'VIII.5':r'A Grothendieck topology chooses covering sieves on every object, containing the maximal ones, stable under pullback and transitive. Open covers, suprema in a complete Heyting algebra and dense sets of conditions are examples.',
'VIII.7':r'In \(\operatorname{Sh}(𝒞, J)\) the truth values at \(C\) are the closed sieves, those that contain everything they cover. So every Grothendieck topos is a topos, its epics are the local surjections, and its subobject lattices are complete Heyting algebras with both quantifiers.',
'VIII.10':r'A topology \(j\) on a topos is the same thing as a natural closure operator on subobjects, and on \(\operatorname{PSh}(𝒞)\) it is the same thing as a Grothendieck topology. The objects with unique extensions along dense monics form a topos with truth values \(\{p\;{:}\;j(p) = p\}\).',
'VIII.15':r'Continuous maps into sober spaces and functors between small categories are geometric morphisms. The tensor product \(P ⊗_{𝒞} A\) computes the left adjoints, and it is left adjoint to \(\operatorname{Hom}\).',
'VIII.23':r'Geometric sequents \(φ ⊢_{x} ψ\), with \(φ\) and \(ψ\) built from \(=\), relations, \(⊤\), \(⊥\), \(∧\), \(∨\) and \(∃\), are preserved by all inverse images. Models and homomorphisms form a category \(\mathrm{Mod}(T, ℰ)\) that is functorial in \(ℰ\), and proofs keep track of the context because sorts may be empty.',
})
RETITLE['IV.2']='Bases'
RETITLE['II.6']='Groups of permutations'
ed('I.14',(r'RE:is the engine of the\s+arithmetic in Part V: the Euclidean algorithm, modular arithmetic(.|\n)*?all start from it\.','is the start of arithmetic modulo \\\\(n\\\\) (\\\\xref{sec-I-16}{section 16}).'),
 (r'RE:When does one integer divide another, what is left over when it does\s+not, and which numbers are the building blocks of all the others\?','When does one integer divide another, and what is left over when it does not?'),
 (r'RE:\n\s*Primes are the atoms of multiplication(.|\n)*?exactly one way\.\n','\n'))
ed('II.10',(r'RE:\s*For finite cyclic groups, the subgroups match the divisors of the order\s+exactly(.|\n)*?divisors of 12\.',''))
ed('II.14',(r'RE:\s*Quotienting an\s+abelian group by its elements of finite order(.|\n)*?except \\\(e\\\)\.',''))
ed('II.16',(r'RE:\s*Almost\s+everything you learned in Parts I to III will be reused\.',''))
ed('II.13',)
ed('IV.4',(r'RE:\(a\) Every simply ordered set is Hausdorff in its order topology; in\s+particular \\\(ℝ\\\) is Hausdorff\.',r'(a) \\(ℝ\\) is Hausdorff.'))
ed('IV.6',(r'RE:\s*\(\\xref\{ex-III-B1\}\{Book\s+III, bridge problem\s+B1\}\)',''))
ed('V.6',(r'RE:\s*The field of quotients of an integral domain(.|\n)*?exercise 6\.3\}\)\.',' In the same way, the inclusion of \\\\(ℤ\\\\) in \\\\(ℚ\\\\) is the universal way of mapping \\\\(ℤ\\\\) injectively into a field.'))
ed('V.4',(r'RE:\s*The field of quotients\s+\(\\xref\{sec-II-19\}(.|\n)*?same\s+kind(.|\n)*?\)\.',''))
ed('V.7',(r'RE:This is the set-level version of the fundamental homomorphism theorem(.|\n)*?linear or continuous\.',r'Quotient groups have the same property: if \\(A\\) is a group and the classes are the cosets of a normal subgroup, one adds that \\(\\bar{g}\\) is a homomorphism when \\(g\\) is.'))
ed('V.13',(r'RE:,?\s*and a quotient space is a\s+coequaliser in \\\(\\mathbf\{Top\}\\\)\s+\(\\xref\{sec-IV-7\}\{[^}]*\}\)',''))
ed('VI.1',(r'RE:\\emph\{Subformulas and rank\.\}(.|\n)*?\+ 1 = 2\\\)\.\s*The','\\\\emph{Brackets.} The'))
ed('VIII.1',(r'RE:exponentials,\s+the Heyting algebra of subpresheaves, and quantifiers along any arrow of\s+presheaves\.','exponentials, and implication and negation for subpresheaves.'))
ed('VIII.2',(r'RE:This section adds the tools used to work with\s+them: a test for subsheaves, gluing, bases, and above all a definition','This section gives a second definition'))
ed('VIII.3',(r'RE:This section proves\s+it\. The proof also produces','This section explains how the two are matched; the longest proof is only in the full book. The construction also produces'))
ed('VIII.5',(r'RE:\s*Galois theory has the same shape(.|\n)*?small open \\\(U\\\)\.',''))
ed('VIII.6',(r'RE:The Zariski\s+topology is\s+subcanonical too;(.|\n)*?structure sheaf\.',''))
ed('VIII.7',(r'RE:, and to recognise a topos in a place where no\s+space is in sight: the actions of a topological group',''),
 (r'RE:A continuous \\\(G\\\)-set is a set on which(.|\n)*?\\figVIIIsevenFixed\n',''))
ed('VIII.8',(r'RE:, and we\s+must then recover an object from its power object(.|\n)*?algebras look\s+like\.','. In \\\\(\\\\mathbf{Set}\\\\), for example, a set can be recovered from its power set: its elements are the smallest non-empty subsets. The full book shows that this works in every topos.'),
 (r'RE:\{Let \\\(ℰ\\\) be a topos\.\n\n\(a\) \\\(P(.|\n)*?\(c\) \\\(ℰ\\\) has all finite colimits\.\}',r'{Every topos has all finite colimits.}'),
 (r'RE:This generalises Paré(.|\n)*?Theorem 21\.8\}\)\. ',''))
ed('VIII.9',(r'RE: In \\\(\\mathbf\{Top\}\\\)\s+a\s+pullback(.|\n)*?quotient map\.','') )
ed('VIII.15',(r'RE:\n\(c\) \\emph\{Coalgebras\.\}(.|\n)*?\\\(V\\\)\.\}','}'),
 (r'RE:\n\(c\) \\\(V ⊣ R\\\)(.|\n)*?∎',' ∎'),(r'RE:First examples: slices, sheaves, coalgebras','First examples: slices and sheaves'))
ed('VIII.16',(r'RE: The\s+model of a surjection(.|\n)*?exercise\s+16\.4\}\)\.',''))
ed('VIII.18',(r'RE:are the same as 2-cells between the\s+corresponding morphisms',r'are the same as natural transformations between the inverse images of the corresponding morphisms'),
 (r'RE:is a group object of\s+\\\(ℰ\\\)\.',r'is a \\emph{group object} of \\(ℰ\\): it has arrows for the multiplication, the unit and the inverse, and they satisfy the group laws.'),
 (r'RE:They are compact, hence closed, and non-empty\.',r'They are closed, as images of the circle under a continuous map (\\xref{sec-IV-9}{Book IV, section 9}, on compact spaces), and non-empty.'))
ed('VIII.22',(r'RE:\\nexttarget\{it-\\bookid-22\.2\}(.|\n)*?onto\s+\\\(X\\\)\.\}\n',''))
ed('VIII.24',(r'RE:\\emph\{Rings, for comparison\.\}(.|\n)*?P_\{k\}\)\\\)\.\n',''))
ed('VIII.29',(r'RE:\s*So does the structure sheaf(.|\n)*?of algebraic\s+geometry\.',''))
ed('VIII.23',(r'RE:, a proof system, and the role of open morphisms',', and a proof system'))
NEED={'VIII.19':r'\xref{sec-VIII-9}{section 9} (images); \xref{sec-VIII-14}{section 14} (what formulas mean in a topos); \xref{sec-II-16}{Book II, section 16} (rings)'}
BOX['VIII.29']=[r'''\borrowed{Modules, in a few lines}{Some examples of this section use modules. A \emph{module} over a commutative ring \(R\) is defined exactly like a vector space (\xref{sec-V-1}{Book V, section 1}), with the ring \(R\) in the place of the field. Elements \(x_{1}\), \(\ldots\), \(x_{n}\) \emph{generate} the module \(M\) if every element of \(M\) is a \emph{linear combination} \(a_{1}x_{1} + \cdots + a_{n}x_{n}\) with \(a_{i} ∈ R\). They are \emph{linearly independent} if such a sum is 0 only when every \(a_{i}\) is 0. \(M\) is \emph{free} with basis \(x_{1}\), \(\ldots\), \(x_{n}\) if both hold. Unlike a vector space, a module may have no basis: \(ℤ_{2}\) is a module over \(ℤ\), and \(2 · x = 0\) for both its elements.

A \emph{sheaf of \(R\)-modules}, for a sheaf of rings \(R\) on \(X\), is a sheaf \(M\) such that every \(M(U)\) is a module over \(R(U)\), compatibly with restriction.}''']
BOX['V.1'][0]=BOX['V.1'][0].replace('of multiples of different elements of \\(B\\) in exactly one way','of multiples of different elements of \\(B\\) (a \\emph{linear combination}) in exactly one way')
ed('I.14',(r'RE:\n\\figIfourteenTree\n','\n'))
NOPICK['IV.2']=['2.11','2.12']; NOPICK['VIII.5']=['5.5','5.14']; NOPICK['VI.1']=['1.10']
ed('IV.3',(r'RE:\(bases, subbases, the order topology\)','(bases, subbases)'))
ed('VIII.23',(r'RE:\\xref\{it-VIII-23\.5\}\{Theorem 23\.5\} says when it does: when(.|\n)*?then \\\(f\\\) is open\.\}\n','In general it does not: the example at the end of this section shows a case.\n'),
 (r'RE:, and by \\xref\{it-VIII-23\.5\}\{Theorem 23\.5\} this point is not open\.','.'))
NOPICK['VIII.23']+=['23.4']
ed('V.1',(r'RE:The Looking ahead paragraphs of Books II--IV prepared this change of viewpoint: a','This is a change of viewpoint: a'))
ed('IV.2',(r'RE:\\mistake\{Expecting a unique decomposition, as in Book III\.\}',r'\\mistake{Expecting a unique decomposition.}'))
ed('VI.2',(r'RE: \(mixed \\xref\{ex-VI-M8\}\{problem M8\}\)',''))
ed('II.9',(r'RE: \(\\xref\{ex-II-9\.3\}\{exercises 9\.3\} to 9\.5\)',''))
STMT['VI.4']=['4.5','4.7']; STMT['VI.8']=['8.1','8.2','8.3','8.4','8.5']
DROPBACK=['VII.7']
ed('VI.7',(r'RE: \(as in Example \(d\)\)',''))
MDROP['VIII.3']=MDROP.get('VIII.3',[])
ed('VIII.3',(r'RE: In the Example \\\(f\(0\) = g\(0\)\\\)\.',''))
EDITS['VIII.19']=[(r'RE: This is equivalent to the usual definition: \\\(R\\\) has exactly one maximal ideal \(\\xref\{ex-VIII-19\.9\}\{[^}]*\}\)\.',''),
 (r'RE:\\emph\{A difference with the book\.\} Mac Lane(.|\n)*?Zariski topology\.',r'Mac Lane and Moerdijk state only (ii). We add (i), as is usual today, so that \\(\\{0\\}\\) is not a local ring. For example, every field is a local ring, and \\(ℤ\\) is not one: neither 3 nor \\(1 − 3 = {−}2\\) is invertible.')]
E=EDITS['VIII.22']
E[0]=('Book VII stated two theorems about surjections without proof. Barr\'s','Two theorems help to prove things about all Grothendieck toposes. Barr\'s')
E.insert(0,('This section proves both.','This section states both. The proofs are in the full book.'))
for i,(o,n) in enumerate(E):
    if o.startswith('RE:The Zariski topos is coherent'): E[i]=(r'RE:The Zariski topos is coherent(.|\n)*?So is the classifying topos of every geometric theory with finite disjunctions',r'The classifying topos of every geometric theory with finite disjunctions is coherent')
ed('VIII.29',(r'RE: The name fits, because the self-indexing(.|\n)*?is a stack \(\\xref\{it-VIII-28\.7\}\{[^}]*\}\)\.',''))
NOPICK['VI.1']=['1.2','1.10']; NOPICK['VI.2']=['2.7','2.10','2.8'] ; NOPICK['IV.2']=['2.12']
EDITS['I.14']=[EDITS['I.14'][0]]
MDROP['I.14']=[r"\emph{``If"]
TAKE['I.14']=r'Divisibility is about writing \(b = ak\). Division with a unique remainder and prime factorisation are the two basic tools.'
ed('VI.5',(r'RE: the front matter called it the difference between the object language and the metalanguage\.',r' it is the difference between the \\emph{object language}, whose formulas we study, and the \\emph{metalanguage}, the ordinary language in which we speak about them.'))
ed('VIII.14',(r'RE:\(the Cohen topos\)','(double negation)'))
ed('VIII.13',(r'RE:\(double negation sheaves\)','(double negation)'))
ed('VII.21',(r'RE:, and in \\\(\\mathbf\{Top\}\(I\)\\\) all locally constant functions \\\(I → ℕ\\\)\.','.'))
ed('VII.23',(r'RE:The sheaf of locally constant functions into',r'A function on a space is \\emph{locally constant} if every point has a neighbourhood on which the function is constant. The sheaf of locally constant functions into'))
ed('VII.28',(r'RE:an adjoint pair whose left adjoint is left exact\.',r'an adjoint pair whose left adjoint is \\emph{left exact}, which means that it preserves finite limits.'),
 (r'RE:\\emph\{Global sections\.\} If',r'\\emph{Global sections.} A \\emph{global section} of an object \\(a\\) is an arrow \\(1 → a\\); for a sheaf on a space, it is an element over the whole space. If'))
