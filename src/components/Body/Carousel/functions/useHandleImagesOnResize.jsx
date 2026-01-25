import { useCallback } from "react";
import { useEffect, useState } from "react";

// Hook personnalisé pour gérer le redimensionnement et l'affichage des images du carousel
function useHandleImagesOnResize(images = []) {

    // Etats pour déterminer le type d'appareil/configuration en fonction de la largeur de la fenêtre
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 720);
    const [isTablet, setIsTablet] = useState(window.innerWidth <= 980 && window.innerWidth > 720);
    const [isComputer, setIsComputer] = useState(window.innerWidth > 980);
    const [isModalCarousel4Img, setIsModalCarousel4Img] = 
        useState(window.innerWidth >= 1995 || window.innerWidth <= 980 && window.innerWidth > 720);

    // Gère le changement de taille de la fenêtre et met à jour les états
    const handleResize = useCallback(() => {
        // Mobile
        window.innerWidth <= 720
        ? setIsMobile(true)
        : setIsMobile(false)

        // Tablette
        window.innerWidth <= 980 && window.innerWidth > 720
        ? setIsTablet(true)
        : setIsTablet(false)

        // Ordinateur et +
        window.innerWidth > 980 
        ? setIsComputer(true) 
        : setIsComputer(false)
        
        // Pour la configuration du modalCarousel qui pourrait contenir 4 images
        window.innerWidth >= 1995 || window.innerWidth <= 980 && window.innerWidth > 720
        ? setIsModalCarousel4Img(true)
        : setIsModalCarousel4Img(false)
    });

    // Ajoute/retire l'écouteur d'événement resize
    useEffect(() => {
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    
    // Conditions pour le rendu des slides
    const conditionWithoutSlides = isMobile || isTablet && images.length <= 2 || isComputer && images.length <= 4
    const conditionSlidesModal3 = isComputer && window.innerWidth < 1995;

    return {
        isTablet,
        isComputer,
        conditionWithoutSlides,
        conditionSlidesModal3,
        isModalCarousel4Img,
    };
}

export default useHandleImagesOnResize;
