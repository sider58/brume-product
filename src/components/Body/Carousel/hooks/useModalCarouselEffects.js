import { useEffect } from 'react';
import { createSlideStructure } from '../functions/handler';

// Effet pour ré-axer l'image au centre (avec counter et fléches directionnelles)
// On récupère la width du contenant carousel (à gauche) pour l'additionner à celle de "FullImg"
// Pour ré-axer l'image au coeur de l'overlay (visible)
export const useFixModalFullImg = (isComputer, modalCarouselContainerRef, setModalCenterImgWidth) => {
    useEffect(() => {
        isComputer && modalCarouselContainerRef.current 
        ? setModalCenterImgWidth(getComputedStyle(modalCarouselContainerRef.current).width)
        : setModalCenterImgWidth(null);
    }, [isComputer, modalCarouselContainerRef, setModalCenterImgWidth]);
};

// Effet qui vient créer la structure du slider pour le carousel et la MAJ quand l'image courante
// ou le nombre d'images par slide change
// currentImgId : image à mettre en avant, direction : sens du dernier déplacement,
// imagesPerSlide : 3, 4 ou null (pas de slides), images : toutes les images du modal
export const useModalSlideStructure = (currentImgId, direction, imagesPerSlide, images, setSlidesData) => {
    useEffect(() => {
        if (!currentImgId || !imagesPerSlide) return;
        setSlidesData(
            createSlideStructure(images, imagesPerSlide, currentImgId, direction));
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentImgId, imagesPerSlide, images, setSlidesData]);
};