const escapeHTML=value=>String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const page=document.body.dataset.shopPage;
const money=value=>`₹${Number(value||0).toLocaleString("en-IN")}`;

if(page==="orders")loadOrders();
if(page==="print")loadPrintProducts();

async function loadOrders(){
  const root=document.getElementById("order-list");
  try{
    const {auth,db,fb}=await import("../firebase/client.js");
    if(!auth||!db){showEmpty(root,"Sign in to see your orders","Your previous BUYIT orders will appear here after you sign in.","Sign in","../login.html");return;}
    fb.onAuthStateChanged(auth,async user=>{
      if(!user){showEmpty(root,"Sign in to see your orders","Your previous BUYIT orders will appear here after you sign in.","Sign in","../login.html");return;}
      root.innerHTML='<article class="shop-empty"><i class="fas fa-spinner fa-spin"></i><h2>Loading your orders</h2></article>';
      try{
        const snap=await fb.getDocs(fb.query(fb.collection(db,"orders"),fb.where("customerId","==",user.uid),fb.limit(50)));
        const orders=snap.docs.map(doc=>({id:doc.id,...doc.data()})).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0));
        if(!orders.length){showEmpty(root,"No orders yet","Once you place a BUYIT order, you can quickly shop it again here.","Start shopping","../index.html");return;}
        root.innerHTML=orders.map(order=>{
          const rows=(order.items||[]).map(item=>`<div>${escapeHTML(item.name||"Product")} · ${Number(item.quantity)||1}</div>`).join("");
          return `<article class="shop-order"><div class="shop-order-head"><b>Order #${escapeHTML(order.id.slice(-8).toUpperCase())}</b><small>${escapeHTML(order.status||"Placed")}</small></div><div class="shop-order-items">${rows||"Order details unavailable"}</div><p class="shop-order-total">Total ${money(order.total)}</p><button type="button" data-reorder="${escapeHTML(order.id)}"><i class="fas fa-rotate-right"></i> Order again</button></article>`;
        }).join("");
        root.querySelectorAll("[data-reorder]").forEach(button=>button.addEventListener("click",()=>{
          const order=orders.find(item=>item.id===button.dataset.reorder);if(!order)return;
          const cart={};for(const item of order.items||[]){const id=String(item.productId);cart[id]={id,name:item.name||"Product",price:Number(item.unitPrice)||0,mrp:Number(item.unitPrice)||0,weight:"",emoji:"🛍️",disc:0,qty:Number(item.quantity)||1};}
          try{localStorage.setItem("buyit-cart",JSON.stringify(cart));}catch{}
          location.href="../index.html";
        }));
      }catch(error){showEmpty(root,"Could not load orders",error.message||"Please try again later.");}
    });
  }catch(error){showEmpty(root,"Orders are unavailable","Please open BUYIT from its configured website and sign in.","Back to shopping","../index.html");}
}

async function loadPrintProducts(){
  const root=document.getElementById("print-products");
  try{
    const {getProducts}=await import("../services/catalog.js");
    const products=(await getProducts()).filter(product=>product.category==="print-store");
    if(!products.length){showEmpty(root,"No print products listed yet","Print products will appear here when they are added to the BUYIT catalogue.","Browse categories","categories.html");return;}
    root.innerHTML=products.map(product=>`<article class="print-product">${product.imageUrl?`<img src="${escapeHTML(product.imageUrl)}" alt="${escapeHTML(product.name)}">`:`<img alt="" src="../buyit-icon.svg">`}<div class="print-product-body"><h2>${escapeHTML(product.name)}</h2><p>${escapeHTML(product.variantLabel||product.unit||"Print service")}</p><strong>${money(product.price)}</strong><button type="button" data-add-print="${escapeHTML(product.id)}">Add to cart</button></div></article>`).join("");
    root.querySelectorAll("[data-add-print]").forEach(button=>button.addEventListener("click",()=>{
      const product=products.find(item=>String(item.id)===button.dataset.addPrint);if(!product)return;
      let cart={};try{cart=JSON.parse(localStorage.getItem("buyit-cart")||"{}");}catch{}
      const id=String(product.id),existing=cart[id];cart[id]={...product,id:product.id,qty:(Number(existing?.qty)||0)+1};
      try{localStorage.setItem("buyit-cart",JSON.stringify(cart));button.textContent="Added";button.disabled=true;}catch{button.textContent="Unavailable";}
    }));
  }catch(error){showEmpty(root,"Print products are unavailable",error.message||"Please try again later.","Browse categories","categories.html");}
}

function showEmpty(root,title,description,action,href){
  root.innerHTML=`<article class="shop-empty"><i class="fas fa-bag-shopping"></i><h2>${escapeHTML(title)}</h2><p>${escapeHTML(description)}</p>${action?`<a class="shop-primary-link" href="${escapeHTML(href)}">${escapeHTML(action)}</a>`:""}</article>`;
}
