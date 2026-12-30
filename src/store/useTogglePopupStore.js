import { create } from "zustand";

// Store Zustand pour gérer l'état du popup utilisateur (wishlist/panier)
const useTogglePopupStore = create((set) => ({
  // Toggle du popup
  isPopupOpen: false,

  // type d'ajout ("wishlist" ou "card")
  popupType: null,

  // Méthode appeler pour afficher le popup
  openPopup: (type) =>
    set({
      isPopupOpen: true,
      popupType: type,
    }),

  // Méthode appeler pour cacher le popup
  closePopup: () =>
    set({
      isPopupOpen: false
    }),

  // Clic sur une icône de la navbar : ferme le popup s'il affiche déjà cet onglet, sinon l'ouvre dessus.
  // Les actions Zustand gardent toujours la même référence : pas besoin de useCallback côté composant.
  togglePopup: (type) =>
    set((state) =>
      state.isPopupOpen && state.popupType === type
        ? { isPopupOpen: false }
        : { isPopupOpen: true, popupType: type }
    ),
}));

export default useTogglePopupStore;
