{
let g = [0, 0], t = [0, 0], tri = [0, 0, 0], mode = 'glue', moves = 0; const seen = new Set(), CX = 220, CY = 150, RO = 118, RI = 70, pt = (r, a) => [CX + r * Math.cos(a * Math.PI / 180), CY - r * Math.sin(a * Math.PI / 180)];
const arc = (a, b, r1, r2, f, st) => P(`M${pt(r1, a)}A${r1} ${r1} 0 ${b - a > 180 ? 1 : 0} 0 ${pt(r1, b)}L${pt(r2, b)}A${r2} ${r2} 0 ${b - a > 180 ? 1 : 0} 1 ${pt(r2, a)}Z`, { f, st, w: 2 });
const word = v => v ? 'turned over' : 'straight';
function ring() { /* two strips; the small arrows show which side is "up" on each strip */
  let s = arc(-78, 78, RO, RI, 'c0', 'soft') + arc(102, 258, RO, RI, 'c1', 'soft'); const up = (a, f, c) => { const m = (RO + RI) / 2, [r1, r2] = f ? [RO - 9, RI + 9] : [RI + 9, RO - 9]; return AR(...pt(r1, a), ...pt(r2, a), c, 3, { r1: 0, r2: 0 }); }; [-60, -20, 20, 60].forEach(a => s += up(a, t[0], 'ink')); [120, 160, 200, 240].forEach(a => s += up(a, t[1], 'ink'));
  [[90, 0], [270, 1]].forEach(([a, i]) => { const [o1, o2, i1, i2] = [pt(RO, a - 12), pt(RO, a + 12), pt(RI, a - 12), pt(RI, a + 12)], x = eff(i), q = x ? [[o1, i2], [i1, o2]] : [[o1, o2], [i1, i2]]; q.forEach(([p, r]) => s += LN(...p, ...r, x ? 'you' : 'math', 4)); });
  return s; }
const eff = i => g[i]; /* gluing as seen with the present labels */
function draw() {
  let s = '', live = '', tools = '', h = 306; const mob = (g[0] + g[1]) % 2;
  if (mode !== 'three') { s = ring(); s += T(CX, CY - 4, mob ? 'Möbius' : 'an ordinary', { s: 18, b: 1, f: mob ? 'you' : 'math' }) + T(CX, CY + 18, 'band', { s: 18, b: 1, f: mob ? 'you' : 'math' }) + T(358, 154, 'strip 1', { a: 'start', s: 15 }) + T(82, 154, 'strip 2', { a: 'end', s: 15 });
    if (mode === 'glue') { seen.add('' + g[0] + g[1]); tools = btns([['g0', `Top: ${word(g[0])}`, g[0]], ['g1', `Bottom: ${word(g[1])}`, g[1]]]); } else tools = btns([['t0', 'Turn strip 1 over'], ['t1', 'Turn strip 2 over'], ['r', 'Start again']]);
    live = `<p>Top: ${g[0] ? Y(word(1)) : B(word(0))}. Bottom: ${g[1] ? Y(word(1)) : B(word(0))}.</p><p>${mob ? 'If you walk round once, “up” becomes “down”.' : 'If you walk round once, “up” stays “up”.'}</p>`; }
  else { const P3 = [[220, 92], [150, 196], [290, 196]], ok = (tri[0] + tri[1]) % 2 === tri[2]; P3.forEach((p, i) => s += S('circle', { cx: p[0], cy: p[1], r: 88, fill: `var(--c${i})`, opacity: .55, stroke: 'var(--soft)', 'stroke-width': 1.6 })); [[0, 1, 148, 128, 'a'], [1, 2, 220, 236, 'b'], [0, 2, 292, 128, 'c']].forEach(([i, j, x, y], k) => s += C(x, y, 22, tri[k] ? 'you' : 'math', 'card', 2) + T(x, y + 5, tri[k] ? '↻' : '=', { f: 'on', s: 19 }).replace('↻', 'turn').replace('font-size="19"', `font-size="${tri[k] ? 13 : 19}"`)); s += T(220, 36, '1', { s: 20 }) + T(96, 240, '2', { s: 20 }) + T(344, 240, '3', { s: 20 }) + C(220, 162, 13, ok ? 'card' : 'you', ok ? 'math' : 'you', 3) + T(220, 167, ok ? '✓' : '!', { b: 1, f: ok ? 'math' : 'on', s: 16 }); h = 300; seen.add((ok ? 'ok' : 'no') + tri.join(''));
    tools = btns([['u0', `1 to 2: ${word(tri[0])}`, tri[0]], ['u1', `2 to 3: ${word(tri[1])}`, tri[1]], ['u2', `1 to 3: ${word(tri[2])}`, tri[2]]]); live = `<p>From 1 to 2 and on to 3: ${B(word((tri[0] + tri[1]) % 2))}. Directly from 1 to 3: ${B(word(tri[2]))}.</p><p>${ok ? B('They agree, so the three sheets can be glued.') : Y('They do not agree: in the middle, sheet 1 and sheet 3 would be glued in two different ways.')}</p>`; }
  return { h, svg: s, tools, live };
}
page({ draw, pick(k) { const i = +k[1]; if (k[0] === 'g') g[i] = 1 - g[i]; else if (k[0] === 'u') tri[i] = 1 - tri[i]; else if (k === 'r') { g = [0, 1]; t = [0, 0]; } else { t[i] = 1 - t[i]; g = g.map(x => 1 - x); moves++; } },
steps: [
 { name: 'Two strips', title: 'Glue two strips to a ring', enter() { mode = 'glue'; g = [0, 0]; t = [0, 0]; seen.clear(); },
   ask: 'Two flat strips go round a circle. They meet at the top and at the bottom. At each meeting you can glue them straight, or with one strip turned over. That makes 4 ways. How many really different bands do you get?',
   options: ['1', '2', '4'], right: 1, hint: 'Use the two buttons.',
   tasks: [{ t: () => `Try all four ways (${seen.size} of 4).`, ok: () => mode === 'glue' && ['00', '01', '10', '11'].every(x => seen.has(x)), show() { ['00', '01', '10', '11'].forEach(x => seen.add(x)); g = [0, 1]; } }],
   found: 'One turn gives a Möbius band; no turn, or two turns, gives an ordinary band. When you glue functions, “equal on the common part” is a <b>condition</b>. When you glue spaces, “the same on the common part” is a <b>choice</b>, and the choice matters.', remember: 'To glue objects, you must say <i>how</i> they are the same.' },
 { name: 'Turn a strip', title: 'Two descriptions of the same band', enter() { mode = 'turn'; g = [0, 1]; t = [0, 0]; moves = 0; },
   ask: 'Before you glue, you may turn a whole strip over. This changes the description at both of its ends. You start with one turn, at the bottom. Can you reach “straight” at both places?',
   options: ['Yes', 'No'], right: 1, hint: 'Use the buttons. Watch the top and the bottom.',
   tasks: [{ t: 'Move the turn from the bottom to the top.', ok: () => mode === 'turn' && g[0] === 1 && g[1] === 0, show() { t = [1, 0]; g = [1, 0]; } }, { t: 'Make 4 moves, and look for “straight, straight”.', after: 1, ok: () => mode === 'turn' && moves >= 4, show() { moves = 4; } }],
   found: 'Each move changes both places at once, so the number of turns stays odd. The two descriptions “turn at the top” and “turn at the bottom” give the same band, but the twist itself cannot be removed.', remember: 'Different gluing data can describe the same object.' },
 { name: 'Three pieces', title: 'Three pieces that meet in the middle', enter() { mode = 'three'; tri = [0, 0, 1]; seen.clear(); },
   ask: 'Three sheets overlap, and in the middle all three meet. You choose how to glue 1 to 2, 2 to 3, and 1 to 3. May you choose all three freely?',
   options: ['Yes', 'No, the third is forced by the other two'], right: 1, hint: 'Find choices that fit in the middle.',
   tasks: [{ t: () => `Find all the choices that fit (${[...seen].filter(x => x.startsWith('ok')).length} of 4).`, ok: () => mode === 'three' && [...seen].filter(x => x.startsWith('ok')).length === 4, show() { ['000', '101', '011', '110'].forEach(x => seen.add('ok' + x)); tri = [1, 1, 0]; } }],
   found: 'In the middle, going from 1 to 2 to 3 must be the same as going directly from 1 to 3. This is called the <b>cocycle condition</b>. Pieces, gluings on double overlaps, and this condition on triple overlaps: together they are a <b>descent datum</b>, and from it you can build the whole.', remember: 'Pieces, gluings, and one condition where three pieces meet.' }] });
}
