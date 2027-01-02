{
const E = ['a', 'b', 'c', 'd', 'e'], n = 5; let R, mode = 'rules', pickd = null; const seen = {};
const from = L => { const m = range(n).map(i => range(n).map(j => i === j)); L.forEach(([i, j]) => { m[i][j] = m[j][i] = true; }); return m; };
const fault = { r() { const i = range(n).find(i => !R[i][i]); return i === undefined ? null : [[i, i]]; },
  s() { for (const i of range(n)) for (const j of range(n)) if (R[i][j] && !R[j][i]) return [[j, i]]; return null; },
  t() { for (const i of range(n)) for (const j of range(n)) for (const k of range(n)) if (R[i][j] && R[j][k] && !R[i][k]) return [[i, k], [i, j], [j, k]]; return null; } };
const cls = i => range(n).filter(j => R[i][j]), eq = () => !fault.r() && !fault.s() && !fault.t();
const classes = () => { const d = []; range(n).forEach(i => { const c = cls(i).join(); if (!d.includes(c)) d.push(c); }); return d.map(c => c ? c.split(',').map(Number) : []); };
const X = j => 92 + j * 66, Yy = i => 52 + i * 48;
function draw() {
  let s = '', f = { r: fault.r(), s: fault.s(), t: fault.t() }; const cs = classes(), ok = eq(), need = mode === 'rules' || mode === 'break' ? f.r || f.s || f.t : null;
  if (mode !== 'join') {
    s += BX(54, 26, 342, 246, { r: 16 });
    for (const i of range(n)) { s += T(32, Yy(i) + 6, E[i], { i: 1 }) + T(X(i), 17, E[i], { i: 1 });
      for (const j of range(n)) { const k = `${i},${j}`, bad = need && need[0][0] === i && need[0][1] === j, c = ok ? `c${cs.findIndex(c => c.includes(i))}` : 'you';
        s += `<g role="button" tabindex="0" data-k="${k}" aria-label="${E[i]} ${E[j]}" aria-pressed="${R[i][j]}">` + S('rect', { class: 'f', x: X(j) - 31, y: Yy(i) - 22, width: 62, height: 44, rx: 9, fill: R[i][j] ? col(c) : 'var(--card)', stroke: bad ? col('math') : col('line'), 'stroke-width': bad ? 4 : 1.2, 'stroke-dasharray': bad ? '7 5' : 'none' }) + '</g>'; } }
  }
  if (mode === 'join') {
    const P = [[80, 70], [220, 46], [360, 78], [130, 190], [310, 196]];
    cs.forEach((c, q) => { for (const i of c) for (const j of c) if (i < j) s += LN(...P[i], ...P[j], 'c' + q, 62); c.forEach(i => s += C(...P[i], 31, 'c' + q, 'c' + q)); });
    for (const i of range(n)) for (const j of range(n)) if (i < j && R[i][j]) s += LN(...P[i], ...P[j], 'soft', 1.4);
    range(n).forEach(i => s += PT('p' + i, ...P[i], E[i], { f: 'card', ring: pickd === i ? 'you' : '' }));
    cs.forEach((c, q) => { const x = 220 + (q - (cs.length - 1) / 2) * 74; s += C(x, 296, 20, 'c' + q, 'soft'); s += T(x, 302, `[${E[c[0]]}]`, { i: 1, s: 16 }); });
    s += T(220, 258, 'one point for each block:', { f: 'soft', s: 15 });
  }
  const rule = (k, t) => `${f[k] ? Y('no') : B('yes')}${t}`;
  const why = f.r ? `${I(E[f.r[0][0]])} must be related to itself.` : f.s ? `${I(E[f.s[0][1]])} ~ ${I(E[f.s[0][0]])}, so also ${I(E[f.s[0][0]])} ~ ${I(E[f.s[0][1]])} is needed.` : f.t ? `${I(E[f.t[1][0]])} ~ ${I(E[f.t[1][1]])} and ${I(E[f.t[2][0]])} ~ ${I(E[f.t[2][1]])}, so ${I(E[f.t[0][0]])} ~ ${I(E[f.t[0][1]])} is needed.` : '';
  return { h: mode === 'join' ? 326 : 284, svg: s, live: (mode === 'join' ? '' : `<p>Itself: ${rule('r', '')}. Both ways: ${rule('s', '')}. In steps: ${rule('t', '')}.</p>`) +
    (ok ? `<p>Blocks: ${B(cs.map(c => set(c.map(i => I(E[i])))).join(', '))}</p>` : mode === 'break' ? `<p>Related to: ${E.map((e, i) => `${I(e)}: ${set(cls(i).map(j => I(E[j])))}`).join('; ')}</p>` : `<p>Missing (blue frame): ${why}</p>`) };
}
const join = (i, j) => { const u = cup(cls(i), cls(j)); for (const a of u) for (const b of u) R[a][b] = true; };
const near = () => from([[0, 1], [1, 2], [2, 3], [3, 4]]);
page({ draw, pick(k) { if (k[0] === 'p') { const i = +k.slice(1); if (pickd === null) pickd = i; else { if (pickd !== i) join(pickd, i); pickd = null; } } else { const [i, j] = k.split(',').map(Number); R[i][j] = !R[i][j]; } },
steps: [
 { name: 'Three rules', title: 'Three rules for “is the same as”', enter() { mode = 'rules'; R = range(5).map(() => range(5).map(() => false)); R[0][1] = R[1][2] = true; },
   ask: 'A coloured cell in row <i>a</i>, column <i>b</i> means <i>a</i> ~ <i>b</i>. We want ~ to behave like “is the same as”. So: each element is related to itself; the relation goes both ways; and it goes on in steps (<i>a</i> ~ <i>b</i> and <i>b</i> ~ <i>c</i> give <i>a</i> ~ <i>c</i>). You start with only <i>a</i> ~ <i>b</i> and <i>b</i> ~ <i>c</i>. How many cells will you need at least?',
   options: ['5', '9', '11'], right: 2, hint: 'Click cells. A dashed blue frame shows a cell that a rule asks for.',
   tasks: [{ t: 'Make all three rules true, and keep <i>a</i> ~ <i>b</i> and <i>b</i> ~ <i>c</i>.', ok: () => mode === 'rules' && eq() && R[0][1] && R[1][2], show() { R = from([[0, 1], [1, 2], [0, 2]]); } }],
   found: 'The diagonal needs 5 cells. Then <i>a, b, c</i> are all related to each other, both ways: 6 more. Look at the table: it consists of full squares.',
   remember: 'An equivalence relation has three rules: itself, both ways, in steps.' },
 { name: 'Blocks', title: 'The set falls into blocks', enter() { mode = 'join'; R = from([]); pickd = null; },
   ask: 'Now every step keeps the three rules. Click two points to join them: the page adds everything that the rules ask for. Can two different blocks share a point?',
   options: ['Yes', 'No'], right: 1, hint: 'Click one point, then another.',
   tasks: [{ t: 'Make exactly two blocks.', ok: () => mode === 'join' && classes().length === 2, show() { R = from([]); join(0, 3); join(1, 2); join(2, 4); } }],
   found: 'If two blocks share one point, the step rule goes through this point and joins everything: they were the same block. So the blocks never overlap, and every point is in exactly one. They are called <b>equivalence classes</b>. Below you see the new set with one point for each block: the <b>quotient</b>.',
   remember: 'An equivalence relation and a cut into blocks are the same thing.' },
 { name: 'Break it', title: 'Without the step rule', enter() { mode = 'break'; R = from([]); },
   ask: '“Lives next door to” is a relation that goes both ways, and we can add “itself”. But it does not go on in steps. What happens to the blocks?',
   options: ['They overlap', 'They are only smaller', 'Nothing happens'], right: 0, hint: 'Build it: five houses <i>a, b, c, d, e</i> in a row.',
   tasks: [{ t: 'Make “itself” and “both ways” true, but not “in steps”.', ok: () => mode === 'break' && !fault.r() && !fault.s() && !!fault.t(), show() { R = near(); } }],
   found: 'Now the set “related to <i>b</i>” and the set “related to <i>c</i>” can share points without being equal. They overlap like tiles on a roof, and there is no clean cut. One missing rule is enough.',
   remember: 'The step rule (transitivity) is what makes the cut clean.' }] });
}
