{
const G4 = { 'x₁': 'y₁', 'x₂': 'y₁', 'x₃': 'y₂', 'x₄': 'y₃' }, NX = Object.keys(G4), NY = ['y₁', 'y₂', 'y₃'];
const Vp = { u: [60, 54], w: [60, 176], v: [175, 115], x: [345, 54], y: [345, 176] }, Ed = { a: ['u', 'v'], b: ['v', 'w'], c: ['w', 'u'], d: ['v', 'x'], e: ['x', 'y'], h: ['y', 'v'] };
let A = [], mode = 'set', dbl = false; const el = () => mode === 'set' ? NX : mode === 'graph' ? [...Object.keys(Vp), ...Object.keys(Ed)] : [...NX, ...NY], im = x => mode === 'set' ? [] : mode === 'graph' ? (Ed[x] ? [...new Set(Ed[x])] : []) : (G4[x] ? [G4[x]] : []);
const neg = s => el().filter(x => !has(s, x) && im(x).every(y => !has(s, y))), miss = () => { const n = neg(A); return el().filter(x => !has(A, x) && !has(n, x)); };
const toggle = x => { if (has(A, x)) A = A.filter(y => y !== x && !has(im(y), x)); else A = cup([...A, x], im(x)); };
function draw() {
  let s = '', h = 250; const n = neg(A), m = miss(), nn = neg(n), dn = mode === 'dn', look = x => has(A, x) ? 'you' : dn ? (has(nn, x) ? 'c0' : 'card') : has(n, x) ? 'math' : 'card';
  const pt = (x, px, py) => PT(x, px, py, x, { f: look(x), tf: look(x) === 'card' || look(x) === 'c0' ? 'ink' : 'on', on: has(A, x), dash: look(x) === 'card' ? '4 4' : '' });
  if (mode === 'set') { s += BX(30, 50, 380, 90, { r: 45 }); NX.forEach((x, i) => s += pt(x, 90 + i * 87, 95)); h = 180; }
  else if (mode === 'graph') { s += BX(14, 8, 412, 216, { r: 26 }); for (const k in Ed) { const [P1, P2] = Ed[k].map(q => Vp[q]), t = Math.atan2(P2[1] - P1[1], P2[0] - P1[0]), g = k === 'a' || k === 'd' ? -1 : 1, L = look(k); s += `<g role="button" tabindex="0" data-k="${k}" aria-label="edge ${k}" aria-pressed="${has(A, k)}">` + S('path', { d: `M${P1}L${P2}`, stroke: 'transparent', 'stroke-width': 30 }) + AR(...P1, ...P2, L === 'card' ? 'soft' : L, L === 'card' ? 2 : 5, { dash: L === 'card' ? '5 6' : '' }) + T((P1[0] + P2[0]) / 2 - 16 * g * Math.sin(t), (P1[1] + P2[1]) / 2 + 16 * g * Math.cos(t) + 5, k, { i: 1 }) + '</g>'; } for (const v in Vp) s += pt(v, ...Vp[v]); h = 232; }
  else { s += BX(74, 30, 76, 232, { r: 34 }) + BX(290, 30, 76, 232, { r: 34 }) + T(112, 20, 'now') + T(328, 20, 'later'); NX.forEach((x, i) => s += AR(112, 62 + i * 56, 328, 72 + NY.indexOf(G4[x]) * 74, 'soft', 1.8)); NX.forEach((x, i) => s += pt(x, 112, 62 + i * 56)); NY.forEach((y, i) => s += pt(y, 328, 72 + i * 74)); h = 272; }
  const L = z => set(el().filter(x => has(z, x)).map(I));
  return { h, svg: s, live: dn ? `<p><i>A</i> = ${Y(L(A))}, &nbsp;−<i>A</i> = ${L(n)}</p><p>−−<i>A</i> = ${B(L(nn))} ${same(nn, A) ? '= <i>A</i>' : ': larger than <i>A</i>'}</p>` : `<p><i>A</i> = ${Y(L(A))} (orange), &nbsp;−<i>A</i> = ${B(L(n))} (blue)</p><p>In neither (dashed): ${m.length ? Y(L(m)) : B('nothing')}</p>` };
}
page({ draw, pick: toggle, steps: [
 { name: 'A set', title: 'The complement in an ordinary set', enter() { mode = 'set'; A = []; },
   ask: 'Choose a part <i>A</i>. Its complement −<i>A</i> is the largest part that has nothing in common with <i>A</i>. In a set, do <i>A</i> and −<i>A</i> together always make everything?',
   options: ['Yes', 'No'], right: 0, hint: 'Click the elements.',
   tasks: [{ t: 'Choose a part with 2 elements.', ok: () => mode === 'set' && A.length === 2, show() { A = ['x₁', 'x₃']; } }],
   found: 'Each element is orange or blue. Nothing is left over. This is the law “<i>p</i> or not <i>p</i>” in the world of sets.', remember: '−<i>A</i> is the largest part that does not touch <i>A</i>.' },
 { name: 'Now and later', title: 'The same question with time', enter() { mode = 'time'; A = []; },
   ask: 'Now a part must be respected by time: who is in it now, is in it later. Can an element be neither in <i>A</i> nor in −<i>A</i>?',
   options: ['Yes', 'No'], right: 0, hint: 'Click elements on both sides.',
   tasks: [{ t: 'Make an <i>A</i> with at least 2 elements in neither part.', ok: () => mode === 'time' && miss().length >= 2, show() { A = ['y₁']; } }],
   found: 'The elements <i>x</i>₁ and <i>x</i>₂ are not in <i>A</i> now, but they arrive in <i>A</i> later. So they cannot be in −<i>A</i>, which never touches <i>A</i>. They are the elements with the truth value ½.', remember: 'Who will be in <i>A</i> later is in neither part today.' },
 { name: 'A graph', title: 'The same question for a graph', enter() { mode = 'graph'; A = []; },
   ask: 'A part of a graph that has an edge also has its ends. Take a part <i>A</i> and the largest part −<i>A</i> that does not touch it. Which things can be in neither?',
   options: ['Vertices', 'Edges', 'Both'], right: 1, hint: 'Click edges and vertices.',
   tasks: [{ t: 'Make exactly 3 edges belong to neither part.', ok: () => mode === 'graph' && miss().length === 3, show() { A = ['x', 'y']; } }],
   found: 'A vertex is in <i>A</i>, or it can be put into −<i>A</i>. But an edge with one end in <i>A</i> is stuck: it cannot be in −<i>A</i>, because its end would come with it. Also an edge with both ends in <i>A</i>, but itself not in <i>A</i>, is in neither part.', remember: 'The edges on the border are in neither part.' },
 { name: 'Twice', title: '“Not” taken twice', enter() { mode = 'dn'; A = []; },
   ask: 'Back to now and later. Take the complement of the complement: −−<i>A</i>. What do you get?',
   options: ['Always <i>A</i>', '<i>A</i>, perhaps with more elements'], right: 1, hint: 'The light orange elements are in −−<i>A</i>, but not in <i>A</i>.',
   tasks: [{ t: 'Find an <i>A</i> where −−<i>A</i> is larger.', ok: () => mode === 'dn' && !same(neg(neg(A)), A), show() { A = ['y₁', 'y₃', 'x₄']; } }],
   found: '−−<i>A</i> also contains everybody who will be in <i>A</i> later. So −− changes “now” into “now or later”. A topos where −−<i>A</i> = <i>A</i> for all parts is called <b>Boolean</b>; sets are like this, sets with time are not.', remember: '<i>A</i> ⊆ −−<i>A</i>. Equality for all parts means: the topos is Boolean.' }] });
}
