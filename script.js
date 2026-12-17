let products = [
  { id:1,  name:"Bananas",         emoji:"🍌", category:"fruits",    price:49,  mrp:65,  weight:"6 pcs · 500g",  disc:25 },
  { id:2,  name:"Red Apples",      emoji:"🍎", category:"fruits",    price:89,  mrp:120, weight:"4 pcs · 500g",  disc:26 },
  { id:3,  name:"Watermelon",      emoji:"🍉", category:"fruits",    price:79,  mrp:99,  weight:"1 pc · ~2kg",   disc:20 },
  { id:4,  name:"Grapes",          emoji:"🍇", category:"fruits",    price:69,  mrp:90,  weight:"500g",          disc:23 },
  { id:5,  name:"Mango",           emoji:"🥭", category:"fruits",    price:99,  mrp:130, weight:"2 pcs · 400g",  disc:24 },
  { id:6,  name:"Orange",          emoji:"🍊", category:"fruits",    price:59,  mrp:75,  weight:"4 pcs · 600g",  disc:21 },
  { id:7,  name:"Strawberries",    emoji:"🍓", category:"fruits",    price:129, mrp:160, weight:"200g punnet",   disc:19 },
  { id:8,  name:"Pineapple",       emoji:"🍍", category:"fruits",    price:69,  mrp:89,  weight:"1 pc · ~800g",  disc:22 },
  { id:9,  name:"Tomatoes",        emoji:"🍅", category:"vegetables",price:29,  mrp:40,  weight:"500g",          disc:28 },
  { id:10, name:"Broccoli",        emoji:"🥦", category:"vegetables",price:49,  mrp:65,  weight:"1 pc · 300g",   disc:25 },
  { id:11, name:"Carrots",         emoji:"🥕", category:"vegetables",price:35,  mrp:50,  weight:"500g",          disc:30 },
  { id:12, name:"Onions",          emoji:"🧅", category:"vegetables",price:25,  mrp:35,  weight:"500g",          disc:29 },
  { id:13, name:"Potatoes",        emoji:"🥔", category:"vegetables",price:30,  mrp:45,  weight:"1kg",           disc:33 },
  { id:14, name:"Spinach",         emoji:"🥬", category:"vegetables",price:19,  mrp:30,  weight:"200g",          disc:37 },
  { id:15, name:"Capsicum",        emoji:"🫑", category:"vegetables",price:39,  mrp:55,  weight:"3 pcs · 300g",  disc:29 },
  { id:16, name:"Cucumber",        emoji:"🥒", category:"vegetables",price:22,  mrp:30,  weight:"2 pcs · 400g",  disc:27 },
  { id:17, name:"Full Cream Milk", emoji:"🥛", category:"dairy",     price:62,  mrp:68,  weight:"1 Litre",       disc:9  },
  { id:18, name:"Paneer",          emoji:"🧀", category:"dairy",     price:89,  mrp:110, weight:"200g",          disc:19 },
  { id:19, name:"Curd",            emoji:"🍶", category:"dairy",     price:45,  mrp:55,  weight:"400g",          disc:18 },
  { id:20, name:"Butter",          emoji:"🧈", category:"dairy",     price:55,  mrp:65,  weight:"100g",          disc:15 },
  { id:21, name:"Eggs",            emoji:"🥚", category:"dairy",     price:79,  mrp:90,  weight:"6 pcs",         disc:12 },
  { id:22, name:"Cheese Slices",   emoji:"🫕", category:"dairy",     price:99,  mrp:120, weight:"200g",          disc:18 },
  { id:23, name:"Potato Chips",    emoji:"🍟", category:"snacks",    price:30,  mrp:35,  weight:"90g",           disc:14 },
  { id:24, name:"Biscuits",        emoji:"🍪", category:"snacks",    price:25,  mrp:30,  weight:"150g",          disc:17 },
  { id:25, name:"Popcorn",         emoji:"🍿", category:"snacks",    price:40,  mrp:50,  weight:"100g",          disc:20 },
  { id:26, name:"Namkeen Mix",     emoji:"🥜", category:"snacks",    price:35,  mrp:45,  weight:"200g",          disc:22 },
  { id:27, name:"Chocolate Bar",   emoji:"🍫", category:"snacks",    price:55,  mrp:70,  weight:"40g",           disc:21 },
  { id:28, name:"Orange Juice",    emoji:"🧃", category:"beverages", price:75,  mrp:90,  weight:"1 Litre",       disc:17 },
  { id:29, name:"Cold Coffee",     emoji:"☕", category:"beverages", price:55,  mrp:70,  weight:"200ml",         disc:21 },
  { id:30, name:"Coconut Water",   emoji:"🥥", category:"beverages", price:45,  mrp:60,  weight:"200ml",         disc:25 },
  { id:31, name:"Lemonade",        emoji:"🍋", category:"beverages", price:30,  mrp:40,  weight:"250ml",         disc:25 },
  { id:32, name:"Energy Drink",    emoji:"⚡", category:"beverages", price:99,  mrp:120, weight:"250ml",         disc:18 },
  { id:33, name:"Wheat Bread",     emoji:"🍞", category:"bakery",    price:45,  mrp:55,  weight:"400g",          disc:18 },
  { id:34, name:"Croissant",       emoji:"🥐", category:"bakery",    price:35,  mrp:45,  weight:"2 pcs",         disc:22 },
  { id:35, name:"Muffin",          emoji:"🧁", category:"bakery",    price:40,  mrp:50,  weight:"2 pcs",         disc:20 },
  { id:36, name:"Pav Buns",        emoji:"🍔", category:"bakery",    price:25,  mrp:30,  weight:"6 pcs",         disc:17 },
  { id:37, name:"Shampoo",         emoji:"🧴", category:"personal",  price:149, mrp:199, weight:"200ml",         disc:25 },
  { id:38, name:"Toothpaste",      emoji:"🪥", category:"personal",  price:79,  mrp:95,  weight:"150g",          disc:17 },
  { id:39, name:"Hand Wash",       emoji:"🧼", category:"personal",  price:89,  mrp:110, weight:"250ml",         disc:19 },
  { id:40, name:"Face Wash",       emoji:"💆", category:"personal",  price:129, mrp:160, weight:"100ml",         disc:19 },
  { id:41, name:"Dish Soap",       emoji:"🫧", category:"household", price:55,  mrp:70,  weight:"500ml",         disc:21 },
  { id:42, name:"Floor Cleaner",   emoji:"🧹", category:"household", price:89,  mrp:110, weight:"1 Litre",       disc:19 },
  { id:43, name:"Tissue Paper",    emoji:"🧻", category:"household", price:99,  mrp:120, weight:"200 pulls",     disc:18 },
  { id:44, name:"Garbage Bags",    emoji:"🗑️", category:"household", price:49,  mrp:65,  weight:"30 pcs",        disc:25 },
  { id:45, name:"Vanilla Cone",    emoji:"🍦", category:"icecream",  price:30,  mrp:40,  weight:"1 pc · 90ml",   disc:25 },
  { id:46, name:"Choco Bar",       emoji:"🍫", category:"icecream",  price:40,  mrp:50,  weight:"1 pc · 60ml",   disc:20 },
  { id:47, name:"Mango Kulfi",     emoji:"🍧", category:"icecream",  price:35,  mrp:45,  weight:"1 pc · 80ml",   disc:22 },
  { id:48, name:"Ice Cream Tub",   emoji:"🍨", category:"icecream",  price:149, mrp:199, weight:"500ml",         disc:25 },
];

let cart = {};
let currentCategory = "all";
let deliveryAddress = {label:"Home", addressLine:"Hyderabad, Telangana"};
let firebaseAuth = null;
let isFirebaseConfigured = false;
let catalogUnsubscribe = null;

function renderProducts(list) {
  const grid = document.getElementById("products-grid");
  document.getElementById("product-count").textContent = `${list.length} items`;

  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:80px 20px;color:#8a8a8a">
      <div style="font-size:3rem;margin-bottom:12px">🔍</div>
      <p style="font-weight:700;font-size:1rem;color:#1c1c1c">No products found</p>
      <small>Try a different search or category</small>
    </div>`;
    return;
  }

  grid.innerHTML = list.map(p => `
  <div class="product-card">
      <div class="p-img">
        <div class="p-emoji">${p.emoji}</div>
        <div class="p-disc">${p.disc}% OFF</div>
        <button class="p-wishlist" aria-label="Add ${p.name} to wishlist"><i class="fas fa-heart"></i></button>
      </div>
      <div class="p-body">
        <div class="p-mins"><i class="fas fa-bolt"></i> AREA ESTIMATE</div>
        <div class="p-name">${p.name}</div>
        <div class="p-weight">${p.weight}</div>
        <div class="p-footer">
          <div class="p-prices">
            <span class="p-price">₹${p.price}</span>
            <span class="p-mrp">₹${p.mrp}</span>
          </div>
          <div id="btn-${p.id}">${getBtnHTML(p.id)}</div>
        </div>
      </div>
    </div>
  `).join("");
}

function getBtnHTML(id) {
  const qty = cart[id]?.qty || 0;
  if (!qty) return `<button class="add-btn" onclick="addToCart(${id})">ADD</button>`;
  return `<div class="qty-ctrl">
    <button onclick="changeQty(${id},-1)">−</button>
    <span>${qty}</span>
    <button onclick="changeQty(${id},1)">+</button>
  </div>`;
}

function addToCart(id) {
  cart[id] = { ...products.find(p => p.id === id), qty: 1 };
  updateUI(id);
}

function changeQty(id, delta) {
  if (!cart[id]) return;
  cart[id].qty += delta;
  if (cart[id].qty <= 0) delete cart[id];
  updateUI(id);
}

function updateUI(id) {
  const el = document.getElementById(`btn-${id}`);
  if (el) el.innerHTML = getBtnHTML(id);
  syncCart();
}

function syncCart() {
  const items = Object.values(cart);
  const qty = items.reduce((s, i) => s + i.qty, 0);
  const sub = items.reduce((s, i) => s + i.price * i.qty, 0);
  const grand = sub + 5;

  document.getElementById("cart-count").textContent = qty;
  document.getElementById("nav-cart-price").textContent = qty ? `₹${grand}` : "₹0";

  renderCartPanel(items, sub, grand);
  renderCartDrawer(items, sub, grand);

  const bar = document.getElementById("bottom-bar");
  if (qty > 0) {
    bar.style.display = "flex";
    document.getElementById("bottom-count").textContent = `${qty} item${qty > 1 ? "s" : ""}`;
    document.getElementById("bottom-price").textContent = `₹${grand}`;
  } else {
    bar.style.display = "none";
  }
}

function renderCartPanel(items, sub, grand) {
  const container = document.getElementById("cart-panel-items");
  const footer = document.getElementById("cart-panel-footer");

  if (!items.length) {
    container.innerHTML = `<div class="cp-empty">
      <div class="cp-empty-icon">🛒</div>
      <p>Your cart is empty</p>
      <small>Add items to get started</small>
    </div>`;
    footer.style.display = "none";
    return;
  }

  container.innerHTML = items.map(i => `
    <div class="cp-item">
      <div class="cp-item-emoji">${i.emoji}</div>
      <div class="cp-item-info">
        <div class="cp-item-name">${i.name}</div>
        <div class="cp-item-price">₹${i.price} × ${i.qty} = ₹${i.price * i.qty}</div>
      </div>
      <div class="qty-ctrl">
        <button onclick="changeQty(${i.id},-1)">−</button>
        <span>${i.qty}</span>
        <button onclick="changeQty(${i.id},1)">+</button>
      </div>
    </div>
  `).join("");

  document.getElementById("item-total").textContent = `₹${sub}`;
  document.getElementById("grand-total").textContent = `₹${grand}`;
  const totalQty = items.reduce((s, i) => s + i.qty, 0);
  document.getElementById("checkout-count").textContent = totalQty;
  document.getElementById("checkout-price").textContent = `₹${grand}`;
  footer.style.display = "block";
}

function renderCartDrawer(items, sub, grand) {
  const container = document.getElementById("cart-drawer-items");
  const footer = document.getElementById("cart-drawer-footer");

  if (!items.length) {
    container.innerHTML = `<div class="cp-empty" style="padding:40px 0">
      <div class="cp-empty-icon">🛒</div><p>Cart is empty</p>
    </div>`;
    footer.style.display = "none";
    return;
  }

  container.innerHTML = items.map(i => `
    <div class="cp-item">
      <div class="cp-item-emoji">${i.emoji}</div>
      <div class="cp-item-info">
        <div class="cp-item-name">${i.name}</div>
        <div class="cp-item-price">₹${i.price} × ${i.qty} = ₹${i.price * i.qty}</div>
      </div>
      <div class="qty-ctrl">
        <button onclick="changeQty(${i.id},-1)">−</button>
        <span>${i.qty}</span>
        <button onclick="changeQty(${i.id},1)">+</button>
      </div>
    </div>
  `).join("");

  document.getElementById("drawer-subtotal").textContent = `₹${grand}`;
  footer.style.display = "block";
}

function toggleCart() {
  document.getElementById("cart-drawer").classList.toggle("open");
  document.getElementById("cart-overlay").classList.toggle("open");
}

function checkout() {
  if (!Object.keys(cart).length) return;
  if (!customerCoordinates) { setServiceStatus("Select a serviceable location before placing an order.","unserviceable"); openModal("location-modal"); return; }
  if (!firebaseAuth?.currentUser) { openModal("login-modal"); return; }
  const orderAddress={...deliveryAddress,...customerCoordinates};
  import("./services/orders.js").then(({placeOrder})=>placeOrder(Object.values(cart).map(p=>({id:p.id,qty:p.qty})),orderAddress)).then(order=>{
    document.getElementById("cart-drawer").classList.remove("open");
    document.getElementById("cart-overlay").classList.remove("open");
    document.getElementById("order-num").textContent=order.orderId.slice(-8).toUpperCase();
    document.querySelector("#order-modal .modal-sub").textContent="Your order is placed. We'll update its progress here.";
    openModal("order-modal"); clearCart();
  }).catch(e=>alert(e.message));
}

function clearCart() {
  cart = {};
  syncCart();
  document.querySelectorAll("[id^='btn-']").forEach(el => {
    const id = parseInt(el.id.replace("btn-", ""));
    el.innerHTML = getBtnHTML(id);
  });
}

function filterCategory(cat, el) {
  currentCategory = cat;
  document.querySelectorAll(".sidebar-item").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".category-card").forEach(s => s.classList.toggle("active",s.dataset.category===cat));
  document.querySelectorAll(".aisle-link").forEach(s => s.classList.toggle("active",s.dataset.aisle===cat));
  if(el) el.classList.add("active");
  const labels = {
    all:"All Products", fruits:"Fresh Fruits", vegetables:"Fresh Vegetables",
    dairy:"Dairy & Eggs", snacks:"Snacks & Munchies", beverages:"Cold Drinks & Juices",
    bakery:"Bakery & Breads", personal:"Personal Care", household:"Household Essentials",
    icecream:"Ice Creams & Frozen","bath-body":"Bath & Body",hair:"Hair","beauty-cosmetics":"Beauty & Cosmetics","feminine-hygiene":"Feminine Hygiene","baby-care":"Baby Care","health-pharma":"Health & Pharma","sexual-wellness":"Sexual Wellness","atta-rice-dal":"Atta, Rice & Dal","oil-ghee-masala":"Oil, Ghee & Masala","dry-fruits-cereals":"Dry Fruits & Cereals","meat-fish":"Chicken, Meat & Fish",kitchenware:"Kitchenware & Appliances","sweets-chocolates":"Sweets & Chocolates","tea-coffee":"Tea, Coffee & Milk Drinks","instant-food":"Instant Food","sauces-spreads":"Sauces & Spreads","paan-corner":"Paan Corner","cleaners-repellents":"Cleaners & Repellents",electronics:"Electronics","stationery-games":"Stationery & Games","print-store":"Print Store","gift-cards":"E-Gift Cards","rakhi-gifts":"Rakhi Gifts"
  };
  document.getElementById("section-title").textContent = labels[cat] || "Products";
  document.getElementById("products-grid").scrollIntoView({behavior:"smooth",block:"start"});
  applyFilters();
}

document.querySelectorAll(".category-card").forEach(button=>button.addEventListener("click",()=>filterCategory(button.dataset.category,button)));
document.querySelectorAll(".aisle-link").forEach(button=>button.addEventListener("click",()=>filterCategory(button.dataset.aisle,button)));
document.getElementById("see-all-categories").addEventListener("click",event=>{
  const grid=document.getElementById("category-chip-grid"),expanded=grid.classList.toggle("expanded");
  event.currentTarget.setAttribute("aria-expanded",String(expanded));
  event.currentTarget.innerHTML=expanded?'Show less <i class="fas fa-arrow-up"></i>':'See all <i class="fas fa-arrow-right"></i>';
});

document.getElementById("search-input").addEventListener("input", applyFilters);

function applyFilters() {
  const q = document.getElementById("search-input").value.toLowerCase().trim();
  let list = products;
  const aliases={"bath-body":"personal",hair:"personal","beauty-cosmetics":"personal","feminine-hygiene":"personal","baby-care":"personal","health-pharma":"personal","sexual-wellness":"personal","cleaners-repellents":"household"};
  if (currentCategory === "vegetables") list=list.filter(p=>["vegetables","fruits"].includes(p.category));
  else if (currentCategory !== "all") list = list.filter(p => p.category === (aliases[currentCategory]||currentCategory));
  if (q) list = list.filter(p => p.name.toLowerCase().includes(q));
  renderProducts(list);
}

let customerCoordinates = null;
let activeServiceStores = [];
let serviceStoresLoaded = false;
let pendingLocationCoordinates = null;
function setServiceStatus(message, state="") {
  const status=document.getElementById("location-service-status");
  if (!status) return;
  status.textContent=message;
  status.classList.toggle("is-serviceable",state==="serviceable");
  status.classList.toggle("is-unserviceable",state==="unserviceable");
}
function distanceKm(a,b) {
  const rad=n=>n*Math.PI/180, dLat=rad(b.lat-a.lat), dLng=rad(b.lng-a.lng);
  const h=Math.sin(dLat/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dLng/2)**2;
  return 6371*2*Math.atan2(Math.sqrt(h),Math.sqrt(1-h));
}
function assessServiceability(coords) {
  if(!serviceStoresLoaded){pendingLocationCoordinates=coords;setServiceStatus("Checking which BUYIT stores serve your location…");return;}
  pendingLocationCoordinates=null;
  const covered=activeServiceStores.some(store=>{
    const lat=Number(store.lat),lng=Number(store.lng);
    return store.active===true&&Number.isFinite(lat)&&Number.isFinite(lng)&&
      distanceKm(coords,{lat,lng})<=Number(store.serviceRadiusKm||5);
  });
  const label=`${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}`;
  document.getElementById("location-text").textContent=covered?"Location confirmed":"Not serviceable";
  if (covered) {
    localStorage.setItem("buyit-customer-location",JSON.stringify(coords));
    setServiceStatus("Great news! An officially listed BUYIT store serves your location.","serviceable");
    window.setTimeout(()=>closeModal("location-modal"),1500);
  } else {
    localStorage.removeItem("buyit-customer-location");
    setServiceStatus("Sorry, BUYIT is not serviceable at this location yet. We’ll update coverage when a store is officially added.","unserviceable");
  }
  customerCoordinates=covered?coords:null;
  if(!covered) document.getElementById("location-text").setAttribute("aria-label",`Not serviceable near ${label}`);
}
function requestCustomerLocation() {
  if(!navigator.geolocation){setServiceStatus("Location access is not supported by this browser. You can skip for now.","unserviceable");return;}
  setServiceStatus("Waiting for location permission…");
  navigator.geolocation.getCurrentPosition(position=>{
    assessServiceability({lat:position.coords.latitude,lng:position.coords.longitude});
  },error=>{
    const message=error.code===1?"Location permission was denied. You can enable it in browser settings or skip for now.":"Could not get your location. Please try again or skip for now.";
    setServiceStatus(message,"unserviceable");
  },{enableHighAccuracy:false,timeout:12000,maximumAge:300000});
}
function skipLocation() {
  document.getElementById("location-text").textContent="Not serviceable";
  setServiceStatus("Location skipped. Serviceability is not confirmed; choose a location before ordering.","unserviceable");
  closeModal("location-modal");
}
function beginLocationSetup() {
  const saved=localStorage.getItem("buyit-customer-location");
  if(saved){checkSavedLocation();return;}
  openModal("location-modal");
}
function checkSavedLocation() {
  try {
    const coords=JSON.parse(localStorage.getItem("buyit-customer-location")||"null");
    if(coords&&Number.isFinite(coords.lat)&&Number.isFinite(coords.lng)) assessServiceability(coords);
  } catch { localStorage.removeItem("buyit-customer-location"); }
}

function sendOTP() {
  if (!isFirebaseConfigured) { alert("Phone sign-in is available when BUYIT is opened from its configured website."); return; }
  location.href="login.html";
}

function openModal(id) { document.getElementById(id).classList.add("open"); }
function closeModal(id) { document.getElementById(id).classList.remove("open"); }
function closeModalOutside(e, id) { if (e.target.id === id) closeModal(id); }

// duplicate strip for seamless marquee
const strip = document.querySelector(".strip-inner");
if (strip) strip.innerHTML += strip.innerHTML;

// Play the brand intro when the page opens and when a mobile app returns to it.
const launchSplash = document.getElementById("launch-splash");
if (launchSplash) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let splashTimer;
  function playLaunchSplash() {
    window.clearTimeout(splashTimer);
    launchSplash.classList.remove("is-leaving");
    launchSplash.setAttribute("aria-hidden", "false");
    launchSplash.classList.add("is-replaying");
    void launchSplash.offsetWidth;
    launchSplash.classList.remove("is-replaying");
    splashTimer = window.setTimeout(() => {
      launchSplash.classList.add("is-leaving");
      launchSplash.setAttribute("aria-hidden", "true");
    }, reducedMotion ? 900 : 2200);
  }
  splashTimer = window.setTimeout(() => {
    launchSplash.classList.add("is-leaving");
    launchSplash.setAttribute("aria-hidden", "true");
  }, reducedMotion ? 900 : 2200);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") playLaunchSplash();
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) playLaunchSplash();
  });
}
window.setTimeout(beginLocationSetup,2750);

renderProducts(products);

// The storefront remains usable from a local file for browsing. Firebase's
// browser modules are loaded only when the app is served from a web origin.
if (location.protocol !== "file:") {
  import("./firebase/config.js").then(async config=>{
    isFirebaseConfigured=config.isFirebaseConfigured;
    if(!isFirebaseConfigured) { serviceStoresLoaded=true;if(pendingLocationCoordinates)assessServiceability(pendingLocationCoordinates);return; }
    const client=await import("./firebase/client.js");
    firebaseAuth=client.auth;
    const coverage=await import("./services/serviceability.js");
    coverage.subscribeActiveStores(stores=>{
      activeServiceStores=stores;serviceStoresLoaded=true;
      if(pendingLocationCoordinates)assessServiceability(pendingLocationCoordinates);
      else if(localStorage.getItem("buyit-customer-location"))checkSavedLocation();
    },error=>{console.error("Store coverage could not be loaded",error);serviceStoresLoaded=true;activeServiceStores=[];if(pendingLocationCoordinates)assessServiceability(pendingLocationCoordinates);});
    const catalog=await import("./services/catalog.js");
    catalogUnsubscribe=catalog.subscribeProducts(remote=>{
      products=remote.map(p=>({id:p.id,emoji:p.emoji||"🛍️",category:p.category||"all",weight:p.variantLabel||p.unit||"1 pack",mrp:p.mrp??p.price,disc:p.discountPercent||0,...p}));
      applyFilters();
    },error=>console.error("Product subscription failed",error));
  }).catch(error=>console.warn("Live catalogue unavailable; showing the local browsing catalogue.",error));
} else {
  serviceStoresLoaded=true;
}
