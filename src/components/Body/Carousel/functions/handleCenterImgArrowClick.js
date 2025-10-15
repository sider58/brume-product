import showModalCurrentSlide from "./showModalCurrentSlide";

// Fonction qui va gerer les changements lié au click sur l'une des flèches 
const handleCenterImgArrowClick = (divCenterImg, arrow, count, modalCarouselDivImg, slider) => {
                        
    const centerImg = divCenterImg.querySelectorAll('img')    

    const divCenterImgChilds = divCenterImg.children;
    const mainCenterImgIndex = Array.from(divCenterImgChilds).findIndex(child => child.classList.contains("pp-main-center-img"))

    centerImg.forEach(zImg => {

        if(zImg.classList.contains("pp-main-center-img")) {
            
            const centerCountIndex = mainCenterImgIndex + 1;

            // Mise à jour du compteur

            if(arrow === "previous") {
                
                if(centerCountIndex > 1) {
                    count.innerHTML = `${centerCountIndex - 1}/${centerImg.length}`
                }
                if(centerCountIndex === 1) {
                    count.innerHTML = `${centerImg.length}/${centerImg.length}`
                }
            }
            if(arrow === "following") {
                if(centerCountIndex >= 1 && centerCountIndex < centerImg.length) {
                    count.innerHTML = `${centerCountIndex + 1}/${centerImg.length}`
                }
                if(centerCountIndex === centerImg.length) {
                    count.innerHTML = `1/${centerImg.length}`
                }
            } 

            // Retrait de l'image actuel
            zImg.classList.remove("pp-main-center-img");
            zImg.removeAttribute("alt");
            zImg.classList.add("pp-center-img-hidden");
        }

        
        // Affichage de l'image precedente ou suivante selon mainCenterImgIndex
        
        const centerImgLength = centerImg.length - 1;

        if(arrow === "previous") {

            if(mainCenterImgIndex > 0) {
                centerImg[mainCenterImgIndex - 1].classList.remove("pp-center-img-hidden");
                centerImg[mainCenterImgIndex - 1].classList.add("pp-main-center-img");
                centerImg[mainCenterImgIndex - 1].setAttribute("alt", "pp-main-center-img");
            }
            if(mainCenterImgIndex === 0) {
                setTimeout(() => {
                    centerImg[centerImgLength].classList.remove("pp-center-img-hidden");
                    centerImg[centerImgLength].classList.add("pp-main-center-img");
                    centerImg[centerImgLength].setAttribute("alt", "pp-main-center-img");
                })
            }
        }            
        if(arrow === "following") {
            if(mainCenterImgIndex >= 0 && mainCenterImgIndex < centerImgLength) {

                centerImg[mainCenterImgIndex + 1].classList.remove("pp-center-img-hidden");
                centerImg[mainCenterImgIndex + 1].classList.add("pp-main-center-img");
                centerImg[mainCenterImgIndex + 1].setAttribute("alt", "pp-main-center-img");
            }
            if(mainCenterImgIndex === centerImgLength) {
    
                setTimeout(() => {
                    centerImg[0].classList.remove("pp-center-img-hidden");
                    centerImg[0].classList.add("pp-main-center-img");
                    centerImg[0].setAttribute("alt", "pp-main-center-img");
                })
            }
        }
    }) 

    for(let index = 0; index < modalCarouselDivImg.length; index++) {

        // Index de l'image courante (flouté) dans le carousel, relié à celle affiché au centre
        const MainCarouselImgIndex = modalCarouselDivImg[index].classList.contains("pp-main-modal-carousel-div-img") && index;
        const carouselImgLength = modalCarouselDivImg.length - 1;

        // Mise à jour de l'image actuellement affiché (flouté) dans le carousel + affichage de la slide avec l'image courante

        if(arrow === "previous") {
            
            if(MainCarouselImgIndex === 0) {
                modalCarouselDivImg[index].classList.remove("pp-main-modal-carousel-div-img");
                modalCarouselDivImg[modalCarouselDivImg.length - 1].classList.add("pp-main-modal-carousel-div-img")
                
                showModalCurrentSlide(slider, slider.querySelectorAll('.pp-slide-modal'), slider.querySelector('.pp-main-modal-carousel-div-img'))
                break;
            }
            if(MainCarouselImgIndex > 0) {
                modalCarouselDivImg[index].classList.remove("pp-main-modal-carousel-div-img");
                modalCarouselDivImg[MainCarouselImgIndex - 1].classList.add("pp-main-modal-carousel-div-img")
    
                showModalCurrentSlide(slider, slider.querySelectorAll('.pp-slide-modal'), slider.querySelector('.pp-main-modal-carousel-div-img'))
                break;
            }
        }
        if(arrow === "following" && MainCarouselImgIndex !== false) {
            
            if(MainCarouselImgIndex === carouselImgLength) {
                modalCarouselDivImg[index].classList.remove("pp-main-modal-carousel-div-img");
                modalCarouselDivImg[0].classList.add("pp-main-modal-carousel-div-img")
                
                showModalCurrentSlide(slider, slider.querySelectorAll('.pp-slide-modal'), slider.querySelector('.pp-main-modal-carousel-div-img'))
                break;
            }
            if(MainCarouselImgIndex < carouselImgLength) {
                modalCarouselDivImg[index].classList.remove("pp-main-modal-carousel-div-img");
                modalCarouselDivImg[MainCarouselImgIndex + 1].classList.add("pp-main-modal-carousel-div-img")
    
                showModalCurrentSlide(slider, slider.querySelectorAll('.pp-slide-modal'), slider.querySelector('.pp-main-modal-carousel-div-img'))
                break;
            }
        }
    }
}

export default handleCenterImgArrowClick