/* ==========================================================================
   CRIC-O-BEAT — Shared Header, Footer, Crest SVG, Icon Set & Scroll Reveal
   Runs on every HTML page so navigation stays uniform across the multi-page site.
   ========================================================================== */

(function () {
  const DATA = window.ACADEMY_DATA || {};
  const BRAND = DATA.brand || {};
  const CONTACT = DATA.contact || {};

  const ICONS = {
    wicket: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20V6"/><path d="M12 20V6"/><path d="M17 20V6"/><path d="M6.5 6h4"/><path d="M13.5 6h4"/><path d="M4 20h16"/></svg>`,
    floodlight: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="7" rx="1.5"/><path d="M9 6.5h.01M12 6.5h.01M15 6.5h.01"/><path d="M12 10v11"/><path d="M8 21h8"/><path d="m7 10-3 4"/><path d="m17 10 3 4"/></svg>`,
    athlete: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="15" cy="5" r="2"/><path d="m4 17 5-2 2-4 4 1 3-3"/><path d="m10 15 2 6"/><path d="m6 11 4-2"/></svg>`,
    machine: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="10" height="8" rx="2"/><circle cx="16" cy="10" r="2"/><path d="M9 14l-2 6"/><path d="M13 14l2 6"/><path d="M19 10h2"/><path d="M4 20h16"/></svg>`,
    gear: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m14.5 4.5 5 5-9.8 9.8a2 2 0 0 1-2.8 0l-2.2-2.2a2 2 0 0 1 0-2.8z"/><path d="m17 7 3-3"/><circle cx="18" cy="18" r="3"/></svg>`,
    speedgun: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h11l2-3h3v6h-3l-2-1H9l-1 7H5l1-7H4z"/><path d="M21 5a7 7 0 0 1 0 10"/></svg>`,
    coach: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/><path d="M16 4l2 2 3-3"/></svg>`,
    nutrition: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6c2-3 6-3 7 1 1 5-3 13-7 13S4 12 5 7c1-4 5-4 7-1z"/><path d="M12 6V3"/></svg>`,
    physio: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>`,
    trophy: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12v5a6 6 0 0 1-12 0z"/><path d="M6 6H3v2a3 3 0 0 0 3 3"/><path d="M18 6h3v2a3 3 0 0 1-3 3"/><path d="M12 15v4"/><path d="M8 20h8"/></svg>`,
    calendar: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>`,
    shield: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>`,
    phone: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 11.2 19a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7A2 2 0 0 1 22 16.9z"/></svg>`,
    pin: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    clock: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
    mail: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
    instagram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg>`,
    whatsapp: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.4 0 .1 5.3.1 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.4-1.7a11.9 11.9 0 0 0 5.6 1.4h.1c6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.1-3.5-8.3ZM12 21.7a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.8 1 1-3.7-.2-.4a9.8 9.8 0 1 1 8.4 4.7Zm5.4-7.3c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.2l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.7-1.5-3.7-3.3-.3-.5.3-.4.8-1.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 1.8.8 2.5.8 3.4.7.5-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3Z"/></svg>`,
    userSilhouette: `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/></svg>`,
    menu: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
    close: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`
  };

  window.ACADEMY_ICONS = ICONS;

  window.getCrestSvg = function (className) {
    const uid = Math.random().toString(36).slice(2, 7);
    return `
      <svg class="${className}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="goldGrad-${uid}" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#f6df8c"/>
            <stop offset="50%" stop-color="#d4af37"/>
            <stop offset="100%" stop-color="#9e7a16"/>
          </linearGradient>
        </defs>
        <path d="M50 6L86 19V47C86 70 70 86 50 94C30 86 14 70 14 47V19L50 6Z" fill="#08162b" stroke="url(#goldGrad-${uid})" stroke-width="3.5"/>
        <path d="M50 13L79 23.5V46.5C79 65 65.5 79 50 86C34.5 79 21 65 21 46.5V23.5L50 13Z" stroke="url(#goldGrad-${uid})" stroke-width="1" opacity="0.55"/>
        <line x1="42" y1="29" x2="42" y2="63" stroke="url(#goldGrad-${uid})" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="50" y1="27" x2="50" y2="63" stroke="url(#goldGrad-${uid})" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="58" y1="29" x2="58" y2="63" stroke="url(#goldGrad-${uid})" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M31 70L69 30" stroke="url(#goldGrad-${uid})" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M69 70L31 30" stroke="url(#goldGrad-${uid})" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="50" cy="59" r="6" fill="url(#goldGrad-${uid})"/>
      </svg>
    `;
  };

  function getActivePage() {
    const file = window.location.pathname.split("/").pop();
    if (!file || file === "" || file === "/") return "index.html";
    return file.toLowerCase();
  }

  const NAV_ITEMS = [
    { href: "index.html", label: "Home" },
    { href: "about.html", label: "About" },
    { href: "booking.html", label: "Book Turf" },
    { href: "enrollment.html", label: "Academy Plans" },
    { href: "portal.html", label: "Portal Login" }
  ];

  function renderHeader() {
    const mount = document.getElementById("site-header");
    if (!mount) return;
    const active = getActivePage();

    const desktopLinks = NAV_ITEMS.map((item) => {
      const isActive = active === item.href;
      return `<li><a href="${item.href}" class="${isActive ? "active" : ""}" ${isActive ? 'aria-current="page"' : ""}>${item.label}</a></li>`;
    }).join("");

    const mobileLinks = NAV_ITEMS.map((item) => {
      const isActive = active === item.href;
      return `<li><a href="${item.href}" class="${isActive ? "active" : ""}" ${isActive ? 'aria-current="page"' : ""}><span>${item.label}</span><span aria-hidden="true">→</span></a></li>`;
    }).join("");

    mount.innerHTML = `
      <header class="site-header">
        <div class="container nav-inner">
          <a class="brand" href="index.html" aria-label="${BRAND.fullName || "Cric-O-Beat Cricket Academy"} Home">
            ${window.getCrestSvg("brand-crest")}
            <span class="brand-text">
              <span class="brand-name">${BRAND.displayTitle || "CRIC-O-BEAT"}</span>
              <span class="brand-sub">Cricket Academy</span>
            </span>
          </a>

          <nav aria-label="Main navigation">
            <ul class="nav-links">
              ${desktopLinks}
            </ul>
          </nav>

          <a href="enrollment.html" class="btn btn-gold btn-sm nav-cta-desktop">Enroll Now</a>

          <button type="button" class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Toggle navigation menu">
            ${ICONS.menu}
          </button>
        </div>
      </header>

      <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
        <ul>${mobileLinks}</ul>
        <div class="drawer-cta">
          <a href="enrollment.html" class="btn btn-gold">Enroll Now</a>
          <a href="${getWhatsAppUrl()}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">${ICONS.whatsapp}<span>WhatsApp Academy</span></a>
        </div>
      </div>
    `;

    const toggleBtn = document.getElementById("nav-toggle");
    const drawer = document.getElementById("mobile-drawer");

    function setOpen(open) {
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      toggleBtn.setAttribute("aria-expanded", String(open));
      toggleBtn.innerHTML = open ? ICONS.close : ICONS.menu;
    }

    toggleBtn.addEventListener("click", () => {
      setOpen(!drawer.classList.contains("open"));
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer.classList.contains("open")) {
        setOpen(false);
        toggleBtn.focus();
      }
    });
  }

  function getWhatsAppUrl() {
    const num = CONTACT.whatsappNumber || "918660065429";
    const msg = encodeURIComponent(CONTACT.whatsappMessage || "Hi Cric-O-Beat!");
    return `https://wa.me/${num}?text=${msg}`;
  }

  window.getWhatsAppUrl = getWhatsAppUrl;

  function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;
    const year = new Date().getFullYear();

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a class="brand" href="index.html">
                ${window.getCrestSvg("brand-crest")}
                <span class="brand-text">
                  <span class="brand-name">${BRAND.displayTitle || "CRIC-O-BEAT"}</span>
                  <span class="brand-sub">ESTD. ${BRAND.foundedYear || 2022}</span>
                </span>
              </a>
              <p><em>"${BRAND.tagline || ""}"</em></p>
              <div class="footer-socials">
                <a class="social-btn" href="${CONTACT.instagramUrl || "#"}" target="_blank" rel="noopener noreferrer" aria-label="Instagram ${CONTACT.instagramHandle || ""}">
                  ${ICONS.instagram}
                </a>
                <a class="social-btn" href="${getWhatsAppUrl()}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Cric-O-Beat">
                  ${ICONS.whatsapp}
                </a>
                <a class="social-btn" href="${CONTACT.phoneHref || "#"}" aria-label="Call ${CONTACT.phoneDisplay || ""}">
                  ${ICONS.phone}
                </a>
              </div>
            </div>

            <div class="footer-col">
              <h4>Explore</h4>
              <ul>
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About Us</a></li>
                <li><a href="booking.html">Book Turf Slot</a></li>
                <li><a href="enrollment.html">Academy Plans</a></li>
                <li><a href="portal.html">Portal Login</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Highlights</h4>
              <ul>
                <li>9 Turfs &amp; Natural Wickets</li>
                <li>Day &amp; Night Floodlights</li>
                <li>Bowling Machine &amp; Speed Gun</li>
                <li>State-Level Coaching Staff</li>
                <li>Physio &amp; Nutrition Support</li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Contact &amp; Ground</h4>
              <ul>
                <li>${CONTACT.address || ""}</li>
                <li>${CONTACT.address || ""}</li>
                <li><a href="about.html#branches" style="color: var(--gold-300); font-weight: 600;">3 Branches — View All Maps →</a></li>

                <li><a href="${CONTACT.phoneHref || "#"}">${CONTACT.phoneDisplay || ""}</a></li>
                <li><a href="${CONTACT.instagramUrl || "#"}" target="_blank" rel="noopener noreferrer">${CONTACT.instagramHandle || ""}</a></li>
                <li style="color: var(--gold-300); font-size: 0.84rem;">${CONTACT.hoursDisplay || ""}</li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© ${year} ${BRAND.fullName || "Cricobeat Cricket Academy"}. All rights reserved.</span>
            <span>${BRAND.cityLabel || "Bengaluru"} · ESTD. ${BRAND.foundedYear || 2022}</span>
          </div>
        </div>
      </footer>

      <a class="wa-float" href="${getWhatsAppUrl()}" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp with Cric-O-Beat">
        ${ICONS.whatsapp}
      </a>
    `;
  }

  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    initReveal();
  });
})();
               
