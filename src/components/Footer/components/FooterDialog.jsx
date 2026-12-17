import crossModal from "@assets/icones/icons8-effacer-grey.svg";
import { useCallback } from "react";

// Modèle commun aux modals du footer, basé sur l'élément natif <dialog>
// Props : label (nom lu par les lecteurs d'écran), closeModal (fermeture), children (contenu)
export const FooterDialog = ({ label, closeModal, children }) => {
  // Cache la scrollbar
  if(!document.body.classList.contains('oY')) {
    document.body.classList.add("oY")
  }

  // Handle la fermeture du modal
  const handleCloseModal = useCallback(() => {
    closeModal();
    if(document.body.classList.contains('oY')) {
      document.body.classList.remove("oY")
    }
  })
  return (
    <aside
      className="footer-dialog"
      aria-label={label}
    >
      {/* Bouton de fermeture */}
      <img
        className="cross-modal"
        src={crossModal}
        onClick={handleCloseModal}
        alt="close-modal"
      />

      {children}

      {/* Overlay semi-transparent pour la fermeture */}
      <div className="art-overlay" onClick={handleCloseModal}></div>
    </aside>
  );
};
