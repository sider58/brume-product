import "../styles/Product.css"
import Infos from './Body/Infos'
import Carousel from './Body/Carousel'
import Suggestions from './Body/Suggestions'
import PopupUserArticles from "./Body/PopupUserArticles"

function Body() {
    return (
    <>
        <main className="p-produit" style={{backgroundColor: "#E4E4E4"}}>
            <div className="pp-a980">
                <Infos/>
                <Carousel/>
                <Suggestions/>
            </div>
        </main>
    </>
    )
    
}

export default Body