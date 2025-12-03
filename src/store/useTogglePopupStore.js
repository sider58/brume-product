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
}));

export default useTogglePopupStore;
