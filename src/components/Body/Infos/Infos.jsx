import "../../../styles/Infos.css";
import "../../../styles/PopupUserArticles.css";
import { allSizes, ModalCarouselDisplay } from "../../../shared/tools";
import { useState, useEffect, useRef } from "react";
import useAddArticleStore from "../../../store/useAddArticleStore";
import { useShallow } from "zustand/react/shallow";
import { 
  MainImage,
  ArticleDescription,
  Root, 
  ColorBlock, 
  SelectArticle, 
  SizeButton, 
  ButtonAddArticle 
} from "./components/InfosComponents";
import { InfosDetails } from "./components/InfosDetails";
import { handleSizeClick, useAddingArticle } from "./handler/handler";


// Composant principal de la page article.
// Gère l'affichage de l'image de présentation, des détails, des infos article, et le modal carousel.
function Infos() {

  // Objet pour stocker les références DOM des éléments dynamiques.
  const infosElements = useRef({});

  // Fonction pour associer une clé à une référence DOM.
  const setRef = (key) => (e) => {
    if (e) infosElements.current[key] = e;
  };

  // Etats gestionnaire du selecteur de quantité
  const [articleQuantity, setArticleQuantity] = useState(1);

  // Etat gestionnaire des boutons size
  const [sizeClicked, setSizeClicked] = useState({
    className: null,
    isActive: false,
    isWarning: false 
  });

  /*** AJOUT D'UN ARTICLE DANS PANIER/WISHLIST ***/ 

  // On récupère la valeur de la size clické
  const allSizesBtn = infosElements.current["art-size"] && Array.from(infosElements.current["art-size"].children);
  const sizeCurrentElement = allSizesBtn?.find(
    (element) => element.classList[0] === sizeClicked.className
  );
  const sizeCurrentText = sizeCurrentElement?.textContent

  // Etat qui comprendra les données de l'article ajouté
  const [articleData, setArticleData] = useState({})
  
  // Identifiant d'un article propre
  const articleIdRef = useRef(crypto.randomUUID())

  useEffect(() => {
    // Toutes les données de l'article nécessaire à son onglet de transfert
    setArticleData({
      id: sizeCurrentText 
      ? `${articleIdRef.current}.${Math.floor(Math.random() * 999999)}` 
      : articleIdRef.current,
      img: infosElements.current["art-main-image"]?.getAttribute("src"),
      brand: infosElements.current["article-brand"]?.textContent,
      title: infosElements.current["article-title"]?.textContent,
      price: parseInt(infosElements.current["article-price"]?.textContent, 10),
      color: infosElements.current["article-color"]?.textContent,
      quantity: parseInt(articleQuantity, 10),
      size: sizeCurrentText
    });
  }, [sizeCurrentText, articleIdRef, infosElements.current, articleQuantity])

  // Hook personnalisé pour la gestion de l'ajout d'articles
  const handleAddArticleBtn = useAddingArticle();

  // Objets zustand contenant chaque articles pour chaque onglet respectifs
  // Utilisés en paramètre dans l'execution de handleAddArticleBtn
  // Au click sur un des boutons d'ajout
  const { wishlistArticles, cardArticles } = useAddArticleStore(
    useShallow((s) => ({ wishlistArticles: s.wishlistArticles, cardArticles: s.cardArticles }))
  );

  /*** GESTION MODAL ***/
  
  // Futur identifiant de l'état du carousel
  const [displayModal, setDisplayModal] = useState(false)
  
  // Cet état va être necessaire pour gérer le click sur l'image principale,
  // son identification et son affichage dans le modal 
  const [imgClicked, setImgClicked] = useState(null)

  return (
    <>
      <div className="part1">
        {/*** SEGMENT IMAGE PRINCIPALE ***/}
        <MainImage ref={infosElements.current} setImgClicked={setImgClicked} setDisplayModal={setDisplayModal}/>

        <div className="art-dd">
          {/*** DESCRIPTION ***/}
          <ArticleDescription>
            Avec des proportions amplifiées, le jean baggy à 5 poches 'Titan' se
            décline dans une version en laine au look tricoté bouclé.
            <br />
            <br />
            La coupe souple et fluide est accentuée par des poches surdimensionnées.
            <br />
            <br />
            Sagal mesure 1,74 m et porte une taille W26/34.
            <br />
            Anis mesure 1,91 m et porte une taille W30/34.
            <br />
          </ArticleDescription>

          <InfosDetails/>
        </div>

        {/*** SEGMENT INFOS (BLOCK ARTICLE) ***/}
        <div className="art-p_infos">
          {/* Liens de catégorie */}
          <Root link={["VETEMENTS", "JEANS"]} />

          {/* Marque, titre et prix */}
          <div className="art-mip">
            <a ref={setRef("article-brand")} href="#">EYTYS</a>
            <p ref={setRef("article-title")}>TITAN TROUSERS</p>
            <p ref={setRef("article-price")}>320</p>
          </div>

          {/* Couleur et sélecteur de quantité */}
          {/* La prop color doit respecter les propriétés de l'objet colorRef!! */}
          <div className="art-c_s">
            <ColorBlock ref={infosElements.current} color={"black"} />
            
            <div className="art-i-selector">
              <SelectArticle
                selectedOption={articleQuantity}
                setSelectedOption={setArticleQuantity}
                options={[1, 2, 3, 4, 5]}
              />
            </div>
          </div>

          {/* Sélecteur de tailles */}
          <div ref={setRef("art-size")} className="art-size">
            {allSizes.map(size => (
              <SizeButton
                key={size.className}
                className={size.className}
                sizeClicked={sizeClicked}
                setSizeClicked={setSizeClicked}
                handler={handleSizeClick}
              >
                {size.children}
              </SizeButton>
            ))}
          </div>

          {/* Boutons d'action (wishlist, panier) */}
          <div className="art-i-buttons">
            <ButtonAddArticle
              className="btn-wishlist trigger-popup" 
              handler={(e) => handleAddArticleBtn(
                e, 
                {sizeClicked: sizeClicked, setSizeClicked: setSizeClicked},
                articleData,
                wishlistArticles,
                "wishlist"
              )}
            />
            <ButtonAddArticle 
              className="btn-card trigger-popup"
              handler={(e) => handleAddArticleBtn(
                e, 
                {sizeClicked: sizeClicked, setSizeClicked: setSizeClicked},
                articleData,
                cardArticles,
                "card"
              )}
            />
          </div>
        </div>
      </div>

      {displayModal && (
        /***** Création du modal : Carousel + Image centrée (conditionné par displayModal) *****/ 
        <ModalCarouselDisplay 
          imgClicked={imgClicked} 
          setImgClicked={setImgClicked} 
          setDisplayModal={setDisplayModal}
        />
      )}
    </>
  );
}

export default Infos;
