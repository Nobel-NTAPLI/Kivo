"use client";

import { useState } from "react";
import { reduirePhoto } from "@/photos";
import { useEtat } from "./Etat";

/** Prend ou choisit une photo. `garder` répond `false` si elle n'a pas pu être enregistrée. */
export function BoutonPhoto({ texte, nom, garder, className }: { texte: string; nom: string; garder: (photo: string) => boolean; className?: string }) {
  const { annoncer } = useEtat();
  const [occupe, setOccupe] = useState(false);
  const choisir = async (fichier?: File) => {
    if (!fichier) return;
    setOccupe(true);
    try {
      annoncer(garder(await reduirePhoto(fichier)) ? "Photo ajoutée" : "Photo visible ici, mais trop lourde pour être gardée");
    } catch {
      annoncer("Cette photo ne s'ouvre pas, essayez-en une autre");
    }
    setOccupe(false);
  };
  return (
    <label className={`inline-flex min-h-11 cursor-pointer items-center justify-center font-semibold text-prune has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-fuchsia ${className ?? ""}`}>
      {occupe ? "Ajout…" : texte}
      <input type="file" accept="image/*" disabled={occupe} aria-label={`${texte} : ${nom}`} className="sr-only" onChange={(e) => { choisir(e.target.files?.[0]); e.target.value = ""; }} />
    </label>
  );
}
