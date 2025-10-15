import "../../../../styles/Infos.css";
import "../../../../styles/popupUserArticles.css";
import { getClickedImg, colorRef } from "../../../shared/tools"
import { useState, useEffect, useRef, lazy, Suspense } from "react";
import { createPortal } from "react-dom";
import loadingImg from "../../../../assets/bforbrume.gif";
import useTogglePopupStore from "../../../../store/useTogglePopupStore";
import useAddArticleStore from "../../../../store/useAddArticleStore";
import { MainImage, ArticleDescription, ArticleDetail, ArticleDetailSegment } from "../components/InfosComponents";
import { handleSelectClick, handleSizeClick } from "../handlers/handler";
import BlockArticle from "../components/BlockArticle";


// Composant principal de la page produit.
// Gère l'affichage des images, des détails, des infos produit, et le modal carousel.
function Infos() {

  // Objet pour stocker les références DOM des éléments dynamiques.
  const elements = useRef({});

  // Fonction pour associer une clé à une référence DOM.
  const setRef = (key) => (el) => {
    if (el) elements.current[key] = el;
  };

  /*** GESTION MODAL ***/

  // Futur identifiant de l'état du carousel
  const [showModal, setShowModal] = useState(false);

  // Etat gestionnaire de l'image principale si cliquée
  const [clickedImgId, setClickedImgId] = useState(null);

  // Lazy loading du composant ModalCarousel.
  const ModalCarousel = lazy(() => import("../../Carousel/ModalCarousel"));

  // Effet pour gérer le scroll du body selon l'état du modal.
  useEffect(() => {
    if (!showModal && document.body.classList.contains("oY")) {
      document.body.classList.remove("oY");
    }
  }, [showModal]);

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
  });


  // Etats gestionnaire de l'affichage du popup
  // const { isPopupOpen, popupType, openPopup, closePopup } =
  //   useTogglePopupStore();
  // const { wishlistArticles, setWishlistArticles, updateWishlistArticles } = useAddArticleStore();
  // const [articleId, setArticleId] = useState(crypto.randomUUID())
  
  // useEffect(() => console.log(articleId), [articleId])
  // useEffect(() => console.log(wishlistArticles), [wishlistArticles])

  


  // Block d'infos principal de l'article
  
  

  // useEffect(() => {
  //   /// ?????????????
  //   function adjustTextSizeToFit() {
  //     const sizeText = elements.current["pp-size"].querySelectorAll("p");

  //     sizeText.forEach((text) => {
  //       const parent = text.parentElement;
  //       const parentWidth = parent.offsetWidth;
  //       const parentHeight = parent.offsetHeight;

  //       let fontSize = parseFloat(window.getComputedStyle(text).fontSize);

  //       //   console.log(text.scrollWidth, parentWidth, text.scrollHeight, parentHeight)

  //       while (
  //         text.scrollWidth > parentWidth ||
  //         text.scrollHeight > parentHeight
  //       ) {
  //         fontSize -= 1; // Diminue la taille de la police
  //         text.style.fontSize = `${fontSize}px`;

  //         // Évite une boucle infinie si le texte devient trop petit
  //         if (fontSize <= 10) break; // Définit une limite minimale de font-size
  //       }
  //     });
  //   }

  //   // Appelle la fonction sur le chargement et au redimensionnement de la fenêtre
  //   window.addEventListener("load", adjustTextSizeToFit);
  //   window.addEventListener("resize", adjustTextSizeToFit);
  // }, []);

  return (
    <>
      <div className="part1">
        {/*** SEGMENT IMAGE PRINCIPALE ***/}
        <MainImage setId={setClickedImgId} setIsModalOpen={setShowModal}/>

        {/*** SEGMENT DETAILS ET DESCRIPTION ***/}
        <div className="pp-dd">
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
          <div className="pp-details">
            <ArticleDetail
              className="pp-d1-product"
              detailToggle={detailToggle}
              setDetailToggle={setDetailToggle}
              typeToggle="infosToggle"
              title="* Informations produit"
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
              className="pp-d2-credits"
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
              className="pp-d3-rl"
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
                  comprenons que, parfois, il arrive qu'un produit ne fonctionne
                  tout simplement pas pour vous et que vous souhaitiez récupérer
                  votre argent.
                  <span>
                    Si vous revenez dans les 365 jours suivant leur réception,
                    nous vous rembourserons le montant total de vos produits selon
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
        {/* La prop color doit respecter les propriétés de l'objet colorRef!! */}
        <BlockArticle
          root={["VETEMENTS", "JEANS"]}
          brand="EYTYS"
          title="TITAN TROUSERS"
          price="320"
          color="black"
          selectToggle={selectToggle}
          setSelectToggle={setSelectToggle}
          articleQuantity={articleQuantity}
          setArticleQuantity={setArticleQuantity}
          handleSelectClick={handleSelectClick}
          sizeClicked={sizeClicked}
          setSizeClicked={setSizeClicked}
          handleSizeClick={handleSizeClick}
        />
      </div>

      {showModal && (
        /***** Création du modal : Carousel + Image centrée (conditionné par showModal) *****/
        <Suspense
          fallback={
            <img
              ref={setRef("suspense-carousel-loading")}
              className="suspense-carousel-loading"
              src={loadingImg}
              alt="suspense-loading-img"
            />
          }
        >
          {createPortal(
            <ModalCarousel
              clickedImgId={clickedImgId}
              closeModal={() => setShowModal(false)}
            />,
            document.querySelector(".container-modal")
          )}
        </Suspense>
      )}
    </>
  );
}

export default Infos;
