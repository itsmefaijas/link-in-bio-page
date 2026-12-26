/* Link-in-bio rendering. Browser: window.Bio. Node: require('./bio.js'). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Bio = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var THEMES = ['sea', 'sand', 'night', 'rose', 'mint'], ICON = { whatsapp: '💬', instagram: '📸', tiktok: '🎵', youtube: '▶️', maps: '📍', phone: '📞', email: '✉️', menu: '📖', shop: '🛍️', website: '🌐', link: '🔗' };
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function pick(v, lang) { return v && typeof v === 'object' ? (v[lang] || v.en || v.ar || '') : (v || ''); }
  /** the final href for a link, or '' if not allowed */
  function href(l) {
    if (l.type === 'whatsapp') { var p = String(l.phone || '').replace(/\D/g, ''); if (p.length < 8 || p.length > 15) return ''; return 'https://wa.me/' + p + (l.text ? '?text=' + encodeURIComponent(l.text) : ''); }
    if (l.type === 'phone') { var t = String(l.phone || '').replace(/[^\d+]/g, ''); return /^\+?\d{6,15}$/.test(t) ? 'tel:' + t : ''; }
    if (l.type === 'email') { return /^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(l.email || '') ? 'mailto:' + l.email : ''; }
    var u = String(l.url || '').trim(); return /^https:\/\/[^\s"'<>]+$/i.test(u) ? u : '';
  }
  function validate(d) {
    var e = []; if (!d || typeof d !== 'object') return ['links.json is not a JSON object.'];
    if (!pick(d.name, 'en') && !pick(d.name, 'ar')) e.push('Add a "name".');
    if (!Array.isArray(d.links) || !d.links.length) e.push('Add at least one item to "links".');
    (d.links || []).forEach(function (l, i) { if (!href(l)) e.push('Link ' + (i + 1) + ' (' + (l.type || 'link') + ') has a missing or unsafe address.'); if (!pick(l.label, 'en') && !pick(l.label, 'ar')) e.push('Link ' + (i + 1) + ' needs a label.'); });
    return e;
  }
  function hasArabic(d) { return !!pick(d.name, 'ar') || (d.links || []).some(function (l) { return l.label && l.label.ar; }); }
  function render(d, lang) {
    var name = pick(d.name, lang), out = '<div class="avatar" aria-hidden="true">' + (d.avatar && /^https:\/\//.test(d.avatar) ? '<img src="' + esc(d.avatar) + '" alt="">' : esc((name.trim()[0] || '?').toUpperCase())) + '</div>';
    out += '<h1>' + esc(name) + '</h1>' + (pick(d.bio, lang) ? '<p class="bio">' + esc(pick(d.bio, lang)) + '</p>' : '');
    out += '<ul class="links">' + (d.links || []).map(function (l) { var h = href(l); if (!h) return ''; var ext = /^https/.test(h); return '<li><a class="lnk" href="' + esc(h) + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '><span class="ic" aria-hidden="true">' + (ICON[l.type] || ICON.link) + '</span><span>' + esc(pick(l.label, lang)) + '</span></a></li>'; }).join('') + '</ul>';
    return out;
  }
  return { THEMES: THEMES, ICON: ICON, esc: esc, pick: pick, href: href, validate: validate, render: render, hasArabic: hasArabic };
});
