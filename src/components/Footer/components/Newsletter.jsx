import "../../../styles/FooterNewsletter.css";
import crossModal from "@assets/icones/icons8-effacer-grey.svg";
import { ModalOverlay } from "../Footer";

// En-tête avec proposition et avantage de la newsletter
export const NewsletterHeading = () => (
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
)

// Formulaire d'inscription à la newsletter
export const NewsletterForm = () => (
  <div className="fn-cut2">
    <form method="get" className="form-footer-newsletter">
      {/* Champ Prénom */}
      <div className="fn_firstname">
        <label htmlFor="input-fn_firstname">Prenom/Surnom:</label>
        <input
          type="text"
          name="input-fn_firstname"
          id="input-fn_firstname"
        />
      </div>
        
      {/* Champ Email */}
      <div className="fn_email">
        <label htmlFor="input-fn_email">Email:</label>
        <input
          type="email"
          name="input-fn_email"
          id="input-fn_email"
        />
      </div>

      {/* Bouton de confirmation */}
      <button className="btn-footer1">Nous contacter</button>
    </form>

    {/* Une astérisque */}
    <p className="fc_asterix">
      * Valable uniquement sur la première inscription
    </p>
  </div>
)

// Composant Newsletter : formulaire d'inscription à la newsletter
export const Newsletter = ({ closeModal }) => (
  <>
    {/* Bouton de fermeture */}
    <img
      className="cross-modal"
      src={crossModal}
      onClick={closeModal}
      alt="close-modal"
    />

    {/***** TEMPLATE *****/}
    <div className="footer-block footer-newsletter">
      <div className="footer-block-cn">
        <NewsletterHeading/>         
        <NewsletterForm/>
      </div>
    </div>

    {/* Overlay semi-transparent pour la fermeture */}
    <ModalOverlay closeModal={closeModal}/>
  </>
);