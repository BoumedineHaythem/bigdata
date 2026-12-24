# Révision Big Data

Site de révision pour l'examen Big Data (M2 WIC), construit à partir des cours et des anciens sujets de `../material/courses/`.

## Ouvrir le site

Double-cliquez sur `index.html`. Le site s'ouvre dans votre navigateur, fonctionne sans internet et sans installation. Votre progression (« Je maîtrise », erreurs du quiz) est gardée dans le navigateur.

## Contenu

- `index.html` : plan du jour, où sont les points, plan de révision, progression
- `cours/` : un résumé par chapitre, avec les points « tombé à l'examen »
- `examens/` : les 8 anciens sujets (2018-19, trois sujets sans date, 2023-24, 2024-25 session normale et rattrapage, examen type 2025-26), question par question, corrections cachées, erreurs des corrigés signalées
- `methodes.html` : la marche à suivre pour chaque type d'exercice
- `exercices.html` : nouveaux exercices dans le style de l'examen, corrigés
- `entrainement.html` : exercices illimités (modélisation, HDFS, SQL, cube OLAP, MapReduce), corrigés automatiquement ; générateur dans `assets/trainer.js`
- `examen-blanc.html` : un sujet sur 20 points chronométré, avec les points perdus par thème
- `cartes.html` : cartes de rappel espacées ; contenu dans `assets/cartes-data.js`
- `quiz.html` : 67 questions de cours, avec mode « revoir mes erreurs »
- `jeu.html` : jeu « Vous êtes le NameNode » (calcul des blocs, réplication, pannes, lectures) ; règles et niveaux dans `assets/jeu.js`
- `memo.html` : 20 dessins à retenir, avec un mode « cacher les mots » pour se tester ; les dessins sont dans `assets/memo.js` et apparaissent aussi dans les cours
- `fiche.html` : une page à relire la veille (imprimable)
- `script.html` : tout ce qu'il faut savoir, écrit pour être lu à voix haute (16 pistes), avec le lecteur des enregistrements en français et en darija (`assets/audio/`)

## Ajouter un ancien examen

Placez le PDF dans `material/courses/` et demandez à Claude de l'ajouter au site.

## Après une modification d'une page

Relancez `node tools/build-search.js` pour mettre à jour la recherche et les compteurs de progression.
