import { MAIN_IMAGE } from "./images";

// Données de l'article affiché sur la page.
// L'UI (Infos) les affiche, et les ajouts wishlist/panier les lisent ici, jamais dans le DOM.
export const PRODUCT = [{
  id: "eytys-titan-trousers",
  brand: "EYTYS",
  title: "TITAN TROUSERS",
  price: 320,
  size: ["36", "40", "42", "46", "48"],
  // Doit correspondre à une clé de COLOR_REF (shared/tools)
  color: "black",
  img: MAIN_IMAGE,
  categories: ["VETEMENTS", "JEANS"],
  description: [
    "Avec des proportions amplifiées, le jean baggy à 5 poches 'Titan' se décline dans une version en laine au look tricoté bouclé.",
    "",
    "La coupe souple et fluide est accentuée par des poches surdimensionnées.",
    "",
    "Sagal mesure 1,74 m et porte une taille W26/34.",
    "Anis mesure 1,91 m et porte une taille W30/34.",
  ],
  details: {
    article: {
      typeToggle: "infosToggle",
      title: "* Informations article",
      items: [
        "- Matière: 100% cupro",
        "- Construit avec 4 poches",
        "- Se porte comme un baggy",
        "- Fabriqué en Italie",
      ],
    },
    credits: {
      typeToggle: "creditsToggle",
      title: "* Crédits",
      items: [
        "Tee : Eytys - Ferris T-shirt",
        "Sneakers : Eytys - 404 error not found",
      ],
    }
  },
}];
