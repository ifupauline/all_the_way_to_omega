{
const N = 4, XS = ['x₁', 'x₂', 'x₃', 'x₄'], YS = ['y₁', 'y₂', 'y₃', 'y₄'];
const diag = () => range(4).map(i => range(4).map(j => i === [2, 0, 3, 1][j]));
let R = diag(), mode = 'AE', ans = {}, row = null; const tried = new Set(), seen = new Set();
const AE = () => range(4).every(c => range(4).some(r => R[r][c])), EA = () => range(4).some(r => R[r].every(Boolean)), dots = () => R.flat().filter(Boolean).length;
const X = c => 92 + c * 88, Yy = r => 66 + r * 62;
function draw() {
  const bad = row === null ? -1 : range(4).find(c => !R[row][c]); let s = BX(48, 34, 350, 256, { r: 22 });
  const good = range(4).filter(r => R[r].every(Boolean)), empty = range(4).filter(c => !range(4).some(r => R[r][c]));
  if (mode === 'EA' && row !== null) s += BX(54, Yy(row) - 26, 338, 52, { f: 'youbg', st: 'you' });
  if (mode === 'EA' && bad >= 0) s += BX(X(bad) - 38, 40, 76, 244, { f: 'none', st: 'math', w: 3, dash: '7 5' });
  if (mode === 'edit') good.forEach(r => s += BX(54, Yy(r) - 26, 338, 52, { f: 'mathbg', st: 'math' }));
  if (mode === 'not') empty.forEach(c => s += BX(X(c) - 38, 40, 76, 244, { f: 'mathbg', st: 'math' }));
  for (let c = 0; c < 4; c++) s += T(X(c), 22, XS[c], { i: 1 });
  for (let r = 0; r < 4; r++) { s += T(26, Yy(r) + 6, YS[r], { i: 1 });
    for (let c = 0; c < 4; c++) { const me = mode === 'AE' && ans[c] === r, k = r + ',' + c, lab = `${XS[c]}, ${YS[r]}`;
      s += `<g role="button" tabindex="0" data-k="${k}" aria-label="${lab}" aria-pressed="${R[r][c]}">` + S('rect', { class: 'f', x: X(c) - 36, y: Yy(r) - 25, width: 72, height: 50, rx: 12, fill: me ? col(R[r][c] ? 'youbg' : 'none') : 'transparent', stroke: me ? col('you') : 'transparent', 'stroke-width': 2.5 }) + (R[r][c] ? C(X(c), Yy(r), 11, 'ink', 'ink') : C(X(c), Yy(r), 3, 'line', 'line')) + '</g>'; } }
  const a = AE(), e = EA(); if (mode === 'edit') seen.add(`${+a}${+e}`);
  const two = `<p>∀<i>x</i> ∃<i>y</i> (dot at <i>x, y</i>): ${a ? B('true') : Y('false')}</p><p>∃<i>y</i> ∀<i>x</i> (dot at <i>x, y</i>): ${e ? B('true') : Y('false')}</p>`;
  const done = range(4).filter(c => ans[c] !== undefined && R[ans[c]][c]).length;
  return { h: 306, svg: s, live: mode === 'AE' ? `<p>∀<i>x</i> ∃<i>y</i>: for every column there is a row with a dot.</p><p>Columns answered: ${B(done + ' of 4')}</p>` :
    mode === 'EA' ? `<p>∃<i>y</i> ∀<i>x</i>: there is a row with a dot in every column.</p><p>${row === null ? 'Choose a row.' : bad >= 0 ? `You chose ${Y(I(YS[row]))}. Your opponent answers ${B(I(XS[bad]))}: no dot there. ${Y('You lose.')}` : B('You win with this row.')}</p>` :
    mode === 'not' ? `<p>${two.slice(3, two.indexOf('</p>'))}</p><p>Dots: ${B(dots())} ${empty.length ? `, and column ${B(empty.map(c => I(XS[c])).join(', '))} is empty.` : ', and every column has one.'}</p>` : two };
}
const keep = f => { R = f; ans = {}; row = null; };
page({ draw, pick(k) { const [r, c] = k.split(',').map(Number); if (mode === 'AE') ans[c] = r; else if (mode === 'EA') { row = r; tried.add(r); } else R[r][c] = !R[r][c]; },
steps: [
 { name: 'Your answer', title: 'For every column there is a row', enter() { mode = 'AE'; keep(diag()); },
   ask: 'A game with dots. Your opponent chooses a column <i>x</i>. Then <b>you</b> choose a row <i>y</i>. You win if there is a dot. Here each column has exactly one dot. Can you always win?',
   options: ['Yes', 'No'], right: 0, hint: 'Your opponent may choose any column, so prepare an answer for each: click one cell in every column.',
   tasks: [{ t: 'Have a winning answer for all 4 columns.', ok: () => mode === 'AE' && range(4).every(c => ans[c] !== undefined && R[ans[c]][c]), show() { ans = { 0: 2, 1: 0, 2: 3, 3: 1 }; } }],
   found: 'You see the column first, so your row may depend on it. “∀<i>x</i> ∃<i>y</i>” means just this: an answer for every <i>x</i>, and not always the same one.',
   remember: 'In ∀<i>x</i> ∃<i>y</i>, the <i>y</i> may depend on the <i>x</i>.' },
 { name: 'You begin', title: 'There is a row for every column', enter() { mode = 'EA'; keep(diag()); },
   ask: 'The same dots, but now <b>you</b> choose first: a row <i>y</i>. Then your opponent chooses a column <i>x</i>. You win if there is a dot. Can you still win?',
   options: ['Yes', 'No'], right: 1, hint: 'Click a row. The blue frame is the answer of your opponent.',
   tasks: [{ t: () => `Try all four rows (${tried.size} of 4).`, ok: () => tried.size === 4, show() { range(4).forEach(r => tried.add(r)); row = 3; } }],
   found: 'Every row has an empty place, and your opponent finds it. Nothing changed in the picture: only the order of the two choices.',
   remember: 'In ∃<i>y</i> ∀<i>x</i>, one single <i>y</i> must work for all <i>x</i>.' },
 { name: 'Compare', title: 'Which sentence is stronger?', enter() { mode = 'edit'; keep(diag()); seen.clear(); },
   ask: 'Now you may add and remove dots. Each sentence can be true or false. Is there a picture where ∃<i>y</i> ∀<i>x</i> is true, but ∀<i>x</i> ∃<i>y</i> is false?',
   options: ['Yes', 'No'], right: 1, hint: 'Click a cell to add or remove a dot.',
   tasks: [{ t: 'Make both sentences true.', ok: () => mode === 'edit' && seen.has('11'), show() { R = diag(); R[1] = R[1].map(() => true); } }, { t: 'Make both sentences false.', ok: () => seen.has('00'), show() { R = diag(); R[1][3] = false; } }],
   found: 'If one row is full, then every column has a dot in that row. So the second sentence always gives the first. The other direction fails: that was the first picture.',
   remember: '∃<i>y</i> ∀<i>x</i> implies ∀<i>x</i> ∃<i>y</i>, but not the other way round.' },
 { name: 'Not', title: 'When is it false?', enter() { mode = 'not'; keep(diag()); },
   ask: 'To show that “for every column there is a row with a dot” is <b>false</b>, what do you have to find?',
   options: ['A row without dots', 'A column without dots', 'One cell without a dot'], right: 1, hint: 'Put in as many dots as you can.',
   tasks: [{ t: 'Keep the sentence false with 12 dots.', ok: () => mode === 'not' && !AE() && dots() === 12, show() { R = range(4).map(() => [true, true, false, true]); } }],
   found: 'You can fill everything except one column. The sentence is false exactly when there is a column <i>x</i> with no dot in any row: ¬∀<i>x</i> ∃<i>y</i> is the same as ∃<i>x</i> ∀<i>y</i> ¬.',
   remember: '“Not” goes inside and turns every ∀ into ∃ and every ∃ into ∀.' }] });
}
