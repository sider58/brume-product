// Fonction qui va nous permettre de parmétrer avec le nombre total de slides la largeur ou la hauteur du slider et le flex-basis des slides selon certaines conditions
function SlideParameters(slider, slides) {

    const mainSlider = document.querySelector('.part2_slider');
    const modalSlider = document.querySelector('.pp-slider-left-template');

    // Si c'est l'un des slide hors modal ou modal et que la fenêtre de largeur d'écran est inférieur ou égale à 980px, alors:
    // SOUCIS D'INCOHERENCE A GERER A LA DEUXIEME CONDITION, QUAND ON GERERA LE MODAL CAROUSEL
    if(slider == mainSlider && window.innerWidth > 720 || slider == modalSlider && window.innerWidth <= 980) {
    
        if(slides.length > 0) {
            // On attribue au slider une width de xfois la quantité de slides
            // Pour que chaque slide ait 100% d'espace et que le slider puisse les contenir entiérement
            slider.style.width = parseInt("100%", 10) * slides.length + "%";


            // Ici on attribue à chaque block d'image par slide non rempli une classe qui permettra de les recentrer
            slides.forEach(slide => {
                const arrayDivImg = Array.from(slide.children);

                // S'il y'a moins de 2 blocks d'images
                if(window.innerWidth > 720 && window.innerWidth <= 980 && arrayDivImg.length < 2) {
                    arrayDivImg.forEach(divImg => divImg.classList.add("slide-not-full"));
                } 

                // S'il y'a moins de 4 blocks d'images
                if(window.innerWidth > 980 && arrayDivImg.length < 4) {
                    arrayDivImg.forEach(divImg => divImg.classList.add("slide-not-full"));
                } 
            })
        }

        // Resizing du slider pour une image sur tout le carousel
        if(document.querySelectorAll('.part2_div-image').length === 1) {
            slider.style.width = "25%";
        }

        // Resizing du slider pour moins de 4 images sur tout le carousel
        if(document.querySelectorAll('.part2_div-image').length >= 2 && document.querySelectorAll('.part2_div-image').length < 4) {
            slider.style.width = "66%";
        }
    }

    // Si c'est l'un des slides modal et que la fenêtre de largeur d'écran est supérieur à 980px
    if(slider == modalSlider && window.innerWidth > 980) {

        // La même chose qu'en haut mais cette fois ci avec la hauteur car ce slider est vertical
        slider.style.height = parseInt("100%", 10) * slides.length + "%";
    }
    
    // Pour chacune des slides leurs attribuer un flexBasis égale au pourcentage de la quantité de slides
    // Un pourcentage qui leurs permet d'avoir 100% de leurs taille initiale, à l'instar de width
    slides.forEach(div => {
        if(window.innerWidth > 980) {

            div.style.flexBasis = parseInt("100%", 10) / parseInt(slides.length, 10) + "%";
        }
    }) 
}

export default SlideParameters