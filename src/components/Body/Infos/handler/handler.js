import useTogglePopupStore from "../../../../store/useTogglePopupStore";
import useAddArticleStore from "../../../../store/useAddArticleStore";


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
        sizeClicked.isActive && setSizeClicked({ className: null, isActive: false, isWarning: false })
    }
};

// Custom hook gérant l'ajout d'un article
// Encapsule la logique de vérification, mise à jour des stores et affichage du popup
export const useAddingArticle = () => {
    const { isPopupOpen, popupType, openPopup } = useTogglePopupStore();
    const { 
        addWishlistArticle, 
        updateWishlistArticle, 
        addCardArticle, 
        updateCardArticle 
    } = useAddArticleStore();

    // Fonction qui va gérer l'ajout d'un article,
    // Du click sur l'un des boutons d'ajout, au transfert de données jusqu'à l'onglet voulu
    const handleAddArticleBtn = (
        e,
        {sizeClicked, setSizeClicked},
        artData, 
        artObj,
        type
    ) => {
        // Au click sur le btn card, si aucune size n'a été clické
        if(type === "card" && !sizeClicked.isActive) {
            setSizeClicked({...sizeClicked, isWarning: true})
            return e.preventDefault()
        }

        // Identifiant d'un article propre (sans spécificité.s)
        const articleId = artData.id.split(".")[0]

        // On vérifie si un article est déjà enregistré dans la destination
        const artInTab = artObj.find(art => art.id.startsWith(articleId));
        const isArtSizeSame = artObj.some(art => 
            art.id.startsWith(articleId) && art.size === artData.size
        )

        // Aucun match dans le tableau? Ou match dans panier mais la size elle ne match pas ? 
        if(!artInTab || (type === "card" && artInTab && !isArtSizeSame)) {
            type === "wishlist" && addWishlistArticle(artData)
            type === "card" && addCardArticle(artData)
        }
        else {
            if(type === "wishlist" && !isArtSizeSame) {
                // Ajout d'une extension à l'id si size est true
                const idExtended = articleId + "." + Math.floor(Math.random() * 999999);

                // MAJ de l'id et size pour l'article wishlist
                updateWishlistArticle(articleId, {
                    id: artData.size ? idExtended : articleId,
                    size: artData.size
                })
            } 
            if(type === "card" && isArtSizeSame) {
                const artInCard = artObj.find(art => 
                    art.id.startsWith(articleId) && art.size === artData.size
                )
                // Incrémentation de la quantité de l'article card ayant la même size
                updateCardArticle(artInCard.id, artInCard.quantity + artData.quantity)
            }
        }
        
        // Affichage de l'onglet du popup
        if(!isPopupOpen || isPopupOpen && popupType !== type) {
            openPopup(type);
        }

        // Reset des sizes et de leurs états
        setTimeout(() => setSizeClicked({className: null, isActive: false, isWarning: false}))
    }

    return handleAddArticleBtn;
}

