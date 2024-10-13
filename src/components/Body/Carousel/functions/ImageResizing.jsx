
// Avec cette fonction nous pourrons redimensionné une image qui pourrait etre compressé par la width/height de son parent
function ImageResizing(tab) {

    tab.forEach(obj => {
        
        const img = obj.img

        if(obj.width > obj.height) {
            img.style.padding = "1.75vw 0";
        }

        if(obj.height > obj.width) {
            img.style.padding = "0 1.75vw";
        }
    });


    // Etablit une hauteur = largeur de la première image du carousel, pour que chaque image soit carré (ajustement possible en bas)
    function initiateSliderHeight() {

        if(window.innerWidth > 720) {

            setTimeout(() => {
                document.querySelector('.part2_slider').style.height = `${getComputedStyle(document.querySelector('.part2_div-image img')).width}`;                 
            })  
        }
    }

    // Execution de la  initiateSliderHeight()
    initiateSliderHeight();

    // Ecouteur d'évènement sur la fenêtre à chaque redimensionnement de celle-ci avec comme fonction initiateSliderHeight
    window.addEventListener('resize', initiateSliderHeight); 
}

export default ImageResizing