# Audit complet des quatre dépôts BTL

**Périmètre de l’audit :** code public suivi dans Git, documentation, configuration de projet, dépendances, fichiers de données, tests visibles, historique récent et interfaces GitHub Pages publiées. Les décomptes de lignes ne sont pas une mesure de qualité ; ils donnent un ordre de grandeur du périmètre de code suivi, en excluant les dépendances compilées.

> **Conclusion principale.** Les quatre dépôts ne correspondent pas à quatre sites statiques. Ils forment une famille d’outils opérationnels : collecte de données terrain, consolidation, reporting, import-export, gestion de rôles, formation et publication. La compétence cible est donc le développement d’applications web, et non seulement l’intégration HTML/CSS.

| Dépôt | Périmètre source suivi | Nature du produit | Choix d’architecture dominant | Reconstruction dans le parcours |
| --- | ---: | --- | --- | --- |
| BTL Vodacom Privilège Tracker | 24 395 lignes | Opérations terrain et suivi de déploiement | Connecté, multi-rôles, offline-first | Projet 3 |
| BTL Deployment Report | 51 565 lignes | Dashboard de campagne et reporting | Local d’abord, extensions Supabase | Projet 2 |
| SPSA COBIL Premium | 9 374 lignes | Cockpit de pilotage IT | Local-first, PWA, coffre navigateur | Projet 1 |
| Formation M-Pesa BTL | 14 342 lignes | Produit de formation et supervision | Client React avec passerelle API | Projet 4 |

## 1. BTL Vodacom Privilège Tracker

Le tracker est l’application opérationnelle la plus ambitieuse du groupe. Il organise les activités de terrain autour d’équipes, de campagnes et d’affectations à des points de vente. Son écran publié commence par une connexion MSISDN et une clé de sécurité, puis propose un contrôle de cache. Cette première impression confirme que l’application est utilisée en contexte de travail et que l’état local doit être pris au sérieux. [1]

| Domaine | Éléments relevés | Compétences nécessaires |
| --- | --- | --- |
| Identité et permissions | Rôles d’agent, superviseur, administrateur et super-administrateur ; connexion et contrôle d’accès par écran. | Authentification, RBAC, navigation conditionnelle, session, tests d’autorisation. |
| Données opérationnelles | Utilisateur, campagne, shop, assignation, pointage, lead, rapport journalier, notification et transaction. | Modélisation relationnelle, TypeScript, contraintes métier, migrations. |
| Terrain | Pointage avec position et preuve photo, données de shop, activités hôtesse/BA. | Géolocalisation, File API, consentement, stockage d’images, stratégie mobile. |
| Reporting | Leads, objectifs, résultats de campagne, documents journaliers, exports PDF. | Agrégations, filtres, mise en page de rapport, PDF, qualité de données. |
| Résilience | Cache local, statut réseau, synchronisation différée et file d’attente. | localStorage/IndexedDB, outbox, idempotence, reprise après erreur, PWA. |
| Service distant | Dossier Supabase, accès aux données et logique de synchronisation. | Tables, relations, Auth, RLS, Storage, variables d’environnement, tests d’intégration. |

L’historique confirme un produit qui évolue par flux métier : correction des exports de transactions, restauration d’un registre de transactions, formatage de données, puis publication d’un flux opérationnel Youth F2F. Cela montre pourquoi la formation insiste sur les tests régressifs, les modèles de données stables et les exports comparés à l’écran. Dans ce type d’outil, une petite modification de colonne peut avoir un impact terrain réel. [1]

> **Ce que l’apprenant doit savoir reproduire.** Un agent voit uniquement ses assignations, peut commencer un pointage avec le consentement requis, enregistrer ses actions même sans réseau, puis synchroniser. Un superviseur lit son équipe. Un administrateur paramètre campagnes et objectifs. Les rapports et exports reprennent exactement les données et le périmètre visibles.

## 2. BTL Deployment Report

Le BTL Deployment Report est un tableau de bord de campagne dont l’interface publiée démarre par une sélection de profil Vodacom ou BTL. Cette décision d’entrée est importante : le rôle est déterminé avant de présenter les actions. Le dépôt développe ensuite le pilotage de campagne, les métriques, les imports, la qualité des données, les exports et un journal de changements. [2]

| Domaine | Éléments relevés | Compétences nécessaires |
| --- | --- | --- |
| Démarrage et rôle | Sélecteur de profil, contextes Vodacom et BTL, pages adaptées. | État d’application, gestion de rôle, ergonomie de navigation. |
| Campagnes | Sélecteur de campagne, suivi multi-campagnes, terminologie qui évolue selon le contexte. | Modèle Campaign, état partagé, filtrage, composants paramétrables. |
| Tableau de bord | Mesures, plage de dates, cartes, graphiques, top agents et top shops. | Calculs JavaScript, dates, mise en cache de valeurs dérivées, Recharts. |
| Données | Vue des activations, profil BTL, transactions Merchant, import CSV/XLSX. | CRUD, formulaires, parsing, normalisation, validation et qualité. |
| Gouvernance | Commentaires, journal d’audit, paramétrage de profil et accès. | Traçabilité, permissions, interface d’administration, tests de règles. |
| Livraison | PWA, GitHub Pages et ajustements de title bar. | Manifest, service worker, GitHub Actions, contrôle du build. |

Son historique récent est révélateur : l’ajout de montants aux exports Merchant XLSX fait suite à l’alignement de la matrice Merchant avec les contrôles inline et à l’administration de transactions. La formation en tire trois principes : l’import doit être inspecté avant écriture, la qualité doit être visible, et le fichier exporté doit être vérifié avec les mêmes filtres que le dashboard. [2]

> **Ce que l’apprenant doit savoir reproduire.** Un utilisateur sélectionne son rôle et sa campagne, gère les données autorisées, filtre une période unique, comprend les anomalies, laisse un commentaire de contexte et génère un fichier qui peut être repris par une équipe opérationnelle.

## 3. SPSA COBIL Premium

SPSA COBIL Premium est un cockpit de pilotage IT pensé pour fonctionner principalement dans le navigateur. L’interface publiée expose une navigation claire de direction, une temporalité active, des filtres par responsable et site, des indicateurs, des registres et un accès à l’import-export. Avant import, l’état vide explique que le classeur est la matière de travail. Cette ergonomie constitue un bon modèle pour débuter : l’outil peut être complet sans dépendre immédiatement d’un serveur. [3]

| Domaine | Éléments relevés | Compétences nécessaires |
| --- | --- | --- |
| Registres | Suivi permanent, incidents, projets, fournisseurs, équipements et achats IT. | Schéma de champs, CRUD, listes, statuts, détails et validations. |
| Lecture de direction | Temporalité, activités terminées, incidents ouverts, projets, achats, rythme hebdomadaire et échéances. | Filtres combinés, indicateurs, groupements de dates, états vides. |
| Import | Classeur Excel, choix sélectif, prévisualisation et mapping contextualisé. | File API, XLSX, normalisation, rapport d’erreur, confirmation. |
| Export | Exports cohérents avec le contexte, Excel et PDF de synthèse. | ExcelJS, Blob, HTML de rapport, pagination, vérification de contenu. |
| Expérience locale | PWA, cache, raccourcis clavier, thème, recherche et notifications. | Service worker, manifest, accessibilité clavier, états d’interface. |
| Confidentialité | Coffre local chiffré avec PBKDF2 et AES-GCM. | Web Crypto API, dérivation de clé, chiffrement authentifié, limites du local-first. |

Le dépôt est un cas d’école de **local-first**. Les données de registre sont immédiatement utilisables, leur import est réversible et les livrables restent construits à partir de l’état local. Cela ne signifie pas que le navigateur est un serveur sécurisé : le coffre doit être présenté comme une protection de l’appareil, et non comme un mécanisme multi-utilisateur. Les tests spécifiques à l’import, aux filtres et au chiffrement doivent donc accompagner la construction. [3]

> **Ce que l’apprenant doit savoir reproduire.** Un utilisateur charge un classeur, prévisualise les feuilles, choisit ce qu’il importe, consulte six registres filtrables, obtient des KPI et produit une synthèse PDF/XLSX correspondant exactement à son périmètre de lecture.

## 4. Formation M-Pesa BTL

La formation M-Pesa BTL est elle-même une application de formation. L’écran publié distingue l’accès invité de l’accès avec numéro de téléphone et mot de passe. Il promet l’enregistrement automatique de progression par module et affiche un QR code pour rejoindre la formation. Le code ajoute un client, un serveur, un plan de contenu, des tests et une passerelle qui isole les opérations de connexion, progression, évaluation, supervision et certificat. [4]

| Domaine | Éléments relevés | Compétences nécessaires |
| --- | --- | --- |
| Contenu | Plan pédagogique, slides, modules, sessions et parcours métier. | Modélisation pédagogique, objets de contenu, composition React, routeur. |
| Navigation | Raccourcis clavier, lecture de slides et interface responsive. | Événements clavier, focus, navigation, support mobile. |
| Évaluation | Quiz, tentatives, seuil de réussite et retour. | QCM, correction, feedback pédagogique, persistance et règles. |
| Progression | État par module et synchronisation vers une passerelle. | API client, fetch, tokens, loading/error, contrat JSON. |
| Supervision | Accès superviseur, notation et consolidation des scores. | RBAC, dashboard, agrégation et confidentialité des évaluations. |
| Certification | Règles de délivrance et téléchargement du certificat. | Règles métier, contrôle serveur, génération de document, test de complétion. |

Cette application doit être traitée en dernier. Elle semble plus éditoriale que le tracker, mais elle dépend de nombreux prérequis : le contenu doit être modélisé, le quiz doit être exhaustif, la progression ne doit pas être falsifiable côté client, les rôles doivent être contrôlés et les règles de certificat doivent rester vérifiables. [4]

> **Ce que l’apprenant doit savoir reproduire.** Un visiteur invité peut consulter le contenu limité. Un apprenant authentifié progresse, résout dix cas pratiques par module, reçoit un feedback et conserve ses résultats. Un superviseur lit seulement les personnes de son périmètre et un certificat ne peut être délivré qu’après satisfaction des conditions définies.

## 5. Architecture commune et différences à enseigner

| Sujet | SPSA COBIL | Deployment Report | Tracker Vodacom | Formation M-Pesa |
| --- | --- | --- | --- | --- |
| Frontend | React, TypeScript, composants et styles structurés. | React, TypeScript, tableaux et graphiques. | React, TypeScript, PWA et vues rôle. | React, TypeScript, pages pédagogiques. |
| Données principales | Locales, avec coffre optionnel. | Locales puis services et catalogue. | Supabase et cache local. | Passerelle API et progression distante. |
| Risque prioritaire | Import incorrect ou perte de données locales. | Incohérence entre campagne, filtres et export. | Accès hors périmètre et synchronisation terrain. | Progression/certificat incohérent ou accès excessif. |
| Fonction naviguée | Registres et synthèse. | Dashboard, qualité et reporting. | Opérations de terrain et supervision. | Séances, quiz, progression et supervision. |
| Test minimal | Filtre, import, métrique, export. | Rôle, période, anomalie, export. | RLS, sync, pointage, rapport. | Complétion, quiz, progression, certificat. |

L’ordre des projets retenu par la formation découle directement de cette comparaison. SPSA COBIL enseigne les registres et livrables sans serveur ; Deployment Report ajoute les périmètres de campagne et la qualité ; Tracker Vodacom introduit les risques de production connectée et mobile ; Formation M-Pesa combine contenu, règles, données, rôles et suivi dans une application pédagogique complète.

## 6. Compétences transversales obligatoires

La formation ne part d’aucun prérequis technique. Elle commence donc par l’installation de Node.js, VS Code et Git, la création d’un compte GitHub, le terminal, les paquets et la publication. L’étape HTML/CSS/JavaScript précède délibérément React : l’apprenant doit être capable de comprendre un formulaire, une table, une boucle, un filtre et un événement avant de les cacher derrière un framework.

| Bloc | Pourquoi il est obligatoire pour ces dépôts |
| --- | --- |
| HTML sémantique et accessibilité | Connexions, tables, formulaires, navigation clavier et retours doivent être utilisables par tous. |
| CSS responsive et design system | Les outils sont consultés sur ordinateur et mobile ; leurs états et rôles doivent être immédiatement lisibles. |
| JavaScript et TypeScript | Tous les KPI, filtres, modèles, formulaires et statuts reposent sur des données correctement transformées. |
| React | Les interfaces sont assez riches pour exiger une décomposition en composants et une source de vérité. |
| Import-export | Les organisations continuent à travailler dans Excel et PDF ; le dashboard doit prolonger ces habitudes sans les corrompre. |
| PWA, réseau et navigateur | Le tracker et le cockpit doivent tolérer un réseau instable, une installation locale et des interactions terrain. |
| Backend, Supabase et sécurité | Les données partagées et les rôles ne peuvent pas être sécurisés par du code visuel uniquement. |
| Tests et GitHub Actions | Les historiques des dépôts montrent des corrections de régression : il faut prévenir, pas seulement réparer. |

## Références

[1] [BTL Vodacom Privilège Tracker — dépôt public](https://github.com/eldoradodesign1/BTL-Vodacom-privileg-tracker)  
[2] [BTL Deployment Report — dépôt public](https://github.com/eldoradodesign1/btl-deployment-report)  
[3] [SPSA COBIL Premium — dépôt public](https://github.com/eldoradodesign1/spsa-cobil-premium)  
[4] [Formation M-Pesa BTL — dépôt public](https://github.com/eldoradodesign1/formation-mpesa-btl)
