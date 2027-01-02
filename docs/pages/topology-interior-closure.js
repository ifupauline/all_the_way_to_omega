{
const PTS = ['a', 'b', 'c'], ALL = range(8).map(m => PTS.filter((_, i) => m >> i & 1)).sort((x, y) => x.length - y.length), key = s => PTS.filter(x => has(s, x)).join('');
let O = ['', 'abc'], A = ['a'], mode = 'axioms'; const kinds = new Set(), str = k => set(k.split('').map(I)), L = k => k ? k.split('') : [];
const fault = () => { if (!O.includes('') || !O.includes('abc')) return ['The empty set and the whole set must be open.', O.includes('') ? 'abc' : ''];
  for (const x of O) for (const y of O) { const u = key(cup(L(x), L(y))), n = key(cap(L(x), L(y))); if (!O.includes(u)) return [`${str(x)} and ${str(y)} are open, so their union ${str(u)} must be open too.`, u]; if (!O.includes(n)) return [`${str(x)} and ${str(y)} are open, so their common part ${str(n)} must be open too.`, n]; } return null; };
const inn = s => key(O.filter(o => sub(L(o), s)).flatMap(L)), no = s => PTS.filter(x => !has(s, x)), clo = s => key(no(L(inn(no(s)))));
const XY = { a: [0, 30], b: [-28, -14], c: [28, -14] };
const mini = (cx, cy, s, r, f, ring) => PTS.map(p => C(cx + XY[p][0] * r, cy - XY[p][1] * r, 9 * r + 2, has(s, p) ? f : 'card', has(s, p) ? f : 'soft', 1.5)).join('');
const TOPS = { 'many open sets': ['', 'a', 'b', 'ab', 'abc'], 'a chain': ['', 'a', 'ab', 'abc'], 'two pieces': ['', 'a', 'bc', 'abc'], 'almost nothing open': ['', 'abc'] };
function draw() {
  let s = ''; const f = fault(), top = mode === 'axioms';
  ALL.forEach((o, i) => { const k = key(o), x = 58 + (i % 4) * 108, y = 52 + Math.floor(i / 4) * 92, on = O.includes(k), bad = top && f && f[1] === k;
    const g = BX(x - 48, y - 42, 96, 84, { r: 14, f: on ? 'youbg' : 'card', st: bad ? 'math' : on ? 'you' : 'line', w: bad ? 3.5 : on ? 2.2 : 1.2, dash: bad ? '7 5' : '' }) + mini(x, y - 6, o, .62, on ? 'you' : 'soft') + T(x, y + 36, set(o), { s: 13.5, f: on ? 'ink' : 'soft', i: 1 });
    s += top ? `<g role="button" tabindex="0" data-k="o${k}" aria-label="set ${k || 'empty'}" aria-pressed="${on}">${g}</g>` : g; });
  if (!top) { const P = { a: [220, 240], b: [110, 240], c: [330, 240] }, i = L(inn(A)), c = L(clo(A)); s += T(40, 246, 'Your set:', { a: 'start', s: 15 }).replace('x="40"', 'x="14"');
    PTS.forEach((p, q) => { const x = 130 + q * 105; if (has(c, p)) s += C(x, 240, 33, 'none', 'math', 2.5, '6 5'); if (has(i, p)) s += C(x, 240, 27, 'none', 'math', 4); s += PT('p' + p, x, 240, p, { on: has(A, p), r: 19 }); }); }
  const I1 = inn(A), C1 = clo(A), op = O.includes(key(A)), cl = O.includes(key(no(A))); if (mode === 'four') kinds.add((op ? 'o' : '') + (cl ? 'c' : ''));
  return { h: top ? 200 : 284, svg: s, tools: top ? '' : btns(Object.entries(TOPS).map(([n, t]) => ['t' + n, n, same(t, O)])),
    live: top ? `<p>Open sets: ${Y(O.length)}</p><p>${f ? `Not yet: ${f[0]}` : B('This is a topology.')}</p>` : `<p><i>A</i> = ${Y(set(PTS.filter(p => has(A, p)).map(I)))}. Largest open set inside (full ring): ${B(str(I1))}. Smallest closed set around it (dashed ring): ${B(str(C1))}.</p>` + (mode === 'four' ? `<p><i>A</i> is ${op ? 'open' : 'not open'} and ${cl ? 'closed' : 'not closed'}.</p>` : mode === 'dual' ? `<p>Interior of the rest, ${str(key(no(A)))}: ${B(str(inn(no(A))))}. Rest of the closure: ${B(str(key(no(L(C1)))))}.</p>` : '') };
}
const good = new Set();
page({ draw, pick(k) { if (k[0] === 'o') O = flip(O, k.slice(1)); else if (k[0] === 't') O = [...TOPS[k.slice(1)]]; else { A = flip(A, k.slice(1)); if (mode === 'dual') good.add(key(A)); } },
steps: [
 { name: 'Open sets', title: 'You decide what is open', enter() { mode = 'axioms'; O = ['', 'abc']; },
   ask: 'The space has only three points. You choose which of its 8 subsets are “open”. The rules: ∅ and the whole space are open; unions of open sets are open; the common part of two open sets is open. Can you choose exactly 7 open sets?',
   options: ['Yes', 'No'], right: 1, hint: 'Click sets. A dashed blue frame shows a set that the rules ask for.',
   tasks: [{ t: 'Make a topology with 5 open sets.', ok: () => mode === 'axioms' && O.length === 5 && !fault(), show() { O = ['', 'a', 'b', 'ab', 'abc']; } }, { t: 'Make one with 6 open sets.', ok: () => mode === 'axioms' && O.length === 6 && !fault(), show() { O = ['', 'a', 'b', 'ab', 'bc', 'abc']; } }],
   found: 'With 7 sets there is always something missing: then the rules give you the 8th. On three points there are exactly 29 topologies, and the number of open sets can be 2, 3, 4, 5, 6 or 8.',
   remember: 'A topology is a choice of open sets that is closed under unions and under finite common parts.' },
 { name: 'Interior, closure', title: 'The best open set inside', enter() { mode = 'int'; O = [...TOPS['a chain']]; A = ['b']; },
   ask: 'Take any set <i>A</i>. Its <b>interior</b> is the largest open set inside <i>A</i>. Its <b>closure</b> is the smallest closed set around <i>A</i> (closed: the rest is open). Can a set that is not empty have an empty interior?',
   options: ['Yes', 'No'], right: 0, hint: 'Choose a topology with the buttons, then click the three points to change <i>A</i>.',
   tasks: [{ t: 'Find a set of two points with empty interior.', ok: () => mode === 'int' && A.length === 2 && inn(A) === '', show() { O = [...TOPS['a chain']]; A = ['b', 'c']; } }, { t: 'Find a single point whose closure is the whole space.', ok: () => mode === 'int' && A.length === 1 && clo(A) === 'abc', show() { O = [...TOPS['a chain']]; A = ['a']; } }],
   found: 'The interior always exists, because the union of all open sets inside <i>A</i> is open again. In the chain ∅, {<i>a</i>}, {<i>a, b</i>}, {<i>a, b, c</i>}, every open set that is not empty contains <i>a</i>. So nothing can be “far” from <i>a</i>: its closure is everything.',
   remember: 'Interior: best open set from inside. Closure: best closed set from outside.' },
 { name: 'Two sides', title: 'Interior and closure are one idea', enter() { mode = 'dual'; O = [...TOPS['many open sets']]; A = ['c']; good.clear(); },
   ask: 'Compare two sets: the interior of “everything except <i>A</i>”, and “everything except the closure of <i>A</i>”. Which one is larger?',
   options: ['The first', 'The second', 'They are always equal'], right: 2, hint: 'Change <i>A</i> and read the last line.',
   tasks: [{ t: () => `Compare them for three sets <i>A</i> (${Math.min(3, good.size)} of 3).`, ok: () => mode === 'dual' && good.size >= 3, show() { A = ['a']; ['a', 'ab', 'b'].forEach(x => good.add(x)); } }],
   found: 'A point is outside the closure of <i>A</i> when it has an open set around it that does not touch <i>A</i>. This is the same as being in the interior of the rest.',
   remember: 'The rest of the closure = the interior of the rest.' },
 { name: 'Four kinds', title: 'Open is not the opposite of closed', enter() { mode = 'four'; O = [...TOPS['many open sets']]; A = ['a']; kinds.clear(); },
   ask: 'Can a set be open and closed at the same time? Can it be neither?',
   options: ['Both can happen', 'Only the first', 'Neither can happen'], right: 0, hint: 'Change the topology and the set.',
   tasks: [{ t: () => `Collect all four kinds: open, closed, both, neither (${kinds.size} of 4).`, ok: () => mode === 'four' && kinds.size === 4, show() { O = [...TOPS['two pieces']]; A = ['b']; ['o', 'c', 'oc', ''].forEach(x => kinds.add(x)); } }],
   found: 'A set that is open and closed cuts the space into two separate pieces. In the topology with “two pieces” you can see it: {<i>a</i>} and {<i>b, c</i>}. This is the idea of a space that is not connected.',
   remember: '“Closed” means that the rest is open. It does not mean “not open”.' }] });
}
