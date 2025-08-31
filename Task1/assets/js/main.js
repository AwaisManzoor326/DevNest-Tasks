(() => {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // Dynamic year
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile menu toggle with ARIA
  const menuBtn = $(".menu-toggle");
  const nav = $("#navlinks");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
      if (open) nav.querySelector("a")?.focus();
    });
  }

  // Form validation (accessible)
  const contactForm = $("#contactForm");
  const status = $("#formStatus");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        const firstInvalid = contactForm.querySelector(":invalid");
        firstInvalid?.focus();
        status.textContent = "Please fill all required fields correctly.";
        return;
      }
      // Fake submit to keep static
      status.textContent = "Thanks! Your message has been queued.";
      contactForm.reset();
    });
  }

  // Lightbox for gallery with keyboard support
  const dialog = $("#lightbox");
  const imgEl = $("#lightbox-img");
  const caption = $("#lightbox-caption");
  const closeBtn = $("#lightbox-close");

  if (dialog && imgEl && closeBtn) {
    $$(".gallery img").forEach((img) => {
      img.tabIndex = 0;
      const openPreview = () => {
        imgEl.src = img.currentSrc || img.src;
        caption.textContent =
          img.getAttribute("data-lightbox") || img.alt || "";
        dialog.showModal();
        closeBtn.focus();
      };
      img.addEventListener("click", openPreview);
      img.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          openPreview();
        }
      });
    });

    closeBtn.addEventListener("click", () => dialog.close());
    dialog.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") dialog.close();
    });
  }
})();
