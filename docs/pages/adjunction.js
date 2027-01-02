{
let x = 2.4, n = 4, mode = 'up', Xs = [1, 2], Ss = ['p', 'q'], va = 2, vb = -1, word = [0, 1]; const seen = new Set(), AA = [1, 2, 3, 4, 5], BB = ['p', 'q', 'r', 's'], f = { 1: 'p', 2: 'p', 3: 'q', 4: 's', 5: 's' };
const X = z => 40 + z * 60, img = s => BB.filter(b => s.some(a => f[a] === b)), pre = t => AA.filter(a => has(t, f[a])), ltr = ['a', 'b'];
function draw() {
  let s = '', live = '', tools = '', h = 230;
  if (mode === 'up' || mode === 'down') { const up = mode === 'up', r = up ? Math.ceil(x - 1e-9) : Math.floor(x + 1e-9), L = up ? x <= n + 1e-9 : n <= x + 1e-9, Q = up ? r <= n : n <= r;
    s += T(40, 24, 'the real numbers', { a: 'start', s: 15, f: 'soft' }) + LN(24, 62, 420, 62, 'soft', 2) + T(40, 150, 'the whole numbers', { a: 'start', s: 15, f: 'soft' });
    for (let i = 0; i <= 6; i++) s += LN(X(i), 55, X(i), 69, 'soft') + PT('n' + i, X(i), 184, '' + i, { f: i === n ? 'you' : i === r ? 'math' : 'card', on: i === n, ring: i === r && i === n ? 'math' : '' });
    s += AR(X(x), 62, X(r), 184, 'math', 3, { r1: 10, r2: 20 }) + (r < 5 ? T(Math.max(X(x), X(r)) + 12, 112, up ? 'round up' : 'round down', { f: 'math', s: 15, a: 'start' }) : T(Math.min(X(x), X(r)) - 12, 112, up ? 'round up' : 'round down', { f: 'math', s: 15, a: 'end' })) + T(X(x), 42, 'x = ' + x.toFixed(1), { i: 1, f: 'you', b: 1 }) + DR('x', X(x), 62, 10, 'you', 'the number x');
    seen.add((L ? 'y' : 'n') + n); const c = v => v ? B('true') : Y('false'); live = up ? `<p>In ℝ: <i>x</i> ≤ <i>n</i>, that is ${x.toFixed(1)} ≤ ${n}: ${c(L)}</p><p>In ℤ: ⌈<i>x</i>⌉ ≤ <i>n</i>, that is ${r} ≤ ${n}: ${c(Q)}</p>` : `<p>In ℝ: <i>n</i> ≤ <i>x</i>, that is ${n} ≤ ${x.toFixed(1)}: ${c(L)}</p><p>In ℤ: <i>n</i> ≤ ⌊<i>x</i>⌋, that is ${n} ≤ ${r}: ${c(Q)}</p>`; h = 222; }
  if (mode === 'sets') { const ax = i => 60 + i * 80, bx = i => 85 + i * 90, fx = img(Xs), ps = pre(Ss), L = sub(fx, Ss), Q = sub(Xs, ps);
    s += BX(14, 34, 412, 80, { r: 40 }) + BX(30, 184, 380, 80, { r: 40 }) + T(26, 26, 'A', { i: 1 }) + T(30, 286, 'B', { i: 1 }); AA.forEach((a, i) => s += AR(ax(i), 74, bx(BB.indexOf(f[a])), 224, has(Xs, a) ? 'ink' : 'soft', has(Xs, a) ? 2.6 : 1.3));
    AA.forEach((a, i) => s += PT('A' + a, ax(i), 74, '' + a, { on: has(Xs, a), ring: has(ps, a) ? 'math' : '' })); BB.forEach((b, i) => s += PT('B' + b, bx(i), 224, b, { on: has(Ss, b), ring: has(fx, b) ? 'math' : '' }));
    seen.add(L ? 'Y' : 'N'); const c = v => v ? B('true') : Y('false'); live = `<p>In <i>B</i>: <i>f</i>(<i>X</i>) ⊆ <i>S</i>, that is ${set(fx.map(I))} ⊆ ${set(BB.filter(b => has(Ss, b)).map(I))}: ${c(L)}</p><p>In <i>A</i>: <i>X</i> ⊆ <i>f</i>⁻¹(<i>S</i>), that is ${set(AA.filter(a => has(Xs, a)))} ⊆ ${set(ps)}: ${c(Q)}</p>`; h = 296; }
  if (mode === 'free') { const v = [va, vb], m = z => String(z).replace('-', '−'), sum = word.reduce((t, l) => t + v[l], 0); s += BX(14, 26, 412, 70) + T(28, 50, 'letters', { a: 'start', s: 15, f: 'soft' }) + PT('', 150, 62, 'a', { f: 'card' }) + PT('', 290, 62, 'b', { f: 'card' }) + T(186, 68, '↦ ' + m(va), { b: 1, f: 'you', s: 19, a: 'start' }) + T(326, 68, '↦ ' + m(vb), { b: 1, f: 'you', s: 19, a: 'start' });
    s += BX(14, 122, 412, 92) + T(28, 146, 'words', { a: 'start', s: 15, f: 'soft' }); const g = Math.min(44, 250 / Math.max(1, word.length)); word.forEach((l, i) => { const px = 110 + i * g; s += C(px, 168, 15, l ? 'c1' : 'c0', 'soft', 1.2) + T(px, 173, ltr[l], { i: 1 }) + T(px, 204, m(v[l]), { s: 14, f: 'you' }); }); s += T(412, 176, '↦ ' + m(sum), { a: 'end', b: 1, f: 'math', s: 21 });
    if (word.length >= 4) seen.add('w' + word.join('')); tools = rng('va', `Value of the letter <i>a</i>: ${m(va)}`, -3, 3, va) + rng('vb', `Value of the letter <i>b</i>: ${m(vb)}`, -3, 3, vb) + btns([['wa', 'add <i>a</i>'], ['wb', 'add <i>b</i>'], ['wx', 'Delete the last letter']]); live = `<p>You choose the values of the 2 letters. The value of the word <i>${word.map(l => ltr[l]).join('') || '(empty)'}</i> is then forced: ${word.length ? word.map(l => m(v[l])).join(' + ').replace(/\+ −/g, '− ') + ' = ' : ''}${B(m(sum))}.</p>`; h = 226; }
  return { h, svg: s, tools, live };
}
page({ draw, pick(k, v) { if (k === 'va') va = v; else if (k === 'vb') vb = v; else if (k === 'wx') word = word.slice(0, -1); else if (k[0] === 'w') { if (word.length < 7) word = [...word, k === 'wb' ? 1 : 0]; } else if (k[0] === 'n') n = +k[1]; else if (k[0] === 'A') Xs = flip(Xs, +k[1]); else Ss = flip(Ss, k[1]); }, drag(k, px) { x = Math.round(clamp((px - 40) / 60, 0, 6) * 10) / 10; },
steps: [
 { name: 'Round up', title: 'The best whole number above', enter() { mode = 'up'; x = 2.4; n = 4; seen.clear(); },
   ask: 'You have a real number <i>x</i> and a whole number <i>n</i>. Compare two questions. In the real numbers: is <i>x</i> ≤ <i>n</i>? In the whole numbers: is ⌈<i>x</i>⌉ ≤ <i>n</i>, where ⌈<i>x</i>⌉ is <i>x</i> rounded up? Can the answers be different?',
   options: ['Yes, if <i>x</i> is just below <i>n</i>', 'No, never'], right: 1, hint: 'Drag <i>x</i>. Click a whole number to change <i>n</i>.',
   tasks: [{ t: 'Find a case where both answers are “false”.', ok: () => mode === 'up' && [...seen].some(s => s[0] === 'n'), show() { x = 3.3; n = 3; } }, { t: 'Put <i>x</i> between 4.5 and 4.9, and find the smallest <i>n</i> for which both are true.', ok: () => mode === 'up' && x >= 4.5 && x <= 4.9 && n === 5, show() { x = 4.7; n = 5; } }],
   found: `⌈<i>x</i>⌉ is the smallest whole number above <i>x</i>. So everything that <i>x</i> can say to whole numbers, ⌈<i>x</i>⌉ says too: ${M('⌈<i>x</i>⌉ ≤ <i>n</i> ⟺ <i>x</i> ≤ <i>n</i>')}. Rounding up is the <b>left adjoint</b> of the inclusion of ℤ in ℝ.`,
   remember: 'An adjunction translates a question in one world into the same question in another world.' },
 { name: 'Round down', title: 'The best whole number below', enter() { mode = 'down'; x = 2.4; n = 1; seen.clear(); },
   ask: 'Now the question is on the other side: is <i>n</i> ≤ <i>x</i>? Which whole number can stand for <i>x</i> here?',
   options: ['⌈<i>x</i>⌉, rounded up again', '⌊<i>x</i>⌋, rounded down'], right: 1, hint: 'Drag <i>x</i> and change <i>n</i>.',
   tasks: [{ t: 'With <i>x</i> between 3.1 and 3.9, find the largest <i>n</i> for which both answers are true.', ok: () => mode === 'down' && x >= 3.1 && x <= 3.9 && n === 3, show() { x = 3.6; n = 3; } }],
   found: `${M('<i>n</i> ≤ <i>x</i> ⟺ <i>n</i> ≤ ⌊<i>x</i>⌋')}. Rounding down is the <b>right adjoint</b> of the same inclusion. One inclusion has two best approximations: one from above, one from below.`,
   remember: 'Left adjoint: best from above. Right adjoint: best from below. (For ordered sets.)' },
 { name: 'Sets', title: 'The same pattern for a map', enter() { mode = 'sets'; Xs = [1, 3]; Ss = ['p', 'q']; seen.clear(); },
   ask: 'A map <i>f</i> from <i>A</i> to <i>B</i>, a set <i>X</i> above, a set <i>S</i> below. One question in <i>B</i>: is the image of <i>X</i> inside <i>S</i>? One question in <i>A</i>: is <i>X</i> inside the inverse image of <i>S</i>? Can the answers be different?',
   options: ['Yes', 'No'], right: 1, hint: 'Click points on both sides. Blue rings: the image of <i>X</i> below, the inverse image of <i>S</i> above.',
   tasks: [{ t: 'Make both answers false, then both true.', ok: () => mode === 'sets' && seen.has('N') && seen.has('Y'), show() { Xs = [1, 2]; Ss = ['p']; seen.add('N'); } }],
   found: 'Both questions say: “every point of <i>X</i> lands in <i>S</i>”. So the image is left adjoint to the inverse image. You can now see why “there and back” only adds points: take <i>S</i> = <i>f</i>(<i>X</i>); the first answer is true, so the second is true too.',
   remember: 'Image ⊣ inverse image.' },
 { name: 'Free', title: 'Few choices, many consequences', enter() { mode = 'free'; word = [0, 1]; va = 2; vb = -1; seen.clear(); },
   ask: 'Words are made of the letters <i>a</i> and <i>b</i>. We want to give every word a number, so that putting two words together adds their numbers. How many numbers can you choose freely?',
   options: ['One for every word', 'Only 2: one for each letter', 'None'], right: 1, hint: 'Choose the values of the letters, and build words.',
   tasks: [{ t: 'Build a word with 4 letters or more whose value is 0. (The letters must not both have the value 0.)', ok: () => mode === 'free' && word.length >= 4 && (va || vb) && word.reduce((t, l) => t + [va, vb][l], 0) === 0, show() { va = 1; vb = -1; word = [0, 1, 1, 0]; } }],
   found: 'Any two numbers for the letters give exactly one map that respects the structure on all words. This is why words are called <b>free</b>. “Words” is left adjoint to “forget the structure”. Here both sides are sets of maps, not only true or false, but the pattern is the same: two sides, one content.',
   remember: 'Maps out of a free object = free choices on the generators.' }] });
}
