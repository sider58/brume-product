// Fonction qui gère au click sur une des flèches la direction du carousel sur l'axe X en fonction de la window
const handleModalCarousel = (previousArrow, followingArrow, PreviousSlide, FollowingSlide, closeModal) => {

    if(window.innerWidth > 980) {
        
        // Transition sur l'axe Y
        previousArrow.addEventListener('click', () => PreviousSlide("Y"));
        followingArrow.addEventListener('click', () => FollowingSlide("Y"));
    }

    if(window.innerWidth <= 980 && window.innerWidth > 720) {

        // Transition sur l'axe X
        previousArrow.addEventListener('click', () => PreviousSlide("X"));
        followingArrow.addEventListener('click', () => FollowingSlide("X"));
    }
}

export default handleModalCarousel