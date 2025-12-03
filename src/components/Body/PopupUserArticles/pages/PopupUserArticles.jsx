import useTogglePopupStore from "../../../../store/useTogglePopupStore";
import {
  PopupCloseButton,
  PopupTab,
  PopupBodyTab,
} from "../components/PopupComponents.jsx";
import { useEffect, useRef, useState } from "react";
import useAddArticleStore from "../../../../store/useAddArticleStore";
import clsx from "clsx";

// Fonction permettant le transfert d'un article de la wishlist vers le panier
// Gère les doublons et mises à jour de quantité
export const handleAddFromWishToCard = (
  setSizeWarning,
  size,
  wishlistArt,
  allCardArts,
  addArt,
  updateArt,
  openPopup
) => {
  // Vérifie que la taille est sélectionnée
  if (!size) return setSizeWarning(true);

  // Cherche tous les articles avec le même ID (indépendamment de la spécificité)
  const artInCard = allCardArts.filter(
    (art) => wishlistArt.id.split(".")[0] === art.id.split(".")[0]
  );

  // Si l'article n'est pas dans le panier ou n'a pas la même taille, on l'ajoute
  if (artInCard.length === 0 || !artInCard.find((art) => art.size === size)) {
    // Génère un ID unique pour l'article dans le panier
    const idExtended =
      wishlistArt.id.split(".").length !== 2
        ? wishlistArt.id + "." + Math.floor(Math.random() * 999999)
        : wishlistArt.id.split(".")[0] + "." + Math.floor(Math.random() * 999999);

    const newArt = { ...wishlistArt };

    newArt.id = idExtended;
    newArt.size = size;
    newArt.quantity = 1;
    addArt(newArt);
  } else {
    // Sinon, incrémente la quantité de l'article existant
    const articleMatch = artInCard.find((art) => art.size === size);
    updateArt(articleMatch.id, articleMatch.quantity + 1);
  }
  // Affiche l'onglet panier
  openPopup("card");
};

// Composant PopupUserArticles : gère l'affichage du popup de wishlist/panier
// Permet de switcher entre les deux onglets et d'afficher les articles stockés
function PopupUserArticles() {
  // Récupère l'état et les actions du popup via le store Zustand
  const { isPopupOpen, popupType, openPopup, closePopup } =
    useTogglePopupStore();

  // Référence pour accès au DOM du popup
  const popupRef = useRef(null);

  // Effet pour fermer le popup si click en dehors du composant (hors éléments déclencheurs "trigger-popup").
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

    // Nettoie l'écouteur lors du démontage du composant ou de la fermeture
    return () => {
      document.removeEventListener("click", handleClickOutside, true);
    };
  }, [isPopupOpen, closePopup]);

  // État pour gérer l'affichage/masquage du popup s'accordant sur les transitions CSS
  const [popupOut, setPopupOut] = useState(false);
  // État pour gérer le survol du popup (évite la fermeture pendant le hover)
  const [popupMouseOver, setPopupMouseOver] = useState(false);

  // Initialise popupOut à true au montage du composant
  useEffect(() => setPopupOut(true), []);

  // Gère les transitions CSS lors de l'ouverture/fermeture du popup
  useEffect(() => {
    if(isPopupOpen) {
      setPopupOut(false)
    } 
    
    // Lance un timer pour fermer le popup après 5 secondes d'inactivité
    const timer = setTimeout(() => closePopup(), 5000)
    popupMouseOver
    ? clearTimeout(timer)
    : timer

    // Nettoie le timer lors du démontage ou des changements d'état
    return () => {
      clearTimeout(timer)
    }
  }, [isPopupOpen, popupMouseOver])

  // Classes CSS conditionnelles pour les états du popup
  const popupClasses = clsx("popup-user-articles", {
    "popup-active": isPopupOpen,
    "popup-transition": !isPopupOpen && !popupOut,
    "popup-none": popupOut,
  });

  // Récupère les articles wishlist et panier depuis le store Zustand
  const { wishlistArticles, cardArticles } = useAddArticleStore();

  // Rendu du popup utilisateur avec gestion des événements
  return (
    <>
      <div
        ref={popupRef}
        className={popupClasses}
        onMouseOver={() => setPopupMouseOver(true)}
        onMouseOut={() => setPopupMouseOver(false)}
        onTransitionEnd={() => setPopupOut(true)}
      >
        {/* Bouton de fermeture du popup */}
        <PopupCloseButton closePopup={closePopup} />

        {/* Onglets wishlist/panier */}
        <div className="popup-tab">
          <PopupTab
            popupType={popupType}
            type="wishlist"
            openPopup={openPopup}
            title="WISHLIST"
          />
          <PopupTab
            popupType={popupType}
            type="card"
            openPopup={openPopup}
            title="PANIER"
          />
        </div>

        {/* Affichage du contenu selon l'onglet actif */}
        {popupType === "wishlist" && (
          <PopupBodyTab type={popupType} article={wishlistArticles} />
        )}
        {popupType === "card" && (
          <PopupBodyTab type={popupType} article={cardArticles} />
        )}
      </div>
    </>
  );
}

export default PopupUserArticles;
