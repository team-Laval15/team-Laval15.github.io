/* Page but.html : construit le portfolio de compétences à partir de BUT (js/but-data.js)

   Adresses : but.html#but2 ouvre une année, but.html#but2-c3 ouvre l'année
   et descend jusqu'à la compétence. Précédent / Suivant du navigateur fonctionnent. */
(function () {
  const typo = (s = "") => String(s).replace(/ ([?!:;»])/g, " $1").replace(/« /g, "« ");
  const esc = (s = "") => typo(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isTodo = (t) => !t || /^TODO/.test(t.trim());
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const tabs = document.getElementById("but-tabs");
  const root = document.getElementById("but-year");
  document.getElementById("year").textContent = new Date().getFullYear();

  function texte(t) {
    if (isTodo(t)) {
      const note = t && t.replace(/^TODO\s*:?\s*/, "");
      return `<p class="todo">À rédiger${note ? ` — ${esc(note)}` : ""}</p>`;
    }
    return `<p>${esc(t)}</p>`;
  }

  /* Type de fichier affiché à côté du nom (PDF, ZIP…) ; les liens externes n'en ont pas */
  function typeFichier(url) {
    if (/^https?:/.test(url)) return "";
    const ext = (url.split("?")[0].match(/\.([a-z0-9]+)$/i) || [])[1];
    return ext ? ext.toUpperCase() : "";
  }

  function fichiers(list) {
    if (!list || !list.length) return "";
    return `<ul class="trace__files">${list.map((f) => {
      if (!f.url) return `<li><span class="file file--absent">${esc(f.nom)} <em>à venir</em></span></li>`;
      const type = typeFichier(f.url);
      const ext = /^https?:/.test(f.url);
      return `<li><a class="file" href="${esc(f.url)}" target="_blank" rel="noopener">
        ${esc(f.nom)}${type ? ` <span class="file__type">${type}</span>` : ""}${ext ? ' <span class="file__type">↗</span>' : ""}
        <span class="visually-hidden">(s'ouvre dans un nouvel onglet)</span></a></li>`;
    }).join("")}</ul>`;
  }

  function trace(t) {
    // Trace prévue mais pas encore réalisée : carte compacte, sans les 3 colonnes
    if (t.prevu) {
      return `
      <article class="trace trace--prevue">
        <header class="trace__head">
          <h4>${esc(t.titre)}</h4>
          <span class="trace__prevu">Prévu · ${esc(t.prevu)}</span>
        </header>
        ${t.ac ? `<p class="trace__ac"><span class="mono">Apprentissage visé</span>${esc(t.ac)}</p>` : ""}
        ${t.methode ? `<p class="trace__note">${esc(t.methode)}</p>` : ""}
      </article>`;
    }
    return `
      <article class="trace">
        <header class="trace__head">
          <h4>${esc(t.titre)}</h4>
          ${t.contexte ? `<span class="trace__ctx">${esc(t.contexte)}</span>` : ""}
        </header>
        ${t.ac ? `<p class="trace__ac"><span class="mono">Apprentissage visé</span>${esc(t.ac)}</p>` : ""}
        ${fichiers(t.fichiers)}
        <div class="trace__grid">
          <div><h5>Méthode de réalisation</h5>${texte(t.methode)}</div>
          <div><h5>Ce que j'ai appris</h5>${texte(t.appris)}</div>
          <div><h5>Points d'amélioration</h5>${texte(t.amelioration)}</div>
        </div>
      </article>`;
  }

  function competence(y, c) {
    return `
      <section class="comp" id="${y.id}-c${c.num}" aria-labelledby="${y.id}-c${c.num}-titre">
        <header class="comp__head">
          <span class="comp__num mono" aria-hidden="true">C${c.num}</span>
          <div>
            <h3 id="${y.id}-c${c.num}-titre">${esc(c.nom)}</h3>
            ${c.niveau ? `<p class="comp__niveau">${esc(c.niveau)}</p>` : ""}
          </div>
        </header>
        <details class="comp__attendus">
          <summary>Apprentissages critiques du niveau (${c.attendus.length})</summary>
          <ul>${c.attendus.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
        </details>
        <div class="comp__traces">${c.traces.map(trace).join("")}</div>
      </section>`;
  }

  function renderYear(y) {
    const i = BUT.indexOf(y);
    const suivante = BUT[i + 1]; // BUT est rangé du plus récent au plus ancien
    root.setAttribute("aria-labelledby", `tab-${y.id}`);
    root.innerHTML = `
      <section class="year">
        <div class="year__pres">
          <h2>${esc(y.annee)} <span class="mono">${esc(y.periode)}</span>
            ${y.statut ? `<span class="year__statut">${esc(y.statut)}</span>` : ""}</h2>
          ${y.presentation.map(texte).join("")}
        </div>
        <nav class="year__toc" aria-label="Compétences de ${esc(y.annee)}">
          ${y.competences.map((c) => `<a href="#${y.id}-c${c.num}"><span class="mono">C${c.num}</span> ${esc(c.nom)}</a>`).join("")}
        </nav>
        ${y.competences.map((c) => competence(y, c)).join("")}
        <nav class="year__end" aria-label="Fin de l'année">
          <a href="#top" class="btn btn--ghost" data-top>↑ Haut de page</a>
          ${suivante ? `<a href="#${suivante.id}" class="btn btn--ghost">${esc(suivante.annee)} →</a>` : ""}
          <a href="index.html#contact" class="btn btn--primary">Me contacter</a>
        </nav>
      </section>`;
    tabs.querySelectorAll('[role="tab"]').forEach((b) => {
      const on = b.dataset.id === y.id;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on);
      b.tabIndex = on ? 0 : -1;
    });
    document.title = `${y.annee} — Portfolio de compétences — Elie Laval`;
  }

  tabs.innerHTML = BUT.map((y) =>
    `<button type="button" class="filter" role="tab" id="tab-${esc(y.id)}" aria-controls="but-year" data-id="${esc(y.id)}">${esc(y.annee)} <span>${esc(y.periode)}</span></button>`).join("");

  /* L'adresse décide de l'année (et éventuellement de la compétence) affichée */
  let courante = null;
  function fromHash(scroll) {
    const h = decodeURIComponent(location.hash.slice(1));
    const id = h.split("-")[0];
    const y = BUT.find((x) => x.id === id) || BUT[0];
    if (y !== courante) { renderYear(y); courante = y; }
    const cible = h.includes("-") && document.getElementById(h);
    if (cible) cible.scrollIntoView({ behavior: scroll && !reduceMotion ? "smooth" : "auto" });
  }

  function choisir(id, focus) {
    if (location.hash !== "#" + id) history.pushState(null, "", "#" + id);
    fromHash(false);
    if (focus) document.getElementById("tab-" + id).focus();
  }

  tabs.addEventListener("click", (e) => {
    const b = e.target.closest('[role="tab"]');
    if (b) choisir(b.dataset.id, false);
  });

  // Onglets au clavier : flèches gauche/droite, Début, Fin
  tabs.addEventListener("keydown", (e) => {
    const liste = [...tabs.querySelectorAll('[role="tab"]')];
    const i = liste.indexOf(document.activeElement);
    if (i < 0) return;
    const cible = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: liste.length - 1 }[e.key];
    if (cible === undefined) return;
    e.preventDefault();
    choisir(liste[(cible + liste.length) % liste.length].dataset.id, true);
  });

  // Liens internes : sommaire des compétences, « année suivante », haut de page
  root.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    if (a.hasAttribute("data-top")) {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      tabs.querySelector('[aria-selected="true"]').focus({ preventScroll: true });
      return;
    }
    const id = a.getAttribute("href").slice(1);
    history.pushState(null, "", "#" + id);
    if (id.includes("-")) {
      fromHash(true);
      const titre = document.getElementById(id + "-titre");
      if (titre) { titre.tabIndex = -1; titre.focus({ preventScroll: true }); }
    } else {
      fromHash(false);
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  });

  window.addEventListener("popstate", () => fromHash(false));
  window.addEventListener("hashchange", () => fromHash(false));

  fromHash(false);
})();
