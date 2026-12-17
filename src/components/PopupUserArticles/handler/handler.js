import useAddArticleStore from "../../../store/useAddArticleStore";
import useTogglePopupStore from "../../../store/useTogglePopupStore";
import { useShallow } from "zustand/react/shallow";
import { useEffect, useState } from "react";

// Hook qui a travers sa fonction permet le transfert d'un article de la wishlist vers le panier
export const useAddArtToCard = () => {
    // Récupèration des hooks depuis leurs store
    const { cardArticles, addCardArticle, updateCardArticle } = useAddArticleStore(
        useShallow((s) => ({
            cardArticles: s.cardArticles,
            addCardArticle: s.addCardArticle,
            updateCardArticle: s.updateCardArticle,
        }))
    )
    const openPopup = useTogglePopupStore((s) => s.openPopup)
    
    const handleWishlistArtToCard = (wishlistArt, size) => {
        // Cherche tous les articles avec le même ID (indépendamment de leurs spécificité)
        const artInCard = cardArticles.filter(
            (cardArt) => wishlistArt.id.split(".")[0] === cardArt.id.split(".")[0]
        );

        // Si l'article n'est pas dans le panier ou n'a pas la même taille, on l'ajoute
        if(artInCard.length === 0 || !artInCard.find((cardArt) => cardArt.size === size)) {
            // Génère un ID unique pour l'article dans le panier
            const idExtended =
            wishlistArt.id.split(".").length !== 2
                ? wishlistArt.id + "." + Math.floor(Math.random() * 999999)
                : wishlistArt.id.split(".")[0] + "." + Math.floor(Math.random() * 999999);

            const newArt = { ...wishlistArt };

            // Ajout d'un nouvel article!
            newArt.id = idExtended;
            newArt.size = size;
            newArt.quantity = 1;
            addCardArticle(newArt);
        } else {
            // Sinon, incrémente la quantité de l'article existant
            const articleMatch = artInCard.find((art) => art.size === size);
            updateCardArticle(articleMatch.id, articleMatch.quantity + 1);
        }
        // Affiche l'onglet panier
        openPopup("card");
    };

    return handleWishlistArtToCard;
}

// Gére le click en dehors du popup et dès lors, sa cloture
export const handleClickOutsidePopup = (ref, event, closePopup) => {
    // Vérifie si le click est en dehors du popup
    const isOutside = ref.current && !ref.current.contains(event.target);
    // Vérifie si le click n'est pas sur un élément déclencheur (ex: icônes du navbar)
    const isNotTriggerElement = !event.target.classList.contains("trigger-popup");

    if(isOutside && isNotTriggerElement) {
        setTimeout(() => closePopup());
    }
};

// Hook qui a pour effet la gestion de la transition du display du popup
export const usePopupTransition = () => {
    // Etats incontournables pour la gestion du toggle du popup
    const { isPopupOpen, closePopup, openPopup, popupType } = useTogglePopupStore(
        useShallow((s) => ({
            isPopupOpen: s.isPopupOpen,
            closePopup: s.closePopup,
            openPopup: s.openPopup,
            popupType: s.popupType,
        }))
    )

    // popupFadeOut va permettre la transition
    // true: transition a été exécutée, popup en display: none
    // false: pas de transition
    const [popupTransitionOut, setPopupTransitionOut] = useState(true);
    // popupMouseOver nous indique si le popup est survolé (ou non)
    const [popupMouseOver, setPopupMouseOver] = useState(false);

    // Paramètrage lors de l'apparition/disparition du popup
    useEffect(() => {
        isPopupOpen ? setPopupTransitionOut(false) : setPopupMouseOver(false)
    }, [isPopupOpen, popupTransitionOut, popupMouseOver])

    // Gestion du CSS lors de l'ouverture/fermeture du popup
    useEffect(() => {
        // Timer pour fermer le popup après 5 secondes d'inactivité (mouseover)
        const timer = setTimeout(() => {
            if(isPopupOpen && !popupMouseOver) closePopup()
        }, 4000)

        // Au mouseover le popup résiste
        if(popupMouseOver) {
            clearTimeout(timer)
            !isPopupOpen && openPopup(popupType)
        }

        // Nettoie le timer lors du démontage ou changements d'état
        return () => {
          clearTimeout(timer)
        }
    }, [
        isPopupOpen,
        popupMouseOver, 
        closePopup, 
        openPopup, 
        popupType
    ])

    return {
        popupTransitionOut,
        setPopupTransitionOut,
        popupMouseOver, 
        setPopupMouseOver
    }
}
