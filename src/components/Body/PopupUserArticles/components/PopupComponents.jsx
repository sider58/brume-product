import { allSizes, colorRef } from "../../../../shared/tools";
import cardIcon from "@assets/icones/basket-outlined-shopping-svgrepo-com.svg";
import imgHeartFull from "@assets/icones/heart-svgrepo-com.svg";
import imgHeartEmpty from "@assets/icones/heart-svgrepo-com-outlined.svg";
import { useState } from "react";
import useAddArticleStore from "../../../../store/useAddArticleStore";
import useTogglePopupStore from "../../../../store/useTogglePopupStore";
import { handleAddFromWishToCard } from "../pages/PopupUserArticles";
import dropdownIcon from "@assets/icones/angle-arrow-down.png";

// Bouton pour fermer le popup utilisateur.
export const PopupCloseButton = ({closePopup}) => (
    <p onClick={closePopup} className="cross-popup">
      X
    </p>
);

// Onglet du popup (wishlist ou panier), permet de switcher entre les deux.
export const PopupTab = ({ popupType, type, openPopup, title }) => (
    <div
      className={`${type}-tab` + (popupType === type ? " popup-active" : "")}
      onClick={() => openPopup(type)}
    >
      {title}
    </div>
);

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
export const PopupWishlistOptions = ({ setSelectToggle, selectToggle, size, setSize, article }) => {
  const { cardArticles, addCardArticle, updateCardArticle } = useAddArticleStore()
  const { openPopup } = useTogglePopupStore()

  const [sizeWarning, setSizeWarning] = useState(false) 
  
  return (
    <div className="popup-wishlist_select-add-to-card">
      <div className="select-popup-wishlist">
        <div 
          className={"select-popup_current" + (sizeWarning ? " ux-warning" : "")} 
          onClick={() => setSelectToggle(toggle => !toggle)}
        >
          {size}
          <img src={dropdownIcon} alt="select-dropdown-icon" />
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
                setSizeWarning(false)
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
        onClick={() => handleAddFromWishToCard(setSizeWarning, size, article, cardArticles, addCardArticle, updateCardArticle, openPopup)}
      />
    </div>
  );
} 


// Affiche un article dans le popup (image, infos, actions) 
// Wishlist : Done
// Panier : Not yet!
export const PopupArticle = ({ type, id, img, brand, title, price, color, quantity, size }) => {
    const [selectedSize, setSelectedSize] = useState(size);
    const [isSelectOpen, setIsSelectOpen] = useState(false);

    const artData = { id, img, brand, title, price, color, quantity, size }
    const { wishlistArticles, removeWishlistArticle, removeCardArticle } = useAddArticleStore()
    
    return (
        <div className="popup-art SOME ID ????">
            <div className="popup-art-detail1">
                <img className="popup-art-img" src={img} alt="popup-art-img" />
                <div className="popup-art-infos">
                    <p className="popup-art-brand">{brand}</p>
                    <p className="popup-art-title">{title}</p>
                    <p className="popup-art-size">{size}</p>
                    <PopupArtColor color={color} />
                    <p className="popup-art-price">{price}</p>
                </div>
            </div>
            <div className="popup-art-detail2">
                <div className="popup-art-w-buttons">
                    {type === "card" ? 
                      (<img 
                          className="popup-add-to-wishlist-button"
                          src={
                            wishlistArticles.some(art => art.id.split('.')[0] === id.split('.')[0] || art.id === id.split('.')[0])
                            ? imgHeartFull
                            : imgHeartEmpty
                          }
                          alt={`wishlist-icon${imgHeartFull ? " art-in-wishlist" : " art-not-in-wishlist"}`}
                      />)
                      :
                      (<img
                        className="popup-add-to-wishlist-button"
                        src={imgHeartFull}
                        alt="wishlist-icon heart-full"
                      />)
                    }
                </div>
                {type === "wishlist" ?
                  (
                    <PopupWishlistOptions 
                      setSelectToggle={setIsSelectOpen} 
                      selectToggle={isSelectOpen} 
                      size={selectedSize} 
                      setSize={setSelectedSize}
                      article={artData}
                    />
                  )
                  :
                  (
                    <p className="popup-card-art_quantity">{quantity}</p>
                  )
                }
                <p 
                  className="popup-art-remove"
                  onClick={() => type === "wishlist" 
                    ? removeWishlistArticle(id)
                    : removeCardArticle(id)
                  }
                >Remove</p>
            </div>
        </div>
    )
};

// Affiche le contenu du popup (liste d'articles ou message vide).
export const PopupBodyTab = ({ type, article }) => {
    const hasContent = article.length > 0;
    const { wishlistArticles, getCardLength, getCardTotal } = useAddArticleStore();

    if (hasContent) {
        return (
            <>
                <div className={`popup-body popup-body-${type}`}>
                    <p className={`popup-${type}-count`}>
                        {`${type === "wishlist" ? wishlistArticles.length : getCardLength()} ARTICLE${article.length > 1 ? "S" : ""}`}
                    </p>
                    {article.map(art => (
                        <PopupArticle
                            key={`popup-art-${art.id}`}
                            type={type}
                            id={art.id}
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
                {type == "card" && (
                  <div className="popup-card-total">Sous total: {getCardTotal()}</div>
                )}
            </>
        );
    }

    return (
        <div className={`popup-body popup-body-${type}`}>
            <p className="popup-nocontent-message">Rien à signaler.</p>
        </div>
    );
};