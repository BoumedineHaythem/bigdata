/* Révision Big Data — dessins pour mémoriser.
   Une seule source : <figure class="memo" data-memo="cap"></figure> affiche le dessin,
   dans les cours comme dans memo.html. Les mots placés dans K(...) se cachent en mode test. */
(function () {
  "use strict";

  // ---------- Petits outils de dessin ----------
  function T(x, y, s, c, a) {
    return '<text x="' + x + '" y="' + y + '" class="' + (c || "svg-t") + '" text-anchor="' + (a || "middle") + '">' + s + "</text>";
  }
  function R(x, y, w, h, c, r) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r === undefined ? 4 : r) + '" class="' + (c || "svg-fill") + '"/>';
  }
  function C(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + (c || "svg-fill") + '"/>'; }
  function P(d, c) { return '<path d="' + d + '" class="' + (c || "svg-line") + '"/>'; }
  function L(x1, y1, x2, y2, c) { return P("M" + x1 + " " + y1 + "L" + x2 + " " + y2, c); }
  function head(x1, y1, x2, y2, red) {
    var a = Math.atan2(y2 - y1, x2 - x1), p = function (d) {
      return (x2 - 10 * Math.cos(a + d)).toFixed(1) + " " + (y2 - 10 * Math.sin(a + d)).toFixed(1);
    };
    return P("M" + x2 + " " + y2 + "L" + p(0.45) + "L" + p(-0.45) + "Z", red ? "m-head red" : "m-head");
  }
  function A(x1, y1, x2, y2, red) { return L(x1, y1, x2, y2, red ? "m-red" : "svg-line") + head(x1, y1, x2, y2, red); }
  function N(x, y, n) { return C(x, y, 11, "m-badge") + T(x, y + 4.5, n, "m-on b"); }
  function K() { return '<g class="k">' + [].join.call(arguments, "") + "</g>"; }
  function each(n, f) { var s = ""; for (var i = 0; i < n; i++) s += f(i); return s; }
  function cyl(x, y, w, h, c) {
    var r = w / 2;
    return P("M" + x + " " + y + "v" + h + "a" + r + " 8 0 0 0 " + w + " 0v" + -h, c || "svg-fill") +
      '<ellipse cx="' + (x + r) + '" cy="' + y + '" rx="' + r + '" ry="8" class="' + (c || "svg-fill") + '"/>';
  }
  function cube(x, y, s, d) { // façade s×s, profondeur d
    return P("M" + x + " " + y + "l" + d + " " + -d + "h" + s + "v" + s + "l" + -d + " " + d + "h" + -s + "Z", "svg-fill") +
      P("M" + x + " " + y + "h" + s + "v" + s + "M" + (x + s) + " " + y + "l" + d + " " + -d, "svg-ink");
  }
  function bolt(x, y) { return P("M" + x + " " + y + "l-10 16h8l-5 14 15 -19h-8l6 -11Z", "m-badge"); }
  function server(x, y, w, h) {
    return R(x, y, w, h) + L(x + 5, y + h / 3, x + w - 5, y + h / 3) + L(x + 5, y + 2 * h / 3, x + w - 5, y + 2 * h / 3) + C(x + w - 9, y + h / 6, 2.5, "m-green");
  }

  var M = {};

  // ---------- Big Data ----------
  M.unites = { t: "L'escalier des unités", h: 256, d: function () {
    var u = ["Ko", "Mo", "Go", "To", "Po", "Eo", "Zo", "Yo"], w = ["Kiki", "Mange", "Goulûment", "Trois", "Pizzas", "Et", "Zéro", "Yaourt"],
      e = ["¹⁰", "²⁰", "³⁰", "⁴⁰", "⁵⁰", "⁶⁰", "⁷⁰", "⁸⁰"];
    return each(8, function (i) {
      var x = 14 + i * 80, h = 30 + i * 20;
      return R(x, 220 - h, 72, h, i % 2 ? "m-soft" : "svg-fill", 2) + K(T(x + 36, 212 - h, u[i], "svg-tb big")) +
        T(x + 36, 212, "2" + e[i]) + T(x + 36, 243, w[i], "svg-tr");
    }) + P("M50 158Q66 118 116 136", "m-red") + head(90, 122, 118, 138, true) + T(74, 112, "× 1024", "svg-tr");
  }, a: "« <b>K</b>iki <b>M</b>ange <b>G</b>oulûment <b>T</b>rois <b>P</b>izzas <b>E</b>t <b>Z</b>éro <b>Y</b>aourt »" };

  M.v5 = { t: "La main des 5V", h: 326, d: function () {
    var lab = function (x, y, n, q, a, red) { return K(T(x, y, n, red ? "svg-tr big" : "svg-tb big", a)) + T(x, y + 18, q, "svg-t", a); };
    return '<g transform="rotate(-48 262 262)">' + R(244, 168, 36, 110, "svg-fact", 18) + "</g>" +
      R(256, 100, 34, 150, "m-soft", 17) + R(294, 78, 34, 170, "m-soft", 17) + R(332, 96, 34, 150, "m-soft", 17) + R(370, 134, 34, 120, "svg-fact", 17) +
      R(254, 208, 152, 106, "svg-fill", 26) + T(330, 258, "BIG DATA", "svg-tb big") + T(330, 278, "3 V + 2 V = 5 V") +
      T(273, 128, "V", "svg-tb big") + T(311, 106, "V", "svg-tb big") + T(349, 124, "V", "svg-tb big") + T(387, 162, "V", "svg-tr big") + T(205, 220, "V", "svg-tr big") +
      L(256, 108, 200, 80) + L(311, 78, 311, 50) + L(366, 104, 430, 80) + L(404, 156, 462, 172) + L(188, 204, 152, 192) +
      lab(192, 66, "Vélocité", "À quelle vitesse ?", "end") + lab(311, 22, "Volume", "Combien ?") + lab(438, 66, "Variété", "Quels formats ?", "start") +
      lab(470, 168, "Véracité", "Est-ce fiable ?", "start", 1) + lab(146, 184, "Valeur", "À quoi ça sert ?", "end", 1);
  }, a: "Trois doigts du milieu = les <b>3V</b> techniques. Pouce et petit doigt = les <b>2V</b> ajoutés. Chaque V répond à une question." };

  function cards(list) {
    return each(4, function (i) {
      var x = 8 + i * 163, c = list[i];
      return R(x, 8, 155, 194) + '<g transform="translate(' + x + ',0)">' + c[0] + K(T(77, 34, c[1], "svg-tb big")) + K(T(77, 190, c[2], "svg-t")) + "</g>";
    });
  }

  M.nosql = { t: "Les 4 familles NoSQL", h: 210, d: function () {
    return cards([
      [R(18, 84, 42, 30, "svg-fact") + T(39, 104, "clé", "svg-tr") + A(62, 99, 86, 99) + R(90, 78, 48, 42, "m-soft") + T(114, 104, "valeur"), "Clé-valeur", "Redis"],
      [P("M44 58h50l18 18v88h-68Z", "svg-fill") + P("M94 58v18h18", "svg-ink") + T(56, 92, "{", "svg-tr", "start") + T(64, 108, "nom: …", "svg-t", "start") + T(64, 126, "âge: …", "svg-t", "start") + T(56, 144, "}", "svg-tr", "start"), "Documents", "MongoDB"],
      [R(28, 62, 28, 92, "m-soft") + R(63, 62, 28, 92, "svg-fact") + R(98, 62, 28, 92, "m-soft") + each(3, function (j) { return L(28, 85 + j * 23, 126, 85 + j * 23); }), "Colonnes", "Cassandra, HBase"],
      [L(40, 80, 112, 72) + L(40, 80, 76, 140) + L(112, 72, 76, 140) + L(76, 140, 124, 142) + C(40, 80, 13, "svg-fact") + C(112, 72, 13, "m-soft") + C(76, 140, 13, "m-soft") + C(124, 142, 9, "m-soft"), "Graphes", "Neo4j"]
    ]);
  }, a: "Quatre images : une <b>clé</b> ouvre une case, une <b>feuille</b> JSON, un <b>rayon</b> vertical, un <b>réseau</b> d'amis." };

  M.cap = { t: "Le triangle CAP", h: 345, d: function () {
    return P("M330 60L120 268L540 268Z", "m-tri") +
      C(330, 60, 30, "m-ink") + T(330, 69, "C", "m-on huge") + C(120, 268, 30, "m-ink") + T(120, 277, "A", "m-on huge") + C(540, 268, 30, "m-ink") + T(540, 277, "P", "m-on huge") +
      K(T(372, 48, "Cohérence", "svg-tb big", "start")) + T(372, 68, "tous voient la même donnée", "svg-t", "start") +
      K(T(120, 318, "Disponibilité", "svg-tb big")) + T(120, 337, "toujours une réponse") +
      K(T(540, 318, "Partition", "svg-tb big")) + T(540, 337, "survit à une coupure réseau") +
      T(330, 196, "2 sur 3", "svg-tr huge") + T(330, 218, "jamais les trois") +
      T(474, 146, "CP", "svg-tr big", "start") + K(T(474, 165, "HBase, MongoDB", "svg-t", "start")) + T(474, 184, "ex. paiement bancaire", "svg-t", "start") +
      T(330, 290, "AP", "svg-tr big") + K(T(330, 309, "Cassandra, DynamoDB")) + T(330, 328, "ex. fil d'actualité") +
      T(188, 146, "CA", "svg-tr big", "end") + K(T(188, 165, "relationnel classique", "svg-t", "end")) + T(188, 184, "sans coupure réseau", "svg-t", "end");
  }, a: "Le réseau coupe (P) : la <b>banque</b> choisit C (mieux vaut refuser), le <b>réseau social</b> choisit A (mieux vaut répondre)." };

  M.acid = { t: "ACID en 4 images", h: 210, d: function () {
    var sq = function (y, c) { return each(3, function (j) { return R(34 + j * 31, y, 25, 25, c); }); };
    return cards([
      [sq(62, "m-green") + T(77, 108, "ou") + sq(120, "m-empty"), "Atomicité", "tout ou rien"],
      [C(40, 104, 24, "m-greensoft") + T(40, 111, "✓", "m-gt") + A(68, 104, 90, 104) + C(116, 104, 24, "m-greensoft") + T(116, 111, "✓", "m-gt"), "Cohérence", "état valide → état valide"],
      [C(77, 104, 40, "m-bubble") + R(59, 90, 36, 28, "m-ink") + T(77, 109, "T1", "m-on b") + R(8, 60, 26, 20, "m-empty") + T(21, 74, "T2") + R(121, 134, 26, 20, "m-empty") + T(134, 148, "T3"), "Isolation", "comme si elle était seule"],
      [cyl(48, 80, 58, 62, "m-soft") + T(77, 122, "commit", "svg-tb") + bolt(128, 62), "Durabilité", "survit à la panne"]
    ]);
  }, a: "<b>A</b> : l'interrupteur. <b>C</b> : le feu reste vert. <b>I</b> : la bulle. <b>D</b> : gravé sur le disque. Il faut les <b>quatre</b>." };

  M.scalabilite = { t: "Grandir en hauteur ou en largeur", h: 220, d: function () {
    return R(8, 8, 314, 204) + R(338, 8, 314, 204) +
      K(T(165, 34, "Verticale", "svg-tb big")) + server(60, 140, 40, 34) + A(112, 150, 160, 130, true) + server(180, 56, 84, 118) + T(165, 200, "une machine plus puissante · SQL") +
      K(T(495, 34, "Horizontale", "svg-tb big")) + server(362, 140, 40, 34) + A(412, 150, 452, 130, true) +
      each(3, function (r) { return each(3, function (c) { return server(466 + c * 54, 56 + r * 41, 44, 34); }); }) + T(495, 200, "plus de machines · Big Data");
  }, a: "<b>V</b>erticale : on ajoute des étages à l'immeuble. <b>H</b>orizontale : on construit d'autres maisons." };

  // ---------- Hadoop ----------
  M.ecosysteme = { t: "L'usine Hadoop", h: 286, d: function () {
    var chips = function (y, l, w) {
      var x0 = 330 - (l.length * (w + 3) - 3) / 2;
      return K(l.map(function (n, i) { return R(x0 + i * (w + 3), y, w, 26, "m-soft") + T(x0 + i * (w + 3) + w / 2, y + 17, n, "svg-tb"); }).join(""));
    };
    return P("M158 72L330 10L502 72Z", "svg-fill") + T(330, 55, "HADOOP", "svg-tb big") +
      R(166, 72, 328, 72) + T(330, 91, "Traitement : les machines", "svg-tr") + chips(104, ["MapReduce", "Spark", "Hive", "Pig"], 79) +
      R(166, 144, 328, 62) + T(330, 163, "Ressources : le chef d'atelier", "svg-tr") + chips(172, ["YARN"], 75) +
      R(166, 206, 328, 72) + T(330, 225, "Stockage : le dépôt", "svg-tr") + chips(238, ["HDFS", "HBase"], 75) +
      R(8, 176, 122, 102) + T(69, 197, "Ingestion :", "svg-tr") + T(69, 213, "la livraison", "svg-tr") + K(T(69, 240, "Sqoop", "svg-tb"), T(69, 262, "Flume", "svg-tb")) + A(130, 242, 164, 242, true) +
      R(530, 72, 122, 134) + T(591, 93, "Coordination :", "svg-tr") + T(591, 109, "le bureau", "svg-tr") + K(T(591, 138, "ZooKeeper", "svg-tb"), T(591, 160, "Oozie", "svg-tb"), T(591, 182, "Ambari", "svg-tb")) + L(494, 140, 530, 140);
  }, a: "<b>Sq</b>oop = <b>SQ</b>L ↔ Had<b>oop</b>. Flume = le canal où coulent les logs. ZooKeeper = le gardien du zoo." };

  M.blocs = { t: "Couper un fichier de 410 Mo en blocs de 64 Mo", h: 232, d: function () {
    var s = 1.5, bar = function (y, h, txt) {
      return each(7, function (i) {
        var last = i === 6, x = 20 + i * 64 * s, w = (last ? 26 : 64) * s - 2;
        return R(x, y, w, h, last ? "svg-fact" : i % 2 ? "m-soft" : "svg-fill", 2) + (txt ? T(x + w / 2, y + h / 2 + 5, last ? "26" : "64", last ? "svg-tr" : "svg-tb") : "");
      });
    };
    return T(20, 24, "1. Je coupe : 410 / 64 ≈ 6,4, donc", "svg-t", "start") + K(T(214, 24, "7 blocs", "svg-tr", "start")) + bar(38, 44, true) +
      P("M20 90v8h574v-8", "svg-line") + T(307, 114, "6 × 64 = 384 Mo") + T(616, 112, "le reste", "svg-tr") +
      T(20, 148, "2. Je copie 3 fois : 410 × 3 =", "svg-t", "start") + K(T(188, 148, "1230 Mo", "svg-tr", "start")) + T(280, 148, "sur le disque, et 7 × 3 =", "svg-t", "start") + K(T(418, 148, "21 copies de blocs", "svg-tr", "start")) +
      bar(162, 16) + bar(184, 16) + bar(206, 16);
  }, a: "Comme une tablette de chocolat : on arrondit <b>toujours au supérieur</b>, et le dernier carré est plus petit." };

  function hdfsBase() {
    var dn = function (x, n) { return R(x, 200, 105, 56) + T(x + 52, 222, "DataNode " + n, "svg-tb"); };
    return R(400, 14, 200, 56, "svg-fact") + T(500, 38, "NameNode", "svg-tr big") + T(500, 57, "l'annuaire") +
      R(20, 112, 120, 56, "m-ink") + T(80, 146, "Client", "m-on big b") + dn(260, 1) + dn(400, 2) + dn(540, 3);
  }
  M.lecture = { t: "Lire un fichier HDFS en 4 temps", h: 266, d: function () {
    return hdfsBase() + T(312, 243, "bloc A") + T(452, 243, "bloc B") + T(592, 243, "bloc C") +
      A(142, 118, 398, 32) + A(398, 62, 142, 134) + A(258, 226, 142, 164, true) + A(440, 198, 142, 156, true) + A(580, 198, 142, 147, true) +
      N(110, 66, 1) + K(T(126, 70, "Où est mon fichier ?", "svg-t", "start")) + N(330, 104, 2) + K(T(346, 108, "Liste des blocs et des DataNodes", "svg-t", "start")) +
      N(478, 160, 3) + K(T(494, 164, "Lecture directe des blocs", "svg-t", "start")) + N(30, 194, 4) + K(T(46, 198, "Assembler A + B + C", "svg-t", "start"));
  }, a: "Comme au téléphone : je <b>demande</b> le numéro à l'annuaire, puis j'<b>appelle directement</b>. Les données ne passent jamais par le NameNode." };

  M.ecriture = { t: "Écrire un fichier HDFS en 6 temps", h: 318, d: function () {
    return hdfsBase() + each(3, function (i) { return T(312 + i * 140, 243, "A, copie " + (i + 1)); }) +
      A(142, 122, 398, 50) + A(398, 66, 142, 142) + A(142, 160, 258, 218, true) + A(366, 228, 398, 228, true) + A(506, 228, 538, 228, true) +
      P("M592 258V288H80V176", "m-dash") + head(80, 200, 80, 170) + P("M80 110V24H390", "svg-line") + head(300, 24, 398, 24) +
      N(116, 76, 1) + K(T(132, 80, "Créer le fichier", "svg-t", "start")) + N(338, 106, 2) + K(T(354, 110, "Liste : DN1, DN2, DN3", "svg-t", "start")) +
      N(228, 178, 3) + K(T(244, 182, "Envoi du bloc A", "svg-t", "start")) + N(396, 178, 4) + K(T(412, 182, "Pipeline DN1 → DN2 → DN3", "svg-t", "start")) +
      N(180, 288, 5) + K(T(196, 308, "Accusés de réception (ACK), puis bloc suivant", "svg-t", "start")) + N(110, 24, 6) + K(T(128, 16, "Fin : métadonnées enregistrées", "svg-t", "start"));
  }, a: "Une chaîne de seaux : le client donne le bloc <b>une seule fois</b>, les DataNodes se le passent." };

  M.panne = { t: "Un DataNode tombe en panne", h: 226, d: function () {
    var pan = function (i, title, on, body) {
      var x = 8 + i * 220;
      return R(x, 8, 204, 210) + '<g transform="translate(' + x + ',0)">' + N(22, 32, i + 1) + K(T(40, 37, title, "svg-tb big", "start")) +
        each(4, function (j) {
          var dead = j === 1, has = on.indexOf(j) > -1, c = 32 + j * 46;
          return R(c - 20, 118, 40, 56, dead ? "svg-fact" : "svg-fill") + T(c, 134, "DN" + (j + 1), dead ? "svg-tr" : "svg-t") +
            (has ? R(c - 12, 142, 24, 24, "m-ink", 2) + T(c, 159, "A", "m-on b") : "") + (dead ? P("M" + (c - 11) + " 143l22 22m0 -22l-22 22", "m-red") : "");
        }) + body + "</g>";
    };
    var beat = function (x) { return P("M" + x + " 98h8l5 -14 7 24 5 -10h9", "m-beat"); };
    return pan(0, "Détecter", [0, 2], beat(15) + P("M61 98h34", "m-red") + beat(107) + beat(153) + T(102, 200, "DN2 n'a plus de heartbeat")) +
      pan(1, "Répliquer", [0, 2, 3], P("M32 114Q100 50 164 108", "m-red") + head(130, 78, 168, 113, true) + T(102, 200, "A retrouve ses 3 copies")) +
      pan(2, "Mettre à jour", [0, 2, 3], R(30, 56, 144, 46, "svg-fact") + T(102, 74, "NameNode", "svg-tr") + T(102, 92, "A → DN1, DN3, DN4") + T(102, 200, "les métadonnées changent"));
  }, a: "<b>D-R-M</b> : <b>D</b>étecter, <b>R</b>épliquer, <b>M</b>ettre à jour." };

  M.mapreduce = { t: "WordCount, étape par étape", h: 250, d: function () {
    var w = { le: "svg-fact", vent: "m-soft", ciel: "m-greensoft" }, chip = function (x, y, k, s, wd) { return R(x, y, wd, 28, w[k]) + T(x + wd / 2, y + 19, s, "svg-tb"); };
    var hd = function (x, s, q) { return K(T(x, 24, s, "svg-tr big")) + T(x, 44, q); };
    return hd(72, "Split", "couper") + hd(230, "Map", "étiqueter") + hd(410, "Shuffle &amp; Sort", "ranger par mot") + hd(590, "Reduce", "additionner") +
      R(14, 78, 116, 50) + T(72, 108, "le vent", "svg-tb big") + R(14, 180, 116, 50) + T(72, 210, "le ciel", "svg-tb big") +
      A(132, 103, 182, 103) + A(132, 205, 182, 205) +
      K(chip(186, 72, "le", "(le, 1)", 88), chip(186, 106, "vent", "(vent, 1)", 88)) + K(chip(186, 174, "le", "(le, 1)", 88), chip(186, 208, "ciel", "(ciel, 1)", 88)) +
      A(276, 86, 350, 148) + A(276, 120, 350, 212) + A(276, 188, 350, 160) + A(276, 222, 350, 98) +
      K(chip(354, 78, "ciel", "ciel (1)", 112)) + K(chip(354, 140, "le", "le (1, 1)", 112)) + K(chip(354, 202, "vent", "vent (1)", 112)) +
      A(468, 92, 542, 92) + A(468, 154, 542, 154) + A(468, 216, 542, 216) +
      K(chip(546, 78, "ciel", "ciel 1", 88)) + K(chip(546, 140, "le", "le 2", 88)) + K(chip(546, 202, "vent", "vent 1", 88));
  }, a: "Comme compter des billets : je <b>coupe</b> le tas, j'<b>étiquette</b>, je <b>range</b> par valeur, j'<b>additionne</b> chaque pile." };

  // ---------- Entrepôt ----------
  M.oltp = { t: "La caisse et le tableau de bord", h: 230, d: function () {
    return R(8, 8, 314, 214) + R(338, 8, 314, 214) +
      T(165, 38, "OLTP", "svg-tb huge") + K(T(165, 60, "T comme Transaction", "svg-tr")) +
      P("M32 76h86v104l-11 -8 -11 8 -10 -8 -11 8 -11 -8 -11 8 -10 -8 -11 8Z", "svg-fill") + T(75, 98, "Ticket", "svg-tb") + L(44, 110, 106, 110) + L(44, 124, 106, 124) + L(44, 138, 88, 138) +
      K(T(136, 100, "INSERT, UPDATE, DELETE", "svg-t", "start"), T(136, 122, "données actuelles", "svg-t", "start"), T(136, 144, "beaucoup d'employés", "svg-t", "start")) + T(165, 208, "La caisse du magasin", "svg-tb") +
      T(495, 38, "OLAP", "svg-tb huge") + K(T(495, 60, "A comme Analyse", "svg-tr")) +
      P("M364 80V178H462", "svg-line") + each(4, function (i) { var h = [30, 48, 42, 78][i]; return R(370 + i * 23, 178 - h, 18, h, i === 3 ? "svg-fact" : "m-soft", 1); }) +
      K(T(480, 100, "SELECT (lecture seule)", "svg-t", "start"), T(480, 122, "données historisées", "svg-t", "start"), T(480, 144, "quelques décideurs", "svg-t", "start")) + T(495, 208, "Le tableau de bord du patron", "svg-tb");
  }, a: "OL<b>T</b>P = <b>T</b>ransaction, la caisse. OL<b>A</b>P = <b>A</b>nalyse, le patron." };

  M.inmon = { t: "Les 4 mots d'Inmon", h: 210, d: function () {
    var big = function (l) { return T(20, 68, l, "svg-tr huge"); };
    return cards([
      [big("S") + P("M40 84h30l8 10h42v62H40Z", "m-soft") + T(80, 132, "VENTES", "svg-tb"), "Sujet", "rangé par thème"],
      [big("I") + C(36, 90, 11, "svg-fact") + R(26, 110, 21, 21, "m-soft") + P("M36 140l12 21h-24Z", "m-greensoft") + A(54, 122, 84, 122) + cyl(92, 98, 44, 48, "m-soft"), "Intégrée", "sources au même format"],
      [big("N") + P("M60 106v-14a18 18 0 0 1 36 0v14", "m-lock") + R(50, 106, 56, 44, "m-ink") + C(78, 124, 5, "svg-fill") + L(78, 128, 78, 140, "m-key"), "Non volatile", "lecture seule"],
      [big("H") + C(78, 114, 38, "svg-fill") + P("M78 114V88M78 114L98 124", "m-red") + each(12, function (j) { var a = j * Math.PI / 6; return C((78 + 32 * Math.cos(a)).toFixed(1), (114 + 32 * Math.sin(a)).toFixed(1), 1.8, "m-ink"); }), "Historisée", "chaque donnée est datée"]
    ]);
  }, a: "Retenez <b>SINH</b>, comme la touche de la calculatrice : <b>S</b>ujet, <b>I</b>ntégrée, <b>N</b>on volatile, <b>H</b>istorisée." };

  // ---------- Modélisation ----------
  M.faitdim = { t: "Le fait répond à « combien ? », les dimensions au reste", h: 270, d: function () {
    var d = function (x, y, q, n, e) { return R(x, y, 180, 78) + T(x + 90, y + 22, q, "svg-t") + K(T(x + 90, y + 45, n, "svg-tb big")) + T(x + 90, y + 66, e, "svg-t"); };
    return L(188, 60, 260, 110) + L(472, 60, 400, 110) + L(188, 210, 260, 160) + L(472, 210, 400, 160) +
      C(330, 135, 80, "svg-fact") + T(330, 100, "COMBIEN ?", "svg-tr big") + K(T(330, 126, "Fait = mesures", "svg-tb")) + T(330, 150, "montant, quantité") + T(330, 170, "+ clés étrangères #") +
      d(8, 14, "QUI ?", "Client", "nom, ville") + d(472, 14, "QUOI ?", "Produit", "libellé, famille") + d(8, 178, "OÙ ?", "Lieu", "ville, région, pays") + d(472, 178, "QUAND ?", "Temps", "jour, mois, année");
  }, a: "Si on peut l'<b>additionner</b>, c'est une mesure (fait). Si on dit « <b>par</b> … », c'est une dimension." };

  M.schemas = { t: "Étoile, flocon ou constellation ?", h: 262, d: function () {
    var F = function (x, y) { return R(x - 17, y - 17, 34, 34, "m-badge") + T(x, y + 6, "F", "m-on big b"); },
      D = function (x, y) { return R(x - 14, y - 14, 28, 28, "m-soft") + T(x, y + 5, "D", "svg-tb"); }, S = function (x, y) { return C(x, y, 8, "m-greensoft"); };
    var ds = [[-56, -46], [56, -46], [-56, 46], [56, 46]], star = function (cx, cy, sub) {
      return ds.map(function (p) { return L(cx, cy, cx + p[0], cy + p[1]); }).join("") +
        (sub ? ds.map(function (p) { var sx = p[0] > 0 ? 1 : -1, x = cx + p[0], y = cy + p[1]; return L(x, y, x + sx * 32, y) + S(x + sx * 32, y); }).join("") : "") +
        ds.map(function (p) { return D(cx + p[0], cy + p[1]); }).join("") + F(cx, cy);
    };
    var pan = function (i, n, a, b) { var x = 8 + i * 220; return R(x, 8, 204, 246) + K(T(x + 102, 34, n, "svg-tb big")) + T(x + 102, 222, a, "svg-tr") + T(x + 102, 242, b); };
    var c = 550, y = 126;
    return pan(0, "Étoile", "1 fait", "dimensions entières") + pan(1, "Flocon", "1 fait", "dimensions découpées") + pan(2, "Constellation", "2 faits ou plus", "dimensions partagées") +
      star(110, y) + star(330, y, true) +
      L(c - 55, y, c, y - 40) + L(c + 55, y, c, y - 40) + L(c - 55, y, c, y + 40) + L(c + 55, y, c, y + 40) + L(c - 55, y, c - 55, y + 58) + L(c + 55, y, c + 55, y - 58) +
      D(c, y - 40) + D(c, y + 40) + D(c - 55, y + 58) + D(c + 55, y - 58) + F(c - 55, y) + F(c + 55, y);
  }, a: "<b>Comptez les F.</b> Deux F ou plus : constellation. Un seul F et des petits ronds au bout : flocon. Sinon : étoile." };

  M.hierarchie = { t: "La pyramide du Temps", h: 250, d: function () {
    var n = ["Année", "Trimestre", "Mois", "Jour"], q = ["1 total", "4 par an", "12 par an", "365 par an"];
    return each(4, function (i) {
      var y = 10 + i * 58, a = 46 + i * 34, b = a + 30;
      return P("M" + (330 - a) + " " + y + "H" + (330 + a) + "L" + (330 + b) + " " + (y + 52) + "H" + (330 - b) + "Z", i % 2 ? "m-soft" : "svg-fill") + K(T(330, y + 24, n[i], "svg-tb big")) + T(330, y + 43, q[i]);
    }) + A(20, 236, 20, 26, true) + K(T(34, 48, "Roll-up", "svg-tr big", "start")) + T(34, 70, "je monte, j'additionne", "svg-t", "start") + T(34, 88, "moins de détail", "svg-t", "start") +
      A(640, 26, 640, 236, true) + K(T(626, 48, "Drill-down", "svg-tr big", "end")) + T(626, 70, "je descends, je détaille", "svg-t", "end") + T(626, 88, "plus de détail", "svg-t", "end");
  }, a: "<b>Up</b> = monter, <b>down</b> = descendre. La granularité, c'est l'étage où vous êtes." };

  // ---------- ETL ----------
  M.etl = { t: "L'ETL, c'est la cuisine", h: 270, d: function () {
    var pan = function (i, l, n, im, r1, r2, tool) {
      var x = 8 + i * 226;
      return R(x, 8, 192, 254) + '<g transform="translate(' + x + ',0)">' + T(24, 44, l, "svg-tr huge") + K(T(46, 42, n, "svg-tb big", "start")) + im + T(96, 176, r1, "svg-tb") +
        K(T(96, 197, r2)) + L(20, 210, 172, 210) + T(96, 227, "Outils Oracle") + K(T(96, 247, tool)) + "</g>";
    };
    return pan(0, "E", "Extraction", P("M66 104a30 34 0 0 1 60 0", "svg-ink") + C(80, 98, 11, "svg-fact") + C(104, 96, 11, "m-greensoft") + R(116, 86, 12, 18, "svg-fact") + P("M52 104h88l-12 48H64Z", "m-soft"), "Je fais les courses", "complète ou incrémentale", "SPOOL, dblink, EXP") +
      A(202, 126, 230, 126, true) +
      pan(1, "T", "Transformation", P("M54 104h84v36q0 14 -14 14H68q-14 0 -14 -14Z", "m-ink") + L(42, 112, 54, 112, "m-lock") + L(138, 112, 150, 112, "m-lock") + each(3, function (j) { return P("M" + (76 + j * 20) + " 96q-7 -8 0 -15t0 -15", "m-red"); }), "Je lave, coupe, mélange", "nettoyer, unifier, dédoublonner", "DECODE, UPDATE, PL/SQL") +
      A(428, 126, 456, 126, true) +
      pan(2, "L", "Load (charger)", '<ellipse cx="96" cy="126" rx="50" ry="24" class="svg-fill"/><ellipse cx="96" cy="124" rx="32" ry="13" class="svg-fact"/>' + P("M34 98v56M29 98v14h10v-14M158 98v56", "m-ink-line"), "Je sers à table", "complet ou incrémental", "SQL*Loader, IMP");
  }, a: "<b>E</b> : les courses. <b>T</b> : la cuisine (l'étape très importante). <b>L</b> : le service dans l'entrepôt." };

  // ---------- OLAP ----------
  M.olapops = { t: "Les 9 opérations OLAP en images", h: 366, d: function () {
    var g = function (x, y, r, c, s, f) { return each(r, function (i) { return each(c, function (j) { return R(x + j * s, y + i * s, s, s, f ? f(i, j) : "svg-fill", 0); }); }); };
    var card = function (x, y, n, s, d) { return R(x, y, 124, 138) + '<g transform="translate(' + x + "," + y + ')">' + d + K(T(62, 20, n, "svg-tb big")) + T(62, 128, s) + "</g>"; };
    var y1 = 32, y2 = 220, x = function (i) { return 8 + i * 130; };
    return T(8, 22, "Restructuration : je change de point de vue", "svg-tr", "start") +
      card(x(0), y1, "Rotate", "je tourne le cube", cube(40, 66, 34, 14) + P("M26 96Q12 44 54 40", "m-red") + head(30, 42, 60, 39, true)) +
      card(x(1), y1, "Switch", "j'échange 2 lignes", g(20, 42, 3, 3, 20, function (i) { return ["svg-fill", "svg-fact", "m-soft"][i]; }) + P("M88 72q20 10 0 20", "m-red") + head(98, 87, 85, 94, true) + head(98, 77, 85, 70, true)) +
      card(x(2), y1, "Split", "1 tableau / membre", each(3, function (i) { return g(10 + i * 37, 58, 3, 3, 10, function () { return ["svg-fill", "m-soft", "svg-fact"][i]; }); })) +
      card(x(3), y1, "Nest", "j'emboîte en lignes", each(2, function (i) { return R(16, 36 + i * 36, 32, 36, i ? "svg-fact" : "m-soft", 0) + T(32, 59 + i * 36, "A" + (i + 1), "svg-tb"); }) + each(4, function (i) { return R(48, 36 + i * 18, 34, 18, "svg-fill", 0) + T(65, 49 + i * 18, "20" + (22 + i % 2), "svg-t sm") + R(82, 36 + i * 18, 28, 18, "svg-fill", 0); })) +
      card(x(4), y1, "Push", "je mets dans la case", R(18, 46, 88, 54) + T(62, 68, "A1 : 4550", "svg-tb") + T(62, 88, "A2 : 5900", "svg-tb") + A(5, 36, 24, 56, true)) +
      T(8, 210, "Granularité : je change d'étage", "svg-tr", "start") +
      card(x(0), y2, "Roll-up", "je regroupe", g(12, 54, 2, 2, 18) + A(54, 72, 74, 72, true) + R(80, 56, 32, 32, "svg-fact", 0) + T(96, 78, "Σ", "svg-tr big")) +
      card(x(1), y2, "Drill-down", "je détaille", R(12, 56, 32, 32, "svg-fact", 0) + A(50, 72, 70, 72, true) + g(76, 54, 2, 2, 18)) +
      T(398, 210, "Ensembliste : je coupe un morceau", "svg-tr", "start") +
      card(x(3), y2, "Slice", "1 dimension fixée", cube(34, 60, 40, 16) + P("M34 60h13v40h-13ZM34 60l16 -16h13l-16 16Z", "svg-fact")) +
      card(x(4), y2, "Dice", "plusieurs fixées", cube(34, 60, 40, 16) + P("M54 60h20v20h-20ZM54 60l8 -8h20l-8 8ZM74 60l8 -8v20l-8 8Z", "svg-fact")) +
      T(330, 280, "Roll-up") + T(330, 298, "et drill-down") + T(330, 316, "sont inverses");
  }, a: "<b>5 + 2 + 2</b>. Slice = une <b>tranche</b> de pain. Dice = un <b>dé</b> coupé dans le bloc." };

  M.rollup = { t: "ROLLUP, CUBE, GROUPING SETS", h: 296, d: function () {
    var row = function (x, y, m) {
      return m ? each(3, function (j) {
        var on = m & (4 >> j), cx = x + j * 26;
        return on ? R(cx, y, 22, 22, ["m-ink", "m-soft", "svg-fact"][j], 3) + T(cx + 11, y + 16, "abc"[j], j ? "svg-tb" : "m-on b") : R(cx, y, 22, 22, "m-empty", 3);
      }) : R(x, y, 74, 22, "m-greensoft", 3) + T(x + 37, y + 16, "( ) total", "svg-tb");
    };
    var pan = function (i, n, f, s) { var x = 8 + i * 220; return R(x, 8, 204, 280) + T(x + 102, 34, n, "svg-tb big") + K(T(x + 102, 254, f, "svg-tr big")) + T(x + 102, 276, s); };
    return pan(0, "ROLLUP(a, b, c)", "n + 1 = 4", "un escalier, de droite à gauche") + K([7, 6, 4, 0].map(function (m, i) { return row(73, 58 + i * 42, m); }).join("")) +
      each(3, function (i) { var y = 72 + i * 42; return P("M160 " + y + "q20 17 2 34", "m-red") + head(172, y + 24, 158, y + 38, true); }) +
      pan(1, "CUBE(a, b, c)", "2ⁿ = 8", "toutes les combinaisons") + K([7, 6, 5, 3, 4, 2, 1, 0].map(function (m, i) { return row(247 + (i > 3 ? 92 : 0), 58 + (i % 4) * 42, m); }).join("")) +
      pan(2, "GROUPING SETS", "ceux que j'écris", "ni plus, ni moins") + [6, 1, 0].map(function (m, i) { return T(494, 81 + i * 50, "✓", "m-gt") + row(516, 63 + i * 50, m); }).join("");
  }, a: "ROLLUP = l'<b>escalier</b>. CUBE = <b>tout</b>. GROUPING SETS = le <b>menu à la carte</b>. Carré vide = <code>NULL</code> dans le résultat." };

  // ---------- Affichage et mode test ----------
  var NS = "http://www.w3.org/2000/svg";
  function setTest(fig, on) {
    var svg = fig.querySelector("svg"), btn = fig.querySelector("button");
    svg.querySelectorAll(".cover").forEach(function (c) { c.remove(); });
    svg.querySelectorAll(".k").forEach(function (k) {
      k.classList.toggle("hid", on);
      if (!on) return;
      var b = k.getBBox(), c = document.createElementNS(NS, "g"), r = document.createElementNS(NS, "rect"), q = document.createElementNS(NS, "text");
      r.setAttribute("x", b.x - 3); r.setAttribute("y", b.y - 1); r.setAttribute("width", b.width + 6); r.setAttribute("height", b.height + 2); r.setAttribute("rx", 4);
      q.setAttribute("x", b.x + b.width / 2); q.setAttribute("y", b.y + b.height / 2 + 5); q.setAttribute("text-anchor", "middle"); q.textContent = "?";
      c.setAttribute("class", "cover"); c.setAttribute("tabindex", "0"); c.setAttribute("role", "button"); c.setAttribute("aria-label", "Révéler le mot caché");
      c.appendChild(r); c.appendChild(q);
      var reveal = function () { k.classList.remove("hid"); c.remove(); if (!svg.querySelector(".cover")) setTest(fig, false); };
      c.addEventListener("click", reveal);
      c.addEventListener("keydown", function (e) {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        var all = [].slice.call(svg.querySelectorAll(".cover")), next = all[all.indexOf(c) + 1];
        reveal(); (next || btn).focus();
      });
      k.parentNode.insertBefore(c, k.nextSibling);
    });
    svg.setAttribute("role", on ? "group" : "img");
    fig.classList.toggle("testing", on);
    btn.textContent = on ? "Tout révéler" : "Cacher les mots";
  }

  var figs = document.querySelectorAll("figure[data-memo]");
  figs.forEach(function (fig) {
    var m = M[fig.getAttribute("data-memo")];
    if (!m) return;
    fig.innerHTML = '<div class="memo-head"><b>' + m.t + '</b><button class="btn small" type="button">Cacher les mots</button></div>' +
      '<div class="memo-draw"><svg viewBox="0 0 660 ' + m.h + '" role="img" aria-label="' + m.t + '">' + m.d() + "</svg></div>" +
      "<figcaption>" + m.a + "</figcaption>";
    fig.querySelector("button").addEventListener("click", function () { setTest(fig, !fig.classList.contains("testing")); });
  });
  document.querySelectorAll("[data-memo-all]").forEach(function (b) {
    b.addEventListener("click", function () { figs.forEach(function (f) { setTest(f, b.getAttribute("data-memo-all") === "hide"); }); });
  });
  // À l'impression, les mots doivent être visibles.
  window.addEventListener("beforeprint", function () { figs.forEach(function (f) { if (f.classList.contains("testing")) setTest(f, false); }); });

  // Les dessins allongent la page : on revient à la section demandée par le lien (#panne…).
  function goHash() {
    var id = "";
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { /* lien mal formé */ }
    var el = id && document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "instant" });
  }
  if (figs.length) {
    goHash();
    window.addEventListener("load", goHash);
  }
})();
