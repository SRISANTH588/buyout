import "../theme-engine.js";
import { auth } from "../firebase/client.js";
import { requestPhoneCode, confirmPhoneCode } from "./auth.js";

const form=document.getElementById("login-form"),phone=document.getElementById("phone"),code=document.getElementById("code"),message=document.getElementById("auth-message"),button=document.getElementById("submit-btn"),codeRow=document.getElementById("code-row");
let awaitingCode=false;
form.addEventListener("submit",async event=>{
  event.preventDefault();message.textContent="";
  if(!auth){message.textContent="Phone sign-in is not configured yet. Connect the Firebase project first.";return;}
  button.disabled=true;
  try{
    if(!awaitingCode){if(!/^\d{10}$/.test(phone.value.trim()))throw new Error("Enter a valid 10-digit mobile number.");await requestPhoneCode(`+91${phone.value.trim()}`);awaitingCode=true;codeRow.hidden=false;phone.readOnly=true;button.textContent="Verify and continue";message.textContent="Verification code sent. Check your phone.";code.focus();}
    else{if(!/^\d{6}$/.test(code.value.trim()))throw new Error("Enter the 6-digit verification code.");const user=await confirmPhoneCode(code.value.trim());message.textContent="You’re signed in.";const next=new URLSearchParams(location.search).get("next");location.href=next&&next.startsWith("/")?next:"index.html";}
  }catch(error){message.textContent=error.message||"Could not complete sign-in. Please try again.";}
  finally{button.disabled=false;}
});
