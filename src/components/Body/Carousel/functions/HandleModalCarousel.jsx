// Fonction qui va gérer au click, selon les conditions, les instructions données via les fonctions PreviousSlide, FollowingSlide et slideTransitionEndEvent
function handleModalCarousel() {
    // Si le template à gauche et le carousel au centre est détecté dans le DOM
    if(document.querySelector('.pp-container_modal-carousel') && document.querySelector('.pp-big_zoom-img')) {

        // Si la fenêtre de largeur d'écran est supérieur à 980px, alors:
        if(window.innerWidth > 980) {
            
            // Ecouteur d'évènement au click, sur previousArrowClickedCarousel, il agit sur le template vertial (la transition se fera sur l'axe Y):
            document.querySelector('.pp-div-modal-carousel_t-arrow').addEventListener('click', () => PreviousSlide(document.querySelector('.pp-modal-carousel'), document.querySelector('.pp-slider-modal'), document.querySelectorAll('.pp-slide-left-template'), "Y"));

            // Ecouteur d'évènement au click, sur nextArrowClickedCarousel, il agit sur le template vertical (la transition se fera sur l'axe Y):
            document.querySelector('.pp-div-modal-carousel_b-arrow').addEventListener('click', () => FollowingSlide(document.querySelector('.pp-modal-carousel'), document.querySelector('.pp-slider-modal'), document.querySelectorAll('.pp-slide-left-template'), "Y"));
            
        }

        // Si la fenêtre de largeur d'écran est ub==inférieur ou égale à 980px et supérieur à 720px, alors:
        if(window.innerWidth <= 980 && window.innerWidth > 720) {

            // Ecouteur d'évènement au click, sur previousArrowClickedCarousel, il agit sur le template horizontal (la transition se fera sur l'axe X):
            document.querySelector('.pp-div-modal-carousel_t-arrow').addEventListener('click', () => PreviousSlide(document.querySelector('.pp-modal-carousel'), document.querySelector('.pp-slider-modal'), document.querySelectorAll('.pp-slide-left-template'), "X"));
            
            // Ecouteur d'évènement au click, sur nextArrowClickedCarousel, il agit sur le template horizontal (la transition se fera sur l'axe X):
            document.querySelector('.pp-div-modal-carousel_b-arrow').addEventListener('click', () => FollowingSlide(document.querySelector('.pp-modal-carousel'), document.querySelector('.pp-slider-modal'), document.querySelectorAll('.pp-slide-left-template'), "X"));
                
        }
    }    
}

export default handleModalCarousel