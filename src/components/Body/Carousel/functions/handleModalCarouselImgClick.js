// Fonction qui va gérer au click sur l'une des images du carousel, son affichage au centre et son propre floutage
const handleModalCarouselImgClick = (slider, carouselImg, divCenterImg, centerImgCount) => {
    carouselImg.forEach(img => {
        img.addEventListener('click', () => {

            if(!img.closest("div").classList.contains("pp-main-modal-carousel-div-img")) {

                const imgRef = img.classList.value;
                const divCenterImgChilds = Array.from(divCenterImg.children);
                const imgIndex = divCenterImgChilds.findIndex(child => child.classList[0] == img.classList[0]) + 1;
                
                const centerImg = divCenterImg.querySelectorAll('img')    

                centerImg.forEach(zImg => {

                    if(zImg.classList.contains(imgRef)) {

                        // Update sur le carousel
                        slider.querySelector('.pp-main-modal-carousel-div-img').classList.remove("pp-main-modal-carousel-div-img");
                        img.closest("div").classList.add("pp-main-modal-carousel-div-img");
                        
                        // L'actuel image centré laisse sa place
                        divCenterImg.querySelector('.pp-main-center-img').classList.add("pp-center-img-hidden");
                        divCenterImg.querySelector('.pp-main-center-img').removeAttribute("alt")
                        divCenterImg.querySelector('.pp-main-center-img').classList.remove("pp-main-center-img");
                        
                        // L'image clické s'affiche au centre
                        zImg.classList.remove("pp-center-img-hidden");
                        zImg.classList.add("pp-main-center-img");
                        zImg.setAttribute("alt", "pp-main-center-img")

                        // Update du compteur
                        centerImgCount.innerHTML = `${imgIndex}/${centerImg.length}`;
                    }   
                })
            }
        })
    })
}

export default handleModalCarouselImgClick