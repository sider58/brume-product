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

                if(allPPImgComplete.length > 5) {
                    SlideInitiator(allBlockImg, 4, "part2_slide", '.part2_slider');
                }
            }
        }

        

        
    }

    // Exécution de la fonction ci-dessus au redimensionnement de la fenêtre d'écran
    // window.addEventListener('resize', mainCarouselSplitByBreakpoints);



    /***** MISE EN PLACE DU CAROUSEL PRINCIPAL *****/

    /*** REGULATION DE LA HAUTEUR SELON LA SLIDE QUI A LE PLUS GRAND NOMBRE D'IMAGES ***/


    // Pour chacune des slides
    document.querySelectorAll('.part2_slide:not(.part2_slide:first-of-type)').forEach(slide => {

        
        // Si la fenêtre d'écran est supérieur à 980px et que le slide compte moins de 4 enfants ou,
        // si la fenêtre d'écran est supérieur à 720px, inférieur ou égale à 980px et qu'elle compte (strictement) un enfant
        if(window.innerWidth > 980 && slide.childElementCount <= 4 || window.innerWidth > 720 && window.innerWidth <= 980 && slide.childElementCount <= 2) {

            
            
            // On initialise la fonction initiateSliderHeight, surtout pour la réutiliser avec l'écouteur d'évènement au resize sur window
            function initiateSliderHeight() {
                console.log(slide.childElementCount, slide)

                // On règle le minuteur par défaut:
                setTimeout(() => {

                    // On attribue via style, une hauteur variable à celle de la largeur du premier élement : 'part2_div-image'
                    // (tout les élements 'part2_div-image img' ont la même largeur)
                    document.querySelector('.part2_slider').style.height = `${getComputedStyle(document.querySelector('.part2_div-image img')).width}`;                 
                })  
            }

            // Initialisation de currentSlideChilds, HTMLCollection des enfants de la slide
            let currentSlideChilds = slide.children
            
            // currentSlideChilds deviendra Array et chacun de ses élements aura pour style flex 0 (qui réduit la width au néant)
            // pour pouvoir prendre la valeur de la width de l'élement visible ci-après (via childrenOfMS) et la fonction initiateSliderHeight,
            // juste le temps d'un instant pour que cela ne soit (presque) pas visible côté client (0,2s)
            // Array.from(currentSlideChilds).forEach(child => child.style.flex = "0");
                    
            // On règle le minuteur par défaut:
            // currentSlideChilds deviendra Array et chacun de ses élements aura pour style la propriété flex ainsi que sa valeur initial
            // setTimeout(() => Array.from(currentSlideChilds).forEach(child => child.style.flex = "initial"));

            // Execution de la  initiateSliderHeight()
            initiateSliderHeight();

            // Ecouteur d'évènement sur la fenêtre à chaque redimensionnement de celle-ci avec comme fonction initiateSliderHeight
            window.addEventListener('resize', initiateSliderHeight); 


            document.querySelectorAll('.part2_div-image img').forEach(img => {

                // console.log(parseInt(getComputedStyle(img).naturalHeight, 10) * 0.75, parseInt(getComputedStyle(img).naturalWidth, 10))
                // if(parseInt(getComputedStyle(e.target).naturalHeight) * 0.75 > parseInt(getComputedStyle(e.target).naturalWidth, 10)) {
                    
                    // img.style.padding = "0 2vw";
                // }

            })
        }
    })    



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