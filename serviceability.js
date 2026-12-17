import { db, fb } from "../firebase/client.js";

export function subscribeActiveStores(next, error=console.error) {
  if (!db) { next([]); return () => {}; }
  const q=fb.query(fb.collection(db,"stores"),fb.where("active","==",true),fb.limit(200));
  return fb.onSnapshot(q,snapshot=>next(snapshot.docs.map(doc=>({id:doc.id,...doc.data()}))),error);
}
