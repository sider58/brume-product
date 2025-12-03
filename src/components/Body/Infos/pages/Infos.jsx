import "../../../../styles/Infos.css";
import "../../../../styles/popupUserArticles.css";
import { allSizes } from "../../../../shared/tools";
import { useState, useEffect, useRef, lazy, Suspense } from "react";
import { createPortal } from "react-dom";
import useTogglePopupStore from "../../../../store/useTogglePopupStore";
import useAddArticleStore from "../../../../store/useAddArticleStore";
import { MainImage, ArticleDescription, ArticleDetail, ArticleDetailSegment } from "../components/InfosComponents";
import { Root, ColorBlock, SelectArticle, SizeButton, ButtonAddArticle } from "../components/InfosComponents";
import { handleSelectClick, handleSizeClick } from "../handlers/handler";


// Composant principal de la page article.
// Gère l'affichage des images, des détails, des infos article, et le modal carousel.
function Infos() {

  // Objet pour stocker les références DOM des éléments dynamiques.
  const infosElements = useRef({});

  // Fonction pour associer une clé à une référence DOM.
  const setRef = (key) => (e) => {
    if (e) infosElements.current[key] = e;
  };


  /*** ETAT : PARTIE DESCRIPTION ***/

  // Etat pour le toggle des différents segments de détails.
  const [detailToggle, setDetailToggle] = useState({
    infosToggle: false,
    creditsToggle: false,
    shippingReturnToggle: false,
  });

  /*** ETATS : PARTIE (BLOCK) INFOS ***/

  // Etats gestionnaire du selecteur de quantité
  const [articleQuantity, setArticleQuantity] = useState(1);
  const [selectToggle, setSelectToggle] = useState(false);

  // Etat gestionnaire des boutons size
  const [sizeClicked, setSizeClicked] = useState({
    className: null,
    isActive: false,
    isWarning: false 
  });

  // Si sizeClické, warning: off
  useEffect(() => {
    if(sizeClicked.className && sizeClicked.isWarning) {
      setSizeClicked({...sizeClicked, isWarning: false})
    }
  }, [sizeClicked])

  // Etats gestionnaire de l'affichage du popup
  const { isPopupOpen, popupType, openPopup } =
    useTogglePopupStore();
  const { wishlistArticles, addWishlistArticle, updateWishlistArticle, cardArticles, addCardArticle, updateCardArticle } = useAddArticleStore();

  // Identifiant d'un article propre
  const [articleId, setArticleId] = useState(crypto.randomUUID())

  // Fonction qui va gérer l'ajout d'un article,
  // Du click sur l'un des boutons d'ajout, au transfert de données jusqu'à l'onglet voulu
  const handleAddArticleBtn = (e, artObj, addArt, type) => {
    // Au click sur le btn card, si aucune size n'a été clické
    if(type === "card" && !sizeClicked.isActive) {
      setSizeClicked({...sizeClicked, isWarning: true})
      return e.preventDefault()
    }

    // On récupère la valeur de la size clické
    const allSizesBtn = Array.from(infosElements.current["art-size"].children);
    const sizeCurrentElement = allSizesBtn.find(
      (element) => element.classList[0] === sizeClicked.className
    );
    const sizeCurrentText = sizeCurrentElement?.textContent

    // Toutes les données de l'article nécessaire à son onglet de transfert
    const articleDatas = {
      id: sizeCurrentElement ? `${articleId}.${Math.floor(Math.random() * 999999)}` : articleId,
      img: infosElements.current["art-main-image"].getAttribute("src"),
      brand: infosElements.current["article-brand"].textContent,
      title: infosElements.current["article-title"].textContent,
      price: parseInt(infosElements.current["article-price"].textContent, 10),
      color: infosElements.current["article-color"].textContent,
      quantity: parseInt(articleQuantity, 10),
      size: sizeCurrentElement ? sizeCurrentText : null
    };

    // On vérifie si un article est déjà enregistré dans la destination, puis sa taille
    let artInTab = artObj.find(art => art.id.startsWith(articleId));
    const isArtSizeSame = artObj.some(art => art.id.startsWith(articleId) && art.size === articleDatas.size)

    // Aucun match dans le tableau? Ou match dans panier mais la size elle ne match pas ? 
    if(!artInTab || (type === "card" && artInTab && !isArtSizeSame)) {
      addArt(articleDatas)
    }
    else {
      if(type === "wishlist" && !isArtSizeSame) {
        // Ajout d'une extension à l'id si size est true
        const idExtended = articleId + "." + Math.floor(Math.random() * 999999);

        // MAJ de l'id et size pour l'article wishlist
        updateWishlistArticle(articleId, {
          id: articleDatas.size ? idExtended : articleId,
          size: articleDatas.size
        })
      } 
      if(type === "card" && isArtSizeSame) {
        artInTab = artObj.find(art => art.id.startsWith(articleId) && art.size === articleDatas.size);
        // Incrémentation de la quantité de l'article card ayant la même size
        updateCardArticle(artInTab.id, artInTab.quantity + articleDatas.quantity)
      }
    }
     
    // Affichage de l'onglet du popup
    if(!isPopupOpen || isPopupOpen && popupType !== type) {
      openPopup(type);
    }

    // Reset des sizes et de leurs états
    setTimeout(() => setSizeClicked({className: null, isActive: false, isWarning: false}))
  }

  /*** GESTION MODAL ***/

  // Futur identifiant de l'état du carousel
  const [displayModal, setDisplayModal] = useState(false);

  // Lazy loading du composant ModalCarousel.
  const ModalCarousel = lazy(() => import("../../Carousel/pages/ModalCarousel"));

  // Cet état va être necessaire pour gérer le click sur l'image principale,
  // son identification et son affichage dans le modal 
  const [imgClicked, setImgClicked] = useState(null)

  // Effet pour gérer le scroll du body selon l'état du modal.
  useEffect(() => {
    if (displayModal) {
        document.body.classList.add("oY");
    } else if (document.body.classList.contains("oY")) {
        document.body.classList.remove("oY");
    }
  }, [displayModal]);

  return (
    <>
      <div className="part1">
        {/*** SEGMENT IMAGE PRINCIPALE ***/}
        <MainImage ref={infosElements.current} setImgClicked={setImgClicked} setDisplayModal={setDisplayModal}/>

        {/*** SEGMENT DETAILS ET DESCRIPTION ***/}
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

          {/*** DETAILS ***/}
          <div className="art-details">
            <ArticleDetail
              className="art-d1-article"
              detailToggle={detailToggle}
              setDetailToggle={setDetailToggle}
              typeToggle="infosToggle"
              title="* Informations article"
            >
              <p>
                - Matière: 100% cupro
                <br />
                - Construit avec 4 poches
                <br />
                - Se porte comme un baggy
                <br />
                - Fabriqué en Italie
              </p>
            </ArticleDetail>

            {/*** CREDITS ***/}
            <ArticleDetail
              className="art-d2-credits"
              setDetailToggle={setDetailToggle}
              detailToggle={detailToggle}
              typeToggle="creditsToggle"
              title="* Crédits"
            >
              <p>
                Tee : Eytys - Ferris T-shirt
                <br />
                Sneakers : Eytys - 404 error not found
              </p>
            </ArticleDetail>

            {/*** RETOURS ET LIVRAISONS ***/}
            <ArticleDetail
              className="art-d3-rl"
              setDetailToggle={setDetailToggle}
              detailToggle={detailToggle}
              typeToggle="shippingReturnToggle"
              title="* Retours et livraisons"
            >
              <ArticleDetailSegment title="Expédition de votre colis">
                <p>
                  Les colis sont généralement expédiés dans un délai de 2 jours
                  après réception du paiement. Ils sont expédiés via Colissimo en
                  France et via La Poste à l'international avec un numéro de suivi
                  et remis sans signature. Veuillez nous contacter avant de
                  choisir ce mode de livraison, car il induit des frais
                  supplémentaires. Quel que soit le mode de livraison choisi, nous
                  vous envoyons un lien pour suivre votre colis en ligne.
                  <span>
                    Les frais d'expédition incluent les frais de préparation et
                    d'emballage ainsi que les frais de port. Les frais de
                    préparation sont fixes, tandis que les frais de transport
                    varient selon le poids total du colis. Nous vous recommandons
                    de regrouper tous vos articles dans une seule commande. Nous
                    ne pouvons regrouper deux commandes placées séparément et des
                    frais d'expédition s'appliquent à chacune d'entre elles. Votre
                    colis est expédié à vos propres risques, mais une attention
                    particulière est portée aux objets fragiles.
                  </span>
                </p>
              </ArticleDetailSegment>
              <ArticleDetailSegment title="Echanges et Remboursements">
                <p>
                  Vous aimeriez retourner un article qui ne vous plaît plus ? Nous
                  comprenons que, parfois, il arrive qu'un article ne fonctionne
                  tout simplement pas pour vous et que vous souhaitiez récupérer
                  votre argent.
                  <span>
                    Si vous revenez dans les 365 jours suivant leur réception,
                    nous vous rembourserons le montant total de vos articles selon
                    le mode de paiement initial. Nous nous efforçons de vous
                    rembourser dans les 14 jours suivant la réception du retour.
                    Après cela? Nous ne pouvons pas accepter les retours de biens
                    non désirés après l'expiration du délai imparti pour les
                    retours. Si vous essayez de faire un retour plus tard, nous
                    risquons de vous retourner le colis et vous demander de
                    couvrir les frais de livraison.
                  </span>
                </p>
              </ArticleDetailSegment>
            </ArticleDetail>
          </div>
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
            <SelectArticle
              selectToggle={selectToggle}
              setSelectToggle={setSelectToggle}
              articleQuantity={articleQuantity}
              handler={handleSelectClick}
              setArticleQuantity={setArticleQuantity}
            />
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
              handler={(e) => handleAddArticleBtn(e, wishlistArticles, addWishlistArticle, "wishlist")}
            />
            <ButtonAddArticle 
              className="btn-card trigger-popup"
              handler={(e) => handleAddArticleBtn(e, cardArticles, addCardArticle, "card")}
            />
          </div>
        </div>
      </div>

      {displayModal && (
        /***** Création du modal : Carousel + Image centrée (conditionné par displayModal) *****/
        <Suspense
          fallback={null}
        >
          {createPortal(
            <ModalCarousel
              imgClicked={imgClicked}
              setImgClicked={setImgClicked}
              closeModal={() => setDisplayModal(false)}
            />,
            document.querySelector(".container-modal")
          )}
        </Suspense>
      )}
    </>
  );
}

export default Infos;
