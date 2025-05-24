import {create} from "zustand"

const useAddArticleStore = create((set) => ({
    // tableau contenant tout articles ajoutés à la wishlist
    wishlistArticles: [], 
    
    setWishlistArticles: (articleData) => 
        set((state) => ({
            wishlistArticles : [...state.wishlistArticles, articleData]
        })), 
    updateWishlistArticles: (id, newData) => 
        set((state) => ({
            wishlistArticles : state.wishlistArticles.map(article => 
                article.id === id 
                ? {...article, ...newData}
                : article
            )
        })),
    // removeWishlistArticles: (() => )

    cardArticles: [], 
    
    setCardArticles: (articleData) => 
        set((state) => ({
            CardArticles : [...state.cardArticles, articleData]
        })), 
    // removeCardArticles: (() => )
}))

export default useAddArticleStore