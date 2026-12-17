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
import { useRef } from "react";
import { useClickOutside } from "../../shared/tools";

// Composant PopupUserArticles : gère l'affichage du popup de wishlist/panier
// Permet de switcher entre les deux onglets et d'afficher les articles stockés
function PopupUserArticles() {
  // isPopupOpen: Etat booléan indiquant ouverture/fermeture du popup
  // closePopup: Methode permettant la fermeture du popup
  const { isPopupOpen, closePopup } = useTogglePopupStore(
    useShallow((s) => ({ isPopupOpen: s.isPopupOpen, closePopup: s.closePopup }))
  );
  
  // Hook qui va nous permettre d'identifier et de cloturer le popup,
  // lorsqu'il y'a un click en dehors de celui-ci et de ses triggers
  const popupRef = useRef(null);
  useClickOutside(isPopupOpen, (event) => handleClickOutsidePopup(popupRef, event, closePopup));

  // Hook qui va gérer la transition display du popup
  const {
    popupTransitionOut,
    setPopupTransitionOut,
    setPopupMouseOver
  } = usePopupTransition()

  // Classes CSS conditionnelles qui gère l'affichage du popup;
  // "popup-active": affiche le popup si isPopupOpen
  // "popup-transition": execute une transition selon la méthode usePopupTransition
  // "popup-none": lorsque popupTransitionOut (transition executée), le popup disparaît
  const popupClasses = clsx("popup-user-articles", {
    "popup-active": isPopupOpen,
    "popup-transition": !isPopupOpen && !popupTransitionOut,
    "popup-none": popupTransitionOut,
  });
  

  // Rendu du popup utilisateur avec gestion des événements
  return (
    <>
      <div
        ref={popupRef}
        className={popupClasses}
        onMouseOver={() => setPopupMouseOver(true)}
        onMouseOut={() => setPopupMouseOver(false)}
        onTransitionEnd={() => setPopupTransitionOut(true)}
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

export default PopupUserArticles;
