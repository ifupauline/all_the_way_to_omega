{
const FS = { curve: { t: 'a smooth curve', f: x => .28 * x * x - 1.4, br: [] }, jump: { t: 'a jump', f: x => x < 0 ? .6 * x - .6 : .6 * x + .8, br: [0] } };
let fn = 'curve', V = [-.5, .8], mode = 'pre', a = 1, eps = 1, del = 2; const seen = new Set(), OX = 236, OY = 128, U = 42, X = x => OX + x * U, Yy = y => OY - y * U;
const f = x => FS[fn].f(x);
function inv(v) { /* pieces [l, r, l closed?, r closed?] of the inverse image of the open interval v, on [-4, 4] */
  const out = []; let on = false, st = 0; const n = 8000, h = 8 / n, x = i => -4 + i * h, inV = z => z > v[0] + 1e-9 && z < v[1] - 1e-9;
  for (let i = 0; i <= n; i++) { const q = inV(f(x(i))); if (q && !on) { on = true; st = x(i); } if ((!q || i === n) && on) { on = false; out.push([st, x(i - (q ? 0 : 1))]); } }
  return out.map(([l, r]) => [l, r, FS[fn].br.some(b => Math.abs(l - b) < 2 * h && inV(f(b))), false]); }
function draw() {
  let s = '<defs><clipPath id="pl"><rect x="68" y="8" width="336" height="240"/></clipPath></defs>'; const pt = mode === 'eps', y0 = f(a), v = pt ? [y0 - eps, y0 + eps] : V, pre = inv(v), open = pre.every(p => !p[2]);
  s += S('rect', { x: 68, y: Yy(v[1]), width: 336, height: (v[1] - v[0]) * U, fill: 'var(--youbg)' });
  if (pt) { const xs = range(401).map(i => a - del + i * del / 200), bad = xs.some(x => f(x) <= v[0] || f(x) >= v[1]); s += S('rect', { x: X(a - del), y: 8, width: 2 * del * U, height: 240, fill: 'var(--mathbg)', opacity: .75 }); } else pre.forEach(p => s += S('rect', { x: X(p[0]), y: 8, width: (p[1] - p[0]) * U, height: 240, fill: 'var(--mathbg)', opacity: .6 }));
  s += LN(68, OY, 404, OY, 'line') + LN(X(0), 8, X(0), 248, 'line'); const pts = (l, r) => range(81).map(i => { const x = l + (r - l) * i / 80; return `${X(x)} ${Yy(f(x))}`; }).join('L');
  const cuts = [-4, ...FS[fn].br, 4]; s += '<g clip-path="url(#pl)">' + cuts.slice(1).map((r, i) => P('M' + pts(cuts[i], r - (i < cuts.length - 2 ? 1e-6 : 0)), { st: 'ink', w: 3 })).join('') + '</g>';
  FS[fn].br.forEach(b => s += C(X(b), Yy(f(b - 1e-6)), 5, 'card', 'ink', 2.5) + C(X(b), Yy(f(b)), 5, 'ink', 'ink'));
  s += LN(44, 8, 44, 248, 'soft') + LN(44, Yy(v[0]), 44, Yy(v[1]), 'you', 7, '', 'butt') + T(24, 20, pt ? 'ε' : 'V', { i: 1, f: 'you', b: 1 }) + LN(68, 274, 404, 274, 'soft');
  if (pt) s += LN(X(Math.max(-4, a - del)), 274, X(Math.min(4, a + del)), 274, 'math', 7, '', 'butt') + LN(X(a), Yy(y0), X(a), 274, 'ink', 1.5, '4 4') + LN(44, Yy(y0), X(a), Yy(y0), 'ink', 1.5, '4 4') + C(X(a), Yy(y0), 5.5, 'ink', 'ink') + T(X(a), 298, 'a', { i: 1 });
  else { pre.forEach(p => s += LN(X(p[0]), 274, X(p[1]), 274, 'math', 7, '', 'butt') + C(X(p[0]), 274, 6, p[2] ? 'math' : 'card', 'math', 2.5) + C(X(p[1]), 274, 6, 'card', 'math', 2.5)); s += DR('v1', 44, Yy(V[1]), 9, 'you', 'upper end of V') + DR('v0', 44, Yy(V[0]), 9, 'you', 'lower end of V') + T(420, 280, 'f⁻¹(V)', { i: 1, f: 'math', s: 15 }).replace('x="420"', 'x="236"').replace('y="280"', 'y="300"'); }
  const n = pre.length; if (!pt) { if (!n) seen.add(fn + 0); else seen.add(fn + Math.min(n, 2)); if (!open) seen.add('notopen'); }
  const okd = pt && range(801).map(i => a - del + i * del / 400).filter(x => Math.abs(x) <= 4).every(x => f(x) > v[0] && f(x) < v[1]); if (okd) seen.add(`e${fn}${eps}`); if (pt && fn === 'jump' && eps < 1.3) seen.add(okd ? 'x' : 'try' + del);
  return { h: 308, svg: s, tools: pt ? rng('eps', `<span>Your opponent asks for the precision <i>ε</i> = ${eps}</span>`, .2, 1.4, eps, .1) + rng('del', `<span>You answer with the distance <i>δ</i> = ${del}</span>`, .05, 2, del, .05) : '',
    live: pt ? `<p>Values of <i>f</i> for <i>x</i> closer than <i>δ</i> to <i>a</i>: ${okd ? B('all inside the orange band') : Y('some are outside the orange band')}.</p>` : `<p><i>V</i> = ${Y(`(${V[0].toFixed(1)}, ${V[1].toFixed(1)})`.replace(/-/g, '−'))}. Inverse image: ${n ? B(rep(n, 'piece')) : B('empty')}.</p><p>${open ? 'It is open: no end point belongs to it.' : `${Y('Not open')}: the full end point belongs to it, but the points just to its left do not.`}</p>` };
}
page({ w: 440, draw, pick(k, v) { if (k === 'eps') eps = v; else if (k === 'del') del = v; }, drag(k, x, y) { const z = clamp((OY - y) / U, -2.8, 2.8); if (k === 'v1') V = [V[0], Math.max(z, V[0] + .15)]; else V = [Math.min(z, V[1] - .15), V[1]]; },
steps: [
 { name: 'Curve', title: 'Pull an open set back', enter() { mode = 'pre'; fn = 'curve'; V = [-2.3, -1]; seen.clear(); },
   ask: 'On the left you choose an open interval <i>V</i> of values. Below you see its inverse image: all <i>x</i> with <i>f</i>(<i>x</i>) in <i>V</i>. The curve has no jump. What can the inverse image look like?',
   options: ['Always one open interval', 'Open, but perhaps in several pieces, or empty', 'It can contain its end points'], right: 1, hint: 'Drag the two ends of <i>V</i>.',
   tasks: [{ t: 'Make the inverse image fall into two pieces.', ok: () => mode === 'pre' && seen.has('curve2'), show() { V = [-.5, .8]; } }, { t: 'Make it empty.', ok: () => seen.has('curve0'), show() { V = [-2.6, -1.8]; } }],
   found: 'Two pieces, one piece or nothing: all of these are open sets. If <i>x</i> lands inside <i>V</i>, there is some room around <i>f</i>(<i>x</i>), and a curve without jumps uses this room slowly. So the neighbours of <i>x</i> land in <i>V</i> too.',
   remember: 'Continuous means: the inverse image of every open set is open.' },
 { name: 'Jump', title: 'A jump tears the inverse image', enter() { mode = 'pre'; fn = 'jump'; V = [1.3, 2.2]; seen.clear(); },
   ask: 'This function jumps at 0. The value at 0 is the upper point. Can you find an open <i>V</i> whose inverse image is not open?',
   options: ['Yes, near the jump', 'No, inverse images are always open'], right: 0, hint: 'Drag the ends of <i>V</i>. A full point belongs to the inverse image, an empty one does not.',
   tasks: [{ t: 'Find such a <i>V</i>.', ok: () => mode === 'pre' && seen.has('notopen'), show() { V = [.2, 1.6]; } }],
   found: 'If <i>V</i> contains <i>f</i>(0) but not the values just below the jump, then 0 belongs to the inverse image and the points just to its left do not. The point 0 has lost its neighbours. One such <i>V</i> is enough: <i>f</i> is not continuous.',
   remember: 'To show that a map is not continuous, one bad open set is enough.' },
 { name: 'ε and δ', title: 'The same idea at one point', enter() { mode = 'eps'; fn = 'curve'; a = 1.5; eps = 1; del = 2; seen.clear(); },
   ask: 'Your opponent chooses a small band of height <i>ε</i> around <i>f</i>(<i>a</i>). You answer with a distance <i>δ</i>: all points closer than <i>δ</i> to <i>a</i> must land in the band. For this curve, can you always answer?',
   options: ['Yes, with a small enough <i>δ</i>', 'No, not if <i>ε</i> is very small'], right: 0, hint: 'Move the sliders.',
   tasks: [{ t: 'Win with <i>ε</i> = 1.', ok: () => mode === 'eps' && seen.has('ecurve1'), show() { eps = 1; del = .7; } }, { t: 'Win with <i>ε</i> = 0.2.', ok: () => mode === 'eps' && seen.has('ecurve0.2'), show() { eps = .2; del = .2; } }],
   found: 'The band is an open set <i>V</i> around <i>f</i>(<i>a</i>). Your <i>δ</i> says that the inverse image of <i>V</i> contains a whole interval around <i>a</i>. So “for every <i>ε</i> there is a <i>δ</i>” and “inverse images of open sets are open” say the same thing.',
   remember: '<i>δ</i> may depend on <i>ε</i>: first the opponent, then you.' },
 { name: 'You lose', title: 'At the jump there is no answer', enter() { mode = 'eps'; fn = 'jump'; a = 0; eps = 1; del = 1; seen.clear(); },
   ask: 'The same game at the jump, at the point <i>a</i> = 0, with <i>ε</i> = 1. Is there a <i>δ</i> that wins?',
   options: ['Yes, a very small one', 'No'], right: 1, hint: 'Move the slider for <i>δ</i>.',
   tasks: [{ t: () => `Try at least four values of <i>δ</i>, also the smallest (${Math.min(4, [...seen].filter(x => x.startsWith('try')).length)} of 4).`, ok: () => mode === 'eps' && seen.has('try0.05') && [...seen].filter(x => x.startsWith('try')).length >= 4, show() { eps = 1; del = .05; [.1, .2, .3, .05].forEach(d => seen.add('try' + d)); } }],
   found: 'However small <i>δ</i> is, there are points just to the left of 0, and their values are 1.4 lower. Your opponent wins with <i>ε</i> = 1. With a large <i>ε</i>, such as 1.5, you would win; but you must win for <b>every</b> <i>ε</i>.',
   remember: 'Not continuous at <i>a</i>: there is an <i>ε</i> for which no <i>δ</i> works.' }] });
}
