import crossModal from '../../../assets/icones/icons8-effacer-grey.svg';
import imgPreviousArrowIcon from '../../../assets/icones/FOREGROUND-PREVIOUS-SIDE.svg';
import imgNextArrowIcon from '../../../assets/icones/FOREGROUND-FOLLOWING-SIDE.svg';
import carouselArrowIcon from '../../../assets/icones/top-arrow.svg';
import "../../../styles/ModalCarousel.css"
import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import useImages from "../useImages";
import useHandleCarouselImages from './functions/useHandleCarouselImages';
import { actionOnNextClick, actionOnPrevClick, actionOnTransitionEnd, CreateSlide, createSlideStructure } from './functions/SlideInitiatorr';
import { CarouselImage } from './pages/Carousel';
import { forwardRef } from 'react';

const FullImg = forwardRef(({fullImgId, modalImages}, ref) => {
    return (
        <img 
            ref={el => ref['modal-img-current'] = el} 
            className={`modal-img-current modal-img-n${fullImgId + 1}`} 
            src={modalImages[fullImgId]} 
            alt={`modal-img-current modal-img-n${fullImgId + 1}`}
        />
    )
})

function ModalCarousel({imgClicked, setImgClicked, closeModal}) {

    const modalElements = useRef({});

    const setRef = (key) => (el) => {
        if (el) modalElements.current[key] = el;
    };

    const {mainImageRoot, carouselImgRoot} = useImages();
    
    const modalImages = [mainImageRoot, ...carouselImgRoot]

    
    const {
        conditionWithoutSlides,
        conditionSlidesModal3,
        conditionSlidesModal4,
        windowWidth
    } = useHandleCarouselImages(modalImages)

    const [modalCarouselWidth, setModalCarouselWidth] = useState(0)
    
    // Pour bien ré-axer "FullImg", on récupère la width du contenant carousel 
    useEffect(() => {
        if(modalElements?.current['pp-container_modal-carousel']) {
            const modalCarouselContainer = modalElements.current['pp-container_modal-carousel']
            setModalCarouselWidth(getComputedStyle(modalCarouselContainer).width);
        }
    }, [modalElements, windowWidth])


    const [modalSlidesContainer, setModalSlidesContainer] = useState([])
    const [modalDirection, setModalDirection] = useState(null)


    // Import de la structure du slider depuis createSlideStructure
    useEffect(() => {
        // Selon le nombres d'images voulu par slides
        if(imgClicked && conditionSlidesModal3) {
            setModalSlidesContainer(createSlideStructure(modalImages, 3, imgClicked.getAttribute("src")))
        } 
        if(imgClicked && conditionSlidesModal4) {
            setModalSlidesContainer(createSlideStructure(modalImages, 4, imgClicked.getAttribute("src")))
        }
    }, [imgClicked, conditionSlidesModal3, conditionSlidesModal4])
    
    
    // États spécifiques au modal pour piloter animations et déplacements
    const [modalCarouselPrevClick, setModalCarouselPrevClick] = useState(0)
    const [modalCarouselNextClick, setModalCarouselNextClick] = useState(0)
    const [modalCarouselTransitionEnd, setModalCarouselTransitionEnd] = useState(0);

    // Styles essentiels appliquées au slider du modal (transform/transition)
    const [isModalSliderTransition, setIsModalSliderTransition] = useState(true)
    const [modalSliderTransform, setModalSliderTransform] = useState(null)

    useEffect(() => {
        if(modalCarouselPrevClick) {
            // Application/vérification de direction et de mouvement depuis slider
            actionOnPrevClick(setModalSlidesContainer, modalDirection, setModalDirection)
            setIsModalSliderTransition(true)

            // Paramètrage du sens de défilement du carousel selon la fenêtre de largeur d'écran
            windowWidth > 980 
            ? setModalSliderTransform(`translateY(calc(100% / ${modalSlidesContainer.length}))`)
            : setModalSliderTransform(`translateX(calc(100% / ${modalSlidesContainer.length}))`)
        } 
    }, [modalCarouselPrevClick])

    useEffect(() => {
        if(modalCarouselNextClick) {
            // Application/vérification de direction et de mouvement depuis slider
            actionOnNextClick(setModalSlidesContainer, modalDirection, setModalDirection)
            setIsModalSliderTransition(true)

            // Paramètrage du sens de défilement du carousel selon la fenêtre de largeur d'écran
            windowWidth > 980 
            ? setModalSliderTransform(`translateY(calc(-100% / ${modalSlidesContainer.length}))`)
            : setModalSliderTransform(`translateX(calc(-100% / ${modalSlidesContainer.length}))`)
        } 
    }, [modalCarouselNextClick])

    const [modalCarouselCurrentImg, setModalCarouselCurrentImg] = useState(null)

    // A la fin de la transition, on repositionne et on neutralise la transition
    useEffect(() => {
        if(modalCarouselTransitionEnd) {
            actionOnTransitionEnd(setModalSlidesContainer, modalDirection)

            setIsModalSliderTransition(false)
            setModalSliderTransform("")
            
            setModalCarouselCurrentImg(null)
        }
    }, [modalCarouselTransitionEnd])

    const [fullImgId, setFullImgId] = useState(0)
    const [count, setCount] = useState(0)
    const [currentImgSrc, setCurrentImgSrc] = useState(null)

    // Affichage de l'image au centre à l'aide de modalImages et l'attribut src
    useEffect(() => {
        if(!imgClicked || !modalImages.length) return;

        const carouselClickedSrc = imgClicked.getAttribute("src");
        const modalCarouselClickedSrc = modalCarouselCurrentImg?.getAttribute("src")

        const findClickedImg = (images, src) => {
            images.find((imgSrc, id) => {
                if(imgSrc === src) {
                    setCurrentImgSrc(src)
                    // fullImgId qui va nous permettre la bascule vers l'image précèdente/suivante
                    setFullImgId(id)
                    // Le compteur mis en marche
                    setCount(id + 1)
                }
            });
        }

        !currentImgSrc
        ? findClickedImg(modalImages, carouselClickedSrc)
        : findClickedImg(modalImages, modalCarouselClickedSrc)

    }, [imgClicked, modalCarouselCurrentImg])

    const [prevArrowClick, setPrevArrowClick] = useState(0)
    const [nextArrowClick, setNextArrowClick] = useState(0)

    useEffect(() => {
        if(prevArrowClick > 0) {
            if(fullImgId !== 0) {
                setFullImgId(fullImgId - 1)
                setCurrentImgSrc(modalImages[modalImages.indexOf(currentImgSrc) - 1])
            }
            else {
                setFullImgId(modalImages.length - 1)
                setCurrentImgSrc(modalImages[modalImages.length - 1])
            }
        }
    }, [prevArrowClick])

    useEffect(() => {
        if(nextArrowClick > 0) {
            if(fullImgId < modalImages.length - 1) {
                setFullImgId(id => id + 1)
                setCurrentImgSrc(modalImages[modalImages.indexOf(currentImgSrc) + 1])
            } 
            else {
                setFullImgId(0)
                setCurrentImgSrc(modalImages[0])
            }
        }
    }, [nextArrowClick])

    useEffect(() => {
        if(currentImgSrc) {
            console.log("re-render")
            if(conditionSlidesModal3) setModalSlidesContainer(createSlideStructure(modalImages, 3, currentImgSrc, modalDirection))
            if(conditionSlidesModal4) setModalSlidesContainer(createSlideStructure(modalImages, 4, currentImgSrc, modalDirection))
        }
    }, [currentImgSrc, 
        prevArrowClick,
        nextArrowClick, 
        conditionSlidesModal3, 
        conditionSlidesModal4,
    ])

    // Changement d'image au centre et du compteur dès altération sur fullImgId
    useEffect(() => {
        setCount(fullImgId + 1)
    }, [fullImgId])


    const handleModalClose = () => {
        setImgClicked(null);
        setFullImgId(null)
        setModalCarouselWidth(null)
        closeModal()
    }

    useEffect(() => {
        if(windowWidth < 720) {
            handleModalClose()
        } 
    }, [windowWidth])

    return (
        <>
            {/*** CROIX- CLOTURE MODAL ***/}
            <img className="cross-modal" src={crossModal} onClick={handleModalClose} alt="close-button-blur"/>

            {/*** CONTENANT CAROUSEL ***/}
            <div ref={setRef('pp-container_modal-carousel')} className="pp-container_modal-carousel">
            
                {/*** CAROUSEL ***/}
                <div 
                    ref={setRef('pp-modal-carousel')} 
                    className={"pp-modal-carousel" + (modalDirection == 1 ? " d1" : "")}
                >

                    {/*** FLECHES CAROUSEL ***/}
                    <div 
                        ref={setRef('pp-div-modal-carousel_t-arrow')} 
                        className="pp-div-modal-carousel_t-arrow prev-arrow"
                        onClick={(e) => {
                            setModalCarouselPrevClick(c => c + 1)
                        }}
                    >
                        <img className="pp-modal-carousel_t-arrow" src={carouselArrowIcon}/>
                    </div>
                    <div 
                        ref={setRef('pp-div-modal-carousel_b-arrow')} 
                        className="pp-div-modal-carousel_b-arrow next-arrow"
                        onClick={(e) => {
                            setModalCarouselNextClick(c => c + 1)
                        }}
                    >
                        <img className="pp-modal-carousel_b-arrow" src={carouselArrowIcon}/>
                    </div>
                    
                    {/*** SLIDER ET SES IMAGES ***/}
                    <div 
                        className={"pp-slider-modal" + (isModalSliderTransition ? " slider-trans" : "")} 
                        ref={setRef('pp-slider-modal')}
                        style={{
                            height: windowWidth > 980 ? `${modalSlidesContainer.length * 100}%` : "",
                            width: windowWidth > 720 && windowWidth <= 980 ? `${modalSlidesContainer.length * 100}%` : "",
                            transform: modalSliderTransform,
                            transition: isModalSliderTransition
                        }}
                        onTransitionEnd={() => {
                            actionOnTransitionEnd(modalSlidesContainer, setModalSlidesContainer, modalDirection)
                            setModalCarouselTransitionEnd(c => c + 1)
                        }}
                    >
                        {conditionWithoutSlides && modalImages.map((image, id) => {
                            <CarouselImage
                                key={`modal-carousel-img${id + 1}`}
                                ref={el => modalElements.current[`modal-carousel-img${id + 1}`] = el}
                                divClassName={"pp-slide-modal"}
                                src={image} 
                                clickedFunction={(e) => {
                                    setModalCarouselCurrentImg(e.target)
                                }}
                            />
                        })}
                        {conditionSlidesModal3 && setModalSlidesContainer &&
                            <CreateSlide
                                slidesContainer={modalSlidesContainer}
                                number={3}
                                className={"pp-slide-modal"}
                                divImgClassName={"pp-modal-carousel-div-img"}
                                reference={modalElements.current}
                                setImgClicked={setModalCarouselCurrentImg}
                                currentImgSrc={currentImgSrc}               
                            />
                        }
                        {conditionSlidesModal4 &&
                            <CreateSlide
                                slidesContainer={modalSlidesContainer}
                                number={4}
                                className={"pp-slide-modal"}
                                divImgClassName={"pp-modal-carousel-div-img"}
                                reference={modalElements.current}
                                setImgClicked={setModalCarouselCurrentImg}
                                currentImgSrc={currentImgSrc}               
                            />
                        }
                    </div>
                </div>    
            </div>


            {/*** CONTENANT IMAGE CENTREE ***/}
            <div 
                className="pp-big_center-img" 
                ref={setRef('pp-big_center-img')}
                style={{ width: windowWidth <= 980 ? "" : `calc(100% + ${modalCarouselWidth})`}}
            >
                <div className="pp-pre-div_center-img">
                    {/*** IMAGE AU CENTRE ***/}
                    <div ref={setRef('pp-div_center-img')} className="pp-div_center-img">
                        <FullImg fullImgId={fullImgId} modalImages={modalImages} ref={modalElements.current}/>
                    </div>
        
                    {/*** FLECHES SUR IMAGE CENTREE ***/}
                        <img 
                            ref={setRef('pp-center-img_l-arrow')} 
                            className="pp-center-img_l-arrow" 
                            src={imgPreviousArrowIcon}

                            // L'id décrèmente, fullImg et count changent
                            onClick={() => {
                                setPrevArrowClick(c => c + 1)
                            }}
                        />
                        <img 
                            ref={setRef('pp-center-img_r-arrow')} 
                            className="pp-center-img_r-arrow" 
                            src={imgNextArrowIcon}

                            // L'id incrèmente, fullImg et count changent
                            onClick={() => {
                                setNextArrowClick(c => c + 1)
                            }}
                        /> 

                    {/*** COMPTEUR SUR IMAGE CENTREE***/}
                    <p ref={setRef('pp-center-img-count')} className="pp-center-img-count">{`${count}/${modalImages.length}`}</p>
                </div>

                {/*** OVERLAY ***/}
                <div className="pp-overlay" onClick={handleModalClose}></div>
            </div>
        </>
    )
}

export default ModalCarousel