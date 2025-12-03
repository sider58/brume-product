// Fonction gérant le clic sur une quantité dans le sélecteur.
// Met à jour la quantité sélectionnée et ferme le sélecteur.
export const handleSelectClick = (e, setArticleQuantity, setSelectToggle) => {
    setArticleQuantity(e.target.textContent);
    setSelectToggle(false);
}; 

// Fonction gérant le clic sur une taille.
// Active/désactive la taille sélectionnée.
export const handleSizeClick = (e, sizeClicked, setSizeClicked) => {
    if (!sizeClicked.className || sizeClicked.className !== e.currentTarget.classList[0]) {
        setSizeClicked({
            className: e.currentTarget.classList[0],
            isActive: true,
        });
    } 
    else {
        sizeClicked.isActive && setSizeClicked({ ...sizeClicked, className: null, isActive: false })
    }
};

