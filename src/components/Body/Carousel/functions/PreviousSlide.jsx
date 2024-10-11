// incr va nous indiquer le nombre de fois qu'une action (click ou transition) a été enclenchée 
let incr = 0;

// direction va nous indiquer la direction du carousel,
// si c'est positif il se dirige vers l'arrière
// si c'est négatif il se dirige vers l'avant
let direction;

// Cette fonction s'executera directement via écouteur d'évènements au click sur la flèche gauche (précèdente)
function PreviousSlide(carousel, slider, slides, translateAxis) {

    // Incrémentation de incr
    incr++;

    // Si incr est (strictement) égale à 1, ou que direction est null et que slider est 'pp-slider-left-template', ou que direction est null et que slider est 'part2_slider' et que son carousel ait un justify-content ne contenant pas la valeur 'flex-end' alors:
    if(incr === 1 || direction === -1 || !direction && slider == document.querySelector('.pp-slider-left-template') || !direction && slider == document.querySelector('.part2_slider') && getComputedStyle(document.querySelector('.part2_carousel')).justifyContent !== "flex-end") {

        // Déplacer le premier enfant du slider et le placer en tant que dernier de celui-ci
        // (si la méthode appendChild détecte que l'élement est présent dans l'élement parent, il le déplace vers la fin de celui-là)
        slider.appendChild(slider.firstElementChild);

        // Direction devient 1
        direction = 1;
    }

    // Le carousel aura pour style "justify-content: flex-end" pour pour qu'il commence à partir de la droite vers la gauche
    carousel.style.justifyContent = 'flex-end';    
    
    // Le slider aura pour style un translate égale au pourcentage de la quantité de slides
    slider.style.transform = "translate" + `${translateAxis}(calc(100% / ${slides.length}))`;
}

export default PreviousSlide