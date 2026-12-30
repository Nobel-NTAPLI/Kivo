import type { Magasin } from "./donnees";

/** Tout est à l'heure de Yaoundé (UTC+1 toute l'année), même si la personne paie depuis la France. */
const HEURE = 3_600_000;
const JOUR = 24 * HEURE;
const nbsp = "\u00a0";
const local = (t: number) => new Date(t + HEURE);

/** Numéro du jour à Yaoundé, pour comparer deux dates. */
export const jourDe = (t: number) => Math.floor((t + HEURE) / JOUR);
const debutDuJour = (jour: number) => jour * JOUR - HEURE;

export function heureDe(t: number) {
  const d = local(t);
  const min = d.getUTCMinutes();
  return `${d.getUTCHours()}${nbsp}h${min ? `${nbsp}${String(min).padStart(2, "0")}` : ""}`;
}

const mois = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const semaine = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];

export function nomJour(t: number, maintenant: number) {
  const ecart = jourDe(t) - jourDe(maintenant);
  if (ecart === 0) return "aujourd'hui";
  if (ecart === 1) return "demain";
  if (ecart === -1) return "hier";
  const d = local(t);
  const n = d.getUTCDate();
  return `${semaine[d.getUTCDay()]} ${n === 1 ? "1er" : n}${nbsp}${mois[d.getUTCMonth()]}`;
}

/** « demain, entre 10 h et 11 h » */
export const texteCreneau = (t: number, maintenant: number) =>
  `${nomJour(t, maintenant)}, entre ${heureDe(t)} et${nbsp}${heureDe(t + HEURE)}`;

/** Ramène une heure dans les horaires du magasin, au début d'un créneau. */
export function dansHoraires(m: Magasin, t: number) {
  const debut = debutDuJour(jourDe(t));
  const h = Math.min(m.ferme - 1, Math.max(m.ouvre, local(t).getUTCHours()));
  return debut + h * HEURE;
}

/** Créneaux d'une heure sur trois jours, une fois la commande préparée et pendant l'ouverture. */
export function creneaux(m: Magasin, maintenant: number) {
  const auj = jourDe(maintenant);
  return [0, 1, 2].flatMap((d) => {
    const debut = debutDuJour(auj + d);
    const pret = Math.max(maintenant, debut + m.ouvre * HEURE) + m.preparation * 60_000;
    const heures: number[] = [];
    for (let h = m.ouvre; h < m.ferme; h++) if (debut + h * HEURE >= pret) heures.push(debut + h * HEURE);
    return heures.length ? [{ jour: debut, heures }] : [];
  });
}
