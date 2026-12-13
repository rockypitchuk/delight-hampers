# Delight Hampers — Website

Static customer website, no build step. GitHub Pages-ready.

## Preview locally
```bash
cd frontend
python3 -m http.server 8000
# open http://localhost:8000
```

## Pages
- `index.html` — home: 3-slide hero carousel, USP strip, collection tiles,
  bestsellers (8), occasion tiles, how it works, story, corporate, FAQ
  accordion, SEO copy. Shop-led nav: Shop Hampers / Occasions / Corporate /
  Our Story / Delivery (FAQ + Contact in topbar/footer only).
- `shop.html` — all 10 hampers by tier with occasion filters (static cards).
- `products/<id>.html` — pre-rendered product pages (10): unique
  title/meta/H1, contents, gift message, teddy/candle add-ons, packshot
  strip, related hampers, Product + Breadcrumb JSON-LD. Delivery date is
  chosen in the basket before checkout.
- `collections/<slug>.html` — pre-rendered collection pages (12): 6
  occasions + corporate + entry/core/signature/chocolate/savoury, each with
  unique title/meta/H1/copy, static cards, ItemList/Breadcrumb/FAQ JSON-LD.
- `collection.html?occasion=<slug>` / `product.html?id=<id>` — legacy JS
  shells, still working; no internal links point at them any more.
- `corporate.html`, `about.html`, `delivery-returns.html`, `faq.html`,
  `contact.html`.
- Shared header/footer, search, basket (persists across pages), themed
  delivery-date calendar in the basket.
- Every hamper includes the leaf-bow fridge magnet (Delight Hampers name
  in small lettering beneath the bow) and plantable seed-paper bow tag —
  listed in product contents, homepage/corporate keepsake sections, FAQ.
  `assets/keepsake-preview.jpg` is a design preview (also in
  `assets-data.js` as `keepsake-preview`), replace with final photography.

## Files
- `styles.css` — deep sage + beige/cream, Cormorant Garamond logo.
- `app.js` — catalogue, rendering, search, basket, checkout wiring.
- `config.js` — Shopify connection settings. Fill in store domain + public
  Storefront API token to enable checkout. Never put an Admin API secret here.
- `assets/` + `assets-data.js` — hamper images (preview photography; replace
  with final shots keeping the same filenames, 900×600, then remove the
  preview captions).
- `sitemap.xml`, `robots.txt` — SEO (delighthampers.co.uk base, 29 URLs).
- Every page carries canonical + complete OG/Twitter tags pointing at
  delighthampers.co.uk, AND a pre-launch `noindex, nofollow` meta so the
  github.io preview is not indexed. REMOVE the noindex meta at domain
  launch (comment in each page head). og:image references the future
  `delighthampers.co.uk/assets/...` path and resolves once the domain
  serves `assets/` directly (images are base64-delivered for now).

## Cache-busting
Every page references `styles.css`, `app.js`, `assets-data.js`,
`packshots-data.js` and `config.js` with a version query
(currently `?v=20261213a`) so browsers/GitHub Pages caches cannot serve
stale CSS/JS after a push (a page-URL query does not bust subresources).
Whenever any of those files changes, bump the version on all pages
(incl. `products/` and `collections/`) and `ASSET_V` in
`hidden_files/build_2026_12_12.py`, which regenerates the static pages.

## Before taking orders
- Connect Shopify in `config.js` and confirm product handles/prices match.
- Confirm final prices in `app.js`.
- Replace preview photography with final product shots.
- Confirm contact email, phone and address (marked "to be confirmed" on site).
- Point delighthampers.co.uk DNS at the site, remove the pre-launch
  noindex meta from every page, submit sitemap.xml, and switch Product
  schema availability from PreOrder to InStock.
