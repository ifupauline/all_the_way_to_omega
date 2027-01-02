{
let ph = [1, 1], v = [2, 0], w = [2, 1], mode = 'fun'; const vals = new Set(), Lx = 112, Rx = 338, Cy = 130, U = 23;
let A = [[1, 1], [0, 1]]; const TT = p => [A[0][0] * p[0] + A[0][1] * p[1], A[1][0] * p[0] + A[1][1] * p[1]], ev = (f, p) => f[0] * p[0] + f[1] * p[1], back = f => [f[0] * A[0][0] + f[1] * A[1][0], f[0] * A[0][1] + f[1] * A[1][1]];
const px = (cx, p) => [cx + p[0] * U, Cy - p[1] * U], m = z => String(z).replace('-', '−'), form = f => `(<i>x</i>, <i>y</i>) ↦ ${m(f[0])}<i>x</i> + ${m(f[1])}<i>y</i>`.replace('+ −', '− ');
function levels(cx, f, clip) { let s = ''; const n2 = f[0] ** 2 + f[1] ** 2; if (n2) for (let c = -14; c <= 14; c++) { const p = [f[0] * c / n2, f[1] * c / n2], d = [-f[1], f[0]], k = 9 / Math.sqrt(n2); const A1 = px(cx, [p[0] - d[0] * k, p[1] - d[1] * k]), B1 = px(cx, [p[0] + d[0] * k, p[1] + d[1] * k]); s += LN(...A1, ...B1, c ? 'c1' : 'math', c ? 1.6 : 3); const q = px(cx, p); if (Math.abs(p[0]) < 3.9 && Math.abs(p[1]) < 3.9) s += C(...q, 9, 'paper', 'paper') + T(q[0], q[1] + 5, m(c), { s: 13, f: 'math' }); } return `<g clip-path="url(#${clip})">${s}</g>`; }
function draw() {
  let s = '<defs><clipPath id="cl"><rect x="12" y="30" width="200" height="200" rx="14"/></clipPath><clipPath id="cr"><rect x="238" y="30" width="200" height="200" rx="14"/></clipPath><clipPath id="cm"><rect x="125" y="30" width="200" height="200" rx="14"/></clipPath></defs>';
  const ar = (cx, p, c, l) => (p[0] || p[1] ? AR(...px(cx, [0, 0]), ...px(cx, p), c, 3.5, { r1: 0, r2: 0 }) : '') + T(px(cx, p)[0] + 15, px(cx, p)[1] - 10, l, { i: 1, b: 1 });
  if (mode === 'fun') { const X = 225; s += T(X, 20, 'W', { i: 1 }) + BX(125, 30, 200, 200, { r: 14 }) + levels(X, ph, 'cm') + ar(X, w, 'you', 'w') + DR('w', ...px(X, w), 9, 'you', 'the vector w'); vals.add(ev(ph, w) + (w[0] || w[1] ? '' : 'z')); }
  else { const tp = back(ph); s += T(112, 20, 'V', { i: 1 }) + T(338, 20, 'W', { i: 1 }) + BX(12, 30, 200, 200, { r: 14 }) + BX(238, 30, 200, 200, { r: 14 }) + levels(Lx, tp, 'cl') + levels(Rx, ph, 'cr') + ar(Lx, v, 'you', 'v') + ar(Rx, TT(v), 'ink', 'Tv') + AR(196, 252, 254, 252, 'you', 2.5, { r1: 0, r2: 0 }) + T(184, 258, 'vectors', { a: 'end', f: 'you', s: 16 }) + AR(254, 276, 196, 276, 'math', 2.5, { r1: 0, r2: 0 }) + T(266, 282, 'measurements', { a: 'start', f: 'math', s: 16 }) + DR('v', ...px(Lx, v), 9, 'you', 'the vector v'); }
  const F = [[1, 0], [0, 1], [1, 1], [1, -1], [2, 1]], tools = btns(F.map((f, i) => ['f' + i, form(f).replace('(<i>x</i>, <i>y</i>) ↦ ', '').replace('1<i>x', '<i>x').replace('1<i>y', '<i>y').replace(' + 0<i>y</i>', '').replace('0<i>x</i> + ', ''), f.join() === ph.join()]));
  return { h: mode === 'fun' ? 242 : 292, svg: s, tools: '<p class="hint">The measurement <i>φ</i> on <i>W</i>:</p>' + tools, live: mode === 'fun' ? `<p><i>w</i> = ${Y(`(${m(w[0])}, ${m(w[1])})`)}, &nbsp;<i>φ</i>(<i>w</i>) = ${B(m(ev(ph, w)))}: the line on which the arrow ends</p>` :
    `<p>Move, then measure: <i>φ</i>(<i>Tv</i>) = ${B(m(ev(ph, TT(v))))}</p><p>Measure at once in <i>V</i>: (<i>φ</i> ∘ <i>T</i>)(<i>v</i>) = ${B(m(ev(back(ph), v)))}${back(ph).every(z => !z) ? '. The measurement on <i>V</i> is 0 everywhere.' : ''}</p>` };
}
const F = [[1, 0], [0, 1], [1, 1], [1, -1], [2, 1]], g = (z, c) => clamp(Math.round((z - c) / U), -4, 4); let moved = new Set();
page({ w: 450, draw, pick(k) { ph = F[+k.slice(1)]; if (mode === 'back') moved.add(k); }, drag(k, x, y) { const q = clamp(Math.round((Cy - y) / U), -4, 4); if (k === 'w') w = [g(x, 225), q]; else v = [g(x, Lx), q]; },
steps: [
 { name: 'Measure', title: 'A functional measures vectors', enter() { mode = 'fun'; ph = F[2]; w = [2, 1]; vals.clear(); },
   ask: 'A <b>functional</b> <i>φ</i> gives each vector one number, in a linear way. Draw it as parallel lines: the number of a vector is the line on which its arrow ends. Is there a vector, not 0, that gets the number 0?',
   options: ['Yes, a whole line of them', 'No, only the vector 0'], right: 0, hint: 'Drag the end of <i>w</i>.',
   tasks: [{ t: 'Find a vector with <i>φ</i>(<i>w</i>) = −2.', ok: () => vals.has('-2'), show() { w = [-1, -1]; } }, { t: 'Find a vector, not 0, with <i>φ</i>(<i>w</i>) = 0.', ok: () => vals.has('0'), show() { w = [2, -2]; } }],
   found: 'A functional looks at only one direction. Along the thick line it sees nothing. Lines that are close together mean large numbers.',
   remember: 'Think of a functional as a ruler made of parallel lines.' },
 { name: 'Pull back', title: 'The measurement travels backwards', enter() { mode = 'back'; A = [[1, 1], [0, 1]]; ph = F[0]; v = [1, 2]; moved.clear(); },
   ask: 'The map <i>T</i> carries vectors from <i>V</i> to <i>W</i>. You have a ruler only on <i>W</i>. How do you measure a vector <i>v</i> of <i>V</i>?',
   options: ['Carry <i>v</i> to <i>W</i> and measure it there', 'Carry the ruler forward with <i>T</i>', 'It is impossible'], right: 0, hint: 'Change the ruler <i>φ</i> on the right, and drag <i>v</i> on the left.',
   tasks: [{ t: () => `Try three rulers on <i>W</i>, and watch the ruler that appears on <i>V</i> (${Math.min(3, moved.size)} of 3).`, ok: () => mode === 'back' && moved.size >= 3, show() { ph = F[3]; ['f0', 'f1', 'f3'].forEach(k => moved.add(k)); } }],
   found: 'Every ruler <i>φ</i> on <i>W</i> gives a ruler <i>φ</i> ∘ <i>T</i> on <i>V</i>. So vectors go from <i>V</i> to <i>W</i>, and measurements go from <i>W</i> to <i>V</i>. The map that sends <i>φ</i> to <i>φ</i> ∘ <i>T</i> is the <b>dual map</b> of <i>T</i>.',
   remember: 'Things go forward, questions about things go backward.' },
 { name: 'What is not seen', title: 'A ruler that sees nothing', enter() { mode = 'zero'; A = [[1, 2], [1, 2]]; ph = F[0]; v = [1, 1]; },
   ask: 'Now <i>T</i> sends the whole plane <i>V</i> onto one line in <i>W</i>. Can a ruler <i>φ</i> that is not 0 become the zero ruler on <i>V</i>?',
   options: ['Yes', 'No'], right: 0, hint: 'Try the rulers.',
   tasks: [{ t: 'Find a <i>φ</i> with <i>φ</i> ∘ <i>T</i> = 0.', ok: () => mode === 'zero' && back(ph).every(z => !z), show() { ph = F[3]; } }],
   found: 'The ruler <i>x</i> − <i>y</i> is 0 on the line that <i>T</i> reaches. So it never notices a vector that comes from <i>V</i>. If <i>T</i> reaches everything, this cannot happen: then the dual map is injective.',
   remember: '<i>T</i> is surjective exactly when its dual map is injective.' }] });
}
