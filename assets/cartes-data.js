/* Cartes de rappel. Servent aussi de questions ouvertes à l'examen blanc (x: 1).
   k = points attendus, n = combien il en faut (tous par défaut). Contenu tiré des pages de cours du site. */
window.BD_CARTES = [
  // Big Data
  { id: "c1", th: "Big Data, NoSQL", q: "Les 5V du Big Data, avec une phrase pour chacun", x: 1, k: ["Volume : quantités massives (To, Po)", "Vélocité : vitesse de production et de traitement", "Variété : formats divers (texte, image, logs, capteurs)", "Véracité : fiabilité et qualité", "Valeur : connaissances utiles, impact concret"] },
  { id: "c2", th: "Big Data, NoSQL", q: "Deux différences entre Big Data et bases de données traditionnelles", x: 1, n: 2, k: ["Tous types de données / données structurées", "Volumes massifs (To, Po) / volumes modérés", "Scalabilité horizontale / verticale", "Incohérence éventuelle tolérée / transactions ACID"] },
  { id: "c3", th: "Big Data, NoSQL", q: "Pourquoi les bases NoSQL sont-elles privilégiées en Big Data ?", x: 1, k: ["Scalabilité horizontale", "Flexibilité du schéma", "Tolérance aux pannes", "Meilleure gestion des données non structurées"] },
  { id: "c4", th: "Big Data, NoSQL", q: "Les 4 types de bases NoSQL", x: 1, k: ["Clé-valeur", "Orientées documents", "Orientées colonnes", "Orientées graphes"] },
  { id: "c5", th: "Big Data, NoSQL", q: "Le théorème CAP, avec un exemple CP et un exemple AP", x: 1, k: ["Cohérence, Disponibilité, Tolérance au partitionnement", "Un système distribué n'en garantit que deux sur trois", "CP : HBase, MongoDB", "AP : Cassandra, DynamoDB"] },
  { id: "c6", th: "Big Data, NoSQL", q: "ACID : le nom et le sens de chaque lettre", x: 1, k: ["Atomicité : tout ou rien", "Cohérence : d'un état valide à un autre état valide", "Isolation : comme si la transaction était seule", "Durabilité : persiste après le commit, même après une panne"] },
  { id: "c7", th: "Big Data, NoSQL", q: "Pourquoi Spark est-il plus rapide que MapReduce ?", k: ["Il calcule en mémoire (RAM) au lieu de relire le disque", "10 à 100 fois plus rapide", "Un seul moteur : batch, streaming, SQL, ML"] },
  { id: "c8", th: "Big Data, NoSQL", q: "Les unités, de Ko à Yo", k: ["Ko, Mo, Go, To, Po, Eo, Zo, Yo", "Chaque unité vaut 1024 fois la précédente"] },
  // Hadoop
  { id: "h1", th: "Hadoop, HDFS", q: "Rôle du NameNode", x: 1, k: ["Nœud maître, « annuaire » du cluster", "Stocke les métadonnées : fichiers, blocs, emplacements", "Ne stocke pas les données"] },
  { id: "h2", th: "Hadoop, HDFS", q: "Rôle du Secondary NameNode (réponse des corrigés)", x: 1, k: ["Sauvegarde régulièrement les métadonnées (l'annuaire)", "Sert de secours, prend le relais en cas de panne du NameNode"] },
  { id: "h3", th: "Hadoop, HDFS", q: "Rôle des DataNodes", x: 1, k: ["Stockent les blocs", "Créent, suppriment, répliquent les blocs sur ordre du NameNode", "Envoient un heartbeat régulier"] },
  { id: "h4", th: "Hadoop, HDFS", q: "Les étapes de lecture d'un fichier HDFS", x: 1, k: ["Le client interroge le NameNode", "Le NameNode renvoie les emplacements des blocs", "Le client lit directement sur les DataNodes", "Le client reconstruit le fichier dans l'ordre"] },
  { id: "h5", th: "Hadoop, HDFS", q: "Les étapes d'écriture d'un fichier HDFS", x: 1, k: ["Le client demande l'écriture au NameNode, qui vérifie et enregistre le fichier", "Le NameNode donne une liste de DataNodes par bloc", "Le client envoie le bloc au premier DataNode", "Pipeline : le 1er transmet au 2e, le 2e au 3e", "Accusés de réception, puis bloc suivant", "Fin : le NameNode enregistre les métadonnées"] },
  { id: "h6", th: "Hadoop, HDFS", q: "Que se passe-t-il quand un DataNode tombe en panne ?", x: 1, k: ["Détection : plus de heartbeat", "Re-réplication des blocs sur d'autres DataNodes", "Mise à jour des métadonnées"] },
  { id: "h7", th: "Hadoop, HDFS", q: "Deux différences entre HDFS et un système de fichiers classique", x: 1, n: 2, k: ["Distribué / centralisé", "Tolérant aux pannes / peu tolérant", "Gros fichiers / petits fichiers", "Accès séquentiel / accès aléatoire"] },
  { id: "h8", th: "Hadoop, HDFS", q: "Les 5 fonctions de l'écosystème Hadoop, avec un outil chacune", k: ["Stockage : HDFS, HBase", "Ressources : YARN", "Traitement : MapReduce, Spark, Hive, Pig", "Ingestion : Sqoop, Flume", "Coordination : ZooKeeper, Oozie, Ambari"] },
  { id: "h9", th: "Hadoop, HDFS", q: "Nombre de blocs, dernier bloc, espace total : les trois formules", k: ["Blocs = taille du fichier / taille de bloc, arrondi au supérieur", "Dernier bloc = taille − (blocs − 1) × taille de bloc", "Espace total = taille du fichier × réplication"] },
  // MapReduce
  { id: "m1", th: "MapReduce", q: "Les signatures de map et de reduce", k: ["map : (k1 ; v1) → {(k2 ; v2)}", "reduce : (k2 ; {v2}) → {(k3 ; v3)}"] },
  { id: "m2", th: "MapReduce", q: "Les 4 étapes d'un job MapReduce, sur WordCount", k: ["Split : l'entrée est découpée en fragments", "Map : (mot, 1) pour chaque mot", "Shuffle & Sort : (mot, [1, 1, …]), trié par clé", "Reduce : (mot, somme)"] },
  // Entrepôt et modélisation
  { id: "d1", th: "Modélisation", q: "La définition d'un entrepôt de données selon Inmon, et ses 4 caractéristiques", x: 1, k: ["Orientées sujet : organisées par thème", "Intégrées : sources hétérogènes homogénéisées", "Non volatiles : lecture seule, rien n'est modifié", "Historisées : horodatées, on suit l'évolution", "But : support du processus d'aide à la décision"] },
  { id: "d2", th: "Modélisation", q: "Deux différences entre OLTP et OLAP", x: 1, n: 2, k: ["Gérer l'activité quotidienne / analyser et décider", "Lectures et mises à jour / lecture seule", "Données actuelles et détaillées / historisées et agrégées", "Orienté transaction / orienté sujet"] },
  { id: "d3", th: "Modélisation", q: "Pourquoi séparer l'OLTP du décisionnel ?", k: ["Les mises à jour écrasent l'historique", "Les requêtes d'analyse lisent énormément de lignes et posent des verrous", "Les performances des applications baissent"] },
  { id: "d4", th: "Modélisation", q: "Data Warehouse et datamart : la différence", x: 1, k: ["DW : toute l'entreprise", "Datamart : sous-ensemble du DW", "Datamart : pour un département précis, avec un point de vue métier"] },
  { id: "d5", th: "Modélisation", q: "Table de faits et table de dimension : que contient chacune ?", x: 1, k: ["Faits : mesures numériques", "Faits : clés étrangères vers les dimensions", "Dimension : clé primaire et attributs descriptifs", "Dimension : axe d'analyse, avec ses hiérarchies"] },
  { id: "d6", th: "Modélisation", q: "Les 3 types de schémas d'un entrepôt", x: 1, k: ["Étoile : une table de faits reliée directement aux dimensions", "Flocon : dimensions normalisées en sous-tables", "Constellation : plusieurs tables de faits partagent des dimensions"] },
  { id: "d7", th: "Modélisation", q: "La méthode pour passer d'un énoncé à une étoile", k: ["Le fait : le sujet d'analyse, souvent une action", "Les mesures : les nombres qu'on additionne", "Les dimensions : chaque « par … », et toujours le Temps", "Clé primaire soulignée dans chaque dimension", "#Clés étrangères et mesures dans la table de faits"] },
  { id: "d8", th: "Modélisation", q: "Les erreurs qui coûtent des points dans une étoile", k: ["Oublier la dimension Temps", "Oublier les clés primaires et étrangères", "Mettre un attribut descriptif dans la table de faits", "Relier deux dimensions entre elles", "Écrire « flocon » quand il y a deux faits"] },
  // ETL
  { id: "e1", th: "ETL", q: "Les 3 étapes de l'ETL", x: 1, k: ["Extraction : prélever les données des sources, complète ou incrémentale", "Transformation : nettoyer, unifier, dédupliquer, convertir", "Load : charger dans l'entrepôt, complet ou incrémental"] },
  { id: "e2", th: "ETL", q: "Un outil Oracle pour chaque étape de l'ETL", k: ["Extraction : spool, dblink, PL/SQL", "Transformation : DECODE, UPDATE", "Chargement : SQL*Loader, IMP, CREATE TABLE AS SELECT"] },
  // OLAP
  { id: "o1", th: "Opérations OLAP", q: "Les 3 catégories d'opérations OLAP, avec leurs opérations", k: ["Restructuration : Rotate, Switch, Split, Nest, Push", "Granularité : Roll-up, Drill-down", "Ensembliste : Slice, Dice"] },
  { id: "o2", th: "Opérations OLAP", q: "Roll-up et Drill-down", x: 1, k: ["Roll-up : agréger, monter vers un niveau moins détaillé", "Drill-down : détailler, descendre vers un niveau plus fin", "Ce sont des opérations réciproques"] },
  { id: "o3", th: "Opérations OLAP", q: "Slice et Dice", x: 1, k: ["Slice : une seule valeur d'une dimension, on garde une tranche", "Dice : sélection sur plusieurs dimensions, on garde un sous-cube"] },
  { id: "o4", th: "Opérations OLAP", q: "Nest et Push : la différence", k: ["Nest : les membres restent des en-têtes de lignes, imbriqués", "Push : les membres entrent dans les cellules, à côté des valeurs"] },
  // SQL
  { id: "s1", th: "SQL, ROLLUP", q: "Écrivez ROLLUP(a, b, c) avec GROUPING SETS", x: 1, k: ["(a, b, c)", "(a, b)", "(a)", "() pour le total général"] },
  { id: "s2", th: "SQL, ROLLUP", q: "Écrivez CUBE(a, b) avec GROUPING SETS", x: 1, k: ["(a, b)", "(a)", "(b)", "() pour le total général"] },
  { id: "s3", th: "SQL, ROLLUP", q: "Combien de regroupements pour ROLLUP et pour CUBE sur n colonnes ?", k: ["ROLLUP : n + 1", "CUBE : 2 puissance n"] },
  { id: "s4", th: "SQL, ROLLUP", q: "Comment réécrire GROUP BY ROLLUP(a, b) sans ROLLUP ?", x: 1, k: ["SELECT a, b, SUM(m) … GROUP BY a, b", "UNION ALL SELECT a, NULL, SUM(m) … GROUP BY a", "UNION ALL SELECT NULL, NULL, SUM(m) … sans GROUP BY"] }
];
