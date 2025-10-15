// Gestion de la mise en forme des images en fonction de leurs dimensions natives
export const handleImageLoad = (event) => {
    const img = event.target;
    const nativeWidth = img.naturalWidth;
    const nativeHeight = img.naturalHeight;

    if(nativeWidth > nativeHeight * 1.1) {
        img.style.padding = "1.75vw 0";
    } 
    if(nativeHeight > nativeWidth * 1.1) {
        img.style.padding = "0 1.75vw";
    }
};

// Fonction utilitaire pour gérer le clic sur une image du carousel.
// Ouvre le modal si la largeur de la fenêtre est suffisante et stocke l'id de l'image cliquée.
export const getClickedImg = (e, setId, setIsModalOpen) => {
    window.innerWidth > 720 && setIsModalOpen(true);
    setId(e.target.className);
};

// Tableau d'objets de tailles avec className dissociative
export const allSizes = [
  {
    className: "size1",
    children: "W24/32"
  },
  {
    className: "size2",
    children: "W26/34"
  },
  {
    className: "size3",
    children: "W29/35"
  },
  {
    className: "size4",
    children: "W32/36"
  },
  {
    className: "size5",
    children: "W33/38"
  }
]

// Objet de référence des couleurs hexadécimales utilisées dans l'app.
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
