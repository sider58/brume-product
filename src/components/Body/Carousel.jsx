import {useState, useEffect} from 'react'
import MainCarousel from './Carousel/MainCarousel'
import ModalCarousel from './Carousel/ModalCarousel'
import mainPicture from '../../assets/images/eytys_titan-wool-black-pack-desktop-p.jpg';
import image1 from '../../assets/images/eytys_titan-wool-black-pack-desktop-p.jpg'
import image2 from '../../assets/images/eytys_titan-wool-black-f-02.jpg'
import image3 from '../../assets/images/eytys_titan-wool-black-f-03.jpg'
import image4 from '../../assets/images/eytys_titan-wool-black-f-04.jpg'
import image5 from '../../assets/images/eytys_titan-wool-black-m-02.jpg'
import image6 from '../../assets/images/eytys_titan-wool-black-m-03.jpg'
import image7 from '../../assets/images/eytys_titan-wool-black-m-04.jpg'


function Carousel() {

    // const [imgNativeHeight, setImgNativeHeight] = useState(null);
    // const [imgNativeWidth, setImgNativeWidth] = useState(null);

    // const carouselImg = [
    //     {id: 1, src: '../../assets/images/eytys_titan-wool-black-pack-desktop-p.jpg'},
    //     {id: 1, src: '../../assets/images/eytys_titan-wool-black-f-02.jpg'},
    //     {id: 1, src: '../../assets/images/eytys_titan-wool-black-f-03.jpg'}
    // ]

    // const handleImageLoad = (event, index) => {
    //     const img = event.target;

    //     setImgNativeHeight((prevHeight) => ({
    //         ...prevHeight, [index]: img.naturalHeight
    //     }))

    //     setImgNativeWidth((prevWidth) => ({
    //         ...prevWidth, [index]: img.naturalWidth
    //     }))

    //     console.log(img.naturalWidth, img.naturalHeight)
    // }
    
    
    useEffect(() => {
        MainCarousel();
        ModalCarousel()
    }, []); 

    return (
        <div className="part2">
            <div className="part2_carousel">
                <div className="pp-c-arrows">
                    <img className="pp-left-arrow" src="/icones/SLIDE RIGHT.svg" alt="Left Arrow" />
                    <img className="pp-right-arrow" src="/icones/SLIDE RIGHT.svg" alt="Right Arrow" />
                </div>

                <div className="part2_slider">
                    {/* {carouselImg.map(img => {
                        <div className="part2_div-image">
                            <img src={img.src} onLoad={(e) => handleImageLoad(e, img.id)} />
                        </div>
                    })} */}
                    <div className="part2_div-image">
                        <img src={mainPicture}/>
                    </div>
                    <div className="part2_div-image">
                        <img src={image5} />
                    </div>
                    <div className="part2_div-image">
                        <img src={image6} />
                    </div>
                    <div className="part2_div-image">
                        <img src={image7}/>
                    </div>
                    <div className="part2_div-image">
                        <img src={image6} />
                    </div>
                    <div className="part2_div-image">
                        <img src={image7}/>
                    </div>
                    <div className="part2_div-image">
                        <img src={image6} />
                    </div>
                    <div className="part2_div-image">
                        <img src={image7}/>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Carousel