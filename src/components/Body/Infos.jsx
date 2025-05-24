import "../../styles/Infos.css";
import "../../styles/popupUserArticles.css";
import caret from "../../assets/icones/details-pyratri.svg";
import dropdownIcon from "../../assets/icones/angle-arrow-down.png";
import useImages from "./useImages";
import { useState, useEffect, useRef, lazy, Suspense } from "react";
import PopupUserArticles from "./PopupUserArticles";
import { createPortal } from "react-dom";
// import AddArticleToWishlist from "./addArticleToWishlist";
import AddArticleToCard from "./AddArticleToCard";
import { switchToCardTab } from "./popupMethods";
import { articleIdExtensionSize } from "./popupMethods";
import loadingImg from "../../assets/bforbrume.gif";
import PopupArticlesProvider, {
  usePopupArticlesContext,
} from "../../context/PopupArticlesContext";
import useTogglePopupStore from "../../store/useTogglePopupStore";
import useAddArticleStore from "../../store/useAddArticleStore";

// Objet qui stocke les valeurs hexadecimale prédefinie de couleurs
export const colorRef = {
  white: "#fff",
  black: "#000",
  gray: "#484747",
  beige: "#E1D2B8",
  brown: "#4B3029",
  red: "#940F23",
  pink: "#F547CA",
  blue: "#0A0BC5",
  green: "#0A8F49",
  purple: "#2E0755",
  yellow: "#E8F00F",
  orange: "#EF860F",
  alt: "#000"
};

export const allSizes = [
  {
    className: "size1",
    children: "W24/32"
  },
  {
    className: "size2",
    children: "W26/34"
  },
  {
    className: "size3",
    children: "W29/35"
  },
  {
    className: "size4",
    children: "W32/36"
  },
  {
    className: "size5",
    children: "W33/38"
  }
]


function Infos() {
  const elements = useRef({});

  const setRef = (key) => (el) => {
    if (el) elements.current[key] = el;
  };

  // Récupèration de l'image de présentation
  const { mainImageRoot } = useImages();

  // Futur dentifiant de l'état du carousel
  const [showModal, setShowModal] = useState(false);

  // Futur etat de l'une des image cliqué
  const [clickedImgId, setClickedImgId] = useState(null);

  const ModalCarousel = lazy(() => import("./Carousel/ModalCarousel"));

  // Gestion du scroll en fonction du modal
  useEffect(() => {
    if (!showModal && document.body.classList.contains("oY")) {
      document.body.classList.remove("oY");
    }
  }, [showModal]);

  const MainImage = () => (
    <>
      <div className="pp-div-mi">
        {/*** IMAGE PRINCIPALE ***/}
        <img
          className="pp-main-image pp-img-n1"
          src={mainImageRoot}
          onClick={(e) => getClickedImgId(e)}
          alt="pp-img-n1"
        />
      </div>
    </>
  );

  const ArticleDescription = () => (
    <p className="pp-description">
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
    </p>
  );

  // Etat gestionnaire du toggle sur les différents ségments "détails article"
  const [detailToggles, setDetailToggles] = useState({
    infosToggle: false,
    creditsToggle: false,
    shippingReturnToggle: false,
  });

  const ArticleDetail = ({ className, typeToggle, title, children }) => (
    <div className={className}>
      <div
        className="pp-d-ii"
        onClick={() =>
          setDetailToggles((obj) => ({
            ...obj,
            [typeToggle]: !obj[typeToggle],
          }))
        }
      >
        <h3>{title}</h3>
        <img
          src={caret}
          style={{
            transform: detailToggles[typeToggle] && "scaleY(-1)",
          }}
          alt="detail-chevron"
        />
      </div>

      <div
        style={{
          display: detailToggles[typeToggle] ? "block" : "none",
        }}
      >
        {children}
      </div>
    </div>
  );

  // Etats gestionnaire select de l'article
  const [articleQuantity, setArticleQuantity] = useState(1);
  const [selectToggle, setSelectToggle] = useState(false);

  const handleSelectClick = (e) => {
    setArticleQuantity(e.target.textContent);
    setSelectToggle(false);
  };  

  // Etat gestionnaire des boutons size
  const [sizeClicked, setSizeClicked] = useState({
    className: null,
    isActive: false,
  });

  // Fonction gérant le click sur size
  const handleSizeClick = (e) => {
    // Si sizeClicked.className est null ou si ce n'est pas la className de l'element courant
    if (
      !sizeClicked.className ||
      sizeClicked.className !== e.currentTarget.className
    ) {
      setSizeClicked({
        ...sizeClicked,
        className: e.currentTarget.className,
        isActive: true,
      });
    } else {
      if (sizeClicked.isActive) {
        setSizeClicked({ ...sizeClicked, className: null, isActive: false });
      } else {
        setSizeClicked({ ...sizeClicked, isActive: true });
      }
    }
  };

  // Les boutons size
  const SizeBtn = ({ className, children }) => {
    const condition =
      className === sizeClicked.className && sizeClicked.isActive;

    return (
      <>
        <div
          className={className}
          style={{
            color: condition && "#fff",
            backgroundColor: condition && "#000000",
            border: condition && "0.1rem solid #fff",
          }}
          onClick={handleSizeClick}
        >
          <p className={className} style={{ color: condition && "#fff" }}>
            {children}
          </p>
        </div>
      </>
    );
  };

  const ButtonAddArticle = ({ className, type }) => (
    <button
      className={className}
      ref={setRef({ className })}
      onClick={(e) => handleAddArticleBtn(type, e)}
    ></button>
  );


  // Block d'infos principal de l'article (color doit respecter les props de l'objet colorRef)
  const BlockArticle = ({brand, title, price, color, quantity}) => (
    <div className="pp-p_infos">
      {/*** ROOT ***/}
      <div className="pp-racine">
        <a href="#">
          <span>VETEMENTS</span>
        </a>
        <a href="#">
          <span>JEANS</span>
        </a>
      </div>

      {/*** MARQUES, TITRE ET PRIX ***/}
      <div className="pp-mip">
        <a ref={setRef("product-brand")} href="#">
          {brand}
        </a>
        <p ref={setRef("product-title")}>{title}</p>
        <p ref={setRef("product-price")}>{price}</p>
      </div>

      <div className="pp-c_s">
        {/*** COULEUR ***/}
        <div className="pp-color">
          <div
            className="pp-c"
            style={{ backgroundColor: colorRef[color] }}
          >
            {color === "alt" ? "ALT" : null}
          </div>
          <p ref={setRef("product-color")}>{color.toUpperCase()}</p>
        </div>

        {/*** SELECTEUR ***/}
        <div className="pp-i-selector">
          <div className="select-product" ref={setRef("select-product")}>
            <div
              className="select-product_current"
              onClick={() => setSelectToggle((toggle) => !toggle)}
            >
              <p ref={setRef("select-product-value")}>{articleQuantity}</p>
              <img
                ref={setRef("select-product_dropdown")}
                className="select-product_dropdown"
                src={dropdownIcon}
                style={{ transform: selectToggle && "scaleY(-1)" }}
              />
            </div>
            <div
              ref={setRef("select-product_options")}
              className="select-product_options"
              style={{ display: selectToggle ? "block" : "none" }}
            >
              <div onClick={handleSelectClick}>1</div>
              <div onClick={handleSelectClick}>2</div>
              <div onClick={handleSelectClick}>3</div>
              <div onClick={handleSelectClick}>4</div>
              <div onClick={handleSelectClick}>5</div>
            </div>
          </div>
        </div>
      </div>

      {/*** TAILLES ***/}
      <div className="pp-size" ref={setRef("pp-size")}>
        {allSizes.map(size => (
          <SizeBtn key={size.className} className={size.className} children={size.children}/>
        ))}        
      </div>

      <div className="pp-i-buttons">
        {/*** BOUTON WISHLIST ***/}
        <ButtonAddArticle className="btn-wishlist trigger-popup" type="wishlist" />

        {/*** BOUTON PANIER ***/}
        <ButtonAddArticle className="btn-card trigger-popup" type="card" />
      </div>
    </div>
  );

  // Etats gestionnaire de l'affichage du popup
  const { isPopupOpen, popupType, openPopup, closePopup } =
    useTogglePopupStore();
  const { wishlistArticles, setWishlistArticles, updateWishlistArticles } = useAddArticleStore();
  const [articleId, setArticleId] = useState(crypto.randomUUID())
  
  useEffect(() => console.log(articleId), [articleId])
  useEffect(() => console.log(wishlistArticles), [wishlistArticles])

  // Fonction gérant l'ajout d'un article à l'onglet wishlist du popup
  const handleAddArticleBtn = (type, btnElement) => {

    const allSizesBtn = Array.from(elements.current["pp-size"].children);
    const sizeValue = allSizesBtn.find(
      (element) => element.className === sizeClicked.className
    );

    console.log(sizeValue)

    const articleDatas = {
      id: articleId,
      img: mainImageRoot,
      brand: elements.current["product-brand"].textContent,
      title: elements.current["product-title"].textContent,
      price: elements.current["product-price"].textContent,
      color: elements.current["product-color"].textContent,
      quantity: elements.current["select-product-value"].textContent,
      size: sizeValue && sizeValue.className ? sizeValue.textContent : null
    };

    
    if(wishlistArticles.length === 0) {
      setWishlistArticles(articleDatas)
    }
    if(wishlistArticles.length > 0) {
      const isArtInWishlist = wishlistArticles.some(art => art.id === articleId);
      const isArtSizeSame = wishlistArticles.some(art => art.size === sizeValue?.textContent)

      isArtInWishlist && !isArtSizeSame
      ? updateWishlistArticles(articleId, {size: sizeValue?.textContent})
      : setWishlistArticles(articleDatas)
    }

    if (!isPopupOpen || isPopupOpen && popupType !== type) {
      console.log("infos");
      openPopup(type, btnElement.currentTarget);

      // // Le temps du fade-away
      // setTimeout(() => closePopup(), 5000);
    }

    setSizeClicked({...sizeClicked, className: null, isActive: false})
  }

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
        <MainImage />

        {/*** SEGMENT DETAILS ET DESCRIPTION ***/}
        <div className="pp-dd">
          {/*** DESCRIPTION ***/}
          <ArticleDescription />

          {/*** DETAILS ***/}
          <div className="pp-details">
            <ArticleDetail
              className="pp-d1-product"
              typeToggle="infosToggle"
              title="* Informations produit"
            >
              <p>
                - Matière: 100% cupro
                <br />
                - Construit avec 4 poches
                <br />
                - Se porte comme un baggy
                <br />- Fabriqué en Italy
              </p>
            </ArticleDetail>

            {/*** CREDITS ***/}
            <ArticleDetail
              className="pp-d2-credits"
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
              typeToggle="shippingReturnToggle"
              title="* Retours et livraisons"
            >
              <h4>Expédition de votre colis</h4>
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

              <h4>Echanges et Remboursements</h4>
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
            </ArticleDetail>
          </div>
        </div>

        {/*** SEGMENT INFOS ***/}
        {/* La prop color doit respecter les propriétés de l'objet colorRef!! */}
        <BlockArticle brand="EYTYS" title="TITAN TROUSERS" price="320" color="black"/>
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
