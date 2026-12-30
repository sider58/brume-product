import "../../styles/Suggestions.css"
import { SUGGESTIONS } from "../../data/images";
import { FallbackImage } from "../../shared/components/FallbackImage";

// Composant pour chaque suggestion d'article (déclaré hors de Suggestions pour ne pas être recréé à chaque rendu)
const ArticleSuggestion = ({ img, id, price }) => (
    <article>
        <FallbackImage
            src={img}
            alt={`suggestion-${id}`}
        />
        <div className="art-price">
            <p>{price}</p>
        </div>
    </article>
);

// Composant Suggestions : affiche un carrousel d'articles suggérés avec prix
// Les images et prix viennent des données (SUGGESTIONS), plus de prix codés en dur dans le rendu
function Suggestions() {
    return (
        <>
            {/* SEGMENT IMAGE PRINCIPALE */}
            <div className="part3">
                <h2>ARTICLES SUSCEPTIBLES DE VOUS INTÉRESSER</h2>
                <div>
                    <div className="art-suggestion-carousel">
                        {/* Affichage de chaque suggestion d'article avec son prix */}
                        {SUGGESTIONS.map(({ img, price }, id) => (
                            <ArticleSuggestion 
                                key={"suggestion-img-" + id}
                                img={img}
                                id={id}
                                price={price}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

export default Suggestions;
