const {onCall,HttpsError}=require('firebase-functions/v2/https');
const {onDocumentCreated}=require('firebase-functions/v2/firestore');
const {initializeApp}=require('firebase-admin/app');
const {getFirestore,FieldValue}=require('firebase-admin/firestore');
const Razorpay=require('razorpay');
const crypto=require('node:crypto');
initializeApp(); const db=getFirestore();
const assertRole=(token,roles)=>{if(!token||!roles.includes(token.role))throw new HttpsError('permission-denied','This account cannot perform that action.');};

exports.addOfficialStore=onCall({enforceAppCheck:true},async req=>{
  if(!req.auth)throw new HttpsError('unauthenticated','Administrator sign-in required.');
  assertRole(req.auth.token,['admin']);
  const data=req.data||{},name=String(data.name||'').trim(),address=String(data.address||'').trim();
  const lat=Number(data.lat),lng=Number(data.lng),serviceRadiusKm=Number(data.serviceRadiusKm);
  if(!name||name.length>100||!address||address.length>240||data.lat===undefined||data.lat===null||String(data.lat).trim()===''||!Number.isFinite(lat)||lat < -90||lat > 90||data.lng===undefined||data.lng===null||String(data.lng).trim()===''||!Number.isFinite(lng)||lng < -180||lng > 180||data.serviceRadiusKm===undefined||String(data.serviceRadiusKm).trim()===''||!Number.isFinite(serviceRadiusKm)||serviceRadiusKm<=0||serviceRadiusKm>50)
    throw new HttpsError('invalid-argument','Enter a store name, address, valid map coordinates, and a radius up to 50 km.');
  const ref=db.collection('stores').doc();
  await ref.create({name,address,lat,lng,serviceRadiusKm,active:true,open:true,activeOrderCount:0,createdBy:req.auth.uid,createdAt:FieldValue.serverTimestamp(),updatedAt:FieldValue.serverTimestamp()});
  return {id:ref.id};
});

exports.listOfficialStores=onCall({enforceAppCheck:true},async req=>{
  if(!req.auth)throw new HttpsError('unauthenticated','Administrator sign-in required.');
  assertRole(req.auth.token,['admin']);
  const snapshot=await db.collection('stores').limit(200).get();
  return {stores:snapshot.docs.map(doc=>{const s=doc.data();return {id:doc.id,name:s.name,address:s.address,lat:s.lat,lng:s.lng,serviceRadiusKm:s.serviceRadiusKm,active:s.active,open:s.open};})};
});

exports.placeOrder=onCall({enforceAppCheck:true},async req=>{
  if(!req.auth)throw new HttpsError('unauthenticated','Sign in to place an order.');
  const {items,address}=req.data||{}; if(!Array.isArray(items)||!items.length||items.length>50||!address||typeof address!=='object')throw new HttpsError('invalid-argument','Order details are incomplete.');
  const uid=req.auth.uid, refs=items.map(i=>({ref:db.collection('products').doc(String(i.productId)),qty:Number(i.quantity)}));
  if(refs.some(x=>!Number.isInteger(x.qty)||x.qty<1||x.qty>99))throw new HttpsError('invalid-argument','Invalid quantity.');
  const orderRef=db.collection('orders').doc();
  const data=await db.runTransaction(async tx=>{
    const products=[]; for(const item of refs){const snap=await tx.get(item.ref);if(!snap.exists||snap.get('active')!==true)throw new HttpsError('failed-precondition','A product is unavailable.');products.push({snap,qty:item.qty,ref:item.ref});}
    const addressData=typeof address==='string'?{addressLine:address}:address;
    if(!String(addressData.addressLine||'').trim())throw new HttpsError('invalid-argument','Delivery address is required.');
    const customerLat=Number(addressData.lat),customerLng=Number(addressData.lng);
    if(addressData.lat===undefined||addressData.lat===null||String(addressData.lat).trim()===''||!Number.isFinite(customerLat)||customerLat < -90||customerLat > 90||addressData.lng===undefined||addressData.lng===null||String(addressData.lng).trim()===''||!Number.isFinite(customerLng)||customerLng < -180||customerLng > 180)throw new HttpsError('failed-precondition','Choose your location and confirm it is serviceable before ordering.');
    addressData.lat=customerLat;addressData.lng=customerLng;
    const storeQuery=db.collection('stores').where('active','==',true).where('open','==',true).limit(200),storeSnap=await tx.get(storeQuery),candidates=[];
    let total=0;for(const p of products){const price=Number(p.snap.get('price'));if(!Number.isFinite(price)||price<0)throw new HttpsError('failed-precondition','Invalid catalogue price.');total+=price*p.qty;}
    for(const storeDoc of storeSnap.docs){const store=storeDoc.data();if(!Number.isFinite(Number(store.lat))||!Number.isFinite(Number(store.lng)))continue;if(addressData.serviceAreaId&&!(store.serviceAreaIds||[]).includes(addressData.serviceAreaId))continue;const rad=n=>n*Math.PI/180,dlat=rad(Number(store.lat)-customerLat),dlng=rad(Number(store.lng)-customerLng),a=Math.sin(dlat/2)**2+Math.cos(rad(customerLat))*Math.cos(rad(Number(store.lat)))*Math.sin(dlng/2)**2,distance=6371*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));if(distance>Number(store.serviceRadiusKm||5))continue;
      const invRefs=products.map(p=>db.collection('inventory').doc(`${storeDoc.id}_${p.ref.id}`)),invSnaps=[];for(const r of invRefs)invSnaps.push(await tx.get(r));if(invSnaps.every((s,i)=>s.exists&&Number(s.get('available')||0)>=products[i].qty)){const load=Number(store.activeOrderCount||0);candidates.push({id:storeDoc.id,invRefs,load,score:load*10+(Number(store.distanceKm||0))});}}
    if(!candidates.length)throw new HttpsError('failed-precondition','No open serviceable store can fulfil this cart.');candidates.sort((a,b)=>a.score-b.score);const chosen=candidates[0],inventoryRefs=chosen.invRefs,inventorySnaps=[];for(const inventoryRef of inventoryRefs)inventorySnaps.push(await tx.get(inventoryRef));
    for(let i=0;i<products.length;i++){const p=products[i],s=inventorySnaps[i],inv=inventoryRefs[i];if(!s.exists||s.get('available')<p.qty)throw new HttpsError('failed-precondition','A product is out of stock.');tx.update(inv,{available:FieldValue.increment(-p.qty),reserved:FieldValue.increment(p.qty),updatedAt:FieldValue.serverTimestamp()});}
    tx.update(db.collection('stores').doc(chosen.id),{activeOrderCount:FieldValue.increment(1),updatedAt:FieldValue.serverTimestamp()});
    tx.create(orderRef,{customerId:uid,storeId:chosen.id,items:products.map(p=>({productId:p.ref.id,name:p.snap.get('name'),quantity:p.qty,unitPrice:p.snap.get('price')})),address:addressData,status:'order_placed',paymentStatus:'pending',subtotal:total,deliveryFee:0,total,createdAt:FieldValue.serverTimestamp(),updatedAt:FieldValue.serverTimestamp()});return {orderId:orderRef.id,total,storeId:chosen.id};
  });return data;
});

exports.transitionOrder=onCall({enforceAppCheck:true},async req=>{
  if(!req.auth)throw new HttpsError('unauthenticated','Sign in required.');
  const {orderId,status,reason}=req.data||{};const allowed=['order_accepted','picking_started','picking_completed','packing_started','packed','ready_for_pickup','picked_up','out_for_delivery','delivered','cancelled','delivery_failed'];
  if(!allowed.includes(status))throw new HttpsError('invalid-argument','Invalid order status.');
  const ref=db.collection('orders').doc(String(orderId));
  await db.runTransaction(async tx=>{const snap=await tx.get(ref);if(!snap.exists)throw new HttpsError('not-found','Order not found.');const o=snap.data(),role=req.auth.token.role;
    if(role==='storeManager'||role==='storeStaff'){if(o.storeId!==req.auth.token.storeId)throw new HttpsError('permission-denied','Store access denied.');}
    else if(role==='rider'){const delivery=await tx.get(db.collection('deliveries').doc(ref.id));if(!delivery.exists||delivery.get('riderId')!==req.auth.uid)throw new HttpsError('permission-denied','Delivery access denied.');}
    else if(role!=='admin')throw new HttpsError('permission-denied','Role cannot change this order.');
    const transitions={order_placed:['order_accepted','cancelled'],order_accepted:['picking_started','cancelled'],picking_started:['picking_completed','cancelled'],picking_completed:['packing_started'],packing_started:['packed'],packed:['ready_for_pickup'],ready_for_pickup:['picked_up'],picked_up:['out_for_delivery'],out_for_delivery:['delivered','delivery_failed']};
    if(!transitions[o.status]?.includes(status))throw new HttpsError('failed-precondition',`Cannot move ${o.status} to ${status}.`);
    tx.update(ref,{status,updatedAt:FieldValue.serverTimestamp(),statusReason:String(reason||'').slice(0,300),statusBy:req.auth.uid});
    tx.create(ref.collection('events').doc(),{status,reason:String(reason||'').slice(0,300),actorId:req.auth.uid,createdAt:FieldValue.serverTimestamp()});
  });return {ok:true};
});

exports.createRazorpayOrder=onCall({enforceAppCheck:true,secrets:['RAZORPAY_KEY_ID','RAZORPAY_KEY_SECRET']},async req=>{
 if(!req.auth)throw new HttpsError('unauthenticated','Sign in required.');const orderId=String(req.data?.orderId||'');const ref=db.collection('orders').doc(orderId),snap=await ref.get();if(!snap.exists||snap.get('customerId')!==req.auth.uid)throw new HttpsError('permission-denied','Order access denied.');
 const rzp=new Razorpay({key_id:process.env.RAZORPAY_KEY_ID,key_secret:process.env.RAZORPAY_KEY_SECRET});const payment=await rzp.orders.create({amount:Math.round(snap.get('total')*100),currency:'INR',receipt:orderId});await ref.update({razorpayOrderId:payment.id,paymentStatus:'initiated'});return {id:payment.id,amount:payment.amount,currency:payment.currency,keyId:process.env.RAZORPAY_KEY_ID};
});

exports.verifyRazorpayPayment=onCall({enforceAppCheck:true,secrets:['RAZORPAY_KEY_SECRET']},async req=>{
 if(!req.auth)throw new HttpsError('unauthenticated','Sign in required.');const {orderId,paymentId,signature}=req.data||{},ref=db.collection('orders').doc(String(orderId));const snap=await ref.get();if(!snap.exists||snap.get('customerId')!==req.auth.uid)throw new HttpsError('permission-denied','Order access denied.');
 const expected=crypto.createHmac('sha256',process.env.RAZORPAY_KEY_SECRET).update(`${snap.get('razorpayOrderId')}|${paymentId}`).digest('hex');if(!crypto.timingSafeEqual(Buffer.from(expected),Buffer.from(String(signature||''))))throw new HttpsError('permission-denied','Payment signature is invalid.');await ref.update({paymentStatus:'paid',paymentId,updatedAt:FieldValue.serverTimestamp()});return {ok:true};
});

exports.orderCreated=onDocumentCreated('orders/{orderId}',async event=>{const o=event.data.data();await db.collection('notifications').add({type:'new_order',orderId:event.params.orderId,storeId:o.storeId,createdAt:FieldValue.serverTimestamp(),read:false});});

exports.transitionStockTransfer=onCall({enforceAppCheck:true},async req=>{
 if(!req.auth)throw new HttpsError('unauthenticated','Sign in required.');const {transferId,action}=req.data||{},ref=db.collection('stockTransfers').doc(String(transferId));
 await db.runTransaction(async tx=>{const snap=await tx.get(ref);if(!snap.exists)throw new HttpsError('not-found','Transfer not found.');const t=snap.data(),role=req.auth.token.role;
  if(action==='approve'){assertRole(req.auth.token,['admin','warehouse']);if(t.status!=='requested')throw new HttpsError('failed-precondition','Transfer is not awaiting approval.');tx.update(ref,{status:'approved',approvedBy:req.auth.uid,approvedAt:FieldValue.serverTimestamp()});return;}
  if(action==='dispatch'){assertRole(req.auth.token,['warehouse','admin']);if(t.status!=='approved')throw new HttpsError('failed-precondition','Transfer must be approved first.');const invRef=db.collection('inventory').doc(`${t.sourceWarehouseId}_${t.productId}`),inv=await tx.get(invRef);if(!inv.exists||Number(inv.get('available'))<Number(t.quantityDispatched))throw new HttpsError('failed-precondition','Insufficient warehouse stock.');tx.update(invRef,{available:FieldValue.increment(-Number(t.quantityDispatched)),updatedAt:FieldValue.serverTimestamp()});tx.update(ref,{status:'dispatched',dispatchedBy:req.auth.uid,dispatchedAt:FieldValue.serverTimestamp()});return;}
  if(action==='receive'){assertRole(req.auth.token,['storeManager','admin']);if(t.destinationStoreId!==req.auth.token.storeId&&role!=='admin')throw new HttpsError('permission-denied','Transfer belongs to another store.');if(t.status!=='dispatched')throw new HttpsError('failed-precondition','Only dispatched transfers can be received.');const received=Number(req.data.quantityReceived);if(!Number.isInteger(received)||received<0||received>Number(t.quantityDispatched))throw new HttpsError('invalid-argument','Received quantity is invalid.');const invRef=db.collection('inventory').doc(`${t.destinationStoreId}_${t.productId}`);tx.set(invRef,{storeId:t.destinationStoreId,productId:t.productId,available:FieldValue.increment(received),updatedAt:FieldValue.serverTimestamp()},{merge:true});tx.update(ref,{status:'received',quantityReceived:received,receivedBy:req.auth.uid,receivedAt:FieldValue.serverTimestamp()});return;}
  throw new HttpsError('invalid-argument','Unknown transfer action.');
 });return {ok:true};
});
