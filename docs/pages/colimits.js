{
const Pn = [[60, 70], [150, 50], [240, 70], [60, 170], [150, 190], [240, 170]], NM = ['a', 'b', 'c', 'd', 'e', 'g']; let mode = 'sum', glue = [], sel = null, colr = [0, 1, 2, 0, 1, 2], Cs = [[2, 0], [3, 1]], taken = []; const seen = new Set(), K = ['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6'];
const classes = (n, L) => { const p = range(n), r = x => p[x] === x ? x : r(p[x]); L.forEach(([a, b]) => { const x = r(a), y = r(b); if (x !== y) p[Math.max(x, y)] = Math.min(x, y); }); return p.map((_, i) => r(i)); };
function draw() {
  let s = '', live = '', tools = '', h = 250;
  if (mode === 'glue' || mode === 'col') { const c = classes(6, glue), reps = [...new Set(c)], col2 = mode === 'col', okk = !col2 || glue.every(([a, b]) => colr[a] === colr[b]);
    s += BX(14, 14, 272, 222, { r: 30 }) + BX(322, 14, 100, 222, { r: 30 }) + AR(288, 125, 320, 125, 'ink', 2, { r1: 2, r2: 2 }) + T(372, 36, 'glued', { s: 15, f: 'math' });
    glue.forEach(([a, b]) => s += P(`M${Pn[a]}Q${(Pn[a][0] + Pn[b][0]) / 2 + 14} ${(Pn[a][1] + Pn[b][1]) / 2 - 14} ${Pn[b]}`, { st: 'you', w: 3.5, dash: '2 7' })); Pn.forEach((p, i) => s += PT('p' + i, ...p, NM[i], { f: col2 ? K[colr[i]] : K[reps.indexOf(c[i])], tf: 'ink', ring: sel === i ? 'you' : '' }));
    reps.forEach((r, q) => { const y = 125 + (q - (reps.length - 1) / 2) * 30; const cl = range(6).filter(i => c[i] === r), good = new Set(cl.map(i => colr[i])).size === 1; s += C(339, y, 11, col2 ? (good ? K[colr[r]] : 'card') : K[q], col2 && !good ? 'you' : 'soft', col2 && !good ? 3 : 1.5) + (col2 && !good ? T(339, y + 5, '?', { s: 14, b: 1, f: 'you' }) : '') + T(355, y + 5, cl.map(i => NM[i]).join(' = '), { a: 'start', i: 1, s: cl.length > 4 ? 8 : cl.length > 3 ? 10 : 13 }); });
    if (!col2) { seen.add(`${glue.length}:${reps.length}`); live = `<p>Gluings: ${Y(glue.length)}. Points left: ${B(reps.length)}.</p><p>${6 - glue.length < reps.length ? `One gluing was not needed: 6 − ${glue.length} is ${6 - glue.length}, but ${reps.length} are left.` : 'Each gluing took away one point.'}</p>`; tools = btns([['undo', 'Take away the last gluing'], ['none', 'Start again']]); }
    else live = `<p>Glued: ${glue.map(([a, b]) => `${I(NM[a])} = ${I(NM[b])}`).join(', ')}</p><p>${okk ? B('Your colours give a colouring of the glued set.') : Y('Two glued points have different colours, so the glued point has no colour.')}</p>`; h = 250; }
  if (mode === 'sum') { s += BX(20, 20, 110, 200, { r: 34 }) + BX(20 + 130, 20, 110, 200, { r: 34 }) + BX(310, 20, 110, 200, { r: 34 }) + T(36, 240, 'A', { i: 1 }) + T(168, 240, 'B', { i: 1 }) + T(365, 240, 'the sum', { s: 15, f: 'math' }); [0, 1, 2].forEach(i => { const on = has(taken, 'A' + i); s += PT('A' + i, 75, 60 + i * 60, ['x', 'y', 'z'][i], { on }); if (on) s += PT('', 340, 50 + i * 36, ['x', 'y', 'z'][i], { f: 'c0', tf: 'ink', r: 14, s: 15 }); }); [0, 1].forEach(i => { const on = has(taken, 'B' + i); s += PT('B' + i, 205, 90 + i * 60, ['x', 'w'][i], { on }); if (on) s += PT('', 390, 50 + i * 36, ['x', 'w'][i], { f: 'c1', tf: 'ink', r: 14, s: 15 }); });
    live = `<p>In the sum: ${B(rep(taken.length, 'element'))}.</p><p>The two elements called <i>x</i> keep their colour, so we can still tell them apart.</p>`; h = 250; }
  if (mode === 'push') { const A1 = ['a₁', 'a₂', 'a₃', 'a₄'], B1 = ['b₁', 'b₂', 'b₃'], C1 = ['c₁', 'c₂'], ax = i => [60, 52 + i * 54], bx = i => [380, 79 + i * 54], cx = i => [220, 84 + i * 82]; s += BX(22, 16, 76, 232, { r: 34 }) + BX(342, 40, 76, 184, { r: 34 }) + BX(182, 44, 76, 162, { r: 34 }) + T(60, 268, 'A', { i: 1 }) + T(380, 246, 'B', { i: 1 }) + T(220, 228, 'C', { i: 1 });
    const L = Cs.map(([a, b]) => [a, 4 + b]), c = classes(7, L), reps = [...new Set(c)]; Cs.forEach(([a, b], i) => s += AR(...cx(i), ...ax(a), 'you', 3) + AR(...cx(i), ...bx(b), 'you', 3)); A1.forEach((a, i) => s += PT('', ...ax(i), a, { f: K[reps.indexOf(c[i])], tf: 'ink' })); B1.forEach((b, i) => s += PT('', ...bx(i), b, { f: K[reps.indexOf(c[4 + i])], tf: 'ink' })); C1.forEach((k, i) => s += PT('', ...cx(i), k, { f: 'card' }));
    tools = range(2).map(i => `<div><p class="hint">Arrows from <i>${C1[i]}</i>:</p>${btns([...A1.map((a, k) => [`u${i}${k}`, I(a), Cs[i][0] === k]), ...B1.map((b, k) => [`v${i}${k}`, I(b), Cs[i][1] === k])])}</div>`).join(''); const all = [...A1, ...B1]; live = `<p>Glued: ${Cs.map(([a, b]) => `${I(A1[a])} = ${I(B1[b])}`).join(', ')}</p><p>Points left: ${B(reps.length)}: ${reps.map(r => range(7).filter(i => c[i] === r).map(i => I(all[i])).join(' = ')).join('; ')}</p>`; seen.add('n' + reps.length); h = 280; }
  return { h, svg: s, tools, live };
}
page({ draw, pick(k) { if (k[0] === 'A' || k[0] === 'B') taken = flip(taken, k); else if (k === 'undo') { glue = glue.slice(0, -1); sel = null; } else if (k === 'none') { glue = []; sel = null; } else if (k[0] === 'u') Cs[+k[1]][0] = +k[2]; else if (k[0] === 'v') Cs[+k[1]][1] = +k[2]; else { const i = +k[1]; if (mode === 'col') colr[i] = (colr[i] + 1) % 3; else if (sel === null) sel = i; else { if (sel !== i && glue.length < 7) glue = [...glue, [sel, i]]; sel = null; } } },
steps: [
 { name: 'Side by side', title: 'No arrows: the sum', enter() { mode = 'sum'; taken = []; },
   ask: 'A <b>colimit</b> puts sets side by side and then glues. Here there is nothing to glue. <i>A</i> has 3 elements and <i>B</i> has 2. Both have an element called <i>x</i>. How many elements does the sum have?',
   options: ['4, because <i>x</i> counts once', '5'], right: 1, hint: 'Click all the elements to put them into the sum.',
   tasks: [{ t: 'Put everything into the sum.', ok: () => mode === 'sum' && taken.length === 5, show() { taken = ['A0', 'A1', 'A2', 'B0', 'B1']; } }],
   found: 'The sum (disjoint union, coproduct) does not look at names. Two elements are the same only if somebody glues them. Here nobody does, so there are 3 + 2 = 5.',
   remember: 'No arrows, no gluing: the colimit is the sum.' },
 { name: 'Glue', title: 'Glue points of one set', enter() { mode = 'glue'; glue = []; sel = null; seen.clear(); },
   ask: 'You have 6 points. Each gluing joins two of them. After exactly 3 gluings, how many points are left?',
   options: ['Always 3', '3 or more', '3 or fewer'], right: 1, hint: 'Click one point, then another, to glue them.',
   tasks: [{ t: 'Use 3 gluings and have 3 points left.', ok: () => seen.has('3:3'), show() { glue = [[0, 1], [1, 2], [3, 4]]; } }, { t: 'Use 3 gluings and have 4 points left.', ok: () => seen.has('3:4'), show() { glue = [[0, 1], [1, 2], [0, 2]]; } }],
   found: 'If <i>a</i> = <i>b</i> and <i>b</i> = <i>c</i>, then <i>a</i> = <i>c</i> comes for free, so a gluing of <i>a</i> and <i>c</i> changes nothing. You give a list of gluings, and the page makes the smallest equivalence relation that contains them. This colimit is the <b>coequaliser</b>.',
   remember: 'Gluing goes on in steps: friends of friends become one point.' },
 { name: 'Two sets', title: 'Glue two sets along a third: the pushout', enter() { mode = 'push'; Cs = [[2, 0], [3, 1]]; seen.clear(); },
   ask: '<i>A</i> has 4 points, <i>B</i> has 3. Each point of <i>C</i> has an arrow to <i>A</i> and an arrow to <i>B</i>: it says “glue these two”. With 2 points in <i>C</i>, can you have exactly 6 points left?',
   options: ['Yes', 'No, always 5'], right: 0, hint: 'Change the arrows with the buttons.',
   tasks: [{ t: 'Have 5 points left, and then 6.', ok: () => mode === 'push' && seen.has('n6') && seen.has('n5'), show() { Cs = [[2, 0], [2, 0]]; } }],
   found: 'If both points of <i>C</i> ask for the same gluing, the second one does nothing. In the normal case, <i>C</i> is the common part of <i>A</i> and <i>B</i>, and the pushout is their union. In topology you glue spaces in this way.',
   remember: 'Pushout: two sets, glued along what they have in common.' },
 { name: 'Maps out', title: 'What is a map out of a glued set?', enter() { mode = 'col'; glue = [[0, 1], [1, 4], [2, 5]]; colr = [0, 1, 2, 0, 1, 2]; sel = null; },
   ask: 'The points are glued: <i>a</i> = <i>b</i> = <i>e</i> and <i>c</i> = <i>g</i>. You colour the 6 points. When does this give a colouring of the glued set?',
   options: ['Always', 'When glued points have the same colour', 'When all colours are different'], right: 1, hint: 'Click a point to change its colour.',
   tasks: [{ t: 'Make a colouring that works, with three different colours.', ok: () => mode === 'col' && glue.every(([a, b]) => colr[a] === colr[b]) && new Set(colr).size === 3, show() { colr = [0, 0, 1, 2, 0, 1]; } }],
   found: 'A map out of the glued set is a map out of the old set that gives glued points the same value. There is then exactly one way to pass to the quotient. This is the universal property of a colimit: the same as for limits, with all arrows turned round.',
   remember: 'A map out of a colimit = a family of maps that agree.' }] });
}
