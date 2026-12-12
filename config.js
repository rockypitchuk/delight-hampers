/*
  Delight Hampers — Shopify connection settings
  =============================================
  To connect this front end to Shopify later:
  1. In Shopify admin: Settings → Apps and sales channels → Develop apps
     → create an app (e.g. "Delight Hampers Storefront").
  2. Configure Storefront API access with scopes:
     unauthenticated_read_product_listings, unauthenticated_read_product_inventory,
     unauthenticated_write_checkouts, unauthenticated_read_checkouts
     (or the newer cart scopes your Shopify version offers).
  3. Install the app and copy the Storefront API access token.
     NOTE: the Storefront token is a PUBLIC token, safe in front-end code.
     NEVER put an Admin API token / shared secret here.
  4. Fill in the two values below. Checkout will then create a Shopify
     cart/checkout with gift message + delivery date as cart attributes
     and redirect to Shopify's hosted checkout for payment.
  Until then, checkout shows a graceful "opening soon" message.
*/
window.SHOPIFY_CONFIG = {
  storeDomain: "",          // e.g. "delight-hampers.myshopify.com"
  storefrontAccessToken: "", // public Storefront API token
  apiVersion: "2025-01"
};
