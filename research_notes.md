# Notes d’audit — dépôts BTL

## Sources consultées

| Dépôt | URL | Constat initial vérifié |
| --- | --- | --- |
| BTL Vodacom Privilège Tracker | https://github.com/eldoradodesign1/BTL-Vodacom-privileg-tracker | Application de suivi de déploiement des hôtesses. Le dépôt comprend notamment `src`, `supabase`, `tests`, des fichiers PWA et un serveur. |
| BTL Deployment Report | https://github.com/eldoradodesign1/btl-deployment-report | Tableau de bord local d’activités avec import CSV/XLSX et publication GitHub Pages. Des composants de mesures, de dates, de cartes et de rapports sont visibles. |
| SPSA COBIL Premium | https://github.com/eldoradodesign1/spsa-cobil-premium | Cockpit de pilotage IT PWA : registres, filtres, rapport hebdomadaire, import Excel, exports PDF/XLSX, thèmes et tests annoncés dans la documentation. |
| Formation M-Pesa BTL | https://github.com/eldoradodesign1/formation-mpesa-btl | Formation et application avec client, serveur, schéma Drizzle, tests et publication GitHub Pages. Les commits mentionnent notamment des parcours de formation, une connexion, un suivi de progression et un module paiement marchand. |

## Observations des interfaces publiées

| Application | Écran observé | Enseignement produit et technique |
| --- | --- | --- |
| BTL Vodacom Privilège Tracker | Écran de connexion avec identifiant MSISDN, clé de sécurité et action de purge du cache. | La formation devra couvrir la composition d’un formulaire accessible, la validation d’identifiants, la persistance d’une session et les mécanismes de remise à zéro locale. |
| BTL Deployment Report | Écran d’entrée demandant de sélectionner un profil Vodacom ou BTL avant de continuer. | La formation devra expliquer la séparation entre rôle, droits d’interface et contexte utilisateur, puis montrer une navigation qui révèle seulement les actions pertinentes. |
| SPSA COBIL Premium | Cockpit avec navigation de registres, raccourcis clavier, import de classeur, filtres période/responsable/site, indicateurs, zones vides pédagogiques et export. | L’application confirme une architecture locale-first structurée autour d’un modèle de données, d’agrégations, de filtres combinés, d’import-export et d’une interface responsive. |
| Formation M-Pesa BTL | Écran d’accès avec mode invité, authentification par téléphone/mot de passe, QR code et promesse de sauvegarde automatique de la progression par module. | La formation devra aborder l’expérience pédagogique interactive, les parcours conditionnels, les comptes et rôles, la persistance de progression ainsi que l’intégration API côté client. |

## Limite de l’analyse initiale

Ces constats proviennent des pages publiques des dépôts et seront approfondis par l’examen local des fichiers source, des dépendances, de la structure applicative, des tests et des mécanismes de données. Les conclusions de formation ne seront arrêtées qu’après cet audit détaillé.
