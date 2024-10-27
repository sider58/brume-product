import { useEffect } from "react";

// Avec cette fonction nous pourrons redimensionné une image qui pourrait etre compressé par la width/height de son parent
function ImageResizing(tab, slider) {


    useEffect(() => {
        
        // Fonction qui va venir ajouter des classes qui vont contribuer à la bonne disposition du carousel
        function withoutSlides() {
            
            if(slider) {
                if(tab.length === 1) {
                    slider.classList.add("tablet-1img")
                }
        
                if(tab.length === 2) {
                    slider.classList.add("tablet-2img")
                }
    
                if(slider.querySelectorAll('.part2_slide').length === 0) {
                    slider.classList.add("no-slide")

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
                    slider.classList.remove("no-slide");
                }
            }
        }

        withoutSlides();
        window.addEventListener('resize', withoutSlides);

        return () => window.removeEventListener('resize', withoutSlides);

    }, [slider, tab])



    useEffect(() => {

        tab.forEach(obj => {
            
            const img = obj.img
    
            // Redimensionnement selon leurs dimension originel
            if(obj.nativeWidth > obj.nativeHeight) {
                img.style.padding = "1.75vw 0";
            }
    
            if(obj.nativeHeight > obj.nativeWidth) {
                img.style.padding = "0 1.75vw";
            }
        });
    }, [tab])


    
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
}

export default ImageResizing