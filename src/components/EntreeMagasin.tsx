"use client";

import type { ReactNode } from "react";
import { gerer, useExemples, useMagasinGere } from "@/commandes";
import { magasins, trouverMagasin, type Magasin } from "@/donnees";
import { useMaintenant } from "@/memoire";
import { Attente, NoteDemo } from "./Champs";
import { Logo } from "./Logo";

/** Choisit le magasin à gérer. Dans la vraie version, chaque magasin aura son compte. */
export function EntreeMagasin({ children }: { children: (m: Magasin, maintenant: number) => ReactNode }) {
  useExemples();
  const m = trouverMagasin(useMagasinGere());
  const maintenant = useMaintenant();
  if (!maintenant) return <Attente />;
  if (m) return children(m, maintenant);
  return (
    <main className="bande min-h-[70vh] py-10 md:py-16">
      <Logo className="mb-6 h-14 w-auto md:h-20" />
      <h1 className="titre text-prune">Votre magasin</h1>
      <p className="mt-3 md:text-lg">Quel magasin gérez-vous ?</p>
      <ul className="mt-6 grid max-w-xl gap-3">
        {magasins.map((x) => (
          <li key={x.id}><button type="button" onClick={() => gerer(x.id)} className="flex min-h-16 w-full items-center justify-between gap-3 rounded-xl bg-sable px-5 text-left hover:bg-safran"><strong className="text-lg">{x.nom}</strong><span>{x.quartier}</span></button></li>
        ))}
      </ul>
      <NoteDemo className="mt-6 max-w-xl">pas de mot de passe ici. Dans la vraie version, chaque magasin aura son propre accès.</NoteDemo>
    </main>
  );
}
