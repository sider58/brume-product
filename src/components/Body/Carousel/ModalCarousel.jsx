import SlideInitiator from "./functions/SlideInitiator";
import SlideParameters from './functions/SlideParameters';
import FollowingSlide from './functions/FollowingSlide';
import PreviousSlide from './functions/PreviousSlide';
import SliderEndEffects from './functions/SliderEndEffects';

function ModalCarousel() {
    /***** AFFICHER LE MENU (AVEC IMAGES EN PLEIN ECRAN) AU CLICK SUR UNE IMAGE DU CAROUSEL PRINCIPAL *****/

    /*** GERER SON FUTUR RETRAIT ***/

    // Initialisation de "main", le l'élement principal de chaque page du projet
    let background = document.querySelectorAll('body > main, footer');

    // Chaîne de caractère qui va servir d'élement sur lequel cliquer pour clore le carousel
    let htmlCrossDiapo = 
    `<img class="cross-carousel" src="../../public/icones/icons8-effacer-grey.svg" alt="close-button-blur">`

    // Fonction qui va nous permettre de clore le carousel (le menu affiché après click sur image)
    function closePPClickedCarousel() {

        // On retire l'attribut class du body qui nous permettait de cacher la barre de scroll
        document.body.removeAttribute("class");
        
        // On retire l'attribut style de ".navbar" qui l'incrustait en "position: fixed;"
        navbar.removeAttribute("style")

        // Si le block contenant l'image au centre est présent dans le DOM, alors:
        if(document.querySelector('.pp-c-div-main-f-img-carousel')) {
            // On le retire du DOM
            document.querySelector('.pp-c-div-main-f-img-carousel').remove(); 
        } 

        // Si le menu du carousel est présent dans le DOM
        if(document.querySelector('.pp-container-carousel-left-template')) {
            // On le retire également du DOM
            document.querySelector('.pp-container-carousel-left-template').remove();
        }

        // Si "l'intercepteur de click" est présent dans le DOM, alors:
        if(document.querySelector('.pp-transparent-bg-click')) {
            // On le retire du DOM
            document.querySelector('.pp-transparent-bg-click').remove();
        }

        // Si "la croix de sortie" est présente dans le DOM, alors:
        if(document.querySelector('.cross-carousel')) {
            // On le retire du DOM
            document.querySelector('.cross-carousel').remove();
        }

        // On retire le flou que l'on avait en arrière plan sur la div principale
        background.forEach(element => element.classList.remove("blured"));

        // Reinitialisation de direction
        direction = null;
    }

    // Fonction qui va nous permettre d'éxecuter au click la fonction closePPDiapo (ci-dessus)
    function onClickClosePPClickedCarousel() {

        // Ecouteur d'évènement au click, sur l'élément "cross-carousel" (bouton ou croix de cloture):
        // on lui attribue la fonction closePPDiapo qui va fermer le menu
        document.querySelector('.cross-carousel').addEventListener('click', closePPClickedCarousel);

        // Ecouteur d'évènement au click, sur l'élément "pp-transparent-bg-click" (arrière plan, intercepteur de click):
        // on lui attribue la fonction closePPDiapo qui va fermer le menu
        document.querySelector('.pp-transparent-bg-click').addEventListener('click', closePPClickedCarousel);
    }

    /*** GERER SON AFFICHAGE ***/

    // Fonction qui va nous permettre l'affichage du carousel et ce qu'il y'a autour
    function ppDisplayCarouselClicked(clickedImg) {

        // On ajoute la classe ".oY" au body pour cacher la barre de scroll
        document.body.classList.add("oY");

        // On insère notre "bouton" dans le DOM auprès de "nav" 
        document.querySelector('nav').insertAdjacentHTML('afterend', htmlCrossDiapo);

        // On crée une div via la variable "elementPPTransparentBG"
        let elementPPTransparentBG = document.createElement("div");

        // On attribue la classe "pp-transparent-bg-click" à elementPPTransparentBG
        elementPPTransparentBG.className = "pp-transparent-bg-click";

        // On ajoute aux background la classe ".blured" pour l'effet de flou
        background.forEach(element => element.classList.add("blured"));

        // On retire la transition active sur l'élèment pour y ajouter celle qui convient à l'effet flou
        background.forEach(element => element.classList.remove("t-bg-b"));
        
        // On ajoute la transition adéquate à l'effet flou
        background.forEach(element => element.classList.add("t-blured"));

        // On fait disparaître la navbar vers le haut avec la classe "translateY(-6rem);"
        navbar.style.transform = "translateY(-6rem)";

        // Initialisation de la chaîne de caractère contenant le template du carousel de gauche au click sur img
        let htmlPPCarouselLeftTemplate = 
        `<div class="pp-container-carousel-left-template">
            <div class="pp-carousel-left-template">
                <div class="pp-div-left-carousel-t-arrow">
                    <img class="pp-left-carousel-t-arrow" src="../public/icones/top-arrow.svg">
                </div>
                <div class="pp-div-left-carousel-b-arrow">
                    <img class="pp-left-carousel-b-arrow" src="../public/icones/top-arrow.svg">
                </div>
                
                <div class="pp-slider-left-template">
                </div>
            </div>    
        </div>`

        // On l'insère juste après l'élement nav
        document.querySelector('nav').insertAdjacentHTML('afterend', htmlPPCarouselLeftTemplate);

        // On initialise "pp-div-main-f-img-carousel" et "pp-c-div-main-f-img-carousel" via cet chaîne de caractère,
        // qui seront les parents de chacunes des images qui pourront être affiché au centre
        let htmlFullImgContainer = 
        `<div class="pp-c-div-main-f-img-carousel">
            <div class="pp-div-main-f-img-carousel">
                <div class="pp-full-img">
                </div>

                <!-- FLECHES SUR IMAGE PRINCIPALE -->
                    <img class="pp-full-img-l-arrow" src="../public/icones/FOREGROUND LEFT SIDE.svg">
                    <img class="pp-full-img-r-arrow" src="../public/icones/FOREGROUND LEFT SIDE.svg">
                <!-- ********** -->
            </div>
        </div>`

        // On l'insère aussi juste après l'élement nav
        document.querySelector('nav').insertAdjacentHTML('afterend', htmlFullImgContainer);

        /*********************************************************/

        // On insère elementPPTransparentBG en tant que dernier enfant de '.pp-div-main-f-img-carousel'
        document.querySelector('.pp-div-main-f-img-carousel').insertAdjacentElement('afterend', elementPPTransparentBG);

        // Grâce aux élements issue de htmlCrossFooterMenu (maintenant: ".cross-carousel") et htmlFooterTransparentBG (maintenant: ".f-transparent-bg-click")
        // s'il y'a clicks sur l'un d'eux on clot le menu grâce l'execution de la fonction onClickClosePPClickedCarousel
        onClickClosePPClickedCarousel();

        // Pour chacune des images
        allPPImgComplete.forEach((allImg, index) => {

            // Cloner chacune des images
            allFullImg = allImg.cloneNode(false);

            // Leurs attribuer une classe propre à leurs position
            allFullImg.className = `pp-full-img-n${index + 1}`;
            
            // L'attribuer au texte alternatif également
            allFullImg.setAttribute("alt", `carousel-img-n${index + 1}`);

            // Si la classe de l'élement clické (sur le carousel de base de la page) est la même que l'une de ces images, alors:
            if(clickedImg.className == allImg.className) {

                // On attribue à cet image la classe "pp-main-full-img" (elle est celle au centre du menu)
                allFullImg.classList.add("pp-main-full-img");

                // On l'insère juste après l'élement '.pp-full-img'
                document.querySelector('.pp-full-img').insertAdjacentElement('beforeend', allFullImg);
            }

            // Sinon:
            else {
                // On insère ces images dans l'élement 'pp-clicked-arousel-img'
                document.querySelector('.pp-full-img').appendChild(allFullImg)
            }

            // Initialisation de htmlAllPPDiapoImg
            htmlAllPPCarouselClickedImg = '';

            // Lui attribuer l'élement parent 'pp-img-carousel-left-template' via cet chaîne de caractère
            htmlAllPPCarouselClickedImg += 
            `<div class="pp-img-carousel-left-template">
                ${allFullImg.outerHTML}
            </div>`

            // On insère cette chaîne de caractère juste après l'élement 'pp-slider-left-template'
            document.querySelector('.pp-slider-left-template').insertAdjacentHTML("beforeend", htmlAllPPCarouselClickedImg);    
        })

        // Initialisation du slider
        let sliderClickedLeftTemplate = document.querySelector('.pp-slider-left-template');

        // Si la fenêtre d'écran est supérieur à 980px et inférieur à 1995px, alors:
        if(window.innerWidth > 980 && window.innerWidth < 1995) {
            
            // On execute la fonction SlideInitiator avec comme deuxième paramètre le nombre d'enfants par slide
            SlideInitiator(document.querySelectorAll('.pp-img-carousel-left-template'), 3,   "pp-slide-left-template", '.pp-slider-left-template')        
        }

        // Si la fenêtre d'écran est supérieur à 980px, alors:
        if(window.innerWidth > 980) {

            // On récupère la largeur de 'pp-container-carousel-left-template'
            carouselTemplateWidth = getComputedStyle(document.querySelector('.pp-container-carousel-left-template')).width;
            
            // On attribue une nouvelle valeur à la width de notre template de gauche, pour que l'image soit bien aligné au centre
            document.querySelector('.pp-c-div-main-f-img-carousel').style.width = `calc(100% + ${carouselTemplateWidth})`;
        }    

        // Si la fenêtre d'écran est comprise entre 720px et 980px, ou supérieur ou égale à 1995px, alors:
        if(window.innerWidth > 720 && window.innerWidth <= 980 || window.innerWidth >= 1995) {

            // On execute la fonction SlideInitiator avec comme deuxième paramètre le nombre d'enfants par slide
            SlideInitiator(document.querySelectorAll('.pp-img-carousel-left-template'), 4,   "pp-slide-left-template", '.pp-slider-left-template')        
        }

        // On execute la fonction SlideParameters avec le slider et les slides de notre template
        SlideParameters(document.querySelector('.pp-slider-left-template'), document.querySelectorAll('.pp-slide-left-template')); 

        // Fonction qui va gérer toutes les tâches nécessaire, au redimensionnement de la fenêtre d'écran
        function handleResizeOnMenuAfterImgClick() {
            // direction = null;

            // Si le template et notre carousel au centre est détecté
            if(document.querySelector('.pp-container-carousel-left-template') && document.querySelector('.pp-c-div-main-f-img-carousel')) {

                // On récupère la largeur de 'pp-container-carousel-left-template'
                carouselTemplateWidth = getComputedStyle(document.querySelector('.pp-container-carousel-left-template')).width;

                // On retire la transition, le temps d'un instant
                sliderClickedLeftTemplate.style.transition = "none";

                // Si la fenêtre d'écran est supérieur à 980px ou égale à 1995px, alors:
                if(window.innerWidth >= 1995) {
                    
                    // Si l'on ne détecte pas la/les slide(s) dans le template ou que le reste de la division entre les enfants du slide soit inférieur à 4   
                    if(!document.querySelector('.pp-slide-left-template') || document.querySelector('.pp-slide-left-template').childElementCount % 4 < 4) {
                        // On execute la fonction SlideInitiator avec comme deuxième paramètre le nombre d'enfants par slide
                        SlideInitiator(document.querySelectorAll('.pp-img-carousel-left-template'), 4,   "pp-slide-left-template", '.pp-slider-left-template');
                    }
                }

                // Si la fenêtre d'écran est supérieur à 980px et inférieur à 1995px, alors:
                if(window.innerWidth > 980 && window.innerWidth < 1995) {

                    // Si l'on ne détecte pas la/les slide(s) dans le template ou que le reste de la division entre les enfants du slide soit inférieur à 3   
                    if(!document.querySelector('.pp-slide-left-template') || document.querySelector('.pp-slide-left-template').childElementCount % 3 < 3) {
                        // On execute la fonction SlideInitiator avec comme deuxième paramètre le nombre d'enfants par slide
                        SlideInitiator(document.querySelectorAll('.pp-img-carousel-left-template'), 3,   "pp-slide-left-template", '.pp-slider-left-template');
                    }
                }

                // Si la fenêtre de largeur d'écran est supérieur à 980px, alors:
                if(window.innerWidth > 980) {

                    // On attribue une nouvelle valeur à la width de notre template de gauche, pour que l'image soit bien aligné au centre
                    document.querySelector('.pp-c-div-main-f-img-carousel').style.width = `calc(100% + ${carouselTemplateWidth})`;

                    // Si un des sliders n'a pas d'enfant on le retire du DOM
                    document.querySelectorAll('.pp-slide-left-template').forEach(div => div.childElementCount === 0 ? div.remove() : '')

                    // On attribue une width à 100% au slider au cas où il y'aurait transition entre breakpoint au redimensionnement
                    sliderClickedLeftTemplate.style.width = "100%";
                } 

                // Si la fenêtre de largeur d'écran est supérieur à 720px et inférieur ou égale à 980px, alors:
                if(window.innerWidth <= 980 && window.innerWidth > 720) {

                    // On rétabli la width du carousel au centre à 100%
                    document.querySelector('.pp-c-div-main-f-img-carousel').style.width = "100%";
                    
                    // Si l'on ne détecte pas la/les slide(s) dans le template ou que le reste de la division entre les enfants du slide soit inférieur à 4   
                    if(!document.querySelector('.pp-slide-left-template') || (document.querySelector('.pp-slide-left-template').childElementCount % 4 < 4)) {

                        // On execute la fonction SlideInitiator avec comme deuxième paramètre le nombre d'enfants par slide
                        SlideInitiator(document.querySelectorAll('.pp-img-carousel-left-template'), 4,   "pp-slide-left-template", '.pp-slider-left-template')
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
                    sliderClickedLeftTemplate.style.height = "100%";
                }

                // On execute la fonction SlideParameters avec le slider et les slides de notre template
                SlideParameters(document.querySelector('.pp-slider-left-template'), document.querySelectorAll('.pp-slide-left-template'))

                // Au plus vite, on rétabli la transition du slider
                setTimeout(() => {
                    sliderClickedLeftTemplate.style.transition = "transform 1.75s ease";
                })

                // Si la fenêtre de largeur d'écran est infèrieur ou égale à 720px
                if(window.innerWidth <= 720) {

                    // On éxecute la fonction closePPClickedCarousel (on revient vers l'interface principale de la page produit)
                    closePPClickedCarousel();
                }
            }
        }

        // Execution au redimensionnement de handlerResizeOnMenuAfterImgClick
        window.addEventListener('resize', handleResizeOnMenuAfterImgClick);

        // On va récupèrer à partir de la slide parente de 'pp-main-full-img', son aîné (l'élement qui lui précède)
        let previousSiblingMFISLP = document.querySelector('.pp-slide-left-template .pp-main-full-img').closest('.pp-slide-left-template').previousElementSibling;

        // Initialisation de containerPreviousSibling, un tableau vide
        let containerPreviousSibling = [];

        // Via la boucle while on va récupérer TOUT les éléments qui précèdent de la slide parente à 'pp-main-full-img' 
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
                sliderClickedLeftTemplate.appendChild(div);
            }
        })
    } 

    const allPPImgComplete = document.querySelectorAll('.pp-main-image, .part2_div-image img');

    // Pour chaque image issue de l'array : arrayAllPPImgComplete
    allPPImgComplete.forEach((img, index) => {

        // Au click sur chaque image
        img.addEventListener('click', () => {

            // Si la fenêtre de largeur d'écran est supérieur à 720px, alors:
            if(window.innerWidth > 720) {

                // On récupère l'affichage du carousel via la méthode 'ppDisplayDiapoMenu'
                ppDisplayCarouselClicked(img);
            
                /* MISE EN PLACE DU CAROUSEL DEROULANT DE GAUCHE */

                // Initialisation des flèches directionnelles
                previousArrowClickedCarousel = document.querySelector('.pp-div-left-carousel-t-arrow');
                nextArrowClickedCarousel = document.querySelector('.pp-div-left-carousel-b-arrow');

                // Reinitialisation de direction
                direction = null;

                // Fonction qui va gérer au click, selon les conditions, les instructions données via les fonctions PreviousSlide, FollowingSlide et slideTransitionEndEvent
                function leftTemplateCarousel() {
                    // Si le template à gauche et le carousel au centre est détecté dans le DOM
                    if(document.querySelector('.pp-container-carousel-left-template') && document.querySelector('.pp-c-div-main-f-img-carousel')) {
                        console.log("come feel it")

                        // Si la fenêtre de largeur d'écran est supérieur à 980px, alors:
                        if(window.innerWidth > 980) {
                            
                            // Ecouteur d'évènement au click, sur previousArrowClickedCarousel, il agit sur le template vertial (la transition se fera sur l'axe Y):
                            document.querySelector('.pp-div-left-carousel-t-arrow').addEventListener('click', () => PreviousSlide(document.querySelector('.pp-carousel-left-template'), document.querySelector('.pp-slider-left-template'), document.querySelectorAll('.pp-slide-left-template'), "Y"));

                            // Ecouteur d'évènement au click, sur nextArrowClickedCarousel, il agit sur le template vertical (la transition se fera sur l'axe Y):
                            document.querySelector('.pp-div-left-carousel-b-arrow').addEventListener('click', () => FollowingSlide(document.querySelector('.pp-carousel-left-template'), document.querySelector('.pp-slider-left-template'), document.querySelectorAll('.pp-slide-left-template'), "Y"));
                            
                        }

                        // Si la fenêtre de largeur d'écran est ub==inférieur ou égale à 980px et supérieur à 720px, alors:
                        if(window.innerWidth <= 980 && window.innerWidth > 720) {

                            // Ecouteur d'évènement au click, sur previousArrowClickedCarousel, il agit sur le template horizontal (la transition se fera sur l'axe X):
                            document.querySelector('.pp-div-left-carousel-t-arrow').addEventListener('click', () => PreviousSlide(document.querySelector('.pp-carousel-left-template'), document.querySelector('.pp-slider-left-template'), document.querySelectorAll('.pp-slide-left-template'), "X"));
                            
                            // Ecouteur d'évènement au click, sur nextArrowClickedCarousel, il agit sur le template horizontal (la transition se fera sur l'axe X):
                            document.querySelector('.pp-div-left-carousel-b-arrow').addEventListener('click', () => FollowingSlide(document.querySelector('.pp-carousel-left-template'), document.querySelector('.pp-slider-left-template'), document.querySelectorAll('.pp-slide-left-template'), "X"));
                                
                        }
                    }    
                }

                // Ecouteur d'évènement sur le slider à la fin de transition
                document.querySelector('.pp-slider-left-template').addEventListener('transitionend', () => SliderEndEffects(document.querySelector('.pp-slider-left-template'), "pp-main-slide-left-template"));

                // Execution de la fonction ci-dessus, sans l'actualisation au redimensionnement de la largeur de fenêtre d'écran
                leftTemplateCarousel();

                // Execution de la fonction ci-dessus, avec l'actualisation au redimensionnement de la largeur de fenêtre d'écran
                window.addEventListener('resize', leftTemplateCarousel);

                /***** MISE EN PLACE DU "CAROUSEL" (APRES CLICK SUR IMAGE) *****/

                // Nodelist de toutes les images du carousel
                let fullImg = document.querySelectorAll('.pp-full-img img');

                // On déclare sur chaque image (full) qui n'a pas l'élement 'pp-main-full-img', la classe 'pp-cliked-carousel-img-hidden'
                document.querySelectorAll('.pp-full-img img:not(.pp-main-full-img)').forEach(carouselImg => {
                    carouselImg.classList.add("pp-full-img-hidden");
                })

                /*** MISE EN PLACE DU COMPTEUR (EN HAUT A DROITE DE L'IMAGE EN VISU)  ***/

                // Initialisation du compteur qui prend en premier l'index de l'image clické puis la quantité max de allPPImgComplete
                let htmlPPFullImgCount = `<p class="pp-main-carousel-count">${index + 1}/${allPPImgComplete.length}</p>` 

                // On l'insère juste après l'élement "pp-div-main-f-img-carousel"
                document.querySelector('.pp-div-main-f-img-carousel').insertAdjacentHTML('beforeend', htmlPPFullImgCount);


                /*** AU CLICK SUR UNE DES IMAGES DU CAROUSEL GAUCHE, ON REND FLOUE CELLE-CI PUIS ON L'AFFICHE AU CENTRE ***/

                // Initialisation de la allImg imgClickedLeftTemplate qui contient toutes images du carousel gauche
                let imgClickedLeftTemplate = document.querySelectorAll('.pp-img-carousel-left-template img');

                // On récupère la valeur de 'pp-main-carousel-count'
                let mainImgCount = document.querySelector('.pp-main-carousel-count').innerHTML;

                // Pour chaque image issue de l'élement 'pp-img-carousel-left-template' 
                imgClickedLeftTemplate.forEach(templateImg => {
                    
                    // Ecouteurs d'évènement, au click sur celles-ci:
                    templateImg.addEventListener('click', () => {

                        // Cette variable récupère la valeur de l'attribut classe de notre image, sépare ses classe en sous-string et on en récupère la première
                        templateImgBasicRef = templateImg.className.split(' ')[0];
                        
                        // Via la méthode indexOf(), on récupère l'index de la seule lettre "n" présente dans templateImgBasicRef, 
                        templateImgNRef = templateImgBasicRef.indexOf('n');

                        // On récupère tout ce qu'il y'a après la lettre "n" via index avec la méthode slice()
                        templateImgRef = templateImgBasicRef.slice(templateImgNRef + 1);

                        // Pour chacune des images du carousel (image présente au centre):
                        fullImg.forEach(carouselImg => {

                            // Si l'image qui a été clické via le template (carousel à gauche) à la même classe que l'une des images au centre (visible ou non)
                            if(templateImg.classList.contains(templateImgBasicRef) && carouselImg.classList.contains(templateImgBasicRef)) {

                                // Pour chacune des images (templateImg ou carouselImg) qui ont actuellement la classe 'pp-main-full-img' leurs retirer cette classe 
                                document.querySelectorAll('.pp-main-full-img').forEach(img => {
                                    img.classList.remove("pp-main-full-img");
                                })
                                
                                // Ajouter à l'image clické la classe 'pp-main-full-img'
                                templateImg.classList.add("pp-main-full-img");

                                // Ajouter à l'image correspondante la classe 'pp-main-full-img'
                                carouselImg.classList.add("pp-main-full-img");

                                // Lui retirer la classe 'pp-full-img-hidden' 
                                carouselImg.classList.remove("pp-full-img-hidden");
                    
                                // De mainImgCount on récupère l'index de la valeur '/'
                                mainImgSplitCount = mainImgCount.indexOf("/");

                                // On récupère le total grâce à mainImgSplitCount 
                                // (on prend en compte tout ce qui vient après son index via slice(), utile s'il y'a un nombre à deux chiffres d'images)
                                mainImgTotalCount = mainImgCount.slice(mainImgSplitCount + 1);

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
                let previousFullImgArrow = document.querySelector('.pp-full-img-l-arrow');
                let nextFullImgArrow = document.querySelector('.pp-full-img-r-arrow'); 

                // Ecouteur d'évènement au click, sur la flèche gauche (précèdente) de l'image centrée:
                previousFullImgArrow.addEventListener('click', () => {
                    console.log('do it again')
                                    
                    // mainImgSplit récupère à partir de mainImgCount, l'index de la valeur '/'
                    mainImgSplitCount = mainImgCount.indexOf("/");

                    // mainImgTotalCount récupère la quantité totale d'images grâce à la propriété length utilisé sur allPPImgComplete
                    mainImgTotalCount = allPPImgComplete.length;

                    // mainImgCount devient soit:
                    // Si mainImgCount ne vaut pas 1 alors: on soustrait par 1 l'actuel nombre à gauche de la barre de compte et on rajoute le reste tel quel
                    // Sinon: on ajoute le total/total
                    mainImgCount = parseInt(mainImgCount.slice(0, mainImgSplitCount), 10) !== 1 ? (parseInt(mainImgCount.slice(0, mainImgSplitCount), 10) - 1) + `${mainImgCount.slice(mainImgSplitCount)}`: `${mainImgTotalCount}/${mainImgTotalCount}`;
            
                    // On ajoute mainImgCount à 'pp-main-carousel-count'
                    document.querySelector('.pp-main-carousel-count').innerHTML = mainImgCount;

                    /**********************************************************************/

                    // mainImg récupère l'image centrée
                    let mainImg = document.querySelector('.pp-main-full-img');
                    
                    // Cette variable récupère la valeur de l'attribut classe de notre image, sépare ses classes en sous-string et on en récupère la première
                    mainImgRef = mainImg.className.split(' ')[0];

                    // Via la méthode indexOf(), on récupère l'index de la seule lettre "n" présente dans mainImgRef 
                    mainImgNRef = mainImgRef.indexOf("n");
                    
                    // On récupère tout ce qu'il y'a après la lettre "n" (l'identifiant de l'image) via index avec la méthode slice()
                    mainImgRef = mainImgRef.slice(mainImgNRef + 1);
                    
                    // mainImgRef étant une chaîne de caractères ont le transforme en entier
                    mainImgRef = parseInt(mainImgRef, 10);
                    
                    // Pour chacune des images au centre qui n'est pas 'pp-main-full-img' (qui n'est pas visible au centre):
                    document.querySelectorAll('.pp-full-img img:not(.pp-main-full-img)').forEach(carouselImg => {
                        
                        // Si mainImg contient 'pp-full-img-n1', alors:
                        if(mainImg.classList.contains("pp-full-img-n1")) {

                            // Sélectionner les images ayant la réference de 'pp-main-full-img' et leurs retirer cette classe
                            document.querySelectorAll(`.pp-full-img-n${mainImgRef}`).forEach(img => {
                                img.classList.remove('pp-main-full-img');
                            })
                            
                            // Sélectionner toutes les images avec la réfèrence (n°) au total et leurs ajouter la classe 'pp-main-full-img'
                            document.querySelectorAll(`.pp-full-img-n${mainImgTotalCount}`).forEach(img => {
                                img.classList.add("pp-main-full-img");
                            })

                            // Et retirer 'pp-full-img-hidden' à la concernée
                            document.querySelector(`.pp-full-img-n${mainImgTotalCount}`).classList.remove("pp-full-img-hidden");
                        }

                        // Si elle contient la classe avec la réfèrence (n°) inférieur de 1 à l'élement 'pp-main-full-img', alors:
                        if(carouselImg.classList.contains(`pp-full-img-n${mainImgRef - 1}`)) {
                            
                            // Sélectionner les images ayant la réference de 'pp-main-full-img' et leurs retirer cette classe
                            document.querySelectorAll(`.pp-full-img-n${mainImgRef}`).forEach(img => {
                                img.classList.remove('pp-main-full-img');
                            })
                            
                            // Sélectionner toutes les images avec la réfèrence (n°) inférieur de 1 à l'élement 'pp-main-full-img'
                            document.querySelectorAll(`.pp-full-img-n${mainImgRef - 1}`).forEach(img => {
                                // Leurs attribuer la classe 'pp-main-full-img'
                                img.classList.add("pp-main-full-img");
                            })

                            // Et retirer 'pp-full-img-hidden' à la concernée
                            document.querySelector(`.pp-full-img-n${mainImgRef - 1}`).classList.remove("pp-full-img-hidden");
                        }
                        
                    })
                })
                // Ecouteur d'évènement, au click sur la flèche droite (suivante) de l'image centrée:
                nextFullImgArrow.addEventListener('click', () => {

                    console.log(" ihoho")
                                    
                    // mainImgSplit récupère à partir de mainImgCount, l'index de la valeur '/'
                    mainImgSplitCount = mainImgCount.indexOf("/");

                    // mainImgTotalCount récupère la quantité totale d'images grâce à la propriété length utilisé sur allPPImgComplete
                    mainImgTotalCount = allPPImgComplete.length;

                    // mainImgCount devient soit:
                    // Si mainImgCount est infèrieur à mainImgTotalCount alors: on additione par 1 l'actuel nombre à gauche de la barre de compte et on rajoute le reste tel quel
                    // Sinon: on ajoute manuellement avant le nombre total d'image "1/"
                    mainImgCount = parseInt(mainImgCount.slice(0, mainImgSplitCount), 10) < mainImgTotalCount ? (parseInt(mainImgCount.slice(0, mainImgSplitCount), 10) + 1) + `${mainImgCount.slice(mainImgSplitCount)}`: "1/" + mainImgTotalCount;
            
                    // On ajoute mainImgCount à 'pp-main-carousel-count'
                    document.querySelector('.pp-main-carousel-count').innerHTML = mainImgCount;

                    /**********************************************************************/

                    // mainImg récupère l'image centrée
                    let mainImg = document.querySelector('.pp-main-full-img');

                    // Cette variable récupère la valeur de l'attribut classe de notre image, sépare ses classes en sous-string et on en récupère la première
                    mainImgRef = mainImg.className.split(' ')[0];

                    // Via la méthode indexOf(), on récupère l'index de la seule lettre "n" présente dans mainImgRef 
                    mainImgNRef = mainImgRef.indexOf("n");

                    // On récupère tout ce qu'il y'a après la lettre "n" (l'identifiant de l'image) via index avec la méthode slice()
                    mainImgRef = mainImgRef.slice(mainImgNRef + 1);

                    // mainImgRef étant une chaîne de caractères ont le transforme en entier
                    mainImgRef = parseInt(mainImgRef, 10);

                    // Pour chacune des images au centre qui n'est pas 'pp-main-full-img' (qui n'est pas visible au centre):
                    document.querySelectorAll('.pp-full-img img:not(.pp-main-full-img)').forEach(carouselImg => {

                        // Si elle contient la classe avec la réfèrence (n°) supérieur de 1 à l'élement 'pp-main-full-img', alors:
                        if(carouselImg.classList.contains(`pp-full-img-n${mainImgRef + 1}`)) {

                            // Sélectionner les images ayant la réference de 'pp-main-full-img' et leurs retirer cette classe
                            document.querySelectorAll(`.pp-full-img-n${mainImgRef}`).forEach(img => {
                                img.classList.remove("pp-main-full-img");
                            })
                            
                            // Sélectionner toutes les images avec la réfèrence (n°) supérieur de 1 à l'élement 'pp-main-full-img'
                            document.querySelectorAll(`.pp-full-img-n${mainImgRef + 1}`).forEach(img => {
                                // Leurs attribuer la classe 'pp-main-full-img'
                                img.classList.add("pp-main-full-img");
                            })

                            // Et retirer 'pp-full-img-hidden' à la concernée
                            document.querySelector(`.pp-full-img-n${mainImgRef + 1}`).classList.remove("pp-full-img-hidden");
                        }

                        // Si la réfèrence de l'image centré est supérieur au total d'images disponible dans le carousel, alors:
                        if(mainImgRef + 1 > fullImg.length) {

                            // On retire la classe 'pp-main-full-img' à l'élement concerné
                            mainImg.classList.remove('pp-main-full-img');

                            // On ajoute à toutes élement ayant la classe '.pp-full-img-n1' la classe 'pp-main-full-img'
                            document.querySelectorAll('.pp-full-img-n1').forEach(img => {
                                img.classList.add("pp-main-full-img");
                            })
                            
                            // Et on retire 'pp-full-img-hidden' à la concernée
                            document.querySelector('.pp-full-img-n1').classList.remove("pp-full-img-hidden");
                        }
                    })
                })    
            }
        })         
    })
}

export default ModalCarousel