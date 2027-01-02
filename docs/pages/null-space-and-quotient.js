{
let a = [2, 0], b = [0, 2], v = [1, 1], mode = 'flat', keep = []; const ranks = new Set();
const Lx = 112, Rx = 338, Cy = 130, U = 23, near = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < .01, Z = [0, 0];
const ap = p => [p[0] * a[0] + p[1] * b[0], p[0] * a[1] + p[1] * b[1]], det = () => a[0] * b[1] - a[1] * b[0], rank = () => det() ? 2 : near(a, Z) && near(b, Z) ? 0 : 1;
const nul = () => rank() === 1 ? (near(a, Z) ? [1, 0] : near(b, Z) ? [0, 1] : dir()) : null;
function dir() { /* p·a + q·b = 0 with a, b parallel */ const i = Math.abs(a[0]) > .01 ? 0 : 1; const p = -b[i], q = a[i], m = Math.max(Math.abs(p), Math.abs(q)); return [p / m, q / m]; }
const px = (cx, p) => [cx + p[0] * U, Cy - p[1] * U], vec = p => `(${p.map(z => +z.toFixed(1)).join(', ').replace(/-/g, '−')})`;
function draw() {
  let s = '<defs><clipPath id="cl"><rect x="12" y="30" width="200" height="200" rx="14"/></clipPath><clipPath id="cr"><rect x="238" y="30" width="200" height="200" rx="14"/></clipPath></defs>' + T(112, 20, 'V', { i: 1 }) + T(338, 20, 'W', { i: 1 }) + BX(12, 30, 200, 200, { r: 14 }) + BX(238, 30, 200, 200, { r: 14 }) + AR(206, 20, 244, 20, 'ink', 1.8, { r1: 0, r2: 0 }) + T(225, 14, 'T', { i: 1, s: 15 });
  let g = '', h = ''; const Nn = nul(), K = 6;
  for (let i = -K; i <= K; i++) { g += LN(...px(Lx, [i, -K]), ...px(Lx, [i, K]), 'line', 1) + LN(...px(Lx, [-K, i]), ...px(Lx, [K, i]), 'line', 1); h += LN(...px(Rx, ap([i, -K])), ...px(Rx, ap([i, K])), 'c1', 1.3) + LN(...px(Rx, ap([-K, i])), ...px(Rx, ap([K, i])), 'c0', 1.3); }
  if (mode !== 'flat' && Nn) { for (let i = -8; i <= 8; i++) { const o = Math.abs(Nn[0]) > Math.abs(Nn[1]) ? [0, i] : [i, 0]; if (mode === 'fib') g += LN(...px(Lx, [o[0] - 9 * Nn[0], o[1] - 9 * Nn[1]]), ...px(Lx, [o[0] + 9 * Nn[0], o[1] + 9 * Nn[1]]), 'c1', 1.6); } g += LN(...px(Lx, [-9 * Nn[0], -9 * Nn[1]]), ...px(Lx, [9 * Nn[0], 9 * Nn[1]]), 'math', 3.5);
    if (mode === 'fib') g += LN(...px(Lx, [v[0] - 9 * Nn[0], v[1] - 9 * Nn[1]]), ...px(Lx, [v[0] + 9 * Nn[0], v[1] + 9 * Nn[1]]), 'you', 3); }
  s += `<g clip-path="url(#cl)">${g}</g><g clip-path="url(#cr)">${h}</g>`;
  const ve = (cx, p, c, l) => (near(p, Z) ? '' : AR(...px(cx, Z), ...px(cx, p), c, 3, { r1: 0, r2: 0 })) + (l ? T(px(cx, p)[0] + 12, px(cx, p)[1] - 9, l, { i: 1, b: 1, s: 16 }) : '');
  if (mode === 'flat' || mode === 'rank') { s += ve(Lx, [1, 0], 'c0', '') + ve(Lx, [0, 1], 'c1', '') + T(Lx + 32, Cy + 18, 'e₁', { i: 1, s: 15 }) + T(Lx - 14, Cy - 24, 'e₂', { i: 1, s: 15 }) + ve(Rx, a, 'ink', 'Te₁') + ve(Rx, b, 'ink', 'Te₂') + DR('a', ...px(Rx, a), 9, 'you', 'image of e1') + DR('b', ...px(Rx, b), 9, 'you', 'image of e2'); }
  else { keep.forEach(q => s += C(...px(Lx, q), 5, 'you', 'you')); s += ve(Lx, v, 'you', 'v') + `<g clip-path="url(#cr)">${ve(Rx, ap(v), 'math', Math.max(...ap(v).map(Math.abs)) < 4 ? 'Tv' : '')}</g>` + DR('v', ...px(Lx, v), 9, 'you', 'the vector v'); }
  const r = rank(); if (mode === 'rank') ranks.add(r);
  const rt = ['one point', 'a line', 'the whole plane'][r], nt = ['the whole plane', 'a line', 'only 0'][r];
  return { h: 242, svg: s, live: mode === 'flat' || mode === 'rank' ? `<p>Range (what is reached): ${B(rt)}, dimension ${r}</p><p>Null space (what becomes 0): ${B(nt)}, dimension ${2 - r}</p><p>${r} + ${2 - r} = 2</p>` :
    `<p><i>v</i> = ${Y(vec(v))}, &nbsp;<i>Tv</i> = ${B(vec(ap(v)))}</p><p>${near(ap(v), Z) ? `<i>v</i> is in the null space.` : mode === 'fib' ? 'Every vector on the orange line has the same image.' : 'The blue line is the null space.'}</p>` };
}
const sn = (x, c) => clamp(Math.round((x - c) / U), -4, 4), fx = () => { a = [1, 1]; b = [-1, -1]; };
const same3 = () => { const w = keep.filter(q => near(ap(q), ap(keep[keep.length - 1] || Z))); return w.length >= 3; };
page({ w: 450, draw, drag(k, x, y) { if (k === 'v') v = [sn(x, Lx), clamp(Math.round((Cy - y) / U), -4, 4)]; else { const p = [sn(x, Rx), clamp(Math.round((Cy - y) / U), -4, 4)]; k === 'a' ? a = p : b = p; } if (mode === 'fib' && !keep.some(q => near(q, v))) keep = [...keep.slice(-11), v]; },
steps: [
 { name: 'Flatten', title: 'A linear map moves the whole grid', enter() { mode = 'flat'; a = [2, 0]; b = [0, 2]; },
   ask: 'A linear map <i>T</i> is decided by two arrows: the images of <i>e</i>₁ and <i>e</i>₂. All the other points follow. When does <i>T</i> lose something, so that different points get the same image?',
   options: ['When the two arrows lie on one line', 'When one arrow is very long', 'When the arrows are not at a right angle'], right: 0, hint: 'Drag the ends of the two arrows on the right.',
   tasks: [{ t: 'Make the whole grid fall onto one line.', ok: () => mode === 'flat' && rank() === 1, show: fx }],
   found: 'If both arrows lie on one line, every combination of them lies there too. The plane has become a line, so many points must share one image.',
   remember: 'The range is everything that you can build from the images of the basis.' },
 { name: 'What is lost', title: 'The vectors that become 0', enter() { mode = 'nul'; fx(); v = [2, 0]; },
   ask: 'Here <i>T</i> flattens the plane onto a line. Apart from 0 itself, are there vectors <i>v</i> with <i>Tv</i> = 0?',
   options: ['No, only 0', 'Yes, a whole line of them'], right: 1, hint: 'Drag <i>v</i> on the left and watch <i>Tv</i> on the right.',
   tasks: [{ t: 'Find a <i>v</i> different from 0 with <i>Tv</i> = 0.', ok: () => mode === 'nul' && near(ap(v), Z) && !near(v, Z), show() { v = [2, 2]; } }],
   found: 'All these vectors form a line through 0: the <b>null space</b>. If <i>v</i> becomes 0, then so does every multiple of <i>v</i>, because <i>T</i> is linear.',
   remember: 'The null space is the kernel of a linear map: everything that becomes 0.' },
 { name: 'Lines become points', title: 'Which vectors have the same image?', enter() { mode = 'fib'; fx(); v = [3, 0]; keep = [v]; },
   ask: 'Take any vector <i>v</i>. Which other vectors have the same image as <i>v</i>?',
   options: ['None', 'The line through <i>v</i> parallel to the null space', 'The line from 0 to <i>v</i>'], right: 1, hint: 'Drag <i>v</i> so that <i>Tv</i> does not move.',
   tasks: [{ t: 'Visit three vectors with the same image.', ok: () => mode === 'fib' && same3(), show() { keep = [[3, 0], [4, 1], [2, -1]]; v = [2, -1]; } }],
   found: 'The plane is cut into parallel lines, and each line becomes one point of the range. So the lines themselves are the points of a new space, <i>V</i>/null <i>T</i>, and this space is the same as the range. It is the homomorphism theorem again, for vectors.',
   remember: 'In the quotient, one line counts as one vector.' },
 { name: 'Count', title: 'Nothing disappears from the count', enter() { mode = 'rank'; ranks.clear(); a = [2, 0]; b = [0, 1]; },
   ask: 'The plane has dimension 2. Compare the dimension of the null space (lost) with the dimension of the range (kept). What is always true?',
   options: ['They are equal', 'Their sum is 2', 'The range is larger'], right: 1, hint: 'Drag the arrows on the right again. An arrow may also become 0.',
   tasks: [{ t: () => `See all three cases: range of dimension 2, 1 and 0 (${ranks.size} of 3).`, ok: () => mode === 'rank' && ranks.size === 3, show() { a = b = [0, 0]; [0, 1, 2].forEach(r => ranks.add(r)); } }],
   found: 'Each direction of the plane is either kept or lost. So dim null <i>T</i> + dim range <i>T</i> = dim <i>V</i>. This is the fundamental theorem of linear maps.',
   remember: 'Lost + kept = everything.' }] });
}
