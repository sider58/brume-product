import "../../styles/Footer.css";
import { useState } from "react";
import iconInsta from "@assets/icones/instagram64px.png";
import { TermsAndConditions } from "./components/TermsAndConditions";
import { DeliveryAndReturns } from "./components/DeliveryAndReturns";
import { Newsletter } from "./components/Newsletter";
import { Contact } from "./components/Contact";

// Composant Footer : pied de page avec liens vers modales informationnelles
// Gère les modales pour Contact, Livraisons, Newsletter et Termes et Conditions
function Footer() {

  // Modal affiché ("TC", "LR", "Newsletter", "Contact") ou null si aucun.
  // Un seul état, et chaque lien donne son id : le texte affiché ne sert plus à la logique.
  const [footerModal, setFooterModal] = useState(null);

  const closeModal = () => setFooterModal(null);

  return (
    <>
      <footer>
        <div className="footer-all">
          {/* Lien Instagram */}
          <a href="#" className="footer-img-insta1">
            <img
              className="footer-img-insta"
              src={iconInsta}
              alt="footer-instagram-link"
            />
          </a>

          <div className="footer-texte">
            <div className="footer-split footer-split1">
              <div>
                <p onClick={() => setFooterModal("TC")}>Termes et Conditions</p>
              </div>
              <div>
                <p onClick={() => setFooterModal("LR")}>Livraisons et Retours</p>
              </div>
            </div>

            <div className="footer-split footer-split2">
              <div>
                <p onClick={() => setFooterModal("Newsletter")}>Newsletter</p>
              </div>
              <div>
                <p onClick={() => setFooterModal("Contact")}>Contact</p>
              </div>
          </div>
        </div>

        <div>
          <a className="footer-img-insta2" href="#">
            <img className="footer-img-insta" src={iconInsta} alt="footer-instagram-link" />
          </a>
          <p className="footer-copyright">© 2021, Brume Organization, all rights reserved</p>
        </div>
       </div>
      </footer>

      {/* AFFICHAGE DU MODAL (DIALOG) SELON CONDITIONS */}

      {footerModal === "TC" && <TermsAndConditions closeModal={closeModal} />}
      {footerModal === "LR" && <DeliveryAndReturns closeModal={closeModal} />}
      {footerModal === "Newsletter" && <Newsletter closeModal={closeModal} />}
      {footerModal === "Contact" && <Contact closeModal={closeModal} />}
    </>
  );
}

export default Footer