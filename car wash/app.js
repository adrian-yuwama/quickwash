var BUSINESS = {
  name: "QuickWash",
  place: "KITWE · KALULUSHI ROAD",
  motto: "No dirty car is above us",
  address: "Kalulushi Road, Kitwe, Zambia",
  phone: "0771394171",
  email: "quickwash11@gmail.com",
  payNote: "Mobile Money (MTN, Airtel, Zamtel) and Cash",
  hours: {
    1: { name: "Monday",    open: 7, close: 19 },
    2: { name: "Tuesday",   open: 7, close: 19 },
    3: { name: "Wednesday", open: 7, close: 19 },
    4: { name: "Thursday",  open: 7, close: 19 },
    5: { name: "Friday",    open: 7, close: 19 },
    6: { name: "Saturday",  open: 7, close: 19 },
    0: { name: "Sunday",    open: 8, close: 16 }
  }
};

function $(id) { return document.getElementById(id); }
function pad(n) { return (n < 10 ? "0" : "") + n + ":00"; }

function showBusiness() {
  $("navName").innerText = "\uD83D\uDE97 " + BUSINESS.name;
  $("bName").innerText = BUSINESS.name;
  $("bPlace").innerText = BUSINESS.place;
  $("bMotto").innerText = "\u201C" + BUSINESS.motto + "\u201D";
  $("bAddress").innerText = BUSINESS.address;
  $("bMap").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(BUSINESS.address);
  $("bPhone").innerText = BUSINESS.phone;
  $("bPhone").href = "tel:" + BUSINESS.phone;
  $("navCall").href = "tel:" + BUSINESS.phone;
  $("navCall").innerText = "Call " + BUSINESS.phone;
  $("bEmail").innerText = BUSINESS.email;
  $("bEmail").href = "mailto:" + BUSINESS.email;
  $("bPay").innerText = BUSINESS.payNote;
  $("fName").innerText = BUSINESS.name;
  $("fLine").innerText = "\u00A9 " + new Date().getFullYear() + " \u00B7 " + BUSINESS.address + " \u00B7 " + BUSINESS.phone;

  var now = new Date();
  var today = now.getDay();
  var hourNow = now.getHours() + now.getMinutes() / 60;
  var html = "";
  for (var i = 1; i <= 7; i++) {
    var d = i % 7;
    var h = BUSINESS.hours[d];
    var text = pad(h.open) + " \u2013 " + pad(h.close);
    html += '<div class="h-row' + (d === today ? " today" : "") + '"><span>' + h.name + '</span><span>' + text + '</span></div>';
  }
  $("bHours").innerHTML = html;

  var t = BUSINESS.hours[today];
  var isOpen = hourNow >= t.open && hourNow < t.close;
  var b = $("navBadge");
  b.className = "badge " + (isOpen ? "open" : "closed");
  b.innerText = isOpen ? "\u25CF OPEN \u00B7 until " + pad(t.close) : "\u25CF CLOSED";
}

/* Water drops splashing on the heading */
(function () {
  var hero = document.querySelector(".hero");
  var cv = $("drops");
  var ctx = cv.getContext("2d");
  var dpr = window.devicePixelRatio || 1;
  var W = 0, H = 0, drops = [], parts = [], rings = [];

  function size() {
    W = hero.clientWidth;
    H = hero.clientHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    cv.style.width = W + "px";
    cv.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size();
  window.addEventListener("resize", size);

  function spawn() {
    var hr = hero.getBoundingClientRect();
    var hh = $("bName").getBoundingClientRect();
    drops.push({
      x: hh.left - hr.left + 10 + Math.random() * (hh.width - 20),
      y: -10,
      vy: 2 + Math.random() * 2,
      ty: hh.top - hr.top + hh.height * (0.2 + Math.random() * 0.6)
    });
  }

  function splash(x, y) {
    for (var i = 0; i < 9; i++) {
      var ang = -Math.PI * (0.12 + Math.random() * 0.76);
      var sp = 1.5 + Math.random() * 2.6;
      parts.push({ x: x, y: y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, a: 1, r: 1 + Math.random() * 1.8 });
    }
    rings.push({ x: x, y: y, r: 2, a: 0.85 });
  }

  function frame() {
    ctx.clearRect(0, 0, W, H);
    if (Math.random() < 0.22) spawn();
    for (var i = drops.length - 1; i >= 0; i--) {
      var d = drops[i];
      d.vy += 0.22;
      d.y += d.vy;
      ctx.fillStyle = "rgba(190,230,255,0.95)";
      ctx.beginPath();
      ctx.ellipse(d.x, d.y, 2.4, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      if (d.y >= d.ty) { splash(d.x, d.ty); drops.splice(i, 1); }
    }
    for (var j = parts.length - 1; j >= 0; j--) {
      var p = parts[j];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      p.a -= 0.03;
      if (p.a <= 0) { parts.splice(j, 1); continue; }
      ctx.fillStyle = "rgba(200,235,255," + p.a + ")";
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    for (var k = rings.length - 1; k >= 0; k--) {
      var r = rings[k];
      r.r += 0.9;
      r.a -= 0.03;
      if (r.a <= 0) { rings.splice(k, 1); continue; }
      ctx.strokeStyle = "rgba(200,235,255," + r.a + ")";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(r.x, r.y, r.r * 2, r.r * 0.7, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    requestAnimationFrame(frame);
  }

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) frame();
})();

/* Booking and queue logic */
var payMethod = "MTN Mobile Money";
var service = { name: "Basic wash", price: 50 };
var workers = ["Joseph", "Mwila", "Chanda"];
var BAYS = 3;
var DEMO_SPEED = 5000;
var durations = { "Basic wash": 20, "Full wash": 40, "Premium polish": 60 };
var firstSeen = {};

function duration(b) { return durations[b.service] || 20; }

function showBoards() {
  var all = loadBookings();
  var now = Date.now();
  var washing = [];
  all.forEach(function (b) {
    if (b.status === "washing") {
      if (!firstSeen[b.id]) { firstSeen[b.id] = now; }
      var elapsed = (now - firstSeen[b.id]) / DEMO_SPEED;
      washing.push({ plate: b.plate, mins: Math.max(1, Math.ceil(duration(b) - elapsed)) });
    }
  });
  washing.sort(function (a, b) { return a.mins - b.mins; });

  var bays = [];
  for (var i = 0; i < BAYS; i++) { bays.push(i < washing.length ? washing[i].mins : 0); }
  var waiting = [];
  all.forEach(function (b) {
    if (b.status === "waiting") {
      bays.sort(function (x, y) { return x - y; });
      waiting.push({ plate: b.plate, mins: bays[0] });
      bays[0] = bays[0] + duration(b);
    }
  });
  waiting.sort(function (a, b) { return a.mins - b.mins; });
  bays.sort(function (x, y) { return x - y; });

  var w = "";
  washing.forEach(function (c) {
    w += '<div class="row washing"><span>' + c.plate + '</span><b>' + c.mins + ' min left</b></div>';
  });
  if (!washing.length) { w = '<p class="empty">No car in the bays right now.</p>'; }
  $("washing").innerHTML = w;

  var q = "";
  waiting.forEach(function (c, i) {
    q += '<div class="row"><span>' + (i + 1) + '. ' + c.plate + '</span><b>' + (c.mins === 0 ? "Next" : c.mins + " min") + '</b></div>';
  });
  if (!waiting.length) { q = '<p class="empty">No cars waiting. Come now!</p>'; }
  $("queue").innerHTML = q;

  $("sQueue").innerText = waiting.length;
  $("sWait").innerText = bays[0];
  $("sBays").innerText = washing.length + "/" + BAYS;
}

function pickService(el) {
  var all = document.getElementsByClassName("svc");
  for (var i = 0; i < all.length; i++) { all[i].classList.remove("selected"); }
  el.classList.add("selected");
  service = { name: el.getAttribute("data-name"), price: Number(el.getAttribute("data-price")) };
  $("sumText").innerText = service.name;
  $("sumPrice").innerText = "K" + service.price;
}

function choosePay(button) {
  var all = document.getElementsByClassName("pay");
  for (var i = 0; i < all.length; i++) { all[i].classList.remove("selected"); }
  button.classList.add("selected");
  payMethod = button.innerText;
}

var busyPaying = false;
function book() {
  if (busyPaying) return;
  var plate = $("plate").value.trim().toUpperCase();
  var phone = $("phone").value.replace(/\D/g, "");
  var msg = $("message");
  if (plate.length < 4) { msg.innerText = "Please enter your number plate."; return; }
  if (phone.length < 9) { msg.innerText = "Please enter your mobile money number."; return; }
  busyPaying = true;
  msg.innerText = "\uD83D\uDCF1 Check your phone and approve K" + service.price + " on " + payMethod + "...";
  setTimeout(function () {
    var all = loadBookings();
    all.push({
      id: Date.now(), plate: plate, service: service.name, price: service.price,
      method: payMethod, status: "waiting", worker: workers[all.length % 3], paid: true
    });
    saveBookings(all);
    msg.innerText = "\u2705 Booked and paid! Your spot is in the queue.";
    $("plate").value = "";
    $("phone").value = "";
    busyPaying = false;
    showBoards();
  }, 2000);
}

window.addEventListener("storage", showBoards);
setInterval(showBoards, 1000);
setInterval(showBusiness, 60000);
showBusiness();
showBoards();