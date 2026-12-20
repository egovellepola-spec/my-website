/* ============================================================
   OSHADHA VENON — Web Design & Development
   Vanilla JavaScript · No dependencies
   ============================================================ */
"use strict";

/* ------------------------------------------------------------
   CONFIGURATION — edit these values for production
   ------------------------------------------------------------ */
// Contact enquiry email — Oshadha Venon's Gmail address.
// Submitting the contact form opens Gmail compose (Google)
// in a new tab, addressed to this email.
const CONTACT_EMAIL = "egovellepola@gmail.com";

/* ------------------------------------------------------------
   PORTFOLIO PROJECTS
   To add a project, copy one object below and change its
   fields. `category` must match a filter button's data-filter:
   "web-design" | "ui-ux" | "development" | "responsive"
   ------------------------------------------------------------ */
const PROJECTS = [
  {
    title: "Aurora Studio — Brand Website",
    category: "web-design",
    categoryLabel: "Web Design",
    image: "assets/images/hero-workspace.png",
    alt: "Black and gold brand website design on a laptop in a premium workspace",
    description:
      "A premium brand website concept built around an elegant black and gold identity — refined typography, generous spacing and a calm, confident layout that puts the brand first.",
    includes: ["Brand-led homepage", "Elegant typography system", "Mobile-first layout", "Smooth scroll experience"],
    tags: ["Branding", "Layout", "Responsive"],
    meta: "Concept showcase",
  },
  {
    title: "Finora — App Interface Design",
    category: "ui-ux",
    categoryLabel: "UI / UX Design",
    image: "assets/images/uiux.png",
    alt: "UI and UX design workspace with tablet wireframes and an app mockup",
    description:
      "A clean app interface concept designed around clear flows and readable hierarchy — wireframes evolved into a polished, accessible design system with reusable components.",
    includes: ["User flow sketches", "Wireframes to high-fidelity UI", "Reusable component style", "Accessible colour contrast"],
    tags: ["Wireframing", "UI Kit", "Accessibility"],
    meta: "Concept showcase",
  },
  {
    title: "Atlas — Business Platform",
    category: "development",
    categoryLabel: "Development",
    image: "assets/images/development.png",
    alt: "Code editor with black and gold syntax highlighting on dual monitors",
    description:
      "A business website built with clean, semantic HTML, modern CSS and vanilla JavaScript — fast-loading, maintainable code with a reusable component structure.",
    includes: ["Semantic HTML structure", "Reusable CSS components", "Vanilla JavaScript interactions", "Optimised loading"],
    tags: ["HTML5", "CSS3", "JavaScript"],
    meta: "Concept showcase",
  },
  {
    title: "Nova — Responsive Showcase",
    category: "responsive",
    categoryLabel: "Responsive",
    image: "assets/images/responsive.png",
    alt: "The same website displayed responsively on laptop, tablet and phone",
    description:
      "One website, every screen. A responsive showcase demonstrating layouts that adapt gracefully from wide desktop monitors down to the smallest phones.",
    includes: ["Mobile-first breakpoints", "Fluid typography", "Touch-friendly targets", "Tested on all screen sizes"],
    tags: ["Responsive", "Mobile-first", "Cross-browser"],
    meta: "Concept showcase",
  },
  {
    title: "Maison — Portfolio Experience",
    category: "web-design",
    categoryLabel: "Web Design",
    image: "assets/images/uiux.png",
    alt: "Portfolio design sketches and interface mockups in black and gold",
    description:
      "A portfolio experience designed to let the work speak — large imagery, restrained colour and subtle motion that guides visitors through each project.",
    includes: ["Gallery-first layout", "Project filtering", "Elegant hover states", "Story-driven sections"],
    tags: ["Portfolio", "Minimal", "Motion"],
    meta: "Concept showcase",
  },
  {
    title: "Pulse — Landing Page Build",
    category: "development",
    categoryLabel: "Development",
    image: "assets/images/responsive.png",
    alt: "Landing page displayed across devices with a black and gold design",
    description:
      "A focused landing page build — one clear message, one clear action. Lightweight, SEO-friendly markup with performance kept front and centre.",
    includes: ["Conversion-focused layout", "SEO-friendly headings", "Lazy-loaded media", "Fast first paint"],
    tags: ["Landing Page", "SEO", "Performance"],
    meta: "Concept showcase",
  },
];

/* ------------------------------------------------------------
   Theme (dark / light) — persisted in localStorage.
   The initial theme is applied before first paint by the
   inline script in index.html <head>.
   ------------------------------------------------------------ */
const themeToggle = document.querySelector("[data-theme-toggle]");

function currentTheme() {
  return document.documentElement.dataset.theme || "dark";
}

function applyTheme(theme, { persist = true } = {}) {
  document.documentElement.dataset.theme = theme;
  if (themeToggle) {
    themeToggle.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
    );
    themeToggle.setAttribute("aria-pressed", String(theme === "light"));
  }
  if (persist) {
    try { localStorage.setItem("ov-theme", theme); } catch (e) { /* storage unavailable */ }
  }
}

applyTheme(currentTheme(), { persist: false });

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    applyTheme(currentTheme() === "dark" ? "light" : "dark");
  });
}

/* ------------------------------------------------------------
   Mobile navigation
   ------------------------------------------------------------ */
const menuToggle = document.querySelector("[data-menu-toggle]");
const mobileMenu = document.querySelector("[data-mobile-menu]");

function setMenu(open) {
  if (!menuToggle || !mobileMenu) return;
  menuToggle.setAttribute("aria-expanded", String(open));
  mobileMenu.classList.toggle("open", open);
  document.body.style.overflow = open ? "hidden" : "";
}

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () =>
    setMenu(menuToggle.getAttribute("aria-expanded") !== "true")
  );
  mobileMenu.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => setMenu(false))
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1180) setMenu(false);
  });
}

/* ------------------------------------------------------------
   Active navigation link highlighting
   ------------------------------------------------------------ */
const navLinks = document.querySelectorAll(".main-nav .nav-link, .mobile-menu .nav-link");
const sections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window && navLinks.length && sections.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) =>
            link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id)
          );
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach((s) => observer.observe(s));
}

/* ------------------------------------------------------------
   Scroll-reveal animations
   ------------------------------------------------------------ */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && revealEls.length) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}

/* ------------------------------------------------------------
   Portfolio — render, filter, details dialog
   ------------------------------------------------------------ */
const portfolioGrid = document.querySelector("[data-portfolio-grid]");
const filterBtns = document.querySelectorAll("[data-filter]");
const emptyState = document.querySelector("[data-portfolio-empty]");
const dialog = document.querySelector("[data-project-dialog]");

function projectCard(project, index) {
  const card = document.createElement("article");
  card.className = "project-card";
  card.dataset.category = project.category;
  card.style.animationDelay = index * 60 + "ms";

  card.innerHTML = `
    <div class="project-media">
      <img src="${project.image}" alt="${project.alt}" loading="lazy" decoding="async" width="800" height="400">
      <span class="project-cat">${project.categoryLabel}</span>
    </div>
    <div class="project-body">
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="card-tags">${project.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
      <div class="project-meta">
        <span>${project.meta}</span>
        <button type="button" class="project-open" data-project-index="${index}" aria-haspopup="dialog">
          View details
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </button>
      </div>
    </div>`;
  return card;
}

if (portfolioGrid) {
  PROJECTS.forEach((project, i) => portfolioGrid.appendChild(projectCard(project, i)));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      const filter = btn.dataset.filter;
      let visible = 0;
      portfolioGrid.querySelectorAll(".project-card").forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.hidden = !show;
        if (show) visible++;
      });
      if (emptyState) emptyState.hidden = visible !== 0;
    });
  });

  // Project details dialog
  if (dialog) {
    const closeBtn = dialog.querySelector("[data-dialog-close]");
    portfolioGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-project-index]");
      if (!btn) return;
      const p = PROJECTS[Number(btn.dataset.projectIndex)];
      if (!p) return;
      dialog.querySelector("[data-dialog-img]").src = p.image;
      dialog.querySelector("[data-dialog-img]").alt = p.alt;
      dialog.querySelector("[data-dialog-title]").textContent = p.title;
      dialog.querySelector("[data-dialog-desc]").textContent = p.description;
      dialog.querySelector("[data-dialog-cat]").textContent = p.categoryLabel;
      dialog.querySelector("[data-dialog-includes]").innerHTML =
        p.includes.map((item) => `<li>✦&nbsp; ${item}</li>`).join("");
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    });
    if (closeBtn) closeBtn.addEventListener("click", () => dialog.close());
    const dialogCta = dialog.querySelector("[data-dialog-cta]");
    if (dialogCta) dialogCta.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  }
}

/* ------------------------------------------------------------
   FAQ accordion
   ------------------------------------------------------------ */
document.querySelectorAll("[data-faq]").forEach((item) => {
  const btn = item.querySelector(".faq-q");
  const panel = item.querySelector(".faq-a");
  if (!btn || !panel) return;
  btn.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");
    // Close every other item for a tidy accordion.
    document.querySelectorAll("[data-faq].open").forEach((other) => {
      other.classList.remove("open");
      other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
      other.querySelector(".faq-a").style.maxHeight = null;
    });
    if (!isOpen) {
      item.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
});

/* ------------------------------------------------------------
   Contact form — validation + Gmail (Google) compose enquiry
   ------------------------------------------------------------ */
const form = document.querySelector("[data-contact-form]");
const formSuccess = document.querySelector("[data-form-success]");

if (form) {
  const fields = {
    name: form.querySelector("#cf-name"),
    email: form.querySelector("#cf-email"),
    type: form.querySelector("#cf-type"),
    details: form.querySelector("#cf-details"),
  };
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validateField(input) {
    const wrap = input.closest(".field");
    let valid = true;
    const value = input.value.trim();
    if (input === fields.name) valid = value.length >= 2;
    if (input === fields.email) valid = emailPattern.test(value);
    if (input === fields.type) valid = value !== "";
    if (input === fields.details) valid = value.length >= 10;
    wrap.classList.toggle("invalid", !valid);
    input.setAttribute("aria-invalid", String(!valid));
    return valid;
  }

  Object.values(fields).forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => {
      if (input.closest(".field").classList.contains("invalid")) validateField(input);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const results = Object.values(fields).map(validateField);
    const firstInvalid = Object.values(fields).find(
      (f) => f.closest(".field").classList.contains("invalid")
    );
    if (results.includes(false)) {
      if (firstInvalid) firstInvalid.focus();
      if (formSuccess) formSuccess.classList.remove("show");
      return;
    }

    const subject = `${fields.type.value} enquiry from ${fields.name.value.trim()}`;
    const body = [
      `Name: ${fields.name.value.trim()}`,
      `Email: ${fields.email.value.trim()}`,
      `Enquiry type: ${fields.type.value}`,
      "",
      "Project details:",
      fields.details.value.trim(),
    ].join("\n");

    // Open Gmail (Google) compose in a new tab with the enquiry pre-filled.
    const gmailUrl =
      "https://mail.google.com/mail/?view=cm&fs=1" +
      `&to=${encodeURIComponent(CONTACT_EMAIL)}` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    const opened = window.open(gmailUrl, "_blank", "noopener");
    if (!opened) {
      // Popup blocked — fall back to the visitor's default email app.
      window.location.href =
        `mailto:${CONTACT_EMAIL}` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;
    }

    if (formSuccess) formSuccess.classList.add("show");
    form.reset();
  });
}

/* ------------------------------------------------------------
   Footer year
   ------------------------------------------------------------ */
document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});
