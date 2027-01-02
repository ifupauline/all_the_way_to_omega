{
const N = 9, X = i => 32 + i * 47, Yy = v => 176 - v * 26; let F, mode = 'two', D1 = [0, 8], D2 = [2, 8]; const nm = ['f', 'g', 'h'], cl = ['ink', 'you', 'math'], dsh = ['', '', '8 5'];
/* cells: even = node, odd = the open piece between two nodes */
const int = s => s.filter(c => c % 2 || ((c === 0 || has(s, c - 1)) && (c === 16 || has(s, c + 1)))), eqs = (a, b) => int(range(17).filter(c => c % 2 ? F[a][(c - 1) / 2] === F[b][(c - 1) / 2] && F[a][(c + 1) / 2] === F[b][(c + 1) / 2] : F[a][c / 2] === F[b][c / 2])), cx = c => X(c / 2), dom = d => range(17).filter(c => c > d[0] * 2 && c < d[1] * 2);
const pieces = s => { let n = 0; range(17).forEach(c => { if (has(s, c) && !has(s, c - 1)) n++; }); return n; };
const bar = (s, y, t, c = 'math') => { let o = T(8, y - 9, t, { a: 'start', s: 14, f: c }) + LN(X(0), y, X(8), y, 'line', 2); range(8).forEach(i => { if (has(s, 2 * i + 1)) o += LN(X(i), y, X(i + 1), y, c, 9, '', 'butt'); }); range(9).forEach(i => { const n = has(s, 2 * i); if (!n && (has(s, 2 * i - 1) || has(s, 2 * i + 1))) o += C(X(i), y, 5, 'card', c, 2); }); return o; };
function draw() {
  const k = mode === 'three' ? 3 : 2, part = mode === 'part'; let s = BX(14, 8, 412, 196, { r: 16 }), h; const E = (a, b) => part ? cap(a === b ? dom([D1, D2][a]) : cap(dom(D1), dom(D2)), a === b ? range(17) : eqs(a, b)) : eqs(a, b);
  for (let j = 0; j < k; j++) { const d = part ? [D1, D2][j] : [0, 8]; s += P('M' + range(N).filter(i => i >= d[0] && i <= d[1]).map(i => `${X(i)} ${Yy(F[j][i])}`).join('L'), { st: cl[j], w: j ? 3 : 5, dash: dsh[j] }); if (part) s += C(X(d[0]), Yy(F[j][d[0]]), 5, 'card', cl[j], 2.5) + C(X(d[1]), Yy(F[j][d[1]]), 5, 'card', cl[j], 2.5); }
  const last = k - 1; if (!part) range(N).forEach(i => s += DR(last + '' + i, X(i), Yy(F[last][i]), 7, cl[last], `${nm[last]} at place ${i}`)); if (mode === 'three') range(N).forEach(i => s += DR('1' + i, X(i), Yy(F[1][i]), 6, 'you', `g at place ${i}`));
  const B1 = part ? [[E(0, 0), 'is f equal to itself?', 'ink'], [E(1, 1), 'is g equal to itself?', 'you'], [E(0, 1), 'is f equal to g?', 'math']] : mode === 'three' ? [[E(0, 1), 'f equal to g', 'you'], [E(1, 2), 'g equal to h', 'you'], [cap(E(0, 1), E(1, 2)), 'both', 'soft'], [E(0, 2), 'f equal to h', 'math']] : [[E(0, 1), 'where f and g are equal (open part)', 'math']];
  B1.forEach(([z, t, c], i) => s += bar(z, 240 + i * 36, t, c)); h = 252 + (B1.length - 1) * 36 + 6; const e = E(0, 1);
  return { h, svg: s, tools: part ? rng('a', 'Where <i>g</i> begins', 0, 6, D2[0]) + rng('b', 'Where <i>f</i> ends', 2, 8, D1[1]) : '', live: mode === 'three' ? `<p>“Both” is always inside “<i>f</i> equal to <i>h</i>”. ${same(cap(E(0, 1), E(1, 2)), E(0, 2)) ? 'Here they are the same.' : B('Here “f equal to h” is larger.')}</p>` : part ? `<p><i>f</i> lives on a part of the line, <i>g</i> on another part. ${E(0, 1).length ? 'They are equal on a common part.' : Y('They are equal nowhere.')}</p>` : `<p>[<i>f</i> ≈ <i>g</i>] has ${B(rep(pieces(e), 'piece'))}. ${e.length === 17 ? B('f and g are equal: true.') : e.length ? 'The truth value lies between false and true.' : Y('The value is ∅: false.')}</p>` };
}
const base = [2, 3, 3, 4, 3, 2, 2, 3, 4];
page({ draw, pick(k, v) { if (k === 'a') D2 = [v, 8]; else D1 = [0, v]; }, drag(k, x, y) { F[+k[0]][+k[1]] = clamp(Math.round((176 - y) / 26), 0, 6); },
steps: [
 { name: 'A degree', title: 'Are these two functions equal?', enter() { mode = 'two'; F = [[...base], [4, 5, 4, 2, 1, 1, 3, 4, 5]]; },
   ask: 'Two functions on a line. Usually the answer to “are they equal?” is yes or no. Here the answer is the open set on which they are equal. If they only cross at one point, what is the answer?',
   options: ['This point', 'The empty set', 'The whole line'], right: 1, hint: 'Drag the orange points of <i>g</i>. The dark line is <i>f</i>.',
   tasks: [{ t: 'Make them equal on two separate pieces.', ok: () => mode === 'two' && pieces(eqs(0, 1)) === 2, show() { F[1] = [2, 3, 3, 2, 1, 2, 2, 3, 5]; } }, { t: 'Make them equal everywhere.', ok: () => mode === 'two' && eqs(0, 1).length === 17, show() { F[1] = [...base]; } }],
   found: 'One single point is not open, so a crossing does not count. The open sets are the truth values here: ∅ is “false”, the whole line is “true”, and all the others lie between.',
   remember: '[<i>f</i> ≈ <i>g</i>] = the largest open set on which <i>f</i> and <i>g</i> are equal.' },
 { name: 'Three', title: 'Equality goes on in steps', enter() { mode = 'three'; F = [[...base], [...base], [...base]]; F[1][7] = 5; F[1][8] = 5; F[2] = [...F[1]]; F[2][0] = 5; F[2][1] = 5; },
   ask: 'Take three functions. On the part where <i>f</i> = <i>g</i> and also <i>g</i> = <i>h</i>, we have <i>f</i> = <i>h</i>. Can <i>f</i> and <i>h</i> be equal on a larger part?',
   options: ['Yes', 'No'], right: 0, hint: 'Drag the points of <i>g</i> (orange) and of <i>h</i> (blue).',
   tasks: [{ t: 'Make “<i>f</i> equal to <i>h</i>” larger than “both”.', ok: () => mode === 'three' && !sub(eqs(0, 2), cap(eqs(0, 1), eqs(1, 2))), show() { F[2] = [...base]; F[2][0] = 5; F[1] = [...base].map(x => x + 1); } }],
   found: 'If <i>f</i> = <i>h</i> and <i>g</i> goes its own way, then “both” is small. The rule is [<i>f</i> ≈ <i>g</i>] ∩ [<i>g</i> ≈ <i>h</i>] ⊆ [<i>f</i> ≈ <i>h</i>]: the old step rule of an equivalence relation, with open sets as truth values.',
   remember: 'An Ω-set is a set with such an equality by degrees.' },
 { name: 'Half there', title: 'Is f equal to itself?', enter() { mode = 'part'; F = [[...base], [...base].map((v, i) => i < 5 ? v : v + (i > 5 ? 1 : 0))]; D1 = [0, 6]; D2 = [1, 8]; },
   ask: 'Now each function lives only on a part of the line. What is the answer to “is <i>f</i> equal to <i>f</i>?”',
   options: ['True: the whole line', 'The part where <i>f</i> lives'], right: 1, hint: 'Move the sliders.',
   tasks: [{ t: 'Make <i>f</i> and <i>g</i> equal nowhere.', ok: () => mode === 'part' && !cap(cap(dom(D1), dom(D2)), eqs(0, 1)).length, show() { D1 = [0, 3]; D2 = [4, 8]; } }],
   found: 'The degree [<i>f</i> ≈ <i>f</i>] says how much <i>f</i> exists. It is called the <b>extent</b> of <i>f</i>. In a topos there can be elements that exist only in part, and this is how the logic deals with them.',
   remember: '[<i>f</i> ≈ <i>f</i>] = where <i>f</i> exists.' }] });
}
