(() => {
"use strict";
const ENDPOINT="https://zcqncbdfurhlnspzziyd.supabase.co/functions/v1/webinar-payments";
const PUBLIC_KEY="sb_publishable_ymLV5njVvbll5eL9J_HP8g_7AfElGhz";
const modal=document.getElementById("webinar-modal");if(!modal)return;
const form=modal.querySelector("[data-webinar-registration]"),dateSelect=document.getElementById("webinar_date"),status=form?.querySelector("[data-form-status]"),submit=form?.querySelector('[type="submit"]');
let sessions=[],busy=false,lastFocus=null;
const dateField=dateSelect?.closest(".webinar-date-field");
let datePicker,datePickerButton,datePickerMenu;
function buildDatePicker(){
 if(!dateSelect||!dateField||datePicker)return;
 datePicker=document.createElement("div");datePicker.className="webinar-date-picker";
 datePickerButton=document.createElement("button");datePickerButton.type="button";datePickerButton.className="webinar-date-trigger";datePickerButton.setAttribute("aria-haspopup","listbox");datePickerButton.setAttribute("aria-expanded","false");datePickerButton.setAttribute("aria-controls","webinar-date-options");
 datePickerButton.innerHTML='<span class="webinar-date-trigger-copy"><span class="webinar-date-trigger-title">Choose your Sunday</span><span class="webinar-date-trigger-subtitle">Select an available session</span></span><span class="webinar-date-chevron" aria-hidden="true">⌄</span>';
 datePickerMenu=document.createElement("div");datePickerMenu.className="webinar-date-menu";datePickerMenu.id="webinar-date-options";datePickerMenu.setAttribute("role","listbox");datePickerMenu.hidden=true;
 datePicker.append(datePickerButton,datePickerMenu);dateSelect.classList.add("webinar-native-select");dateSelect.insertAdjacentElement("afterend",datePicker);
 datePickerButton.addEventListener("click",()=>{const open=datePickerMenu.hidden;datePickerMenu.hidden=!open;datePickerButton.setAttribute("aria-expanded",String(open));});
 datePickerMenu.addEventListener("click",e=>{const opt=e.target.closest("[data-date-option]");if(!opt||opt.disabled)return;dateSelect.value=opt.dataset.dateOption;dateSelect.dispatchEvent(new Event("change",{bubbles:true}));datePickerMenu.hidden=true;datePickerButton.setAttribute("aria-expanded","false");datePickerButton.focus();});
 datePickerMenu.addEventListener("keydown",e=>{if(e.key==="Escape"){datePickerMenu.hidden=true;datePickerButton.setAttribute("aria-expanded","false");datePickerButton.focus();}});
 dateSelect.addEventListener("change",syncDatePicker);
 document.addEventListener("click",e=>{if(datePicker&&!datePicker.contains(e.target)){datePickerMenu.hidden=true;datePickerButton.setAttribute("aria-expanded","false");}});
 syncDatePicker();
}
function syncDatePicker(){
 if(!datePickerMenu)return;
 datePickerMenu.replaceChildren();
 [...dateSelect.options].slice(1).forEach(o=>{const b=document.createElement("button");b.type="button";b.className="webinar-date-option";b.setAttribute("role","option");b.dataset.dateOption=o.value;b.disabled=o.disabled;b.setAttribute("aria-disabled",String(o.disabled));b.setAttribute("aria-selected",String(o.value===dateSelect.value));const date=document.createElement("span");date.className="webinar-date-option-day";date.textContent=label(o.value);const seats=document.createElement("span");seats.className="webinar-date-option-seats";seats.textContent=o.disabled?"Fully booked":o.textContent.split(" · ").pop();b.append(date,seats);datePickerMenu.append(b);});
 const selected=dateSelect.selectedOptions[0],title=datePickerButton.querySelector(".webinar-date-trigger-title"),sub=datePickerButton.querySelector(".webinar-date-trigger-subtitle");
 if(selected&&selected.value){title.textContent=label(selected.value);sub.textContent=selected.textContent.split(" · ").pop()+" · 4:00–5:00 PM IST";}else{title.textContent="Choose your Sunday";sub.textContent=sessions.length?"Select an available session":"Loading available Sundays…";}
 datePickerButton.disabled=dateSelect.disabled||!sessions.some(s=>!s.is_full&&s.seats_remaining>0);
}

const api=async body=>{const r=await fetch(ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json","apikey":PUBLIC_KEY},body:JSON.stringify(body)});const d=await r.json().catch(()=>({}));if(!r.ok||!d.success)throw Object.assign(new Error(d.message||"Please try again."),{code:d.code});return d;};
const today=()=>{const p=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());const o=Object.fromEntries(p.filter(x=>x.type!=="literal").map(x=>[x.type,x.value]));return o.year+"-"+o.month+"-"+o.day;};
const label=d=>new Intl.DateTimeFormat("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"Asia/Kolkata"}).format(new Date(d+"T00:00:00+05:30"));
function show(t,k=""){if(!status)return;status.className="webform-status is-visible "+(k==="error"?"webinar-status-error":k==="success"?"webinar-status-success":"");status.textContent=t;status.focus();}
async function loadAvailability(){if(dateSelect){dateSelect.disabled=true;if(datePickerButton)datePickerButton.disabled=true;dateSelect.innerHTML='<option value="">Loading available Sundays…</option>';}try{const d=await api({action:"availability",from:today()});sessions=d.sessions||[];if(dateSelect){dateSelect.replaceChildren();const o=document.createElement("option");o.value="";o.textContent=sessions.some(s=>!s.is_full&&s.seats_remaining>0)?"Choose an available Sunday":"No upcoming seats available";dateSelect.append(o);sessions.forEach(s=>{const x=document.createElement("option");x.value=s.session_date;x.disabled=s.is_full||s.seats_remaining<=0;x.textContent=label(s.session_date)+" · "+(x.disabled?"Fully booked":s.seats_remaining+" seat"+(s.seats_remaining===1?"":"s")+" left");dateSelect.append(x);});buildDatePicker();syncDatePicker();}}catch(e){if(dateSelect)dateSelect.innerHTML='<option value="">Availability temporarily unavailable</option>';show("We could not load live availability. Refresh and try again.","error");}finally{if(dateSelect){dateSelect.disabled=false;syncDatePicker();}}}
function checkoutScript(){return new Promise((resolve,reject)=>{if(window.Razorpay)return resolve();const s=document.createElement("script");s.src="https://checkout.razorpay.com/v1/checkout.js";s.onload=resolve;s.onerror=()=>reject(new Error("Secure payment window could not load. Check your connection."));document.head.append(s);});}
async function startPayment(){
 const fields=[...form.querySelectorAll("input,select,textarea")].filter(f=>f.type!=="hidden"&&f.name!=="website_company");
 for(const f of fields){if(f.type==="checkbox"&&f.required&&!f.checked){f.focus();throw new Error("Please agree to the privacy notice.");}if(f.required&&!String(f.value||"").trim()){f.focus();throw new Error("Please complete all required fields.");}}
 const data=Object.fromEntries(new FormData(form).entries()),slot=sessions.find(s=>s.session_date===data.webinar_date);
 if(!slot||slot.is_full||slot.seats_remaining<1)throw new Error("That Sunday is full. Please choose another available Sunday.");
 const order=await api({action:"create_order",...data,privacy_consent:form.querySelector('[name="privacy_consent"]').checked});
 await checkoutScript();
 const opts={key:order.key_id,amount:order.amount,currency:order.currency,name:"ZenVentora",description:"Business Growth Webinar · "+label(data.webinar_date),order_id:order.order_id,theme:{color:"#0f3b68"},prefill:{name:data.full_name,email:data.email,contact:(data.country_code||"")+data.phone},notes:{booking_id:order.booking_id},modal:{ondismiss:()=>{busy=false;submit.disabled=false;submit.textContent="Continue to Secure Payment · ₹1";show("Payment window closed. Your temporary seat hold expires in 10 minutes. You may retry if seats remain.");loadAvailability();}},handler:async p=>{try{show("Payment received. Verifying securely and confirming your seat…");const v=await api({action:"verify_payment",booking_id:order.booking_id,razorpay_order_id:p.razorpay_order_id,razorpay_payment_id:p.razorpay_payment_id,razorpay_signature:p.razorpay_signature});show("Payment successful! Your seat for "+label(v.session_date)+" is confirmed. Confirmation details will be emailed.","success");form.reset();await loadAvailability();}catch(e){show(e.message+" If your bank account was charged, do not pay again. Contact support@zenventora.in with booking reference "+order.booking_id+".","error");await loadAvailability();}finally{busy=false;submit.disabled=false;submit.textContent="Continue to Secure Payment · ₹1";}}};
 const rz=new window.Razorpay(opts);rz.on("payment.failed",e=>{show((e.error?.description||"Payment was not completed.")+" You can retry if a seat remains.","error");busy=false;submit.disabled=false;submit.textContent="Continue to Secure Payment · ₹1";loadAvailability();});rz.open();
}
function openModal(id,update=true){if(id!=="online-business-growth")return;lastFocus=document.activeElement;modal.classList.add("is-open");modal.setAttribute("aria-hidden","false");document.body.classList.add("webinar-modal-open");if(update){const u=new URL(location.href);u.searchParams.set("webinar",id);history.pushState({webinar:id},"",u);}loadAvailability();setTimeout(()=>modal.querySelector(".webinar-modal-close")?.focus(),30);}
function closeModal(update=true){if(busy)return;modal.classList.remove("is-open");modal.setAttribute("aria-hidden","true");document.body.classList.remove("webinar-modal-open");if(update&&new URLSearchParams(location.search).has("webinar")){const u=new URL(location.href);u.searchParams.delete("webinar");history.replaceState({},"",u);}lastFocus?.focus?.();}
document.querySelectorAll("[data-open-webinar]").forEach(b=>b.addEventListener("click",()=>openModal(b.dataset.openWebinar)));
modal.querySelectorAll("[data-close-webinar]").forEach(b=>b.addEventListener("click",closeModal));
form?.addEventListener("submit",async e=>{e.preventDefault();if(busy)return;busy=true;submit.disabled=true;submit.textContent="Preparing secure payment…";try{show("Checking seat availability and preparing secure payment…");await startPayment();}catch(err){show(err.message||"Please try again.","error");busy=false;submit.disabled=false;submit.textContent="Continue to Secure Payment · ₹1";await loadAvailability();}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal.classList.contains("is-open"))closeModal();if(e.key==="Tab"&&modal.classList.contains("is-open")){const a=[...modal.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled])')].filter(x=>x.offsetParent!==null);if(!a.length)return;if(e.shiftKey&&document.activeElement===a[0]){e.preventDefault();a.at(-1).focus();}else if(!e.shiftKey&&document.activeElement===a.at(-1)){e.preventDefault();a[0].focus();}}});
window.addEventListener("popstate",()=>{buildDatePicker();const id=new URLSearchParams(location.search).get("webinar");if(id)openModal(id,false);else closeModal(false);});
const id=new URLSearchParams(location.search).get("webinar");if(id)openModal(id,false);loadAvailability();
})();