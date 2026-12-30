import { Suspense, lazy } from "react";
import { createPortal } from "react-dom";

// Déclaré au niveau du module pour éviter de recréer le composant lazy à chaque rendu
const ModalCarousel = lazy(() => import("../../components/Body/Carousel/pages/ModalCarousel"));

// Composant créant un modal avec carousel et image centrée en plein écran
export const ModalCarouselDisplay = ({ imgClicked, onClose }) => (
  <Suspense fallback={null}>
    {createPortal(
      <ModalCarousel clickedImgMainCarousel={imgClicked} onClose={onClose} />,
      document.querySelector(".container-modal")
    )}
  </Suspense>
);
