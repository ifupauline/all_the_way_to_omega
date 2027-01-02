{
const SH = ['c0', 'c1', 'c2', 'c3'], NM = ['a', 'b', 'c', 'd']; let word = [0, 1, 2], f = [1, 0, 1, 2], op = 'rev', mode = 'sq'; const done = new Set(), bad = new Set(), ok = new Set();
const OPS = { rev: ['turn the list round', w => [...w].reverse()], first: ['keep only the first', w => w.slice(0, 1)], twice: ['write it twice', w => [...w, ...w]], sort: ['put it in alphabetical order', w => [...w].sort()], uniq: ['remove repetitions', w => [...new Set(w)]] };
const ap = w => OPS[op][1](w), fm = w => w.map(x => f[x]);
const list = (w, cx, y) => { const g = Math.min(28, 190 / Math.max(1, w.length)); return BX(cx - 102, y - 24, 204, 48, { r: 14 }) + (w.length ? w.map((x, i) => { const px = cx + (i - (w.length - 1) / 2) * g; return C(px, y, Math.min(13, g / 2 - .6), SH[x], 'soft', 1.2) + T(px, y + 5, NM[x], { i: 1, s: g < 22 ? 13 : 16 }); }).join('') : T(cx, y + 5, 'empty', { s: 14, f: 'soft' })); };
function draw() {
  const a = word, b = fm(a), c = ap(a), d1 = ap(b), d2 = fm(c), eq = d1.join() === d2.join(); let s = '';
  s += list(a, 110, 36) + list(b, 330, 36) + list(c, 110, 190) + AR(214, 36, 226, 36, 'ink', 2, { r1: 0, r2: 0 }) + T(220, 18, 'f', { i: 1, f: 'you' });
  s += AR(110, 62, 110, 162, 'ink', 2, { r1: 0, r2: 0 }) + T(100, 118, OPS[op][0], { a: 'end', s: 14 }).replace('x="100"', 'x="120"').replace('text-anchor="end"', 'text-anchor="start"');
  s += AR(330, 62, 330, 144, 'math', 2.6, { r1: 0, r2: 0 }) + AR(214, 196, 226, 210, 'you', 2.6, { r1: 0, r2: 0 });
  s += list(d1, 330, 172) + list(d2, 330, 228) + T(330, 268, eq ? 'the same' : 'different!', { b: 1, f: eq ? 'math' : 'you', s: 18 });
  if (word.length) { const k = word.join() + f.join(); if (op === 'rev' && word.length > 2) done.add(k); if (!eq) bad.add(op); }
  const tools = `<div>${btns([['x', 'Delete the last letter'], ...range(4).map(i => ['w' + i, 'add <i>' + NM[i] + '</i>'])])}</div><div><p class="hint">The map <i>f</i> changes letters. Click a letter to change its value:</p>${btns(range(4).map(i => ['f' + i, `<i>${NM[i]}</i> → <i>${NM[f[i]]}</i>`]))}</div>` + (mode === 'sq' ? '' : `<div><p class="hint">What to do with a list:</p>${btns(Object.entries(OPS).filter(([k]) => mode === 'all' || k === 'sort').map(([k, v]) => ['o' + k, v[0], k === op]))}</div>`);
  return { h: 282, svg: s, tools, live: `<p>Change the letters, then ${OPS[op][0]}: ${B(d1.map(x => NM[x]).join(' ') || 'empty')}</p><p>${OPS[op][0][0].toUpperCase() + OPS[op][0].slice(1)}, then change the letters: ${Y(d2.map(x => NM[x]).join(' ') || 'empty')}</p>` };
}
page({ draw, pick(k) { if (k === 'x') word = word.slice(0, -1); else if (k[0] === 'w') { if (word.length < 5) word = [...word, +k[1]]; } else if (k[0] === 'f') f[+k[1]] = (f[+k[1]] + 1) % 4; else op = k.slice(1); },
steps: [
 { name: 'The square', title: 'Two ways round a square', enter() { mode = 'sq'; op = 'rev'; word = [0, 1]; f = [1, 0, 1, 2]; done.clear(); },
   ask: 'You have a list of letters. You can change every letter with a map <i>f</i>. And you can turn the list round. Does it matter which of the two you do first?',
   options: ['Yes', 'No, never'], right: 1, hint: 'Build a list and choose <i>f</i>. Compare the two lists at the bottom right.',
   tasks: [{ t: () => `Try three different cases with lists of 3 letters or more (${Math.min(3, done.size)} of 3).`, ok: () => mode === 'sq' && done.size >= 3, show() { word = [0, 1, 2, 2]; [1, 2, 3].forEach(x => done.add(x)); } }],
   found: 'Turning a list round only moves places. It never looks at the letters, so it does not notice that they have changed. We say that the square <b>commutes</b>, and that “turn round” is <b>natural</b>.',
   remember: 'Natural: first the map, then the change of form, or the other way round. Same result.' },
 { name: 'Break it', title: 'Alphabetical order', enter() { mode = 'sort'; op = 'sort'; word = [0, 1]; f = [0, 1, 2, 3]; },
   ask: 'Now the change of form is “put the letters in alphabetical order”. Is this natural?',
   options: ['Yes', 'No'], right: 1, hint: 'Find a list and a map <i>f</i> for which the two results are different.',
   tasks: [{ t: 'Make the two results different.', ok: () => mode === 'sort' && bad.has('sort'), show() { word = [0, 1]; f = [1, 0, 2, 3]; } }],
   found: 'To sort, you must look at the letters and compare them. If <i>f</i> changes their order, sorting first and sorting later do not agree. One case is enough: it is not natural.',
   remember: 'A natural change of form may use the places, not what stands there.' },
 { name: 'Judge', title: 'Which of these are natural?', enter() { mode = 'all'; op = 'uniq'; word = [0, 1]; f = [0, 1, 2, 3]; bad.clear(); },
   ask: 'Keep only the first letter; write the list twice; remove repetitions; alphabetical order. Besides the alphabetical order, one of them is not natural. Which one?',
   options: ['Keep only the first', 'Write it twice', 'Remove repetitions'], right: 2, hint: 'Choose what to do, then look for a case where the results are different.',
   tasks: [{ t: 'Show that it is not natural.', ok: () => mode === 'all' && bad.has('uniq'), show() { op = 'uniq'; word = [0, 1]; f = [2, 2, 2, 3]; } }],
   found: 'The list <i>a b</i> has no repetition. But if <i>f</i> sends both letters to <i>c</i>, there is a repetition after <i>f</i>, and not before. “Is it the same letter?” is also a question about the letters.',
   remember: 'In category theory: for every map <i>f</i>, both ways round the square are equal.' }] });
}
