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

let cart = (()=>{
  try {
    const saved=JSON.parse(localStorage.getItem("buyit-cart")||"{}"),restored={};
    for(const [id,item] of Object.entries(saved)){
      const product=products.find(p=>String(p.id)===String(id)),qty=Number(item?.qty);
      if(Number.isInteger(qty)&&qty>0&&qty<100)restored[id]={...(product||item),id:product?.id||item?.id||id,qty};
    }
    return restored;
  } catch { return {}; }
})();
let wishlist = new Set((()=>{try{return JSON.parse(localStorage.getItem("buyit-wishlist")||"[]").map(String);}catch{return [];}})());
let currentCategory = new URLSearchParams(location.search).get("category")||"all";
let wishlistOnly = false;
let currentSort = "relevance";
let deliveryAddress = {label:"Home", addressLine:"Hyderabad, Telangana"};
let firebaseAuth = null;
let authReady = Promise.resolve(null);
let customerOrders = [];
let focusedProductId = null;
let appliedCoupon = null;
let isFirebaseConfigured = false;
let catalogUnsubscribe = null;
const categoryImages={
  fruits:"https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=640&q=85",
  vegetables:"https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=640&q=85",
  dairy:"https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=640&q=85",
  snacks:"https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=640&q=85",
  beverages:"https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=640&q=85",
  bakery:"https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=640&q=85",
  household:"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=640&q=85",
  personal:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=640&q=85",
  icecream:"https://images.unsplash.com/photo-1501446529957-6226bd447c46?auto=format&fit=crop&w=640&q=85"
};
function escapeHtml(value=""){return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));}

function renderProducts(list) {
  const grid = document.getElementById("products-grid");
  document.getElementById("product-count").textContent = `${list.length} items`;

  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:80px 20px;color:#8a8a8a">
      <div style="font-size:3rem;margin-bottom:12px">${wishlistOnly?"♡":"🔍"}</div>
      <p style="font-weight:700;font-size:1rem;color:#1c1c1c">${wishlistOnly?"Your wishlist is empty":"No products found"}</p>
      <small>${wishlistOnly?"Save products with the heart button to find them here":"Try a different search or category"}</small>
    </div>`;
    return;
  }

  grid.innerHTML = list.map(p => {
  const imageUrl=typeof p.imageUrl==="string"&&p.imageUrl.startsWith("https://")?p.imageUrl:(categoryImages[p.category]||"");
  return `
  <div class="product-card">
      <div class="p-img">
        ${imageUrl?`<img class="p-product-image" src="${escapeHtml(imageUrl)}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false">`:""}
        <div class="p-emoji" ${imageUrl?"hidden":""}>${escapeHtml(p.emoji||"🛍️")}</div>
        <div class="p-disc">${Number(p.disc)||0}% OFF</div>
        <button class="p-wishlist ${wishlist.has(String(p.id))?"is-saved":""}" onclick="toggleWishlistItem(decodeURIComponent('${encodeURIComponent(String(p.id))}'))" aria-label="${wishlist.has(String(p.id))?"Remove":"Add"} ${escapeHtml(p.name)} ${wishlist.has(String(p.id))?"from":"to"} wishlist" aria-pressed="${wishlist.has(String(p.id))}"><i class="fas fa-heart"></i></button>
      </div>
      <div class="p-body">
        <div class="p-mins"><i class="fas fa-bolt"></i> AREA ESTIMATE</div>
        <div class="p-name" role="button" tabindex="0" onclick="openProductDetails(decodeURIComponent('${encodeURIComponent(String(p.id))}'))" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openProductDetails(decodeURIComponent('${encodeURIComponent(String(p.id))}'))}">${escapeHtml(p.name)}</div>
        <div class="p-weight">${escapeHtml(p.weight)}</div>
        <div class="p-footer">
          <div class="p-prices">
            <span class="p-price">₹${Number(p.price)||0}</span>
            <span class="p-mrp">₹${Number(p.mrp)||0}</span>
          </div>
          <div id="btn-${p.id}">${getBtnHTML(p.id)}</div>
        </div>
      </div>
    </div>
  `}).join("");
}

function getBtnHTML(id) {
  const qty = cart[id]?.qty || 0;
  const safeId=encodeURIComponent(String(id));
  if (!qty) return `<button class="add-btn" onclick="addToCart(decodeURIComponent('${safeId}'))">ADD</button>`;
  return `<div class="qty-ctrl">
    <button onclick="changeQty(decodeURIComponent('${safeId}'),-1)">−</button>
    <span>${qty}</span>
    <button onclick="changeQty(decodeURIComponent('${safeId}'),1)">+</button>
  </div>`;
}

function openProductDetails(id){
  const product=products.find(item=>String(item.id)===String(id));if(!product)return;
  focusedProductId=String(product.id);
  const imageUrl=typeof product.imageUrl==="string"&&product.imageUrl.startsWith("https://")?product.imageUrl:(categoryImages[product.category]||"");
  document.getElementById("detail-image").innerHTML=imageUrl?`<img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(product.name)}">`:`<span>${escapeHtml(product.emoji||"🛍️")}</span>`;
  document.getElementById("detail-brand").textContent=product.brand||"BUYIT FAVOURITE";
  document.getElementById("detail-name").textContent=product.name;
  document.getElementById("detail-description").textContent=product.description||`${product.name} selected for your everyday basket. Final availability is confirmed for your store at checkout.`;
  document.getElementById("detail-price").textContent=`₹${Number(product.price)||0}`;
  document.getElementById("detail-mrp").textContent=Number(product.mrp)>Number(product.price)?`₹${product.mrp}`:"";
  document.getElementById("detail-discount").textContent=Number(product.disc)>0?`${Number(product.disc)}% off`:"";
  document.getElementById("detail-availability").textContent=customerCoordinates?"Your delivery area is serviceable. Store stock is confirmed when you place your order.":"Set your location to check whether delivery is available.";
  const related=products.filter(item=>String(item.id)!==String(product.id)&&item.category===product.category).slice(0,4);
  document.getElementById("detail-related").innerHTML=related.length?`<b>You might also like</b><div>${related.map(item=>`<button type="button" onclick="openProductDetails(decodeURIComponent('${encodeURIComponent(String(item.id))}'))"><span>${escapeHtml(item.emoji||"🛍️")}</span>${escapeHtml(item.name)}</button>`).join("")}</div>`:"";
  document.getElementById("detail-add").onclick=()=>{addToCart(focusedProductId);closeModal("product-detail-modal");};
  document.getElementById("detail-buy").onclick=()=>{addToCart(focusedProductId);closeModal("product-detail-modal");document.getElementById("cart-drawer").classList.add("open");document.getElementById("cart-overlay").classList.add("open");};
  openModal("product-detail-modal");
}

function addToCart(id) {
  const product=products.find(p=>String(p.id)===String(id));if(!product)return;
  cart[id] = { ...product, qty: (cart[id]?.qty||0)+1 };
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
  try { localStorage.setItem("buyit-cart",JSON.stringify(cart)); } catch {}
  const items = Object.values(cart);
  const qty = items.reduce((s, i) => s + i.qty, 0);
  const sub = items.reduce((s, i) => s + i.price * i.qty, 0);
  const discount=appliedCoupon?calculateCouponDiscount(appliedCoupon,sub):0;
  const grand = Math.max(0,sub-discount) + 5;

  document.getElementById("cart-count").textContent = qty;
  document.getElementById("nav-cart-price").textContent = qty ? `₹${grand}` : "₹0";

  renderCartPanel(items, sub, grand,discount);
  renderCartDrawer(items, sub, grand,discount);

  const bar = document.getElementById("bottom-bar");
  if (qty > 0) {
    bar.style.display = "flex";
    document.getElementById("bottom-count").textContent = `${qty} item${qty > 1 ? "s" : ""}`;
    document.getElementById("bottom-price").textContent = `₹${grand}`;
  } else {
    bar.style.display = "none";
  }
}

function calculateCouponDiscount(coupon,subtotal){
  if(!coupon||subtotal<coupon.minimumSubtotal)return 0;
  let discount=coupon.discountType==="percent"?subtotal*coupon.value/100:coupon.value;
  if(coupon.maxDiscount>0)discount=Math.min(discount,coupon.maxDiscount);
  return Math.max(0,Math.min(subtotal,Math.floor(discount)));
}
function syncCouponFields(discount=0){
  ["panel","drawer"].forEach(place=>{
    const input=document.getElementById(`coupon-code-${place}`),status=document.getElementById(`coupon-status-${place}`),row=document.getElementById(`${place}-discount-row`),amount=document.getElementById(`${place}-coupon-discount`);
    if(input&&appliedCoupon)input.value=appliedCoupon.code;
    if(status)status.textContent=appliedCoupon?`Applied ${appliedCoupon.code} · −₹${discount}`:"";
    if(row)row.hidden=!discount;if(amount)amount.textContent=`−₹${discount}`;
  });
}

function renderCartPanel(items, sub, grand,discount=0) {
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
        <button onclick="changeQty(decodeURIComponent('${encodeURIComponent(String(i.id))}'),-1)">−</button>
        <span>${i.qty}</span>
        <button onclick="changeQty(decodeURIComponent('${encodeURIComponent(String(i.id))}'),1)">+</button>
      </div>
    </div>
  `).join("");

  document.getElementById("item-total").textContent = `₹${sub}`;
  syncCouponFields(discount);
  document.getElementById("grand-total").textContent = `₹${grand}`;
  const totalQty = items.reduce((s, i) => s + i.qty, 0);
  document.getElementById("checkout-count").textContent = totalQty;
  document.getElementById("checkout-price").textContent = `₹${grand}`;
  footer.style.display = "block";
}

function renderCartDrawer(items, sub, grand,discount=0) {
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
        <button onclick="changeQty(decodeURIComponent('${encodeURIComponent(String(i.id))}'),-1)">−</button>
        <span>${i.qty}</span>
        <button onclick="changeQty(decodeURIComponent('${encodeURIComponent(String(i.id))}'),1)">+</button>
      </div>
    </div>
  `).join("");

  document.getElementById("drawer-subtotal").textContent = `₹${sub}`;
  document.getElementById("drawer-total").textContent = `₹${grand}`;
  syncCouponFields(discount);
  footer.style.display = "block";
}

function toggleCart() {
  document.getElementById("cart-drawer").classList.toggle("open");
  document.getElementById("cart-overlay").classList.toggle("open");
}

async function checkout() {
  if (!Object.keys(cart).length) return;
  if (!customerCoordinates) { setServiceStatus("Select a serviceable location before placing an order.","unserviceable"); openModal("location-modal"); return; }
  await authReady;
  if (!firebaseAuth?.currentUser) { openModal("login-modal"); return; }
  const paymentMethod=document.getElementById("payment-method-drawer")?.value||document.getElementById("payment-method-panel")?.value||"razorpay";
  const checkoutButtons=[...document.querySelectorAll(".checkout-btn")];checkoutButtons.forEach(button=>button.disabled=true);
  const orderAddress={...deliveryAddress,...customerCoordinates};let order;
  try {
    const [{placeOrder},payments]=await Promise.all([import("./services/orders.js"),import("./services/payments.js")]);
    order=await placeOrder(Object.values(cart).map(p=>({id:p.id,qty:p.qty})),orderAddress,paymentMethod,appliedCoupon?.code||"");
    if(paymentMethod==="cod"){
      completeCheckout(order,"Order placed. Cash on delivery selected.");return;
    }
    let payment,loaded;
    try{payment=await payments.createRazorpayOrder(order.orderId);loaded=await payments.loadRazorpayCheckout();}
    catch(error){await payments.failUnpaidOrder(order.orderId).catch(()=>{});throw error;}
    if(!loaded||!window.Razorpay){await payments.failUnpaidOrder(order.orderId).catch(()=>{});throw new Error("Razorpay checkout is unavailable. Please try again.");}
    let verificationStarted=false;
    const checkout=new window.Razorpay({key:payment.keyId,amount:payment.amount,currency:payment.currency,order_id:payment.id,name:"BUYIT",description:"Quick-commerce order",prefill:{contact:firebaseAuth.currentUser.phoneNumber||""},theme:{color:getComputedStyle(document.documentElement).getPropertyValue("--primary").trim()},
      handler:async response=>{verificationStarted=true;try{await payments.verifyRazorpayPayment({orderId:order.orderId,paymentId:response.razorpay_payment_id,signature:response.razorpay_signature});completeCheckout(order,"Payment verified. Your order is confirmed.");}catch(error){alert(`Payment was received but could not be verified yet. Keep order ${order.orderId} for support. ${error.message||""}`);}},
      modal:{ondismiss:()=>{if(!verificationStarted)payments.failUnpaidOrder(order.orderId).catch(()=>{});}}
    });
    checkout.on("payment.failed",response=>{payments.failUnpaidOrder(order.orderId).catch(()=>{});alert(response.error?.description||"Payment failed. Your order was cancelled and reserved stock released.");});
    checkout.open();
  } catch(error){alert(error.message||"Checkout could not be completed.");}
  finally{checkoutButtons.forEach(button=>button.disabled=false);}
}

function completeCheckout(order,message){
    document.getElementById("cart-drawer").classList.remove("open");
    document.getElementById("cart-overlay").classList.remove("open");
    document.getElementById("order-num").textContent=order.orderId.slice(-8).toUpperCase();
    document.querySelector("#order-modal .modal-sub").textContent=message;
    openModal("order-modal"); clearCart();
}

async function openAccount(){
  await authReady;
  document.getElementById("account-phone").textContent=firebaseAuth?.currentUser?.phoneNumber||"Sign in to access orders and saved details.";
  openModal("account-modal");loadCustomerOrders();
}
function openProfileSection(title){if(window.showToast)window.showToast(`${title} settings are coming soon.`,"info");}
function setAppearance(mode){
  document.documentElement.dataset.appearance="light";
  try{localStorage.setItem("buyit-appearance","light");}catch{}
  document.querySelectorAll("[data-appearance]").forEach(button=>{const selected=button.dataset.appearance==="light";button.classList.toggle("selected",selected);button.setAttribute("aria-pressed",String(selected));});
}
async function loadCustomerOrders(){
  const list=document.getElementById("customer-order-list");
  if(!firebaseAuth?.currentUser){list.textContent="Sign in to see your order history.";return;}
  list.textContent="Loading your orders…";
  try{
    const {db,fb}=await import("./firebase/client.js");
    const snapshot=await fb.getDocs(fb.query(fb.collection(db,"orders"),fb.where("customerId","==",firebaseAuth.currentUser.uid),fb.limit(30)));
    customerOrders=snapshot.docs.map(doc=>({id:doc.id,...doc.data()})).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0));
    list.innerHTML=customerOrders.map(order=>`<article class="customer-order"><div><b>Order #${escapeHtml(order.id.slice(-8).toUpperCase())}</b><span>${escapeHtml(order.status||"Placed")} · ${escapeHtml(order.paymentStatus||"pending")}</span></div><strong>₹${Number(order.total||0)}</strong><button type="button" onclick="reorderCustomerOrder('${escapeHtml(order.id)}')">Reorder</button></article>`).join("")||"<p>You have no orders yet.</p>";
  }catch(error){list.textContent=error.message||"Could not load order history.";}
}
function reorderCustomerOrder(orderId){
  const order=customerOrders.find(item=>item.id===orderId);if(!order)return;
  let added=0,unavailable=0;
  for(const item of order.items||[]){const product=products.find(p=>String(p.id)===String(item.productId));if(!product){unavailable++;continue;}const key=String(product.id);cart[key]={...product,qty:(cart[key]?.qty||0)+Number(item.quantity||0)};added++;}
  Object.values(cart).forEach(product=>{const button=document.getElementById(`btn-${product.id}`);if(button)button.innerHTML=getBtnHTML(product.id);});
  syncCart();closeModal("account-modal");toggleCart();
  if(unavailable&&window.showToast)window.showToast(`${unavailable} item${unavailable>1?"s are":" is"} no longer available in this catalogue.`,"warning");
  if(!added&&window.showToast)window.showToast("No items from that order are currently available.","info");
}
async function signOutCustomer(){
  if(!firebaseAuth?.currentUser){closeModal("account-modal");openModal("login-modal");return;}
  try{const {fb}=await import("./firebase/client.js");await fb.signOut(firebaseAuth);customerOrders=[];closeModal("account-modal");openModal("login-modal");}
  catch(error){alert(error.message||"Could not sign out.");}
}

setAppearance("light");

function clearCart() {
  cart = {};
  appliedCoupon=null;
  ["panel","drawer"].forEach(place=>{const input=document.getElementById(`coupon-code-${place}`),status=document.getElementById(`coupon-status-${place}`);if(input)input.value="";if(status)status.textContent="";});
  try { localStorage.removeItem("buyit-cart"); } catch {}
  syncCart();
  document.querySelectorAll("[id^='btn-']").forEach(el => {
    const id = el.id.slice(4);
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
  if(wishlistOnly)list=list.filter(p=>wishlist.has(String(p.id)));
  if (q) list = list.filter(p => p.name.toLowerCase().includes(q));
  if(currentSort==="price-asc")list=[...list].sort((a,b)=>Number(a.price)-Number(b.price));
  if(currentSort==="discount")list=[...list].sort((a,b)=>Number(b.disc)-Number(a.disc));
  renderProducts(list);
}

function syncWishlistButton(){
  const count=document.getElementById("wishlist-count"),button=document.getElementById("wishlist-toggle");
  if(count)count.textContent=wishlist.size;
  if(button){button.classList.toggle("active",wishlistOnly);button.setAttribute("aria-pressed",String(wishlistOnly));}
}
function toggleWishlistItem(id){
  const key=String(id);if(wishlist.has(key))wishlist.delete(key);else wishlist.add(key);
  try{localStorage.setItem("buyit-wishlist",JSON.stringify([...wishlist]));}catch{}
  syncWishlistButton();applyFilters();
}
function toggleWishlistView(){wishlistOnly=!wishlistOnly;syncWishlistButton();applyFilters();document.getElementById("products-grid").scrollIntoView({behavior:"smooth",block:"start"});}
async function applyCoupon(source="drawer"){
  const place=source==="panel"?"panel":"drawer",input=document.getElementById(`coupon-code-${place}`),status=document.getElementById(`coupon-status-${place}`),code=input?.value.trim();
  if(!code){if(status)status.textContent="Enter a coupon code.";return;}
  try{
    const {getActiveCoupon}=await import("./services/promotions.js"),coupon=await getActiveCoupon(code);
    const subtotal=Object.values(cart).reduce((sum,item)=>sum+Number(item.price||0)*Number(item.qty||0),0);
    if(subtotal<coupon.minimumSubtotal)throw new Error(`Add ₹${Math.ceil(coupon.minimumSubtotal-subtotal)} more to use ${coupon.code}.`);
    appliedCoupon=coupon;["panel","drawer"].forEach(name=>{const field=document.getElementById(`coupon-code-${name}`);if(field)field.value=coupon.code;});
    syncCart();
  }catch(error){if(status)status.textContent=error.message||"Coupon could not be applied.";}
}
function removeCoupon(){
  appliedCoupon=null;["panel","drawer"].forEach(name=>{const input=document.getElementById(`coupon-code-${name}`),status=document.getElementById(`coupon-status-${name}`);if(input)input.value="";if(status)status.textContent="Coupon removed.";});syncCart();
}

document.querySelectorAll(".sort-btn").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll(".sort-btn").forEach(item=>item.classList.toggle("active",item===button));
  currentSort=button.dataset.sort||"relevance";applyFilters();
}));
document.getElementById("voice-search")?.addEventListener("click",()=>{
  const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SpeechRecognition){if(window.showToast)window.showToast("Voice search is not supported in this browser.","info");else alert("Voice search is not supported in this browser.");return;}
  const recognition=new SpeechRecognition();recognition.lang="en-IN";recognition.interimResults=false;
  recognition.onresult=event=>{document.getElementById("search-input").value=event.results[0][0].transcript;applyFilters();};
  recognition.onerror=()=>{if(window.showToast)window.showToast("Could not hear that. Try typing your search.","info");else alert("Could not hear that. Try typing your search.");};recognition.start();
});

let customerCoordinates = null;
let activeServiceStores = [];
let serviceStoresLoaded = false;
let pendingLocationCoordinates = null;
let locationPromptSkipped = false;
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
  document.body.classList.toggle("is-unserviceable",!covered);
  document.getElementById("delivery-kicker").textContent=covered?"BUYIT in":"We're not in your area yet";
  document.getElementById("delivery-eta").textContent=covered?"8 minutes":"Unserviceable area";
  document.querySelector(".delivery-distance").hidden=!covered;
  if (covered) {
    localStorage.setItem("buyit-customer-location",JSON.stringify(coords));
    setServiceStatus("Great news! An officially listed BUYIT store serves your location.","serviceable");
    window.setTimeout(()=>closeModal("location-modal"),1500);
  } else {
    localStorage.removeItem("buyit-customer-location");
    setServiceStatus("Sorry, BUYIT is not serviceable at this location yet. We’ll update coverage when a store is officially added.","unserviceable");
    closeModal("location-modal");
  }
  customerCoordinates=covered?coords:null;
  if(!covered) document.getElementById("location-text").setAttribute("aria-label",`Not serviceable near ${label}`);
}
function renderSavedAddresses(){
  const list=document.getElementById("saved-address-list");
  if(!list)return;
  let addresses=[];
  try{addresses=JSON.parse(localStorage.getItem("buyit-saved-addresses")||"[]");}catch{}
  if(!Array.isArray(addresses))addresses=[];
  if(!addresses.length){list.innerHTML='<p class="saved-address-empty">No saved addresses yet. Add another delivery location to check coverage.</p>';return;}
  list.replaceChildren(...addresses.map(address=>{
    const button=document.createElement("button");button.type="button";button.className="saved-address-card";button.onclick=()=>openModal("location-modal");
    const icon=document.createElement("i");icon.className="fas fa-house";
    const details=document.createElement("span");
    const title=document.createElement("b");title.textContent=String(address.label||address.name||"Saved address");
    const line=document.createElement("small");line.textContent=String(address.addressLine||address.address||address.formattedAddress||"");
    details.append(title,line);button.append(icon,details);return button;
  }));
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
function skipLocation(event) {
  event?.preventDefault();
  event?.stopPropagation();
  locationPromptSkipped=true;
  closeModal("location-modal");
  const locationText=document.getElementById("location-text");
  if(locationText)locationText.textContent="Choose delivery location";
  const kicker=document.getElementById("delivery-kicker");
  if(kicker)kicker.textContent="Set delivery location";
  const eta=document.getElementById("delivery-eta");
  if(eta)eta.textContent="Check availability";
  const distance=document.querySelector(".delivery-distance");
  if(distance)distance.hidden=true;
  setServiceStatus("Location skipped. Serviceability is not confirmed; choose a location before ordering.","unserviceable");
}
function beginLocationSetup() {
  if(locationPromptSkipped)return;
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

if(currentCategory!=="all")filterCategory(currentCategory,null);else renderProducts(products);
syncCart();
syncWishlistButton();

// The storefront remains usable from a local file for browsing. Firebase's
// browser modules are loaded only when the app is served from a web origin.
if (location.protocol !== "file:") {
  import("./firebase/config.js").then(async config=>{
    isFirebaseConfigured=config.isFirebaseConfigured;
    if(!isFirebaseConfigured) { serviceStoresLoaded=true;if(pendingLocationCoordinates)assessServiceability(pendingLocationCoordinates);return; }
    const client=await import("./firebase/client.js");
    firebaseAuth=client.auth;
    authReady=new Promise(resolve=>{if(!firebaseAuth){resolve(null);return;}client.fb.onAuthStateChanged(firebaseAuth,user=>resolve(user));});
    const coverage=await import("./services/serviceability.js");
    coverage.subscribeActiveStores(stores=>{
      activeServiceStores=stores;serviceStoresLoaded=true;
      if(pendingLocationCoordinates)assessServiceability(pendingLocationCoordinates);
      else if(localStorage.getItem("buyit-customer-location"))checkSavedLocation();
    },error=>{console.error("Store coverage could not be loaded",error);serviceStoresLoaded=true;activeServiceStores=[];if(pendingLocationCoordinates)assessServiceability(pendingLocationCoordinates);});
    const catalog=await import("./services/catalog.js");
    catalogUnsubscribe=catalog.subscribeProducts(remote=>{
      products=remote.map(p=>({id:p.id,emoji:p.emoji||"🛍️",category:p.category||"all",weight:p.variantLabel||p.unit||"1 pack",mrp:p.mrp??p.price,disc:p.discountPercent||0,...p}));
      for(const [id,item] of Object.entries(cart)){const fresh=products.find(p=>String(p.id)===String(id));if(fresh)cart[id]={...fresh,qty:item.qty};}
      syncCart();applyFilters();
    },error=>console.error("Product subscription failed",error));
  }).catch(error=>console.warn("Live catalogue unavailable; showing the local browsing catalogue.",error));
} else {
  serviceStoresLoaded=true;
}

if(location.protocol!=="file:"&&"serviceWorker" in navigator){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(error=>console.warn("Offline app shell is unavailable.",error)));
}
