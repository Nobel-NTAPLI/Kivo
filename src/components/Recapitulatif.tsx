"use client";

import { somme, type Pays } from "@/commandes";
import { config } from "@/config";
import { enEuros, euros, fcfa } from "@/format";
import { useEtat } from "./Etat";
import { Logo } from "./Logo";

/** Le ticket de caisse du panier, sur les pages Retrait et Paiement. */
export function Recapitulatif({ pays }: { pays: Pays }) {
  const { magasin, lignes, total } = useEtat();
  const france = pays === "france";
  return (
    <section aria-label="Résumé de la commande" className="dentele bg-white px-5 pt-5">
      <Logo className="mb-4 h-8 w-auto" />
      <h2 className="text-lg font-bold">{magasin?.nom}</h2>
      <p className="text-sm text-texte/75">{magasin?.quartier}, {config.ville}</p>
      <dl className="mt-3 border-t-2 border-dashed border-texte/30 pt-3 tabular-nums">
        {lignes.map((l) => (
          <div key={l.id} className="flex justify-between gap-3 py-0.5"><dt>{l.quantite} × {l.nom}</dt><dd className="shrink-0">{fcfa(l.prix * l.quantite)}</dd></div>
        ))}
        <div className="mt-3 flex justify-between gap-3 border-t-2 border-dashed border-texte/30 pt-3"><dt>Tes courses</dt><dd className="text-right">{fcfa(total)}<span className="block text-sm text-texte/75">{euros(enEuros(total))}</span></dd></div>
        <div className="flex justify-between gap-3 py-0.5"><dt>Frais {config.nom}</dt><dd>{france ? euros(config.fraisFranceEuros) : fcfa(0)}</dd></div>
        <div className="mt-3 border-t-2 border-dashed border-texte/30 pt-3">
          <dt className="font-bold">Tu paies</dt>
          <dd className="mt-1 text-[2rem] leading-none font-extrabold tracking-[-0.025em] whitespace-nowrap">{somme(total, pays, true)}</dd>
        </div>
      </dl>
    </section>
  );
}
