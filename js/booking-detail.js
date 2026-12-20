/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* WorkNest booking detail page.
   Resolves ?ref= against the bookings saved in localStorage by the website and
   app flows (worknest_bookings), gated by the demo session (worknest_user). */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var fmt = function (n) { return "₹" + Math.round(n).toLocaleString("en-IN"); };

  var toastEl = $("#toast"), toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 3400);
  }
  $$("[data-toast]").forEach(function (el) {
    el.addEventListener("click", function (e) { e.preventDefault(); toast(el.dataset.toast); });
  });

  function getStored(key, fallback) {
    try { var v = JSON.parse(localStorage.getItem(key) || "null"); return v == null ? fallback : v; } catch (e) { return fallback; }
  }

  /* Header auth state: Login becomes the member avatar/name once logged in. */
  function renderAuthState() {
    var btn = $("[data-auth-btn]");
    if (!btn) return;
    var user = getStored("worknest_user", null);
    if (user && user.name) {
      btn.innerHTML = '<span class="auth-avatar" aria-hidden="true">' + user.name.trim().charAt(0).toUpperCase() + "</span>" + user.name.split(" ")[0];
    } else {
      btn.textContent = "Login";
    }
    if (!btn.dataset.authBound) {
      btn.dataset.authBound = "1";
      btn.addEventListener("click", function () { location.href = "auth.html?next=profile.html"; });
    }
  }
  renderAuthState();

  var header = $("#siteHeader");
  addEventListener("scroll", function () { header.classList.toggle("scrolled", scrollY > 10); }, { passive: true });
  var menuBtn = $("#menuBtn"), mobileMenu = $("#mobileMenu");
  menuBtn.addEventListener("click", function () {
    var open = mobileMenu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  $$("a", mobileMenu).forEach(function (a) { a.addEventListener("click", function () { mobileMenu.classList.remove("open"); }); });

  /* Footer subscribe form */
  var subscribeForm = $("#subscribeForm");
  if (subscribeForm) {
    subscribeForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = $("#subscribeEmail");
      var value = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        toast("Please enter a valid email address.");
        input.focus();
        return;
      }
      toast("Subscribed with " + value + ". Welcome to WorkNest updates.");
      input.value = "";
    });
  }

  /* Callback modal */
  var callbackModal = $("#callbackModal");
  function closeCallback() { callbackModal.hidden = true; document.body.style.overflow = ""; }
  $$("[data-open-callback]").forEach(function (b) {
    b.addEventListener("click", function () {
      mobileMenu.classList.remove("open");
      $("#callbackFormWrap").hidden = false;
      $("#callbackSuccess").hidden = true;
      callbackModal.hidden = false;
      document.body.style.overflow = "hidden";
      setTimeout(function () { $("#cbName").focus(); }, 60);
    });
  });
  callbackModal.addEventListener("click", function (e) { if (e.target === callbackModal) closeCallback(); });
  $$("[data-close]", callbackModal).forEach(function (b) { b.addEventListener("click", closeCallback); });
  addEventListener("keydown", function (e) { if (e.key === "Escape" && !callbackModal.hidden) closeCallback(); });
  $("#callbackForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("#cbName").value.trim();
    var phone = $("#cbPhone").value.replace(/\D/g, "");
    var err = $("#cbError");
    if (name.length < 2) { err.textContent = "Please tell us your name."; $("#cbName").focus(); return; }
    if (phone.length < 10) { err.textContent = "Please enter a valid 10-digit phone number."; $("#cbPhone").focus(); return; }
    err.textContent = "";
    $("#callbackFormWrap").hidden = true;
    $("#callbackSuccess").hidden = false;
    $("#callbackSuccessText").textContent = "Thanks, " + name.split(" ")[0] + ". We will call " + phone.slice(-10) + " within 30 minutes about " + $("#cbInterest").value.toLowerCase() + "s.";
  });

  /* ---------- Resolve and render the booking ---------- */
  var user = getStored("worknest_user", null);
  var bookings = getStored("worknest_bookings", []);
  if (!Array.isArray(bookings)) bookings = [];
  var ref = new URLSearchParams(location.search).get("ref") || "";
  var booking = ref ? bookings.find(function (b) { return b.ref === ref; }) || null : (bookings[0] || null);

  var guestEl = $("#bdGuest"), notFoundEl = $("#bdNotFound"), mainEl = $("#bdMain");
  if (!user) {
    guestEl.hidden = false;
  } else if (!booking) {
    notFoundEl.hidden = false;
  } else {
    mainEl.hidden = false;
    document.title = "Booking " + booking.ref + " | WorkNest";
    var bookedOn = booking.bookedAt ? new Date(booking.bookedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";
    $("#bdSub").textContent = "Booking ref " + booking.ref + (bookedOn ? " · Booked on " + bookedOn : "") + " · Tour on " + booking.dateText + " at " + booking.time;
    $("#bdSpace").textContent = booking.type + ", " + booking.variant;
    $("#bdProperty").textContent = booking.spaceName;
    $("#bdPass").textContent = booking.pass;
    $("#bdDate").textContent = booking.dateText;
    $("#bdTime").textContent = booking.time;
    $("#bdDuration").textContent = booking.duration;

    var addons = booking.addons || [];
    $("#bdAddonsList").innerHTML = addons.length
      ? addons.map(function (a) { return "<li><span>" + a.name + "</span><strong>" + fmt(a.price) + "/mo</strong></li>"; }).join("")
      : '<li><span>No addons selected</span><strong>₹0</strong></li>';

    var amountsHtml = "";
    var note = "";
    if (booking.breakdown) {
      amountsHtml =
        '<div class="bd-amount-row"><span>Workspace amount</span><strong>' + fmt(booking.breakdown.amount) + "</strong></div>" +
        '<div class="bd-amount-row"><span>Addons</span><strong>' + fmt(booking.breakdown.addonsAmount) + "</strong></div>" +
        '<div class="bd-amount-row"><span>Service fee</span><strong>' + fmt(booking.breakdown.fee) + "</strong></div>" +
        '<div class="bd-amount-row"><span>GST (18%)</span><strong>' + fmt(booking.breakdown.gst) + "</strong></div>";
      note = "Workspace and addons are charged at the selected duration rate. GST is calculated on the workspace, addons and service fee.";
    } else {
      note = "Taxes and fees are included in the total paid.";
    }
    $("#bdAmounts").innerHTML = amountsHtml;
    $("#bdBillNote").textContent = note;
    $("#bdTotal").textContent = fmt(booking.total);

    var lat = parseFloat(booking.lat), lng = parseFloat(booking.lng);
    if (!isNaN(lat) && !isNaN(lng)) {
      var dLat = 0.035, dLng = 0.055;
      $("#bdMap").src = "https://www.openstreetmap.org/export/embed.html?bbox=" + (lng - dLng) + "%2C" + (lat - dLat) + "%2C" + (lng + dLng) + "%2C" + (lat + dLat) + "&layer=mapnik&marker=" + lat + "%2C" + lng;
      var mapsUrl = "https://www.google.com/maps/search/?api=1&query=" + lat + "," + lng;
      $("#bdMapLink").href = mapsUrl;
    }
    $("#bdMapBadge").textContent = booking.spaceName;
    $("#bdMapTitle").textContent = booking.spaceName;
    $("#bdViewSpace").href = "space-detail.html?id=" + encodeURIComponent(booking.spaceId) + "&category=" + encodeURIComponent(booking.category || "coworking");
    $("#bdEdit").href = "space-detail.html?id=" + encodeURIComponent(booking.spaceId) + "&category=" + encodeURIComponent(booking.category || "coworking");
  }

  var printBtn = $("#bdPrint");
  if (printBtn) printBtn.addEventListener("click", function () { window.print(); });
})();
