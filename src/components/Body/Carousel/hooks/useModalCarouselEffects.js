import { useEffect } from 'react';
import { createSlideStructure, handlePrevClick, handleNextClick, handleTransitionEnd } from '../functions/handler';

// Effet pour ré-axer l'image au centre (avec counter et fléches directionnelles)
// On récupère la width du contenant carousel pour l'additionner à celle de "FullImg"
// Pour ré-axer l'image au coeur de l'overlay (visible)
export const useFixModalFullImg = (isComputer, modalCarouselContainerRef, setModalCenterImgWidth) => {
    useEffect(() => {
        isComputer && modalCarouselContainerRef.current 
        ? setModalCenterImgWidth(getComputedStyle(modalCarouselContainerRef.current).width)
        : setModalCenterImgWidth(null);
    }, [isComputer]);
};

// Effet qui vient créer la structure du slider pour le carousel et le MAJ lors d'évènement
export const useModalSlideStructure = (
    clickedImgMainCarousel, 
    currentImgId, 
    modalDirection,
    conditionSlidesModal3, 
    isModalCarousel4Img,
    modalImages,
    setModalSlidesData
) => {
    useEffect(() => {
        // Créer une structure pour notre slider selon certains paramètres
        // La disposition se MAJ en fonction de l'image affiché et de sa slide
        const applyStructure = (clickedImgId, direction = null) => {
            
            // S'applique selon le nombres d'images voulu par slides
            if(clickedImgId && conditionSlidesModal3) {
                setModalSlidesData(createSlideStructure(modalImages, 3, clickedImgId, direction));
            } else if(clickedImgId && isModalCarousel4Img) {
                setModalSlidesData(createSlideStructure(modalImages, 4, clickedImgId, direction));
            }
        };
        
        // La fonction s'applique au mounting puis lorsque l'image change (currentImgId)
        if(clickedImgMainCarousel && !currentImgId) {
            applyStructure(clickedImgMainCarousel.getAttribute("data-key"));
        } else {
            applyStructure(currentImgId, modalDirection);
        }
    }, [
        clickedImgMainCarousel, 
        currentImgId, 
        modalDirection, 
        conditionSlidesModal3, 
        isModalCarousel4Img,
        modalImages
    ]);
};

// Effet qui vient gérer le click sur la flèche précèdente du modal carousel
export const useModalCarouselPrevClick = (
    modalCarouselPrevClick,
    setModalSlidesData,
    modalDirection,
    setModalDirection,
    setIsModalSliderTransition,
    setModalSliderTransform,
    modalSlidesData
) => {
    useEffect(() => {
        if(modalCarouselPrevClick) {
            // Application/vérification de direction et de mouvement depuis slider
            handlePrevClick(setModalSlidesData, modalDirection, setModalDirection);
            setIsModalSliderTransition(true);

            // Paramétrage du sens de défilement du carousel selon la fenêtre de largeur d'écran
            window.innerWidth > 980 
            ? setModalSliderTransform(`translateY(calc(100% / ${modalSlidesData?.container.length}))`)
            : setModalSliderTransform(`translateX(calc(100% / ${modalSlidesData?.container.length}))`);
        } 
    }, [
        modalCarouselPrevClick,
        modalDirection,
        modalSlidesData
    ]);
};

// Effet qui vient gérer le click sur la flèche suivante du modal carousel
export const useModalCarouselNextClick = (
    modalCarouselNextClick,
    setModalSlidesData,
    modalDirection,
    setModalDirection,
    setIsModalSliderTransition,
    setModalSliderTransform,
    modalSlidesData
) => {
    useEffect(() => {
        if(modalCarouselNextClick) {
            // Application/vérification de direction et de mouvement depuis slider
            handleNextClick(setModalSlidesData, modalDirection, setModalDirection);
            setIsModalSliderTransition(true);

            // Paramétrage du sens de défilement du carousel selon la fenêtre de largeur d'écran
            window.innerWidth > 980 
            ? setModalSliderTransform(`translateY(calc(-100% / ${modalSlidesData?.container.length}))`)
            : setModalSliderTransform(`translateX(calc(-100% / ${modalSlidesData?.container.length}))`);
        } 
    }, [
        modalCarouselNextClick,
        modalDirection,
        modalSlidesData
    ]);
};

// Effet qui vient gérer la fin de transition du modal carousel
export const useModalCarouselTransitionEnd = (
    modalCarouselTransitionEnd,
    setModalSlidesData,
    modalDirection,
    setIsModalSliderTransition,
    setModalSliderTransform
) => {
    useEffect(() => {
        // A la fin de la transition, on repositionne et on neutralise la transition
        if(modalCarouselTransitionEnd) {
            handleTransitionEnd(setModalSlidesData, modalDirection);
            setIsModalSliderTransition(false);
            setModalSliderTransform("");
        }
    }, [
        modalCarouselTransitionEnd,
        modalDirection,
    ]);
};

// Effet venant récupérer les infos des images clickés
export const useHandleImageClicks = (
    clickedImgMainCarousel,
    clickedImgModalCarousel,
    modalImages,
    setCurrentImgId,
    setCount
) => {
    useEffect(() => {
        // Fonction qui va récupérer l'id et l'index de l'image dans son array
        const handleImgOnClicks = (clickedImg) => {
            // L'état recupere l'identifiant qui nous permettra d'identifier l'image
            setCurrentImgId(clickedImg.getAttribute('data-key'));
            // Count rend la position de l'image parmi les autres (depuis modalImages)
            setCount(modalImages.findIndex(img => img[clickedImg.getAttribute('data-key')]));
        };

        // Exécuté d'abord pour récupérer les infos de l'image cliquée depuis le "main" carousel
        // Puis si une image a été cliquée depuis le modal carousel 
        !clickedImgModalCarousel 
        ? handleImgOnClicks(clickedImgMainCarousel)
        : handleImgOnClicks(clickedImgModalCarousel);

    }, [clickedImgMainCarousel, clickedImgModalCarousel, modalImages]);
};

// Effet qui vient gérer le click sur la flèche précèdente de l'image centré
export const usePrevArrowClick = (
    prevArrowClick,
    count,
    modalImages,
    setModalDirection,
    setCount,
    setCurrentImgId
) => {
    useEffect(() => {
        if(prevArrowClick > 0) {
            // Ré-ajustement de la position du carousel (vers l'arrière)
            setModalDirection(1);
            
            // MAJ du count et de l'image via son id
            setCount(prevCount => {
                const newCount = prevCount > 0 ? prevCount - 1 : modalImages.length - 1;
                setCurrentImgId(Object.keys(modalImages[newCount])[0]);
                return newCount;
            });
        }
    }, [prevArrowClick, modalImages]);
};

// Effet qui vient gérer le click sur la flèche suivante de l'image centré
export const useNextArrowClick = (
    nextArrowClick,
    count,
    modalImages,
    setModalDirection,
    setCount,
    setCurrentImgId
) => {
    useEffect(() => {
        if(nextArrowClick > 0) {
            // Ré-ajustement de la position du carousel (vers l'avant)
            setModalDirection(-1);
            
            setCount(nextCount => {
                const newCount = nextCount < modalImages.length - 1 ? nextCount + 1 : 0;
                setCurrentImgId(Object.keys(modalImages[newCount])[0]);
                return newCount;
            });
        }
    }, [nextArrowClick, modalImages]);
};

// Effet venant nettoyer puis cloturer la modal
export const useResizeCloseModal = (handleModalClose) => {
    useEffect(() => {
        // Execution de handleModalClose sur les écrans de moins de 720px
        const onResize = () => {
            if(window.innerWidth < 720) handleModalClose();
        };
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, [handleModalClose]);
};
