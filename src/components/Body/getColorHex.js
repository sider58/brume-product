// Outil qui donne une certaine colorimètrie selon couleur fournie (utile si site complet)
function getColorHex(string) {
    const colorMap = {
        BLANC: "#fff",
        NOIR: "#000",
        GRIS: "#484747",
        BEIGE: "#E1D2B8",
        MARRON: "#4B3029",
        ROUGE: "#940F23",
        ROSE: "#F547CA",
        BLEU: "#0A0BC5",
        VERT: "#0A8F49",
        VIOLET: "#2E0755",
        JAUNE: "#E8F00F",
        ORANGE: "#EF860F",
        ALTERNATIVE: "#000"
    };

    return colorMap[string] || null;
}

export default getColorHex;
