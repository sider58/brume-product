// import slideInitiator from './slideInitiator';
// import slideParameters from './slideParameters';
// import { useEffect } from 'react';
// // import handleCarouselByBreakpoints from './handleCarouselByBreakpoints';
// import showModalCurrentSlide from './showModalCurrentSlide';


// // Fonction qui va nous permettre l'affichage du carousel et ce qu'il y'a autour
// function ShowModal(elements, clickedImgId, closeModal) {

//     /***** EFFET AU CLICK *****/

//     // On ajoute la classe ".oY" au body pour cacher la barre de scroll
//     // useEffect(() => document.body.classList.add("oY"), [])    


//     /***** INSERTION DES IMAGES ZOOMEE ET DU CAROUSEL A GAUCHE *****/
    
//     useEffect(() => {

//         const sliderModalCarousel = elements.current['pp-slider-modal']
//         const containerCenterImg = elements.current['pp-big_center-img']

//         // Toutes les images de la page
//         const allPPImgComplete = document.querySelectorAll('.pp-main-image, .part2_div-image img');
    
//         allPPImgComplete.forEach(ppImg => {
    
//             // Identification de l'image clické
//             if(ppImg.className == clickedImgId) {

//                 /* Correction: Pas la meilleure façon d'opérer cette condition */
//                 // Si une image a plus d'une classe 
//                 if(ppImg.classList.length > 1) {
//                     // L'image correspondante dans le carousel portera la meme classe pour l'identifier
//                     sliderModalCarousel.querySelector(`.${ppImg.classList[1]}`).className = `${ppImg.classList[1]}`

//                     // La div parente aura une classe qui nous permettra de l'identifier comme block courant dont l'image est affiché
//                     sliderModalCarousel.querySelector(`.${ppImg.classList[1]}`).closest("div").classList.add("pp-main-modal-carousel-div-img")
                
//                     // L'image centré aura une classe qui nous permettra de l'identifier comme image courante
//                     containerCenterImg.querySelector(`.${ppImg.classList[1]}`).className = `pp-main-center-img ${ppImg.classList[1]}`
//                     containerCenterImg.querySelector(`.${ppImg.classList[1]}`).setAttribute("alt", "pp-main-center-img");
//                 }
//                 else {
//                     // L'image correspondante dans le carousel portera la meme classe pour l'identifier
//                     sliderModalCarousel.querySelector(`.${clickedImgId}`).className = `${clickedImgId}`

//                     // La div juste au dessus aura une classe qui nous permettra de l'identifier comme block courant dont l'image est affiché
//                     sliderModalCarousel.querySelector(`.${clickedImgId}`).closest("div").classList.add("pp-main-modal-carousel-div-img")
                
//                     // L'image centré aura une classe qui nous permettra de l'identifier comme image courante
//                     containerCenterImg.querySelector(`.${clickedImgId}`).className = `pp-main-center-img ${clickedImgId}`
//                     containerCenterImg.querySelector(`.${clickedImgId}`).setAttribute("alt", "pp-main-center-img");
//                 }
//             }
//         })


//         // La classe "pp-center-img-hidden" est appliqué aux images n'étant pas celle au centre
//         containerCenterImg.querySelectorAll('.pp-div_center-img img:not(.pp-main-center-img)').forEach(centerImg => {
//             centerImg.classList.add("pp-center-img-hidden");
//         })
//     }, [])



//     /***** MISE EN PLACE DU COMPTEUR SUR L'IMAGE AU CENTRE *****/

//     useEffect(() => {

//         const divCenterImg = elements.current['pp-div_center-img']
//         const centerCount = elements.current['pp-center-img-count'];
    
//         Array.from(divCenterImg.querySelectorAll('img')).forEach(img => {
//             if(img.classList.contains("pp-main-center-img")) {

//                 const divCenterImgChilds = divCenterImg.children
//                 centerCount.innerHTML = `${Array.from(divCenterImgChilds).indexOf(img) + 1}/${divCenterImgChilds.length}`;
//             }
//         })
//     }, [])



//     // Cette fonction va executer les déplacements nécessaire au redimensionnement de la fenetre depuis le slider
//     // const {handleSliderMutations} = handleCarouselByBreakpoints();


//     /***** INITIALISATION DES SLIDES + REGLAGES LARGEUR MODAL *****/

//     // useEffect(() => {

//     //     const sliderModalCarousel = elements.current['pp-slider-modal'];
    
//     //     if(window.innerWidth > 720 && window.innerWidth <= 980 || window.innerWidth >= 1995) {
    
//     //         if(document.querySelectorAll('.pp-modal-carousel-div-img').length > 4) {
    
//     //             // Identification du nombre d'images contrainte à la segmentation
//     //             sliderModalCarousel.classList.add("modal_4-img")
    
//     //             // Création de slides qui contiennent 4 images
//     //             slideInitiator(sliderModalCarousel.querySelectorAll('.pp-modal-carousel-div-img'), 4, "pp-slide-modal", sliderModalCarousel)        
//     //         }
//     //     }
    
//     //     if(window.innerWidth > 980) {
    
//     //         const carouselTemplateWidth = getComputedStyle(document.querySelector('.pp-container_modal-carousel')).width;
            
//     //         // En s'aidant de la largeur du carousel, on va pouvoir centré au mieux l'apercu de l'image clické
//     //         document.querySelector('.pp-big_center-img').style.width = `calc(100% + ${carouselTemplateWidth})`;
//     //     }    
    
//     //     if(window.innerWidth > 980 && window.innerWidth < 1995) {
            
//     //         if(sliderModalCarousel.querySelectorAll('.pp-modal-carousel-div-img').length > 3) {
                
//     //             // Identification du nombre d'images contrainte à la segmentation
//     //             sliderModalCarousel.classList.add("modal_3-img")
    
//     //             // Création de slides qui contiennent 3 images
//     //             slideInitiator(sliderModalCarousel.querySelectorAll('.pp-modal-carousel-div-img'), 3,  "pp-slide-modal", sliderModalCarousel)        
//     //         }
//     //     }
        
//     //     // Réglages établi à partir de slideParameters
//     //     slideParameters(sliderModalCarousel, document.querySelectorAll('.pp-slide-modal')); 

        
//     //     // Fonction qui va gérer toutes les tâches nécessaire, au redimensionnement de la fenêtre d'écran
//     //     function handleModalByBreakpoints() {
    
//     //         // Si les containers du modal carousel et de notre image centeré au centre sont détectés
//     //         if(document.querySelector('.pp-container_modal-carousel') && document.querySelector('.pp-big_center-img')) {
    
//     //             if(window.innerWidth <= 980 && window.innerWidth > 720) {
    
//     //                 // On rétabli la width du carousel au centre à 100%
//     //                 document.querySelector('.pp-big_center-img').style.width = "100%";
//     //             }

//     //             if(window.innerWidth <= 980 && window.innerWidth > 720 || window.innerWidth >= 1995) {
//     //                 // Mutation appliquée entre chaque viewport
//     //                 // handleSliderMutations("modal_3-img", sliderModalCarousel, "modal_4-img", sliderModalCarousel.querySelectorAll('.pp-slide-modal'), sliderModalCarousel.querySelectorAll('.pp-modal-carousel-div-img'), 4)
//     //             }
    
    
//     //             if(window.innerWidth > 980) {

//     //                 const carouselTemplateWidth = getComputedStyle(document.querySelector('.pp-container_modal-carousel')).width;

//     //                 // En s'aidant de la largeur du carousel, on va pouvoir centré au mieux l'apercu de l'image clické
//     //                 document.querySelector('.pp-big_center-img').style.width = `calc(100% + ${carouselTemplateWidth})`;
//     //             } 
    
    
//     //             if(window.innerWidth > 980 && window.innerWidth < 1995) {
//     //                 // Mutation appliquée entre chaque viewport
//     //                 // handleSliderMutations("modal_4-img", sliderModalCarousel, "modal_3-img", sliderModalCarousel.querySelectorAll('.pp-slide-modal'), sliderModalCarousel.querySelectorAll('.pp-modal-carousel-div-img'), 3);
//     //             }
                
//     //             // slideParameters s'adapte aux changements appliqué
//     //             slideParameters(sliderModalCarousel, document.querySelectorAll('.pp-slide-modal'))
    
//     //             if(window.innerWidth <= 720) {
//     //                 closeModal();
//     //             }
//     //         }
//     //     }
    
//     //     // Execution au redimensionnement de handlerResizeOnMenuAfterImgClick
//     //     window.addEventListener('resize', handleModalByBreakpoints);
    
//     //     return () => window.removeEventListener('resize', handleModalByBreakpoints);
//     // }, [])


//     /***** DISPOSITION DU CAROUSEL SELON LA SLIDE DE L'IMAGE CLICKE *****/

//     // useEffect(() => {

//     //     const sliderModalCarousel = elements.current['pp-slider-modal']
//     //     const slidesModalCarousel = sliderModalCarousel.querySelectorAll('.pp-slide-modal')
        
//     //     // Récupèration de l'image clické selon identifiant
//     //     const clickedImg = clickedImgId.split(' ').length < 2
//     //     ? sliderModalCarousel.querySelector(`.${clickedImgId}`)
//     //     : sliderModalCarousel.querySelector('.pp-img-n2');

//     //     // L'image courante s'affichera dans le carousel depuis sa slide parente
//     //     showModalCurrentSlide(sliderModalCarousel, slidesModalCarousel, clickedImg)
//     // }, [])
// }

// export default ShowModal