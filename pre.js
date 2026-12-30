// يحدد اللغة قبل رسم الصفحة: من ?lang= ثم من اختيار الزائر المحفوظ، والافتراضي العربية.
(function () {
  var ok = { ar: 1, en: 1, id: 1 }, l = null, d = document.documentElement;
  try { l = new URLSearchParams(location.search).get('lang'); } catch (e) {}
  if (!ok[l]) { try { l = localStorage.getItem('oudLang'); } catch (e) {} }
  if (!ok[l]) l = 'ar';
  window.OUD_LANG = l; d.lang = l; d.dir = l === 'ar' ? 'rtl' : 'ltr';
  if (l !== 'ar') { d.classList.add('i18n-wait'); setTimeout(function () { d.classList.remove('i18n-wait'); }, 4000); }
})();
