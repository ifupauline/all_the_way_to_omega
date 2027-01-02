{
let n1 = 3, n2 = 2, D = {}, mode = 'faults', rep1 = false; const NA = ['a', 'b', 'c'], NB = ['p', 'q'], key = (i, j) => i + ',' + j, seen = new Set(), cells = () => range(n1).flatMap(i => range(n2).map(j => key(i, j)));
const num = k => D[k] || 0, doubles = () => cells().filter(k => num(k) > 1), holes = () => cells().filter(k => !num(k)), total = () => cells().reduce((t, k) => t + num(k), 0);
function draw() {
  const c = mode === 'const', gx = i => 150 + i * 88, gy = j => 70 + j * 74, A = c ? ['a', 'b'] : NA, Bn = c ? ['a', 'b'] : NB; let s = BX(100, 28, n1 * 88 + 12, n2 * 74 + 12, { r: 16 }) + T(100, 18, 'sections on the whole space {1, 2}', { a: 'start', s: 15, f: 'soft' });
  range(n1).forEach(i => range(n2).forEach(j => { const k = key(i, j), m = num(k), x = gx(i), y = gy(j), bad = m > 1 ? 'you' : !m ? 'math' : ''; s += `<g ${c ? '' : `role="button" tabindex="0" data-k="${k}" aria-label="sections with pieces ${A[i]} and ${Bn[j]}: ${m}"`}>` + BX(x - 38, y - 31, 76, 62, { r: 12, f: 'card', st: bad || 'line', w: bad ? 2.5 : 1.3, dash: m ? '' : '6 5' }) + range(m).map(q => C(x + (q - (m - 1) / 2) * 24, y, 9, 'ink', 'ink')).join('') + (m ? '' : T(x, y + 5, 'missing', { s: 13, f: 'math' })) + '</g>'; }));
  const by = 28 + n2 * 74 + 40; range(n1).forEach(i => s += C(gx(i), by + 4, 15, 'c0', 'soft') + T(gx(i), by + 9, A[i], { i: 1 })); range(n2).forEach(j => s += C(56, gy(j), 15, 'c1', 'soft') + T(56, gy(j) + 5, Bn[j], { i: 1 })); s += T(100 + n1 * 44, by + 42, 'pieces on {1}', { s: 15, f: 'soft' }) + T(56, by + 9, 'pieces', { s: 15, f: 'soft' }) + T(56, by + 27, 'on {2}', { s: 15, f: 'soft' });
  const d = doubles().length, m = holes().length; seen.add(`${+!!d}${+!!m}`); return { h: by + 52, svg: s, tools: mode === 'faults' ? '' : btns([['merge', 'Repair 1: doubles become one'], ['fill', 'Repair 2: add what is missing'], ...(mode === 'repair' ? [['reset', 'Start again']] : [])]),
    live: `<p>Sections on the whole: ${Y(total())}. Pairs of pieces: ${B(n1 * n2)}.</p><p>${!d && !m ? B('A sheaf: each pair of pieces comes from exactly one section.') : [d ? `${Y('Doubles')}: two different sections with the same pieces.` : '', m ? `${B('Missing')}: a pair of pieces that comes from no section.` : ''].join(' ')}</p>` };
}
const fill = () => cells().forEach(k => { if (!num(k)) D[k] = 1; }), merge = () => cells().forEach(k => { if (num(k) > 1) D[k] = 1; });
const st = () => { n1 = 3; n2 = 2; D = { '0,0': 2, '1,0': 1, '1,1': 1, '2,1': 2 }; };
page({ draw, pick(k) { if (k === 'merge') merge(); else if (k === 'fill') fill(); else if (k === 'reset') st(); else D[k] = (num(k) + 1) % 3; },
steps: [
 { name: 'Two faults', title: 'What can be wrong with a presheaf?', enter() { mode = 'faults'; st(); seen.clear(); },
   ask: 'The space has two separate points, 1 and 2. A section on the whole space has a piece on {1} and a piece on {2}. Each black dot is a section; it stands in the box of its two pieces. In a <b>sheaf</b>, how many dots are in each box?',
   options: ['At least one', 'At most one', 'Exactly one'], right: 2, hint: 'Click a box to change the number of its dots: 0, 1, 2.',
   tasks: [{ t: 'Make a presheaf with doubles, but with nothing missing.', ok: () => mode === 'faults' && !holes().length && doubles().length > 0, show() { fill(); } }, { t: 'Make a sheaf.', ok: () => mode === 'faults' && !holes().length && !doubles().length, show() { fill(); merge(); } }],
   found: 'There are two faults. <b>Doubles</b>: two sections look the same on all pieces, but are not equal. <b>Missing</b>: the pieces fit, but nobody has glued them. Here the points are separate, so every pair of pieces fits. (On the empty set a sheaf has exactly one section.)', remember: 'Sheaf = no doubles, and nothing missing.' },
 { name: 'Repair', title: 'Repair the presheaf', enter() { mode = 'repair'; st(); },
   ask: 'Now repair it. First, make the doubles equal. Then add the missing sections. At the start there are 6 sections and 6 boxes. How many sections are there at the end?',
   options: ['6', '4', '10'], right: 0, hint: 'Use the two buttons.',
   tasks: [{ t: 'Repair both faults.', ok: () => mode === 'repair' && !holes().length && !doubles().length, show() { merge(); fill(); } }],
   found: 'After the first repair there are 4 sections, after the second 6. The number is the same as before by accident: the sections are not the same ones. Nothing else was changed, so this is the sheaf that is nearest to the presheaf. It is called the <b>associated sheaf</b>.', remember: 'Sheafification: first make equal what looks equal, then add what fits.' },
 { name: 'Constants', title: 'Repair the constant functions', enter() { mode = 'const'; n1 = n2 = 2; D = { '0,0': 1, '1,1': 1 }; },
   ask: 'Take the functions on {1, 2} that are constant, with the two values <i>a</i> and <i>b</i>. So there are only 2 sections on the whole space: “always <i>a</i>” and “always <i>b</i>”. What do you get after the repair?',
   options: ['Still 2', 'All 4 functions'], right: 1, hint: 'Is there a double? Is something missing?',
   tasks: [{ t: 'Repair it.', ok: () => mode === 'const' && !holes().length, show() { fill(); } }],
   found: 'The functions “<i>a</i> at 1, <i>b</i> at 2” and “<i>b</i> at 1, <i>a</i> at 2” were missing. They are constant near each point, but not on the whole. The repaired presheaf is the sheaf of <b>locally constant</b> functions.', remember: 'The constant presheaf becomes the sheaf of locally constant functions.' }] });
}
