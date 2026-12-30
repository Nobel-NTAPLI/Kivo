"use client";

import Link from "next/link";
import { useAjustements } from "@/commandes";
import { produitsDe, trouverMagasin } from "@/donnees";
import { duree, enEuros, euros, fcfa, format, horaires } from "@/format";
import { CarteProduit } from "./CarteProduit";
import { useEtat } from "./Etat";
import { Plus, Retour } from "./Icones";
import { Photo } from "./Photo";
import { Quantite } from "./Quantite";

export function PageProduit({ id, produit }: { id: string; produit: string }) {
  const { mode, magasin: magasinPanier, lignes, changer, setPanierOuvert } = useEtat();
  const ajustements = useAjustements();
  const m = trouverMagasin(id);
  const produits = m ? produitsDe(m, ajustements[m.id]) : [];
  const p = produits.find((x) => x.id === produit);
  if (!m || !p) return null;
  const quantiteDe = (x: string) => (magasinPanier?.id === m.id && lignes.find((l) => l.id === x)?.quantite) || 0;
  const quantite = quantiteDe(p.id);
  const voisins = produits.filter((x) => x.rayon === p.rayon && x.id !== p.id && !x.epuise).slice(0, 4);

  return (
    <main className="bande py-5 pb-14 md:py-10 md:pb-20">
      <Link href={`/magasin/${m.id}`} className="-ml-1 inline-flex min-h-11 items-center gap-1.5 font-bold text-prune underline-offset-4 hover:underline"><Retour />{m.nom}</Link>
      <div className="mt-2 grid gap-6 md:mt-4 md:grid-cols-2 md:items-center md:gap-14">
        <Photo nom={p.id} src={p.photo} alt={p.nom} largeur={800} hauteur={800} sizes="(min-width: 768px) 36rem, 100vw" prioritaire className={`aspect-square w-full rounded-2xl ${p.epuise ? "opacity-50 grayscale" : ""}`} />
        <div>
          <p>{p.rayon}</p>
          <h1 className="titre mt-1 text-prune">{p.nom}</h1>
          <p className="mt-2 text-lg">{format(p.format)}</p>
          <div className="mt-5 w-fit rounded-lg bg-safran px-4 py-3 leading-none">
            <p className="text-4xl font-extrabold tracking-[-0.025em] whitespace-nowrap">{fcfa(p.prix)}</p>
            {mode === "proche" && <p className="mt-2 border-t border-texte/30 pt-2 text-lg font-bold">{euros(enEuros(p.prix))}</p>}
          </div>
          <div className="mt-6 max-w-sm">
            {p.epuise ? <p className="grid min-h-14 place-items-center rounded-lg bg-texte/8 font-semibold">Épuisé chez {m.nom}</p>
              : quantite ? (
                <div className="grid gap-3">
                  <Quantite nom={p.nom} quantite={quantite} changer={(d) => changer(m, p.id, d)} />
                  <button type="button" onClick={() => setPanierOuvert(true)} className="bouton min-h-14 bg-fuchsia text-lg text-white hover:bg-prune">Voir le panier</button>
                </div>
              ) : <button type="button" onClick={() => changer(m, p.id, 1)} className="bouton min-h-14 w-full bg-fuchsia text-lg text-white hover:bg-prune"><Plus />Ajouter au panier</button>}
          </div>
          <p className="mt-6 max-w-sm border-t border-texte/15 pt-4">À récupérer chez <strong>{m.nom}</strong>, {m.quartier}. Prêt en {duree(m.preparation)}, ouvert de {horaires(m)}.</p>
        </div>
      </div>
      {voisins.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl leading-tight font-extrabold tracking-[-0.02em] text-prune md:text-4xl">Dans le même rayon</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-4 md:gap-x-6">
            {voisins.map((x) => <li key={x.id}><CarteProduit lien={`/magasin/${m.id}/${x.id}`} produit={x} quantite={quantiteDe(x.id)} enEuros={mode === "proche"} changer={(d) => changer(m, x.id, d)} /></li>)}
          </ul>
        </section>
      )}
    </main>
  );
}
