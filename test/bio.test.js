const test = require('node:test');
const assert = require('node:assert/strict');
const B = require('../bio.js');
const data = require('../links.json');
test('sample is valid and renders both languages', () => {
  assert.deepEqual(B.validate(data), []);
  const en = B.render(data, 'en'), ar = B.render(data, 'ar');
  assert.match(en, /<h1>Najma Sea Kitchen<\/h1>/); assert.match(ar, /<h1>مطبخ نجمة البحر<\/h1>/); assert.ok(B.hasArabic(data));
  assert.match(en, /href="https:\/\/wa.me\/96800000000\?text=Hello%2C%20I%20would%20like%20to%20order"/);
  assert.equal((en.match(/class="lnk"/g) || []).length, 5);
});
test('hrefs are safe', () => {
  assert.equal(B.href({ type: 'phone', phone: '+968 9000 0000' }), 'tel:+96890000000');
  assert.equal(B.href({ type: 'email', email: 'hi@example.com' }), 'mailto:hi@example.com'); assert.equal(B.href({ type: 'email', email: 'x"@y' }), '');
  assert.equal(B.href({ type: 'website', url: 'javascript:alert(1)' }), ''); assert.equal(B.href({ type: 'website', url: 'http://x.com' }), '');
  const html = B.render({ name: '<b>x</b>', links: [{ type: 'website', url: 'https://ok.com/"onmouseover="x', label: 'a' }, { type: 'website', url: 'data:text/html,x', label: 'bad' }] }, 'en');
  assert.ok(!/<b>|onmouseover|data:/.test(html), html);
  assert.ok(B.validate({ name: 'x', links: [{ type: 'whatsapp', phone: '12', label: 'x' }] })[0].includes('unsafe'));
});
