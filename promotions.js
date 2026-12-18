import { db, fb } from "../firebase/client.js";

export async function getActiveCoupon(code){
  if(!db)throw new Error("Promotions are unavailable until BUYIT is connected to Firebase.");
  const normalized=String(code||"").trim().toUpperCase();
  if(!/^[A-Z0-9_-]{3,24}$/.test(normalized))throw new Error("Enter a valid coupon code.");
  const snapshot=await fb.getDoc(fb.doc(db,"coupons",normalized));
  if(!snapshot.exists())throw new Error("Coupon code was not found.");
  const coupon=snapshot.data(),now=Date.now();
  if(coupon.active!==true||(coupon.startsAt?.toMillis?.()||0)>now||(coupon.endsAt?.toMillis?.()||0)<=now)throw new Error("This coupon is not active.");
  return {code:normalized,discountType:coupon.discountType,value:Number(coupon.value),minimumSubtotal:Number(coupon.minimumSubtotal||0),maxDiscount:Number(coupon.maxDiscount||0)};
}
