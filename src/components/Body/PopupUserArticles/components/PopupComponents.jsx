import { colorRef } from "@components/shared/tools";
import cardIcon from "@assets/icones/basket-outlined-shopping-svgrepo-com.svg";
import imgHeartFull from "@assets/icones/heart-svgrepo-com.svg";

// Bouton pour fermer le popup utilisateur.
export const PopupCloseButton = ({closePopup}) => (
    <p onClick={closePopup} className="cross-popup">
      X
    </p>
);

// Onglet du popup (wishlist ou panier), permet de switcher entre les deux.
export const PopupTab = ({ popupType, type, openPopup, title }) => (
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

// Sélecteur de taille dans le popup wishlist + bouton ajout au panier.
export const PopupSizeSelector = ({ setSelectToggle, selectToggle, size, setSize }) => (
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

// Affiche la couleur de l'article dans le popup.
export const PopupArtColor = ({color}) => (
    <div className="popup-art-div-color">
        <div style={{ backgroundColor: colorRef[color.toLowerCase()] }}>
            {color === "alt" ? "ALT" : ""}
        </div>
        <p className="popup-art-color">{color}</p>
    </div>
)

// Affiche un article dans le popup (image, infos, actions) 
// Wishlist : Done
// Panier : Not yet!
export const PopupArticle = ({ img, brand, title, size, color, price }) => {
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
                    <PopupArtColor color={color} />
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
                <SelectSize 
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

// Affiche le contenu du popup (liste d'articles ou message vide).
export const PopupBodyTab = ({ isPopupOpen, type, article }) => {
    const hasContent = isPopupOpen && article.length > 0;

    if (hasContent) {
        return (
            <>
                <div className={`popup-body popup-body-${type}`}>
                    <p className={`popup-${type}-count`}>
                        {`${article.length} ARTICLE ${article.length > 1 ? "S" : ""}`}
                    </p>
                    {article.map((art, id) => (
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
                {/* {article === cardArticles (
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