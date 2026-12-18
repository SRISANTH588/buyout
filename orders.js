import { auth, db, fb } from "../firebase/client.js";
export async function placeOrder(cart, address, paymentMethod="razorpay", couponCode="") {
  if (!auth?.currentUser || !db) throw new Error("Sign in and configure Firebase before placing an order.");
  const items=cart.map(({id,qty})=>({productId:String(id),quantity:Number(qty)}));
  if (!items.length || items.some(i=>!Number.isInteger(i.quantity)||i.quantity<1)) throw new Error("Your cart is empty or contains an invalid quantity.");
  const {getFunctions,httpsCallable}=await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-functions.js");
  const fn=httpsCallable(getFunctions(),"placeOrder");
  return (await fn({items,address,paymentMethod,couponCode})).data;
}
