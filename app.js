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
  contents:["Illustrated chocolate bar","Dark chocolate raspberry biscuits","Caramelised cashews","Caramel sea salt fudge","Cloudy lemonade"],addons:["teddy"]},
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
 "Corporate":"Quality gourmet and chocolate gifts for clients and teams."
};
const money = n => "£" + n.toFixed(0);
const $ = s => document.querySelector(s);
const params = new URLSearchParams(location.search);
/* Static pages live one level down (products/, collections/); root pages
   (incl. legacy product.html/collection.html) use no prefix. */
const BASE = /\/(products|collections)\//.test(location.pathname) ? "../" : "";
let activeOccasion = "All";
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
      <p>${h.blurb}</p>
      <p class="price">${money(h.price)}</p>
      <a class="btn" href="${BASE}products/${h.id}.html" aria-label="View and personalise ${h.name} hamper">View &amp; personalise</a>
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
function isDeliverable(d){ return d && d>=minDeliveryDate() && d<=maxDeliveryDate() && d.getDay()!==0; }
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
      <img class="p-hero" src="${(window.__IMGS&&window.__IMGS[h.id])||(BASE+"assets/"+h.id+".jpg")}" alt="${h.name} hamper in a sage box on a beige background" width="900" height="600">
      <p class="note">A preview of this hamper — final photography coming soon.</p>
    </div>
    <div>
      <p class="eyebrow">${h.tier} · ${h.occasions.join(" · ")}</p>
      <h1 id="pTitle">${h.name} Hamper</h1>
      <p class="p-lede">${h.blurb}</p>
      <p class="price">${money(h.price)}</p>
      ${h.addons.map(a=>`<label class="addon"><input type="checkbox" data-addon="${a}">
        <span>${ADDONS[a].label} — ${money(ADDONS[a].price)}</span></label>`).join("")}
      <label class="gift-label" for="giftMsg">Gift message (free, on the card inside)</label>
      <textarea id="giftMsg" rows="3" maxlength="300" placeholder="Write your message…"></textarea>
      <p class="note">You'll choose your delivery date at checkout.</p>
      <p class="form-actions"><button class="btn primary wide" id="addBtn">Add to basket</button></p>
      <div class="p-accordion">
        <details class="p-acc" open>
          <summary><h2>Inside the box</h2><span class="p-acc-meta">${h.contents.length + 2} items</span></summary>
          <div class="p-acc-body">
            <ul class="contents">${h.contents.map(c=>`<li>${c}</li>`).join("")}<li class="keepsake"><strong>Leaf-bow fridge magnet</strong> — our bow with the Delight Hampers name beneath it, a keepsake to keep, included in every hamper</li><li class="keepsake"><strong>Plantable seed-paper bow tag</strong> — plant it and wildflowers may grow, included in every hamper</li></ul>
            ${(window.__PACKSHOTS&&window.__PACKSHOTS[h.id]&&window.__PACKSHOTS[h.id].length)?`
            <div class="pack-strip" role="list" aria-label="Products inside this hamper">
              ${window.__PACKSHOTS[h.id].map(p=>`<figure class="pack-item" role="listitem">
                <img src="${p.img}" alt="${p.name}" loading="lazy" width="120" height="150">
                <figcaption>${p.name}</figcaption></figure>`).join("")}
            </div>`:""}
            <p class="note">Sage presentation box, cream tissue, gift card, leaf-bow magnet and seed-paper tag included. Several contents may contain nuts — full allergen details published before launch.</p>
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
            <p>UK delivery only, on the date you choose at checkout — delivery charges are shown before you pay, and there is no Sunday delivery. Each hamper arrives in our sage presentation box with cream tissue, protected inside a transit carton, with no invoice or pricing in the box.</p>
            <p class="note"><a href="${BASE}delivery-returns.html">Hamper delivery &amp; returns</a> · <a href="${BASE}faq.html">FAQ</a></p>
          </div>
        </details>
        <details class="p-acc">
          <summary><h2>Gift card &amp; keepsake</h2></summary>
          <div class="p-acc-body">
            <p>Your gift message travels free on the card inside the box. Every hamper also includes our leaf-bow fridge magnet, with the Delight Hampers name beneath the bow, and a plantable seed-paper bow tag — plant it, keep it moist, and wildflowers may grow.</p>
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
    image:"https://delighthampers.co.uk/assets/"+h.id+".jpg",
    url:"https://delighthampers.co.uk/products/"+h.id+".html",
    offers:{"@type":"Offer",url:"https://delighthampers.co.uk/products/"+h.id+".html",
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
  $("#addBtn").onclick = () => {
    const addons = [...document.querySelectorAll("[data-addon]:checked")].map(i=>i.dataset.addon);
    basket.push({ id:h.id, name:h.name, price:h.price, addons,
      giftMessage: $("#giftMsg").value.trim() });
    saveBasket(); openBasket();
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

/* Basket */
function lineTotal(item){
  return item.price + item.addons.reduce((s,a)=>s+ADDONS[a].price,0);
}
function renderBasket(){
  if (!$("#basketCount")) return;
  $("#basketCount").textContent = basket.length;
  $("#basketEmpty").hidden = basket.length > 0;
  const foot = document.querySelector(".basket-foot");
  if (foot) foot.hidden = basket.length === 0;
  $("#basketItems").innerHTML = basket.map((item,i)=>`
    <div class="basket-item">
      <h4>${item.name} — ${money(lineTotal(item))}</h4>
      ${item.addons.map(a=>`<p class="meta">+ ${ADDONS[a].label.replace("Add a ","")} (${money(ADDONS[a].price)})</p>`).join("")}
      <p class="meta">Gift message: ${item.giftMessage ? "“"+escapeHtml(item.giftMessage)+"”" : "— none —"}</p>
      <button class="remove" data-remove="${i}">Remove</button>
    </div>`).join("");
  $("#basketTotal").textContent = money(basket.reduce((s,i)=>s+lineTotal(i),0));
  if ($("#checkoutDetails")) $("#checkoutDetails").hidden = basket.length === 0;
  renderDeliveryDate();
  document.querySelectorAll("[data-remove]").forEach(b => b.onclick = () => {
    basket.splice(+b.dataset.remove,1); saveBasket();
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
    if (!$("#calPop").hidden && !e.target.closest("#checkoutDetails")) closeCalendar();
  });
}
function openBasket(){ $("#basketOverlay").hidden = false; $("#checkoutMsg").textContent=""; document.body.classList.add("no-scroll");
  const c = document.querySelector("[data-close-basket]"); if (c) c.focus(); }
function closeBasket(){ $("#basketOverlay").hidden = true; document.body.classList.remove("no-scroll");
  const b = $("#basketBtn"); if (b) b.focus(); }
if ($("#basketBtn")) {
  $("#basketBtn").onclick = openBasket;
  document.querySelector("[data-close-basket]").onclick = closeBasket;
  $("#basketOverlay").addEventListener("click", e => {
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
if ($("#checkoutBtn")) $("#checkoutBtn").onclick = async (e) => {
  e.stopPropagation(); /* keep the calendar this click opens from closing */
  const msg = $("#checkoutMsg");
  if (!basket.length) { msg.textContent = "Your basket is empty — add a hamper first."; return; }
  if (!deliveryDate || !isDeliverable(parseIso(deliveryDate))) {
    deliveryDate = ""; localStorage.removeItem("dh-delivery-date"); renderDeliveryDate();
    $("#delDateError").hidden = false;
    msg.textContent = "";
    openCalendar();
    try { $("#checkoutDetails").scrollIntoView({block:"nearest"}); } catch(e) {}
    return;
  }
  /* Cart attributes for Shopify checkout (gift messages ride per line item
     as line attributes; delivery date is one cart attribute). */
  const cartAttributes = [{key:"Delivery date", value: deliveryDate}];
  const cfg = window.SHOPIFY_CONFIG || {};
  if (!cfg.storeDomain || !cfg.storefrontAccessToken) {
    msg.textContent = "Online checkout is opening soon — your basket, gift message and delivery date (" + prettyDate(cartAttributes[0].value) + ") are saved here ready.";
    return;
  }
  const unmapped = basket.filter(i => !cfg.variantIds || !cfg.variantIds[i.id] || (i.addons && i.addons.length));
  if (unmapped.length) {
    msg.textContent = "Online checkout is opening soon for " + unmapped[0].name + (unmapped[0].addons && unmapped[0].addons.length ? " with add-ons" : "") + " — your basket, gift message and delivery date (" + prettyDate(deliveryDate) + ") are saved here ready.";
    return;
  }
  msg.textContent = "Connecting to Shopify checkout…";
  try {
    const lines = basket.map(i => ({
      merchandiseId: cfg.variantIds[i.id],
      quantity: 1,
      attributes: i.giftMessage ? [{key:"Gift message", value:i.giftMessage}] : []
    }));
    const query = `mutation cartCreate($input: CartInput!) {
      cartCreate(input: $input) {
        cart { id checkoutUrl }
        userErrors { field message }
      }
    }`;
    const res = await fetch(`https://${cfg.storeDomain}/api/${cfg.apiVersion}/graphql.json`, {
      method:"POST",
      headers:{"Content-Type":"application/json","X-Shopify-Storefront-Access-Token":cfg.storefrontAccessToken},
      body: JSON.stringify({query, variables:{input:{lines, attributes:cartAttributes, buyerIdentity:{countryCode:"GB"}}}})
    });
    if (!res.ok) throw new Error("Shopify responded " + res.status);
    const data = await res.json();
    const errs = data.errors || (data.data && data.data.cartCreate && data.data.cartCreate.userErrors);
    if (errs && errs.length) throw new Error(errs[0].message);
    const url = data.data.cartCreate.cart.checkoutUrl;
    if (!url) throw new Error("No checkout URL returned");
    msg.textContent = "Taking you to secure Shopify checkout…";
    location.href = url;
  } catch (err) {
    msg.textContent = "Could not reach Shopify (" + err.message + "). Your basket is saved.";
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
/* Shopify hydration (Signature test): price/image/description/contents/delivery
   from Shopify; static HTML stays as fallback if fetch fails. */
(function hydrateFromShopify(){
  const sec=document.querySelector('#productDetail[data-product-id="signature-delight"]');
  const cfg=window.SHOPIFY_CONFIG||{}; if(!sec||!cfg.storeDomain) return;
  const q=`query{product(handle:"the-signature-delight"){descriptionHtml featuredImage{url altText} contents:metafield(namespace:"custom",key:"contents"){value} delivery:metafield(namespace:"custom",key:"delivery_info"){value} variants(first:1){nodes{price{amount currencyCode}}}}}`;
  fetch(`https://${cfg.storeDomain}/api/${cfg.apiVersion}/graphql.json`,{method:"POST",headers:{"Content-Type":"application/json","X-Shopify-Storefront-Access-Token":cfg.storefrontAccessToken},body:JSON.stringify({query:q})})
  .then(r=>r.json()).then(d=>{const p=d.data&&d.data.product; if(!p)return;
    const v=p.variants.nodes[0]; if(v){const el=sec.querySelector(".price"); if(el)el.textContent="£"+Number(v.price.amount).toFixed(2).replace(/\.00$/,"");}
    if(p.featuredImage){const img=sec.querySelector(".p-hero"); if(img){img.src=p.featuredImage.url; if(p.featuredImage.altText)img.alt=p.featuredImage.altText;}}
    const accs=sec.querySelectorAll(".p-acc");
    if(p.contents){try{const items=JSON.parse(p.contents.value); const ul=sec.querySelector("ul.contents");
      if(ul&&items.length){const keeps=[...ul.querySelectorAll("li.keepsake")]; ul.innerHTML="";
        items.forEach(t=>{const li=document.createElement("li");li.textContent=t;ul.appendChild(li);});
        keeps.forEach(li=>ul.appendChild(li));
        const meta=sec.querySelector(".p-acc-meta"); if(meta)meta.textContent=(items.length+keeps.length)+" items";}}catch(e){}}
    if(p.descriptionHtml&&accs[1]){const b=accs[1].querySelector(".p-acc-body"); if(b)b.innerHTML=p.descriptionHtml;}
    if(p.delivery&&accs[2]){const b=accs[2].querySelector(".p-acc-body"); if(b){const first=b.querySelector("p"); if(first)first.textContent=p.delivery.value;}}
  }).catch(()=>{});
})();
