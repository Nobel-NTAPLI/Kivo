"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useAjustements } from "@/commandes";
import { produitsDe, trouverMagasin, type Magasin, type Produit, type ProduitId } from "@/donnees";

export type Mode = "moi" | "proche";
type Quantites = Partial<Record<ProduitId, number>>;
type Panier = { magasinId: string | null; quantites: Quantites };
export type Ligne = Produit & { quantite: number };

const CLE = "kivo-panier";
const VIDE: Panier = { magasinId: null, quantites: {} };

/** Ne garde que des valeurs connues, au cas où la copie enregistrée serait ancienne ou abîmée. */
function relire(): { mode: Mode; panier: Panier } | null {
  try {
    const m = JSON.parse(localStorage.getItem(CLE) ?? "null");
    if (!m) return null;
    const magasin = trouverMagasin(m.panier?.magasinId ?? null);
    const quantites: Quantites = {};
    for (const p of magasin ? produitsDe(magasin) : []) {
      const q = m.panier.quantites?.[p.id];
      if (Number.isInteger(q) && q > 0 && q <= 99) quantites[p.id] = q;
    }
    return {
      mode: m.mode === "proche" ? "proche" : "moi",
      panier: magasin && Object.keys(quantites).length ? { magasinId: magasin.id, quantites } : VIDE,
    };
  } catch {
    return null;
  }
}

function useValeur() {
  const [mode, setMode] = useState<Mode>("moi");
  const [panier, setPanier] = useState<Panier>(VIDE);
  const [message, setMessage] = useState("");
  const [panierOuvert, setPanierOuvert] = useState(false);
  /** Ajout en attente : le panier contient déjà les produits d'un autre magasin. */
  const [conflit, setConflit] = useState<{ magasin: Magasin; id: ProduitId } | null>(null);
  const [relu, setRelu] = useState(false);
  const ajustements = useAjustements();
  const minuteur = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const m = relire();
    if (m) {
      setMode(m.mode);
      setPanier(m.panier);
    }
    setRelu(true);
    return () => clearTimeout(minuteur.current);
  }, []);

  useEffect(() => {
    if (!relu) return;
    try {
      localStorage.setItem(CLE, JSON.stringify({ mode, panier }));
    } catch {
      // Navigation privée : la page marche quand même, sans mémoire.
    }
  }, [relu, mode, panier]);

  const annoncer = (texte: string) => {
    clearTimeout(minuteur.current);
    setMessage(texte);
    minuteur.current = setTimeout(() => setMessage(""), 3500);
  };

  const choisi = trouverMagasin(panier.magasinId);
  const demandes: Ligne[] = choisi
    ? produitsDe(choisi, ajustements[choisi.id]).flatMap((p) => (panier.quantites[p.id] ? [{ ...p, quantite: panier.quantites[p.id]! }] : []))
    : [];
  const lignes = demandes.filter((l) => !l.epuise);
  const magasin = lignes.length ? choisi : undefined;

  const changer = (m: Magasin, id: ProduitId, delta: number) => {
    if (magasin && magasin.id !== m.id) return setConflit({ magasin: m, id });
    setPanier((avant) => {
      const garde = avant.magasinId === m.id ? avant.quantites : {};
      const q = Math.min(99, Math.max(0, (garde[id] ?? 0) + delta));
      const { [id]: _, ...reste } = garde;
      const quantites = q ? { ...reste, [id]: q } : reste;
      return Object.keys(quantites).length ? { magasinId: m.id, quantites } : VIDE;
    });
  };

  const repondreConflit = (vider: boolean) => {
    if (vider && conflit) setPanier({ magasinId: conflit.magasin.id, quantites: { [conflit.id]: 1 } });
    setConflit(null);
  };

  return {
    mode, setMode, message, annoncer, changer, relu,
    vider: () => setPanier(VIDE),
    conflit, repondreConflit, panierOuvert, setPanierOuvert,
    /** Magasin du panier, absent quand le panier est vide. */
    magasin,
    lignes,
    /** Produits du panier devenus indisponibles : ils ne sont plus comptés. */
    retires: demandes.filter((l) => l.epuise),
    nombre: lignes.reduce((a, l) => a + l.quantite, 0),
    total: lignes.reduce((a, l) => a + l.quantite * l.prix, 0),
  };
}

const Contexte = createContext<ReturnType<typeof useValeur> | null>(null);

export function Etat({ children }: { children: ReactNode }) {
  return <Contexte value={useValeur()}>{children}</Contexte>;
}

export function useEtat() {
  const e = useContext(Contexte);
  if (!e) throw new Error("useEtat doit être utilisé dans <Etat>");
  return e;
}
