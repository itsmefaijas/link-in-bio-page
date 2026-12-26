(function () {
  'use strict';
  var B = window.Bio, $ = function (id) { return document.getElementById(id); }, data = null, lang = 'en';
  B.THEMES.forEach(function (t) { var o = document.createElement('option'); o.value = t; o.textContent = t[0].toUpperCase() + t.slice(1); $('theme').appendChild(o); });
  try { lang = localStorage.getItem('bio-lang') || ((navigator.language || '').slice(0, 2) === 'ar' ? 'ar' : 'en'); } catch (e) {}
  function draw() {
    if (!data) return; var errs = B.validate(data); $('err').hidden = !errs.length; $('err').textContent = errs.length ? 'Check links.json: ' + errs.join(' ') : '';
    var ar = B.hasArabic(data); if (!ar) lang = 'en';
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $('lang').hidden = !ar; $('lang').textContent = lang === 'ar' ? 'English' : 'عربي';
    var th = B.THEMES.indexOf($('theme').dataset.user || data.theme) >= 0 ? ($('theme').dataset.user || data.theme) : 'sea'; document.body.className = 't-' + th; $('theme').value = th;
    $('page').innerHTML = B.render(data, lang); document.title = B.pick(data.name, lang) || 'Links';
  }
  function editMode() { var on = location.hash === '#edit'; $('ed').hidden = !on; $('theme').hidden = !on; if (on && data) $('json').value = JSON.stringify(data, null, 2); }
  $('lang').onclick = function () { lang = lang === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('bio-lang', lang); } catch (e) {} draw(); };
  $('theme').onchange = function () { $('theme').dataset.user = $('theme').value; if (data) { data.theme = $('theme').value; $('json').value = JSON.stringify(data, null, 2); } draw(); };
  $('json').oninput = function () { try { data = JSON.parse($('json').value); draw(); } catch (e) { $('err').hidden = false; $('err').textContent = 'That is not valid JSON yet: ' + e.message; } };
  $('dl').onclick = function () { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2) + '\n'], { type: 'application/json' })); a.download = 'links.json'; document.body.appendChild(a); a.click(); a.remove(); };
  window.addEventListener('hashchange', editMode);
  function start(d) { data = d; draw(); editMode(); }
  window.Bio.start = start;
  if (window.LINKS) return start(window.LINKS);
  fetch('links.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(start).catch(function () { $('err').hidden = false; $('err').textContent = 'Could not load links.json. Check that it is valid JSON and that the page is opened through GitHub Pages or a web server.'; });
})();
