// Construit assets/search-index.js à partir des pages HTML du site.
// Usage : node tools/build-search.js   (à relancer après avoir modifié une page)
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const pages = [
  "index.html", "methodes.html", "memo.html", "fiche.html", "script.html", "exercices.html", "quiz.html",
  "entrainement.html", "examen-blanc.html", "cartes.html", "jeu.html",
  "cours/bigdata-intro.html", "cours/hadoop.html", "cours/dw-intro.html",
  "cours/modelisation.html", "cours/etl.html", "cours/olap.html",
  "examens/2023-2024.html", "examens/2024-2025.html", "examens/2024-2025-ratt.html", "examens/2025-2026-type.html",
  "examens/2018-2019.html", "examens/sujet-ventes.html", "examens/sujet-laitiers.html", "examens/sujet-restaurant.html"
];

const strip = (s) => s
  .replace(/<script[\s\S]*?<\/script>/g, " ")
  .replace(/<style[\s\S]*?<\/style>/g, " ")
  .replace(/<svg[\s\S]*?<\/svg>/g, " ")
  .replace(/<span class="pts">[\s\S]*?<\/span>/g, " ")
  .replace(/<a class="tombe"[\s\S]*?<\/a>/g, " ")
  .replace(/<[^>]+>/g, " ")
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ")
  .replace(/\s+/g, " ").trim();

const index = [];
const totals = {};

for (const p of pages) {
  const html = fs.readFileSync(path.join(root, p), "utf8");
  const title = strip((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, p])[1]);
  const body = html.match(/<body([^>]*)>/)[1];
  const id = (body.match(/data-page="([^"]+)"/) || [])[1];
  const main = (html.match(/<main[^>]*>([\s\S]*)<\/main>/) || [, ""])[1];

  if (/data-track/.test(body)) totals[id] = (main.match(/<h2 id="/g) || []).length;

  // Une entrée par section h2 (avec son id), plus une pour la page entière.
  const parts = main.split(/(?=<h2[\s>])/);
  parts.forEach((part, i) => {
    const h = part.match(/^<h2(?:\s+id="([^"]+)")?[^>]*>([\s\S]*?)<\/h2>/);
    const text = strip(part).slice(0, 1500);
    if (!text) return;
    if (h) {
      index.push({ t: strip(h[2]).replace(/Je maîtrise$/, ""), p: title, u: p + (h[1] ? "#" + h[1] : ""), x: text });
    } else if (i === 0) {
      index.push({ t: title, p: title, u: p, x: text });
    }
  });
}

const out = "/* Généré par tools/build-search.js — ne pas modifier à la main. */\n" +
  "window.BD_SEARCH = " + JSON.stringify(index) + ";\n" +
  "window.BD_TOTALS = " + JSON.stringify(totals) + ";\n";
fs.writeFileSync(path.join(root, "assets", "search-index.js"), out, "utf8");
console.log(index.length + " entrées, totaux :", totals);
