'use strict';
// يطبّق اللغة المختارة على البيانات والنصوص الثابتة قبل أن يرسم app.js الصفحة.
const LANG = window.OUD_LANG || 'ar', LTR = LANG !== 'ar';
const SEP = LTR ? ', ' : '، ';
const I18N_MISS = window.I18N_MISS = [];
const I18N_MAP = {};
if (LTR) for (const r of I18N_UI) I18N_MAP[r[0]] = r[LANG === 'en' ? 1 : 2];
function tr(s, ...a) {
  let r = s;
  if (LTR) { r = I18N_MAP[s]; if (r == null) { I18N_MISS.push(s); r = s; } }
  return r.replace(/\{(\d)\}/g, (_, i) => a[i]);
}
// مفتاح المجموعة لا يتغير مع اللغة
for (const k in SPECIES) { const g = SPECIES[k].g; SPECIES[k].gk = g.includes('فيلاريا') ? 'fil' : g === 'جيرينوبس' ? 'gyr' : ''; }
(function () {
  if (LTR) {
    const D = (window.I18N_DATA || {})[LANG] || {}, miss = k => I18N_MISS.push(k);
    const put = (obj, tbl, name) => { for (const k in obj) { if (tbl && tbl[k]) Object.assign(obj[k], tbl[k]); else miss(name + '.' + k); } };
    put(SOURCES, D.sources, 'sources'); put(ISLANDS, D.islands, 'islands'); put(SPECIES, D.species, 'species'); put(COMPARE, D.compare, 'compare');
    PLACES.forEach(p => { const x = D.places && D.places[p.id]; if (x) Object.assign(p, x); else miss('places.' + p.id); });
    TIMELINE.forEach((x, i) => { const y = D.timeline && D.timeline[i]; if (y) Object.assign(x, y); else miss('timeline.' + i); });
    QUIZ.forEach((x, i) => { const y = D.quiz && D.quiz[i]; if (y) Object.assign(x, y); else miss('quiz.' + i); });
    const col = LANG === 'en' ? 0 : 1, H = k => { const v = I18N_HTML[k]; if (!v) { miss('html.' + k); return null; } return v[col]; };
    document.querySelectorAll('[data-i]').forEach(e => { const v = H(e.dataset.i); if (v != null) e.innerHTML = v; });
    document.querySelectorAll('[data-ia]').forEach(e => { const v = H(e.dataset.ia); if (v != null) e.setAttribute('aria-label', v); });
    document.title = H('title') || document.title;
  }
  document.querySelectorAll('.langs button').forEach(b => {
    if (b.dataset.lang === LANG) { b.classList.add('on'); b.setAttribute('aria-pressed', 'true'); }
    b.addEventListener('click', () => {
      const l = b.dataset.lang; if (l === LANG) return;
      try { localStorage.setItem('oudLang', l); } catch (e) {}
      try { const u = new URL(location.href); u.searchParams.set('lang', l); u.hash = ''; location.replace(u.href); } catch (e) { location.search = '?lang=' + l; }
    });
  });
  document.documentElement.classList.remove('i18n-wait');
})();
