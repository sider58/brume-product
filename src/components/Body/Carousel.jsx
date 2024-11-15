import "../../styles/MainCarousel.css"
import useImages from './useImages'
import {useRef, useState, useEffect, useCallback} from 'react'
import ImageResizing from './Carousel/functions/ImageResizing'
import MainCarousel from './Carousel/MainCarousel'
import ModalCarousel from './Carousel/ModalCarousel'
import { createPortal } from 'react-dom'
import useRedimensionningImages from "./Carousel/functions/useRedimensionningImages"


function Carousel() {

    const {carouselImgRoot} = useImages();

    const carouselElements = useRef({});
    
    // Récupèration d'élements du carousel
    const setRef = (key) => (el) => {
        if(el) carouselElements.current[key] = el
    }
    
    // ImageResizing va initier des changements essentiels aux images issues du carousel
    ImageResizing(carouselElements.current['part2_slider'])
    
    // Redimensionnement d'images selon leurs hauteurs ou largeur dès leurs chargements
    const handleImageLoad = useRedimensionningImages();

    // Initialisation du carousel principal
    MainCarousel(carouselElements);

    // Futur dentifiant de l'état du carousel
    const [showModal, setShowModal] = useState(false);
    
    // Futur classe de l'une des image cliqué
    const [clickedImgId, setClickedImgId] = useState(null)

    const getClickedImgId = (e) => {
        window.innerWidth > 720 && setShowModal(true)
        setClickedImgId(e.target.className) 
    }

    useEffect(() => {
        // Rétablissement du scroll
        if(!showModal && document.body.classList.contains("oY")) {
            document.body.classList.remove("oY");
        }
    }, [showModal])

    return (
        <>
        {/*** SEGMENT CAROUSEL ***/}
        <div ref={setRef('part2')} className="part2">

            {/*** CAROUSEL ***/}
            <div ref={setRef('part2_carousel')} className="part2_carousel">

                {/*** FLECHES CAROUSEL ***/}
                <div ref={setRef('pp-c-arrows')} className="pp-c-arrows">
                    <img ref={setRef('pp-left-arrow')} className="pp-left-arrow" src="/src/assets/icones/SLIDE RIGHT.svg" alt="Left Arrow" />
                    <img ref={setRef('pp-right-arrow')} className="pp-right-arrow" src="/src/assets/icones/SLIDE RIGHT.svg" alt="Right Arrow" />
                </div>

                {/*** SLIDER ET SES IMAGES ***/}
                <div ref={setRef('part2_slider')} className="part2_slider">
                    {carouselImgRoot.map((image) => (
                        <div className="part2_div-image" key={image.id}>
                            <img className={"pp-img-n" + (image.id + 1)} src={image.src} onLoad={(e) => handleImageLoad(e)} onClick={(e) => getClickedImgId(e)} alt={"pp-img-n" + (image.id + 1)} />
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {showModal &&
            /***** Création du modal : Carousel + Image centrée (conditionné par showModal) *****/
            createPortal(<ModalCarousel clickedImgId={clickedImgId} closeModal={() => setShowModal(false)} />, document.querySelector('.container-modal'))
        }
        </>
    );
}

export default Carousel