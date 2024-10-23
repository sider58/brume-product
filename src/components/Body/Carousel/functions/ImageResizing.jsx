import { useEffect } from "react";

// Avec cette fonction nous pourrons redimensionné une image qui pourrait etre compressé par la width/height de son parent
function ImageResizing(tab, slider) {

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