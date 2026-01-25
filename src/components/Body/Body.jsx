import React from "react";
import Infos from "./Infos/Infos";
import MainCarousel from "./Carousel/pages/MainCarousel";
import Suggestions from "./Suggestions";

// Composant principal du corps de la page : regroupe les infos, le carousel et les suggestions d'articles
function Body() {
    return (
        <main className="article" style={{ backgroundColor: "#E4E4E4" }}>
            {/* Wrapper principal pour la page article */}
            <div className="art-wrapper">
                {/* Bloc d'informations détaillées sur l'article */}
                <Infos />
                {/* Carousel principal d'images d'articles */}
                <MainCarousel />
                {/* Suggestions d'autres articles */}
                <Suggestions />
            </div>
        </main>
    );
}

export default Body;