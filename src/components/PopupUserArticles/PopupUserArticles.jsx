import useTogglePopupStore from "../../store/useTogglePopupStore";
import { useShallow } from "zustand/react/shallow";
import {
  PopupCloseButton,
  PopupTab,
  PopupWishlistBody,
  PopupCardBody,
} from "./components/PopupComponents.jsx";
import clsx from "clsx";
import { usePopupTransition, handleClickOutsidePopup } from "./handler/handler";
import { memo, useCallback, useRef } from "react";
import { MEDIA, useClickOutside, useMediaQuery } from "../../shared/tools";

// Composant PopupUserArticles : gère l'affichage du popup, et de switcher entre les onglets wishlist et panier
function PopupUserArticles() {
  // isPopupOpen: Etat booléan indiquant ouverture/fermeture du popup
  // closePopup: Methode permettant la fermeture du popup
  const { isPopupOpen, closePopup } = useTogglePopupStore(
    useShallow((s) => ({ 
      isPopupOpen: s.isPopupOpen, closePopup: s.closePopup }))
  );
 
  // Hook qui va nous permettre d'identifier et de cloturer le popup,
  // lorsqu'il y'a un click en dehors de celui-ci et de ses triggers
  // useCallback : ce handler est une dépendance de l'effet de useClickOutside,
  const popupRef = useRef(null);
  const onClickOutside = useCallback(
    (event) => handleClickOutsidePopup(popupRef, event, closePopup),
    [closePopup]
  );
  useClickOutside(isPopupOpen, onClickOutside);

  // Gestion de l'effet de transition à l'ouverture/fermeture du popup
  const { popupTransitionOut, handlePopupTransitionEnd } = usePopupTransition()

  const isMobile = useMediaQuery(MEDIA.mobile)

  // Classes CSS conditionnelles qui gère l'affichage du popup;
  // "popup-active": affiche le popup 
  // "popup-transition": execute une transition selon la méthode usePopupTransition
  // "popup-none": lorsque la transition est executée, le popup disparaît
  const popupClasses = clsx("popup-user-articles", {
    "popup-active": !isMobile && isPopupOpen,
    "popup-transition": !isPopupOpen && !popupTransitionOut,
    "popup-none": isMobile || !isPopupOpen && popupTransitionOut,
  });

  // Rendu du popup utilisateur avec gestion des événements
  return (
    <>
      <div
        ref={popupRef}
        className={popupClasses}
        onTransitionEnd={(e) => {
          handlePopupTransitionEnd(e)
        }}
      >
        {/* Bouton de fermeture du popup */}
        <PopupCloseButton/>

        {/* Onglets wishlist/panier */}
        <div className="popup-tab">
          <PopupTab
            type="wishlist"
            title="WISHLIST"
          />
          <PopupTab
            type="card"
            title="PANIER"
          />
        </div>

        {/* Affichage du contenu selon l'onglet actif */}
        <PopupWishlistBody />
        <PopupCardBody />
      </div>
    </>
  );
}

export default memo(PopupUserArticles);
