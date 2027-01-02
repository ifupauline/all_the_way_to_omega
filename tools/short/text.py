OPENING=r'''\begingroup\small\setlength{\parskip}{5pt}\renewcommand{\secname}{How to use this book}\head{What this book is}

This is the short version of \emph{All the Way to \(Ω\)}. It starts from school algebra and ends with the ideas that papers on topos theory use. It assumes nothing. It keeps what the road to toposes needs, and leaves the rest to the full book.

\head{What is different from the full book}

\begin{itemize}
\tightlist
\item \textbf{The numbers are the same.} Section 10 of Book V is section 10 of Book V in both books, and so are all theorems and exercises. So numbers are missing here: after section 2 of Book I comes section 5. Nothing is lost by mistake. You can open the full book at the same number at any time.
\item \textbf{There is no Book III.} It is linear algebra. The little that is needed is in a box in Book V, section 1.
\item \textbf{``In short''} next to a section title means that only a part of the section is here: what later sections use.
\item \textbf{A small F}, as in \full{exercise 6.10}, marks something that is only in the full book. You do not need it to read on.
\item Some theorems are stated without a proof. Then a line says so, and the proof is in the full book.
\end{itemize}

\head{How a section is built}

Each section goes from \textbf{the question} and \textbf{the idea}, in plain words and with a drawing, to precise \textbf{definitions and results}, a \textbf{proof, step by step}, with the reason (\emph{Why?}) under each step, an \textbf{example}, the \textbf{common mistakes} (✕) with their corrections (✓), one sentence to \textbf{remember}, and a few \textbf{exercises}. Unmarked exercises are routine, ◆ marks one that needs an idea, and ★ a challenge. All the answers are at the end of each Book.

\textbf{See it move} is a link to a small page on the web where you can move the idea by hand. The start page is \href{https://ifupauline.github.io/all_the_way_to_omega/}{\color{bl}ifupauline.github.io/all\_the\_way\_to\_omega}.

\head{How to study}

Read the sections in order. Under each title, \textbf{You need} names the earlier sections that it uses. Try every exercise before you read the hint, and read the hint before the answer. For every new definition, ask for one example and one thing that is not an example.

If you already know a Book, do two or three exercises of its last section. If they go well, start with the next Book.

\head{How to move around}

``Theorem 10.1'' is in the same Book; ``Book V, Theorem 10.1'' is in another one. In the PDF, references in blue are links, and so are the numbers of the exercises, which lead to the answers and back. The line at the foot of every page leads to the contents.

\head{Conventions}

\(ℕ = \{0, 1, 2, \ldots\}\) starts at 0. The composite \(g ∘ f\) means ``\(f\) first, then \(g\)''. The symbol \(\mdlgblksquare\) ends a proof.
\endgroup
'''
def P(a,*src): return '\n\n'.join(a)+('\n\n\\vspace{6pt}{\\small\\color{gr}'+src[0]+'\\par}' if src else '')
INTRO={
'0':P([r'This Book goes back to school algebra: numbers, fractions, powers, equations, inequalities and functions. Every rule comes with its reason.',r'If all of it is easy for you, do the exercises marked ◆ and go on.']),
'I':P([r'School mathematics is mostly calculation. From here on it is mostly proof. This Book teaches the language (sets, functions, logic) and the ways to prove something: directly, by cases, by contradiction, by induction. Its last two sections, on bijections and on equivalence relations, return in every later Book.'],r'Based on Kevin Houston, \emph{How to Think Like a Mathematician} (Cambridge University Press, 2009), in its own words and with its own exercises.'),
'II':P([r'A group is a set with one operation that can be undone. It is the first ``structure'' of this book, and it shows how all the others work: objects, the maps that respect them, parts, and quotients. The section on quotient groups is the most important one.'],r'Based on Charles C. Pinter, \emph{A Book of Abstract Algebra} (2nd edition), in its own words and with its own exercises.'),
'IV':P([r'Topology keeps only one thing from geometry: which sets are open. This is enough to say what ``continuous'' and ``near'' mean.',r'For toposes the last two sections matter most. They read open sets as truth values, and they describe a space by its open sets alone. \emph{Book III of the full book, on linear algebra, is not needed here.}'],r'Sections 1--8 are based on James R. Munkres, \emph{Topology} (2nd edition), in their own words and with their own exercises.'),
'V':P([r'Category theory looks at mathematical objects only through the maps between them. Sets, groups and spaces become examples of one language. This Book is the turning point: everything after it is written in this language.',r'Test every definition on examples that you know: sets, groups, spaces, and a small ordered set that you can draw. Expect to read more slowly here. That is normal.'],r'Based on Tom Leinster, \emph{Basic Category Theory} (Cambridge University Press, 2014), and, for sections 18, 19 and 22, on Emily Riehl, \emph{Category Theory in Context}, in its own words and with its own exercises.'),
'VI':P([r'Logic studies proofs and truth as mathematical objects. First comes the logic that everybody uses, where every statement is true or false. Then comes the logic without that rule. It is called intuitionistic, and it is the logic that holds inside a topos.'],r'Based on Dirk van Dalen, \emph{Logic and Structure}, in its own words and with its own exercises.'),
'VII':P([r'A topos is a category that behaves like the category of sets. It has a special object \(Ω\), whose elements are its truth values. In many toposes there are more than two of them.',r'This Book defines toposes, gives the main examples, and finds the logic that lives in each of them.'],r'Based on Robert Goldblatt, \emph{Topoi: The Categorial Analysis of Logic}, in its own words and with its own exercises.'),
'VIII':P([r'The toposes that papers use are toposes of sheaves. A sheaf is made of data that can be restricted to smaller places and glued together again. This Book builds them on any category with a notion of cover. Then it explains how to argue inside a topos as if its objects were sets, and why every geometric theory has a topos that knows all its models.',r'One thing changes: Book VII uses covariant functors, and this Book uses presheaves, which are contravariant. So the arrows of a sieve now go \emph{into} an object.'],r'Based on Saunders Mac Lane and Ieke Moerdijk, \emph{Sheaves in Geometry and Logic} (Springer, 1992), in its own words and with its own exercises.'),
}
