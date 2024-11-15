// La fonction du carousel qui va nous permettre de créer des slides, via la segmentation des blocks images
const slideInitiator = (allImg, interval, slideClass, slider) => {

    const tab = [];

    // allImg passe du statut d'une nodelist à celui d'un Array
    // Via l'instruction "reste" on va venir découper l'Array tout les X objets à partir d'interval 
    // ce qui nous donne un Array de plusieurs tableaux composé de X objets, qu'on enregistre dans le tableau vide tab
    Array.from(allImg).forEach((div, index, array) =>  !(index % interval) ? tab.push(array.slice(index, index + interval)) : '');


    // Pour chacuns des array d'images:
    tab.forEach(arr => {

        // Initialisation du slide, la div qui va englober toutes nos images de façon segmentée
        const slide = document.createElement('div');

        slide.classList.add(slideClass);

        arr.forEach(img => {
            slide.appendChild(img);
        })    

        // On sélectionne l'élement slider (élement parent du slide) et on lui enfante chacunes des slide
        document.querySelector(slider).appendChild(slide);
    })

    let incr = 1;

    // Mise en place d'une incrémentation qui va nous permettre de numéroter nos slides pour les distinguer
    document.querySelectorAll(`.${slideClass}`).forEach(div => {

        div.classList.add(`${slideClass}-n${incr++}`);
    });
}

export default slideInitiator 