import suggestion1 from '../../assets/images/1321064_MUST_1_85bd9a2b-f003-4dcf-b9c5-3eb2f767b6a2_720x.jpg'
import suggestion2 from '../../assets/images/FEM__LOOK_TS035_FRONT_4d73d590-6154-4143-a62b-21fe41365a73_1600x.jpg'
import suggestion3 from '../../assets/images/nike-air-span-ii-se-aq3120-003.jpg'
import suggestion4 from '../../assets/images/PLSRS_FA21_0124_370x.png'

function Suggestions() {
    return (
        <div className="part3"> 
            <h2>PRODUITS SUSCEPTIBLES DE VOUS INTÉRESSER</h2>

            <div>
                <div className="pp-suggestion-carousel">
                    <article>
                        <img src={suggestion1} alt="suggestion-1" />
                        <div className="pp-price">
                            <p>€-</p>
                        </div>
                    </article>
                    <article>
                        <img src={suggestion2} alt="suggestion-2" />
                        <div className="pp-price">
                            <p>€-</p>
                        </div>
                    </article>
                    <article>
                        <img src={suggestion3} alt="suggestion-3" />
                        <div className="pp-price">
                            <p>€-</p>
                        </div>
                    </article>
                    <article>
                        <img src={suggestion4} alt="suggestion-4" />
                        <div className="pp-price">
                            <p>€-</p>
                        </div>
                    </article>
                </div>
            </div>
        </div>
    );
}

export default Suggestions