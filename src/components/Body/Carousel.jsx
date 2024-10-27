import image1 from '../../assets/images/eytys_titan-wool-black-f-02.jpg'
import image2 from '../../assets/images/eytys_titan-wool-black-f-03.jpg'
import image3 from '../../assets/images/eytys_titan-wool-black-f-04.jpg'
import image4 from '../../assets/images/eytys_titan-wool-black-m-02.jpg'
import image5 from '../../assets/images/eytys_titan-wool-black-m-03.jpg'
import image6 from '../../assets/images/eytys_titan-wool-black-m-04.jpg'
import {useRef, useState, useEffect} from 'react'
import ImageResizing from './Carousel/functions/ImageResizing'
import MainCarousel from './Carousel/MainCarousel'
import ModalCarousel from './Carousel/ModalCarousel'
import { createPortal } from 'react-dom'


function Carousel() {

    const images = [
        {id: 1, src: image1},
        {id: 2, src: image2},
        {id: 3, src: image3},
        // {id: 4, src: image4},
        // {id: 5, src: image5},
        // {id: 6, src: image6},
    ];

    const carouselElements = useRef({});
    
    const [imgNativeDimensions, setImgNativeDimensions] = useState([]);
    
    // Une fois les images chargés, on va pouvoir inscrire ces données dans un état qui vont nous servir dans ImageResize
    const handleImageLoad = (event) => {

        const img = event.target;

        const nativeWidth = event.target.naturalWidth;
        const nativeHeight = event.target.naturalHeight;

        setImgNativeDimensions((prevHeight) => ([...prevHeight, {img, nativeWidth, nativeHeight}]));
    }


    // ImageResize va nous permettre de redimensionner certaines images qui pourraient etre compressé par un élement parent
    ImageResizing(imgNativeDimensions, carouselElements.current['part2_slider'])
    MainCarousel(carouselElements);

    const [showModal, setShowModal] = useState(false);

    const someMethod = (e) => {
        setShowModal(true);
    }

    // useEffect(() => {
        
        ModalCarousel()
    // }, []); 

    return (
        // {showModal && createPortal(
        //     <h1>Test</h1>, document.body
        // )}
        <div ref={el => carouselElements.current['part2'] = el} className="part2">
            <div ref={el => carouselElements.current['part2_carousel'] = el} className="part2_carousel">
                <div ref={el => carouselElements.current['pp-c-arrows'] = el} className="pp-c-arrows">
                    <img ref={el => carouselElements.current['pp-left-arrow'] = el} className="pp-left-arrow" src="/src/assets/icones/SLIDE RIGHT.svg" alt="Left Arrow" />
                    <img ref={el => carouselElements.current['pp-right-arrow'] = el} className="pp-right-arrow" src="/src/assets/icones/SLIDE RIGHT.svg" alt="Right Arrow" />
                </div>

                <div ref={el => carouselElements.current['part2_slider'] = el} className="part2_slider">
                    {images.map((image) => (
                        <div className="part2_div-image" key={image.id}>
                            <img className={"pp-img-n" + (image.id + 1)} src={image.src} onLoad={(e) => handleImageLoad(e)} onClick={someMethod} alt={"pp-img-n" + (image.id + 1)} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Carousel