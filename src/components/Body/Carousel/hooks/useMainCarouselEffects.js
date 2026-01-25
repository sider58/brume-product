import { useEffect } from 'react';
import { handlePrevClick, handleNextClick, handleTransitionEnd } from '../functions/handler';

// Hook gérant l'initialisation des slides au mounting et au resizing selon la résolution (tablette, pc, etc.)
export const useInitializeSlides = (isTablet, isComputer, carouselImgRoot, createSlideStructure, setSlidesData) => {
    useEffect(() => {
        if (isTablet && carouselImgRoot.length > 2) {
            setSlidesData(createSlideStructure(carouselImgRoot, 2));
        } else if(isComputer && carouselImgRoot.length > 4) {
            setSlidesData(createSlideStructure(carouselImgRoot, 4));
        }
    }, [isTablet, isComputer, carouselImgRoot]);
};
/**
 * Hook gérant le click sur la flèche précédente
 */
export const useCarouselPrevClick = (carouselPrevClick, setSlidesData, direction, setDirection, setIsTransition, setTransformValue, slidesData) => {
    useEffect(() => {
        if(carouselPrevClick) {
            handlePrevClick(setSlidesData, direction, setDirection);
            setIsTransition(true);
            setTransformValue(`translateX(calc(100% / ${slidesData.container.length}))`);
        } 
    }, [carouselPrevClick, slidesData]);
};

/**
 * Hook gérant le click sur la flèche suivante
 */
export const useCarouselNextClick = (carouselNextClick, setSlidesData, direction, setDirection, setIsTransition, setTransformValue, slidesData) => {
    useEffect(() => {
        if(carouselNextClick) {
            handleNextClick(setSlidesData, direction, setDirection);
            setIsTransition(true);
            setTransformValue(`translateX(calc(-100% / ${slidesData.container.length}))`);
        } 
    }, [carouselNextClick, slidesData]);
};

/**
 * Hook gérant la fin de la transition du carousel
 */
export const useCarouselTransitionEnd = (
    carouselTransitionEnd, 
    setSlidesData, 
    direction, 
    setIsTransition, 
    setTransformValue
) => {
    useEffect(() => {
        if(carouselTransitionEnd) {
            handleTransitionEnd(setSlidesData, direction);
            setIsTransition(false);
            setTransformValue(null);
        }
    }, [carouselTransitionEnd, direction]);
};

// Hook gérant l'affichage du modal quand une image est cliquée
export const useDisplayModal = (imgClicked, setDisplayModal) => {
    useEffect(() => {
        if(imgClicked) setDisplayModal(true);
    }, [imgClicked]);
};
