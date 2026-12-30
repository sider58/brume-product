import useTogglePopupStore from "../../../../store/useTogglePopupStore";
import useAddArticleStore from "../../../../store/useAddArticleStore";
import { useShallow } from "zustand/react/shallow";
import { PRODUCT } from "../../../../data/product";

// Custom hook gérant l'ajout de l'article de la page à la wishlist ou au panier.
// Il construit l'article depuis PRODUCT, délègue les règles (doublons, quantités) au store,
// puis affiche l'onglet du popup. La validation de la taille reste côté UI (Infos).
export const useAddingArticle = () => {
    const openPopup = useTogglePopupStore((s) => s.openPopup);
    const { addToWishlist, addToCard } = useAddArticleStore(
        useShallow((s) => ({ addToWishlist: s.addToWishlist, addToCard: s.addToCard }))
    );

    // type: wishlist/card
    const addArticle = (type, size, quantity) => {
        // A modifier avec un état global/searchParam si BDD
        const product = PRODUCT[0];
        const article = {
            id: product.id,
            img: product.img,
            brand: product.brand,
            title: product.title,
            price: product.price,
            color: product.color.toUpperCase(),
            quantity,
        };

        type === "card"
            ? addToCard(article, size, quantity)
            : addToWishlist(article, size);

        // Affichage de l'onglet du popup
        openPopup(type);
    };

    return addArticle;
}
