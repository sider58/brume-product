import "../../styles/Infos.css"
import '../../styles/popupUserArticles.css';
import caret from '../../assets/icones/details-pyratri.svg'
import dropdownIcon from '../../assets/icones/angle-arrow-down.png'
import useImages from './useImages';
import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import PopupUserArticles from './PopupUserArticles';
import getColorHex from "./getColorHex";
import { createPortal } from 'react-dom';
import AddArticleToWishlist from './addArticleToWishlist'
import AddArticleToCard from './AddArticleToCard'
import { switchToCardTab } from "./popupMethods";
import { articleIdExtensionSize } from "./popupMethods";

function Infos() {

    const elements = useRef({})

    const setRef = (key) => (el) => {
        if(el) elements.current[key] = el
    }

    // const [elementsToExport, setElementsToExport] = useState(false)
    const elementsExpRef = useRef({})

    useEffect(() => {
        if(elements.current) {
            elementsExpRef.current = {
                articleBrand: elements.current['product-brand'],
                articleTitle: elements.current['product-title'],
                articlePrice: elements.current['product-price'],
                articleColor: elements.current['product-color'],
                articleSelectedQuantity: elements.current['select-product-value'],
                sizeButtons: elements.current['pp-tailles'],
                wishlistButton: elements.current['btn-wishlist'],
                cardButton: elements.current['btn-panier'],
            }
            // setElementsToExport(theseElements)
            console.log(elementsExpRef)
        }
    }, [elements])

    useEffect(() => console.log(elementsExpRef), [elementsExpRef])

    // Récupèration de l'image de présentation
    const {mainImageRoot} = useImages()

    // Futur dentifiant de l'état du carousel
    const [showModal, setShowModal] = useState(false)

    // Futur classe de l'une des image cliqué
    const [clickedImgId, setClickedImgId] = useState(null)

    const ModalCarousel = lazy(() => import('./Carousel/ModalCarousel'));

    const getClickedImgId = (e) => {
        setShowModal(true)
        setClickedImgId(e.target.className)
    }

    const [btnPanierClicked, setBtnPanierClicked] = useState(null)

    const handleBtnPanier = (e) => {
        // btnPanier.current = e;
        console.log("click")
        setBtnPanierClicked(e.target)
    }
 
    useEffect(() => {
        if (!showModal && document.body.classList.contains("oY")) {
            document.body.classList.remove("oY");
        }
    }, [showModal]);

    useEffect(() => {

        const detailTitle1 = elements.current['detail-infos'];
        const detailChevron1 = elements.current['detail-infos-chevron'];
        const detailContent1 = elements.current['detail-infos-content']
    
        const detailTitle2 = elements.current['detail-credit'];
        const detailChevron2 = elements.current['detail-credit-chevron'];
        const detailContent2 = elements.current['detail-credit-content']
        
        const detailTitle3 = elements.current['detail-rl'];
        const detailChevron3 = elements.current['detail-rl-chevron'];
        const detailContent3 = elements.current['detail-rl-content']
    
        detailTitle1.addEventListener('click', () => {
            detailChevron1.classList.toggle("pp-d-ir")
            detailContent1.classList.toggle("pp-d-content")
        })
    
        detailTitle2.addEventListener('click', () => {
            detailChevron2.classList.toggle("pp-d-ir")
            detailContent2.classList.toggle("pp-d-content")
        })
    
        detailTitle3.addEventListener('click', () => {
            detailChevron3.classList.toggle("pp-d-ir")
            detailContent3.classList.toggle("pp-d-content")
        })
    }, [elements])


    const handleSelectClick = () => {
        const optionsContainer = elements.current['select-product_options']
        const selectIcon = elements.current['select-product_dropdown']

        selectIcon.classList.toggle("select-dropdown-reverse")
        optionsContainer.classList.toggle("show-options");

        const options = Array.from(optionsContainer.querySelectorAll('div'))    
        const currentValue = elements.current['select-product-value']
        
        options.forEach(div => {
            div.addEventListener('click', () => {
                currentValue.innerHTML = div.innerHTML
                
                console.log(selectIcon, optionsContainer)
                selectIcon.classList.remove("select-dropdown-reverse")
                optionsContainer.classList.remove("show-options");            
            })
        })
    }
    
    useEffect(() => {
        const sizeButtons = Array.from(elements.current['pp-tailles'].children);
    
        // Fonction qui va gérer le click sur les tailles
        function handleSizeClick(event) {
            const clickedSize = event.target.closest("div");
    
            // Retire la demande de saisie d'une taille
            sizeButtons.forEach(size => size.classList.remove("ux-warning"));
    
            // Vérifie si une taille a été selectionné
            const hasSizeAdded = sizeButtons.some(size => size.classList.contains("size-added"));
    
            if (!hasSizeAdded) {
                clickedSize.classList.add("size-added");
                clickedSize.firstElementChild.classList.add("size-added");
            } else {
                if (clickedSize.classList.contains("size-added")) {
                    clickedSize.classList.remove("size-added");
                    clickedSize.firstElementChild.classList.remove("size-added");
                } else {
                    // Trouve l'élément precedemment clické (pas la cible courante)
                    const prevSelected = sizeButtons.find(size => size.classList.contains("size-added"));
                    if (prevSelected) {
                        prevSelected.classList.remove("size-added");
                        prevSelected.firstElementChild.classList.remove("size-added");
                    }
    
                    clickedSize.classList.add("size-added");
                    clickedSize.firstElementChild.classList.add("size-added");
                }
            }
        }
    
        sizeButtons.forEach(size => size.addEventListener('click', handleSizeClick));
    
        // Nettoyage
        return () => sizeButtons.forEach(size => size.removeEventListener('click', handleSizeClick));
    }, []);
    

    useEffect(() => {
        /// ?????????????
        function adjustTextSizeToFit() {
            const sizeText = elements.current['pp-tailles'].querySelectorAll('p')
          
            sizeText.forEach((text) => {
              const parent = text.parentElement;
              const parentWidth = parent.offsetWidth;
              const parentHeight = parent.offsetHeight;
          
              let fontSize = parseFloat(window.getComputedStyle(text).fontSize);

            //   console.log(text.scrollWidth, parentWidth, text.scrollHeight, parentHeight)
          
              while (text.scrollWidth > parentWidth || text.scrollHeight > parentHeight) {
                fontSize -= 1; // Diminue la taille de la police
                text.style.fontSize = `${fontSize}px`;
          
                // Évite une boucle infinie si le texte devient trop petit
                if (fontSize <= 10) break; // Définit une limite minimale de font-size
              }
            });
          }
          
          // Appelle la fonction sur le chargement et au redimensionnement de la fenêtre
          window.addEventListener('load', adjustTextSizeToFit);
          window.addEventListener('resize', adjustTextSizeToFit);
    }, [])

    return (
        <>
        
            {/*** SEGMENT IMAGE PRINCIPALE ***/}
            <div className="part1">
                <div className="pp-div-mi">

                    {/*** IMAGE PRINCIPALE ***/}
                    <img className="pp-main-image pp-img-n1" src={mainImageRoot} onClick={e => getClickedImgId(e)} alt="pp-img-n1" />
                </div>

                {/*** SEGMENT DETAILS ET DESCRIPTION ***/}
                <div className="pp-dd">


                    {/*** DESCRIPTION ***/}
                    <p className="pp-description">
                        Avec des proportions amplifiées, le jean baggy à 5 poches 'Titan' se décline dans une version en laine au look tricoté bouclé.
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

                    {/*** DETAILS ***/}
                    <div className="pp-details">
                        <div className="pp-d1-product">
                            <div ref={setRef('detail-infos')} className="pp-d-ii">
                                <h3>* Informations produit</h3>
                                <img ref={setRef('detail-infos-chevron')} src={caret} alt="detail-chevron" />
                            </div>

                            <div ref={setRef('detail-infos-content')}>
                                <p>
                                    - Matière: 100% cupro
                                    <br />
                                    - Construit avec 4 poches
                                    <br />
                                    - Se porte comme un baggy
                                    <br />
                                    - Fabriqué en Italy
                                </p>
                            </div>
                        </div>

                        {/*** CREDITS ***/}
                        <div className="pp-d2-credits">
                            <div ref={setRef('detail-credit')} className="pp-d-ii">
                                <h3>* Crédits</h3>
                                <img ref={setRef('detail-credit-chevron')} src={caret} alt="detail-chevron" />
                            </div>

                            <div ref={setRef('detail-credit-content')}>
                                <p>
                                    Tee : Eytys - Ferris T-shirt
                                    <br />
                                    Sneakers : Eytys - 404 error not found
                                </p>
                            </div>
                        </div>

                        {/*** RETOURS ET LIVRAISONS ***/}
                        <div className="pp-d3-rl">
                            <div ref={setRef('detail-rl')} className="pp-d-ii">
                                <h3>* Retours et livraisons</h3>
                                <img ref={setRef('detail-rl-chevron')} src={caret} alt="detail-chevron" />
                            </div>

                            <div ref={setRef('detail-rl-content')}>
                                <h4>Expédition de votre colis</h4>
                                <p>
                                    Les colis sont généralement expédiés dans un délai de 2 jours après réception du paiement.
                                    Ils sont expédiés via Colissimo en France et via La Poste à l'international avec un numéro
                                    de suivi et remis sans signature. Veuillez nous contacter avant de choisir ce mode de
                                    livraison, car il induit des frais supplémentaires. Quel que soit le mode de livraison choisi,
                                    nous vous envoyons un lien pour suivre votre colis en ligne.
                                    <span>
                                        Les frais d'expédition incluent les frais de préparation et d'emballage ainsi que les frais de
                                        port. Les frais de préparation sont fixes, tandis que les frais de transport varient selon le
                                        poids total du colis. Nous vous recommandons de regrouper tous vos articles dans une seule
                                        commande. Nous ne pouvons regrouper deux commandes placées séparément et des frais
                                        d'expédition s'appliquent à chacune d'entre elles. Votre colis est expédié à vos propres
                                        risques, mais une attention particulière est portée aux objets fragiles.
                                    </span>
                                </p>
                                <h4>Echanges et Remboursements</h4>
                                <p>
                                    Vous aimeriez retourner un article qui ne vous plaît plus ? Nous comprenons que, parfois, il
                                    arrive qu'un produit ne fonctionne tout simplement pas pour vous et que vous souhaitiez
                                    récupérer votre argent.
                                    <span>
                                        Si vous revenez dans les 365 jours suivant leur réception, nous vous rembourserons le montant
                                        total de vos produits selon le mode de paiement initial. Nous nous efforçons de vous
                                        rembourser dans les 14 jours suivant la réception du retour. Après cela? Nous ne pouvons
                                        pas accepter les retours de biens non désirés après l'expiration du délai imparti pour les
                                        retours. Si vous essayez de faire un retour plus tard, nous risquons de vous retourner le colis
                                        et vous demander de couvrir les frais de livraison.
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/*** SEGMENT INFOS ***/}
                <div className="pp-p_infos">

                    {/*** ROOT ***/}
                    <div className="pp-racine">
                        <a href="#"><span>VETEMENTS</span></a>
                        <a href="#"><span>JEANS</span></a>
                    </div>

                    {/*** MARQUES, TITRE ET PRIX ***/}
                    <div className="pp-mip">
                        <a ref={setRef('product-brand')} href="#">EYTYS</a>
                        <p ref={setRef('product-title')}>TITAN TROUSERS</p>
                        <p ref={setRef('product-price')}>320</p>
                    </div>

                    <div className="pp-c_s">
                        
                        {/*** COULEUR ***/}
                        <div className="pp-color">
                            <div className="pp-c" style={{backgroundColor: getColorHex("NOIR")}}></div>
                            <p ref={setRef('product-color')}>NOIR</p>
                        </div>

                        {/*** SELECTEUR ***/}
                        <div className="pp-i-selector">
                            <div className="select-product" ref={setRef('select-product')}>
                                <div className="select-product_current" onClick={handleSelectClick}>
                                    <p ref={setRef('select-product-value')}>1</p>
                                    <img ref={setRef('select-product_dropdown')} className="select-product_dropdown" src={dropdownIcon}/>
                                </div>
                                <div ref={setRef('select-product_options')} className="select-product_options">
                                    <div>1</div>
                                    <div>2</div>
                                    <div>3</div>
                                    <div>4</div>
                                    <div>5</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/*** TAILLES ***/}
                    <div ref={setRef('pp-tailles')} className="pp-tailles">
                        <div><p>W24/32</p></div>
                        <div><p>W26/34</p></div>
                        <div><p>W29/35</p></div>
                        <div><p>W32/36</p></div>
                        <div><p>W33/38</p></div>
                    </div>

                    <div className="pp-i-buttons">
                        {/*** BOUTON WISHLIST ***/}
                        <div className="div-btn-wishlist">
                            <button ref={setRef('btn-wishlist')}></button>
                        </div>

                        {/*** BOUTON PANIER ***/}
                        <div className="div-btn-panier">
                            <button ref={setRef('btn-panier')} onClick={(e) => handleBtnPanier(e)}></button>
                        </div>
                    </div>
                </div>
            </div>

            {showModal &&
            /***** Création du modal : Carousel + Image centrée (conditionné par showModal) *****/
                <Suspense fallback={<img ref={setRef('suspense-carousel-loading')} className="suspense-carousel-loading" src={loadingImg} alt="suspense-loading-img" />}>
                    {createPortal(<ModalCarousel clickedImgId={clickedImgId} closeModal={() => setShowModal(false)} />, document.querySelector('.container-modal'))}
                </Suspense>
            }
            
            {btnPanierClicked && elementsExpRef.current && <AddArticleToCard target={btnPanierClicked} img={mainImageRoot} elements={elementsExpRef} switchTab={switchToCardTab} id={articleIdExtensionSize} />}
            {/* {elementsExpRef.current && <PopupUserArticles infosElements={elementsExpRef.current}/>} */}
        </>
    );
}

export default Infos;
