(function () {
  "use strict";

  const D = PORTFOLIO;
  const LANGS = ["en", "vi"];
  const SECTIONS = ["about", "skills", "projects", "experience", "contact"];
  let lang = detectLang();

  /* ---------- helpers ---------- */

  function detectLang() {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(fromUrl)) return fromUrl;
    try {
      const saved = localStorage.getItem("lang");
      if (LANGS.includes(saved)) return saved;
    } catch (e) { /* storage blocked */ }
    return (navigator.language || "").toLowerCase().startsWith("vi") ? "vi" : "en";
  }

  // Pick the current language from { en, vi } objects; plain values pass through.
  function tr(v) {
    if (v && typeof v === "object" && !Array.isArray(v) && ("en" in v || "vi" in v)) {
      return v[lang] !== undefined ? v[lang] : v.en;
    }
    return v;
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  const ui = () => D.ui[lang];

  const ICONS = {
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    youtube: '<path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>',
    gamepad: '<rect x="2" y="6" width="20" height="12" rx="4"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15" cy="13" r="1"/><circle cx="18" cy="11" r="1"/>',
    mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    store: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    source: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    arrow: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'
  };

  function icon(name) {
    return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || "") + "</svg>";
  }

  function sectionTitle(id, index) {
    const num = String(index + 1).padStart(2, "0");
    return '<h2 class="section__title"><span class="section__num">' + num + "</span>" + esc(ui().sections[id]) + "</h2>";
  }

  // Optional crop focus for thumbnails that are not 16:9 (CSS object-position, e.g. "50% 30%").
  function thumbStyle(p) {
    return p.thumbPos ? ' style="object-position:' + esc(p.thumbPos) + '"' : "";
  }

  function socialLinks(extraClass) {
    const p = D.profile;
    const items = p.socials.filter((s) => s.url).map((s) =>
      '<a class="social ' + (extraClass || "") + '" href="' + esc(s.url) + '" target="_blank" rel="noopener" aria-label="' + esc(s.label) + '" title="' + esc(s.label) + '">' + icon(s.icon) + "</a>"
    );
    if (p.email) {
      items.push('<a class="social ' + (extraClass || "") + '" href="mailto:' + esc(p.email) + '" aria-label="Email" title="Email">' + icon("mail") + "</a>");
    }
    return items.join("");
  }

  /* ---------- renderers ---------- */

  function renderNav() {
    document.getElementById("nav-logo").innerHTML =
      '<span class="nav__logo-mark">' + esc(D.profile.initials) + '</span><span class="nav__logo-text">' + esc(D.profile.name) + "</span>";
    document.getElementById("nav-links").innerHTML = SECTIONS.map((id) =>
      '<li><a href="#' + id + '" data-section="' + id + '">' + esc(ui().nav[id]) + "</a></li>"
    ).join("");
    document.getElementById("nav-toggle").setAttribute("aria-label", ui().menu);
    document.querySelectorAll(".lang-switch__btn").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
  }

  function renderHero() {
    const p = D.profile;
    const cv = tr(p.cv);
    const stats = (D.stats || []).map((s) =>
      '<div class="stat"><span class="stat__value">' + esc(s.value) + '</span><span class="stat__label">' + esc(tr(s.label)) + "</span></div>"
    ).join("");

    document.getElementById("hero").innerHTML =
      '<div class="hero__text">' +
        (p.available ? '<span class="badge"><span class="badge__dot"></span>' + esc(ui().available) + "</span>" : "") +
        '<p class="hero__hi">' + esc(ui().hi) + "</p>" +
        '<h1 class="hero__name">' + esc(p.name) + "</h1>" +
        '<p class="hero__title">' + esc(tr(p.title)) + "</p>" +
        '<p class="hero__tagline">' + esc(tr(p.tagline)) + "</p>" +
        (tr(p.location) ? '<p class="hero__location">' + icon("pin") + esc(tr(p.location)) + "</p>" : "") +
        '<div class="hero__cta">' +
          '<a class="btn btn--primary" href="#projects">' + esc(ui().viewProjects) + icon("arrow") + "</a>" +
          (cv ? '<a class="btn btn--ghost" href="' + esc(cv) + '" target="_blank" rel="noopener" download>' + icon("download") + esc(ui().downloadCv) + "</a>" : "") +
        "</div>" +
        '<div class="hero__socials">' + socialLinks() + "</div>" +
      "</div>" +
      '<div class="hero__visual">' +
        '<div class="avatar"><img src="' + esc(p.avatar) + '" alt="' + esc(p.name) + '" width="320" height="320" /></div>' +
      "</div>" +
      (stats ? '<div class="stats">' + stats + "</div>" : "");
  }

  function renderAbout(i) {
    const paras = tr(D.about) || [];
    document.getElementById("about").innerHTML =
      sectionTitle("about", i) +
      '<div class="about card reveal">' + paras.map((t) => "<p>" + esc(t) + "</p>").join("") + "</div>";
  }

  function renderSkills(i) {
    document.getElementById("skills").innerHTML =
      sectionTitle("skills", i) +
      '<div class="skills">' +
        D.skills.map((g) =>
          '<div class="skill-group card reveal"><h3>' + esc(tr(g.group)) + '</h3><ul class="chips">' +
            g.items.map((s) => '<li class="chip">' + esc(tr(s)) + "</li>").join("") +
          "</ul></div>"
        ).join("") +
      "</div>";
  }

  function renderProjects(i) {
    document.getElementById("projects").innerHTML =
      sectionTitle("projects", i) +
      '<div class="projects">' +
        D.projects.map((p, idx) =>
          '<article class="project card reveal">' +
            '<button type="button" class="project__btn" data-project="' + idx + '" aria-label="' + esc(ui().details) + ": " + esc(tr(p.title)) + '">' +
              '<div class="project__thumb"><img src="' + esc(p.thumb) + '" alt="" loading="lazy"' + thumbStyle(p) + ' />' +
                (p.video ? '<span class="project__play">' + icon("play") + "</span>" : "") +
              "</div>" +
              '<div class="project__body">' +
                '<div class="project__meta"><span>' + esc(tr(p.role)) + "</span><span>" + esc(p.year) + "</span></div>" +
                '<h3 class="project__title">' + esc(tr(p.title)) + "</h3>" +
                '<p class="project__summary">' + esc(tr(p.summary)) + "</p>" +
                '<ul class="tags">' + p.tags.map((t) => "<li>" + esc(t) + "</li>").join("") + "</ul>" +
                '<span class="project__more">' + esc(ui().details) + icon("arrow") + "</span>" +
              "</div>" +
            "</button>" +
          "</article>"
        ).join("") +
      "</div>";
  }

  function renderExperience(i) {
    document.getElementById("experience").innerHTML =
      sectionTitle("experience", i) +
      '<ol class="timeline">' +
        D.experience.map((e) =>
          '<li class="timeline__item reveal">' +
            '<span class="timeline__period">' + esc(tr(e.period)) + "</span>" +
            '<h3 class="timeline__role">' + esc(tr(e.role)) + "</h3>" +
            '<p class="timeline__company">' + esc(tr(e.company)) + "</p>" +
            (e.summary ? '<p class="timeline__summary">' + esc(tr(e.summary)) + "</p>" : "") +
            '<ul class="timeline__details">' + (tr(e.details) || []).map((d) => "<li>" + esc(d) + "</li>").join("") + "</ul>" +
          "</li>"
        ).join("") +
      "</ol>";
  }

  function renderContact(i) {
    const p = D.profile;
    document.getElementById("contact").innerHTML =
      sectionTitle("contact", i) +
      '<div class="contact card reveal">' +
        "<h3>" + esc(ui().contactTitle) + "</h3>" +
        "<p>" + esc(ui().contactText) + "</p>" +
        '<div class="contact__actions">' +
          (p.email ? '<a class="btn btn--primary" href="mailto:' + esc(p.email) + '">' + icon("mail") + esc(p.email) + "</a>" : "") +
          (p.phone ? '<a class="btn btn--ghost" href="tel:' + esc(p.phone.replace(/\s+/g, "")) + '">' + icon("phone") + esc(p.phone) + "</a>" : "") +
          (tr(p.cv) ? '<a class="btn btn--ghost" href="' + esc(tr(p.cv)) + '" target="_blank" rel="noopener" download>' + icon("download") + esc(ui().downloadCv) + "</a>" : "") +
        "</div>" +
        '<div class="contact__socials">' + socialLinks("social--lg") + "</div>" +
      "</div>";
  }

  function renderFooter() {
    document.getElementById("footer").innerHTML =
      "<p>© " + new Date().getFullYear() + " " + esc(D.profile.name) + "</p><p>" + esc(ui().footer) + "</p>";
  }

  function renderAll() {
    document.documentElement.lang = lang;
    document.title = D.profile.name + " — " + tr(D.profile.title);
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = ui()[el.dataset.i18n]; });
    document.getElementById("modal-close").setAttribute("aria-label", ui().close);

    renderNav();
    renderHero();
    const renderers = { about: renderAbout, skills: renderSkills, projects: renderProjects, experience: renderExperience, contact: renderContact };
    SECTIONS.forEach((id, i) => renderers[id](i));
    renderFooter();
    observeReveal();
    observeSections();
  }

  /* ---------- project modal ---------- */

  const modal = document.getElementById("project-modal");
  const modalBody = document.getElementById("modal-body");

  function openProject(idx) {
    const p = D.projects[idx];
    if (!p) return;
    const L = ui().links;
    const linkBtns = ["play", "store", "source"].filter((k) => p.links && p.links[k]).map((k) =>
      '<a class="btn ' + (k === "play" ? "btn--primary" : "btn--ghost") + '" href="' + esc(p.links[k]) + '" target="_blank" rel="noopener">' + icon(k) + esc(L[k]) + "</a>"
    ).join("");
    const contributions = tr(p.contributions) || [];

    modalBody.innerHTML =
      (p.video
        ? '<div class="modal__media modal__media--video"><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(p.video) + '" title="' + esc(tr(p.title)) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>'
        : '<div class="modal__media"><img src="' + esc(p.thumb) + '" alt=""' + thumbStyle(p) + ' /></div>') +
      '<div class="modal__content">' +
        '<div class="project__meta"><span>' + esc(ui().role) + ": " + esc(tr(p.role)) + "</span><span>" + esc(p.year) + "</span></div>" +
        '<h3 class="modal__title" id="modal-title">' + esc(tr(p.title)) + "</h3>" +
        '<ul class="tags">' + p.tags.map((t) => "<li>" + esc(t) + "</li>").join("") + "</ul>" +
        "<p>" + esc(tr(p.description)) + "</p>" +
        (contributions.length ? "<h4>" + esc(ui().contributions) + '</h4><ul class="bullets">' + contributions.map((c) => "<li>" + esc(c) + "</li>").join("") + "</ul>" : "") +
        (linkBtns ? '<div class="modal__links">' + linkBtns + "</div>" : "") +
      "</div>";

    document.documentElement.classList.add("no-scroll");
    if (typeof modal.showModal === "function") modal.showModal();
    else modal.setAttribute("open", "");
  }

  function closeProject() {
    if (typeof modal.close === "function") modal.close();
    else modal.removeAttribute("open");
  }

  modal.addEventListener("close", () => {
    document.documentElement.classList.remove("no-scroll");
    modalBody.innerHTML = ""; // stops video playback
  });
  // Click on the dark backdrop closes the modal
  modal.addEventListener("click", (e) => { if (e.target === modal) closeProject(); });
  document.getElementById("modal-close").addEventListener("click", closeProject);

  document.getElementById("projects").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-project]");
    if (btn) openProject(Number(btn.dataset.project));
  });

  /* ---------- nav: mobile menu + language ---------- */

  const toggle = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    links.classList.toggle("is-open", open);
  }
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  links.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  document.querySelectorAll(".lang-switch__btn").forEach((b) => {
    b.addEventListener("click", () => {
      if (b.dataset.lang === lang) return;
      lang = b.dataset.lang;
      try { localStorage.setItem("lang", lang); } catch (e) { /* ignore */ }
      const url = new URL(location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.set("lang", lang);
        history.replaceState(null, "", url);
      }
      renderAll();
    });
  });

  /* ---------- scroll effects ---------- */

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let revealObserver = null;
  let sectionObserver = null;

  function observeReveal() {
    const els = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          revealObserver.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((el) => revealObserver.observe(el));
  }

  function observeSections() {
    if (!("IntersectionObserver" in window)) return;
    if (sectionObserver) sectionObserver.disconnect();
    sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        document.querySelectorAll("#nav-links a").forEach((a) => {
          a.classList.toggle("is-active", a.dataset.section === en.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    SECTIONS.forEach((id) => sectionObserver.observe(document.getElementById(id)));
  }

  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });

  renderAll();
  onScroll();

  // Content is rendered by JS, so jump to #section links (e.g. from the CV) after rendering.
  // Repeat once fonts/images finish loading, since they can shift the layout.
  function jumpToHash() {
    if (location.hash.length < 2) return;
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) target.scrollIntoView({ behavior: "instant", block: "start" });
  }
  requestAnimationFrame(jumpToHash);
  if (document.readyState === "complete") jumpToHash();
  else window.addEventListener("load", jumpToHash, { once: true });
})();
