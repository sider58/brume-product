// direction va nous indiquer la direction du carousel,
// si c'est positif il se dirige vers l'arrière
// si c'est négatif il se dirige vers l'avant
let direction;

// Cette fonction s'executera directement via écouteur d'évènements au click sur la flèche droite (suivante)
function FollowingSlide(carousel, slider, slides, translateAxis) {

    // Si incr n'est pas égale à 1 ou que direction n'est pas déclaré et que slider est 'part2_slider' et que son carousel ait un justify-content ne contenant pas la valeur 'flex-start' :
    if(direction === 1 || !direction && slider == document.querySelector('.part2_slider') && getComputedStyle(document.querySelector('.part2_carousel')).justifyContent !== "flex-start") {

        // Déplacer le dernier enfant de slider et le placer en tant que premier de celui-ci
        slider.prepend(slider.lastElementChild)
    }

    // Direction devient -1
    direction = -1;

    // Le carousel aura pour style "justify-content: flex-end" pour pour qu'il commence à partir de la droite vers la gauche
    carousel.style.justifyContent = 'flex-start';    

    // Le slider aura pour style un translate égale au pourcentage de la quantité de slides
    slider.style.transform = "translate" + `${translateAxis}(calc(-100% / ${slides.length}))`;
}

export default FollowingSlide