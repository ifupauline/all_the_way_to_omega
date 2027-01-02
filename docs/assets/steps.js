/* Runs the steps of a page: question, guess, things to try, what it means.
   A step: {name, title, ask, options, right, hint, tasks:[{t, ok()}], show(), found, remember, enter()} */
'use strict';
const $ = id => document.getElementById(id);
const S = (tag, attrs = {}, inner = '') =>
  `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${v}"`).join(' ')}>${inner}</${tag}>`;
const set = xs => xs.length ? '{' + xs.join(', ') + '}' : '∅';
const same = (a, b) => a.length === b.length && a.every(x => b.includes(x));

function runSteps(steps, draw) {
  let now = 0;
  const mem = steps.map(() => ({ guess: null, done: new Set(), all: false }));
  const tabs = $('tabs'), say = $('say'), more = $('more');

  function panel() {
    const s = steps[now], m = mem[now];
    const sl = tabs.scrollLeft;
    tabs.innerHTML = steps.map((x, i) =>
      `<button role="tab" id="tab${i}" aria-selected="${i === now}" class="${mem[i].all ? 'ok' : ''}">${x.name}</button>`).join('');
    tabs.scrollLeft = sl;
    say.innerHTML = `<h2>${s.title}</h2><p>${s.ask}</p>
      <div class="opts">${s.options.map((o, i) => `<button class="o" id="opt${i}" aria-pressed="${m.guess === i}">${o}</button>`).join('')}</div>` +
      (m.guess === null && !m.done.size && !m.all ? '<p class="hint">Choose what you expect. Then try it on the picture.</p>' :
      `<p>${s.hint || 'Now try it on the picture:'}</p>
       <ul class="tasks">${s.tasks.map((t, i) => `<li class="${m.done.has(i) ? 'ok' : ''}">${typeof t.t === 'function' ? t.t() : t.t}</li>`).join('')}</ul>`);
    more.innerHTML = (m.all ? `<div class="found" role="status"><p><b>${m.guess === null ? 'So the answer is: ' + s.options[s.right].replace(/\.$/, '') + '.' :
          m.guess === s.right ? 'Your guess was right.' : 'Not what you guessed. The answer is: ' + s.options[s.right].replace(/\.$/, '') + '.'}</b></p>
          <p>${s.found}</p><p><b>Remember.</b> ${s.remember}</p></div>
        ${now + 1 < steps.length ? '<button class="go" id="next">Next</button>' : ''}` :
       m.guess !== null ? '<button class="go alt" id="show">Show me</button>' : '');
    const t = $('tab' + now), r = t.getBoundingClientRect(), b = tabs.getBoundingClientRect();
    if (r.right > b.right || r.left < b.left) tabs.scrollLeft += r.right > b.right ? r.right - b.right : r.left - b.left;
  }
  function go(i) { now = i; if (steps[i].enter) steps[i].enter(); update(); }
  function update() {
    draw(steps[now], now);
    const s = steps[now], m = mem[now];
    s.tasks.forEach((t, i) => { if (!m.done.has(i) && (!t.after || m.done.has(t.after - 1)) && t.ok()) m.done.add(i); });
    if (m.done.size === s.tasks.length) m.all = true;
    panel();
  }
  tabs.onclick = e => { const b = e.target.closest('button'); if (b) go(+b.id.slice(3)); };
  say.onclick = more.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'next') { go(now + 1); scrollTo({ top: 0 }); $('tab' + now).focus({ preventScroll: true }); }
    else if (b.id === 'show') { const m = mem[now]; steps[now].tasks.forEach((t, i) => { if (!m.done.has(i)) { t.show(); draw(steps[now], now); if (t.ok()) m.done.add(i); } }); update(); }
    else { mem[now].guess = +b.id.slice(3); update(); $(b.id).focus(); }
  };
  go(0);
  return update;
}
/* Click or keyboard on every element that carries data-k */
function onPick(el, fn) {
  el.addEventListener('click', e => { const g = e.target.closest('[data-k]'); if (g) fn(g.dataset.k, g); });
  el.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const g = e.target.closest('[data-k]'); if (!g || g.tagName === 'BUTTON') return;
    e.preventDefault(); const k = g.dataset.k; fn(k, g);
    const n = el.querySelector(`[data-k="${k}"]`); if (n) n.focus();
  });
}
