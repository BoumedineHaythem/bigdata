/* Jeu « Vous êtes le NameNode ».
   Chaque fichier enchaîne des étapes : calculs, placement des copies, pannes, lectures.
   Une étape = { say, secs, node(i), late() } ; next() passe à la suivante. */
(function () {
  "use strict";

  // n : DataNodes, rf : réplication, max : blocs au plus, fail : pannes, hide : lecture de mémoire
  var LEVELS = [
    { n: 4, rf: 2, max: 2, fail: 0, hide: false },
    { n: 4, rf: 3, max: 3, fail: 1, hide: false },
    { n: 5, rf: 3, max: 3, fail: 1, hide: true },
    { n: 5, rf: 3, max: 4, fail: 1, hide: true },
    { n: 6, rf: 3, max: 4, fail: 2, hide: true }
  ];
  var SIZES = { 64: [100, 150, 170, 210, 230], 128: [200, 300, 350, 400, 450, 500], 256: [400, 600, 700, 900] };
  var NAMES = ["ventes.csv", "logs.txt", "clients.json", "capteurs.csv", "photos.zip", "clics.log", "stocks.csv"];
  var LIVES = 3, TH = "Hadoop, HDFS";

  var root = document.getElementById("game"), st = window.BD_state();
  st.game = st.game || { best: 0 };
  var G = null, L = null, step = null, timed = true;

  function $(id) { return document.getElementById(id); }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function pick(a) { return a[rnd(a.length)]; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function dn(i) { return "DN" + (i + 1); }
  function holders(b) { return L.nodes.filter(function (x) { return x.up && x.has.indexOf(b) !== -1; }); }

  // ---------- Accueil et fin ----------
  function intro() {
    root.innerHTML = '<div class="prose"><ol>' +
      "<li><strong>Calculez</strong> les blocs du fichier.</li>" +
      "<li><strong>Placez</strong> les copies : jamais deux copies d'un bloc sur le même DataNode.</li>" +
      "<li><strong>Repérez</strong> le DataNode qui n'envoie plus de heartbeat, puis recopiez les blocs perdus.</li>" +
      "<li><strong>Répondez</strong> aux lectures. À partir du 3<sup>e</sup> fichier, c'est de mémoire.</li></ol>" +
      "<p>Cinq fichiers, trois vies. Entre deux fichiers, une question de cours peut vous rendre une vie.</p></div>" +
      '<div class="quiz-bar"><label><input type="checkbox" id="g-timed"' + (timed ? " checked" : "") + "> Jouer avec le chrono</label>" +
      '<button class="btn" type="button" id="g-start">Commencer</button>' +
      (st.game.best ? '<span class="note-red">Record : ' + st.game.best + " points</span>" : "") + "</div>";
    $("g-start").onclick = function () { timed = $("g-timed").checked; start(); };
  }

  function start() {
    G = { lvl: -1, lives: LIVES, score: 0, errs: [], names: shuffle(NAMES.slice()),
      quiz: shuffle(window.BD_QUIZ.filter(function (q) { return (q.th === "Hadoop" || q.th === "MapReduce") && q.a.length === 1; })) };
    root.innerHTML = '<div class="g-status"><span id="g-file"></span><span id="g-score"></span><span id="g-lives"></span><span id="g-time"></span></div>' +
      '<div class="bar g-clock" id="g-clock"><span></span></div>' +
      '<div class="qcard g-task"><div id="g-say"></div><p id="g-fb" aria-live="polite"></p><div id="g-go"></div></div>' +
      '<div class="g-nodes" id="g-nodes"></div><div id="g-dir"></div>' +
      '<p class="legend">Clavier : touches 1 à 6 pour choisir un DataNode.</p>';
    nextLevel();
    // Petit écran : on cadre le jeu pour voir la consigne et les DataNodes ensemble.
    if (window.innerWidth <= 900) root.scrollIntoView();
  }

  function finish(won) {
    step = null;
    var best = G.score > st.game.best;
    if (best) { st.game.best = G.score; window.BD_save(); }
    window.BD_done("jeu");
    root.innerHTML = "<h2>" + (won ? "Cluster sauvé" : "Cluster perdu") + "</h2>" +
      '<p class="score-big">' + G.score + " points" + (best ? ", nouveau record" : "") + "</p>" +
      "<p>" + (won ? "Les cinq fichiers sont stockés et lisibles." : "Vous avez tenu jusqu'au fichier " + (G.lvl + 1) + " sur " + LEVELS.length + ".") +
      " Record : " + st.game.best + " points.</p>" +
      (G.errs.length ? '<h3>À retenir de vos erreurs</h3><ul>' + G.errs.map(function (e) { return "<li>" + e + "</li>"; }).join("") + "</ul>" : "<p>Aucune erreur.</p>") +
      '<div class="toolbar"><button class="btn" type="button" id="g-again">Rejouer</button></div>';
    $("g-again").onclick = intro;
    $("g-again").focus();
  }

  // ---------- Affichage ----------
  function paint() {
    $("g-file").textContent = "Fichier " + (G.lvl + 1) + "/" + LEVELS.length;
    $("g-score").textContent = G.score + " points";
    $("g-lives").textContent = "Vies : " + "●".repeat(G.lives) + "○".repeat(LIVES - G.lives);
    $("g-lives").setAttribute("aria-label", "Vies : " + G.lives + " sur " + LIVES);
    var on = !!(step && step.node), hide = !!(step && step.hide);
    L.nodes.forEach(function (x, i) {
      var b = x.el;
      b.classList.toggle("down", !x.up);
      b.disabled = !on || !x.up;
      b.querySelector(".g-hb").textContent = x.up ? "heartbeat : il y a " + x.hb + " s" : "en panne";
      b.querySelector(".g-has").innerHTML = hide && x.up ? "<i>contenu masqué</i>" :
        x.has.map(function (k) { return '<span class="g-blk">' + k + " <small>" + L.blocks[k] + " Mo</small></span>"; }).join("") || "<i>vide</i>";
    });
    var ks = L.placed ? Object.keys(L.blocks) : [];
    $("g-dir").innerHTML = !ks.length ? "" : '<div class="box"><p class="box-title">Annuaire du NameNode : ' + L.name + "</p>" +
      (hide ? "<p>Masqué. Répondez de mémoire.</p>" : ks.map(function (k) {
        var h = holders(k), low = h.length < L.rf;
        return '<div class="g-line' + (low ? " low" : "") + '"><b>' + k + "</b> → " + (h.map(function (x) { return dn(x.i); }).join(", ") || "…") +
          " <small>(" + h.length + "/" + L.rf + " copies)</small></div>";
      }).join("")) + "</div>";
  }

  function clock() {
    var c = $("g-clock"), run = !!(timed && step && step.secs);
    c.style.visibility = run ? "visible" : "hidden";
    if (run) c.firstChild.style.width = Math.max(0, step.left / step.secs * 100) + "%";
    c.classList.toggle("late", run && step.left <= 5);
    $("g-time").textContent = run ? Math.max(0, step.left) + " s" : "";
  }

  function feedback(txt, ok) {
    var f = $("g-fb");
    f.className = ok ? "g-ok" : "g-ko";
    f.innerHTML = txt;
  }

  // ---------- Moteur ----------
  function begin(s) {
    step = s;
    s.left = s.secs || 0;
    $("g-say").innerHTML = s.say;
    $("g-go").innerHTML = "";
    if (s.init) s.init();
    paint(); clock();
  }
  function next() { var f = L.steps.shift(); if (f) f(); else nextLevel(); }

  // Pause pour lire l'explication, chrono arrêté.
  function pause(then) {
    step = null; paint(); clock();
    $("g-go").innerHTML = '<button class="btn" type="button">Continuer</button>';
    var b = $("g-go").firstChild;
    b.onclick = function () { feedback("", true); if (G.lives <= 0) finish(false); else then(); };
    b.focus();
  }

  function gain(n) { G.score += n + (timed && step && step.secs ? step.left : 0); }
  function fault(msg) {
    G.lives--;
    if (G.errs.indexOf(msg) === -1) G.errs.push(msg);
    feedback("Une vie en moins. " + msg, false);
    paint();
  }
  // Clic faux : on garde l'étape en cours, sauf s'il ne reste plus de vie.
  function slip(msg) { fault(msg); if (G.lives <= 0) pause(function () {}); }

  setInterval(function () {
    if (!G || !L || !$("g-nodes") || document.hidden) return;
    L.nodes.forEach(function (x) { x.hb = x.i === L.dying ? x.hb + 1 : (x.hb + 1) % 4; });
    if (step && step.secs && timed) {
      step.left--;
      if (step.left <= 0) { step.late(); }
    }
    L.nodes.forEach(function (x) { if (x.up) x.el.querySelector(".g-hb").textContent = "heartbeat : il y a " + x.hb + " s"; });
    clock();
  }, 1000);

  // ---------- Niveaux ----------
  function nextLevel() {
    if (G.lvl + 1 >= LEVELS.length) return finish(true);
    if (G.lvl >= 0 && !G.asked) { G.asked = true; return flash(); }
    G.asked = false;
    G.lvl++;
    var c = LEVELS[G.lvl], bs = G.lvl === 0 ? 128 : pick([64, 128, 128, 256]);
    var size = pick(SIZES[bs].filter(function (s) { var k = Math.ceil(s / bs); return k <= c.max && k >= c.max - 1; }));
    var nb = Math.ceil(size / bs), blocks = {};
    for (var i = 0; i < nb; i++) blocks["ABCD"[i]] = i < nb - 1 ? bs : size - bs * (nb - 1);
    L = { rf: c.rf, size: size, bs: bs, nb: nb, blocks: blocks, hide: c.hide, name: G.names[G.lvl], placed: false, dying: -1, nodes: [], steps: [] };

    $("g-nodes").innerHTML = "";
    for (i = 0; i < c.n; i++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "g-node";
      b.innerHTML = "<b>DataNode " + (i + 1) + '</b><span class="g-hb"></span><span class="g-has"></span>';
      b.onclick = clickNode.bind(null, i);
      $("g-nodes").appendChild(b);
      L.nodes.push({ i: i, up: true, has: [], hb: rnd(4), el: b });
    }

    L.steps.push(askBlocks, askMore);
    Object.keys(blocks).forEach(function (k) { L.steps.push(function () { copyStep(k, false); }); });
    for (i = 0; i < c.fail; i++) L.steps.push(failure);
    shuffle(Object.keys(blocks)).slice(0, 2).forEach(function (k) { L.steps.push(function () { read(k); }); });
    next();
  }

  function clickNode(i) { if (step && step.node && L.nodes[i].up) step.node(i); }

  // Question à réponse numérique, corrigée comme à l'examen.
  function ask(q, answer, unit, why) {
    var head = "<p>Un client veut écrire <strong>" + L.name + "</strong> : " + L.size + " Mo, blocs de " + L.bs + " Mo, réplication " + L.rf + ".</p>";
    function end(ok, late) {
      window.BD_perf(TH, ok ? 1 : 0, 0.08);
      if (ok) { gain(20); feedback("Juste. " + why, true); }
      else fault((late ? "Temps écoulé. " : "") + why);
      pause(next);
    }
    begin({
      say: head + '<form id="g-form" class="quiz-bar"><label for="g-in"><strong>' + q + '</strong></label><input class="fld" id="g-in" type="text" inputmode="numeric" autocomplete="off"> ' + unit +
        ' <button class="btn" type="submit">Valider</button></form>',
      secs: 45,
      late: function () { end(false, true); },
      init: function () {
        $("g-form").onsubmit = function (e) {
          e.preventDefault();
          var v = $("g-in").value.replace(/\s/g, "");
          if (!/^\d+$/.test(v)) { feedback("Entrez un nombre entier.", false); return; }
          $("g-in").disabled = true;
          this.querySelector("button").disabled = true;
          end(+v === answer);
        };
        $("g-in").focus();
      }
    });
  }
  function askBlocks() {
    ask("Combien de blocs ?", L.nb, "", L.size + " / " + L.bs + " ≈ " + (Math.round(L.size / L.bs * 100) / 100 + "").replace(".", ",") + ", arrondi au supérieur : " + L.nb + " blocs.");
  }
  function askMore() {
    var last = L.size - L.bs * (L.nb - 1);
    var o = pick([
      ["Taille du dernier bloc ?", last, "Mo", "Le dernier bloc contient le reste : " + L.size + " − " + (L.nb - 1) + " × " + L.bs + " = " + last + " Mo."],
      ["Espace disque total ?", L.size * L.rf, "Mo", "Taille du fichier × réplication : " + L.size + " × " + L.rf + " = " + L.size * L.rf + " Mo."],
      ["Combien de copies de blocs en tout ?", L.nb * L.rf, "", "Nombre de blocs × réplication : " + L.nb + " × " + L.rf + " = " + L.nb * L.rf + " copies."]
    ]);
    ask(o[0], o[1], o[2], o[3]);
  }

  // Placer les copies manquantes d'un bloc (écriture ou réparation).
  function copyStep(k, repair) {
    L.placed = true;
    function say() {
      var left = L.rf - holders(k).length;
      return "<p>" + (repair ? "Le bloc <strong>" + k + "</strong> n'a plus que " + holders(k).length + (holders(k).length > 1 ? " copies." : " copie.") + " Recopiez-le sur un autre DataNode." :
        "Placez le bloc <strong>" + k + "</strong> (" + L.blocks[k] + " Mo) : encore " + left + (left > 1 ? " copies." : " copie.")) + "</p>";
    }
    begin({
      say: say(),
      secs: repair ? 12 : 0,
      late: function () { step.left = step.secs; slip("Un bloc sous-répliqué doit être recopié vite : une autre panne pourrait détruire les copies restantes."); },
      node: function (i) {
        var x = L.nodes[i];
        if (x.has.indexOf(k) !== -1) return slip("Un DataNode ne garde qu'une copie d'un même bloc. Avec deux copies sur le même nœud, une seule panne perd les deux.");
        x.has.push(k); x.has.sort();
        gain(5);
        feedback("Bloc " + k + " copié sur " + dn(i) + ".", true);
        if (holders(k).length >= L.rf) return next();
        $("g-say").innerHTML = say();
        paint();
      }
    });
  }

  function failure() {
    var dead = pick(L.nodes.filter(function (x) { return x.up && x.has.length; }));
    L.dying = dead.i;
    feedback("", true);
    function down() {
      var lost = dead.has.slice();
      dead.up = false; dead.has = []; L.dying = -1;
      L.steps = lost.map(function (k) { return function () { copyStep(k, true); }; }).concat(L.steps);
      next();
    }
    begin({
      say: "<p><strong>Alerte.</strong> Un DataNode n'envoie plus son heartbeat. Lequel ?</p>",
      secs: 20,
      late: function () {
        fault("Temps écoulé : " + dn(dead.i) + " était en panne. Un heartbeat qui ne revient pas, c'est un DataNode déclaré mort.");
        pause(down);
      },
      node: function (i) {
        if (i !== dead.i) return slip("Ce DataNode répondait encore. Le nœud mort est celui dont le dernier heartbeat devient de plus en plus ancien.");
        gain(15);
        feedback(dn(i) + " est déclaré mort.", true);
        down();
      }
    });
  }

  function read(k) {
    begin({
      say: "<p>Un client veut lire le bloc <strong>" + k + "</strong> de " + L.name + ". Vers quel DataNode l'envoyez-vous ?</p>",
      secs: 15, hide: L.hide,
      late: function () { fault("Temps écoulé : le bloc " + k + " était sur " + holders(k).map(function (x) { return dn(x.i); }).join(", ") + "."); pause(next); },
      node: function (i) {
        if (L.nodes[i].has.indexOf(k) === -1) return slip("Pour une lecture, le NameNode renvoie uniquement les DataNodes qui portent le bloc demandé.");
        gain(15);
        feedback("Le client lit le bloc " + k + " directement sur " + dn(i) + ", sans repasser par le NameNode.", true);
        pause(next);
      }
    });
  }

  // Question de cours entre deux fichiers : rend une vie, ou donne des points.
  function flash() {
    var q = G.quiz.pop();
    function end(j) {
      var ok = j === q.a[0], good = "<strong>" + q.o[q.a[0]] + ".</strong> " + q.e;
      $("g-say").querySelectorAll("button").forEach(function (b, n) {
        b.disabled = true;
        if (n === q.a[0]) b.classList.add("right"); else if (n === j) b.classList.add("wrong");
      });
      // Même règle que le quiz : deux bonnes réponses pour sortir une question des erreurs.
      st.wrong = st.wrong || {};
      if (!ok) st.wrong[q.id] = 2; else if (st.wrong[q.id] > 1) st.wrong[q.id]--; else delete st.wrong[q.id];
      window.BD_perf(window.BD_QTH[q.th], ok ? 1 : 0, 0.08);
      if (ok && G.lives < LIVES) { G.lives++; feedback("Juste, vous récupérez une vie. " + q.e, true); }
      else if (ok) { gain(20); feedback("Juste. " + q.e, true); }
      else { G.errs.push(good); feedback((j < 0 ? "Temps écoulé. " : "Non. ") + good, false); }
      pause(nextLevel);
    }
    begin({
      say: '<div class="qmeta">Question de cours · sans risque</div><p class="qtitle">' + q.q + "</p>" +
        q.o.map(function (o) { return '<button type="button" class="opt g-opt">' + o + "</button>"; }).join(""),
      secs: 40,
      late: function () { end(-1); },
      init: function () { $("g-say").querySelectorAll("button").forEach(function (b, j) { b.onclick = function () { end(j); }; }); }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName) || e.ctrlKey || e.altKey || e.metaKey) return;
    if (G && L && /^[1-6]$/.test(e.key) && L.nodes[e.key - 1]) clickNode(e.key - 1);
  });

  intro();
})();
