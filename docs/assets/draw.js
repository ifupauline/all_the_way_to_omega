/* Small drawing kit, and the frame that every page uses. Colours are names from style.css. */
'use strict';
const col = c => !c ? 'none' : /^[a-z]+\d?$/.test(c) && c !== 'none' && c !== 'transparent' ? `var(--${c})` : c;
const T = (x, y, s, o = {}) => S('text', { x, y, 'text-anchor': o.a || 'middle', 'font-size': o.s || 17, ...(o.i ? { 'font-style': 'italic' } : {}), ...(o.b ? { 'font-weight': 700 } : {}), style: `fill:${col(o.f || 'ink')}` }, s);
const C = (x, y, r, f = 'card', st = 'soft', w = 1.8, dash = '') => S('circle', { cx: x, cy: y, r, fill: col(f), stroke: col(st), 'stroke-width': w, 'stroke-dasharray': dash || 'none' });
const P = (d, o = {}) => S('path', { d, fill: col(o.f), stroke: col(o.st === undefined ? 'soft' : o.st), 'stroke-width': o.w || 1.6, 'stroke-dasharray': o.dash || 'none', 'stroke-linecap': o.cap || 'round', 'stroke-linejoin': 'round', opacity: o.op || 1 });
const LN = (x1, y1, x2, y2, st = 'soft', w = 1.6, dash = '', cap) => P(`M${x1} ${y1}L${x2} ${y2}`, { st, w, dash, cap });
const BX = (x, y, w, h, o = {}) => S('rect', { x, y, width: w, height: h, rx: o.r === undefined ? 20 : o.r, fill: col(o.f || 'paper'), stroke: col(o.st || 'line'), 'stroke-width': o.w || 1.5, 'stroke-dasharray': o.dash || 'none' });
/* arrow from (x1,y1) to (x2,y2), shortened by r1 and r2, curved by "bend" */
function AR(x1, y1, x2, y2, st = 'soft', w = 1.6, o = {}) {
  const r1 = o.r1 === undefined ? 20 : o.r1, r2 = o.r2 === undefined ? 22 : o.r2, d = Math.hypot(x2 - x1, y2 - y1) || 1, b = o.bend || 0;
  const cx = (x1 + x2) / 2 - (y2 - y1) / d * b * 2, cy = (y1 + y2) / 2 + (x2 - x1) / d * b * 2;
  const a = Math.atan2(cy - y1, cx - x1), e = Math.atan2(y2 - cy, x2 - cx), sx = x1 + r1 * Math.cos(a), sy = y1 + r1 * Math.sin(a), ex = x2 - r2 * Math.cos(e), ey = y2 - r2 * Math.sin(e);
  const l = 7 + w, h = t => `${ex - l * Math.cos(e + t)} ${ey - l * Math.sin(e + t)}`;
  return P(`M${sx} ${sy}Q${cx} ${cy} ${ex} ${ey}`, { st, w, dash: o.dash }) + (o.head === false ? '' : P(`M${h(.45)}L${ex} ${ey}L${h(-.45)}`, { st, w: Math.max(w, 1.8) }));
}
/* a point that can be clicked (k = its key; no key: only a picture) */
const PT = (k, x, y, t, o = {}) => S('g', k ? { role: 'button', tabindex: 0, 'data-k': k, 'aria-label': o.label || t || k, 'aria-pressed': !!o.on } : {},
  (k ? S('circle', { cx: x, cy: y, r: Math.max(20, (o.r || 17) + 4), fill: 'transparent' }) : '') +
  S('circle', { class: 'f', cx: x, cy: y, r: o.r || 17, fill: col(o.f || (o.on ? 'you' : 'card')), stroke: col(o.ring || (o.f === 'math' || o.f === 'you' ? o.f : o.on && !o.f ? 'you' : 'soft')), 'stroke-width': o.ring ? 4 : 1.8, 'stroke-dasharray': o.dash || 'none' }) +
  (t ? T(x, y + 5.5, t, { s: o.s || 17, i: o.i !== false && /^[a-zA-Zα-ω]/.test(t), f: o.tf || (o.on || o.f === 'math' || o.f === 'you' ? 'on' : 'ink') }) : ''));
/* something that can be dragged */
const DR = (k, x, y, r = 9, f = 'you', label = 'handle') => S('g', { 'data-d': k, style: 'cursor:grab;touch-action:none', role: 'img', 'aria-label': label }, S('circle', { cx: x, cy: y, r: 22, fill: 'transparent' }) + C(x, y, r, f, 'card', 2));
const HIT = (k, x, y, w, h, label, on) => S('rect', { class: 'f', role: 'button', tabindex: 0, 'data-k': k, 'aria-label': label || k, 'aria-pressed': !!on, x, y, width: w, height: h, fill: 'transparent' });
const btns = L => `<div class="pick">${L.map(([k, t, on]) => `<button data-k="${k}" aria-pressed="${!!on}">${t}</button>`).join('')}</div>`;
const rng = (k, t, min, max, v, step = 1) => `<label class="rng">${t}<input type="range" data-r="${k}" min="${min}" max="${max}" step="${step}" value="${v}"></label>`;
const Y = s => `<span class="y">${s}</span>`, B = s => `<span class="b">${s}</span>`, I = s => `<i>${s}</i>`, M = s => `<span class="m">${s}</span>`;
const has = (s, x) => s.includes(x), flip = (s, x) => has(s, x) ? s.filter(y => y !== x) : [...s, x], sub = (a, b) => a.every(x => b.includes(x)), cap = (a, b) => a.filter(x => b.includes(x)), cup = (a, b) => [...new Set([...a, ...b])];
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), range = n => [...Array(n).keys()];
const rep = (n, s) => `${n} ${s}${n === 1 ? '' : 's'}`;

/* o.draw(step) gives {h, svg, tools, live}; o.pick(k, v) changes the state; o.drag(k, x, y) moves things */
function page(o) {
  const pic = $('pic'), tools = $('tools'), W = o.w || 440; let sliding = false, held = null, H = 300;
  function draw(step) {
    const d = o.draw(step); H = d.h || H;
    pic.setAttribute('viewBox', `0 0 ${W} ${H}`); pic.innerHTML = d.svg;
    if (!sliding) { tools.innerHTML = d.tools || ''; tools.style.display = d.tools ? '' : 'none'; }
    $('live').innerHTML = d.live || '';
  }
  let cur = o.steps[0];
  const update = runSteps(o.steps, s => { if (s) cur = s; draw(cur); });
  const pick = (k, g) => { o.pick(k, g); update(); };
  if (o.pick) { onPick(pic, pick); onPick(tools, pick); }
  tools.addEventListener('input', e => { const k = e.target.dataset.r; if (!k) return; sliding = true; o.pick(k, +e.target.value); draw(cur); });
  tools.addEventListener('change', e => { const k = e.target.dataset.r; if (!k) return; o.pick(k, +e.target.value); update(); sliding = false; });
  const at = e => { const r = pic.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
  pic.addEventListener('pointerdown', e => { const g = e.target.closest('[data-d]'); if (!g) return; e.preventDefault(); held = g.dataset.d; pic.setPointerCapture(e.pointerId); });
  pic.addEventListener('pointermove', e => { if (held === null) return; o.drag(held, ...at(e)); draw(cur); });
  const drop = () => { if (held === null) return; held = null; update(); };
  pic.addEventListener('pointerup', drop); pic.addEventListener('pointercancel', drop);
}
