import useTogglePopupStore from "../../../store/useTogglePopupStore";
import { useEffect, useState } from "react";

// Gére le click en dehors du popup et dès lors, sa cloture
export const handleClickOutsidePopup = (ref, event, closePopup) => {
    // Vérifie si le click est en dehors du popup
    const isOutside = ref.current && !ref.current.contains(event.target);
    // Vérifie si le click n'est pas sur un élément déclencheur (ex: icônes du navbar)
    const isNotTriggerElement = !event.target.classList.contains("trigger-popup");

    if(isOutside && isNotTriggerElement) {
        setTimeout(() => closePopup());
    }
};


// Hook qui a pour effet la gestion de la transition du display du popup
export const usePopupTransition = () => {
    // Etats du popup (open/closed)
    const isPopupOpen = useTogglePopupStore(s => s.isPopupOpen)

    // popupTransitionOut va permettre la transition
    // true: transition a été exécutée, popup en display: none
    // false: pas de transition
    const [popupTransitionOut, setPopupTransitionOut] = useState(true);

    useEffect(() => {
        if(isPopupOpen) {
            setPopupTransitionOut(false)
        }    
    }, [isPopupOpen])

    // Fin de la transition d'opacité : on ne retient que celle du popup lui-même 
    // (pas celle d'un enfant qui remonterait par bubbling) et seulement quand il se ferme.
    const handlePopupTransitionEnd = (e) => {
        if(e.target === e.currentTarget && !isPopupOpen) setPopupTransitionOut(true);
    };

    return {
        popupTransitionOut,
        handlePopupTransitionEnd
    }
}
