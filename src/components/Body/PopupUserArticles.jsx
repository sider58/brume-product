// import addArticleToWishlist from "./addArticleToWishlist";
import addArticleToCard from "./AddArticleToCard";
import imgHeartEmpty from "../../assets/icones/heart-svgrepo-com-outlined.svg";
import { useEffect, useRef, useState } from "react";
import { colorRef, allSizes } from "./Infos";
import useTogglePopupStore from "../../store/useTogglePopupStore";
import useAddArticleStore from "../../store/useAddArticleStore";
import cardIcon from "../../assets/icones/basket-outlined-shopping-svgrepo-com.svg";
import imgHeartFull from "../../assets/icones/heart-svgrepo-com.svg";

// Ce composant va gérer toutes les taches qui concerne l'ajout/retrait d'articles de l'utilisateur (wishlist/panier) vers le popup
function PopupUserArticles() {
  const { isPopupOpen, popupType, popupTriggerElement, openPopup, closePopup } =
    useTogglePopupStore();

  const popupRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      console.log("popupRef:", popupRef.current);
      // console.log(isPopupOpen);
      console.log("event.target:", event.target);
      // console.log("contains?", popupRef.current?.contains(event.target));

      // Vérifier si le click est en dehors de l'élément principal
      const isOutside =
        popupRef.current && !popupRef.current.contains(event.target);

      // Verifier si le click n'est pas sur un élement exclus
      const isNotOnExcepted = !event.target.classList.contains("trigger-popup");

      // console.log(isOutside, event.target.closest('.popup-user-articles'))

      // Si le click est à l'exterieur et pas sur un élément excepté, fermé le popup
      if (isOutside && isNotOnExcepted) {
        setTimeout(() => closePopup(), 0);
      }
    };

    // Ajouter l'écouteur d'événement
    isPopupOpen && document.addEventListener("click", handleClickOutside, true);

    // Nettoyer l'écouteur lors du démontage du composant
    return () => {
       document.removeEventListener("click", handleClickOutside, true);
    };
  }, [isPopupOpen]);

  const { wishlistArticles, cardArticles } = useAddArticleStore();

  const PopupTab = ({ type, title }) => {
    return (
      <div
        style={{
          borderBottom: popupType == type ? "3px solid #000" : "1px solid #000",
        }}
        className={`${type}-tab`}
        onClick={(e) => 
          popupType == "wishlist" 
          ? openPopup("card", e)
          : openPopup("wishlist", e)
        }
      >
        {title}
      </div>
    );
  };


  // Block reunissant le selecteur de tailles de l'article puis l'icone d'ajout au panier (onglet wishlist)
  const SelectWishlistTab = ({ setSelectToggle, selectToggle, size, setSize }) => (
    <div className="popup-wishlist_select-add-to-card">
      <div className="select-popup-wishlist">
        <div 
          className="select-popup_current"
          onClick={() => setSelectToggle(toggle => !toggle)}
        >
          {size}
        </div>
        <div 
          className="select-popup_size-options" 
          style={{display: selectToggle ? "block" : "none"}}
        >
          {allSizes.map((s, id) => (
            <div 
              key={`select-popup_size-options${id}`}
              onClick={() => {
                setSize(s.children);
                setSelectToggle(false);
              }}
            >
              {s.children}
            </div>
          ))}
        </div>
      </div>
      <img
        className="popup-wishlist-to-card"
        src={cardIcon}
        alt="wishlist-to-card-btn"
      />
    </div>
  );

  // Futur article contenu dans la wishlist
  const PopupArticle = ({ img, brand, title, size, color, price }) => {
    const [selectedSize, setSelectedSize] = useState(size);
    const [isSelectOpen, setIsSelectOpen] = useState(false);

    return (
      <div className="popup-art SOME ID ????">
        <div className="popup-art-detail1">
          <img className="popup-art-img" src={img} alt="popup-art-img" />
          <div className="popup-art-infos">
            <p className="popup-art-brand">{brand}</p>
            <p className="popup-art-title">{title}</p>
            <p className="popup-art-size">{size}</p>

            <div className="popup-art-div-color">
              <div style={{ backgroundColor: colorRef[color.toLowerCase()] }}>
                {color === "alt" ? "ALT" : ""}
              </div>
              <p className="popup-art-color">{color}</p>
            </div>
            <p className="popup-art-price">{price}</p>
          </div>
        </div>
        <div className="popup-art-detail2">
          <div className="popup-art-w-buttons">
            <img
              className="popup-add-to-wishlist-button heart-full"
              src={imgHeartFull}
              alt="heart-full-icon"
            />
          </div>

          <SelectWishlistTab 
            setSelectToggle={setIsSelectOpen} 
            selectToggle={isSelectOpen} 
            size={selectedSize} 
            setSize={setSelectedSize}
        />
          <p className="popup-art-remove">Remove</p>
        </div>
      </div>
    )
  };

  const PopupBodyTab = ({ type, state, children }) => {
    console.log("bodytab");
    const hasContent = isPopupOpen && state.length > 0;
    const countClassName = `popup-${type}-count`;

    if (hasContent) {
      return (
        <>
          <div className={`popup-body popup-body-${type}`}>
            <p className={countClassName}></p>

            {wishlistArticles.map((art, id) => (
              <PopupArticle
                key={`popup-art-${id}`}
                img={art.img}
                brand={art.brand}
                title={art.title}
                price={art.price}
                color={art.color}
                quantity={art.quantity}
                size={art.size ? art.size : ""}
              />
            ))}
          </div>
          {/* {state === cardArticles (
            <div className="popup-card-total hide-total">Sous total: </div>
          )} */}
        </>
      );
    }
    return (
      <div className={`popup-body popup-body-${type}`}>
        <p className="popup-nocontent-message">Rien à signaler.</p>
      </div>
    );
  };

  // useEffect(() => {
  //     const popupBodyWishlist = elements.current['popup-body-wishlist']

  //     // Gestion du click sur le selecteur de tailles dans l'onglet wishlist

  //     popupBodyWishlist.addEventListener('click', (e) => {
  //         if(e.target.closest('.select-popup-wishlist')) {
  //             const selectContainer = e.target.closest('.select-popup-wishlist');
  //             const selectCurrentValue = selectContainer.querySelector('.select-popup_current p');
  //             const selectOptions = selectContainer.querySelector('.select-popup_size-options');

  //             if(e.target.closest('.select-popup_size-options')) {
  //                 selectCurrentValue.textContent = e.target.textContent
  //             }

              // selectOptions.classList.toggle("show-options");
  //         }
  //     }, true)
  // }, [])

  /***** GESTION DU POPUP (WISHLIST/CARD) AU CLICK SUR ONGLETS ET CROIX *****/

  // useEffect(() => {

  //     if(elements) {
  //         const wishlistTab = elements.current['wishlist-tab']
  //         const cardTab = elements.current['card-tab']

  //         const popupWishlistBody =  elements.current['popup-body-wishlist']
  //         const popupCardBody =  elements.current['popup-body-card']

  //         wishlistTab.addEventListener('click', () => {
  //             cardTab.classList.contains("popup-active") && cardTab.classList.remove("popup-active")
  //             !wishlistTab.classList.contains("popup-active") && wishlistTab.classList.add("popup-active")

  //             popupCardBody.classList.contains("body-active") && popupCardBody.classList.remove("body-active")
  //             !popupWishlistBody.classList.contains("body-active") && popupWishlistBody.classList.add("body-active")
  //         })

  //         cardTab.addEventListener('click', () => {
  //             wishlistTab.classList.contains("popup-active") && wishlistTab.classList.remove("popup-active")
  //             !cardTab.classList.contains("popup-active") && cardTab.classList.add("popup-active")

  //             popupWishlistBody.classList.contains("body-active") && popupWishlistBody.classList.remove("body-active")
  //             !popupCardBody.classList.contains("body-active") && popupCardBody.classList.add("body-active")
  //         })

  //         const crossPopup = elements.current['cross-popup'];
  //         const popupUserArticles =  elements.current['popup-user-articles']

  //         crossPopup.addEventListener('click', () => {
  //             popupUserArticles.classList.remove("popup-active")
  //         })

  //         document.addEventListener('click', (e) => {
  //             const condition = popupUserArticles.classList.contains("popup-active")
  //             && !e.target.closest('.popup-user-articles')
  //             && !e.target.closest('.navbar_wishlist-icon')
  //             && !e.target.closest('.navbar_card-icon')

  //             if(condition) {
  //                 console.log(e.target, e.target.closest('.navbar_wishlist-icon'))
  //                 popupUserArticles.classList.remove("popup-active")
  //             }
  //         }, true)
  //     }

  //     return () => {
  //         wishlistTab.removeEventListener('click')
  //         cardTab.removeEventListener('click')
  //         crossPopup.removeEventListener('click')
  //         document.removeEventListener('click')
  //     }
  // }, [elements])

  // Effet sur le popup dès l'ajout d'un article, au bout de 5s d'inactivité il disparait
  // function fadePopup() {
  //     const popupUserArticles = document.querySelector('.popup-user-articles')

  //     // Indicateur
  //     let isPopupATarget = false;

  //     popupUserArticles.addEventListener('mouseover', () => {
  //         isPopupATarget = true

  //         // L'effet de fade issue 'popup-fade-effect' ne s'enclenche pas
  //         popupUserArticles.classList.contains('popup-fade-effect') && popupUserArticles.classList.remove('popup-fade-effect')
  //     })

  //     // Timeur d'inactivité
  //     setTimeout(() => {
  //         if(isPopupATarget === false) {
  //             // Application de l'effet
  //             popupUserArticles.classList.add('popup-fade-effect')

  //             // 1,5s pour retirer l'effet 'popup-fade-effect', à cette issue le popup restera inafiché par "display: none"
  //             setTimeout(() => {
  //                 popupUserArticles.classList.contains('popup-fade-effect') && popupUserArticles.classList.remove('popup-active')
  //             }, 1500);
  //         }
  //     }, 5000)
  // }

  // Gestion de l'ajout d'un article au panier
  // function addArticleToCard({target, img, elements, switchTab, id}) {

  //     console.log(elements.current)

  //     // Conteneur des boutons tailles
  //     const sizeButtons = Array.from(elements.current['sizeButtons'].children);

  //     // Quantité d'article(s) sélectionné par l'utilisateur
  //     const selectedQuantity = elements.current['articleSelectedQuantity'].textContent;

  //     // Datas sur l'article depuis la rubrique Infos
  //     const productBrand = elements.current['articleBrand'].textContent;
  //     const productTitle = elements.current['articleTitle'].textContent;
  //     const productPrice = elements.current['articlePrice'].textContent;
  //     const productColor = elements.current['articleColor'].textContent;

  //     // Tableau qui va contenir toutes données sur l'article
  //     const productInfos = [];

  //     /***** DEMANDE A L'UTILISATEUR DE SELECTIONNER UNE TAILLE *****/

  //     // Si le click se fait depuis l'icone panier dans l'onglet wishlist
  //     if(target.tagName === "IMG") {
  //         // Récuperation de la taille sélectionné par l'utilisateur
  //         const popupSelectCurrentSize = target.closest(".popup-wishlist_select-add-to-card").querySelector('.select-popup_current')

  //         // Si aucune taille n'a été selectionné on avertit l'utilisateur
  //         if(productSize == "")  {
  //             return popupSelectCurrentSize.classList.add("ux-warning")
  //         }
  //         else {
  //             popupSelectCurrentSize.classList.contains("ux-warning") && popupSelectCurrentSize.classList.remove("ux-warning")
  //         }
  //     }
  //     // S'il se fait depuis le bouton d'ajout au panier
  //     else {
  //         elements.current['sizeButtons'].querySelector('.size-added') === 0
  //         ? sizeButtons.forEach(button => !button.classList.contains("ux-warning") && button.classList.add("ux-warning"))
  //         : sizeButtons.forEach(button => button.classList.contains("ux-warning") && button.classList.remove("ux-warning"))
  //     }

  //     // Taille de l'article ajouté variable selon la source du click
  //     const productSize = target.tagName === "BUTTON"
  //     ? elements.current['sizeButtons'].querySelector('p.size-added') && elements.current['sizeButtons'].querySelector('p.size-added').textContent
  //     : target.closest(".popup-art").querySelector('.select-popup_current p').textContent

  //     // Si l'article n'est pas encore enregistré dans le panier avec la taille sélectionné
  //     if(!Array.from(elements.current['popup-body-card'].querySelectorAll('.popup-art-size')).some(size => size.textContent === productSize)) {

  //         /***** AJOUT D'UN BLOCK ARTICLE AU PANIER *****/

  //         // On s'assure que productInfos soit vide avant de lui insérer des données
  //         productInfos.length === 0 && productInfos.push(img, productBrand, productTitle, productPrice, productColor, productSize, selectedQuantity);

  //         // Si l'article est contenu dans l'onglet wishlist, l'icone coeur apparaitra comme rempli sinon vide
  //         const heartHTML = Array.from(elements.current['popup-body-wishlist'].querySelectorAll('.popup-art')).some(art => id.includes(art.classList[1]))
  //         ? <img class="popup-add-to-wishlist-button heart-full" src={imgHeartFull} alt="heart-full-icon"/>
  //         : <img class="popup-add-to-wishlist-button heart-empty" src={imgHeartEmpty} alt="heart-empty-icon"/>

  //         // Contenu HTML avec les données de l'article
  //         // Effet de cloture sur popup dès 3s d'inactivité
  //     const artAddedToCard =
  //     <div className="popup-art ${id}">
  //         <div className="popup-art-detail1">
  //             <img className="popup-art-img" src={img} alt="popup-art-img" />
  //             <div className="popup-art-infos">
  //                 <p className="popup-art-brand">{productBrand}</p>
  //                 <p className="popup-art-title">{productTitle}</p>
  //                 <p className="popup-art-size">{productSize}</p>
  //                 <div className="popup-art-div-color">
  //                     <div className={productColor.toUpperCase() === "ALTERNATIVE" ? "alt-color" : ""} style={"background-color: " + getColorHex(productColor.toUpperCase())}>ALT</div>
  //                     <p className="popup-art-color">{productColor}</p>
  //                 </div>
  //                 <p className="popup-art-price">{productPrice}</p>
  //             </div>
  //         </div>
  //         <div className="popup-art-detail2">
  //             <div className="popup-art_right-block">
  //                 <p className="popup-card-art_quantity">{selectedQuantity}</p>
  //                 {heartHTML}
  //             </div>
  //             <p className="popup-art-remove">Remove</p>
  //         </div>
  //     </div>

  //         // Insertion de l'article dans le panier
  //         // document.querySelector('.popup-card-total').insertAdjacentHTML('beforebegin', htmlArticleContent);

  //         // MAJ et affichage du popup via switchTab
  //         // switchTab()
  //     }
  //     else {

  //         /***** AJOUT D'ARTICLE(S) SEULEMENT PAR INCREMENTATION DE QUANTITE *****/

  //         setTimeout(() => {
  //             // Si l'article est present dans l'onglet card avec une certaine taille on incrémente sa valeur
  //             elements.current['popup-body-card'].querySelectorAll('.popup-art-size').forEach(size => {
  //                 if(size.textContent === productSize) {
  //                     const artQuantity = size.closest(".popup-art").querySelector('.popup-card-art_quantity');

  //                     artQuantity.textContent = target.tagName === "BUTTON"
  //                     ? parseInt(artQuantity.textContent, 10) + parseInt(selectedQuantity, 10)
  //                     : parseInt(artQuantity.textContent, 10) + 1
  //                 }
  //             })
  //         })
  //         // MAJ et affichage du popup via switchTab
  //         switchTab()
  //     }

  //     // La taille sélectionné dans la page est réinitialisé a son état initial
  //     document.querySelectorAll('.size-added').length > 0 && document.querySelectorAll('.size-added').forEach(element => element.classList.remove("size-added"));

  //     /***** MAJ DU COMPTEUR SUR L'ICONE PANIER ET DANS L'ONGLET PANIER *****/

  //     // Compteur sur l'icone panier
  //     const navbarCardCount = document.querySelector('.card-sum');

  //     const btnCardCondition = !navbarCardCount.classList.contains('added-to-card')
  //     && target.tagName === "BUTTON"
  //     && parseInt(selectedQuantity, 10) === 1;

  //     const btnPopupWishlistCondition = !navbarCardCount.classList.contains('added-to-card') && target.classList.contains("popup-wishlist-to-card");

  //     // Conditions qui s'applique lors d'un ajout unique
  //     if(btnCardCondition || btnPopupWishlistCondition) {

  //         navbarCardCount.classList.add("added-to-card");
  //         document.querySelector('.popup-card-count').textContent = "1 ARTICLE"

  //         navbarCardCount.textContent = 1;
  //     }
  //     else {
  //         !navbarCardCount.classList.contains("added-to-card") && navbarCardCount.classList.add("added-to-card");

  //         // Incrémentation selon la source du click
  //         navbarCardCount.textContent = target.tagName === "BUTTON"
  //         ? parseInt(navbarCardCount.textContent, 10) + parseInt(selectedQuantity, 10)
  //         : parseInt(navbarCardCount.textContent, 10) +  1;

  //         // MAJ et affichage du nombre d'articles dans le panier à l'utilisateur
  //         document.querySelector('.popup-card-count').textContent = `${navbarCardCount.textContent} ARTICLES`
  //         document.querySelector('.popup-card-count').classList.remove("hide-count")
  //     }

  //     /***** GESTION DU SOLDE TOTAL *****/

  //     setTimeout(() => {
  //         const totalCard = Array.from(document.querySelectorAll('.popup-body-card .popup-art')).reduce((accumulator, current) => {
  //             const priceElement = current.querySelector('.popup-art-price')
  //             const quantityElement = current.querySelector('.popup-card-art_quantity')

  //             if(priceElement && quantityElement) {
  //                 const price = parseInt(priceElement.innerHTML, 10) || 0;
  //                 const quantity = parseInt(quantityElement.innerHTML, 10) || 0;

  //                 return accumulator + (price * quantity)
  //             }

  //             return accumulator
  //         }, 0)

  //         // MAJ du total et son affichage
  //         document.querySelector('.popup-card-total').innerHTML = totalCard
  //         document.querySelector('.popup-card-total').classList.contains("hide-total") && document.querySelector('.popup-card-total').classList.remove("hide-total")
  //     })

  // }

  // useEffect(() => {
  //     // elements.current['btn-wishlist'].addEventListener('click', (e) => addArticleToWishlist(e.target, articleId, img, elements, switchToWishlistTab, fadePopup))
  //     document.querySelector('.popup-user-articles').addEventListener('click', (e) => {
  //         if(e.target.classList.contains("heart-empty")) {
  //             console.log(e.target)
  //             addArticleToWishlist(e.target, articleId, img, elements, switchToWishlistTab, fadePopup)
  //         }
  //     })
  // }, [])

  // useEffect(() => {
  //     elements.current['btn-card'].addEventListener('click', (e) => {
  //         addArticleToCard(e.target, img, elements, switchToCardTab, articleIdExtensionSize(e.target), fadePopup)
  //     })
  //     document.querySelector('.popup-user-articles').addEventListener('click', (e) => {
  //         if(e.target.classList.contains("popup-wishlist-to-card")) {
  //             addArticleToCard(e.target, img, elements, switchToCardTab, articleIdExtensionSize(e.target), fadePopup)
  //         }
  //     })

  //     return () => {
  //         document.querySelector('.popup-user-articles').removeEventListener('click');
  //         elements.current['btn-card'].removeEventListener('click');
  //     }
  // }, [])

  // Gestion du retrait d'un article
  // useEffect(() => {

  //     document.querySelector('.popup-body-wishlist').addEventListener('click', (e) => {

  //         if(e.target.classList.contains("heart-full") || e.target.classList.contains("popup-art-remove")) {
  //             const id = e.target.closest(".popup-art") && e.target.closest(".popup-art").classList[1]

  //             document.querySelectorAll(".popup-body-card .heart-full").forEach(heart => {
  //                 if(heart.closest(".popup-art").classList[1].includes(id)) {
  //                     heart.setAttribute("src", imgHeartEmpty)
  //                     heart.setAttribute("alt", "heart-empty-icon")
  //                     heart.classList.replace("heart-full", "heart-empty")
  //                 }
  //             })

  //             if(document.querySelector('.wishlist-sum').textContent == 1) {
  //                 document.querySelector('.popup-wishlist-count').textContent = "";
  //                 document.querySelector('.popup-wishlist-count').classList.add("hide-count");
  //                 document.querySelector('.popup-body-wishlist .popup-nocontent-message').classList.remove("hide-message");
  //                 document.querySelector('.wishlist-sum').textContent = "0";
  //                 document.querySelector('.wishlist-sum').classList.remove("added-to-wishlist")
  //             }
  //             else {
  //                 if(document.querySelector('.popup-wishlist-count').textContent == 2) {
  //                     document.querySelector('.popup-wishlist-count').textContent = "1 ARTICLE"
  //                 }
  //                 else {
  //                     document.querySelector('.popup-wishlist-count').textContent = (parseInt(document.querySelector('.popup-wishlist-count').textContent, 10) - 1) + " ARTICLES"
  //                 }
  //             }

  //             e.target.closest(".popup-body-wishlist") && e.target.closest(".popup-art").remove()
  //         }
  //     }, true)

  //     document.querySelector('.popup-body-card').addEventListener('click', (e) => {

  //         if(e.target.classList.contains("popup-art-remove")) {
  //             const artQuantity = e.target.closest(".popup-art-detail2").querySelector('.popup-card-art_quantity').textContent;
  //             let navbarCardCount = document.querySelector('.card-sum');

  //             console.log(parseInt(navbarCardCount.textContent, 10) - parseInt(artQuantity, 10))
  //             if(parseInt(navbarCardCount.textContent, 10) - parseInt(artQuantity, 10) <= 0)  {
  //                 navbarCardCount.textContent = 0;
  //                 navbarCardCount.classList.remove("added-to-card");
  //                 document.querySelector('.popup-card-count').textContent = "";
  //                 document.querySelector('.popup-card-count').classList.add("hide-count");
  //                 document.querySelector('.popup-body-card .popup-nocontent-message').classList.remove("hide-message");
  //                 document.querySelector('.popup-card-total').classList.add("hide-total");
  //             }
  //             if(parseInt(navbarCardCount.textContent, 10) - parseInt(artQuantity, 10) >= 1) {
  //                 navbarCardCount.textContent = parseInt(navbarCardCount.textContent, 10) - parseInt(artQuantity, 10)

  //                 if(document.querySelector('.popup-card-count').textContent == 2 && artQuantity == 1) {
  //                     document.querySelector('.popup-card-count').textContent = "1 ARTICLE";
  //                 }
  //                 else {
  //                     document.querySelector('.popup-card-count').textContent = (parseInt(document.querySelector('.popup-card-count').textContent, 10) - artQuantity) + " ARTICLES"
  //                 }
  //             }
  //             e.target.closest(".popup-art").remove()
  //         }

  //         if(e.target.classList.contains("heart-full")) {
  //             const id = e.target.closest(".popup-art") && e.target.closest(".popup-art").classList[1];

  //             document.querySelectorAll('.popup-body-wishlist .popup-art').forEach(art => {
  //                 if(id.includes(art.classList[1])) {

  //                     e.target.closest(".popup-art").querySelector('.popup-add-to-wishlist-button').setAttribute("src", imgHeartEmpty);
  //                     e.target.closest(".popup-art").querySelector('.popup-add-to-wishlist-button').setAttribute("alt", "heart-empty-icon");
  //                     art.querySelector('.popup-add-to-wishlist-button').classList.replace("heart-full", "heart-empty")

  //                     if(document.querySelector('.wishlist-sum').textContent == 1) {
  //                         document.querySelector('.popup-wishlist-count').textContent = "";
  //                         document.querySelector('.popup-wishlist-count').classList.add("hide-count");
  //                         document.querySelector('.popup-body-wishlist .popup-nocontent-message').classList.remove("hide-message");
  //                         document.querySelector('.wishlist-sum').textContent = "0";
  //                         document.querySelector('.wishlist-sum').classList.remove("added-to-wishlist")
  //                     }
  //                     else {
  //                         if(document.querySelector('.popup-wishlist-count').textContent == 2) {
  //                             document.querySelector('.popup-wishlist-count').textContent = "1 ARTICLE"
  //                         }
  //                         else {
  //                             document.querySelector('.popup-wishlist-count').textContent = (parseInt(document.querySelector('.popup-wishlist-count').textContent, 10) - 1) + " ARTICLES"
  //                         }
  //                     }
  //                     art.closest(".popup-body-wishlist") && art.closest(".popup-art").remove()
  //                 }
  //             })
  //         }
  //     })
  // }, [])

  return (
    <>
      {isPopupOpen && (
        <div
          ref={popupRef}
          style={{ display: isPopupOpen ? "block" : "none" }}
          className="popup-user-articles"
        >
          <p onClick={closePopup} className="cross-popup">
            X
          </p>
          <div className="popup-tab">
            <PopupTab type="wishlist" title="WISHLIST" />
            <PopupTab type="card" title="PANIER" />
          </div>

          {isPopupOpen && popupType === "wishlist" && (
            <PopupBodyTab type={popupType} state={wishlistArticles} />
          )}
          {isPopupOpen && popupType === "card" && (
            <PopupBodyTab type={popupType} state={cardArticles} />
          )}
        </div>
      )}
    </>
  );
}

export default PopupUserArticles;
