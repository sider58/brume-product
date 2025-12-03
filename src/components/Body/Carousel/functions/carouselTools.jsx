
/**
 * Découpe un tableau d'images en sous-tableaux (slides) selon le nombre d'images par slide
 * Réorganise les slides pour que la slide contenant l'image cliquée soit en première position
 * @param {string[]} images - Tableau des URLs d'images
 * @param {number} number - Nombre d'images par slide (3 ou 4)
 * @param {string|null} imgClicked - URL de l'image cliquée (optionnel)
 * @returns {string[][]} Tableau de slides (chaque slide est un tableau d'URLs)
 */
export const createSlideStructure = (images, number, imgClicked = null, modalDirection = null) => {
    let tab = [];
    let slideIndex = null;

    // Regroupe les images dans des sous-tableaux selon number
    images.forEach((img, index, array) => {
        // Crée une nouvelle slide tous les 'number' éléments
        if(!(index % number)) {
            tab.push(array.slice(index, index + number));
        }
        // Identifie la slide contenant l'image cliquée
        if(img === imgClicked) {
            slideIndex = tab.length - 1
        } 
    })

    // Si une image a été cliquée, déplace sa slide en première position (selon direction)
    if(imgClicked && slideIndex !== null) {
        // Si carousel se dirige vers l'arrière
        if(modalDirection === 1) {
            const firstSlides = tab.slice(0, slideIndex + 1) 
            const lastSlides = tab.filter(slide => !firstSlides.includes(slide))

            // On place les slides qui précèdaient celle clické au bout de tab
            tab = [...lastSlides, ...firstSlides]
        } 
        // Si !carousel ou si carousel se dirige vers l'avant
        if(!modalDirection || modalDirection === -1) {
            const lastSlides = tab.slice(slideIndex, tab.length) 
            const firstSlides = tab.filter(slide => !lastSlides.includes(slide))

            // On place les slides qui suivent celle clické à l'avant de tab
            tab = [...lastSlides, ...firstSlides]
        }
    }
    return tab;
}

/**
 * Déplace la première slide à la fin du slider
 * Utilisé pour créer un effet de défilement infini vers l'arrière
 * @param {Function} setter - Fonction setState pour mettre à jour le tableau de slides
 */
const moveFirstSlideToLast = (setter) => {
    setter(prev => {
        const newArray = [...prev];
        newArray.push(newArray.shift()); // Premier élément envoyé à la fin
        return newArray;
    })
}

/**
 * Déplace la dernière slide au début du slider
 * Utilisé pour créer un effet de défilement infini vers l'avant
 * @param {Function} setter - Fonction setState pour mettre à jour le tableau de slides
 */
const moveLastSlideToFirst = (setter) => {
    setter(prev => {
        const newArray = [...prev];
        newArray.unshift(newArray.pop()); // Dernier élément déplacé au début
        return newArray;
    })
}

/**
 * Gère le clic sur la flèche précédente du carousel
 * Déplace les slides vers l'arrière et met à jour la direction
 * @param {Function} setSlidesContainer - Fonction setState pour mettre à jour les slides
 * @param {number|null} direction - Direction actuelle du carousel (1 = arrière, -1 = avant, null = initial)
 * @param {Function} setDirection - Fonction setState pour mettre à jour la direction
 */
export const actionOnPrevClick = (setSlidesContainer, direction, setDirection) => {

    // Si pas de direction ou direction vers l'avant, on passe en mode arrière
    if(!direction || direction === -1) {
        // Le carousel se dirige maintenant vers l'arrière
        setDirection(1)
        // La slide courante est donc déplacé en dernier au sein du slider
        moveFirstSlideToLast(setSlidesContainer)
    }
}

/**
 * Gère le clic sur la flèche suivante du carousel
 * Déplace les slides vers l'avant et met à jour la direction
 * @param {Function} setSlidesContainer - Fonction setState pour mettre à jour les slides
 * @param {number|null} direction - Direction actuelle du carousel (1 = arrière, -1 = avant, null = initial)
 * @param {Function} setDirection - Fonction setState pour mettre à jour la direction
 */
export const actionOnNextClick = (setSlidesContainer, direction, setDirection) => {

    // Si le carousel va vers l'arrière, on réorganise d'abord
    if(direction === 1) {
        // On déplace la dernière slide au début pour préparer le défilement
        moveLastSlideToFirst(setSlidesContainer)
    }
    // La carousel se dirige maintenant vers l'avant
    setDirection(-1)
}


/**
 * Gère la fin de la transition CSS du slider
 * Réorganise les slides pour maintenir un défilement infini sans saut visuel
 * Cette fonction est appelée après que la transition CSS soit terminée
 * @param {Function} setSlidesContainer - Fonction setState pour mettre à jour les slides
 * @param {number|string|null} direction - Direction du carousel (1 = arrière, -1 ou '-1' = avant, null = initial)
 */
export const actionOnTransitionEnd = (setSlidesContainer, direction) => {
    
    // Réorganisation des slides selon la direction pour un défilement infini
    // Si direction vers l'avant ou pas de direction, on déplace la première slide à la fin
    !direction || direction === -1 
        && moveFirstSlideToLast(setSlidesContainer)
    // Si direction vers l'arrière, on déplace la dernière slide au début
    direction === 1 &&
        moveLastSlideToFirst(setSlidesContainer)
}