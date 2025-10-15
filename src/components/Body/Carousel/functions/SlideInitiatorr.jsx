import { CarouselImage } from "../pages/Carousel";

// Fonction utilitaire pour découper la liste d’images en sous-tableaux (slides personnalisées)
export const createSlideStructure = (images, number) => {
    const tab = [];

    // Regroupe le tableau d'images dans des sous-tableaux en fonction de 'number'
    images.forEach((img, index, array) => {
        !(index % number) &&
        tab.push(array.slice(index, index + number));
    })
    return tab;
}

// Composant qui crée les slides du carousel, chaque slide contenant plusieurs images
export const CreateSlide = (
    {slideContainer, number, className, reference, setImgClicked, loadImages}) => (
    <>
        {/* Pour chaque sous-tableau (slide), crée un conteneur de slide */}
        {slideContainer.length > 0 &&
            slideContainer.map((subArray, slideIndex, array) => (
            <div key={"slide" + slideIndex}
                className={className + " part2_slide-n" + (slideIndex + 1)}
                style={{
                    flexBasis: window.innerWidth > 980 && `${100 / number}%`,
                }}
            >
                {/* Place chaque image à l'intérieur de la slide */}
                {subArray.map((img, imgId) => {
                    // Calcul de l’indice global de l’image selon la slide
                    const globalIndex = (slideIndex * number + imgId);

                    return (
                        <CarouselImage
                            key={"img-in-slider-" + (globalIndex + 1)}
                            ref={el => reference[`part2_div-image${(globalIndex + 1)}`] = el}
                            divClassName={(subArray.length < number ? " slide-not-full" : "")}
                            imgClassName={"pp-img-n" + (globalIndex + 1)}
                            setImgClicked={(e) => setImgClicked(e.target)}
                            src={img}
                            loadImages={loadImages}
                        />
                    );
                })}
            </div>
        ))}
    </>
);

// Ajoute la première slide (courante) à la fin
const slideMovedAtEnd = (setter) => {
    setter(prev => {
        const newArray = [...prev];
        newArray.push(newArray.shift()); // Premier élément envoyé à la fin
        return newArray;
    })
}

// Ajoute la dernière slide (courante) au début
const slideMovedAtTop = (setter) => {
    console.log("slide")
    setter(prev => {
        const newArray = [...prev];
        newArray.unshift(newArray.pop()); // Dernier élément déplacé au début
        return newArray;
    })
}

// Logique sur les clics de flèches (précédent/suivant) pour faire défiler les slides
export const actionOnArrowClick = (elementClicked, slideContainer, setSlideContainer, direction, setDirection) => {

    if(slideContainer.length === 0) return;

    // Au click sur la flèche gauche, on déplace la première slide à la fin et la direction devient 1
    if(elementClicked.classList.contains("pp-prev-arrow")) {
        if(!direction || direction == '-1') {
            slideMovedAtEnd(setSlideContainer)
            setDirection('1')
        }
    }   
    // Au click sur la flèche gauche, on déplace la dernière slide au début et la direction devient -1
    if(elementClicked.classList.contains("pp-follow-arrow")) {
        if(direction == '1') {
            slideMovedAtTop(setSlideContainer)
        }
        setDirection('-1')
    }
}

// Sur la fin d'une transition (slider) au click sur une des flèches
export const actionOnTransitionEnd = (slideContainer, setSlideContainer, direction) => {
    if(slideContainer.length < 0) return
    console.log(direction)
    
    // A travers l'une des deux méthodes, 
    // on maintient la slide transitionné en l'incrustant dans le DOM dynamiquement
    !direction || direction == '-1' && 
        slideMovedAtEnd(setSlideContainer)
    direction == '1' && 
        slideMovedAtTop(setSlideContainer)
}
