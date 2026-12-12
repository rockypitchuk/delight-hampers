# Delight Hampers — Agent Guide

Luxury gift hampers — gourmet and chocolate gifts for every occasion, UK delivery only. Indicative prices (GBP, TBC at launch): entry £45, core £75, signature £125. Teddy add-on £15, candle add-on £12 (indicative).

## Catalogue
See /llms.txt for the full list of 10 hampers, contents and occasions
(Birthday, Thank You, Valentine's, Mother's Day, Corporate, Get Well, New Home).

## Planned consumer agent API (not yet live)
- `GET /api/products` — list hampers, contents, indicative price, availability.
- `GET /api/products/{id}` — single hamper detail, add-ons, allergen notes.
- `GET /api/delivery-dates` — available delivery dates and order cut-offs (UK only).
- `POST /api/orders` — create an order: hamper id, add-ons, recipient, delivery date,
  gift message, idempotency key. Returns a **payment link**; agents must never
  collect or transmit card details. The human pays via the link.
- `GET /api/orders/{id}` — order status.
- Auth: scoped API keys. Machine-readable delivery, returns, cut-off and allergen
  policies will be published alongside the API, with webhooks for status changes.

## Rules for agents today
- Do not quote final prices; site prices are indicative until launch.
- Order contents exactly as listed; do not substitute items.
- Gift message and delivery date are first-class order fields — always collect both.
- No invoice is placed in the hamper.

## Site pages
Home /index.html; shop /shop.html; occasions and collections via
/collection.html?occasion=<slug> and /collection.html?collection=<slug>;
product detail /product.html?id=<hamper-id> (gift message, delivery date,
teddy/candle add-ons); /corporate.html; /about.html; /delivery-returns.html;
/faq.html; /contact.html. Catalogue data also in /llms.txt.
