import { create } from "zustand";

/*** IDENTIFIANTS ***/
// Un article ajouté avec une taille a un id "idDeBase.taille" (ex: "eytys-titan-trousers.40"),
// pour distinguer dans le panier le même article en plusieurs tailles.

// Id de l'article sans sa taille
export const getBaseId = (id) => id.split(".")[0];

// Id de l'article pour une taille donnée (l'id de base si pas de taille)
const getSizedId = (id, size) => (size ? `${getBaseId(id)}.${size}` : getBaseId(id));

// Store Zustand gérant la wishlist et le panier.
// Les règles métier (doublons, tailles, quantités) vivent ici : les composants n'appellent que des actions.
const useAddArticleStore = create((set) => ({

/*** ETAT WISHLIST ET SES ACTIONS ***/

// Tableau contenant les articles ajoutés en wishlist
wishlistArticles: [],

// Ajoute un article à la wishlist (une seule entrée par article).
// Déjà présent avec une autre taille : on met à jour sa taille (et donc son id).
addToWishlist: (article, size) =>
  set((state) => {
    const baseId = getBaseId(article.id);
    const existing = state.wishlistArticles.find(art => getBaseId(art.id) === baseId);

    // L'article n'est pas dans la wishlist
    if(!existing) {
      return { wishlistArticles: [...state.wishlistArticles, { ...article, id: getSizedId(baseId, size), size }] };
    }
    // Même taille : rien ne change (on renvoie l'état tel quel, aucun re-render)
    if(existing.size === size) return state;

    // MAJ de la taille de l'article
    return {
      wishlistArticles: state.wishlistArticles.map(art =>
        art === existing ? { ...art, id: getSizedId(baseId, size), size } : art
      ),
    };
  }),

// Supprime un article de la wishlist selon son identifiant exact
removeWishlistArticle: (artId) =>
  set((state) => ({
    wishlistArticles: state.wishlistArticles.filter(art => art.id !== artId),
  })),

// Vide complètement la wishlist
clearWishlist: () => set({ wishlistArticles: [] }),


/*** ETAT PANIER ET SES ACTIONS ***/

// Tableau contenant les articles présents dans le panier
cardArticles: [],

// Ajoute une "quantity" d'exemplaires d'un article dans une taille donnée.
// Même article et même taille déjà dans le panier : on additionne les quantités.
// Utilisé depuis la page article ET depuis la wishlist du popup.
addToCard: (article, size, quantity = 1) =>
  set((state) => {
    // Si l'id (brut) de l'article correspond à un autre dans le panier
    const sizedId = getSizedId(article.id, size);
    const existing = state.cardArticles.find(art => art.id === sizedId);

    // On incrémente sa quantité
    if(existing) {
      return {
        cardArticles: state.cardArticles.map(art =>
          art === existing 
          ? { ...art, quantity: art.quantity + quantity }
          : art
        ),
      };
    }
    // Sinon on l'ajoute dans cardArticles
    return { cardArticles: [...state.cardArticles, { ...article, id: sizedId, size, quantity }] };
  }),

// Supprime un article du panier à partir de son identifiant
removeCardArticle: (artId) =>
  set((state) => {
    const articleToUpdate = state.cardArticles.find(art => art.id === artId);
    
    // Si l'article est enregistré plus d'une fois
    // On décrémente l'objet
    if(articleToUpdate.quantity > 1) {
      return {
        cardArticles: state.cardArticles.map(art => 
          art === articleToUpdate
          ? {...art, quantity: art.quantity - 1}
          : art
        )
      };
    }
    // Sinon on l'ejecte
    return { 
      cardArticles: state.cardArticles.filter(art => art.id !== artId) 
    };
  }),

  // Vide complètement le panier
  clearCard: () => set({ cardArticles: [] }),
}));

/*** SELECTEURS DERIVES ***/

// Nombre d'articles en wishlist
export const selectWishlistLength = (state) => state.wishlistArticles.length;

// Prix * quantité d'un article dans le panier
export const selectArtPrice = (artId) => (state) => 
  state.cardArticles.reduce((acc, art) => 
    acc + (artId === art.id ? art.price * art.quantity : 0), 0)

// Somme de la quantité d'articles présent dans le panier (0 si vide)
export const selectCardLength = (state) =>
  state.cardArticles.reduce((acc, art) => acc + art?.quantity, 0);

// Total prix du panier (prix * quantité, 0 si vide)
export const selectCardTotal = (state) =>
  state.cardArticles.reduce((acc, art) => acc + art?.price * art?.quantity, 0);

// L'article (quelle que soit sa taille) est-il dans la wishlist ?
export const selectIsInWishlist = (artId) => (state) =>
  state.wishlistArticles.some(art => getBaseId(art.id) === getBaseId(artId));

export default useAddArticleStore;
