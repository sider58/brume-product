import React from "react";
import Infos from "../Body/Infos/pages/Infos";
import Carousel from "./Carousel/pages/Carousel";
import Suggestions from "./Suggestions";

// Composant principal du corps de la page : regroupe les infos, le carrousel et les suggestions d'articles
function Body() {
    return (
        <main className="article" style={{ backgroundColor: "#E4E4E4" }}>
            {/* Wrapper principal pour la page article */}
            <div className="art-wrapper">
                {/* Bloc d'informations détaillées sur l'article */}
                <Infos />
                {/* Carrousel principal d'images d'articles */}
                <Carousel />
                {/* Suggestions d'autres articles */}
                <Suggestions />
            </div>
        </main>
    );
}

export default Body;