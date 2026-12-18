import { app } from "../firebase/client.js";

const $=id=>document.getElementById(id);
const esc=value=>String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
export async function setupPromotionManagement(profile){
  const section=$("promotion-management");if(!section)return;const nav=document.querySelector('[data-page="promotions"]');
  if(profile.role!=="admin"){section.hidden=true;if(nav)nav.hidden=true;return;}section.hidden=false;
  const {getFunctions,httpsCallable}=await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-functions.js"),functions=getFunctions(app);
  const list=httpsCallable(functions,"listCoupons"),create=httpsCallable(functions,"createCoupon"),setActive=httpsCallable(functions,"setCouponActive"),form=$("coupon-admin-form"),message=$("coupon-admin-message"),table=$("coupons-admin-table");
  let coupons=[];
  const refresh=async()=>{try{coupons=(await list({})).data.coupons||[];table.innerHTML=coupons.map(c=>`<tr><td><b>${esc(c.code)}</b></td><td>${c.discountType==="percent"?`${Number(c.value)}%`:`₹${Number(c.value)}`}${Number(c.maxDiscount)>0?` · cap ₹${Number(c.maxDiscount)}`:""}</td><td>₹${Number(c.minimumSubtotal||0)}</td><td>${Number(c.redemptions||0)}${Number(c.maxRedemptions)>0?` / ${Number(c.maxRedemptions)}`:""}</td><td>${esc(new Date(c.startsAt).toLocaleString())}<br>${esc(new Date(c.endsAt).toLocaleString())}</td><td>${c.active?"Active":"Paused"}</td><td><button data-coupon-code="${esc(c.code)}" data-next-active="${!c.active}">${c.active?"Pause":"Activate"}</button></td></tr>`).join("")||'<tr><td colspan="7">No coupons have been created.</td></tr>';}
    catch(error){table.innerHTML=`<tr><td colspan="7">${esc(error.message||"Could not load coupons.")}</td></tr>`;}};
  form.addEventListener("submit",async event=>{event.preventDefault();const data=Object.fromEntries(new FormData(form));data.code=String(data.code).toUpperCase();for(const key of ["value","minimumSubtotal","maxDiscount","maxRedemptions"])data[key]=Number(data[key]||0);data.startsAt=new Date(data.startsAt).toISOString();data.endsAt=new Date(data.endsAt).toISOString();
    try{await create(data);message.textContent=`Coupon ${data.code} created.`;form.reset();form.elements.value.value="10";form.elements.minimumSubtotal.value="0";form.elements.maxDiscount.value="0";form.elements.maxRedemptions.value="0";await refresh();}
    catch(error){message.textContent=error.message||"Coupon could not be created.";}
  });
  table.addEventListener("click",async event=>{const button=event.target.closest("[data-coupon-code]");if(!button)return;button.disabled=true;try{await setActive({code:button.dataset.couponCode,active:button.dataset.nextActive==="true"});await refresh();}catch(error){message.textContent=error.message||"Coupon status could not be updated.";}finally{button.disabled=false;}});
  await refresh();
}
