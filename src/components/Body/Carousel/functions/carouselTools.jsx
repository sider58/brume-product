import clsx from "clsx";
import { CarouselImage } from "../pages/Carousel";

/**
 * Découpe un tableau d'images en sous-tableaux (slides) selon le nombre d'images par slide
 * Réorganise les slides pour que la slide contenant l'image cliquée soit en première position
 * @param {string[]} images - Tableau des URLs d'images
 * @param {number} number - Nombre d'images par slide (3 ou 4)
 * @param {string|null} imgClicked - URL de l'image cliquée (optionnel)
 * @returns {string[][]} Tableau de slides (chaque slide est un tableau d'URLs)
 */
export const createSlideStructure = (images, number, imgClicked = null, modalDirection = null) => {
    const tab = [];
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

    // Si une image a été cliquée, déplace sa slide en première position
    if(imgClicked && slideIndex !== null) {
        if(modalDirection === 1) {
            tab.push(tab[slideIndex]);
            tab.splice(slideIndex, 1)
        } 
        if(!modalDirection || modalDirection === -1) {
            tab.unshift(tab[slideIndex]);
            tab.splice(slideIndex + 1, 1);
        }
    }
    return tab;
}

/**
 * Composant qui crée les slides du carousel, chaque slide contenant plusieurs images
 * @param {string[][]} slidesContainer - Tableau de slides (chaque slide est un tableau d'URLs)
 * @param {number} number - Nombre d'images par slide attendu (3 ou 4)
 * @param {string} className - Classe CSS pour le conteneur de slide
 * @param {string} divImgClassName - Classe CSS de base pour les images
 * @param {Object} reference - Objet pour stocker les références DOM des images
 * @param {Function|null} setImgClicked - Fonction appelée lors du clic sur une image
 * @param {Function} loadImages - Fonction appelée lors du chargement des images
 * @param {string|null} currentImgSrc - URL de l'image actuellement affichée au centre
 */
export const CreateSlide = (
    {
        slidesContainer,
        number,
        className,
        divImgClassName,
        reference,
        setImgClicked = null, 
        loadImages = () => {},
        currentImgSrc = null
    }) => (
    <>
        {/* Pour chaque sous-tableau (slide), crée un conteneur de slide */}
        {slidesContainer.length > 0 &&

            slidesContainer.map((slide, slideIndex) => (

            <div key={"carousel-slide-" + slideIndex}
                className={className + ` ${className}-n` + (slideIndex + 1)}
            >
                {/* Place chaque image à l'intérieur de la slide */}
                {slide.map((img, imgId) => {
                    // Calcul de l'indice global de l'image dans le tableau complet (pour la clé unique)
                    const globalIndex = (slideIndex * number + imgId);

                    // Classes CSS conditionnelles : image actuelle ou slide incomplète
                    const divCarouselImgStyles = clsx(divImgClassName, {
                        "pp-main-modal-carousel-div-img": img === currentImgSrc,
                        "slide-not-full": number === slide.length,
                    })

                    return (
                        <CarouselImage
                            key={"carousel-img-" + (globalIndex + 1)}
                            ref={el => reference[divImgClassName + (globalIndex + 1)] = el}
                            divClassName={divCarouselImgStyles}
                            clickFunctions={(e) => {
                                setImgClicked(e.target);
                            }}
                            src={img}
                            loadImages={loadImages}
                        />
                    );
                })}
            </div>
        ))}
    </>
);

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