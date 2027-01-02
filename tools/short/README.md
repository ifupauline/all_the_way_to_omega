# How the short book is made

*The Short Way to Ω* (`short.tex` and the folder `short/`) is made from the files of the full book in `books/`. Nobody edits the files in `short/` by hand.

```sh
python3 tools/short/build_short.py   # writes short/ and short.tex again
latexmk short.tex                    # makes the PDF
```

| File | Content |
| --- | --- |
| `plan.py`, `plan2.py` | which sections stay, which parts of them are left out, and which sections are kept "in short" |
| `edits.py` | the corrections where the text of the full book mentions something that is not in the short one; theorems kept without their proof; the boxes on vector spaces and modules |
| `text.py` | the opening page and the introductions of the Books |
| `front.py` | title page, contents, index, list of symbols |
| `core-*.txt` | the five exercises to do first in each section |

The numbers of sections, theorems and exercises are the same as in the full book. `\full{…}` marks a reference to something that is only there.

If you correct a mistake in `books/`, run the program again and both books are corrected. If a sentence that `edits.py` changes is not found any more, the program says so.
