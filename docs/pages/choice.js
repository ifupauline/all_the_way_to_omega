{
let th = 60, start = 0, mode = 'arc', tw = true; const seen = new Set(), CX = 220, BY = 250, RX = 150, RY = 34;
/* the two sheets over the circle: twisted = the edge of a Möbius band, or two separate circles */
const up = a => { const r = a * Math.PI / 180; if (!tw) return s => [CX + RX * Math.cos(r), 118 - RY * Math.sin(r) + (s ? 40 : -34)]; return s => { const q = (a + 360 * s) * Math.PI / 360; return [CX + (RX + 16 * Math.cos(q)) * Math.cos(r), 118 - RY * Math.sin(r) - 42 * Math.cos(q)]; }; };
const dn = a => [CX + RX * Math.cos(a * Math.PI / 180), BY - RY * Math.sin(a * Math.PI / 180)];
const line = (g, a, b, o) => P('M' + range(Math.max(2, Math.ceil(Math.abs(b - a) / 4) + 1)).map((_, i, L) => g(a + (b - a) * i / (L.length - 1)).map(z => z.toFixed(1)).join(' ')).join('L'), o), A0 = 250;
function draw() {
  let s = ''; s += line(dn, 0, 360, { st: 'soft', w: 2.5 }); [0, 1].forEach(z => s += line(a => up(a)(z), 0, 360, { st: 'line', w: 6 })); for (let a = 10; a < 370; a += 30) [0, 1].forEach(z => s += C(...up(a)(z), 2.5, 'soft', 'soft', 1));
  const sh = a => { const t = Math.floor(a / 360), b = a - 360 * t; return up(b)(tw ? (start + t) % 2 : start); }; s += line(dn, A0, A0 + th, { st: 'you', w: 6 }) + line(sh, A0, A0 + th, { st: 'math', w: 6 });
  const e = sh(A0 + th), b = sh(A0); [0, 1].forEach(z => { const q = up(A0)(z); s += PT('s' + z, ...q, '', { r: 11, on: z === start, f: z === start ? 'math' : 'card', label: 'starting point ' + (z + 1) }); }); s += C(...e, 8, 'math', 'card', 2.5) + LN(...e, ...dn(A0 + th), 'math', 1.5, '4 5') + C(...dn(A0), 7, 'you', 'card', 2); s += T(CX, BY + 58, 'the circle', { s: 15, f: 'soft' });
  const full = th >= 360, close = Math.hypot(e[0] - b[0], e[1] - b[1]) < 3; if (full) seen.add((tw ? 't' : 'n') + start);
  return { h: 318, svg: s, tools: rng('th', `Length of your piece of the circle: ${th}°`, 20, 360, th, 5), live: `<p>${full ? (close ? B('The choice comes back to its own beginning.') + ' It is a choice on the whole circle.' : Y('You are back at the same place of the circle, but at the other point above it.') + ' The choice does not close.') : `On this piece of ${Y(th + '°')} there is a choice without jumps: the blue line.`}</p>` };
}
page({ draw, pick(k, v) { if (k === 'th') th = v; else start = +k[1]; },
steps: [
 { name: 'On a piece', title: 'Two points above every point', enter() { mode = 'arc'; tw = true; th = 60; start = 0; seen.clear(); },
   ask: 'Above every point of the circle there are two points. You want to <b>choose</b> one of them for each point of the circle, without jumping. You start at one place and go on. How long can your piece of the circle be?',
   options: ['Only a short piece', 'Any piece that is not the whole circle'], right: 1, hint: 'Click one of the two starting points, and move the slider.',
   tasks: [{ t: 'Choose on a piece of 300° or more, but not on the whole circle.', ok: () => mode === 'arc' && th >= 300 && th < 360, show() { th = 330; } }],
   found: 'On every piece that is not the whole circle, the choice is easy: you follow the thread. And there are exactly two ways, one for each starting point.', remember: 'Locally, you can always choose.' },
 { name: 'All the way', title: 'Go all the way round', enter() { mode = 'full'; tw = true; th = 180; start = 0; seen.clear(); },
   ask: 'Now go round the whole circle. Will you come back to the point where you began?',
   options: ['Yes', 'No', 'It depends on the starting point'], right: 1, hint: 'Move the slider to the end, for both starting points.',
   tasks: [{ t: 'Go round from both starting points.', ok: () => mode === 'full' && seen.has('t0') && seen.has('t1'), show() { th = 360; start = 1; seen.add('t0'); } }],
   found: 'After one turn you arrive at the <b>other</b> point. So there is no choice on the whole circle, although above every point there is something to choose. In the world of sheaves on the circle, this is a surjective map without a section: the axiom of choice is false there.', remember: 'A choice on every piece does not give a choice on the whole.' },
 { name: 'Untwisted', title: 'The other covering', enter() { mode = 'triv'; tw = false; th = 180; start = 0; seen.clear(); },
   ask: 'Here again there are two points above every point, but the threads are not twisted. How many choices are there on the whole circle?',
   options: ['None', 'Exactly 2', 'Infinitely many'], right: 1, hint: 'Go round again, from both starting points.',
   tasks: [{ t: 'Find both of them.', ok: () => mode === 'triv' && seen.has('n0') && seen.has('n1'), show() { th = 360; start = 1; seen.add('n0'); } }],
   found: 'Each piece of this covering looks exactly like a piece of the twisted one. Only the whole is different. If you look at small pieces only, you cannot tell them apart.', remember: 'Local information does not decide the whole.' }] });
}
