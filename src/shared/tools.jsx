import { useState, useCallback, useEffect } from "react";

// Suivi de chargement d'images pour y intégrer un loader avant leur affichage
export const useImagesLoading = (imagesFullCount) => {
  // State qui va nous permettre de reconnaître les images chargées
  const [settledImageKeys, setSettledImageKeys] = useState(() => new Set());

  // Ajout d'images dans un Set (si chargé, pas de doublon identifiant unique)
  const markImageSettled = useCallback((key) => {
    setSettledImageKeys((prev) => (prev.has(key) ? prev : new Set(prev).add(key)));
  }, []);

  // Images chargées, cet état donne la confirmation et permet de les afficher
  const [loadingImgComplete, setLoadingImgComplete] = useState(false);

  // La correspondance entre les images et leurs chargement
  const allSettled = settledImageKeys.size >= imagesFullCount;

  // Timer pour un preview du loading avant l'affichage des images
  useEffect(() => {
    if(!allSettled) return
    const timer = setTimeout(() => {
      setLoadingImgComplete(true); 
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [allSettled]);

  return { markImageSettled, loadingImgComplete };
}

// Hook qui bloque le scroll de la page à l'affichage d'un modal
// Le cleanup retire la classe quelle que soit la façon dont le composant est démonté.
export const useLockBodyScroll = () => {
  useEffect(() => {
    document.body.classList.add("oY");
    return () => document.body.classList.remove("oY");
  }, []);
};

// Breakpoints partagés avec le CSS (mêmes valeurs que les media queries)
export const MEDIA = {
  mobile: "(max-width: 720px)",
  tabletOrLess: "(max-width: 980px)",
  large: "(min-width: 1995px)",
};

// Hook qui renvoie true si la media query correspond.
// matchMedia ne prévient que lorsqu'on franchit le breakpoint, contrairement à "resize"
// qui se déclenche en continu pendant un redimensionnement.
export const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const mediaQueryList = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);
    mediaQueryList.addEventListener("change", onChange);
    setMatches(mediaQueryList.matches);
    return () => mediaQueryList.removeEventListener("change", onChange);
  }, [query]);

  return matches;
};

// Hook qui a pour effet d'executer une fonction qui gére le click en dehors d'un élément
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

// Sélecteur d'option réutilisable dans la page article et le popup wishlist.
// Référence centralisée des couleurs hexadécimales utilisées dans l'application.
// Permet d'assurer la cohérence des couleurs dans tous les composants.
export const COLOR_REF = {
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
