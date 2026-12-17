import crossModal from '../../../../assets/icones/icons8-effacer-grey.svg';
import imgPreviousArrowIcon from '../../../../assets/icones/FOREGROUND-PREVIOUS-SIDE.svg';
import imgNextArrowIcon from '../../../../assets/icones/FOREGROUND-FOLLOWING-SIDE.svg';
import carouselArrowIcon from '../../../../assets/icones/top-arrow.svg';
import "../../../../styles/ModalCarousel.css"
import { useMemo, useState, useRef, useCallback } from "react";
import useImages from "../../useImages";
import { CarouselImage, CreateSlide, FullImg } from '../components/CarouselComponents';
import useHandleImagesOnResize from '../functions/useHandleImagesOnResize';
import {
    useFixModalFullImg,
    useModalSlideStructure,
    useModalCarouselPrevClick,
    useModalCarouselNextClick,
    useModalCarouselTransitionEnd,
    useHandleImageClicks,
    usePrevArrowClick,
    useNextArrowClick,
    useResizeCloseModal
} from '../hooks/useModalCarouselEffects';

// Composant ModalCarousel : affiche une image en grand dans une modale
// Props : clickedImgMainCarousel (élément image cliqué), setClickedImgMainCarousel (setter), closeModal (fermeture)
function ModalCarousel({clickedImgMainCarousel, setClickedImgMainCarousel, closeModal}) {
    // Cache la scrollbar
    if (!document.body.classList.contains("oY")) {
        document.body.classList.add("oY");
    }

    // Récupération des images de l'article
    const {mainImageRoot, carouselImgRoot} = useImages();
    const modalImages = useMemo(() => [
        {"art-main-image": mainImageRoot}, ...carouselImgRoot],
    [mainImageRoot, carouselImgRoot])
    
    // Conditions applicable au resizing (et mounting)
    const {
        conditionWithoutSlides,
        isComputer,
        conditionSlidesModal3,
        isModalCarousel4Img,
    } = useHandleImagesOnResize(modalImages)

    // Le container de l'image centré ("FullImg")
    const [modalCenterImgWidth, setModalCenterImgWidth] = useState(0)
    // Depuis cette ref, on va récupérer la width du modal carousel
    const modalCarouselContainerRef = useRef(null);

    // Ici on vient ré-axer "FullImg" au coeur de l'overlay (visible)
    useFixModalFullImg(isComputer, modalCarouselContainerRef, setModalCenterImgWidth);

    // modalSlidesData stocke chacune des slides du carousel dans un array
    const [modalSlidesData, setModalSlidesData] = useState(null)
    // La direction du slider est régit par cet état
    const [modalDirection, setModalDirection] = useState(null)

    // L'id de l'image courante (clické, flouté dans le carousel) 
    const [currentImgId, setCurrentImgId] = useState(null)

    // Import de la structure du slider depuis createSlideStructure
    useModalSlideStructure(
        clickedImgMainCarousel,
        currentImgId,
        modalDirection,
        conditionSlidesModal3,
        isModalCarousel4Img,
        modalImages,
        setModalSlidesData
    );


    // États spécifiques au modal pour piloter animations et déplacements
    const [modalCarouselPrevClick, setModalCarouselPrevClick] = useState(0)
    const [modalCarouselNextClick, setModalCarouselNextClick] = useState(0)
    const [modalCarouselTransitionEnd, setModalCarouselTransitionEnd] = useState(0);

    // Styles essentiels appliquées au slider du modal (transform/transition)
    const [isModalSliderTransition, setIsModalSliderTransition] = useState(true)
    const [modalSliderTransform, setModalSliderTransform] = useState(null)

    // Effet qui vient gérer le click sur la flèche précèdente du modal carousel
    useModalCarouselPrevClick(
        modalCarouselPrevClick,
        setModalSlidesData,
        modalDirection,
        setModalDirection,
        setIsModalSliderTransition,
        setModalSliderTransform,
        modalSlidesData
    );

    // Effet qui vient gérer le click sur la flèche suivante du modal carousel
    useModalCarouselNextClick(
        modalCarouselNextClick,
        setModalSlidesData,
        modalDirection,
        setModalDirection,
        setIsModalSliderTransition,
        setModalSliderTransform,
        modalSlidesData
    );

    // A la fin de la transition, on repositionne et on neutralise la transition
    useModalCarouselTransitionEnd(
        modalCarouselTransitionEnd,
        setModalSlidesData,
        modalDirection,
        setIsModalSliderTransition,
        setModalSliderTransform
    );

    // Image clické dans le modal carousel
    const [clickedImgModalCarousel, setClickedImgModalCarousel] = useState(null)
    // Compteur affiché sur l'image centrée et indice pour identifier l'image courante
    const [count, setCount] = useState(0)

    // Affichage de l'image au centre à partir de l'attribut data-key de l'img cliqué
    useHandleImageClicks(
        clickedImgMainCarousel,
        clickedImgModalCarousel,
        modalImages,
        setCurrentImgId,
        setCount
    );

    // Etats des clicks sur les flèches sur l'image au centre
    const [prevArrowClick, setPrevArrowClick] = useState(0)
    const [nextArrowClick, setNextArrowClick] = useState(0)

    // Gestion du click sur la flèche précédente de l'image centrée
    usePrevArrowClick(
        prevArrowClick,
        count,
        modalImages,
        setModalDirection,
        setCount,
        setCurrentImgId
    );

    // Gestion du click sur la flèche suivante de l'image centrée
    useNextArrowClick(
        nextArrowClick,
        count,
        modalImages,
        setModalDirection,
        setCount,
        setCurrentImgId
    );


    // Nettoyage et cloture du modal carousel
    const handleModalClose = useCallback(() => {
        setClickedImgMainCarousel(null); 
        closeModal() 
        document.body.classList.contains("oY") &&
            document.body.classList.remove("oY");
    }, [setClickedImgMainCarousel, closeModal])

    // Execution de handleModalClose
    useResizeCloseModal(handleModalClose);

    return (
        <>
            {/*** CROIX- CLOTURE MODAL ***/}
            <img className="cross-modal" src={crossModal} onClick={handleModalClose} alt="close-button-blur"/>

            {/*** CONTENANT CAROUSEL ***/}
            <div ref={modalCarouselContainerRef} className="art-container_modal-carousel">
            
                {/*** CAROUSEL ***/}
                <div 
                    className={"art-modal-carousel" + (modalDirection == 1 ? " d1" : "")}
                >
                    {/*** FLECHES CAROUSEL ***/}
                    <div 
                        className="art-div-modal-carousel_t-arrow prev-arrow"
                        onClick={() => {
                            setModalCarouselPrevClick(c => c + 1)
                        }}
                    >
                        <img className="art-modal-carousel_t-arrow" src={carouselArrowIcon}/>
                    </div>
                    <div 
                        className="art-div-modal-carousel_b-arrow next-arrow"
                        onClick={() => {
                            setModalCarouselNextClick(c => c + 1)
                        }}
                    >
                        <img className="art-modal-carousel_b-arrow" src={carouselArrowIcon}/>
                    </div>
                    
                    {/*** SLIDER ET SES IMAGES ***/}
                    <div 
                        className={"art-slider-modal" + (isModalSliderTransition ? " slider-trans" : "")}
                        style={{
                            height: window.innerWidth > 980 ? `${modalSlidesData?.container.length * 100}%` : "",
                            width: window.innerWidth > 720 && window.innerWidth <= 980 ? `${modalSlidesData?.container.length * 100}%` : "",
                            transform: modalSliderTransform,
                            transition: isModalSliderTransition
                        }}
                        onTransitionEnd={() => {
                            setModalCarouselTransitionEnd(c => c + 1)
                        }}
                    >
                        {conditionWithoutSlides && modalImages.map((image, id) => 
                            <CarouselImage
                                key={`modal-carousel-img${id + 1}`}
                                divClassName={"art-slide-modal"}
                                attr={{src: image}} 
                                clickedFunction={(e) => {
                                    setClickedImgModalCarousel(e.target)
                                }}
                            />
                        )}
                        <CreateSlide
                            slidesData={modalSlidesData}
                            className={"art-slide-modal"}
                            divImgClassName={"art-modal-carousel-div-img"}
                            setImgClicked={setClickedImgModalCarousel}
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
                        <FullImg count={count} modalImages={modalImages} />
                    </div>
        
                        {/*** FLECHES SUR IMAGE CENTREE ***/}
                        <img 
                            className="art-center-img_l-arrow" 
                            src={imgPreviousArrowIcon}

                            // L'id décrèmente, fullImg et count changent
                            onClick={() => {
                                setPrevArrowClick(c => c + 1)
                            }}
                        />
                        <img 
                            className="art-center-img_r-arrow" 
                            src={imgNextArrowIcon}

                            // L'id incrèmente, fullImg et count changent
                            onClick={() => {
                                setNextArrowClick(c => c + 1)
                            }}
                        /> 

                    {/*** COMPTEUR SUR IMAGE CENTREE***/}
                    <p className="art-center-img-count">{`${count + 1}/${modalImages.length}`}</p>
                </div>

                {/*** OVERLAY ***/}
                <div className="art-overlay" onClick={handleModalClose}></div>
            </div>
        </>
    )
}

export default ModalCarousel