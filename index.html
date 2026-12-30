<!doctype html>
<html lang="en">
<head><style>
@font-face {
  font-family: "Optimistic";
  font-style: normal;
  font-weight: 400 600;
  font-display: swap;
  src: url("/fonts/OptimisticAI_VF_Optimized.woff2") format("woff2");
}
@font-face {
  font-family: "Optimistic Mono";
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url("/fonts/OptimisticMono_W_TextRegular.woff2") format("woff2");
}
:where(html) {
  font-family: "Optimistic", system-ui, sans-serif;
}
:where(code, pre, kbd, samp) {
  font-family: "Optimistic Mono", ui-monospace, monospace;
}
</style>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">
<title>Unofficial demo chat</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap">
<meta name="description" content="Unofficial demo of a customer-care chat for Libra Motors. Not affiliated with Libra Motors.">
<style>
:root{--bg:#f7f8f9;--card:#ffffff;--fg:#1a1a1a;--muted:#5b5b5b;--line:#e5e0e0;--bot:#ffffff;--me:#b82106;--me-fg:#ffffff;--accent:#b82106;--accent-dark:#951901;--warn:#951901}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){--bg:#121212;--card:#1d1d1d;--fg:#f2f2f2;--muted:#a8a8a8;--line:#333;--bot:#1d1d1d;--me:#e8664f;--me-fg:#101010;--accent:#e8664f;--accent-dark:#f08a74;--warn:#f0c674;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#121212;--card:#1d1d1d;--fg:#f2f2f2;--muted:#a8a8a8;--line:#333;--bot:#1d1d1d;--me:#e8664f;--me-fg:#101010;--accent:#e8664f;--accent-dark:#f08a74;--warn:#f0c674;color-scheme:dark}
*{box-sizing:border-box}
html,body{height:100%;height:100dvh;overflow:hidden}
body{position:fixed;top:0;left:0;width:100%}
body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 Poppins,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));display:flex;flex-direction:column}
header{padding-block:12px;border-bottom:1px solid var(--line);background:var(--card)}
header h1{font-size:18px;margin:0}
.label{color:var(--warn);font-size:13px;margin:2px 0 0}
.bar{display:flex;justify-content:space-between;align-items:center;gap:8px}
#log{flex:1;overflow-y:auto;padding-block:12px;display:flex;flex-direction:column;gap:10px;min-height:0}
.msg{max-width:92%;padding:10px 12px;border-radius:12px;white-space:pre-wrap;overflow-wrap:anywhere}
.bot{background:var(--bot);border:1px solid var(--line);align-self:flex-start}
.me{background:var(--me);color:var(--me-fg);align-self:flex-end}
.note{color:var(--muted);font-size:13px}
.card{border:1px solid var(--line);border-radius:10px;padding:10px;margin-top:8px;background:var(--card)}
.card b{display:block}
.btns{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
button{padding:8px 12px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--fg);font:inherit;cursor:pointer;min-height:36px}
button.primary{background:var(--accent);border-color:var(--accent);color:var(--me-fg);font-weight:600}button.primary:hover{background:var(--accent-dark)}
button:focus-visible,input:focus-visible,a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
a{color:var(--accent)}
button:disabled{opacity:.6;cursor:default}
button.chosen{opacity:1;border-color:var(--accent);color:var(--accent);font-weight:600}
button.chosen:disabled{opacity:1}
.chose{color:var(--muted);font-size:14px;margin:4px 0}
.section-divider{display:flex;align-items:center;gap:8px;margin:14px 0 6px;font-size:13px;color:var(--muted)}
.section-divider::before,.section-divider::after{content:"";flex:1;border-top:1px solid var(--line)}
form{display:flex;gap:8px;padding-block:10px;border-top:1px solid var(--line);background:var(--card)}
input[type=text]{flex:1;min-width:0;padding:10px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--fg);font:inherit}
.counter{font-size:12px;color:var(--muted);align-self:center}
[hidden]{display:none!important}
</style>
</head>
<body>
<header>
  <div class="bar">
    <h1>Unofficial demo chat</h1>
    <button id="startover" type="button">Start over</button>
  </div>
  <p class="label">Not affiliated with Libra Motors. Built to show how a Libra customer-care chat could work.</p>
</header>

<div id="log" aria-live="polite"></div>

<form id="form" autocomplete="off">
  <input type="text" id="input" maxlength="140" placeholder="Type a place or question" aria-label="Type your message">
  <button class="primary" type="submit" id="send">Send</button>
</form>
<footer id="builtby" style="padding:8px 0 10px;text-align:center;font-size:12px;color:var(--muted)">Built by Assista Tech Concepts</footer>


<script src="data.js"></script>
<script src="route_lookup.js"></script>
<script>
(function(){
"use strict";
const D = window.LIBRA_DATA;
const CS = "09031565022";
const MAIN = "02017001080";
const FAR_KM = 50;
const BOOKING_PAGE = "https://libmot.com";
const TERMS_PAGE = "https://libmot.com/terms";
const SIGNUP = "https://libmot.com/signup?source=student";
const WARN_MS = 18*60*1000, CLOSE_MS = 20*60*1000;

const $ = id => document.getElementById(id);
const log = $("log");
let session = newSession();
let gps = null;
let flow = null;
let welcomeNext = false;
let mode = null;
let failCount = 0, lastFailed = null;
let closed = false;
let idleWarn = null, idleClose = null;

function newSession(){
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
  return "s-" + Date.now() + "-" + Math.random().toString(36).slice(2);
}
function norm(s){ return String(s||"").trim().toLowerCase().replace(/\s+/g," "); }
function stripDigits(s){ return String(s).replace(/\d/g,"").slice(0,100); }
function esc(s){ return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }

function hav(lat1,lng1,lat2,lng2){
  const R=6371, t=d=>d*Math.PI/180;
  const a=Math.sin(t(lat2-lat1)/2)**2+Math.cos(t(lat1))*Math.cos(t(lat2))*Math.sin(t(lng2-lng1)/2)**2;
  return 2*R*Math.asin(Math.sqrt(a));
}

const SAVED_KINDS = ["vote","suggest","unresolved","tap","pageview","route"];
function record(kind, feature, answer, text){
  if (!SAVED_KINDS.includes(kind)) return;
  try{
    fetch("/api/event",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({kind, feature, answer, text: text ? stripDigits(text) : undefined, session})
    }).catch(()=>{});
  }catch(e){}
}

function scrollDown(){ log.scrollTop = log.scrollHeight; }
function addMsg(html, cls){
  const d=document.createElement("div");
  d.className="msg "+cls;
  d.innerHTML=html;
  log.appendChild(d);
  scrollDown();
  return d;
}
// Action buttons disappear once the next message arrives. Links stay live.
function retireOldButtons(){
  log.querySelectorAll(".btns").forEach(row => {
    row.querySelectorAll("button:not([data-link])").forEach(b => b.remove());
    if (!row.querySelector("button")) row.remove();
  });
}
function bot(html, buttons){
  retireOldButtons();
  const d=addMsg(html,"bot");
  if (welcomeNext){ d.classList.add("welcome"); welcomeNext = false; }
  if (buttons && buttons.length){
    const row=document.createElement("div"); row.className="btns";
    buttons.forEach(b=>{
      const el=document.createElement("button");
      el.type="button"; el.textContent=b.label;
      if (b.primary) el.className="primary";
      if (b.link) el.dataset.link="1";
      el.addEventListener("click",()=>{
        resetIdle();
        if (b.link){ b.action(); return; }
        // A tap works like typing the label: the buttons go, the welcome line goes, the label stays as the passenger's message.
        row.querySelectorAll("button:not([data-link])").forEach(x => x.remove());
        if (!row.querySelector("button")) row.remove();
        log.querySelectorAll(".welcome").forEach(x => x.remove());
        addMsg(esc(b.label), "me");
        b.action();
      });
      row.appendChild(el);
    });
    d.appendChild(row);
  }
  scrollDown();
  return d;
}
function linkBtn(label, url){ return {label, link:true, action:()=>window.open(url,"_blank","noopener")}; }
function menuBtn(){ return {label:"MENU", action:()=>showWelcome(true)}; }
function startSection(title){
  flow = null;
  record("tap", title);
  retireOldButtons();
  const d=document.createElement("div");
  d.className="section-divider";
  d.textContent=title;
  log.appendChild(d);
  scrollDown();
}

function dirLink(t){
  return t.directions_url ? `<div><a href="${esc(t.directions_url)}" target="_blank" rel="noopener">Directions</a></div>` : "";
}
function cardHtml(t, km){
  const dist = km==null ? "" : `<div class="note">${km.toFixed(1)} km straight-line</div>`;
  const phone = `<div>Phone: ${esc(t.phone || MAIN)}</div>`;
  return `<div class="card"><b>${esc(t.name)}</b>${dist}<div>${esc(t.address||"")}</div>${phone}${dirLink(t)}</div>`;
}
function directionsBtn(t){ return t.directions_url ? [linkBtn("Directions", t.directions_url)] : []; }

function showWelcome(fromMenu){
  mode=null;
  flow=null;
  if (fromMenu) record("menu","menu");
  welcomeNext = true;
  bot(
    "Find your nearest terminal, check if your route is listed, or get help with booking and policies.<br><br>" +
    "What do you need help with?<br>" +
    "<span class='note'>Or type a place, for example Owerri, or a question.</span>",
    [
      {label:"Check a route", action:()=>{startSection("Check a route");showCheckRoute();}},
      {label:"Find a terminal", action:()=>{startSection("Find a terminal");record("menu","Find a terminal");showFind();}},
      {label:"Booking", action:()=>{startSection("Booking");showBooking();}},
      {label:"Check fares and times", action:()=>{startSection("Check fares and times");showFares();}},
      {label:"Help and enquiries", action:()=>{startSection("Help and enquiries");record("menu","Help and enquiries");showComplaints();}}
    ]);
}
function showCheckRoute(){
  mode=null;
  flow="route";
  bot("Type two places, for example \"Onitsha to Lagos\". Type one place to see the routes from or to it.", [menuBtn()]);
}
function showBooking(){
  mode=null;
  bot("What do you need help with?",[
    {label:"Boarding time", action:()=>answerPolicy("At what time am I expected to be at my departing terminal before boarding?")},
    {label:"Lost booking reference", action:()=>answerPolicy("What should I do if I lose my booking reference number?")},
    {label:"Card payment", action:showPayment},
    {label:"Luggage search", action:showLuggage},
    {label:"Refund policy", action:showRefund},
    {label:"Book a trip", action:showBookATrip},
    {label:"Track my booking", action:showTracking},
    {label:"Reschedule", action:showReschedule},
    {label:"Reroute", action:showReroute},
    menuBtn()
  ]);
}
function showComplaints(){
  bot("How can I help?",[
    {label:"Complaint form", action:showComplaintForm},
    {label:"Customer service numbers", action:showCustomerService},
    {label:"Policy questions", action:showPolicyPrompt},
    {label:"Student discount", action:()=>{record("menu","Student discount");showStudent();}},
    {label:"Suggest a feature", action:showSuggest},
    menuBtn()
  ]);
}
function showFind(){
  mode=null;
  flow="find";
  bot("Find a terminal. Use your location, or type a place. For a trip, type the two places like \"Berger to Owerri\".",[
    {label:"Use my location", action:useLocation},
    menuBtn()
  ]);
}

function vote(feature, label){
  return {label, action:()=>{ record("vote", feature, label); bot("Thanks for your answer. Type MENU for options."); }};
}
function voteButtons(feature){
  return [
    {label:"Yes, I want it", choice:true, action:()=>{ record("vote",feature,"yes"); bot("Thanks for your answer. Type MENU for options."); }},
    {label:"No, not needed", choice:true, action:()=>{ record("vote",feature,"no"); bot("Thanks for your answer. Type MENU for options."); }},
    menuBtn()
  ];
}
function askVote(feature){
  bot("Would you want this inside the chat?", voteButtons(feature));
}
function showBookATrip(){
  record("menu","Book a trip");
  bot("Not available in this demo. Booking is on libmot.com or the Libmot app. Pick your date, destination and number of persons, choose your seats and pay by bank card.<br>If you select seats and leave before paying, the hold lasts 30 minutes. If you don't pay online within that time, the booking reference is no longer valid.<br>I can't take payment here.",
    [linkBtn("Open libmot.com", BOOKING_PAGE)]);
  askVote("book_trip");
}
function showFares(){
  record("menu","Check fares and times");
  bot("Not available in this demo. You don't need to buy a ticket to see prices. On libmot.com or the Libmot app, pick your date, destination and number of persons to view available trips and fares.",
    [linkBtn("Open libmot.com", BOOKING_PAGE)]);
  askVote("fares_and_times");
}
function showTracking(){
  record("menu","Track my booking");
  bot("Not available in this demo. From the published steps:<br>" +
    "- Have your booking reference? Take it to the online booking agent at your departure terminal for a printed ticket.<br>" +
    "- Lost your reference? Be at the terminal 2 hours before departure with evidence of bank debit, your name and your mobile number.<br>" +
    "- Debited but no ticket? You'll get an email and SMS about the unsuccessful payment. Work with your bank for a refund and contact customer service on 09031565022 or 02017001080.<br>" +
    "Please don't share card or payment details in this chat.");
  askVote("track_booking");
}
function showReschedule(){
  record("menu","Reschedule");
  bot("Not available in this demo. Libra's Terms say:<br>" +
    "\u201CRescheduling a round trip would attract an additional fare (after a duration of one month) if ticket prices have been increased at the desired travel date, the passenger would no longer be entitled to the round trip ticket discount and would also be expected to pay a rescheduling fee.\u201D<br>" +
    "\u201CAlso, note that all tickets have a stipulated timeline before the expiration of such ticket.\u201D<br>" +
    "\u201CRescheduling a round trip with no additional ticket price except for a rescheduling fee would be valid for a period of only one (1) month (inclusive of the discount) after which there would be no discount on such tickets.\u201D<br>" +
    "\u201CRescheduling a one way trip with no additional ticket price except for a rescheduling fee would be valid for a period of only one (1) month. After the expiration of one (1) month, the ticket still remains valid for an additional given period of One (1) full year after which it will be terminated..\u201D<br>" +
    "\u201CKindly note that these conditions also apply when a passenger wishes to re-route or reschedule a one way trip and the above discounts are not applicable for such trips.\u201D<br>" +
    "The discount amounts are not shown in this chat.<br>" +
    "To reschedule in person, visit the nearest terminal or call customer service on 09031565022. Online bookings are final and cannot be cancelled.",
    [linkBtn("Full terms", TERMS_PAGE)]);
  askVote("reschedule");
}
function showReroute(){
  record("menu","Reroute");
  bot("Not available in this demo. Libra's Terms say:<br>" +
    "\u201CHowever, when a passenger wishes to re-route a round trip, such passenger would no longer be privileged to any discount when tickets are booked either online or at the terminals.\u201D<br>" +
    "\u201CKindly note that these conditions also apply when a passenger wishes to re-route or reschedule a one way trip and the above discounts are not applicable for such trips.\u201D<br>" +
    "The discount amounts are not shown in this chat.<br>" +
    "To reroute in person, visit the nearest terminal or call customer service on 09031565022. Online bookings are final and cannot be cancelled.",
    [linkBtn("Full terms", TERMS_PAGE)]);
  askVote("reroute");
}
function showSeat(){
  record("typed","seat availability");
  bot("Not available in this demo. Seats show when you select your trip on libmot.com or the Libmot app. Seat preferences cannot be guaranteed.",
    [linkBtn("Open libmot.com", BOOKING_PAGE)]);
  askVote("seat_selection");
}
function showStudent(){
  bot("Sign up at libmot.com/signup?source=student. The discount can only be used once per day, and you must present a valid EPN card/no. Misuse may lead to full fare payment. Libra reserves the right to validate and revoke discounts. For anything else about it, please ask customer service on 09031565022.",
    [linkBtn("Sign up", SIGNUP)]);
}
function showComplaintForm(){
  record("menu","Complaint form");
  bot("For a complaint, suggestion or accolade, go to libmot.com and open the tab named \"complaint form\", then fill the form.",
    [linkBtn("Open libmot.com", BOOKING_PAGE)]);
}
function showCustomerService(){
  record("menu","Customer service numbers");
  bot("Customer service: " + CS + "<br>Main line: " + MAIN + "<br>Email: customercare@libmot.com");
}
function showPolicyPrompt(){
  mode="policy";
  bot("Ask me about a policy, for example boarding time, lost booking reference, book on hold, payment timing, luggage search or power banks. Just type your question.");
}
function showSuggest(){
  mode="suggest";
  bot("Tell me one feature you would like, in your own words, up to 140 characters. Please don't share card, bank, PIN or OTP details.");
}

function showTimes(){
  bot("Departure times change by date and route. Pick your date and destination on libmot.com or the Libmot app to see the times.",
    [linkBtn("Open libmot.com", BOOKING_PAGE), menuBtn()]);
}
function showRefund(){
  bot("We operate a non-refundable policy, and online bookings are final and cannot be cancelled. To change a trip after booking, contact customer service on " + CS + " or visit the nearest terminal.",
    [linkBtn("Full terms", TERMS_PAGE), menuBtn()]);
}
function showLuggage(){
  bot("Luggage is searched at the terminal before boarding. For luggage limits and any extra-luggage charge, call customer service on " + CS + " or " + MAIN + ", or email customercare@libmot.com.", [menuBtn()]);
}
function showPayment(){
  bot("Payment is by a valid Visa, Visa Electron or MasterCard bank card, on libmot.com or the Libmot app. I can't take card or payment details in this chat.",
    [linkBtn("Open libmot.com", BOOKING_PAGE), menuBtn()]);
}

function sensitive(t){
  return /(\d[ -]?){12,}/.test(t) || /\b(pin|otp|cvv)\b/i.test(t) || /account number|bank account/i.test(t);
}
function aliasMatches(text){
  const q = norm(text);
  return D.terminals.filter(t => norm(t.name)===q || (t.aliases||[]).some(a => norm(a)===q));
}
function onitshaRule(text){
  const q = norm(text);
  if (q==="onitsha") return D.terminals.filter(t=>t.id==="onitsha"||t.id==="delta-onitsha");
  return null;
}
function showAliasCards(list, typed){
  let special = onitshaRule(typed);
  if (special) list = special;
  bot("I read this as a Libra terminal name.<br>" + list.map(t=>cardHtml(t,null)).join(""), []);
  record("lookup","terminal name", "matched", typed);
}

function resolveStopKeys(text, role){
  const q = norm(text);
  const keys = Object.keys(D.stops);
  let out = [];
  if (role==="dest"){
    if (q==="owerri") out = keys.filter(k=>D.stops[k].name==="Owerri" && D.stops[k].state==="Imo");
    else if (q==="asaba") out = keys.filter(k=>k==="Delta-Asaba-Headbridge");
    else if (q==="port harcourt" || q==="portharcourt" || q==="ph") out = keys.filter(k=>/port.?harcourt/i.test(D.stops[k].name) && !/owerri/i.test(k));
    else if (q==="lagos") out = keys.filter(k=>D.stops[k].state==="Lagos");
  }
  if (!out.length){
    out = keys.filter(k=> norm(D.stops[k].name)===q || norm(k.replace(/-/g," "))===q);
  }
  return out.filter(k => role==="dest" ? D.stops[k].is_destination!==false : D.stops[k].is_origin!==false);
}

function destinationTerminals(destKeys){
  return D.terminals.filter(t => {
    const routes = D.routes[t.booking_stop] || [];
    return destKeys.some(k => routes.includes(k));
  });
}

function answerNearest(lat, lng, label, destText){
  let candidates = D.terminals;
  let destKeys = null;
  if (destText){
    destKeys = resolveStopKeys(destText,"dest");
    if (!destKeys.length){
      bot("That place is not in the booking list I have. Please check the booking page or call customer service on " + CS + ".");
      record("unresolved","destination", "not in routes", destText);
      return;
    }
    candidates = destinationTerminals(destKeys);
    if (!candidates.length){
      bot("I don't see " + esc(destText) + " from any terminal in the booking list I have. Please check the booking page or call customer service on " + CS + ".");
      record("lookup","destination","no terminal", destText);
      return;
    }
  }
  const ranked = candidates.map(t=>({t, km: hav(lat,lng,t.latitude,t.longitude)})).sort((a,b)=>a.km-b.km);
  const overall = D.terminals.map(t=>({t, km: hav(lat,lng,t.latitude,t.longitude)})).sort((a,b)=>a.km-b.km)[0].t;
  const first = ranked[0];
  const isGps = label==null;
  let html = "";
  if (isGps){
    html += "Nearest Libra terminal from your location";
  } else {
    html += "I read this as <b>" + esc(label) + "</b>.<br>Nearest Libra terminal";
  }
  if (destText) html += " that lists " + esc(destText);
  html += ": <b>" + esc(first.t.name) + "</b>, " + first.km.toFixed(1) + " km straight-line";
  if (!isGps) html += " from the centre of " + esc(label.split(",")[0]);
  html += ".";
  if (destText && !candidates.includes(overall)) html += "<br>Closer terminals don't list " + esc(destText) + ".";
  html += "<div class='card'><b>" + esc(first.t.name) + "</b><div class='note'>" + first.km.toFixed(1) + " km straight-line</div><div>" + esc(first.t.address||"") + "</div><div>Phone: " + esc(first.t.phone||MAIN) + "</div>" + dirLink(first.t) + "</div>";
  if (ranked.length>1 && first.km > FAR_KM){
    html += "<br>Other Libra terminals, nearest first:";
    ranked.slice(1).forEach(x=>{
      html += "<div>" + esc(x.t.name) + ", " + x.km.toFixed(1) + " km" +
        (x.t.directions_url ? " - <a href=\"" + esc(x.t.directions_url) + "\" target=\"_blank\" rel=\"noopener\">Directions</a>" : "") + "</div>";
    });
  }
  if (first.km > FAR_KM) html += "<br>That's far from our terminals. Every Libra terminal is listed above, nearest first.";
  bot(html, [menuBtn()]);
  record("lookup", isGps ? "gps" : "typed", "nearest", isGps ? null : label);
}

function useLocation(){
  if (!navigator.geolocation){ bot("Location is not available in this browser. Type a place instead."); return; }
  bot("Getting your location…");
  navigator.geolocation.getCurrentPosition(p=>{
    gps = {lat:p.coords.latitude, lng:p.coords.longitude};
    answerNearest(gps.lat, gps.lng, null, null);
  }, ()=>bot("Location permission was declined. Type a place instead."));
}

function noMatch(text){
  if (lastFailed!==null && norm(lastFailed)===norm(text)) failCount++; else failCount=1;
  lastFailed = text;
  record("unresolved","place", failCount===1 ? "stage a" : "stage b", text);
  if (failCount===1){
    bot("I couldn't find that place. Could you type it again, or use your location?", [{label:"Use my location", action:useLocation}, menuBtn()]);
  } else {
    bot("I can't place that. You can share your location, check the booking page, or call customer service on " + CS + ".",
      [{label:"Use my location", action:useLocation}, linkBtn("Booking page", BOOKING_PAGE), menuBtn()]);
    failCount=0; lastFailed=null;
  }
}

async function geocode(q){
  const r = await fetch("/api/geocode?q="+encodeURIComponent(q));
  if (!r.ok) throw new Error("lookup");
  return (await r.json()).hits || [];
}

// A state name, with or without "State", "terminals" or "offices" after it, lists every Libra terminal in that state.
function stateListing(t){
  const key = norm(t).replace(/(\s+(state|terminals?|offices?))+$/,"");
  const state = Object.values(D.stops).map(s=>s.state).find(s=>norm(s)===key);
  if (!state) return false;
  const list = D.terminals.filter(tm => { const s = D.stops[tm.booking_stop]; return s && s.state===state; });
  bot("Libra terminals in " + esc(state) + ":" + list.map(tm=>cardHtml(tm,null)).join(""), [menuBtn()]);
  return true;
}
async function findTerminal(origin, destText){
  if (!destText && stateListing(origin)) return;
  const alias = aliasMatches(origin);
  if (alias.length || onitshaRule(origin)){
    showAliasCards(onitshaRule(origin) || alias, origin);
    return;
  }
  bot("Looking up…");
  let hits;
  try { hits = await geocode(origin); }
  catch(e){ bot("The place lookup is not responding. Please try again in a moment, or type MENU."); return; }
  const seen = new Set();
  hits = hits.filter(h=>{ const k=h.display_name.split(",").slice(0,3).join(",").toLowerCase(); if(seen.has(k)) return false; seen.add(k); return true; })
             .filter(h=>h.cc==="ng" || h.cc==="");
  if (!hits.length){ noMatch(origin); return; }
  if (hits.length===1){
    failCount=0; lastFailed=null;
    const label = hits[0].display_name.split(",").slice(0,3).map(s=>s.trim()).join(", ");
    answerNearest(hits[0].lat, hits[0].lon, label, destText);
    return;
  }
  const opts = hits.slice(0,3);
  bot("I found a few places with that name. Which one?", opts.map((h,i)=>({
    label: h.display_name.split(",").slice(0,3).map(s=>s.trim()).join(", "),
    choice: true,
    action: ()=>{ record("ambiguity","option "+(i+1)); failCount=0; lastFailed=null;
      const label = h.display_name.split(",").slice(0,3).map(s=>s.trim()).join(", ");
      answerNearest(h.lat, h.lon, label, destText); }
  })).concat([{label:"None of these", action:()=>{ record("ambiguity","none"); noMatch(origin); }}]));
}

function routeCheck(a, b){
  const R = window.LibraRoutes;
  const oKeys = R.resolveStops(D, a, "origin");
  const dKeys = R.resolveStops(D, b, "dest");
  if (!oKeys.length || !dKeys.length) return false;
  const pairs = R.routePairs(D, oKeys, dKeys);
  if (pairs.length){
    record("route","route","listed");
    const lines = pairs.map(([o,d]) => esc(D.stops[o].name) + " to " + esc(D.stops[d].name));
    bot("Yes. These routes are on the booking list I have:<br>" + lines.join("<br>") +
      "<br>Check your date on libmot.com or the app for times and fares.",
      [linkBtn("Open libmot.com", BOOKING_PAGE), menuBtn()]);
    return true;
  }
  const A = esc(a), B = esc(b);
  if (R.routePairs(D, dKeys, oKeys).length){
    record("route","route","reverse only");
    bot("I don't see " + A + " to " + B + " in the booking list I have, though the reverse trip is listed. Please check the booking page for your date, or ask customer service on " + CS + ".");
    return true;
  }
  record("route","route","not listed");
  bot("I don't see " + A + " to " + B + " in the booking list I have. Please check the booking page for the latest routes, or ask customer service on " + CS + ".");
  return true;
}

const STOP_WORDS = new Set(["there","your","have","what","when","where","which","that","this","with","from","does","will","would","can","are","the","how","who","you","want","need","for","and","not","any","all","its","our","use"]);
function words(s){ return norm(s).replace(/[^a-z0-9 ]/g," ").split(" ").filter(w=>w.length>2 && !STOP_WORDS.has(w)); }
function answerPolicy(text){
  const q = words(text);
  const pool = D.policies.concat(D.faqs.map(f=>({id:f.id,title:f.question,answer:f.answer})));
  let best=null, score=0;
  pool.forEach(p=>{
    const hay = new Set(words(p.title+" "+p.answer));
    const s = q.filter(w=>hay.has(w)).length;
    if (s>score){ score=s; best=p; }
  });
  record("typed","policy question", score>0 ? "answered" : "no answer", text);
  if (!best || score<2){
    askAI(text);
    return;
  }
  if (/₦|\bN\d|\bkg\b|kilogram/i.test(best.answer)){
    bot("For the amount, please check the booking page or call customer service on " + CS + ".", [menuBtn()]);
    return;
  }
  bot(esc(best.answer) + "<br><span class='note'>Type MENU for options.</span>");
}

async function postRetry(url, body){
  let last = null;
  for (let i = 0; i < 2; i++){
    try{
      const r = await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
      if (r.ok || i === 1) return r;
      last = r;
    }catch(e){ if (i === 1) throw e; }
    await new Promise(res => setTimeout(res, 800));
  }
  return last;
}
async function askAI(text){
  const pending = bot("Let me check the published policies…");
  try{
    const r = await postRetry("/api/ask", {question:text});
    const data = r.ok ? await r.json() : null;
    if (data && data.ok && data.answer){
      pending.remove();
      bot(esc(data.answer), [linkBtn("Open libmot.com", BOOKING_PAGE), linkBtn("Full terms", TERMS_PAGE), menuBtn()]);
      return;
    }
  }catch(e){}
  pending.remove();
  const card = bot("I couldn't get an answer to that just now. Tap Try again to ask once more, or call customer service on " + CS + ".",
    [{label:"Try again", action:()=>{ card.remove(); askAI(text); }}, linkBtn("Open libmot.com", BOOKING_PAGE), menuBtn()]);
}

function isGreeting(t){
  return /^(hi|hello|hey|hiya|yo|ok|okay|thanks|thank you|good (morning|afternoon|evening))[!?. ]*$/i.test(t.trim());
}
function showGreeting(){
  mode=null;
  bot("Hello! I can help you find a terminal, check a route, or answer booking and policy questions. What would you like to know?<br><span class='note'>Type MENU to see the options.</span>", [menuBtn()]);
}
function handleRules(text){
  const t = text.trim().replace(/^(what about|how about|and what about)\s+/i, "");
  if (!t) return;
  if (closed){ return; }
  if (sensitive(t)){
    bot("Please don't share card, bank or PIN details in this chat.");
    return;
  }
  resetIdle();
  const q = norm(t);
  if (q==="menu"){ showWelcome(true); return; }
  if (q==="start over"){ startOver(); return; }
  if (mode==="suggest"){
    if (t.length>140){ bot("Please keep it to 140 characters."); return; }
    record("suggest","feature", null, t);
    mode=null;
    bot("Thanks for your suggestion. Type MENU for options.");
    return;
  }
  if (mode==="policy"){ answerPolicy(t); return; }
  if (isGreeting(t)){ showGreeting(); return; }
  if (!/[a-z]{3,}/i.test(t)){ showWelcome(false); return; }
  if (/\b(seat|seats)\b/i.test(t)){ showSeat(); return; }
  if (/\b(fare|fares|price|prices|how much|cost)\b/i.test(t)){ showFares(); return; }
  if (/\b(track|tracking)\b/i.test(t)){ showTracking(); return; }
  if (/\breschedul\w*/i.test(t)){ showReschedule(); return; }
  if (/\b(re-?route|rerouting)\b/i.test(t)){ showReroute(); return; }
  if (/\b(cancel|cancell\w*|refund)\b/i.test(t)){ showRefund(); return; }
  if (/\b(luggage|baggage|kg)\b/i.test(t)){ showLuggage(); return; }
  if (/\b(pay|payment|paid|card)\b/i.test(t)){ showPayment(); return; }
  if (/\b(time|times|schedule|departure|depart)\b/i.test(t)){ showTimes(); return; }
  if (/\b(book|booking|buy)\b/i.test(t)){ showBookATrip(); return; }
  if (/\b(nearest|near me|closest)\b/i.test(t)){ showFind(); return; }
  if ((/\b(where|address|location|directions?)\b/i.test(t) || /\bterminal\b/i.test(t)) && !/\s+to\s+/i.test(t)){
    const place = t.replace(/^(where( is| are)?( the)?|what is( the)?|what's( the)?|address of|location of|directions to|find)\s+/i,"")
                   .replace(/\s*\bterminal\b/i,"").replace(/[?]/g,"").replace(/^the\s+/i,"").trim();
    if (place.length>=3 && /[a-z]{3,}/i.test(place)) findTerminal(place, null); else showFind();
    return;
  }
  const parts = t.split(/\s+to\s+/i);
  if (parts.length===2 && parts[0].trim() && parts[1].trim()){
    const a = parts[0].trim(), b = parts[1].trim();
    if (!routeCheck(a,b)) routeNotListed(a,b);
    return;
  }
  if (t.endsWith("?") || t.split(" ").length>4){
    if (aliasMatches(t).length===0){ answerPolicy(t); return; }
  }
  findTerminal(t, null);
}

function routeNotListed(a, b){
  bot("I don't have " + esc(a) + " to " + esc(b) + " in the booking list I have. Check the booking page for the latest routes, or ask customer service on " + CS + ".",
    [linkBtn("Open libmot.com", BOOKING_PAGE), menuBtn()]);
}

function listOneSide(origin, destination){
  const R = window.LibraRoutes;
  const place = origin || destination;
  const allOrigins = Object.keys(D.stops).filter(k => D.stops[k].is_origin !== false);
  const allDest = Object.keys(D.stops).filter(k => D.stops[k].is_destination !== false);
  let pairs;
  if (origin){
    const oKeys = R.resolveStops(D, origin, "origin");
    if (!oKeys.length){ bot("I don't have " + esc(origin) + " in the booking list I have. Check the booking page, or ask customer service on " + CS + ".", [linkBtn("Open libmot.com", BOOKING_PAGE), menuBtn()]); return; }
    pairs = R.routePairs(D, oKeys, allDest);
  } else {
    const dKeys = R.resolveStops(D, destination, "dest");
    if (!dKeys.length){ bot("I don't have " + esc(destination) + " in the booking list I have. Check the booking page, or ask customer service on " + CS + ".", [linkBtn("Open libmot.com", BOOKING_PAGE), menuBtn()]); return; }
    pairs = R.routePairs(D, allOrigins, dKeys);
  }
  if (!pairs.length){
    bot("I don't see any routes " + (origin ? "from " : "to ") + esc(place) + " in the booking list I have. Check the booking page for the latest routes, or ask customer service on " + CS + ".",
      [linkBtn("Open libmot.com", BOOKING_PAGE), menuBtn()]);
    return;
  }
  if (pairs.length > 10){
    bot("There are " + pairs.length + " routes " + (origin ? "from " : "to ") + esc(place) + " on the booking list I have. Type both places, for example \"Lagos to Aba\", to see one route.",
      [linkBtn("Open libmot.com", BOOKING_PAGE), menuBtn()]);
    return;
  }
  const lines = pairs.map(([o,d]) => esc(D.stops[o].name) + " to " + esc(D.stops[d].name));
  bot("These routes are on the booking list I have:<br>" + lines.join("<br>") +
    "<br>Check your date on libmot.com or the app for times and fares.",
    [linkBtn("Open libmot.com", BOOKING_PAGE), menuBtn()]);
}

async function classify(text){
  try{
    const r = await postRetry("/api/intent", {text});
    if (!r.ok) return {error: r.status};
    const d = await r.json();
    return d && d.ok && d.intent ? d : {error: "bad_reply"};
  }catch(e){ return {error: "network"}; }
}
function notResponding(text){
  const card = bot("I couldn't understand that just now. Tap Try again to send it once more, or use the menu. For urgent help, call customer service on " + CS + ".",
    [{label:"Try again", action:()=>{ card.remove(); handle(text); }}, menuBtn()]);
}
// Single place typed on its own: decide terminals or routes from the words used, the open flow, or ask.
const TERMINAL_WORD = /\b(terminals?|offices?|bus stops?)\b/i;
const ROUTE_WORD = /\b(routes?|trips?|travel|from|to)\b/i;
function placeKnown(p){
  const R = window.LibraRoutes;
  const key = norm(p).replace(/(\s+(state|terminals?|offices?))+$/,"");
  const isState = Object.values(D.stops).some(s => norm(s.state) === key);
  return isState || aliasMatches(p).length > 0 || R.resolveStops(D, p, "origin").length > 0 || R.resolveStops(D, p, "dest").length > 0;
}
function singlePlace(t){
  if (t.split(/\s+(?:to|->|→)\s+/i).length > 1) return null;
  const clean = t.replace(/\b(terminals?|offices?|bus stops?|routes?|trips?|travel|from|to|in|the|libra|state)\b/gi, " ").replace(/\s+/g, " ").trim();
  return clean && placeKnown(clean) ? clean : null;
}
function askWhich(place){
  bot("Do you want Libra terminals in " + esc(place) + ", or routes from or to " + esc(place) + "?",
    [{label:"Terminals in " + place, action:()=>{ if (!stateListing(place)) findTerminal(place, null); }},
     {label:"Routes from " + place, action:()=>listOneSide(place, null)},
     {label:"Routes to " + place, action:()=>listOneSide(null, place)},
     menuBtn()]);
}
function routeOrTerminal(t){
  const place = singlePlace(t);
  if (!place){
    // One word that is close to a known place, such as "Laggos": offer the closest match.
    const guess = t.trim().split(/\s+/).length === 1 && !placeKnown(t) ? closeName(t) : null;
    if (guess){ flowFallback(t, guess); return true; }
    return false;
  }
  if (TERMINAL_WORD.test(t) || (!ROUTE_WORD.test(t) && flow === "find")){
    if (!stateListing(place)) findTerminal(place, null);
    return true;
  }
  if (ROUTE_WORD.test(t) || flow === "route"){
    if (/\bto\b/i.test(t)) listOneSide(null, place); else listOneSide(place, null);
    return true;
  }
  askWhich(place);
  return true;
}
function dispatch(c, t){
  if (c.intent !== "greeting" && routeOrTerminal(t)) return;
  switch(c.intent){
    case "greeting": showGreeting(); break;
    case "fare": showFares(); break;
    case "times": showTimes(); break;
    case "booking": showBookATrip(); break;
    case "track": showTracking(); break;
    case "reschedule": showReschedule(); break;
    case "reroute": showReroute(); break;
    case "refund": showRefund(); break;
    case "luggage": showLuggage(); break;
    case "payment": showPayment(); break;
    case "student": showStudent(); break;
    case "complaint": showComplaints(); break;
    case "seat": showSeat(); break;
    case "terminal":
      if (c.terminal) findTerminal(c.terminal, null); else showFind();
      break;
    case "route":
      if (c.origin && c.destination){
        if (!routeCheck(c.origin, c.destination)) routeNotListed(c.origin, c.destination);
      } else if (c.origin || c.destination){
        listOneSide(c.origin, c.destination);
      } else bot("I can check a route for you. Type a place, like \"Aba\", or both places, like \"Aba to Lagos\".", [menuBtn()]);
      break;
    case "policy": answerUnclear(t); break;
    default: answerUnclear(t);
  }
}
function answerUnclear(t){
  const R = window.LibraRoutes;
  if (stateListing(t)) return;
  const looksLikePlace = !/\?/.test(t) && t.split(" ").length <= 4 &&
    (aliasMatches(t).length || R.resolveStops(D, t, "origin").length || R.resolveStops(D, t, "dest").length);
  if (looksLikePlace){ findTerminal(t, null); return; }
  if (flow==="find" || flow==="route"){
    const guess = closeName(t);
    if (guess || t.trim().split(" ").length===1){ flowFallback(t, guess); return; }
  }
  askAI(t);
}
function closeName(t){
  const q = norm(t).replace(/\s+state$/,"");
  const names = Object.values(D.stops).map(s=>s.state).concat(D.terminals.map(x=>x.name));
  let best = null, bd = 3;
  names.forEach(n=>{ const d = editDist(q, norm(n)); if (d < bd){ bd = d; best = n; } });
  return best;
}
function editDist(a, b){
  let prev = [...Array(b.length+1).keys()];
  for (let i=1; i<=a.length; i++){
    const cur = [i];
    for (let j=1; j<=b.length; j++){
      cur[j] = Math.min(prev[j]+1, cur[j-1]+1, prev[j-1] + (a[i-1]===b[j-1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}
function flowFallback(t, guess){
  const isRoute = flow==="route";
  const btns = [];
  let text;
  if (isRoute){
    text = "I don't recognise \"" + esc(t) + "\". Type two places, like \"Aba to Lagos\", or one place to see its routes." + (guess ? " Did you mean " + esc(guess) + "?" : "");
    btns.push(menuBtn());
  } else {
    text = "I couldn't find \"" + esc(t) + "\" in the Libra places I know. Type a state or town, like Lagos or Owerri.";
    if (guess) btns.push({label:"Did you mean " + guess + "?", action:()=>answerUnclear(guess)});
    btns.push({label:"Use my location", action:useLocation}, menuBtn());
  }
  bot(text, btns);
}
async function handle(text){
  const t = text.trim();
  const q = norm(t);
  if (!t || closed) return;
  if (sensitive(t)){ bot("Please don't share card, bank or PIN details in this chat."); return; }
  resetIdle();
  if (q==="menu"){ showWelcome(true); return; }
  if (q==="start over"){ startOver(); return; }
  if (mode==="suggest"){ handleRules(text); return; }
  mode = null;
  const c = await classify(t);
  if (c.error){ notResponding(t); return; }
  dispatch(c, t);
}

function resetIdle(){
  if (closed) return;
  clearTimeout(idleWarn); clearTimeout(idleClose);
  idleWarn = setTimeout(()=>bot("Your chat will close in 2 minutes because there's been no activity. Type anything to stay in the chat."), WARN_MS);
  idleClose = setTimeout(()=>{
    closed = true;
    bot("This chat has closed because there was no activity. Tap Start over to begin again.", [{label:"Start over", action:startOver}]);
    $("input").disabled = true; $("send").disabled = true;
  }, CLOSE_MS);
}

let firstLoad = true;
function startOver(){
  session = newSession();
  if (firstLoad){ firstLoad = false; record("pageview","welcome"); }
  gps = null; mode = null; failCount = 0; lastFailed = null; closed = false;
  $("input").disabled = false; $("send").disabled = false;
  log.innerHTML = "";
  showWelcome(false);
  resetIdle();
}

$("form").addEventListener("submit", e=>{
  e.preventDefault();
  const v = $("input").value;
  if (!v.trim()) return;
  if (mode!=="suggest" && !sensitive(v)) addMsg(esc(v), "me");
  $("input").value = "";
  handle(v);
});
$("startover").addEventListener("click", startOver);

// Keep the header and input bar in view when the phone keyboard opens.
// Only the message list scrolls; the page itself does not move up.
try{
  if (window.visualViewport){
    const vv = window.visualViewport;
    const footer = $("builtby");
    let maxH = vv.height;
    // Runs once per frame, on resize only. Running it on every scroll event
    // made the layout jump while the keyboard opened.
    let frame = 0;
    const fit = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        maxH = Math.max(maxH, vv.height);
        document.body.style.height = vv.height + "px";
        document.body.style.top = vv.offsetTop + "px";
        if (footer) footer.hidden = vv.height < maxH - 120;
        scrollDown();
      });
    };
    vv.addEventListener("resize", fit);
    fit();
  }
}catch(e){}

startOver();
})();
</script>
<script>(function(){var loc=location.href.replace(/#.*$/,"");var ATTR_NAMES=["data-product-id","data-productid","data-product_id","product-id","productid","product_id","data-source-entity-id","source-entity-id","source_entity_id","data-product","data-metadata","data-meta"];var DATASET_KEYS=["productId","productid","product_id","sourceEntityId","sourceentityid","source_entity_id","product","metadata","meta"];function readProductId(value){if(typeof value!=="string"||value.length===0)return null;if(/^[0-9]{6,}$/.test(value))return value;var match=value.match(/(?:product(?:_|-)?id|source(?:_|-)?entity(?:_|-)?id)["'=:\s]+([0-9]{6,})/i);return match?match[1]:null}function extractProductId(start){for(var node=start;node&&node!==document.body;node=node.parentElement){for(var i=0;i<ATTR_NAMES.length;i++){var attrValue=node.getAttribute&&node.getAttribute(ATTR_NAMES[i]);var attrProductId=readProductId(attrValue);if(attrProductId)return attrProductId}var dataset=node.dataset||null;if(dataset){for(var j=0;j<DATASET_KEYS.length;j++){var dataValue=dataset[DATASET_KEYS[j]];var dataProductId=readProductId(dataValue);if(dataProductId)return dataProductId}}}return null}function isInlineMediaSlotElement(node){return !!(node&&node.getAttribute&&node.getAttribute("data-clippy-inline-media-slot")!==null)}function findInlineMediaSlot(start){for(var node=start;node&&node!==document.body;node=node.parentElement){if(isInlineMediaSlotElement(node))return node}return null}function readInlineMediaUrl(node){if(!node)return null;return node.getAttribute&&((node.getAttribute("data-clippy-inline-media-url")||node.getAttribute("data-url")||node.getAttribute("data_url")))||node.href||null}function stripHash(url){return String(url).replace(/#.*$/,"")}function urlsMatch(a,b){if(!a||!b)return false;try{return stripHash(new URL(a,loc).href)===stripHash(new URL(b,loc).href)}catch(_){return stripHash(a)===stripHash(b)}}function isFirstPartyReelUrl(value){try{var url=new URL(value,loc);if(url.protocol!=="https:")return false;var host=url.hostname.toLowerCase();var supported=host==="instagram.com"||host.endsWith(".instagram.com")||host==="facebook.com"||host.endsWith(".facebook.com");return supported&&/\/reels?\//i.test(url.pathname)}catch(_){return false}}function isInlineMediaUrlClick(node,href){var slot=findInlineMediaSlot(node);if(!slot)return false;var slotUrl=readInlineMediaUrl(slot);if(slotUrl)return urlsMatch(href,slotUrl);return isFirstPartyReelUrl(href)}function findDataHref(start){for(var node=start;node&&node!==document.body;node=node.parentElement){if(node.getAttribute){var href=node.getAttribute("data-href")||node.getAttribute("data-url");if(href)return{href:href,node:node}}}return null}var nativeOpen=window.open;window.open=function(url){if(parent!==window&&typeof url==="string"&&/^https?:\/\//.test(url)){if(navigator.userActivation&&navigator.userActivation.isActive)parent.postMessage({type:"ecto:usercontent-link-click",href:url},"*");return null}return nativeOpen?nativeOpen.apply(window,arguments):null};document.addEventListener("click",function(e){var target=e.target instanceof Element?e.target:null;if(!target)return;if(parent===window)return;var a=target.closest?target.closest("a[href]"):null;if(a&&a.href&&/^https?:\/\//.test(a.href)&&a.href.replace(/#.*$/,"")!==loc){if(isInlineMediaUrlClick(a,a.href))return;var productId=extractProductId(target)||extractProductId(a);if(productId){e.preventDefault();parent.postMessage({type:"ecto-artifact-link-click",productId:productId},"*");return}e.preventDefault();parent.postMessage({type:"ecto:usercontent-link-click",href:a.href},"*");return}var dataHref=findDataHref(target);if(dataHref&&/^https?:\/\//.test(dataHref.href)&&dataHref.href.replace(/#.*$/,"")!==loc){if(isInlineMediaUrlClick(dataHref.node,dataHref.href))return;e.preventDefault();parent.postMessage({type:"ecto:usercontent-link-click",href:dataHref.href},"*")}},true)})();</script><script>(function(){var FOCUS_TYPE="ecto:artifact-focus-request";var CLOSE_TYPE="ecto:artifact-close-request";function focusArtifactDocument(){var body=document.body;if(!body)return;try{window.focus();}catch(e){}if(!body.hasAttribute("tabindex"))body.setAttribute("tabindex","-1");try{body.focus({preventScroll:true});}catch(e){try{body.focus();}catch(e2){}}}window.addEventListener("message",function(event){if(event.source!==window.parent)return;var data=event.data;if(!data||typeof data!=="object"||data.type!==FOCUS_TYPE)return;if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",focusArtifactDocument,{once:true});return;}focusArtifactDocument();});window.addEventListener("keydown",function(event){if(event.key!=="Escape")return;window.setTimeout(function(){if(event.defaultPrevented)return;window.parent.postMessage({type:CLOSE_TYPE},"*");},0);});})();</script></body>
</html>
