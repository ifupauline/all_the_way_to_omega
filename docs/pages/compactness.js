{
let mode = 'half', N = 2, eps = .2, cov = [], walk = 0, seed = 1; const X = x => 40 + x * 360, seen = new Set();
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
function fresh() { cov = range(26).map(() => { const c = rnd() * 1.06 - .03, r = .035 + rnd() * .09; return [c - r, c + r]; }); cov.push([-.05, .05 + rnd() * .05], [.93 - rnd() * .05, 1.06]); let x = 0, g = 0; while (x <= 1 && g++ < 60) { const b = cov.filter(c => c[0] < x && c[1] > x).sort((p, q) => q[1] - p[1])[0]; if (!b) { cov.push([x - .05, x + .06]); continue; } if (b[1] > 1) break; x = b[1]; } cov.sort((p, q) => p[0] - q[0]); walk = 0; }
const path = () => { const out = []; let x = 0; for (let g = 0; g < 60; g++) { const b = cov.filter(c => c[0] < x && c[1] > x).sort((p, q) => q[1] - p[1])[0]; out.push(b); if (b[1] > 1) break; x = b[1]; } return out; };
const ln = (l, r, y, c, w, lc, rc) => LN(l, y, r, y, c, w, '', 'butt') + C(l, y, 4, lc ? c : 'card', c, 2) + C(r, y, 4, rc ? c : 'card', c, 2);
function draw() {
  let s = '', live = '', tools = '', h = 262;
  if (mode === 'half' || mode === 'zero') {
    const z = mode === 'zero', show = Math.min(N, 9); s += LN(X(0), 40, X(1), 40, 'ink', 4) + C(X(0), 40, 6, z ? 'ink' : 'card', 'ink', 2.5) + C(X(1), 40, 6, 'card', 'ink', 2.5) + T(X(0), 22, '0') + T(X(1), 22, '1');
    for (let i = 2; i <= 9; i++) { const on = i <= N; s += ln(X(1 / i), X(1), 50 + (i - 1) * 18, on ? 'you' : 'line', on ? 5 : 2); if (on) s += T(X(1 / i) - 10, 55 + (i - 1) * 18, `1/${i}`, { s: 13, a: 'end' }); }
    if (N > 9) s += T(300, 228, `… up to (1/${N}, 1)`, { s: 15, f: 'you' });
    if (z) s += ln(X(0) - eps * 200 * 1.8 + 0, X(eps), 212, 'math', 6).replace(/M[-\d.]+ 212/, `M${Math.max(8, X(-eps))} 212`).replace(/cx="[-\d.]+"/, `cx="${Math.max(8, X(-eps))}"`) + T(X(eps) + 12, 217, 'the set around 0', { a: 'start', s: 14, f: 'math' });
    const gap = z ? 1 / N >= eps : true; if (gap) s += S('rect', { x: z ? X(eps) : X(0) + 6, y: 34, width: Math.max(1.5, X(1 / N) - (z ? X(eps) : X(0) + 6)), height: 12, fill: 'var(--c2)' });
    const need = Math.floor(1 / eps + 1e-9) + 1; if (z && !gap) { seen.add('ok'); if (need > 12) seen.add('big'); } if (!z && N >= 50) seen.add('fifty');
    tools = rng('N', `How many sets do you take? Up to (1/<i>n</i>, 1) with <i>n</i> = ${N}`, 2, 60, N) + (z ? rng('eps', `Size of the set around 0: ${eps.toFixed(2)}`, .02, .5, eps, .01) : '');
    live = `<p>${z ? 'Space: 0 and all numbers between 0 and 1' : 'Space: all numbers between 0 and 1, without 0 and 1'}.</p><p>${gap ? `Not covered (yellow): the points ${z ? 'from ' + eps.toFixed(2) : 'above 0'} up to ${Y(`1/${N}`)}.` : B(`Everything is covered by ${N} sets.`) + ` Here ${need} sets are enough.`}</p>`; h = 240;
  } else if (mode === 'walk') {
    const w = path(), used = w.slice(0, walk), at = walk ? Math.min(1, used[walk - 1][1]) : 0; s += LN(X(0), 30, X(1), 30, 'soft', 3) + C(X(0), 30, 6, 'ink', 'ink') + C(X(1), 30, 6, 'ink', 'ink') + LN(X(0), 30, X(at), 30, 'math', 7, '', 'butt') + T(X(0), 16, '0', { s: 15 }) + T(X(1), 16, '1', { s: 15 });
    cov.forEach((c, i) => { const on = used.includes(c), y = 48 + (i % 11) * 17; s += ln(Math.max(6, X(c[0])), Math.min(434, X(c[1])), y, on ? 'math' : 'c0', on ? 7 : 3); }); if (walk < w.length && walk) s += LN(X(at), 22, X(at), 236, 'math', 1.5, '4 4');
    if (walk === w.length) seen.add('walk' + seed); tools = btns([['step', walk === w.length ? 'Arrived' : 'Next set', false], ['new', 'Another cover', false]]);
    live = `<p>The space is [0, 1] with both ends. Cover: ${Y(rep(cov.length, 'open set'))}.</p><p>${walk === w.length ? B(`${w.length} of them are enough.`) : `Chosen: ${B(walk)}. Covered up to ${B(at.toFixed(2))}.`}</p>`; h = 240;
  } else {
    const k = N; s += LN(20, 60, 424, 60, 'ink', 4) + P('M414 52L428 60L414 68', { st: 'ink', w: 3 }) + C(20, 60, 6, 'ink', 'ink') + T(20, 40, '0'); const V = x => 20 + x * 6.4;
    for (const i of [1, 2, 3, 4, 5, 6, 7, 8].filter(i => i <= k)) { const q = Math.round(i * k / Math.min(k, 8)); s += LN(6, 78 + i * 17, V(q), 78 + i * 17, 'you', 5, '', 'butt') + C(V(q), 78 + i * 17, 4, 'card', 'you', 2); } s += S('rect', { x: V(k), y: 54, width: 404 - V(k) + 6, height: 12, fill: 'var(--c2)' });
    if (k >= 50) seen.add('line'); tools = rng('N', `Take the sets [0, 1), [0, 2), … up to [0, <i>n</i>) with <i>n</i> = ${k}`, 2, 60, k); live = `<p>Space: all numbers from 0 on, without end.</p><p>Not covered (yellow): everything from ${Y(k)} on.</p>`; h = 236;
  }
  return { h, svg: s, tools, live };
}
fresh();
page({ draw, pick(k, v) { if (k === 'N') N = v; else if (k === 'eps') eps = v; else if (k === 'new') fresh(); else if (walk < path().length) walk++; },
steps: [
 { name: 'A hole at 0', title: 'Infinitely many sets, and none to spare', enter() { mode = 'half'; N = 2; },
   ask: 'The space is the interval from 0 to 1 <b>without its ends</b>. The open sets (1/2, 1), (1/3, 1), (1/4, 1), … cover it: every point is in one of them. Are finitely many of them enough?',
   options: ['Yes, if you take very many', 'No, never'], right: 1, hint: 'Take more and more sets with the slider.',
   tasks: [{ t: 'Take the sets up to <i>n</i> = 50 or more.', ok: () => mode === 'half' && seen.has('fifty'), show() { N = 60; } }],
   found: 'If you stop at <i>n</i>, the points between 0 and 1/<i>n</i> are missing. There is always something left near 0, because 0 itself is not in the space: the points can run away towards a hole.',
   remember: 'Not compact: there is a cover from which no finite part is enough.' },
 { name: 'Close the hole', title: 'Put the point 0 into the space', enter() { mode = 'zero'; N = 2; eps = .2; seen.clear(); },
   ask: 'Now 0 belongs to the space. So the cover needs one more open set that contains 0. You choose its size, as small as you like. Are finitely many sets enough now?',
   options: ['Yes, always', 'Only if the set around 0 is large', 'No'], right: 0, hint: 'Choose a size, then take enough sets.',
   tasks: [{ t: 'Cover everything.', ok: () => mode === 'zero' && seen.has('ok'), show() { eps = .2; N = 6; } }, { t: 'Make the set around 0 so small that you need more than 12, and cover everything again.', ok: () => mode === 'zero' && seen.has('big'), show() { eps = .05; N = 21; } }],
   found: 'The set around 0 has some size <i>ε</i>, and this is enough: as soon as 1/<i>n</i> is smaller than <i>ε</i>, nothing is missing. You may need many sets, but always finitely many. One open set takes care of the whole dangerous region.',
   remember: 'One open set around 0 takes care of everything near 0. Finitely many sets do the rest.' },
 { name: 'Any cover', title: 'The closed interval, with any cover', enter() { mode = 'walk'; walk = 0; seen.clear(); },
   ask: 'Here is a cover of [0, 1] by many open intervals. Start at 0 and walk to the right: each time, take the set that contains your place and reaches furthest. Will you arrive at 1 after finitely many sets?',
   options: ['Yes, for every cover', 'It depends on the cover'], right: 0, hint: 'Click “Next set”. Then try another cover.',
   tasks: [{ t: () => `Arrive at 1 with two different covers (${Math.min(2, [...seen].filter(x => x.startsWith('walk')).length)} of 2).`, ok: () => mode === 'walk' && [...seen].filter(x => x.startsWith('walk')).length >= 2, show() { fresh(); walk = path().length; seen.add('walkA'); seen.add('walkB'); } }],
   found: 'Could you get stuck before 1? Look at the place where you are stuck: it belongs to the space, so some open set contains it. This set starts earlier and reaches further, so you were not stuck. This is the idea of the proof that [0, 1] is compact.',
   remember: 'Compact: from every open cover, finitely many sets are already enough.' },
 { name: 'No end', title: 'The other way to run away', enter() { mode = 'inf'; N = 3; seen.clear(); },
   ask: 'This space starts at 0 and has no end. It has no holes. Is it compact?',
   options: ['Yes, because there is no hole', 'No, points can run away to the right'], right: 1, hint: 'Take more sets.',
   tasks: [{ t: 'Take the sets up to <i>n</i> = 50 or more.', ok: () => mode === 'inf' && seen.has('line'), show() { N = 55; } }],
   found: 'Again something is always left. In the plane or on the line, a space is compact exactly when it is closed (no holes at the edge) and bounded (no running away). This is the Heine–Borel theorem.',
   remember: 'Compact means: nowhere to run away.' }] });
}
