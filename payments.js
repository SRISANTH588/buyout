import { auth } from "../firebase/client.js";

async function callable(name,payload){
  if(!auth?.currentUser)throw new Error("Sign in before starting checkout.");
  const {getFunctions,httpsCallable}=await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-functions.js");
  return (await httpsCallable(getFunctions(),name)(payload)).data;
}
export const createRazorpayOrder=orderId=>callable("createRazorpayOrder",{orderId});
export const verifyRazorpayPayment=payload=>callable("verifyRazorpayPayment",payload);
export const failUnpaidOrder=orderId=>callable("failUnpaidOrder",{orderId});

export async function loadRazorpayCheckout(){
  if(window.Razorpay)return true;
  await new Promise((resolve,reject)=>{
    const script=document.createElement("script");script.src="https://checkout.razorpay.com/v1/checkout.js";script.async=true;
    script.onload=resolve;script.onerror=()=>reject(new Error("Razorpay checkout could not be loaded. Check your connection and retry."));document.head.append(script);
  });
  return Boolean(window.Razorpay);
}
