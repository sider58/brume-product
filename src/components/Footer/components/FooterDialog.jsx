import crossModal from "@assets/icones/icons8-effacer-grey.svg";
import { useLockBodyScroll } from "../../../shared/tools";

// Modèle commun aux modals du footer, basé sur l'élément natif <dialog>
// Props : label (nom lu par les lecteurs d'écran), closeModal (fermeture), children (contenu)
export const FooterDialog = ({ label, closeModal, children }) => {
  // Cache la scrollbar tant que le modal est monté : le cleanup du hook la réaffiche au démontage.
  // closeModal est passé tel quel : aucun useCallback utile ici (pas d'enfant mémoïsé ni de dépendance d'effet).
  useLockBodyScroll();

  return (
    <aside
      className="footer-dialog"
      aria-label={label}
    >
      {/* Bouton de fermeture */}
      <img
        className="cross-modal"
        src={crossModal}
        onClick={closeModal}
        alt="close-modal"
      />

      {children}

      {/* Overlay semi-transparent pour la fermeture */}
      <div className="art-overlay" onClick={closeModal}></div>
    </aside>
  );
};
