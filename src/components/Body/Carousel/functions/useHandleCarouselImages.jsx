import { useEffect, useState } from "react";

// Hook personnalisé pour gérer le redimensionnement et l'affichage des images du carousel
function useHandleCarouselImages(images, carouselElements, imagesLoaded) {

    // Etats pour déterminer le type d'appareil en fonction de la largeur de la fenêtre
    const [isComputer, setIsComputer] = useState(window.innerWidth > 980);
    const [isTablet, setIsTablet] = useState(window.innerWidth <= 980 && window.innerWidth > 720);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 720);

    // Etat pour stocker la largeur de la fenêtre
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    // Gère le changement de taille de la fenêtre et met à jour les états
    const handleResize = () => {
        console.log("isMobile: " + isMobile, "isTablet: " + isTablet, ", isComputer: " + isComputer)

        window.innerWidth > 980 
        ? setIsComputer(true) 
        : setIsComputer(false)

        window.innerWidth <= 980 && window.innerWidth > 720
        ? setIsTablet(true)
        : setIsTablet(false)

        window.innerWidth <= 720
        ? setIsMobile(true)
        : setIsMobile(false)

        setWindowWidth(window.innerWidth);
    };

    // Ajoute/retire l'écouteur d'événement resize
    useEffect(() => {
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, [isTablet, isComputer, isMobile]);
    
    // Conditions pour le rendu des slides selon la taille d'écran et le nombre d'images
    const conditionSlidesTablet = isTablet && images.length > 4;
    const conditionSlidesComputer = isComputer && images.length > 4;
    const conditionWithoutSlides = isMobile || images.length <= 4

    // Etat pour la hauteur du carousel
    const [carouselHeight, setCarouselHeight] = useState("");

    useEffect(() => console.log(carouselHeight), [carouselHeight])

    // Met à jour la hauteur du carousel en fonction de la largeur de sa 1ère image
    useEffect(() => {
        if(imagesLoaded && windowWidth > 720) {
            setTimeout(() => {
               setCarouselHeight(getComputedStyle(carouselElements.current['part2_div-image1']).width)
            })
        }
    }, [imagesLoaded, carouselElements, windowWidth])

    // Retourne les conditions et la hauteur pour le composant Carousel
    return {
        conditionWithoutSlides,
        conditionSlidesTablet,
        conditionSlidesComputer,
        carouselHeight,
        windowWidth
    };
}

export default useHandleCarouselImages;
