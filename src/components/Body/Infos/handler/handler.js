import useTogglePopupStore from "../../../../store/useTogglePopupStore";
import useAddArticleStore from "../../../../store/useAddArticleStore";
import { useShallow } from "zustand/react/shallow";

// État par défaut d'une size (aucune sélectionnée)
const resetSize = { className: null, isActive: false, isWarning: false };

// Fonction gérant le clic sur une taille.
// Active/désactive la taille sélectionnée.
export const handleSizeClick = (e, sizeClicked, setSizeClicked) => {
    if (!sizeClicked.className || sizeClicked.className !== e.currentTarget.classList[0]) {
        setSizeClicked({
            className: e.currentTarget.classList[0],
            isActive: true,
            isWarning: false
        });
    } 
    else {
        sizeClicked.isActive && setSizeClicked(resetSize)
    }
};

// Custom hook gérant l'ajout d'un article
// Encapsule la logique de vérification, mise à jour des stores et affichage du popup
export const useAddingArticle = () => {
    const { isPopupOpen, popupType, openPopup } = useTogglePopupStore(
        useShallow((s) => ({ isPopupOpen: s.isPopupOpen, popupType: s.popupType, openPopup: s.openPopup }))
    );
    const {
        addWishlistArticle,
        updateWishlistArticle,
        addCardArticle,
        updateCardArticle
    } = useAddArticleStore(
        useShallow((s) => ({
            addWishlistArticle: s.addWishlistArticle,
            updateWishlistArticle: s.updateWishlistArticle,
            addCardArticle: s.addCardArticle,
            updateCardArticle: s.updateCardArticle,
        }))
    );

    // Fonction qui va gérer l'ajout d'un article,
    // Du click sur l'un des boutons d'ajout, au transfert de données jusqu'à l'onglet voulu
    const handleAddArticleBtn = (
        e,
        {sizeClicked, setSizeClicked},
        artData, 
        database,
        type
    ) => {
        // Au click sur le btn card, si aucune size n'a été clické
        if(type === "card" && !sizeClicked.isActive) {
            setSizeClicked({...sizeClicked, isWarning: true})
            e.preventDefault();
            return; 
        }

        // Identifiant d'un article propre (sans spécificité.s)
        const articleId = artData.id.split(".")[0];
        const isSameArticle = (art) => art.id.startsWith(articleId);

        if(type === "card") {
            // Même article avec la même size déjà dans le panier ?
            const sameSize = database.find(art => isSameArticle(art) && art.size === artData.size);

            // Oui : incrémentation de la quantité / Non : ajout au panier
            sameSize
                ? updateCardArticle(sameSize.id, sameSize.quantity + artData.quantity)
                : addCardArticle(artData);
        } 
        else {
            const existing = database.find(isSameArticle);

            if (!existing) addWishlistArticle(artData);
            // Déjà en wishlist avec une autre size : MAJ de l'id (extension si size) et de la size
            else if (existing.size !== artData.size) {
                updateWishlistArticle(articleId, {
                    id: artData.size ? `${articleId}.${Math.floor(Math.random() * 999999)}` : articleId,
                    size: artData.size,
                });
            }
        }

        // Affichage de l'onglet du popup
        if (!isPopupOpen || popupType !== type) openPopup(type);

        // Reset des sizes et de leurs états
        setTimeout(() => setSizeClicked(resetSize));
    }

    return handleAddArticleBtn;
}

