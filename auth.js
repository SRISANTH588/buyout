import { auth, db, fb } from "../firebase/client.js";
let verifier, confirmation;
export async function requestPhoneCode(phone, container="recaptcha-container") {
  if (!auth) throw new Error("Firebase is not configured yet.");
  verifier ||= new fb.RecaptchaVerifier(auth,container,{size:"invisible"});
  confirmation=await fb.signInWithPhoneNumber(auth,phone,verifier);
  return confirmation;
}
export async function confirmPhoneCode(code) {
  if (!confirmation) throw new Error("Request a verification code first.");
  const result=await confirmation.confirm(code);
  await fb.setDoc(fb.doc(db,"users",result.user.uid),{uid:result.user.uid,phone:result.user.phoneNumber,role:"customer",updatedAt:fb.serverTimestamp()},{merge:true});
  return result.user;
}
