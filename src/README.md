# boutique-react

Mini-boutique en React et TypeScript reprenant le catalogue, la recherche, le filtre par catégorie et le panier de l'Atelier 1.

## Installation et lancement

```bash
npm install
npm run dev

Comparaison Atelier 1 (DOM/TS) vs Atelier 2 (React)

- Dans l'Atelier 1, il fallait appeler manuellement afficherPanier() (et afficherCatalogue() en partie 2) après chaque modification de l'état, au risque d'oublier un appel. Dans l'Atelier 2, on ne les appelle jamais : React relance automatiquement le rendu des composants concernés dès qu'un état (useState) change.

- types.ts, catalogue.ts, outils.ts et panier.ts (ainsi que la base de style) restent identiques car ils contiennent uniquement des types, des données et des fonctions pures sans document ni manipulation directe du DOM.

- Avantage : la découpe en composants (Entete, CarteProduit, Catalogue, Panier, BarreFiltres) et la synchronisation automatique de l'interface. Difficulté : comprendre la circulation des données (props descendantes) et des événements (callbacks remontants) ainsi que les typages *Props.