"use strict";
const ADDONS = {
  teddy:  { label: "Add a cream teddy bear", price: 15 },
  candle: { label: "Add a scented candle tin", price: 12 }
};
const HAMPERS = [
 {id:"thank-you",name:"The Thank You",tier:"entry",price:45,occasions:["Thank You","Corporate","Get Well","Mother's Day"],cats:["chocolate"],
  blurb:"A graceful little thank-you that lands beautifully.",
  contents:["Milk chocolate bar with sea salt","Clotted cream shortbread","Clotted cream fudge","Chocolate almonds","Hot chocolate stirring spoon"],addons:[]},
 {id:"birthday",name:"The Birthday",tier:"entry",price:45,occasions:["Birthday"],cats:["chocolate"],
  blurb:"Bright, joyful and ready for their day.",
  contents:["Illustrated chocolate bar","Dark chocolate raspberry biscuits","Caramelised cashews","Caramel sea salt fudge","Cloudy lemonade (non-alcoholic)"],addons:["teddy"]},
 {id:"afternoon-tea",name:"The Afternoon Tea",tier:"core",price:75,occasions:["Mother's Day","Thank You","Get Well"],cats:[],
  blurb:"Everything for a slow afternoon, cake included.",
  contents:["Tea collection, 12 pyramid bags","Clotted cream shortbread","Butter shortbread","Strawberry conserve","Honey selection, mini jars","Clotted cream fudge","Fruit cake"],addons:["candle"]},
 {id:"savoury-table",name:"The Savoury Table",tier:"core",price:75,occasions:["New Home","Corporate","Birthday"],cats:["savoury"],
  blurb:"For the foodie: crackers, chutney, olives and truffle nuts.",
  contents:["Sourdough crackers","Cranberry & raisin toast biscuits","Chutney selection","Marinated olives","Sun-dried tomatoes","Truffle nuts","Hickory smoked almonds"],addons:[]},
 {id:"get-well",name:"The Get Well",tier:"core",price:75,occasions:["Get Well","Thank You","Mother's Day"],cats:["chocolate"],
  blurb:"Comfort in a box — tea, truffles and candlelight.",
  contents:["Tea collection","Hot chocolate","Butter shortbread","Chocolate truffles","Clotted cream fudge","Scented candle tin (sealed separately)"],addons:["teddy"]},
 {id:"new-home",name:"The New Home",tier:"core",price:75,occasions:["New Home","Corporate","Thank You"],cats:["savoury"],
  blurb:"A warm welcome for new keys and new beginnings.",
  contents:["Milk chocolate bar","Bakery biscuits","Tea collection","Strawberry conserve","Sourdough crackers","Cloudy lemonade (non-alcoholic)","Date cake"],addons:["candle"]},
 {id:"chocolate-lover",name:"The Chocolate Lover",tier:"core",price:75,occasions:["Birthday","Valentine's","Thank You","Get Well"],cats:["chocolate"],
  blurb:"Seven ways to say it with chocolate.",
  contents:["Illustrated chocolate bar","Milk chocolate bar","Chocolate truffles","Dark chocolate raspberry biscuits","Chocolate almonds","Caramel sea salt fudge","Hot chocolate stirring spoon"],addons:["teddy"]},
 {id:"signature-delight",name:"The Signature Delight",tier:"signature",price:125,occasions:["Valentine's","Thank You","Birthday","Mother's Day"],cats:["chocolate","savoury"],
  blurb:"Our flagship — the full Delight experience.",
  contents:["Sea salt chocolate bar","Milk chocolate bar","Clotted cream shortbread","Truffle nuts","Chocolate almonds","Chutney selection","Marinated olives","Honey selection","Sloe & rose lemonade (non-alcoholic)","Mixed fruit cake","Scented candle tin"],addons:["teddy"]},
 {id:"celebration",name:"The Celebration",tier:"signature",price:125,occasions:["Valentine's","Birthday","Mother's Day","Thank You"],cats:["chocolate"],
  blurb:"For anniversaries and milestone birthdays.",
  contents:["Illustrated chocolate bar","Chocolate truffles","Dark chocolate raspberry biscuits","Butter shortbread","Caramelised cashews","Sloe & rose lemonade (non-alcoholic)","Cake","Scented candle tin"],addons:["teddy"]},
 {id:"corporate-signature",name:"The Corporate Signature",tier:"signature",price:125,occasions:["Corporate","Thank You","New Home"],cats:["savoury"],
  blurb:"Alcohol-free client gifting, safe for every workplace. Bulk 10+.",
  contents:["Two milk chocolate bars","Tea collection","Sourdough crackers","Cranberry toast biscuits","Chutney selection","Marinated olives","Sun-dried tomatoes","Truffle nuts","Hickory smoked almonds","Honey selection","Fruit cake"],addons:[]}
];
const TIERS = [
 ["entry","Entry","Small gestures, beautifully done."],
 ["core","Core","The heart of the collection."],
 ["signature","Signature","High-end, never discounted."]
];
const OCCASIONS = ["All","Birthday","Thank You","Valentine's","Mother's Day","Corporate","Get Well","New Home"];
const OCC_SLUGS = {"birthday":"Birthday","thank-you":"Thank You","valentines":"Valentine's","mothers-day":"Mother's Day","get-well":"Get Well","new-home":"New Home","corporate":"Corporate"};
const COLLECTIONS = {
 entry:{title:"Entry Hampers",blurb:"Small gestures, beautifully done — the same sage box and gift card, at our most accessible tier."},
 core:{title:"Core Hampers",blurb:"The heart of the collection: afternoon tea, savoury, get well, new home and chocolate."},
 signature:{title:"Signature Hampers",blurb:"Our high-end core. The fullest boxes, the finest contents, never discounted."},
 chocolate:{title:"Chocolate Hampers",blurb:"Bars, truffles, fudge and chocolate biscuits — for the devoted."},
 savoury:{title:"Savoury Hampers",blurb:"Crackers, chutney, olives, sun-dried tomatoes and truffle nuts for the foodie."}
};
const OCC_BLURBS = {
 "Birthday":"Hampers that make their day — add a cream teddy on selected boxes.",
 "Thank You":"Say it properly, with a box worth opening.",
 "Valentine's":"Romance without the wine: chocolate, candlelight and a teddy if you wish.",
 "Mother's Day":"Afternoon tea and our signature box, with your words on the card.",
 "Get Well":"Comfort in a box — tea, truffles and candlelight.",
 "New Home":"A warm welcome for new keys and new beginnings.",
 "Corporate":"Alcohol-free client and team gifting, safe for every workplace."
};
const money = n => "£" + n.toFixed(0);
const $ = s => document.querySelector(s);
const params = new URLSearchParams(location.search);
let activeOccasion = "All";
let basket = [];
try { basket = JSON.parse(localStorage.getItem("dh-basket") || "[]"); } catch(e) { basket = []; }

function escapeHtml(s){ const d=document.createElement("div"); d.textContent=s; return d.innerHTML; }
function saveBasket(){ localStorage.setItem("dh-basket", JSON.stringify(basket)); renderBasket(); }
function card(h){
  return `<article class="card">
    <a href="product.html?id=${h.id}"><img src="${(window.__IMGS&&window.__IMGS[h.id])||("assets/"+h.id+".jpg")}" alt="${h.name} hamper in a sage box on a beige background" loading="lazy" width="900" height="600"></a>
    <div class="card-body">
      <h3 class="card-title"><a href="product.html?id=${h.id}">${h.name}</a></h3>
      <p class="occ">${h.occasions.join(" · ")}</p>
      <p>${h.blurb}</p>
      <p class="price">${money(h.price)} <small>indicative — TBC</small></p>
      <a class="btn" href="product.html?id=${h.id}">View &amp; personalise</a>
    </div></article>`;
}

/* Home */
if ($("#featuredGrid")) {
  const featured = ["signature-delight","afternoon-tea","chocolate-lover","celebration"]
    .map(id => HAMPERS.find(h => h.id === id));
  $("#featuredGrid").innerHTML = featured.map(card).join("");
}
/* Corporate */
if ($("#corporateGrid")) {
  $("#corporateGrid").innerHTML = HAMPERS.filter(h => h.occasions.includes("Corporate")).map(card).join("");
}
/* Shop */
function renderFilters(){
  if (!$("#occasionFilters")) return;
  $("#occasionFilters").innerHTML = OCCASIONS.map(o =>
    `<button class="chip" data-occ="${o}" aria-pressed="${o===activeOccasion}">${o}</button>`).join("");
  document.querySelectorAll("[data-occ]").forEach(b => b.onclick = () => {
    activeOccasion = b.dataset.occ; renderFilters(); renderHampers();
  });
}
function renderHampers(){
  if (!$("#tierSections")) return;
  const visible = HAMPERS.filter(h => activeOccasion==="All" || h.occasions.includes(activeOccasion));
  $("#tierSections").innerHTML = TIERS.map(([key,title,sub]) => {
    const items = visible.filter(h => h.tier===key);
    if(!items.length) return "";
    return `<div class="tier"><h2 class="tier-title">${title}</h2><p class="tier-sub">${sub}</p>
      <div class="grid">${items.map(card).join("")}</div></div>`;
  }).join("");
  $("#noResults").hidden = visible.length > 0;
}
renderFilters(); renderHampers();

/* Collection page */
if ($("#collectionGrid")) {
  const occSlug = params.get("occasion"), colSlug = params.get("collection");
  let items = [], title = "Hampers", blurb = "", eyebrow = "Collection";
  if (occSlug && OCC_SLUGS[occSlug]) {
    const occ = OCC_SLUGS[occSlug];
    items = HAMPERS.filter(h => h.occasions.includes(occ));
    title = occ + " Hampers"; blurb = OCC_BLURBS[occ] || ""; eyebrow = "Shop by occasion";
  } else if (colSlug && COLLECTIONS[colSlug]) {
    const c = COLLECTIONS[colSlug];
    items = HAMPERS.filter(h => h.tier === colSlug || h.cats.includes(colSlug));
    title = c.title; blurb = c.blurb;
  } else {
    items = HAMPERS; title = "All Hampers"; blurb = "The whole collection.";
  }
  document.title = title + " — Delight Hampers";
  $("#collectionTitle").textContent = title;
  $("#collectionBlurb").textContent = blurb;
  $("#collectionEyebrow").textContent = eyebrow;
  $("#collectionGrid").innerHTML = items.map(card).join("");
  $("#collectionEmpty").hidden = items.length > 0;
}

/* Product page */
function minDate(){
  const d = new Date(); d.setDate(d.getDate()+2);
  return d.toISOString().slice(0,10);
}
if ($("#productDetail")) {
  const h = HAMPERS.find(x => x.id === params.get("id")) || HAMPERS[0];
  document.title = h.name + " — Delight Hampers";
  if ($("#crumbName")) $("#crumbName").textContent = h.name;
  $("#productDetail").innerHTML = `
   <div class="p-grid">
    <div>
      <img src="${(window.__IMGS&&window.__IMGS[h.id])||("assets/"+h.id+".jpg")}" alt="${h.name} hamper in a sage box on a beige background" width="900" height="600">
      <p class="note">Concept photography — final product shots coming soon.</p>
    </div>
    <div>
      <p class="eyebrow">${h.tier} · ${h.occasions.join(" · ")}</p>
      <h1 id="pTitle">${h.name}</h1>
      <p>${h.blurb}</p>
      <p class="price">${money(h.price)} <small>indicative — TBC</small></p>
      <h2>Inside the box</h2>
      <ul class="contents">${h.contents.map(c=>`<li>${c}</li>`).join("")}</ul>
      <p class="note">Sage presentation box, cream tissue and gift card included. Alcohol-free. UK delivery. Several contents may contain nuts — full allergen details published before launch.</p>
      ${h.addons.map(a=>`<label class="addon"><input type="checkbox" data-addon="${a}">
        <span>${ADDONS[a].label} — ${money(ADDONS[a].price)} <small>(indicative)</small></span></label>`).join("")}
      <label for="giftMsg">Gift message (free, on the card inside)</label>
      <textarea id="giftMsg" rows="3" maxlength="300" placeholder="Write your message…"></textarea>
      <label for="delDate">Delivery date</label>
      <input type="date" id="delDate" min="${minDate()}">
      <p style="margin-top:1rem"><button class="btn primary wide" id="addBtn">Add to basket</button></p>
      <p class="note"><a href="delivery-returns.html">Delivery &amp; returns</a> · <a href="faq.html">FAQ</a></p>
    </div>
   </div>`;
  const ld = document.createElement("script");
  ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({"@context":"https://schema.org","@type":"Product",
    name:h.name, description:h.blurb, image:`${(window.__IMGS&&window.__IMGS[h.id])||("assets/"+h.id+".jpg")}`,
    offers:{"@type":"Offer",priceCurrency:"GBP",price:String(h.price),
      availability:"https://schema.org/PreOrder"}});
  document.head.appendChild(ld);
  $("#addBtn").onclick = () => {
    const addons = [...document.querySelectorAll("[data-addon]:checked")].map(i=>i.dataset.addon);
    basket.push({ id:h.id, name:h.name, price:h.price, addons,
      giftMessage: $("#giftMsg").value.trim(),
      deliveryDate: $("#delDate").value || "" });
    saveBasket(); openBasket();
  };
  if ($("#relatedGrid")) {
    const related = HAMPERS.filter(x => x.id !== h.id &&
      (x.tier === h.tier || x.occasions.some(o => h.occasions.includes(o)))).slice(0,3);
    $("#relatedGrid").innerHTML = related.map(card).join("");
  }
}

/* Header: mobile menu + dropdowns */
const menuBtn = $("#menuBtn"), mobileNav = $("#mobileNav");
if (menuBtn && mobileNav) {
  menuBtn.onclick = () => {
    const open = mobileNav.hidden;
    mobileNav.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuBtn.classList.toggle("open", open);
  };
}
document.querySelectorAll("details.drop").forEach(d => {
  d.addEventListener("toggle", () => {
    if (d.open) document.querySelectorAll("details.drop").forEach(o => { if (o !== d) o.open = false; });
  });
});
document.addEventListener("click", e => {
  if (!e.target.closest("details.drop"))
    document.querySelectorAll("details.drop[open]").forEach(o => o.open = false);
});

/* Search */
const searchOverlay = $("#searchOverlay");
function renderSearch(q){
  const box = $("#searchResults"); if (!box) return;
  q = (q || "").trim().toLowerCase();
  const hits = q ? HAMPERS.filter(h =>
    (h.name + " " + h.blurb + " " + h.occasions.join(" ") + " " + h.contents.join(" "))
      .toLowerCase().includes(q)) : HAMPERS;
  box.innerHTML = hits.length
    ? hits.map(h => `<a class="search-hit" href="product.html?id=${h.id}">
        <img src="${(window.__IMGS&&window.__IMGS[h.id])||("assets/"+h.id+".jpg")}" alt="" width="72" height="48">
        <span><strong>${h.name}</strong><br><small>${h.occasions.join(" · ")} — ${money(h.price)} indicative</small></span></a>`).join("")
    : `<p class="note">No hampers match “${escapeHtml(q)}” yet. <a href="shop.html">Browse all</a>.</p>`;
}
if ($("#searchBtn") && searchOverlay) {
  $("#searchBtn").onclick = () => { searchOverlay.hidden = false; renderSearch(""); $("#searchInput").focus(); };
  document.querySelector("[data-close-search]").onclick = () => searchOverlay.hidden = true;
  searchOverlay.addEventListener("click", e => { if (e.target === searchOverlay) searchOverlay.hidden = true; });
  $("#searchInput").addEventListener("input", e => renderSearch(e.target.value));
}

/* Basket */
function lineTotal(item){
  return item.price + item.addons.reduce((s,a)=>s+ADDONS[a].price,0);
}
function renderBasket(){
  if (!$("#basketCount")) return;
  $("#basketCount").textContent = basket.length;
  $("#basketEmpty").hidden = basket.length > 0;
  $("#basketItems").innerHTML = basket.map((item,i)=>`
    <div class="basket-item">
      <h4>${item.name} — ${money(lineTotal(item))}</h4>
      ${item.addons.map(a=>`<p class="meta">+ ${ADDONS[a].label.replace("Add a ","")} (${money(ADDONS[a].price)})</p>`).join("")}
      <p class="meta">Gift message: ${item.giftMessage ? "“"+escapeHtml(item.giftMessage)+"”" : "— none —"}</p>
      <p class="meta">Delivery date: ${item.deliveryDate || "— choose at checkout —"}</p>
      <button class="remove" data-remove="${i}">Remove</button>
    </div>`).join("");
  $("#basketTotal").textContent = money(basket.reduce((s,i)=>s+lineTotal(i),0));
  document.querySelectorAll("[data-remove]").forEach(b => b.onclick = () => {
    basket.splice(+b.dataset.remove,1); saveBasket();
  });
}
function openBasket(){ $("#basketOverlay").hidden = false; $("#checkoutMsg").textContent=""; }
if ($("#basketBtn")) {
  $("#basketBtn").onclick = openBasket;
  document.querySelector("[data-close-basket]").onclick = () => $("#basketOverlay").hidden = true;
  $("#basketOverlay").addEventListener("click", e => {
    if (e.target.id === "basketOverlay") e.target.hidden = true;
  });
}
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    if ($("#basketOverlay")) $("#basketOverlay").hidden = true;
    if (searchOverlay) searchOverlay.hidden = true;
    if (mobileNav && !mobileNav.hidden) menuBtn.click();
  }
});
if ($("#checkoutBtn")) $("#checkoutBtn").onclick = async () => {
  const msg = $("#checkoutMsg");
  if (!basket.length) { msg.textContent = "Your basket is empty — add a hamper first."; return; }
  const cfg = window.SHOPIFY_CONFIG || {};
  if (!cfg.storeDomain || !cfg.storefrontAccessToken) {
    msg.textContent = "Shopify not connected yet — this prototype keeps your basket, gift messages and delivery dates ready. Add the store domain and Storefront API token in config.js to enable checkout.";
    return;
  }
  msg.textContent = "Connecting to Shopify checkout…";
  try {
    /* Future wiring: create a Shopify cart via Storefront API with line items
       matched by product handle, gift message + delivery date as cart attributes,
       then redirect to cart.checkoutUrl. Product handles must match hamper ids. */
    const res = await fetch(`https://${cfg.storeDomain}/api/${cfg.apiVersion}/graphql.json`, {
      method:"POST",
      headers:{"Content-Type":"application/json","X-Shopify-Storefront-Access-Token":cfg.storefrontAccessToken},
      body: JSON.stringify({query:"{ shop { name } }"})
    });
    if (!res.ok) throw new Error("Shopify responded " + res.status);
    msg.textContent = "Shopify connection verified. Cart creation wiring is the next build step.";
  } catch (err) {
    msg.textContent = "Could not reach Shopify (" + err.message + "). Your basket is saved.";
  }
};
if ($("#contactForm")) $("#contactForm").onsubmit = e => {
  e.preventDefault();
  $("#contactMsg").textContent = "Thank you — message noted. (Prototype: contact form connects at launch; details TBC.)";
  e.target.reset();
};
renderBasket();
