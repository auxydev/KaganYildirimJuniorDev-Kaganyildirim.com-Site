/* Kayıtlı tema tercihini sayfa çizilmeden önce uygular.
   Varsayılan koyu tema; açık tema yalnızca butonla seçilirse kullanılır. */
(function () {
  var theme = 'dark';
  try {
    if (localStorage.getItem('theme') === 'light') theme = 'light';
  } catch (e) { /* localStorage kapalı olabilir */ }
  document.documentElement.setAttribute('data-theme', theme);
})();
