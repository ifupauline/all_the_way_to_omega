{
const SZ = [3, 2, 4, 0, 1], BN = ['u₁', 'u₂', 'u₃', 'u₄', 'u₅'], X = i => 56 + i * 82, Yy = (i, j) => 172 - j * 44; let A = [], Ss = [0], mode = 'ex'; const seen = new Set();
const key = (i, j) => i + ',' + j, ex = () => range(5).filter(i => range(SZ[i]).some(j => has(A, key(i, j)))), fa = () => range(5).filter(i => range(SZ[i]).every(j => has(A, key(i, j))));
function draw() {
  let s = LN(20, 214, 420, 214, 'soft', 3); const E = ex(), F = fa(), adj = mode === 'adj'; range(5).forEach(i => { s += BX(X(i) - 26, 14, 52, 184, { r: 24, f: adj && has(Ss, i) ? 'youbg' : 'paper' }); range(SZ[i]).forEach(j => s += PT(key(i, j), X(i), Yy(i, j), '', { r: 14, f: has(A, key(i, j)) ? (adj ? 'math' : 'you') : 'card', on: has(A, key(i, j)), label: `element ${j + 1} over ${BN[i]}` })); s += (adj ? PT('S' + i, X(i), 214, '', { r: 11, on: has(Ss, i), label: BN[i] }) : C(X(i), 214, 5, 'ink', 'ink')) + T(X(i), 246, BN[i], { i: 1 }); });
  const row = (L, y, t) => { let o = T(14, y - 14, t, { a: 'start', s: 15, f: 'math' }); range(5).forEach(i => o += BX(X(i) - 24, y - 6, 48, 16, { r: 8, f: has(L, i) ? 'math' : 'card', st: has(L, i) ? 'math' : 'line' })); return o; };
  let h = 262, live = ''; const n = L => set(L.map(i => I(BN[i])));
  if (mode === 'ex' || mode === 'both') { s += row(E, 286, '∃: columns that are touched'); h = 306; } if (mode === 'fa') { s += row(F, 286, '∀: columns that are full'); h = 306; } if (mode === 'both') { s += row(F, 334, '∀: columns that are full'); h = 354; }
  if (adj) { s += row(F, 286, '∀: columns that are full'); h = 306; const L = Ss.every(i => range(SZ[i]).every(j => has(A, key(i, j)))), Q = sub(Ss, F); seen.add(L ? 'Y' : 'N'); const c = v => v ? B('yes') : Y('no'); live = `<p>Above: is every point over <i>S</i> in <i>A</i>? ${c(L)}</p><p>Below: is <i>S</i> = ${n(Ss)} inside ∀<i>A</i> = ${n(F)}? ${c(Q)}</p>`; }
  else live = (mode !== 'fa' ? `<p>∃<i>A</i> = ${B(n(E))}: there is a point of <i>A</i> above</p>` : '') + (mode !== 'ex' ? `<p>∀<i>A</i> = ${B(n(F))}: all points above are in <i>A</i></p>` : '');
  return { h, svg: s, live };
}
const col = i => range(SZ[i]).map(j => key(i, j));
page({ draw, pick(k) { if (k[0] === 'S') Ss = flip(Ss, +k[1]).sort(); else A = flip(A, k); },
steps: [
 { name: 'There is', title: 'The shadow that touches', enter() { mode = 'ex'; A = []; },
   ask: 'Points stand in columns over a base. You choose a set <i>A</i> of points above. Its first shadow, ∃<i>A</i>, contains the base points that have <b>some</b> point of <i>A</i> above them. How many points do you need at least to get a shadow with 3 base points?',
   options: ['1', '3', '9'], right: 1, hint: 'Click points.',
   tasks: [{ t: 'Make a shadow of 3 base points with only 3 points.', ok: () => mode === 'ex' && ex().length === 3 && A.length === 3, show() { A = ['0,1', '1,0', '2,3']; } }],
   found: 'One point in a column is enough. This is the image of <i>A</i> under the map that goes straight down. “There is a <i>y</i> above <i>x</i> with …” is nothing else.', remember: '∃ along a map = the image.' },
 { name: 'For all', title: 'The shadow that is full', enter() { mode = 'fa'; A = []; },
   ask: 'The second shadow, ∀<i>A</i>, contains the base points whose <b>whole</b> column lies in <i>A</i>. You have chosen nothing yet. Is this shadow empty?',
   options: ['Yes', 'No'], right: 1, hint: 'Look at the shadow before you click.',
   tasks: [{ t: 'Make ∀<i>A</i> contain exactly <i>u</i>₂, <i>u</i>₄ and <i>u</i>₅.', ok: () => mode === 'fa' && fa().join() === '1,3,4', show() { A = [...col(1), ...col(4)]; } }],
   found: 'Above <i>u</i>₄ there is no point at all. So no point above it can fail, and “all points above <i>u</i>₄ are in <i>A</i>” is true. It is the same rule as “for every <i>x</i> in the empty set”.', remember: '∀ along a map = the full columns. An empty column is full.' },
 { name: 'Both', title: 'Is “for all” smaller than “there is”?', enter() { mode = 'both'; A = []; },
   ask: 'Compare the two shadows. Is ∀<i>A</i> always inside ∃<i>A</i>?',
   options: ['Yes', 'No'], right: 1, hint: 'Think of the empty column.',
   tasks: [{ t: 'Make ∃<i>A</i> as large as possible, but leave ∀<i>A</i> with only one point.', ok: () => mode === 'both' && ex().length === 3 && fa().length === 1, show() { A = ['0,0', '1,0', '2,0']; } }],
   found: 'The column over <i>u</i>₄ is always full and never touched. If every column has at least one point, then ∀<i>A</i> is inside ∃<i>A</i>. This is why “all … are …” does not say that there is one.', remember: '“For all” gives “there is” only when something is there.' },
 { name: 'Best', title: 'What “for all” is for', enter() { mode = 'adj'; A = [...col(1), ...col(2), '0,0']; Ss = [0]; seen.clear(); },
   ask: 'Choose a set <i>S</i> of base points. Two questions. Above: is every point over <i>S</i> in <i>A</i>? Below: is <i>S</i> inside ∀<i>A</i>? Can the answers be different?',
   options: ['Yes', 'No'], right: 1, hint: 'Click base points to change <i>S</i>. You can also change <i>A</i>.',
   tasks: [{ t: 'Get “no” twice, and then “yes” twice, with 2 points in <i>S</i>.', ok: () => mode === 'adj' && seen.has('N') && Ss.length === 2 && sub(Ss, fa()), show() { Ss = [1, 2]; } }],
   found: '∀<i>A</i> is the largest <i>S</i> whose columns all lie in <i>A</i>. In the same way, ∃<i>A</i> is the smallest <i>S</i> whose columns contain <i>A</i>. So “pull back” stands between them: ∃ ⊣ inverse image ⊣ ∀. This definition has no elements in it, and it works in every topos.', remember: '∃ is the best from outside, ∀ the best from inside.' }] });
}
