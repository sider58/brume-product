import crossModal from '../../../../assets/icones/icons8-effacer-grey.svg';
import imgPreviousArrowIcon from '../../../../assets/icones/FOREGROUND-PREVIOUS-SIDE.svg';
import imgNextArrowIcon from '../../../../assets/icones/FOREGROUND-FOLLOWING-SIDE.svg';
import carouselArrowIcon from '../../../../assets/icones/top-arrow.svg';
import "../../../../styles/ModalCarousel.css"
import { useState, useRef } from "react";
import { CarouselImage, CreateSlide, FullImg } from '../components/CarouselComponents';
import useHandleImagesOnResize from '../functions/useHandleImagesOnResize';
import { useInfiniteSlider } from '../hooks/useInfiniteSlider';
import { useFixModalFullImg, useModalSlideStructure } from '../hooks/useModalCarouselEffects';
import { useLockBodyScroll } from '../../../../shared/tools';
import { MODAL_IMAGES } from '../../../../data/images';

// Classes CSS des slides et images de ce carousel
const SLIDE_CLASSNAMES = { slide: "art-slide-modal", image: "art-modal-carousel-div-img" };

// Position d'une image dans MODAL_IMAGES à partir de sa clé (data-key)
const findImgIndex = (key) => MODAL_IMAGES.findIndex((img) => img[key]);

// Composant ModalCarousel : affiche une image en grand dans une modale
// Props : clickedImgMainCarousel (élément image cliqué), onClose (fermeture)
function ModalCarousel({ clickedImgMainCarousel, onClose }) {
    // Cache la scrollbar tant que le modal est monté (retirée automatiquement au démontage)
    useLockBodyScroll();

    // Conditions applicable au resizing (et mounting)
    const {
        conditionWithoutSlide,
        isComputer,
        isTablet,
        conditionSlidesModal3,
        isModalCarousel4Img,
    } = useHandleImagesOnResize(MODAL_IMAGES)

    // Le container de l'image centré ("FullImg")
    const [modalCenterImgWidth, setModalCenterImgWidth] = useState(0)
    // Depuis cette ref, on va récupérer la width du modal carousel
    const modalCarouselContainerRef = useRef(null);

    // Ici on vient ré-axer "FullImg" au coeur de l'overlay (visible)
    useFixModalFullImg(isComputer, modalCarouselContainerRef, setModalCenterImgWidth);

    // Slider infini : vertical sur ordinateur, horizontal sur tablette
    const {
        slidesData,
        setSlidesData,
        direction,
        setDirection,
        isTransition,
        transform,
        goPrev,
        goNext,
        onTransitionEnd
    } = useInfiniteSlider(isComputer ? "Y" : "X");

    // L'id de l'image courante (affichée au centre, floutée dans le carousel),
    // initialisé avec l'image cliquée dans le carousel principal
    const [currentImgId, setCurrentImgId] = useState(() => clickedImgMainCarousel?.getAttribute("data-key") ?? null)
    // Compteur affiché sur l'image centrée et indice pour identifier l'image courante
    const [count, setCount] = useState(() => findImgIndex(clickedImgMainCarousel?.getAttribute("data-key")))

    // Nombre d'images par slide selon l'écran (null : pas de slides)
    const imagesPerSlide = conditionSlidesModal3 ? 3 : isModalCarousel4Img ? 4 : null;

    // Structure du slider, reconstruite autour de l'image courante
    useModalSlideStructure(currentImgId, direction, imagesPerSlide, MODAL_IMAGES, setSlidesData);

    // Clic sur une image du carousel du modal : elle passe au centre
    const handleModalImgClick = (img) => {
        const key = img.getAttribute("data-key");
        setCurrentImgId(key);
        setCount(findImgIndex(key));
    };

    // Flèches de l'image centrée : image précédente (step = -1) ou suivante (step = 1).
    // Le carousel se ré-ajuste dans le même sens (direction 1 = arrière, -1 = avant).
    const showSiblingImage = (step) => {
        const lastIndex = MODAL_IMAGES.length - 1;
        const newCount = step === -1
            ? (count > 0 ? count - 1 : lastIndex)
            : (count < lastIndex ? count + 1 : 0);

        setDirection(step === -1 ? 1 : -1);
        setCount(newCount);
        setCurrentImgId(Object.keys(MODAL_IMAGES[newCount])[0]);
    };

    return (
        <>
            {/*** CROIX- CLOTURE MODAL ***/}
            <img className="cross-modal" src={crossModal} onClick={onClose} alt="close-button-blur"/>

            {/*** CONTENANT CAROUSEL ***/}
            <div ref={modalCarouselContainerRef} className="art-container_modal-carousel">
            
                {/*** CAROUSEL ***/}
                <div 
                    className={"art-modal-carousel" + (direction === 1 ? " d1" : "")}
                >
                    {/*** FLECHES CAROUSEL ***/}
                    <div 
                        className="art-div-modal-carousel_t-arrow prev-arrow"
                        onClick={goPrev}
                    >
                        <img className="art-modal-carousel_t-arrow" src={carouselArrowIcon}/>
                    </div>
                    <div 
                        className="art-div-modal-carousel_b-arrow next-arrow"
                        onClick={goNext}
                    >
                        <img className="art-modal-carousel_b-arrow" src={carouselArrowIcon}/>
                    </div>
                    
                    {/*** SLIDER ET SES IMAGES ***/}
                    <div 
                        className={"art-slider-modal" + (isTransition ? " slider-trans" : "")}
                        style={{
                            height: isComputer ? `${slidesData?.container.length * 100}%` : "",
                            width: isTablet ? `${slidesData?.container.length * 100}%` : "",
                            transform,
                        }}
                        onTransitionEnd={onTransitionEnd}
                    >
                        {/* Bug connu (à traiter plus tard) : branche mobile, src reçoit un objet et aucun clic n'est branché */}
                        {conditionWithoutSlide && MODAL_IMAGES.map((image, id) => 
                            <CarouselImage
                                key={`modal-carousel-img${id + 1}`}
                                className="art-slide-modal"
                                src={image}
                            />
                        )}
                        <CreateSlide
                            slidesData={slidesData}
                            classNames={SLIDE_CLASSNAMES}
                            onImgClick={handleModalImgClick}
                            currentImgId={currentImgId}               
                        />
                    </div>
                </div>    
            </div>


            {/*** CONTENANT IMAGE CENTREE ***/}
            <div 
                className="art-big_center-img" 
                style={{ width: modalCenterImgWidth ? `calc(100% + ${modalCenterImgWidth})` : ""}}
            >
                <div className="art-pre-div_center-img">
                    {/*** IMAGE AU CENTRE ***/}
                    <div className="art-div_center-img">
                        <FullImg count={count} modalImages={MODAL_IMAGES} />
                    </div>
        
                        {/*** FLECHES SUR IMAGE CENTREE ***/}
                        <img 
                            className="art-center-img_l-arrow" 
                            src={imgPreviousArrowIcon}

                            // L'id décrèmente, FullImg et count changent
                            onClick={() => showSiblingImage(-1)}
                        />
                        <img 
                            className="art-center-img_r-arrow" 
                            src={imgNextArrowIcon}

                            // L'id incrèmente, FullImg et count changent
                            onClick={() => showSiblingImage(1)}
                        /> 

                    {/*** COMPTEUR SUR IMAGE CENTREE***/}
                    <p className="art-center-img-count">{`${count + 1}/${MODAL_IMAGES.length}`}</p>
                </div>

                {/*** OVERLAY ***/}
                <div className="art-overlay" onClick={onClose}></div>
            </div>
        </>
    )
}

export default ModalCarousel