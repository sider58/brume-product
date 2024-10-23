import SlideInitiator from './functions/SlideInitiator';
import SlideParameters from './functions/SlideParameters';
import ArrowsOnMouseEffects from './functions/ArrowsOnMouseEffects';
import useCarousel from './functions/UseCarousel';
import { useEffect } from 'react';

function MainCarousel(elements) {

    // METTRE EN PLACE LA GESTION DES IMAGES QUAND ELLES SONT TROP PEU NOMBREUSES POUR ETRE INCLUSES DANS UN CAROUSEL
    // POUR AVOIR DU CONTENU A AJOUTER DANS UN USEFFECT


    /***** GERER LE CAROUSEL EN FONCTION DES POINTS DE RUPTURES *****/

    useEffect(() => {

        if(window.innerWidth > 980) {
    
            // Si les images du carousel sont égale ou supérieur au nombre de 4
            if(elements.current['part2_slider'].querySelectorAll('.part2_div-image img').length >= 4) {
    
                elements.current['part2_slider'].classList.add("4-img")
    
                // Création de(s) slide(s) via SlideInitiator
                SlideInitiator(elements.current['part2_slider'].querySelectorAll('.part2_div-image'), 4, "part2_slide", '.part2_slider');    
            }
        }
    
        if(window.innerWidth > 720 && window.innerWidth <= 980) {
            
            if(elements.current['part2_slider'].querySelectorAll('.part2_div-image img').length >= 2) {
                elements.current['part2_slider'].classList.add("2-img")
    
                SlideInitiator(elements.current['part2_slider'].querySelectorAll('.part2_div-image'), 2, "part2_slide", '.part2_slider');    
            }
        }
    }, [])

    // Fonction qui va nous permettre de gérer les slides du carousel au resizing de la fenetre
    function mainCarouselSplitByBreakpoints() {

        // Fonction qui va nous permettre de déplacer les block images des slides vers un slider
        function moveBlocksToSlider() {

            Array.from(elements.current['part2_slider'].querySelectorAll('.part2_slide')).forEach(slide => {
                const slideChilds = slide.children;

                Array.from(slideChilds).forEach(blockImg => {
                    elements.current['part2_slider'].appendChild(blockImg);
                })

                elements.current['part2_slider'].removeChild(slide)
            })
        }

        // Fonction qui va gérer les déplacements slides, blockImg à l'intérieur du slider
        function handleSlideMutations(newId, nbBlocks, idToBeRemoved) {

            // newId va nous permettre d'identifier un certain nombres d'images par slide
            if(!(elements.current['part2_slider'].classList.contains(newId))) {
                
                // Si on a des slides on peut déplacer leurs contenu à l'intérieur de slider  
                if(elements.current['part2_slider'].querySelectorAll('.part2_slide').length > 0) {
                    moveBlocksToSlider();
                }

                // Dès lors, on initie le nouvelle segmentation des blocks d'images dans de nouvelles slides selon nbBlocks
                if(elements.current['part2_slider'].querySelectorAll('.part2_div-image img').length >= 4) {
                    SlideInitiator(elements.current['part2_slider'].querySelectorAll('.part2_div-image'), nbBlocks, "part2_slide", '.part2_slider');
                }

                // Mutation terminé, slider est taggé avec un nouvel identifiant
                elements.current['part2_slider'].classList.add(newId)
            }   

            // On retire la classe du slider qui contenait un identifiant qui n'est plus conforme
            if(elements.current['part2_slider'].classList.contains(idToBeRemoved)) {
                elements.current['part2_slider'].classList.remove(idToBeRemoved)
            }
        }

        // Au dessous de 720px le carousel est censé etre inactif
        if(window.innerWidth <= 720) {

            if(elements.current['part2_slider'].classList.contains("2-img")) {
                elements.current['part2_slider'].classList.remove("2-img");
            }

            if(elements.current['part2_slider'].classList.contains("4-img")) {
                elements.current['part2_slider'].classList.remove("4-img");
            }

            // Retrait de toute animation au niveau du slider
            elements.current['part2_slider'].classList.add("p2-slider-no-trans")
            elements.current['part2_slider'].removeAttribute("style");

            // Blocks d'images déplacé du slide au slider
            moveBlocksToSlider()
        }

        if(window.innerWidth > 720) {

            // La transition prévu doit avoir lieu
            if(elements.current['part2_slider'].classList.contains("p2-slider-no-trans")) {
                elements.current['part2_slider'].classList.remove("p2-slider-no-trans");
            }
        }

        if(window.innerWidth > 720 && window.innerWidth <= 980) {

            // Cette fonction fait en sorte que les slides contiennent 2 block d'images en toute circonstances
            handleSlideMutations("2-img", 2, "4-img")
        }

        if(window.innerWidth > 980) {
            // Cette fonction fait en sorte que les slides contiennent 4 block d'images en toute circonstances
            handleSlideMutations("4-img", 4, "2-img") 
        }
    }

    useEffect(() => {
        // Exécution de la fonction ci-dessus au redimensionnement de la fenêtre d'écran
        window.addEventListener('resize', mainCarouselSplitByBreakpoints);

        // Nettoyage
        return () => removeEventListener('resize', mainCarouselSplitByBreakpoints);
    }, []) 



    /***** MISE EN PLACE DU CAROUSEL PRINCIPAL *****/


    /*** MISE AU POINT SUR LA WIDTH/HEIGHT DU SLIDER ET LE FLEX-BASIS DE(S) SLIDE(S) ***/


    useEffect(() => {

        // Execution de SlideParameters, qui veille à ce que le carousel soit bien aligné en tout temps, ainsi que les images
        SlideParameters(elements.current['part2_slider'], elements.current['part2_slider'].querySelectorAll('.part2_slide'));
        window.addEventListener('resize', () => SlideParameters(elements.current['part2_slider'], elements.current['part2_slider'].querySelectorAll('.part2_slide')));
    
        // Nettoyage
        return () => {
            window.removeEventListener('resize', () => SlideParameters(elements.current['part2_slider'], elements.current['part2_slider'].querySelectorAll('.part2_slide')))
        } 
    }, [])


    /***** AFFICHER/CACHER FLECHES DIRECTIONNELLES  *****/
    
    
    useEffect(() => {
        
        // Execution de ArrowsOnMouseEffects qui régie l'affichage ou non des flèches directionnelles en fonction du survol de la souris hors/sur le carousl
        ArrowsOnMouseEffects(elements.current['part2'], elements.current['part2_slider'], elements.current['pp-c-arrows']);
        window.addEventListener('resize', ArrowsOnMouseEffects(elements.current['part2'], elements.current['part2_slider'], elements.current['pp-c-arrows']))

        // Nettoyage
        return () => {
            window.removeEventListener('resize', ArrowsOnMouseEffects(elements.current['part2'], elements.current['part2_slider'], elements.current['pp-c-arrows']))
        } 
    }, [])



    /*** ACTIONS AU CLICK SUR LES FLECHES DIRECTIONNELLES ***/

    // useCarousel relie trois fonctionnalités qui englobe la mécanique d'utilisation du carousel, au click et à la fin de transition
    const {PreviousSlide, FollowingSlide, SliderEndEffects} = useCarousel(elements.current, 'part2_carousel', 'part2_slider', 'part2_slide')

    useEffect(() => {

        // Flèches précèdentes et flèches suivantes
        let previousArrow = elements.current['pp-left-arrow'];
        let followingArrow = elements.current['pp-right-arrow'];

        // Execution au click de PreviousSlide, qui assure notre carousel de transitionner vers la slide précèdente
        previousArrow.addEventListener('click', () => PreviousSlide("X"));
    
        // Execution au click de FollowingSlide, qui assure notre carousel de transitionner vers la slide suivante
        followingArrow.addEventListener('click', () => FollowingSlide("X"));
    
        // Execution à la fin de transition de SliderEndEffects, qui gère la logistique de déplacement des élements
        elements.current['part2_slider'].addEventListener('transitionend', () => SliderEndEffects());

        // Nettoyage
        return () => {
            previousArrow.removeEventListener('click', () => PreviousSlide("X"));
            followingArrow.removeEventListener('click', () => FollowingSlide("X"));
            elements.current['part2_slider'].removeEventListener('transitionend', () => SliderEndEffects());
        }
    }, [])
}

export default MainCarousel