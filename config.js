/* Delight Hampers — Shopify headless connection (public Storefront token only;
   never put an Admin/private token here). All ten hampers connected. */
window.SHOPIFY_CONFIG = {
  storeDomain: "f1hk7z-vs.myshopify.com",
  storefrontAccessToken: "8602c830e140d1c8581d16b05a4e9878",
  apiVersion: "2025-07",
  variantIds: {
    "thank-you": "gid://shopify/ProductVariant/72746052583562",
    "birthday": "gid://shopify/ProductVariant/72746053107850",
    "afternoon-tea": "gid://shopify/ProductVariant/72746056515722",
    "savoury-table": "gid://shopify/ProductVariant/72746056712330",
    "get-well": "gid://shopify/ProductVariant/72746057007242",
    "new-home": "gid://shopify/ProductVariant/72746057138314",
    "chocolate-lover": "gid://shopify/ProductVariant/72746057269386",
    "signature-delight": "gid://shopify/ProductVariant/72742893224074",
    "celebration": "gid://shopify/ProductVariant/72746058481802",
    "corporate-signature": "gid://shopify/ProductVariant/72746059661450"
  },
  /* Delivery prices are PROVISIONAL (London Hampers benchmark) — edit here
     and in Shopify Settings > Shipping to change. Cut-off hour and free
     threshold are also in Shopify Settings > Custom data > Shop
     (custom.delivery_cutoff_hour / custom.free_delivery_threshold);
     the site reads those live when set. Names must match the
     Shopify shipping rate names exactly. */
  freeDeliveryThreshold: 100,
  deliveryOptions: [
    { id:"next-working-day", name:"Next Working Day UK", price:7.90, cutoffHour:14 },
    { id:"dated", name:"Dated Delivery", price:7.90 }
  ]
};
