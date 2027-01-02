# All the Way to Ω

*From proofs to topos theory, step by step*

**Authors:** [ifupauline](https://github.com/ifupauline) and Claude (AI model by Anthropic)

## What this book is

This is a self-study book in plain English. It starts with the first proofs and ends with the reading of research papers in topos theory.

Many good books cover one part of this road. This one tries to cover the whole road, with one notation, one style, and links between the parts. It is for a reader who works alone and wants to be able to *read* the literature on toposes.

In every topos there is an object called **Ω**, the object of truth values. For ordinary sets it has two elements, true and false; in other toposes it can have more. Ω is also the last letter of the Greek alphabet. So the title means: all the way to the end.

The full book has:

- nine Books, numbered 0 to VIII, and a Companion: 1,947 pages
- about 875 drawings
- each section goes from the question and the idea to the definitions, a proof step by step, an example and the common mistakes
- 15 exercises in most sections, with hints and with all the answers
- one route through all the Books, in thirteen stages; every section is marked *core*, *when needed* or *optional*

## Two versions

| | **[The Short Way to Ω](The_Short_Way_to_Omega.pdf)** | **[All the Way to Ω](All_the_Way_to_Omega.pdf)** |
| --- | --- | --- |
| Pages | 719 | 1,947 |
| For | reading from the first page to the last | looking things up, more proofs, more practice |
| Starts with | school algebra | school algebra |
| Ends with | sheaves, the internal language, classifying toposes | the same, and special topics: forcing, the theorems of Barr, Deligne and Giraud, the Zariski topos, 2-categories, stacks, four papers read together |
| Exercises | 572, all with answers | about 15 in most sections, all with answers |

**If you start from zero, take the short one.** It keeps what the road needs. Sections, theorems and exercises have the same numbers in both books, so you can open the full one at the same number at any time. Where the short book leaves something out that is used later, it gives the definition or the theorem in a few lines. Some long proofs are only in the full book, and the text says so each time.

Download the PDF files to use the links and the bookmarks.

**[See it move](https://ifupauline.github.io/all_the_way_to_omega/)**: 76 small interactive pages for the ideas of the book that are easier to understand when you can move them. Guess first, then click or drag; "Show me" does it for you. 99 sections of the full book, and 66 of the short one, have a link to their page. The pages are in the folder `docs/`.

You do not have to start at the beginning. In the full book, every Book after Book 0 opens with a short self-test, "Am I ready?".

## The books it is based on

Each Book follows one or two published books in the choice and the order of topics. The text is in its own words. Theorems carry the number they have in the source, and exercises taken from or modelled on a source are marked "cf.".

| Book | Topic | Based on |
| --- | --- | --- |
| 0 | Before We Start: school algebra | written from scratch |
| I | Thinking Like a Mathematician | Kevin Houston, *How to Think Like a Mathematician*, Cambridge University Press, 2009 |
| II | Abstract Algebra | Charles C. Pinter, *A Book of Abstract Algebra*, 2nd ed., McGraw-Hill, 1990 (Dover, 2010) |
| III | Linear Algebra | Sheldon Axler, *Linear Algebra Done Right*, 4th ed., Springer, 2024, chapters 1–3 ([free PDF](https://linear.axler.net)) |
| IV | Topology | James R. Munkres, *Topology*, 2nd ed., Prentice Hall, 2000 |
| V | Categories | Tom Leinster, *Basic Category Theory*, Cambridge University Press, 2014 ([free on arXiv](https://arxiv.org/abs/1612.09375)); Emily Riehl, *Category Theory in Context*, Dover, 2016 |
| VI | Logic | Dirk van Dalen, *Logic and Structure*, 5th ed., Springer, 2013 |
| VII | Toposes and Logic | Robert Goldblatt, *Topoi: The Categorial Analysis of Logic*, North-Holland, 1979 (revised 1984; Dover, 2006) |
| VIII | Sheaves, Geometry and Logic | Saunders Mac Lane and Ieke Moerdijk, *Sheaves in Geometry and Logic*, Springer, 1992 |

The **Companion** has the map of the Books, the ideas that return in several of them, a collection of examples, and a guided reading of four papers:

- R. Diaconescu, "Axiom of choice and complementation" (1975)
- S. Abramsky and A. Brandenburger, "The sheaf-theoretic structure of non-locality and contextuality" (2011)
- L. Birkedal, R. E. Møgelberg, J. Schwinghammer and K. Støvring, "First steps in synthetic guarded domain theory" (2012)
- O. Caramello, "Atomic toposes and countable categoricity" (2012)

These books and papers are the real references. This book does not replace them: please read them, and buy them if you can. Their authors and publishers have no part in this project and have not approved it.

## Build

You need TeX Live 2023 or later with XeLaTeX. The text fonts are in `fonts/`.

```sh
latexmk main.tex      # the full book, some minutes
latexmk short.tex     # the short book
latexmk book-V.tex    # one volume alone
```

Without latexmk, run `xelatex main.tex` three times.

## Files

| Path | Content |
| --- | --- |
| `main.tex` | the full book |
| `short.tex`, `short/` | the short book; these files are made from `books/` by a program, see [`tools/short`](tools/short/README.md) |
| `book-0.tex` … `book-VIII.tex`, `companion.tex` | one volume each |
| `books/book-V.tex` | the list of the files of Book V, in order |
| `books/book-V/10-the-yoneda-lemma.tex` | one section, with its exercises and hints |
| `books/book-V/answers/10.tex` | its answers |
| `figures/book-V/10.tex` | its drawings (TikZ) |
| `preamble.tex` | design, colours, and all commands |
| `front/`, `back/` | opening pages, contents, lists, index |

The contents, the list of theorems and the index are ordinary files. If you add a section or change a number, change them too.

<details>
<summary>LaTeX commands used in the text</summary>

| Command | Meaning |
| --- | --- |
| `\sectionpage{number}{title}{notes}` | begins a section |
| `\nexttarget{label}\statement{Theorem 10.1}{name}{source}{text}` | a definition or a theorem |
| `\step{title}{why}{text}` inside `steps` | one step of a proof |
| `\mistake{wrong}{right}` inside `mistakes` | a common mistake |
| `\exercise{10.3}{◆}{source}{text}`, `\hint{10.3}{text}`, `\answer{10.3}{how to find it}{text}` | practice |
| `\drawing{picture}{caption}` | a drawing |
| `\xref{it-V-10.1}{Book V, Theorem 10.1}` | a link: `it-` for statements, `sec-` for sections, `ex-` for exercises |

</details>

## How it was made

ifupauline had the idea, chose the goal, the sources, the design and what to keep, and directed the work. Claude wrote the text, the drawings, the exercises and the LaTeX.

**Read it with a critical eye.** Several rounds of independent AI reviews checked proofs, exercises, references and drawings, but no mathematician has refereed the book. In a text of this length, some errors surely remain. If you find one, please open an issue with the Book, the section and the page.

## Licence

[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/): you may share and adapt this book if you name the authors and say what you changed, make no commercial use of it, and publish your version under the same licence. The full text is in [`LICENSE`](LICENSE).

The licence covers only what is ours in this book. It gives no rights in the published books it is based on: these belong to their authors and publishers. The fonts (XCharter, Fira Sans, DejaVu Sans) have their own free licences: see `fonts/`.
