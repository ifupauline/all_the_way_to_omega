{
const Wd = ['now', 'u', 'v', 'w'], Pw = { now: [220, 262], u: [110, 166], v: [330, 166], w: [110, 62] }, up = { now: ['now', 'u', 'v', 'w'], u: ['u', 'w'], v: ['v'], w: ['w'] }, next = [['now', 'u'], ['now', 'v'], ['u', 'w']];
let val = { p: [], q: [] }, mode = 'facts', note = ''; const seen = new Set();
const at = x => w => has(val[x], w), not = g => w => up[w].every(u => !g(u)), imp = (g, h) => w => up[w].every(u => !g(u) || h(u)), or = (g, h) => w => g(w) || h(w), p = at('p'), q = at('q');
const FM = { facts: [['p', p]], lem: [['p', p], ['¬p', not(p)], ['p ∨ ¬p', or(p, not(p))]], dn: [['p', p], ['¬p', not(p)], ['¬¬p', not(not(p))]], imp: [['p', p], ['q', q], ['p ⇒ q', imp(p, q)], ['¬p ∨ q', or(not(p), q)]] };
function toggle(x, w) { note = ''; if (has(val[x], w)) { const gone = Wd.filter(u => has(up[u], w) && has(val[x], u)); val[x] = val[x].filter(u => !has(gone, u)); if (gone.length > 1) note = `<i>${x}</i> was also removed at ${gone.filter(u => u !== w).join(', ')}: a fact that is known there would still be known here.`; } else { const more = up[w].filter(u => !has(val[x], u)); val[x] = [...val[x], ...more]; if (more.length > 1) note = `<i>${x}</i> was also added at ${more.filter(u => u !== w).join(', ')}: what is known stays known.`; } }
function draw() {
  let s = ''; const L = FM[mode], two = mode === 'imp'; next.forEach(([a, b]) => s += AR(...Pw[a], ...Pw[b], 'soft', 2.4, { r1: 30, r2: 34 }));
  for (const w of Wd) { const [x, y] = Pw[w]; s += C(x, y, 27, has(val.p, w) || (two && has(val.q, w)) ? 'youbg' : 'card', 'soft', 1.8) + T(x - 36, y + 5, w, { s: 16, i: w !== 'now', a: 'end' }); const ps = two ? [['p', -11], ['q', 11]] : [['p', 0]]; ps.forEach(([k, d]) => s += PT(k + w, x + d, y, k, { on: has(val[k], w), r: two ? 11 : 17, s: two ? 15 : 18 }));
    if (mode !== 'facts') { const R1 = x > 300, n = L.filter(l => l[0].length > 1); n.forEach(([t, g], i) => s += T(x + (w === 'now' ? 0 : 0) + 38, y - 8 + (i - (n.length - 1) / 2) * 20 + 10, `${g(w) ? '✓' : '·'} ${t}`, { a: 'start', s: 15, f: g(w) ? 'math' : 'soft', b: g(w) })); } }
  if (mode === 'facts') { if (has(val.p, 'u') && !has(val.p, 'now')) seen.add('u'); if (has(val.p, 'now')) seen.add('now'); }
  const n = L.filter(l => l[0].length > 1);
  return { h: 318, svg: s, live: `<p>${n.length ? n.map(([t, g]) => `Now, <i>${t}</i> is ${g('now') ? B('true') : Y('not true')}.`).join(' ') : `<i>p</i> is known at: ${Y(val.p.length ? Wd.filter(w => has(val.p, w)).join(', ') : 'no state')}`}</p>${note ? `<p class="hint">${note}</p>` : ''}` };
}
page({ draw, pick(k) { toggle(k[0], k.slice(1)); },
steps: [
 { name: 'Facts', title: 'Knowledge grows', enter() { mode = 'facts'; val = { p: [], q: [] }; note = ''; seen.clear(); },
   ask: 'Four states of knowledge. From “now” you can move up to <i>u</i> or to <i>v</i>, and from <i>u</i> to <i>w</i>. A fact <i>p</i> that is known in one state stays known later. In how many states must <i>p</i> be known, if it is known now?',
   options: ['Only now', 'In all four'], right: 1, hint: 'Click a <i>p</i> to make it known there.',
   tasks: [{ t: 'Make <i>p</i> known at <i>u</i>, but not now.', ok: () => mode === 'facts' && seen.has('u'), show() { val.p = ['u', 'w']; } }, { t: 'Make <i>p</i> known now.', ok: () => mode === 'facts' && seen.has('now'), show() { val.p = [...Wd]; } }],
   found: 'The page adds what the rule asks for. “Known” goes up and is never lost. So the set of states where <i>p</i> is known is closed under going up.',
   remember: 'In a Kripke model, a true fact stays true.' },
 { name: 'p or not p', title: 'Is “p or not p” always true?', enter() { mode = 'lem'; val = { p: [...Wd], q: [] }; note = ''; },
   ask: '¬<i>p</i> is true in a state when <i>p</i> is known in <b>no</b> later state (and not in this one). “<i>p</i> or ¬<i>p</i>” is true when one of the two is already true. Is it always true now?',
   options: ['Yes, it is a law of logic', 'No'], right: 1, hint: 'Change where <i>p</i> is known.',
   tasks: [{ t: 'Find a model where “<i>p</i> or ¬<i>p</i>” is not true now.', ok: () => mode === 'lem' && !or(p, not(p))('now'), show() { val.p = ['v']; } }],
   found: 'If <i>p</i> may still become known, you cannot say ¬<i>p</i>; and if it is not known yet, you cannot say <i>p</i>. So neither is true now. In the last states, where nothing new can come, “<i>p</i> or ¬<i>p</i>” is always true.',
   remember: '“Not <i>p</i>” is a promise about the whole future.' },
 { name: 'Not not p', title: 'Is “not not p” the same as “p”?', enter() { mode = 'dn'; val = { p: [], q: [] }; note = ''; },
   ask: '¬¬<i>p</i> says: in no later state is ¬<i>p</i> true. When ¬¬<i>p</i> is true now, is <i>p</i> true now?',
   options: ['Yes', 'Not always'], right: 1, hint: 'Look for ✓ at “now” in the line ¬¬<i>p</i>.',
   tasks: [{ t: 'Make ¬¬<i>p</i> true now, without <i>p</i>.', ok: () => mode === 'dn' && not(not(p))('now') && !p('now'), show() { val.p = ['w', 'v']; } }],
   found: '<i>p</i> is known at <i>w</i> and at <i>v</i>: whichever way you go, <i>p</i> comes in the end. So you can never say ¬<i>p</i>. ¬¬<i>p</i> means “<i>p</i> cannot be avoided”; this is less than “<i>p</i> now”.',
   remember: '¬¬<i>p</i>: <i>p</i> will come, whatever you do.' },
 { name: 'If, then', title: '“If p then q” looks at the future', enter() { mode = 'imp'; val = { p: [], q: [] }; note = ''; },
   ask: '<i>p</i> ⇒ <i>q</i> is true in a state when, from there on, <i>q</i> is known wherever <i>p</i> is known. In classical logic it is the same as “¬<i>p</i> or <i>q</i>”. Also here?',
   options: ['Yes', 'No'], right: 1, hint: 'Each state has a small <i>p</i> and a small <i>q</i>.',
   tasks: [{ t: 'Make <i>p</i> ⇒ <i>q</i> true now, but not “¬<i>p</i> or <i>q</i>”.', ok: () => mode === 'imp' && imp(p, q)('now') && !or(not(p), q)('now'), show() { val = { p: ['v'], q: ['v'] }; } }],
   found: 'You know today: “if <i>p</i> comes, <i>q</i> comes with it”. You do not know yet which of the two cases you are in. The rule is knowledge of its own; it is not a choice between two facts.',
   remember: '<i>p</i> ⇒ <i>q</i> is the best statement that, together with <i>p</i>, gives <i>q</i>.' }] });
}
