# Link-in-Bio Page

Your own "link in bio" page for Instagram, TikTok or WhatsApp, free on GitHub Pages. Edit one file, `links.json`, to set your name, bio, theme and buttons. Each label can be in English and Arabic, and visitors can switch language (Arabic shows right to left).

**Live demo:** https://itsmefaijas.github.io/link-in-bio-page/ (a sample page for a made-up restaurant)

## Features

- Buttons for WhatsApp (with a ready message), phone, email, Instagram, TikTok, YouTube, maps, menu, shop or any https link
- English and Arabic labels with a one-tap language switch and proper RTL layout
- Five themes: sea, sand, night, rose, mint
- Built-in editor: open the page with `#edit` at the end of the address, change the JSON, see the result live, and download your new `links.json`
- Safe: every text is escaped and only https, `tel:`, `mailto:` and `wa.me` links are allowed
- No tracking, no build step, no account needed

## Make it yours

1. Fork this repository.
2. Open your page with `#edit` (or edit `links.json` on GitHub):

```json
{
  "name": { "en": "Your Shop", "ar": "متجرك" },
  "bio": { "en": "What you do", "ar": "ماذا تفعل" },
  "theme": "sea",
  "links": [
    { "type": "whatsapp", "phone": "968XXXXXXXX", "text": "Hello!", "label": { "en": "Chat on WhatsApp", "ar": "تواصل عبر واتساب" } },
    { "type": "instagram", "url": "https://www.instagram.com/yourname", "label": { "en": "Instagram", "ar": "إنستغرام" } }
  ]
}
```

3. In Settings → Pages, deploy from `main`. Put the page address in your bio.

## Run locally

Serve the folder (for example `npx serve`) so `links.json` can load. Tests: `node --test`.

## License

MIT © Faijas Thacharakkal
