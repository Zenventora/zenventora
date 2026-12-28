/* ZenVentora homepage account profile — dependency-free Supabase session restore. */
(() => {
  "use strict";
  const SUPABASE_URL = "https://flwzqlywdlwatycxexmk.supabase.co";
  const SUPABASE_KEY = "sb_publishable_QN1aNd7wxjkb6ktD6L8GOQ_nsfV1_bY";
  const STORAGE_KEY = "zv_home_account_session_v1";
  const ACCOUNT_ORIGIN = "https://accounts.zenventora.in";
  const GUARD = "account_sync_attempt";
  const root = () => document.querySelector("[data-account-actions]");
  const esc = v => String(v || "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const initials = name => String(name || "ZenVentora").trim().split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0].toUpperCase()).join("") || "Z";

  function read() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"); } catch { return null; } }
  function save(s) { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); }
  function clear() { localStorage.removeItem(STORAGE_KEY); }
  function takeCallback() {
    const p = new URLSearchParams(location.hash.replace(/^#/,""));
    const access = p.get("access_token"), refresh = p.get("refresh_token");
    if (!access || !refresh) return null;
    const clean = new URL(location.href); clean.hash = "";
    history.replaceState(history.state, document.title, clean.pathname + clean.search);
    return {access_token:access,refresh_token:refresh,expires_at:Number(p.get("expires_at") || 0),token_type:"bearer"};
  }
  async function request(path, options={}, token="") {
    const headers = new Headers(options.headers || {});
    headers.set("apikey", SUPABASE_KEY);
    if (token) headers.set("Authorization","Bearer "+token);
    if (options.body) headers.set("Content-Type","application/json");
    return fetch(SUPABASE_URL+path,{...options,headers,cache:"no-store"});
  }
  async function refresh(s) {
    if (!s?.refresh_token) return null;
    const r = await request("/auth/v1/token?grant_type=refresh_token",{method:"POST",body:JSON.stringify({refresh_token:s.refresh_token})});
    if (!r.ok) return null;
    const x = await r.json();
    const next={access_token:x.access_token,refresh_token:x.refresh_token,expires_at:Math.floor(Date.now()/1000)+Number(x.expires_in||3600),token_type:x.token_type||"bearer"};
    save(next); return next;
  }
  async function currentUser(s) {
    let active=s;
    if (!active?.access_token) return null;
    if (active.expires_at && active.expires_at < Math.floor(Date.now()/1000)+60) active=await refresh(active);
    if (!active) return null;
    let r=await request("/auth/v1/user",{},active.access_token);
    if (r.status===401) { active=await refresh(active); if(!active)return null; r=await request("/auth/v1/user",{},active.access_token); }
    if (!r.ok) return null;
    return {user:await r.json(),session:active};
  }
  function signedOut() {
    const el=root(); if(!el)return;
    el.innerHTML='<a class="account-nav-link account-signin-link" href="'+ACCOUNT_ORIGIN+'/login?view=signin&returnTo='+encodeURIComponent(location.origin+location.pathname)+'">Sign in</a><a class="btn btn-primary btn-small account-get-started account-cta" href="'+ACCOUNT_ORIGIN+'/signup?view=signup">Get Started</a>';
  }
  function render(user) {
    const el=root(); if(!el)return;
    const m=user.user_metadata||{};
    const name=m.full_name||m.name||m.company_name||user.email?.split("@")[0]||"My account";
    const pic=m.avatar_url||m.picture||"";
    const avatar=/^https:\/\//i.test(pic)?'<img class="account-avatar" src="'+esc(pic)+'" alt="" referrerpolicy="no-referrer">':'<span class="account-avatar account-avatar-initials">'+esc(initials(name))+'</span>';
    el.innerHTML='<div class="account-profile-wrap"><button class="account-profile-trigger" type="button" aria-expanded="false" aria-haspopup="true">'+avatar+'<span class="account-profile-name">'+esc(name)+'</span><span class="account-chevron" aria-hidden="true">▾</span></button><div class="account-profile-card" hidden><div class="account-card-heading">'+avatar.replace('class="account-avatar"','class="account-avatar account-card-avatar"')+'<span><strong>'+esc(name)+'</strong><small>'+esc(user.email||"")+'</small></span></div><a href="'+ACCOUNT_ORIGIN+'/">My Accounts <span aria-hidden="true">↗</span></a><button type="button" data-zv-signout>Sign out</button></div></div><a class="btn btn-primary btn-small account-get-started account-cta" href="'+ACCOUNT_ORIGIN+'/">Get Started</a>';
    const trigger=el.querySelector(".account-profile-trigger"),card=el.querySelector(".account-profile-card");
    trigger.addEventListener("click",()=>{card.hidden=!card.hidden;trigger.setAttribute("aria-expanded",String(!card.hidden));});
    el.querySelector("[data-zv-signout]").addEventListener("click",async e=>{
      e.currentTarget.disabled=true;e.currentTarget.textContent="Signing out…";
      const s=read();try{if(s?.access_token)await request("/auth/v1/logout?scope=global",{method:"POST"},s.access_token);}finally{clear();location.reload();}
    });
  }
  function bridge() {
    const target=new URL(location.href);target.searchParams.set(GUARD,"1");
    const url=new URL(ACCOUNT_ORIGIN+"/session-bridge.html");url.searchParams.set("returnTo",target.toString());
    location.replace(url.toString());
  }
  async function init() {
    const callback=takeCallback(); if(callback)save(callback);
    let s=read();
    if(!s && !new URLSearchParams(location.search).has(GUARD)){bridge();return;}
    if(!s){signedOut();return;}
    const result=await currentUser(s);
    if(result){save(result.session);render(result.user);return;}
    clear();
    if(!new URLSearchParams(location.search).has(GUARD)){bridge();return;}
    signedOut();
  }
  const start=()=>init().catch(error=>{console.error("ZenVentora profile card error:",error);signedOut();});
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
})();
