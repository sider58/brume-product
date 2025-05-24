import { createContext, useContext, useState } from "react";

const PopupArticlesContext = createContext()

export default function PopupArticlesProvider({children}) {
 
    /**** Pour l'id check comment s'adapter avec le re-render de React ****/
    /*** Avec une constante je pense pas que ça va le faire... ***/

    // Identifiant d'un article
    const articleId = 'ID-' + Math.random().toString(36).substring(2, 9);

    /*** Et adapter cette méthode au fonctionnement de React puis injecter l'id dans articleData à l'ajout d'un article ***/

    // Recupération d'une extension de l'identifiant de l'article en fonction de la taille, s'execute à l'ajout d'un article au panier
    const articleIdExtensionSize = (target) => {

        // Selon la cible du click qui a initié la demande d'ajout d'un article, on récupère la taille demandé
        const currentArticleSize = target.tagName === "IMG"
        ? target.closest(".popup-art").querySelector('.popup-art-size').textContent
        : document.querySelector('p.size-added') && document.querySelector('p.size-added').textContent
        
        if(document.querySelectorAll('.popup-body-card .popup-art').length > 0) {
            document.querySelectorAll('.popup-body-card .popup-art').forEach(art => {
                // Si un article dans le panier coincide avec celui ajouté (via id + taille) alors ils seront liés par id
                if(art.classList[1].includes(articleId) && art.querySelector('.popup-art-size').textContent === currentArticleSize) {
                    return art.classList[1];
                }
            })
        }
        // Si aucune correspondance on crée un nouvel id 
        else {
            return articleId + "-" + Math.random().toString(36).substring(0, 5);
        }
    }

    // const [articleData, setArticleData] = useState(
    // [
    //     // un article ajouté
    //     {
    //         id: ,
    //         brand: , 
    //         title: ,
    //         size: ,
    //         color: ,
    //         price: ,
    //         quantity: ,
    //         destination: /* wishlist/card */
    //     }
    // ])

    const [articleData, setArticleData] = useState([])

    const [totalPrice, setTotalPrice] = useState(64)
    const [cardCount, setCardCount] = useState(0);

    return (
        <PopupArticlesContext.Provider value={{totalPrice, setTotalPrice}}>
            {children}
        </PopupArticlesContext.Provider>
    )
}

export const usePopupArticlesContext = () => useContext(PopupArticlesContext)