(function () {
  "use strict";

  const PORTFOLIO = [
    { category: "football", src: "football1.png", title: "MATCH DAY" },
    { category: "football", src: "football2.png", title: "MATCH DAY" },
    { category: "football", src: "football3.png", title: "MATCH DAY" },
    { category: "football", src: "football4.png", title: "MATCH DAY" },
    { category: "football", src: "football5.png", title: "MATCH DAY" },
    { category: "poster", src: "BMW M6 GT3.png", title: "BMW M6 GT3" },
    { category: "poster", src: "Drink Cocacola.png", title: "Drink Coca-Cola" },
    { category: "poster", src: "drink1.png", title: "Drink Promo" },
    { category: "poster", src: "Event 1.png", title: "MOM AND BABY DAY" },
    { category: "poster", src: "Event 2.png", title: "HAPPY KHMER NEW YEAR" },
    { category: "poster", src: "Menu.png", title: "Menu Design" },
    { category: "poster", src: "poster 2.png", title: "HONDA BEAT" },
    { category: "poster", src: "poster 3.png", title: "​ PRASAT PREAH VIHEAR" },
    { category: "poster", src: "poster1.png", title: "Poster Campaign" },
    { category: "poster", src: "Shoes run.png", title: "Shoes Run" },
    { category: "poster", src: "Starbaccks.png", title: "Starbucks" },
    { category: "wishing", src: "wish 1.jpg", title: "Wishing Card " },
    { category: "wishing", src: "wishing 2.jpg", title: "Wishing Card " },
    { category: "wishing", src: "wishing 3.jpg", title: "Wishing Card " },
    { category: "wishing", src: "wishing 4.jpg", title: "Wishing Card " },
  ];

  function assetPath(path) {
    return encodeURI(path).replace(/#/g, "%23");
  }

  function labelFor(category) {
    if (category === "football") return "Football";
    if (category === "poster") return "Poster";
    return "Wishing";
  }

  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const mainNav = document.querySelector(".main-nav");
  const navLinks = document.querySelectorAll(".main-nav a");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const workGrid = document.getElementById("workGrid");
  const contactForm = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");
  const yearEl = document.getElementById("year");
  const cursorGlow = document.querySelector(".cursor-glow");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  let workCards = [];
  let activeFilter = "all";

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function buildPortfolio() {
    if (!workGrid) return;

    const fragment = document.createDocumentFragment();

    PORTFOLIO.forEach((item) => {
      const card = document.createElement("article");
      card.className = "work-card";
      card.dataset.category = item.category;

      const visual = document.createElement("div");
      visual.className = "work-card-visual";

      const img = document.createElement("img");
      img.src = assetPath(item.src);
      img.alt = item.title;
      img.loading = "lazy";

      const badge = document.createElement("span");
      badge.className = "work-card-badge";
      badge.textContent = labelFor(item.category);

      visual.appendChild(img);
      visual.appendChild(badge);

      const body = document.createElement("div");
      body.className = "work-card-body";

      const title = document.createElement("h3");
      title.textContent = item.title;

      const hint = document.createElement("p");
      hint.textContent = "Click to view full size";

      body.appendChild(title);
      body.appendChild(hint);

      card.appendChild(visual);
      card.appendChild(body);

      card.addEventListener("click", () => openLightbox(item));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(item);
        }
      });
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");

      fragment.appendChild(card);
    });

    workGrid.appendChild(fragment);
    workCards = Array.from(workGrid.querySelectorAll(".work-card"));
    applyFilter(activeFilter);
    initReveal(workCards);
  }

  function initReveal(elements) {
    elements.forEach((el) => el.classList.add("reveal"));

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => revealObserver.observe(el));
  }

  function applyFilter(filter) {
    activeFilter = filter;

    filterBtns.forEach((btn) => {
      const isActive = btn.dataset.filter === filter;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    workCards.forEach((card) => {
      const category = card.dataset.category;
      const show = filter === "all" || category === filter;
      card.classList.toggle("is-hidden", !show);
    });
  }

  function openLightbox(item) {
    if (!lightbox || !lightboxImg) return;

    lightboxImg.src = assetPath(item.src);
    lightboxImg.alt = item.title;
    if (lightboxCaption) {
      lightboxCaption.textContent = item.title + " · " + labelFor(item.category);
    }
    lightbox.hidden = false;
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;

    lightbox.hidden = true;
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
    document.body.classList.remove("lightbox-open");
  }

  buildPortfolio();

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyFilter(btn.dataset.filter || "all");
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });

  function updateActiveNav() {
    const sections = document.querySelectorAll("section[id]");
    const scrollY = window.scrollY + 120;
    let current = "home";

    sections.forEach((section) => {
      if (section.offsetTop <= scrollY) {
        current = section.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (!href || href.charAt(0) !== "#") return;
      link.classList.toggle("is-active", href.slice(1) === current);
    });
  }

  function onScroll() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
    }
    updateActiveNav();
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const open = navToggle.classList.toggle("is-open");
      mainNav.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.classList.remove("is-open");
        mainNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  if (contactForm && formNote) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      formNote.textContent = "";
      formNote.className = "form-note";

      const nameInput = contactForm.elements.namedItem("name");
      const name =
        nameInput && "value" in nameInput ? String(nameInput.value).trim() : "";

      if (!name) {
        formNote.textContent = "Please enter your name.";
        formNote.classList.add("is-error");
        return;
      }

      formNote.textContent =
        "Thanks, " +
        name +
        "! Your message was saved locally (demo). Connect a form service when you're ready to go live.";
      formNote.classList.add("is-success");
      contactForm.reset();
    });
  }

  if (cursorGlow && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.body.classList.add("has-cursor");

    document.addEventListener("mousemove", (e) => {
      cursorGlow.style.left = e.clientX + "px";
      cursorGlow.style.top = e.clientY + "px";
    });
  }

  initReveal(
    document.querySelectorAll(
      ".section-title, .about-text, .about-photo-wrap, .skill-card, .contact-inner"
    )
  );
})();
