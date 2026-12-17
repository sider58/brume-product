import { create } from "zustand";

// Store Zustand gérant l'ajout d'articles à la wishlist et au panier
const useAddArticleStore = create((set) => ({

  /*** ETAT WISHLIST ET SES SETTERS ***/

  // Tableau contenant les articles ajoutés en wishlist
  wishlistArticles: [],

  // Ajoute un article en fin de tableau wishlist
  addWishlistArticle: (article) =>
    set((state) => ({
      wishlistArticles: [...state.wishlistArticles, article],
    })),

  // Met à jour un article de la wishlist en fusionnant `newData` sur l'objet existant
  // Utilise `startsWith` pour permettre une correspondance partielle d'ID si nécessaire
  updateWishlistArticle: (artId, newData) =>
    set((state) => ({
      wishlistArticles: state.wishlistArticles.map((obj) =>
        obj.id.startsWith(artId) ? { ...obj, ...newData } : obj
      ),
    })),

  // Supprime un article de la wishlist selon son identifiant exact
  removeWishlistArticle: (artId) =>
    set((state) => ({
      wishlistArticles: state.wishlistArticles.filter((art) => art.id !== artId),
    })),

  // Vide complètement la wishlist
  clearWishlist: () => set({ wishlistArticles: [] }),
  

  /*** ETAT PANIER ET SES SETTERS ***/

  // Tableau contenant les articles présents dans le panier
  cardArticles: [],

  // Ajoute un article au panier
  addCardArticle: (article) =>
    set((state) => ({
      cardArticles: [...state.cardArticles, article],
    })),

  // Met à jour la quantité d'un article dans le panier (identifié par `id`)
  updateCardArticle: (id, quantity) =>
    set((state) => ({
      cardArticles: state.cardArticles.map((art) =>
        art.id === id ? { ...art, quantity: quantity } : art
      ),
    })),

  // Supprime un article du panier à partir de son identifiant
  removeCardArticle: (artId) =>
    set((state) => ({ cardArticles: state.cardArticles.filter((art) => art.id !== artId) })),

}));

/*** SELECTEURS DERIVES ***/
// Le composant ne se re-rend que si la valeur calculée change (comparaison de primitives)

// Somme des quantités présentes dans le panier parmis tous les articles (0 si vide)
export const selectCardLength = (state) =>
  state.cardArticles.reduce((acc, art) => acc + art.quantity, 0);

// Total prix du panier (prix * quantité, 0 si vide)
export const selectCardTotal = (state) =>
  state.cardArticles.reduce((acc, art) => acc + art.price * art.quantity, 0);

export default useAddArticleStore;
