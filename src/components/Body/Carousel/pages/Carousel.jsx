import "../../../../styles/MainCarousel.css"
import useImages from '../../useImages'
import loadingImg from '@assets/bforbrume.gif'
import {useRef, forwardRef, useState, useEffect, Suspense, lazy} from 'react'
// import SlideInitiator from '../functions/SlideInitiatorr'
import { actionOnArrowClick, createSlideStructure, CreateSlide, actionOnTransitionEnd } from '../functions/SlideInitiatorr'
import { createPortal } from 'react-dom'
import useHandleCarouselImages from "../functions/useHandleCarouselImages"
import { getClickedImg } from "../../../shared/tools"
import { handleImageLoad } from "../../../shared/tools"
import {clsx} from "clsx"

// Composant pour afficher une image du carousel avec ref
export const CarouselImage = forwardRef(({divClassName, imgClassName, src, loadImages, setImgClicked}, ref) => (
    <div ref={ref} className={
        divClassName ? `part2_div-image` + divClassName : "part2_div-image"}>
        <img
            className={imgClassName}
            src={src}
            onLoad={(e) => {
                loadImages();
                handleImageLoad(e)
            }}
            onClick={setImgClicked}
            // onClick={(e) => getClickedImg(e, setClickedImgId, setShowModal)}
            alt={imgClassName}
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


    // Contrôle l'affichage des flèches lors du survol
    const [showArrows, setShowArrows] = useState(false);

    // Gère le découpage du tableau principal en slides (tablette, ordi, etc)
    const [slideContainer, setSlideContainer] = useState([]);
    const [direction, setDirection] = useState(null);

    // Initialisation des slides selon la résolution (tablette ou ordinateur)
    useEffect(() => {
        if (conditionSlidesTablet) {
            setSlideContainer(createSlideStructure(carouselImgRoot, 2));
        } else if (conditionSlidesComputer) {
            setSlideContainer(createSlideStructure(carouselImgRoot, 4));
        } else {
            setSlideContainer([]);
        }
    }, [conditionSlidesTablet, conditionSlidesComputer]);


    // États pour piloter le déplacement et l’animation des slides
    const [targetPrevClick, setTargetPrevClick] = useState(0)
    const [targetFollowClick, setTargetFollowClick] = useState(0)
    const [targetTransitionEnd, setTargetTransitionEnd] = useState(0);

    const [transformValue, setTransformValue] = useState(null)
    const [transitionValue, setTransitionValue] = useState(null)

    useEffect(() => {
        if(targetPrevClick) {
            setTransitionValue("")
            setTransformValue(`translateX(calc(100% / ${slideContainer.length}))`)
        } 
    }, [targetPrevClick])

    useEffect(() => {
        if(targetFollowClick) {
            setTransitionValue("")
            setTransformValue(`translateX(calc(-100% / ${slideContainer.length}))`)
        } 
    }, [targetFollowClick])

    useEffect(() => {
        if(targetTransitionEnd) {
            setTransitionValue("none")
            setTransformValue("")
        }
    }, [targetTransitionEnd])

    // Dynamise les classes CSS du slider en fonction du nombre d'images (pour le responsive)
    const sliderStyles = clsx("part2_slider", {
        "noslides_set-max-width": carouselImgRoot.length <= 4,
        "tablet-1img": carouselImgRoot.length === 1,
        "tablet-2img": carouselImgRoot.length === 2
    });


    // États pour le modal de visualisation d'image en grand
    const [clickedImgId, setClickedImgId] = useState(null);
    const [showModal, setShowModal] = useState(null);

    // Import dynamique du composant ModalCarousel pour le lazy loading
    const ModalCarousel = lazy(() => import('../ModalCarousel'))

    // A l'affichage du modal, empêche le scroll sur la page
    useEffect(() => {
        if (!showModal && document.body.classList.contains("oY")) {
            document.body.classList.remove("oY");
        }
    }, [showModal]);

    useEffect(() => console.log(carouselElements), [carouselElements.current])

    const [imgClicked, setImgClicked] = useState(null);

    useEffect(() => {
        if(imagesLoaded) {
            const allImg = []
            Object.keys(carouselElements.current).filter(key => key.includes("image")).forEach(k => allImg.push(carouselElements.current[k]))
            console.log(imgClicked, allImg)
        }
    }, [imagesLoaded, imgClicked])
    
    

    // useEffect(() => console.log(imgClicked), [imgClicked])
        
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

                <div ref={setRef('part2_carousel')} className={`part2_carousel ${showDelayedClasses ? 'show-carousel' : ''} ${direction === '1' ? 'd1' : ''}`} onMouseOver={() => setShowArrows(true)} onMouseOut={() => setShowArrows(false)}>
                    {/* Flèches de navigation */}
                    <div ref={setRef('pp-c-arrows')} className={"pp-c-arrows" + (showArrows ? " show-arrows" : "")}>x
                        <img 
                            ref={setRef('pp-prev-arrow')} 
                            className="pp-prev-arrow" 
                            src="/src/assets/icones/SLIDE RIGHT.svg"
                            alt="Previous Arrow"
                            onClick={(e) => {
                                actionOnArrowClick(e.currentTarget, slideContainer, setSlideContainer, direction, setDirection)
                                setTargetPrevClick(c => c + 1)
                            }}
                         />
                        <img 
                            ref={setRef('pp-follow-arrow')} 
                            className="pp-follow-arrow" 
                            src="/src/assets/icones/SLIDE RIGHT.svg" 
                            alt="Following Arrow" 
                            onClick={(e) => {
                                actionOnArrowClick(e.currentTarget, slideContainer, setSlideContainer, direction, setDirection)
                                setTargetFollowClick(c => c + 1)
                            }}
                        />
                    </div>

                    {/* Slider principal contenant soit les images simples, soit les slides pour les divers écrans */}
                    <div 
                        ref={setRef('part2_slider')} 
                        className={sliderStyles} 
                        style={
                            {   height: windowWidth > 720 ? carouselHeight : "",
                                width: windowWidth > 720 ? `${slideContainer.length * 100}%` : "",
                                transform: transformValue,
                                transition: transitionValue
                            }
                        }
                        onTransitionEnd={() => {
                            setTargetTransitionEnd(c => c + 1)
                            actionOnTransitionEnd(slideContainer, setSlideContainer, direction)
                        }}
                    >
                        {/* Affiche toutes les images à la suite si peu d’images */}
                        {conditionWithoutSlides && carouselImgRoot.map((image, id) => (
                            <CarouselImage 
                                key={"pp-img-n" + id} 
                                ref={el => carouselElements.current[`part2_div-image${image.id}`] = el} 
                                imgClassName={"pp-img-n" + id} 
                                src={image} 
                                setImgClicked={(e) => setImgClicked(e.target)}
                                loadImages={() => {
                                    if(imgLoadedCount < carouselImgRoot.length) {
                                        setImgLoadedCount(count => count + 1)
                                    } 
                                }}
                            />
                        ))}
                        {/* Affiche les slides tablette (2 images par slide) */}
                        {conditionSlidesTablet && slideContainer.length > 0 &&
                            <CreateSlide 
                                slideContainer={slideContainer} 
                                number={2} 
                                className={"part2_slide"} 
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
                        {conditionSlidesComputer && slideContainer.length > 0 &&
                            <CreateSlide 
                                slideContainer={slideContainer}
                                number={4} 
                                className={"part2_slide"}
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
                <Suspense fallback={<img ref={setRef('suspense-carousel-loading')} className="suspense-carousel-loading" src={loadingImg} alt="suspense-loading-img" />}> 
                    {createPortal(
                        <ModalCarousel clickedImgId={clickedImgId} closeModal={() => setShowModal(false)} />, document.querySelector('.container-modal'))
                    }
                </Suspense>
            }
        </>
    );
}

export default Carousel