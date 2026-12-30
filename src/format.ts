import { config } from "./config";

const nbsp = "\u00a0";

/** Écrit à la main : le serveur et le téléphone affichent ainsi exactement le même texte. */
export const fcfa = (n: number) =>
  `${Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g, nbsp)}${nbsp}FCFA`;

export const euros = (n: number) => `${n.toFixed(2).replace(".", ",")}${nbsp}€`;

export const enEuros = (montantFcfa: number) => Math.round((montantFcfa / config.fcfaParEuro) * 100) / 100;

/** « Bebe » trouve « bébé ». */
export const sansAccents = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

/** Empêche « 8 h à 21 h » de se couper en fin de ligne. */
export const heures = (texte: string) => texte.replace(/(\d) h/g, "$1\u00a0h").replace(" à ", " à\u00a0");
