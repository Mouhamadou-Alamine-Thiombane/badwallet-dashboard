# Rapport technique — BadWallet Web Dashboard

## Choix d'architecture

L'application est construite en **Standalone Components** (Angular 16), sans NgModules,
ce qui permet un découpage clair en quatre couches : `core` (services API, état, guards,
intercepteurs, modèles), `shared` (pipes, validateurs, directives, composants UI
génériques), `layouts` (coquilles Agent / Client avec header et sidebar) et `features`
(pages métier). Le routing utilise le **lazy loading** par composant
(`loadComponent`) pour limiter le bundle initial.

La gestion d'état repose sur les **Signals** plutôt que sur des `BehaviorSubject` :
`BalanceStore`, `UserStore` et `TransactionsStore` sont de simples services
`providedIn: 'root'` exposant des signals en lecture. Cela permet au Header client
d'afficher `{{ balanceStore.balance() | xof }}` et de se mettre à jour automatiquement
dès qu'un dépôt, retrait, transfert ou paiement de facture modifie le signal, sans
souscription manuelle ni `OnPush` à gérer explicitement.

Les appels HTTP sont centralisés dans deux services (`WalletApiService`,
`BillingApiService`) qui encapsulent strictement les endpoints du cahier des charges.
Deux intercepteurs fonctionnels (`authInterceptor`, `errorInterceptor`) gèrent
respectivement l'ajout du token et la traduction des codes HTTP (400/401/403/404/409/500)
en toasts contextuels via `NotificationService`.

## Défis techniques rencontrés

**Absence d'API d'authentification.** Le cahier des charges ne fournit aucun endpoint
`/auth/login`. Une session locale a donc été simulée : le Client s'authentifie avec un
numéro de téléphone validé par `GET /api/wallets/{phone}` (le portefeuille doit exister),
l'Agent avec un simple identifiant. Un jeton local est généré et conservé dans
`localStorage`, transmis par l'intercepteur — ce qui permettra de brancher une vraie
authentification JWT sans toucher au reste de l'application.

**Incohérence d'identifiant pour le dépôt.** L'endpoint de dépôt
(`POST /api/wallets/{id}/deposit`) attend l'ID numérique du portefeuille, alors que tous
les autres endpoints (retrait, transfert, transactions) utilisent le numéro de téléphone.
Le formulaire de dépôt résout donc d'abord l'ID via `GET /api/wallets/{phone}` avant
d'effectuer le dépôt (`switchMap` RxJS), pour garder une UX cohérente côté agent.

**Paiement de factures multi-fournisseurs.** L'endpoint `pay-factures` n'accepte qu'un
seul `serviceName` par appel. La sélection multi-factures peut pourtant couvrir plusieurs
fournisseurs (WOYAFAL, ISM...) : les références sélectionnées sont donc regroupées par
fournisseur puis envoyées via des appels combinés avec `forkJoin`.

**Filtrage de l'historique.** L'API ne propose pas de filtres par date/type sur
`/transactions`. Le filtrage est donc effectué côté client via un signal `computed`
(`TransactionsStore`), recalculé automatiquement à chaque changement de filtre.

## Pistes d'amélioration

Brancher une authentification JWT réelle dès qu'un endpoint sera disponible côté API,
ajouter des tests unitaires (validateurs, pipes, intercepteurs) et un `CanDeactivateGuard`
sur les formulaires non sauvegardés, et migrer la pagination du listing Agent vers une
pagination côté serveur si le volume de portefeuilles augmente.
