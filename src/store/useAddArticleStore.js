import { create } from "zustand";

// Store Zustand gérant l'ajout d'articles à la wishlist et au panier
const useAddArticleStore = create((set, get) => ({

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

  // Retourne la somme des quantités présentes dans le panier
  // Si le panier est vide, retourne 0
  getCardLength: () => {
    const { cardArticles } = get();
    return cardArticles.length > 0
      ? cardArticles.map((art) => art.quantity).reduce((acc, current) => acc + current, 0)
      : 0;
  },

  // Retourne le total prix du panier (prix * quantité)
  // Si le panier est vide, retourne 0
  getCardTotal: () => {
    const { cardArticles } = get();
    return cardArticles.length > 0
      ? cardArticles.map((art) => art.price * art.quantity).reduce((acc, current) => acc + current, 0)
      : 0;
  },
}));

export default useAddArticleStore;
