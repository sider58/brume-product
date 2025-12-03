import "../../../styles/FooterContact.css";
import crossModal from "@assets/icones/icons8-effacer-grey.svg";

// Formulaire de contact dans le footer
function Contact({ closeModal }) {
  return (
    <>
      {/* Bouton de fermeture */}
      <img
        className="cross-modal"
        src={crossModal}
        onClick={closeModal}
        alt="close-modal"
      />

      {/* Bloc principal du formulaire de contact */}
      <div className="footer-block footer-contact">
        <div className="footer-block-cn">
          {/* En-tête du formulaire */}
          <div className="fc-slice1">
            <p className="fc-slice1_contact">Contact</p>
            <p className="fc-slice1_h2">
              Vous souhaitez nous transmettre une information ?
            </p>
            <p className="fc-slice1_h3">
              Remplissez le formulaire avec vos coordonnées on s'occupe de vous
              recontacter au plus vite !
            </p>
          </div>

          {/* Formulaire de contact */}
          <div className="fc-slice2">
            <form method="get" className="form-footer-contact">
              <div className="div-footer-contact">
                {/* Champs de gauche : prénom, email, objet */}
                <div className="fc_left-inputs">
                  <div className="fc_firstname">
                    <label htmlFor="input-fc_firstname">Prenom/Surnom:</label>
                    <input
                      type="text"
                      name="input-fc_firstname"
                      id="input-fc_firstname"
                    />
                  </div>

                  <div className="fc_email">
                    <label htmlFor="input-fc_email">Email:</label>
                    <input
                      type="email"
                      name="input-fc_email"
                      id="input-fc_email"
                    />
                  </div>

                  <div className="fc_subject">
                    <label htmlFor="input-fc_subject">Objet:</label>
                    <input
                      type="text"
                      name="input-fc_subject"
                      id="input-fc_subject"
                    />
                  </div>
                </div>

                {/* Champ message */}
                <div className="fc_message">
                  <label htmlFor="input-fc_message">Message:</label>
                  <textarea
                    name="input-fc_message"
                    id="input-fc_message"
                  ></textarea>
                </div>
              </div>

              <button className="btn-footer">Nous contacter</button>
            </form>
          </div>
        </div>
      </div>

      {/* Overlay semi-transparent pour la fermeture */}
      <div className="art-overlay" onClick={closeModal}></div>
    </>
  );
}

export default Contact;