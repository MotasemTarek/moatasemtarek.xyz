(() => {
  const f = document.querySelector('.rq'); if (!f) return;
  const S = JSON.parse(document.getElementById('rq-data').textContent), T = S.t;
  const $ = s => f.querySelector(s), esc = s => { const d = document.createElement('i'); d.textContent = s; return d.innerHTML; };
  const qs = $('.rq-qs'), err = $('.rq-err');
  const cur = () => { const r = f.querySelector('[name=service]:checked'); return r && S.s.find(x => x[0] === r.value); };
  const pairs = () => {
    const s = cur(), out = [];
    if (s) out.push([T.ks, s[1]]);
    f.querySelectorAll('.rq-q').forEach(q => { const c = q.querySelector(':checked'); if (c) out.push([q.dataset.q, c.value]); });
    [['link', T.kl], ['msg', T.km], ['name', T.kn]].forEach(([n, k]) => { const v = f.elements[n].value.trim(); if (v) out.push([k, v]); });
    return out;
  };
  const draw = () => {
    const s = cur();
    $('.rq-t').textContent = s ? s[1] : T.sum;
    $('.rq-inc').hidden = !s;
    if (s) $('.rq-inc ul').innerHTML = s[3].map(x => `<li><span>${esc(x)}</span></li>`).join('');
    $('.rq-side dl').innerHTML = pairs().slice(s ? 1 : 0).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd><bdi>${esc(v)}</bdi></dd></div>`).join('');
  };
  const pick = () => {
    const s = cur(); if (!s) return;
    qs.innerHTML = s[4].map(([q, o], i) => `<div class="rq-q" role="radiogroup" aria-label="${esc(q)}" data-q="${esc(q)}"><p>${esc(q)}</p><div class="rq-chips">${o.map(v => `<label class="rq-chip"><input type="radio" name="q${i}" value="${esc(v)}">${esc(v)}</label>`).join('')}</div></div>`).join('');
    history.replaceState(null, '', '?s=' + s[0]);
  };
  const text = () => T.hi + '\n\n' + pairs().map(([k, v]) => k.replace(/[?؟]$/, '') + ': ' + v).join('\n');
  const ok = () => {
    err.textContent = '';
    if (!cur()) { err.textContent = T.pick; f.querySelector('[name=service]').focus(); return false; }
    if (!f.elements.name.value.trim()) { err.textContent = T.need; f.elements.name.focus(); return false; }
    return true;
  };
  f.addEventListener('change', e => { if (e.target.name === 'service') { pick(); err.textContent = ''; } draw(); });
  f.addEventListener('input', draw);
  f.addEventListener('submit', e => { e.preventDefault(); if (ok()) window.open('https://wa.me/201095053112?text=' + encodeURIComponent(text()), '_blank', 'noopener'); });
  $('.ml').addEventListener('click', () => { if (ok()) location.href = 'mailto:moatasemtarek00@gmail.com?subject=' + encodeURIComponent(T.subj + ': ' + cur()[1]) + '&body=' + encodeURIComponent(text()); });
  const p = new URLSearchParams(location.search).get('s');
  const r = p && [...f.querySelectorAll('[name=service]')].find(x => x.value === p);
  if (r) r.checked = true;
  pick(); draw();
})();
