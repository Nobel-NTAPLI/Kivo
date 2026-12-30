"use client";

import Link from "next/link";
import { useState } from "react";
import { useAjustements } from "@/commandes";
import { produitsDe, rayons, trouverMagasin, type Rayon } from "@/donnees";
import { duree, enEuros as convertir, euros, fcfa, horaires, sansAccents } from "@/format";
import { CarteProduit } from "./CarteProduit";
import { ChoixMode } from "./ChoixMode";
import { useEtat } from "./Etat";
import { Croix, Loupe, Retour } from "./Icones";
import { Photo } from "./Photo";

export function PageMagasin({ id }: { id: string }) {
  const { mode, magasin: magasinPanier, lignes, nombre, total, changer, setPanierOuvert } = useEtat();
  const ajustements = useAjustements();
  const [rayon, setRayon] = useState<Rayon | null>(null);
  const [recherche, setRecherche] = useState("");

  const m = trouverMagasin(id);
  if (!m) return null;

  const mots = sansAccents(recherche).split(/\s+/).filter(Boolean);
  const visibles = produitsDe(m, ajustements[m.id]).filter((p) => {
    const texte = sansAccents(`${p.nom} ${p.format} ${p.rayon} ${p.motsCles}`);
    return (!rayon || p.rayon === rayon) && mots.every((x) => texte.includes(x));
  });
  const ici = magasinPanier?.id === m.id;
  const filtrer = (r: Rayon | null) => {
    setRayon(r);
    // Revient en haut de la liste si on l'a déjà fait défiler.
    const liste = document.getElementById("produits");
    if (liste && liste.getBoundingClientRect().top < 0) liste.scrollIntoView({ behavior: "instant" });
  };

  return (
    <main>
      <section className="grid bg-safran md:grid-cols-[1.08fr_1fr]">
        <div className="relative h-44 md:order-2 md:h-auto md:min-h-[24rem]">
          <Photo nom={m.id} alt="" largeur={1000} hauteur={750} sizes="(min-width: 768px) 50vw, 60vw" prioritaire className="absolute inset-0 size-full" />
          <p className="absolute bottom-0 left-0 rounded-tr-xl bg-prune px-5 py-3 leading-none text-white">Prêt en <strong className="text-2xl">{duree(m.preparation)}</strong></p>
        </div>
        <div className="px-5 pt-3 pb-7 md:self-center md:py-10 md:pr-16 md:pl-[max(1.25rem,calc((100vw-76rem)/2))]">
          <Link href="/#magasins" className="-ml-1 inline-flex min-h-11 items-center gap-1.5 font-bold text-prune underline-offset-4 hover:underline"><Retour />Tous les magasins</Link>
          <h1 className="mt-1 text-[clamp(2rem,10vw,3.5rem)] leading-[1.06] font-extrabold tracking-[-0.025em] text-prune md:text-[clamp(3.25rem,5.4vw,5.25rem)] md:leading-none">{m.nom}</h1>
          <p className="mt-2 md:mt-3 md:text-lg">{m.quartier}, ouvert de {horaires(m)}</p>
          <ChoixMode className="mt-5 max-w-md" />
        </div>
      </section>

      <div id="produits" className="scroll-mt-16 md:scroll-mt-20">
        <div className="sticky top-16 z-10 border-b border-texte/10 bg-white md:top-20">
          <div className="bande flex flex-col gap-2 py-3 md:flex-row-reverse md:items-center md:justify-between md:gap-8">
            <form role="search" className="relative md:w-80" onSubmit={(e) => { e.preventDefault(); (document.activeElement as HTMLElement | null)?.blur(); }}>
              <label htmlFor="recherche" className="sr-only">Rechercher chez {m.nom}</label>
              <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center"><Loupe /></span>
              <input
                id="recherche" type="search" value={recherche} onChange={(e) => setRecherche(e.target.value)}
                placeholder="Riz, huile, savon" autoComplete="off" enterKeyHint="search"
                className="h-12 w-full rounded-[0.625rem] bg-sable pr-12 pl-11 text-base ring-1 ring-texte/15 placeholder:text-texte/70"
              />
              {recherche && <button type="button" aria-label="Effacer la recherche" onClick={() => setRecherche("")} className="absolute top-0.5 right-0.5 grid size-11 place-items-center"><Croix /></button>}
            </form>
            <div role="group" aria-label="Rayons" className="defile -mx-5 flex gap-2 overflow-x-auto px-5 py-0.5 md:mx-0 md:px-0.5">
              {[null, ...rayons].map((r) => (
                <button key={r ?? "tout"} type="button" aria-pressed={rayon === r} onClick={() => filtrer(r)} className={`min-h-11 shrink-0 rounded-lg px-4 font-bold ${rayon === r ? "bg-prune text-white" : "bg-sable hover:bg-prune/10"}`}>{r ?? "Tout"}</button>
              ))}
            </div>
          </div>
        </div>

        <div className="bande min-h-[60vh] pt-8 pb-16 md:pt-12">
          {visibles.length === 0 && (
            <div>
              <h2 className="titre">Aucun produit trouvé</h2>
              <p className="mt-3 text-lg">{m.nom} ne vend pas « {recherche.trim()} »{rayon ? ` au rayon ${rayon}` : ""}.</p>
              <button type="button" onClick={() => { setRecherche(""); setRayon(null); }} className="bouton mt-6 bg-prune text-white">Voir tous les produits</button>
            </div>
          )}
          {rayons.map((r) => {
            const produits = visibles.filter((p) => p.rayon === r);
            return produits.length > 0 && (
              <section key={r} className="mb-14 last:mb-0">
                <h2 className="text-2xl leading-tight font-extrabold tracking-[-0.02em] text-prune md:text-5xl">{r}</h2>
                <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-9 md:mt-7 md:grid-cols-3 md:gap-x-6 lg:grid-cols-5">
                  {produits.map((p) => (
                    <li key={p.id}>
                      <CarteProduit lien={`/magasin/${m.id}/${p.id}`} produit={p} quantite={(ici && lignes.find((l) => l.id === p.id)?.quantite) || 0} enEuros={mode === "proche"} changer={(d) => changer(m, p.id, d)} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>

      {ici && (
        <div className="bande sticky bottom-0 z-10 border-t border-texte/10 bg-white pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
          <button type="button" onClick={() => setPanierOuvert(true)} className="bouton min-h-14 w-full justify-between bg-fuchsia text-lg text-white tabular-nums hover:bg-prune md:mx-auto md:flex md:max-w-xl">
            <span>Voir le panier ({nombre})</span><span className="font-black">{mode === "proche" ? euros(convertir(total)) : fcfa(total)}</span>
          </button>
        </div>
      )}
    </main>
  );
}
