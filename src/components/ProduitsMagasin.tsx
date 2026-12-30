"use client";

import { useState } from "react";
import { ajuster, useAjustements } from "@/commandes";
import { produitsDe, rayons, type Magasin, type Produit } from "@/donnees";
import { enEuros, euros, format } from "@/format";
import { BoutonPhoto } from "./BoutonPhoto";
import { EntreeMagasin } from "./EntreeMagasin";
import { useEtat } from "./Etat";
import { Photo } from "./Photo";

export const ProduitsMagasin = () => <EntreeMagasin>{(m) => <Produits key={m.id} m={m} />}</EntreeMagasin>;

function Produits({ m }: { m: Magasin }) {
  const produits = produitsDe(m, useAjustements()[m.id]);
  const epuises = produits.filter((p) => p.epuise).length;
  return (
    <main className="bande min-h-[70vh] py-7 md:py-12">
      <h1 className="titre text-prune">Vos produits</h1>
      <p className="mt-3 md:text-lg">{produits.length} produits, {epuises ? `dont ${epuises} épuisé${epuises > 1 ? "s" : ""}` : "tous disponibles"}. Vos changements sont visibles aussitôt par les clients.</p>
      {rayons.map((r) => {
        const liste = produits.filter((p) => p.rayon === r);
        return liste.length > 0 && (
          <section key={r} className="mt-9">
            <h2 className="sous-titre">{r}</h2>
            <ul className="mt-3 grid gap-3 lg:grid-cols-2">{liste.map((p) => <li key={p.id}><Reglage m={m} p={p} /></li>)}</ul>
          </section>
        );
      })}
    </main>
  );
}

function Reglage({ m, p }: { m: Magasin; p: Produit }) {
  const { annoncer } = useEtat();
  const [saisie, setSaisie] = useState<string | null>(null);
  const [erreur, setErreur] = useState(false);
  const garder = () => {
    if (saisie === null) return;
    const prix = Number(saisie.replace(/\s/g, ""));
    if (!Number.isInteger(prix) || prix < 1 || prix > 1_000_000) return setErreur(true);
    setErreur(false);
    setSaisie(null);
    if (prix !== p.prix) {
      ajuster(m.id, p.id, { prix });
      annoncer(`${p.nom} : nouveau prix gardé`);
    }
  };
  return (
    <article className="grid grid-cols-[5rem_1fr] gap-4 rounded-xl p-3 ring-1 ring-texte/15 ring-inset">
      <div>
        <Photo nom={p.id} src={p.photo} alt="" largeur={800} hauteur={800} sizes="5rem" className={`size-20 rounded-lg ${p.epuise ? "opacity-50 grayscale" : ""}`} />
        <BoutonPhoto texte="Photo" nom={p.nom} garder={(photo) => ajuster(m.id, p.id, { photo })} className="w-full text-sm underline underline-offset-4" />
      </div>
      <div>
        <h3 className="leading-tight font-semibold">{p.nom} <span className="font-normal text-texte/75">{format(p.format)}</span></h3>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
          <form className="flex items-center gap-2" onSubmit={(e) => { e.preventDefault(); garder(); }}>
            <input aria-label={`Prix de ${p.nom} en FCFA`} inputMode="numeric" value={saisie ?? String(p.prix)} onChange={(e) => { setSaisie(e.target.value); setErreur(false); }} onBlur={garder} aria-invalid={erreur} className="champ w-24 font-bold tabular-nums" />
            <span className="leading-tight font-semibold">FCFA<span className="block text-sm font-normal text-texte/75">{euros(enEuros(p.prix))}</span></span>
          </form>
          <label className="flex min-h-11 cursor-pointer items-center gap-2.5 font-semibold">
            <input type="checkbox" checked={!p.epuise} onChange={(e) => ajuster(m.id, p.id, { epuise: !e.target.checked })} className="size-6 accent-prune" aria-label={`${p.nom} disponible`} />
            {p.epuise ? "Épuisé" : "Disponible"}
          </label>
        </div>
        {erreur && <p role="alert" className="mt-1.5 text-sm font-semibold text-fuchsia">Écrivez un prix en chiffres, par exemple 1500.</p>}
      </div>
    </article>
  );
}
