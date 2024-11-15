import slideInitiator from "./slideInitiator";

// Fonction qui va nous permettre de gérer les slides du carousel au resizing de la fenetre
function handleCarouselByBreakpoints() {

    // Fonction qui va nous permettre de déplacer les block images des slides vers le slider
    function moveBlocksToSlider(slider, slide) {

        if(slide.length > 0) {

            Array.from(slide).forEach(element => {
                
                const slideChilds = element.children;

                Array.from(slideChilds).forEach(blockImg => {
                    slider.appendChild(blockImg);
                })

                slider.removeChild(element)
            })
        }
    }

    // Fonction qui va gérer les déplacements blockImg/slide à l'intérieur du slider
    function handleSliderMutations(idToBeRemoved, slider, newId, slides, divImg, nbBlocks) {
        
        // On retire la classe du slider qui contient l'identifiant courant
        if(slider.classList.contains(idToBeRemoved)) {
            slider.classList.remove(idToBeRemoved)
        }

        // newId nous permettra d'inserer un certain nombres d'images voulu par slide
        if(!(slider.classList.contains(newId))) {

            // Transfert (si nécessaire)
            moveBlocksToSlider(slider, slides);

            // Récuperation de classes pour slideInitiator

            const sliderClass = slider.classList[0];
            const slideClass = slider.classList.contains("no-slide")
            ? "part2_slide"
            : slides[0].classList[0];
                
            slider.classList.contains("no-slide") && slider.classList.remove("no-slide")

            // On créer des slides seulement si un certain seuil d'images l'impose
            if(divImg.length > nbBlocks) {
                slideInitiator(divImg, nbBlocks, slideClass, `.${sliderClass}`);
            }

            // Mutation terminé, slider est taggé avec un nouvel identifiant
            slider.classList.add(newId)
        }   
    }


    return {
        moveBlocksToSlider,
        handleSliderMutations
    }
}

export default handleCarouselByBreakpoints