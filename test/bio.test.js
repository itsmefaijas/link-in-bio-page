const test = require('node:test');
const assert = require('node:assert/strict');
const B = require('../bio.js');
const data = require('../links.json');
test('sample is valid and renders both languages', () => {
  assert.deepEqual(B.validate(data), []);
  const en = B.render(data, 'en'), ar = B.render(data, 'ar');
  assert.match(en, /<h1>Najma Sea Kitchen<\/h1>/); assert.match(ar, /<h1>مطبخ نجمة البحر<\/h1>/); assert.ok(B.hasArabic(data));
  assert.match(en, /href="https:\/\/wa.me\/96800000000\?text=Hello%2C%20I%20would%20like%20to%20order"/);
  assert.equal((en.match(/class="lnk[" ]/g) || []).length, 6); assert.match(en, /class="socials"/);
});
test('hrefs are safe', () => {
  assert.equal(B.href({ type: 'phone', phone: '+968 9000 0000' }), 'tel:+96890000000');
  assert.equal(B.href({ type: 'email', email: 'hi@example.com' }), 'mailto:hi@example.com'); assert.equal(B.href({ type: 'email', email: 'x"@y' }), '');
  assert.equal(B.href({ type: 'website', url: 'javascript:alert(1)' }), ''); assert.equal(B.href({ type: 'website', url: 'http://x.com' }), '');
  const html = B.render({ name: '<b>x</b>', links: [{ type: 'website', url: 'https://ok.com/"onmouseover="x', label: 'a' }, { type: 'website', url: 'data:text/html,x', label: 'bad' }] }, 'en');
  assert.ok(!/<b>|onmouseover|data:/.test(html), html);
  assert.ok(B.validate({ name: 'x', links: [{ type: 'whatsapp', phone: '12', label: 'x' }] })[0].includes('unsafe'));
});
test('headers, featured, badges, social icons, dates', () => {
  const d = { name: 'X', style: 'pill', links: [{ type: 'header', label: 'Order' }, { type: 'whatsapp', phone: '96890000000', label: 'Order', featured: true, badge: 'New' }, { type: 'instagram', url: 'https://instagram.com/x', label: 'Instagram', icon: true }, { type: 'website', url: 'https://x.com', label: 'Eid offer', from: '2027-03-01', until: '2027-03-15' }] };
  assert.deepEqual(B.validate(d), []);
  const h = B.render(d, 'en', { today: '2027-01-01' }); assert.match(h, /<li class="hdr">Order<\/li>/); assert.match(h, /class="lnk feat"/); assert.match(h, /<em class="badge">New<\/em>/); assert.match(h, /class="socials"/); assert.match(h, /class="links s-pill"/); assert.ok(!/Eid offer/.test(h));
  assert.match(B.render(d, 'en', { today: '2027-03-10' }), /Eid offer/);
  assert.ok(B.validate({ name: 'x', style: 'wavy', accent: 'blue', links: [{ type: 'website', url: 'https://a.io', label: 'a', from: 'soon' }] }).length === 3);
});
test('opening hours and vcard', () => {
  const h = { tz: 'Asia/Muscat', days: { 0: [['09:00', '13:00'], ['16:00', '23:00']], 1: [['09:00', '23:00']], 4: [['18:00', '01:00']], 5: [] } };
  const at = (y, mo, d, hh, mm) => Date.UTC(y, mo - 1, d, hh - 4, mm); // Muscat is UTC+4
  assert.deepEqual(B.hoursStatus(h, at(2026, 12, 27, 10, 0)), { open: true, text: 'Open now · closes 13:00' }); // Sunday
  assert.deepEqual(B.hoursStatus(h, at(2026, 12, 27, 14, 0)), { open: false, text: 'Closed · opens today 16:00' });
  assert.deepEqual(B.hoursStatus(h, at(2026, 12, 28, 23, 30)), { open: false, text: 'Closed · opens Thursday 18:00' }); // Monday late
  assert.deepEqual(B.hoursStatus(h, at(2027, 1, 1, 0, 30)), { open: true, text: 'Open now · closes 01:00' }); // Friday 00:30 after Thursday late
  assert.equal(B.hoursStatus(h, at(2026, 12, 27, 10, 0), 'ar').text, 'مفتوح الآن · يغلق 13:00');
  const v = B.vcard({ name: { en: 'Shop, LLC' }, links: [{ type: 'whatsapp', phone: '96890000000' }, { type: 'email', email: 'a@b.co' }, { type: 'website', url: 'https://x.io' }] });
  assert.match(v, /FN:Shop\\, LLC\r\n/); assert.match(v, /TEL;TYPE=CELL:\+96890000000/); assert.match(v, /EMAIL:a@b.co/); assert.match(v, /URL:https:\/\/x.io/);
});
