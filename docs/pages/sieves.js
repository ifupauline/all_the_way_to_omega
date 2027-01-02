{
const Q = { free: { P: { X: [220, 46], A: [120, 136], B: [320, 136], C: [220, 226], D: [380, 226] }, E: [['A', 'X'], ['B', 'X'], ['C', 'A'], ['C', 'B'], ['D', 'B']] }, open: { P: { X: [220, 46], A: [110, 146], B: [330, 146], O: [220, 236] }, E: [['A', 'X'], ['B', 'X'], ['O', 'A'], ['O', 'B']] } };
const LB = { X: '{1, 2}', A: '{1}', B: '{2}', O: '∅' }; let S1 = [], w = 'free', mode = 'sieve'; const seen = new Set();
const below = x => { const r = new Set([x]); for (let i = 0; i < 4; i++) Q[w].E.forEach(([a, b]) => r.has(b) && r.add(a)); return [...r]; }, rest = h => S1.filter(x => has(below(h), x));
const covers = () => has(S1, 'X') || (has(S1, 'A') && has(S1, 'B'));
function draw() {
  const q = Q[w], op = w === 'open', re = mode === 'rest', r = re ? rest('B') : []; let s = ''; if (re) s += BX(190, 104, 236, 154, { r: 30, f: 'mathbg', st: 'math', dash: '7 5' });
  q.E.forEach(([a, b]) => s += AR(...q.P[a], ...q.P[b], has(S1, a) ? 'you' : 'soft', has(S1, a) ? 3 : 1.8, { r1: op ? 26 : 20, r2: op ? 28 : 22 }));
  for (const x in q.P) { const on = has(S1, x), [px, py] = q.P[x]; if (op) { s += `<g role="button" tabindex="0" data-k="${x}" aria-label="${LB[x]}" aria-pressed="${on}">` + BX(px - 34, py - 21, 68, 42, { r: 20, f: on ? 'you' : 'card', st: on ? 'you' : 'soft', w: 2 }) + T(px, py + 6, LB[x], { s: 17, f: on ? 'on' : 'ink' }) + '</g>'; } else s += PT(x, px, py, x, { on, r: 19 }); }
  seen.add([...S1].sort().join('') || '-'); const nm = x => op ? LB[x] : I(x), n = S1.length, top = has(S1, 'X');
  return { h: 274, svg: s, live: `<p>Sieve on ${nm('X')}: arrows from ${Y(set(Object.keys(q.P).filter(x => has(S1, x)).map(nm)))}${top ? `. It contains ${nm('X')} itself, so it is everything: the ${B('maximal')} sieve.` : ''}</p>` +
    (re ? `<p>Seen from <i>B</i>: ${B(set(['B', 'C', 'D'].filter(x => has(r, x)).map(I)))}${has(r, 'B') ? ': maximal on <i>B</i>' : ''}</p>` : mode === 'cover' ? `<p>Union of its sets: ${covers() ? B('{1, 2}: it covers.') : Y((has(S1, 'A') ? '{1}' : has(S1, 'B') ? '{2}' : '∅') + ': it does not cover.')}</p>` : '') };
}
const tog = x => { if (has(S1, x)) S1 = S1.filter(y => !has(below(y), x)); else S1 = cup(S1, below(x)); };
page({ draw, pick: tog, steps: [
 { name: 'A sieve', title: 'Who is in, brings all below', enter() { mode = 'sieve'; w = 'free'; S1 = []; seen.clear(); },
   ask: 'A <b>sieve</b> on <i>X</i> is a set of arrows into <i>X</i>. If an arrow is in the sieve, then every arrow that first goes somewhere else and then along it is in the sieve too. How many sieves are there on <i>X</i> in this picture?',
   options: ['5', '9', '32'], right: 1, hint: 'Click an object: its arrow to <i>X</i> goes into the sieve, with everything below it.',
   tasks: [{ t: 'Make the sieve that contains <i>A</i> and <i>D</i>, but not <i>B</i>.', ok: () => mode === 'sieve' && has(S1, 'A') && has(S1, 'D') && !has(S1, 'B'), show() { S1 = []; tog('A'); tog('D'); } }, { t: 'Make the maximal sieve with one click.', ok: () => mode === 'sieve' && has(S1, 'X'), show() { S1 = []; tog('X'); } }],
   found: 'With <i>A</i> comes <i>C</i>. With <i>X</i> comes everything, because every arrow into <i>X</i> first goes somewhere and then stays. Without <i>X</i> there are 8 sieves, and the maximal one makes 9. These 9 sieves are the truth values at <i>X</i>: Ω(<i>X</i>).', remember: 'A sieve is closed downwards: what is in, brings all that goes through it.' },
 { name: 'Seen from below', title: 'Pull a sieve back', enter() { mode = 'rest'; w = 'free'; S1 = []; },
   ask: 'You have a sieve on <i>X</i>. Now stand at <i>B</i> and look only at the arrows into <i>B</i>: which of them, continued to <i>X</i>, are in the sieve? Can you see “everything” at <i>B</i> when the sieve on <i>X</i> is not maximal?',
   options: ['Yes', 'No'], right: 0, hint: 'The blue frame shows what can be seen from <i>B</i>.',
   tasks: [{ t: 'Make the sieve maximal seen from <i>B</i>, but not on <i>X</i>.', ok: () => mode === 'rest' && has(S1, 'B') && !has(S1, 'X'), show() { S1 = []; tog('B'); } }],
   found: 'As soon as the arrow from <i>B</i> is in the sieve, everything below <i>B</i> is in it too. In words: the statement is not (yet) true at <i>X</i>, but it has become true at <i>B</i>. So moving a sieve along an arrow is moving a truth value.', remember: 'An arrow is in the sieve exactly when, pulled back along it, the sieve becomes maximal.' },
 { name: 'To cover', title: 'When does a sieve cover?', enter() { mode = 'cover'; w = 'open'; S1 = []; },
   ask: 'Now the objects are the open sets of a space with two separate points, and arrows are inclusions. A sieve <b>covers</b> {1, 2} when the union of its sets is {1, 2}. Must a covering sieve contain {1, 2} itself?',
   options: ['Yes', 'No'], right: 1, hint: 'Click open sets.',
   tasks: [{ t: 'Find a covering sieve that is not maximal.', ok: () => mode === 'cover' && covers() && !has(S1, 'X'), show() { S1 = []; tog('A'); tog('B'); } }],
   found: '{1} and {2} together are enough, with ∅ below them. “Covers” is a new word that you add to a category: you say which sieves count as covers, and three rules must hold. This is a <b>Grothendieck topology</b>, and then you can speak about sheaves without any points.', remember: 'A cover is a sieve that is declared to be large enough.' }] });
}
