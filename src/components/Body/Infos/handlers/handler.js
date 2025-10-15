// Fonction gérant le clic sur une quantité dans le sélecteur.
// Met à jour la quantité sélectionnée et ferme le sélecteur.
export const handleSelectClick = (e, setArticleQuantity, setSelectToggle) => {
    setArticleQuantity(e.target.textContent);
    setSelectToggle(false);
}; 

// Fonction gérant le clic sur une taille.
// Active/désactive la taille sélectionnée.
export const handleSizeClick = (e, sizeClicked, setSizeClicked) => {
    if (
        !sizeClicked.className ||
        sizeClicked.className !== e.currentTarget.className
    ) {
        setSizeClicked({
        ...sizeClicked,
        className: e.currentTarget.className,
        isActive: true,
        });
    } else {
        if (sizeClicked.isActive) {
        setSizeClicked({ ...sizeClicked, className: null, isActive: false });
        } else {
        setSizeClicked({ ...sizeClicked, isActive: true });
        }
    }
};

// Fonction gérant l'ajout d'un article à l'onglet wishlist du popup
// export const handleAddArticleBtn = (type, btnElement) => {

//     const allSizesBtn = Array.from(elements.current["pp-size"].children);
//     const sizeValue = allSizesBtn.find(
//       (element) => element.className === sizeClicked.className
//     );

//     console.log(sizeValue)

//     const articleDatas = {
//       id: articleId,
//       img: mainImageRoot,
//       brand: elements.current["product-brand"].textContent,
//       title: elements.current["product-title"].textContent,
//       price: elements.current["product-price"].textContent,
//       color: elements.current["product-color"].textContent,
//       quantity: elements.current["select-product-value"].textContent,
//       size: sizeValue && sizeValue.className ? sizeValue.textContent : null
//     };

    
//     if(wishlistArticles.length === 0) {
//       setWishlistArticles(articleDatas)
//     }
//     if(wishlistArticles.length > 0) {
//       const isArtInWishlist = wishlistArticles.some(art => art.id === articleId);
//       const isArtSizeSame = wishlistArticles.some(art => art.size === sizeValue?.textContent)

//       isArtInWishlist && !isArtSizeSame
//       ? updateWishlistArticles(articleId, {size: sizeValue?.textContent})
//       : setWishlistArticles(articleDatas)
//     }

//     if (!isPopupOpen || isPopupOpen && popupType !== type) {
//       console.log("infos");
//       openPopup(type, btnElement.currentTarget);

//       // // Le temps du fade-away
//       // setTimeout(() => closePopup(), 5000);
//     }

//     setSizeClicked({...sizeClicked, className: null, isActive: false})
//   }