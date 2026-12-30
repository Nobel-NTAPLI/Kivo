"use client";

import { useEffect } from "react";
import { config } from "./config";
import { magasins, produitsDe, type Ajustements, type ProduitId } from "./donnees";
import { enEuros, euros, fcfa } from "./format";
import { creerMemoire } from "./memoire";
import { creneaux, dansHoraires, jourDe } from "./temps";

/* ---------- Commandes ---------- */

export type Statut = "payee" | "preparation" | "prete" | "recuperee" | "annulee";
export type Pays = "cameroun" | "france";
export type Moyen = "orange" | "mtn" | "carte";

export const moyens: Record<Moyen, { nom: string; pays: Pays }> = {
  orange: { nom: "Orange Money", pays: "cameroun" },
  mtn: { nom: "MTN MoMo", pays: "cameroun" },
  carte: { nom: "Carte bancaire", pays: "france" },
};

export type LigneCommande = { id: ProduitId; nom: string; format: string; prix: number; quantite: number; manquant?: boolean };

export type Commande = {
  numero: string;
  /** À montrer au retrait. Le magasin ne le voit pas : c'est le client qui le donne. */
  code: string;
  magasinId: string;
  lignes: LigneCommande[];
  /** Personne qui récupère. */
  pour: "moi" | "proche";
  nom: string;
  tel: string;
  /** Début du créneau d'une heure. */
  creneau: number;
  pays: Pays;
  moyen: Moyen;
  statut: Statut;
  dates: Partial<Record<Statut, number>>;
  /** Photo du panier prêt, prise par le magasin. */
  photo?: string;
  probleme?: { texte: string; le: number; resolu?: boolean };
  /** Commande inventée pour montrer l'espace magasin. Jamais affichée côté client. */
  exemple?: boolean;
};

type Registre = { jour: number; liste: Commande[] };
const registre = creerMemoire<Registre>("kivo-commandes", { jour: 0, liste: [] }, (v) => {
  const r = v as Registre;
  return Number.isInteger(r?.jour) && Array.isArray(r.liste) && r.liste.every((c) => c?.numero && c.code && c.dates && Array.isArray(c.lignes) && magasins.some((m) => m.id === c.magasinId));
});

export const useCommandes = () => registre.useValeur().liste;
export const useMesCommandes = () => useCommandes().filter((c) => !c.exemple).sort((a, b) => (b.dates.payee ?? 0) - (a.dates.payee ?? 0));

export const sommeCourses = (c: Commande) => c.lignes.reduce((s, l) => s + (l.manquant ? 0 : l.prix * l.quantite), 0);
export const sommeManquants = (c: Commande) => c.lignes.reduce((s, l) => s + (l.manquant ? l.prix * l.quantite : 0), 0);
export const nombreArticles = (c: Commande) => c.lignes.reduce((s, l) => s + (l.manquant ? 0 : l.quantite), 0);
export const commission = (montant: number) => Math.round(montant * config.commission);
/** Une somme dans la monnaie de la personne qui paie. */
export const somme = (montantFcfa: number, pays: Pays, frais = false) =>
  pays === "france" ? euros(enEuros(montantFcfa) + (frais ? config.fraisFranceEuros : 0)) : fcfa(montantFcfa);
export const estOuverte = (c: Commande) => c.statut !== "recuperee" && c.statut !== "annulee";

const chiffres = (max: number) => crypto.getRandomValues(new Uint32Array(1))[0] % max;
function tirer(pris: string[], prefixe = "") {
  let v: string;
  do v = prefixe + String(1000 + chiffres(9000)); while (pris.includes(v));
  return v;
}

export function creerCommande(c: Pick<Commande, "magasinId" | "lignes" | "pour" | "nom" | "tel" | "creneau" | "pays" | "moyen">) {
  const r = registre.lire();
  const nouvelle: Commande = {
    ...c,
    numero: tirer(r.liste.map((x) => x.numero), "K"),
    // Jamais deux fois le même code, même après le retrait.
    code: tirer(r.liste.map((x) => x.code)),
    statut: "payee",
    dates: { payee: Date.now() },
  };
  registre.ecrire({ ...r, liste: [...r.liste, nouvelle] });
  return nouvelle;
}

const modifier = (numero: string, f: (c: Commande) => Commande) => {
  const r = registre.lire();
  return registre.ecrire({ ...r, liste: r.liste.map((c) => (c.numero === numero ? f(c) : c)) });
};

/** Étapes permises : une commande n'avance que dans cet ordre. */
const suivants: Record<Statut, Statut[]> = {
  payee: ["preparation", "annulee"],
  preparation: ["prete", "annulee"],
  prete: ["recuperee"],
  recuperee: [],
  annulee: [],
};
export const passer = (numero: string, statut: Statut) =>
  modifier(numero, (c) => (suivants[c.statut].includes(statut) ? { ...c, statut, dates: { ...c.dates, [statut]: Date.now() } } : c));

export const marquerManquant = (numero: string, id: ProduitId) =>
  modifier(numero, (c) => ({ ...c, lignes: c.lignes.map((l) => (l.id === id ? { ...l, manquant: !l.manquant } : l)) }));
export const ajouterPhoto = (numero: string, photo?: string) => modifier(numero, (c) => ({ ...c, photo }));
export const signaler = (numero: string, texte: string) => modifier(numero, (c) => ({ ...c, probleme: { texte, le: Date.now() } }));
export const resoudre = (numero: string) => modifier(numero, (c) => (c.probleme ? { ...c, probleme: { ...c.probleme, resolu: true } } : c));

/** Commandes inventées, refaites chaque jour, pour que l'espace magasin ne soit pas vide. */
function exemples(maintenant: number, pris: Commande[]): Commande[] {
  const min = 60_000;
  const modeles: { nom: string; pour: "moi" | "proche"; moyen: Moyen; statut: Statut; produits: [ProduitId, number][]; age: number }[] = [
    { nom: "Aline M.", pour: "proche", moyen: "carte", statut: "payee", produits: [["riz", 1], ["huile", 1], ["sucre", 2], ["lait", 1]], age: 6 },
    { nom: "Serge T.", pour: "moi", moyen: "orange", statut: "preparation", produits: [["pates", 4], ["sardines", 6]], age: 38 },
    { nom: "Mireille K.", pour: "proche", moyen: "carte", statut: "prete", produits: [["riz", 2], ["savon", 3], ["biscuits", 2]], age: 130 },
    { nom: "Paul E.", pour: "moi", moyen: "mtn", statut: "recuperee", produits: [["lait", 2], ["sucre", 1]], age: 260 },
  ];
  const ordre: Statut[] = ["payee", "preparation", "prete", "recuperee"];
  const numeros = pris.map((c) => c.numero);
  const codes = pris.map((c) => c.code);
  return magasins.flatMap((m) => {
    const vendus = produitsDe(m);
    const libres = creneaux(m, maintenant).flatMap((j) => j.heures);
    return modeles.map(({ produits, age, moyen, statut, ...reste }) => {
      const numero = tirer(numeros, "K");
      const code = tirer(codes);
      numeros.push(numero);
      codes.push(code);
      const etapes = ordre.slice(0, ordre.indexOf(statut) + 1);
      return {
        ...reste, numero, code, moyen, statut, magasinId: m.id, tel: "", exemple: true,
        pays: moyens[moyen].pays,
        creneau: statut === "payee" ? libres[1] : statut === "preparation" ? libres[0] : dansHoraires(m, maintenant),
        lignes: produits.flatMap(([id, quantite]) => {
          const p = vendus.find((x) => x.id === id);
          return p ? [{ id, nom: p.nom, format: p.format, prix: p.prix, quantite }] : [];
        }),
        dates: Object.fromEntries(etapes.map((s, i) => [s, maintenant - Math.round(age * (1 - i / etapes.length)) * min])),
      };
    });
  });
}

/** À appeler dans l'espace magasin et l'administration. */
export function useExemples() {
  useEffect(() => {
    const r = registre.lire();
    const jour = jourDe(Date.now());
    if (r.jour === jour) return;
    const vraies = r.liste.filter((c) => !c.exemple);
    registre.ecrire({ jour, liste: [...exemples(Date.now(), vraies), ...vraies] });
  }, []);
}

/** Efface les commandes et les réglages des magasins, puis remet les exemples du départ. */
export function remettreAZero() {
  registre.ecrire({ jour: jourDe(Date.now()), liste: exemples(Date.now(), []) });
  ajustements.ecrire({});
}

/* ---------- Prix, stock et photos changés par le magasin ---------- */

const ajustements = creerMemoire<Record<string, Ajustements>>("kivo-produits", {}, (v) => typeof v === "object" && !Array.isArray(v));
export const useAjustements = () => ajustements.useValeur();
export function ajuster(magasinId: string, id: ProduitId, changement: Ajustements[ProduitId]) {
  const tous = ajustements.lire();
  const m = tous[magasinId] ?? {};
  return ajustements.ecrire({ ...tous, [magasinId]: { ...m, [id]: { ...m[id], ...changement } } });
}

/** Magasin ouvert dans l'espace magasin. Remplacera la connexion du magasin. */
const gere = creerMemoire<string>("kivo-magasin-gere", "", (v) => typeof v === "string");
export const useMagasinGere = () => gere.useValeur();
export const gerer = (id: string) => gere.ecrire(id);

/* ---------- Compte du client ---------- */

export type Proche = { nom: string; tel: string };
export type Compte = { nom: string; tel: string; proches: Proche[] };
const compte = creerMemoire<Compte | null>("kivo-compte", null, (v) => {
  const c = v as Compte;
  return typeof c?.nom === "string" && typeof c.tel === "string" && Array.isArray(c.proches);
});
export const useCompte = () => compte.useValeur();
export const enregistrerCompte = (c: Compte | null) => compte.ecrire(c);
export function ajouterProche(p: Proche) {
  const c = compte.lire();
  if (c) compte.ecrire({ ...c, proches: [...c.proches.filter((x) => x.tel !== p.tel), p] });
}

/** Retrait choisi, gardé entre la page Retrait et la page Paiement. */
export type Retrait = { nom: string; tel: string; creneau: number };
const retrait = creerMemoire<Retrait | null>("kivo-retrait", null, (v) => Number.isFinite((v as Retrait)?.creneau) && !!(v as Retrait).nom);
export const useRetrait = () => retrait.useValeur();
export const enregistrerRetrait = (r: Retrait | null) => retrait.ecrire(r);

/* ---------- Demandes envoyées par les formulaires ---------- */

export type Demande = { type: "partenaire" | "contact"; le: number; champs: [string, string][] };
const demandes = creerMemoire<Demande[]>("kivo-demandes", [], (v) => Array.isArray(v) && v.every((d) => Array.isArray(d?.champs)));
export const useDemandes = () => demandes.useValeur();
export const envoyerDemande = (d: Omit<Demande, "le">) => demandes.ecrire([{ ...d, le: Date.now() }, ...demandes.lire()]);

/* ---------- Numéros de téléphone ---------- */

const nettoyer = (t: string) => t.replace(/[\s.()-]/g, "");
/** Mobile camerounais : 9 chiffres qui commencent par 6, avec ou sans +237. */
export const telCameroun = (t: string) => nettoyer(t).match(/^(?:\+?237|00237)?(6\d{8})$/)?.[1] ?? null;
export const telValide = (t: string) => /^\+?\d{8,15}$/.test(nettoyer(t));
