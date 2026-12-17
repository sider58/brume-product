import { allSizes, colorRef } from "../../../shared/tools";
import cardIcon from "@assets/icones/basket-outlined-shopping-svgrepo-com.svg";
import imgHeartFull from "@assets/icones/heart-svgrepo-com.svg";
import imgHeartEmpty from "@assets/icones/heart-svgrepo-com-outlined.svg";
import { useState } from "react";
import useAddArticleStore, { selectCardLength, selectCardTotal } from "../../../store/useAddArticleStore";
import useTogglePopupStore from "../../../store/useTogglePopupStore";
import { useShallow } from "zustand/react/shallow";
import { useAddArtToCard } from "../handler/handler";
import { SelectArticle } from "@components/Body/Infos/components/InfosComponents";


// Bouton de cloture du popup utilisateur
export const PopupCloseButton = () => {
  const closePopup = useTogglePopupStore((s) => s.closePopup)
  return (
    <p onClick={closePopup} className="cross-popup">
      X
    </p>
  );
} 

// Onglet du popup (wishlist ou panier), permet de switcher entre les deux.
export const PopupTab = ({ type, title }) => {
  const { popupType, openPopup } = useTogglePopupStore(
    useShallow((s) => ({ popupType: s.popupType, openPopup: s.openPopup }))
  )
  return (
    <div
      className={`${type}-tab` + (popupType === type ? " popup-active" : "")}
      onClick={() => openPopup(type)}
    >
      {title}
    </div>
);
} 

// Affiche la couleur de l'article dans le popup.
export const PopupArtColor = ({color}) => (
  <div className="popup-art-div-color">
      <div style={{ backgroundColor: colorRef[color.toLowerCase()] }}>
          {color === "alt" ? "ALT" : ""}
      </div>
      <p className="popup-art-color">{color}</p>
  </div>
)

// Sélecteur de taille dans le popup wishlist + bouton ajout au panier.
export const PopupWishlistOptions = ({ article }) => {
  // Taille sélectionnée
  const [selectedSize, setSelectedSize] = useState(article.size);
  // Renvoie false si aucune size n'a été sélectionné
  const [sizeWarning, setSizeWarning] = useState(false) 

  // Hook qui va permettre l'ajout d'un article au panier depuis wishlist
  const handleWishlistArtToCard = useAddArtToCard() 
  
  return (
    <div className="popup-wishlist_select-add-to-card">
      <SelectArticle 
        selectedOption={selectedSize} 
        setSelectedOption={setSelectedSize}
        options={allSizes.map(s => s.children)}
        warningState={{size: sizeWarning, setter: setSizeWarning}}
      />
      
      <img
        className="popup-wishlist-to-card"
        src={cardIcon}
        alt="wishlist-to-card-btn"
        onClick={() => selectedSize 
          ? handleWishlistArtToCard(article, selectedSize)
          : setSizeWarning(true)
        }
      />
    </div>
  );
} 


// Affiche un article dans le popup (image, infos, actions) 
export const PopupArticle = ({ type, article }) => {
  const { wishlistArticles, removeWishlistArticle, removeCardArticle } = useAddArticleStore(
    useShallow((s) => ({
      wishlistArticles: s.wishlistArticles,
      removeWishlistArticle: s.removeWishlistArticle,
      removeCardArticle: s.removeCardArticle,
    }))
  )
  return (
    <div className={`popup-art popup-art-${article.id}`}>
      {/* Coté gauche: Infos sur l'article */}
      <div className="popup-art-detail1">
        <img className="popup-art-img" src={article.img} alt="popup-art-img" />
        <div className="popup-art-infos">
            <p className="popup-art-brand">{article.brand}</p>
            <p className="popup-art-title">{article.title}</p>
            <p className="popup-art-size">{article.size}</p>
            <PopupArtColor color={article.color} />
            <p className="popup-art-price">{article.price}</p>
        </div>
      </div>
        
      {/* Coté droit : Icone wishlist, quantité, select etc. */}
      <div className="popup-art-detail2">
        <div className="popup-art-w-buttons">
          {type === "wishlist" ? 
            (
              <img
                className="popup-add-to-wishlist-button"
                src={imgHeartFull}
                alt="wishlist-icon heart-full"
              />
            )
            :
            (
              <img 
                className="popup-add-to-wishlist-button"
                src={
                  // Verification de l'ajout à la wishlist
                  wishlistArticles.some(art => 
                    art.id.split('.')[0] === article.id.split('.')[0] || art.id === article.id.split('.')[0])
                  ? imgHeartFull
                  : imgHeartEmpty
                }
                alt={`wishlist-icon${imgHeartFull ? " art-in-wishlist" : " art-not-in-wishlist"}`}
              />
            )
          }
        </div>

        {/* Si onglet wishlist : possibilité d'ajouter un article au panier */}
        {/* Si onglet panier : affichage de la quantité de l'article */}
        {type === "wishlist" ?
          (
            <PopupWishlistOptions article={article} />
          )
          :
          (
            <p className="popup-card-art_quantity">{article.quantity}</p>
          )
        }

        {/* Lien pour retirer un article de la wishlist ou du panier */}
        <p 
          className="popup-art-remove"
          onClick={() => type === "wishlist" 
            ? removeWishlistArticle(article.id)
            : removeCardArticle(article.id)
          }
        >
          Remove
        </p>
      </div>
    </div>
  )
};

// Affiche le contenu de l'onglet Wishlist (liste d'articles ou message vide).
export const PopupWishlistBody = () => {
  // Récupération des dépendances issue de store Zustand
  const popupType = useTogglePopupStore((s) => s.popupType)
  const wishlistArticles = useAddArticleStore((s) => s.wishlistArticles)
  const hasContent = wishlistArticles.length > 0;

  return (
    <div className={"popup-body popup-body-wishlist" + (popupType === "wishlist" ? " popup-active" : "")}>
      {hasContent ? 
        (
          <>  
            <p className={`popup-wishlist-count`}>
              {`${wishlistArticles.length} ARTICLE${wishlistArticles.length > 1 ? "S" : ""}`}
            </p>
            {wishlistArticles.map(art => (
              <PopupArticle
                  key={`popup-art-${art.id}`}
                  type="wishlist"
                  article={art}
              />
            ))}
          </>
        ) 
        :
        (
          <p className="popup-nocontent-message">Rien à signaler.</p>
        )
      }
    </div>
  )
};

// Affiche le contenu de l'onglet Card (liste d'articles ou message vide).
export const PopupCardBody = () => {
  // Récupération des dépendances issue de store Zustand
  const popupType = useTogglePopupStore((s) => s.popupType)
  const cardArticles = useAddArticleStore((s) => s.cardArticles);
  const cardLength = useAddArticleStore(selectCardLength);
  const cardTotal = useAddArticleStore(selectCardTotal);
  const hasContent = cardArticles.length > 0;
  
  return (
    <>
      <div className={"popup-body popup-body-card" + (popupType === "card" ? " popup-active" : "")}>
        {hasContent ? 
          (
            <>
              <p className={`popup-card-count`}>
                {`${cardLength} ARTICLE${cardArticles.length > 1 ? "S" : ""}`}
              </p>
              {cardArticles.map(art => (
                <PopupArticle
                  key={`popup-art-${art.id}`}
                  type="card"
                  article={art}
                />
              ))}
              <div className="popup-card-total">Sous total: {cardTotal}</div>
            </>
          )
          :
          (
            <p className="popup-nocontent-message">Rien à signaler.</p>
          )
        }
      </div>
    </>
  );
};