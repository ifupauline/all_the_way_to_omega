{
let k = 3, n = 12, mode = 'mult', sel = 0, t = 0; const seen = new Set(), shifts = new Set();
const f = x => mode === 'sq' ? x * x % n : k * x % n, ker = () => range(n).filter(x => f(x) === 0), img = () => [...new Set(range(n).map(f))].sort((a, b) => a - b), fib = y => range(n).filter(x => f(x) === y);
const pos = (v, R, cx, cy) => [cx + R * Math.sin(v * Math.PI / 6), cy - R * Math.cos(v * Math.PI / 6)];
function draw() {
  const im = img(), cx = 220, cy = 196, e = t / 100; let s = ''; const moving = mode === 'fold';
  if (!moving || e < .98) s += C(cx, cy, 158, 'none', 'line', 1.5); s += C(cx, cy, 78, 'none', 'line', 1.5);
  for (const x of range(n)) { const y = f(x), [x1, y1] = pos(x, 158, cx, cy), [x2, y2] = pos(y, 78, cx, cy); const hot = y === f(sel);
    if (!moving) s += AR(x1, y1, x2, y2, hot ? 'ink' : 'c' + im.indexOf(y) % 8, hot ? 2.6 : 1.5, { r1: 17, r2: 17 }); }
  for (const y of range(n)) { const [x, yy] = pos(y, 78, cx, cy), on = im.includes(y); s += C(x, yy, 14, on ? 'c' + im.indexOf(y) % 8 : 'card', on ? 'ink' : 'line', on ? 1.6 : 1.2) + T(x, yy + 5, y, { s: 14, f: on ? 'ink' : 'soft' }); }
  for (const x of range(n)) { let a = x, to = k * x; const full = a + (to - a) * 0, R = 158 - 80 * (moving ? e : 0);
    let d = ((f(x) - x + 18) % 12) - 6; const [px, py] = pos(x + (moving ? e * d : 0), R, cx, cy), c = 'c' + im.indexOf(f(x)) % 8;
    s += moving ? C(px, py, 16, c, 'ink', 1.6) + (e < .9 ? T(px, py + 5.5, x, { s: 16 }) : '') : PT('' + x, px, py, '' + x, { f: c, tf: 'ink', ring: x === sel ? 'you' : f(x) === f(sel) ? 'ink' : '', on: x === sel }); }
  const K = ker(), sz = im.map(y => fib(y).length), eqs = new Set(sz).size === 1; if (mode === 'mult') seen.add(K.length); if (mode === 'shift' && sel) shifts.add(f(sel));
  const F = fib(f(sel));
  return { h: 376, svg: s, tools: mode === 'sq' ? '' : rng('k', `The map: <i>f</i>(<i>x</i>) = ${k}<i>x</i>, on a clock with 12 hours`, 0, 11, k) + (moving ? rng('t', 'Let every hour walk to its value', 0, 100, t) : ''),
    live: mode === 'shift' ? `<p>Kernel: ${B(set(K))}</p><p>Hours with the same value as ${Y(sel)}: ${B(set(F))} = the kernel moved by ${sel}</p>` :
      `<p>Values: ${B(set(im))} (${rep(im.length, 'value')})</p><p>${eqs ? `Each value is reached by ${B(rep(sz[0], 'hour'))}.` : `Number of hours for each value: ${Y(sz.join(', '))}: not equal.`}</p>${moving && t > 95 ? `<p>12 hours : ${K.length} = ${B(im.length)} groups = ${im.length} values</p>` : ''}` };
}
page({ draw, pick(q, v) { if (q === 'k') k = v; else if (q === 't') t = v; else sel = +q; },
steps: [
 { name: 'Equal groups', title: 'Who gets the same value?', enter() { mode = 'mult'; k = 5; sel = 0; seen.clear(); },
   ask: 'Outside: a clock with 12 hours. The map <i>f</i> multiplies each hour by <i>k</i> and sends it to the small clock inside. Hours with the same colour have the same value. Can one value get 2 hours and another value 3 hours?',
   options: ['Yes', 'No, all the groups have the same size'], right: 1, hint: 'Move the slider to change <i>k</i>.',
   tasks: [{ t: 'Find a <i>k</i> with groups of 3 hours.', ok: () => mode === 'mult' && fib(0).length === 3, show() { k = 3; } }, { t: 'Find a <i>k</i> with groups of 4 hours.', ok: () => fib(0).length === 4 && mode === 'mult', show() { k = 4; } }],
   found: 'These maps respect addition: <i>f</i>(<i>x</i> + <i>y</i>) = <i>f</i>(<i>x</i>) + <i>f</i>(<i>y</i>). Such a map is a <b>homomorphism</b>. It always makes groups of equal size. The next step shows why.',
   remember: 'A homomorphism cuts its group into equal groups: one for each value.' },
 { name: 'The kernel', title: 'One group explains all the others', enter() { mode = 'shift'; k = 4; sel = 0; shifts.clear(); },
   ask: 'The <b>kernel</b> is the group of all hours with value 0. Choose another hour <i>x</i>, and look at all the hours that have the same value as <i>x</i>. How do you get them from the kernel?',
   options: ['Add <i>x</i> to each hour of the kernel', 'Multiply the kernel by <i>x</i>', 'There is no rule'], right: 0, hint: 'Click hours on the outer clock.',
   tasks: [{ t: () => `Look at two groups that are not the kernel (${Math.min(2, [...shifts].filter(v => v).length)} of 2).`, ok: () => mode === 'shift' && [...shifts].filter(v => v).length >= 2, show() { sel = 2; shifts.add(4); shifts.add(8); } }],
   found: 'If <i>f</i>(<i>x</i>) = <i>f</i>(<i>y</i>), then <i>f</i>(<i>y</i> − <i>x</i>) = 0, so <i>y</i> is <i>x</i> plus something from the kernel. The groups are the cosets of the kernel. This is why they are equal in size.',
   remember: 'What a homomorphism forgets is exactly its kernel.' },
 { name: 'Fold', title: 'Fold the clock', enter() { mode = 'fold'; k = 3; t = 0; },
   ask: 'Let every hour walk to its value. Hours with the same value meet and become one. With <i>k</i> = 3 the kernel has 3 hours. How many points are left at the end?',
   options: ['3', '4', '12'], right: 1, hint: 'Move the second slider to the end.',
   tasks: [{ t: 'Fold the clock with <i>k</i> = 3.', ok: () => mode === 'fold' && k === 3 && t > 95, show() { k = 3; t = 100; } }, { t: 'Fold it with a map that reaches exactly 2 values.', ok: () => mode === 'fold' && img().length === 2 && t > 95, show() { k = 6; t = 100; } }],
   found: 'Each group becomes one value, and each value comes from one group. So “the clock with each group seen as one point” and “the values” are the same group: <i>G</i> / ker <i>f</i> ≅ <i>f</i>(<i>G</i>). This is the homomorphism theorem.',
   remember: 'Divide by what is forgotten, and you get exactly what is seen.' },
 { name: 'Break it', title: 'A map that is not a homomorphism', enter() { mode = 'sq'; sel = 1; },
   ask: 'Now the map is squaring: <i>f</i>(<i>x</i>) = <i>x</i>·<i>x</i> on the same clock. It does not respect addition. Are the groups still equal in size?',
   options: ['Yes', 'No'], right: 1, hint: 'Click an hour to see its group.',
   tasks: [{ t: 'Find a group with exactly 2 hours.', ok: () => mode === 'sq' && fib(f(sel)).length === 2, show() { sel = 0; } }],
   found: 'The value 0 has 2 hours (0 and 6), the value 1 has 4 hours (1, 5, 7, 11). Knowing the group of 0 says nothing about the other groups. The equal sizes came from respecting addition.',
   remember: 'Without “<i>f</i>(<i>x</i> + <i>y</i>) = <i>f</i>(<i>x</i>) + <i>f</i>(<i>y</i>)”, the kernel does not control the rest.' }] });
}
