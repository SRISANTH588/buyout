import { auth, db, fb } from "../firebase/client.js";
export async function currentProfile() {
  if (!auth?.currentUser || !db) return null;
  const snap=await fb.getDoc(fb.doc(db,"users",auth.currentUser.uid));
  return snap.exists()?{uid:snap.id,...snap.data()}:null;
}
export async function subscribeRoleCollection(collectionName, profile, next) {
  if(!db||!profile) return ()=>{};
  let q;
  if(profile.role==="admin") q=fb.query(fb.collection(db,collectionName),fb.limit(100));
  else if(profile.role==="storeManager"||profile.role==="storeStaff") q=fb.query(fb.collection(db,collectionName),fb.where("storeId","==",profile.storeId),fb.limit(100));
  else if(profile.role==="supplier") q=fb.query(fb.collection(db,collectionName),fb.where("supplierId","==",profile.supplierId),fb.limit(100));
  else if(profile.role==="warehouse") q=fb.query(fb.collection(db,collectionName),fb.where("warehouseId","==",profile.warehouseId),fb.limit(100));
  else if(profile.role==="rider") q=fb.query(fb.collection(db,collectionName),fb.where("riderId","==",profile.uid),fb.limit(100));
  else q=fb.query(fb.collection(db,collectionName),fb.where("customerId","==",profile.uid),fb.limit(100));
  return fb.onSnapshot(q,s=>next(s.docs.map(d=>({id:d.id,...d.data()}))),console.error);
}
