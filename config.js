/* Delight Hampers — Shopify headless connection (public Storefront token only;
   never put an Admin/private token here). One-product test: Signature only. */
window.SHOPIFY_CONFIG = {
  storeDomain: "f1hk7z-vs.myshopify.com",
  storefrontAccessToken: "8602c830e140d1c8581d16b05a4e9878",
  apiVersion: "2025-07",
  variantIds: {
    "signature-delight": "gid://shopify/ProductVariant/72742893224074"
  },
  /* Delivery prices are PROVISIONAL (London Hampers benchmark) — edit here
     and in Shopify Settings > Shipping to change. Names must match the
     Shopify shipping rate names exactly. */
  deliveryOptions: [
    { id:"next-working-day", name:"Next Working Day UK", price:7.90, cutoffHour:14 },
    { id:"dated", name:"Dated Delivery", price:7.90 }
  ]
};
