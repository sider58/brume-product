import crossModal from '../../../assets/icones/icons8-effacer-grey.svg';
import imgPreviousArrowIcon from '../../../assets/icones/FOREGROUND-PREVIOUS-SIDE.svg';
import imgFollowingArrowIcon from '../../../assets/icones/FOREGROUND-FOLLOWING-SIDE.svg';
import carouselArrowIcon from '../../../assets/icones/top-arrow.svg';
import "../../../styles/ModalCarousel.css"
import { useEffect, useRef } from "react";
import useImages from "../useImages";
import useCarousel from "./functions/useCarousel";
import ShowModal from "./functions/ShowModal";
import handleModalCarousel from "./functions/handleModalCarousel"
import handleCenterImgArrowClick from "./functions/handleCenterImgArrowClick";
import handleModalCarouselImgClick from "./functions/handleModalCarouselImgClick";


function ModalCarousel({clickedImgId, closeModal}) {

    const elements = useRef({});

    const setRef = (key) => (el) => {
        if (el) elements.current[key] = el;
    };

    const {mainImageRoot, carouselImgRoot} = useImages();
    const allImagesRoot = carouselImgRoot
    allImagesRoot.unshift(mainImageRoot)

    ShowModal(elements, clickedImgId, closeModal)

    const {PreviousSlide, FollowingSlide, SliderEndEffects} = useCarousel(elements.current, 'pp-modal-carousel', 'pp-slider-modal', 'pp-slide-modal')


    /***** MISE EN PLACE DU CAROUSEL *****/

    useEffect(() => {

        const sliderModalCarousel = elements.current['pp-slider-modal']

        const previousArrow = elements.current['pp-div-modal-carousel_t-arrow'];
        const followingArrow = elements.current['pp-div-modal-carousel_b-arrow'];

        // Gestion de l'axe du carousel et du click sur une de ses flèches
        handleModalCarousel(previousArrow, followingArrow, PreviousSlide, FollowingSlide, closeModal);
        window.addEventListener('resize', () => handleModalCarousel(previousArrow, followingArrow, PreviousSlide, FollowingSlide, closeModal));

        // Ecouteur d'évènement sur le slider à la fin de transition
        sliderModalCarousel.addEventListener('transitionend', () => SliderEndEffects());

        // Nettoyage
        return () => {

            window.removeEventListener('resize', () => handleModalCarousel(previousArrow, followingArrow, PreviousSlide, FollowingSlide, closeModal));
            sliderModalCarousel.removeEventListener('transitionend', () => SliderEndEffects());
        }
    }, [])
    


    /***** GESTION DU CLICK SUR UNE DES IMAGES (NON AFFICHE) DU CAROUSEL *****/

    useEffect(() => {

        const sliderModalCarousel = elements.current['pp-slider-modal']
        const modalCarouselImg = sliderModalCarousel.querySelectorAll('img');
        const divCenterImg = elements.current['pp-div_center-img']
        const centerImgCount = elements.current['pp-center-img-count'];

        handleModalCarouselImgClick(sliderModalCarousel, modalCarouselImg, divCenterImg, centerImgCount)
    }, [])



    /***** AU CLICK, SELON LA FLECHE CLICKE, AFFICHAGE DE L'IMAGE PRECEDENTE OU SUIVANTE *****/

    useEffect(() => {

        // On récupère nos flèches précèdentes et suivantes
        const previousCenterImgArrow = elements.current['pp-center-img_l-arrow'];
        const followingCenterImgArrow = elements.current['pp-center-img_r-arrow']; 

        // Dépendances à la méthode de gestion du click sur une des flèches
        const divCenterImg = elements.current['pp-div_center-img']
        const centerImgCount = elements.current['pp-center-img-count'];
        const sliderModalCarousel = elements.current['pp-slider-modal'];
        const modalCarouselDivImg = sliderModalCarousel.querySelectorAll('.pp-modal-carousel-div-img');
    
        // Gestion du click sur la fleche precedente
        previousCenterImgArrow.addEventListener('click', () => {
            handleCenterImgArrowClick(divCenterImg, "previous", centerImgCount, modalCarouselDivImg, sliderModalCarousel)
        })

        // Gestion du click sur la flèche suivante
        followingCenterImgArrow.addEventListener('click', () => {
            handleCenterImgArrowClick(divCenterImg, "following", centerImgCount, modalCarouselDivImg, sliderModalCarousel)
        })   
        
        // Nettoyage
        return () => {
            previousCenterImgArrow.removeEventListener('click', () => {
                handleCenterImgArrowClick(divCenterImg, "previous", centerImgCount, modalCarouselDivImg, sliderModalCarousel)
            })
    
            followingCenterImgArrow.removeEventListener('click', () => {
                handleCenterImgArrowClick(divCenterImg, "following", centerImgCount, modalCarouselDivImg, sliderModalCarousel)
            }) 
        }
    }, [])
    return (
        <>

        {/*** CROIX- CLOTURE MODAL ***/}
        <img className="cross-modal" src={crossModal} onClick={closeModal} alt="close-button-blur"/>


        {/*** CONTENANT CAROUSEL ***/}
        <div ref={setRef('pp-container_modal-carousel')} className="pp-container_modal-carousel">
        
            {/*** CAROUSEL ***/}
            <div ref={setRef('pp-modal-carousel')} className="pp-modal-carousel">

                {/*** FLECHES CAROUSEL ***/}
                <div ref={setRef('pp-div-modal-carousel_t-arrow')} className="pp-div-modal-carousel_t-arrow">
                    <img className="pp-modal-carousel_t-arrow" src={carouselArrowIcon}/>
                </div>
                <div ref={setRef('pp-div-modal-carousel_b-arrow')} className="pp-div-modal-carousel_b-arrow">
                    <img className="pp-modal-carousel_b-arrow" src={carouselArrowIcon}/>
                </div>
                
                
                {/*** SLIDER ET SES IMAGES ***/}
                <div className="pp-slider-modal" ref={setRef('pp-slider-modal')}>
                    {allImagesRoot.map((image, index) => (
                        <div className="pp-modal-carousel-div-img" key={index}>
                            {typeof image === "string" ? (
                                <img className="pp-img-n1" src={image} alt="pp-img-n1" />
                            ) : (
                                <img className={"pp-img-n" + (image.id + 1)} src={image.src} alt={"pp-img-n" + (image.id + 1)} />
                            )}
                        </div>
                    ))}
                </div>
            </div>    
        </div>


        {/*** CONTENANT IMAGE CENTREE ***/}
        <div className="pp-big_center-img" ref={setRef('pp-big_center-img')}>
            <div className="pp-pre-div_center-img">
                
                {/*** IMAGE AU CENTRE ***/}
                <div ref={setRef('pp-div_center-img')} className="pp-div_center-img">
                {allImagesRoot.map((image, index) => (
                    typeof image == "string" ? (
                        <img className={"pp-img-n" + (index + 1)} src={image} key={index} />
                    ) : (
                        <img className={"pp-img-n" + (index + 1)} src={image.src} key={index} />
                    )
                ))}
                </div>

    
                {/*** FLECHES SUR IMAGE CENTREE ***/}
                    <img ref={setRef('pp-center-img_l-arrow')} className="pp-center-img_l-arrow" src={imgPreviousArrowIcon}/>
                    <img ref={setRef('pp-center-img_r-arrow')} className="pp-center-img_r-arrow" src={imgFollowingArrowIcon}/>


                {/*** COMPTEUR SUR IMAGE CENTREE***/}
                <p ref={setRef('pp-center-img-count')} className="pp-center-img-count"></p>
            </div>


            {/*** OVERLAY ***/}
            <div className="pp-overlay" onClick={closeModal}></div>
        </div>
        </>
    )
}

export default ModalCarousel