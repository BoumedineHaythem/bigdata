/* Révision Big Data — navigation, thème, progression, recherche.
   Fonctionne en local (file://), sans serveur. */
(function () {
  "use strict";

  var ROOT = document.body.getAttribute("data-root") || "";
  var PAGE = document.body.getAttribute("data-page") || "";
  var STORE = "bd-revision-v1";

  // ---------- Stockage ----------
  function load() {
    try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; }
  }
  function save(s) {
    try { localStorage.setItem(STORE, JSON.stringify(s)); } catch (e) { /* stockage indisponible */ }
  }
  var state = load();
  state.mastered = state.mastered || {};

  // ---------- Thème ----------
  var theme = state.theme || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);

  // ---------- Pages du site ----------
  var NAV = [
    { group: "Commencer", items: [
      { id: "accueil", t: "Tableau de bord", u: "index.html" },
      { id: "methodes", t: "Méthodes d'exercices", u: "methodes.html" },
      { id: "memo", t: "Mémo visuel", u: "memo.html" },
      { id: "fiche", t: "Fiche de révision", u: "fiche.html" },
      { id: "script", t: "Script audio", u: "script.html" }
    ]},
    { group: "Cours", items: [
      { id: "bigdata-intro", t: "Big Data : concepts", u: "cours/bigdata-intro.html" },
      { id: "hadoop", t: "Hadoop, HDFS, MapReduce", u: "cours/hadoop.html" },
      { id: "dw-intro", t: "Entrepôt de données", u: "cours/dw-intro.html" },
      { id: "modelisation", t: "Modélisation", u: "cours/modelisation.html" },
      { id: "etl", t: "Alimentation (ETL)", u: "cours/etl.html" },
      { id: "olap", t: "OLAP et SQL analytique", u: "cours/olap.html" }
    ]},
    { group: "Examens récents", items: [
      { id: "ex-2025", t: "Examen type 2025-2026", u: "examens/2025-2026-type.html" },
      { id: "ex-2024n", t: "Examen 2024-2025", u: "examens/2024-2025.html" },
      { id: "ex-2024", t: "Rattrapage 2024-2025", u: "examens/2024-2025-ratt.html" },
      { id: "ex-2023", t: "Examen 2023-2024", u: "examens/2023-2024.html" }
    ]},
    { group: "Anciens sujets", items: [
      { id: "ex-2018", t: "Examen 2018-2019", u: "examens/2018-2019.html" },
      { id: "ex-ventes", t: "Sujet : ventes commerciales", u: "examens/sujet-ventes.html" },
      { id: "ex-laitiers", t: "Sujet : produits laitiers", u: "examens/sujet-laitiers.html" },
      { id: "ex-resto", t: "Sujet : Allo jibli", u: "examens/sujet-restaurant.html" }
    ]},
    { group: "S'entraîner", items: [
      { id: "entrainement", t: "Entraînement illimité", u: "entrainement.html" },
      { id: "examen-blanc", t: "Examen blanc", u: "examen-blanc.html" },
      { id: "cartes", t: "Cartes de rappel", u: "cartes.html" },
      { id: "quiz", t: "Quiz", u: "quiz.html" },
      { id: "jeu", t: "Jeu : le NameNode", u: "jeu.html" },
      { id: "exercices", t: "Exercices corrigés", u: "exercices.html" }
    ]}
  ];
  window.BD_NAV = NAV;

  // ---------- Progression ----------
  // Compte les sections maîtrisées d'une page (total enregistré quand la page est visitée).
  function pagePct(id) {
    var m = state.mastered[id];
    var total = (window.BD_TOTALS || {})[id] || (state.totals || {})[id];
    if (!total) return null;
    var n = m ? Object.keys(m).length : 0;
    return Math.round((n / total) * 100);
  }
  window.BD_pagePct = pagePct;

  function buildNav() {
    var side = document.createElement("nav");
    side.className = "side";
    side.setAttribute("aria-label", "Sommaire du site");
    var html = '<a class="brand" href="' + ROOT + 'index.html"><strong>Révision Big Data</strong><span>M2 WIC · examen</span></a>';
    html += '<div class="search"><label class="sr" for="q" style="position:absolute;left:-9999px">Rechercher</label>' +
      '<input id="q" type="search" placeholder="Rechercher (ex. NameNode)" autocomplete="off"><div class="results" hidden></div></div>';
    NAV.forEach(function (g) {
      html += "<h2>" + g.group + "</h2><ul>";
      g.items.forEach(function (it) {
        var pct = pagePct(it.id);
        html += '<li><a href="' + ROOT + it.u + '"' + (it.id === PAGE ? ' aria-current="page"' : "") + ">" +
          "<span>" + it.t + "</span>" + (pct ? '<span class="pct">' + pct + " %</span>" : "") + "</a></li>";
      });
      html += "</ul>";
    });
    html += '<div class="tools"><button class="btn small" id="theme-btn" type="button">' +
      (theme === "dark" ? "Thème clair" : "Thème sombre") + "</button></div>";
    side.innerHTML = html;

    var layout = document.createElement("div");
    layout.className = "layout";
    var main = document.querySelector("main");
    main.parentNode.insertBefore(layout, main);
    layout.appendChild(side);
    layout.appendChild(main);

    var mt = document.createElement("button");
    mt.className = "btn small menu-toggle";
    mt.type = "button";
    mt.textContent = "Menu";
    mt.setAttribute("aria-expanded", "false");
    mt.addEventListener("click", function () {
      var open = document.body.classList.toggle("menu-open");
      mt.setAttribute("aria-expanded", open ? "true" : "false");
      mt.textContent = open ? "Fermer" : "Menu";
    });
    document.body.appendChild(mt);

    document.getElementById("theme-btn").addEventListener("click", function () {
      theme = theme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", theme);
      state.theme = theme; save(state);
      this.textContent = theme === "dark" ? "Thème clair" : "Thème sombre";
    });
  }

  // Boutons « Je maîtrise » sur chaque h2 qui a un id (pages de cours et méthodes).
  function buildMastery() {
    if (!document.body.hasAttribute("data-track")) return;
    var heads = document.querySelectorAll("main h2[id]");
    state.totals = state.totals || {};
    state.totals[PAGE] = heads.length;
    save(state);
    var m = state.mastered[PAGE] || {};
    heads.forEach(function (h) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "master";
      var on = !!m[h.id];
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.textContent = "Je maîtrise";
      b.title = "Marquer cette partie comme apprise";
      b.addEventListener("click", function () {
        var mm = state.mastered[PAGE] = state.mastered[PAGE] || {};
        if (mm[h.id]) delete mm[h.id]; else mm[h.id] = 1;
        save(state);
        b.setAttribute("aria-pressed", mm[h.id] ? "true" : "false");
        var cur = document.querySelector('.side a[aria-current="page"] .pct');
        var pct = pagePct(PAGE);
        if (cur) cur.textContent = pct + " %";
        else {
          var a = document.querySelector('.side a[aria-current="page"]');
          if (a) { var s = document.createElement("span"); s.className = "pct"; s.textContent = pct + " %"; a.appendChild(s); }
        }
      });
      h.appendChild(b);
    });
  }

  // « Tout afficher / tout masquer » pour les corrections.
  function buildToggles() {
    var bar = document.querySelector("[data-corr-tools]");
    if (!bar) return;
    var all = { forEach: function (f) { document.querySelectorAll("details.corr").forEach(f); } };
    var show = document.createElement("button");
    show.className = "btn small red"; show.type = "button"; show.textContent = "Afficher toutes les corrections";
    var hide = document.createElement("button");
    hide.className = "btn small"; hide.type = "button"; hide.textContent = "Masquer toutes les corrections";
    show.onclick = function () { all.forEach(function (d) { d.open = true; }); };
    hide.onclick = function () { all.forEach(function (d) { d.open = false; }); };
    bar.appendChild(show); bar.appendChild(hide);
  }

  // À l'impression, on ouvre les corrections pour qu'elles apparaissent.
  var reopened = [];
  window.addEventListener("beforeprint", function () {
    document.querySelectorAll("details:not([open])").forEach(function (d) { d.open = true; reopened.push(d); });
  });
  window.addEventListener("afterprint", function () {
    reopened.forEach(function (d) { d.open = false; }); reopened = [];
  });

  // ---------- Recherche ----------
  function norm(s) {
    return (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  function buildSearch() {
    var input = document.getElementById("q");
    var box = document.querySelector(".results");
    var idx = window.BD_SEARCH || [];
    var active = -1;
    function render() {
      var q = norm(input.value.trim());
      if (q.length < 2) { box.hidden = true; return; }
      var terms = q.split(/\s+/);
      var hits = [];
      idx.forEach(function (e) {
        var hay = norm(e.t + " " + e.x);
        var ok = terms.every(function (t) { return hay.indexOf(t) !== -1; });
        if (!ok) return;
        var score = terms.reduce(function (s, t) { return s + (norm(e.t).indexOf(t) !== -1 ? 3 : 1); }, 0);
        hits.push({ e: e, s: score });
      });
      hits.sort(function (a, b) { return b.s - a.s; });
      hits = hits.slice(0, 12);
      if (!hits.length) { box.innerHTML = "<p>Aucun résultat. Essayez un autre mot (ex. « bloc », « flocon »).</p>"; box.hidden = false; return; }
      box.innerHTML = hits.map(function (h) {
        var x = h.e.x; var i = norm(x).indexOf(terms[0]);
        var snip = x.substr(Math.max(0, i - 30), 90);
        return '<a href="' + ROOT + h.e.u + '"><b>' + h.e.t + "</b><small>" + h.e.p + " — …" + snip.replace(/</g, "&lt;") + "…</small></a>";
      }).join("");
      active = -1;
      box.hidden = false;
    }
    input.addEventListener("input", render);
    input.addEventListener("keydown", function (ev) {
      var links = box.querySelectorAll("a");
      if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
        if (!links.length) return;
        ev.preventDefault();
        active = (active + (ev.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
        links.forEach(function (l, i) { l.classList.toggle("active", i === active); });
      } else if (ev.key === "Enter" && links.length) {
        location.href = links[Math.max(active, 0)].href;
      } else if (ev.key === "Escape") { box.hidden = true; }
    });
    document.addEventListener("click", function (ev) {
      if (!ev.target.closest(".search")) box.hidden = true;
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "/" && document.activeElement !== input && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
        ev.preventDefault(); input.focus();
      }
    });
  }

  window.BD_state = function () { return state; };
  window.BD_save = function () { save(state); };

  // ---------- Suivi du niveau ----------
  // Numéro du jour en heure locale (sert aux cartes et au plan du jour).
  function dayOf(d) { return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
  window.BD_day = function () { return dayOf(new Date()); };
  window.BD_examDay = function () {
    var p = (state.examDate || "").split("-");
    return p.length === 3 ? dayOf(new Date(+p[0], p[1] - 1, +p[2])) : null;
  };
  // Niveau par thème, de 0 à 1 : part de 0 et donne plus de poids aux derniers résultats.
  window.BD_perf = function (th, r, w) {
    state.perf = state.perf || {};
    var p = state.perf[th] || 0;
    state.perf[th] = p + (r - p) * w;
    save(state);
  };
  // Activités faites aujourd'hui.
  window.BD_done = function (k) {
    var d = window.BD_day();
    if (!state.done || state.done.d !== d) state.done = { d: d, k: {} };
    state.done.k[k] = 1;
    save(state);
  };
  // Thèmes du quiz → thèmes du tableau « Où sont les points ? »
  window.BD_QTH = { "Big Data": "Big Data, NoSQL", "Hadoop": "Hadoop, HDFS", "MapReduce": "MapReduce", "Entrepôt": "Modélisation", "Modélisation": "Modélisation", "ETL": "ETL", "OLAP": "Opérations OLAP", "SQL": "SQL, ROLLUP" };

  buildNav();
  buildMastery();
  buildToggles();
  buildSearch();
  document.dispatchEvent(new CustomEvent("bd-ready"));
})();
