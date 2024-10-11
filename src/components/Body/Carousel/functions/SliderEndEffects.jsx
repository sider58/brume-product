// direction va nous indiquer la direction du carousel,
// si c'est positif il se dirige vers l'arrière
// si c'est négatif il se dirige vers l'avant
let direction;

// Cette fonction s'executera directement via écouteur d'évènements à la fin de chacune des transitions du slider, elle a le dernier mot sur le placement des enfants au sein du slider
function SliderEndEffects(slider, currentSlide) {

    // Si direction est (strictement égale à -1), alors:
    if(direction === -1) {
        
        // Déplacer le premier enfant du slider et le placer en tant que dernier de celui-ci
        slider.appendChild(slider.firstElementChild);
        
        // Au premier enfant du slider on lui ajoute la classe le définissant comme la slide courante
        slider.firstElementChild.classList.add(currentSlide);
        
        // Au dernier enfant du slider on lui retire sa classe le définissant comme la slide courante
        slider.lastElementChild.classList.remove(currentSlide);
    } 
    
    else {

        // Déplacer le dernier enfant du slider et le placer en tant que premier de celui-ci
        slider.prepend(slider.lastElementChild);

        // Au premier enfant du slider on lui retire sa classe le définissant comme la slide courante 
        slider.firstElementChild.classList.remove(currentSlide);

        // Au dernier enfant du slider on lui ajoute la classe le définissant comme la slide courante
        slider.lastElementChild.classList.add(currentSlide);
    }
    
    // On retire la transition initié dans la classe du slider
    slider.style.transition = 'none';

    // On attribue la valeur "transform: translate(0)"
    slider.style.transform = 'translate(0)';

    // On règle le minuteur par défaut
    setTimeout(() => {
        // On execute à nouveau les transitions
        slider.style.transition = 'transform 1.75s ease';
    })
}

export default SliderEndEffects