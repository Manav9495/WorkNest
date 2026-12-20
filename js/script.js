/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* WorkNest interactions — search tabs, live map, FAQ, testimonials, modals */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- Toast ---------- */
  const toastEl = $("#toast");
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3400);
  }
  $$("[data-toast]").forEach((el) =>
    el.addEventListener("click", (e) => { e.preventDefault(); toast(el.dataset.toast); })
  );

  /* Footer subscribe form (shared markup on home and detail pages) */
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


  /* Header auth state: Login becomes the member avatar/name once logged in,
     and always leads to the profile page. */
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

  /* ---------- Header + mobile menu ---------- */
  const header = $("#siteHeader");
  addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 10), { passive: true });
  const menuBtn = $("#menuBtn"), mobileMenu = $("#mobileMenu");
  menuBtn.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  $$("a", mobileMenu).forEach((a) => a.addEventListener("click", () => mobileMenu.classList.remove("open")));

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }),
    { threshold: 0.12 }
  );
  $$(".reveal").forEach((el) => io.observe(el));

  /* ---------- Animated counters (vision stats) ---------- */
  const counters = $$("[data-count]");
  const cio = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target, target = +el.dataset.count, t0 = performance.now(), dur = 1400;
      (function tick(now) {
        const p = Math.min((now - t0) / dur, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString("en-IN");
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
      cio.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach((c) => cio.observe(c));

  /* ---------- Hero search tabs ---------- */
  const TAB_SPACES = {
    coworking: ["Private Cabin", "Dedicated Desk", "Hot Desk", "Meeting Room", "Team Suite"],
    clinic: ["Consultation Room", "Dental Suite", "Physio Studio", "Diagnostic Lab", "Day-care Ward"],
    studio: ["Recording Studio", "Photo Studio", "Video Shoot Floor", "Creator Pod", "Edit Suite"],
    virtual: ["Virtual Office, Delhi", "Virtual Office, Gurugram", "Mail Handling", "GST Registration Address"],
    warehouse: ["Storage Bay", "Packing & Dispatch", "Cold Storage", "Fulfilment Centre"],
  };
  const TAB_LABEL = { coworking: "Coworking Space", clinic: "Clinic Spaces", studio: "Studio Spaces", virtual: "Virtual Space", warehouse: "Warehouse Space" };
  const spaceType = $("#spaceType");
  function setTab(tab, fromSlider = false) {
    $$(".search-tab").forEach((b) => {
      const on = b.dataset.tab === tab;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on);
    });
    spaceType.innerHTML = TAB_SPACES[tab].map((s) => `<option>${s}</option>`).join("");
    if (!fromSlider) {
      const idx = TAB_KEYS.indexOf(tab);
      if (idx >= 0) goToSlide(idx);
    }
  }
  $$(".search-tab").forEach((b) => b.addEventListener("click", () => setTab(b.dataset.tab)));
  const startCategory = new URLSearchParams(location.search).get("category");
  if (startCategory && TAB_SPACES[startCategory]) setTab(startCategory);

  /* ---------- Hero background slider: image, headline accent and sub copy change together ----------
     Slides mirror the search tabs, so picking a tab (or an environment card, which
     sets the tab) also moves the hero to that slide. Autoplay pauses on hover,
     keyboard focus, a hidden tab, and under prefers-reduced-motion. */
  const HERO_SLIDES = [
    { accent: "Coworking Spaces", sub: "Flexible coworking spaces for professionals, by the hour, day, week or month." },
    { accent: "Clinic Spaces", sub: "Ready-to-practice clinic suites for doctors, dentists and wellness professionals." },
    { accent: "Studio Spaces", sub: "Sound-treated studios for recording, shoots and content creators." },
    { accent: "Virtual Offices", sub: "A prestigious business address with mail and call handling, from anywhere." },
    { accent: "Warehouse Spaces", sub: "Flexible storage and fulfilment bays for growing commerce brands." },
  ];
  const TAB_KEYS = ["coworking", "clinic", "studio", "virtual", "warehouse"];
  const heroImgs = $$(".hero-slide-img");
  const heroSwap = $("#heroSwap"), heroAccent = $("#heroAccent"), heroSub = $("#heroSub");
  const heroDotsWrap = $("#heroDots"), heroCounter = $("#heroCounter");
  const heroSection = $(".hero");
  const heroReducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const HERO_MS = 5000;
  let heroIndex = 0, heroRaf = null, heroHover = false, heroFocus = false, heroElapsed = 0, heroStartedAt = 0;

  HERO_SLIDES.forEach((s, i) => {
    const d = document.createElement("button");
    d.type = "button";
    d.className = "hero-dot" + (i === 0 ? " active" : "");
    d.setAttribute("aria-label", `Show slide ${i + 1}: ${s.accent}`);
    d.setAttribute("aria-current", i === 0 ? "true" : "false");
    d.addEventListener("click", () => goToSlide(i));
    heroDotsWrap.appendChild(d);
  });

  function heroPaused() {
    return heroReducedMotion.matches || heroHover || heroFocus || document.hidden;
  }
  /* 5-second frame clock: one rAF loop drives both slide timing and the fill of the
     active dot bar, so the shown progress and the actual advance always agree.
     Pausing freezes the elapsed time and the fill together. */
  function heroFill(p) {
    const d = $$(".hero-dot", heroDotsWrap)[heroIndex];
    if (d) d.style.setProperty("--fill", p.toFixed(3));
  }
  function heroTick(now) {
    const p = Math.min((now - heroStartedAt) / HERO_MS, 1);
    heroFill(p);
    if (p >= 1) { goToSlide(heroIndex + 1); return; }
    heroRaf = requestAnimationFrame(heroTick);
  }
  function heroStopRaf() { if (heroRaf) cancelAnimationFrame(heroRaf); heroRaf = null; }
  function heroStop() {
    if (heroRaf) { heroElapsed = Math.min(performance.now() - heroStartedAt, HERO_MS); heroStopRaf(); }
  }
  function heroStart() {
    heroStopRaf();
    if (heroPaused()) return;
    heroStartedAt = performance.now() - heroElapsed;
    heroRaf = requestAnimationFrame(heroTick);
  }
  function goToSlide(i) {
    const next = (i + HERO_SLIDES.length) % HERO_SLIDES.length;
    heroImgs.forEach((img, idx) => img.classList.toggle("active", idx === next));
    $$(".hero-dot", heroDotsWrap).forEach((d, idx) => {
      d.classList.toggle("active", idx === next);
      d.setAttribute("aria-current", idx === next ? "true" : "false");
    });
    if (heroCounter) heroCounter.textContent = String(next + 1).padStart(2, "0") + " / " + String(HERO_SLIDES.length).padStart(2, "0");
    if (next !== heroIndex) {
      heroIndex = next;
      if (heroSwap && heroAccent && heroSub) {
        heroSwap.classList.add("sliding");
        setTimeout(() => {
          heroAccent.textContent = HERO_SLIDES[next].accent;
          heroSub.textContent = HERO_SLIDES[next].sub;
          heroSwap.classList.remove("sliding");
        }, heroReducedMotion.matches ? 0 : 320);
      }
      setTab(TAB_KEYS[next], true);
    }
    heroElapsed = 0;
    $$(".hero-dot", heroDotsWrap).forEach((d) => d.style.removeProperty("--fill"));
    if (heroReducedMotion.matches) heroFill(1); else heroStart();
  }

  heroSection.addEventListener("mouseenter", () => { heroHover = true; heroStop(); });
  heroSection.addEventListener("mouseleave", () => { heroHover = false; heroStart(); });
  heroSection.addEventListener("focusin", () => { heroFocus = true; heroStop(); });
  heroSection.addEventListener("focusout", (e) => { if (!heroSection.contains(e.relatedTarget)) { heroFocus = false; heroStart(); } });
  document.addEventListener("visibilitychange", () => (heroPaused() ? heroStop() : heroStart()));
  $("#heroPrev").addEventListener("click", () => goToSlide(heroIndex - 1));
  $("#heroNext").addEventListener("click", () => goToSlide(heroIndex + 1));
  if (heroReducedMotion.matches) heroFill(1);
  heroStart();

  /* Quick-city chips under the widget */
  const destination = $("#destination");
  $$("[data-city]").forEach((chip) => chip.addEventListener("click", () => {
    [...destination.options].forEach((o) => { if (o.text.toLowerCase().includes(chip.dataset.city.toLowerCase())) destination.value = o.value || o.text; });
    toast(`Showing WorkNest spaces in ${chip.dataset.city} — hit Search to explore.`);
  }));

  /* ---------- Search submit -> highlight a matching card ---------- */
  const cards = $$(".space-card");
  function selectCard(card, scroll = false) {
    if (!card) return;
    cards.forEach((c) => c.classList.remove("active"));
    card.classList.add("active", "ping");
    setTimeout(() => card.classList.remove("ping"), 2100);
    moveMap(card);
    if (scroll) card.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  /* Search -> detail page: the chosen category, space type, city and pass travel
     in the URL so the detail page opens pre-configured for exactly this search. */
  const CITY_SPACE_IDS = {
    delhi: "connaught-place",
    hyderabad: "hitec-city",
    gurugram: "sohna-road",
    gurgaon: "sohna-road",
    bengaluru: "koramangala-bengaluru",
    mumbai: "bkc-mumbai",
    pune: "hinjewadi-pune",
  };
  $("#searchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const activeTab = $(".search-tab.active")?.dataset.tab || "coworking";
    const city = destination.value;
    const cityKey = Object.keys(CITY_SPACE_IDS).find((k) => city.toLowerCase().includes(k));
    let spaceId = CITY_SPACE_IDS[cityKey] || "sohna-road";
    if (cityKey === "gurugram" || cityKey === "gurgaon") {
      if (/team suite|private cabin/i.test(spaceType.value)) spaceId = "golf-course-road";
    }
    const params = new URLSearchParams({
      id: spaceId,
      category: activeTab,
      space: spaceType.value,
      city: city,
      pass: $("#passType").value,
    });
    location.href = "space-detail.html?" + params.toString();
  });

  /* ---------- Environment cards -> set the search tab ---------- */
  $$(".env-card").forEach((card) => {
    const go = () => {
      setTab(card.dataset.envTab);
      $("#searchWidget").scrollIntoView({ behavior: "smooth", block: "center" });
      toast(`${card.querySelector("h3").textContent} selected in the search above — pick your city & pass.`);
    };
    card.addEventListener("click", (e) => { if (!e.target.closest("a")) go(); });
    card.addEventListener("keydown", (e) => { if (e.target.closest && e.target.closest("a")) return; if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
  });

  /* ---------- Trending cards -> live map ---------- */
  const mapFrame = $("#mapFrame"), mapTitle = $("#mapTitle"), mapLink = $("#mapLink");
  function moveMap(card) {
    const lat = parseFloat(card.dataset.lat), lng = parseFloat(card.dataset.lng);
    const dLat = 0.035, dLng = 0.055;
    mapFrame.src = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - dLng}%2C${lat - dLat}%2C${lng + dLng}%2C${lat + dLat}&layer=mapnik&marker=${lat}%2C${lng}`;
    mapTitle.textContent = card.dataset.name;
    mapLink.href = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  }
  cards.forEach((card) => {
    const go = () => selectCard(card);
    card.addEventListener("click", (e) => { if (!e.target.closest("[data-book]")) go(); });
    card.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
  });
  $$("[data-book]").forEach((b) => b.addEventListener("click", (e) => {
    e.stopPropagation();
    const card = b.closest(".space-card");
    const id = (card && card.dataset.id) || "sohna-road";
    location.href = "space-detail.html?id=" + encodeURIComponent(id) + "&category=coworking";
  }));

  /* ---------- FAQ (data-driven, category switching) ---------- */
  const FAQ = {
    general: [
      ["What are the operating hours for WorkNest spaces?", "Most of our primary locations in Delhi NCR and Hyderabad are accessible 24×7 for dedicated desk and private office members. Daily pass holders can access the space between 8:00 AM and 8:00 PM, Monday through Saturday."],
      ["Can I use multiple locations with a single membership?", "Yes. Every WorkNest membership is network-wide — your pass works at 40+ locations. Check in at any front desk and our app tracks your usage across cities automatically."],
      ["How fast is the internet connection?", "All WorkNest floors run redundant gigabit fibre with enterprise Wi-Fi 6. Typical speeds are 300–900 Mbps at desk level, backed by UPS and generator support for zero downtime."],
      ["Are there any hidden costs?", "No. The price you see covers your desk or cabin, high-speed internet, meeting-room credits, coffee and printing allowance. Guest passes, parking and extra printing are listed upfront — never surprises."],
    ],
    membership: [
      ["What's the difference between a day pass and a monthly plan?", "A day pass is a single-day hot desk with full lounge access. Monthly plans unlock a dedicated desk or private cabin, 24×7 access, mail handling, and monthly meeting-room credits."],
      ["Can I freeze or pause my membership?", "Absolutely. Monthly and quarterly members can freeze their plan for up to 30 days a year — perfect for travel breaks. Your cabin stays reserved while you're away."],
      ["Do you offer team or startup discounts?", "Yes — teams of 5+ get tiered discounts, and early-stage startups get an additional 15% for their first 6 months. Request a callback and we'll build a custom quote."],
      ["How do I cancel? Any lock-in?", "Co-working plans are rolling monthly with no lock-in and a 15-day exit clause. Private suites come with flexible 3, 6 or 12-month terms you choose upfront."],
    ],
    booking: [
      ["How do I book a tour before joining?", "Use the search widget above or hit “Get a Callback”. We'll schedule a guided tour within 24 hours, and the first trial day is completely free."],
      ["How early should I book a desk or meeting room?", "Hot desks are first-come, first-served on the day. Meeting rooms and studios can be booked up to 14 days in advance through the member app."],
      ["Can I reschedule or cancel a booking?", "Yes — reschedule or cancel free of charge up to 4 hours before your slot. Credits are refunded to your wallet instantly."],
      ["Do you provide GST invoices for expense claims?", "Every payment generates a GST invoice automatically, and finance teams can download monthly consolidated statements from the dashboard."],
    ],
    support: [
      ["How do I reach support if something breaks?", "Ping the in-app chat or call your location's front desk — support runs 7 AM to 10 PM. After hours, an on-call engineer handles urgent network issues for 24×7 members."],
      ["Is parking available at WorkNest locations?", "Most locations include two-wheeler parking, and select centres (Golf Course Road, HITEC City) offer four-wheeler passes at a discounted monthly rate."],
      ["Can I bring guests to my workspace?", "Monthly members get 4 guest passes a month. Guests check in at reception and enjoy full lounge access with you — great for client meetings."],
      ["What IT support do I get as a member?", "Dedicated-desk and cabin members get complimentary setup help, VPN guidance and priority printer/network support from our on-site tech team."],
    ],
  };
  const faqList = $("#faqList");
  function renderFaq(cat) {
    faqList.innerHTML = FAQ[cat].map(([q, a], i) => `
      <div class="faq-item${i === 0 ? " open" : ""}">
        <button type="button" class="faq-q" aria-expanded="${i === 0}"><span>${q}</span><span class="faq-icon">+</span></button>
        <div class="faq-a"><p>${a}</p></div>
      </div>`).join("");
    $$(".faq-item", faqList).forEach((item) => {
      const answer = $(".faq-a", item);
      if (item.classList.contains("open")) answer.style.maxHeight = answer.scrollHeight + "px";
      $(".faq-q", item).addEventListener("click", () => {
        const wasOpen = item.classList.contains("open");
        $$(".faq-item", faqList).forEach((it) => {
          it.classList.remove("open");
          $(".faq-a", it).style.maxHeight = "0px";
          $(".faq-q", it).setAttribute("aria-expanded", "false");
        });
        if (!wasOpen) {
          item.classList.add("open");
          answer.style.maxHeight = answer.scrollHeight + "px";
          $(".faq-q", item).setAttribute("aria-expanded", "true");
        }
      });
    });
  }
  renderFaq("general");
  $$(".faq-cat").forEach((btn) => btn.addEventListener("click", () => {
    $$(".faq-cat").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderFaq(btn.dataset.cat);
  }));

  /* ---------- Testimonials slider ---------- */
  const track = $("#tTrack"), tCards = $$(".t-card", track), dotsWrap = $("#tDots");
  let tIndex = 0;
  function visibleCount() {
    const w = innerWidth;
    return w <= 680 ? 1 : w <= 1020 ? 2 : 3;
  }
  function maxIndex() { return Math.max(0, tCards.length - visibleCount()); }
  function buildDots() {
    dotsWrap.innerHTML = "";
    for (let i = 0; i <= maxIndex(); i++) {
      const d = document.createElement("button");
      d.type = "button"; d.className = "t-dot" + (i === tIndex ? " active" : "");
      d.setAttribute("aria-label", `Go to testimonial ${i + 1}`);
      d.addEventListener("click", () => { tIndex = i; applySlide(); tRestart(); });
      dotsWrap.appendChild(d);
    }
  }
  function applySlide() {
    tIndex = Math.min(Math.max(tIndex, 0), maxIndex());
    const gap = parseFloat(getComputedStyle(track).gap) || 20;
    const step = tCards[0].offsetWidth + gap;
    track.style.transform = `translateX(${-tIndex * step}px)`;
    $$(".t-dot", dotsWrap).forEach((d, i) => d.classList.toggle("active", i === tIndex));
  }
  /* Autoplay (also playing): advances every 5s, pauses on hover, keyboard focus and a
     hidden tab, with a play/pause toggle. Starts paused under reduced-motion; the
     toggle still lets the user start it manually (transitions are disabled by CSS then). */
  const tShell = $(".t-shell");
  const tPlayBtn = $("#tPlayBtn"), tIconPlay = $("#tIconPlay"), tIconPause = $("#tIconPause");
  const tReduced = matchMedia("(prefers-reduced-motion: reduce)");
  let tPlaying = !tReduced.matches, tTimer = null, tHover = false, tFocus = false;
  function tStopped() { return !tPlaying || tHover || tFocus || document.hidden; }
  function tStop() { clearInterval(tTimer); tTimer = null; }
  function tStart() { tStop(); if (!tStopped()) tTimer = setInterval(() => tAdvance(1), 5000); }
  function tRestart() { if (tPlaying && !tHover && !tFocus) tStart(); }
  function tAdvance(dir) {
    tIndex = dir > 0 ? (tIndex >= maxIndex() ? 0 : tIndex + 1) : (tIndex <= 0 ? maxIndex() : tIndex - 1);
    applySlide();
    tRestart();
  }
  function tUpdateBtn() {
    tIconPlay.hidden = tPlaying;
    tIconPause.hidden = !tPlaying;
    tPlayBtn.setAttribute("aria-pressed", String(tPlaying));
    tPlayBtn.setAttribute("aria-label", tPlaying ? "Pause testimonial slider" : "Play testimonial slider");
  }
  tPlayBtn.addEventListener("click", () => { tPlaying = !tPlaying; tUpdateBtn(); tStart(); });
  tShell.addEventListener("mouseenter", () => { tHover = true; tStop(); });
  tShell.addEventListener("mouseleave", () => { tHover = false; tStart(); });
  tShell.addEventListener("focusin", () => { tFocus = true; tStop(); });
  tShell.addEventListener("focusout", (e) => { if (!tShell.contains(e.relatedTarget)) { tFocus = false; tStart(); } });
  document.addEventListener("visibilitychange", () => (tStopped() ? tStop() : tStart()));

  $("#tPrev").addEventListener("click", () => tAdvance(-1));
  $("#tNext").addEventListener("click", () => tAdvance(1));
  let resizeT;
  addEventListener("resize", () => { clearTimeout(resizeT); resizeT = setTimeout(() => { tIndex = Math.min(tIndex, maxIndex()); buildDots(); applySlide(); }, 150); });
  buildDots(); applySlide(); tUpdateBtn(); tStart();
  /* Touch swipe */
  let touchX = null;
  track.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) { tIndex += dx < 0 ? 1 : -1; applySlide(); tRestart(); }
    touchX = null;
  }, { passive: true });

  /* ---------- Modals (callback + testimonial) ---------- */
  function openModal(m) { m.hidden = false; document.body.style.overflow = "hidden"; }
  function closeModal(m) { m.hidden = true; document.body.style.overflow = ""; }
  $$("[data-open-callback]").forEach((b) => b.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    $("#callbackFormWrap").hidden = false;
    $("#callbackSuccess").hidden = true;
    openModal($("#callbackModal"));
    setTimeout(() => $("#cbName").focus(), 60);
  }));
  $$(".modal-backdrop").forEach((m) => {
    m.addEventListener("click", (e) => { if (e.target === m) closeModal(m); });
    $$("[data-close]", m).forEach((b) => b.addEventListener("click", () => closeModal(m)));
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape") $$(".modal-backdrop").forEach(closeModal); });

  tCards.forEach((card) => $(".play-btn", card).addEventListener("click", () => {
    $("#tModalAvatar").src = card.dataset.avatar;
    $("#tModalAvatar").alt = card.dataset.name;
    $("#tModalName").textContent = card.dataset.name;
    $("#tModalRole").textContent = card.dataset.role;
    $("#tModalQuote").textContent = "“" + card.dataset.quote + "”";
    openModal($("#testimonialModal"));
  }));
  $("[data-close-link]")?.addEventListener("click", () => closeModal($("#testimonialModal")));

  /* Callback form validation */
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
    $("#callbackSuccessText").textContent = `Thanks, ${name.split(" ")[0]}! Our space expert will call ${phone.slice(-10)} within 30 minutes about ${$("#cbInterest").value.toLowerCase()}s.`;
    toast("Callback requested — see you soon!");
  });

  /* ---------- Hero shrink-on-scroll: big at the top, compact after ~480px ----------
     Drives CSS variables the hero padding, headline size and widget spacing read.
     Smoothed with a lerp in rAF; disabled (static compact hero) for reduced motion. */
  const heroEl = $(".hero");
  if (heroEl) {
    const heroReduced = matchMedia("(prefers-reduced-motion: reduce)");
    let heroTarget = 0, heroCurrent = 0, heroRaf = null;
    const heroLerp = (a, b, t) => a + (b - a) * t;
    function applyHero(p) {
      const compact = innerWidth <= 680;
      heroEl.style.setProperty("--hero-pt", heroLerp(compact ? 10.5 : 13, compact ? 7.5 : 8, p).toFixed(3) + "rem");
      // Headline grows 18% at rest: add that many px over the clamp() base size from CSS.
      const basePx = Math.min(Math.max(innerWidth * 0.054, 2.6 * 16), 4.35 * 16);
      heroEl.style.setProperty("--hero-add", (basePx * 0.18 * (1 - p)).toFixed(1) + "px");
      heroEl.style.setProperty("--hero-wm", heroLerp(3.2, 2.2, p).toFixed(3) + "rem");
    }
    function heroLoop() {
      heroCurrent += (heroTarget - heroCurrent) * 0.14;
      if (Math.abs(heroTarget - heroCurrent) < 0.001) {
        heroCurrent = heroTarget;
        applyHero(heroCurrent);
        heroRaf = null;
        return;
      }
      applyHero(heroCurrent);
      heroRaf = requestAnimationFrame(heroLoop);
    }
    function heroFromScroll() {
      heroTarget = Math.min(scrollY / 480, 1);
      if (!heroRaf) heroRaf = requestAnimationFrame(heroLoop);
    }
    if (heroReduced.matches) {
      heroCurrent = 1; heroTarget = 1; applyHero(1);
    } else {
      applyHero(0);
      addEventListener("scroll", heroFromScroll, { passive: true });
      heroFromScroll();
    }
    addEventListener("resize", () => applyHero(heroCurrent), { passive: true });
  }
})();
