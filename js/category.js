/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* WorkNest dedicated workspace pages: coworking.html, clinic.html, studio.html,
   virtual.html, warehouse.html (each sets <body data-category="...">), plus the
   legacy category.html?cat=coworking|clinic|studio|virtual|warehouse template.
   One template, data-driven per category: hero, spaces in the category, setup types
   (deep-linking into the space detail flow), and highlights. */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const fmt = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
  const img = (id, w) => `https://images.unsplash.com/${id}?q=80&w=${w || 1000}&auto=format&fit=crop`;
  const CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const P_LOUNGE = "photo-1497366216548-37526070297c";
  const P_GLASS = "photo-1497366811353-6870744d04b2";
  const P_DESKS = "photo-1524758631624-e2822e304c36";
  const P_BOARD = "photo-1568992687947-868a62a9f521";
  const P_CAFE = "photo-1521017432531-fbd92d768814";
  const P_WINDOWS = "photo-1497366754035-f200968a6e72";
  const P_TEAM = "photo-1522071820081-009f0129c71c";
  const P_CLINIC = "photo-1629909615184-74f495363b67";
  const P_STUDIO = "photo-1598488035139-bdbb2231ce04";
  const P_WAREHOUSE = "photo-1553413077-190dd305871c";

  const SPACES = [
    { id: "sohna-road", name: "Sohna Road, Gurugram", area: "Near Cyber Hub", price: 8500, rating: 4.8, reviews: 127, img: P_LOUNGE, cats: ["coworking", "clinic", "warehouse"], tags: ["Near Cyber Hub", "Premium amenities"] },
    { id: "connaught-place", name: "Connaught Place, Delhi", area: "Inner Circle", price: 12000, rating: 4.9, reviews: 203, img: P_GLASS, cats: ["coworking", "virtual", "clinic"], tags: ["Central Delhi", "Metro at the door"] },
    { id: "hitec-city", name: "HITEC City, Hyderabad", area: "Cybertowers", price: 6500, rating: 4.7, reviews: 98, img: P_CAFE, cats: ["coworking", "studio"], tags: ["Tech hub", "Flexible plans"] },
    { id: "golf-course-road", name: "Golf Course Road, Gurugram", area: "Golf Course Road", price: 19000, rating: 4.9, reviews: 176, img: P_BOARD, cats: ["coworking", "clinic"], tags: ["Premium location", "Luxury amenities"] },
    { id: "koramangala-bengaluru", name: "Koramangala, Bengaluru", area: "80 Feet Road", price: 9800, rating: 4.8, reviews: 154, img: P_TEAM, cats: ["coworking", "studio"], tags: ["Startup hub", "Rooftop cafe"] },
    { id: "bkc-mumbai", name: "Bandra Kurla Complex, Mumbai", area: "Near Metro Station, BKC", price: 17500, rating: 4.8, reviews: 167, img: P_WINDOWS, cats: ["virtual", "coworking"], tags: ["Business district", "Virtual office ready"] },
    { id: "hinjewadi-pune", name: "Hinjewadi Phase 2, Pune", area: "Near Infosys Circle", price: 7200, rating: 4.7, reviews: 112, img: P_DESKS, cats: ["coworking", "studio", "warehouse"], tags: ["IT park", "Team suites"] },
  ];

  const CATEGORIES = {
    coworking: {
      label: "Coworking", pill: "Co-Working Space", spacesTitle: "Coworking spaces",
      title: "Coworking spaces built for focused teams",
      desc: "Private cabins, hot desks and team suites in premium locations, with meeting rooms, coffee and gigabit WiFi on every floor.",
      img: P_LOUNGE,
      types: [
        ["Open Desk", "A flexible desk in an open floor, best for freelancers and drop-in days.", 0.45],
        ["Private Cabin", "A lockable cabin for focused work and confidential calls.", 0.9],
        ["Meeting Room", "Glass meeting rooms for reviews, interviews and client calls.", 0.5],
        ["Team Suite", "Your own branded suite for teams of 4 to 25 or more people.", 1],
      ],
      highlights: ["Gigabit WiFi and power backup on every floor", "Meeting rooms and phone booths included", "Coffee, tea and pantry through the day", "Printing, scanning and parcel desk", "Staffed reception for guests and mail", "24x7 access on monthly plans", "GST invoicing for expense claims", "Free tour and trial day before you join"],
    },
    clinic: {
      label: "Clinic Spaces", pill: "Clinic Spaces", spacesTitle: "Clinic spaces",
      title: "Clinic spaces ready to practice",
      desc: "Consultation rooms, dental suites and diagnostic labs in premium buildings, with reception, sterile prep and patient lounges handled.",
      img: P_CLINIC,
      types: [
        ["Consultation Room", "A private consultation room with waiting corner and shared prep.", 0.55],
        ["Dental Suite", "Chair-ready dental suite with sterilization support.", 1],
        ["Physio Studio", "Open treatment floor with equipment storage and changing screens.", 0.9],
        ["Diagnostic Lab", "Collection point or full lab with sample handling desk.", 1],
      ],
      highlights: ["Patient lounge and reception support", "Sterile prep areas and daily housekeeping", "Sound-insulated consultation rooms", "Biomedical-grade power backup", "Patient parking at the building", "GST invoicing for every payment", "Flexible monthly terms, no long lock-in", "Free tour of the clinic floor"],
    },
    studio: {
      label: "Studio Spaces", pill: "Studio Spaces", spacesTitle: "Studio spaces",
      title: "Studio spaces for creators and productions",
      desc: "Sound-treated recording rooms, photo floors and video shoot spaces with gear rental and crew support on site.",
      img: P_STUDIO,
      types: [
        ["Recording Studio", "Sound-treated room for podcasts, voiceovers and courses.", 1],
        ["Photo Studio", "Daylight floor with backdrops and changing corner.", 0.9],
        ["Video Shoot Floor", "Full floor for shoots with client lounge and green room.", 1.2],
        ["Creator Pod", "A compact solo studio for daily recording and streaming.", 0.45],
      ],
      highlights: ["Acoustic treatment and sound isolation", "Daylight cyclorama and blackout options", "Gear rental counter on site", "Quiet zones away from other floors", "Client lounge and makeup corner", "Fast uploads on gigabit WiFi", "Hourly blocks available on request", "Free studio tour before you book"],
    },
    virtual: {
      label: "Virtual Office", pill: "Virtual Space", spacesTitle: "Virtual offices",
      title: "A prestigious address, without the office",
      desc: "Registered business addresses in prime districts with mail handling, call answering and meeting credits, managed from one invoice.",
      img: P_GLASS,
      types: [
        ["Virtual Office", "A premium registered address with mail and call handling.", 1],
        ["Meeting Credits", "Monthly hours in meeting rooms and boardrooms.", 0.5],
        ["GST Address", "Registration-ready address with filing support.", 1],
      ],
      highlights: ["Prime business addresses in 7 cities", "Mail scanning and parcel handling", "Phone answering in your brand name", "Meeting credits in boardrooms", "GST and ROC documentation support", "One invoice for every city", "Upgrade to desks anytime", "Free consultation call before you choose"],
    },
    warehouse: {
      label: "Warehouse", pill: "Warehouse Space", spacesTitle: "Warehouse spaces",
      title: "Modern warehouses and fulfilment bays",
      desc: "Secure storage bays with racking, packing benches and dispatch support, scaled by the bay with no long leases.",
      img: P_WAREHOUSE,
      types: [
        ["Storage Bay", "Racked secure bay with shared loading access.", 1],
        ["Packing and Dispatch", "Bay with packing benches and a courier desk.", 1.2],
        ["Cold Storage", "Temperature-controlled slots for food and pharma stock.", 1.3],
      ],
      highlights: ["CCTV monitored secure bays", "Loading dock and forklift access", "Packing benches and dispatch desk", "Cold storage slots available", "Courier partner desk on site", "Scale by the bay, month to month", "GST invoicing for every payment", "Free site visit before you store"],
    },
  };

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
    const interestByCat = { coworking: "Co-working space", clinic: "Clinic space", studio: "Studio space", virtual: "Virtual office", warehouse: "Warehouse space" };
    $("#callbackFormWrap").hidden = false;
    $("#callbackSuccess").hidden = true;
    const sel = $("#cbInterest");
    const wanted = interestByCat[cat] || "Co-working space";
    [...sel.options].forEach((o) => { if (o.text === wanted) sel.value = o.value || o.text; });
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

  /* ---------- render the dedicated category page ---------- */
  const catParam = document.body.dataset.category || new URLSearchParams(location.search).get("cat") || "coworking";
  const cat = CATEGORIES[catParam] ? catParam : "coworking";
  const info = CATEGORIES[cat];
  const spaces = SPACES.filter((sp) => sp.cats.indexOf(cat) > -1);
  const minPrice = Math.min(...spaces.map((sp) => sp.price));
  const avgRating = (spaces.reduce((s, sp) => s + sp.rating, 0) / spaces.length).toFixed(1);

  document.title = `${info.title} | WorkNest`;
  $("#crumbCat").textContent = info.label;
  $("#catHeroImg").src = img(info.img, 1800);
  $("#catPill").textContent = info.pill;
  $("#catTitle").textContent = info.title;
  $("#catDesc").textContent = info.desc;
  $("#catStats").innerHTML =
    `<span class="cat-stat"><strong>${spaces.length}</strong> locations</span>` +
    `<span class="cat-stat">From <strong>${fmt(Math.round(minPrice / 22 / 10) * 10)}/day</strong></span>` +
    `<span class="cat-stat"><strong>★ ${avgRating}</strong> average rating</span>`;
  $("#catSpacesTitle").textContent = info.spacesTitle;

  $("#catSpaceGrid").innerHTML = spaces.map((sp) => `
    <a class="space-card" href="space-detail.html?id=${sp.id}&category=${cat}">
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

  const firstSpace = spaces[0] || SPACES[0];
  $("#catTypeGrid").innerHTML = info.types.map((t) => {
    const monthly = Math.round(minPrice * t[2] / 10) * 10;
    const day = Math.round(monthly / 22 / 10) * 10;
    return `<a class="cat-type" href="space-detail.html?id=${firstSpace.id}&category=${cat}&space=${encodeURIComponent(t[0])}">
      <h3>${t[0]}</h3>
      <p>${t[1]}</p>
      <div class="cat-type-foot"><strong>${fmt(day)}<small>/day</small></strong><span class="cat-type-link">Explore setup</span></div>
    </a>`;
  }).join("");

  $("#catHighlights").innerHTML = info.highlights.map((h) => `<li>${CHECK_SVG}<span>${h}</span></li>`).join("");
  $("#catWhyTitle").textContent = `Why ${info.label.toLowerCase()} at WorkNest`;
})();
