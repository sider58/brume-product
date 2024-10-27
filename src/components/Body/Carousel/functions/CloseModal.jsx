// Fonction qui va nous permettre de clore le carousel (le menu affiché après click sur image)
function CloseModal() {

    const background = document.querySelectorAll('body > main, footer');
    
    // On retire l'attribut class du body qui nous permettait de cacher la barre de scroll
    document.body.removeAttribute("class");
    
    // On retire l'attribut style de ".navbar" qui l'incrustait en "position: fixed;"
    document.querySelector('nav').removeAttribute("style")

    // Si le block contenant l'image au centre est présent dans le DOM, alors:
    if(document.querySelector('.pp-big_zoom-img')) {
        // On le retire du DOM
        document.querySelector('.pp-big_zoom-img').remove(); 
    } 

    // Si le menu du carousel est présent dans le DOM
    if(document.querySelector('.pp-container_modal-carousel')) {
        // On le retire également du DOM
        document.querySelector('.pp-container_modal-carousel').remove();
    }

    // Si "l'intercepteur de click" est présent dans le DOM, alors:
    if(document.querySelector('.pp-catch-outside-clicks')) {
        // On le retire du DOM
        document.querySelector('.pp-catch-outside-clicks').remove();
    }

    // Si "la croix de sortie" est présente dans le DOM, alors:
    if(document.querySelector('.cross-modal')) {
        // On le retire du DOM
        document.querySelector('.cross-modal').remove();
    }

    // On retire le flou que l'on avait en arrière plan sur la div principale
    background.forEach(element => element.classList.remove("blured"));

    // Reinitialisation de direction
    const direction = null;
}

export default CloseModal