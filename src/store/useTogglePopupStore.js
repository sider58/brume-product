import { create } from "zustand";

const useTogglePopupStore = create((set) => ({
  // Toggle du popup
  isPopupOpen: false,

  // Element déclencheur du click
  popupTriggerElement: null,

  // type d'ajout ("wishlist" ou "card")
  popupType: null,

  // Méthode appeler pour afficher le popup
  openPopup: (type, element) =>
    set({
      isPopupOpen: true,
      popupType: type,
      popupTriggerElement: element,
    }),

  // Méthode appeler pour cacher le popup
  closePopup: () =>
    set({
      isPopupOpen: false,
      popupType: null,
    }),
}));

export default useTogglePopupStore;
