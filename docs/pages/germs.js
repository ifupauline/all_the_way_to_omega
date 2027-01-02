{
const BR = .4, f = x => .55 * Math.sin(1.6 * x) + .1, GS = { same: ['splits off later', x => x <= BR ? f(x) : f(x) + 1.1 * (x - BR)], touch: ['touches', x => f(x) + .9 * x * x], cross: ['crosses', x => f(x) + .8 * x], off: ['stays away', x => f(x) + .45] };
let g = 'same', r = 1, a = 0, mode = 'near'; const seen = new Set();
const eqNear = (k, a) => k === 'same' ? a < BR - 1e-9 : false, eqAt = (k, a) => Math.abs(GS[k][1](a) - f(a)) < 1e-9;
function draw() {
  let s = ''; const mv = mode === 'move', W = mv ? 1.2 : 1.2, X = x => 220 + x * 165, Yy = v => 106 - v * 74, G1 = GS[g][1];
  const pl = (h, X2, Y2, l, q, o) => P('M' + range(101).map(i => l + (q - l) * i / 100).map(x => `${X2(x).toFixed(1)} ${Y2(h(x)).toFixed(1)}`).join('L'), o);
  s += '<defs><clipPath id="u"><rect x="15" y="9" width="410" height="188" rx="16"/></clipPath><clipPath id="lens"><circle cx="220" cy="300" r="86"/></clipPath></defs>' + BX(14, 8, 412, 190, { r: 16 });
  s += '<g clip-path="url(#u)">' + S('rect', { x: X(a - r), y: 9, width: 2 * r * 165, height: 188, fill: 'var(--mathbg)' }) + pl(f, X, Yy, -W, W, { st: 'ink', w: 5 }) + pl(G1, X, Yy, -W, W, { st: 'you', w: 2.6 }) + LN(X(a), 8, X(a), 198, 'math', 1.5, '4 4') + '</g>' + C(X(a), Yy(f(a)), 5, 'math', 'card', 2) + T(X(a) + 12, 190, 'a', { i: 1, f: 'math' });
  const z = 86 / r, LX = x => 220 + (x - a) * z, LY = v => 300 - (v - f(a)) * z; s += S('circle', { cx: 220, cy: 300, r: 86, fill: 'var(--mathbg)' }) + '<g clip-path="url(#lens)">' + pl(f, LX, LY, a - r, a + r, { st: 'ink', w: 6 }) + pl(G1, LX, LY, a - r, a + r, { st: 'you', w: 3 }) + '</g>' + C(220, 300, 86, 'none', 'math', 3) + C(220, 300, 5, 'math', 'card', 2) + T(330, 290, `${(1 / r).toFixed(r > .5 ? 1 : 0)} times`, { a: 'start', s: 15, f: 'math' }) + T(330, 310, 'larger', { a: 'start', s: 15, f: 'math' });
  const diff = range(201).some(i => { const x = a - r + 2 * r * i / 200; return Math.abs(G1(x) - f(x)) > 1e-9; }); if (r < .06) seen.add('z' + g); if (!diff) seen.add('eq' + g); if (mv) { if (eqAt(g, a) && !eqNear(g, a)) seen.add('edge'); }
  return { h: 394, svg: s, tools: (mode === 'kinds' ? btns(Object.entries(GS).map(([k, v]) => ['g' + k, v[0], k === g])) : '') + (mv ? rng('a', `The place <i>a</i> = ${a.toFixed(2).replace('-', '−')}`, -1, 1, a, .05) : '') + rng('r', `Look at all points closer to <i>a</i> than ${r.toFixed(2)}`, .02, 1, r, .02),
    live: `<p>In the lens, the two functions are ${diff ? Y('different') : B('equal')}.</p><p>${mv ? `At <i>a</i>, the values are ${eqAt(g, a) ? 'equal' : 'different'}, and the germs are ${eqNear(g, a) ? B('equal') : Y('different')}.` : `Do they have the same germ at <i>a</i>? ${eqNear(g, a) ? (seen.has('eq' + g) ? B('Yes.') : 'Make the lens smaller.') : seen.has('z' + g) ? Y('No, however small the lens is.') : 'Make the lens smaller.'}`}</p>` };
}
page({ draw, pick(k, v) { if (k === 'r') r = v; else if (k === 'a') a = v; else { g = k.slice(1); r = 1; } },
steps: [
 { name: 'Very near', title: 'Look only very near a point', enter() { mode = 'near'; g = 'same'; r = 1; a = 0; seen.clear(); },
   ask: 'The dark and the orange function are equal at first, then they split. At the point <i>a</i>, we do not care about what happens far away. Two functions have the same <b>germ</b> at <i>a</i> when they are equal on some small piece around <i>a</i>. Do these two?',
   options: ['Yes', 'No, they are different functions'], right: 0, hint: 'Make the lens smaller with the slider.',
   tasks: [{ t: 'Find a lens in which the two functions are equal.', ok: () => mode === 'near' && seen.has('eqsame'), show() { r = .3; } }],
   found: 'One small piece around <i>a</i> is enough. How small it must be does not matter, and it may be different for other functions. A germ is what remains when you forget everything that is not very near.', remember: 'Same germ at <i>a</i> = equal on some open set around <i>a</i>.' },
 { name: 'Only touching', title: 'Is the same value enough?', enter() { mode = 'kinds'; g = 'touch'; r = 1; a = 0; seen.clear(); },
   ask: 'Now the two functions touch at <i>a</i>: the same value and the same direction. In the lens they look more and more alike. Do they have the same germ?',
   options: ['Yes, very near they are the same', 'No'], right: 1, hint: 'Make the lens as small as possible. Try also the other functions.',
   tasks: [{ t: 'Test “touches” with a very small lens.', ok: () => mode === 'kinds' && seen.has('ztouch'), show() { r = .02; } }, { t: 'Test “crosses” too.', ok: () => mode === 'kinds' && seen.has('zcross'), show() { g = 'cross'; r = .02; } }],
   found: 'They are close, but in every lens they are different, except at <i>a</i> itself. So a germ knows much more than the value, and more than the slope. The set of all germs at <i>a</i> is called the <b>stalk</b> at <i>a</i>.', remember: 'The value at <i>a</i> is one number. The germ at <i>a</i> is a whole piece of function, as small as you like.' },
 { name: 'Move the point', title: 'Where are the germs equal?', enter() { mode = 'move'; g = 'same'; r = .3; a = -.6; seen.clear(); },
   ask: 'Move the point <i>a</i>. The functions are equal up to one place, and then they split. At exactly this place, are the germs equal?',
   options: ['Yes, the values are equal there', 'No'], right: 1, hint: 'Move <i>a</i> to the place where they split.',
   tasks: [{ t: 'Find a place where the values are equal, but the germs are different.', ok: () => mode === 'move' && seen.has('edge'), show() { a = .4; r = .1; } }],
   found: 'At the place of the split, every lens also shows a little of the right side, where they differ. So the places with equal germs form an <b>open</b> set, without this end point. If you put all germs at all points together, each function becomes a thread in this new space: the étale space.', remember: 'If two germs are equal at <i>a</i>, they are equal near <i>a</i>.' }] });
}
