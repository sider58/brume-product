import useTogglePopupStore from "../../../../store/useTogglePopupStore";
import { PopupCloseButton, PopupTab, PopupArticle, PopupBodyTab } from "../components/PopupComponents.jsx";
import imgHeartEmpty from "@assets/icones/heart-svgrepo-com-outlined.svg";
import { useEffect, useRef, useState } from "react";
import { allSizes, colorRef } from "@components/shared/tools";
import useAddArticleStore from "../../../../store/useAddArticleStore";
import cardIcon from "@assets/icones/basket-outlined-shopping-svgrepo-com.svg";
import imgHeartFull from "@assets/icones/heart-svgrepo-com.svg";

// Composant principal du popup utilisateur (wishlist/panier).
// Gère l'ouverture, la fermeture, le switch d'onglet et l'affichage des articles.
function PopupUserArticles() {

  // Récupère l'état et les actions du popup via le store.
  const { 
    isPopupOpen,
    popupType, 
    popupTriggerElement, 
    openPopup, 
    closePopup 
  } = useTogglePopupStore();

  const popupRef = useRef(null);

  // Effet pour fermer le popup si clic en dehors du composant (hors éléments déclencheurs).
  useEffect(() => {
    const handleClickOutside = (event) => {

      // Vérifie si le click est en dehors du popup
      const isOutside =
        popupRef.current && !popupRef.current.contains(event.target);

      // Vérifie si le click n'est pas sur un élément déclencheur (ex: icônes du navbar)
      const isNotTriggerElement = !event.target.classList.contains("trigger-popup");

      if (isOutside && isNotTriggerElement) {
        setTimeout(() => closePopup(), 0);
      }
    };

    // Ajout de l'écouteur d'événement
    isPopupOpen && document.addEventListener("click", handleClickOutside, true);

    // Nettoyer l'écouteur lors du démontage du composant
    return () => {
       document.removeEventListener("click", handleClickOutside, true);
    };
  }, [isPopupOpen]);


  // Récupère les articles wishlist et panier via le store.
  const { wishlistArticles, cardArticles } = useAddArticleStore();

  // Rendu du popup utilisateur.
  return (
    <>
      {isPopupOpen && (
        <div
          ref={popupRef}
          style={{ display: isPopupOpen ? "block" : "none" }}
          className="popup-user-articles"
        >
          {/* Bouton de fermeture */}
          <PopupCloseButton closePopup={closePopup}/>

          {/* Onglets wishlist/panier */}
          <div className="popup-tab">
            <PopupTab popupType={popupType} type="wishlist" openPopup={openPopup} title="WISHLIST" />
            <PopupTab popupType={popupType} type="card" openPopup={openPopup} title="PANIER" />
          </div>

          {/* Affichage du contenu selon l'onglet actif */}
          {isPopupOpen && popupType === "wishlist" && (
            <PopupBodyTab isPopupOpen={isPopupOpen} type={popupType} article={wishlistArticles} />
          )}
          {isPopupOpen && popupType === "card" && (
            <PopupBodyTab isPopupOpen={isPopupOpen} type={popupType} article={cardArticles} />
          )}
        </div>
      )}
    </>
  );
}

export default PopupUserArticles;
