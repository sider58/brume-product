import { useState } from "react";
import { handlePrevClick, handleNextClick, handleTransitionEnd } from "../functions/handler";

/**
 * Hook commun aux deux carousels (principal et modal) : il possède tout l'état du slider infini
 * et expose les actions à brancher directement sur les événements (clics, fin de transition)
 * @param {"X"|"Y"} axis - Axe de défilement (Y : carousel vertical du modal sur ordinateur)
 */
export const useInfiniteSlider = (axis = "X") => {
    // Slides du carousel : { container: [[img, img...], ...], number: images par slide }
    const [slidesData, setSlidesData] = useState(null);
    // Sens du dernier déplacement : 1 = vers l'arrière, -1 = vers l'avant, null = aucun
    const [direction, setDirection] = useState(null);
    // Transition CSS active ou non, et transform appliqué au slider
    const [isTransition, setIsTransition] = useState(true);
    const [transform, setTransform] = useState(null);

    // Déplace le slider d'une slide : sign = 1 vers l'arrière, -1 vers l'avant
    const slide = (sign) => {
        if(!slidesData) return;

        // Réorganisation des slides et MAJ de la direction
        sign === 1
            ? handlePrevClick(setSlidesData, direction, setDirection)
            : handleNextClick(setSlidesData, direction, setDirection);

        setIsTransition(true);
        setTransform(`translate${axis}(calc(${sign === 1 ? "" : "-"}100% / ${slidesData.container.length}))`);
    };

    // A la fin de la transition, la slide quittée passe à l'autre extrémité du slider
    // pour préserver l'ordre, puis on retire transition et transform (sans saut visuel)
    const onTransitionEnd = (e) => {
        // On ignore les transitions des enfants qui remonteraient par bubbling
        if(e.target !== e.currentTarget) return;

        handleTransitionEnd(setSlidesData, direction);
        setIsTransition(false);
        setTransform(null);
    };

    return {
        slidesData,
        setSlidesData,
        direction,
        setDirection,
        isTransition,
        transform,
        goPrev: () => slide(1),
        goNext: () => slide(-1),
        onTransitionEnd,
    };
};
