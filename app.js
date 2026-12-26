"use strict";
/* TripShield Insurance — original fictional brand. All data stays in this browser (localStorage). */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const BDT=n=>"৳"+Math.round(n).toLocaleString("en-IN");
const store={get(k,d){try{const v=localStorage.getItem("ts_"+k);return v?JSON.parse(v):d}catch(e){return d}},
set(k,v){localStorage.setItem("ts_"+k,JSON.stringify(v))}};
function toast(msg,kind=""){const w=$(".toast-wrap")||document.body.appendChild(Object.assign(document.createElement("div"),{className:"toast-wrap"}));
const t=document.createElement("div");t.className="toast "+kind;t.textContent=msg;w.appendChild(t);
setTimeout(()=>t.remove(),4200);}
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const stars=r=>"★".repeat(Math.round(r))+"☆".repeat(5-Math.round(r));
const todayISO=()=>new Date().toISOString().slice(0,10);
function daysBetween(a,b){const d=Math.round((new Date(b)-new Date(a))/864e5);return isNaN(d)?0:d+1;}
function refCode(p){const c="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let s="";for(let i=0;i<6;i++)s+=c[Math.floor(Math.random()*c.length)];return p+"-"+s;}

const REGIONS=["Bangladesh (Domestic)","Asia","Middle East","Europe / Schengen","Americas","Oceania","Africa","Worldwide"];
const REGION_FACTOR={"Bangladesh (Domestic)":0.6,"Asia":1,"Middle East":1.1,"Europe / Schengen":1.25,"Americas":1.5,"Oceania":1.3,"Africa":1.2,"Worldwide":1.6};

const PLANS=[
{id:"essential",name:"Essential Single Trip",type:"Single Trip",img:"images/16562841.jpg",perDay:210,
regions:["Asia","Middle East","Europe / Schengen","Oceania","Africa"],medical:2500000,cancel:300000,baggage:60000,delay:15000,liability:5000000,
rating:4.4,reviews:1284,maxDays:90,ageMin:0,ageMax:74,tag:"Best value",
blurb:"The cover most travellers need, at a price that leaves more for the trip itself: hospital bills, cancellation and lost bags, explained in plain words.",
features:["Emergency medical treatment and hospital stay","Trip cancellation for illness or family emergency","Lost or delayed baggage cover","Flight delay meals and hotel","24/7 emergency helpline in Bangla and English","Emergency evacuation to nearest suitable hospital"],
exclusions:["Pre-existing conditions not declared at purchase","Extreme sports unless the Adventure add-on is chosen","Travelling against medical advice","Loss of unattended valuables in public places"]},
{id:"complete",name:"Complete Single Trip",type:"Single Trip",img:"images/3140204.jpg",perDay:360,
regions:["Asia","Middle East","Europe / Schengen","Americas","Oceania","Africa","Worldwide"],medical:10000000,cancel:800000,baggage:150000,delay:40000,liability:20000000,
rating:4.8,reviews:2317,maxDays:180,ageMin:0,ageMax:79,tag:"Most popular",
blurb:"Our widest single-trip cover: higher medical limits, generous cancellation protection and gadget cover built in, for trips you cannot afford to lose.",
features:["Emergency medical treatment up to ৳1 crore","Cancellation and curtailment up to ৳8 lakh","Gadget cover for phone, camera and laptop included","Missed connection and flight delay cover","Personal liability up to ৳2 crore","Dental emergency treatment","24/7 emergency helpline in Bangla and English"],
exclusions:["Pre-existing conditions not declared at purchase","Professional or paid sporting activity","War zones and destinations under a do-not-travel advisory"]},
{id:"annual",name:"Annual Multi-Trip",type:"Annual",img:"images/12497127.jpg",perDay:145,annual:true,
regions:["Asia","Middle East","Europe / Schengen","Americas","Oceania","Africa","Worldwide"],medical:7500000,cancel:600000,baggage:120000,delay:30000,liability:10000000,
rating:4.7,reviews:986,maxDays:365,ageMin:18,ageMax:74,tag:"Frequent flyers",
blurb:"One policy for every trip in the next 12 months — up to 60 days per trip, unlimited trips. Buy once, travel all year without thinking about cover again.",
features:["Unlimited trips for 12 months, up to 60 days each","Emergency medical treatment up to ৳75 lakh","Cancellation cover on every trip","Domestic Bangladesh trips included free","Automatic renewal reminder 14 days before expiry","24/7 emergency helpline in Bangla and English"],
exclusions:["Single trips longer than 60 days","Pre-existing conditions not declared at purchase","Manual work abroad unless declared"]},
{id:"family",name:"Family Explorer",type:"Family",img:"images/1008155.jpg",perDay:300,
regions:["Asia","Middle East","Europe / Schengen","Americas","Oceania","Africa","Worldwide"],medical:6000000,cancel:700000,baggage:200000,delay:35000,liability:10000000,
rating:4.8,reviews:1742,maxDays:120,ageMin:0,ageMax:74,tag:"Kids covered free",
blurb:"Two adults and up to four children under 18 on one policy, with children covered at no extra premium and family-friendly delay and baggage limits.",
features:["Up to 4 children under 18 covered free with two adults","Emergency medical treatment for the whole family","Cancellation if any family member falls ill","Shared baggage limit up to ৳2 lakh","Childcare and hospital companion costs","24/7 emergency helpline in Bangla and English"],
exclusions:["Children travelling without a named adult on the policy","Pre-existing conditions not declared at purchase","School trips organised by a third party"]},
{id:"student",name:"Student Abroad",type:"Student",img:"images/5622645.jpg",perDay:130,
regions:["Asia","Middle East","Europe / Schengen","Americas","Oceania"],medical:5000000,cancel:250000,baggage:100000,delay:20000,liability:5000000,
rating:4.6,reviews:743,maxDays:365,ageMin:16,ageMax:40,tag:"Semester-long",
blurb:"Built for Bangladeshi students heading abroad: long stays, sponsor and tuition protection, and cover that universities accept for enrolment.",
features:["Stays up to 365 days with one policy","Tuition fee protection if studies are interrupted","Sponsor protection if a sponsor cannot continue","Emergency medical treatment up to ৳50 lakh","Laptop and study gadget cover","Visit from a family member if you are hospitalised"],
exclusions:["Routine check-ups and vaccinations","Pre-existing conditions not declared at purchase","Part-time work injuries covered by an employer scheme"]},
{id:"business",name:"Business Traveller",type:"Business",img:"images/14433234.jpg",perDay:430,
regions:["Asia","Middle East","Europe / Schengen","Americas","Oceania","Africa","Worldwide"],medical:10000000,cancel:1000000,baggage:200000,delay:60000,liability:30000000,
rating:4.7,reviews:659,maxDays:180,ageMin:18,ageMax:74,tag:"Work-ready",
blurb:"For founders, executives and teams on the move: replacement colleague cover, business equipment protection and priority claims handling.",
features:["Replacement colleague travel if you cannot attend","Business equipment and trade goods cover","Missed meeting and delay compensation","Priority claims line with 48-hour decisions","Emergency medical treatment up to ৳1 crore","Personal liability up to ৳3 crore"],
exclusions:["Manual or hazardous work unless declared","Pre-existing conditions not declared at purchase","Loss of business profits beyond stated limits"]},
{id:"adventure",name:"Adventure & Sports",type:"Adventure",img:"images/35310110.jpg",perDay:520,
regions:["Asia","Europe / Schengen","Americas","Oceania","Africa","Worldwide"],medical:12000000,cancel:600000,baggage:150000,delay:30000,liability:20000000,
rating:4.6,reviews:512,maxDays:120,ageMin:12,ageMax:64,tag:"60+ activities",
blurb:"Trekking, diving, skiing, rafting and more — medical and rescue cover for over 60 activities, with search-and-rescue costs included.",
features:["60+ activities including trekking to 6,000m and scuba to 40m","Search and rescue costs up to ৳25 lakh","Emergency medical treatment up to ৳1.2 crore","Equipment cover for owned and hired gear","Unused activity and lift-pass refunds","24/7 emergency helpline in Bangla and English"],
exclusions:["Activities above stated altitude or depth limits","Professional competition and racing","Diving without a recognised qualification"]},
{id:"cruise",name:"Cruise Cover",type:"Cruise",img:"images/37837505.jpg",perDay:390,
regions:["Asia","Europe / Schengen","Americas","Oceania","Worldwide"],medical:8000000,cancel:900000,baggage:150000,delay:45000,liability:10000000,
rating:4.5,reviews:388,maxDays:90,ageMin:0,ageMax:84,tag:"At sea",
blurb:"Cover designed for life on board: cabin confinement, missed ports, shore-excursion refunds and medical evacuation from the ship.",
features:["Cabin confinement benefit per day","Missed port and itinerary change compensation","Shore excursion cancellation refunds","Medical evacuation from ship to shore","Emergency medical treatment up to ৳80 lakh","Baggage cover including formal wear"],
exclusions:["Cruises booked after a storm warning for the route","Pre-existing conditions not declared at purchase","Excursions with unlicensed operators"]},
{id:"senior",name:"Senior Comfort",type:"Senior",img:"images/4127645.jpg",perDay:470,
regions:["Asia","Middle East","Europe / Schengen","Americas","Oceania"],medical:8000000,cancel:500000,baggage:100000,delay:30000,liability:10000000,
rating:4.7,reviews:904,maxDays:120,ageMin:60,ageMax:90,tag:"Ages 60–90",
blurb:"Respectful, straightforward cover for travellers aged 60 to 90, with declared pre-existing conditions assessed fairly and no upper-age surprises.",
features:["Ages 60 to 90 welcome, no medical exam needed","Declared pre-existing conditions assessed at quote","Emergency medical treatment up to ৳80 lakh","Companion travel if you are hospitalised","Large-print policy documents on request","24/7 emergency helpline in Bangla and English"],
exclusions:["Conditions not declared at purchase","Travelling against medical advice","Adventure activities unless added"]},
{id:"backpacker",name:"Backpacker Long-Stay",type:"Backpacker",img:"images/7009867.jpg",perDay:150,
regions:["Asia","Europe / Schengen","Americas","Oceania","Africa","Worldwide"],medical:4000000,cancel:200000,baggage:80000,delay:15000,liability:5000000,
rating:4.5,reviews:1120,maxDays:365,ageMin:16,ageMax:49,tag:"Up to 12 months",
blurb:"Months on the road, one honest price: long-stay medical and baggage cover with the freedom to extend from anywhere in the world.",
features:["Trips from 30 to 365 days","Extend your policy online while travelling","Emergency medical treatment up to ৳40 lakh","Working holiday and volunteering cover","Gadget cover for phone and camera","24/7 emergency helpline in Bangla and English"],
exclusions:["Manual work at height or with heavy machinery","Pre-existing conditions not declared at purchase","One-way travel with no return intention declared"]},
{id:"schengen",name:"Schengen Visa Cover",type:"Visa",img:"images/14555268.jpg",perDay:260,
regions:["Europe / Schengen"],medical:4500000,cancel:400000,baggage:80000,delay:20000,liability:10000000,
rating:4.6,reviews:1533,maxDays:180,ageMin:0,ageMax:84,tag:"Visa-compliant",
blurb:"Meets Schengen visa requirements in full — €30,000+ medical cover, repatriation included — with an embassy-ready certificate issued instantly.",
features:["€30,000+ emergency medical cover as required","Medical repatriation and return of remains included","Embassy-ready insurance certificate instantly","Visa refusal refund of premium","Valid across all 29 Schengen countries","24/7 emergency helpline in Bangla and English"],
exclusions:["Travel outside the Schengen area","Pre-existing conditions not declared at purchase","Visa refusal for reasons unrelated to insurance"]},
{id:"domestic",name:"Domestic Bangladesh Trip",type:"Domestic",img:"images/13471768.jpg",perDay:85,
regions:["Bangladesh (Domestic)"],medical:800000,cancel:60000,baggage:30000,delay:8000,liability:1000000,
rating:4.4,reviews:671,maxDays:60,ageMin:0,ageMax:84,tag:"Cox's Bazar to Sajek",
blurb:"Affordable cover for journeys inside Bangladesh — Cox's Bazar, Sajek, Sylhet, the Sundarbans — for accidents, delays and lost luggage.",
features:["Accident and emergency treatment across Bangladesh","Bus, train and domestic flight delay benefit","Lost luggage cover up to ৳30,000","Trip cancellation for illness or hartal disruption","Family pricing with children covered free","24/7 emergency helpline in Bangla and English"],
exclusions:["Daily commuting and routine travel","Pre-existing conditions not declared at purchase","Adventure activities unless added"]}
];
const planById=id=>PLANS.find(p=>p.id===id);

const ADDONS=[
{id:"cfar",name:"Cancel For Any Reason",desc:"Recover 75% of prepaid costs even if you simply change your mind, up to 48 hours before departure.",pct:0.38},
{id:"adventure",name:"Adventure Sports Extension",desc:"Adds trekking, diving, skiing, rafting and 50+ activities to plans that do not already include them.",perDay:140},
{id:"gadget",name:"Gadget Cover Plus",desc:"Phone, camera, laptop and drone cover up to ৳2 lakh against theft and accidental damage.",perDay:65},
{id:"car",name:"Rental Car Excess",desc:"Covers the excess charged by rental companies for collision damage or theft, up to ৳1.5 lakh.",perDay:90},
{id:"illness",name:"Covid & Illness Extension",desc:"Cancellation and medical cover if Covid or another epidemic illness disrupts your trip.",perDay:55},
{id:"winter",name:"Winter Sports",desc:"Skiing and snowboarding on-piste, equipment hire refunds and piste-closure benefit.",perDay:120}];
const PROMOS={SHIELD10:{pct:10,label:"10% off applied"},FAMILY20:{pct:20,label:"20% family discount applied"},
FIRST500:{flat:500,label:"৳500 off your first policy"},STUDENT25:{pct:25,label:"25% student discount applied"}};

const DESTINATIONS=[
["Thailand","Asia","High","complete",false,"Bangkok private hospitals are excellent but pricey; ৳50 lakh+ medical cover is wise."],
["Malaysia","Asia","Medium","essential",false,"Good-value private care in Kuala Lumpur; standard cover is usually enough."],
["Singapore","Asia","Very high","complete",false,"Among the most expensive hospital care in Asia — choose the highest medical limit you can."],
["India","Asia","Medium","essential",false,"Popular for medical trips; keep receipts and reports for smooth claims."],
["Nepal","Asia","Medium","adventure",false,"Trekking above 3,000m needs the Adventure plan or add-on for rescue cover."],
["Indonesia (Bali)","Asia","Medium","complete",false,"Scooter injuries are the top claim; a valid licence is required for cover."],
["Vietnam","Asia","Medium","essential",false,"Private clinics in Hanoi and Ho Chi Minh City charge international rates."],
["Japan","Asia","Very high","complete",false,"Superb care at very high prices; carry your policy card at all times."],
["Maldives","Asia","High","complete",false,"Resort islands rely on speedboat or seaplane evacuation — evacuation cover matters."],
["United Arab Emirates","Middle East","Very high","complete",false,"Dubai hospital bills rise fast; high medical limits strongly recommended."],
["Saudi Arabia","Middle East","High","complete",false,"Umrah travellers should confirm cover includes pilgrimage travel dates in full."],
["Qatar","Middle East","High","essential",false,"Transit stays over 24 hours still need cover for the full journey."],
["United Kingdom","Europe / Schengen","Very high","complete",false,"NHS emergency care is not free for visitors; private treatment is costly."],
["France","Europe / Schengen","High","schengen",true,"Schengen visa requires €30,000 medical cover including repatriation."],
["Germany","Europe / Schengen","High","schengen",true,"Schengen visa requires €30,000 medical cover including repatriation."],
["Italy","Europe / Schengen","High","schengen",true,"Schengen visa requires €30,000 medical cover including repatriation."],
["Spain","Europe / Schengen","High","schengen",true,"Schengen visa requires €30,000 medical cover including repatriation."],
["Switzerland","Europe / Schengen","Very high","complete",true,"Schengen rules apply and Swiss hospital prices are among Europe's highest."],
["United States","Americas","Very high","complete",false,"The most expensive healthcare in the world — never travel uninsured."],
["Canada","Americas","Very high","complete",false,"Hospital days can exceed ৳5 lakh; high limits are essential."],
["Australia","Oceania","Very high","complete",false,"No reciprocal healthcare for Bangladeshi visitors; full cover needed."],
["New Zealand","Oceania","High","adventure",false,"Adventure capital — check your activities are covered before you jump."],
["Egypt","Africa","Medium","essential",false,"Private care in Cairo is good; keep itemised bills for claims."],
["Bangladesh (Domestic)","Bangladesh (Domestic)","Low","domestic",false,"Domestic trips to Cox's Bazar, Sajek and Sylhet covered from ৳85 a day."]];

function ageFactor(age){if(age<18)return 0.7;if(age<=49)return 1;if(age<=64)return 1.35;if(age<=74)return 1.8;return 2.4;}
function eligible(plan,q){
 if(q.days>plan.maxDays)return false;
 if(!plan.regions.includes(q.region)&&q.region!=="Worldwide")return false;
 if(q.region==="Worldwide"&&!plan.regions.includes("Worldwide"))return false;
 return q.ages.every(a=>a>=plan.ageMin&&a<=plan.ageMax);}
function priceQuote(plan,q){
 const days=plan.annual?90:q.days;
 const regionF=REGION_FACTOR[q.region]||1;
 let base=0,ageLoad=0;
 q.ages.forEach(a=>{const b=plan.perDay*days*regionF;base+=b;ageLoad+=b*(ageFactor(a)-1);});
 const cancelCover=Math.min(q.tripCost||0,plan.cancel)*0.004;
 let addons=0;const addonLines=[];
 (q.addons||[]).forEach(id=>{const ad=ADDONS.find(x=>x.id===id);if(!ad)return;
  const cost=ad.pct?(base+ageLoad)*ad.pct:ad.perDay*q.days*q.ages.length;
  addons+=cost;addonLines.push({name:ad.name,cost});});
 const subtotal=base+ageLoad+cancelCover+addons;
 let discount=0,promoLabel="";
 if(q.promo&&PROMOS[q.promo]){const p=PROMOS[q.promo];
  discount=p.pct?subtotal*p.pct/100:Math.min(p.flat,subtotal);promoLabel=p.label;}
 const total=Math.max(299,subtotal-discount);
 return{base,ageLoad,cancelCover,addonLines,addons,subtotal,discount,promoLabel,total,
  points:Math.floor(total/50)};}

/* ---------- auth (salted SHA-256, browser only) ---------- */
async function hashPw(salt,pw){const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(salt+"::"+pw));
return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("");}
const users=()=>store.get("users",[]);
const session=()=>store.get("session",null);
const currentUser=()=>{const s=session();return s?users().find(u=>u.email===s.email)||null:null;};
function renderAuthArea(){const el=$("#authArea");if(!el)return;const u=currentUser();
 el.innerHTML=u?`<a href="dashboard.html" style="font-weight:700">${esc(u.name.split(" ")[0])}</a>
 <button class="btn small ghost" id="logoutBtn" type="button">Log out</button>`
 :`<a href="login.html">Log in</a><a class="btn small" href="quote.html">Get a quote</a>`;
 const lb=$("#logoutBtn");if(lb)lb.onclick=()=>{store.set("session",null);toast("You have been logged out.","ok");renderAuthArea();
  if(document.body.dataset.page==="dashboard")location.href="login.html";};}
function initChrome(){
 const saved=store.get("theme","light");document.documentElement.dataset.theme=saved;
 const tb=$("#themeBtn");if(tb)tb.onclick=()=>{const n=document.documentElement.dataset.theme==="dark"?"light":"dark";
  document.documentElement.dataset.theme=n;store.set("theme",n);tb.textContent=n==="dark"?"☀":"☾";};
 if(tb)tb.textContent=saved==="dark"?"☀":"☾";
 const burger=$("#burgerBtn");if(burger)burger.onclick=()=>$("#navLinks").classList.toggle("open");
 const page=document.body.dataset.page;
 $$("#navLinks a").forEach(a=>{if(a.dataset.nav===page)a.classList.add("active");});
 renderAuthArea();
 $$(".acc-q").forEach(q=>q.onclick=()=>q.parentElement.classList.toggle("open"));
 const nl=$("#newsletterForm");
 if(nl)nl.onsubmit=e=>{e.preventDefault();const em=$("#nlEmail").value.trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){toast("Please enter a valid email address.","err");return;}
  const list=store.get("newsletter",[]);if(!list.includes(em))list.push(em);store.set("newsletter",list);
  nl.reset();toast("Welcome aboard — travel tips and member offers are on the way.","ok");};}
function fieldError(id,bad){const f=$("#"+id);if(f)f.closest(".field")?.classList.toggle("invalid",bad);return !bad;}
const validEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/* ---------- favourites & compare ---------- */
const favs=()=>store.get("favs",[]);
function toggleFav(id){let f=favs();const on=f.includes(id);
 f=on?f.filter(x=>x!==id):[...f,id];store.set("favs",f);
 toast(on?"Removed from favourites.":"Saved to favourites.","ok");return !on;}
function planCard(p){const fav=favs().includes(p.id);
 return `<article class="card"><img class="thumb" src="${p.img}" alt="${esc(p.name)}">
 <div class="body"><div style="display:flex;justify-content:space-between;gap:8px;align-items:start">
 <span class="tag amber">${esc(p.tag)}</span>
 <button class="heart ${fav?"on":""}" data-fav="${p.id}" type="button" aria-label="Save ${esc(p.name)} to favourites">${fav?"♥":"♡"}</button></div>
 <h3>${esc(p.name)}</h3>
 <div><span class="stars">${stars(p.rating)}</span> <b>${p.rating}</b> <span class="muted small">(${p.reviews.toLocaleString()} reviews)</span></div>
 <p class="muted small">${esc(p.blurb)}</p>
 <ul class="cover-list small"><li>Medical up to ${BDT(p.medical)}</li><li>Cancellation up to ${BDT(p.cancel)}</li>
 <li>Baggage up to ${BDT(p.baggage)}</li></ul>
 <div class="foot"><span class="price">${BDT(p.perDay)}<small> / day</small></span>
 <span style="display:flex;gap:8px"><a class="btn small ghost" href="plan.html?id=${p.id}">Details</a>
 <a class="btn small" href="quote.html?plan=${p.id}">Get quote</a></span></div></div></article>`;}
function bindFavButtons(root=document){$$("[data-fav]",root).forEach(b=>b.onclick=()=>{const on=toggleFav(b.dataset.fav);
 b.classList.toggle("on",on);b.textContent=on?"♥":"♡";});}

/* ---------- home ---------- */
function initHome(){
 const dest=$("#hqDest");if(dest)dest.innerHTML=REGIONS.map(r=>`<option>${r}</option>`).join("");
 const start=$("#hqStart"),end=$("#hqEnd");
 if(start){start.min=todayISO();end.min=todayISO();
  start.value=new Date(Date.now()+7*864e5).toISOString().slice(0,10);
  end.value=new Date(Date.now()+14*864e5).toISOString().slice(0,10);}
 const form=$("#heroQuote");
 if(form)form.onsubmit=e=>{e.preventDefault();
  let ok=fieldError("hqStart",!start.value||start.value<todayISO());
  ok=fieldError("hqEnd",!end.value||end.value<start.value)&&ok;
  const trav=parseInt($("#hqTrav").value,10);
  ok=fieldError("hqTrav",!(trav>=1&&trav<=10))&&ok;
  if(!ok){toast("Please check your trip dates and traveller count.","err");return;}
  const qs=new URLSearchParams({region:dest.value,start:start.value,end:end.value,travellers:trav});
  location.href="quote.html?"+qs;};
 const feat=$("#featuredPlans");
 if(feat){feat.innerHTML=["complete","family","schengen"].map(id=>planCard(planById(id))).join("");bindFavButtons(feat);}}

/* ---------- plans listing ---------- */
function initPlans(){
 const grid=$("#planGrid");if(!grid)return;
 const types=["All",...new Set(PLANS.map(p=>p.type))];
 $("#typeChips").innerHTML=types.map((t,i)=>`<button type="button" class="chip ${i===0?"on":""}" data-type="${t}">${t}</button>`).join("");
 $("#regionFilter").innerHTML=`<option value="">All regions</option>`+REGIONS.map(r=>`<option>${r}</option>`).join("");
 let type="All";const compare=new Set(store.get("compare",[]));
 function render(){
  const q=$("#planSearch").value.trim().toLowerCase();
  const region=$("#regionFilter").value;
  const budget=+$("#budgetRange").value;
  $("#budgetLabel").textContent="Up to "+BDT(budget)+" / day";
  const sort=$("#sortSelect").value;
  let list=PLANS.filter(p=>(type==="All"||p.type===type)&&(!region||p.regions.includes(region))
   &&p.perDay<=budget&&(!q||(p.name+" "+p.type+" "+p.blurb).toLowerCase().includes(q)));
  const sorters={popular:(a,b)=>b.reviews-a.reviews,rating:(a,b)=>b.rating-a.rating,
   "price-low":(a,b)=>a.perDay-b.perDay,"price-high":(a,b)=>b.perDay-a.perDay,
   medical:(a,b)=>b.medical-a.medical,cancel:(a,b)=>b.cancel-a.cancel};
  list.sort(sorters[sort]||sorters.popular);
  $("#planCount").textContent=list.length+" of "+PLANS.length+" plans";
  grid.innerHTML=list.length?list.map(p=>planCard(p).replace("</article>",
   `<div style="padding:0 18px 18px"><label class="check-row" style="padding:9px 12px">
    <input type="checkbox" data-compare="${p.id}" ${compare.has(p.id)?"checked":""}>
    <span class="grow small"><b>Add to compare</b> (up to 3)</span></label></div></article>`)).join("")
   :`<div class="empty" style="grid-column:1/-1"><div class="big">🛡</div>
     <p>No plans match those filters yet. Try widening your budget or clearing the search.</p></div>`;
  bindFavButtons(grid);
  $$("[data-compare]",grid).forEach(c=>c.onchange=()=>{
   if(c.checked&&compare.size>=3){c.checked=false;toast("You can compare up to 3 plans at a time.","err");return;}
   c.checked?compare.add(c.dataset.compare):compare.delete(c.dataset.compare);
   store.set("compare",[...compare]);renderCompare();});
  renderCompare();}
 function renderCompare(){const box=$("#compareBox");const chosen=[...compare].map(planById).filter(Boolean);
  if(chosen.length<2){box.innerHTML=chosen.length?`<div class="notice">Add one more plan to see the side-by-side comparison.</div>`:"";return;}
  const rows=[["Premium",p=>BDT(p.perDay)+" / day"],["Medical limit",p=>BDT(p.medical)],
   ["Cancellation",p=>BDT(p.cancel)],["Baggage",p=>BDT(p.baggage)],["Flight delay",p=>BDT(p.delay)],
   ["Personal liability",p=>BDT(p.liability)],["Max trip length",p=>p.maxDays+" days"],
   ["Ages",p=>p.ageMin+"–"+p.ageMax],["Rating",p=>p.rating+" ("+p.reviews.toLocaleString()+" reviews)"],
   ["Regions",p=>p.regions.join(", ")]];
  box.innerHTML=`<h2 style="margin-top:8px">Side-by-side comparison</h2><div class="table-scroll"><table>
   <tr><th>Cover</th>${chosen.map(p=>`<th>${esc(p.name)}<br><a class="btn small" style="margin-top:8px" href="quote.html?plan=${p.id}">Get quote</a></th>`).join("")}</tr>
   ${rows.map(([label,fn])=>`<tr><th>${label}</th>${chosen.map(p=>`<td>${fn(p)}</td>`).join("")}</tr>`).join("")}
   </table></div>`;}
 $$("#typeChips .chip").forEach(c=>c.onclick=()=>{type=c.dataset.type;
  $$("#typeChips .chip").forEach(x=>x.classList.toggle("on",x===c));render();});
 ["planSearch","regionFilter","budgetRange","sortSelect"].forEach(id=>$("#"+id).addEventListener("input",render));
 render();}

/* ---------- plan detail ---------- */
function initPlan(){
 const id=new URLSearchParams(location.search).get("id");
 const p=planById(id)||PLANS[1];const box=$("#planDetail");if(!box)return;
 document.title=p.name+" — TripShield Insurance";
 const fav=favs().includes(p.id);
 box.innerHTML=`
 <div class="hero-band"><img src="${p.img}" alt="${esc(p.name)}">
 <div class="cap"><span class="tag amber">${esc(p.tag)}</span><h1 style="margin-top:10px">${esc(p.name)}</h1>
 <p><span class="stars">${stars(p.rating)}</span> <b>${p.rating}</b> · ${p.reviews.toLocaleString()} traveller reviews ·
 Ages ${p.ageMin}–${p.ageMax} · Trips up to ${p.maxDays} days</p></div></div>
 <div class="split" style="margin-top:28px"><div>
 <p style="font-size:1.08rem">${esc(p.blurb)}</p>
 <h2 style="margin-top:30px">Coverage at a glance</h2>
 <div class="table-scroll"><table>
 <tr><th>Cover</th><th>Limit</th><th>What it means</th></tr>
 <tr><td>Emergency medical</td><td><b>${BDT(p.medical)}</b></td><td>Hospital, surgery, ambulance and evacuation abroad.</td></tr>
 <tr><td>Trip cancellation</td><td><b>${BDT(p.cancel)}</b></td><td>Prepaid flights and hotels if illness or emergency stops your trip.</td></tr>
 <tr><td>Baggage</td><td><b>${BDT(p.baggage)}</b></td><td>Lost, stolen or damaged bags and belongings.</td></tr>
 <tr><td>Flight delay</td><td><b>${BDT(p.delay)}</b></td><td>Meals, hotel and essentials while you wait.</td></tr>
 <tr><td>Personal liability</td><td><b>${BDT(p.liability)}</b></td><td>If you accidentally injure someone or damage property.</td></tr>
 <tr><td>Regions covered</td><td colspan="2">${p.regions.join(", ")}</td></tr></table></div>
 <div class="grid2" style="margin-top:28px">
 <div class="panel"><h3>What's covered</h3><ul class="cover-list" style="margin-top:12px">
 ${p.features.map(f=>`<li>${esc(f)}</li>`).join("")}</ul></div>
 <div class="panel"><h3>What's not covered</h3><ul class="cover-list" style="margin-top:12px">
 ${p.exclusions.map(f=>`<li class="no">${esc(f)}</li>`).join("")}</ul>
 <p class="muted small" style="margin-top:12px">Full policy wording is emailed with your certificate and available from our team on request.</p></div></div>
 </div>
 <aside class="panel sticky"><h3>Your premium</h3>
 <p class="muted small">From <span class="price">${BDT(p.perDay)}</span> per day. Adjust your trip to see the exact price — the full amount, upfront, no surprises later.</p>
 <div style="display:grid;gap:13px;margin-top:16px">
 <div class="field"><label for="pcRegion">Destination region</label>
 <select id="pcRegion">${p.regions.map(r=>`<option>${r}</option>`).join("")}</select></div>
 <div class="form-grid" style="grid-template-columns:1fr 1fr">
 <div class="field"><label for="pcStart">Departure</label><input type="date" id="pcStart"></div>
 <div class="field"><label for="pcEnd">Return</label><input type="date" id="pcEnd"></div></div>
 <div class="field"><label for="pcAges">Traveller ages (comma separated)</label>
 <input id="pcAges" value="30"></div>
 <div class="field"><label for="pcCost">Prepaid trip cost (BDT)</label>
 <input type="number" id="pcCost" value="80000" min="0"></div>
 <div id="pcAddons" style="display:grid;gap:9px"></div>
 <div id="pcResult"></div>
 <button class="btn" id="pcBuy" type="button" style="width:100%">Buy this cover</button>
 <button class="btn ghost" id="pcFav" type="button" style="width:100%">${fav?"♥ Saved to favourites":"♡ Save to favourites"}</button>
 </div></aside></div>`;
 const start=$("#pcStart"),end=$("#pcEnd");
 start.min=end.min=todayISO();
 start.value=new Date(Date.now()+7*864e5).toISOString().slice(0,10);
 end.value=new Date(Date.now()+14*864e5).toISOString().slice(0,10);
 $("#pcAddons").innerHTML=ADDONS.map(a=>`<label class="check-row" style="padding:10px 12px">
  <input type="checkbox" data-addon="${a.id}"><span class="grow small"><b>${a.name}</b><br>
  <span class="muted">${a.pct?Math.round(a.pct*100)+"% of base premium":BDT(a.perDay)+" / day"}</span></span></label>`).join("");
 function readQ(){const ages=$("#pcAges").value.split(",").map(x=>parseInt(x,10)).filter(x=>x>=0&&x<=110);
  return{region:$("#pcRegion").value,start:start.value,end:end.value,
   days:Math.max(1,daysBetween(start.value,end.value)),ages:ages.length?ages:[30],
   tripCost:+$("#pcCost").value||0,addons:$$("[data-addon]:checked").map(c=>c.dataset.addon)};}
 function calc(){const q=readQ();const r=priceQuote(p,q);
  $("#pcResult").innerHTML=`<div class="line-row"><span>${q.days} days · ${q.ages.length} traveller(s)</span><span>${BDT(r.base+r.ageLoad)}</span></div>
  ${r.addonLines.map(l=>`<div class="line-row"><span>${esc(l.name)}</span><span>${BDT(l.cost)}</span></div>`).join("")}
  <div class="line-row total"><span>Total premium</span><span>${BDT(r.total)}</span></div>
  <p class="muted small">Earn ${r.points} ShieldPoints with this policy.</p>`;
  return q;}
 ["pcRegion","pcStart","pcEnd","pcAges","pcCost"].forEach(i=>$("#"+i).addEventListener("input",calc));
 $$("[data-addon]").forEach(c=>c.onchange=calc);calc();
 $("#pcBuy").onclick=()=>{const q=calc();
  const qs=new URLSearchParams({plan:p.id,region:q.region,start:q.start,end:q.end,
   ages:q.ages.join(","),tripCost:q.tripCost,addons:q.addons.join(",")});
  location.href="quote.html?"+qs;};
 $("#pcFav").onclick=e=>{const on=toggleFav(p.id);
  e.currentTarget.textContent=on?"♥ Saved to favourites":"♡ Save to favourites";};}

/* ---------- quote + buy flow ---------- */
function initQuote(){
 const root=$("#quoteRoot");if(!root)return;
 const params=new URLSearchParams(location.search);
 const state={plan:params.get("plan")||"complete",region:params.get("region")||"Asia",
  country:"",start:params.get("start")||new Date(Date.now()+7*864e5).toISOString().slice(0,10),
  end:params.get("end")||new Date(Date.now()+14*864e5).toISOString().slice(0,10),
  ages:(params.get("ages")||"").split(",").map(Number).filter(x=>x>0),
  tripCost:+params.get("tripCost")||80000,
  addons:(params.get("addons")||"").split(",").filter(x=>ADDONS.some(a=>a.id===x)),
  promo:"",step:1,payMethod:"bKash"};
 if(!state.ages.length){const n=Math.min(10,Math.max(1,+params.get("travellers")||1));
  state.ages=Array(n).fill(30);}
 if(!planById(state.plan))state.plan="complete";
 const q=()=>({region:state.region,days:Math.max(1,daysBetween(state.start,state.end)),
  ages:state.ages,tripCost:state.tripCost,addons:state.addons,promo:state.promo});
 function ageInputs(){return state.ages.map((a,i)=>`<div class="field">
  <label for="age${i}">Traveller ${i+1} age</label>
  <input type="number" id="age${i}" min="0" max="110" value="${a}"><span class="err">Enter an age between 0 and 110.</span></div>`).join("");}
 function summaryHTML(){const p=planById(state.plan);const r=priceQuote(p,q());
  return `<div class="panel sticky"><h3>${esc(p.name)}</h3>
  <p class="muted small">${esc(state.region)}${state.country?" · "+esc(state.country):""} · ${state.start} → ${state.end}<br>
  ${q().days} days · ${state.ages.length} traveller(s)</p>
  <div style="margin-top:14px">
  <div class="line-row"><span>Base premium</span><span>${BDT(r.base)}</span></div>
  ${r.ageLoad?`<div class="line-row"><span>Age loading</span><span>${BDT(r.ageLoad)}</span></div>`:""}
  ${r.cancelCover?`<div class="line-row"><span>Cancellation protection on ${BDT(state.tripCost)}</span><span>${BDT(r.cancelCover)}</span></div>`:""}
  ${r.addonLines.map(l=>`<div class="line-row"><span>${esc(l.name)}</span><span>${BDT(l.cost)}</span></div>`).join("")}
  ${r.discount?`<div class="line-row" style="color:var(--good)"><span>${esc(r.promoLabel)} (${esc(state.promo)})</span><span>−${BDT(r.discount)}</span></div>`:""}
  <div class="line-row total"><span>Total to pay</span><span>${BDT(r.total)}</span></div></div>
  <p class="muted small" style="margin-top:10px">Full price upfront — no hidden fees. Earn ${r.points} ShieldPoints.
  Free cancellation within 14 days if you have not travelled.</p>
  <div class="notice" style="margin-top:14px">Have a code? Try <b>SHIELD10</b> for 10% off your first policy.</div></div>`;}
 function compareHTML(){const rows=PLANS.filter(p=>eligible(p,q()))
   .map(p=>({p,r:priceQuote(p,q())})).sort((a,b)=>a.r.total-b.r.total);
  if(!rows.length)return `<div class="notice">No plan covers this exact trip yet — check traveller ages and trip length, or call us and we will find a way.</div>`;
  return `<h3 style="margin:26px 0 12px">Every eligible plan, priced for your trip</h3>
  <div class="table-scroll"><table><tr><th>Plan</th><th>Medical</th><th>Cancellation</th><th>Your premium</th><th></th></tr>
  ${rows.map(({p,r})=>`<tr${p.id===state.plan?' style="background:var(--surface2)"':""}>
   <td><b>${esc(p.name)}</b><br><span class="stars">${stars(p.rating)}</span> ${p.rating}</td>
   <td>${BDT(p.medical)}</td><td>${BDT(p.cancel)}</td><td><b>${BDT(r.total)}</b></td>
   <td><button type="button" class="btn small ${p.id===state.plan?"ghost":""}" data-pick="${p.id}">
   ${p.id===state.plan?"Selected":"Choose"}</button></td></tr>`).join("")}</table></div>`;}
 function stepsHTML(){const labels=["Trip & travellers","Add-ons & promo","Payment"];
  return `<div class="steps">${labels.map((l,i)=>`<div class="step ${state.step===i+1?"on":state.step>i+1?"done":""}">
   ${state.step>i+1?"✓":i+1}. ${l}</div>`).join("")}</div>`;}
 function render(){
  let main="";
  if(state.step===1)main=`<div class="panel"><h3>Where and when are you travelling?</h3>
   <div class="form-grid" style="margin-top:16px">
   <div class="field"><label for="qRegion">Destination region</label>
   <select id="qRegion">${REGIONS.map(r=>`<option ${r===state.region?"selected":""}>${r}</option>`).join("")}</select></div>
   <div class="field"><label for="qCountry">Main country</label>
   <input id="qCountry" value="${esc(state.country)}"><span class="err">Tell us your main destination country.</span></div>
   <div class="field"><label for="qStart">Departure date</label>
   <input type="date" id="qStart" value="${state.start}"><span class="err">Departure cannot be in the past.</span></div>
   <div class="field"><label for="qEnd">Return date</label>
   <input type="date" id="qEnd" value="${state.end}"><span class="err">Return must be on or after departure.</span></div>
   <div class="field"><label for="qTripCost">Prepaid trip cost (BDT)</label>
   <input type="number" id="qTripCost" min="0" value="${state.tripCost}"></div>
   <div class="field"><label for="qPlan">Plan</label>
   <select id="qPlan">${PLANS.map(p=>`<option value="${p.id}" ${p.id===state.plan?"selected":""}>${esc(p.name)} — ${BDT(p.perDay)}/day</option>`).join("")}</select></div>
   </div>
   <h3 style="margin:22px 0 12px">Travellers</h3>
   <div class="form-grid" id="ageGrid">${ageInputs()}</div>
   <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap">
   <button type="button" class="btn small ghost" id="addTrav">+ Add traveller</button>
   <button type="button" class="btn small ghost" id="removeTrav">− Remove traveller</button></div>
   <div id="compareArea">${compareHTML()}</div>
   <button type="button" class="btn" id="toStep2" style="margin-top:24px;width:100%">Continue to add-ons</button></div>`;
  if(state.step===2)main=`<div class="panel"><h3>Optional add-ons</h3>
   <p class="muted small">Everything is off unless you choose it. Add only what your trip needs.</p>
   <div style="display:grid;gap:11px;margin-top:16px">
   ${ADDONS.map(a=>`<label class="check-row"><input type="checkbox" data-addon="${a.id}" ${state.addons.includes(a.id)?"checked":""}>
    <span class="grow"><b>${a.name}</b><br><span class="muted small">${a.desc}</span></span>
    <b>${a.pct?Math.round(a.pct*100)+"% of base":BDT(a.perDay)+"/day"}</b></label>`).join("")}</div>
   <h3 style="margin:24px 0 10px">Promo code</h3>
   <div style="display:flex;gap:10px;flex-wrap:wrap">
   <div class="field" style="flex:1;min-width:180px"><input id="promoInput" value="${esc(state.promo)}" style="text-transform:uppercase"></div>
   <button type="button" class="btn teal" id="applyPromo">Apply code</button></div>
   <p class="muted small" style="margin-top:8px">SHIELD10 · FAMILY20 · FIRST500 · STUDENT25</p>
   <div style="display:flex;gap:10px;margin-top:24px;flex-wrap:wrap">
   <button type="button" class="btn ghost" id="back1">Back</button>
   <button type="button" class="btn" id="toStep3" style="flex:1">Continue to payment</button></div></div>`;
  if(state.step===3){const u=currentUser();const r=priceQuote(planById(state.plan),q());
   main=`<div class="panel"><h3>Payment</h3>
   <p class="muted small">Pay <b>${BDT(r.total)}</b> securely. Your policy certificate is issued the moment payment succeeds.</p>
   <div class="form-grid" style="margin-top:16px">
   <div class="field"><label for="payName">Policyholder full name</label>
   <input id="payName" value="${esc(u?u.name:"")}"><span class="err">Enter the policyholder's full name.</span></div>
   <div class="field"><label for="payEmail">Email for certificate</label>
   <input type="email" id="payEmail" value="${esc(u?u.email:"")}"><span class="err">Enter a valid email address.</span></div>
   <div class="field"><label for="payPhone">Mobile number</label>
   <input id="payPhone" value="${esc(u?u.phone||"":"")}"><span class="err">Enter a valid Bangladeshi mobile number (01XXXXXXXXX).</span></div>
   <div class="field"><label for="payMethod">Payment method</label>
   <select id="payMethod">${["bKash","Nagad","Card","Cash at office"].map(m=>`<option ${m===state.payMethod?"selected":""}>${m}</option>`).join("")}</select></div>
   <div class="field" id="payRefField"><label for="payRef" id="payRefLabel">bKash / Nagad number or card last 4 digits</label>
   <input id="payRef"><span class="err">Enter the payment number or last 4 digits.</span></div>
   </div>
   <label class="check-row" style="margin-top:16px"><input type="checkbox" id="agreeTerms">
   <span class="grow small">I confirm the trip details are correct and I accept the policy terms, including the exclusions shown on the plan page.</span></label>
   <div style="display:flex;gap:10px;margin-top:22px;flex-wrap:wrap">
   <button type="button" class="btn ghost" id="back2">Back</button>
   <button type="button" class="btn" id="payNow" style="flex:1">Pay ${BDT(r.total)} & issue policy</button></div></div>`;}
  root.innerHTML=stepsHTML()+`<div class="split"><div>${main}</div><div>${summaryHTML()}</div></div>`;
  bind();}
 function syncStep1(){state.region=$("#qRegion").value;state.country=$("#qCountry").value.trim();
  state.start=$("#qStart").value;state.end=$("#qEnd").value;
  state.tripCost=Math.max(0,+$("#qTripCost").value||0);state.plan=$("#qPlan").value;
  state.ages=state.ages.map((_,i)=>parseInt($("#age"+i).value,10));}
 function bind(){
  $$("[data-pick]").forEach(b=>b.onclick=()=>{syncStep1();state.plan=b.dataset.pick;render();
   toast(planById(state.plan).name+" selected.","ok");});
  if(state.step===1){
   ["qRegion","qStart","qEnd","qTripCost","qPlan"].forEach(id=>$("#"+id).addEventListener("change",()=>{
    syncStep1();render();}));
   $("#addTrav").onclick=()=>{syncStep1();if(state.ages.length>=10){toast("Up to 10 travellers per policy — call us for group cover.","err");return;}
    state.ages.push(30);render();};
   $("#removeTrav").onclick=()=>{syncStep1();if(state.ages.length<=1){toast("At least one traveller is needed.","err");return;}
    state.ages.pop();render();};
   $("#toStep2").onclick=()=>{syncStep1();
    let ok=fieldError("qCountry",state.country.length<2);
    ok=fieldError("qStart",!state.start||state.start<todayISO())&&ok;
    ok=fieldError("qEnd",!state.end||state.end<state.start)&&ok;
    state.ages.forEach((a,i)=>{ok=fieldError("age"+i,!(a>=0&&a<=110))&&ok;});
    if(!ok){toast("Please fix the highlighted fields.","err");return;}
    if(!eligible(planById(state.plan),q())){toast("That plan does not cover this trip — choose from the eligible plans below.","err");render();return;}
    state.step=2;render();window.scrollTo({top:0,behavior:"smooth"});};}
  if(state.step===2){
   $$("[data-addon]").forEach(c=>c.onchange=()=>{state.addons=$$("[data-addon]:checked").map(x=>x.dataset.addon);render();});
   $("#applyPromo").onclick=()=>{const code=$("#promoInput").value.trim().toUpperCase();
    if(!code){state.promo="";render();return;}
    if(PROMOS[code]){state.promo=code;toast(PROMOS[code].label+".","ok");}
    else{state.promo="";toast("That promo code is not valid.","err");}
    render();};
   $("#back1").onclick=()=>{state.step=1;render();};
   $("#toStep3").onclick=()=>{state.step=3;render();window.scrollTo({top:0,behavior:"smooth"});};}
  if(state.step===3){
   const method=$("#payMethod");
   const syncRef=()=>{state.payMethod=method.value;
    $("#payRefField").style.display=method.value==="Cash at office"?"none":"flex";
    $("#payRefLabel").textContent=method.value==="Card"?"Card last 4 digits":method.value+" number";};
   method.onchange=syncRef;syncRef();
   $("#back2").onclick=()=>{state.step=2;render();};
   $("#payNow").onclick=()=>{
    const name=$("#payName").value.trim(),email=$("#payEmail").value.trim(),
     phone=$("#payPhone").value.trim(),ref=$("#payRef").value.trim();
    let ok=fieldError("payName",name.length<3);
    ok=fieldError("payEmail",!validEmail(email))&&ok;
    ok=fieldError("payPhone",!/^01[3-9]\d{8}$/.test(phone))&&ok;
    if(state.payMethod!=="Cash at office")
     ok=fieldError("payRef",state.payMethod==="Card"?!/^\d{4}$/.test(ref):!/^01[3-9]\d{8}$/.test(ref))&&ok;
    if(!$("#agreeTerms").checked){toast("Please accept the policy terms to continue.","err");return;}
    if(!ok){toast("Please fix the highlighted fields.","err");return;}
    const p=planById(state.plan),r=priceQuote(p,q());
    const policy={ref:refCode("TS"),planId:p.id,planName:p.name,region:state.region,country:state.country,
     start:state.start,end:state.end,days:q().days,ages:state.ages,tripCost:state.tripCost,
     addons:state.addons,promo:state.promo,total:r.total,points:r.points,holder:name,email,phone,
     payMethod:state.payMethod,status:"Active",boughtAt:new Date().toISOString(),
     owner:currentUser()?currentUser().email:email};
    const policies=store.get("policies",[]);policies.unshift(policy);store.set("policies",policies);
    root.innerHTML=`<div class="panel" style="text-align:center;max-width:680px;margin:0 auto">
     <div class="success-ic">✓</div><h2>You're covered, ${esc(name.split(" ")[0])}!</h2>
     <p class="muted">Policy reference</p><p style="font-size:1.8rem;font-weight:800;letter-spacing:.06em">${policy.ref}</p>
     <div style="text-align:left;margin:20px 0">
     <div class="line-row"><span>Plan</span><b>${esc(p.name)}</b></div>
     <div class="line-row"><span>Destination</span><b>${esc(state.country)} (${esc(state.region)})</b></div>
     <div class="line-row"><span>Travel dates</span><b>${state.start} → ${state.end} (${q().days} days)</b></div>
     <div class="line-row"><span>Travellers</span><b>${state.ages.length} (ages ${state.ages.join(", ")})</b></div>
     <div class="line-row"><span>Medical limit</span><b>${BDT(p.medical)}</b></div>
     <div class="line-row"><span>Paid via ${esc(state.payMethod)}</span><b>${BDT(r.total)}</b></div>
     <div class="line-row"><span>ShieldPoints earned</span><b>${r.points}</b></div></div>
     <p class="muted small">Your certificate and policy wording have been sent to ${esc(email)}.
     Keep the reference <b>${policy.ref}</b> handy — you will need it to file a claim.</p>
     <div class="no-print" style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:20px">
     <button type="button" class="btn teal" onclick="window.print()">Print policy summary</button>
     <a class="btn" href="dashboard.html">Go to my dashboard</a>
     <a class="btn ghost" href="claims.html">How to claim</a></div></div>`;
    window.scrollTo({top:0,behavior:"smooth"});
    toast("Policy "+policy.ref+" issued successfully.","ok");};}}
 render();}

/* ---------- claims ---------- */
const CLAIM_STAGES=["Submitted","Documents review","Assessment","Decision"];
function claimStage(c){if(c.status==="Withdrawn")return -1;
 const days=Math.floor((Date.now()-new Date(c.filedAt))/864e5);
 const seed=[...c.ref].reduce((s,ch)=>s+ch.charCodeAt(0),0)%2;
 return Math.min(3,Math.floor(days/2)+seed*(days>0?1:0));}
function claimTimeline(c){const stage=claimStage(c);
 if(stage<0)return `<div class="notice">This claim was withdrawn. Contact us if you need to reopen it.</div>`;
 return `<ol class="timeline">${CLAIM_STAGES.map((s,i)=>`<li class="${i<stage?"done":i===stage?"now":""}">
  <b>${s}${i===stage?" — in progress":""}</b>
  <span class="muted small">${["We have your claim and reference number.",
   "Our team checks your documents and asks for anything missing.",
   "An assessor reviews your case against your policy cover.",
   "We confirm the outcome and arrange payment to your bank or bKash."][i]}</span></li>`).join("")}</ol>
  ${stage===3?`<div class="notice">Decision stage reached — our claims team will contact you with the outcome and payment details.</div>`:""}`;}
function initClaims(){
 const form=$("#claimForm");if(!form)return;
 const policies=store.get("policies",[]);
 const sel=$("#clPolicyPick");
 if(sel)sel.innerHTML=`<option value="">Type my reference below</option>`+
  policies.map(p=>`<option value="${p.ref}">${p.ref} — ${esc(p.planName)} (${p.start} → ${p.end})</option>`).join("");
 if(sel)sel.onchange=()=>{if(sel.value)$("#clPolicy").value=sel.value;};
 $("#clDate").max=todayISO();
 form.onsubmit=e=>{e.preventDefault();
  const policyRef=$("#clPolicy").value.trim().toUpperCase();
  const type=$("#clType").value,date=$("#clDate").value,
   amount=+$("#clAmount").value,desc=$("#clDesc").value.trim(),
   name=$("#clName").value.trim(),email=$("#clEmail").value.trim();
  let ok=fieldError("clPolicy",!/^TS-[A-Z0-9]{6}$/.test(policyRef));
  ok=fieldError("clDate",!date||date>todayISO())&&ok;
  ok=fieldError("clAmount",!(amount>0))&&ok;
  ok=fieldError("clDesc",desc.length<20)&&ok;
  ok=fieldError("clName",name.length<3)&&ok;
  ok=fieldError("clEmail",!validEmail(email))&&ok;
  if(!ok){toast("Please fix the highlighted fields.","err");return;}
  const known=policies.some(p=>p.ref===policyRef);
  const docs=$$("[data-doc]:checked").map(c=>c.dataset.doc);
  const claim={ref:refCode("CL"),policyRef,type,date,amount,desc,name,email,docs,
   status:"Open",filedAt:new Date().toISOString(),notes:[],
   owner:currentUser()?currentUser().email:email,verifiedPolicy:known};
  const claims=store.get("claims",[]);claims.unshift(claim);store.set("claims",claims);
  $("#claimResult").innerHTML=`<div class="panel" style="text-align:center">
   <div class="success-ic">✓</div><h3>Claim submitted</h3>
   <p class="muted">Your claim reference</p>
   <p style="font-size:1.6rem;font-weight:800;letter-spacing:.06em">${claim.ref}</p>
   <p class="muted small">${known?"We matched this to your policy on file.":
    "We could not match that policy reference to an account here — our team will verify it against our records and email you if anything is needed."}
   Most claims are decided within 5 working days once documents are complete.</p>
   <div style="text-align:left;margin-top:18px">${claimTimeline(claim)}</div></div>`;
  form.reset();toast("Claim "+claim.ref+" submitted.","ok");
  $("#claimResult").scrollIntoView({behavior:"smooth"});};
 const track=$("#trackForm");
 if(track)track.onsubmit=e=>{e.preventDefault();
  const ref=$("#trackRef").value.trim().toUpperCase();
  const c=store.get("claims",[]).find(x=>x.ref===ref);
  $("#trackResult").innerHTML=c?`<div class="panel"><h3>${c.ref} — ${esc(c.type)}</h3>
   <p class="muted small">Policy ${c.policyRef} · Incident ${c.date} · Claimed ${BDT(c.amount)} ·
   Filed ${c.filedAt.slice(0,10)} · Status: <b>${esc(c.status)}</b></p>
   <div style="margin-top:18px">${claimTimeline(c)}</div>
   ${c.notes.length?`<h4 style="margin:14px 0 8px">Your notes</h4>`+
    c.notes.map(n=>`<p class="small muted">• ${esc(n)}</p>`).join(""):""}</div>`
   :`<div class="notice">No claim found with reference <b>${esc(ref)}</b> on this device.
     Check the reference on your confirmation email, or call our claims line.</div>`;};}
/* ---------- destinations ---------- */
function initDestinations(){
 const grid=$("#destGrid");if(!grid)return;
 const regions=["All",...new Set(DESTINATIONS.map(d=>d[1]))];
 $("#destChips").innerHTML=regions.map((r,i)=>`<button type="button" class="chip ${i===0?"on":""}" data-region="${r}">${r}</button>`).join("");
 let region="All";
 function render(){const q=$("#destSearch").value.trim().toLowerCase();
  const list=DESTINATIONS.filter(d=>(region==="All"||d[1]===region)&&
   (!q||(d[0]+" "+d[1]+" "+d[5]).toLowerCase().includes(q)));
  $("#destCount").textContent=list.length+" destinations";
  grid.innerHTML=list.length?list.map(([name,reg,cost,planId,visa,note])=>{const p=planById(planId);
   return `<article class="card"><div class="body">
   <div style="display:flex;gap:8px;flex-wrap:wrap"><span class="tag">${esc(reg)}</span>
   ${visa?`<span class="tag amber">Visa insurance required</span>`:""}</div>
   <h3>${esc(name)}</h3><p class="muted small">${esc(note)}</p>
   <div class="line-row"><span>Medical costs</span><b>${cost}</b></div>
   <div class="line-row"><span>Recommended plan</span><b>${esc(p.name)}</b></div>
   <div class="foot"><span class="price">${BDT(p.perDay)}<small> / day</small></span>
   <a class="btn small" href="quote.html?plan=${p.id}&region=${encodeURIComponent(reg)}">Get covered</a></div>
   </div></article>`;}).join("")
   :`<div class="empty" style="grid-column:1/-1"><div class="big">🌍</div>
     <p>No destination matches that search. We cover 190+ countries — ask us about yours.</p></div>`;}
 $$("#destChips .chip").forEach(c=>c.onclick=()=>{region=c.dataset.region;
  $$("#destChips .chip").forEach(x=>x.classList.toggle("on",x===c));render();});
 $("#destSearch").addEventListener("input",render);render();}

/* ---------- auth pages ---------- */
function initSignup(){const form=$("#signupForm");if(!form)return;
 form.onsubmit=async e=>{e.preventDefault();
  const name=$("#suName").value.trim(),email=$("#suEmail").value.trim().toLowerCase(),
   phone=$("#suPhone").value.trim(),pw=$("#suPw").value,pw2=$("#suPw2").value;
  let ok=fieldError("suName",name.length<3);
  ok=fieldError("suEmail",!validEmail(email))&&ok;
  ok=fieldError("suPhone",!/^01[3-9]\d{8}$/.test(phone))&&ok;
  ok=fieldError("suPw",pw.length<8)&&ok;
  ok=fieldError("suPw2",pw!==pw2)&&ok;
  if(!ok){toast("Please fix the highlighted fields.","err");return;}
  if(users().some(u=>u.email===email)){toast("An account with this email already exists — try logging in.","err");return;}
  const salt=[...crypto.getRandomValues(new Uint8Array(12))].map(b=>b.toString(16).padStart(2,"0")).join("");
  const all=users();all.push({name,email,phone,salt,hash:await hashPw(salt,pw),joined:todayISO()});
  store.set("users",all);store.set("session",{email});
  toast("Welcome to TripShield, "+name.split(" ")[0]+"!","ok");
  setTimeout(()=>location.href="dashboard.html",500);};}
function initLogin(){const form=$("#loginForm");if(!form)return;
 if(currentUser()){toast("You are already logged in.","ok");}
 form.onsubmit=async e=>{e.preventDefault();
  const email=$("#liEmail").value.trim().toLowerCase(),pw=$("#liPw").value;
  let ok=fieldError("liEmail",!validEmail(email));
  ok=fieldError("liPw",!pw)&&ok;
  if(!ok){toast("Please enter your email and password.","err");return;}
  const u=users().find(x=>x.email===email);
  if(!u||await hashPw(u.salt,pw)!==u.hash){toast("Email or password is incorrect.","err");return;}
  store.set("session",{email});toast("Welcome back, "+u.name.split(" ")[0]+"!","ok");
  setTimeout(()=>location.href="dashboard.html",500);};}
function initForgot(){const form=$("#forgotForm");if(!form)return;
 form.onsubmit=e=>{e.preventDefault();
  const email=$("#fgEmail").value.trim().toLowerCase();
  if(!fieldError("fgEmail",!validEmail(email))){toast("Enter a valid email address.","err");return;}
  const u=users().find(x=>x.email===email);
  $("#forgotResult").innerHTML=u
   ?`<div class="notice">We have sent a password reset link to <b>${esc(email)}</b>. It stays valid for 60 minutes.
     Check your spam folder if it does not arrive within a few minutes.</div>`
   :`<div class="notice">If an account exists for <b>${esc(email)}</b>, a reset link is on its way.
     New to TripShield? <a href="signup.html">Create your account</a> in under a minute.</div>`;
  const resets=store.get("resets",[]);resets.push({email,at:new Date().toISOString()});store.set("resets",resets);};}
/* ---------- contact ---------- */
function initContact(){const form=$("#contactForm");if(!form)return;
 form.onsubmit=e=>{e.preventDefault();
  const name=$("#ctName").value.trim(),email=$("#ctEmail").value.trim(),
   topic=$("#ctTopic").value,msg=$("#ctMsg").value.trim();
  let ok=fieldError("ctName",name.length<3);
  ok=fieldError("ctEmail",!validEmail(email))&&ok;
  ok=fieldError("ctMsg",msg.length<10)&&ok;
  if(!ok){toast("Please fix the highlighted fields.","err");return;}
  const msgs=store.get("messages",[]);
  msgs.unshift({name,email,topic,msg,at:new Date().toISOString()});store.set("messages",msgs);
  form.reset();toast("Message sent — we reply within one working day.","ok");};}

/* ---------- dashboard ---------- */
function pointsTier(pts){if(pts>=3000)return["Platinum","Priority claims, free gadget cover and lounge passes."];
 if(pts>=1500)return["Gold","15% renewal discount and priority claims handling."];
 if(pts>=500)return["Silver","10% renewal discount and member travel offers."];
 return["Bronze","Earn points on every policy toward renewal discounts."];}
function initDashboard(){const root=$("#dashRoot");if(!root)return;
 const u=currentUser();
 if(!u){root.innerHTML=`<div class="empty"><div class="big">🛡</div>
  <h2>Log in to see your cover</h2>
  <p>Your policies, claims and ShieldPoints live here once you are logged in.</p>
  <p style="margin-top:18px"><a class="btn" href="login.html">Log in</a>
  <a class="btn ghost" href="signup.html">Create account</a></p></div>`;return;}
 let tab="policies";
 function myPolicies(){return store.get("policies",[]).filter(p=>p.owner===u.email||p.email===u.email);}
 function myClaims(){return store.get("claims",[]).filter(c=>c.owner===u.email||c.email===u.email);}
 function render(){
  const policies=myPolicies(),claims=myClaims();
  const pts=policies.filter(p=>p.status!=="Cancelled").reduce((s,p)=>s+(p.points||0),0);
  const [tier,tierNote]=pointsTier(pts);
  const tabs=[["policies","My policies ("+policies.length+")"],["claims","My claims ("+claims.length+")"],
   ["favs","Favourites"],["points","ShieldPoints"],["profile","Profile"]];
  let main="";
  if(tab==="policies")main=policies.length?policies.map(p=>{
   const refund=p.start>todayISO()?Math.round(p.total*0.9):0;
   return `<div class="panel" style="margin-bottom:16px">
   <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap">
   <h3>${esc(p.planName)}</h3><span class="tag ${p.status==="Active"?"amber":""}">${esc(p.status)}</span></div>
   <p class="muted small">Reference <b>${p.ref}</b> · ${esc(p.country)} (${esc(p.region)}) ·
   ${p.start} → ${p.end} · ${p.ages.length} traveller(s) · Paid ${BDT(p.total)} via ${esc(p.payMethod)}</p>
   ${p.addons.length?`<p class="small">Add-ons: ${p.addons.map(id=>esc((ADDONS.find(a=>a.id===id)||{}).name||id)).join(", ")}</p>`:""}
   <div class="no-print" style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap">
   <a class="btn small teal" href="claims.html">File a claim</a>
   ${p.status==="Active"?`<button type="button" class="btn small ghost" data-renew="${p.ref}">Renew / extend</button>
   <button type="button" class="btn small danger" data-cancel="${p.ref}">Cancel policy</button>`:""}
   </div>
   ${p.status==="Active"?`<p class="muted small" style="margin-top:10px">${refund?
     "Cancel before departure for an estimated refund of "+BDT(refund)+" (90% of premium).":
     "This trip has started, so cancellation refunds no longer apply."}</p>`:""}
   </div>`;}).join("")
   :`<div class="empty"><div class="big">✈</div><p>No policies yet. Your next trip deserves cover.</p>
     <p style="margin-top:16px"><a class="btn" href="quote.html">Get a quote</a></p></div>`;
  if(tab==="claims")main=claims.length?claims.map(c=>`<div class="panel" style="margin-bottom:16px">
   <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap">
   <h3>${c.ref} — ${esc(c.type)}</h3><span class="tag amber">${esc(c.status)}</span></div>
   <p class="muted small">Policy ${c.policyRef} · Incident ${c.date} · Claimed ${BDT(c.amount)}</p>
   <div style="margin-top:14px">${claimTimeline(c)}</div>
   ${c.notes.length?c.notes.map(n=>`<p class="small muted">• ${esc(n)}</p>`).join(""):""}
   ${c.status==="Open"?`<div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap">
    <div class="field" style="flex:1;min-width:200px"><input id="note-${c.ref}" aria-label="Add a note to claim ${c.ref}"></div>
    <button type="button" class="btn small teal" data-note="${c.ref}">Add note</button>
    <button type="button" class="btn small danger" data-withdraw="${c.ref}">Withdraw claim</button></div>`:""}
   </div>`).join("")
   :`<div class="empty"><div class="big">🧾</div><p>No claims filed. Long may that continue.</p>
     <p style="margin-top:16px"><a class="btn ghost" href="claims.html">How claims work</a></p></div>`;
  if(tab==="favs"){const list=favs().map(planById).filter(Boolean);
   main=list.length?`<div class="grid3">${list.map(planCard).join("")}</div>`
   :`<div class="empty"><div class="big">♡</div><p>No favourite plans yet — tap the heart on any plan to save it here.</p>
     <p style="margin-top:16px"><a class="btn" href="plans.html">Browse plans</a></p></div>`;}
  if(tab==="points")main=`<div class="panel" style="text-align:center">
   <p class="muted">Your ShieldPoints balance</p>
   <p style="font-size:3rem;font-weight:800;color:var(--teal)">${pts.toLocaleString()}</p>
   <span class="tag amber">${tier} member</span>
   <p class="muted" style="margin-top:14px">${tierNote}</p>
   <div class="table-scroll" style="margin-top:20px;text-align:left"><table>
   <tr><th>Tier</th><th>Points needed</th><th>Perks</th></tr>
   <tr><td>Bronze</td><td>0</td><td>Points on every policy</td></tr>
   <tr><td>Silver</td><td>500</td><td>10% renewal discount</td></tr>
   <tr><td>Gold</td><td>1,500</td><td>15% renewal discount, priority claims</td></tr>
   <tr><td>Platinum</td><td>3,000</td><td>Free gadget cover, lounge passes</td></tr></table></div></div>`;
  if(tab==="profile")main=`<div class="panel"><h3>Your profile</h3>
   <div class="form-grid" style="margin-top:16px">
   <div class="field"><label for="pfName">Full name</label><input id="pfName" value="${esc(u.name)}">
   <span class="err">Enter your full name.</span></div>
   <div class="field"><label for="pfEmail">Email</label><input id="pfEmail" value="${esc(u.email)}" disabled></div>
   <div class="field"><label for="pfPhone">Mobile number</label><input id="pfPhone" value="${esc(u.phone||"")}">
   <span class="err">Enter a valid Bangladeshi mobile number.</span></div>
   <div class="field"><label for="pfCity">Home city</label><input id="pfCity" value="${esc(u.city||"")}"></div></div>
   <p class="muted small" style="margin-top:12px">Member since ${esc(u.joined||"")} · ${tier} tier · ${pts.toLocaleString()} ShieldPoints</p>
   <button type="button" class="btn" id="saveProfile" style="margin-top:16px">Save changes</button></div>`;
  root.innerHTML=`<h1 style="margin-bottom:6px">Assalamu alaikum, ${esc(u.name.split(" ")[0])}</h1>
  <p class="muted" style="margin-bottom:22px">${tier} member · ${pts.toLocaleString()} ShieldPoints ·
  ${policies.filter(p=>p.status==="Active").length} active polic${policies.filter(p=>p.status==="Active").length===1?"y":"ies"}</p>
  <div class="tabs">${tabs.map(([id,label])=>`<button type="button" class="tab ${tab===id?"on":""}" data-tab="${id}">${label}</button>`).join("")}</div>
  <div>${main}</div>`;
  $$("[data-tab]").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
  bindFavButtons(root);
  $$("[data-cancel]").forEach(b=>b.onclick=()=>{
   const all=store.get("policies",[]);const p=all.find(x=>x.ref===b.dataset.cancel);
   if(!p)return;const refund=p.start>todayISO()?Math.round(p.total*0.9):0;
   p.status="Cancelled";store.set("policies",all);
   toast("Policy "+p.ref+" cancelled."+(refund?" Estimated refund "+BDT(refund)+" within 7 working days.":""),"ok");render();});
  $$("[data-renew]").forEach(b=>b.onclick=()=>{
   const p=myPolicies().find(x=>x.ref===b.dataset.renew);if(!p)return;
   const qs=new URLSearchParams({plan:p.planId,region:p.region,ages:p.ages.join(","),
    tripCost:p.tripCost,addons:p.addons.join(",")});
   toast("Renewal quote ready — pick your new dates.","ok");
   setTimeout(()=>location.href="quote.html?"+qs,400);});
  $$("[data-withdraw]").forEach(b=>b.onclick=()=>{
   const all=store.get("claims",[]);const c=all.find(x=>x.ref===b.dataset.withdraw);
   if(!c)return;c.status="Withdrawn";store.set("claims",all);
   toast("Claim "+c.ref+" withdrawn.","ok");render();});
  $$("[data-note]").forEach(b=>b.onclick=()=>{
   const input=$("#note-"+b.dataset.note);const text=input.value.trim();
   if(text.length<3){toast("Write a short note first.","err");return;}
   const all=store.get("claims",[]);const c=all.find(x=>x.ref===b.dataset.note);
   c.notes.push(text+" ("+todayISO()+")");store.set("claims",all);
   toast("Note added to claim "+c.ref+".","ok");render();});
  const save=$("#saveProfile");
  if(save)save.onclick=()=>{const name=$("#pfName").value.trim(),phone=$("#pfPhone").value.trim();
   let ok=fieldError("pfName",name.length<3);
   ok=fieldError("pfPhone",!/^01[3-9]\d{8}$/.test(phone))&&ok;
   if(!ok){toast("Please fix the highlighted fields.","err");return;}
   const all=users();const me=all.find(x=>x.email===u.email);
   me.name=name;me.phone=phone;me.city=$("#pfCity").value.trim();store.set("users",all);
   Object.assign(u,me);renderAuthArea();toast("Profile updated.","ok");render();};}
 render();}

document.addEventListener("DOMContentLoaded",()=>{
 initChrome();
 const page=document.body.dataset.page;
 ({home:initHome,plans:initPlans,plan:initPlan,quote:initQuote,claims:initClaims,
  destinations:initDestinations,signup:initSignup,login:initLogin,forgot:initForgot,
  contact:initContact,dashboard:initDashboard}[page]||(()=>{}))();});
