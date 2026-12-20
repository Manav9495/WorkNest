/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* WorkNest login / sign-up page.
   Demo auth backed by localStorage: accounts in worknest_accounts
   ({ email: {name, phone, password, since} }), session in worknest_user
   (the same key the website, profile page and app already use). */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  const toastEl = $("#toast");
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3400);
  }
  $$("[data-toast]").forEach((el) => el.addEventListener("click", (e) => { e.preventDefault(); toast(el.dataset.toast); }));

  function storeGet(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || "null");
      return v == null ? fallback : v;
    } catch (e) { return fallback; }
  }
  function storeSet(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage unavailable */ }
  }

  function renderAuthState() {
    const btn = $("[data-auth-btn]");
    if (!btn) return;
    const user = storeGet("worknest_user", null);
    if (user && user.name) {
      btn.innerHTML = `<span class="auth-avatar" aria-hidden="true">${user.name.trim().charAt(0).toUpperCase()}</span>${user.name.split(" ")[0]}`;
    } else {
      btn.textContent = "Login";
    }
    if (!btn.dataset.authBound) {
      btn.dataset.authBound = "1";
      btn.addEventListener("click", () => { location.href = "profile.html"; });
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

  /* Mega menu (same behaviour as the other pages) */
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

  /* Callback modal */
  const callbackModal = $("#callbackModal");
  function closeCallback() { callbackModal.hidden = true; document.body.style.overflow = ""; }
  $$("[data-open-callback]").forEach((b) => b.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    $("#callbackFormWrap").hidden = false;
    $("#callbackSuccess").hidden = true;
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

  /* ---------- Tabs ---------- */
  const loginPanel = $("#loginPanel"), signupPanel = $("#signupPanel");
  function switchTab(name) {
    const isLogin = name === "login";
    loginPanel.hidden = !isLogin;
    signupPanel.hidden = isLogin;
    $("#tabLoginBtn").classList.toggle("active", isLogin);
    $("#tabSignupBtn").classList.toggle("active", !isLogin);
    $("#tabLoginBtn").setAttribute("aria-selected", String(isLogin));
    $("#tabSignupBtn").setAttribute("aria-selected", String(!isLogin));
    $("#authTitle").textContent = isLogin ? "Welcome back" : "Create your account";
    $("#authSub").textContent = isLogin
      ? "Log in to manage your bookings, passes and tours."
      : "Sign up free. Book a tour in under a minute.";
  }
  $("#tabLoginBtn").addEventListener("click", () => switchTab("login"));
  $("#tabSignupBtn").addEventListener("click", () => switchTab("signup"));
  $$("[data-switch-tab]").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.switchTab)));
  if (location.hash === "#signup") switchTab("signup");

  /* Password visibility toggles */
  $$("[data-pw-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.pwToggle);
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.textContent = show ? "Hide" : "Show";
      btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
      input.focus();
    });
  });

  /* Password strength meter (sign-up) */
  const strengthFill = $("#strengthFill"), strengthLabel = $("#strengthLabel");
  function updateStrength() {
    const v = $("#signupPassword").value;
    let score = 0;
    if (v.length >= 8) score++;
    if (/[a-z]/.test(v) && /[A-Z]/.test(v)) score++;
    if (/\d/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;
    const levels = [
      { w: "0%", c: "var(--error)", t: "Use 8+ characters with letters, numbers and a symbol." },
      { w: "25%", c: "var(--error)", t: "Weak password. Add more characters." },
      { w: "50%", c: "var(--amber)", t: "Fair password. Add numbers or a symbol." },
      { w: "75%", c: "var(--teal-bright)", t: "Good password." },
      { w: "100%", c: "var(--teal)", t: "Strong password." },
    ];
    const level = levels[score];
    strengthFill.style.transform = `scaleX(${score / 4})`;
    strengthFill.style.background = level.c;
    strengthLabel.textContent = v ? level.t : levels[0].t;
  }
  $("#signupPassword").addEventListener("input", updateStrength);

  function safeNext() {
    const n = new URLSearchParams(location.search).get("next") || "profile.html";
    return /^[a-z0-9\-]+\.html(\?.*)?$/i.test(n) ? n : "profile.html";
  }
  function finishLogin(user) {
    storeSet("worknest_user", user);
    try { sessionStorage.setItem("worknest_toast", "Welcome, " + user.name.split(" ")[0] + ". You are logged in."); } catch (e) { /* session storage unavailable */ }
    location.href = safeNext();
  }
  function todayText() {
    return new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }

  /* ---------- Log in ---------- */
  $("#loginPanel").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#loginEmail").value.trim().toLowerCase();
    const password = $("#loginPassword").value;
    const err = $("#loginError");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = "Please enter a valid email address."; $("#loginEmail").focus(); return; }
    if (!password) { err.textContent = "Please enter your password."; $("#loginPassword").focus(); return; }
    const accounts = storeGet("worknest_accounts", {});
    const account = accounts[email];
    if (!account) {
      err.textContent = "No account found for this email. Create one below.";
      switchTab("signup");
      $("#signupEmail").value = email;
      return;
    }
    if (account.password && account.password !== password) {
      err.textContent = "Incorrect password. Try again or reset it below.";
      $("#loginPassword").focus();
      return;
    }
    err.textContent = "";
    finishLogin({ name: account.name, email: email, phone: account.phone || "", since: account.since || todayText() });
  });
  $("#forgotLink").addEventListener("click", () => {
    toast("Password reset is a demo here. No account yet? Create one instead.");
  });

  /* ---------- Sign up ---------- */
  $("#signupPanel").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#signupName").value.trim();
    const email = $("#signupEmail").value.trim().toLowerCase();
    const phone = $("#signupPhone").value.replace(/\D/g, "");
    const password = $("#signupPassword").value;
    const confirm = $("#signupConfirm").value;
    const err = $("#signupError");
    if (name.length < 2) { err.textContent = "Please tell us your name."; $("#signupName").focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = "Please enter a valid email address."; $("#signupEmail").focus(); return; }
    if (phone.length < 10) { err.textContent = "Please enter a valid 10-digit phone number."; $("#signupPhone").focus(); return; }
    if (password.length < 8) { err.textContent = "Password must be at least 8 characters."; $("#signupPassword").focus(); return; }
    if (password !== confirm) { err.textContent = "Passwords do not match."; $("#signupConfirm").focus(); return; }
    if (!$("#signupTerms").checked) { err.textContent = "Please agree to the Privacy Policy and Terms of Service."; return; }
    const accounts = storeGet("worknest_accounts", {});
    if (accounts[email]) {
      err.textContent = "An account with this email already exists. Log in instead.";
      switchTab("login");
      $("#loginEmail").value = email;
      return;
    }
    const user = { name: name, email: email, phone: phone, since: todayText() };
    accounts[email] = { name: name, phone: phone, password: password, since: user.since };
    storeSet("worknest_accounts", accounts);
    finishLogin(user);
  });

  /* Social buttons (demo) */
  $$("[data-social]").forEach((b) => b.addEventListener("click", () => {
    toast(b.dataset.social + " sign-in is a demo here. Use email to continue.");
  }));
})();
