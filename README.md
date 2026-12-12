# Delight Hampers — Front-End Prototype (whole site)

Static, no build step. GitHub Pages-ready: push this folder to a repo and enable
Pages (or serve as-is from Azure Static Web Apps later). Multi-file site — preview
via GitHub Pages or a local server, not by opening a single file (CSS/JS/images
are separate files; preview-single.html is the old one-page snapshot, superseded).

## Preview locally
```bash
cd frontend
python3 -m http.server 8000
# open http://localhost:8000
```

## Pages
- `index.html` — home: hero, shop-by-occasion tiles, featured hampers, corporate teaser, promise.
- `shop.html` — all 10 hampers by tier with occasion filters.
- `collection.html?occasion=<slug>` — Birthday, Thank You, Valentine's, Mother's Day,
  Get Well, New Home, Corporate. `?collection=<slug>` — Entry, Core, Signature,
  Chocolate, Savoury.
- `product.html?id=<hamper-id>` — contents, gift message, delivery date, teddy/candle
  add-ons, related hampers, Product JSON-LD.
- `corporate.html`, `about.html`, `delivery-returns.html`, `faq.html`, `contact.html`.
- Shared sticky header (luxury serif logo, occasion/collection dropdowns, search,
  basket), working mobile hamburger menu, full footer with category/info links.
  Contact details are placeholders marked TBC.

## Files
- `styles.css` — quiet-luxury sage + beige/cream, Cormorant Garamond logo wordmark
  (Google Fonts with Georgia/serif fallbacks), mobile-first, accessible.
- `app.js` — catalogue data, page rendering, search, basket (localStorage, persists
  across pages with gift message + delivery date), checkout wiring.
- `config.js` — **Shopify connection placeholders** with step-by-step instructions.
  Fill in store domain + public Storefront API token to enable checkout.
  Never put an Admin API secret here.
- `assets/` — concept images (AI mocks, labelled as such on site; replace with
  photographer shots before launch).
- `llms.txt`, `agents.md`, `openapi.yaml` — agent-readable catalogue, page list,
  and the planned consumer agent API spec (marked planned; Azure base URL
  placeholder in config.js). `sitemap.xml`, `robots.txt` included
  (delighthampers.co.uk base URL placeholder).

## Notes
- Prices indicative (entry £45 / core £75 / signature £125, teddy £15, candle £12) — TBC.
- No organic claims anywhere (certificate rule). Positioning: quality products + experience, for every occasion.
- Checkout currently verifies the Shopify connection; cart creation with gift
  message + delivery date as cart attributes is the next wiring step once the
  store exists and product handles match hamper ids.
- Not deployed, not pushed — prototype only.

## Swapping in real photography (trivial by design)
Replace files in `assets/` keeping the exact filenames — one per hamper id:
`thank-you.jpg`, `birthday.jpg`, `afternoon-tea.jpg`, `savoury-table.jpg`,
`get-well.jpg`, `new-home.jpg`, `chocolate-lover.jpg`, `signature-delight.jpg`,
`celebration.jpg`, `corporate-signature.jpg`. Recommended 900×600 (3:2) JPEG.
No code changes needed; then remove the "Concept photography" captions.
## Launch swap-in checklist
Real photos (above) · final prices in app.js HAMPERS + JSON-LD · Shopify store
domain + Storefront token in config.js · contact details (footer/contact page,
marked TBC) · canonical/OG absolute URLs + sitemap base once .co.uk DNS is live ·
agent API deployment on Azure per openapi.yaml.
