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

/** « 8 h à 21 h », sans coupure en fin de ligne. */
export const horaires = (m: { ouvre: number; ferme: number }) => `${m.ouvre}${nbsp}h à${nbsp}${m.ferme}${nbsp}h`;

/** 90 devient « 1 h 30 ». */
export const duree = (minutes: number) =>
  minutes < 60 ? `${minutes}${nbsp}min` : `${Math.floor(minutes / 60)}${nbsp}h${minutes % 60 ? `${nbsp}${String(minutes % 60).padStart(2, "0")}` : ""}`;

/** « Sac de 5 kg » ne se coupe pas entre le chiffre et l'unité. */
export const format = (texte: string) => texte.replace(/(\d) /g, `$1${nbsp}`);

export const telephone = (t: string) => t.replace(/^(6\d{2})(\d{2})(\d{2})(\d{2})$/, `$1${nbsp}$2${nbsp}$3${nbsp}$4`);
