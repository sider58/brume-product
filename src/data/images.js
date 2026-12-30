import mainImage from "../assets/images/eytys_titan-wool-black-pack-desktop-p.jpg";
import image1 from "../assets/images/eytys_titan-wool-black-f-01.jpg";
import image2 from "../assets/images/eytys_titan-wool-black-f-02.jpg";
import image3 from "../assets/images/eytys_titan-wool-black-f-03.jpg";
import image4 from "../assets/images/eytys_titan-wool-black-f-04.jpg";
import image5 from "../assets/images/eytys_titan-wool-black-m-01.jpg";
import image6 from "../assets/images/eytys_titan-wool-black-m-02.jpg";
import image7 from "../assets/images/eytys_titan-wool-black-m-03.jpg";
import image8 from "../assets/images/eytys_titan-wool-black-m-04.jpg";
import suggestion1 from "../assets/images/1321064_MUST_1_85bd9a2b-f003-4dcf-b9c5-3eb2f767b6a2_720x.jpg";
import suggestion2 from "../assets/images/FEM__LOOK_TS035_FRONT_4d73d590-6154-4143-a62b-21fe41365a73_1600x.jpg";
import suggestion3 from "../assets/images/nike-air-span-ii-se-aq3120-003.jpg";
import suggestion4 from "../assets/images/PLSRS_FA21_0124_370x.png";

// Données statiques : de simples constantes de module suffisent.
// Elles sont créées une seule fois, donc leur référence ne change jamais (pas besoin de useMemo).

// Image principale de l'article
export const MAIN_IMAGE = mainImage;

// Images du carousel principal : { clé (data-key) : url }
export const CAROUSEL_IMAGES = [
  { "carousel-img-1": image1 },
  { "carousel-img-2": image2 },
  { "carousel-img-3": image3 },
  { "carousel-img-4": image4 },
  { "carousel-img-5": image5 },
  { "carousel-img-6": image6 },
  { "carousel-img-7": image7 },
  { "carousel-img-8": image8 },
];

// Images du modal : l'image principale suivie de celles du carousel
export const MODAL_IMAGES = [{ "art-main-image": MAIN_IMAGE }, ...CAROUSEL_IMAGES];

// Articles suggérés (image + prix)
export const SUGGESTIONS = [
  { img: suggestion1, price: "€50" },
  { img: suggestion2, price: "€70" },
  { img: suggestion3, price: "€135" },
  { img: suggestion4, price: "€80" },
];
