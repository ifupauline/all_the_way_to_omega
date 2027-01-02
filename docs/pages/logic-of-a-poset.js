{
const PO = { one: { t: 'one state', P: [[220, 130]], E: [] }, two: { t: 'two steps', P: [[220, 200], [220, 80]], E: [[0, 1]] }, three: { t: 'three steps', P: [[220, 220], [220, 135], [220, 50]], E: [[0, 1], [1, 2]] }, fork: { t: 'a fork', P: [[220, 200], [120, 80], [320, 80]], E: [[0, 1], [0, 2]] }, dia: { t: 'a diamond', P: [[220, 222], [120, 136], [320, 136], [220, 50]], E: [[0, 1], [0, 2], [1, 3], [2, 3]] } };
let po = 'two', val = { p: [], q: [] }, mode = 'lem'; const seen = new Set();
const ups = k => { const n = PO[k].P.length, r = range(n).map(i => new Set([i])); for (let t = 0; t < 4; t++) PO[k].E.forEach(([a, b]) => r[b].forEach(x => r[a].add(x))); return r.map(s => [...s]); };
const ev = (U, V) => { const neg = S => U.map((u, i) => i).filter(i => U[i].every(j => !has(S, j))), imp = (S, T1) => U.map((u, i) => i).filter(i => U[i].every(j => !has(S, j) || has(T1, j))), { p, q } = V; return { lem: cup(p, neg(p)), dn: imp(neg(neg(p)), p), wl: cup(neg(p), neg(neg(p))), dum: cup(imp(p, q), imp(q, p)) }; };
const LAWS = { lem: '<i>p</i> ∨ ¬<i>p</i>', dn: '¬¬<i>p</i> ⇒ <i>p</i>', wl: '¬<i>p</i> ∨ ¬¬<i>p</i>', dum: '(<i>p</i> ⇒ <i>q</i>) ∨ (<i>q</i> ⇒ <i>p</i>)' };
const upsets = U => range(1 << U.length).map(m => range(U.length).filter(i => m >> i & 1)).filter(s => s.every(i => sub(U[i], s)));
const ALW = {}; for (const k in PO) { const U = ups(k), L = upsets(U); ALW[k] = {}; for (const l in LAWS) ALW[k][l] = L.every(p => L.every(q => ev(U, { p, q })[l].length === U.length)); }
function draw() {
  const U = ups(po), D = mode === 'dum' ? { ...PO[po], P: PO[po].P.map(([x, y]) => [x - 62, y]) } : PO[po], r = ev(U, val), two = mode === 'dum', show = mode === 'lem' ? ['lem', 'dn'] : mode === 'wl' ? ['lem', 'wl'] : ['wl', 'dum']; let s = '';
  D.E.forEach(([a, b]) => s += AR(...D.P[a], ...D.P[b], 'soft', 2.2, { r1: 30, r2: 34 }));
  D.P.forEach(([x, y], i) => { s += C(x, y, 27, 'card', 'soft'); (two ? [['p', -11], ['q', 11]] : [['p', 0]]).forEach(([k, d]) => s += PT(k + i, x + d, y, k, { on: has(val[k], i), r: two ? 11 : 17, s: two ? 15 : 18 })); show.forEach((l, j) => s += T(x + 36, y - 4 + j * 19, (has(r[l], i) ? '✓ ' : '· ') + LAWS[l].replace(/<\/?i>/g, ''), { a: 'start', s: two && l === 'dum' ? 11.5 : 14, f: has(r[l], i) ? 'math' : 'soft' })); });
  seen.add(po + ':' + show.filter(l => r[l].length < U.length).join()); seen.add('at' + po);
  return { h: 262, svg: s, tools: btns(Object.entries(PO).map(([k, o]) => ['=' + k, o.t, k === po])), live: show.map(l => `<p>${LAWS[l]}: with your choice ${r[l].length === U.length ? B('true everywhere') : Y('not true everywhere')}. On this order, for <b>every</b> choice: ${ALW[po][l] ? B('always true') : Y('not always true')}.</p>`).join('') };
}
const go = k => { po = k; val = { p: [], q: [] }; };
page({ draw, pick(k) { if (k[0] === '=') return go(k.slice(1)); const U = ups(po), i = +k.slice(1), v = val[k[0]]; val[k[0]] = has(v, i) ? v.filter(j => !has(U[j], i)) : cup(v, U[i]); },
steps: [
 { name: 'Yes or no', title: '“p or not p”', enter() { mode = 'lem'; go('one'); seen.clear(); },
   ask: 'States with arrows to later states, as in a Kripke model. You choose the order of the states, and where <i>p</i> is known. On which orders is “<i>p</i> or not <i>p</i>” true in every state, for <b>every</b> choice of <i>p</i>?',
   options: ['On all of them', 'Only when no state has a later state', 'Only on the fork'], right: 1, hint: 'Choose an order, then click the letters <i>p</i>.',
   tasks: [{ t: 'On the order with two steps, find a <i>p</i> for which “<i>p</i> ∨ ¬<i>p</i>” is not true everywhere.', ok: () => mode === 'lem' && [...seen].some(x => x.startsWith('two:lem')), show() { go('two'); val.p = [1]; } }],
   found: 'As soon as one state can still change, you can make <i>p</i> true only later, and both laws fail together: “<i>p</i> or not <i>p</i>” and “not not <i>p</i> gives <i>p</i>”. They hold exactly when nothing happens: then each state is an ordinary set.',
   remember: 'Classical logic is the logic of a world where nothing changes.' },
 { name: 'Meeting again', title: 'A weaker law', enter() { mode = 'wl'; go('two'); seen.clear(); },
   ask: 'A weaker law says: “not <i>p</i>, or not not <i>p</i>”. On which of these two orders does it always hold: the fork, or the diamond?',
   options: ['The fork', 'The diamond', 'Both'], right: 1, hint: 'Look also at the words “for every choice” under the picture.',
   tasks: [{ t: 'Break the weaker law on the fork.', ok: () => mode === 'wl' && [...seen].some(x => x.startsWith('fork:') && x.includes('wl')), show() { go('fork'); val.p = [1]; } }, { t: 'Look at the diamond.', ok: () => mode === 'wl' && seen.has('atdia'), show() { go('dia'); val.p = [3]; } }],
   found: 'On the fork, <i>p</i> can come on one way and never on the other, so now you can say neither. In the diamond the two ways meet again: what has become true on one way is true in the end for everybody.',
   remember: '¬<i>p</i> ∨ ¬¬<i>p</i> holds when different futures always meet again.' },
 { name: 'In one line', title: 'Comparing two statements', enter() { mode = 'dum'; go('three'); seen.clear(); },
   ask: 'For any two statements: “<i>p</i> gives <i>q</i>, or <i>q</i> gives <i>p</i>”. Does this always hold in the diamond?',
   options: ['Yes', 'No'], right: 1, hint: 'Each state has a <i>p</i> and a <i>q</i>.',
   tasks: [{ t: 'Break this law in the diamond.', ok: () => mode === 'dum' && [...seen].some(x => x.startsWith('dia:') && x.includes('dum')), show() { go('dia'); val = { p: [1, 3], q: [2, 3] }; } }],
   found: 'If <i>p</i> comes first on the left and <i>q</i> comes first on the right, then at the bottom neither follows from the other. On a straight line of states this cannot happen: one of the two always comes first. So each of these laws says something about the <b>shape</b> of the order.',
   remember: 'A law of logic can be read as a property of the picture.' }] });
}
