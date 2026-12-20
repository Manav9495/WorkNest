/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* WorkNest all coworking spaces listing (all-coworking-spaces.html).
   Every location that offers coworking, with live search, city filter and sorting.
   Cards deep-link into the space detail flow (space-detail.html?category=coworking). */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const fmt = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
  const img = (id, w) => `https://images.unsplash.com/${id}?q=80&w=${w || 1000}&auto=format&fit=crop`;

  const P_LOUNGE = "photo-1497366216548-37526070297c";
  const P_GLASS = "photo-1497366811353-6870744d04b2";
  const P_DESKS = "photo-1524758631624-e2822e304c36";
  const P_BOARD = "photo-1568992687947-868a62a9f521";
  const P_CAFE = "photo-1521017432531-fbd92d768814";
  const P_WINDOWS = "photo-1497366754035-f200968a6e72";
  const P_TEAM = "photo-1522071820081-009f0129c71c";

  /* All locations offering coworking (mirrors the SPACES data in js/category.js). */
  const SPACES = [
    { id: "sohna-road", name: "Sohna Road, Gurugram", city: "Gurugram", area: "Near Cyber Hub", price: 8500, rating: 4.8, reviews: 127, img: P_LOUNGE, tags: ["Near Cyber Hub", "Premium amenities"] },
    { id: "connaught-place", name: "Connaught Place, Delhi", city: "Delhi", area: "Inner Circle", price: 12000, rating: 4.9, reviews: 203, img: P_GLASS, tags: ["Central Delhi", "Metro at the door"] },
    { id: "hitec-city", name: "HITEC City, Hyderabad", city: "Hyderabad", area: "Cybertowers", price: 6500, rating: 4.7, reviews: 98, img: P_CAFE, tags: ["Tech hub", "Flexible plans"] },
    { id: "golf-course-road", name: "Golf Course Road, Gurugram", city: "Gurugram", area: "Golf Course Road", price: 19000, rating: 4.9, reviews: 176, img: P_BOARD, tags: ["Premium location", "Luxury amenities"] },
    { id: "koramangala-bengaluru", name: "Koramangala, Bengaluru", city: "Bengaluru", area: "80 Feet Road", price: 9800, rating: 4.8, reviews: 154, img: P_TEAM, tags: ["Startup hub", "Rooftop cafe"] },
    { id: "bkc-mumbai", name: "Bandra Kurla Complex, Mumbai", city: "Mumbai", area: "Near Metro Station, BKC", price: 17500, rating: 4.8, reviews: 167, img: P_WINDOWS, tags: ["Business district", "Virtual office ready"] },
    { id: "hinjewadi-pune", name: "Hinjewadi Phase 2, Pune", city: "Pune", area: "Near Infosys Circle", price: 7200, rating: 4.7, reviews: 112, img: P_DESKS, tags: ["IT park", "Team suites"] },
  ];

  /* ---------- shared chrome: toast, auth state, mega menu, mobile menu ---------- */
  const toastEl = $("#toast");
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3400);
  }
  $$("[data-toast]").forEach((el) => el.addEventListener("click", (e) => { e.preventDefault(); toast(el.dataset.toast); }));

  function renderAuthState() {
    const btn = $("[data-auth-btn]");
    if (!btn) return;
    let user = null;
    try { user = JSON.parse(localStorage.getItem("worknest_user") || "null"); } catch (e) { /* storage unavailable */ }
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

  const header = $("#siteHeader");
  addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 10), { passive: true });
  const menuBtn = $("#menuBtn"), mobileMenu = $("#mobileMenu");
  menuBtn.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  $$("a", mobileMenu).forEach((a) => a.addEventListener("click", () => mobileMenu.classList.remove("open")));

  const wrap = $("#megaWrap"), toggle = $("#megaToggle");
  const mBtn = $("#mobileMegaBtn"), mSub = $("#mobileMegaSub");
  if (wrap && toggle) {
    let closeTimer = null;
    const setOpen = (open) => { wrap.classList.toggle("open", open); toggle.setAttribute("aria-expanded", String(open)); };
    const scheduleClose = () => { clearTimeout(closeTimer); closeTimer = setTimeout(() => setOpen(false), 180); };
    wrap.addEventListener("mouseenter", () => { clearTimeout(closeTimer); setOpen(true); });
    wrap.addEventListener("mouseleave", scheduleClose);
    wrap.addEventListener("focusin", () => { clearTimeout(closeTimer); setOpen(true); });
    wrap.addEventListener("focusout", (e) => { if (!wrap.contains(e.relatedTarget)) setOpen(false); });
    toggle.addEventListener("click", (e) => { if (!wrap.classList.contains("open")) { e.preventDefault(); setOpen(true); } });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && wrap.classList.contains("open")) { setOpen(false); toggle.focus(); } });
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

  const subscribeForm = $("#subscribeForm");
  if (subscribeForm) {
    subscribeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("#subscribeEmail");
      const value = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) { toast("Please enter a valid email address."); input.focus(); return; }
      toast(`Subscribed with ${value}. Welcome to WorkNest updates.`);
      input.value = "";
    });
  }

  const callbackModal = $("#callbackModal");
  function closeCallback() { callbackModal.hidden = true; document.body.style.overflow = ""; }
  $$("[data-open-callback]").forEach((b) => b.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    $("#callbackFormWrap").hidden = false;
    $("#callbackSuccess").hidden = true;
    const sel = $("#cbInterest");
    [...sel.options].forEach((o) => { if (o.text === "Co-working space") sel.value = o.value || o.text; });
    callbackModal.hidden = false;
    document.body.style.overflow = "hidden";
    setTimeout(() => $("#cbName").focus(), 60);
  }));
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

  /* ---------- all coworking spaces: search, city filter, sort ---------- */
  const grid = $("#acGrid"), countEl = $("#acCount"), emptyEl = $("#acEmpty");
  const searchInput = $("#acSearch"), sortSelect = $("#acSort");
  let query = "", city = "all", sort = "popular";

  function renderSpaces() {
    let list = SPACES.filter((sp) => {
      if (city !== "all" && sp.city !== city) return false;
      if (!query) return true;
      const hay = `${sp.name} ${sp.city} ${sp.area} ${sp.tags.join(" ")}`.toLowerCase();
      return hay.includes(query);
    });
    list = list.slice();
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "rating") list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    else list.sort((a, b) => b.reviews - a.reviews);

    grid.innerHTML = list.map((sp) => `
      <a class="space-card" href="space-detail.html?id=${sp.id}&category=coworking">
        <div class="space-img">
          <img src="${img(sp.img, 900)}" alt="${sp.name}" />
          <span class="pill">★ ${sp.rating.toFixed(1)} (${sp.reviews} reviews)</span>
        </div>
        <div class="space-body">
          <h3>${sp.name}</h3>
          <p class="space-meta">${sp.area}. ${sp.tags.join(". ")}.</p>
          <div class="space-foot"><p><strong>${fmt(sp.price)}</strong><small>/month</small></p><span class="btn btn-amber btn-sm">View space</span></div>
        </div>
      </a>`).join("");

    countEl.textContent = `Showing ${list.length} of ${SPACES.length} coworking spaces` + (city !== "all" ? ` in ${city}` : "");
    emptyEl.hidden = list.length > 0;
    grid.hidden = list.length === 0;
  }

  searchInput.addEventListener("input", () => { query = searchInput.value.trim().toLowerCase(); renderSpaces(); });
  sortSelect.addEventListener("change", () => { sort = sortSelect.value; renderSpaces(); });
  $$("[data-city]").forEach((chip) => chip.addEventListener("click", () => {
    city = chip.dataset.city;
    $$("[data-city]").forEach((c) => { const on = c === chip; c.classList.toggle("active", on); c.setAttribute("aria-pressed", String(on)); });
    renderSpaces();
  }));
  $("#acClear").addEventListener("click", () => {
    query = ""; city = "all"; sort = "popular";
    searchInput.value = ""; sortSelect.value = "popular";
    $$("[data-city]").forEach((c) => { const on = c.dataset.city === "all"; c.classList.toggle("active", on); c.setAttribute("aria-pressed", String(on)); });
    renderSpaces();
    searchInput.focus();
  });

  renderSpaces();
})();
