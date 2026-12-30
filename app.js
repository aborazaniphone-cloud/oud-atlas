'use strict';
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (html) e.innerHTML = html; return e; };
const NS = 'http://www.w3.org/2000/svg';
const svg = (tag, attrs = {}) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
const fmt = n => n == null ? null : n.toLocaleString('en-US');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ───── المصادر ─────
const SRC_KEYS = Object.keys(SOURCES);
const refs = keys => '<span class="refs">' + tr('المصدر:') + ' ' + keys.map(k => `<a href="#sources" title="${SOURCES[k].t}">[${SRC_KEYS.indexOf(k) + 1}]</a>`).join('') + '</span>';
SRC_KEYS.forEach(k => {
  const s = SOURCES[k];
  $('#srcList').append(el('li', {}, s.u ? `${s.t}. <a href="${s.u}" target="_blank" rel="noopener">${tr('فتح المصدر')}</a>` : s.t));
});

// ───── أرقام الافتتاحية ─────
[[PLACES.length, tr('موقعاً، {0} منها موثّقة', PLACES.filter(p => p.ev === 'd').length)], [Object.keys(SPECIES).length, tr('نوعاً منتجاً للعود')], ['594,010', tr('كيلو حصة الحصاد البري 2021')]]
  .forEach(([v, l]) => $('#heroStats').append(el('div', {}, `<dd>${v}</dd><dt>${l}</dt>`)));

// ───── الخريطة ─────
const SX = 1000 / 47, FULL = [0, 0, 1000, MAP.h];
const px = (lon, lat) => [(lon - 94.5) * SX, (6.5 - lat) * SX];
const map = $('#map'), gProv = $('#gProv'), gPts = $('#gPts'), gLbl = $('#gLbl');
const KIND = { w: tr('غابة طبيعية'), t: tr('مركز تجارة') };
const nSites = n => n === 1 ? tr('موقع واحد') : tr('{0} موقعاً', n);
const sub = (a, b) => a === b ? '' : `<p class="sub lat">${b}</p>`;
const EV = { d: tr('موثّق في المصادر'), q: tr('الموثّق حصة المقاطعة لا الموقع'), m: tr('من عُرف السوق') };
const EVS = { d: '', q: ' · ' + tr('حصة المقاطعة'), m: ' · ' + tr('عُرف السوق') };
let vb = FULL.slice(), curIsl = null, curPlace = null, curFilter = 'all';

for (const name in MAP.p) {
  const isl = PROV_ISLAND[name];
  const p = svg('path', { d: MAP.p[name], class: 'prov', 'data-isl': isl || '' });
  p.addEventListener('click', () => isl && selectIsland(isl));
  gProv.append(p);
}
function boxOf(id) {
  const [l0, l1, a0, a1] = ISLANDS[id].box; const [x0, y0] = px(l0, a0), [x1, y1] = px(l1, a1);
  let w = x1 - x0, h = y1 - y0; const r = 1000 / MAP.h;
  if (w / h > r) { const nh = w / r; return [x0, y0 - (nh - h) / 2, w, nh]; }
  const nw = h * r; return [x0 - (nw - w) / 2, y0, nw, h];
}
for (const id in ISLANDS) {
  const [l0, l1, a0, a1] = ISLANDS[id].box; const [x, y] = px((l0 + l1) / 2, (a0 + a1) / 2);
  const t = svg('text', { x, y: id === 'java' ? y + 16 : id === 'nusa' ? y + 22 : y, class: 'ilbl', 'font-size': 21, 'data-isl': id }); t.textContent = ISLANDS[id].n; gLbl.append(t);
}
const ptEls = {};
PLACES.forEach(p => {
  const [x, y] = px(p.lon, p.lat);
  const g = svg('g', { class: `pt ${p.kind} ${p.ev !== 'd' ? 'm' : ''}`, tabindex: 0, role: 'button', 'aria-label': p.n + SEP + KIND[p.kind], 'data-id': p.id });
  g.append(svg('circle', { class: 'hit', cx: x, cy: y, r: 9 }));
  const mk = svg('circle', { class: 'mk', cx: x, cy: y });
  const lb = svg('text', { class: 'plbl', x, y }); lb.textContent = p.n;
  g.append(mk, lb); g._x = x; g._y = y; g._mk = mk; g._lb = lb;
  g.addEventListener('click', () => selectPlace(p.id));
  g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectPlace(p.id); } });
  gPts.append(g); ptEls[p.id] = g;
});
function sizeMarkers() {
  const k = vb[2] / 1000, r = 5.2 * Math.max(k, .16) * (k < .5 ? 1.25 : 1);
  for (const id in ptEls) {
    const g = ptEls[id], mk = g._mk;
    mk.setAttribute('r', r);
    g.firstChild.setAttribute('r', r * 2.4);
    g._lb.setAttribute('font-size', 13 * k * 1.9); g._lb.setAttribute('y', g._y - r * 1.9);
    g._lb.style.display = k < .5 ? '' : 'none';
  }
  gLbl.style.display = vb[2] > 700 ? '' : 'none';
}
let anim = 0;
function zoomTo(t) {
  cancelAnimationFrame(anim);
  if (reduced) { vb = t.slice(); map.setAttribute('viewBox', vb.join(' ')); sizeMarkers(); return; }
  const s = vb.slice(), t0 = performance.now();
  (function step(now) {
    const u = Math.min(1, (now - t0) / 700), e = 1 - Math.pow(1 - u, 3);
    vb = s.map((v, i) => v + (t[i] - v) * e); map.setAttribute('viewBox', vb.join(' ')); sizeMarkers();
    if (u < 1) anim = requestAnimationFrame(step);
  })(t0);
}
function applyFilter() {
  PLACES.forEach(p => ptEls[p.id].classList.toggle('off', !((curFilter === 'all' || p.kind === curFilter) && (!curIsl || p.isl === curIsl))));
  renderList();
}
function selectIsland(id, keepPlace) {
  curIsl = id; if (!keepPlace) curPlace = null;
  document.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c.dataset.isl === (id || '')));
  gProv.querySelectorAll('.prov').forEach(p => p.classList.toggle('on', !!id && p.dataset.isl === id));
  zoomTo(id ? boxOf(id) : FULL); applyFilter(); renderPanel(); markSel();
}
function selectPlace(id) {
  const p = PLACES.find(x => x.id === id); curPlace = id;
  if (curIsl !== p.isl) selectIsland(p.isl, true); else { renderPanel(); markSel(); }
  if (innerWidth < 900) $('#panel').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
}
function markSel() {
  for (const id in ptEls) ptEls[id].classList.toggle('sel', id === curPlace);
  document.querySelectorAll('.pl').forEach(b => b.classList.toggle('sel', b.dataset.id === curPlace));
}
const spLine = keys => keys.map(k => `<span class="lat">${SPECIES[k].l}</span>`).join(SEP);
function renderPanel() {
  const P = $('#panel');
  if (curPlace) {
    const p = PLACES.find(x => x.id === curPlace), I = ISLANDS[p.isl];
    P.innerHTML = `<div class="tags"><span class="tag">${KIND[p.kind]}</span><span class="tag ${p.ev}">${EV[p.ev]}</span></div>
      <h3>${p.n}</h3>${sub(p.n, p.l)}
      <dl class="kv"><dt>${tr('الجزيرة')}</dt><dd>${I.n}</dd><dt>${tr('المقاطعة')}</dt><dd>${p.prov}</dd>${p.sp.length ? `<dt>${tr('الأنواع')}</dt><dd>${spLine(p.sp)}</dd>` : ''}</dl>
      <p class="txt">${p.t}</p>${refs(p.src)}`;
  } else if (curIsl) {
    const I = ISLANDS[curIsl], ps = PLACES.filter(p => p.isl === curIsl), C = COMPARE[curIsl];
    const sp = [...new Set(ps.flatMap(p => p.sp))];
    P.innerHTML = `<div class="tags"><span class="tag">${nSites(ps.length)}</span><span class="tag">${C.nsp ? tr('مجموعة {0}', C.group) : C.group}</span></div>
      <h3>${I.n}</h3>${sub(I.n, I.l)}<p class="txt">${I.lead}</p>
      <dl class="kv">${sp.length ? `<dt>${tr('الأنواع')}</dt><dd>${spLine(sp)}</dd>` : ''}${C.quota ? `<dt>${tr('حصة 2021')}</dt><dd>${fmt(C.quota)} ${tr('كيلو')}</dd>` : ''}</dl>
      <p class="souq">${I.souq} <span class="tag m">${EV.m}</span></p><p class="sub">${tr('اضغط على أي نقطة في الخريطة أو اسم في القائمة.')}</p>`;
  } else {
    P.innerHTML = `<div class="tags"><span class="tag">${tr('الأرخبيل كله')}</span></div><h3>${tr('من أين يأتي العود؟')}</h3>
      <p class="txt">${tr('الغرب، سومطرة وكاليمنتان، أرض مجموعة «مالاكنسيس» التي عرفها التجار منذ قرون. والشرق، من سولاويزي إلى بابوا، أرض «فيلاريا» والجيرينوبس، وإليه انتقل ثقل الحصاد البري منذ أواخر التسعينات.')}</p>
      <dl class="kv"><dt>${tr('حصة الغرب 2021')}</dt><dd>101,000 ${tr('كيلو')}</dd><dt>${tr('حصة الشرق 2021')}</dt><dd>490,010 ${tr('كيلو')}</dd></dl>
      <p class="sub">${tr('اختر جزيرة من الأعلى أو اضغط عليها في الخريطة.')}</p>${refs(['asgarin'])}`;
  }
}
function renderList() {
  const L = $('#placeList'); L.innerHTML = '';
  PLACES.filter(p => (curFilter === 'all' || p.kind === curFilter) && (!curIsl || p.isl === curIsl)).forEach(p => {
    const b = el('button', { class: 'pl', type: 'button', 'data-id': p.id }, `<span class="k ${p.kind}">${KIND[p.kind]}${EVS[p.ev]}</span><b>${p.n}</b><small>${curIsl ? p.prov : ISLANDS[p.isl].n + ' · ' + p.prov}</small>`);
    b.addEventListener('click', () => selectPlace(p.id)); L.append(b);
  });
  markSel();
}
const chips = $('#islChips');
[['', tr('الأرخبيل كله')], ...Object.keys(ISLANDS).map(k => [k, ISLANDS[k].n])].forEach(([k, n]) => {
  const c = el('button', { class: 'chip' + (k ? '' : ' on'), type: 'button', 'data-isl': k }, n);
  c.addEventListener('click', () => selectIsland(k || null)); chips.append(c);
});
document.querySelectorAll('.f').forEach(b => b.addEventListener('click', () => {
  curFilter = b.dataset.f; document.querySelectorAll('.f').forEach(x => x.classList.toggle('on', x === b)); applyFilter();
}));
sizeMarkers(); applyFilter(); renderPanel();

// ───── الأنواع ─────
for (const k in SPECIES) {
  const s = SPECIES[k], cls = s.gk;
  const m = (s.alt.match(/\d+/) || [0])[0], n = PLACES.filter(p => p.sp.includes(k)).length;
  $('#spGrid').append(el('article', { class: 'sp ' + cls }, `<span class="grp">${s.g}</span><h3>${s.n}</h3><span class="lat">${s.l}</span>
    <p><b>${tr('الموطن:')}</b> ${s.range}</p><p><b>${tr('البيئة:')}</b> ${s.hab}</p><p><b>${tr('الارتفاع:')}</b> ${s.alt}</p>
    ${+m ? `<div class="bar" title="${tr('الارتفاع الأقصى من 900 م')}"><i style="width:${Math.min(100, m / 9)}%"></i></div>` : ''}
    <p><b>${tr('الحالة:')}</b> ${s.st}</p><p><b>${tr('في الأطلس:')}</b> ${nSites(n)}</p>${refs(s.src)}`));
}

// ───── نهر الزمن ─────
TIMELINE.forEach(t => $('#river').append(el('li', {}, `<span class="y">${t.y}</span><h3>${t.h}</h3><p>${t.t}</p>${refs(t.src)}`)));

// ───── سر الشجرة ─────
const STAGES = [[0, tr('شجرة سليمة. خشب أبيض خفيف لا رائحة له ولا قيمة.')], [1, tr('الجرح. فأس أو حشرة أو صاعقة.')], [2, tr('يدخل الفطر من الجرح، وتبدأ الشجرة بالدفاع عن نفسها.')], [4, tr('تفرز الشجرة دهناً عطرياً داكناً حول الجرح ليحاصر الفطر.')], [8, tr('يتشبّع الخشب بالدهن فيثقل ويغمق لونه.')], [12, tr('قلب أسود ثقيل مشبع بالدهن. هذا أغلى ما في الشجرة.')]];
const tc = $('#trunk'), tx = tc.getContext('2d');
function drawTrunk(y) {
  const W = tc.width, c = W / 2, R = W * .44; tx.clearRect(0, 0, W, W);
  tx.beginPath(); tx.arc(c, c, R + 10, 0, 7); tx.fillStyle = '#3a2a1a'; tx.fill();
  const g = tx.createRadialGradient(c, c, 10, c, c, R); g.addColorStop(0, '#efe2c2'); g.addColorStop(1, '#d9c79c');
  tx.beginPath(); tx.arc(c, c, R, 0, 7); tx.fillStyle = g; tx.fill();
  tx.strokeStyle = 'rgba(120,95,55,.35)'; tx.lineWidth = 1.5;
  for (let r = R * .14; r < R; r += R * .095) { tx.beginPath(); tx.arc(c, c, r, 0, 7); tx.stroke(); }
  if (y >= 1) {
    const wx = c + R * .62, wy = c - R * .12, k = Math.max(0, (y - 1) / 14);
    for (let i = 0; i < 260 * k + 6; i++) {
      const a = (i * 2.399963), d = Math.sqrt(i / (260 * k + 6)) * R * (.18 + 1.15 * k);
      const x = wx + Math.cos(a) * d * (i % 3 ? 1 : .6) - d * .55 * k, yy = wy + Math.sin(a) * d * .8;
      if (Math.hypot(x - c, yy - c) > R - 6) continue;
      tx.beginPath(); tx.arc(x, yy, 6 + 16 * k * (1 - d / (R * 1.4)), 0, 7);
      tx.fillStyle = `rgba(${40 - 22 * k},${24 - 12 * k},${10 - 4 * k},${.16 + .3 * k})`; tx.fill();
    }
    tx.beginPath(); tx.moveTo(c + R + 10, wy - 9); tx.lineTo(wx - 12, wy); tx.lineTo(c + R + 10, wy + 9); tx.closePath(); tx.fillStyle = '#1a0f07'; tx.fill();
    if (y >= 2 && y < 6) { tx.fillStyle = 'rgba(160,190,120,.8)'; for (let i = 0; i < 9; i++) { tx.beginPath(); tx.arc(wx - 14 + Math.cos(i * 1.7) * 13, wy + Math.sin(i * 2.3) * 11, 2.6, 0, 7); tx.fill(); } }
  }
}
function setYears(y) {
  $('#yrsOut').textContent = y; drawTrunk(y);
  $('#stage').textContent = STAGES.filter(s => y >= s[0]).pop()[1];
}
$('#yrs').addEventListener('input', e => setYears(+e.target.value)); setYears(0);

// ───── المقارنة ─────
const cA = $('#cmpA'), cB = $('#cmpB');
for (const k in ISLANDS) { cA.append(el('option', { value: k }, ISLANDS[k].n)); cB.append(el('option', { value: k }, ISLANDS[k].n)); }
cA.value = 'kalimantan'; cB.value = 'papua';
const na = `<span class="na">${tr('لا رقم منشور')}</span>`;
function renderCmp() {
  const ids = [cA.value, cB.value], cell = f => ids.map(i => `<td>${f(i, COMPARE[i]) ?? na}</td>`).join('');
  const cnt = (i, k) => PLACES.filter(p => p.isl === i && p.kind === k).length;
  $('#cmp').innerHTML = `<table><thead><tr><th></th>${ids.map(i => `<th>${ISLANDS[i].n}</th>`).join('')}</tr></thead><tbody>
    <tr><th>${tr('مجموعة السوق')}</th>${cell((i, c) => c.group)}</tr>
    <tr><th>${tr('أنواع مسجلة')}</th>${cell((i, c) => c.nsp || null)}</tr>
    <tr><th>${tr('حصة الحصاد البري 2021')}</th>${cell((i, c) => (c.quota ? fmt(c.quota) + ' ' + tr('كيلو') : `<span class="na">${tr('غير مفصّلة')}</span>`) + `<small>${c.quotaNote}</small>`)}</tr>
    <tr><th>${tr('كثافة الأشجار في الجرد الوطني')}</th>${cell((i, c) => c.density ? c.density + ' ' + tr('شجرة في الهكتار') : null)}</tr>
    <tr><th>${tr('مواقع في الأطلس')}</th>${cell(i => tr('{0} غابة، {1} مركز تجارة', cnt(i, 'w'), cnt(i, 't')))}</tr>
    </tbody></table>${refs(['asgarin', 'traffic'])}`;
}
cA.addEventListener('change', renderCmp); cB.addEventListener('change', renderCmp); renderCmp();

// ───── مجلس الخبرة ─────
const hot = window.claude && window.claude.hot;
let qz = { i: 0, score: 0, order: null, name: '', done: false };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const TITLES = [[9, tr('شيخ العود')], [7, tr('خبير الغابات')], [4, tr('تاجر متمرّس')], [0, tr('طالب في المجلس')]];
function renderQuiz() {
  const Q = $('#quiz');
  if (qz.done) {
    const title = TITLES.find(t => qz.score >= t[0])[1];
    Q.innerHTML = `<div class="cert"><small>${tr('مجلس الخبرة · أطلس العود الإندونيسي')}</small><div class="nm" id="certName"></div><div class="ttl">${title}</div><small>${tr('{0} من {1}', qz.score, QUIZ.length)}</small></div>
      <div class="row"><input id="qzName" type="text" maxlength="40" placeholder="${tr('اكتب اسمك على الشهادة')}" aria-label="${tr('اسمك')}"><button class="linkbtn" type="button" id="qzCopy">${tr('انسخ النتيجة')}</button><button class="linkbtn" type="button" id="qzAgain">${tr('أعد المجلس')}</button></div><p class="exp" id="qzMsg"></p>`;
    const nm = $('#qzName'), show = () => { $('#certName').textContent = qz.name || '…'; };
    nm.value = qz.name; show(); nm.addEventListener('input', () => { qz.name = nm.value.trim(); show(); });
    $('#qzAgain').addEventListener('click', () => { qz = { i: 0, score: 0, order: null, name: qz.name, done: false }; renderQuiz(); });
    $('#qzCopy').addEventListener('click', async () => {
      const txt = (qz.name ? qz.name + ': ' : '') + tr('لقبي في مجلس الخبرة «{0}» ({1} من {2}) في أطلس العود الإندونيسي.', title, qz.score, QUIZ.length);
      try { await navigator.clipboard.writeText(txt); $('#qzMsg').textContent = tr('نُسخت النتيجة. الصقها في الواتساب.'); } catch { $('#qzMsg').textContent = txt; }
    });
    return;
  }
  const q = QUIZ[qz.i]; if (!qz.order) qz.order = shuffle([0, 1, 2, 3]);
  Q.innerHTML = `<span class="prog">${tr('السؤال {0} من {1} · النتيجة {2}', qz.i + 1, QUIZ.length, qz.score)}</span><h3>${q.q}</h3><div class="opts">${qz.order.map(k => `<button class="opt" type="button" data-k="${k}">${/^(Aquilaria|Gyrinops) /.test(q.a[k]) ? `<span class="lat">${q.a[k]}</span>` : q.a[k]}</button>`).join('')}</div><p class="exp" id="qzExp"></p>`;
  Q.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => {
    const ok = +b.dataset.k === q.c; if (ok) qz.score++;
    Q.querySelectorAll('.opt').forEach(o => { o.disabled = true; if (+o.dataset.k === q.c) o.classList.add('ok'); });
    if (!ok) b.classList.add('no');
    $('#qzExp').textContent = (ok ? tr('صحيح.') : tr('ليست هذه.')) + ' ' + q.e;
    const n = el('button', { class: 'next', type: 'button' }, qz.i + 1 < QUIZ.length ? tr('السؤال التالي') : tr('اعرض لقبي'));
    n.addEventListener('click', () => { qz.i++; qz.order = null; if (qz.i >= QUIZ.length) qz.done = true; renderQuiz(); });
    Q.append(n); n.focus();
  }));
}
if (hot && hot.snapshot) hot.snapshot(() => ({ qz, isl: curIsl, place: curPlace }));
function boot(d) {
  if (d && d.qz) qz = Object.assign(qz, d.qz);
  renderQuiz();
  if (d && d.place && PLACES.some(p => p.id === d.place)) selectPlace(d.place); else if (d && d.isl && ISLANDS[d.isl]) selectIsland(d.isl);
}
if (hot && hot.ready) hot.ready(boot); else boot((hot && hot.data) || {});

// ───── دخان البخور ─────
const sm = $('#smoke'), sx = sm.getContext('2d'); let parts = [], aim = .5; const lit = false;
function fit() { const r = sm.getBoundingClientRect(); sm.width = r.width; sm.height = r.height; }
addEventListener('resize', fit); fit();
$('.hero').addEventListener('pointermove', e => { const r = sm.getBoundingClientRect(); aim = (e.clientX - r.left) / r.width; });
function smoke() {
  const W = sm.width, H = sm.height; sx.clearRect(0, 0, W, H);
  const ox = W * (innerWidth < 700 ? .5 : LTR ? .78 : .22), oy = H + 10, rate = lit ? 3 : 1;
  for (let i = 0; i < rate; i++) parts.push({ x: ox + (Math.random() - .5) * 14, y: oy, vx: (Math.random() - .5) * .3, vy: -(.6 + Math.random() * .9), r: 8 + Math.random() * 10, a: lit ? .11 : .06, t: Math.random() * 9 });
  parts = parts.filter(p => p.a > .003 && p.y > -80);
  for (const p of parts) {
    p.t += .012; p.vx += Math.sin(p.t * 2.1) * .012 + (aim - .5) * .006; p.x += p.vx; p.y += p.vy; p.r += .32; p.a *= .9935;
    const g = sx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r); g.addColorStop(0, `rgba(235,225,205,${p.a})`); g.addColorStop(1, 'rgba(235,225,205,0)');
    sx.fillStyle = g; sx.beginPath(); sx.arc(p.x, p.y, p.r, 0, 7); sx.fill();
  }
  if (!reduced) requestAnimationFrame(smoke);
}
if (reduced) { for (let i = 0; i < 160; i++) smoke(); } else smoke();

