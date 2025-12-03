import useImages from "../../useImages";
import caret from "@assets/icones/details-pyratri.svg";
import dropdownIcon from "@assets/icones/angle-arrow-down.png";
import { colorRef } from "../../../../shared/tools";
import { forwardRef } from "react";
import clsx from "clsx";


// Composant affichant l'image principale du article et gérant l'ouverture du modal.
export const MainImage = forwardRef(({setImgClicked, setDisplayModal}, ref) =>  {
    const { mainImageRoot } = useImages(); 
    return (
      <>
        <div className="art-div-mi">
          <img
            ref={e => ref["art-main-image"] = e}
            className="art-main-image"
            src={mainImageRoot}
            onClick={(e) => {
                setImgClicked(e.target)
                setDisplayModal(true)
            }}
            alt="art-main-image"
          />
        </div>
      </>
    );
})

// Composant affichant la description textuelle de l'article.
export const ArticleDescription = ({ children }) => (
  <p className="art-description">{children}</p>
);

// Affiche un segment de détail (infos, crédits, retours/livraisons)
// Permet de toggler l'affichage du contenu avec un chevron animé
export const ArticleDetail = ({
  className,
  detailToggle,
  setDetailToggle,
  typeToggle,
  title,
  children,
}) => (
  <div className={className}>
    <div
      className="art-d-ii"
      onClick={() =>
        setDetailToggle((obj) => ({
          ...obj,
          [typeToggle]: !obj[typeToggle],
        }))
      }
    >
      <h3>{title}</h3>
      {/* Chevron qui change de classe selon l'état du toggle */}
      <img
        className={detailToggle[typeToggle] ? "dd-icon_on" : ""}
        src={caret}
        alt="detail-chevron"
      />
    </div>
    {/* Contenu du segment (visible/caché selon l'état du toggle) */}
    <div
      className={
        "art-detail-content" +
        (detailToggle[typeToggle] ? " show-content" : "")
      }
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
);


// Composant affichant les liens de navigation par catégorie (racine de l'article).
export const Root = ({link}) => (
  <div className="art-racine">
    {link.map(l => (
      <a key={l} href="#">
        <span>{l}</span>
      </a>
    ))}
  </div>
);

// Composant affichant le block couleur d'un article
export const ColorBlock = forwardRef(({ color }, ref) => (
  <div className="art-color">
    <div
      className="art-c"
      style={{ backgroundColor: colorRef[color] }}
    >
      {color === "alt" ? "ALT" : null}
    </div>
    <p ref={(e) => (ref["article-color"] = e)}>
      {color.toUpperCase()}
    </p>
  </div>
));

// Sélecteur de quantité d'article
export const SelectArticle = ({
  selectToggle,
  setSelectToggle,
  articleQuantity,
  handler,
  setArticleQuantity,
}) => (
  <div className="art-i-selector">
    <div className="select-article">
      {/* Affiche la quantité sélectionnée et le dropdown icon */}
      <div
        className="select-article_current"
        onClick={() => setSelectToggle((toggle) => !toggle)}
      >
        <p>{articleQuantity}</p>
        <img
          className={
            "select-article_dropdown" + (selectToggle ? " open-dd" : "")
          }
          src={dropdownIcon}
          alt="dropdown-icon"
        />
      </div>
      {/* Options de quantité (1 à 5) */}
      <div
        className={
          "select-article_options" + (selectToggle ? " show-options" : "")
        }
      >
        {[1, 2, 3, 4, 5].map((quantity) => (
          <div
            key={`quantity-${quantity}`}
            onClick={(e) => handler(e, setArticleQuantity, setSelectToggle)}
          >
            {quantity}
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Composant bouton pour sélectionner une taille d'article
export const SizeButton = ({
  className,
  sizeClicked,
  setSizeClicked,
  handler,
  children,
}) => {
  // Vérifie si la size est sélectionnée et active
  const conditionConfirm =
    sizeClicked.className === className && sizeClicked.isActive;

  // Gestion des classes CSS conditionnelles :
  // - "size-added" : indique à l'utilisateur sa sélection
  // - "ux-warning" : affiche un warning si la size n'a pas été sélectionnée
  const sizeBtnClassNames = clsx(className, {
    "size-added": conditionConfirm,
    "ux-warning": sizeClicked.isWarning,
  });

  return (
    <div
      className={sizeBtnClassNames}
      onClick={(e) => handler(e, sizeClicked, setSizeClicked)}
    >
      <p className={className + (conditionConfirm ? " size-added" : "")}>
        {children}
      </p>
    </div>
  );
};

// Composant pour les boutons d'ajout à la wishlist ou au panier
export const ButtonAddArticle = ({ className, handler }) => (
  <button className={className} onClick={handler} />
);
