function useCarousel(elements, carouselClass, sliderClass, slidesClass) {

    // Voir si utiliser un useReducer ou un useState au lieu d'une variable


    // direction va nous indiquer le sens que va prendre le carousel,
    // si c'est positif il se dirige vers l'arrière
    // si c'est négatif il se dirige vers l'avant
    let direction;


    // Cette fonction s'executera directement via écouteur d'évènements au click sur la flèche gauche (précèdente)
    function PreviousSlide(translateAxis) {

        if(elements !== undefined) {

            // Si c'est le premier click sur la flèche, ou que direction est null et que slider est 'pp-slider-modal', ou que direction est null et que slider est 'part2_slider' et que son carousel ait un justify-content ne contenant pas la valeur 'flex-end' alors:
            if(!direction || direction === -1) {
    
                // Déplacer le premier enfant du slider et le placer en tant que dernier de celui-ci
                // (si la méthode appendChild détecte que l'élement est présent dans l'élement parent, il le déplace vers la fin de celui-là)
                elements[sliderClass].appendChild(elements[sliderClass].firstElementChild);
    
                // Direction devient 1
                direction = 1;
            }
        

            // Ce style permet au carousel de démarrer de la droite vers la gauche
            elements[carouselClass].style.justifyContent = 'flex-end';    
            
            // Le slider aura pour style un translate égale au pourcentage de la quantité de slides
            elements[sliderClass].style.transform = "translate" + `${translateAxis}(calc(100% / ${elements[sliderClass].querySelectorAll(`.${slidesClass}`).length}))`;
        }
    }

    // Cette fonction s'executera directement via écouteur d'évènements au click sur la flèche droite (suivante)
    function FollowingSlide(translateAxis) {

        if(elements !== undefined) {

            // Si direction est à 1 ou que direction n'est pas déclaré et que slider est 'part2_slider' et que son carousel ait un justify-content ne contenant pas la valeur 'flex-start' :
            if(direction === 1) {
        
                // Déplacer le dernier enfant de slider et le placer en tant que premier de celui-ci
                elements[sliderClass].prepend(elements[sliderClass].lastElementChild)
            }
        
            // Direction devient -1
            direction = -1;
        
            // Ce style permet au carousel de démarrer de la gauche vers la droite
            elements[carouselClass].style.justifyContent = 'flex-start';    
        
            elements[sliderClass].style.transform = "translate" + `${translateAxis}(calc(-100% / ${elements[sliderClass].querySelectorAll(`.${slidesClass}`).length}))`;
        }
    }

    // Cette fonction s'executera directement via écouteur d'évènements à la fin de chacune des transitions du slider, elle a le dernier mot sur le placement des enfants au sein du slider
    function SliderEndEffects() {

        if(elements !== undefined) {

            // Si direction est (strictement égale à -1), alors:
            if(direction === -1) {
                
                // Déplacer le premier enfant du slider et le placer en tant que dernier de celui-ci
                elements[sliderClass].appendChild(elements[sliderClass].firstElementChild);
                
                // Au premier enfant du slider on lui ajoute la classe le définissant comme la slide courante
                elements[sliderClass].firstElementChild.classList.add("main-slider");
                
                // Au dernier enfant du slider on lui retire sa classe le définissant comme la slide courante
                elements[sliderClass].lastElementChild.classList.remove("main-slider");
            } 
            
            else {
                // Déplacer le dernier enfant du slider et le placer en tant que premier de celui-ci
                elements[sliderClass].prepend(elements[sliderClass].lastElementChild);
    
                // Au premier enfant du slider on lui retire sa classe le définissant comme la slide courante 
                elements[sliderClass].firstElementChild.classList.remove("main-slider");
    
                // Au dernier enfant du slider on lui ajoute la classe le définissant comme la slide courante
                elements[sliderClass].lastElementChild.classList.add("main-slider");
            }
            
            // On retire la transition initié dans la classe du slider
            elements[sliderClass].style.transition = 'none';
    
            // On attribue la valeur "transform: translate(0)"
            elements[sliderClass].style.transform = 'translate(0)';
    
            // On règle le minuteur par défaut
            setTimeout(() => {
                // On execute à nouveau les transitions
                elements[sliderClass].style.transition = 'transform 1.75s ease';
            })
        }
    }
        
    return {
        PreviousSlide,
        FollowingSlide,
        SliderEndEffects
    }
}

export default useCarousel