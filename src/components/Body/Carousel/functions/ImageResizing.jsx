import { useEffect } from "react";
import useImages from "../../useImages";

// Fonction qui va agir dans la gestion d'images dans le carousel (images hors slides, redimensionnement d'images)
const ImageResizing = (slider, setter) => {

    const {carouselImgRoot} = useImages();
    
    /***** GESTION DES IMAGES CAROUSEL HORS USAGE *****/

    useEffect(() => {
        // Fonction qui va s'executer s'il y'a pas assez d'images pour faire un carousel, via des classes y faire une gestion 
        const withoutSlides = () => {
            
            if(slider) {
                // S'il y'a 1 image contenu dans le carousel
                if(carouselImgRoot.length === 1) {
                    slider.classList.add("tablet-1img")
                }
        
                // S'il y'a 2 images contenu dans le carousel
                if(carouselImgRoot.length === 2) {
                    slider.classList.add("tablet-2img")
                }
    
                if(slider.querySelectorAll('.part2_slide').length === 0) {
                    slider.classList.add("img-low_no-slide")

                    if(slider.style.getPropertyValue("width") !== '') {
                        slider.style.removeProperty("width");
                    }
                }

    
                if(window.innerWidth < 720) {
                    if(slider.classList.contains("tablet-1img")) {
                        slider.classList.remove("tablet-1img")
                    }
    
                    if(slider.classList.contains("tablet-2img")) {
                        slider.classList.remove("tablet-2img")
                    }
                }

                if(window.innerWidth < 720 || window.innerWidth < 980 && slider.querySelectorAll('.part2_slide').length > 0) {
                    slider.classList.remove("img-low_no-slide");
                }
            }
        }

        withoutSlides();
        window.addEventListener('resize', withoutSlides);

        return () => window.removeEventListener('resize', withoutSlides);
    }, [slider])


    /***** INITIATION D'UNE HAUTEUR POUR CHACUNES DES IMAGES ISSU DU CAROUSEL  *****/
    
    useEffect(() => {

        // Etablit une hauteur = largeur de la première image du carousel, pour que chaque image soit assez carré 
        function initiateSliderHeight() {
    
            if(slider && window.innerWidth > 720) {
                setTimeout(() => {
                    slider.style.height = `${getComputedStyle(document.querySelector('.part2_div-image img')).width}`;                 
                })  
            }
        }
        
        initiateSliderHeight();
        window.addEventListener('resize', initiateSliderHeight); 

        return () => window.removeEventListener('resize', initiateSliderHeight)
    }, [slider])

    useEffect(() => typeof setter === "function" && setter((prev) => ({...prev, imgResizing: true})), [setter])
}

export default ImageResizing