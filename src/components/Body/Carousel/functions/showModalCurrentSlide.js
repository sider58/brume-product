// Fonction qui va basculer le carousel vers le slide contenant l'image courrament affiché
const showModalCurrentSlide = (slider, slides, img) => {

    const closestSlide = img.closest('.pp-slide-modal');
    const slidesAboveCurrent = [];

    slides.forEach((slide, index) => {
        const allSlides = slider.children;
        const currentSlideIndex = Array.from(allSlides).findIndex(child => child.classList[1] == closestSlide.classList[1]);

        index < currentSlideIndex && slidesAboveCurrent.push(slide);
    })

    slidesAboveCurrent.forEach(slide => slider.append(slide))
}

export default showModalCurrentSlide;