"use strict";
// Dev/preview hosts must never be indexed; production stays indexable.
if(!["delighthampers.com","www.delighthampers.com"].includes(location.hostname)){
  const m=document.createElement("meta");m.name="robots";m.content="noindex, nofollow";document.head.appendChild(m);
}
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
  contents:["Illustrated chocolate bar","Dark chocolate raspberry biscuits","Caramelised cashews","Caramel sea salt fudge","Cloudy lemonade"],addons:["teddy"]},
 {id:"afternoon-tea",name:"The Cosy Afternoon",tier:"core",price:75,occasions:["Mother's Day","Thank You","Get Well"],cats:[],
  blurb:"Biscuits, fudge, chocolate and preserves for a slow afternoon.",
  contents:["Gnaw milk chocolate bar","Grandma Wild's butter shortbread biscuits","Buttermilk crumbly fudge","Anna's ginger thins","Cambrook salted mixed nuts","Cambrook caramelised cashews","Strawberry jam","Orange marmalade"],addons:["candle"]},
 {id:"savoury-table",name:"The Savoury Table",tier:"core",price:75,occasions:["New Home","Corporate","Birthday"],cats:["savoury"],
  blurb:"For the foodie: crackers, chutney, olives and truffle nuts.",
  contents:["Sourdough crackers","Cranberry & raisin toast biscuits","Chutney selection","Marinated olives","Sun-dried tomatoes","Truffle nuts","Hickory smoked almonds"],addons:[]},
 {id:"get-well",name:"The Get Well",tier:"core",price:75,occasions:["Get Well","Thank You","Mother's Day"],cats:["chocolate"],
  blurb:"Comfort in a box — tea, truffles and candlelight.",
  contents:["Tea collection","Hot chocolate","Butter shortbread","Chocolate truffles","Clotted cream fudge","Scented candle tin (sealed separately)"],addons:["teddy"]},
 {id:"new-home",name:"The New Home",tier:"core",price:75,occasions:["New Home","Corporate","Thank You"],cats:["savoury"],
  blurb:"A warm welcome for new keys and new beginnings.",
  contents:["Milk chocolate bar","Bakery biscuits","Tea collection","Strawberry conserve","Sourdough crackers","Cloudy lemonade","Date cake"],addons:["candle"]},
 {id:"chocolate-lover",name:"The Chocolate Lover",tier:"core",price:75,occasions:["Birthday","Valentine's","Thank You","Get Well"],cats:["chocolate"],
  blurb:"Seven ways to say it with chocolate.",
  contents:["Illustrated chocolate bar","Milk chocolate bar","Chocolate truffles","Dark chocolate raspberry biscuits","Chocolate almonds","Caramel sea salt fudge","Hot chocolate stirring spoon"],addons:["teddy"]},
 {id:"signature-delight",name:"The Signature Delight",tier:"signature",price:125,occasions:["Valentine's","Thank You","Birthday","Mother's Day"],cats:["chocolate","savoury"],
  blurb:"Our flagship — the full Delight experience.",
  contents:["Sea salt chocolate bar","Milk chocolate bar","Clotted cream shortbread","Truffle nuts","Chocolate almonds","Chutney selection","Marinated olives","Honey selection","Sloe & rose lemonade","Mixed fruit cake","Scented candle tin"],addons:["teddy"]},
 {id:"celebration",name:"The Celebration",tier:"signature",price:125,occasions:["Valentine's","Birthday","Mother's Day","Thank You"],cats:["chocolate"],
  blurb:"For anniversaries and milestone birthdays.",
  contents:["Illustrated chocolate bar","Chocolate truffles","Dark chocolate raspberry biscuits","Butter shortbread","Caramelised cashews","Sloe & rose lemonade","Cake","Scented candle tin"],addons:["teddy"]},
 {id:"corporate-signature",name:"The Corporate Signature",tier:"signature",price:125,occasions:["Corporate","Thank You","New Home"],cats:["savoury"],
  blurb:"Quality gourmet gifts for clients and teams, for every occasion. Bulk 10+.",
  contents:["Two milk chocolate bars","Tea collection","Sourdough crackers","Cranberry toast biscuits","Chutney selection","Marinated olives","Sun-dried tomatoes","Truffle nuts","Hickory smoked almonds","Honey selection","Fruit cake"],addons:[]}
];
HAMPERS.forEach(h=>{ if(["signature-delight","corporate-signature","savoury-table","afternoon-tea","new-home","chocolate-lover"].includes(h.id)) h.cats.push("gourmet"); if(h.addons.includes("teddy")) h.cats.push("teddy-bear"); h.cats.push("non-alcoholic"); });
const TIERS = [
 ["entry","Little Luxuries","Small gestures, beautifully done."],
 ["core","Luxury Collection","The heart of the collection."],
 ["signature","Signature","High-end."]
];
const OCCASIONS = ["All","Birthday","Thank You","Valentine's","Mother's Day","Corporate","Get Well","New Home"];
const OCC_SLUGS = {"birthday":"Birthday","thank-you":"Thank You","valentines":"Valentine's","mothers-day":"Mother's Day","get-well":"Get Well","new-home":"New Home","corporate":"Corporate"};
const COLLECTIONS = {
 entry:{title:"Little Luxuries Hampers",blurb:"Small gestures, beautifully done — the same sage box and gift card, at our most accessible tier."},
 core:{title:"Luxury Collection Hampers",blurb:"The heart of the collection: cosy afternoon, savoury, get well, new home and chocolate."},
 signature:{title:"Signature Hampers",blurb:"Our high-end collection. The fullest boxes, the finest contents."},
 chocolate:{title:"Chocolate Hampers",blurb:"Bars, truffles, fudge and chocolate biscuits — for the devoted."},
 savoury:{title:"Savoury Hampers",blurb:"Crackers, chutney, olives, sun-dried tomatoes and truffle nuts for the foodie."},
 gourmet:{title:"Gourmet Hampers",blurb:"Quality food and chocolate, beautifully boxed."},
 "teddy-bear":{title:"Teddy Bear Hampers",blurb:"Hampers for birthdays and little celebrations."},
 "non-alcoholic":{title:"Non-Alcoholic Hampers",blurb:"Every hamper is non-alcoholic — food, chocolate, lemonade, tea and hot chocolate."}
};
const OCC_BLURBS = {
 "Birthday":"Hampers that make their day.",
 "Thank You":"Say it properly, with a box worth opening.",
 "Valentine's":"Romance without the wine: chocolate and candlelight.",
 "Mother's Day":"A cosy afternoon and our signature box, with your words on the card.",
 "Get Well":"Comfort in a box — tea, truffles and candlelight.",
 "New Home":"A warm welcome for new keys and new beginnings.",
 "Corporate":"Quality gourmet and chocolate gifts for clients and teams."
};
const money = n => "£" + (Number.isInteger(n) ? n.toFixed(0) : n.toFixed(2));
const $ = s => document.querySelector(s);
const params = new URLSearchParams(location.search);
/* Static pages live one level down (products/, collections/); root pages
   (incl. legacy product.html/collection.html) use no prefix. */
const BASE = /\/(products|collections)\//.test(location.pathname) ? "../" : "";
let activeOccasion = "All";
const BUDGETS=[["all","All budgets",()=>true],["under-50","Under £50",p=>p<50],["50-80","£50–£80",p=>p>=50&&p<=80],["80-100","£80–£100",p=>p>80&&p<=100],["100-plus","£100+",p=>p>100]];
let activeBudget = BUDGETS.some(b=>b[0]===params.get("budget")) ? params.get("budget") : "all";
let basket = [];
try { basket = JSON.parse(localStorage.getItem("dh-basket") || "[]"); } catch(e) { basket = []; }
/* Delivery date lives at checkout (basket), not per product. Migrate any
   date saved by the old per-product field, then drop it from items. */
let deliveryDate = localStorage.getItem("dh-delivery-date") || "";
if (!deliveryDate) {
  const legacy = basket.find(i => i.deliveryDate);
  if (legacy) deliveryDate = legacy.deliveryDate;
}
basket.forEach(i => delete i.deliveryDate);

function escapeHtml(s){ const d=document.createElement("div"); d.textContent=s; return d.innerHTML; }
function saveBasket(){ localStorage.setItem("dh-basket", JSON.stringify(basket)); renderBasket(); }
function card(h){
  return `<article class="card">
    <a href="${BASE}products/${h.id}.html"><img src="${(window.__IMGS&&window.__IMGS[h.id])||(BASE+"assets/"+h.id+".jpg")}" alt="${h.name} hamper in a sage box on a beige background" loading="lazy" width="900" height="600"></a>
    <div class="card-body">
      <h3 class="card-title"><a href="${BASE}products/${h.id}.html">${h.name} Hamper</a></h3>
      <p class="occ">${h.occasions.join(" · ")}</p>
      <p class="card-blurb">${h.blurb}</p>
      <p class="price">${money(h.price)}</p>
      <button type="button" class="btn primary card-add" data-add="${h.id}" aria-label="Add ${h.name} hamper to basket">Add to basket</button>
    </div></article>`;
}

/* Home */
if ($("#featuredGrid") && !$("#featuredGrid").dataset.static) {
  const featured = ["signature-delight","afternoon-tea","chocolate-lover","celebration"]
    .map(id => HAMPERS.find(h => h.id === id));
  $("#featuredGrid").innerHTML = featured.map(card).join("");
}
/* Corporate */
if ($("#corporateGrid") && !$("#corporateGrid").dataset.static) {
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
  if ($("#budgetFilters")) {
    $("#budgetFilters").innerHTML = BUDGETS.map(([k,label]) =>
      `<button class="chip" data-budget="${k}" aria-pressed="${k===activeBudget}">${label}</button>`).join("");
    document.querySelectorAll("[data-budget]").forEach(b => b.onclick = () => {
      activeBudget = b.dataset.budget; renderFilters(); renderHampers();
    });
  }
}
function renderHampers(){
  if (!$("#tierSections")) return;
  const budgetFn = (BUDGETS.find(b=>b[0]===activeBudget)||BUDGETS[0])[2];
  const visible = HAMPERS.filter(h => (activeOccasion==="All" || h.occasions.includes(activeOccasion)) && budgetFn(h.price));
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
if ($("#collectionGrid") && !$("#collectionGrid").dataset.static) {
  const occSlug = params.get("occasion"), colSlug = params.get("collection");
  let items = [], title = "Hampers", blurb = "", eyebrow = "Collection";
  if (occSlug && OCC_SLUGS[occSlug]) {
    const occ = OCC_SLUGS[occSlug];
    items = HAMPERS.filter(h => h.occasions.includes(occ));
    title = (occ === "Get Well" ? "Get Well Soon" : occ) + " Hampers"; blurb = OCC_BLURBS[occ] || ""; eyebrow = "Shop by occasion";
  } else if (colSlug && COLLECTIONS[colSlug]) {
    const c = COLLECTIONS[colSlug];
    items = HAMPERS.filter(h => h.tier === colSlug || h.cats.includes(colSlug));
    title = c.title; blurb = c.blurb;
  } else {
    items = HAMPERS; title = "All Hampers"; blurb = "The whole collection.";
  }
  document.title = title + " UK | Luxury Gift Hampers | Delight Hampers";
  $("#collectionTitle").textContent = title;
  $("#collectionBlurb").textContent = blurb;
  $("#collectionEyebrow").textContent = eyebrow;
  $("#collectionGrid").innerHTML = items.map(card).join("");
  $("#collectionEmpty").hidden = items.length > 0;
}

/* Product page */
/* Delivery-date rules: earliest +2 days, no Sundays, up to 90 days ahead. */
function startOfDay(d){ const x=new Date(d); x.setHours(0,0,0,0); return x; }
function minDeliveryDate(){ const d=startOfDay(new Date()); d.setDate(d.getDate()+2); return d; }
function maxDeliveryDate(){ const d=startOfDay(new Date()); d.setDate(d.getDate()+90); return d; }
function isoDate(d){ return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
function parseIso(s){ const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||""); return m ? new Date(+m[1],+m[2]-1,+m[3]) : null; }
function isDeliverable(d){ return d && d>=minDeliveryDate() && d<=maxDeliveryDate() && d.getDay()!==0 && d.getDay()!==6; }
function prettyDate(s){ const d=parseIso(s); return d ? d.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"}) : ""; }
if (deliveryDate && !isDeliverable(parseIso(deliveryDate))) deliveryDate = "";
if ($("#productDetail")) {
  const detailEl = $("#productDetail");
  const h = HAMPERS.find(x => x.id === (detailEl.dataset.productId || params.get("id"))) || HAMPERS[0];
  if (!detailEl.dataset.static) document.title = h.name + " Hamper — " + money(h.price) + " | Delight Hampers";
  if ($("#crumbName")) $("#crumbName").textContent = h.name;
  if (!detailEl.dataset.static) {
  $("#productDetail").innerHTML = `
   <div class="p-grid">
    <div>
      <img class="p-hero${h.id==="afternoon-tea"?" is-portrait":""}" src="${(window.__IMGS&&window.__IMGS[h.id])||(BASE+"assets/"+h.id+".jpg")}" alt="${h.name} hamper in a sage box on a beige background" width="${h.id==="afternoon-tea"?800:900}" height="${h.id==="afternoon-tea"?1000:600}">
      ${h.id==="afternoon-tea"?`<div class="p-gallery" role="group" aria-label="Hamper photos"><button type="button" class="p-thumb is-active" data-gallery="afternoon-tea" aria-label="View hamper photo"><img src="${window.__IMGS["afternoon-tea"]}" alt=""></button><button type="button" class="p-thumb" data-gallery="afternoon-tea-lifestyle" aria-label="View lifestyle photo"><img src="${window.__IMGS["afternoon-tea-lifestyle"]}" alt=""></button></div>`:""}
      
    </div>
    <div>
      <p class="eyebrow">${({entry:"Little Luxuries",core:"Luxury Collection",signature:"Signature"})[h.tier]} · ${h.occasions.join(" · ")}</p>
      <h1 id="pTitle">${h.name} Hamper</h1>
      <p class="p-lede">${h.blurb}</p>
      <p class="price">${money(h.price)}</p>
            <p class="note">You'll add your gift message and choose your delivery date in your basket.</p>
      <p class="form-actions"><button class="btn primary wide" id="addBtn">Add to basket</button></p>
      <div class="p-accordion">
        <details class="p-acc" open>
          <summary><h2>Inside the box</h2><span class="p-acc-meta">${h.contents.length} items</span></summary>
          <div class="p-acc-body">
            <ul class="contents">${h.contents.map(c=>`<li>${c}</li>`).join("")}</ul>
            ${(window.__PACKSHOTS&&window.__PACKSHOTS[h.id]&&window.__PACKSHOTS[h.id].length)?`
            <div class="pack-strip" role="list" aria-label="Products inside this hamper">
              ${window.__PACKSHOTS[h.id].map(p=>`<figure class="pack-item" role="listitem">
                <img src="${p.img}" alt="${p.name}" loading="lazy" width="120" height="150">
                <figcaption>${p.name}</figcaption></figure>`).join("")}
            </div>`:""}
            <p class="note">Sage presentation box, cream tissue, gift card included. Several contents may contain nuts. Ingredient and allergen information for each item is shown on its packaging — if the recipient has an allergy, please <a href="mailto:hello@delighthampers.com">contact us</a> before ordering and we will confirm the details for this hamper.</p>
          </div>
        </details>
        <details class="p-acc">
          <summary><h2>Description</h2></summary>
          <div class="p-acc-body">
            <p>${h.blurb} A luxury gift hamper in our sage presentation box with cream tissue and a gift card carrying your words — quality products, beautifully presented, for ${h.occasions.map(o=>o.toLowerCase()).join(", ")}.</p>
          </div>
        </details>
        <details class="p-acc">
          <summary><h2>Delivery information</h2></summary>
          <div class="p-acc-body">
            <p>UK delivery only, on the date you choose in your basket — delivery charges are shown before you pay, and there is weekday delivery only — no Saturday or Sunday delivery. Each hamper arrives in our sage presentation box with cream tissue, protected inside a transit carton, with no invoice or pricing in the box.</p>
            <p class="note"><a href="${BASE}delivery-returns.html">Hamper delivery &amp; returns</a> · <a href="${BASE}faq.html">FAQ</a></p>
          </div>
        </details>
        <details class="p-acc">
          <summary><h2>Gift card</h2></summary>
          <div class="p-acc-body">
            <p>Your gift message travels free on the card inside the box — printed on a gift card in the hamper, with no invoice or prices in the box.</p>
          </div>
        </details>
      </div>
    </div>
   </div>`;
  const ld = document.createElement("script");
  ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({"@context":"https://schema.org","@type":"Product",
    name:h.name+" Hamper", description:h.blurb, sku:h.id,
    brand:{"@type":"Brand",name:"Delight Hampers"},
    image:"https://delighthampers.com/assets/"+h.id+".jpg",
    url:"https://delighthampers.com/products/"+h.id+".html",
    offers:{"@type":"Offer",url:"https://delighthampers.com/products/"+h.id+".html",
      priceCurrency:"GBP",price:String(h.price),
      availability:"https://schema.org/PreOrder",
      seller:{"@type":"Organization",name:"Delight Hampers"}}});
  document.head.appendChild(ld);
  } else if (window.__PACKSHOTS && window.__PACKSHOTS[h.id] && window.__PACKSHOTS[h.id].length && $("#packStrip")) {
    /* Static product page: content is pre-rendered; only the packshot
       strip is filled from packshots-data.js (product pages only). */
    $("#packStrip").innerHTML = `
      <div class="pack-strip" role="list" aria-label="Products inside this hamper">
        ${window.__PACKSHOTS[h.id].map(p=>`<figure class="pack-item" role="listitem">
          <img src="${p.img}" alt="${p.name}" loading="lazy" width="120" height="150">
          <figcaption>${p.name}</figcaption></figure>`).join("")}
      </div>`;
  }
  document.querySelectorAll("[data-gallery] img").forEach(img=>{const k=img.closest("[data-gallery]").dataset.gallery; if(window.__IMGS&&window.__IMGS[k])img.src=window.__IMGS[k];}); document.querySelectorAll("[data-gallery]").forEach(btn=>{btn.onclick=()=>{const hero=$(".p-hero"); if(hero&&window.__IMGS&&window.__IMGS[btn.dataset.gallery])hero.src=window.__IMGS[btn.dataset.gallery]; hero.classList.toggle("is-portrait",btn.dataset.gallery==="afternoon-tea"); document.querySelectorAll("[data-gallery]").forEach(b=>b.classList.toggle("is-active",b===btn));};});
  $("#addBtn").onclick = () => {
    const addons = [...document.querySelectorAll("[data-addon]:checked")].map(i=>i.dataset.addon);
    basket.push({ id:h.id, name:h.name, price:h.price, addons, recipient: recipients[0].id });
    trackEvent("add_to_cart",h); saveBasket(); openBasket();
  };
  if ($("#relatedGrid") && !$("#relatedGrid").dataset.static) {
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
  const count = $("#searchCount");
  if (count) count.textContent = q ? hits.length + (hits.length===1?" hamper":" hampers") + " found" : "Browse the whole collection";
  box.innerHTML = hits.length
    ? hits.map(h => `<a class="search-hit" href="${BASE}products/${h.id}.html">
        <img src="${(window.__IMGS&&window.__IMGS[h.id])||(BASE+"assets/"+h.id+".jpg")}" alt="" width="72" height="48">
        <span><strong>${h.name} Hamper</strong><br><small>${h.occasions.join(" · ")} — ${money(h.price)}</small></span></a>`).join("")
    : `<p class="note">No hampers match “${escapeHtml(q)}” yet. <a href="${BASE}shop.html">Browse all</a>.</p>`;
}
if ($("#searchBtn") && searchOverlay) {
  $("#searchBtn").onclick = () => { searchOverlay.hidden = false; document.body.classList.add("no-scroll"); renderSearch(""); $("#searchInput").focus(); };
  const closeSearch = () => { searchOverlay.hidden = true; document.body.classList.remove("no-scroll"); $("#searchBtn").focus(); };
  document.querySelector("[data-close-search]").onclick = closeSearch;
  searchOverlay.addEventListener("click", e => { if (e.target === searchOverlay) closeSearch(); });
  $("#searchInput").addEventListener("input", e => renderSearch(e.target.value));
}

/* Recipients: one Shopify checkout = one delivery address, so multiple
   recipients split into separate carts/checkouts, one per recipient. */
let recipients = [];
try { recipients = JSON.parse(localStorage.getItem("dh-recipients") || "[]"); } catch(e) { recipients = []; }
if (!recipients.length) recipients = [{id:"r1", name:"", company:"", address1:"", address2:"", city:"", postcode:"", phone:"", email:"", giftMessage:"", option:"next-working-day", date:""}];
document.addEventListener("click",e=>{ const b=e.target.closest("[data-add]"); if(!b) return; const h=HAMPERS.find(x=>x.id===b.dataset.add); if(!h) return; basket.push({id:h.id,name:h.name,price:h.price,addons:[],recipient:recipients[0].id}); trackEvent("add_to_cart",h); saveBasket(); openBasket(); });
/* Migrate legacy per-item gift messages / delivery date to recipient 1 */
const legacyGift = (basket.find(i => i.giftMessage) || {}).giftMessage;
if (legacyGift && !recipients[0].giftMessage) recipients[0].giftMessage = legacyGift;
if (deliveryDate && !recipients[0].date) { recipients[0].date = deliveryDate; recipients[0].option = "dated"; }
basket.forEach(i => { delete i.giftMessage; if (!recipients.some(r => r.id === i.recipient)) i.recipient = recipients[0].id; });
recipients.forEach(r=>{ if(r.giftMessage) r.giftMessage=r.giftMessage.slice(0,250); ["name","company","address1","address2","city","postcode","phone","email","giftMessage","date"].forEach(k=>{ if(r[k]==null) r[k]=""; }); if(!r.option) r.option="next-working-day"; });
let multiMode = recipients.length > 1;
function saveRecipients(){ localStorage.setItem("dh-recipients", JSON.stringify(recipients)); }
saveRecipients();
function deliveryOpts(){
  const cfg = window.SHOPIFY_CONFIG || {};
  return cfg.deliveryOptions || [
    {id:"next-working-day", name:"Next Working Day UK", price:7.90, cutoffHour:14},
    {id:"dated", name:"Dated Delivery", price:7.90}
  ];
}
function nextWorkingDay(){
  const d = startOfDay(new Date());
  if (d.getHours() >= 14) d.setDate(d.getDate()+1);
  do { d.setDate(d.getDate()+1); } while (d.getDay()===0 || d.getDay()===6);
  return d;
}
function optionDate(r){
  if (r.option === "dated") return r.date || "";
  return isoDate(nextWorkingDay());
}
function shortDate(iso){ const d=parseIso(iso); return d ? d.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"}) : ""; }
/* Dated-delivery calendar: weekdays only, price shown per date */
const calViews = {}; /* recipientId -> Date at first of displayed month */
function datedMin(){ const d=startOfDay(new Date()); d.setDate(d.getDate()+1); return d; }
function datedMax(){ const d=startOfDay(new Date()); d.setDate(d.getDate()+90); return d; }
function isDatedOk(d){ return d>=datedMin() && d<=datedMax() && d.getDay()!==0 && d.getDay()!==6; }
function datedCalendar(r){
  const price = (deliveryOpts().find(o=>o.id==="dated")||{}).price || 7.90;
  if (!calViews[r.id]) { const base=parseIso(r.date)||datedMin(); calViews[r.id]=new Date(base.getFullYear(),base.getMonth(),1); }
  const view=calViews[r.id], y=view.getFullYear(), m=view.getMonth();
  const min=datedMin(), max=datedMax(), today=startOfDay(new Date());
  const firstDow=(new Date(y,m,1).getDay()+6)%7, days=new Date(y,m+1,0).getDate();
  let cells="";
  for(let i=0;i<firstDow;i++) cells+=`<span class="cal-blank"></span>`;
  for(let day=1;day<=days;day++){
    const d=new Date(y,m,day), iso=isoDate(d), ok=isDatedOk(d);
    cells+=`<button type="button" class="cal-day dated-day ${iso===r.date?"selected":""} ${+d===+today?"today":""}" data-r-date="${r.id}:${iso}" ${ok?"":"disabled"} aria-label="${prettyDate(iso)}${ok?", delivery "+money(price):" (unavailable)"}" aria-pressed="${iso===r.date}"><span class="dated-num">${day}</span>${ok?`<span class="dated-price">${money(price)}</span>`:""}</button>`;
  }
  return `<div class="dated-cal">
    <div class="cal-head"><button type="button" class="cal-nav" data-cal-nav="${r.id}:-1" ${new Date(y,m,1)<=new Date(min.getFullYear(),min.getMonth(),1)?"disabled":""} aria-label="Previous month">‹</button>
    <strong>${view.toLocaleDateString("en-GB",{month:"long",year:"numeric"})}</strong>
    <button type="button" class="cal-nav" data-cal-nav="${r.id}:1" ${new Date(y,m,1)>=new Date(max.getFullYear(),max.getMonth(),1)?"disabled":""} aria-label="Next month">›</button></div>
    <div class="cal-week"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
    <div class="cal-grid">${cells}</div>
    <p class="cal-note">${r.date ? "Delivering <strong>"+prettyDate(r.date)+"</strong> · "+money(price) : "Weekday delivery · "+money(price)+" · weekends unavailable"}</p>
  </div>`;
}
function recipientBlock(r, idx){
  const opts = deliveryOpts();
  const items = basket.map((it,i)=>({it,i})).filter(x=>x.it.recipient===r.id);
  return `<div class="recipient" data-recipient="${r.id}">
    <div class="recipient-head"><h4>${multiMode ? "Recipient "+(idx+1) : "Delivery"}</h4>
    ${multiMode && recipients.length>1 ? `<button type="button" class="remove" data-remove-recipient="${r.id}">Remove recipient</button>`:""}</div>
    <label class="field-label">Recipient full name *
      <input type="text" data-r-name="${r.id}" value="${escapeHtml(r.name||"")}" placeholder="e.g. Sohail Merchant" autocomplete="name" required></label>
    <label class="field-label">Company (optional)
      <input type="text" data-r-company="${r.id}" value="${escapeHtml(r.company||"")}" placeholder="Company name, if delivering to a workplace" autocomplete="organization"></label>
    <label class="field-label">Delivery address *
      <input type="text" data-r-address1="${r.id}" value="${escapeHtml(r.address1||"")}" placeholder="House number and street" autocomplete="address-line1" required></label>
    <label class="field-label">Address line 2 (optional)
      <input type="text" data-r-address2="${r.id}" value="${escapeHtml(r.address2||"")}" placeholder="Flat, building (optional)" autocomplete="address-line2"></label>
    <div class="field-row">
      <label class="field-label">Town / city *
        <input type="text" data-r-city="${r.id}" value="${escapeHtml(r.city||"")}" placeholder="London" autocomplete="address-level2" required></label>
      <label class="field-label">Postcode *
        <input type="text" data-r-postcode="${r.id}" value="${escapeHtml(r.postcode||"")}" placeholder="SW1A 1AA" autocomplete="postal-code" autocapitalize="characters" required></label>
    </div>
    <label class="field-label">Recipient phone *
      <input type="tel" data-r-phone="${r.id}" value="${escapeHtml(r.phone||"")}" placeholder="07…" autocomplete="tel" inputmode="tel" required></label>
    <label class="field-label">Recipient email (optional)
      <input type="email" data-r-email="${r.id}" value="${escapeHtml(r.email||"")}" placeholder="name@example.co.uk" autocomplete="email" inputmode="email"></label>
    <p class="note">We'll pre-fill this address at checkout — you just check it and pay. Your billing email is collected there.</p>
    ${multiMode ? `<div class="recipient-items">${items.length ? items.map(x=>`<p class="meta">${escapeHtml(x.it.name)} — ${money(lineTotal(x.it))}</p>`).join("") : `<p class="meta">No hampers assigned yet — assign below.</p>`}</div>` : ""}
    <p class="field-label">Delivery options</p>
    <div class="del-opts" role="radiogroup" aria-label="Delivery options">
    ${opts.map(o=>`<button type="button" class="del-opt ${r.option===o.id?"selected":""}" data-r-option="${r.id}:${o.id}" role="radio" aria-checked="${r.option===o.id}">
      <span class="del-opt-icon" aria-hidden="true">${o.id==="dated" ? "▦" : "➜"}</span>
      <span class="del-opt-main"><strong>${o.name.replace(" UK"," · UK")}</strong>
      <small>${o.id==="dated" ? "Choose your preferred weekday" : "Delivers "+shortDate(isoDate(nextWorkingDay()))+" · order by 2pm"}</small></span>
      <span class="del-opt-price">${money(o.price)}</span></button>`).join("")}
    </div>
    ${r.option==="dated" ? `<p class="field-label">Delivery date</p>${datedCalendar(r)}` : ""}
    <div class="delivery-faq">
      <h5>Delivery, in brief</h5>
      <ul>
        <li>Order by <strong>2pm</strong> for next working day delivery.</li>
        <li>Dated delivery is <strong>weekdays only</strong> — pick your date above.</li>
        <li>Your gift message is printed on a card in the hamper.</li>
        <li>No invoice or prices in the box.</li>
      </ul>
    </div>
    <details class="gift-add" ${r.giftMessage?"open":""}>
      <summary><span class="gift-add-icon" aria-hidden="true">✦</span> Add FREE gift message</summary>
      <label class="field-label" for="gift-${r.id}">Printed on a gift card in the hamper</label>
      <textarea id="gift-${r.id}" data-r-gift="${r.id}" rows="3" maxlength="250" placeholder="Write your message…">${escapeHtml(r.giftMessage)}</textarea>
      <p class="gift-counter" data-gift-count="${r.id}" aria-live="polite">${r.giftMessage.length} / 250 characters</p>
    </details>
  </div>`;
}
function renderRecipients(){
  const host = $("#recipientsHost"); if (!host) return;
  host.innerHTML = `
    <label class="multi-toggle"><input type="checkbox" id="multiToggle" ${multiMode?"checked":""}>
      <span>Send to multiple recipients</span></label>
    ${multiMode ? `<p class="note">Each recipient gets their own checkout and delivery address. Assign each hamper below, then pay for each recipient in turn.</p>` : ""}
    ${recipients.map(recipientBlock).join("")}
    ${multiMode ? `<button type="button" class="btn" id="addRecipient">+ Add another recipient</button>` : ""}`;
  const mt = $("#multiToggle");
  mt.onchange = () => { multiMode = mt.checked;
    if (multiMode && recipients.length===1) recipients.push({id:"r"+Date.now(),name:"",company:"",address1:"",address2:"",city:"",postcode:"",phone:"",email:"",giftMessage:"",option:"next-working-day",date:""});
    if (!multiMode) { const first=recipients[0]; recipients=[first]; basket.forEach(i=>i.recipient=first.id); localStorage.setItem("dh-basket",JSON.stringify(basket)); }
    saveRecipients(); renderBasket(); };
  const add = $("#addRecipient");
  if (add) add.onclick = () => { recipients.push({id:"r"+Date.now(),name:"",company:"",address1:"",address2:"",city:"",postcode:"",phone:"",email:"",giftMessage:"",option:"next-working-day",date:""}); saveRecipients(); renderBasket(); };
  host.querySelectorAll("[data-r-name]").forEach(el=>el.oninput=()=>{ recipients.find(r=>r.id===el.dataset.rName).name=el.value; saveRecipients(); });
  host.querySelectorAll("[data-r-company]").forEach(el=>el.oninput=()=>{ recipients.find(r=>r.id===el.dataset.rCompany).company=el.value; saveRecipients(); });
  host.querySelectorAll("[data-r-address1]").forEach(el=>el.oninput=()=>{ recipients.find(r=>r.id===el.dataset.rAddress1).address1=el.value; saveRecipients(); });
  host.querySelectorAll("[data-r-address2]").forEach(el=>el.oninput=()=>{ recipients.find(r=>r.id===el.dataset.rAddress2).address2=el.value; saveRecipients(); });
  host.querySelectorAll("[data-r-city]").forEach(el=>el.oninput=()=>{ recipients.find(r=>r.id===el.dataset.rCity).city=el.value; saveRecipients(); });
  host.querySelectorAll("[data-r-postcode]").forEach(el=>el.oninput=()=>{ recipients.find(r=>r.id===el.dataset.rPostcode).postcode=el.value.toUpperCase(); saveRecipients(); });
  host.querySelectorAll("[data-r-phone]").forEach(el=>el.oninput=()=>{ recipients.find(r=>r.id===el.dataset.rPhone).phone=el.value; saveRecipients(); });
  host.querySelectorAll("[data-r-email]").forEach(el=>el.oninput=()=>{ recipients.find(r=>r.id===el.dataset.rEmail).email=el.value; saveRecipients(); });
  host.querySelectorAll("[data-r-gift]").forEach(el=>el.oninput=()=>{ if(el.value.length>250) el.value=el.value.slice(0,250); recipients.find(r=>r.id===el.dataset.rGift).giftMessage=el.value; const c=host.querySelector(`[data-gift-count="${el.dataset.rGift}"]`); if(c) c.textContent=el.value.length+" / 250 characters"; saveRecipients(); });
  host.querySelectorAll("[data-r-date]").forEach(el=>el.onclick=()=>{ const [rid,iso]=el.dataset.rDate.split(":"); recipients.find(r=>r.id===rid).date=iso; saveRecipients(); renderBasket(); });
  host.querySelectorAll("[data-cal-nav]").forEach(el=>el.onclick=()=>{ const [rid,dir]=el.dataset.calNav.split(":"); calViews[rid].setMonth(calViews[rid].getMonth()+ +dir); renderBasket(); });
  host.querySelectorAll("[data-r-option]").forEach(el=>el.onclick=()=>{
    const [rid,oid]=el.dataset.rOption.split(":"); recipients.find(r=>r.id===rid).option=oid; saveRecipients(); renderBasket(); });
  host.querySelectorAll("[data-remove-recipient]").forEach(el=>el.onclick=()=>{
    const rid=el.dataset.removeRecipient;
    basket.forEach(i=>{ if(i.recipient===rid) i.recipient=recipients[0].id; });
    recipients=recipients.filter(r=>r.id!==rid); multiMode=recipients.length>1;
    localStorage.setItem("dh-basket",JSON.stringify(basket)); saveRecipients(); renderBasket(); });
}
function ensureBasketSections(){
  const details = $("#checkoutDetails"); if (!details || $("#recipientsHost")) return;
  details.innerHTML = `<h3 id="deliveryDetailsTitle">Delivery &amp; gift message</h3><div id="recipientsHost"></div>
    <p class="note">Delivery is charged per recipient — please choose the same delivery option at checkout.</p>`;
}

/* Basket */
function lineTotal(item){
  return item.price + item.addons.reduce((s,a)=>s+ADDONS[a].price,0);
}
function renderBasket(){
  if (!$("#basketCount")) return;
  ensureBasketSections();
  $("#basketCount").textContent = basket.length;
  $("#basketEmpty").hidden = basket.length > 0;
  const foot = document.querySelector(".basket-foot");
  if (foot) foot.hidden = basket.length === 0;
  $("#basketItems").innerHTML = basket.map((item,i)=>`
    <div class="basket-item">
      <h4>${item.name} — ${money(lineTotal(item))}</h4>
      ${item.addons.map(a=>`<p class="meta">+ ${ADDONS[a].label.replace("Add a ","")} (${money(ADDONS[a].price)})</p>`).join("")}
      ${multiMode ? `<label class="field-label">Send to
        <select data-assign="${i}" class="date-select">${recipients.map((r,ri)=>`<option value="${r.id}" ${item.recipient===r.id?"selected":""}>${escapeHtml(r.name||("Recipient "+(ri+1)))}</option>`).join("")}</select></label>`:""}
      <button class="remove" data-remove="${i}">Remove</button>
    </div>`).join("");
  const subtotal = basket.reduce((s,i)=>s+lineTotal(i),0);
  const activeRecipients = recipients.filter(r=>basket.some(i=>i.recipient===r.id));
  const threshold = (window.SHOPIFY_CONFIG||{}).freeDeliveryThreshold || 100;
  const delivery = activeRecipients.reduce((s,r)=>{ const o=deliveryOpts().find(x=>x.id===r.option); const rs=basket.filter(i=>i.recipient===r.id).reduce((a,i)=>a+lineTotal(i),0); return s+(rs>=threshold?0:(o?o.price:0)); },0);
  updateFreeDelivery(subtotal, threshold);
  $("#basketTotal").textContent = money(subtotal);
  const delEl = $("#basketDelivery");
  if (delEl) delEl.textContent = basket.length ? money(delivery) : "£0";
  const grandEl = $("#basketGrand");
  if (grandEl) grandEl.textContent = money(subtotal+delivery);
  if ($("#checkoutDetails")) $("#checkoutDetails").hidden = basket.length === 0;
  renderRecipients();
  document.querySelectorAll("[data-remove]").forEach(b => b.onclick = () => {
    basket.splice(+b.dataset.remove,1); saveBasket();
  });
  document.querySelectorAll("[data-assign]").forEach(sel => sel.onchange = () => {
    basket[+sel.dataset.assign].recipient = sel.value; saveBasket();
  });
}
/* Checkout delivery-date calendar (custom, sage/beige — no native blue picker) */
let calView = null; /* Date at first of displayed month */
function renderDeliveryDate(){
  const label = $("#delDateLabel"); if (!label) return;
  label.textContent = deliveryDate ? prettyDate(deliveryDate) : "Choose a delivery date";
  $("#delDateBtn").classList.toggle("chosen", !!deliveryDate);
  $("#delDateHint").textContent = "Earliest " + prettyDate(isoDate(minDeliveryDate())) + " · No Sunday delivery";
  const sum = $("#deliverySummary");
  sum.hidden = !deliveryDate;
  sum.textContent = deliveryDate ? "Delivering on " + prettyDate(deliveryDate) : "";
  if (deliveryDate) $("#delDateError").hidden = true;
}
function renderCalendar(){
  const grid = $("#calGrid"); if (!grid) return;
  if (!calView) {
    const base = parseIso(deliveryDate) || minDeliveryDate();
    calView = new Date(base.getFullYear(), base.getMonth(), 1);
  }
  const y = calView.getFullYear(), m = calView.getMonth();
  $("#calTitle").textContent = calView.toLocaleDateString("en-GB",{month:"long",year:"numeric"});
  const min = minDeliveryDate(), max = maxDeliveryDate(), today = startOfDay(new Date());
  $("#calPrev").disabled = new Date(y,m,1) <= new Date(min.getFullYear(),min.getMonth(),1);
  $("#calNext").disabled = new Date(y,m,1) >= new Date(max.getFullYear(),max.getMonth(),1);
  const firstDow = (new Date(y,m,1).getDay() + 6) % 7; /* Monday-first */
  const daysInMonth = new Date(y,m+1,0).getDate();
  let html = "";
  for (let i=0;i<firstDow;i++) html += `<span class="cal-blank"></span>`;
  for (let day=1; day<=daysInMonth; day++) {
    const d = new Date(y,m,day), iso = isoDate(d), ok = isDeliverable(d);
    const cls = ["cal-day", iso===deliveryDate?"selected":"", +d===+today?"today":""].join(" ").trim();
    html += `<button type="button" class="${cls}" data-cal-date="${iso}" ${ok?"":"disabled"}
      aria-label="${prettyDate(iso)}${ok?"":" (unavailable)"}" aria-pressed="${iso===deliveryDate}">${day}</button>`;
  }
  grid.innerHTML = html;
  grid.querySelectorAll("[data-cal-date]").forEach(b => b.onclick = () => {
    deliveryDate = b.dataset.calDate;
    localStorage.setItem("dh-delivery-date", deliveryDate);
    closeCalendar(); renderDeliveryDate();
    $("#delDateBtn").focus();
  });
}
function openCalendar(){
  calView = null; renderCalendar();
  $("#calPop").hidden = false;
  $("#delDateBtn").setAttribute("aria-expanded","true");
}
function closeCalendar(){
  if ($("#calPop")) $("#calPop").hidden = true;
  if ($("#delDateBtn")) $("#delDateBtn").setAttribute("aria-expanded","false");
}
if ($("#delDateBtn")) {
  $("#delDateBtn").onclick = () => $("#calPop").hidden ? openCalendar() : closeCalendar();
  $("#calPrev").onclick = () => { calView.setMonth(calView.getMonth()-1); renderCalendar(); };
  $("#calNext").onclick = () => { calView.setMonth(calView.getMonth()+1); renderCalendar(); };
  document.addEventListener("click", e => {
    if ($("#calPop") && !$("#calPop").hidden && !e.target.closest("#checkoutDetails")) closeCalendar();
  });
}
function openBasket(){ const ov=$("#basketOverlay");
  if (!ov) { location.href = BASE + "basket.html"; return; }
  ov.hidden = false; const m=$("#checkoutMsg"); if(m) m.textContent=""; document.body.classList.add("no-scroll");
  const c = document.querySelector("[data-close-basket]"); if (c) c.focus(); }
function closeBasket(){ const ov=$("#basketOverlay"); if(ov) ov.hidden = true; document.body.classList.remove("no-scroll");
  const b = $("#basketBtn"); if (b) b.focus(); }
if ($("#basketBtn")) {
  $("#basketBtn").onclick = openBasket;
  const closeBtn=document.querySelector("[data-close-basket]"); if(closeBtn) closeBtn.onclick = closeBasket;
  const ov=$("#basketOverlay"); if(ov) ov.addEventListener("click", e => {
    if (e.target.id === "basketOverlay") closeBasket();
  });
}
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    if ($("#calPop") && !$("#calPop").hidden) { closeCalendar(); $("#delDateBtn").focus(); return; }
    if ($("#basketOverlay") && !$("#basketOverlay").hidden) closeBasket();
    if (searchOverlay && !searchOverlay.hidden) { searchOverlay.hidden = true; document.body.classList.remove("no-scroll"); }
    if (mobileNav && !mobileNav.hidden) menuBtn.click();
  }
});
function ukPhone(p){ let d=(p||"").replace(/[^0-9+]/g,""); if(d.startsWith("0044")) d="+44"+d.slice(4); else if(d.startsWith("0")) d="+44"+d.slice(1); else if(d.startsWith("44")) d="+"+d; return d; }
function validUkPostcode(pc){ return /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i.test((pc||"").trim()); }
function recipientAddress(r){
  const parts=(r.name||"").trim().split(/\s+/).filter(Boolean);
  return { firstName:parts[0]||"", lastName:parts.slice(1).join(" ")||undefined,
    company:(r.company||"").trim()||undefined,
    address1:(r.address1||"").trim(), address2:(r.address2||"").trim()||undefined,
    city:(r.city||"").trim(), zip:(r.postcode||"").trim().toUpperCase().replace(/\s+/g," "),
    country:"GB", phone:ukPhone(r.phone) };
}
async function createRecipientCart(r, items, cfg){
  const opt = deliveryOpts().find(o=>o.id===r.option) || deliveryOpts()[0];
  /* Line attributes print on Shopify packing slip (line_item.properties);
     cart attributes show in Admin Additional details but do NOT print.
     Send delivery details both ways so packing staff see them. */
  const lines = items.map(i => ({
    merchandiseId: cfg.variantIds[i.id], quantity: 1,
    attributes: [
      ...(r.giftMessage ? [{key:"Gift message", value:r.giftMessage}] : []),
      {key:"Delivery option", value: opt.name},
      {key:"Delivery date", value: optionDate(r)},
      {key:"Recipient", value: r.name || "Recipient"},
      ...(r.company && r.company.trim() ? [{key:"Recipient company", value:r.company.trim()}] : []),
      ...(r.phone ? [{key:"Recipient phone", value:r.phone}] : []),
      ...(r.email ? [{key:"Recipient email", value:r.email}] : []),
      {key:"Delivery address", value:[r.company,r.address1,r.address2,r.city,r.postcode].filter(Boolean).join(", ")}
    ]
  }));
  const attributes = [
    {key:"Delivery option", value: opt.name},
    {key:"Delivery date", value: optionDate(r)},
    {key:"Recipient", value: r.name || "Recipient"},
    ...(r.company && r.company.trim() ? [{key:"Recipient company", value:r.company.trim()}] : []),
    ...(r.phone ? [{key:"Recipient phone", value:r.phone}] : []),
    ...(r.email ? [{key:"Recipient email", value:r.email}] : []),
    {key:"Delivery address", value:[r.company,r.address1,r.address2,r.city,r.postcode].filter(Boolean).join(", ")}
  ];
  const query = `mutation cartCreate($input: CartInput!) {
    cartCreate(input: $input) { cart { id checkoutUrl } userErrors { field message } } }`;
  const res = await fetch(`https://${cfg.storeDomain}/api/${cfg.apiVersion}/graphql.json`, {
    method:"POST",
    headers:{"Content-Type":"application/json","X-Shopify-Storefront-Access-Token":cfg.storefrontAccessToken},
    body: JSON.stringify({query, variables:{input:{lines, attributes,
      buyerIdentity:{countryCode:"GB", ...(r.email?{email:r.email.trim()}:{}), ...(r.phone?{phone:ukPhone(r.phone)}:{}),
        deliveryAddressPreferences:[{deliveryAddress:recipientAddress(r)}]}}}})
  });
  if (!res.ok) throw new Error("Checkout responded " + res.status);
  const data = await res.json();
  const errs = data.errors || (data.data && data.data.cartCreate && data.data.cartCreate.userErrors);
  if (errs && errs.length) throw new Error(errs[0].message);
  return data.data.cartCreate.cart.checkoutUrl;
}
if ($("#checkoutBtn")) $("#checkoutBtn").onclick = async (e) => {
  e.stopPropagation();
  const msg = $("#checkoutMsg");
  if (!basket.length) { msg.textContent = "Your basket is empty — add a hamper first."; return; }
  const groups = recipients.map(r=>({r, items:basket.filter(i=>i.recipient===r.id)})).filter(g=>g.items.length);
  for (const g of groups) {
    if (g.r.option==="dated" && !g.r.date) {
      msg.textContent = "Choose a delivery date for " + (g.r.name || "your recipient") + " to continue."; return;
    }
    if (g.r.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g.r.email.trim())) {
      msg.textContent = "Check the recipient email address, or leave it blank."; return;
    }
    const who = g.r.name.trim() || "your recipient";
    if (!g.r.name.trim()) { msg.textContent = "Add the recipient's full name to continue."; return; }
    if (!g.r.address1.trim() || !g.r.city.trim()) {
      msg.textContent = "Add the full delivery address for " + who + " (street and town/city)."; return;
    }
    if (!validUkPostcode(g.r.postcode)) {
      msg.textContent = "Check the UK postcode for " + who + " (e.g. SW1A 1AA)."; return;
    }
    if (!g.r.phone.trim() || g.r.phone.replace(/[^0-9]/g,"").length < 10) {
      msg.textContent = "Add a valid recipient phone number for delivery updates."; return;
    }
  }
  const cfg = window.SHOPIFY_CONFIG || {};
  const unmapped = basket.filter(i => !cfg.variantIds || !cfg.variantIds[i.id] || (i.addons && i.addons.length));
  if (!cfg.storeDomain || !cfg.storefrontAccessToken || unmapped.length) {
    msg.textContent = "Online checkout is opening soon" + (unmapped.length ? " for " + unmapped[0].name : "") + " — your basket, gift messages and delivery choices are saved here ready.";
    return;
  }
  trackEvent("begin_checkout",null,basket.reduce((s,i)=>s+lineTotal(i),0)); msg.textContent = groups.length>1 ? "Creating a checkout for each recipient…" : "Connecting to secure checkout…";
  try {
    const links = [];
    for (const g of groups) links.push({name:g.r.name||"Recipient", url: await createRecipientCart(g.r, g.items, cfg)});
    if (links.length===1) { msg.textContent="Taking you to secure checkout…"; location.href=links[0].url; return; }
    msg.innerHTML = "<strong>One checkout per recipient</strong> (one delivery address per order). Pay for each in turn:<br>" +
      links.map((l,i)=>`<a class="btn primary wide checkout-link" href="${l.url}">${i+1}. Checkout for ${escapeHtml(l.name)}</a>`).join("");
  } catch (err) {
    msg.textContent = "Could not reach checkout. Your basket is saved — please try again.";
  }
};
if ($("#contactForm")) $("#contactForm").onsubmit = e => {
  e.preventDefault();
  $("#contactMsg").textContent = "Thank you — we'll be in touch soon.";
  e.target.reset();
};
/* Hero carousel (home): 3 slides, ~6s auto-advance, pause on
   hover/focus/drag, arrows + dots + touch/pointer swipe + keyboard,
   prefers-reduced-motion disables auto-advance and sliding. */
(function initCarousel(){
  const root = $("#heroCarousel");
  if (!root) return;
  const viewport = root.querySelector(".carousel-viewport");
  const track = $("#carouselTrack");
  const slides = [...root.querySelectorAll(".slide")];
  const dots = [...root.querySelectorAll(".dot")];
  const pauseBtn = $("#carouselPause");
  const reduced = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : {matches:false};
  let index = 0, timer = null, hoverPause = false, focusPause = false,
      dragPause = false, userPause = false;
  function show(n){
    index = ((n % slides.length) + slides.length) % slides.length;
    track.style.transform = "translateX(-" + (index * 100) + "%)";
    slides.forEach((slide, i) => {
      const active = i === index;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
      slide.querySelectorAll("a, button").forEach(el => { el.tabIndex = active ? 0 : -1; });
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === index);
      if (i === index) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    root.dataset.index = String(index);
  }
  function canPlay(){ return !reduced.matches && !hoverPause && !focusPause && !dragPause && !userPause && !document.hidden; }
  function stop(){ if (timer) { clearInterval(timer); timer = null; } }
  function play(){
    stop();
    if (!canPlay()) return;
    timer = setInterval(() => show(index + 1), 6000);
  }
  function go(n){ show(n); play(); }
  $("#carouselPrev").onclick = () => go(index - 1);
  $("#carouselNext").onclick = () => go(index + 1);
  dots.forEach(dot => dot.onclick = () => go(+dot.dataset.slide));
  if (pauseBtn) pauseBtn.onclick = () => {
    userPause = !userPause;
    pauseBtn.textContent = userPause ? "Play" : "Pause";
    pauseBtn.setAttribute("aria-pressed", String(userPause));
    play();
  };
  root.addEventListener("mouseenter", () => { hoverPause = true; play(); });
  root.addEventListener("mouseleave", () => { hoverPause = false; play(); });
  root.addEventListener("focusin", () => { focusPause = true; play(); });
  root.addEventListener("focusout", e => {
    if (!root.contains(e.relatedTarget)) { focusPause = false; play(); }
  });
  /* Unified swipe for touch, pen and mouse. Pointer Events cover all
     three; touch-action:pan-y (CSS) leaves vertical scrolling to the
     browser, which then fires pointercancel instead of fighting us.
     A mostly-vertical drag is abandoned for the same reason. The track
     follows a horizontal drag, then snaps on release past 40px. */
  const SWIPE_THRESHOLD = 40;
  let drag = null;          // {id, startX, startY, dx, locked}
  let suppressClickUntil = 0;
  function dragTransform(dx){
    track.style.transform = "translateX(calc(" + (-index * 100) + "% + " + dx + "px))";
  }
  function endDrag(commit){
    if (!drag) return;
    const dx = drag.dx, locked = drag.locked;
    drag = null;
    dragPause = false;
    viewport.classList.remove("is-dragging");
    track.classList.remove("is-dragging");
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", onPointerUp);
    window.removeEventListener("pointercancel", onPointerCancel);
    if (commit && locked && Math.abs(dx) > SWIPE_THRESHOLD) {
      /* The release click would otherwise follow a slide link or hit an
         arrow the pointer happens to end over. */
      suppressClickUntil = Date.now() + 400;
      go(index + (dx < 0 ? 1 : -1));
    } else {
      show(index); /* snap back */
      play();
    }
  }
  function onPointerMove(e){
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (!drag.locked) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { endDrag(false); return; }
      if (Math.abs(dx) <= 8) return;
      drag.locked = true;
      viewport.classList.add("is-dragging");
      track.classList.add("is-dragging");
    }
    drag.dx = dx;
    e.preventDefault(); /* no text selection / image drag mid-swipe */
    dragTransform(dx);
  }
  function onPointerUp(e){
    if (!drag || e.pointerId !== drag.id) return;
    if (drag.locked) drag.dx = e.clientX - drag.startX;
    endDrag(true);
  }
  function onPointerCancel(e){
    if (!drag || e.pointerId !== drag.id) return;
    endDrag(false);
  }
  viewport.addEventListener("pointerdown", e => {
    if (drag || (e.pointerType === "mouse" && e.button !== 0)) return;
    if (e.target.closest(".carousel-btn")) return; /* arrows stay clicks */
    drag = { id: e.pointerId, startX: e.clientX, startY: e.clientY, dx: 0, locked: false };
    dragPause = true;
    play();
    window.addEventListener("pointermove", onPointerMove, {passive: false});
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerCancel);
  });
  /* Belt and braces against native image dragging / selection starting
     before the horizontal lock engages. */
  viewport.addEventListener("dragstart", e => e.preventDefault());
  root.querySelectorAll(".slide img").forEach(img => { img.draggable = false; });
  root.addEventListener("click", e => {
    if (Date.now() < suppressClickUntil) {
      suppressClickUntil = 0;
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);
  root.addEventListener("keydown", e => {
    if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
    else if (e.key === "Home") { e.preventDefault(); go(0); }
    else if (e.key === "End") { e.preventDefault(); go(slides.length - 1); }
  });
  document.addEventListener("visibilitychange", play);
  if (reduced.addEventListener) reduced.addEventListener("change", play);
  show(0); play();
  window.__dhCarousel = { show, go, play, stop,
    get index(){ return index; }, get playing(){ return !!timer; } };
})();

renderBasket();
/* Shopify hydration (all hampers): price/image/description/contents/delivery
   from Shopify; static HTML stays as fallback if fetch fails. */
(function hydrateFromShopify(){
  const sec=document.querySelector('#productDetail[data-product-id]');
  const cfg=window.SHOPIFY_CONFIG||{}; if(!sec||!cfg.storeDomain) return;
  const handle="the-"+sec.dataset.productId;
  const q=`query{product(handle:"${handle}"){descriptionHtml featuredImage{url altText} contents:metafield(namespace:"custom",key:"contents"){value} delivery:metafield(namespace:"custom",key:"delivery_info"){value} variants(first:1){nodes{price{amount currencyCode}}}}}`;
  fetch(`https://${cfg.storeDomain}/api/${cfg.apiVersion}/graphql.json`,{method:"POST",headers:{"Content-Type":"application/json","X-Shopify-Storefront-Access-Token":cfg.storefrontAccessToken},body:JSON.stringify({query:q})})
  .then(r=>r.json()).then(d=>{const p=d.data&&d.data.product; if(!p)return;
    const v=p.variants.nodes[0]; if(v){const el=sec.querySelector(".price"); if(el)el.textContent="£"+Number(v.price.amount).toFixed(2).replace(/\.00$/,"");}
    /* Keep local approved hero: Shopify square image has baked-in black side bars. */ if(p.featuredImage && p.featuredImage.altText){const img=sec.querySelector(".p-hero"); if(img) img.alt=p.featuredImage.altText;}
    const accs=sec.querySelectorAll(".p-acc");
    if(p.contents){try{const items=JSON.parse(p.contents.value); const ul=sec.querySelector("ul.contents");
      if(ul&&items.length){ul.innerHTML="";
        items.forEach(t=>{const li=document.createElement("li");li.textContent=t;ul.appendChild(li);});
        const meta=sec.querySelector(".p-acc-meta"); if(meta)meta.textContent=items.length+" items";}}catch(e){}}
    if(p.descriptionHtml&&accs[1]){const b=accs[1].querySelector(".p-acc-body"); if(b)b.innerHTML=p.descriptionHtml;}
    if(p.delivery&&accs[2]){const b=accs[2].querySelector(".p-acc-body"); if(b){const first=b.querySelector("p"); if(first)first.textContent=p.delivery.value;}}
  }).catch(()=>{});
})();

// Cookie consent banner (analytics only; essential basket cookies unaffected)
(function(){
  try{
    if(localStorage.getItem("dh-cookie-consent")) return;
    const base=(location.pathname.includes("/products/")||location.pathname.includes("/collections/"))?"../":"";
    const bar=document.createElement("div");bar.className="cookie-bar";bar.setAttribute("role","region");bar.setAttribute("aria-label","Cookie consent");
    bar.innerHTML='<p>We use essential cookies for your basket, and analytics cookies only with your consent. See our <a href="'+base+'cookies.html">cookie policy</a>.</p><p><button type="button" id="ckAccept">Accept analytics</button> <button type="button" id="ckReject">Reject</button></p>';
    document.body.appendChild(bar);
    const choose=v=>{localStorage.setItem("dh-cookie-consent",v);bar.remove();
      window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:"cookie_consent",consent:v});};
    bar.querySelector("#ckAccept").addEventListener("click",()=>choose("granted"));
    bar.querySelector("#ckReject").addEventListener("click",()=>choose("denied"));
  }catch(e){}
})();

/* Extras 2026-12-18: free-delivery progress, analytics, sticky bar,
   recently viewed, order-by reassurance, occasion internal links,
   Shopify-editable cut-off/threshold (shop metafields, fallback config). */
function trackEvent(name,h,value){
  window.dataLayer=window.dataLayer||[];
  const item=h?{item_id:h.id,item_name:h.name+" Hamper",price:h.price,quantity:1}:null;
  window.dataLayer.push({event:name,ecommerce:{currency:"GBP",value:value!=null?value:(h?h.price:0),items:item?[item]:basket.map(i=>({item_id:i.id,item_name:i.name+" Hamper",price:i.price,quantity:1}))}});
}
function updateFreeDelivery(subtotal,threshold){
  document.querySelectorAll(".free-delivery").forEach(el=>el.remove());
  if(!basket.length) return;
  const host=document.querySelector(".basket-summary")||document.querySelector(".basket-foot");
  if(!host) return;
  const pct=Math.min(100,Math.round(subtotal/threshold*100));
  const div=document.createElement("div"); div.className="free-delivery";
  div.innerHTML = subtotal>=threshold
    ? `<p><strong>Free UK delivery unlocked</strong> (orders over ${money(threshold)})</p><div class="fd-bar"><span style="width:100%"></span></div>`
    : `<p>Add <strong>${money(threshold-subtotal)}</strong> more for <strong>free UK delivery</strong> (over ${money(threshold)})</p><div class="fd-bar"><span style="width:${pct}%"></span></div>`;
  host.insertBefore(div,host.firstChild.nextSibling||null);
}
(function(){
  const cfg=window.SHOPIFY_CONFIG||{};
  if(cfg.storeDomain&&cfg.storefrontAccessToken){
    fetch(`https://${cfg.storeDomain}/api/${cfg.apiVersion}/graphql.json`,{method:"POST",
      headers:{"Content-Type":"application/json","X-Shopify-Storefront-Access-Token":cfg.storefrontAccessToken},
      body:JSON.stringify({query:`{ shop { cutoff: metafield(namespace:"custom",key:"delivery_cutoff_hour"){value} free: metafield(namespace:"custom",key:"free_delivery_threshold"){value} } }`})})
    .then(r=>r.json()).then(d=>{ const s=d&&d.data&&d.data.shop; if(!s) return;
      if(s.free&&+s.free.value>0){ cfg.freeDeliveryThreshold=+s.free.value; renderBasket(); }
      if(s.cutoff&&+s.cutoff.value>=0&&+s.cutoff.value<=23){ cfg.deliveryOptions.forEach(o=>{if(o.cutoffHour!=null)o.cutoffHour=+s.cutoff.value;}); paintOrderBy(); }
    }).catch(()=>{});
  }
  window.paintOrderBy=function(){
    const cutoff=(deliveryOpts().find(o=>o.cutoffHour!=null)||{}).cutoffHour;
    const hour=cutoff!=null?cutoff:14;
    const label=hour===12?"12pm":hour>12?(hour-12)+"pm":hour+"am";
    let d=new Date(); if(d.getHours()>=hour) d.setDate(d.getDate()+1);
    do{ d.setDate(d.getDate()+1); }while(d.getDay()===0||d.getDay()===6);
    const when=d.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});
    document.querySelectorAll("[data-order-by]").forEach(el=>{
      el.textContent=`Order by ${label} for delivery on ${when} · £7.90, free over ${money(cfg.freeDeliveryThreshold||100)} · delivery guarantee: arrives on your chosen date or delivery refunded`;
    });
  };
  paintOrderBy();
  /* occasion internal links on cards */
  const occMap={"Thank You":"thank-you-hampers","Birthday":"birthday-hampers","Mother's Day":"mothers-day-hampers","Valentine's":"valentines-hampers","Get Well":"get-well-soon-hampers","New Home":"new-home-hampers","Corporate":"corporate-hampers"};
  document.querySelectorAll(".card .occ").forEach(el=>{
    el.innerHTML=el.textContent.split("·").map(s=>s.trim()).filter(Boolean).map(o=>
      occMap[o]?`<a href="${BASE}collections/${occMap[o]}.html">${o}</a>`:o).join(" · ");
  });
  /* product: view_item, recently viewed, sticky mobile bar */
  const detail=$("#productDetail");
  if(detail){
    const h=HAMPERS.find(x=>x.id===(detail.dataset.productId||params.get("id")));
    if(h){
      trackEvent("view_item",h);
      let recent=[]; try{recent=JSON.parse(localStorage.getItem("dh-recent")||"[]");}catch(e){}
      const others=recent.filter(id=>id!==h.id).map(id=>HAMPERS.find(x=>x.id===id)).filter(Boolean).slice(0,3);
      if(others.length){
        const sec=document.createElement("section"); sec.className="recently-viewed";
        sec.innerHTML=`<h2>Recently viewed</h2><div class="grid">${others.map(card).join("")}</div>`;
        const rel=$("#relatedGrid"); if(rel&&rel.parentNode) rel.parentNode.insertBefore(sec,rel); else detail.after(sec);
      }
      localStorage.setItem("dh-recent",JSON.stringify([h.id,...recent.filter(id=>id!==h.id)].slice(0,6)));
      const bar=document.createElement("div"); bar.className="sticky-add";
      bar.innerHTML=`<span><strong>${h.name} Hamper</strong> · ${money(h.price)}</span><button type="button" class="btn primary" data-add="${h.id}">Add to basket</button>`;
      document.body.appendChild(bar);
    }
  }
})();
