
// Gère la mise en forme des images selon leur ratio largeur/hauteur natif.
// Ajoute du padding pour éviter les déformations dans le carousel ou suggestions.
export const handleImageLoad = (event) => {
  const img = event.target;
  const nativeWidth = img.naturalWidth;
  const nativeHeight = img.naturalHeight;

  if (nativeWidth > nativeHeight * 1.1) {
    img.style.padding = "1.75vw 0";
  }
  if (nativeHeight > nativeWidth * 1.1) {
    img.style.padding = "0 1.75vw";
  }
};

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
