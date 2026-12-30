import { MEDIA, useMediaQuery } from "../../../../shared/tools";

// Hook personnalisé pour adapter l'affichage des images du carousel à la largeur de l'écran
// Basé sur matchMedia : un re-render seulement quand on franchit un breakpoint
function useHandleImagesOnResize(images = []) {

    // Type d'appareil/configuration en fonction de la largeur de la fenêtre
    const isMobile = useMediaQuery(MEDIA.mobile);
    const isTabletOrLess = useMediaQuery(MEDIA.tabletOrLess);
    const isLargeScreen = useMediaQuery(MEDIA.large);

    const isTablet = isTabletOrLess && !isMobile;
    const isComputer = !isTabletOrLess;

    // Pour la configuration du modalCarousel qui pourrait contenir 4 images
    const isModalCarousel4Img = isLargeScreen || isTablet;

    // Conditions pour le rendu des slides
    const conditionWithoutSlide = isMobile || isTablet && images.length <= 2 || isComputer && images.length <= 4
    const conditionSlidesModal3 = isComputer && !isLargeScreen;

    return {
        isMobile,
        isTablet,
        isComputer,
        conditionWithoutSlide,
        conditionSlidesModal3,
        isModalCarousel4Img,
    };
}

export default useHandleImagesOnResize;
