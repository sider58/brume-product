import "../../../../styles/MainCarousel.css"
import useImages from '../../useImages'
import loadingImg from '@assets/bforbrume.gif'
import {useRef, forwardRef, useState, useEffect, Suspense, lazy} from 'react'
// import SlideInitiator from '../functions/SlideInitiatorr'
import { createSlideStructure, CreateSlide, actionOnTransitionEnd, actionOnPrevClick, actionOnNextClick } from '../functions/SlideInitiatorr'
import { createPortal } from 'react-dom'
import useHandleCarouselImages from "../functions/useHandleCarouselImages"
import { getClickedImg } from "../../../shared/tools"
import { handleImageLoad } from "../../../shared/tools"
import {clsx} from "clsx"

// Composant pour afficher une image du carousel avec ref
export const CarouselImage = forwardRef(
    ({divClassName, src, loadImages = () => {}, clickFunctions = () => {}}, ref) => (
    <div ref={ref} className={divClassName}>
        <img
            src={src}
            onLoad={(e) => {
                loadImages();
                divClassName == "part2_div-image" 
                ? handleImageLoad(e)
                : ""
            }}
            onClick={clickFunctions}
            alt="img-carousel"
        />
    </div>
))    

// Composant principal du carousel d'images
function Carousel() {
    // Récupère les images du carousel via un hook personnalisé
    const {carouselImgRoot} = useImages();

    // Stocke les références DOM de chaque élément clé du carousel
    const carouselElements = useRef({});

    // Pour chaque élément à référencer, retourne une fonction mettant à jour l'objet de références
    const setRef = (key) => (el) => {
        if (el) carouselElements.current[key] = el;
    };

    // États pour suivre le chargement des images
    const [imagesLoaded, setImagesLoaded] = useState(false);
    const [imgLoadedCount, setImgLoadedCount] = useState(0);
    const [showDelayedClasses, setShowDelayedClasses] = useState(false);

    // Met à jour l'état lorsque toutes les images sont chargées
    useEffect(() => {
        setImagesLoaded(imgLoadedCount === carouselImgRoot.length)
    }, [imgLoadedCount, carouselImgRoot.length]);

    // Gère l'affichage des classes avec délai
    useEffect(() => {
        if (imagesLoaded) {
            const timer = setTimeout(() => {
                setShowDelayedClasses(true);
            }, 1500);
            
            return () => clearTimeout(timer);
        }
    }, [imagesLoaded]);
    
    // Récupère les conditions pour l'affichage du carousel selon l'appareil et sa hauteur, avec un hook maison
    const {
        conditionWithoutSlides,
        conditionSlidesTablet, 
        conditionSlidesComputer, 
        carouselHeight, 
        windowWidth
    } = useHandleCarouselImages(carouselImgRoot, carouselElements, imagesLoaded);

    useEffect(() => console.log(conditionSlidesTablet), [conditionSlidesTablet])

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
    const sliderStyles = clsx("part2_slider", {
        "slider-trans": isTransition,
        "noslides_set-max-width": 
        windowWidth > 980 && carouselImgRoot.length <= 4 
        || windowWidth <= 980 && windowWidth > 720 && carouselImgRoot.length == 1,
        "tablet-1img": carouselImgRoot.length === 1,
        "tablet-2img": carouselImgRoot.length === 2
    });

    // Import dynamique du composant ModalCarousel pour le lazy loading
    const ModalCarousel = lazy(() => import('../ModalCarousel'))

    // États pour le modal de visualisation d'image en grand
    const [showModal, setShowModal] = useState(null);
    const [imgClicked, setImgClicked] = useState(null);

    // Si image clické, modal montré
    useEffect(() => {
        if(imgClicked) setShowModal(true)
    }, [imgClicked])

    // A l'affichage du modal, empêche le scroll sur la page
    useEffect(() => {
        if (showModal) {
            document.body.classList.add("oY");
        } else if (document.body.classList.contains("oY")) {
            document.body.classList.remove("oY");
        }
    }, [showModal]);


    // Rendu du carousel : structure du slider, affichage des flèches, mapping images, slides découpées, etc.
    return (
        <>
            <div ref={setRef('part2')} className="part2">

                {/* Loader du carousel (affiché pendant le chargement des images) */}
                <img 
                    ref={setRef('carousel-loading')}
                    className={`carousel-loading ${showDelayedClasses ? 'loading-off' : ''}`} 
                    src={loadingImg} 
                    alt="loading-img" 
                />

                <div 
                    ref={setRef('part2_carousel')} 
                    className={`part2_carousel ${showDelayedClasses ? 'show-carousel' : ''}${direction === 1 ? ' d1' : ''}`} 
                    onMouseOver={() => !imgClicked && setShowArrows(true)} 
                    onMouseOut={() => !imgClicked && setShowArrows(false)}
                >
                    {/* Flèches de navigation */}
                    <div ref={setRef('pp-c-arrows')} className={"pp-c-arrows" + (showArrows ? " show-arrows" : "")}>x
                        <img 
                            ref={setRef('pp-prev-arrow')} 
                            className="pp-prev-arrow prev-arrow" 
                            src="/src/assets/icones/SLIDE RIGHT.svg"
                            alt="Previous Arrow"
                            onClick={(e) => {
                                setTargetPrevClick(c => c + 1)
                            }}
                         />
                        <img 
                            ref={setRef('pp-next-arrow')} 
                            className="pp-next-arrow next-arrow" 
                            src="/src/assets/icones/SLIDE RIGHT.svg" 
                            alt="Next Arrow" 
                            onClick={(e) => {
                                setTargetNextClick(c => c + 1)
                            }}
                        />
                    </div>

                    {/* Slider principal contenant soit les images simples, soit les slides pour les divers écrans */}
                    <div 
                        ref={setRef('part2_slider')} 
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
                                key={"pp-img-n" + (id + 1)} 
                                ref={el => carouselElements.current[`part2_div-image${id + 1}`] = el} 
                                divClassName={"part2_div-image"}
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
                                className={"part2_slide"} 
                                divImgClassName={"part2_div-image"} 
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
                                className={"part2_slide"}
                                divImgClassName={"part2_div-image"} 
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
            {showModal &&
                // <Suspense fallback={<img ref={setRef('suspense-carousel-loading')} className="suspense-carousel-loading" src={loadingImg} alt="suspense-loading-img" />}> 
                <Suspense fallback={null}>
                    {createPortal(
                        <ModalCarousel imgClicked={imgClicked} setImgClicked={setImgClicked} closeModal={() => setShowModal(false)} />, document.querySelector('.container-modal'))
                    }
                </Suspense>
            }
        </>
    );
}

export default Carousel