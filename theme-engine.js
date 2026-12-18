import { db, fb } from "./firebase/client.js";

export const themePresets = {
  default: {name:"Everyday",festival:"default",tokens:{primary:"#0c831f",primaryDark:"#096b19",primaryLight:"#f0faf1",accent:"#1db954",gold:"#d4a017",bg:"#f7f7f8",surface:"#ffffff",text:"#1c1c1c",border:"#ebebeb",heroStart:"#0a5c16",heroEnd:"#1db954"},bannerTitle:"",bannerSubtitle:"",decoration:"none",motion:"none"},
  christmas:{name:"Winter Market",festival:"christmas",tokens:{primary:"#218a3a",primaryDark:"#14632a",primaryLight:"#a71d31",accent:"#e34e5c",gold:"#f4d57b",bg:"#740b1b",surface:"#871728",text:"#fff8e8",border:"#aa3a49",heroStart:"#07564a",heroEnd:"#063d38"},bannerTitle:"The Winter Market",bannerSubtitle:"Seasonal treats, gifts and comforting favourites",decoration:"snow",motion:"gentle"},
  sankranti:{name:"Kite Festival",festival:"sankranti",tokens:{primary:"#d96c12",primaryDark:"#a44808",primaryLight:"#fff4e6",accent:"#168c76",gold:"#f4bd28",bg:"#fffaf0",surface:"#ffffff",text:"#302318",border:"#f1e2c9",heroStart:"#e78b19",heroEnd:"#c84c28"},bannerTitle:"The Kite Festival",bannerSubtitle:"Celebrate the harvest with bright seasonal picks",decoration:"kites",motion:"gentle"},
  pongal:{name:"Harvest Celebration",festival:"pongal",tokens:{primary:"#b75a16",primaryDark:"#843b0b",primaryLight:"#fff3e5",accent:"#43823a",gold:"#e6b832",bg:"#fffaf1",surface:"#ffffff",text:"#30251b",border:"#efe2cd",heroStart:"#d98124",heroEnd:"#9a5d2b"},bannerTitle:"Harvest Celebration",bannerSubtitle:"Fresh picks for the season",decoration:"kites",motion:"gentle"},
  diwali:{name:"Festival of Lights",festival:"diwali",tokens:{primary:"#7441a6",primaryDark:"#512c78",primaryLight:"#f7efff",accent:"#d19a27",gold:"#f1c24e",bg:"#fbf8ff",surface:"#ffffff",text:"#211a2c",border:"#e8def0",heroStart:"#542b78",heroEnd:"#b77921"},bannerTitle:"Festival of Lights",bannerSubtitle:"Brighten the celebration with something special",decoration:"lights",motion:"glow"},
  holi:{name:"Colour Festival",festival:"holi",tokens:{primary:"#a82987",primaryDark:"#75205f",primaryLight:"#fff0fb",accent:"#158d9a",gold:"#e7a927",bg:"#fff9fd",surface:"#ffffff",text:"#261d26",border:"#f0deec",heroStart:"#d63876",heroEnd:"#6c5dd3"},bannerTitle:"The Colour Festival",bannerSubtitle:"A little colour for every kind of celebration",decoration:"colors",motion:"playful"},
  newyear:{name:"Midnight Celebration",festival:"newyear",tokens:{primary:"#253c85",primaryDark:"#182b63",primaryLight:"#edf1ff",accent:"#9b71d0",gold:"#e8be55",bg:"#f7f8ff",surface:"#ffffff",text:"#171c30",border:"#e0e4f2",heroStart:"#182c61",heroEnd:"#6345a5"},bannerTitle:"A Fresh Start",bannerSubtitle:"Make room for something wonderful",decoration:"confetti",motion:"sparkle"},
  ugadi:{name:"New Beginnings",festival:"ugadi",tokens:{primary:"#a95720",primaryDark:"#793b16",primaryLight:"#fff2e8",accent:"#368346",gold:"#e0b63e",bg:"#fffaf4",surface:"#ffffff",text:"#2b211b",border:"#eee0d2",heroStart:"#d27c2c",heroEnd:"#46804c"},bannerTitle:"New Beginnings",bannerSubtitle:"Celebrate the season with fresh favourites",decoration:"lights",motion:"gentle"},
  valentines:{name:"Little Moments",festival:"valentines",tokens:{primary:"#c43d66",primaryDark:"#8e2948",primaryLight:"#fff0f4",accent:"#8a4c80",gold:"#dcaa54",bg:"#fff9fb",surface:"#ffffff",text:"#2b1d24",border:"#f1dfe5",heroStart:"#ba4068",heroEnd:"#865183"},bannerTitle:"Celebrate Little Moments",bannerSubtitle:"Thoughtful treats for someone special",decoration:"hearts",motion:"gentle"},
  eid:{name:"Gather & Share",festival:"eid",tokens:{primary:"#14746b",primaryDark:"#0d504a",primaryLight:"#eaf8f5",accent:"#c69a35",gold:"#d9b44c",bg:"#f7fcfa",surface:"#ffffff",text:"#192a27",border:"#dcece7",heroStart:"#115a52",heroEnd:"#b18a32"},bannerTitle:"Gather & Share",bannerSubtitle:"Favourites for a table full of family and friends",decoration:"lights",motion:"glow"},
  independence:{name:"Together in Colour",festival:"independence",tokens:{primary:"#d66f20",primaryDark:"#a44f12",primaryLight:"#fff4e9",accent:"#16806a",gold:"#e2b73a",bg:"#fffaf3",surface:"#ffffff",text:"#27231f",border:"#ece2d4",heroStart:"#e47e26",heroEnd:"#197f69"},bannerTitle:"Together in Colour",bannerSubtitle:"Everyday favourites, proudly close to home",decoration:"ribbons",motion:"gentle"},
  republic:{name:"Together in Colour",festival:"republic",tokens:{primary:"#d66f20",primaryDark:"#a44f12",primaryLight:"#fff4e9",accent:"#16806a",gold:"#e2b73a",bg:"#fffaf3",surface:"#ffffff",text:"#27231f",border:"#ece2d4",heroStart:"#e47e26",heroEnd:"#197f69"},bannerTitle:"Together in Colour",bannerSubtitle:"Everyday favourites, proudly close to home",decoration:"ribbons",motion:"gentle"},
  ganesh:{name:"The Welcome Home",festival:"ganesh",tokens:{primary:"#c45121",primaryDark:"#8f3917",primaryLight:"#fff0e9",accent:"#31804d",gold:"#e7b93e",bg:"#fffaf6",surface:"#ffffff",text:"#2d211c",border:"#f0dfd5",heroStart:"#d35a29",heroEnd:"#8f6136"},bannerTitle:"The Welcome Home",bannerSubtitle:"Share the joy with fresh festive favourites",decoration:"lights",motion:"gentle"},
  dussehra:{name:"The Good Things",festival:"dussehra",tokens:{primary:"#bd6120",primaryDark:"#873f12",primaryLight:"#fff2e5",accent:"#3e7d42",gold:"#dfae32",bg:"#fffaf3",surface:"#ffffff",text:"#2e241b",border:"#efe1cf",heroStart:"#d27b25",heroEnd:"#8c5232"},bannerTitle:"The Good Things",bannerSubtitle:"Make room for a brighter season",decoration:"lights",motion:"gentle"},
  onam:{name:"Harvest Table",festival:"onam",tokens:{primary:"#43803b",primaryDark:"#2d5d28",primaryLight:"#eff8eb",accent:"#bc8424",gold:"#d5ad3d",bg:"#fbfcf5",surface:"#ffffff",text:"#22281f",border:"#e2e9d9",heroStart:"#3e7c3d",heroEnd:"#c3a13a"},bannerTitle:"The Harvest Table",bannerSubtitle:"Gather around with fresh seasonal favourites",decoration:"flowers",motion:"gentle"},
  halloween:{name:"After Dark",festival:"halloween",tokens:{primary:"#713eb0",primaryDark:"#4c287b",primaryLight:"#f5efff",accent:"#d46c19",gold:"#edac36",bg:"#faf8fd",surface:"#ffffff",text:"#241d2b",border:"#e8deef",heroStart:"#452368",heroEnd:"#d36b1e"},bannerTitle:"The After Dark Edit",bannerSubtitle:"A few treats for a playful night in",decoration:"sparkles",motion:"glow"},
  summer:{name:"Bright Days",festival:"summer",tokens:{primary:"#de6e2d",primaryDark:"#a94918",primaryLight:"#fff3e9",accent:"#138b9a",gold:"#e2bd38",bg:"#fffaf5",surface:"#ffffff",text:"#2c221d",border:"#f0e1d5",heroStart:"#f08e43",heroEnd:"#24a5a0"},bannerTitle:"Bright Days, Easy Living",bannerSubtitle:"Cool drinks and sunny-day essentials",decoration:"sunshine",motion:"gentle"},
  winter:{name:"Cosy Season",festival:"winter",tokens:{primary:"#39748c",primaryDark:"#245363",primaryLight:"#edf7fb",accent:"#718e9b",gold:"#d5ad62",bg:"#f7fbfd",surface:"#ffffff",text:"#1d2a30",border:"#dfebef",heroStart:"#285e79",heroEnd:"#688b9a"},bannerTitle:"The Cosy Season Edit",bannerSubtitle:"Warm comforts and everyday essentials",decoration:"snow",motion:"gentle"},
  blackfriday:{name:"The Big Basket Event",festival:"blackfriday",tokens:{primary:"#262626",primaryDark:"#111111",primaryLight:"#f0f0f0",accent:"#b58a31",gold:"#d2aa4d",bg:"#f7f7f7",surface:"#ffffff",text:"#171717",border:"#e2e2e2",heroStart:"#171717",heroEnd:"#555047"},bannerTitle:"The Big Basket Event",bannerSubtitle:"Limited-time offers on everyday favourites",decoration:"sparkles",motion:"glow"}
};

const colorKeys=["primary","primaryDark","primaryLight","accent","gold","bg","surface","text","border","heroStart","heroEnd"];
const fontFamilies=["Inter","Nunito","Poppins","DM Sans","Lora","Playfair Display"];
let publishedTheme=themePresets.default;
function safeTheme(input){
  const source=input?.config||input;
  if(!source||typeof source!=="object")return themePresets.default;
  const tokens={};
  for(const key of colorKeys){const value=source.tokens?.[key];tokens[key]=typeof value==="string"&&/^#[0-9a-fA-F]{6}$/.test(value)?value:themePresets.default.tokens[key];}
  const decoration=["none","snow","kites","lights","colors","confetti","hearts","ribbons","flowers","sparkles","sunshine"].includes(source.decoration)?source.decoration:"none";
  const motion=["none","gentle","glow","playful","sparkle"].includes(source.motion)?source.motion:"none";
  return {name:String(source.name||"Seasonal theme").slice(0,80),festival:String(source.festival||"custom").slice(0,40),tokens,fontFamily:fontFamilies.includes(source.fontFamily)?source.fontFamily:"Inter",bannerTitle:String(source.bannerTitle||"").slice(0,80),bannerSubtitle:String(source.bannerSubtitle||"").slice(0,160),decoration,motion,bannerImageUrl:typeof source.bannerImageUrl==="string"&&source.bannerImageUrl.startsWith("https://firebasestorage.googleapis.com/")?source.bannerImageUrl:""};
}
export function applyTheme(value,{preview=false}={}){
  const theme=safeTheme(value),root=document.documentElement;
  if(preview)root.dataset.themePreview="true";else delete root.dataset.themePreview;
  for(const key of colorKeys)root.style.setProperty(`--${key.replace(/[A-Z]/g,m=>`-${m.toLowerCase()}`)}`,theme.tokens[key]);
  root.style.setProperty("--green",theme.tokens.primary);root.style.setProperty("--green-d",theme.tokens.primaryDark);root.style.setProperty("--green-bg",`${theme.tokens.primary}18`);root.style.setProperty("--bg2",theme.tokens.surface);root.style.setProperty("--bg3",theme.tokens.primaryLight);root.style.setProperty("--card",theme.tokens.surface);root.style.setProperty("--white",theme.tokens.surface);root.style.setProperty("--text-2",theme.tokens.text);root.style.setProperty("--text2",theme.tokens.text);root.style.setProperty("--text3",theme.tokens.text);root.style.setProperty("--shadow",`0 4px 24px ${theme.tokens.text}14`);
  root.style.setProperty("--theme-font",`'${theme.fontFamily}',system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif`);
  root.dataset.theme=theme.festival;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content",theme.tokens.primary);
  if(document.querySelector(".site-head")&&!document.getElementById("buyit-info-theme-style")){
    const style=document.createElement("style");style.id="buyit-info-theme-style";style.textContent=`body{background:var(--bg)!important;color:var(--text)!important}.site-head,.sections article,.contact-card,.quick-links,.contact-card input,.contact-card textarea,.contact-card select{background:var(--surface)!important;color:var(--text)!important;border-color:var(--border)!important}.hero{background:linear-gradient(130deg,var(--primary-light),var(--surface))!important;border-color:var(--border)!important}.site-head a,.crumb a,.quick-links a span{color:var(--primary)!important}.site-head nav a,.hero p,.sections p,.contact-card>p{color:var(--text-2)!important}.contact-card button,.action-link{background:var(--primary)!important}`;document.head.append(style);
  }
  if((document.querySelector(".auth-page,.vo-nav,.legal-card"))&&!document.getElementById("buyit-app-theme-style")){
    const style=document.createElement("style");style.id="buyit-app-theme-style";style.textContent=`.auth-page{background:var(--bg)!important;color:var(--text)!important}.auth-art,.vo-hero{background:linear-gradient(135deg,var(--primary-light),var(--surface))!important}.auth-card,.vo-card,.legal-card{background:var(--surface)!important;color:var(--text)!important;border-color:var(--border)!important}.auth-form input,.vo-field input,.vo-field select,.vo-field textarea{background:var(--surface)!important;color:var(--text)!important;border-color:var(--border)!important}.auth-form button,.vo-submit{background:var(--primary)!important}.auth-mark,.vo-nav a,.vo-kicker{color:var(--primary)!important}.auth-art p,.auth-card p,.vo-hero p,.vo-card p{color:var(--text-2)!important}`;document.head.append(style);
  }
  document.body.dataset.festivalDecoration=theme.decoration;
  document.body.dataset.festivalMotion=theme.motion;
  const banner=document.getElementById("festival-banner");
  if(banner){banner.hidden=!theme.bannerTitle;banner.querySelector("strong").textContent=theme.bannerTitle;banner.querySelector("span").textContent=theme.bannerSubtitle;banner.style.backgroundImage=theme.bannerImageUrl?`linear-gradient(90deg,${theme.tokens.heroStart}dc,${theme.tokens.heroEnd}bf),url("${theme.bannerImageUrl}")`:`linear-gradient(90deg,var(--hero-start),var(--hero-end))`;banner.style.backgroundSize="cover";banner.style.backgroundPosition="center";document.body.classList.toggle("has-festival-banner",Boolean(theme.bannerTitle));}
  const effectLayer=document.getElementById("festival-effects");
  if(effectLayer){
    effectLayer.replaceChildren();
    const symbols={snow:["✦","❄"],kites:["🪁"],lights:["✧","✦"],colors:["●","✦"],confetti:["✦","●"],hearts:["♥","✧"],ribbons:["✦","❋"],flowers:["✿","✾"],sparkles:["✦","✧"],sunshine:["☼","✦"]}[theme.decoration]||[];
    symbols.forEach((symbol,index)=>{for(let i=0;i<5;i++){const particle=document.createElement("span");particle.textContent=symbol;particle.style.left=`${8+i*21+index*8}%`;particle.style.animationDelay=`${(i*0.7+index*.4)%4}s`;effectLayer.append(particle);}});
  }
  document.dispatchEvent(new CustomEvent("buyit:themechange",{detail:{theme,preview}}));
  return theme;
}
export function restorePublishedTheme(){applyTheme(publishedTheme);}
export function applyThemePreview(value){applyTheme(value,{preview:true});}

const themeSelector=document.getElementById("storefront-theme-select");
function chooseTheme(selected){
  if(selected==="default"){restorePublishedTheme();return;}
  applyThemePreview(themePresets[selected]||themePresets.default);
  if(themeSelector)themeSelector.value=selected;
}
if(themeSelector){
  themeSelector.addEventListener("change",()=>chooseTheme(themeSelector.value));
}
document.querySelectorAll("[data-theme-choice]").forEach(button=>button.addEventListener("click",()=>chooseTheme(button.dataset.themeChoice)));

applyTheme(themePresets.default);
if(db){
  fb.onSnapshot(fb.doc(db,"siteConfig","activeTheme"),snapshot=>{
    const state=snapshot.exists()?snapshot.data():null;
    const now=Date.now();
    const theme=state?.manualOverride?state.theme:state?.theme&&(!state.startAt||state.startAt.toMillis()<=now)&&(!state.endAt||state.endAt.toMillis()>now)?state.theme:themePresets.default;
    publishedTheme=safeTheme(theme);
    if(!document.documentElement.dataset.themePreview){applyTheme(publishedTheme);if(themeSelector)themeSelector.value=publishedTheme.festival in themePresets?publishedTheme.festival:"default";}
  },error=>console.warn("Published theme could not be loaded",error));
}
