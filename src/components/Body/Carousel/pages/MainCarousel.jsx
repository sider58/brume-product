import "../../../../styles/MainCarousel.css"
import useImages from '../../useImages'
import loadingImg from '@assets/bforbrume.gif'
import { useRef, useState, useEffect } from 'react'
import { 
    useCarouselImagesLoading,
    createSlideStructure,
    handleNextClick,
    handlePrevClick,
    handleTransitionEnd
} from '../functions/handler'
import { CarouselImage, CreateSlide } from "../components/CarouselComponents"
import useHandleImagesOnResize from "../functions/useHandleImagesOnResize"
import clsx from "clsx";
import { ModalCarouselDisplay, hideScrollbar } from "../../../../shared/tools"

// Composant principal du carousel d'images
function MainCarousel() {
    // Récupère les images du carousel via un hook personnalisé
    const { carouselImgRoot } = useImages();

    // Stocke les références DOM de chaque élément clé du carousel
    const carouselElements = useRef({});

    // imgLoadedCount itèrera pour toutes images chargés dans le carousel
    const [imgLoadedCount, setImgLoadedCount] = useState(0);
    const { imagesLoaded, loadingImgComplete } = useCarouselImagesLoading(imgLoadedCount, carouselImgRoot)
    
    // Récupère les conditions pour l'affichage du carousel selon l'appareil et sa hauteur, avec un hook maison
    const { conditionWithoutSlides, isTablet, isComputer } 
    = useHandleImagesOnResize(carouselImgRoot, carouselElements, imagesLoaded);

    // const [carouselHeight, setCarouselHeight] = useState("");

    // Met à jour la hauteur du carousel en fonction de la largeur de sa 1ère image
    // useEffect(() => {

        // Trouver des alternatives à ça
        // 1. A travers le grid layout
        // 1.1 Ajouter une image vide lorsque le grid n'est pas rempli pour fit ?
        // 2. En imposant une height (pourcentage de la hauteur de la page ?) au slider selon le nombres d'images



        // const handleCarouselHeight = () => {
        //     if(imagesLoaded) {
        //         console.log(getComputedStyle(carouselElements.current['main-carousel_div-image1']).width)
        //         setTimeout(() => {
        //             carouselElements.current['main-carousel_slider'].style.height = 
        //             getComputedStyle(carouselElements.current['main-carousel_div-image1']).width
        //         })
        //     }
        //     // setCarouselHeight(getComputedStyle(carouselElements?.current['main-carousel_div-image1']).width)
        // } 
        // handleCarouselHeight()
        // window.addEventListener('resize', handleCarouselHeight)

        // return () => {
        //     window.removeEventListener('resize', handleCarouselHeight)
        // }
    // }, [imagesLoaded])

    // Contrôle l'affichage des flèches lors du survol
    const [showArrows, setShowArrows] = useState(false);

    // Gère le découpage du tableau principal en slides 
    const [slidesData, setSlidesData] = useState(null);
    const [direction, setDirection] = useState(null);

    // Initialisation des slides au mounting et au resizing selon la résolution (tablette, pc, etc.)
    useEffect(() => {
        if (isTablet && carouselImgRoot.length > 2) {
            setSlidesData(createSlideStructure(carouselImgRoot, 2));
        } else if(isComputer && carouselImgRoot.length > 4) {
            setSlidesData(createSlideStructure(carouselImgRoot, 4));
        }
    }, [isTablet, isComputer]);

    // États pour piloter le déplacement et l’animation des slides
    const [carouselPrevClick, setCarouselPrevClick] = useState(0)
    const [carouselNextClick, setCarouselNextClick] = useState(0)
    const [carouselTransitionEnd, setCarouselTransitionEnd] = useState(0);

    // Etats value et booléen s'appliquant sur le slider
    const [transformValue, setTransformValue] = useState(null)
    const [isTransition, setIsTransition] = useState(true)

    useEffect(() => {
        // Au click sur la flèche précèdente
        if(carouselPrevClick) {
            // Les mouvements sur le DOM s'applique
            handlePrevClick(setSlidesData, direction, setDirection)
            setIsTransition(true)
            setTransformValue(`translateX(calc(100% / ${slidesData.container.length}))`)
        } 
    }, [carouselPrevClick])

    useEffect(() => {
        // Au click sur la flèche suivante
        if(carouselNextClick) {
            // Les mouvements sur le DOM s'applique
            handleNextClick(setSlidesData, direction, setDirection)
            setIsTransition(true)
            setTransformValue(`translateX(calc(-100% / ${slidesData.container.length}))`)
        } 
    }, [carouselNextClick])

    useEffect(() => {
        // A la fin de la transition, la slide courante (au click) est déplacé vers l'autre extremité de la slide
        // Pour préserver l'ordre et que prenne place la slide suivante (celle voulu)
        if(carouselTransitionEnd) {
            handleTransitionEnd(setSlidesData, direction)
            setIsTransition(false)
            setTransformValue(null)
        }
    }, [carouselTransitionEnd])

    // CLSX des classes CSS essentielle au slider (transition et redimensionnement)
    // "slider-trans": applique la transition au slider
    // "slider-1img" et "slider-2img": appliquent des changements selon le nombres d'images
    const sliderStyles = clsx("main-carousel_slider", {
        "slider-trans": isTransition,
        "slider-2img": carouselImgRoot.length === 2,
        "slider-1img": carouselImgRoot.length === 1
    });

    // Futur identifiant de l'état du modal (image centrée + carousel sur le côté)
    const [displayModal, setDisplayModal] = useState(false)
    
    // Hook permettant de cacher la scrollbar dès l'affichage du modal
    hideScrollbar(displayModal);

    // États pour le modal de visualisation d'image en grand
    const [imgClicked, setImgClicked] = useState(null);

    // Si image clické, modal montré
    useEffect(() => {
        if(imgClicked) setDisplayModal(true)
    }, [imgClicked])


    // Rendu du carousel : structure du slider, affichage des flèches, mapping images, slides découpées, etc.
    return (
        <>
            <div className="part2">

                {/* Loader du carousel (affiché pendant le chargement des images) */}
                <img 
                    className={`carousel-loading ${loadingImgComplete ? 'loading-off' : ''}`} 
                    src={loadingImg} 
                    alt="loading-img" 
                />
                <div 
                    className={`main-carousel ${loadingImgComplete ? 'show-carousel' : ''}${direction === 1 ? ' d1' : ''}`} 
                    onMouseOver={() => !imgClicked && setShowArrows(true)} 
                    onMouseOut={() => !imgClicked && setShowArrows(false)}
                >
                    {/* Flèches de navigation */}
                    <div className={"art-c-arrows" + (showArrows && !conditionWithoutSlides ? " show-arrows" : "")}>
                        <img 
                            className="art-prev-arrow prev-arrow" 
                            src="/src/assets/icones/SLIDE RIGHT.svg"
                            alt="Previous-Arrow"
                            onClick={() => {
                                setCarouselPrevClick(c => c + 1)
                            }}
                         />
                        <img 
                            className="art-next-arrow next-arrow" 
                            src="/src/assets/icones/SLIDE RIGHT.svg" 
                            alt="Next-Arrow" 
                            onClick={() => {
                                setCarouselNextClick(c => c + 1)
                            }}
                        />
                    </div>

                    {/* Slider principal contenant soit les images simples, soit les slides pour les divers écrans */}
                    <div 
                        ref={el => carouselElements.current['main-carousel_slider'] = el}
                        className={sliderStyles} 
                        style={
                            {   
                                // height: window.innerWidth > 720 ? carouselHeight : "",
                                width: window.innerWidth > 720 && slidesData?.container.length > 0 ? `${slidesData?.container.length * 100}%` : "",
                                transform: transformValue,
                            }
                        }
                        onTransitionEnd={() => {
                            setCarouselTransitionEnd(c => c + 1)
                        }}
                    >
                        {/* Affiche toutes les images à la suite si peu d’images */}
                        {conditionWithoutSlides && carouselImgRoot.map((image, id) => (
                            <CarouselImage 
                                key={"art-img-n" + (id + 1)} 
                                ref={e => carouselElements.current[`main-carousel_div-image${id + 1}`] = e} 
                                divClassName={"main-carousel_div-image"}
                                attr={{src: Object.values(image)[0]}} 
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
                        <CreateSlide 
                            slidesData={slidesData}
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
                    </div>
                </div>
            </div>

            {displayModal &&
                /***** Création du modal : Carousel + Image centrée (conditionné par displayModal) *****/
                <ModalCarouselDisplay
                 imgClicked={imgClicked} 
                 setImgClicked={setImgClicked} 
                 setDisplayModal={setDisplayModal}
                />
            }
        </>
    );
}

export default MainCarousel