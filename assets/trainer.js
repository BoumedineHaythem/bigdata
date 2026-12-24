/* Générateur d'exercices + correction automatique.
   Utilisé par entrainement.html et examen-blanc.html.
   Chaque générateur renvoie { type, th, titre, html, sol }. Les champs à remplir
   portent leur réponse dans data-a ; BD_TRAIN.grade() les corrige. */
(function () {
  "use strict";

  // Hasard reproductible : la même graine redonne le même sujet (reprise d'un examen blanc).
  function rng(seed) {
    var a = seed >>> 0;
    var r = function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    r.int = function (lo, hi) { return lo + Math.floor(r() * (hi - lo + 1)); };
    r.pick = function (l) { return l[Math.floor(r() * l.length)]; };
    r.shuffle = function (l) {
      l = l.slice();
      for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = l[i]; l[i] = l[j]; l[j] = t; }
      return l;
    };
    return r;
  }

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); }
  // k : "num" (nombre), "sum" (nombre ou « - » si la ligne n'existe pas), "list" (liste de nombres, ordre libre)
  function F(a, label, k) {
    return '<input class="fld' + (k === "list" ? " wide" : "") + '" type="text" autocomplete="off"' + (k === "num" || !k ? ' inputmode="decimal"' : "") +
      ' data-k="' + (k || "num") + '" data-a="' + esc(a) + '" aria-label="' + esc(label) + '">';
  }
  function S(opts, a, label) {
    return '<select class="fld" data-k="sel" data-a="' + esc(a) + '" aria-label="' + esc(label) + '"><option value="">Choisir…</option>' +
      opts.map(function (o) { return "<option>" + esc(o) + "</option>"; }).join("") + "</select>";
  }
  function tbl(head, rows, numFrom) {
    var cls = function (i) { return i >= numFrom ? ' class="num"' : ""; };
    return '<div class="table-wrap"><table><tr>' + head.map(function (h, i) { return "<th" + cls(i) + ">" + h + "</th>"; }).join("") + "</tr>" +
      rows.map(function (r) {
        return (r.total ? '<tr class="total">' : "<tr>") + r.map(function (c, i) { return "<td" + cls(i) + ">" + c + "</td>"; }).join("") + "</tr>";
      }).join("") + "</table></div>";
  }
  function q(text, body) { return '<div class="q"><p class="q-text">' + text + "</p>" + (body || "") + "</div>"; }
  function sum(l) { return l.reduce(function (a, b) { return a + b; }, 0); }

  // ---------- HDFS ----------
  function hdfs(r) {
    var X = r.pick([64, 128, 128, 256]), R = r.pick([2, 3, 3]), D = r.int(4, 6);
    var nb = r.pick([1, 1, 2, 3]), files = [];
    for (var i = 0; i < nb; i++) {
      var T = r() < 0.15 ? X * r.int(2, 5) : r.int(nb > 1 ? 40 : X + 10, X * (nb > 1 ? 4 : 8));
      var n = Math.ceil(T / X);
      files.push({ n: "F" + (i + 1), T: T, b: n, last: T - (n - 1) * X });
    }
    var tb = sum(files.map(function (f) { return f.b; })), tT = sum(files.map(function (f) { return f.T; }));
    var html = "<p>Un cluster Hadoop : 1 NameNode, 1 Secondary NameNode, " + D + " DataNodes. Taille de bloc : <strong>" + X +
      " Mo</strong>. Facteur de réplication : <strong>" + R + "</strong>. On stocke " +
      files.map(function (f) { return "<strong>" + f.n + "</strong> (" + f.T + " Mo)"; }).join(", ") + ".</p>" +
      q("1. Nombre de blocs et taille du dernier bloc", tbl(["Fichier", "Nombre de blocs", "Dernier bloc (Mo)"],
        files.map(function (f) { return [f.n, F(f.b, "Nombre de blocs de " + f.n), F(f.last, "Taille du dernier bloc de " + f.n)]; }), 1)) +
      q("2. Nombre total de copies de blocs sur le cluster", F(tb * R, "Copies de blocs")) +
      q("3. Espace disque total occupé (Mo)", F(tT * R, "Espace disque total en Mo")) +
      q("4. Un DataNode tombe en panne. Combien de copies reste-t-il, juste après, d'un bloc qu'il portait ?", F(R - 1, "Copies restantes"));
    var sol = "<ul>" + files.map(function (f) {
      return "<li><strong>" + f.n + "</strong> : " + f.T + " / " + X + (f.T % X ? " ≈ " + (f.T / X).toFixed(2).replace(".", ",") : " = " + f.b) + ", donc <strong>" + f.b +
        " bloc" + (f.b > 1 ? "s" : "") + "</strong>. Dernier bloc : " + f.T + " − " + (f.b - 1) + " × " + X + " = <strong>" + f.last + " Mo</strong>.</li>";
    }).join("") + "<li>Copies : " + tb + " × " + R + " = <strong>" + tb * R + "</strong>.</li><li>Espace : " + tT + " × " + R + " = <strong>" + tT * R +
      " Mo</strong> (taille des fichiers × réplication, pas nombre de blocs × taille de bloc).</li><li>Après la panne : " + R + " − 1 = <strong>" + (R - 1) +
      "</strong>. Le NameNode le détecte par l'absence de heartbeat et ordonne la re-réplication.</li></ul>";
    return { type: "hdfs", th: "Hadoop, HDFS", titre: "HDFS : calcul de blocs", html: html, sol: sol };
  }

  // ---------- SQL ----------
  function sqlx(r) {
    var C = r.pick([
      { t: "ventes", a: "region", b: "produit", A: ["Nord", "Sud"], B: ["P1", "P2"], m: "montant" },
      { t: "locations", a: "annee", b: "ville", A: ["2023", "2024"], B: ["Alger", "Oran"], m: "montant" },
      { t: "commandes", a: "client", b: "categorie", A: ["Ali", "Lina"], B: ["Audio", "Photo"], m: "total" },
      { t: "consommations", a: "logement", b: "energie", A: ["L1", "L2"], B: ["Eau", "Gaz"], m: "quantite" }
    ]);
    var v = C.A.map(function () { return C.B.map(function () { return r.int(2, 40) * 10; }); });
    var kind = r.pick(["ROLLUP", "CUBE", "SETS"]);
    // regroupements : ab, a, b, () ; r2 = ROLLUP avec les colonnes dans l'autre sens
    var clause, g;
    if (kind === "ROLLUP") {
      if (r() < 0.5) { clause = "ROLLUP(" + C.a + ", " + C.b + ")"; g = { ab: 1, a: 1, b: 0, t: 1 }; }
      else { clause = "ROLLUP(" + C.b + ", " + C.a + ")"; g = { ab: 1, a: 0, b: 1, t: 1 }; }
    } else if (kind === "CUBE") { clause = "CUBE(" + C.a + ", " + C.b + ")"; g = { ab: 1, a: 1, b: 1, t: 1 }; }
    else {
      g = r.pick([{ ab: 0, a: 1, b: 1, t: 0 }, { ab: 0, a: 1, b: 1, t: 1 }, { ab: 1, a: 0, b: 1, t: 0 }, { ab: 1, a: 0, b: 0, t: 1 }]);
      clause = "GROUPING SETS (" + [g.ab && "(" + C.a + ", " + C.b + ")", g.a && "(" + C.a + ")", g.b && "(" + C.b + ")", g.t && "()"].filter(Boolean).join(", ") + ")";
    }
    var src = [], all = [];
    C.A.forEach(function (a, i) { C.B.forEach(function (b, j) { src.push([a, b, v[i][j]]); all.push([a, b, v[i][j], g.ab]); }); });
    C.A.forEach(function (a, i) { all.push([a, "NULL", sum(v[i]), g.a]); });
    C.B.forEach(function (b, j) { all.push(["NULL", b, v[0][j] + v[1][j], g.b]); });
    all.push(["NULL", "NULL", sum(v.map(sum)), g.t]);
    var lines = all.filter(function (x) { return x[3]; }).length;
    var ngr = g.ab + g.a + g.b + g.t;
    var n3 = r.int(3, 4), k3 = r.pick(["ROLLUP", "CUBE"]);
    var html = "<p>Table <code>" + C.t + "(" + C.a + ", " + C.b + ", " + C.m + ")</code> :</p>" + tbl([C.a, C.b, C.m], src, 2) +
      "<pre><code>SELECT " + C.a + ", " + C.b + ", SUM(" + C.m + ")\nFROM " + C.t + "\nGROUP BY " + clause + ";</code></pre>" +
      q("1. Combien de regroupements produit cette requête ? Combien de lignes en tout ?", "<p>Regroupements " + F(ngr, "Nombre de regroupements") + " Lignes " + F(lines, "Nombre de lignes") + "</p>") +
      q("2. Complétez. Écrivez <kbd>-</kbd> quand la ligne n'apparaît pas dans le résultat.",
        tbl([C.a, C.b, "SUM"], all.map(function (x) { return [x[0], x[1], F(x[3] ? x[2] : "-", "Somme pour " + x[0] + ", " + x[1], "sum")]; }), 2)) +
      q("3. Combien de regroupements donnerait un <code>" + k3 + "</code> sur " + n3 + " colonnes ?", F(k3 === "ROLLUP" ? n3 + 1 : Math.pow(2, n3), "Regroupements pour " + k3));
    var eq = [g.ab && "(" + C.a + ", " + C.b + ")", g.a && "(" + C.a + ")", g.b && "(" + C.b + ")", g.t && "()"].filter(Boolean);
    var sol = "<p>Regroupements : <code>" + eq.join(", ") + "</code>. " + (kind === "ROLLUP" ? "ROLLUP retire les colonnes de droite à gauche : l'ordre compte." : kind === "CUBE" ? "CUBE prend toutes les combinaisons." : "GROUPING SETS donne seulement ce qui est écrit.") + "</p>" +
      tbl([C.a, C.b, "SUM"], all.filter(function (x) { return x[3]; }).map(function (x) { var l = [x[0], x[1], x[2]]; if (x[0] === "NULL" || x[1] === "NULL") l.total = 1; return l; }), 2) +
      "<p>" + k3 + " sur " + n3 + " colonnes : " + (k3 === "ROLLUP" ? "n + 1 = " + (n3 + 1) : "2<sup>n</sup> = " + Math.pow(2, n3)) + ".</p>" +
      "<p>À écrire aussi sur papier : la même requête avec <code>UNION ALL</code>, un SELECT par regroupement et <code>NULL</code> pour chaque colonne absente.</p>";
    return { type: "sql", th: "SQL, ROLLUP", titre: "SQL : ROLLUP, CUBE, GROUPING SETS", html: html, sol: sol };
  }

  // ---------- Cube OLAP ----------
  var OPS = {
    "Switch": "On échange l'ordre de deux membres d'une dimension ; les valeurs ne changent pas.",
    "Split": "On présente un tableau séparé pour chaque membre d'une dimension.",
    "Nest": "On met tout le cube dans un seul tableau, les membres d'une dimension imbriqués dans ceux d'une autre en têtes de lignes.",
    "Push": "Les membres d'une dimension quittent les axes et s'écrivent dans les cellules, à côté des valeurs.",
    "Rotate": "On fait tourner le cube pour montrer une autre face ; les valeurs ne changent pas.",
    "Roll-up": "On agrège vers un niveau moins détaillé.",
    "Drill-down": "On passe des années aux semestres, vers un niveau plus détaillé.",
    "Slice": "On fixe une seule valeur d'une seule dimension et on garde la tranche.",
    "Dice": "On sélectionne sur plusieurs dimensions à la fois pour garder un sous-cube."
  };
  function olap(r) {
    var D = [
      { n: "Produit", m: ["P1", "P2"] },
      { n: "Ville", m: r.shuffle(["Alger", "Oran", "Annaba", "Sétif"]).slice(0, 3) },
      { n: "Année", m: ["2023", "2024"] }
    ];
    var v = D[0].m.map(function () { return D[1].m.map(function () { return D[2].m.map(function () { return r.int(2, 18) * 5; }); }); });
    var face = function (k) {
      return tbl([D[2].m[k]].concat(D[1].m), D[0].m.map(function (p, i) { return [p].concat(D[1].m.map(function (_, j) { return v[i][j][k]; })); }), 1);
    };
    var d = r.int(0, 2), rest = [0, 1, 2].filter(function (x) { return x !== d; });
    var cell = function (a, b, show) {
      var parts = D[d].m.map(function (_, z) { var c = []; c[d] = z; c[rest[0]] = a; c[rest[1]] = b; return v[c[0]][c[1]][c[2]]; });
      return show ? parts.join(" + ") + " = " + sum(parts) : sum(parts);
    };
    var rt = function (f) {
      return tbl([D[rest[0]].n + " \\ " + D[rest[1]].n].concat(D[rest[1]].m), D[rest[0]].m.map(function (x, a) { return [x].concat(D[rest[1]].m.map(function (y, b) { return f(a, b, x, y); })); }), 1);
    };
    var c = [r.int(0, 1), r.int(0, 2), r.int(0, 1)], dv = v[c[0]][c[1]][c[2]];
    var nestV = c[0], names = Object.keys(OPS), ask = r.shuffle(names).slice(0, 3);
    var html = "<p>Cube des ventes (en unités), dimensions Produit, Ville, Année :</p><div class=\"cols\">" + face(0) + face(1) + "</div>" +
      q("1. Faites un roll-up (" + D[d].n + ") avec SUM.", rt(function (a, b, x, y) { return F(cell(a, b), "Roll-up " + x + ", " + y); })) +
      q("2. Faites un dice (Produit = " + D[0].m[c[0]] + ") et (Ville = " + D[1].m[c[1]] + ") et (Année = " + D[2].m[c[2]] + ").", F(dv, "Valeur du dice")) +
      q("3. Faites un nest (Produit, Année) : complétez les lignes de " + D[0].m[nestV] + ".",
        tbl(["Produit", "Année"].concat(D[1].m), D[2].m.map(function (y, k) { return [D[0].m[nestV], y].concat(D[1].m.map(function (w, j) { return F(v[nestV][j][k], "Nest " + y + ", " + w); })); }), 2)) +
      q("4. Quelle opération est décrite ?", tbl(["Description", "Opération"], ask.map(function (n, i) { return [OPS[n], S(names, n, "Opération " + (i + 1))]; }), 9));
    var sol = "<p><strong>Roll-up (" + D[d].n + ")</strong> : on additionne sur " + D[d].n + ", qui disparaît.</p>" + rt(function (a, b) { return cell(a, b, true); }) +
      "<p><strong>Dice</strong> : les trois dimensions sont fixées, il reste une seule cellule : <strong>" + dv + "</strong>.</p>" +
      "<p><strong>Nest (Produit, Année)</strong> :</p>" + tbl(["Produit", "Année"].concat(D[1].m), [].concat.apply([], D[0].m.map(function (p, i) { return D[2].m.map(function (y, k) { return [p, y].concat(D[1].m.map(function (_, j) { return v[i][j][k]; })); }); })), 2) +
      "<ul>" + ask.map(function (n) { return "<li><strong>" + n + "</strong> : " + OPS[n] + "</li>"; }).join("") + "</ul>";
    return { type: "olap", th: "Opérations OLAP", titre: "Opérations sur un cube", html: html, sol: sol };
  }

  // ---------- MapReduce ----------
  function mapreduce(r) {
    var frag, pairs = [], isMax = r() < 0.35, intro, i;
    if (isMax) {
      var cities = r.shuffle(["Alger", "Oran", "Annaba", "Sétif"]).slice(0, 3);
      frag = [0, 1, 2].map(function (f) {
        var l = [];
        for (i = 0; i < 3; i++) l.push([f === 0 ? cities[i] : r.pick(cities), r.int(18, 42)]);
        return l;
      });
      intro = "<p>Relevés (ville, température). On veut la <strong>température maximale</strong> de chaque ville : <code>map</code> émet (ville, température), <code>reduce</code> renvoie le max.</p><ul>" +
        frag.map(function (l, k) { return "<li><strong>F" + (k + 1) + "</strong> = " + l.map(function (p) { return "(" + p[0] + ", " + p[1] + ")"; }).join(" ") + "</li>"; }).join("") + "</ul>";
      frag.forEach(function (l) { pairs = pairs.concat(l); });
    } else {
      var W = r.shuffle(["data", "hadoop", "spark", "bloc", "nœud", "cube", "map", "hive"]).slice(0, 5);
      frag = [0, 1, 2].map(function () { var n = r.int(3, 5), l = []; for (i = 0; i < n; i++) l.push(r.pick(W)); return l; });
      intro = "<p>WordCount : <code>map</code> émet (mot, 1), <code>reduce</code> fait la somme.</p><ul>" +
        frag.map(function (l, k) { return "<li><strong>F" + (k + 1) + "</strong> = « " + l.join(" ") + " »</li>"; }).join("") + "</ul>";
      frag.forEach(function (l) { l.forEach(function (w) { pairs.push([w, 1]); }); });
    }
    var g = {};
    pairs.forEach(function (p) { (g[p[0]] = g[p[0]] || []).push(p[1]); });
    var keys = Object.keys(g).sort(function (a, b) { return a.localeCompare(b, "fr"); });
    var red = function (l) { return isMax ? Math.max.apply(null, l) : sum(l); };
    var html = intro + q("1. Combien de paires sortent de l'étape Map, tous fragments confondus ?", F(pairs.length, "Nombre de paires")) +
      q("2. Donnez la sortie de Shuffle &amp; Sort (les valeurs séparées par des virgules) et de Reduce.",
        tbl([isMax ? "Ville" : "Mot", "Shuffle : valeurs", "Reduce"], keys.map(function (k) { return [k, F(g[k].join(","), "Valeurs regroupées de " + k, "list"), F(red(g[k]), "Résultat pour " + k)]; }), 2));
    var sol = "<p><strong>Map</strong> :</p><ul>" + frag.map(function (l, k) {
      return "<li>F" + (k + 1) + " → " + l.map(function (p) { return isMax ? "(" + p[0] + ", " + p[1] + ")" : "(" + p + ", 1)"; }).join(" ") + "</li>";
    }).join("") + "</ul><p><strong>Shuffle &amp; Sort</strong> puis <strong>Reduce</strong> :</p>" + tbl([isMax ? "Ville" : "Mot", "Valeurs", "Reduce"], keys.map(function (k) { return [k, "(" + g[k].join(", ") + ")", red(g[k])]; }), 2) +
      "<p>Vérification : " + pairs.length + " paires en sortie du Map, donc " + pairs.length + " valeurs dans les listes" + (isMax ? "." : " et " + pairs.length + " au total des sommes.") + "</p>";
    return { type: "mapreduce", th: "MapReduce", titre: "MapReduce à la main", html: html, sol: sol };
  }

  // ---------- Modélisation ----------
  // f fait, m mesures, d dimensions, at attributs [nom, dimension], h hiérarchie [bas, haut, dimension], f2 second fait, sc relationnel (étoile)
  var SC = [
    { e: "Une compagnie aérienne veut analyser le nombre de billets et la recette de ses réservations, par vol, par passager, par agence et par date. Chaque vol relie une ville de départ à une ville d'arrivée. Chaque agence a une ville, située dans un pays.",
      f: "Réservations", m: ["Nombre de billets", "Recette"], d: ["Vol", "Passager", "Agence", "Temps"], at: [["Nom du passager", "Passager"], ["Ville d'arrivée", "Vol"], ["Pays de l'agence", "Agence"]], h: ["Ville", "Pays", "Agence"],
      f2: ["Maintenances", "le coût des maintenances, par date et par agence", "Agence et Temps", "MAINTENANCES (<u>#id_agence, #id_date</u>, coût)"],
      sc: "VOL          (<u>id_vol</u>, numéro, ville_départ, ville_arrivée)\nPASSAGER     (<u>id_passager</u>, nom, prénom, nationalité)\nAGENCE       (<u>id_agence</u>, nom_agence, ville, pays)\nTEMPS        (<u>id_date</u>, jour, mois, année)\nRESERVATIONS (<u>#id_vol, #id_passager, #id_agence, #id_date</u>, nb_billets, recette)" },
    { e: "Une clinique veut suivre le montant et la durée de ses consultations, par patient, par médecin et par date. Chaque médecin a une spécialité, et chaque spécialité appartient à un service.",
      f: "Consultations", m: ["Montant", "Durée"], d: ["Patient", "Médecin", "Temps"], at: [["Spécialité", "Médecin"], ["Date de naissance", "Patient"], ["Mois", "Temps"]], h: ["Spécialité", "Service", "Médecin"],
      f2: ["Analyses", "le coût des analyses de laboratoire, par patient et par date", "Patient et Temps", "ANALYSES (<u>#id_patient, #id_date</u>, coût)"],
      sc: "PATIENT       (<u>id_patient</u>, nom, prénom, date_naissance)\nMEDECIN       (<u>id_médecin</u>, nom, spécialité, service)\nTEMPS         (<u>id_date</u>, jour, mois, année)\nCONSULTATIONS (<u>#id_patient, #id_médecin, #id_date</u>, montant, durée)" },
    { e: "Une plateforme de streaming veut analyser le temps de visionnage et le nombre de vues, par film, par abonné, par appareil et par date. Chaque film a un genre, et chaque abonné habite une ville d'une région.",
      f: "Visionnages", m: ["Temps de visionnage", "Nombre de vues"], d: ["Film", "Abonné", "Appareil", "Temps"], at: [["Genre du film", "Film"], ["Ville de l'abonné", "Abonné"], ["Système de l'appareil", "Appareil"]], h: ["Ville", "Région", "Abonné"],
      f2: ["Paiements", "le montant des abonnements payés, par abonné et par date", "Abonné et Temps", "PAIEMENTS (<u>#id_abonné, #id_date</u>, montant)"],
      sc: "FILM        (<u>id_film</u>, titre, réalisateur, genre)\nABONNE      (<u>id_abonné</u>, nom, ville, région)\nAPPAREIL    (<u>id_appareil</u>, type, système)\nTEMPS       (<u>id_date</u>, jour, mois, année)\nVISIONNAGES (<u>#id_film, #id_abonné, #id_appareil, #id_date</u>, temps_visionnage, nb_vues)" },
    { e: "Une université veut étudier les emprunts de sa bibliothèque : nombre d'emprunts et jours de retard, par livre, par étudiant et par date. Chaque livre a une catégorie. Chaque étudiant suit une filière d'une faculté.",
      f: "Emprunts", m: ["Nombre d'emprunts", "Jours de retard"], d: ["Livre", "Étudiant", "Temps"], at: [["Catégorie du livre", "Livre"], ["Filière", "Étudiant"], ["Année", "Temps"]], h: ["Filière", "Faculté", "Étudiant"],
      f2: ["Achats", "le coût des achats de livres, par livre et par date", "Livre et Temps", "ACHATS (<u>#id_livre, #id_date</u>, coût)"],
      sc: "LIVRE    (<u>id_livre</u>, titre, auteur, catégorie)\nETUDIANT (<u>id_étudiant</u>, nom, prénom, filière, faculté)\nTEMPS    (<u>id_date</u>, jour, mois, année)\nEMPRUNTS (<u>#id_livre, #id_étudiant, #id_date</u>, nb_emprunts, jours_retard)" },
    { e: "Un transporteur veut analyser le poids et le coût de ses livraisons, par client, par camion, par entrepôt et par date. Chaque camion a une marque. Chaque entrepôt est dans une wilaya d'une région.",
      f: "Livraisons", m: ["Poids livré", "Coût"], d: ["Client", "Camion", "Entrepôt", "Temps"], at: [["Marque du camion", "Camion"], ["Adresse du client", "Client"], ["Wilaya de l'entrepôt", "Entrepôt"]], h: ["Wilaya", "Région", "Entrepôt"],
      f2: ["Pleins de carburant", "les litres de carburant consommés, par camion et par date", "Camion et Temps", "PLEINS (<u>#id_camion, #id_date</u>, litres)"],
      sc: "CLIENT     (<u>id_client</u>, nom, adresse)\nCAMION     (<u>id_camion</u>, immatriculation, marque)\nENTREPOT   (<u>id_entrepôt</u>, nom, wilaya, région)\nTEMPS      (<u>id_date</u>, jour, mois, année)\nLIVRAISONS (<u>#id_client, #id_camion, #id_entrepôt, #id_date</u>, poids, coût)" },
    { e: "Un opérateur téléphonique veut suivre la durée et le prix des appels, par abonné, par antenne, par type d'offre et par date. Chaque antenne est dans une commune d'une wilaya.",
      f: "Appels", m: ["Durée", "Prix"], d: ["Abonné", "Antenne", "Offre", "Temps"], at: [["Nom de l'abonné", "Abonné"], ["Commune de l'antenne", "Antenne"], ["Libellé de l'offre", "Offre"]], h: ["Commune", "Wilaya", "Antenne"],
      f2: ["Pannes", "la durée des pannes, par antenne et par date", "Antenne et Temps", "PANNES (<u>#id_antenne, #id_date</u>, durée_panne)"],
      sc: "ABONNE  (<u>id_abonné</u>, nom, numéro)\nANTENNE (<u>id_antenne</u>, code, commune, wilaya)\nOFFRE   (<u>id_offre</u>, libellé, type)\nTEMPS   (<u>id_date</u>, jour, mois, année)\nAPPELS  (<u>#id_abonné, #id_antenne, #id_offre, #id_date</u>, durée, prix)" }
  ];
  var ROLES = ["Fait", "Mesure", "Dimension", "Attribut d'une dimension"];
  var lastSc = -1;
  function modelisation(r) {
    var i = r.int(0, SC.length - 1);
    if (i === lastSc && !r.fixed) i = (i + 1) % SC.length;
    lastSc = i;
    var s = SC[i], items = [[s.f, 0]];
    s.m.forEach(function (x) { items.push([x, 1]); });
    s.d.forEach(function (x) { items.push([x, 2]); });
    s.at.forEach(function (x) { items.push([x[0], 3]); });
    items = r.shuffle(items);
    var types = ["Étoile", "Flocon", "Constellation"];
    var qs = r.shuffle([
      ["Une table de faits reliée directement à toutes ses dimensions, sans autre table.", "Étoile"],
      ["On sort « " + s.h[1] + " » de la dimension " + s.h[2] + ", dans sa propre table.", "Flocon"],
      ["À partir de l'étoile, on suit aussi " + s.f2[1] + ".", "Constellation"]
    ]);
    var html = "<p>" + s.e + "</p>" +
      q("1. Classez chaque élément.", tbl(["Élément", "Rôle"], items.map(function (x) { return [x[0], S(ROLES, ROLES[x[1]], "Rôle de " + x[0])]; }), 9)) +
      q("2. Combien de clés étrangères dans la table de faits de l'étoile ?", F(s.d.length, "Nombre de clés étrangères")) +
      q("3. Quel schéma obtient-on ?", tbl(["Situation", "Schéma"], qs.map(function (x, k) { return [x[0], S(types, x[1], "Schéma " + (k + 1))]; }), 9)) +
      '<p class="note-red">Sur papier, avant de corriger : dessinez l\'étoile et écrivez le modèle relationnel. C\'est la partie qui rapporte le plus.</p>';
    var sol = "<p>Fait : <strong>" + s.f + "</strong>. Mesures : " + s.m.join(", ") + ". Dimensions : " + s.d.join(", ") + ". Attributs : " +
      s.at.map(function (x) { return x[0] + " (" + x[1] + ")"; }).join(", ") + ".</p><p><strong>Étoile</strong> :</p><pre><code>" + s.sc + "</code></pre>" +
      "<p><strong>Flocon</strong> : la hiérarchie " + s.h[2] + " → " + s.h[0] + " → " + s.h[1] + " se découpe en tables reliées par des clés étrangères. La table de faits ne change pas.</p>" +
      "<p><strong>Constellation</strong> : second fait <code>" + s.f2[3] + "</code>, qui partage " + s.f2[2] + ".</p>" +
      "<p>Vérifiez votre copie : le Temps est là, chaque dimension a sa clé soulignée, la table de faits n'a que des #clés et des mesures.</p>";
    return { type: "modelisation", th: "Modélisation", titre: "Modélisation : fait, mesures, dimensions", html: html, sol: sol, sc: s.sc };
  }

  // ---------- Correction ----------
  function norm(s) { return String(s).trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function toNum(s) {
    s = norm(s).replace(/[\s\u00a0\u202f]/g, "").replace(/(mo|blocs?|copies|lignes?)$/, "").replace(",", ".");
    return /^-?\d+(\.\d+)?$/.test(s) ? parseFloat(s) : NaN;
  }
  function check(k, a, val) {
    if (!String(val).trim()) return false;
    if (k === "sel") return val === a;
    if (k === "list") {
      var l = function (s) { return (String(s).match(/\d+/g) || []).map(Number).sort(function (x, y) { return x - y; }).join(","); };
      return l(val) === l(a);
    }
    if (a === "-") return /^[-–—−]$/.test(String(val).trim());
    return toNum(val) === parseFloat(a);
  }
  // Corrige tous les champs d'un bloc, les verrouille, renvoie { good, n }.
  function grade(root) {
    var f = root.querySelectorAll(".fld"), good = 0;
    f.forEach(function (el) {
      var a = el.getAttribute("data-a"), ok = check(el.getAttribute("data-k"), a, el.value);
      el.disabled = true;
      el.classList.add(ok ? "right" : "wrong");
      if (ok) good++;
      else {
        var s = document.createElement("span");
        s.className = "fix"; s.textContent = a.replace(/,/g, ", ");
        el.insertAdjacentElement("afterend", s);
      }
    });
    return { good: good, n: f.length };
  }

  window.BD_TRAIN = {
    rng: rng, check: check, grade: grade,
    gen: { modelisation: modelisation, hdfs: hdfs, sql: sqlx, olap: olap, mapreduce: mapreduce },
    noms: { modelisation: "Modélisation", hdfs: "HDFS", sql: "SQL analytique", olap: "Cube OLAP", mapreduce: "MapReduce" }
  };
})();
