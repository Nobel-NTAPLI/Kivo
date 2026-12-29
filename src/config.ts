/** Nom, textes de marque, couleurs et frais : tout se change ici. */
export const config = {
  nom: "KIVO",
  description:
    "Commande tes courses à Yaoundé et récupère-les en magasin avec un code. Paiement depuis le Cameroun ou la France.",
  ville: "Yaoundé",
  couleurs: {
    vert: "#0F5132",
    mangue: "#FFB020",
    blanc: "#FFFFFF",
    clair: "#F1F7F3",
    texte: "#17211B",
  },
  fcfaParEuro: 655.957,
  fraisFranceEuros: 3,
} as const;

/** Les couleurs deviennent des variables CSS, reprises par Tailwind dans globals.css. */
export const variablesCouleurs = Object.fromEntries(
  Object.entries(config.couleurs).map(([nom, valeur]) => [`--c-${nom}`, valeur]),
);
