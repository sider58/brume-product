import { Fragment, useState } from "react";
import caret from "@assets/icones/details-pyratri.svg";
import { COLOR_REF } from "../../../../shared/tools";
import { FallbackImage } from "../../../../shared/components/FallbackImage";
import clsx from "clsx";

// Composant affichant l'image principale de l'article et gérant l'ouverture du modal.
export const MainImage = ({ src, onClick }) => {
  return (
    <div className="art-div-mi">
      <FallbackImage
        className="art-main-image"
        data-key="art-main-image"
        src={src}
        onClick={onClick}
        alt="art-main-image"
      />
    </div>
  );
} 


// Composant affichant la description textuelle de l'article.
export const ArticleDescription = ({ lines }) => (
  <p className="art-description">
    {lines.map((line, index) => (
      <Fragment key={`description-line-${index}`}>
        {line}
        {index < lines.length - 1 && <br />}
      </Fragment>
    ))}
  </p>
);

// Affiche un segment de détail (infos, crédits, retours/livraisons)
// Permet de toggler l'affichage du contenu avec un chevron animé
export const ArticleDetail = ({
  className,
  typeToggle,
  title,
  children,
}) => {
  // Etat pour le toggle des différents segments de détails.
  const [detailToggle, setDetailToggle] = useState({
    infosToggle: false,
    creditsToggle: false,
    shippingReturnToggle: false,
  });

  return (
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
}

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
export const ColorBlock = ({ color }) => (
  <div className="art-color">
    <div
      className="art-c"
      style={{ backgroundColor: COLOR_REF[color] }}
    >
      {color === "alt" ? "ALT" : null}
    </div>
    <p>{color.toUpperCase()}</p>
  </div>
);

// Composant bouton pour sélectionner une taille d'article
export const SizeButton = ({
  className,
  isSelected,
  isWarning,
  onClick,
  children,
}) => {
  // Gestion des classes CSS conditionnelles :
  // - "size-added" : indique à l'utilisateur sa sélection
  // - "ux-warning" : affiche un warning si la size n'a pas été sélectionnée
  const sizeBtnClassNames = clsx(className, {
    "size-added": isSelected,
    "ux-warning": isWarning,
  });

  return (
    <div className={sizeBtnClassNames} onClick={onClick}>
      <p className={clsx(className, { "size-added": isSelected })}>
        {children}
      </p>
    </div>
  );
};

// Composant pour les boutons d'ajout à la wishlist ou au panier
export const ButtonAddArticle = ({ className, onClick, children }) => (
  <button className={className} onClick={onClick}>
    {children}
  </button>
);
