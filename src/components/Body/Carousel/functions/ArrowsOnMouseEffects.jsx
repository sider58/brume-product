function ArrowsOnMouseEffects(mouseTarget, slider, arrowsParent) {

    if(slider.querySelectorAll('.part2_div-image img').length >= 4 || window.innerWidth <= 980 && elements.current['part2_slider'].querySelectorAll('.part2_div-image img').length >= 2) {

        mouseTarget.addEventListener('mouseover', () => {

            if(window.innerWidth > 720) {
                arrowsParent.classList.add("show-arrows");
            }    
        })

        mouseTarget.addEventListener('mouseleave', () => {

            if(window.innerWidth > 720) {
                arrowsParent.classList.remove("show-arrows");
            }    
        })
    }

    else {
        mouseTarget.addEventListener('mouseover', () => {
            arrowsParent.forEach(arrows => arrows.classList.remove("show-arrows"));
        })
    }
}

export default ArrowsOnMouseEffects