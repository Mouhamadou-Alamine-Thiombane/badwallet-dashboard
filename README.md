# BadWallet Web Dashboard

SPA Angular 16 (Standalone Components) pour la gestion de portefeuilles électroniques
BadWallet — espace **Agent de guichet** et espace **Client final (self-service)**.

## Prérequis

- Node.js ≥ 18 et npm
- `badwallet-api` lancée sur `http://localhost:8080` (voir le fichier `requests.http` fourni
  dans le cahier des charges pour seeder des données de test)

## Installation et lancement

```bash
npm install
npm start          # ng serve sur http://localhost:4200
```

Build de production :

```bash
npm run build
```

## Connexion (authentification simulée)

L'API BadWallet ne fournit pas d'endpoint d'authentification dédié. La connexion est donc
simulée côté front (voir `AuthService` et le rapport technique) :

- **Client** : saisir un numéro de téléphone correspondant à un portefeuille existant
  (ex. `+221770000001` après avoir lancé le seeder `POST /api/wallets/seed`).
- **Agent** : saisir n'importe quel identifiant d'au moins 3 caractères (ex. `AGT-001`).

## Structure du projet

```
src/app/
├── core/        # services API, signals (state), guards, interceptors, modèles
├── shared/      # pipes, validateurs, directives, composants UI réutilisables
├── layouts/     # AgentLayout / ClientLayout (header + sidebar)
├── features/    # auth, agent (wallets, dépôt, retrait), client (dashboard, transfert, factures, historique)
└── mocks/       # données de test pour développement hors-ligne
```

## Fonctionnalités

**Espace Agent** : listing paginé des portefeuilles, création de portefeuille, recherche
client par téléphone, dépôt et retrait.

**Espace Client** : tableau de bord avec solde temps réel et graphique revenus/dépenses
(Chart.js), transfert d'argent (validateurs personnalisés), consultation et paiement de
factures (multi-sélection), historique des transactions avec filtres.

## État applicatif

Le solde, l'utilisateur connecté et l'historique des transactions sont gérés via des
**Signals Angular 16** (`BalanceStore`, `UserStore`, `TransactionsStore`). Le solde affiché
dans le header du Client se met à jour automatiquement après chaque opération, sans
rechargement de page.

## Documentation complémentaire

Voir `RAPPORT_TECHNIQUE.md` pour le détail des choix d'architecture et des difficultés
rencontrées.
