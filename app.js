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
    var d0 = new Date(), today = d0.getFullYear() + '-' + ('0' + (d0.getMonth() + 1)).slice(-2) + '-' + ('0' + d0.getDate()).slice(-2);
    $('page').innerHTML = B.render(data, lang, { today: today, hours: B.hoursStatus(data.hours, Date.now(), lang) }); document.title = B.pick(data.name, lang) || 'Links';
    document.body.style.setProperty('--acc', /^#[0-9a-f]{6}$/i.test(data.accent || '') ? data.accent : '');
    $('vcf').hidden = !(data.links || []).some(function (l) { return l.type === 'phone' || l.type === 'whatsapp' || l.type === 'email'; });
    $('share').textContent = lang === 'ar' ? 'شارك الصفحة' : 'Share this page'; $('vcf').textContent = lang === 'ar' ? 'احفظ جهة الاتصال' : 'Save contact';
    items();
  }
  function sync() { $('json').value = JSON.stringify(data, null, 2); draw(); }
  function items() { var ul = $('items'); if ($('ed').hidden || !ul) return; ul.textContent = ''; (data.links || []).forEach(function (l, i) { var li = document.createElement('li'), sp = document.createElement('span'); sp.textContent = (B.ICON[l.type] || (l.type === 'header' ? '—' : '🔗')) + ' ' + (B.pick(l.label, 'en') || B.pick(l.label, 'ar')) + (l.icon ? ' (icon)' : '') + (l.featured ? ' ★' : ''); li.appendChild(sp); [['↑', 'Move up', function () { if (i) { data.links.splice(i - 1, 0, data.links.splice(i, 1)[0]); sync(); } }], ['↓', 'Move down', function () { if (i < data.links.length - 1) { data.links.splice(i + 1, 0, data.links.splice(i, 1)[0]); sync(); } }], ['★', 'Highlight', function () { l.featured = !l.featured; sync(); }], ['✕', 'Remove', function () { data.links.splice(i, 1); sync(); }]].forEach(function (b) { var x = document.createElement('button'); x.type = 'button'; x.textContent = b[0]; x.setAttribute('aria-label', b[1]); x.onclick = b[2]; li.appendChild(x); }); ul.appendChild(li); }); }
  ['header'].concat(Object.keys(B.ICON)).forEach(function (t) { var o = document.createElement('option'); o.value = t; o.textContent = t === 'header' ? 'Section title' : t[0].toUpperCase() + t.slice(1); $('aType').appendChild(o); });
  $('addf').onsubmit = function (e) { e.preventDefault(); var t = $('aType').value, v = $('aVal').value.trim(), l = { type: t, label: {} }; if ($('aEn').value.trim()) l.label.en = $('aEn').value.trim(); if ($('aAr').value.trim()) l.label.ar = $('aAr').value.trim(); if (!l.label.en && !l.label.ar) { $('err').hidden = false; $('err').textContent = 'Add a label.'; return; }
    if (t === 'whatsapp' || t === 'phone') l.phone = v; else if (t === 'email') l.email = v; else if (t !== 'header') l.url = v; if ($('aIcon').checked && t !== 'header') l.icon = true; if (t !== 'header' && !B.href(l)) { $('err').hidden = false; $('err').textContent = t === 'whatsapp' || t === 'phone' ? 'Enter the number with the country code, like 96890000000.' : t === 'email' ? 'Enter an email address.' : 'Enter an address that starts with https://'; return; }
    data.links = (data.links || []).concat([l]); $('aEn').value = $('aAr').value = $('aVal').value = ''; sync(); };
  $('share').onclick = function () { var url = location.href.replace(/#edit$/, ''), title = B.pick(data.name, lang); if (navigator.share) navigator.share({ title: title, url: url }).catch(function () {}); else (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { $('amsg').textContent = lang === 'ar' ? 'تم نسخ الرابط.' : 'Link copied.'; }, function () { $('amsg').textContent = url; }); };
  $('vcf').onclick = function () { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([B.vcard(data)], { type: 'text/vcard' })); a.download = (B.pick(data.name, 'en') || 'contact').replace(/[^\w-]+/g, '-').toLowerCase() + '.vcf'; document.body.appendChild(a); a.click(); a.remove(); };
  setInterval(function () { if (data && data.hours) draw(); }, 60000);
  function editMode() { var on = location.hash === '#edit'; $('ed').hidden = !on; $('theme').hidden = !on; if (on && data) { $('json').value = JSON.stringify(data, null, 2); items(); } }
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
