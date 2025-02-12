import imgHeartFull from "../../assets/icones/heart-svgrepo-com.svg"
import imgHeartEmpty from "../../assets/icones/heart-svgrepo-com-outlined.svg"
import getColorHex from './getColorHex';

// Gestion de l'ajout d'un article au panier
function AddArticleToCard({target, img, elements, switchTab, id}) {

    console.log(elements.current)

    // Conteneur des boutons tailles
    const sizeButtons = Array.from(elements.current['sizeButtons'].children);

    // Quantité d'article(s) sélectionné par l'utilisateur
    const selectedQuantity = elements.current['articleSelectedQuantity'].textContent;

    // Datas sur l'article depuis la rubrique Infos
    const productBrand = elements.current['articleBrand'].textContent;
    const productTitle = elements.current['articleTitle'].textContent;
    const productPrice = elements.current['articlePrice'].textContent;
    const productColor = elements.current['articleColor'].textContent;

    // Tableau qui va contenir toutes données sur l'article
    const productInfos = [];


    /***** DEMANDE A L'UTILISATEUR DE SELECTIONNER UNE TAILLE *****/

    // Si le click se fait depuis l'icone panier dans l'onglet wishlist
    if(target.tagName === "IMG") {
        // Récuperation de la taille sélectionné par l'utilisateur
        const popupSelectCurrentSize = target.closest(".popup-wishlist_select-add-to-card").querySelector('.select-popup_current')
        
        // Si aucune taille n'a été selectionné on avertit l'utilisateur
        if(productSize == "")  {
            return popupSelectCurrentSize.classList.add("ux-warning")
        } 
        else {
            popupSelectCurrentSize.classList.contains("ux-warning") && popupSelectCurrentSize.classList.remove("ux-warning")
        }
    }
    // S'il se fait depuis le bouton d'ajout au panier
    else {
        elements.current['sizeButtons'].querySelector('.size-added') === 0
        ? sizeButtons.forEach(button => !button.classList.contains("ux-warning") && button.classList.add("ux-warning"))
        : sizeButtons.forEach(button => button.classList.contains("ux-warning") && button.classList.remove("ux-warning"))
    }

    
    // Taille de l'article ajouté variable selon la source du click
    const productSize = target.tagName === "BUTTON"
    ? elements.current['sizeButtons'].querySelector('p.size-added') && elements.current['sizeButtons'].querySelector('p.size-added').textContent
    : target.closest(".popup-art").querySelector('.select-popup_current p').textContent

    // Si l'article n'est pas encore enregistré dans le panier avec la taille sélectionné
    if(!Array.from(document.querySelectorAll('.popup-body-card .popup-art-size')).some(size => size.textContent === productSize)) {


        /***** AJOUT D'UN BLOCK ARTICLE AU PANIER *****/

        // On s'assure que productInfos soit vide avant de lui insérer des données
        productInfos.length === 0 && productInfos.push(img, productBrand, productTitle, productPrice, productColor, productSize, selectedQuantity);
        
        // Si l'article est contenu dans l'onglet wishlist, l'icone coeur apparaitra comme rempli sinon vide
        const heartHTML = Array.from(document.querySelectorAll('.popup-body-wishlist .popup-art')).some(art => id.includes(art.classList[1]))  
        ? `<img class="popup-add-to-wishlist-button heart-full" src=${imgHeartFull} alt="heart-full-icon"/>`
        : `<img class="popup-add-to-wishlist-button heart-empty" src=${imgHeartEmpty} alt="heart-empty-icon"/>`

        // Contenu HTML avec les données de l'article
        const htmlArticleContent = `
        `;

        // Insertion de l'article dans le panier
        // document.querySelector('.popup-card-total').insertAdjacentHTML('beforebegin', htmlArticleContent);

        // MAJ et affichage du popup via switchTab
        switchTab()
    }
    else {


        /***** AJOUT D'ARTICLE(S) SEULEMENT PAR INCREMENTATION DE QUANTITE *****/

        setTimeout(() => {
            // Si l'article est present dans l'onglet card avec une certaine taille on incrémente sa valeur
            document.querySelectorAll('.popup-body-card .popup-art-size').forEach(size => {
                if(size.textContent === productSize) {
                    const artQuantity = size.closest(".popup-art").querySelector('.popup-card-art_quantity');

                    artQuantity.textContent = target.tagName === "BUTTON"
                    ? parseInt(artQuantity.innerHTML, 10) + parseInt(selectedQuantity, 10)
                    : parseInt(artQuantity.innerHTML, 10) + 1
                }
            }) 
        })
        // MAJ et affichage du popup via switchTab
        switchTab()
    }

    // La taille sélectionné dans la page est réinitialisé a son état initial
    document.querySelectorAll('.size-added').length > 0 && document.querySelectorAll('.size-added').forEach(element => element.classList.remove("size-added"));

    
    /***** MAJ DU COMPTEUR SUR L'ICONE PANIER ET DANS L'ONGLET PANIER *****/  
    
    // Compteur sur l'icone panier
    const navbarCardCount = document.querySelector('.card-sum');

    const btnPanierCondition = !navbarCardCount.classList.contains('added-to-card') 
    && target.tagName === "BUTTON" 
    && parseInt(selectedQuantity, 10) === 1;

    const btnPopupWishlistCondition = !navbarCardCount.classList.contains('added-to-card') && target.classList.contains("popup-wishlist-to-card");

    // Conditions qui s'applique lors d'un ajout unique
    if(btnPanierCondition || btnPopupWishlistCondition) {

        navbarCardCount.classList.add("added-to-card");
        document.querySelector('.popup-card-count').textContent = "1 ARTICLE"
    
        navbarCardCount.textContent = 1;
    }
    else {
        !navbarCardCount.classList.contains("added-to-card") && navbarCardCount.classList.add("added-to-card");

        // Incrémentation selon la source du click
        navbarCardCount.textContent = target.tagName === "BUTTON"
        ? parseInt(navbarCardCount.textContent, 10) + parseInt(selectedQuantity, 10)
        : parseInt(navbarCardCount.textContent, 10) +  1;

        // MAJ et affichage du nombre d'articles dans le panier à l'utilisateur
        document.querySelector('.popup-card-count').textContent = `${navbarCardCount.textContent} ARTICLES`
        document.querySelector('.popup-card-count').classList.remove("hide-count")
    }


    /***** GESTION DU SOLDE TOTAL *****/
    
    setTimeout(() => {
        const totalCard = Array.from(document.querySelectorAll('.popup-body-card .popup-art')).reduce((accumulator, current) => {
            const priceElement = current.querySelector('.popup-art-price')
            const quantityElement = current.querySelector('.popup-card-art_quantity')

            if(priceElement && quantityElement) {
                const price = parseInt(priceElement.innerHTML, 10) || 0; 
                const quantity = parseInt(quantityElement.innerHTML, 10) || 0;

                return accumulator + (price * quantity)
            }
            
            return accumulator
        }, 0)

        // MAJ du total et son affichage
        document.querySelector('.popup-card-total').innerHTML = totalCard
        document.querySelector('.popup-card-total').classList.contains("hide-total") && document.querySelector('.popup-card-total').classList.remove("hide-total")
    })

    // Effet de cloture sur popup dès 3s d'inactivité 
    // return (
    //     <>
    //         <div className="popup-art ${id}">
    //             <div className="popup-art-detail1">
    //                 <img className="popup-art-img" src={img} alt="popup-art-img" />
    //                 <div className="popup-art-infos">
    //                     <p className="popup-art-brand">{productBrand}</p>
    //                     <p className="popup-art-title">{productTitle}</p>
    //                     <p className="popup-art-size">{productSize}</p>
    //                     <div className="popup-art-div-color">
    //                         <div className={productColor.toUpperCase() === "ALTERNATIVE" ? "alt-color" : ""} style={"background-color: " + getColorHex(productColor.toUpperCase())}>ALT</div>
    //                         <p className="popup-art-color">{productColor}</p>
    //                     </div>
    //                     <p className="popup-art-price">{productPrice}</p>
    //                 </div>
    //             </div>
    //             <div className="popup-art-detail2">
    //                 <div className="popup-art_right-block">
    //                     <p className="popup-card-art_quantity">{selectedQuantity}</p>
    //                     {heartHTML}
    //                 </div>
    //                 <p className="popup-art-remove">Remove</p>
    //             </div>
    //         </div>
    //     </>
    // )
}

export default AddArticleToCard;
