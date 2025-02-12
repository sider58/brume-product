import { useState, useRef, useCallback, useEffect } from "react";

// Hook personnalisé pour redimensionner les images
function useRedimensionningImages(setter) {

    const [imgNativeDimensions, setImgNativeDimensions] = useState([]);
    const dimensionsRef = useRef([]);

    const handleImageLoad = useCallback((event) => {
        const img = event.target;
        const nativeWidth = img.naturalWidth;
        const nativeHeight = img.naturalHeight;

        // Stockage des dimensions dans un useRef pour éviter les re-rendus
        dimensionsRef.current.push({ img, nativeWidth, nativeHeight });
        setImgNativeDimensions([...dimensionsRef.current]);
    }, []);

    // Utiliser useEffect pour redimensionner les images une fois qu'elles sont toutes chargées
    useEffect(() => {
        imgNativeDimensions.forEach((obj) => {
            const img = obj.img;

            if(obj.nativeWidth > obj.nativeHeight * 1.1) {
                img.style.padding = "1.75vw 0";
            } 
            if(obj.nativeHeight > obj.nativeWidth * 1.1) {
                img.style.padding = "0 1.75vw";
            }
        });

    }, [imgNativeDimensions, setter]);

    // Maintenant dans un useEffect, nous garantissons que setter est bien une fonction
    useEffect(() => {
        if (typeof setter === "function") {
            setter((prev) => ({ ...prev, redimensionningImg: true }));
        }
    }, [setter]);  // Ajout de `setter` dans les dépendances pour éviter toute incohérence

    return handleImageLoad;
}

export default useRedimensionningImages;
