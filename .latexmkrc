# XeLaTeX, as many runs as the page numbers and links need
$pdf_mode = 5;
$max_repeat = 6;
$xelatex = 'xelatex -interaction=nonstopmode -halt-on-error -file-line-error %O %S';
@default_files = ('main.tex');
