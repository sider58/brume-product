import "../../../styles/FooterNewsletter.css";
import crossModal from "@assets/icones/icons8-effacer-grey.svg";

// Composant Newsletter : formulaire d'inscription à la newsletter
function Newsletter({ closeModal }) {
  return (
    <>
      {/* Bouton de fermeture */}
      <img
        className="cross-modal"
        src={crossModal}
        onClick={closeModal}
        alt="close-modal"
      />

      {/* Bloc principal de la newsletter */}
      <div className="footer-block footer-newsletter">
        <div className="footer-block-cn">
          {/* En-tête avec proposition et avantage */}
          <div className="fn-cut1">
            <p className="fn-cut1_h1ah2">
              Souscrire à la newsletter ?
              <span>-15% sur votre première commande*.</span>
            </p>
            <p className="fn-cut1_h3">
              La meilleure manière d'être mis au courant de nos dernières
              actualités, de nos nouveaux arrivages, et de nos réductions,
              n'hésitez pas !
            </p>
          </div>

          {/* Formulaire d'inscription */}
          <div className="fn-cut2">
            <form method="get" className="form-footer-newsletter">
              <div className="fn_firstname">
                <label htmlFor="input-fn_firstname">Prenom/Surnom:</label>
                <input
                  type="text"
                  name="input-fn_firstname"
                  id="input-fn_firstname"
                />
              </div>

              <div className="fn_email">
                <label htmlFor="input-fn_email">Email:</label>
                <input
                  type="email"
                  name="input-fn_email"
                  id="input-fn_email"
                />
              </div>

              <button className="btn-footer1">Nous contacter</button>
            </form>

            {/* Note de disclaimer */}
            <p className="fc_asterix">
              * Valable uniquement sur la première inscription
            </p>
          </div>
        </div>
      </div>

      {/* Overlay semi-transparent pour la fermeture */}
      <div className="art-overlay" onClick={closeModal}></div>
    </>
  );
}

export default Newsletter;