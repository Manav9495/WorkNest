/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* WorkNest profile page.
   Reads the demo session (worknest_user) and saved bookings (worknest_bookings) from
   localStorage. Logged-out visitors see the login form; a confirmed payment on the
   detail page creates the session and the booking automatically. */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const fmt = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

  const toastEl = $("#toast");
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3400);
  }
  $$("[data-toast]").forEach((el) => el.addEventListener("click", (e) => { e.preventDefault(); toast(el.dataset.toast); }));

  function getUser() {
    try { return JSON.parse(localStorage.getItem("worknest_user") || "null"); } catch (e) { return null; }
  }
  function getBookings() {
    try {
      const all = JSON.parse(localStorage.getItem("worknest_bookings") || "[]");
      return Array.isArray(all) ? all : [];
    } catch (e) { return []; }
  }

  /* Header auth state: Login becomes the member avatar/name once logged in. */
  function renderAuthState() {
    const btn = $("[data-auth-btn]");
    if (!btn) return;
    const user = getUser();
    if (user && user.name) {
      btn.innerHTML = `<span class="auth-avatar" aria-hidden="true">${user.name.trim().charAt(0).toUpperCase()}</span>${user.name.split(" ")[0]}`;
    } else {
      btn.textContent = "Login";
    }
    if (!btn.dataset.authBound) {
      btn.dataset.authBound = "1";
      btn.addEventListener("click", () => { location.href = "auth.html?next=profile.html"; });
    }
  }
  renderAuthState();

  /* Mega menu: hover intent on desktop, click/keyboard toggle, mobile accordion */
  function initMegaMenu() {
    const wrap = $("#megaWrap"), toggle = $("#megaToggle");
    const mBtn = $("#mobileMegaBtn"), mSub = $("#mobileMegaSub");
    if (wrap && toggle) {
      let closeTimer = null;
      const setOpen = (open) => {
        wrap.classList.toggle("open", open);
        toggle.setAttribute("aria-expanded", String(open));
      };
      const scheduleClose = () => { clearTimeout(closeTimer); closeTimer = setTimeout(() => setOpen(false), 180); };
      wrap.addEventListener("mouseenter", () => { clearTimeout(closeTimer); setOpen(true); });
      wrap.addEventListener("mouseleave", scheduleClose);
      wrap.addEventListener("focusin", () => { clearTimeout(closeTimer); setOpen(true); });
      wrap.addEventListener("focusout", (e) => { if (!wrap.contains(e.relatedTarget)) setOpen(false); });
      toggle.addEventListener("click", (e) => {
        if (!wrap.classList.contains("open")) { e.preventDefault(); setOpen(true); }
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && wrap.classList.contains("open")) { setOpen(false); toggle.focus(); }
      });
      document.addEventListener("click", (e) => { if (!wrap.contains(e.target)) setOpen(false); });
    }
    if (mBtn && mSub) {
      mBtn.addEventListener("click", () => {
        const open = mSub.hidden;
        mSub.hidden = !open;
        mBtn.setAttribute("aria-expanded", String(open));
        mBtn.classList.toggle("open", open);
      });
    }
  }
  initMegaMenu();

  const header = $("#siteHeader");
  addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 10), { passive: true });
  const menuBtn = $("#menuBtn"), mobileMenu = $("#mobileMenu");
  menuBtn.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  $$("a", mobileMenu).forEach((a) => a.addEventListener("click", () => mobileMenu.classList.remove("open")));

  /* Footer subscribe form */
  const subscribeForm = $("#subscribeForm");
  if (subscribeForm) {
    subscribeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("#subscribeEmail");
      const value = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        toast("Please enter a valid email address.");
        input.focus();
        return;
      }
      toast(`Subscribed with ${value}. Welcome to WorkNest updates.`);
      input.value = "";
    });
  }

  function bookingCard(b) {
    const addonNames = (b.addons && b.addons.length) ? b.addons.map((a) => a.name).join(", ") : "None";
    const bookedOn = b.bookedAt ? new Date(b.bookedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";
    return `<article class="booking-item">
      <div class="booking-item-head">
        <div><h3>${b.type}, ${b.variant}</h3><p>${b.spaceName}. ${b.ref}</p></div>
        <span class="confirmed-chip">Confirmed</span>
      </div>
      <dl class="property-list booking-meta">
        <div><dt>Start</dt><dd>${b.dateText} at ${b.time}</dd></div>
        <div><dt>Duration</dt><dd>${b.duration}</dd></div>
        <div><dt>Pass</dt><dd>${b.pass}</dd></div>
        <div><dt>Addons</dt><dd>${addonNames}</dd></div>
        <div><dt>Total paid</dt><dd>${fmt(b.total)}</dd></div>
        <div><dt>Booked on</dt><dd>${bookedOn}</dd></div>
      </dl>
      <div class="booking-item-actions">
        <a class="btn btn-teal btn-sm" href="booking-detail.html?ref=${b.ref}">Booking details</a>
        <a class="btn btn-ghost btn-sm" href="space-detail.html?id=${b.spaceId}&category=${b.category}">View space</a>
        <a class="btn btn-amber btn-sm" href="https://www.google.com/maps/search/?api=1&query=${b.lat},${b.lng}" target="_blank" rel="noopener">View location</a>
      </div>
    </article>`;
  }

  function renderProfile() {
    const user = getUser();
    const guest = $("#profileGuest"), main = $("#profileMain");
    guest.hidden = !!user;
    main.hidden = !user;
    if (!user) return;
    $("#userAvatar").textContent = user.name.trim().charAt(0).toUpperCase();
    $("#userName").textContent = user.name;
    $("#userEmail").textContent = user.email || "No email added yet";
    $("#userPhone").textContent = user.phone || "No phone added yet";
    $("#userSince").textContent = user.since ? "Member since " + user.since : "";
    const bookings = getBookings();
    const todayISO = new Date().toISOString().slice(0, 10);
    $("#statBookings").textContent = bookings.length;
    $("#statUpcoming").textContent = bookings.filter((b) => b.dateISO >= todayISO).length;
    $("#statSpent").textContent = fmt(bookings.reduce((sum, b) => sum + (b.total || 0), 0));
    $("#bookingsList").innerHTML = bookings.map(bookingCard).join("");
    $("#bookingsEmpty").hidden = bookings.length > 0;
  }
  renderProfile();
  try {
    var pendingToast = sessionStorage.getItem("worknest_toast");
    if (pendingToast) {
      sessionStorage.removeItem("worknest_toast");
      setTimeout(function () { toast(pendingToast); }, 350);
    }
  } catch (e) { /* storage unavailable */ }

  /* Demo login: creates the session used across the site. */
  $("#loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#loginName").value.trim();
    const email = $("#loginEmail").value.trim();
    const phone = $("#loginPhone").value.replace(/\D/g, "");
    const err = $("#loginError");
    if (name.length < 2) { err.textContent = "Please tell us your name."; $("#loginName").focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = "Please enter a valid email address."; $("#loginEmail").focus(); return; }
    if (phone.length < 10) { err.textContent = "Please enter a valid 10-digit phone number."; $("#loginPhone").focus(); return; }
    err.textContent = "";
    try {
      localStorage.setItem("worknest_user", JSON.stringify({
        name,
        email,
        phone,
        since: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      }));
    } catch (err2) { /* storage unavailable */ }
    renderAuthState();
    renderProfile();
    toast(`Welcome, ${name.split(" ")[0]}. You are logged in.`);
  });

  $("#logoutBtn").addEventListener("click", () => {
    try { localStorage.removeItem("worknest_user"); } catch (e) { /* storage unavailable */ }
    renderAuthState();
    renderProfile();
    toast("Logged out. See you soon.");
  });

  /* Callback modal (header/footer buttons) */
  const callbackModal = $("#callbackModal");
  function openCallback() {
    $("#callbackFormWrap").hidden = false;
    $("#callbackSuccess").hidden = true;
    callbackModal.hidden = false;
    document.body.style.overflow = "hidden";
    setTimeout(() => $("#cbName").focus(), 60);
  }
  function closeCallback() { callbackModal.hidden = true; document.body.style.overflow = ""; }
  $$("[data-open-callback]").forEach((b) => b.addEventListener("click", () => { mobileMenu.classList.remove("open"); openCallback(); }));
  callbackModal.addEventListener("click", (e) => { if (e.target === callbackModal) closeCallback(); });
  $$("[data-close]", callbackModal).forEach((b) => b.addEventListener("click", closeCallback));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !callbackModal.hidden) closeCallback(); });
  $("#callbackForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#cbName").value.trim();
    const phone = $("#cbPhone").value.replace(/\D/g, "");
    const err = $("#cbError");
    if (name.length < 2) { err.textContent = "Please tell us your name."; $("#cbName").focus(); return; }
    if (phone.length < 10) { err.textContent = "Please enter a valid 10-digit phone number."; $("#cbPhone").focus(); return; }
    err.textContent = "";
    $("#callbackFormWrap").hidden = true;
    $("#callbackSuccess").hidden = false;
    $("#callbackSuccessText").textContent = `Thanks, ${name.split(" ")[0]}. We will call ${phone.slice(-10)} within 30 minutes about ${$("#cbInterest").value.toLowerCase()}s.`;
  });
})();
