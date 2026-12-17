import { db, fb } from "../firebase/client.js";
export async function getProducts() {
  if (!db) return [];
  const snap = await fb.getDocs(fb.query(fb.collection(db,"products"), fb.where("active","==",true), fb.limit(100)));
  return snap.docs.map(d=>({id:d.id,...d.data()}));
}
export function subscribeProducts(next, error=console.error) {
  if (!db) return () => {};
  return fb.onSnapshot(fb.query(fb.collection(db,"products"),fb.where("active","==",true),fb.limit(100)),s=>next(s.docs.map(d=>({id:d.id,...d.data()}))),error);
}
