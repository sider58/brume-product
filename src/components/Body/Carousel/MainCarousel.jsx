import slideInitiator from './functions/slideInitiator';
import slideParameters from './functions/slideParameters';
import useCarousel from './functions/useCarousel';
import handleCarouselByBreakpoints from './functions/handleCarouselByBreakpoints';
import { useEffect } from 'react';


function MainCarousel(elements) {
 
    // METTRE EN PLACE LA GESTION DES IMAGES QUAND ELLES SONT TROP PEU NOMBREUSES POUR ETRE INCLUSES DANS UN CAROUSEL
    // POUR AVOIR DU CONTENU A AJOUTER DANS UN USEFFECT


    /***** GERER LE CAROUSEL EN FONCTION DES POINTS DE RUPTURES *****/

    useEffect(() => {

        if(window.innerWidth > 720 && window.innerWidth <= 980) {
            
            if(elements.current['part2_slider'].querySelectorAll('.part2_div-image img').length > 2) {
                elements.current['part2_slider'].classList.add("2-img")
    
                slideInitiator(elements.current['part2_slider'].querySelectorAll('.part2_div-image'), 2, "part2_slide", '.part2_slider');    
            }
        }

        if(window.innerWidth > 980) {
    
            // Si les images du carousel sont égale ou supérieur au nombre de 4
            if(elements.current['part2_slider'].querySelectorAll('.part2_div-image img').length > 4) {
    
                elements.current['part2_slider'].classList.add("4-img")
    
                // Création de(s) slide(s) via slideInitiator
                slideInitiator(elements.current['part2_slider'].querySelectorAll('.part2_div-image'), 4, "part2_slide", '.part2_slider');    
            }
        }
    }, [])

    const {moveBlocksToSlider, handleSliderMutations} = handleCarouselByBreakpoints();

    useEffect(() => {

        const slider = elements.current['part2_slider']

        const handleCarouselByBreakpoints = () => {

            // Au dessous de 720px le carousel est censé etre inactif
            if(window.innerWidth <= 720) {
    
                if(slider.classList.contains("2-img")) {
                    slider.classList.remove("2-img");
                }
    
                if(slider.classList.contains("4-img")) {
                    slider.classList.remove("4-img");
                }

                slider.classList.add("no-slide");
    
                // Retrait de toute animation au niveau du slider
                slider.classList.add("p2-slider-no-trans")
                slider.removeAttribute("style");
    
                // Blocks d'images déplacé du slide au slider
                moveBlocksToSlider(slider, slider.querySelectorAll('.part2_slide'))
            }
    
            if(window.innerWidth > 720) {
    
                // La transition prévu doit avoir lieu
                if(slider.classList.contains("p2-slider-no-trans")) {
                    slider.classList.remove("p2-slider-no-trans");
                }
            }
    
            if(window.innerWidth > 720 && window.innerWidth <= 980) {
    
                // Cette fonction fait en sorte que les slides contiennent 2 block d'images en toute circonstances
                handleSliderMutations("4-img", slider, "2-img", slider.querySelectorAll('.part2_slide'), slider.querySelectorAll('.part2_div-image'), 2)
            }
    
            if(window.innerWidth > 980) {
    
                // Cette fonction fait en sorte que les slides contiennent 4 block d'images en toute circonstances
                handleSliderMutations("2-img", slider, "4-img", slider.querySelectorAll('.part2_slide'), slider.querySelectorAll('.part2_div-image'), 4) 
            }
        }


        // Cette fonction va s'assurer de la bonne disposition du carousel au redimensionnement de la fenetre de largeur d'écran
        window.addEventListener('resize', () => handleCarouselByBreakpoints());

        // Nettoyage
        return () => removeEventListener('resize', () => handleCarouselByBreakpoints());
    }, [elements]) 



    /***** MISE EN PLACE DU CAROUSEL PRINCIPAL *****/

    /*** MISE AU POINT SUR LA WIDTH/HEIGHT DU SLIDER ET LE FLEX-BASIS DE(S) SLIDE(S) ***/

    useEffect(() => {

        // Execution de slideParameters, qui veille à ce que le carousel soit bien aligné en tout temps, ainsi que les images
        slideParameters(elements.current['part2_slider'], elements.current['part2_slider'].querySelectorAll('.part2_slide'));
        window.addEventListener('resize', () => slideParameters(elements.current['part2_slider'], elements.current['part2_slider'].querySelectorAll('.part2_slide')));
    
        // Nettoyage
        return () => window.removeEventListener('resize', () => slideParameters(elements.current['part2_slider'], elements.current['part2_slider'].querySelectorAll('.part2_slide')))
    }, [])



    /*** AFFICHER/CACHER LES FLECHES DIRECTIONNELLES  ***/
    
    useEffect(() => {
        
        // Gère l'affichage des flèches directionnelles au survol de la souris sur le carousl
        function ArrowsOnMouseOver(slider, arrowsParent) {

            if(slider.querySelectorAll('.part2_slide').length > 0) {
    
                arrowsParent.classList.add("show-arrows");
            }
        }

        // Gère la disparition des flèches directionnelles dès le départ du survol de la souris hors du carousl
        function ArrowsOnMouseLeave(slider, arrowsParent) {

            if(slider.querySelectorAll('.part2_slide').length > 0) {
            
                arrowsParent.classList.remove("show-arrows");
            }
        }

        elements.current['part2_carousel'].addEventListener('mouseover', () => ArrowsOnMouseOver(elements.current['part2_slider'], elements.current['pp-c-arrows']));
        elements.current['part2_carousel'].addEventListener('mouseleave', () => ArrowsOnMouseLeave(elements.current['part2_slider'], elements.current['pp-c-arrows']));

        
        // Nettoyage
        return () => {
            elements.current['part2_carousel'].removeEventListener('mouseover', () => ArrowsOnMouseOver(elements.current['part2_slider'], elements.current['pp-c-arrows']))
            elements.current['part2_carousel'].removeEventListener('mouseleave', () => ArrowsOnMouseLeave(elements.current['part2_slider'], elements.current['pp-c-arrows']))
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