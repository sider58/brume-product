import "../../styles/Suggestions.css"
import useRedimensionningImages from "./Carousel/functions/useRedimensionningImages";
import useImagesRoot from "./useImages"

function Suggestions() {

    // Récuperation des images à la source
    const {suggestionsImgRoot} = useImagesRoot();

    // Redimensionnement d'images selon leurs hauteurs ou largeur dès leurs chargements
    const handleImageLoad = useRedimensionningImages();

    return (
        <>

        {/*** SEGMENT IMAGE PRINCIPALE ***/}
        <div className="part3"> 
            <h2>PRODUITS SUSCEPTIBLES DE VOUS INTÉRESSER</h2>

            <div>
                <div className="pp-suggestion-carousel">
                    <article>
                        <img src={suggestionsImgRoot[0].src} onLoad={(e) => handleImageLoad(e)} alt="suggestion-1" />
                        <div className="pp-price">
                            <p>€50</p>
                        </div>
                    </article>
                    <article>
                        <img src={suggestionsImgRoot[1].src} onLoad={(e) => handleImageLoad(e)} alt="suggestion-2" />
                        <div className="pp-price">
                            <p>€70</p>
                        </div>
                    </article>
                    <article>
                        <img src={suggestionsImgRoot[2].src} onLoad={(e) => handleImageLoad(e)} alt="suggestion-3" />
                        <div className="pp-price">
                            <p>€135</p>
                        </div>
                    </article>
                    <article>
                        <img src={suggestionsImgRoot[3].src} onLoad={(e) => handleImageLoad(e)} alt="suggestion-4" />
                        <div className="pp-price">
                            <p>€80</p>
                        </div>
                    </article>
                </div>
            </div>
        </div>
    </>
    );
}

export default Suggestions