import { auth } from "../firebase/client.js";
import { currentProfile, subscribeRoleCollection } from "./roles.js";
import { setupThemeStudio } from "./theme-studio.js";
import { setupPromotionManagement } from "./promotion-management.js";

const role=window.location.pathname.includes('admin')?'admin':window.location.pathname.includes('store')?'storeManager':window.location.pathname.includes('partner')?'rider':window.location.pathname.includes('warehouse')?'warehouse':'supplier';
const statusLabel={order_placed:'New',order_accepted:'Accepted',picking_started:'Picking',picking_completed:'Picked',packing_started:'Packing',packed:'Packed',ready_for_pickup:'Ready',picked_up:'Picked up',out_for_delivery:'On the way',delivered:'Delivered',cancelled:'Cancelled',delivery_failed:'Failed'};
const $=id=>document.getElementById(id); const money=n=>`₹${Number(n||0).toLocaleString('en-IN')}`;
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function toast(s){if(typeof window.showToast==='function')window.showToast(s,'info');else alert(s);}
async function call(name,data){const {getFunctions,httpsCallable}=await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-functions.js');return (await httpsCallable(getFunctions(),name)(data)).data;}
function showRows(id,rows,mode){const el=$(id);if(!el)return;el.innerHTML=rows.slice(0,20).map(o=>`<tr><td>${esc(o.id.slice(-8).toUpperCase())}</td><td>${esc(o.customerName||o.customerId||'—')}</td><td>${(o.items||[]).map(i=>esc(i.name||i.productId)).join(', ')||'—'}</td><td>${money(o.total)}</td><td>${esc(statusLabel[o.status]||o.status||'—')}</td><td>${mode==='order'?`<select data-order="${esc(o.id)}"><option value="">Update status</option>${['order_accepted','picking_started','picking_completed','packing_started','packed','ready_for_pickup','picked_up','out_for_delivery','delivered','cancelled'].map(s=>`<option value="${s}">${statusLabel[s]}</option>`).join('')}</select>`:'—'}</td></tr>`).join('')||'<tr><td colspan="6">No live records yet.</td></tr>';}
function setStat(id,val){const e=$(id);if(e)e.textContent=val;}
async function setupStoreOnboarding(profile){
 const section=$('store-management');if(!section)return;
 const storeNav=document.querySelector('[data-page="stores"]');
 if(profile.role!=='admin'){section.hidden=true;if(storeNav)storeNav.hidden=true;return;}
 section.hidden=false;
 const form=$('store-onboarding-form'),message=$('store-onboarding-message'),tbody=$('official-stores-table');
 const {app}=await import('../firebase/client.js');
 const {getFunctions,httpsCallable}=await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-functions.js');
 const functions=getFunctions(app),listStores=httpsCallable(functions,'listOfficialStores'),addStore=httpsCallable(functions,'addOfficialStore');
 const loadStores=async()=>{
  tbody.innerHTML='<tr><td colspan="5">Loading stores…</td></tr>';
  try{const result=await listStores({}),stores=result.data.stores||[];tbody.innerHTML=stores.map(s=>`<tr><td>${esc(s.name)}</td><td>${esc(s.address)}</td><td>${Number(s.lat).toFixed(5)}, ${Number(s.lng).toFixed(5)}</td><td>${Number(s.serviceRadiusKm)} km</td><td>${s.active?'Serviceable':'Inactive'}</td></tr>`).join('')||'<tr><td colspan="5">No official stores have been added.</td></tr>';}
  catch(error){tbody.innerHTML=`<tr><td colspan="5">${esc(error.message||'Could not load stores.')}</td></tr>`;}
 };
 await loadStores();
 form.addEventListener('submit',async event=>{
  event.preventDefault();const data=Object.fromEntries(new FormData(form));
  data.lat=Number(data.lat);data.lng=Number(data.lng);data.serviceRadiusKm=Number(data.serviceRadiusKm);
  const button=form.querySelector('button[type="submit"]');button.disabled=true;message.textContent='Adding the official store…';
  try{await addStore(data);message.textContent='Store added. Its coverage area is now eligible to be serviceable.';form.reset();form.elements.serviceRadiusKm.value='5';await loadStores();}
  catch(error){message.textContent=error.message||'Store could not be added.';}
  finally{button.disabled=false;}
 });
}
async function boot(){
 if(!auth){toast('Firebase is not configured. Add your project values in firebase/config.js.');return;}
 const {onAuthStateChanged}=await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js');
 onAuthStateChanged(auth,async user=>{
  if(!user){document.body.dataset.auth='required';const panel=document.createElement('div');panel.className='config-notice';panel.innerHTML='<b>Staff sign-in required</b><p>Use an approved staff account to access live operations.</p><button id="staff-login">Sign in by phone</button>';document.querySelector('.main')?.prepend(panel);panel.querySelector('button').onclick=async()=>{const phone=prompt('Phone number with country code');if(!phone)return;const {requestPhoneCode,confirmPhoneCode}=await import('./auth.js');await requestPhoneCode(phone);const code=prompt('Verification code');if(code)await confirmPhoneCode(code);};return;}
  const profile=await currentProfile();if(!profile||profile.role!==role&&profile.role!=='admin'){toast('This account does not have access to this dashboard.');return;}
  await setupStoreOnboarding(profile);
  await setupThemeStudio(profile);
  await setupPromotionManagement(profile);
  document.querySelectorAll('tbody[id]').forEach(el=>el.innerHTML='<tr><td colspan="8">Loading live records…</td></tr>');
  let orders=[],inventory=[],deliveries=[];
  const render=()=>{
   showRows('orders-table',orders,'order');showRows('live-orders-table',orders,'order');showRows('active-orders-table',orders,'order');showRows('vendor-orders-table',orders,'order');showRows('stock-table',inventory,'inventory');showRows('inventory-table',inventory,'inventory');showRows('history-table',orders,'history');
   const paid=orders.filter(o=>o.paymentStatus==='paid').reduce((s,o)=>s+Number(o.total||0),0),low=inventory.filter(i=>(i.available||0)<5).length;
   setStat('stat-orders',orders.length);setStat('stat-revenue',money(paid));setStat('s-orders',orders.length);setStat('s-revenue',money(paid));setStat('s-lowstock',low);setStat('v-revenue',money(paid));setStat('v-orders',orders.length);setStat('v-products',inventory.length);setStat('low-stock-count',low);setStat('v-stock-change',`${low} low`);setStat('v-pending-badge',orders.filter(o=>o.status==='order_placed').length+' pending');setStat('wh-inventory',inventory.length);setStat('wh-pending',inventory.filter(i=>i.status==='awaiting_receipt').length);setStat('wh-transfers',inventory.filter(i=>i.transferStatus==='dispatched').length);setStat('p-delivered',orders.filter(o=>o.status==='delivered').length);
  };
  subscribeRoleCollection('orders',profile,x=>{orders=x.sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0));render();});
  subscribeRoleCollection('inventory',profile,x=>{inventory=x;render();});
  subscribeRoleCollection('stockTransfers',profile,x=>{deliveries=x;render();setStat('wh-pending',x.filter(i=>i.status==='dispatched').length);setStat('wh-transfers',x.filter(i=>['requested','approved','dispatched'].includes(i.status)).length);});
  if(profile.role==='rider')subscribeRoleCollection('deliveries',profile,x=>{deliveries=x;orders=x;render();});
  document.addEventListener('change',async e=>{const id=e.target.dataset.order,status=e.target.value;if(!id||!status)return;try{await call('transitionOrder',{orderId:id,status});toast('Order status updated.');}catch(err){toast(err.message);}e.target.value='';});
  document.querySelectorAll('[data-workflow]').forEach(b=>b.addEventListener('click',async()=>{const action=b.dataset.workflow;try{if(action==='scan')await scanBarcode();else toast('This action needs a record selected from the live list.');}catch(e){toast(e.message);}}));
 });
}
async function scanBarcode(){const {createScanner}=await import('./barcode.js');const modal=document.createElement('dialog');modal.innerHTML='<h3>Scan a product barcode</h3><video autoplay playsinline style="width:min(80vw,420px)"></video><label>Or enter barcode <input id="manual-code"></label><button id="manual-submit">Look up</button><button id="close">Close</button><p id="scan-result"></p>';document.body.append(modal);modal.showModal();const video=modal.querySelector('video');let scanner;const done=async code=>{modal.querySelector('#scan-result').textContent=`Scanned ${code}.`;try{scanner?.controls.stop();}catch{};};modal.querySelector('#manual-submit').onclick=()=>done(modal.querySelector('#manual-code').value.trim());modal.querySelector('#close').onclick=()=>{scanner?.controls.stop();modal.close();modal.remove();};try{scanner=await createScanner(video,done);}catch(e){modal.querySelector('#scan-result').textContent=e.message;}}
boot();
