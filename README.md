# brume — page article e-commerce

Page produit d'une boutique de vêtements fictive (« brume ») construite avec React : image principale, carousel d'images avec visionneuse plein écran, sélection de taille et de quantité, wishlist et panier dans un popup, suggestions d'articles et modals d'informations dans le footer.

Projet d'apprentissage : la page reprend en React une ancienne version en JavaScript vanilla.

## Stack

- React 18 + Vite 5
- Zustand 5 (état global : wishlist, panier, popup)
- clsx (classes CSS conditionnelles)
- CSS classique, un fichier par bloc dans `src/styles/`

## Installation

Prérequis : Node.js 18 ou plus, et pnpm (le dossier `node_modules` est géré par pnpm).

```bash
pnpm install
pnpm dev        # serveur de dev sur http://localhost:5173
```

Autres scripts :

```bash
pnpm build      # build de production dans dist/
pnpm preview    # sert le build localement
pnpm lint       # ESLint
```

Le dépôt contient aussi un `package-lock.json` (npm). `npm install` fonctionne, mais il vaut mieux garder un seul gestionnaire de paquets.

## Structure

```
src/
├── App.jsx                     Navbar + Body + Footer (+ div .container-modal pour les portals)
├── data/                       Données statiques : images (carousel, suggestions) et article affiché
├── store/                      Stores Zustand
│   ├── useAddArticleStore.js   Wishlist, panier, règles d'ajout, sélecteurs (compteurs, total)
│   └── useTogglePopupStore.js  Ouverture/fermeture et onglet du popup
├── shared/tools.jsx            Hooks et constantes partagés (useClickOutside, useLockBodyScroll,
│                               useMediaQuery, breakpoints, tailles, couleurs)
├── components/
│   ├── Navbar.jsx              Logo, icônes wishlist/panier avec compteurs
│   ├── PopupUserArticles/      Popup wishlist/panier (onglets, articles, transfert vers le panier)
│   ├── Body/
│   │   ├── Infos/              Image principale, description, détails, choix taille/quantité, boutons d'ajout
│   │   ├── Carousel/           Carousel principal + modal (pages/, components/, hooks/, functions/)
│   │   └── Suggestions.jsx     Articles suggérés
│   └── Footer/                 Liens et modals (CGV, livraisons, newsletter, contact)
└── styles/                     Un fichier CSS par bloc
```

Alias d'import (définis dans `vite.config.js` et `jsconfig.json`) : `@components/*` → `src/components/*`, `@assets/*` → `src/assets/*`.

## Points à connaître

### Wishlist et panier

- Toutes les règles d'ajout sont dans `useAddArticleStore` : les composants appellent seulement `addToWishlist`, `addToCard`, `remove…` et `clear…`.
- **Identifiants** : un article ajouté avec une taille reçoit l'id `idDeBase.taille` (ex : `eytys-titan-trousers.40`). `getBaseId()` retrouve l'article quelle que soit sa taille.
- **Panier** : même article et même taille → les quantités s'additionnent ; autre taille → nouvelle ligne. La taille est obligatoire : sans taille, les boutons de taille passent en avertissement.
- **Wishlist** : une seule entrée par article. Si on l'ajoute avec une autre taille, l'entrée est mise à jour.
- Les compteurs (navbar, popup, sous-total) passent par des sélecteurs qui renvoient un nombre : un composant ne se re-rend que si ce nombre change.

### Popup wishlist/panier

- Il s'ouvre sur l'onglet concerné à chaque ajout, ou au clic sur une icône de la navbar (un second clic sur la même icône le referme).
- Il se ferme seul au bout de 4 s sans survol (`POPUP_AUTO_CLOSE_MS`), ou au clic en dehors.
- Les éléments qui ouvrent le popup portent la classe `trigger-popup`, pour que le clic d'ouverture ne soit pas pris pour un clic extérieur.
- Pendant la disparition (fondu d'opacité), le survol le fait réapparaître.

### Carousel infini

- `useInfiniteSlider` (dans `Carousel/hooks/`) gère l'état des deux carousels : slides, direction, transform, transition.
- Un clic sur une flèche translate le slider d'une slide avec une transition CSS. À la fin de la transition, la slide quittée passe à l'autre bout du tableau et le transform est remis à zéro sans transition : le défilement paraît infini.
- `direction` (1 = arrière, -1 = avant) décide de l'alignement du slider (classe `d1`) et du côté où les slides sont réinsérées.
- Nombre d'images par slide : 4 sur ordinateur et 2 sur tablette pour le carousel principal ; 3 (ou 4 au-delà de 1995px) et 4 sur tablette pour le modal. En dessous de 720px, il n'y a pas de slides : les images s'empilent. Le modal ne s'ouvre pas non plus (le clic est ignoré).
- Le modal est chargé en lazy loading et rendu dans `.container-modal` via un portal. Il bloque le scroll de la page tant qu'il est ouvert (`useLockBodyScroll`).

### Responsive

- `html { font-size: 62.5% }` : 1rem = 10px, et toutes les tailles sont exprimées en rem.
- Breakpoints principaux : 720px (mobile), 980px (tablette), 1995px (grand écran). Ceux utilisés en JS sont dans `MEDIA` (`shared/tools.jsx`) et doivent rester identiques aux media queries CSS.
- Couleurs et polices sont des variables dans `:root` (`global.css`). Les tailles de la page article sont des variables sur `.article` (`Infos.css`) : les media queries ne changent que leurs valeurs.

### Polices et navigateurs

- Chaque pile de polices appelle d'abord la police installée (Windows), puis sa version web (`… Web`) pour Mac, iPhone et Android. Les deux noms doivent rester différents : un `@font-face` du même nom masque la police installée.
- Les écarts propres à Firefox et Safari sont regroupés dans la section « NAVIGATEURS » de `global.css`.

### Divers

- `StrictMode` est désactivé dans `main.jsx`.
- Bugs connus, à traiter :
  - La croix du popup ne le ferme pas si la souris est dessus (la règle « réapparaît au survol » le rouvre).
