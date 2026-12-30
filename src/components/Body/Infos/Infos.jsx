import "../../../styles/Infos.css";
import "../../../styles/PopupUserArticles.css";
import { MEDIA, useMediaQuery } from "../../../shared/tools";
import { ModalCarouselDisplay } from "../../../shared/components/ModalCarouselDisplay";
import { SelectArticle } from "../../../shared/components/SelectArticle";
import { useState, useCallback } from "react";
import { 
  MainImage,
  ArticleDescription,
  Root, 
  ColorBlock, 
  SizeButton, 
  ButtonAddArticle 
} from "./components/InfosComponents";
import { InfosDetails } from "./components/InfosDetails";
import { useAddingArticle } from "./handler/handler";
import { PRODUCT } from "../../../data/product";


// Composant principal de la page article
// Gère l'affichage de l'image de présentation, des détails, des infos article, et le modal carousel
// Les données de l'article viennent de PRODUCT : l'UI les affiche, elle n'est plus lue pour les retrouver
function Infos() {
  // A modifier avec un état global/searchParam si BDD
  const product = PRODUCT[0];

  // Etats gestionnaire du selecteur de quantité
  const [articleQuantity, setArticleQuantity] = useState(1);

  // Taille sélectionnée ("36", "40"... ou null) et avertissement si ajout au panier sans taille
  const [selectedSize, setSelectedSize] = useState(null);
  const [sizeWarning, setSizeWarning] = useState(false);

  // Clic sur une taille : la sélectionne, ou la désélectionne si elle l'était déjà
  const toggleSize = (size) => {
    setSelectedSize((current) => (current === size ? null : size));
    setSizeWarning(false);
  };

  /*** AJOUT D'UN ARTICLE DANS PANIER/WISHLIST ***/ 

  // Hook personnalisé : ajoute l'article au store et affiche l'onglet du popup
  const addArticle = useAddingArticle();

  // Clic sur un des boutons d'ajout
  const handleAddArticleBtn = (type) => {
    // Une taille est obligatoire pour le panier
    if(type === "card" && !selectedSize) {
      setSizeWarning(true);
      return;
    }
    addArticle(type, selectedSize, articleQuantity);

    // Reset des sizes et de leurs états
    setTimeout(() => {
      setSelectedSize(null);
      setSizeWarning(false);
    });
  };

  /*** GESTION MODAL ***/
  
  // Image cliquée : le modal est affiché tant qu'elle existe (état dérivé, pas d'état displayModal à synchroniser)
  const [imgClicked, setImgClicked] = useState(null)

  // Pas de modal sur mobile (<= 720px) : le clic sur l'image principale n'ouvre rien
  const isMobile = useMediaQuery(MEDIA.mobile)

  // Fermeture du modal, useCallback : elle est utilisée comme dépendance d'un effet dans le modal
  const closeModal = useCallback(() => setImgClicked(null), [])

  return (
    <>
      <div className="part1">
        {/*** SEGMENT IMAGE PRINCIPALE ***/}
        <MainImage src={product.img} onClick={(e) => !isMobile && setImgClicked(e.target)} />

        <div className="art-dd">
          {/*** DESCRIPTION ***/}
          <ArticleDescription lines={product.description} />

          <InfosDetails details={product.details} />
        </div>

        {/*** SEGMENT INFOS (BLOCK ARTICLE) ***/}
        <div className="art-p_infos">
          {/* Liens de catégorie */}
          <Root link={product.categories} />

          {/* Marque, titre et prix */}
          <div className="art-mip">
            <a href="#">{product.brand}</a>
            <p>{product.title}</p>
            <p>{product.price}</p>
          </div>

          {/* Couleur et sélecteur de quantité */}
          {/* La prop color doit respecter les propriétés de l'objet COLOR_REF!! */}
          <div className="art-c_s">
            <ColorBlock color={product.color} />
            
            <div className="art-i-selector">
              <SelectArticle
                selectedOption={articleQuantity}
                setSelectedOption={setArticleQuantity}
                options={[1, 2, 3, 4, 5]}
              />
            </div>
          </div>

          {/* Sélecteur de tailles */}
          <div className="art-size">
            {product.size.map((size, index) => (
              <SizeButton
                key={size}
                className={`size${index + 1}`}
                isSelected={selectedSize === size}
                isWarning={sizeWarning}
                onClick={() => toggleSize(size)}
              >
                {size}
              </SizeButton>
            ))}
          </div>

          {/* Boutons d'action (wishlist, panier) */}
          <div className="art-i-buttons">
            <ButtonAddArticle
              className="btn-wishlist trigger-popup"
              onClick={() => handleAddArticleBtn("wishlist")}
            >
              AJOUTER A LA WISHLIST
            </ButtonAddArticle>
            <ButtonAddArticle
              className="btn-card trigger-popup"
              onClick={() => handleAddArticleBtn("card")}
            >
              AJOUTER AU PANIER
            </ButtonAddArticle>
          </div>
        </div>
      </div>

      {imgClicked && (
        /***** Création du modal : Carousel + Image centrée (affiché tant qu'une image est cliquée) *****/ 
        <ModalCarouselDisplay imgClicked={imgClicked} onClose={closeModal} />
      )}
    </>
  );
}

export default Infos;
