/* Link-in-bio rendering. Browser: window.Bio. Node: require('./bio.js'). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Bio = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var THEMES = ['sea', 'sand', 'night', 'rose', 'mint'], ICON = { whatsapp: '💬', instagram: '📸', tiktok: '🎵', youtube: '▶️', maps: '📍', phone: '📞', email: '✉️', menu: '📖', shop: '🛍️', website: '🌐', link: '🔗', facebook: '👍', x: '✖️', linkedin: '💼', telegram: '✈️', snapchat: '👻', review: '⭐', booking: '📅', delivery: '🛵', pdf: '📄', music: '🎧', donate: '💝' };
  var STYLES = ['rounded', 'pill', 'square', 'outline'];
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
    if (d.style && STYLES.indexOf(d.style) < 0) e.push('"style" should be one of: ' + STYLES.join(', ') + '.');
    if (d.accent && !/^#[0-9a-f]{6}$/i.test(d.accent)) e.push('"accent" should be a colour like #1e9fe6.');
    (d.links || []).forEach(function (l, i) { if (l.type === 'header') { if (!pick(l.label, 'en') && !pick(l.label, 'ar')) e.push('Header ' + (i + 1) + ' needs a label.'); return; } if (l.from && !/^\d{4}-\d\d-\d\d$/.test(l.from)) e.push('Link ' + (i + 1) + ' "from" should be a date like 2027-01-31.'); if (l.until && !/^\d{4}-\d\d-\d\d$/.test(l.until)) e.push('Link ' + (i + 1) + ' "until" should be a date like 2027-01-31.'); if (!href(l)) e.push('Link ' + (i + 1) + ' (' + (l.type || 'link') + ') has a missing or unsafe address.'); if (!pick(l.label, 'en') && !pick(l.label, 'ar')) e.push('Link ' + (i + 1) + ' needs a label.'); });
    return e;
  }
  function hasArabic(d) { return !!pick(d.name, 'ar') || (d.links || []).some(function (l) { return l.label && l.label.ar; }); }
  function render(d, lang, opts) {
    var name = pick(d.name, lang), out = '<div class="avatar" aria-hidden="true">' + (d.avatar && /^https:\/\//.test(d.avatar) ? '<img src="' + esc(d.avatar) + '" alt="">' : esc((name.trim()[0] || '?').toUpperCase())) + '</div>';
    out += '<h1>' + esc(name) + '</h1>' + (pick(d.bio, lang) ? '<p class="bio">' + esc(pick(d.bio, lang)) + '</p>' : '');
    var today = opts && opts.today, hs = opts && opts.hours; if (hs) out += '<p class="hours ' + (hs.open ? 'open' : 'closed') + '">' + esc(hs.text) + '</p>';
    var socials = (d.links || []).filter(function (l) { return l.icon && href(l) && active(l, today); });
    if (socials.length) out += '<p class="socials">' + socials.map(function (l) { return '<a href="' + esc(href(l)) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(pick(l.label, lang)) + '" title="' + esc(pick(l.label, lang)) + '">' + (ICON[l.type] || ICON.link) + '</a>'; }).join('') + '</p>';
    out += '<ul class="links' + (STYLES.indexOf(d.style) >= 0 ? ' s-' + d.style : '') + '">' + (d.links || []).map(function (l) { if (l.icon || !active(l, today)) return ''; if (l.type === 'header') return '<li class="hdr">' + esc(pick(l.label, lang)) + '</li>'; var h = href(l); if (!h) return ''; var ext = /^https/.test(h); return '<li><a class="lnk' + (l.featured ? ' feat' : '') + '" href="' + esc(h) + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '><span class="ic" aria-hidden="true">' + (ICON[l.type] || ICON.link) + '</span><span>' + esc(pick(l.label, lang)) + '</span>' + (l.badge ? '<em class="badge">' + esc(pick(l.badge, lang)) + '</em>' : '') + '</a></li>'; }).join('') + '</ul>';
    return out;
  }
  /** a link with from/until dates shows only between them */
  function active(l, today) { if (!today) return true; return (!l.from || l.from <= today) && (!l.until || l.until >= today); }
  function local(tz, ms) { var p = {}; try { new Intl.DateTimeFormat('en-US', { timeZone: tz || 'UTC', hourCycle: 'h23', weekday: 'short', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date(ms)).forEach(function (x) { p[x.type] = x.value; }); } catch (e) { return null; } return { wd: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), min: (+p.hour % 24) * 60 + +p.minute }; }
  function toMin(t) { var m = /^(\d{1,2}):(\d\d)$/.exec(t || ''); return m ? +m[1] * 60 + +m[2] : null; }
  var DAYS = { en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], ar: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'] };
  /** open or closed now from hours {tz, days: {0..6: [["09:00","22:00"]]}} (close after midnight allowed) */
  function hoursStatus(h, now, lang) { if (!h || !h.days) return null; var L = local(h.tz, now); if (!L) return null; lang = lang === 'ar' ? 'ar' : 'en';
    var spans = function (wd) { return (h.days[wd] || []).map(function (x) { var a = toMin(x[0]), b = toMin(x[1]); return a == null || b == null ? null : [a, b <= a ? b + 1440 : b]; }).filter(Boolean); };
    var y = spans((L.wd + 6) % 7).filter(function (x) { return x[1] > 1440 && L.min < x[1] - 1440; }); if (y.length) return { open: true, text: (lang === 'ar' ? 'مفتوح الآن · يغلق ' : 'Open now · closes ') + fmt(y[0][1] - 1440) };
    var t = spans(L.wd); for (var i = 0; i < t.length; i++) if (L.min >= t[i][0] && L.min < t[i][1]) return { open: true, text: (lang === 'ar' ? 'مفتوح الآن · يغلق ' : 'Open now · closes ') + fmt(t[i][1] % 1440) };
    for (var k = 0; k < 7; k++) { var wd = (L.wd + k) % 7, sp = spans(wd).filter(function (x) { return k > 0 || x[0] > L.min; }).sort(function (a, b) { return a[0] - b[0]; }); if (sp.length) return { open: false, text: (lang === 'ar' ? 'مغلق · يفتح ' : 'Closed · opens ') + (k === 0 ? (lang === 'ar' ? 'اليوم ' : 'today ') : k === 1 ? (lang === 'ar' ? 'غدًا ' : 'tomorrow ') : DAYS[lang][wd] + ' ') + fmt(sp[0][0]) }; }
    return { open: false, text: lang === 'ar' ? 'مغلق' : 'Closed' }; }
  function fmt(m) { return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2); }
  /** contact card from name and the page's phone, WhatsApp and email links */
  function vcard(d) { var name = pick(d.name, 'en') || pick(d.name, 'ar'), ph = (d.links || []).filter(function (l) { return l.type === 'phone' || l.type === 'whatsapp'; }).map(function (l) { return String(l.phone || '').replace(/[^\d+]/g, ''); }).filter(Boolean), em = (d.links || []).filter(function (l) { return l.type === 'email'; }).map(function (l) { return l.email; }), web = (d.links || []).filter(function (l) { return l.type === 'website'; }).map(href).filter(Boolean)[0], e = function (s) { return String(s).replace(/([,;\\])/g, '\\$1'); };
    var out = ['BEGIN:VCARD', 'VERSION:3.0', 'FN:' + e(name), 'ORG:' + e(name)]; Array.from(new Set(ph)).forEach(function (p) { out.push('TEL;TYPE=CELL:' + (p[0] === '+' ? p : '+' + p)); }); em.forEach(function (x) { out.push('EMAIL:' + x); }); if (web) out.push('URL:' + web); if (pick(d.bio, 'en')) out.push('NOTE:' + e(pick(d.bio, 'en'))); out.push('END:VCARD'); return out.join('\r\n') + '\r\n'; }
  return { STYLES: STYLES, active: active, hoursStatus: hoursStatus, vcard: vcard, THEMES: THEMES, ICON: ICON, esc: esc, pick: pick, href: href, validate: validate, render: render, hasArabic: hasArabic };
});
