"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Ce que la démo retient, gardé dans le navigateur (localStorage) en attendant un vrai serveur.
 * Deux onglets ouverts sur le même appareil restent à jour : le client d'un côté, le magasin de l'autre.
 */
const valeurs = new Map<string, unknown>();
const abonnes = new Set<() => void>();
const prevenir = () => abonnes.forEach((f) => f());

function abonner(f: () => void) {
  if (!abonnes.size) addEventListener("storage", autreOnglet);
  abonnes.add(f);
  return () => {
    abonnes.delete(f);
    if (!abonnes.size) removeEventListener("storage", autreOnglet);
  };
}

function autreOnglet(e: StorageEvent) {
  if (e.key === null) valeurs.clear();
  else valeurs.delete(e.key);
  prevenir();
}

/** Une case de mémoire. `valide` écarte une copie ancienne ou abîmée. */
export function creerMemoire<T>(cle: string, defaut: T, valide: (v: unknown) => boolean) {
  const lire = (): T => {
    if (!valeurs.has(cle)) {
      let v: unknown = defaut;
      try {
        const brut = JSON.parse(localStorage.getItem(cle) ?? "null");
        if (brut !== null && valide(brut)) v = brut;
      } catch {
        // Stockage refusé ou copie illisible : on repart de la valeur de départ.
      }
      valeurs.set(cle, v);
    }
    return valeurs.get(cle) as T;
  };
  /** Répond `false` si le navigateur n'a pas pu l'enregistrer (mémoire pleine ou navigation privée). */
  const ecrire = (v: T): boolean => {
    let garde = true;
    try {
      localStorage.setItem(cle, JSON.stringify(v));
    } catch {
      garde = false;
    }
    valeurs.set(cle, v);
    prevenir();
    return garde;
  };
  const useValeur = () => useSyncExternalStore(abonner, lire, () => defaut);
  return { lire, ecrire, useValeur };
}

/** L'heure, à la minute. Vaut 0 tant que la page n'est pas prête dans le navigateur. */
export function useMaintenant() {
  const suivre = useCallback((f: () => void) => {
    const id = setInterval(f, 15_000);
    return () => clearInterval(id);
  }, []);
  return useSyncExternalStore(suivre, () => Math.floor(Date.now() / 60_000) * 60_000, () => 0);
}
