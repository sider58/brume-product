import { COLOR_REF } from "../../../shared/tools";
import { FallbackImage } from "../../../shared/components/FallbackImage";
import { SelectArticle } from "../../../shared/components/SelectArticle";
import { PRODUCT } from "../../../data/product";
import cardIcon from "@assets/icones/basket-svgrepo-com.svg";
import imgHeartFull from "@assets/icones/heart-svgrepo-com.svg";
import imgHeartEmpty from "@assets/icones/heart-svgrepo-com-outlined.svg";
import { useState } from "react";
import useAddArticleStore, {
  selectArtPrice,
  selectCardLength,
  selectCardTotal,
  selectIsInWishlist,
} from "../../../store/useAddArticleStore";
import useTogglePopupStore from "../../../store/useTogglePopupStore";
import { useShallow } from "zustand/react/shallow";
import clsx from "clsx";

const priceFormatter = new Intl.NumberFormat("fr-FR", {
  maximumFractionDigits: 2,
});


// Bouton de cloture du popup utilisateur
export const PopupCloseButton = () => {
  // Récupération des dépendances issue de store Zustand
  const closePopup = useTogglePopupStore((s) => s.closePopup)
  return (
    <p onClick={closePopup} className="cross-popup">
      X
    </p>
  );
} 

// Onglet du popup (wishlist ou panier), permet de switcher entre les deux.
export const PopupTab = ({ type, title }) => {
  // Récupération des dépendances issue de store Zustand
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
      <div style={{ backgroundColor: COLOR_REF[color.toLowerCase()] }}>
          {color === "alt" ? "ALT" : ""}
      </div>
      <p className="popup-art-color">{color}</p>
  </div>
)

// Infos brève sur l'article (wishlist/card)
const PopupArticleInfo = ({ article }) => (
  <div className="popup-art-detail1">
    <div className="popup-art-c-img">
      <FallbackImage className="popup-art-img" src={article.img} alt="popup-art-img" />
    </div>
    <div className="popup-art-infos">
      <p className="popup-art-brand">{article.brand}</p>
      <p className="popup-art-title">{article.title}</p>
      <p className="popup-art-size">{article.size}</p>
      <PopupArtColor color={article.color} />
      <p className="popup-art-price">{article.price}</p>
    </div>
  </div>
);

// Action pour retirer un article (wishlist/card)
const PopupArticleRemove = ({ onRemove }) => (
  <p className="popup-art-remove" onClick={onRemove}>
    Remove
  </p>
);


// Sélecteur de taille dans le popup wishlist + bouton ajout au panier.
export const PopupWishlistOptions = ({ article }) => {
  // Taille sélectionnée
  const [selectedSize, setSelectedSize] = useState(article.size);
  // Renvoie false si aucune size n'a été sélectionné
  const [sizeWarning, setSizeWarning] = useState(false) 

  // Récupération des dépendances issue de store Zustand
  const addToCard = useAddArticleStore((s) => s.addToCard)
  const openPopup = useTogglePopupStore((s) => s.openPopup)
  
  // Hook qui va permettre l'ajout d'un article au panier depuis wishlist
  // et de ce fait faire pop l'onglet du panier
  const handleWishlistArtToCard = (wishlistArt, size) => {
    addToCard(wishlistArt, size, 1);
    // Affiche l'onglet panier
    openPopup("card");
  }; 
  
  return (
    <div className="popup-wishlist_select-add-to-card">
      <SelectArticle 
        selectedOption={selectedSize} 
        setSelectedOption={setSelectedSize}
        options={PRODUCT[0].size}
        className="select-wishlist"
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

// Boutons d'actions sur le côté de la wishlist (ajout au panier avec size, retrait)
const PopupWishlistArticleActions = ({ article }) => {
  // Récupération des dépendances issue de store Zustand
  const removeWishlistArticle = useAddArticleStore((s) => s.removeWishlistArticle);

  return (
    <div className="popup-art-detail2 aside-wishlist">
      <div className="popup-art-w-buttons">
        <img
          className="popup-add-to-wishlist-button"
          src={imgHeartFull}
          alt="wishlist-icon heart-full"
        />
      </div>
      <PopupWishlistOptions article={article} />
      <PopupArticleRemove onRemove={() => removeWishlistArticle(article.id)} />
    </div>
  );
};

// Boutons d'actions sur le côté de la wishlist (ajout à la wishlist, retrait)
const PopupCardArticleActions = ({ article }) => {
  // Récupération des dépendances issue de store Zustand
  const { addToWishlist, removeWishlistArticle, removeCardArticle } = 
  useAddArticleStore(
    useShallow((s) => ({
      addToWishlist: s.addToWishlist,
      removeWishlistArticle: s.removeWishlistArticle,
      removeCardArticle: s.removeCardArticle,
    }))
  );
  const isInWishlist = useAddArticleStore(selectIsInWishlist(article.id));
  const totalPriceByArticle = useAddArticleStore(selectArtPrice(article.id))

  // Ajout d'un article à la wishlist depuis une icône
  const handleWishlistToggle = () => {
    if (isInWishlist) {
      removeWishlistArticle(article.id);
    } else {
      addToWishlist(article, article.size);
    }
  };

  return (
    <div className="popup-art-detail2 aside-card">
      <div className="popup-art-w-buttons">
        <img
          className="popup-add-to-wishlist-button"
          src={isInWishlist ? imgHeartFull : imgHeartEmpty}
          alt={`wishlist-icon${isInWishlist ? " art-in-wishlist" : " art-not-in-wishlist"}`}
          onClick={handleWishlistToggle}
        />
      </div>
      <p className="popup-card-art_quantity">{article.quantity}</p>
      {article.quantity > 1 &&
        (
          <p className="popup-art-price">{priceFormatter.format(totalPriceByArticle)}</p>
        )
      }
      <PopupArticleRemove onRemove={() => removeCardArticle(article.id)} />
    </div>
  );
};

// Affiche les informations communes et les actions propres à l'onglet de l'article
export const PopupArticle = ({ type, article }) => (
  <div className={`popup-art popup-art-${article.id}`}>
    <PopupArticleInfo article={article} />
    {type === "wishlist"
      ? <PopupWishlistArticleActions article={article} />
      : <PopupCardArticleActions article={article} />
    }
  </div>
);

const PopupCardBottom = () => {
  const clearCard = useAddArticleStore(s => s.clearCard)
  const cardTotal = useAddArticleStore(selectCardTotal);

  return (
    <div className="popup-card-bottom">
      <button type="button" className="popup-clear" onClick={clearCard}>
        Tout retirer
      </button>
      <div className="popup-card-total">Sous total: {priceFormatter.format(cardTotal)}</div>
    </div>
  )
}

// Structure commune aux deux onglets wishlist et panier
export const PopupBody = ({ type, count, children }) => {
  // Récupération des dépendances issue de store Zustand
  const popupType = useTogglePopupStore((s) => s.popupType)

  return (
    <div className={clsx("popup-body", `popup-body-${type}`, { "popup-active": popupType === type })}>
      {count > 0 ?
        (
          <>
            <div className="popup-body-header">
              <p className={`popup-${type}-count`}>
                {`${count} ARTICLE${count > 1 ? "S" : ""}`}
              </p>
            </div>
            <div className="popup-art-container">
              {children}
            </div>
            {type === "card" && <PopupCardBottom/>}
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

// Affiche le contenu de l'onglet wishlist (liste d'articles ou message vide).
export const PopupWishlistBody = () => {
  // Récupération des dépendances issue de store Zustand
  const { wishlistArticles } = useAddArticleStore(
    useShallow((s) => ({ wishlistArticles: s.wishlistArticles }))
  )

  return (
    <PopupBody type="wishlist" count={wishlistArticles.length}>
      {wishlistArticles.map(art => (
        <PopupArticle
          key={`popup-art-${art.id}`}
          type="wishlist"
          article={art}
        />
      ))}
    </PopupBody>
  )
};

// Affiche le contenu de l'onglet card (liste d'articles + sous-total, ou message vide).
export const PopupCardBody = () => {
  // Récupération des dépendances issue de store Zustand
  const cardArticles = useAddArticleStore(s => s.cardArticles)

  const cardLength = useAddArticleStore(selectCardLength);

  return (
    <PopupBody type="card" count={cardLength}>
      {cardArticles.map(art => (
        <PopupArticle
          key={`popup-art-${art?.id}`}
          type="card"
          article={art}
        />
      ))}
    </PopupBody>
  );
};
