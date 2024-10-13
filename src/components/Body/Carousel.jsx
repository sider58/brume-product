import {useRef, useState, useEffect} from 'react'
import MainCarousel from './Carousel/MainCarousel'
import ModalCarousel from './Carousel/ModalCarousel'
import ImageResizing from './Carousel/functions/ImageResizing'
import image1 from '../../assets/images/eytys_titan-wool-black-f-02.jpg'
import image2 from '../../assets/images/eytys_titan-wool-black-f-03.jpg'
import image3 from '../../assets/images/eytys_titan-wool-black-f-04.jpg'
import image4 from '../../assets/images/eytys_titan-wool-black-m-02.jpg'
import image5 from '../../assets/images/eytys_titan-wool-black-m-03.jpg'
import image6 from '../../assets/images/eytys_titan-wool-black-m-04.jpg'


function Carousel() {

    const images = [
        {id: 1, src: image1},
        {id: 2, src: image2},
        {id: 3, src: image3},
        {id: 4, src: image4},
        {id: 5, src: image5},
        {id: 6, src: image6},
    ];
    
    const [imgNativeDimensions, setImgNativeDimensions] = useState([]);
    
    // Une fois les images chargés, on va pouvoir inscrire ces données dans un état qui vont nous servir dans ImageResize
    const handleImageLoad = (event) => {

        const img = event.target;

        const width = event.target.naturalWidth;
        const height = event.target.naturalHeight;

        setImgNativeDimensions((prevHeight) => ([...prevHeight, {img, width, height}]));
    }

    // ImageResize va nous permettre de redimensionner certaines images qui pourraient etre compressé par un élement parent
    useEffect(() => {

        ImageResizing(imgNativeDimensions)
    }, [imgNativeDimensions])

    useEffect(() => {
        
        MainCarousel();
        ModalCarousel()
    }, []); 

    return (
        <div className="part2">
            <div className="part2_carousel">
                <div className="pp-c-arrows">
                    <img className="pp-left-arrow" src="/src/assets/icones/SLIDE RIGHT.svg" alt="Left Arrow" />
                    <img className="pp-right-arrow" src="/src/assets/icones/SLIDE RIGHT.svg" alt="Right Arrow" />
                </div>

                <div className="part2_slider">
                    {images.map((image) => (
                        <div className="part2_div-image" key={image.id}>
                            <img src={image.src} onLoad={(e) => handleImageLoad(e)} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Carousel