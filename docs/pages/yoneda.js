{
const Vp = { u: [70, 60], w: [70, 190], v: [190, 125], x: [350, 60], y: [350, 190] }, Ed = { a: ['u', 'v'], b: ['v', 'w'], c: ['w', 'u'], d: ['v', 'x'], e: ['x', 'y'], h: ['y', 'v'] };
let mode = 'edge', e0 = 'a', v0 = 'u', p0 = 0, free = [0, 0, 0, 0]; const seen = new Set();
/* a set with 7 points on which a quarter turn acts: one orbit of 4, one of 2, one of 1 */
const turn = { 0: 1, 1: 2, 2: 3, 3: 0, 4: 5, 5: 4, 6: 6 }, Pp = { 0: [290, 50], 1: [350, 110], 2: [290, 170], 3: [230, 110], 4: [255, 236], 5: [325, 236], 6: [400, 226] }, NM = ['p', 'q', 'r', 's', 't', 'u', 'v'], it = (p, k) => k ? it(turn[p], k - 1) : p, CL = ['c0', 'c1', 'c2', 'c3'];
function draw() {
  let s = '', live = '', h = 300;
  if (mode !== 'turn' && mode !== 'free') { const ed = mode === 'edge';
    s += BX(20, 8, 400, 234, { r: 26 }); for (const [k, [p, q]] of Object.entries(Ed)) { const A1 = Vp[p], B1 = Vp[q], mx = (A1[0] + B1[0]) / 2, my = (A1[1] + B1[1]) / 2, on = ed && k === e0, t = Math.atan2(B1[1] - A1[1], B1[0] - A1[0]), g = k === 'a' || k === 'd' ? -1 : 1;
      s += `<g ${ed ? `role="button" tabindex="0" data-k="${k}" aria-label="edge ${k}" aria-pressed="${on}"` : ''}>` + S('path', { d: `M${A1}L${B1}`, stroke: 'transparent', 'stroke-width': 30 }) + AR(...A1, ...B1, on ? 'you' : 'soft', on ? 5 : 2) + T(mx - 15 * g * Math.sin(t), my + 15 * g * Math.cos(t) + 5, k, { i: 1 }) + '</g>'; }
    const im = ed ? Ed[e0] : [v0]; for (const k in Vp) s += PT(ed ? '' : k, ...Vp[k], k, { f: has(im, k) ? (ed ? 'math' : 'you') : 'card', on: !ed && k === v0 });
    s += BX(ed ? 120 : 170, 262, ed ? 200 : 100, 62, { r: 20 }); if (ed) { s += AR(160, 293, 280, 293, 'you', 5) + PT('', 160, 293, '0', { f: 'math' }) + PT('', 280, 293, '1', { f: 'math' }); seen.add('e' + e0); } else { s += PT('', 220, 293, '0', { f: 'you' }); seen.add('v' + v0); } h = 334;
    live = ed ? `<p>You send the one edge to ${Y(I(e0))}. Then its ends are forced: 0 ↦ ${B(I(im[0]))}, 1 ↦ ${B(I(im[1]))}.</p><p>Maps from this small graph to the large one: 6, one for each edge.</p>` : `<p>You send the one vertex to ${Y(I(v0))}. Nothing else has to be chosen.</p><p>Maps: 5, one for each vertex.</p>`; }
  else { const fr = mode === 'free', val = range(4).map(k => fr ? free[k] : it(p0, k)), okk = range(4).every(k => turn[val[k]] === val[(k + 1) % 4]); const G = [[90, 50], [150, 110], [90, 170], [30, 110]];
    s += T(90, 20, 'the turns', { s: 15, f: 'soft' }) + T(300, 20, 'the set X', { s: 15, f: 'soft' }); G.forEach((g, k) => s += AR(...g, ...G[(k + 1) % 4], 'line', 2, { bend: -12 })); for (const p in turn) if (turn[p] != p) s += AR(...Pp[p], ...Pp[turn[p]], 'line', 2, { bend: +p < 4 ? -12 : -9, r1: 18, r2: 20 }); s += P('M390 211C372 186 428 186 411 210', { st: 'line', w: 2 });
    for (const p in turn) { const ks = range(4).filter(k => val[k] === +p); s += PT(fr ? '' : 'P' + p, ...Pp[p], NM[p], { f: ks.length ? CL[ks[0]] : 'card', tf: 'ink', on: !fr && +p === p0, ring: !fr && +p === p0 ? 'you' : '' }); if (ks.length > 1) ks.slice(1).forEach((k, i) => s += C(Pp[p][0] + 15 + i * 9, Pp[p][1] + 15, 6, CL[k], 'soft', 1)); }
    G.forEach((g, k) => s += PT(fr ? 'F' + k : '', ...g, ['e', 'r', 'r²', 'r³'][k], { f: CL[k], tf: 'ink', ring: !fr && !k ? 'you' : '', r: 19 })); if (!fr) seen.add('p' + p0);
    if (fr && okk) seen.add('ok' + val.join('')); if (fr && !okk) seen.add('bad'); live = `<p>${['e', 'r', 'r²', 'r³'].map((g, k) => `<i>${g}</i> ↦ ${(!k || fr ? Y : B)(I(NM[val[k]]))}`).join(', ')}</p><p>${fr ? (okk ? B('This map respects the turns.') : 'This map does not respect the turns: follow the arrows on both sides.') : 'Natural maps: 7, one for each point of <i>X</i>.'}</p>`; h = 266; }
  return { h, svg: s, live };
}
const cnt = c => [...seen].filter(x => x[0] === c && x !== 'bad').length;
page({ draw, pick(k) { if (k[0] === 'P') p0 = +k[1]; else if (k[0] === 'F') free[+k[1]] = (free[+k[1]] + 1) % 7; else if (mode === 'edge') e0 = k; else v0 = k; },
steps: [
 { name: 'One edge', title: 'The graph that is only one edge', enter() { mode = 'edge'; e0 = 'a'; seen.clear(); },
   ask: 'Below is a very small graph: one edge with its two ends. A map to the large graph sends edges to edges and vertices to vertices, and the ends must fit. How many such maps are there?',
   options: ['5, one for each vertex', '6, one for each edge', '5 × 5 × 6'], right: 1, hint: 'Choose where the small edge goes: click edges of the large graph.',
   tasks: [{ t: () => `Look at all the maps (${cnt('e')} of 6).`, ok: () => mode === 'edge' && cnt('e') === 6, show() { Object.keys(Ed).forEach(k => seen.add('e' + k)); } }],
   found: 'You choose one thing, the image of the edge. The images of the ends are forced, because a map of graphs must respect “start” and “end”. So maps from “one edge” to <i>G</i> are the same as edges of <i>G</i>.',
   remember: 'The small graph asks a question: “which edges do you have?”.' },
 { name: 'One vertex', title: 'The graph that is only one vertex', enter() { mode = 'vertex'; v0 = 'u'; seen.clear(); },
   ask: 'Now the small graph has only one vertex and no edge. What do the maps from it to <i>G</i> tell you?',
   options: ['The edges of <i>G</i>', 'The vertices of <i>G</i>', 'Nothing'], right: 1, hint: 'Click vertices.',
   tasks: [{ t: () => `Look at all the maps (${cnt('v')} of 5).`, ok: () => mode === 'vertex' && cnt('v') === 5, show() { Object.keys(Vp).forEach(k => seen.add('v' + k)); } }],
   found: 'With the two small graphs you can ask for all the vertices and all the edges. So the maps into <i>G</i> know everything about <i>G</i>. An object is known completely by the maps that go into it.',
   remember: 'You know an object when you know all the maps into it.' },
 { name: 'Turns', title: 'One point decides four', enter() { mode = 'turn'; p0 = 0; seen.clear(); },
   ask: 'On the left: the four turns of a square. On the right: a set <i>X</i> of 7 points on which a quarter turn acts (the arrows). A natural map respects the turn: it follows the arrows. You choose the image of <i>e</i>. How much is still free?',
   options: ['Nothing', 'The images of the other three turns'], right: 0, hint: 'Click a point of <i>X</i>: this is the image of <i>e</i>.',
   tasks: [{ t: 'Choose points from all three groups of <i>X</i>.', ok: () => mode === 'turn' && ['p0', 'p1', 'p2', 'p3'].some(x => seen.has(x)) && (seen.has('p4') || seen.has('p5')) && seen.has('p6') && seen.size > 1, show() { p0 = 6; seen.add('p0'); seen.add('p4'); } }],
   found: `The turn <i>r</i> is “<i>e</i>, turned once”. So its image must be the image of <i>e</i>, turned once. In the same way for <i>r</i>² and <i>r</i>³. This is the <b>Yoneda lemma</b>: the natural maps from “all arrows out of <i>A</i>” to <i>X</i> are exactly the elements of <i>X</i>(<i>A</i>). You find the element by asking for the image of the identity.`,
   remember: 'Look where the identity goes. Everything else follows.' },
 { name: 'Try freely', title: 'What if you choose everything yourself?', enter() { mode = 'free'; free = [0, 2, 1, 3]; seen.clear(); },
   ask: 'Now you may choose the images of all four turns. There are 7 · 7 · 7 · 7 = 2401 ways. How many of them respect the turns?',
   options: ['7', '49', '2401'], right: 0, hint: 'Click <i>e, r, r², r³</i> to change their images, one after the other.',
   tasks: [{ t: 'Find one that respects the turns.', ok: () => mode === 'free' && [...seen].some(x => x.startsWith('ok')), show() { free = [0, 1, 2, 3]; } }],
   found: 'Only 7 of the 2401 work, one for each possible image of <i>e</i>. Naturality is a very strong condition, and this is why the Yoneda lemma is so useful: a large family of maps is described by one element.',
   remember: 'Natural maps are rare, and you can count them.' }] });
}
