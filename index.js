const {onCall,HttpsError}=require('firebase-functions/v2/https');
const {onDocumentCreated}=require('firebase-functions/v2/firestore');
const {onSchedule}=require('firebase-functions/v2/scheduler');
const {initializeApp}=require('firebase-admin/app');
const {getFirestore,FieldValue,Timestamp}=require('firebase-admin/firestore');
const {getStorage}=require('firebase-admin/storage');
const {defineSecret}=require('firebase-functions/params');
const Razorpay=require('razorpay');
const crypto=require('node:crypto');
initializeApp(); const db=getFirestore();
const assertRole=(token,roles)=>{if(!token||!roles.includes(token.role))throw new HttpsError('permission-denied','This account cannot perform that action.');};
const OPENAI_API_KEY=defineSecret('OPENAI_API_KEY');
const THEME_COLORS=['primary','primaryDark','primaryLight','accent','gold','bg','surface','text','border','heroStart','heroEnd'];
const THEME_DECORATIONS=['none','snow','kites','lights','colors','confetti','hearts','ribbons','flowers','sparkles','sunshine'];
const THEME_FONTS=['Inter','Nunito','Poppins','DM Sans','Lora','Playfair Display'];
const DEFAULT_THEME={name:'Everyday',festival:'default',tokens:{primary:'#0c831f',primaryDark:'#096b19',primaryLight:'#f0faf1',accent:'#1db954',gold:'#d4a017',bg:'#f7f7f8',surface:'#ffffff',text:'#1c1c1c',border:'#ebebeb',heroStart:'#0a5c16',heroEnd:'#1db954'},bannerTitle:'',bannerSubtitle:'',decoration:'none',motion:'none'};
function assertAdmin(req){if(!req.auth)throw new HttpsError('unauthenticated','Administrator sign-in required.');assertRole(req.auth.token,['admin']);}
async function limitAiUsage(uid){
  const ref=db.collection('rateLimits').doc(`theme-ai-${uid}`),now=Date.now();
  await db.runTransaction(async tx=>{const snap=await tx.get(ref),windowStart=Number(snap.get('windowStartMs')||0),count=now-windowStart<60000?Number(snap.get('count')||0):0;if(count>=5)throw new HttpsError('resource-exhausted','Theme AI allows five generations per minute for each admin.');tx.set(ref,{windowStartMs:count?windowStart:now,count:count+1,updatedAt:FieldValue.serverTimestamp()});});
}
function validateTheme(value){
  if(!value||typeof value!=='object')throw new HttpsError('invalid-argument','Theme data is required.');
  const tokens={};for(const key of THEME_COLORS){const color=value.tokens?.[key];if(typeof color!=='string'||!/^#[0-9a-fA-F]{6}$/.test(color))throw new HttpsError('invalid-argument',`Theme color ${key} must be a six-digit hex color.`);tokens[key]=color;}
  if(!THEME_DECORATIONS.includes(value.decoration))throw new HttpsError('invalid-argument','Theme decoration is invalid.');
  return {name:String(value.name||'Seasonal theme').slice(0,80),festival:String(value.festival||'custom').slice(0,40),tokens,fontFamily:THEME_FONTS.includes(value.fontFamily)?value.fontFamily:'Inter',bannerTitle:String(value.bannerTitle||'').slice(0,80),bannerSubtitle:String(value.bannerSubtitle||'').slice(0,160),decoration:value.decoration,motion:['none','gentle','glow','playful','sparkle'].includes(value.motion)?value.motion:'none',bannerImageUrl:typeof value.bannerImageUrl==='string'&&value.bannerImageUrl.startsWith('https://firebasestorage.googleapis.com/')?value.bannerImageUrl:''};
}

exports.generateFestivalTheme=onCall({enforceAppCheck:true,secrets:[OPENAI_API_KEY]},async req=>{
  assertAdmin(req);const prompt=String(req.data?.prompt||'').trim();if(prompt.length<12||prompt.length>1600)throw new HttpsError('invalid-argument','Describe the theme in 12 to 1,600 characters.');
  await limitAiUsage(req.auth.uid);
  const apiKey=process.env.OPENAI_API_KEY;if(!apiKey)throw new HttpsError('failed-precondition','AI theme generation is unavailable until OPENAI_API_KEY is configured.');
  const properties={name:{type:'string'},festival:{type:'string'},tokens:{type:'object',properties:Object.fromEntries(THEME_COLORS.map(key=>[key,{type:'string'}])),required:THEME_COLORS,additionalProperties:false},fontFamily:{type:'string',enum:THEME_FONTS},bannerTitle:{type:'string'},bannerSubtitle:{type:'string'},decoration:{type:'string',enum:THEME_DECORATIONS},motion:{type:'string',enum:['none','gentle','glow','playful','sparkle']}};
  const response=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:`Bearer ${apiKey}`,'Content-Type':'application/json'},body:JSON.stringify({model:process.env.OPENAI_THEME_MODEL||'gpt-6.3-astra',input:[{role:'system',content:'Create a cohesive, accessible festival visual theme for a grocery quick-commerce website. Return safe palette data only. Use contrast-friendly hex colors. Do not choose dates or claim dates.'},{role:'user',content:prompt}],text:{format:{type:'json_schema',name:'buyit_festival_theme',strict:true,schema:{type:'object',properties,required:Object.keys(properties),additionalProperties:false}}}})});
  if(!response.ok){const detail=await response.text();console.error('Theme AI request failed',response.status,detail.slice(0,500));throw new HttpsError('unavailable','The AI theme provider could not generate a theme. Please try again later.');}
  const result=await response.json(),outputText=(result.output||[]).flatMap(item=>item.content||[]).find(part=>part.type==='output_text')?.text;
  if(!outputText)throw new HttpsError('unavailable','The AI provider returned no theme output.');
  let config;try{config=validateTheme(JSON.parse(outputText));}catch(error){if(error instanceof HttpsError)throw error;throw new HttpsError('unavailable','The AI response was not a valid theme.');}
  await db.collection('themeHistory').add({action:'generated',source:'openai',prompt,config,model:process.env.OPENAI_THEME_MODEL||'gpt-6.3-astra',actorId:req.auth.uid,createdAt:FieldValue.serverTimestamp()});
  return {config,generatedBy:'openai',model:process.env.OPENAI_THEME_MODEL||'gpt-6.3-astra'};
});

exports.generateThemeBanner=onCall({enforceAppCheck:true,secrets:[OPENAI_API_KEY]},async req=>{
  assertAdmin(req);const prompt=String(req.data?.prompt||'').trim();if(prompt.length<8||prompt.length>1000)throw new HttpsError('invalid-argument','Enter an illustration prompt between 8 and 1,000 characters.');
  await limitAiUsage(req.auth.uid);
  const apiKey=process.env.OPENAI_API_KEY;if(!apiKey)throw new HttpsError('failed-precondition','AI image generation is unavailable until OPENAI_API_KEY is configured.');
  let bucket;try{bucket=getStorage().bucket();if(!bucket.name)throw new Error('Missing bucket');}catch{throw new HttpsError('failed-precondition','Configure the Firebase Storage bucket before generating theme images.');}
  const response=await fetch('https://api.openai.com/v1/images/generations',{method:'POST',headers:{Authorization:`Bearer ${apiKey}`,'Content-Type':'application/json'},body:JSON.stringify({model:process.env.OPENAI_IMAGE_MODEL||'gpt-image-2',prompt:`Create a premium, original wide grocery storefront festival banner illustration. No words, letters, logos, or watermarks. ${prompt}`,size:'1536x1024',quality:'low',n:1,output_format:'webp'})});
  if(!response.ok){const detail=await response.text();console.error('Theme image request failed',response.status,detail.slice(0,500));throw new HttpsError('unavailable','The AI image provider could not generate the banner.');}
  const data=await response.json(),encoded=data.data?.[0]?.b64_json;if(!encoded)throw new HttpsError('unavailable','The AI image provider returned no image.');
  const bytes=Buffer.from(encoded,'base64');if(bytes.length>8*1024*1024)throw new HttpsError('resource-exhausted','Generated banner image is too large to store.');
  const path=`generated-themes/${req.auth.uid}/${crypto.randomUUID()}.webp`,token=crypto.randomUUID(),file=bucket.file(path);
  await file.save(bytes,{metadata:{contentType:'image/webp',metadata:{firebaseStorageDownloadTokens:token,createdBy:req.auth.uid}}});
  const imageUrl=`https://firebasestorage.googleapis.com/v0/b/${bucket.name}/o/${encodeURIComponent(path)}?alt=media&token=${token}`;
  await db.collection('themeHistory').add({action:'image_generated',source:'openai',prompt,imageUrl,model:process.env.OPENAI_IMAGE_MODEL||'gpt-image-2',actorId:req.auth.uid,createdAt:FieldValue.serverTimestamp()});
  return {imageUrl,generatedBy:'openai',model:process.env.OPENAI_IMAGE_MODEL||'gpt-image-2'};
});

exports.saveFestivalTheme=onCall({enforceAppCheck:true},async req=>{
  assertAdmin(req);const config=validateTheme(req.data?.config),id=String(req.data?.id||'').trim(),ref=id?db.collection('themes').doc(id):db.collection('themes').doc();
  const previous=await ref.get();const record={config,status:'draft',source:req.data?.source==='openai'?'openai':'admin',updatedBy:req.auth.uid,updatedAt:FieldValue.serverTimestamp(),version:Number(previous.get('version')||0)+1};
  if(!previous.exists)record.createdAt=FieldValue.serverTimestamp();
  await db.runTransaction(async tx=>{tx.set(ref,record,{merge:true});tx.create(db.collection('themeHistory').doc(),{themeId:ref.id,action:previous.exists?'updated':'created',config,actorId:req.auth.uid,createdAt:FieldValue.serverTimestamp(),version:record.version});});
  return {id:ref.id,version:record.version};
});

exports.listFestivalThemes=onCall({enforceAppCheck:true},async req=>{
  assertAdmin(req);const [themes,history]=await Promise.all([db.collection('themes').orderBy('updatedAt','desc').limit(60).get(),db.collection('themeHistory').orderBy('createdAt','desc').limit(100).get()]);
  return {themes:themes.docs.map(d=>({id:d.id,...d.data(),createdAt:d.get('createdAt')?.toDate?.().toISOString()||null,updatedAt:d.get('updatedAt')?.toDate?.().toISOString()||null,scheduleStart:d.get('scheduleStart')?.toDate?.().toISOString()||null,scheduleEnd:d.get('scheduleEnd')?.toDate?.().toISOString()||null})),history:history.docs.map(d=>({id:d.id,...d.data(),createdAt:d.get('createdAt')?.toDate?.().toISOString()||null}))};
});

exports.publishFestivalTheme=onCall({enforceAppCheck:true},async req=>{
  assertAdmin(req);const id=String(req.data?.id||'').trim();if(!id)throw new HttpsError('invalid-argument','Choose a saved theme first.');
  const ref=db.collection('themes').doc(id),snapshot=await ref.get();if(!snapshot.exists)throw new HttpsError('not-found','Saved theme not found.');
  const config=validateTheme(snapshot.get('config'));
  await db.runTransaction(async tx=>{tx.update(ref,{status:'published',updatedAt:FieldValue.serverTimestamp(),updatedBy:req.auth.uid});tx.set(db.collection('siteConfig').doc('activeTheme'),{theme:config,source:'manual',sourceId:id,manualOverride:true,publishedBy:req.auth.uid,publishedAt:FieldValue.serverTimestamp(),startAt:null,endAt:null});tx.create(db.collection('themeHistory').doc(),{themeId:id,action:'published',config,actorId:req.auth.uid,createdAt:FieldValue.serverTimestamp(),version:snapshot.get('version')||1});});
  return {ok:true};
});

exports.scheduleFestivalTheme=onCall({enforceAppCheck:true},async req=>{
  assertAdmin(req);const id=String(req.data?.id||''),start=new Date(req.data?.startAt),end=new Date(req.data?.endAt),country=String(req.data?.country||'IN').slice(0,2),region=String(req.data?.region||'').trim().slice(0,80);
  if(!id||!Number.isFinite(start.getTime())||!Number.isFinite(end.getTime())||end<=start)throw new HttpsError('invalid-argument','Select a saved theme and a valid start and end date.');
  const ref=db.collection('themes').doc(id),snapshot=await ref.get();if(!snapshot.exists)throw new HttpsError('not-found','Saved theme not found.');
  await ref.update({status:'scheduled',scheduleStart:Timestamp.fromDate(start),scheduleEnd:Timestamp.fromDate(end),country,region,updatedAt:FieldValue.serverTimestamp(),updatedBy:req.auth.uid});
  await db.collection('themeHistory').add({themeId:id,action:'scheduled',config:snapshot.get('config'),actorId:req.auth.uid,country,region,scheduleStart:Timestamp.fromDate(start),scheduleEnd:Timestamp.fromDate(end),createdAt:FieldValue.serverTimestamp()});return {ok:true};
});

exports.setAutomaticThemeMode=onCall({enforceAppCheck:true},async req=>{
  assertAdmin(req);await db.collection('siteConfig').doc('activeTheme').set({theme:DEFAULT_THEME,manualOverride:false,source:'automatic',sourceId:null,startAt:null,endAt:null,updatedAt:FieldValue.serverTimestamp()});return {ok:true};
});

exports.deleteFestivalTheme=onCall({enforceAppCheck:true},async req=>{
  assertAdmin(req);const id=String(req.data?.id||''),ref=db.collection('themes').doc(id),state=await db.collection('siteConfig').doc('activeTheme').get();
  if(!id)throw new HttpsError('invalid-argument','Choose a theme first.');if(state.exists&&state.get('sourceId')===id)throw new HttpsError('failed-precondition','The active theme cannot be deleted.');
  await db.runTransaction(async tx=>{tx.delete(ref);tx.create(db.collection('themeHistory').doc(),{themeId:id,action:'deleted',actorId:req.auth.uid,createdAt:FieldValue.serverTimestamp()});});return {ok:true};
});

exports.activateScheduledFestivalTheme=onSchedule('every 15 minutes',async()=>{
  const stateRef=db.collection('siteConfig').doc('activeTheme'),state=await stateRef.get();if(state.exists&&state.get('manualOverride')===true)return;
  const active=snapshot.docs.filter(doc=>{const start=doc.get('scheduleStart'),end=doc.get('scheduleEnd');return start&&end&&start.toMillis()<=now.toMillis()&&end.toMillis()>now.toMillis();}).sort((a,b)=>b.get('scheduleStart').toMillis()-a.get('scheduleStart').toMillis())[0];
  if(active)await stateRef.set({theme:validateTheme(active.get('config')),source:'schedule',sourceId:active.id,manualOverride:false,startAt:active.get('scheduleStart'),endAt:active.get('scheduleEnd'),updatedAt:FieldValue.serverTimestamp()});
  else if(state.exists&&state.get('source')==='schedule')await stateRef.set({theme:DEFAULT_THEME,source:'automatic',sourceId:null,manualOverride:false,startAt:null,endAt:null,updatedAt:FieldValue.serverTimestamp()});
});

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

exports.createCoupon=onCall({enforceAppCheck:true},async req=>{
  assertAdmin(req);const data=req.data||{},code=String(data.code||'').trim().toUpperCase(),discountType=data.discountType,value=Number(data.value),minimumSubtotal=Number(data.minimumSubtotal||0),maxDiscount=Number(data.maxDiscount||0),maxRedemptions=Number(data.maxRedemptions||0),start=data.startsAt?new Date(data.startsAt):new Date(),end=data.endsAt?new Date(data.endsAt):null;
  if(!/^[A-Z0-9_-]{3,24}$/.test(code)||!['percent','fixed'].includes(discountType)||!Number.isFinite(value)||value<=0||(discountType==='percent'&&value>100)||!Number.isFinite(minimumSubtotal)||minimumSubtotal<0||!Number.isFinite(maxDiscount)||maxDiscount<0||!Number.isFinite(maxRedemptions)||maxRedemptions<0||!Number.isFinite(start.getTime())||!end||!Number.isFinite(end.getTime())||end<=start)throw new HttpsError('invalid-argument','Enter a valid code, discount, and end date.');
  const ref=db.collection('coupons').doc(code);if((await ref.get()).exists)throw new HttpsError('already-exists','That coupon code is already in use.');
  await ref.create({code,discountType,value,minimumSubtotal,maxDiscount,maxRedemptions,redemptions:0,startsAt:Timestamp.fromDate(start),endsAt:Timestamp.fromDate(end),active:true,createdBy:req.auth.uid,createdAt:FieldValue.serverTimestamp(),updatedAt:FieldValue.serverTimestamp()});return {code};
});

exports.listCoupons=onCall({enforceAppCheck:true},async req=>{
  assertAdmin(req);const snapshot=await db.collection('coupons').orderBy('createdAt','desc').limit(100).get();return {coupons:snapshot.docs.map(doc=>{const c=doc.data();return {...c,startsAt:c.startsAt?.toDate?.().toISOString()||null,endsAt:c.endsAt?.toDate?.().toISOString()||null};})};
});

exports.setCouponActive=onCall({enforceAppCheck:true},async req=>{
  assertAdmin(req);const code=String(req.data?.code||'').toUpperCase(),active=Boolean(req.data?.active);if(!/^[A-Z0-9_-]{3,24}$/.test(code))throw new HttpsError('invalid-argument','Coupon code is invalid.');
  await db.collection('coupons').doc(code).update({active,updatedAt:FieldValue.serverTimestamp(),updatedBy:req.auth.uid});return {ok:true};
});

exports.placeOrder=onCall({enforceAppCheck:true},async req=>{
  if(!req.auth)throw new HttpsError('unauthenticated','Sign in to place an order.');
  const {items,address,paymentMethod='razorpay'}=req.data||{};let couponCode=String(req.data?.couponCode||'').trim().toUpperCase();if(couponCode&&!/^[A-Z0-9_-]{3,24}$/.test(couponCode))throw new HttpsError('invalid-argument','Coupon code is invalid.');if(!Array.isArray(items)||!items.length||items.length>50||!address||typeof address!=='object'||!['razorpay','cod'].includes(paymentMethod))throw new HttpsError('invalid-argument','Order details or payment method are invalid.');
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
    let couponSnapshot=null,couponRedemptionRef=null,couponRedemptionSnapshot=null;
    if(couponCode){const couponRef=db.collection('coupons').doc(couponCode);couponSnapshot=await tx.get(couponRef);if(!couponSnapshot.exists)throw new HttpsError('failed-precondition','Coupon code was not found.');const coupon=couponSnapshot.data(),now=Date.now();if(coupon.active!==true||coupon.startsAt?.toMillis?.()>now||coupon.endsAt?.toMillis?.()<=now)throw new HttpsError('failed-precondition','Coupon is not active.');if(Number(coupon.maxRedemptions||0)>0&&Number(coupon.redemptions||0)>=Number(coupon.maxRedemptions))throw new HttpsError('failed-precondition','Coupon redemption limit has been reached.');couponRedemptionRef=db.collection('couponRedemptions').doc(`${couponCode}_${uid}`);couponRedemptionSnapshot=await tx.get(couponRedemptionRef);if(couponRedemptionSnapshot.exists)throw new HttpsError('failed-precondition','This coupon has already been used on your account.');}
    const storeQuery=db.collection('stores').where('active','==',true).where('open','==',true).limit(200),storeSnap=await tx.get(storeQuery),candidates=[];
    let subtotal=0;for(const p of products){const price=Number(p.snap.get('price'));if(!Number.isFinite(price)||price<0)throw new HttpsError('failed-precondition','Invalid catalogue price.');subtotal+=price*p.qty;}
    let discount=0;if(couponSnapshot){const coupon=couponSnapshot.data();if(subtotal<Number(coupon.minimumSubtotal||0))throw new HttpsError('failed-precondition',`Add ₹${Math.ceil(Number(coupon.minimumSubtotal)-subtotal)} more to use this coupon.`);discount=coupon.discountType==='percent'?subtotal*Number(coupon.value)/100:Number(coupon.value);if(Number(coupon.maxDiscount||0)>0)discount=Math.min(discount,Number(coupon.maxDiscount));discount=Math.min(subtotal,Math.max(0,Math.floor(discount)));}
    const platformFee=5,deliveryFee=0,tax=0,total=subtotal-discount+platformFee+deliveryFee+tax;
    for(const storeDoc of storeSnap.docs){const store=storeDoc.data();if(!Number.isFinite(Number(store.lat))||!Number.isFinite(Number(store.lng)))continue;if(addressData.serviceAreaId&&!(store.serviceAreaIds||[]).includes(addressData.serviceAreaId))continue;const rad=n=>n*Math.PI/180,dlat=rad(Number(store.lat)-customerLat),dlng=rad(Number(store.lng)-customerLng),a=Math.sin(dlat/2)**2+Math.cos(rad(customerLat))*Math.cos(rad(Number(store.lat)))*Math.sin(dlng/2)**2,distance=6371*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));if(distance>Number(store.serviceRadiusKm||5))continue;
      const invRefs=products.map(p=>db.collection('inventory').doc(`${storeDoc.id}_${p.ref.id}`)),invSnaps=[];for(const r of invRefs)invSnaps.push(await tx.get(r));if(invSnaps.every((s,i)=>s.exists&&Number(s.get('available')||0)>=products[i].qty)){const load=Number(store.activeOrderCount||0);candidates.push({id:storeDoc.id,invRefs,load,score:load*10+(Number(store.distanceKm||0))});}}
    if(!candidates.length)throw new HttpsError('failed-precondition','No open serviceable store can fulfil this cart.');candidates.sort((a,b)=>a.score-b.score);const chosen=candidates[0],inventoryRefs=chosen.invRefs,inventorySnaps=[];for(const inventoryRef of inventoryRefs)inventorySnaps.push(await tx.get(inventoryRef));
    for(let i=0;i<products.length;i++){const p=products[i],s=inventorySnaps[i],inv=inventoryRefs[i];if(!s.exists||s.get('available')<p.qty)throw new HttpsError('failed-precondition','A product is out of stock.');tx.update(inv,{available:FieldValue.increment(-p.qty),reserved:FieldValue.increment(p.qty),updatedAt:FieldValue.serverTimestamp()});}
    tx.update(db.collection('stores').doc(chosen.id),{activeOrderCount:FieldValue.increment(1),updatedAt:FieldValue.serverTimestamp()});
    if(couponSnapshot){tx.update(db.collection('coupons').doc(couponCode),{redemptions:FieldValue.increment(1),updatedAt:FieldValue.serverTimestamp()});tx.create(couponRedemptionRef,{couponCode,customerId:uid,orderId:orderRef.id,discount,createdAt:FieldValue.serverTimestamp()});}
    tx.create(orderRef,{customerId:uid,storeId:chosen.id,items:products.map(p=>({productId:p.ref.id,name:p.snap.get('name'),quantity:p.qty,unitPrice:p.snap.get('price')})),address:addressData,status:'order_placed',paymentMethod,paymentStatus:paymentMethod==='cod'?'cod_due':'pending',couponCode:couponCode||null,subtotal,discount,platformFee,deliveryFee,tax,total,createdAt:FieldValue.serverTimestamp(),updatedAt:FieldValue.serverTimestamp()});return {orderId:orderRef.id,total,storeId:chosen.id,paymentMethod,discount,subtotal};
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
 if(!req.auth)throw new HttpsError('unauthenticated','Sign in required.');const orderId=String(req.data?.orderId||'');const ref=db.collection('orders').doc(orderId),snap=await ref.get();if(!snap.exists||snap.get('customerId')!==req.auth.uid)throw new HttpsError('permission-denied','Order access denied.');if(snap.get('paymentMethod')!=='razorpay'||snap.get('status')!=='order_placed'||snap.get('paymentStatus')==='paid')throw new HttpsError('failed-precondition','This order cannot start online payment.');
 if(!String(process.env.RAZORPAY_KEY_ID||'').startsWith('rzp_test_')&&process.env.RAZORPAY_LIVE_MODE!=='true')throw new HttpsError('failed-precondition','Razorpay is locked to test mode until RAZORPAY_LIVE_MODE is explicitly enabled.');
 if(snap.get('razorpayOrderId')&&snap.get('paymentStatus')==='initiated')return {id:snap.get('razorpayOrderId'),amount:Math.round(Number(snap.get('total'))*100),currency:'INR',keyId:process.env.RAZORPAY_KEY_ID};
 const rzp=new Razorpay({key_id:process.env.RAZORPAY_KEY_ID,key_secret:process.env.RAZORPAY_KEY_SECRET});const payment=await rzp.orders.create({amount:Math.round(snap.get('total')*100),currency:'INR',receipt:orderId});await ref.update({razorpayOrderId:payment.id,paymentStatus:'initiated'});return {id:payment.id,amount:payment.amount,currency:payment.currency,keyId:process.env.RAZORPAY_KEY_ID};
});

exports.verifyRazorpayPayment=onCall({enforceAppCheck:true,secrets:['RAZORPAY_KEY_ID','RAZORPAY_KEY_SECRET']},async req=>{
 if(!req.auth)throw new HttpsError('unauthenticated','Sign in required.');const {orderId,paymentId,signature}=req.data||{},ref=db.collection('orders').doc(String(orderId));const snap=await ref.get();if(!snap.exists||snap.get('customerId')!==req.auth.uid)throw new HttpsError('permission-denied','Order access denied.');if(!snap.get('razorpayOrderId')||!paymentId||!/^[a-f0-9]{64}$/i.test(String(signature||'')))throw new HttpsError('invalid-argument','Payment verification details are incomplete.');
 const expected=crypto.createHmac('sha256',process.env.RAZORPAY_KEY_SECRET).update(`${snap.get('razorpayOrderId')}|${paymentId}`).digest('hex');if(!crypto.timingSafeEqual(Buffer.from(expected),Buffer.from(String(signature))))throw new HttpsError('permission-denied','Payment signature is invalid.');
 const razorpay=new Razorpay({key_id:process.env.RAZORPAY_KEY_ID,key_secret:process.env.RAZORPAY_KEY_SECRET}),verifiedPayment=await razorpay.payments.fetch(paymentId);
 if(verifiedPayment.order_id!==snap.get('razorpayOrderId')||Number(verifiedPayment.amount)!==Math.round(Number(snap.get('total'))*100)||verifiedPayment.currency!=='INR'||verifiedPayment.status!=='captured')throw new HttpsError('failed-precondition','Razorpay has not confirmed a captured payment for this order.');
 await db.runTransaction(async tx=>{const fresh=await tx.get(ref);if(fresh.get('customerId')!==req.auth.uid||fresh.get('razorpayOrderId')!==snap.get('razorpayOrderId'))throw new HttpsError('permission-denied','Payment order changed.');if(fresh.get('paymentStatus')==='paid')return;tx.update(ref,{paymentStatus:'paid',paymentId,updatedAt:FieldValue.serverTimestamp()});tx.create(db.collection('payments').doc(paymentId),{customerId:req.auth.uid,orderId:ref.id,storeId:fresh.get('storeId'),paymentId,razorpayOrderId:fresh.get('razorpayOrderId'),amount:fresh.get('total'),currency:'INR',method:verifiedPayment.method||'razorpay',status:'captured',createdAt:FieldValue.serverTimestamp()});});return {ok:true};
});

exports.failUnpaidOrder=onCall({enforceAppCheck:true},async req=>{
 if(!req.auth)throw new HttpsError('unauthenticated','Sign in required.');const orderId=String(req.data?.orderId||''),ref=db.collection('orders').doc(orderId);
 await db.runTransaction(async tx=>{const order=await tx.get(ref);if(!order.exists||order.get('customerId')!==req.auth.uid)throw new HttpsError('permission-denied','Order access denied.');if(order.get('paymentMethod')!=='razorpay'||!['pending','initiated'].includes(order.get('paymentStatus')))throw new HttpsError('failed-precondition','Only an unpaid online order can be cancelled from checkout.');if(order.get('status')!=='order_placed')throw new HttpsError('failed-precondition','This order can no longer be cancelled automatically.');
   const items=order.get('items')||[],inventoryRefs=items.map(item=>db.collection('inventory').doc(`${order.get('storeId')}_${item.productId}`)),storeRef=db.collection('stores').doc(order.get('storeId')),inventory=[];for(const inventoryRef of inventoryRefs)inventory.push(await tx.get(inventoryRef));const store=await tx.get(storeRef),couponCode=order.get('couponCode'),couponRef=couponCode?db.collection('coupons').doc(couponCode):null,redemptionRef=couponCode?db.collection('couponRedemptions').doc(`${couponCode}_${req.auth.uid}`):null,coupon=couponRef?await tx.get(couponRef):null,redemption=redemptionRef?await tx.get(redemptionRef):null;
   inventory.forEach((snap,index)=>{if(snap.exists){const qty=Number(items[index].quantity||0);tx.update(inventoryRefs[index],{available:FieldValue.increment(qty),reserved:FieldValue.increment(-qty),updatedAt:FieldValue.serverTimestamp()});}});
   if(store.exists)tx.update(storeRef,{activeOrderCount:FieldValue.increment(-1),updatedAt:FieldValue.serverTimestamp()});if(coupon?.exists&&redemption?.exists){tx.update(couponRef,{redemptions:FieldValue.increment(-1),updatedAt:FieldValue.serverTimestamp()});tx.delete(redemptionRef);}tx.update(ref,{status:'cancelled',paymentStatus:'failed',paymentFailureReason:'checkout_cancelled',updatedAt:FieldValue.serverTimestamp()});tx.create(db.collection('payments').doc(),{customerId:req.auth.uid,orderId:ref.id,storeId:order.get('storeId'),amount:order.get('total'),currency:'INR',method:'razorpay',status:'failed',createdAt:FieldValue.serverTimestamp()});
 });return {ok:true};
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
