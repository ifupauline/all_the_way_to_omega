{
/* A = 4 colours-and-shapes, etc. Small sets with maps to a set C of three colours */
const A = ['a₁', 'a₂', 'a₃', 'a₄'], D = ['b₁', 'b₂', 'b₃'], CC = ['c0', 'c1', 'c2'], f = [0, 0, 1, 2], g = [0, 1, 1], g2 = [0, 1, 1, 0], cn = ['orange', 'blue', 'yellow'];
let mode = 'prod', i = 0, j = 0, T1 = [0, 0], T2 = [0, 0]; const seen = new Set();
const fit = (a, b) => mode === 'prod' || (mode === 'eq' ? f[a] === g2[a] : f[a] === g[b]);
function draw() {
  let s = '', live = '', h = 330; const ay = k => 60 + k * 54, pull = mode === 'pull' || mode === 'univ', eq = mode === 'eq';
  if (eq) { s += BX(20, 34, 70, 222, { r: 30 }) + BX(190, 60, 70, 170, { r: 30 }) + BX(330, 34, 90, 222, { r: 24 }) + T(55, 24, 'A', { i: 1 }) + T(225, 50, 'C', { i: 1 }) + T(375, 24, 'the limit', { s: 15, f: 'math' });
    A.forEach((a, k) => { const ok = fit(k); s += AR(55, ay(k), 225, 92 + f[k] * 53, k === i ? 'you' : 'soft', k === i ? 3 : 1.4, { bend: -7 }) + AR(55, ay(k), 225, 92 + g2[k] * 53, k === i ? 'math' : 'soft', k === i ? 3 : 1.4, { bend: 7, dash: '6 5' }); });
    CC.forEach((c, k) => s += C(225, 92 + k * 53, 18, c, 'soft')); A.forEach((a, k) => { s += PT('a' + k, 55, ay(k), a, { on: k === i }); if (fit(k) && seen.has('E' + k)) s += PT('', 375, ay(k), a, { f: 'math' }); });
    seen.add('E' + i); live = `<p>First map (full): ${I(A[i])} ↦ ${cn[f[i]]}. Second map (dashed): ${I(A[i])} ↦ ${cn[g2[i]]}.</p><p>${fit(i) ? B('They agree: this element belongs to the limit.') : Y('They do not agree.')}</p>`; h = 268; }
  else { s += T(88, 20, 'A', { i: 1 }) + BX(54, 30, 68, 222, { r: 30 }) + T(244, 274, 'B', { i: 1 }); const gx = k => 190 + k * 76;
    s += BX(150, 30, 232, 222, { r: 16 }); A.forEach((a, k) => D.forEach((b, m) => { const ok = fit(k, m), me = k === i && m === j && mode !== 'univ', got = seen.has(k + ',' + m); s += BX(gx(m) - 34, ay(k) - 24, 68, 48, { r: 10, f: ok ? (got || mode === 'univ' ? 'mathbg' : 'card') : 'card', st: me ? 'you' : ok && got ? 'math' : 'line', w: me ? 3.5 : 1.2 }); s += ok || !pull ? T(gx(m), ay(k) + 5, `${a} ${b}`, { i: 1, s: 15, f: got || mode === 'univ' ? 'math' : 'soft' }) : LN(gx(m) - 6, ay(k) - 6, gx(m) + 6, ay(k) + 6, 'line', 2) + LN(gx(m) + 6, ay(k) - 6, gx(m) - 6, ay(k) + 6, 'line', 2); }));
    const pt = (k, x, y, t, on, c) => pull ? PT(k, x, y, t, { f: CC[c], tf: 'ink', ring: on ? 'you' : '', on }) : PT(k, x, y, t, { on }); A.forEach((a, k) => s += pt('a' + k, 88, ay(k), a, mode !== 'univ' && k === i, f[k])); D.forEach((b, m) => s += pt('b' + m, gx(m), 302, b, mode !== 'univ' && m === j, g[m])); s += BX(150, 278, 232, 48, { r: 24, f: 'none' });
    if (mode !== 'univ') { const ok = fit(i, j); if (ok) seen.add(i + ',' + j); else seen.add('x'); const n = [...seen].filter(x => x.includes(',')).length; live = pull ? `<p>${I(A[i])} is ${cn[f[i]]}, ${I(D[j])} is ${cn[g[j]]}. ${ok ? B('The colours agree: this pair belongs to the limit.') : Y('The colours do not agree.')}</p><p>Found: ${B(n + ' of ' + A.flatMap((_, k) => D.map((_, m) => fit(k, m))).filter(Boolean).length)}</p>` : `<p>Your family: (${I(A[i])}, ${I(D[j])}). No arrows, so no condition.</p><p>Found: ${B(n + ' of 12')}</p>`; }
    else { const okk = range(2).map(t => f[T1[t]] === g[T2[t]]); range(2).forEach(t => { if (okk[t]) s += C(gx(T2[t]) + (t ? 24 : -24), ay(T1[t]) - 14, 7, 'you', 'card', 2) + T(gx(T2[t]) + (t ? 24 : -24), ay(T1[t]) - 10, t ? '2' : '1', { s: 11, f: 'on' }); }); live = range(2).map(t => `<p>Visitor ${t + 1}: goes to ${Y(I(A[T1[t]]))} and ${Y(I(D[T2[t]]))}. ${okk[t] ? `So there is exactly one place for it in the limit: ${B(`(${I(A[T1[t]])}, ${I(D[T2[t]])})`)}.` : 'The colours do not agree: this is not allowed.'}</p>`).join(''); } }
  const tools = mode === 'univ' ? range(2).map(t => `<div><p class="hint">Visitor ${t + 1}: a place in <i>A</i>, a place in <i>B</i></p>${btns([...A.map((a, k) => [`x${t}${k}`, I(a), T1[t] === k]), ...D.map((b, k) => [`y${t}${k}`, I(b), T2[t] === k])])}</div>`).join('') : '';
  return { h, svg: s, tools, live };
}
const cnt = () => [...seen].filter(x => x.includes(',')).length;
page({ draw, pick(k) { if (k[0] === 'a') i = +k[1]; else if (k[0] === 'b') j = +k[1]; else if (k[0] === 'x') T1[+k[1]] = +k[2]; else T2[+k[1]] = +k[2]; },
steps: [
 { name: 'No arrows', title: 'Two sets, no arrows: the product', enter() { mode = 'prod'; i = j = 0; seen.clear(); },
   ask: 'A <b>limit</b> collects all families: one element from each set, so that all arrows agree. Here are a set <i>A</i> with 4 elements and a set <i>B</i> with 3 elements, and no arrows. How many families are there?',
   options: ['7', '12', '1'], right: 1, hint: 'Click one element of <i>A</i> and one of <i>B</i>.',
   tasks: [{ t: () => `Find 4 different families (${Math.min(4, cnt())} of 4).`, ok: () => mode === 'prod' && cnt() >= 4, show() { ['0,0', '0,1', '0,2', '1,1'].forEach(x => seen.add(x)); i = 1; j = 1; } }],
   found: 'Every choice in <i>A</i> goes with every choice in <i>B</i>: 4 · 3 = 12 pairs. This limit is the product <i>A</i> × <i>B</i>.',
   remember: 'No arrows, no condition: the limit is the product.' },
 { name: 'A condition', title: 'Two maps to a third set: the pullback', enter() { mode = 'pull'; i = 0; j = 1; seen.clear(); },
   ask: 'Now both sets have a map to a set of three colours: each element has a colour. A family must agree with the arrows: the two elements must have the <b>same colour</b>. What happens to the 12 pairs?',
   options: ['All of them stay', 'Only the pairs with equal colours stay', 'There is only one left'], right: 1, hint: 'Choose pairs and look at the colours.',
   tasks: [{ t: () => `Find all the families (${cnt()} of 4).`, ok: () => mode === 'pull' && cnt() === 4, show() { ['0,0', '1,0', '2,1', '2,2'].forEach(x => seen.add(x)); i = 2; j = 2; } }],
   found: 'Four pairs are left. The element <i>a</i>₄ has no partner: nobody in <i>B</i> has its colour. This limit is the <b>pullback</b>. If one of the sets is a part of the third set, the pullback is the inverse image of this part.',
   remember: 'An arrow in the diagram is an equation that the family must satisfy.' },
 { name: 'Two arrows', title: 'Two maps from one set: the equaliser', enter() { mode = 'eq'; i = 1; seen.clear(); },
   ask: 'Now there is only one set <i>A</i>, with two maps to the colours. An element belongs to the limit when both maps give it the same colour. What is this limit?',
   options: ['A part of <i>A</i>', 'A set larger than <i>A</i>'], right: 0, hint: 'Click the elements of <i>A</i>, one after the other.',
   tasks: [{ t: 'Test all four elements.', ok: () => mode === 'eq' && range(4).every(k => seen.has('E' + k)), show() { range(4).forEach(k => seen.add('E' + k)); i = 0; } }],
   found: 'The limit is the part of <i>A</i> where the two maps agree: {<i>a</i>₁, <i>a</i>₃}. Solving an equation is exactly this. Products and equalisers are enough to build every limit.',
   remember: 'The equaliser is the set of solutions of “first map = second map”.' },
 { name: 'Best of all', title: 'Why “limit” is the best choice', enter() { mode = 'univ'; T1 = [0, 3]; T2 = [1, 0]; seen.clear(); },
   ask: 'Two visitors each choose a place in <i>A</i> and a place in <i>B</i> with the same colour. In how many ways can you send a visitor to the limit so that it still goes to the same two places?',
   options: ['In exactly one way', 'In several ways', 'Sometimes it is impossible'], right: 0, hint: 'Choose places with equal colours for both visitors.',
   tasks: [{ t: 'Find allowed places for both visitors, not the same for both.', ok: () => mode === 'univ' && range(2).every(t => f[T1[t]] === g[T2[t]]) && (T1[0] !== T1[1] || T2[0] !== T2[1]), show() { T1 = [0, 2]; T2 = [0, 1]; } }],
   found: 'The two places already are an element of the limit. So every allowed pair of maps into <i>A</i> and <i>B</i> is one single map into the limit, and there is exactly one such map. This is the <b>universal property</b>; it describes the limit without speaking about elements.',
   remember: 'A map into a limit = a family of maps that agree.' }] });
}
