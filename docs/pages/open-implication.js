{
/* The line is cut into cells: 0 2 4 … are open pieces, 1 3 5 … are single points. A set of cells is open when each of its points has both neighbours. */
const NC = 13, W0 = 12, Wd = 32, cx = c => W0 + c * Wd + Wd / 2, all = range(NC), isP = c => c % 2 === 1;
const int = s => s.filter(c => !isP(c) || (has(s, c - 1) && has(s, c + 1))), no = s => all.filter(c => !has(s, c)), imp = (u, v) => int(cup(no(u), v)), neg = u => imp(u, []);
let U = [], V = [], Wi = [], mode = 'best', who = 'U'; const so = s => [...s].sort((a, b) => a - b), eq = (a, b) => same(a, b);
const open = (s, c) => { let t; if (has(s, c)) { t = s.filter(x => x !== c); if (!isP(c)) t = t.filter(x => x !== c - 1 && x !== c + 1); } else { t = [...s, c]; if (isP(c)) t = cup(t, [c - 1, c + 1]); } return so(t); };
function bar(s, y, c, name, key) { let o = LN(W0, y, W0 + NC * Wd, y, 'line', 2);
  all.forEach(q => { const on = has(s, q); if (!isP(q)) { if (on) o += LN(cx(q) - Wd * .98, y, cx(q) + Wd * .98, y, c, 11, '', 'butt'); } });
  all.forEach(q => { if (isP(q)) o += C(cx(q), y, 6, has(s, q) ? c : 'card', has(s, q) || has(s, q - 1) || has(s, q + 1) ? c : 'line', 2); });
  if (key) all.forEach(q => o += S('rect', { class: 'f', role: 'button', tabindex: 0, 'data-k': key + q, 'aria-label': (isP(q) ? 'point ' : 'piece ') + q, 'aria-pressed': has(s, q), x: cx(q) - (isP(q) ? 11 : Wd - 11), y: y - 21, width: isP(q) ? 22 : 2 * Wd - 22, height: 42, rx: 8, fill: 'transparent' }));
  return T(W0, y - 22, name, { a: 'start', i: 1, s: 17, f: c }) + o; }
function draw() {
  let s = '', live = '', h = 300;
  if (mode === 'best') { const best = imp(U, V), ok = sub(cap(Wi, U), V), full = eq(Wi, best); s = bar(U, 44, 'you', 'U', 'U') + bar(V, 112, 'you', 'V', 'V') + bar(Wi, 180, ok ? 'math' : 'c7', 'W, your answer', 'W') + bar(cap(Wi, U), 248, 'soft', 'W ∩ U');
    live = `<p><i>W</i> ∩ <i>U</i> inside <i>V</i>: ${ok ? B('yes') : Y('no')}</p><p>${!ok ? '<i>W</i> is too large.' : full ? B('This is the largest possible W.') : '<i>W</i> can still grow.'}</p>`; h = 274; }
  if (mode === 'neg') { const n = neg(U), miss = no(cup(U, n)); s = bar(U, 44, 'you', 'U', 'U') + bar(n, 112, 'math', '¬U: the largest open set that does not touch U') + bar(cup(U, n), 180, 'soft', 'U or ¬U together'); live = `<p>${miss.length ? `Missing: ${Y(rep(miss.length, 'point'))}.` : B('Nothing is missing.')}</p>`; h = 206; }
  if (mode === 'nn') { const n = neg(U), nn = neg(n); s = bar(U, 44, 'you', 'U', 'U') + bar(n, 112, 'math', '¬U') + bar(nn, 180, 'math', '¬¬U') + bar(neg(nn), 248, 'math', '¬¬¬U'); live = `<p>¬¬<i>U</i> ${eq(nn, U) ? 'is the same as <i>U</i>.' : `is larger than <i>U</i>: ${Y(rep(nn.filter(c => !has(U, c)).length, 'point') + ' more')}.`}</p>`; h = 274; }
  return { h, svg: s, live };
}
const R = (a, b) => all.filter(c => c >= a && c <= b);
page({ draw, pick(k) { const c = +k.slice(1); if (k[0] === 'U') U = open(U, c); else if (k[0] === 'V') V = open(V, c); else Wi = open(Wi, c); },
steps: [
 { name: 'U ⇒ V', title: 'The largest set that does the job', enter() { mode = 'best'; U = R(2, 8); V = R(6, 10); Wi = []; },
   ask: 'Here are two open sets <i>U</i> and <i>V</i> on a line. Find an open set <i>W</i>, as large as possible, such that the part of <i>W</i> that lies in <i>U</i> also lies in <i>V</i>. This largest <i>W</i> is called <b><i>U</i> ⇒ <i>V</i></b>. May <i>W</i> contain points outside <i>U</i>?',
   options: ['Yes', 'No'], right: 0, hint: 'Click pieces and points of the line <i>W</i>. (You can also change <i>U</i> and <i>V</i>.)',
   tasks: [{ t: 'Find the largest <i>W</i>.', ok: () => mode === 'best' && U.length > 0 && !eq(imp(U, V), all) && eq(Wi, imp(U, V)), show() { U = R(2, 8); V = R(6, 10); Wi = imp(U, V); } }],
   found: 'Outside <i>U</i> there is no condition, as in “if it rains, I take my umbrella”: on a dry day the promise is never broken. Inside <i>U</i> you must be in <i>V</i>. Then take away the end points that have no open room around them, because <i>W</i> must be open.',
   remember: '<i>W</i> ∩ <i>U</i> ⊆ <i>V</i> exactly when <i>W</i> ⊆ (<i>U</i> ⇒ <i>V</i>).' },
 { name: '¬U', title: '“Not U” must be open too', enter() { mode = 'neg'; U = []; },
   ask: '¬<i>U</i> is <i>U</i> ⇒ ∅: the largest open set that does not touch <i>U</i>. Put <i>U</i> and ¬<i>U</i> together. Do you always get the whole line?',
   options: ['Yes, a point is in <i>U</i> or not', 'No, some points can be missing'], right: 1, hint: 'Choose an open set <i>U</i>.',
   tasks: [{ t: 'Find a <i>U</i> with exactly 2 missing points.', ok: () => mode === 'neg' && no(cup(U, neg(U))).length === 2, show() { U = R(4, 8); } }],
   found: 'The missing points are the edge of <i>U</i>. Such a point is not in <i>U</i>, but every open set around it touches <i>U</i>, so it is not in ¬<i>U</i> either. For open sets, “<i>U</i> or not <i>U</i>” is not always everything.',
   remember: 'With open sets, the law “<i>p</i> or not <i>p</i>” fails at the edge.' },
 { name: '¬¬U', title: '“Not not U” fills small holes', enter() { mode = 'nn'; U = R(2, 10); },
   ask: 'Take “not” twice. Do you come back to <i>U</i>?',
   options: ['Yes, always', 'You may get more than <i>U</i>', 'You may get less than <i>U</i>'], right: 1, hint: 'Change <i>U</i>. Try to take away a single point.',
   tasks: [{ t: 'Find a <i>U</i> where ¬¬<i>U</i> is larger than <i>U</i>.', ok: () => mode === 'nn' && !eq(neg(neg(U)), U), show() { U = R(2, 10).filter(c => c !== 5); } }],
   found: 'A hole of one single point is too small for an open set, so ¬<i>U</i> cannot see it. Therefore ¬¬<i>U</i> fills it. A third “not” changes nothing more: ¬¬¬<i>U</i> = ¬<i>U</i>, always.',
   remember: '<i>U</i> ⊆ ¬¬<i>U</i>, and the holes without room inside are filled.' }] });
}
