import { useEffect } from "react"

// Affichage du popup et son onglet Wishlist
export const switchToWishlistTab = () => {
    // L'onglet actif switch si besoin
    document.querySelector('.card-tab').classList.contains("popup-active") && document.querySelector('.card-tab').classList.remove("popup-active")
    !document.querySelector('.wishlist-tab').classList.contains("popup-active") && document.querySelector('.wishlist-tab').classList.add("popup-active")

    // Non-affichage du message signifiant que le panier était vide
    !document.querySelector('.popup-body-wishlist .popup-nocontent-message').classList.contains("hide-message") && document.querySelector('.popup-body-wishlist .popup-nocontent-message').classList.add("hide-message")

    // Affichage du nombre d'articles dans le popup
    document.querySelector('.popup-wishlist-count').classList.contains("hide-count") && document.querySelector('.popup-wishlist-count').classList.remove("hide-count")

    // Switch sur l'affichage du popup, il affiche la wishlist
    document.querySelector('.popup-body-card').classList.contains("body-active") && document.querySelector('.popup-body-card').classList.remove("body-active")
    !document.querySelector('.popup-body-wishlist').classList.contains("body-active") && document.querySelector('.popup-body-wishlist').classList.add("body-active")
    
    // Le popup s'affiche s'il ne l'est pas
    if(window.innerWidth > 720) {
        document.querySelector('.popup-user-articles').classList.contains("popup-fade-effect") && document.querySelector('.popup-user-articles').classList.remove("popup-fade-effect");
        !document.querySelector('.popup-user-articles').classList.contains("popup-active") && document.querySelector('.popup-user-articles').classList.add("popup-active");
    }
}

// Affichage du popup et son onglet Wishlist
export const switchToCardTab = () => {
    // L'onglet actif switch si besoin
    document.querySelector('.wishlist-tab').classList.contains("popup-active") && document.querySelector('.wishlist-tab').classList.remove("popup-active")
    !document.querySelector('.card-tab').classList.contains("popup-active") && document.querySelector('.card-tab').classList.add("popup-active")
    
    // Non-affichage du message signifiant que le panier était vide
    !document.querySelector('.popup-body-card .popup-nocontent-message').classList.contains("hide-message") && document.querySelector('.popup-body-card .popup-nocontent-message').classList.add("hide-message")
    
    // Affichage du nombre d'articles dans le popup
    document.querySelector('.popup-card-count').classList.contains("hide-count") && document.querySelector('.popup-card-count').classList.remove("hide-count")

    // Switch sur l'affichage du popup, il affiche le panier
    document.querySelector('.popup-body-wishlist').classList.contains("body-active") && document.querySelector('.popup-body-wishlist').classList.remove("body-active")
    !document.querySelector('.popup-body-card').classList.contains("body-active") && document.querySelector('.popup-body-card').classList.add("body-active")

    // Le popup s'affiche s'il ne l'est pas
    if(window.innerWidth > 720) {
        document.querySelector('.popup-user-articles').classList.contains("popup-fade-effect") && document.querySelector('.popup-user-articles').classList.remove("popup-fade-effect");
        !document.querySelector('.popup-user-articles').classList.contains("popup-active") && document.querySelector('.popup-user-articles').classList.add("popup-active");
    }
}

// Identifiant d'un article
export const articleId = 'ID-' + Math.random().toString(36).substring(2, 9);

// Recupération d'une extension de l'identifiant de l'article en fonction de la taille, s'execute à l'ajout d'un article au panier
export const articleIdExtensionSize = (target) => {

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