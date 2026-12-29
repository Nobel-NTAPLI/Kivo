/** Nom, textes de marque, couleurs et frais : tout se change ici. */
export const config = {
  nom: "KIVO",
  description:
    "Commande tes courses à Yaoundé et récupère-les en magasin avec un code. Paiement depuis le Cameroun ou la France.",
  ville: "Yaoundé",
  couleurs: {
    prune: "#4A1049",
    nuit: "#2E0730",
    safran: "#FFB21A",
    fuchsia: "#D81B72",
    rose: "#FF8DBB",
    turquoise: "#8FD8D3",
    creme: "#FFF1DC",
    texte: "#2B0529",
  },
  fcfaParEuro: 655.957,
  fraisFranceEuros: 3,
} as const;

/** Les couleurs deviennent des variables CSS, reprises par Tailwind dans globals.css. */
export const variablesCouleurs = Object.fromEntries(
  Object.entries(config.couleurs).map(([nom, valeur]) => [`--c-${nom}`, valeur]),
);
