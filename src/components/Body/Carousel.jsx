import "../../styles/MainCarousel.css"
import useImages from './useImages'
import loadingImg from '../../assets/bforbrume.gif'
import {useRef, useState, useEffect, useCallback, Suspense, lazy} from 'react'
import ImageResizing from './Carousel/functions/ImageResizing'
import MainCarousel from './Carousel/MainCarousel'
import { createPortal } from 'react-dom'
import useRedimensionningImages from "./Carousel/functions/useRedimensionningImages"

function Carousel() {
    const {carouselImgRoot} = useImages();
    const carouselElements = useRef({});
    
    const setRef = (key) => (el) => {
        if (el) carouselElements.current[key] = el;
    };

    const [isMethodExecuted, setIsMethodExecuted] = useState({
        imgResizing: false,
        redimensionningImg: false,
    });

    ImageResizing(carouselElements.current['part2_slider'], setIsMethodExecuted)

    const handleImageLoad = useRedimensionningImages(setIsMethodExecuted);

    const imagesLoaded = isMethodExecuted.imgResizing && isMethodExecuted.redimensionningImg;

    const carouselLoading = carouselElements.current['carousel-loading'];
    const carouselContainer = carouselElements.current['part2_carousel'];

    if(imagesLoaded) {

        setTimeout(() => {

            !carouselLoading.classList.contains("loading-off") && carouselLoading.classList.add("loading-off")
            !carouselContainer.classList.contains("show-carousel") && carouselContainer.classList.add("show-carousel")
        }, 1500)
    } 

    MainCarousel(carouselElements);

    const [showModal, setShowModal] = useState(false);
    const [clickedImgId, setClickedImgId] = useState(null);

    const ModalCarousel = lazy(() => import('./Carousel/ModalCarousel'))

    const getClickedImgId = (e) => {
        window.innerWidth > 720 && setShowModal(true);
        setClickedImgId(e.target.className);
    };

    useEffect(() => {
        if (!showModal && document.body.classList.contains("oY")) {
            document.body.classList.remove("oY");
        }
    }, [showModal]);
    
    return (
        <>
            <div ref={setRef('part2')} className="part2">

                {/* Test temporaire : Supprimer Suspense */}
                <img ref={setRef('carousel-loading')} className="carousel-loading" src={loadingImg} alt="loading-img" />

                <div ref={setRef('part2_carousel')} className="part2_carousel">
                    <div ref={setRef('pp-c-arrows')} className="pp-c-arrows">
                        <img ref={setRef('pp-left-arrow')} className="pp-left-arrow" src="/src/assets/icones/SLIDE RIGHT.svg" alt="Left Arrow" />
                        <img ref={setRef('pp-right-arrow')} className="pp-right-arrow" src="/src/assets/icones/SLIDE RIGHT.svg" alt="Right Arrow" />
                    </div>

                    <div ref={setRef('part2_slider')} className="part2_slider">
                        {carouselImgRoot.map((image) => (
                            <div className="part2_div-image" key={image.id}>
                                <img
                                    className={"pp-img-n" + (image.id + 1)}
                                    src={image.src}
                                    onLoad={(e) => handleImageLoad(e)}
                                    onClick={(e) => getClickedImgId(e)}
                                    alt={"pp-img-n" + (image.id + 1)}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {showModal &&
                <Suspense fallback={<img ref={setRef('suspense-carousel-loading')} className="suspense-carousel-loading" src={loadingImg} alt="suspense-loading-img" />}> 
                    {createPortal(<ModalCarousel clickedImgId={clickedImgId} closeModal={() => setShowModal(false)} />, document.querySelector('.container-modal'))}
                </Suspense>
            }
        </>
    );
}

export default Carousel