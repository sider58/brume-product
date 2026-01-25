import "../../styles/Suggestions.css"
import { handleImageShape } from "../../shared/tools";
import useImagesRoot from "./useImages";

// Composant Suggestions : affiche un carrousel d'articles suggérés avec prix
// Utilise les images fournies par le hook useImagesRoot
function Suggestions() {
    // Récupération des images de suggestions depuis le hook custom
    const { suggestionsImgRoot } = useImagesRoot();

    // Création du composant pour chaque suggestion d'article
    const ArticleSuggestion = ({img, id, price}) => (
         <article>
            <img
                src={img}
                onLoad={e => handleImageShape(e)}
                alt={`suggestion-${id}`}
            />
            <div className="art-price">
                <p>{price}</p>
            </div>
        </article>
    );

    return (
        <>
            {/* SEGMENT IMAGE PRINCIPALE */}
            <div className="part3">
                <h2>ARTICLES SUSCEPTIBLES DE VOUS INTÉRESSER</h2>
                <div>
                    <div className="art-suggestion-carousel">
                        {/* Affichage de chaque suggestion d'article avec son prix */}
                        {suggestionsImgRoot && suggestionsImgRoot.map((img, id) => (
                            <ArticleSuggestion 
                                key={"suggestion-img-" + id}
                                img={img}
                                id={id}
                                price={id === 0 ? "€50" : id === 1 ? "€70" : id === 2 ? "€135" : "€80"}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

export default Suggestions;