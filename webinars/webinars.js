(() => {
"use strict";
const ENDPOINT="https://zcqncbdfurhlnspzziyd.supabase.co/functions/v1/webinar-payments";
const PUBLIC_KEY="sb_publishable_ymLV5njVvbll5eL9J_HP8g_7AfElGhz";
const modal=document.getElementById("webinar-modal");if(!modal)return;
const form=modal.querySelector("[data-webinar-registration]"),dateSelect=document.getElementById("webinar_date"),status=form?.querySelector("[data-form-status]"),submit=form?.querySelector('[type="submit"]');
let sessions=[],busy=false,lastFocus=null,confirmed=false;
const api=async body=>{const r=await fetch(ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json","apikey":PUBLIC_KEY},body:JSON.stringify(body)});const d=await r.json().catch(()=>({}));if(!r.ok||!d.success)throw Object.assign(new Error(d.message||"Please try again."),{code:d.code});return d;};
const today=()=>{const p=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());const o=Object.fromEntries(p.filter(x=>x.type!=="literal").map(x=>[x.type,x.value]));return o.year+"-"+o.month+"-"+o.day;};
const label=d=>new Intl.DateTimeFormat("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"Asia/Kolkata"}).format(new Date(d+"T00:00:00+05:30"));
function show(t,k=""){if(!status)return;status.className="webform-status is-visible "+(k==="error"?"webinar-status-error":k==="success"?"webinar-status-success":"");status.textContent=t;status.focus();}
function buildDatePicker(){
 if(!dateSelect||dateSelect.dataset.customPicker)return;
 dateSelect.dataset.customPicker="true";
 const wrap=document.createElement("div");wrap.className="webinar-date-picker";
 const trigger=document.createElement("button");trigger.type="button";trigger.className="webinar-date-trigger";trigger.setAttribute("aria-haspopup","dialog");trigger.setAttribute("aria-expanded","false");trigger.setAttribute("aria-labelledby","webinar_date_label");
 const value=document.createElement("span");value.className="webinar-date-value";value.textContent="Choose an available Sunday";
 const icon=document.createElement("span");icon.className="webinar-date-chevron";icon.setAttribute("aria-hidden","true");trigger.append(value,icon);
 const panel=document.createElement("div");panel.className="webinar-calendar";panel.setAttribute("role","dialog");panel.setAttribute("aria-label","Choose an available Sunday");panel.hidden=true;
 wrap.append(trigger,panel);dateSelect.insertAdjacentElement("afterend",wrap);dateSelect.classList.add("webinar-native-select");
 let shownMonth=null;
 const parseDate=s=>{const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d);};
 const keyOf=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
 const monthLabel=d=>new Intl.DateTimeFormat("en-IN",{month:"long",year:"numeric"}).format(d);
 const close=()=>{panel.hidden=true;trigger.setAttribute("aria-expanded","false");};
 const open=()=>{if(trigger.disabled||confirmed)return;const chosen=dateSelect.value&&sessions.find(s=>s.session_date===dateSelect.value);const base=chosen?parseDate(chosen.session_date):(sessions.length?parseDate(sessions[0].session_date):parseDate(today()));shownMonth=new Date(base.getFullYear(),base.getMonth(),1);render();panel.hidden=false;trigger.setAttribute("aria-expanded","true");};
 trigger.addEventListener("click",()=>panel.hidden?open():close());
 document.addEventListener("click",e=>{if(!e.target.closest(".webinar-date-picker"))close();});
 panel.addEventListener("click",e=>e.stopPropagation());
 trigger.addEventListener("keydown",e=>{if(e.key==="ArrowDown"||e.key==="Enter"||e.key===" "){e.preventDefault();open();}});
 panel.addEventListener("keydown",e=>{if(e.key==="Escape"){close();trigger.focus();}});
 function render(){
  panel.replaceChildren();
  const available=sessions.filter(s=>s.session_date>=today());
  const first=available.length?parseDate(available[0].session_date):parseDate(today());
  const last=available.length?parseDate(available[available.length-1].session_date):first;
  const monthStart=new Date(shownMonth.getFullYear(),shownMonth.getMonth(),1);
  const prev=document.createElement("button");prev.type="button";prev.className="webinar-calendar-nav";prev.textContent="‹";prev.setAttribute("aria-label","Previous month");prev.disabled=monthStart<=new Date(first.getFullYear(),first.getMonth(),1);
  const heading=document.createElement("strong");heading.className="webinar-calendar-month";heading.textContent=monthLabel(shownMonth);
  const next=document.createElement("button");next.type="button";next.className="webinar-calendar-nav";next.textContent="›";next.setAttribute("aria-label","Next month");next.disabled=monthStart>=new Date(last.getFullYear(),last.getMonth(),1);
  prev.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();shownMonth=new Date(shownMonth.getFullYear(),shownMonth.getMonth()-1,1);render();});
  next.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();shownMonth=new Date(shownMonth.getFullYear(),shownMonth.getMonth()+1,1);render();});
  const head=document.createElement("div");head.className="webinar-calendar-head";head.append(prev,heading,next);panel.append(head);
  const weekdays=document.createElement("div");weekdays.className="webinar-calendar-weekdays";
  ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].forEach(day=>{const el=document.createElement("span");el.textContent=day;weekdays.append(el);});panel.append(weekdays);
  const grid=document.createElement("div");grid.className="webinar-calendar-grid";
  const offset=monthStart.getDay(),days=new Date(shownMonth.getFullYear(),shownMonth.getMonth()+1,0).getDate();
  for(let i=0;i<offset;i++){const blank=document.createElement("span");blank.className="webinar-calendar-empty";grid.append(blank);}
  for(let day=1;day<=days;day++){
   const date=new Date(shownMonth.getFullYear(),shownMonth.getMonth(),day),key=keyOf(date),session=sessions.find(s=>s.session_date===key);
   const btn=document.createElement("button");btn.type="button";btn.className="webinar-calendar-day";btn.textContent=String(day);
   const past=key<today(),full=!!session&&(session.is_full||session.seats_remaining<=0),enabled=!!session&&!past&&!full;
   btn.disabled=!enabled;btn.setAttribute("aria-label",label(key)+(session?(full?", fully booked":", "+session.seats_remaining+" seats available"):", no session"));
   if(session&&!full&&!past){btn.classList.add("is-available");const seats=document.createElement("small");seats.className="webinar-calendar-seats";seats.textContent=String(session.seats_remaining);seats.setAttribute("aria-hidden","true");btn.append(seats);}
   if(full)btn.classList.add("is-full");
   if(key===dateSelect.value)btn.classList.add("is-selected");
   if(enabled)btn.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();dateSelect.value=key;value.textContent=label(key);dateSelect.dispatchEvent(new Event("change",{bubbles:true}));close();trigger.focus();render();});
   grid.append(btn);
  }
  panel.append(grid);
  const legend=document.createElement("p");legend.className="webinar-calendar-legend";legend.textContent="Green dates have seats available · Grey dates are unavailable or fully booked.";panel.append(legend);
  trigger.disabled=!sessions.some(s=>!s.is_full&&s.seats_remaining>0)||confirmed;
 }
 dateSelect._renderDatePicker=()=>{
  const chosen=sessions.find(s=>s.session_date===dateSelect.value);
  value.textContent=chosen?label(chosen.session_date):(sessions.length?"Choose an available Sunday":"No upcoming Sundays available");
  if(shownMonth)render();else trigger.disabled=!sessions.some(s=>!s.is_full&&s.seats_remaining>0)||confirmed;
 };
}
async function loadAvailability(){
 if(dateSelect){dateSelect.disabled=true;dateSelect.innerHTML='<option value="">Loading available Sundays…</option>';}
 try{
  const d=await api({action:"availability",from:today()});sessions=d.sessions||[];
  if(dateSelect){dateSelect.replaceChildren();const o=document.createElement("option");o.value="";o.textContent=sessions.some(s=>!s.is_full&&s.seats_remaining>0)?"Choose an available Sunday":"No upcoming seats available";dateSelect.append(o);sessions.forEach(s=>{const x=document.createElement("option");x.value=s.session_date;x.disabled=s.is_full||s.seats_remaining<=0;x.textContent=label(s.session_date)+" · "+(x.disabled?"Fully booked":s.seats_remaining+" seat"+(s.seats_remaining===1?"":"s")+" left");dateSelect.append(x);});buildDatePicker();dateSelect._renderDatePicker?.();}
 }catch(e){if(dateSelect){dateSelect.innerHTML='<option value="">Availability temporarily unavailable</option>';dateSelect._renderDatePicker?.();}if(!confirmed)show("We could not load live availability. Refresh and try again.","error");}
 finally{if(dateSelect)dateSelect.disabled=false;if(confirmed){dateSelect.disabled=true;const t=form.querySelector(".webinar-date-trigger");if(t)t.disabled=true;}}
}
function showRegistrationSuccess(sessionDate){
 const overlay=document.createElement("div");overlay.className="webinar-success-overlay";overlay.setAttribute("role","dialog");overlay.setAttribute("aria-modal","true");overlay.setAttribute("aria-labelledby","webinar-success-title");
 overlay.innerHTML='<div class="webinar-success-card"><div class="webinar-success-art" aria-hidden="true"><span class="webinar-success-spark spark-one"></span><span class="webinar-success-spark spark-two"></span><span class="webinar-success-spark spark-three"></span><svg viewBox="0 0 120 120" focusable="false"><circle class="success-circle" cx="60" cy="60" r="48"></circle><path class="success-check" d="M35 61l17 17 34-37"></path></svg></div><p class="section-kicker">ZENVENTORA WEBINAR</p><h2 id="webinar-success-title">Registration Successfully Completed!</h2><p>Your seat is confirmed for <strong>'+label(sessionDate)+'</strong>.</p><p class="webinar-success-sub">A confirmation email has been sent to your registered email address. We look forward to seeing you!</p><button type="button" class="btn btn-primary webinar-success-done">Done</button></div>';
 document.body.append(overlay);document.body.classList.add("webinar-success-open");
 const done=()=>{overlay.remove();document.body.classList.remove("webinar-success-open");};
 overlay.querySelector(".webinar-success-done").addEventListener("click",done);
 overlay.addEventListener("click",e=>{if(e.target===overlay)done();});
 overlay.querySelector(".webinar-success-done").focus();
}
function checkoutScript(){return new Promise((resolve,reject)=>{if(window.Razorpay)return resolve();const s=document.createElement("script");s.src="https://checkout.razorpay.com/v1/checkout.js";s.onload=resolve;s.onerror=()=>reject(new Error("Secure payment window could not load. Check your connection."));document.head.append(s);});}
async function startPayment(){
 const fields=[...form.querySelectorAll("input,select,textarea")].filter(f=>f.type!=="hidden"&&f.name!=="website_company");
 for(const f of fields){if(f.type==="checkbox"&&f.required&&!f.checked){f.focus();throw new Error("Please agree to the privacy notice.");}if(f.required&&!String(f.value||"").trim()){f.focus();throw new Error("Please complete all required fields.");}}
 const data=Object.fromEntries(new FormData(form).entries()),slot=sessions.find(s=>s.session_date===data.webinar_date);
 if(!slot||slot.is_full||slot.seats_remaining<1)throw new Error("That Sunday is full. Please choose another available Sunday.");
 const order=await api({action:"create_order",...data,privacy_consent:form.querySelector('[name="privacy_consent"]').checked});
 await checkoutScript();
 const opts={key:order.key_id,amount:order.amount,currency:order.currency,name:"ZenVentora",description:"Business Growth Webinar · "+label(data.webinar_date),order_id:order.order_id,theme:{color:"#0f3b68"},prefill:{name:data.full_name,email:data.email,contact:(data.country_code||"")+data.phone},notes:{booking_id:order.booking_id},modal:{ondismiss:()=>{busy=false;submit.disabled=false;submit.textContent="Continue to Secure Payment · ₹99";show("Payment window closed. Your temporary seat hold expires in 10 minutes. You may retry if seats remain.");loadAvailability();}},handler:async p=>{try{show("Payment received. Verifying securely and confirming your seat…");const v=await api({action:"verify_payment",booking_id:order.booking_id,razorpay_order_id:p.razorpay_order_id,razorpay_payment_id:p.razorpay_payment_id,razorpay_signature:p.razorpay_signature});confirmed=true;const confirmedDate=v.session_date;form.reset();dateSelect.value="";dateSelect._renderDatePicker?.();form.querySelectorAll("input,select,textarea").forEach(x=>x.disabled=false);busy=false;submit.disabled=false;submit.textContent="Continue to Secure Payment · ₹99";closeModal();await loadAvailability();showRegistrationSuccess(confirmedDate);}catch(e){show(e.message+" If your bank account was charged, do not pay again. Contact support@zenventora.in with booking reference "+order.booking_id+".","error");await loadAvailability();}finally{busy=false;if(!confirmed){submit.disabled=false;submit.textContent="Continue to Secure Payment · ₹99";}}}};
 const rz=new window.Razorpay(opts);rz.on("payment.failed",e=>{show((e.error?.description||"Payment was not completed.")+" You can retry if a seat remains.","error");busy=false;submit.disabled=false;submit.textContent="Continue to Secure Payment · ₹99";loadAvailability();});rz.open();
}
function openModal(id,update=true){if(id!=="online-business-growth")return;lastFocus=document.activeElement;modal.classList.add("is-open");modal.setAttribute("aria-hidden","false");document.body.classList.add("webinar-modal-open");if(update){const u=new URL(location.href);u.searchParams.set("webinar",id);history.pushState({webinar:id},"",u);}loadAvailability();setTimeout(()=>modal.querySelector(".webinar-modal-close")?.focus(),30);}
function closeModal(update=true){if(busy)return;modal.classList.remove("is-open");modal.setAttribute("aria-hidden","true");document.body.classList.remove("webinar-modal-open");if(update&&new URLSearchParams(location.search).has("webinar")){const u=new URL(location.href);u.searchParams.delete("webinar");history.replaceState({},"",u);}lastFocus?.focus?.();}
document.querySelectorAll("[data-open-webinar]").forEach(b=>b.addEventListener("click",()=>openModal(b.dataset.openWebinar)));
modal.querySelectorAll("[data-close-webinar]").forEach(b=>b.addEventListener("click",closeModal));
form?.addEventListener("submit",async e=>{e.preventDefault();if(busy||confirmed)return;busy=true;submit.disabled=true;submit.textContent="Preparing secure payment…";try{show("Checking seat availability and preparing secure payment…");await startPayment();}catch(err){show(err.message||"Please try again.","error");busy=false;submit.disabled=false;submit.textContent="Continue to Secure Payment · ₹99";await loadAvailability();}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal.classList.contains("is-open"))closeModal();if(e.key==="Tab"&&modal.classList.contains("is-open")){const a=[...modal.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled])')].filter(x=>x.offsetParent!==null);if(!a.length)return;if(e.shiftKey&&document.activeElement===a[0]){e.preventDefault();a.at(-1).focus();}else if(!e.shiftKey&&document.activeElement===a.at(-1)){e.preventDefault();a[0].focus();}}});
window.addEventListener("popstate",()=>{const id=new URLSearchParams(location.search).get("webinar");if(id)openModal(id,false);else closeModal(false);});
const id=new URLSearchParams(location.search).get("webinar");if(id)openModal(id,false);buildDatePicker();loadAvailability();
})();