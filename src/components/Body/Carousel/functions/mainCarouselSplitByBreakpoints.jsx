import SlideInitiator from "./SlideInitiator";

// Fonction qui va nous permettre de gérer les slides du carousel au resizing de la fenetre
function mainCarouselSplitByBreakpoints(slider) {

    // Fonction qui va nous permettre de déplacer les block images des slides vers le slider
    function moveBlocksToSlider() {

        if(slider.querySelectorAll('.part2_slide').length > 0) {

            Array.from(slider.querySelectorAll('.part2_slide')).forEach(slide => {
                const slideChilds = slide.children;

                Array.from(slideChilds).forEach(blockImg => {
                    slider.appendChild(blockImg);
                })

                slider.removeChild(slide)
            })
        }
    }

    // Fonction qui va gérer les déplacements blockImg/slide à l'intérieur du slider
    function handleSliderMutations(newId, nbBlocks, idToBeRemoved) {
        
        // newId va nous permettre d'identifier un certain nombres d'images par slide
        if(!(slider.classList.contains(newId))) {

            // Transfert (si nécessaire)
            moveBlocksToSlider();

            const divImg = slider.querySelectorAll('.part2_div-image')

            // On créer des slides seulement si un certain seuil d'images l'impose
            if(divImg.length > nbBlocks) {
                SlideInitiator(slider.querySelectorAll('.part2_div-image'), nbBlocks, "part2_slide", '.part2_slider');
            }

            // Mutation terminé, slider est taggé avec un nouvel identifiant
            slider.classList.add(newId)
        }   

        // On retire la classe du slider qui contenait un identifiant qui n'est plus conforme
        if(slider.classList.contains(idToBeRemoved)) {
            slider.classList.remove(idToBeRemoved)
        }
    }

    // Au dessous de 720px le carousel est censé etre inactif
    if(window.innerWidth <= 720) {

        if(slider.classList.contains("2-img")) {
            slider.classList.remove("2-img");
        }

        if(slider.classList.contains("4-img")) {
            slider.classList.remove("4-img");
        }

        // Retrait de toute animation au niveau du slider
        slider.classList.add("p2-slider-no-trans")
        slider.removeAttribute("style");

        // Blocks d'images déplacé du slide au slider
        moveBlocksToSlider()
    }

    if(window.innerWidth > 720) {

        // La transition prévu doit avoir lieu
        if(slider.classList.contains("p2-slider-no-trans")) {
            slider.classList.remove("p2-slider-no-trans");
        }
    }

    if(window.innerWidth > 720 && window.innerWidth <= 980) {

        // Cette fonction fait en sorte que les slides contiennent 2 block d'images en toute circonstances
        handleSliderMutations("2-img", 2, "4-img")
    }

    if(window.innerWidth > 980) {
        console.log(">980")

        // Cette fonction fait en sorte que les slides contiennent 4 block d'images en toute circonstances
        handleSliderMutations("4-img", 4, "2-img") 
    }
}

export default mainCarouselSplitByBreakpoints