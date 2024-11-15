import "../../styles/Infos.css"
import caret from '../../assets/icones/details-pyratri.svg'
import useImages from './useImages';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import ModalCarousel from './Carousel/ModalCarousel';

function Infos() {

    // Récupèration de l'image de présentation
    const {mainImageRoot} = useImages()

    // Futur dentifiant de l'état du carousel
    const [setShowModal, showModal] = useState(false)

    // Futur classe de l'une des image cliqué
    const [clickedImgId, setClickedImgId] = useState(null)

    const getClickedImgId = (e) => {
        showModal(true)
        setClickedImgId(e.target.className)
    }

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
                    With amplified proportions, the baggy 5-pocket jeans ’Titan’
                    comes in a wool version with a knitted bouclé look.
                    <br />
                    The soft and drapey fit is enhanced with over-dimensioned pockets.
                    <br />
                    Sagal is 174 / 5’8.5” and is wearing W26/34.
                    <br />
                    Anis is 191 / 6’3” and is wearing W30/34.
                    <br />
                    With amplified proportions, the baggy 5-pocket jeans ’Titan’
                    comes in a wool version with a knitted bouclé look.
                    <br />
                </p>

                {/*** DETAILS ***/}
                <div className="pp-details">
                    <div className="pp-d1-product">
                        <div className="pp-d-ii">
                            <h3>* Informations produit</h3>
                            <img src={caret} alt="detail-chevron" />
                        </div>

                        <div>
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
                        <div className="pp-d-ii">
                            <h3>* Crédits</h3>
                            <img src={caret} alt="detail-chevron" />
                        </div>

                        <div>
                            <p>
                                Tee : Eytys - Ferris T-shirt
                                <br />
                                Sneakers : Eytys - 404 error not found
                            </p>
                        </div>
                    </div>

                    {/*** RETOURS ET LIVRAISONS ***/}
                    <div className="pp-d3-rl">
                        <div className="pp-d-ii">
                            <h3>* Retours et livraisons</h3>
                            <img src={caret} alt="detail-chevron" />
                        </div>

                        <div>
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
                    <a href="#"><span>ACCESSOIRES</span></a>
                    <a href="#"><span>COUVRE-CHEFS</span></a>
                </div>

                {/*** MARQUES, TITRE ET PRIX ***/}
                <div className="pp-mip">
                    <a href="#">EYTYS</a>
                    <p>TITAN TROUSERS</p>
                    <p>€320</p>
                </div>

                <div className="pp-c_s">
                    
                    {/*** COULEUR ***/}
                    <div className="pp-color">
                        <div className="pp-c"></div>
                        <p>NOIR</p>
                    </div>

                    {/*** SELECTEUR ***/}
                    <div className="pp-i-selector">
                        <select name="product" id="select-product">
                            <option>1</option>
                            <option>2</option>
                            <option>3</option>
                            <option>4</option>
                            <option>5</option>
                        </select>
                    </div>
                </div>

                {/*** TAILLES ***/}
                <div className="pp-tailles">
                    <div><p>XS</p></div>
                    <div><p>S</p></div>
                    <div><p>M</p></div>
                    <div><p>L</p></div>
                    <div><p>XL</p></div>
                </div>

                <div className="pp-i-buttons">
                    {/*** BOUTON WISHLIST ***/}
                    <div className="pp-wishlist">
                        <button></button>
                    </div>

                    {/*** BOUTON PANIER ***/}
                    <div className="pp-panier">
                        <button>AJOUTER AU PANIER</button>
                    </div>
                </div>
            </div>
        </div>

        {setShowModal &&
            /***** Création du modal : Carousel + Image centrée (conditionné par showModal) *****/
            createPortal(<ModalCarousel clickedImgId={clickedImgId} closeModal={() => showModal(false)} />, document.querySelector('.container-modal'))
        }
        </>
    );
}

export default Infos;
