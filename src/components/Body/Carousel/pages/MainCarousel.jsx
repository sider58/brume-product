import "../../../../styles/MainCarousel.css"
import loadingImg from '@assets/bforbrume.gif'
import arrowIcon from '@assets/icones/SLIDE RIGHT.svg'
import { useState, useEffect, useCallback } from 'react'
import { createSlideStructure } from '../functions/handler'
import { CarouselImage, CreateSlide } from "../components/CarouselComponents"
import useHandleImagesOnResize from "../functions/useHandleImagesOnResize"
import { useInfiniteSlider } from "../hooks/useInfiniteSlider"
import clsx from "clsx";
import { useImagesLoading } from "../../../../shared/tools"
import { ModalCarouselDisplay } from "../../../../shared/components/ModalCarouselDisplay";
import { CAROUSEL_IMAGES } from "../../../../data/images"

// Classes CSS des slides et images de ce carousel
const SLIDE_CLASSNAMES = { slide: "main-carousel_slide", image: "main-carousel_div-image" };

// Composant principal du carousel d'images
function MainCarousel() {
    // imgLoadedCount itèrera pour toutes images chargés dans le carousel
    const { markImageSettled, loadingImgComplete } = useImagesLoading(CAROUSEL_IMAGES.length)

    // Récupère les conditions pour l'affichage du carousel selon l'appareil, avec un hook maison
    const { conditionWithoutSlide, isMobile, isTablet, isComputer } = useHandleImagesOnResize(CAROUSEL_IMAGES);

    // Contrôle l'affichage des flèches lors du survol
    const [showArrows, setShowArrows] = useState(false);

    // Etat et actions du slider infini (slides, direction, transform, transition)
    const {
        slidesData,
        setSlidesData,
        direction,
        isTransition,
        transform,
        goPrev, 
        goNext,
        onTransitionEnd
    } = useInfiniteSlider("X");

    // Initialisation des slides au mounting et au resizing selon la résolution (tablette, pc, etc.)
    useEffect(() => {
        if(isTablet && CAROUSEL_IMAGES.length > 2) {
            setSlidesData(createSlideStructure(CAROUSEL_IMAGES, 2));
        } else if(isComputer && CAROUSEL_IMAGES.length > 4) {
            setSlidesData(createSlideStructure(CAROUSEL_IMAGES, 4));
        }
    }, [isTablet, isComputer, setSlidesData]);

    // CLSX des classes CSS essentielle au slider (transition et redimensionnement)
    // "slider-trans": applique la transition au slider
    // "slider-no-slides": images posées directement dans le slider (espacement via gap)
    // "slider-1img" et "slider-2img": appliquent des changements selon le nombres d'images
    const sliderStyles = clsx("main-carousel_slider", {
        "slider-trans": isTransition,
        "slider-no-slides": conditionWithoutSlide,
        "slider-2img": CAROUSEL_IMAGES.length === 2,
        "slider-1img": CAROUSEL_IMAGES.length === 1
    });

    // Image cliquée : le modal (image centrée + carousel sur le côté) est affiché tant qu'elle existe.
    const [imgClicked, setImgClicked] = useState(null);

    // Fermeture du modal, useCallback : elle est utilisée comme dépendance d'un effet dans le modal
    const closeModal = useCallback(() => setImgClicked(null), []);

    // Rendu du carousel : structure du slider, affichage des flèches, mapping images, slides découpées, etc.
    return (
        <>
            <div className="part2">

                {/* Loader du carousel (affiché pendant le chargement des images) */}
                <img 
                    className={`logo-loading ${loadingImgComplete || conditionWithoutSlide ? 'loading-off' : ''}`} 
                    src={loadingImg} 
                    alt="loading-img" 
                />
                <div 
                    className={`main-carousel ${loadingImgComplete ? 'show-carousel' : ''}${direction === 1 ? ' d1' : ''}`} 
                    onMouseOver={() => !imgClicked && setShowArrows(true)} 
                    onMouseOut={() => !imgClicked && setShowArrows(false)}
                >
                    {/* Flèches de navigation */}
                    <div className={"art-c-arrows" + (showArrows && !conditionWithoutSlide ? " show-arrows" : "")}>
                        <img 
                            className="art-prev-arrow prev-arrow" 
                            src={arrowIcon}
                            alt="Previous-Arrow"
                            onClick={goPrev}
                         />
                        <img 
                            className="art-next-arrow next-arrow" 
                            src={arrowIcon}
                            alt="Next-Arrow" 
                            onClick={goNext}
                        />
                    </div>

                    {/* Slider principal contenant soit les images seules, soit les slides pour les divers écrans */}
                    <div 
                        className={sliderStyles} 
                        style={
                            {   
                                // Sans slides, toutes les images partagent la largeur du slider (hauteur = largeur, cf. MainCarousel.css)
                                "--per-slide": CAROUSEL_IMAGES.length,
                                width: !isMobile && slidesData?.container.length > 0 ? `${slidesData?.container.length * 100}%` : "",
                                transform,
                            }
                        }
                        onTransitionEnd={onTransitionEnd}
                    >
                        {/* Affiche toutes les images à la suite si peu d’images */}
                        {conditionWithoutSlide && CAROUSEL_IMAGES.map((image, id) => (
                            <CarouselImage 
                                key={"art-img-n" + (id + 1)} 
                                className="main-carousel_div-image"
                                imgKey={Object.keys(image)[0]}
                                src={Object.values(image)[0]}
                                onClick={(e) => !isMobile && setImgClicked(e.target)}
                                onLoad={(event) => markImageSettled(event.currentTarget.dataset.key)}
                                onError={(event) => markImageSettled(event.currentTarget.dataset.key)}
                            />
                        ))}
                        {!isMobile && (
                            <CreateSlide 
                                slidesData={slidesData}
                                classNames={SLIDE_CLASSNAMES}
                                onImgClick={!isMobile && setImgClicked}
                                onImgLoad={(event) => markImageSettled(event.currentTarget.dataset.key)}
                                onImgError={(event) => markImageSettled(event.currentTarget.dataset.key)}
                            />
                        )}
                    </div>
                </div>
            </div>

            {(window.innerWidth > 720 && imgClicked) &&
                /***** Création du modal : Carousel + Image centrée *****/
                <ModalCarouselDisplay imgClicked={imgClicked} onClose={closeModal} />
            }
        </>
    );
}

export default MainCarousel
