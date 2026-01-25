import { useState, useEffect } from "react";


// États pour suivre le chargement des images
export const useCarouselImagesLoading = (imgLoadedCount, carouselImages) => {
    // imagesLoaded sera un booléen indiquant si nos images ont été chargés
    const [imagesLoaded, setImagesLoaded] = useState(false);
    // state qui va nous permettre d'afficher les images et d'interrompre le loading si true
    const [loadingImgComplete, setLoadingImgComplete] = useState(false);
    
    // MAJ de imagesLoaded
    useEffect(() => {
        console.log(imgLoadedCount, carouselImages.length)
        setImagesLoaded(imgLoadedCount === carouselImages.length)
    }, [imgLoadedCount])
    
    // Timer dès que toutes nos images sont chargés pour ensuite les afficher
    useEffect(() => {
        console.log(imagesLoaded)
        if(imagesLoaded) {
            const timer = setTimeout(() => {
                setLoadingImgComplete(true); 
            }, 1500);
            
            return () => clearTimeout(timer);
        }
    }, [imagesLoaded]);

    return {
        imagesLoaded,
        setImagesLoaded,
        loadingImgComplete,
        setLoadingImgComplete
    }
}

/**
 * Découpe un tableau d'images en sous-tableaux (slides) selon le nombre d'images par slide
 * Réorganise les slides pour que la slide contenant l'image cliquée soit en première position
 * @param {string[]} images - Tableau des URLs d'images
 * @param {number} number - Nombre d'images par slide (3 ou 4)
 * @param {string|null} imgClicked - URL de l'image cliquée (optionnel)
 * @returns {string[][]} Tableau de slides (chaque slide est un tableau d'URLs)
 */
export const createSlideStructure = (images, number, imgClicked = null, modalDirection = null) => {
    // Objet contenant un array qui contiendra les slides et number, le nombre d'images voulu par slides
    const slidesObj = {
        container: [],
        number: number
    };

    // Indice sur la slide de l'image qui aurait été clické
    let indexClickedSlide = null;

    // Regroupe les images dans des sous-tableaux (slides) selon number
    images.forEach((img, index, array) => {
        // Crée une nouvelle slide d'élements dès que l'itération excède number
        if(!(index % number)) {
            slidesObj.container.push(array.slice(index, index + number));
        }
        console.log(imgClicked)
        // Identifie la slide contenant l'image cliquée
        if(Object.keys(img)[0] === imgClicked) {
            indexClickedSlide = slidesObj.container.length - 1
        } 
    })

    if(imgClicked && indexClickedSlide !== null) {
        // Si carousel se dirige vers l'arrière
        if(modalDirection === 1) {
            // Slide vers laquelle on se dirige et celles qui suivent jusqu'au bout du container
            const slideFollowingAndOthers = slidesObj.container.slice(0, indexClickedSlide + 1) 
            // Slide à partir de laquelle le click a été initié
            const slideToBeReplaced = slidesObj.container.filter(slide => !slideFollowingAndOthers.includes(slide))

            // On place les slides qui précèdaient celle clické au bout de container
            slidesObj.container = [...slideToBeReplaced, ...slideFollowingAndOthers]
            console.log("1", slidesObj)
        } 
        // Si !direction ou si carousel se dirige vers l'avant
        if(!modalDirection || modalDirection === -1) {
            const slideFollowingAndOthers = slidesObj.container.slice(indexClickedSlide, slidesObj.container.length) 
            const slideToBeReplaced = slidesObj.container.filter(slide => !slideFollowingAndOthers.includes(slide))

            // On place les slides qui suivent celle clické à l'avant de container
            slidesObj.container = [...slideFollowingAndOthers, ...slideToBeReplaced]
            console.log("! || -1", slidesObj)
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
    setter(prev => {
        const newArray = prev.container;
        newArray.push(newArray.shift()); // Premier élément envoyé à la fin
        return {container: newArray, ...prev};
    })
}

/**
 * Déplace la dernière slide au début du slider
 * Utilisé pour créer un effet de défilement infini vers l'avant
 * @param {Function} setter - Fonction setState pour mettre à jour le tableau de slides
 */
const moveLastSlideToFirst = (setter) => {
    setter(prev => {
        const newArray = prev.container;
        newArray.unshift(newArray.pop()); // Dernier élément déplacé au début
        return {container: newArray, ...prev};
    })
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
    // Si direction vers l'avant ou pas de direction, on déplace la première slide à la fin
    !direction || direction === -1 
        && moveFirstSlideToLast(setSlidesContainer)
    // Si direction vers l'arrière, on déplace la dernière slide au début
    direction === 1 &&
        moveLastSlideToFirst(setSlidesContainer)
}