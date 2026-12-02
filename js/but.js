/* Page but.html : construit le portfolio de compétences à partir de BUT (js/but-data.js) */
(function () {
  const typo = (s = "") => String(s).replace(/ ([?!:;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");
  const esc = (s = "") => typo(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isTodo = (t) => !t || /^TODO/.test(t.trim());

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

  function fichiers(list) {
    if (!list || !list.length) return "";
    return `<ul class="trace__files">${list.map((f) => f.url
      ? `<li><a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.nom)}</a></li>`
      : `<li><span>${esc(f.nom)}</span></li>`).join("")}</ul>`;
  }

  function trace(t) {
    return `
      <article class="trace">
        <header class="trace__head">
          <h4>${esc(t.titre)}</h4>
          ${t.contexte ? `<span class="trace__ctx">${esc(t.contexte)}</span>` : ""}
        </header>
        ${t.ac ? `<p class="trace__ac"><span class="mono">Compétence visée</span>${esc(t.ac)}</p>` : ""}
        ${fichiers(t.fichiers)}
        <div class="trace__grid">
          <div><h5>Méthode de réalisation</h5>${texte(t.methode)}</div>
          <div><h5>Ce que j'ai appris</h5>${texte(t.appris)}</div>
          <div><h5>Points d'amélioration</h5>${texte(t.amelioration)}</div>
        </div>
      </article>`;
  }

  function competence(c) {
    return `
      <section class="comp" id="c${c.num}">
        <header class="comp__head">
          <span class="comp__num mono">C${c.num}</span>
          <div>
            <h3>${esc(c.nom)}</h3>
            ${c.niveau ? `<p class="comp__niveau">${esc(c.niveau)}</p>` : ""}
          </div>
        </header>
        <details class="comp__attendus">
          <summary>Apprentissages attendus (${c.attendus.length})</summary>
          <ul>${c.attendus.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
        </details>
        <div class="comp__traces">${c.traces.map(trace).join("")}</div>
      </section>`;
  }

  function renderYear(y) {
    root.innerHTML = `
      <section class="year">
        <div class="year__pres">
          <h2>${esc(y.annee)} <span class="mono">${esc(y.periode)}</span>
            ${y.statut ? `<span class="year__statut">${esc(y.statut)}</span>` : ""}</h2>
          ${y.presentation.map(texte).join("")}
        </div>
        <nav class="year__toc" aria-label="Compétences">
          ${y.competences.map((c) => `<a href="#c${c.num}"><span class="mono">C${c.num}</span> ${esc(c.nom)}</a>`).join("")}
        </nav>
        ${y.competences.map(competence).join("")}
      </section>`;
    tabs.querySelectorAll("button").forEach((b) => {
      const on = b.dataset.id === y.id;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on);
    });
    document.title = `${y.annee} — Portfolio de compétences — Elie Laval`;
  }

  tabs.innerHTML = BUT.map((y) =>
    `<button class="filter" role="tab" data-id="${esc(y.id)}">${esc(y.annee)} <span>${esc(y.periode)}</span></button>`).join("");

  function fromHash() {
    const id = location.hash.slice(1);
    return BUT.find((y) => y.id === id) || BUT[0];
  }

  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    history.replaceState(null, "", "#" + b.dataset.id);
    renderYear(BUT.find((y) => y.id === b.dataset.id));
  });

  // Les liens #c1, #c2… défilent vers la compétence sans changer d'année
  root.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#c"]');
    if (!a) return;
    e.preventDefault();
    document.querySelector(a.getAttribute("href")).scrollIntoView({ behavior: "smooth" });
  });

  renderYear(fromHash());
})();
