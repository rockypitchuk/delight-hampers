# Delight Hampers — Website

Static customer website, no build step. GitHub Pages-ready.

## Preview locally
```bash
cd frontend
python3 -m http.server 8000
# open http://localhost:8000
```

## Pages
- `index.html` — home: hero, shop by occasion, featured hampers, corporate.
- `shop.html` — all 10 hampers by tier with occasion filters.
- `collection.html?occasion=<slug>` / `?collection=<slug>` — occasion and
  collection listings.
- `product.html?id=<hamper-id>` — contents, gift message, teddy/candle
  add-ons, related hampers, Product JSON-LD. Delivery date is chosen in the
  basket before checkout.
- `corporate.html`, `about.html`, `delivery-returns.html`, `faq.html`,
  `contact.html`.
- Shared header/footer, search, basket (persists across pages), themed
  delivery-date calendar in the basket.

## Files
- `styles.css` — deep sage + beige/cream, Cormorant Garamond logo.
- `app.js` — catalogue, rendering, search, basket, checkout wiring.
- `config.js` — Shopify connection settings. Fill in store domain + public
  Storefront API token to enable checkout. Never put an Admin API secret here.
- `assets/` + `assets-data.js` — hamper images (preview photography; replace
  with final shots keeping the same filenames, 900×600, then remove the
  preview captions).
- `sitemap.xml`, `robots.txt` — SEO (delighthampers.co.uk base).

## Before taking orders
- Connect Shopify in `config.js` and confirm product handles/prices match.
- Confirm final prices in `app.js`.
- Replace preview photography with final product shots.
- Confirm contact email, phone and address (marked "to be confirmed" on site).
- Point delighthampers.co.uk DNS at the site and update canonical URLs.
