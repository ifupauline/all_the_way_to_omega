{
let a = [3, 4, 3, 2, 3], b = [1, 4, 4, 3], n = 3, c1 = 2, c2 = 4, mode = 'glue'; const X = i => 34 + i * 62, Yy = v => 170 - v * 24, seen = new Set(), tA = [3, 4];
/* a lives on places 0..4, b on places 3..6; they overlap on 3..4 */
const line = (v, from, st, w, dash) => P('M' + v.map((z, i) => `${X(from + i)} ${Yy(z)}`).join('L'), { st, w, dash });
function draw() {
  let s = '', live = '', tools = '', h = 262;
  if (mode === 'glue') { const ok = a[3] === b[0] && a[4] === b[1]; s += BX(14, 8, 412, 176, { r: 16 }) + S('rect', { x: X(3), y: 9, width: X(4) - X(3), height: 174, fill: 'var(--mathbg)' }) + line(a, 0, 'ink', 4) + line(b, 3, 'you', 4, ok ? '' : ''); if (ok) s += line([...a, ...b.slice(2)], 0, 'math', 10) + line(a, 0, 'ink', 3) + line(b, 3, 'you', 3);
    b.forEach((z, i) => s += DR('b' + i, X(3 + i), Yy(z), 8, 'you', 'second function at place ' + (3 + i))); s += LN(X(0), 206, X(4), 206, 'ink', 6, '', 'butt') + T(X(1.4), 228, 'U', { i: 1 }) + LN(X(3), 216, X(6), 216, 'you', 6, '', 'butt') + T(X(5.2), 240, 'V', { i: 1, f: 'you' }) + T(X(3.5), 246, 'common part', { s: 14, f: 'math' });
    live = `<p>On the common part: ${ok ? B('the two functions are equal.') + ' So they come from exactly one function on <i>U</i> ∪ <i>V</i> (blue).' : Y('they are different.') + ' No function on the whole has both pieces.'}</p>`; h = 256; }
  if (mode === 'bound') { const x = i => 30 + i * 46, f = z => Math.min(8, z * z * .11 + .3), yy = v => 190 - v * 21; s += LN(20, 190, 424, 190, 'soft', 2); for (let i = 0; i < n; i++) { const p = range(13).map(k => i + k / 8).filter(z => z <= 8.4); s += P('M' + p.map(z => `${x(z)} ${yy(f(z))}`).join('L'), { st: ['c0', 'c1', 'c2', 'c3'][i % 4], w: 9 }) + LN(x(i), 204 + (i % 2) * 10, x(Math.min(8.4, i + 1.5)), 204 + (i % 2) * 10, ['c0', 'c1', 'c2', 'c3'][i % 4], 6, '', 'butt'); } const m = f(Math.min(8.4, n + .5)); s += LN(20, yy(m), 424, yy(m), 'you', 2, '6 5') + T(410, yy(m) - 6, 'limit for these pieces', { a: 'end', s: 14, f: 'you' });
    tools = rng('n', `Number of pieces: ${n}`, 1, 8, n); if (n === 8) seen.add('b'); live = `<p>Each piece stays below some limit. All ${n} pieces together: limit ${Y((m).toFixed(1))}.</p><p>${n === 8 ? 'The function goes on like this without end, and no limit works for all the pieces.' : 'Add more pieces.'}</p>`; h = 226; }
  if (mode === 'const') { const ok = c1 === c2; s += BX(14, 8, 412, 176, { r: 16 }) + LN(X(0), Yy(c1), X(2.4), Yy(c1), 'ink', 6) + LN(X(3.6), Yy(c2), X(6), Yy(c2), 'you', 6) + LN(X(0), 210, X(2.4), 210, 'ink', 6, '', 'butt') + LN(X(3.6), 210, X(6), 210, 'you', 6, '', 'butt') + T(X(1.2), 234, 'U', { i: 1 }) + T(X(4.8), 234, 'V', { i: 1, f: 'you' }); tools = rng('c1', `Constant on <i>U</i>: ${c1}`, 0, 6, c1) + rng('c2', `Constant on <i>V</i>: ${c2}`, 0, 6, c2); seen.add(ok ? 'eq' : 'ne'); live = `<p>The two pieces do not meet, so they agree: there is nothing to check.</p><p>Is the glued function constant? ${ok ? B('Yes') : Y('No: it has two values.')}</p>`; h = 244; }
  return { h, svg: s, tools, live };
}
page({ draw, pick(k, v) { if (k === 'n') n = v; else if (k === 'c1') c1 = v; else c2 = v; }, drag(k, x, y) { b[+k[1]] = clamp(Math.round((170 - y) / 24), 0, 6); },
steps: [
 { name: 'Glue', title: 'Two pieces of a function', enter() { mode = 'glue'; b = [1, 4, 5, 3]; },
   ask: 'One continuous function lives on <i>U</i> (dark), another on <i>V</i> (orange). When do they come from one continuous function on <i>U</i> and <i>V</i> together?',
   options: ['Always', 'When they are equal on the common part', 'When they touch at one point'], right: 1, hint: 'Drag the orange points.',
   tasks: [{ t: 'Make them fit.', ok: () => mode === 'glue' && a[3] === b[0] && a[4] === b[1], show() { b = [2, 3, 5, 3]; } }],
   found: 'If they agree on the common part, there is a function on the whole, and there is only one: its values are already given everywhere. A presheaf where this always works, for every cover, is a <b>sheaf</b>.', remember: 'Sheaf: pieces that agree come from exactly one whole.' },
 { name: 'Bounded', title: 'Functions with a limit', enter() { mode = 'bound'; n = 2; seen.clear(); },
   ask: 'A function is <b>bounded</b> when its values stay below some limit. Take infinitely many bounded pieces that agree where they meet. Is the glued function always bounded?',
   options: ['Yes', 'No'], right: 1, hint: 'Add pieces with the slider.',
   tasks: [{ t: 'Glue 8 pieces.', ok: () => mode === 'bound' && seen.has('b'), show() { n = 8; } }],
   found: 'Each piece has its own limit, but the limits grow. “Bounded” is not something that you can check near each point. So bounded functions make a presheaf, but not a sheaf. “Continuous” can be checked near each point, and there it works.', remember: 'A property gives a sheaf when you can check it locally.' },
 { name: 'Constant', title: 'Constant functions', enter() { mode = 'const'; c1 = 3; c2 = 3; seen.clear(); },
   ask: 'Take the functions that are constant. <i>U</i> and <i>V</i> do not meet. You have a constant function on each. Do they always come from a constant function on <i>U</i> ∪ <i>V</i>?',
   options: ['Yes', 'No'], right: 1, hint: 'Move the sliders.',
   tasks: [{ t: 'Find two pieces that agree, but do not glue to a constant function.', ok: () => mode === 'const' && seen.has('ne'), show() { c1 = 2; c2 = 5; } }],
   found: 'The glued function is constant on each piece, but not on the whole. To repair this, you take the functions that are constant <b>near each point</b> (locally constant). This repair is called sheafification, and it has its own page.', remember: 'Constant: not a sheaf. Locally constant: a sheaf.' }] });
}
