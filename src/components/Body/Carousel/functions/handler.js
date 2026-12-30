/**
 * Découpe un tableau d'images en sous-tableaux (slides) selon le nombre d'images par slide
 * Réorganise les slides pour que la slide contenant l'image cliquée soit en première position
 * @param {string[]} images - Tableau des URLs d'images
 * @param {number} number - Nombre d'images par slide (3 ou 4)
 * @param {string|null} imgClicked - URL de l'image cliquée (optionnel)
 * @param {string} direction - Indication de la direction du carousel
 * @returns {string[][]} Tableau de slides (chaque slide est un tableau d'URLs)
 */
export const createSlideStructure = (images, number, imgClicked = null, direction = null) => {
    // Objet contenant un array qui contiendra les slides et number, le nombre d'images voulu par slides
    const slidesObj = {
        container: [],
        number: number
    };

    // Indice du slide dans lequel l'image aurait été clické
    let indexClickedSlide = null;

    // Regroupe les images dans des sous-tableaux (slides) selon number
    images.forEach((img, index, array) => {
        // Crée une nouvelle slide d'élements dès que l'itération excède number
        if(!(index % number)) {
            slidesObj.container.push(array.slice(index, index + number));
        }
        // Identifie la slide contenant l'image cliquée
        if(Object.keys(img)[0] === imgClicked) {
            indexClickedSlide = slidesObj.container.length - 1
        } 
    })

    if(imgClicked && indexClickedSlide !== null) {
        // Si carousel se dirige vers l'arrière
        if(direction === 1) {
            // Slides incluant celle qui a l'image courante et toute celles lui précèdant
            const otherSlides = slidesObj.container.slice(0, indexClickedSlide + 1) 
            // Slide à partir de laquelle le click sur la flèche a été initié
            const slideCurrentImage = slidesObj.container.filter(slide => !otherSlides.includes(slide))

            // On place les slides qui précèdaient celle courante au bout de container
            slidesObj.container = [...slideCurrentImage, ...otherSlides]
        } 
        // Si !direction ou si carousel se dirige vers l'avant
        if(!direction || direction === -1) {
            const otherSlides = slidesObj.container.slice(indexClickedSlide, slidesObj.container.length) 
            const slideCurrentImage = slidesObj.container.filter(slide => !otherSlides.includes(slide))

            // On place les slides qui suivent la courante à l'avant de container
            slidesObj.container = [...otherSlides, ...slideCurrentImage]
        }
    }
    return slidesObj;
}

/**
 * Déplace la première slide à la fin du slider
 * Utilisé pour créer un effet de défilement infini vers l'arrière
 * @param {Function} setter - Fonction setState pour mettre à jour le tableau de slides
 */
const moveFirstSlideToLast = (setter) => {
    // Nouveau tableau: premier élément envoyé à la fin
    setter(prev => ({ ...prev, container: [...prev.container.slice(1), prev.container[0]] }))
}

/**
 * Déplace la dernière slide au début du slider
 * Utilisé pour créer un effet de défilement infini vers l'avant
 * @param {Function} setter - Fonction setState pour mettre à jour le tableau de slides
 */
const moveLastSlideToFirst = (setter) => {
    // Nouveau tableau: dernier élément déplacé au début
    setter(prev => ({ ...prev, container: [prev.container.at(-1), ...prev.container.slice(0, -1)] }))
}

/**
 * Gère le clic sur la flèche précédente du carousel
 * Déplace les slides vers l'arrière et met à jour la direction
 * @param {Function} setSlidesContainer - Fonction setState pour mettre à jour les slides
 * @param {number|null} direction - Direction actuelle du carousel (1 = arrière, -1 = avant, null = initial)
 * @param {Function} setDirection - Fonction setState pour mettre à jour la direction
 */
export const handlePrevClick = (setSlidesContainer, direction, setDirection) => {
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
export const handleNextClick = (setSlidesContainer, direction, setDirection) => {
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
export const handleTransitionEnd = (setSlidesContainer, direction) => {
    // Réorganisation des slides selon la direction pour un défilement infini
    // Si direction vers l'avant, on déplace la première slide à la fin
    if(direction === -1) moveFirstSlideToLast(setSlidesContainer)
    // Si direction vers l'arrière, on déplace la dernière slide au début
    if(direction === 1) moveLastSlideToFirst(setSlidesContainer)
}