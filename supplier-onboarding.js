import "../theme-engine.js";
import { auth, db, fb } from "../firebase/client.js";
import { currentProfile } from "./roles.js";

const form=document.getElementById("supplier-form"),status=document.getElementById("form-status"),submit=form.querySelector('[type="submit"]');
form.addEventListener("submit",async event=>{
 event.preventDefault();status.textContent="";if(!auth?.currentUser||!db){status.textContent="Sign in with your phone before submitting. Firebase setup is required.";return;}
 const profile=await currentProfile();if(!profile){status.textContent="Your account profile is not ready. Sign in again and retry.";return;}
 const data=Object.fromEntries(new FormData(form));for(const [k,v] of Object.entries(data))data[k]=String(v).trim();
 if(data.legalName.length<2||data.contactName.length<2||!/^\S+@\S+\.\S+$/.test(data.email)) {status.textContent="Check the business name, contact name, and email address.";return;}
 submit.disabled=true;
 try{const existing=await fb.getDocs(fb.query(fb.collection(db,"supplierApplications"),fb.where("ownerUid","==",auth.currentUser.uid),fb.limit(1)));if(!existing.empty){status.textContent="An application is already on file. The team will contact you after review.";return;}
  await fb.addDoc(fb.collection(db,"supplierApplications"),{...data,ownerUid:auth.currentUser.uid,phone:auth.currentUser.phoneNumber||"",status:"pending_review",createdAt:fb.serverTimestamp(),updatedAt:fb.serverTimestamp()});
  status.textContent="Application submitted. BUYIT will review your details before enabling supplier access.";form.reset();
 }catch(error){status.textContent=error.message||"Could not submit the application.";}finally{submit.disabled=false;}
});
