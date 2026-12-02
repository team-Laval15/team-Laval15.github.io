/* =========================================================================
   Construit la page d'accueil à partir de PORTFOLIO (js/data.js)
   ========================================================================= */

const $ = (sel) => document.querySelector(sel);
/* Typographie française : espace insécable avant ? ! : ; » et après «
   (évite qu'un « ? » se retrouve seul en début de ligne) */
const typo = (s = "") => String(s).replace(/ ([?!:;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");
const esc = (s = "") => typo(s).replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* Icônes des passions (SVG simples, trait) */
const ICONES = {
  etoile:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l2.4 5.6L20 9.3l-4.3 3.9 1.2 5.8L12 16l-4.9 3 1.2-5.8L4 9.3l5.6-.7z"/></svg>',
  montagne: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 20l6-10 4 6 3-4 5 8z"/><circle cx="17" cy="6" r="2"/></svg>',
  manette:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="16" cy="11.5" r=".8" fill="currentColor"/><circle cx="18" cy="13.5" r=".8" fill="currentColor"/></svg>',
  anime:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
  photo:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  torii:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 5c3 1 15 1 18 0M5 9h14M7 6v15M17 6v15M12 6.5V9"/></svg>',
  voiture:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 15l2-5 3-2h7l4 3 2 1v3H3z"/><circle cx="7" cy="16" r="1.8"/><circle cx="17" cy="16" r="1.8"/></svg>'
};

/* Un texte vide ou qui commence par "TODO" n'est jamais affiché */
const isTodo = (t) => !t || /^\s*TODO/.test(String(t));
const ok = (t) => !isTodo(t);
const okUrl = (u) => !!u && !/TODO/.test(u);

/* Masque une section (et son lien dans la nav) quand elle n'a rien à montrer */
function hideSection(id) {
  const sec = document.getElementById(id);
  if (sec) sec.hidden = true;
  document.querySelectorAll(`.nav__links a[href="#${id}"]`).forEach((a) => { a.hidden = true; });
}

function chips(list) {
  return `<div class="chips">${list.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>`;
}

/* ---------- Rendu des sections ---------- */
function renderHero(p) {
  $("#hero-name").textContent = p.nom;
  const tagline = $("#hero-tagline");
  if (ok(p.tagline)) tagline.textContent = typo(p.tagline); else tagline.hidden = true;
  const dispo = $("#hero-dispo");
  if (ok(p.dispo)) dispo.querySelector("span").textContent = typo(p.dispo); else dispo.hidden = true;
  const cv = $("#hero-cv");
  if (okUrl(p.cv)) { cv.href = p.cv; cv.hidden = false; }
}

function renderAbout(a) {
  const paras = a.paragraphes.filter(ok);
  const faits = a.faits.filter((f) => ok(f.valeur));
  if (!paras.length && !faits.length) return hideSection("apropos");
  $("#about-text").innerHTML = paras.map((t) => `<p>${esc(t)}</p>`).join("");
  $("#about-facts").innerHTML = faits
    .map((f) => `<li><span>${esc(f.label)}</span>${esc(f.valeur)}</li>`).join("");
  if (!faits.length) $("#about-facts").hidden = true;
}

function renderSkills(list) {
  list = list.filter((c) => c.items && c.items.length);
  if (!list.length) return hideSection("competences");
  $("#skills").innerHTML = list.map((c) => `
    <div class="skill-card reveal">
      <h3>${esc(c.categorie)}</h3>
      ${chips(c.items)}
    </div>`).join("");
}

const FILTRES_A_PARTIR_DE = 6; // en dessous, les filtres n'aident pas

function renderProjects(list) {
  list = list.filter((p) => ok(p.titre));
  if (!list.length) return hideSection("projets");
  $("#projects").innerHTML = list.map((p) => `
    <a class="project-card reveal" href="projet.html?id=${encodeURIComponent(p.id)}" data-tags="${esc(p.tags.join("|"))}">
      ${p.image ? `<div class="project-card__img"><img src="${esc(p.image)}" alt="" loading="lazy"></div>` : ""}
      <div class="project-card__body">
        <span class="project-card__ctx">${esc(p.contexte)}</span>
        <h3>${esc(p.titre)}</h3>
        ${ok(p.resume) ? `<p>${esc(p.resume)}</p>` : ""}
        ${chips(p.tags)}
      </div>
    </a>`).join("");

  // Filtres générés automatiquement à partir des tags, seulement s'il y a assez de projets
  const filters = $("#filters");
  if (list.length < FILTRES_A_PARTIR_DE) { filters.hidden = true; return; }
  // Seulement les technos partagées par au moins 2 projets (5 filtres max, les plus fréquentes)
  const freq = {};
  list.forEach((p) => p.tags.forEach((t) => { freq[t] = (freq[t] || 0) + 1; }));
  const communs = Object.keys(freq).filter((t) => freq[t] >= 2)
    .sort((a, b) => freq[b] - freq[a]).slice(0, 5);
  if (!communs.length) { filters.hidden = true; return; }
  const tags = ["Tous", ...communs];
  filters.innerHTML = tags.map((t, i) =>
    `<button type="button" class="filter${i === 0 ? " is-active" : ""}" data-tag="${esc(t)}" aria-pressed="${i === 0}">${esc(t)}</button>`).join("");

  filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    filters.querySelectorAll(".filter").forEach((b) => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-pressed", b === btn);
    });
    const tag = btn.dataset.tag;
    document.querySelectorAll(".project-card").forEach((card) => {
      const show = tag === "Tous" || card.dataset.tags.split("|").includes(tag);
      card.classList.toggle("is-hidden", !show);
    });
  });
}

function renderTimeline(list) {
  list = list.filter((e) => ok(e.titre));
  if (!list.length) return hideSection("parcours");
  $("#timeline").innerHTML = list.map((e) => `
    <li class="reveal">
      ${ok(e.periode) ? `<span class="timeline__date">${esc(e.periode)}</span>` : ""}
      <h3>${esc(e.titre)}</h3>
      ${ok(e.lieu) ? `<span class="timeline__lieu">${esc(e.lieu)}</span>` : ""}
      ${ok(e.texte) ? `<p>${esc(e.texte)}</p>` : ""}
    </li>`).join("");
}

function renderPassions(list) {
  list = list.filter((p) => ok(p.titre));
  if (!list.length) return hideSection("passions");
  $("#passions-list").innerHTML = list.map((p) => `
    <div class="passion reveal">
      ${(ICONES[p.icone] || ICONES.etoile).replace("<svg ", '<svg aria-hidden="true" ')}
      <h3>${esc(p.titre)}</h3>
      ${ok(p.texte) ? `<p>${esc(p.texte)}</p>` : ""}
    </div>`).join("");
}

function renderContact(c, profil) {
  const texte = $("#contact-text");
  if (ok(c.texte)) texte.textContent = typo(c.texte); else texte.hidden = true;

  const email = okUrl(c.email) && c.email.includes("@") ? c.email : "";
  const mail = $("#contact-email");
  if (email) { mail.href = `mailto:${email}`; mail.textContent = email; } else mail.hidden = true;

  const liens = [];
  if (email) liens.push({ label: "M'écrire", url: `mailto:${email}` });
  if (okUrl(profil.cv)) liens.push({ label: "Télécharger mon CV", url: profil.cv });
  c.liens.filter((l) => okUrl(l.url)).forEach((l) => liens.push(l));

  $("#contact-links").innerHTML = liens.map((l, i) => `
    <a class="btn ${i === 0 ? "btn--primary" : "btn--ghost"}" href="${esc(l.url)}"
       ${l.url.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${esc(l.label)}</a>`).join("");
}

/* ---------- Interactions ---------- */
function setupNav() {
  const nav = $(".nav"), toggle = $(".nav__toggle"), links = $(".nav__links");

  window.addEventListener("scroll", () => nav.classList.toggle("is-scrolled", window.scrollY > 20), { passive: true });

  // Menu mobile : fermé = hors écran ET inaccessible au clavier (inert)
  const mobile = window.matchMedia("(max-width: 820px)");
  function setOpen(open) {
    links.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    links.inert = mobile.matches && !open;
  }
  setOpen(false);
  mobile.addEventListener("change", () => setOpen(false));

  toggle.addEventListener("click", () => setOpen(!links.classList.contains("is-open")));
  links.addEventListener("click", (e) => { if (e.target.tagName === "A") setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && links.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
  });

  // Lien actif selon la section visible
  const navLinks = [...links.querySelectorAll("a")];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));
}

function setupReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal, .section__title").forEach((el) => {
    el.classList.add("reveal");
    io.observe(el);
  });
}

/* ---------- Lancement ---------- */
renderHero(PORTFOLIO.profil);
renderAbout(PORTFOLIO.apropos);
renderSkills(PORTFOLIO.competences);
renderProjects(PORTFOLIO.projets);
renderTimeline(PORTFOLIO.parcours);
renderPassions(PORTFOLIO.passions);
renderContact(PORTFOLIO.contact, PORTFOLIO.profil);
setupNav();
setupReveal();
$("#year").textContent = new Date().getFullYear();
