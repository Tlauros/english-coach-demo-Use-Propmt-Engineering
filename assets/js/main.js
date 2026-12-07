/* ==========================================================================
   Site behaviour: WhatsApp links, mobile nav, active nav state, FAQ accordion.
   No dependencies.
   ========================================================================== */

// International format, digits only: country code + number, no "+", spaces or leading 00.
const WHATSAPP_NUMBER = "REPLACE_WITH_WHATSAPP_NUMBER";

// Used when an element has data-wa-message with no text.
const WHATSAPP_DEFAULT_MESSAGE = "Hello! I found your website and I would like to ask about English coaching.";

(function () {
  "use strict";

  function buildWhatsAppLink(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message || WHATSAPP_DEFAULT_MESSAGE)}`;
  }

  /* 1. WhatsApp links. Until this runs, each link points to contact.html. */
  function initWhatsApp() {
    if (!/^\d{8,15}$/.test(WHATSAPP_NUMBER)) {
      console.warn("WhatsApp number is not set. Edit WHATSAPP_NUMBER in assets/js/main.js");
    }
    document.querySelectorAll("[data-wa-message]").forEach((el) => {
      el.href = buildWhatsAppLink(el.dataset.waMessage);
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    });
  }

  /* 2. Mobile navigation */
  function initNav() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    const setOpen = (open) => {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
    });
    document.addEventListener("click", (e) => { if (!e.target.closest(".site-header")) setOpen(false); });
  }

  /* 3. Active navigation state (works with .html files and clean URLs) */
  function initActiveNav() {
    const slug = (path) => path.split("/").pop().replace(/\.html$/, "") || "index";
    const current = slug(window.location.pathname);
    document.querySelectorAll("#site-nav a[href]").forEach((link) => {
      if (slug(link.getAttribute("href")) === current) link.setAttribute("aria-current", "page");
    });
  }

  /* 4. FAQ accordion. Answers are visible without JavaScript. */
  function initFaq() {
    const buttons = document.querySelectorAll(".faq-q");
    const set = (button, open) => {
      button.setAttribute("aria-expanded", String(open));
      document.getElementById(button.getAttribute("aria-controls")).hidden = !open;
    };
    buttons.forEach((button) => {
      set(button, false);
      button.addEventListener("click", () => {
        const open = button.getAttribute("aria-expanded") !== "true";
        buttons.forEach((other) => set(other, false));
        set(button, open);
      });
    });
  }

  initWhatsApp();
  initNav();
  initActiveNav();
  initFaq();
})();
