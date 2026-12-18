/* Shared by every page. Parts that belong to other pages are skipped safely. */
(function(){
  var orig = document.getElementById.bind(document);
  document.getElementById = function(id){ return orig(id) || document.createElement("div"); };
})();
function toContact(svc, msg){ location.href = "contact.html?svc=" + encodeURIComponent(svc || "") + "&msg=" + encodeURIComponent(msg || ""); }
/* ===== EDIT THESE: your real contact details ===== */
var CONTACT = {
  email: "info@jalaramdigital.com",
  whatsapp: "918401120155",        // country code + number, no + or spaces
  tel: "+918401120155",
  phoneDisplay: "+91 84011 20155"
};

/* hero picker */
var SERVICES = {
  "Website": { title: "A website that earns its keep", text: "A fast, clear site that tells visitors what you do and makes contacting you easy.", points: ["Designed for phones first", "Contact, booking or checkout built in", "SEO basics set up from day one"], pick: "Website or web app" },
  "AI chatbot": { title: "A chatbot that knows your business", text: "Answers common questions on your site or WhatsApp and passes real enquiries to you.", points: ["Trained on your products and policies", "Works day and night", "Hands over to a human when needed"], pick: "AI chatbot or automation" },
  "SEO": { title: "More of the right people finding you", text: "We fix what holds your site back and build what helps it rank.", points: ["Full audit of your current site", "Keywords, content and local listings", "Monthly report in plain language"], pick: "SEO and Google visibility" },
  "Automation": { title: "Less repetitive work", text: "We connect your tools so routine tasks run on their own.", points: ["Enquiries sorted and answered faster", "Invoices and reports generated for you", "Fewer manual mistakes"], pick: "AI chatbot or automation" },
  "App or software": { title: "Software built around you", text: "Custom apps for billing, orders, bookings or anything unique to your business.", points: ["Android, iOS or web", "Integrates with tools you use", "Support after launch"], pick: "Mobile app or software" }
};
var chips = document.getElementById("chips"), result = document.getElementById("result");
function show(key){
  var s = SERVICES[key];
  Array.prototype.forEach.call(chips.children, function(b){ b.setAttribute("aria-pressed", b.textContent === key ? "true" : "false"); });
  result.innerHTML = "<h3>" + s.title + "</h3><p>" + s.text + "</p><ul>" + s.points.map(function(p){return "<li>" + p + "</li>";}).join("") + "</ul><a class='btn btn-primary' href='contact.html?svc=" + encodeURIComponent(s.pick) + "'>Ask about this</a>";
}
Object.keys(SERVICES).forEach(function(k){
  var b = document.createElement("button");
  b.type = "button"; b.className = "chip"; b.textContent = k;
  b.addEventListener("click", function(){ show(k); });
  chips.appendChild(b);
});
show("Website");
result.addEventListener("click", function(e){
  var a = e.target.closest("a[data-pick]");
  if(a){ var _svc = a.getAttribute("data-pick"); }
});

/* chatbot demo */
var QA = [
  ["What are your opening hours?", "We're open 9 am to 8 pm, Monday to Saturday. Would you like me to book you a table?"],
  ["Do you deliver?", "Yes, we deliver within 5 km. Orders over ₹500 get free delivery."],
  ["Can I talk to a person?", "Of course. I've passed your details to the owner, who will call you shortly."]
];
var log = document.getElementById("chatLog"), qbox = document.getElementById("chatQ");
function bubble(text, cls){
  var d = document.createElement("div"); d.className = "bub " + cls; d.textContent = text; log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
}
bubble("Hi! I'm the assistant for Green Leaf Café. Ask me anything.", "bot");
QA.forEach(function(qa){
  var b = document.createElement("button"); b.type = "button"; b.textContent = qa[0];
  b.addEventListener("click", function(){
    bubble(qa[0], "me");
    var t = bubble("", "bot"); t.innerHTML = "<span class='dots'><b></b><b></b><b></b></span>"; log.scrollTop = log.scrollHeight;
    setTimeout(function(){ t.textContent = qa[1]; log.scrollTop = log.scrollHeight; }, 900);
  });
  qbox.appendChild(b);
});

/* SEO plant */
var boxes = document.querySelectorAll("#checks input"), score = document.getElementById("score");
var leavesG = document.getElementById("leaves"), stem = document.getElementById("stem"), bloom = document.getElementById("bloom");
var NS = "http://www.w3.org/2000/svg", leafEls = [];
for(var i = 0; i < 6; i++){
  var y = 240 - i * 36, left = i % 2 === 1;
  var g = document.createElementNS(NS, "g");
  g.setAttribute("transform", "translate(75 " + y + ")" + (left ? " scale(-1 1)" : ""));
  var p = document.createElementNS(NS, "path");
  p.setAttribute("d", "M0 0 C 12 -26, 44 -30, 60 -16 C 50 8, 20 18, 0 0Z");
  p.setAttribute("fill", i % 2 ? "var(--leaf)" : "var(--lime)");
  p.setAttribute("stroke", "var(--ink)"); p.setAttribute("stroke-width", "2.5"); p.setAttribute("stroke-linejoin", "round");
  p.setAttribute("class", "lf");
  g.appendChild(p); leavesG.appendChild(g); leafEls.push(p);
}
function update(){
  var n = 0, top = -1;
  Array.prototype.forEach.call(boxes, function(b, i){
    leafEls[i].classList.toggle("on", b.checked);
    if(b.checked){ n++; top = i; }
  });
  var h = 24 + (top + 1) * 36;
  stem.style.strokeDashoffset = String(230 - Math.min(h, 230));
  bloom.classList.toggle("on", n === boxes.length);
  if(n === 0) score.innerHTML = "Tick what your site already has.<small>We'll show you what's missing.</small>";
  else if(n === boxes.length) score.innerHTML = "In full bloom!<small>We can help you keep it that way.</small>";
  else score.innerHTML = n + " of " + boxes.length + " in place.<small>" + (boxes.length - n) + " to go. We can help with those.</small>";
}
Array.prototype.forEach.call(boxes, function(b){ b.addEventListener("change", update); });
update();

/* contact */
document.getElementById("mailLink").textContent = CONTACT.email;
document.getElementById("mailLink").href = "mailto:" + CONTACT.email;
document.getElementById("waLink").textContent = CONTACT.phoneDisplay;
document.getElementById("waLink").href = "https://wa.me/" + CONTACT.whatsapp;
document.getElementById("waLink").target = "_blank";
document.getElementById("callLink").href = "tel:" + CONTACT.tel;
document.getElementById("callLink").textContent = CONTACT.phoneDisplay;
document.getElementById("callBtn").href = "tel:" + CONTACT.tel;
document.getElementById("fCall").href = "tel:" + CONTACT.tel;
document.getElementById("fCall").textContent = "Call " + CONTACT.phoneDisplay;
document.getElementById("yr").textContent = new Date().getFullYear();

/* ===== EDIT THESE: social links (leave empty to hide) ===== */
var SOCIAL = { Instagram: "", LinkedIn: "", Facebook: "", YouTube: "" };
var socialBox = document.getElementById("social");
Object.keys(SOCIAL).forEach(function(k){
  if(SOCIAL[k]){ var a = document.createElement("a"); a.href = SOCIAL[k]; a.textContent = k; a.target = "_blank"; a.rel = "noopener"; socialBox.appendChild(a); }
});

/* footer + floating WhatsApp */
var WA_TEXT = encodeURIComponent("Hi! I'd like to know more about your services.");
document.getElementById("waFloat").href = "https://wa.me/" + CONTACT.whatsapp + "?text=" + WA_TEXT;
document.getElementById("fWa").href = "https://wa.me/" + CONTACT.whatsapp;
document.getElementById("fWa").textContent = CONTACT.phoneDisplay;
document.getElementById("fMail").href = "mailto:" + CONTACT.email;
document.getElementById("fMail").textContent = CONTACT.email;

/* back to top */
var toTop = document.getElementById("toTop");
toTop.addEventListener("click", function(){ window.scrollTo({ top: 0, behavior: "smooth" }); });
window.addEventListener("scroll", function(){ toTop.classList.toggle("show", window.scrollY > 700); }, { passive: true });

/* menu and current page */
var mainNav = document.getElementById("mainNav"), menuBtn = document.getElementById("menuBtn");
var curPage = document.body.getAttribute("data-page");
var curFile = curPage === "home" ? "index.html" : curPage + ".html";
Array.prototype.forEach.call(document.querySelectorAll("nav a"), function(a){
  var on = a.getAttribute("href") === curFile;
  a.classList.toggle("active", on);
  if(on) a.setAttribute("aria-current", "page");
});
menuBtn.addEventListener("click", function(){
  var open = mainNav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  menuBtn.textContent = open ? "✕" : "☰";
});
Array.prototype.forEach.call(document.querySelectorAll(".js-call"), function(a){ a.href = "tel:" + CONTACT.tel; });

/* ===== EDIT THESE: your prices (placeholder numbers, in rupees) ===== */
var PRICING = {
  website: { label: "Business website", ranges: [[8000,15000],[15000,30000],[30000,60000]], hints: ["Up to 5 pages","6 to 12 pages","13+ pages or custom features"] },
  store:   { label: "Online store", ranges: [[25000,45000],[45000,90000],[90000,200000]], hints: ["Up to 25 products","Up to 100 products","100+ products or custom features"] },
  ai:      { label: "AI chatbot or automation", ranges: [[12000,25000],[25000,60000],[60000,150000]], hints: ["One simple chatbot","Chatbot plus integrations","Multi-channel or advanced automation"] },
  seo:     { label: "SEO", monthly: true, ranges: [[8000,12000],[12000,25000],[25000,50000]], hints: ["Local business","City or regional competition","National or highly competitive"] },
  app:     { label: "Mobile app", ranges: [[60000,120000],[120000,300000],[300000,700000]], hints: ["Simple app, one platform","Android and iOS, standard features","Complex app with custom backend"] }
};
var EXTRAS = [
  { id: "logo", label: "Logo and branding", range: [3000,8000] },
  { id: "content", label: "Content writing", range: [4000,12000] },
  { id: "gbp", label: "Google Business Profile setup", range: [2000,4000] }
];
var SIZE_NAMES = ["Small", "Medium", "Large"];
var calc = { svc: "website", size: 1, extras: {} };
var cSvc = document.getElementById("calcSvc"), cSize = document.getElementById("calcSize"), cEx = document.getElementById("calcExtras"), cOut = document.getElementById("calcOut"), cHint = document.getElementById("calcHint");
function inr(n){ return "₹" + n.toLocaleString("en-IN"); }
function mkChip(text, group, onclick){ var b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.textContent = text; b.addEventListener("click", onclick); group.appendChild(b); return b; }
var svcBtns = Object.keys(PRICING).map(function(k){ return mkChip(PRICING[k].label, cSvc, function(){ calc.svc = k; renderCalc(); }); });
var sizeBtns = SIZE_NAMES.map(function(n, i){ return mkChip(n, cSize, function(){ calc.size = i; renderCalc(); }); });
EXTRAS.forEach(function(x){
  var l = document.createElement("label"), i = document.createElement("input");
  i.type = "checkbox"; i.addEventListener("change", function(){ calc.extras[x.id] = i.checked; renderCalc(); });
  l.appendChild(i); l.appendChild(document.createTextNode(" " + x.label)); cEx.appendChild(l);
});
function calcSummary(){
  var P = PRICING[calc.svc], r = P.ranges[calc.size], lo = r[0], hi = r[1], exLo = 0, exHi = 0, names = [];
  EXTRAS.forEach(function(x){ if(calc.extras[x.id]){ exLo += x.range[0]; exHi += x.range[1]; names.push(x.label); } });
  var main, extraLine = "";
  if(P.monthly){
    main = inr(lo) + " to " + inr(hi) + " per month";
    if(names.length) extraLine = "Plus one-time setup for extras: " + inr(exLo) + " to " + inr(exHi);
  } else {
    main = inr(lo + exLo) + " to " + inr(hi + exHi);
    if(names.length) extraLine = "Includes extras: " + names.join(", ");
  }
  return { P: P, main: main, extraLine: extraLine, names: names };
}
function renderCalc(){
  Object.keys(PRICING).forEach(function(k, i){ svcBtns[i].setAttribute("aria-pressed", k === calc.svc ? "true" : "false"); });
  sizeBtns.forEach(function(b, i){ b.setAttribute("aria-pressed", i === calc.size ? "true" : "false"); });
  var s = calcSummary();
  cHint.textContent = SIZE_NAMES[calc.size] + ": " + s.P.hints[calc.size];
  cOut.innerHTML = "<div class='est-label'>Estimated cost</div><div class='est-big'>" + s.main + "</div><p class='est-line'>" + s.P.label + " · " + SIZE_NAMES[calc.size].toLowerCase() + " (" + s.P.hints[calc.size].toLowerCase() + ")</p>" + (s.extraLine ? "<p class='est-line'>" + s.extraLine + "</p>" : "") + "<p class='est-note'>A rough guide only. Your exact price depends on your needs, and we'll confirm it before any work starts.</p><button class='btn btn-primary' type='button' id='calcQuote'>Get my exact quote</button>";
}
cOut.addEventListener("click", function(e){
  if(!e.target.closest("#calcQuote")) return;
  var s = calcSummary();
  var map = { website: "Website or web app", store: "Website or web app", ai: "AI chatbot or automation", seo: "SEO and Google visibility", app: "Mobile app or software" };
  var _svc = map[calc.svc];
  var _msg = "I'd like a quote for: " + s.P.label + " (" + SIZE_NAMES[calc.size].toLowerCase() + ": " + s.P.hints[calc.size] + ")." + (s.names.length ? " Extras: " + s.names.join(", ") + "." : "") + " Estimated range I saw: " + s.main + ".";
  toContact(_svc, _msg);
});
renderCalc();

/* sample projects */
function prod(x,y,c){
  return "<rect class='fb k' x='"+x+"' y='"+y+"' width='134' height='62' rx='8'/><rect class='fo' x='"+(x+10)+"' y='"+(y+10)+"' width='50' height='42' rx='6'/><circle class='"+c+"' cx='"+(x+35)+"' cy='"+(y+31)+"' r='13'/><rect class='fi' x='"+(x+70)+"' y='"+(y+14)+"' width='48' height='7' rx='3'/><rect class='fm' x='"+(x+70)+"' y='"+(y+27)+"' width='36' height='5' rx='2'/><rect class='fl k' x='"+(x+70)+"' y='"+(y+38)+"' width='44' height='14' rx='7'/>";
}
function gymRow(y){
  return "<circle class='fg' cx='166' cy='"+(y+11)+"' r='11'/><rect class='fi' x='186' y='"+(y+3)+"' width='70' height='7' rx='3'/><rect class='fm' x='186' y='"+(y+15)+"' width='50' height='5' rx='2'/><rect class='fl k' x='264' y='"+(y+3)+"' width='34' height='16' rx='8'/>";
}
var cal = "";
for(var r = 0; r < 5; r++){ for(var c = 0; c < 7; c++){ var n = r * 7 + c; var cls = n === 16 ? "fl k" : (n === 9 || n === 23 ? "fo" : "fb"); cal += "<rect class='" + cls + "' x='" + (26 + c * 22) + "' y='" + (50 + r * 22) + "' width='16' height='16' rx='4'/>"; } }
var BARS = "";
[[208,40,"fl"],[228,70,"fg"],[248,52,"fl"],[268,100,"fg"]].forEach(function(b){ BARS += "<rect class='" + b[2] + " k' x='" + b[0] + "' y='" + (150 - b[1]) + "' width='16' height='" + b[1] + "' rx='3'/>"; });
function svg(label, inner){ return "<svg viewBox='0 0 320 200' role='img' aria-label='" + label + "'>" + inner + "</svg>"; }
var ART = {
  restaurant: svg("Restaurant website preview", "<rect class='fs k' x='10' y='10' width='300' height='180' rx='12'/><circle class='fl' cx='26' cy='24' r='4'/><circle class='fg' cx='40' cy='24' r='4'/><circle class='fm' cx='54' cy='24' r='4'/><rect class='fi' x='26' y='44' width='130' height='12' rx='4'/><rect class='fm' x='26' y='64' width='104' height='6' rx='3'/><rect class='fm' x='26' y='76' width='84' height='6' rx='3'/><rect class='fl k' x='26' y='92' width='84' height='22' rx='11'/><text class='tx' x='38' y='107'>Book a table</text><circle class='fl k' cx='238' cy='80' r='42'/><circle class='fs' cx='238' cy='80' r='30'/><circle class='fg' cx='238' cy='80' r='13'/><rect class='fb k' x='26' y='134' width='80' height='44' rx='8'/><rect class='fb k' x='120' y='134' width='80' height='44' rx='8'/><rect class='fb k' x='214' y='134' width='80' height='44' rx='8'/><circle class='fl' cx='44' cy='150' r='7'/><circle class='fg' cx='138' cy='150' r='7'/><circle class='fl' cx='232' cy='150' r='7'/><rect class='fm' x='34' y='164' width='50' height='5' rx='2'/><rect class='fm' x='128' y='164' width='50' height='5' rx='2'/><rect class='fm' x='222' y='164' width='50' height='5' rx='2'/>"),
  billing: svg("Billing software preview", "<rect class='fs k' x='30' y='12' width='150' height='176' rx='8'/><rect class='fi' x='44' y='26' width='56' height='10' rx='3'/><rect class='fm' x='44' y='44' width='80' height='5' rx='2'/><rect class='fo' x='44' y='60' width='122' height='16' rx='3'/><rect class='fm' x='50' y='65' width='60' height='6' rx='3'/><rect class='fm' x='44' y='88' width='70' height='6' rx='3'/><rect class='fm' x='138' y='88' width='28' height='6' rx='3'/><rect class='fm' x='44' y='104' width='70' height='6' rx='3'/><rect class='fm' x='138' y='104' width='28' height='6' rx='3'/><rect class='fm' x='44' y='120' width='70' height='6' rx='3'/><rect class='fm' x='138' y='120' width='28' height='6' rx='3'/><rect class='fl k' x='44' y='146' width='122' height='28' rx='6'/><text class='tx' x='54' y='164'>Total  ₹12,450</text><rect class='fb k' x='196' y='12' width='94' height='176' rx='8'/><rect class='fi' x='208' y='28' width='50' height='8' rx='3'/>" + BARS + "<rect class='fm' x='206' y='152' width='78' height='2'/>"),
  ecom: svg("E-commerce store preview", "<rect class='fs k' x='10' y='10' width='300' height='180' rx='12'/><rect class='fo' x='11' y='11' width='298' height='28' rx='11'/><rect class='fb' x='26' y='19' width='150' height='12' rx='6'/><circle class='fl k' cx='284' cy='25' r='10'/><text class='tx' x='284' y='29' text-anchor='middle'>3</text>" + prod(22,48,'fl') + prod(164,48,'fg') + prod(22,118,'fg') + prod(164,118,'fl')),
  gym: svg("Gym software preview", "<rect class='fs k' x='10' y='10' width='300' height='180' rx='12'/><circle class='ring' cx='80' cy='92' r='38' style='stroke:var(--line)'/><circle class='ring' cx='80' cy='92' r='38' style='stroke:var(--lime)' stroke-dasharray='205 240' stroke-linecap='round' transform='rotate(-90 80 92)'/><text class='tx' x='80' y='98' text-anchor='middle' style='font-size:18px'>86%</text><text class='tx' x='80' y='150' text-anchor='middle' style='font-size:10px'>Attendance</text><rect class='fm' x='128' y='24' width='2' height='152'/>" + gymRow(30) + gymRow(66) + gymRow(102) + gymRow(138)),
  clinic: svg("Clinic appointment app preview", "<rect class='fs k' x='10' y='10' width='300' height='180' rx='12'/><rect class='fi' x='26' y='24' width='70' height='9' rx='3'/><rect class='fg' x='270' y='22' width='18' height='6' rx='2'/><rect class='fg' x='276' y='16' width='6' height='18' rx='2'/>" + cal + "<rect class='fb k' x='196' y='50' width='96' height='28' rx='8'/><rect class='fl k' x='196' y='88' width='96' height='28' rx='8'/><rect class='fb k' x='196' y='126' width='96' height='28' rx='8'/><rect class='fi' x='208' y='60' width='40' height='7' rx='3'/><rect class='fi' x='208' y='98' width='40' height='7' rx='3'/><rect class='fi' x='208' y='136' width='40' height='7' rx='3'/>"),
  bot: svg("AI chatbot preview", "<circle class='fl k' cx='56' cy='72' r='26'/><text class='tx' x='56' y='78' text-anchor='middle' style='font-size:16px'>AI</text><rect class='fs k' x='100' y='8' width='120' height='184' rx='18'/><rect class='fm' x='145' y='16' width='30' height='5' rx='2.5'/><rect class='fl' x='102' y='28' width='116' height='22'/><rect class='fo' x='110' y='60' width='74' height='24' rx='10'/><rect class='fi' x='140' y='92' width='70' height='22' rx='10'/><rect class='fo' x='110' y='122' width='92' height='28' rx='10'/><rect class='fb k' x='110' y='162' width='100' height='20' rx='10'/><rect class='fl k' x='238' y='130' width='60' height='26' rx='13'/><text class='tx' x='268' y='147' text-anchor='middle'>24/7</text>")
};
var PROJECTS = [
  { id: "restaurant", type: "Websites", svc: "Website or web app", title: "Restaurant website with table booking", blurb: "A mouth-watering site with an online menu, photo gallery and table booking by form or WhatsApp.", features: ["Online menu with photos and prices", "Table booking requests sent straight to WhatsApp", "Google Maps, opening hours and reviews", "Fast on phones and easy for you to update", "Online ordering can be added"], good: "Restaurants, cafes, bakeries and cloud kitchens" },
  { id: "billing", type: "Software", svc: "Mobile app or software", title: "Billing and GST invoice software", blurb: "Make invoices in seconds, track stock and see your daily sales in one simple tool.", features: ["GST-ready invoices you can print or share", "Customers, products and stock in one place", "Payment reminders by WhatsApp", "Daily sales and profit reports", "Works on phone and computer"], good: "Shops, wholesalers and service businesses" },
  { id: "ecom", type: "Websites", svc: "Website or web app", title: "E-commerce store", blurb: "An online shop with a product catalogue, cart, secure payments and simple order management.", features: ["Product catalogue with search and filters", "Cart and online payments (UPI and cards)", "Order tracking and WhatsApp updates", "Easy admin to add products and offers", "SEO-ready product pages"], good: "Retailers, brands and home businesses selling online" },
  { id: "gym", type: "Software", svc: "Mobile app or software", title: "Gym management software", blurb: "Manage members, attendance and fees, and know exactly how your gym is doing.", features: ["Member profiles and membership plans", "Attendance by QR code or mobile number", "Fee due reminders by message", "Trainer and class schedules", "Monthly income and growth reports"], good: "Gyms, yoga studios and fitness clubs" },
  { id: "clinic", type: "Software", svc: "Mobile app or software", title: "Clinic appointment app", blurb: "Let patients book a slot online while your staff sees the day at a glance.", features: ["Online slot booking, day and night", "Reminders that reduce missed visits", "Patient history and visit notes", "Simple dashboard for doctor and staff"], good: "Clinics, dentists, salons and coaching classes" },
  { id: "bot", type: "AI", svc: "AI chatbot or automation", title: "AI chatbot for shops", blurb: "A chatbot that answers customer questions on your website and WhatsApp, around the clock.", features: ["Answers product, price and delivery questions", "Works on your website and WhatsApp", "Collects customer details as leads", "Hands over to you when a person is needed"], good: "Retail, services, institutes and online sellers" }
];
var projGrid = document.getElementById("projGrid"), projFilter = document.getElementById("projFilter"), dlg = document.getElementById("projDlg");
var curFilter = "All";
function renderProj(){
  Array.prototype.forEach.call(projFilter.children, function(b){ b.setAttribute("aria-pressed", b.textContent === curFilter ? "true" : "false"); });
  projGrid.innerHTML = PROJECTS.filter(function(p){ return curFilter === "All" || p.type === curFilter; }).map(function(p){
    return "<button type='button' class='proj' data-id='" + p.id + "'><div class='proj-art'>" + ART[p.id] + "</div><div class='proj-body'><span class='badge'>Sample · " + p.type + "</span><h3>" + p.title + "</h3><p>" + p.blurb + "</p><span class='more'>See what's included →</span></div></button>";
  }).join("");
}
["All", "Websites", "Software", "AI"].forEach(function(f){ mkChip(f, projFilter, function(){ curFilter = f; renderProj(); }); });
renderProj();
function findProj(id){ return PROJECTS.filter(function(p){ return p.id === id; })[0]; }
projGrid.addEventListener("click", function(e){
  var b = e.target.closest(".proj"); if(!b) return;
  var p = findProj(b.getAttribute("data-id"));
  dlg.innerHTML = "<div class='dlg-in'><div class='dlg-art'>" + ART[p.id] + "</div><div class='dlg-main'><button type='button' class='dlg-x' data-close aria-label='Close'>✕</button><span class='badge'>Sample project</span><h3 id='dlgTitle'>" + p.title + "</h3><p>" + p.blurb + "</p><ul>" + p.features.map(function(f){ return "<li>" + f + "</li>"; }).join("") + "</ul><p class='dlg-good'><strong>Good for:</strong> " + p.good + "</p><div class='dlg-acts'><button type='button' class='btn btn-primary' data-want='" + p.id + "'>I want something like this</button><button type='button' class='btn btn-ghost' data-close>Close</button></div></div></div>";
  if(dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
});
function closeDlg(){ if(dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
dlg.addEventListener("click", function(e){
  if(e.target === dlg || e.target.closest("[data-close]")){ closeDlg(); return; }
  var w = e.target.closest("[data-want]");
  if(w){
    var p = findProj(w.getAttribute("data-want"));
    var _svc = p.svc;
    var _msg = "I'm interested in a project like: " + p.title + ". Here is what I need: ";
    closeDlg();
    toContact(_svc, _msg);
  }
});

/* ===== EDIT THESE: your plans (placeholder prices, in rupees) ===== */
var PACKAGES = [
  { name: "Starter", price: 8000, blurb: "A clean website to get your business online.", features: ["Up to 5 pages", "Mobile-friendly design", "Contact form and WhatsApp button", "Basic SEO setup", "1 month of support"] },
  { name: "Business", price: 15000, popular: true, blurb: "A fuller site that is built to be found on Google.", features: ["Up to 12 pages", "Everything in Starter", "Google Business Profile setup", "Speed and security setup", "3 months of support"] },
  { name: "Growth", price: 30000, blurb: "For businesses ready to sell and automate online.", features: ["Online store or custom features", "Everything in Business", "AI chatbot for your customers", "Monthly SEO plan available", "Priority support"] }
];
var plansEl = document.getElementById("plans");
plansEl.innerHTML = PACKAGES.map(function(k, i){
  return "<article class='plan" + (k.popular ? " pop" : "") + "'>" + (k.popular ? "<span class='pop-tag'>Most popular</span>" : "") +
    "<h3>" + k.name + "</h3><p class='blurb'>" + k.blurb + "</p><div class='price'><small>Starting from</small>" + inr(k.price) + "</div><ul>" +
    k.features.map(function(f){ return "<li>" + f + "</li>"; }).join("") + "</ul><button type='button' class='btn btn-primary' data-plan='" + i + "'>Choose " + k.name + "</button></article>";
}).join("");
plansEl.addEventListener("click", function(e){
  var b = e.target.closest("[data-plan]"); if(!b) return;
  var k = PACKAGES[+b.getAttribute("data-plan")];
  var _svc = "Website or web app";
  var _msg = "I'm interested in the " + k.name + " plan (" + k.blurb.toLowerCase().replace(/\.$/, "") + "). Here is what I need: ";
  toContact(_svc, _msg);
});
document.getElementById("aboutWa").href = "https://wa.me/" + CONTACT.whatsapp + "?text=" + WA_TEXT;

function buildMessage(){
  var name = document.getElementById("name").value.trim();
  var err = document.getElementById("err");
  if(!name){ err.textContent = "Please enter your name so we know who to reply to."; document.getElementById("name").focus(); return null; }
  err.textContent = "";
  return "Hello Jalaram Digital Solutions,\n\nName: " + name +
    "\nBusiness: " + (document.getElementById("biz").value.trim() || "-") +
    "\nInterested in: " + document.getElementById("svc").value +
    "\n\n" + (document.getElementById("msg").value.trim() || "I would like to know more.");
}
document.getElementById("sendWa").addEventListener("click", function(){
  var m = buildMessage(); if(m) window.open("https://wa.me/" + CONTACT.whatsapp + "?text=" + encodeURIComponent(m), "_blank", "noopener");
});
document.getElementById("sendMail").addEventListener("click", function(){
  var m = buildMessage(); if(m) window.location.href = "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent("Enquiry: " + document.getElementById("svc").value) + "&body=" + encodeURIComponent(m);
});

/* pre-fill the contact form when arriving from a button on another page */
(function(){
  var q = new URLSearchParams(location.search), sv = q.get("svc"), m = q.get("msg");
  var sel = document.getElementById("svc"), msg = document.getElementById("msg");
  if(sv && sel.options){ for(var i = 0; i < sel.options.length; i++){ if(sel.options[i].text === sv){ sel.selectedIndex = i; } } }
  if(m && "value" in msg) msg.value = m;
})();
