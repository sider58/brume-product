// useCarousel a en son sein 3 fonctions 
function useCarousel(currentElement, carouselClass, sliderClass, slidesClass) {

    // direction va nous indiquer le sens que va prendre le carousel,
    // null = non initié
    // si c'est positif il se dirige vers l'arrière
    // si c'est négatif il se dirige vers l'avant
    let direction;


    // Au click sur la flèche gauche (précèdente)
    function PreviousSlide(translateAxis) {

        if(!direction || direction === -1) {

            // La première slide (courante) est positionné en dernière position
            currentElement[sliderClass].appendChild(currentElement[sliderClass].firstElementChild);

            // Position fixé vers l'arrière
            direction = 1;
        }

        // Ce style permet au carousel de démarrer de la droite vers la gauche
        currentElement[carouselClass].style.justifyContent = 'flex-end';    

        // Transition de la slide actuelle à celle qui la précède
        currentElement[sliderClass].style.transform = "translate" + `${translateAxis}(calc(100% / ${currentElement[sliderClass].querySelectorAll(`.${slidesClass}`).length}))`;
    }

    // Au click sur la flèche droite (suivante)
    function FollowingSlide(translateAxis) {

        if(direction === 1) {
    
            // La dernière slide (courante) est positionné en 1ère position
            currentElement[sliderClass].prepend(currentElement[sliderClass].lastElementChild)
        }
    
        // Position fixé vers l'avant
        direction = -1;
    
        // Ce style permet au carousel de démarrer de la gauche vers la droite
        currentElement[carouselClass].style.justifyContent = 'flex-start';    
    
        // Transition de la slide actuelle à celle qui la suit
        currentElement[sliderClass].style.transform = "translate" + `${translateAxis}(calc(-100% / ${currentElement[sliderClass].querySelectorAll(`.${slidesClass}`).length}))`;
    }


    // A la fin des transitions executés ci-dessus, cette fonction ancrera ces mutations
    function SliderEndEffects() {

        // Interruption des transitions et déplacements
        currentElement[sliderClass].style.transition = 'none';
        currentElement[sliderClass].style.transform = 'translate(0)';

        
        // Applications de paramètres selon la direction du carousel

        if(direction === -1) {
            
            currentElement[sliderClass].appendChild(currentElement[sliderClass].firstElementChild);
            currentElement[sliderClass].lastElementChild.classList.remove("main-slider");
            currentElement[sliderClass].firstElementChild.classList.add("main-slider");
        } 
        else {
            currentElement[sliderClass].prepend(currentElement[sliderClass].lastElementChild);
            currentElement[sliderClass].firstElementChild.classList.remove("main-slider");
            currentElement[sliderClass].lastElementChild.classList.add("main-slider");
        }

        setTimeout(() => {
            // On execute à nouveau les transitions
            currentElement[sliderClass].style.transition = 'transform 1.75s ease';
        })
    }
        
    return {
        PreviousSlide,
        FollowingSlide,
        SliderEndEffects
    }
}

export default useCarousel