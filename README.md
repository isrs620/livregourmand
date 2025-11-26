# Backend - LivresGourmands
Backend Node.js + Express pour le projet LivresGourmands (Programmation Web avancée - 420-WA6-AG)

## Contenu
- server.js
- config/db.js
- controllers/*
- models/*
- routes/*
- scripts/cron_paniers.js
- schema.sql (DDL)

## Installation
1. Copier `.env.example` vers `.env` et remplir vos paramètres MySQL et JWT_SECRET.
2. Installer dépendances: `npm install`
3. Créer la base de données: exécuter `schema.sql` dans MySQL Workbench.
4. Lancer le serveur: `npm run dev` (avec nodemon) ou `npm start`.

## Endpoints principaux
- POST /api/auth/register
- POST /api/auth/login
- GET /api/ouvrages
- GET /api/ouvrages/:id
- POST /api/panier/items (auth)
- POST /api/commandes (auth)
- POST /api/ouvrages/:id/avis (auth, doit avoir acheté)
- POST /api/ouvrages/:id/commentaires (auth)

## Notes
- Les endpoints sensibles sont protégés par JWT + roles middleware.
- Transactionnel: création de commande et décrémentation de stock dans une transaction.