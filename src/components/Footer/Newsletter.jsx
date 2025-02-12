import "../../styles/FooterNewsletter.css"
import crossModal from '../../assets/icones/icons8-effacer-grey.svg';

function Newsletter({closeModal}) {
    return (
        <>
        {/***** CROIX - CLOTURE MODAL *****/}
        <img className="cross-modal" src={crossModal} onClick={closeModal}/>

        {/***** TEMPLATE *****/}
        <div className="footer-block footer-newsletter">
            <div className="footer-block-cn">        
                <div className="fn-cut1">
                    <p className="fn-cut1_h1ah2">Souscrire à la newsletter ?<span>-15% sur votre première commande*.</span></p>
                    <p className="fn-cut1_h3">La meilleure manière d'être mis au courant de nos dernières actualités, 
                        de nos nouveaux arrivages, et de nos réductions, n'hésitez pas !</p>
                </div>

                <div className="fn-cut2">
                    <form method="get" className="form-footer-newsletter">
                        <div className="fn_firstname">
                            <label htmlFor="label-fn_firstname">Prenom/Surnom:</label>
                            <input type="text" name="input-fn_firstname" id="input-fn_firstname"/>
                        </div>

                        <div className="fn_email">
                            <label htmlFor="label-fc_email">Email:</label>
                            <input type="email" name="input-fn_email" id="input-fn_email"/>
                        </div>

                        <button className="btn-footer1">Nous contacter</button>
                    </form>
                    
                    <p className="fc_asterix">* Valable uniquement sur la première inscription</p>
                </div>
            </div>
        </div>

        {/***** OVERLAY *****/}
        <div className="pp-overlay" onClick={closeModal}></div>
        </>
    )
}

export default Newsletter