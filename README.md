# Link-in-Bio Page

Your own "link in bio" page for Instagram, TikTok or WhatsApp, free on GitHub Pages. Edit one file, `links.json`, to set your name, bio, theme and buttons. Each label can be in English and Arabic, and visitors can switch language (Arabic shows right to left).

**Live demo:** https://itsmefaijas.github.io/link-in-bio-page/ (a sample page for a made-up restaurant)

## Features

- Buttons for WhatsApp (with a ready message), phone, email, Instagram, TikTok, YouTube, maps, menu, shop or any https link
- English and Arabic labels with a one-tap language switch and proper RTL layout
- Five themes: sea, sand, night, rose, mint, four button styles (rounded, pill, square, outline) and your own accent colour
- Section titles between buttons, a highlighted main button, small badges such as "New", and a row of small social icons at the top
- Buttons that show only between two dates (an Eid offer, an event)
- Opening hours with "Open now · closes 23:00" or "Closed · opens tomorrow 12:00", in English and Arabic, in your own time zone
- "Share this page" and "Save contact" (a .vcf card with your phone, WhatsApp and email)
- More button types: Facebook, X, LinkedIn, Telegram, Snapchat, reviews, booking, delivery, PDF, music and donations
- The editor (`#edit`) now has a list to reorder, highlight and remove buttons and a form to add new ones, besides the JSON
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
    { "type": "header", "label": { "en": "Follow us", "ar": "تابعنا" } },
    { "type": "instagram", "url": "https://www.instagram.com/yourname", "label": { "en": "Instagram", "ar": "إنستغرام" }, "icon": true },
    { "type": "website", "url": "https://example.com/offer", "label": { "en": "Eid offer", "ar": "عرض العيد" }, "badge": "New", "featured": true, "from": "2027-03-01", "until": "2027-03-15" }
  ],
  "style": "pill",
  "accent": "#ffcc00",
  "hours": { "tz": "Asia/Muscat", "days": { "0": [["09:00", "13:00"], ["16:00", "22:00"]], "5": [] } }
}
```

In `hours`, days are numbers from 0 (Sunday) to 6 (Saturday); a day that is missing or empty is closed, and a closing time after midnight such as `["18:00", "01:00"]` works.

3. In Settings → Pages, deploy from `main`. Put the page address in your bio.

## Run locally

Serve the folder (for example `npx serve`) so `links.json` can load. Tests: `node --test`.

## License

MIT © Faijas · AutoTechServe
