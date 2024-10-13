import SlideInitiator from './functions/SlideInitiator';
import SlideParameters from './functions/SlideParameters';
import PreviousSlide from './functions/PreviousSlide';
import FollowingSlide from './functions/FollowingSlide';
import SliderEndEffects from './functions/SliderEndEffects';

function MainCarousel() {

    // Sélection des images avec classes spécifiques
    const allPPImgComplete = document.querySelectorAll('.pp-main-image, .part2_div-image img');


    /***** AJOUT D'IDENTIFIANT SUR NOS IMAGES *****/

    
    // Ajout de classes et d'attributs alt uniques à chaque image
    allPPImgComplete.forEach((img, index) => {
      img.classList.add(`pp-img-n${index + 1}`);
      img.setAttribute('alt', `pp-img-n${index + 1}`);
    });


    /***** GERER LE CAROUSEL EN FONCTION DES POINTS DE RUPTURES *****/


    const allBlockImg = document.querySelectorAll('.part2_div-image');

    if(window.innerWidth > 980) {

        // Si les images de présentation du produit sont égale ou supérieur au nombre de 5
        if(allPPImgComplete.length >= 5) {

            // Création de(s) slide(s) via SlideInitiator
            SlideInitiator(allBlockImg, 4, "part2_slide", '.part2_slider');    
        }
    }

    if(window.innerWidth > 720 && window.innerWidth <= 980) {
        
        if(allPPImgComplete.length >= 3) {
            SlideInitiator(allBlockImg, 2, "part2_slide", '.part2_slider');    
        }
    }

    // Fonction qui va nous permettre de gérer les slides du carousel au resizing de la fenetre
    function mainCarouselSplitByBreakpoints() {

        // Au dessous de 720px le carousel est censé etre inactif
        if(window.innerWidth <= 720) {

            // Retrait de toute animation au niveau du slider
            document.querySelector('.part2_slider').classList.add("p2-slider-no-trans")
            document.querySelector('.part2_slider').removeAttribute("style");

            // Les blocks images doivent etre contenu dans le slider
            if(!document.querySelector('.part2_slider > .part2_div-image')) {
            
                allBlockImg.forEach(div => {

                    // Cloner chaque div ainsi que ses enfants (grâce au paramètre true)
                    const cloneImgContainer = div.cloneNode(true);
            
                    // Les placer en tant premier enfant de 'part2_slider'
                    document.querySelector('.part2_slider').appendChild(cloneImgContainer);
                })
            }

            // Si des blocks images sont dans des slides on les retire du DOM
            if(document.querySelectorAll('.part2_slide')) {
                document.querySelectorAll('.part2_slide').forEach(div => div.remove())
            }
        }

        if(window.innerWidth <= 980 && window.innerWidth > 720) {

            if(!document.querySelector('.part2_slide') || document.querySelector('.part2_slide').childElementCount !== 2) {

                if(allPPImgComplete.length > 3) {
                    SlideInitiator(allBlockImg, 2, "part2_slide", '.part2_slider');
                }
            }

            // Pour chaque slide, si elle n'a pas d'enfant la retirer du DOM
            document.querySelectorAll('.part2_slide').forEach(div => {
                if(div.childElementCount === 0) {
                    div.remove();
                }
            })
        }

        if(window.innerWidth > 720) {

            // La transition prévu doit avoir lieu
            if(document.querySelector('.part2_slider').classList.contains("p2-slider-no-trans")) {
                document.querySelector('.part2_slider').classList.remove("p2-slider-no-trans");
            }

            // S'il y'a des block image sans parent slider on les retire du DOM
            if(document.querySelectorAll('.part2_slider > .part2_div-image')) {
                document.querySelectorAll('.part2_slider > .part2_div-image').forEach(div => div.remove());
            }
        }

        if(window.innerWidth > 980) {

            if(!document.querySelector('.part2_slide') || document.querySelector('.part2_slide').childElementCount !== 4) {

                if(allPPImgComplete.length >= 5) {
                    SlideInitiator(allBlockImg, 4, "part2_slide", '.part2_slider');
                }
            }
        }

        

        
    }

    // Exécution de la fonction ci-dessus au redimensionnement de la fenêtre d'écran
    window.addEventListener('resize', mainCarouselSplitByBreakpoints);



    /***** MISE EN PLACE DU CAROUSEL PRINCIPAL *****/


    /*** MISE AU POINT SUR LA WIDTH/HEIGHT DU SLIDER ET LE FLEX-BASIS DE(S) SLIDE(S) ***/


    // Execution de SlideParameters, qui veille à ce que le carousel soit bien aligné en tout temps, ainsi que les images
    SlideParameters(document.querySelector('.part2_slider'), document.querySelectorAll('.part2_slide'));
    window.addEventListener('resize', () => SlideParameters(document.querySelector('.part2_slider'), document.querySelectorAll('.part2_slide')));



    /***** AFFICHER/CACHER FLECHES DIRECTIONNELLES  *****/


    let part2 = document.querySelector('.part2');
    let part2Arrows = document.querySelectorAll('.pp-c-arrows');

    // Fonction qui selon certaines conditions va nous permettre d'afficher ou de cacher les flèches directionnelles
    function showArrowsOrHideThem() {

        if(allPPImgComplete.length >= 6 || window.innerWidth <= 980 && allPPImgComplete.length >= 3) {

            part2.addEventListener('mouseover', () => {

                if(window.innerWidth > 720) {
                    part2Arrows.forEach(arrows => arrows.classList.add("show-arrows"));
                }    
            })

            part2.addEventListener('mouseleave', () => {

                if(window.innerWidth > 720) {
                    part2Arrows.forEach(arrows => arrows.classList.remove("show-arrows"));
                }    
            })
        }

        else {
            part2.addEventListener('mouseover', () => {
                part2Arrows.forEach(arrows => arrows.classList.remove("show-arrows"));
            })
        }
    }

    showArrowsOrHideThem();
    window.addEventListener('resize', showArrowsOrHideThem)


    /*** ACTIONS AU CLICK SUR LES FLECHES DIRECTIONNELLES ***/


    // Flèches précèdentes et flèches suivantes
    let previousArrow = document.querySelector('.part2 .pp-left-arrow');
    let nextArrow = document.querySelector('.part2 .pp-right-arrow');
            
    // Execution au click de PreviousSlide, qui assure notre carousel de transitionner vers la slide précèdente
    previousArrow.addEventListener('click', () => PreviousSlide(document.querySelector('.part2_carousel'), document.querySelector('.part2_slider'), document.querySelectorAll('.part2_slide'), "X"));

    // Execution au click de FollowingSlide, qui assure notre carousel de transitionner vers la slide suivante
    nextArrow.addEventListener('click', () => FollowingSlide(document.querySelector('.part2_carousel'), document.querySelector('.part2_slider'), document.querySelectorAll('.part2_slide'), "X"));

    // Execution à la fin de transition de SliderEndEffects, qui gère la logistique de déplacement des élements
    document.querySelector('.part2_slider').addEventListener('transitionend', () => SliderEndEffects(document.querySelector('.part2_slider'), "part2_main-slide"));
}

export default MainCarousel