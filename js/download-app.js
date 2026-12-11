/* WorkNest shared component: Download App section.
   Included on every page via <div data-download-app></div> + this script.
   Renders one identical section (store badges, QR-style code, phone mockup)
   so the markup and styles live in exactly one place. */
(function () {
  "use strict";
  var hosts = document.querySelectorAll("[data-download-app]");
  if (!hosts.length) return;

  var APPLE_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.36 12.76c0-2.3 1.88-3.4 1.97-3.45-1.07-1.57-2.72-1.78-3.3-1.8-1.4-.14-2.74.82-3.45.82-.72 0-1.83-.8-3.02-.78-1.55.04-2.98.9-3.78 2.28-1.62 2.8-.42 6.94 1.16 9.44.77 1.2 1.7 2.55 2.92 2.5 1.17-.05 1.62-.76 3.04-.76s1.83.76 3.07.74c1.27-.02 2.08-1.15 2.85-2.36.9-1.4 1.27-2.75 1.29-2.82-.03-.01-2.48-.95-2.51-3.81ZM14.18 5.06c.64-.78 1.07-1.86.95-2.94-1.04.04-2.3.69-3.05 1.57-.67.78-1.26 2.02-1.1 3.22 1.16.09 2.34-.59 3.2-1.85Z"/></svg>';
  var PLAY_ICON = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="#00D7FE" d="M4 3.8v16.4c0 .7.8 1.1 1.4.7L15 12.7c.5-.4.5-1.2 0-1.6L5.4 3.1C4.8 2.7 4 3.1 4 3.8Z"/><path fill="#FFCE00" d="m16.4 10.6-1.4 1.4 1.4 1.4 4.1-2.3c.6-.3.6-1.1 0-1.5l-4.1-2.3Z"/><path fill="#FF3A44" d="M4 3.8v16.4c0 .7.8 1.1 1.4.7L15.4 13 5.4 3.1C4.8 2.7 4 3.1 4 3.8Z" opacity="0"/><path fill="#00F076" d="m15 12.7-9.6 8.9c.4.4 1 .4 1.5.1l8.4-4.8c.6-.3.6-1.2 0-1.6l-.3-.6Z"/><path fill="#FF3A44" d="m15 12.7 1.4 1.3 4.1 2.3c.6.3.6 1.2 0 1.6l-4.1-2.3L15 12.7Z" opacity="0"/></svg>';
  var LOGO_MARK = '<span class="dl-logo-mark" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M6 22c3.2-6.4 6.4-9.6 10-9.6 3.8 0 6.4 2.7 6.4 6.4 0 4.3-3.2 7.4-8.6 7.4-3.2 0-5.4-1.3-7.8-4.2Z" stroke="#F5A524" stroke-width="2.3" stroke-linecap="round"/><path d="M6 22c2.4 1.2 7.4 2 10.6-1.2" stroke="#0C2B26" stroke-width="2.3" stroke-linecap="round"/></svg></span>';

  var HTML = `
  <section class="download-app" aria-labelledby="dlAppTitle">
    <div class="dl-inner">
    <div class="dl-copy">
      <h2 id="dlAppTitle">Get the <span class="dl-accent">#1 App</span> for <span class="dl-glow">Modern Workspaces</span></h2>
      <p class="dl-text">Book tours, manage your passes and check in from your phone. Your bookings, passes and profile stay in sync with the website.</p>
      <div class="dl-stores">
        <a class="dl-tour-btn" href="index.html#trending">Book a free tour</a>
        <a class="dl-store-btn" href="https://www.apple.com/app-store/" target="_blank" rel="noopener" aria-label="Download the WorkNest app on the App Store">
          ${APPLE_ICON}
          <span><small>Download on the</small><strong>App Store</strong></span>
        </a>
        <a class="dl-store-btn" href="https://play.google.com/store" target="_blank" rel="noopener" aria-label="Get the WorkNest app on Google Play">
          ${PLAY_ICON}
          <span><small>Get it on</small><strong>Google Play</strong></span>
        </a>
      </div>
      <div class="dl-proof-row">
        <div class="dl-qr-card">
          <img class="dl-qr-img" src="https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=0&color=0C2B26&data=https://www.apple.com/app-store/" alt="QR code to download the WorkNest app" width="118" height="118" loading="lazy" />
          <span>Scan to download</span>
        </div>
        <div>
          <p class="dl-trusted">Trusted by 12,000+ members</p>
          <p class="dl-proof"><span class="dl-stars" aria-hidden="true">★★★★★</span><span><strong>4.9/5</strong> member rating</span></p>
        </div>
      </div>
    </div>
    <div class="dl-phone-wrap" aria-hidden="true">
      <span class="dl-float-card fc1"><img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=400&auto=format&fit=crop" alt="" /></span>
      <span class="dl-float-card fc2"><img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=400&auto=format&fit=crop" alt="" /></span>
      <div class="dl-phone">
        <div class="dl-screen">
          <div class="dl-appbar">${LOGO_MARK}<span>WorkNest</span><span class="dl-bell"></span></div>
          <div class="dl-app-photo">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop" alt="" />
            <div class="dl-app-overlay">
              <div class="dl-app-price"><strong>₹8,500</strong><small>/month</small><span class="dl-app-btn">Book tour</span></div>
            </div>
          </div>
          <div class="dl-app-nav"><span class="on"></span><span></span><span></span><span></span></div>
        </div>
      </div>
    </div>
    </div>
  </section>`;

  hosts.forEach(function (host) { host.innerHTML = HTML; });

})();
