import "../../../../styles/MainCarousel.css"
import useImages from '../../useImages'
import loadingImg from '@assets/bforbrume.gif'
import {useRef, useState, useEffect, Suspense, lazy} from 'react'
import { createSlideStructure, actionOnTransitionEnd, actionOnPrevClick, actionOnNextClick } from '../functions/carouselTools'
import { createPortal } from 'react-dom'
import { CarouselImage, CreateSlide } from "../components/CarouselComponents"
import useHandleCarouselImages from "../functions/useHandleCarouselImages"
import clsx from "clsx";

   

// Composant principal du carousel d'images
function Carousel() {
    // Récupère les images du carousel via un hook personnalisé
    const {carouselImgRoot} = useImages();

    // Stocke les références DOM de chaque élément clé du carousel
    const carouselElements = useRef({});

    // États pour suivre le chargement des images
    const [imagesLoaded, setImagesLoaded] = useState(false);
    const [imgLoadedCount, setImgLoadedCount] = useState(0);
    const [afterDelayDisplayImg, setAfterDelayDisplayImg] = useState(false);

    // Met à jour l'état lorsque toutes les images sont chargées
    useEffect(() => {
        setImagesLoaded(imgLoadedCount === carouselImgRoot.length)
    }, [imgLoadedCount, carouselImgRoot.length]);

    // Gère l'affichage des classes avec délai
    useEffect(() => {
        if (imagesLoaded) {
            const timer = setTimeout(() => {
                setAfterDelayDisplayImg(true);
            }, 1500);
            
            return () => clearTimeout(timer);
        }
    }, [imagesLoaded]);
    
    // Récupère les conditions pour l'affichage du carousel selon l'appareil et sa hauteur, avec un hook maison
    const {
        conditionWithoutSlides,
        conditionSlidesTablet, 
        conditionSlidesComputer, 
        windowWidth
    } = useHandleCarouselImages(carouselImgRoot, carouselElements, imagesLoaded);

    const [carouselHeight, setCarouselHeight] = useState("");

    // Met à jour la hauteur du carousel en fonction de la largeur de sa 1ère image
    useEffect(() => {
        if(imagesLoaded) {
            setTimeout(() => {
               setCarouselHeight(getComputedStyle(carouselElements.current['main-carousel_div-image1']).width)
            })
        }
    }, [imagesLoaded, windowWidth])

    // Contrôle l'affichage des flèches lors du survol
    const [showArrows, setShowArrows] = useState(false);

    // Gère le découpage du tableau principal en slides (tablette, ordi, etc)
    const [slidesContainer, setSlidesContainer] = useState([]);
    const [direction, setDirection] = useState(null);

    // Initialisation des slides selon la résolution (tablette ou ordinateur)
    useEffect(() => {
        if (conditionSlidesTablet) {
            setSlidesContainer(createSlideStructure(carouselImgRoot, 2));
        } else if(conditionSlidesComputer) {
            setSlidesContainer(createSlideStructure(carouselImgRoot, 4));
        }
    }, [conditionSlidesTablet, conditionSlidesComputer]);


    // États pour piloter le déplacement et l’animation des slides
    const [targetPrevClick, setTargetPrevClick] = useState(0)
    const [targetNextClick, setTargetNextClick] = useState(0)
    const [targetTransitionEnd, setTargetTransitionEnd] = useState(0);

    const [transformValue, setTransformValue] = useState(null)
    const [isTransition, setIsTransition] = useState(true)

    useEffect(() => {
        // Au click sur la flèche précèdente
        if(targetPrevClick) {
            // Les mouvements sur le DOM s'applique
            actionOnPrevClick(setSlidesContainer, direction, setDirection)
            setIsTransition(true)
            setTransformValue(`translateX(calc(100% / ${slidesContainer.length}))`)
        } 
    }, [targetPrevClick])

    useEffect(() => {
        // Au click sur la flèche suivante
        if(targetNextClick) {
            // Les mouvements sur le DOM s'applique
            actionOnNextClick(setSlidesContainer, direction, setDirection)
            setIsTransition(true)
            setTransformValue(`translateX(calc(-100% / ${slidesContainer.length}))`)
        } 
    }, [targetNextClick])

    useEffect(() => {
        // A la fin de la transition, la slide courante est déplacé à l'emplacement à l'opposé de la direction du carousel
        // Pour que prenne place la slide suivante (voulu)
        if(targetTransitionEnd) {
            actionOnTransitionEnd(setSlidesContainer, direction)
            setIsTransition(false)
            setTransformValue(true)
        }
    }, [targetTransitionEnd])

    // CLSX des classes CSS essentielles au slider (transition et redimensionnement)
    const sliderStyles = clsx("main-carousel_slider", {
        "slider-trans": isTransition,
        "noslides_set-max-width": 
        windowWidth > 980 && carouselImgRoot.length <= 4 
        || windowWidth <= 980 && windowWidth > 720 && carouselImgRoot.length == 1,
        "tablet-1img": carouselImgRoot.length === 1,
        "tablet-2img": carouselImgRoot.length === 2
    });

    // Import dynamique du composant ModalCarousel pour le lazy loading
    const ModalCarousel = lazy(() => import('./ModalCarousel'))

    // États pour le modal de visualisation d'image en grand
    const [displayModal, setDisplayModal] = useState(null);
    const [imgClicked, setImgClicked] = useState(null);

    // Si image clické, modal montré
    useEffect(() => {
        if(imgClicked) setDisplayModal(true)
    }, [imgClicked])

    // A l'affichage du modal, empêche le scroll sur la page
    useEffect(() => {
        if(displayModal) {
            document.body.classList.add("oY");
        } else if(document.body.classList.contains("oY")) {
            document.body.classList.remove("oY");
        }
    }, [displayModal]);


    // Rendu du carousel : structure du slider, affichage des flèches, mapping images, slides découpées, etc.
    return (
        <>
            <div className="part2">

                {/* Loader du carousel (affiché pendant le chargement des images) */}
                <img 
                    className={`carousel-loading ${afterDelayDisplayImg ? 'loading-off' : ''}`} 
                    src={loadingImg} 
                    alt="loading-img" 
                />

                <div 
                    className={`main-carousel ${afterDelayDisplayImg ? 'show-carousel' : ''}${direction === 1 ? ' d1' : ''}`} 
                    onMouseOver={() => !imgClicked && setShowArrows(true)} 
                    onMouseOut={() => !imgClicked && setShowArrows(false)}
                >
                    {/* Flèches de navigation */}
                    <div className={"art-c-arrows" + (showArrows ? " show-arrows" : "")}>
                        <img 
                            className="art-prev-arrow prev-arrow" 
                            src="/src/assets/icones/SLIDE RIGHT.svg"
                            alt="Previous Arrow"
                            onClick={(e) => {
                                setTargetPrevClick(c => c + 1)
                            }}
                         />
                        <img 
                            className="art-next-arrow next-arrow" 
                            src="/src/assets/icones/SLIDE RIGHT.svg" 
                            alt="Next Arrow" 
                            onClick={(e) => {
                                setTargetNextClick(c => c + 1)
                            }}
                        />
                    </div>

                    {/* Slider principal contenant soit les images simples, soit les slides pour les divers écrans */}
                    <div 
                        className={sliderStyles} 
                        style={
                            {   height: windowWidth > 720 ? carouselHeight : "",
                                width: windowWidth > 720 && slidesContainer.length > 0 ? `${slidesContainer.length * 100}%` : "",
                                transform: transformValue,
                            }
                        }
                        onTransitionEnd={() => {
                            setTargetTransitionEnd(c => c + 1)
                        }}
                    >
                        {/* Affiche toutes les images à la suite si peu d’images */}
                        {conditionWithoutSlides && carouselImgRoot.map((image, id) => (
                            <CarouselImage 
                                key={"art-img-n" + (id + 1)} 
                                ref={e => carouselElements.current[`main-carousel_div-image${id + 1}`] = e} 
                                divClassName={"main-carousel_div-image"}
                                src={image} 
                                clickFunctions={(e) => {
                                    setImgClicked(e.target);
                                }}
                                loadImages={() => {
                                    if(imgLoadedCount < carouselImgRoot.length) {
                                        setImgLoadedCount(count => count + 1)
                                    } 
                                }}
                            />
                        ))}
                        {/* Affiche les slides tablette (2 images par slide) */}
                        {conditionSlidesTablet && slidesContainer.length > 0 &&
                            <CreateSlide 
                                slidesContainer={slidesContainer} 
                                number={2} 
                                className={"main-carousel_slide"} 
                                divImgClassName={"main-carousel_div-image"} 
                                reference={carouselElements.current} 
                                setImgClicked={setImgClicked}
                                loadImages={() => {
                                    if(imgLoadedCount < carouselImgRoot.length) {
                                        setImgLoadedCount(count => count + 1)
                                    } 
                                }}
                            />
                        }
                        {/* Affiche les slides ordinateur (4 images par slide) */}
                        {conditionSlidesComputer && slidesContainer.length > 0 &&
                            <CreateSlide 
                                slidesContainer={slidesContainer}
                                number={4} 
                                className={"main-carousel_slide"}
                                divImgClassName={"main-carousel_div-image"} 
                                reference={carouselElements.current} 
                                setImgClicked={setImgClicked}
                                loadImages={() => {
                                    if(imgLoadedCount < carouselImgRoot.length) {
                                        setImgLoadedCount(count => count + 1)
                                    } 
                                }}
                            />
                        }
                    </div>
                </div>
            </div>

            {/* Modal d'affichage d'image en grand */}
            {displayModal &&
                // <Suspense fallback={<img ref={setRef('suspense-carousel-loading')} className="suspense-carousel-loading" src={loadingImg} alt="suspense-loading-img" />}> 
                <Suspense fallback={null}>
                    {createPortal(
                        <ModalCarousel imgClicked={imgClicked} setImgClicked={setImgClicked} closeModal={() => setDisplayModal(false)} />, document.querySelector('.container-modal'))
                    }
                </Suspense>
            }
        </>
    );
}

export default Carousel