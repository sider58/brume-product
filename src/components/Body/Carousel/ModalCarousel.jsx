import showModal from "./functions/showModal";
import { useEffect } from "react";
import CloseModal from "./functions/CloseModal";
import handleModalCarousel from "./functions/HandleModalCarousel"

function ModalCarousel(e) {

    useEffect(() => {

        const allPPImgComplete = document.querySelectorAll('.pp-main-image, .part2_div-image img');
    
        // Pour chaque image issue de l'array : arrayAllPPImgComplete
        allPPImgComplete.forEach((clickedImg, index) => {
    
            // Au click sur chaque image
            clickedImg.addEventListener('click', () => {
    
                // Si la fenêtre de largeur d'écran est supérieur à 720px, alors:
                if(window.innerWidth > 720) {
    
                    // On récupère l'affichage du carousel via la méthode 'ppDisplayDiapoMenu'
                    showModal(clickedImg);
                
                    /* MISE EN PLACE DU CAROUSEL DEROULANT DE GAUCHE */
    
                    // Initialisation des flèches directionnelles
                    const previousArrowClickedCarousel = document.querySelector('.pp-div-modal-carousel_t-arrow');
                    const nextArrowClickedCarousel = document.querySelector('.pp-div-modal-carousel_b-arrow');
    
                    // Reinitialisation de direction
                    let direction = null;
    
                    
                    handleModalCarousel();
                    
                    // Ecouteur d'évènement sur le slider à la fin de transition
                    document.querySelector('.pp-slider-modal').addEventListener('transitionend', () => SliderEndEffects(document.querySelector('.pp-slider-modal'), "pp-main-slide-left-template"));
    
                    window.addEventListener('resize', handleModalCarousel);
    


                    /***** TRI PAR CLASSE DE L'IMG ZOOM *****/
    
                    // Nodelist de toutes les images du carousel
                    let fullImg = document.querySelectorAll('.pp-div_zoom-img img');
    
                    // On déclare sur chaque image (full) qui n'a pas l'élement 'pp-main_zoom-img', la classe 'pp-cliked-carousel-img-hidden'
                    document.querySelectorAll('.pp-div_zoom-img img:not(.pp-main_zoom-img)').forEach(carouselImg => {
                        carouselImg.classList.add("pp-zoom-img-hidden");
                    })


    
                    /*** MISE EN PLACE DE L'INDICATEUR (EN HAUT A DROITE DE L'IMAGE EN VISU)  ***/
    
                    // Initialisation du indicateur qui prend en premier l'index de l'image clické puis la quantité max de allPPImgComplete
                    let htmlPPZoomImgCount = `<p class="pp-main-carousel-count">${index + 1}/${allPPImgComplete.length}</p>` 
    
                    // On l'insère juste après l'élement "pp-pre-div_zoom-img"
                    document.querySelector('.pp-pre-div_zoom-img').insertAdjacentHTML('beforeend', htmlPPZoomImgCount);
    


    
                    /*** AU CLICK SUR UNE DES IMAGES DU CAROUSEL GAUCHE, ON REND FLOUE CELLE-CI PUIS ON L'AFFICHE AU CENTRE ***/
    
                    // Initialisation de la allImg imgClickedLeftTemplate qui contient toutes images du carousel gauche
                    let imgClickedLeftTemplate = document.querySelectorAll('.pp-modal-carousel_img img');
    
                    // On récupère la valeur de 'pp-main-carousel-count'
                    let mainImgCount = document.querySelector('.pp-main-carousel-count').innerHTML;
    
                    // Pour chaque image issue de l'élement 'pp-modal-carousel_img' 
                    imgClickedLeftTemplate.forEach(templateImg => {
                        
                        // Ecouteurs d'évènement, au click sur celles-ci:
                        templateImg.addEventListener('click', () => {
    
                            // Cette variable récupère la valeur de l'attribut classe de notre image, sépare ses classe en sous-string et on en récupère la première
                            const templateImgBasicRef = templateImg.className.split(' ')[0];
                            
                            // Via la méthode indexOf(), on récupère l'index de la seule lettre "n" présente dans templateImgBasicRef, 
                            let templateImgNRef = templateImgBasicRef.indexOf('n');
    
                            // On récupère tout ce qu'il y'a après la lettre "n" via index avec la méthode slice()
                            const templateImgRef = templateImgBasicRef.slice(templateImgNRef + 1);
    
                            // Pour chacune des images du carousel (image présente au centre):
                            fullImg.forEach(carouselImg => {
    
                                // Si l'image qui a été clické via le template (carousel à gauche) à la même classe que l'une des images au centre (visible ou non)
                                if(templateImg.classList.contains(templateImgBasicRef) && carouselImg.classList.contains(templateImgBasicRef)) {
    
                                    // Pour chacune des images (templateImg ou carouselImg) qui ont actuellement la classe 'pp-main_zoom-img' leurs retirer cette classe 
                                    document.querySelectorAll('.pp-main_zoom-img').forEach(clickedImg => {
                                        clickedImg.classList.remove("pp-main_zoom-img");
                                    })
                                    
                                    // Ajouter à l'image clické la classe 'pp-main_zoom-img'
                                    templateImg.classList.add("pp-main_zoom-img");
    
                                    // Ajouter à l'image correspondante la classe 'pp-main_zoom-img'
                                    carouselImg.classList.add("pp-main_zoom-img");
    
                                    // Lui retirer la classe 'pp-zoom-img-hidden' 
                                    carouselImg.classList.remove("pp-zoom-img-hidden");
                        
                                    // De mainImgCount on récupère l'index de la valeur '/'
                                    const mainImgSplitCount = mainImgCount.indexOf("/");
    
                                    // On récupère le total grâce à mainImgSplitCount 
                                    // (on prend en compte tout ce qui vient après son index via slice(), utile s'il y'a un nombre à deux chiffres d'images)
                                    const mainImgTotalCount = mainImgCount.slice(mainImgSplitCount + 1);
    
                                    // mainImgCount prend maintenant en compte le numéro de l'image réfèrencé ainsi que le nombre total d'image dispo dans le carousel
                                    mainImgCount = `${templateImgRef}/${mainImgTotalCount}`;
    
                                    // On actualise 'pp-main-carousel-count' avec les valeurs de mainImgCount
                                    document.querySelector('.pp-main-carousel-count').innerHTML = mainImgCount;
                                }   
    
                            })
                        })
                    })


    
                    /*** AU CLICK, SELON LA FLECHE CLICKE, AFFICHAGE DE L'IMAGE PRECEDENTE OU SUIVANTE ***/
    
                    // On récupère nos flèches précèdentes et suivantes
                    let previousZoomImgArrow = document.querySelector('.pp-zoom-img_l-arrow');
                    let nextZoomImgArrow = document.querySelector('.pp-zoom-img_r-arrow'); 
    

                
                    // Ecouteur d'évènement au click, sur la flèche gauche (précèdente) de l'image centrée:
                    previousZoomImgArrow.addEventListener('click', () => {
                        console.log('do it again')
                                        
                        // mainImgSplit récupère à partir de mainImgCount, l'index de la valeur '/'
                        const mainImgSplitCount = mainImgCount.indexOf("/");
    
                        // mainImgTotalCount récupère la quantité totale d'images grâce à la propriété length utilisé sur allPPImgComplete
                        let mainImgTotalCount = allPPImgComplete.length;
    
                        // mainImgCount devient soit:
                        // Si mainImgCount ne vaut pas 1 alors: on soustrait par 1 l'actuel nombre à gauche de la barre de compte et on rajoute le reste tel quel
                        // Sinon: on ajoute le total/total
                        mainImgCount = parseInt(mainImgCount.slice(0, mainImgSplitCount), 10) !== 1 ? (parseInt(mainImgCount.slice(0, mainImgSplitCount), 10) - 1) + `${mainImgCount.slice(mainImgSplitCount)}`: `${mainImgTotalCount}/${mainImgTotalCount}`;
                
                        // On ajoute mainImgCount à 'pp-main-carousel-count'
                        document.querySelector('.pp-main-carousel-count').innerHTML = mainImgCount;
    
                        /**********************************************************************/
    
                        // mainImg récupère l'image centrée
                        let mainImg = document.querySelector('.pp-main_zoom-img');
                        
                        // Cette variable récupère la valeur de l'attribut classe de notre image, sépare ses classes en sous-string et on en récupère la première
                        let mainImgRef = mainImg.className.split(' ')[0];
    
                        // Via la méthode indexOf(), on récupère l'index de la seule lettre "n" présente dans mainImgRef 
                        let mainImgNRef = mainImgRef.indexOf("n");
                        
                        // On récupère tout ce qu'il y'a après la lettre "n" (l'identifiant de l'image) via index avec la méthode slice()
                        mainImgRef = mainImgRef.slice(mainImgNRef + 1);
                        
                        // mainImgRef étant une chaîne de caractères ont le transforme en entier
                        mainImgRef = parseInt(mainImgRef, 10);
                        
                        // Pour chacune des images au centre qui n'est pas 'pp-main_zoom-img' (qui n'est pas visible au centre):
                        document.querySelectorAll('.pp-div_zoom-img img:not(.pp-main_zoom-img)').forEach(carouselImg => {
                            
                            // Si mainImg contient 'pp-zoom-img-n1', alors:
                            if(mainImg.classList.contains("pp-zoom-img-n1")) {
    
                                // Sélectionner les images ayant la réference de 'pp-main_zoom-img' et leurs retirer cette classe
                                document.querySelectorAll(`.pp-zoom-img-n${mainImgRef}`).forEach(img => {
                                    clickedImg.classList.remove('pp-main_zoom-img');
                                })
                                
                                // Sélectionner toutes les images avec la réfèrence (n°) au total et leurs ajouter la classe 'pp-main_zoom-img'
                                document.querySelectorAll(`.pp-zoom-img-n${mainImgTotalCount}`).forEach(img => {
                                    clickedImg.classList.add("pp-main_zoom-img");
                                })
    
                                // Et retirer 'pp-zoom-img-hidden' à la concernée
                                document.querySelector(`.pp-zoom-img-n${mainImgTotalCount}`).classList.remove("pp-zoom-img-hidden");
                            }
    
                            // Si elle contient la classe avec la réfèrence (n°) inférieur de 1 à l'élement 'pp-main_zoom-img', alors:
                            if(carouselImg.classList.contains(`pp-zoom-img-n${mainImgRef - 1}`)) {
                                
                                // Sélectionner les images ayant la réference de 'pp-main_zoom-img' et leurs retirer cette classe
                                document.querySelectorAll(`.pp-zoom-img-n${mainImgRef}`).forEach(img => {
                                    clickedImg.classList.remove('pp-main_zoom-img');
                                })
                                
                                // Sélectionner toutes les images avec la réfèrence (n°) inférieur de 1 à l'élement 'pp-main_zoom-img'
                                document.querySelectorAll(`.pp-zoom-img-n${mainImgRef - 1}`).forEach(img => {
                                    // Leurs attribuer la classe 'pp-main_zoom-img'
                                    clickedImg.classList.add("pp-main_zoom-img");
                                })
    
                                // Et retirer 'pp-zoom-img-hidden' à la concernée
                                document.querySelector(`.pp-zoom-img-n${mainImgRef - 1}`).classList.remove("pp-zoom-img-hidden");
                            }
                            
                        })
                    })


                    // Ecouteur d'évènement, au click sur la flèche droite (suivante) de l'image centrée:
                    nextZoomImgArrow.addEventListener('click', () => {
    
                        console.log(" ihoho")
                        
                        // mainImgTotalCount récupère la quantité totale d'images grâce à la propriété length utilisé sur allPPImgComplete
                        const mainImgTotalCount = allPPImgComplete.length;

                        let mainImgCount = document.querySelector('.pp-main-carousel-count').innerHTML;
    
                        // mainImgSplit récupère à partir de mainImgCount, l'index de la valeur '/'
                        const mainImgSplitCount = mainImgCount.indexOf("/");

                        // mainImgCount devient soit:
                        // Si mainImgCount est infèrieur à mainImgTotalCount alors: on additione par 1 l'actuel nombre à gauche de la barre de compte et on rajoute le reste tel quel
                        // Sinon: on ajoute manuellement avant le nombre total d'image "1/"
                        mainImgCount = parseInt(mainImgCount.slice(0, mainImgSplitCount), 10) < mainImgTotalCount ? (parseInt(mainImgCount.slice(0, mainImgSplitCount), 10) + 1) + `${mainImgCount.slice(mainImgSplitCount)}`: "1/" + mainImgTotalCount;
    

                        // On ajoute mainImgCount à 'pp-main-carousel-count'
                        document.querySelector('.pp-main-carousel-count').innerHTML = mainImgCount;
    
                        /**********************************************************************/
    
                        // mainImg récupère l'image centrée
                        let mainImg = document.querySelector('.pp-main_zoom-img');
    
                        // Cette variable récupère la valeur de l'attribut classe de notre image, sépare ses classes en sous-string et on en récupère la première
                        let mainImgRef = mainImg.className.split(' ')[0];
    
                        // Via la méthode indexOf(), on récupère l'index de la seule lettre "n" présente dans mainImgRef 
                        let mainImgNRef = mainImgRef.indexOf("n");
    
                        // On récupère tout ce qu'il y'a après la lettre "n" (l'identifiant de l'image) via index avec la méthode slice()
                        mainImgRef = mainImgRef.slice(mainImgNRef + 1);
    
                        // mainImgRef étant une chaîne de caractères ont le transforme en entier
                        mainImgRef = parseInt(mainImgRef, 10);
    
                        // Pour chacune des images au centre qui n'est pas 'pp-main_zoom-img' (qui n'est pas visible au centre):
                        document.querySelectorAll('.pp-zoom-img img:not(.pp-main_zoom-img)').forEach(carouselImg => {
    
                            // Si elle contient la classe avec la réfèrence (n°) supérieur de 1 à l'élement 'pp-main_zoom-img', alors:
                            if(carouselImg.classList.contains(`pp-zoom-img-n${mainImgRef + 1}`)) {
    
                                // Sélectionner les images ayant la réference de 'pp-main_zoom-img' et leurs retirer cette classe
                                document.querySelectorAll(`.pp-zoom-img-n${mainImgRef}`).forEach(img => {
                                    clickedImg.classList.remove("pp-main_zoom-img");
                                })
                                
                                // Sélectionner toutes les images avec la réfèrence (n°) supérieur de 1 à l'élement 'pp-main_zoom-img'
                                document.querySelectorAll(`.pp-zoom-img-n${mainImgRef + 1}`).forEach(img => {
                                    // Leurs attribuer la classe 'pp-main_zoom-img'
                                    clickedImg.classList.add("pp-main_zoom-img");
                                })
    
                                // Et retirer 'pp-zoom-img-hidden' à la concernée
                                document.querySelector(`.pp-zoom-img-n${mainImgRef + 1}`).classList.remove("pp-zoom-img-hidden");
                            }
    
                            // Si la réfèrence de l'image centré est supérieur au total d'images disponible dans le carousel, alors:
                            if(mainImgRef + 1 > fullImg.length) {
    
                                // On retire la classe 'pp-main_zoom-img' à l'élement concerné
                                mainImg.classList.remove('pp-main_zoom-img');
    
                                // On ajoute à toutes élement ayant la classe '.pp-zoom-img-n1' la classe 'pp-main_zoom-img'
                                document.querySelectorAll('.pp-zoom-img-n1').forEach(img => {
                                    clickedImg.classList.add("pp-main_zoom-img");
                                })
                                
                                // Et on retire 'pp-zoom-img-hidden' à la concernée
                                document.querySelector('.pp-zoom-img-n1').classList.remove("pp-zoom-img-hidden");
                            }
                        })
                    })    
                }
            })         
        })
    }, [])
}

export default ModalCarousel