import crossModal from '../../../../assets/icones/icons8-effacer-grey.svg';
import imgPreviousArrowIcon from '../../../../assets/icones/FOREGROUND-PREVIOUS-SIDE.svg';
import imgFollowingArrowIcon from '../../../../assets/icones/FOREGROUND-FOLLOWING-SIDE.svg';
import carouselArrowIcon from '../../../../assets/icones/top-arrow.svg';
import CloseModal from './CloseModal';
import SlideInitiator from './SlideInitiator';
import SlideParameters from './SlideParameters';


// Fonction qui va nous permettre l'affichage du carousel et ce qu'il y'a autour
function showModal(clickedImg) {

    /***** EFFET AU CLICK *****/


    // Designe l'arrière plan du modal
    const background = document.querySelectorAll('body > main, footer');
    
    // On ajoute la classe ".oY" au body pour cacher la barre de scroll
    document.body.classList.add("oY");

    // Effet flou au background
    background.forEach(element => element.classList.add("blured"));
    background.forEach(element => element.classList.remove("t-bg-b"));
    background.forEach(element => element.classList.add("t-blured"));

    // On fait disparaître la navbar vers le haut avec la classe "translateY(-6rem);"
    document.querySelector('nav').style.transform = "translateY(-6rem)";



    /***** INSERTION D'ELEMENTS *****/


    // Contenant de la croix de cloture du modal sous format HTML
    const htmlCrossDiapo = 
    `<img class="cross-modal" src=${crossModal} alt="close-button-blur">`


    // Contenant du modal carousel sous format HTML (à gauche de l'image centré zoomé)
    const htmlModalCarousel = 
    `<div class="pp-container_modal-carousel">
        <div class="pp-modal-carousel">
            <div class="pp-div-modal-carousel_t-arrow">
                <img class="pp-modal-carousel_t-arrow" src=${carouselArrowIcon}>
            </div>
            <div class="pp-div-modal-carousel_b-arrow">
                <img class="pp-modal-carousel_b-arrow" src=${carouselArrowIcon}>
            </div>
            
            <div class="pp-slider-modal">
            </div>
        </div>    
    </div>`


    // Contenant de l'image zoomé en plein écran au format HTML
    const htmlZoomImgContainer = 
    `<div class="pp-big_zoom-img">
        <div class="pp-pre-div_zoom-img">
            <div class="pp-div_zoom-img">
            </div>

            <!-- FLECHES SUR IMAGE ZOOM -->
                <img class="pp-zoom-img_l-arrow" src=${imgPreviousArrowIcon}>
                <img class="pp-zoom-img_r-arrow" src=${imgFollowingArrowIcon}>
            <!-- ********** -->
        </div>
    </div>`


    // On l'insère tout ça juste après l'élement nav
    document.querySelector('nav').insertAdjacentHTML('afterend', htmlCrossDiapo + htmlModalCarousel + htmlZoomImgContainer);



    /***** INSERTION DE L'INTERCEPTEUR DE CLICK EXT + EXECUTION DE CLOSEMODAL *****/


    // Cet element invisible va nous permettre de cibler les click en dehors de l'image zoomé
    let catchOutsideClicks = document.createElement("div");
    catchOutsideClicks.className = "pp-catch-outside-clicks";

    // Insertion dans le DOM
    document.querySelector('.pp-pre-div_zoom-img').insertAdjacentElement('afterend', catchOutsideClicks);


    // Cloture du modal au click sur la croix ou en dehors de l'image centré
    document.querySelector('.cross-modal').addEventListener('click', CloseModal);
    document.querySelector('.pp-catch-outside-clicks').addEventListener('click', CloseModal);



    /***** INSERTION DES IMAGES ZOOMEE ET DU CAROUSEL A GAUCHE *****/


    // Toutes les images
    const allPPImgComplete = document.querySelectorAll('.pp-main-image, .part2_div-image img');


    allPPImgComplete.forEach((ppImg, index) => {

        // Clonage de chacune des images
        const allZoomImg = ppImg.cloneNode(false);

        // Attribution d'id propre à chacune de leurs position
        allZoomImg.className = `pp-zoom-img-n${index + 1}`;
        allZoomImg.setAttribute("alt", `zoom-img-n${index + 1}`);


        // Identification de l'image clické
        if(clickedImg.className == ppImg.className) {

            // Ajout d'un ID
            allZoomImg.classList.add("pp-main_zoom-img");
        }

        // Insertion des images zoomées dans le DOM
        document.querySelector('.pp-div_zoom-img').appendChild(allZoomImg);



        // Le transfert de chacune des images du carousel vers le modal carousel passera par cette variable
        let htmlImgModalCarousel = '';

        htmlImgModalCarousel += 
        `<div class="pp-modal-carousel_img">
            ${allZoomImg.outerHTML}
        </div>`

        // Transfert depuis le slider
        document.querySelector('.pp-slider-modal').insertAdjacentHTML("beforeend", htmlImgModalCarousel);    
    })



    /***** INITIALISATION DES SLIDES + REGLAGES LARGEUR MODAL *****/


    let sliderModalCarousel = document.querySelector('.pp-slider-modal');


    if(window.innerWidth > 720 && window.innerWidth <= 980 || window.innerWidth >= 1995) {

        // Création de slides qui contiennent 4 images
        SlideInitiator(document.querySelectorAll('.pp-modal-carousel_img'), 4,   "pp-slide-left-template", '.pp-slider-modal')        
    }

    if(window.innerWidth > 980) {

        const carouselTemplateWidth = getComputedStyle(document.querySelector('.pp-container_modal-carousel')).width;
        
        // On attribue une nouvelle valeur à la width du carousel, pour que l'image soit bien aligné au centre
        document.querySelector('.pp-big_zoom-img').style.width = `calc(100% + ${carouselTemplateWidth})`;
    }    

    if(window.innerWidth > 980 && window.innerWidth < 1995) {
        
        // Création de slides qui contiennent 3 images
        SlideInitiator(document.querySelectorAll('.pp-modal-carousel_img'), 3,  "pp-slide-left-template", '.pp-slider-modal')        
    }
    
    if(document.querySelectorAll('.part2_slide').length > 0) {

        // Réglages établi à partir de SlideParameters
        SlideParameters(document.querySelector('.pp-slider-modal'), document.querySelectorAll('.pp-slide-left-template')); 
    }


    // Fonction qui va gérer toutes les tâches nécessaire, au redimensionnement de la fenêtre d'écran
    function handleResizeOnMenuAfterImgClick() {
        // direction = null;

        // Si le template et notre carousel au centre est détecté
        if(document.querySelector('.pp-container_modal-carousel') && document.querySelector('.pp-big_zoom-img')) {

            // On récupère la largeur de 'pp-container_modal-carousel'
            const carouselTemplateWidth = getComputedStyle(document.querySelector('.pp-container_modal-carousel')).width;

            // On retire la transition, le temps d'un instant
            sliderModalCarousel.style.transition = "none";

            // Si la fenêtre d'écran est supérieur à 980px ou égale à 1995px, alors:
            if(window.innerWidth >= 1995) {
                
                // Si l'on ne détecte pas la/les slide(s) dans le template ou que le reste de la division entre les enfants du slide soit inférieur à 4   
                if(!document.querySelector('.pp-slide-left-template') || document.querySelector('.pp-slide-left-template').childElementCount % 4 < 4) {
                    // On execute la fonction SlideInitiator avec comme deuxième paramètre le nombre d'enfants par slide
                    SlideInitiator(document.querySelectorAll('.pp-modal-carousel_img'), 4,   "pp-slide-left-template", '.pp-slider-modal');
                }
            }

            // Si la fenêtre d'écran est supérieur à 980px et inférieur à 1995px, alors:
            if(window.innerWidth > 980 && window.innerWidth < 1995) {

                // Si l'on ne détecte pas la/les slide(s) dans le template ou que le reste de la division entre les enfants du slide soit inférieur à 3   
                if(!document.querySelector('.pp-slide-left-template') || document.querySelector('.pp-slide-left-template').childElementCount % 3 < 3) {
                    // On execute la fonction SlideInitiator avec comme deuxième paramètre le nombre d'enfants par slide
                    SlideInitiator(document.querySelectorAll('.pp-modal-carousel_img'), 3,   "pp-slide-left-template", '.pp-slider-modal');
                }
            }

            // Si la fenêtre de largeur d'écran est supérieur à 980px, alors:
            if(window.innerWidth > 980) {

                // On attribue une nouvelle valeur à la width de notre template de gauche, pour que l'image soit bien aligné au centre
                document.querySelector('.pp-big_zoom-img').style.width = `calc(100% + ${carouselTemplateWidth})`;

                // Si un des sliders n'a pas d'enfant on le retire du DOM
                document.querySelectorAll('.pp-slide-left-template').forEach(div => div.childElementCount === 0 ? div.remove() : '')

                // On attribue une width à 100% au slider au cas où il y'aurait transition entre breakpoint au redimensionnement
                sliderModalCarousel.style.width = "100%";
            } 

            // Si la fenêtre de largeur d'écran est supérieur à 720px et inférieur ou égale à 980px, alors:
            if(window.innerWidth <= 980 && window.innerWidth > 720) {

                // On rétabli la width du carousel au centre à 100%
                document.querySelector('.pp-big_zoom-img').style.width = "100%";
                
                // Si l'on ne détecte pas la/les slide(s) dans le template ou que le reste de la division entre les enfants du slide soit inférieur à 4   
                if(!document.querySelector('.pp-slide-left-template') || (document.querySelector('.pp-slide-left-template').childElementCount % 4 < 4)) {

                    // On execute la fonction SlideInitiator avec comme deuxième paramètre le nombre d'enfants par slide
                    SlideInitiator(document.querySelectorAll('.pp-modal-carousel_img'), 4,   "pp-slide-left-template", '.pp-slider-modal')
                }

                // if(document.querySelector('.pp-slide-left-template')) {

                //     document.querySelectorAll('.pp-slide-left-template').forEach(div => {
                //         let fire = div;
                        
                //         console.log(fire)


                //         // while(div.childElementCount !== 4) {
                //             // fire

                //             // fire = div.childElementCount !== 4;
                //         // }

                //         // console.log(fire)
                //     })
                // }

                // Si un des sliders n'a pas d'enfant on le retire du DOM
                document.querySelectorAll('.pp-slide-left-template').forEach(div => div.childElementCount === 0 ? div.remove() : '')

                // On attribue une width à 100% au slider au cas où il y'aurait transition entre breakpoint au redimensionnement
                sliderModalCarousel.style.height = "100%";
            }


            // On execute la fonction SlideParameters avec le slider et les slides de notre template
            SlideParameters(document.querySelector('.pp-slider-modal'), document.querySelectorAll('.pp-slide-left-template'))


            // Au plus vite, on rétabli la transition du slider
            setTimeout(() => {
                sliderModalCarousel.style.transition = "transform 1.75s ease";
            })

            // Si la fenêtre de largeur d'écran est infèrieur ou égale à 720px
            if(window.innerWidth <= 720) {

                // On éxecute la fonction CloseModal (on revient vers l'interface principale de la page produit)
                CloseModal();
            }
        }
    }

    // Execution au redimensionnement de handlerResizeOnMenuAfterImgClick
    window.addEventListener('resize', handleResizeOnMenuAfterImgClick);
    
    // On va récupèrer à partir de la slide parente de 'pp-main_zoom-img', son aîné (l'élement qui lui précède)
    let previousSiblingMFISLP = document.querySelector('.pp-slide-left-template .pp-main_zoom-img').closest('.pp-slide-left-template').previousElementSibling;

    // Initialisation de containerPreviousSibling, un tableau vide
    let containerPreviousSibling = [];

    // Via la boucle while on va récupérer TOUT les éléments qui précèdent de la slide parente à 'pp-main_zoom-img' 
    while(previousSiblingMFISLP) {
        
        // Et on va les stocker dans notre tableau vide, containerPreviousSibling
        containerPreviousSibling.push(previousSiblingMFISLP);

        // Incrémentation
        previousSiblingMFISLP = previousSiblingMFISLP.previousElementSibling;
    }
    
    // On inverse le positionnement des élements de containerPreviousSibling, pour la nécessesité du carousel
    containerPreviousSibling.reverse();

    // Pour chaque élément de containerPreviousSibling
    containerPreviousSibling.forEach(div => {

        // Si 'pp-slide-left-template', un des parents de l'image clické (de base) n'est pas la première slide du slider
        if(clickedImg.closest('.pp-slide-left-template') !== document.querySelector('.pp-slide-left-template:first-of-type')) {

            // Insérer dans le DOM tout ces élements
            sliderModalCarousel.appendChild(div);
        }
    })
}

export default showModal