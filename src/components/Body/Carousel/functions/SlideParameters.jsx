// Fonction qui va nous permettre de parmétrer avec le nombre total de slides la largeur ou la hauteur du slider et le flex-basis des slides selon certaines conditions
function SlideParameters(slider, slides) {

    const mainSlider = document.querySelector('.part2_slider');
    const modalSlider = document.querySelector('.pp-slider-modal');
    

    if(slides.length > 0) {
    
        if(slider == mainSlider && window.innerWidth > 720 || slider == modalSlider && window.innerWidth <= 980) {
            // On attribue au slider une width de xfois la quantité de slides
            // Pour que chaque slide ait 100% d'espace et que le slider puisse les contenir entiérement
            
            if(getComputedStyle(slider).width !== (parseInt("100%", 10) * slides.length + "%")) {
                slider.style.width = parseInt("100%", 10) * slides.length + "%";
            }

            // Ici on attribue à chaque block d'image par slide non rempli une classe qui permettra de les recentrer
            slides.forEach(slide => {
                const arrayDivImg = Array.from(slide.children);

                // S'il y'a moins de 2 blocks d'images
                if(window.innerWidth > 720 && window.innerWidth <= 980 && arrayDivImg.length < 2 || window.innerWidth > 980 && arrayDivImg.length < 4) {
                    arrayDivImg.forEach(divImg => {
                        if(!(divImg.classList.contains("slide-not-full"))) {
                            divImg.classList.add("slide-not-full");
                        }   
                    });
                }
            })

            if(window.innerWidth > 980) {
    
                // Resizing du slider pour une image sur tout le carousel
                if(document.querySelectorAll('.part2_div-image').length === 1) {
                    if(getComputedStyle(slider).width !== "33%") {
                        slider.style.width = "33%";
                    }
                }
        
                // Resizing du slider s'il y'a entre 2 et 3 images sur tout le carousel
                if(document.querySelectorAll('.part2_div-image').length >= 2 && document.querySelectorAll('.part2_div-image').length < 4) {
                    if(getComputedStyle(slider).width !== "69%") {
                        slider.style.width = "69%";
                    }
                }
            }
        }
        
        // Si c'est l'un des slides modal et que la fenêtre de largeur d'écran est supérieur à 980px
        if(slider == modalSlider && window.innerWidth > 980) {
            if(getComputedStyle(slider).height !== parseInt("100%", 10) * slides.length + "%") {

                // La même chose qu'en haut mais cette fois ci avec la hauteur car ce slider est vertical
                slider.style.height = parseInt("100%", 10) * slides.length + "%";
            }
        }
        
        // Pour chacune des slides leurs attribuer un flexBasis égale au pourcentage de la quantité de slides
        // Un pourcentage qui leurs permet d'avoir 100% de leurs taille initiale, à l'instar de width
        slides.forEach(div => {
            if(window.innerWidth > 980) {
                
                if(getComputedStyle(div).flexBasis !== parseInt("100%", 10) / parseInt(slides.length, 10) + "%") {

                    div.style.flexBasis = parseInt("100%", 10) / parseInt(slides.length, 10) + "%";
                }
            }
        }) 
    }
}

export default SlideParameters