import { Suspense } from "react";
import { lazy } from "react";
import { useEffect } from "react";
import { createPortal } from "react-dom";

// Composant créant un modal avec carousel et image centrée en plein écran
export const ModalCarouselDisplay = ({imgClicked, setImgClicked, setDisplayModal}) => {
  // Lazy loading du composant ModalCarousel
  const ModalCarousel = lazy(() => import("../components/Body/Carousel/pages/ModalCarousel"));

  return (
    <Suspense fallback={null}>
      {createPortal(
        <ModalCarousel
          clickedImgMainCarousel={imgClicked}
          setClickedImgMainCarousel={setImgClicked}
          closeModal={() => setDisplayModal(false)}
        />,
        document.querySelector(".container-modal")
      )}
    </Suspense>
  )
} 

// Hook qui a pour effet de gérer le click en dehors d'un élément
export const useClickOutside = (condition, handler) => {
  useEffect(() => {
    // Si condition est false, on n'attache pas l'event listener
    if(!condition) return;

    // Interception du click sur la page et execution du handler
    document.addEventListener("click", handler, true);

    // Nettoie l'écouteur lors du démontage du composant ou changement de condition
    return () => {
      document.removeEventListener("click", handler, true);
    };
  }, [handler, condition]);
}

// Liste des tailles disponibles pour les articles, chaque objet contient la classe CSS et la valeur affichée.
export const allSizes = [
  { className: "size1", children: "36" },
  { className: "size2", children: "40" },
  { className: "size3", children: "42" },
  { className: "size4", children: "46" },
  { className: "size5", children: "48" }
];

// Référence centralisée des couleurs hexadécimales utilisées dans l'application.
// Permet d'assurer la cohérence des couleurs dans tous les composants.
export const colorRef = {
  white: "#fff",
  black: "#000",
  gray: "#484747",
  beige: "#E1D2B8",
  brown: "#4B3029",
  red: "#940F23",
  pink: "#F547CA",
  blue: "#0A0BC5",
  green: "#0A8F49",
  purple: "#2E0755",
  yellow: "#E8F00F",
  orange: "#EF860F",
  alt: "#000"
};

// Récupère la couleur la plus présente sur les bords d'une image chargée.
// Retourne null si les bords sont transparents.
export const getEdgeColor = (img, size = 32) => {
  // Copie réduite de l'image : suffisant pour la couleur, et rapide à lire
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, size, size);
  const { data } = ctx.getImageData(0, 0, size, size);

  // Regroupe les teintes proches, puis garde le groupe le plus fréquent
  const buckets = {};
  for (let i = 0; i < data.length; i += 4) {
    const x = (i / 4) % size;
    const y = Math.floor(i / 4 / size);
    const isEdge = x === 0 || y === 0 || x === size - 1 || y === size - 1;
    if (!isEdge || data[i + 3] < 125) continue;

    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const key = `${r >> 4},${g >> 4},${b >> 4}`;
    const bucket = (buckets[key] ??= { r: 0, g: 0, b: 0, count: 0 });
    bucket.r += r;
    bucket.g += g;
    bucket.b += b;
    bucket.count++;
  }

  const top = Object.values(buckets).sort((a, b) => b.count - a.count)[0];
  if (!top) return null;

  const [r, g, b] = [top.r, top.g, top.b].map((total) => Math.round(total / top.count));
  return `rgb(${r}, ${g}, ${b})`;
};
