import useImages from "../../useImages";
import { getClickedImg } from "@components/shared/tools";
import caret from "@assets/icones/details-pyratri.svg";
import dropdownIcon from "@assets/icones/angle-arrow-down.png";
import { colorRef } from "@components/shared/tools";


// Composant affichant l'image principale du produit et gérant l'ouverture du modal.
export const MainImage = ({setImgClicked, setShowModal}) =>  {

    const { mainImageRoot } = useImages(); 
   
    return (
      <>
        <div className="pp-div-mi">
          <img
            className="pp-main-image"
            src={mainImageRoot}
            onClick={(e) => {
                setImgClicked(e.target)
                setShowModal(true)
            }}
            alt="pp-main-image"
          />
        </div>
      </>
    );
}

// Composant pour afficher la description textuelle du produit.
export const ArticleDescription = ({ children }) => (
    <p className="pp-description">
        {children}
    </p>
);

// Composant pour afficher un segment de détail (infos, crédits, retours/livraisons).
// Permet de toggler l'affichage du contenu.
export const ArticleDetail = ({ className, detailToggle, setDetailToggle, typeToggle, title, children }) => (
    <div className={className}>
        <div
            className="pp-d-ii"
            onClick={() =>
                setDetailToggle((obj) => ({
                    ...obj,
                    [typeToggle]: !obj[typeToggle],
                }))
            }
        >
            <h3>{title}</h3>
            <img
                src={caret}
                style={{
                    transform: detailToggle[typeToggle] && "scaleY(-1)",
                }}
                alt="detail-chevron"
            />
        </div>
        <div
            style={{
                display: detailToggle[typeToggle] ? "block" : "none",
            }}
        >
            {children}
        </div>
    </div>
);

// Sous-segment de détail, contenant un titre et sa description
export const ArticleDetailSegment = ({ title, children }) => (
    <>
        <h4>{title}</h4>
        {children}
    </>
)

// Composant pour afficher les liens de navigation par catégorie (racine du produit).
export const Root = ({link}) => (
    <div className="pp-racine">
      {link.map(l => (
        <a key={l} href="#">
          <span>{l}</span>
        </a>
      ))}
    </div>
)

// Composant pour afficher le block couleur d'un article
export const ColorBlock = ({ color }) => (
    <div className="pp-color">
        <div
            className="pp-c"
            style={{ backgroundColor: colorRef[color] }}
        >
            {color === "alt" ? "ALT" : null}
        </div>
        <p>{color.toUpperCase()}</p>
    </div>
);

// Composant de selection de quantité d'article
export const SelectProduct = ({ selectToggle, setSelectToggle, articleQuantity, handler, setArticleQuantity }) => (
    <div className="pp-i-selector">
        <div className="select-product">
            <div
                className="select-product_current"
                onClick={() => setSelectToggle((toggle) => !toggle)}
            >
                <p>{articleQuantity}</p>
                <img
                    className="select-product_dropdown"
                    src={dropdownIcon}
                    style={{ transform: selectToggle && "scaleY(-1)" }}
                />
            </div>
            <div
                className="select-product_options"
                style={{ display: selectToggle ? "block" : "none" }}
            >
                <div onClick={(e) => handler(e, setArticleQuantity, setSelectToggle)}>1</div>
                <div onClick={(e) => handler(e, setArticleQuantity, setSelectToggle)}>2</div>
                <div onClick={(e) => handler(e, setArticleQuantity, setSelectToggle)}>3</div>
                <div onClick={(e) => handler(e, setArticleQuantity, setSelectToggle)}>4</div>
                <div onClick={(e) => handler(e, setArticleQuantity, setSelectToggle)}>5</div>
            </div>
        </div>
    </div>
);

// Composant pour les boutons de taille (size)
export const SizeButton = ({ className, sizeClicked, setSizeClicked, handler, children }) => {
    const condition =
        className === sizeClicked.className && sizeClicked.isActive;

    return (
        <div
            className={className}
            style={{
                color: condition && "#fff",
                backgroundColor: condition && "#000000",
                border: condition && "0.1rem solid #fff",
            }}
            onClick={(e) => handler(e, sizeClicked, setSizeClicked)}
        >
            <p className={className} style={{ color: condition && "#fff" }}>
                {children}
            </p>
        </div>
    );
};

// Composant pour les boutons d'ajout à la wishlist ou au panier
export const ButtonAddArticle = ({ className, type }) => (
    <button
        className={className}
        // onClick={(e) => handleAddArticleBtn(type, e)}
    ></button>
);


