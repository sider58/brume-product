import "../../styles/FooterContact.css"
import crossModal from '../../assets/icones/icons8-effacer-grey.svg';

function Contact({closeModal}) {
    return (
        <>
        {/***** CROIX - CLOTURE MODAL *****/}
        <img className="cross-modal" src={crossModal} onClick={closeModal}/>

        {/***** TEMPLATE *****/}
        <div className="footer-block footer-contact">
            <div className="footer-block-cn">    
                <div className="fc-slice1">
                    <p className="fc-slice1_contact">Contact</p>
                    <p className="fc-slice1_h2">Vous souhaitez nous transmettre une information ?</p>
                    <p className="fc-slice1_h3">Remplissez le formulaire avec vos coordonnées on s'occupe de vous recontacter au plus vite !</p>
                </div>

                <div className="fc-slice2">
                    <form method="get" className="form-footer-contact">
                        <div className="div-footer-contact">
                            <div className="fc_left-inputs">
                                <div className="fc_firstname">
                                    <label htmlFor="label-fc_firstname">Prenom/Surnom:</label>
                                    <input type="text" name="input-fc_firstname" id="input-fc_firstname"/>
                                </div>

                                <div className="fc_email">
                                    <label htmlFor="label-fc_email">Email:</label>
                                    <input type="email" name="input-fc_email" id="input-fc_email"/>
                                </div>

                                <div className="fc_subject">
                                    <label htmlFor="label-fc_subject">Objet:</label>
                                    <input type="text" name="input-fc_subject" id="input-fc_subject"/>
                                </div>
                            </div>
                        
                            <div className="fc_message">
                                <label htmlFor="label-fc_message">Message:</label>
                                <textarea name="input-fc_message" id="input-fc_message"></textarea>
                            </div>
                        </div>

                        <button className="btn-footer">Nous contacter</button>
                    </form>
                </div>
            </div>    
        </div>

        {/***** OVERLAY *****/}
        <div className="pp-overlay" onClick={closeModal}></div>
        </>
    )
}

export default Contact