# Formation BTL — de zéro à quatre applications opérationnelles

**Auteur : Manus AI**  
**Public : débutant absolu**  
**Rythme conseillé : 32 semaines, 12 heures par semaine**

> **Objectif terminal.** À la fin du parcours, l’apprenant sait concevoir, construire, tester et publier quatre applications web fonctionnelles inspirées des dépôts analysés : un tracker terrain multi-rôles, un tableau de bord de déploiement, un cockpit IT local-first et une formation digitale avec suivi de progression.

## 1. Ce que montrent réellement les quatre dépôts

Les quatre applications partagent un noyau commun : elles transforment des données opérationnelles en décisions, en suivi de terrain ou en apprentissage. Elles ne sont donc pas quatre sites vitrines indépendants. Elles demandent d’articuler interface, modèle de données, règles métier, stockage, import-export, contrôle des accès et qualité de livraison. Pour les reproduire fidèlement, apprendre uniquement le HTML, le CSS et quelques événements JavaScript serait insuffisant ; ces fondamentaux sont indispensables mais doivent conduire progressivement à React, TypeScript, Git, APIs, données, tests et déploiement.

| Dépôt | Finalité confirmée | Architecture et mécanismes significatifs | Niveau cible dans le parcours |
| --- | --- | --- | --- |
| **BTL Vodacom Privilège Tracker** | Suivi de déploiements, des équipes, des pointages et des résultats commerciaux. | React/Vite/TypeScript, interfaces par rôle, géolocalisation et photo de pointage, leads, rapports journaliers PDF, notifications, cache local et synchronisation Supabase, campagnes multiples et tests. [1] | Projet avancé : tracker terrain full-stack. |
| **BTL Deployment Report** | Tableau de bord d’activités, d’abord local, puis connecté à un catalogue de campagnes et à des données persistantes. | Navigation par rôle, métriques, filtres de période, analyse de qualité, CRUD, import CSV/XLSX, graphiques, exports, commentaires et journalisation des changements. [2] | Projet intermédiaire-avancé : reporting et qualité de données. |
| **SPSA COBIL Premium** | Cockpit IT local-first pour registres, synthèse hebdomadaire et livrables de direction. | React/TypeScript, six registres, recherche et filtres, import sélectif Excel, exports XLSX/PDF, PWA, thème, raccourcis, tests et coffre local chiffré. [3] | Projet avancé : gestion de données locale et exports professionnels. |
| **Formation M-Pesa BTL** | Parcours de formation avec séances, slides, évaluations, progression, supervision et certificat. | Client React, séquençage de contenu, navigation clavier, accès invité et authentifié, API externe, suivi de progression par module, quiz, notation superviseur et certificat. [4] | Projet avancé : produit de formation avec API et rôles. |

L’audit révèle également deux choix d’architecture à savoir distinguer. Le cockpit SPSA COBIL protège les données en les conservant principalement dans le navigateur, y compris avec un coffre local chiffré. À l’inverse, le tracker Vodacom et la formation M-Pesa s’appuient sur un service distant pour synchroniser des utilisateurs, des données de suivi ou la progression. L’apprenant doit donc savoir justifier un stockage local, un stockage distant ou une combinaison offline-first, plutôt que choisir une technologie par réflexe.

## 2. Carte exhaustive des compétences à acquérir

| Bloc de compétence | Savoir-faire précis | Applications concernées | Preuve attendue |
| --- | --- | --- | --- |
| **Environnement numérique** | Organiser ses dossiers, créer des comptes, installer un navigateur, VS Code, Node.js et Git ; lire un chemin de fichier ; installer une extension. | Toutes | Poste configuré, captures et premier projet lancé. |
| **Terminal et paquets** | Ouvrir un terminal, naviguer, exécuter une commande, installer une dépendance, interpréter une erreur et relancer un serveur. | Toutes | Projet Vite créé, dépendance ajoutée, scripts `dev`, `build` et `test` exécutés. |
| **Git et GitHub** | Initialiser un dépôt, créer un commit, pousser, utiliser branches/issues, lire les Actions et publier avec GitHub Pages. | Toutes | Dépôt public documenté et site publié. |
| **HTML sémantique** | Structurer une page, formulaires, tableaux, boutons, labels, images, titres et zones de navigation accessibles. | Toutes | Écran de connexion, tableau de données et page de formation sans erreurs de structure. |
| **CSS et responsive** | Boîte, cascade, variables, Flexbox, Grid, media queries, thèmes, animations respectueuses, focus et contraste. | Toutes | Dashboard utilisable sur mobile et ordinateur. |
| **JavaScript fondamental** | Variables, types, conditions, boucles, fonctions, tableaux, objets, modules, dates et gestion d’erreurs. | Toutes | Calculs de KPI, filtrage et validation écrits sans copier-coller opaque. |
| **DOM et interactivité** | Événements, formulaires, rendu d’éléments, modales, menus, raccourcis clavier, drag-and-drop et notifications. | Toutes | CRUD fonctionnel, recherche, navigation et toasts. |
| **Données et règles métier** | Définir entités, identifiants, relations, statuts, contraintes, dates, listes de choix et jeux d’essai réalistes. | Toutes | Modèle de données écrit avant l’interface. |
| **Stockage local** | JSON, localStorage, migration de clé, cache, quota, réinitialisation et export de sauvegarde. | Tracker, SPSA, reporting | Application local-first qui survit à un rechargement. |
| **React et TypeScript** | Composants, props, state, effects, listes, hooks, formulaires contrôlés, interfaces, unions et erreurs de typage. | Les quatre architectures examinées | Application découpée, vérifiée par TypeScript et sans état dupliqué. |
| **Design system** | Tokens, composants réutilisables, icônes, états vides, hiérarchie, navigation par rôle, accessibilité et thème. | Toutes | Bibliothèque cohérente de boutons, champs, badges, tableaux et modales. |
| **Tableaux de bord** | Agrégations, KPI, groupement par date, comparaisons aux objectifs, alertes, filtres combinés, graphique et lecture décisionnelle. | Tracker, reporting, SPSA | Dashboard réactif et cohérent lorsque le périmètre change. |
| **Import et qualité de données** | Lire CSV/XLSX, normaliser en-têtes et dates, prévisualiser, choisir les lignes, détecter les anomalies et préserver le modèle. | Reporting, SPSA | Import sélectif avec rapport d’erreurs compréhensible. |
| **Exports professionnels** | Produire CSV/XLSX stylé, générer un PDF depuis une vue dédiée, télécharger un Blob, gérer la pagination et le contexte de période. | Tracker, reporting, SPSA | Rapport Excel multi-feuilles et PDF A4 contrôlé. |
| **Fonctions navigateur terrain** | Géolocalisation avec consentement, appareil photo/fichier, images, réseau online/offline, PWA, service worker et notifications. | Tracker, SPSA | Pointage simulé avec photo, position, file d’attente hors connexion et reprise. |
| **Backend et APIs** | HTTP, JSON, REST, variables d’environnement, erreurs, secrets, API client, contrats et CORS. | Tracker, reporting, formation | Client qui appelle une API sans exposer de secret. |
| **Supabase et sécurité** | Authentification, tables, relations, politiques RLS, stockage de fichiers, Edge Functions, rôles et audit. | Tracker, reporting, formation | Tables protégées et parcours de connexion cohérent. |
| **Sécurité côté client** | Validation, contrôle d’accès visible mais non suffisant, mots de passe, sessions, chiffrement local Web Crypto, XSS et confidentialité. | Toutes | Données sensibles minimisées ; permissions vérifiées côté service. |
| **Tests et débogage** | Tests unitaires, tests d’interface, cas heureux/erreurs, console, réseau, inspection et correction régressive. | Toutes | Suite de tests ciblant filtres, calculs, import et règles de progression. |
| **Publication et maintenance** | Build de production, variables, PWA, cache, GitHub Actions, GitHub Pages, README, versionnage et diagnostic. | Toutes | Déploiement public reproductible, documentation de reprise. |

## 3. Pédagogie et cadence recommandées

La formation est organisée sur **32 semaines**, à raison de trois séances encadrées de deux heures et six heures de pratique autonome chaque semaine. Le rythme est volontairement soutenu mais respirable : une séance pour comprendre, une séance pour construire avec guidage, une séance pour corriger et relire. Les six heures de pratique sont réservées aux missions, à la reprise d’exercices et à la documentation du projet. Un débutant qui ne peut pas assurer ce rythme doit garder le même ordre mais étaler le parcours à 40–48 semaines ; il ne doit pas brûler les étapes de fondation.

| Phase | Semaines | Finalité pédagogique | Livrable de phase |
| --- | ---: | --- | --- |
| **Fondations numériques** | 1–4 | Prendre en main l’ordinateur, VS Code, terminal, Node, GitHub et la sécurité de base. | Dépôt personnel et mini-site publié. |
| **Web sans magie** | 5–9 | Construire avec HTML, CSS et JavaScript avant de s’appuyer sur un framework. | Mini tracker local avec formulaire et tableau. |
| **Applications structurées** | 10–15 | Introduire React, TypeScript, Tailwind, composants, formulaires, données et dashboard. | BTL Deployment Report minimal. |
| **Données et livrables** | 16–20 | Import/export, graphiques, PDF, local-first, PWA et qualité. | SPSA COBIL fonctionnel. |
| **Terrain connecté** | 21–26 | APIs, Supabase, rôles, synchronisation, photos, géolocalisation et notifications. | Vodacom Tracker fonctionnel. |
| **Formation et livraison** | 27–32 | Produit pédagogique, progression, quiz, certificats, tests, déploiement et documentation. | Formation M-Pesa BTL et portfolio final. |

## 4. Parcours module par module

Chaque module contient une lecture guidée, une démonstration, des micro-manipulations, une **mission pratique livrable**, puis un **quiz de dix questions d’application**. Le quiz est validé à 80 %. Une mauvaise réponse ouvre une explication et indique la leçon à revoir. Aucun quiz ne remplace la mission : la compétence est acquise seulement lorsque le résultat est observable dans le navigateur et versionné dans Git.

| # | Module et durée | Compétence principale | Mission pratique | Réemploi dans les applications |
| ---: | --- | --- | --- | --- |
| 0 | **Démarrer sans se perdre** · 6 h | Fichiers, navigateur, sécurité, vocabulaire. | Créer l’arborescence de travail et un carnet de bord. | Toutes. |
| 1 | **Installer son atelier** · 12 h | VS Code, extensions, Node.js, terminal et npm. | Lancer puis arrêter un serveur local. | Toutes. |
| 2 | **Tracer son travail avec GitHub** · 12 h | Git, commit, push, dépôt et Pages. | Publier une page « bonjour BTL ». | Toutes. |
| 3 | **Écrire une page compréhensible** · 12 h | HTML sémantique et accessibilité initiale. | Maquetter l’écran de connexion Tracker. | Tracker et formation. |
| 4 | **Styliser sans casser** · 16 h | CSS, cascade, tokens, Flexbox, Grid et responsive. | Construire sidebar + tableau responsive. | Tous les dashboards. |
| 5 | **Programmer les interactions** · 16 h | Variables, fonctions, conditions, tableaux, objets et dates. | Calculer trois KPI depuis des activations. | Reporting et SPSA. |
| 6 | **Faire réagir la page** · 16 h | DOM, événements, formulaires, validation et rendu. | Ajouter/modifier/supprimer des activités localement. | SPSA et tracker. |
| 7 | **Sauvegarder sans serveur** · 12 h | JSON, localStorage, cache et réinitialisation. | Garder les données après rechargement. | SPSA et version de départ du tracker. |
| 8 | **Passer à React avec méthode** · 20 h | Vite, composants, props, state et hooks. | Refaire le mini tracker en composants. | Tous les dépôts. |
| 9 | **Éviter les erreurs avec TypeScript** · 16 h | Types, interfaces, unions, props et modèles. | Typer les entités utilisateur, campagne et activité. | Toutes. |
| 10 | **Construire un design system** · 16 h | Tailwind, tokens, composants, états et thèmes. | Créer boutons, champs, badge de statut et modal. | Toutes. |
| 11 | **Modéliser un vrai métier** · 16 h | Entités, relations, statuts, règles et scénarios. | Écrire le modèle du tracker et les règles de clôture. | Tracker. |
| 12 | **Piloter par les données** · 18 h | Agrégations, filtres, objectifs et graphiques. | Dashboard de déploiement filtrable par période. | Reporting, SPSA et tracker. |
| 13 | **Contrôler la qualité** · 14 h | Recherche, tri, validation, anomalies et audit. | Vue qualité qui détecte 5 erreurs de données. | Deployment Report. |
| 14 | **Importer CSV et Excel** · 18 h | File API, CSV, XLSX, mapping et prévisualisation. | Importer un classeur avec choix des feuilles/lignes. | Reporting et SPSA. |
| 15 | **Exporter pour décider** · 18 h | Blobs, CSV, ExcelJS, PDF et mise en page. | Exporter dashboard filtré en XLSX et PDF. | Tracker, reporting et SPSA. |
| 16 | **Rendre l’app installable** · 14 h | PWA, manifest, offline, cache et raccourcis. | Installer une app locale et gérer un écran hors ligne. | Tracker, SPSA et formation. |
| 17 | **Utiliser les capacités du navigateur** · 16 h | Géolocalisation, photo/fichier, notifications et consentement. | Pointage simulé avec photo et position. | Tracker. |
| 18 | **Parler à une API** · 16 h | HTTP, fetch, JSON, variables et erreurs. | Brancher une fausse API et afficher les erreurs utiles. | Tracker et formation. |
| 19 | **Persister avec Supabase** · 22 h | Tables, auth, RLS, Storage et Edge Functions. | Authentifier, enregistrer un lead et téléverser une image. | Tracker, reporting et formation. |
| 20 | **Concevoir les rôles et les parcours** · 16 h | RBAC, permissions, sessions et navigation conditionnelle. | Espaces agent, superviseur et administrateur. | Tracker et formation. |
| 21 | **Construire le cockpit SPSA COBIL** · 24 h | Registres, coffre local, rapport et exports. | Application 3 complète en local-first. | SPSA COBIL. |
| 22 | **Construire le Deployment Report** · 24 h | Campagnes, reporting, qualité, commentaires et audit. | Application 2 complète. | BTL Deployment Report. |
| 23 | **Construire le tracker Vodacom** · 32 h | Campagnes, assignations, pointage, synchronisation et PDF. | Application 1 complète. | Tracker Vodacom. |
| 24 | **Construire la formation M-Pesa** · 28 h | Séquençage, quiz, progression, supervision et certificat. | Application 4 complète. | Formation M-Pesa. |
| 25 | **Tester, publier, expliquer** · 20 h | Vitest, parcours, Actions, Pages, README et démonstration. | Portfolio et quatre liens publiés. | Toutes. |

## 5. Ordre de reconstruction des applications

L’ordre proposé ne suit pas la taille des dépôts ; il suit la dépendance des compétences. **SPSA COBIL** est le premier grand projet car son fonctionnement local-first permet d’apprendre le modèle, les registres, les filtres, l’import et l’export sans mêler immédiatement un serveur ou une authentification. **BTL Deployment Report** vient ensuite : il introduit des données de campagne, des rôles et une analyse plus riche. Le **Tracker Vodacom** arrive lorsque l’apprenant peut isoler les risques de données synchronisées, de géolocalisation et d’interface multi-rôles. La **Formation M-Pesa** clôt le parcours car elle réutilise toutes les fondations et exige en plus une logique de progression, d’évaluation et de supervision.

| Application cible | Découpage de réalisation | Critères de réussite non négociables |
| --- | --- | --- |
| **SPSA COBIL** | Registres → filtres/KPI → rapport → import → exports → PWA → coffre local. | Les filtres changent les KPI et les exports ; une donnée importée n’est pas perdue au rechargement ; les accès sensibles ne sont pas affichés lorsque le coffre est verrouillé. |
| **Deployment Report** | Connexion locale → campagnes → navigation par rôle → données → KPI/graphiques → qualité → import/export → commentaires/audit. | Les rôles ne voient que les actions autorisées ; le périmètre de dates est unique pour les graphiques et les exports ; les anomalies sont explicables. |
| **Tracker Vodacom** | Modèle Supabase → authentification → équipes/shops → pointage → leads → rapports → supervision → sync offline → notifications et PDF. | Un agent ne peut pas agir hors de son périmètre ; les données hors ligne sont reprises ; le rapport quotidien reprend les mêmes données que le dashboard. |
| **Formation M-Pesa** | Modèle de contenus → navigation de séances → évaluation à dix questions → sauvegarde progression → rôle superviseur → certificat → accessibilité. | Le quiz déclenche une explication ; la progression est persistante ; le certificat exige les modules et résultats requis ; le mode invité reste clairement limité. |

## 6. Politique d’évaluation

L’évaluation est continue et tournée vers la capacité à fabriquer. Les quiz de dix questions vérifient les décisions techniques et les erreurs fréquentes. Chaque module comporte une mission qui doit être exécutée, testée, puis décrite dans le journal de projet. Les grands projets font l’objet d’une revue structurée : démonstration d’un cas normal, d’un cas d’erreur, d’un rechargement, d’un écran mobile et d’une commande de build réussie.

| Élément | Pondération | Condition |
| --- | ---: | --- |
| Quiz d’application de chaque module | 20 % | Au moins 80 % par quiz, avec reprises illimitées expliquées. |
| Missions pratiques versionnées | 30 % | Une mission fonctionnelle et un commit descriptif par module. |
| Quatre reconstructions applicatives | 40 % | Fonctions essentielles, données cohérentes, tests minimums et publication. |
| Documentation et démonstration finale | 10 % | README, guide d’installation et présentation de dix minutes. |

## 7. Références d’audit

[1] [BTL Vodacom Privilège Tracker — dépôt public](https://github.com/eldoradodesign1/BTL-Vodacom-privileg-tracker)  
[2] [BTL Deployment Report — dépôt public](https://github.com/eldoradodesign1/btl-deployment-report)  
[3] [SPSA COBIL Premium — dépôt public et documentation](https://github.com/eldoradodesign1/spsa-cobil-premium)  
[4] [Formation M-Pesa BTL — dépôt public](https://github.com/eldoradodesign1/formation-mpesa-btl)
