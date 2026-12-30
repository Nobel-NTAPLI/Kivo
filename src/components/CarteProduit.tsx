import type { Produit } from "@/donnees";
import { enEuros as convertir, euros, fcfa } from "@/format";
import { Plus } from "./Icones";
import { Photo } from "./Photo";
import { Quantite } from "./Quantite";

type Props = { produit: Produit; quantite: number; enEuros: boolean; changer: (delta: number) => void };

export function CarteProduit({ produit: p, quantite, enEuros, changer }: Props) {
  return (
    <article className="flex h-full flex-col">
      <Photo nom={p.id} alt="" largeur={800} hauteur={800} sizes="(min-width: 1024px) 18vw, (min-width: 768px) 30vw, 34vw" className={`aspect-square w-full rounded-xl ${p.epuise ? "opacity-50 grayscale" : ""}`} />
      <h3 className="mt-3 leading-tight font-semibold md:text-lg">{p.nom}</h3>
      <p className="mb-2.5 text-sm text-texte/75 md:text-base">{p.format.replace(/(\d) /g, "$1\u00a0")}</p>
      {/* Étiquette de rayon */}
      <div className="mt-auto mb-3 w-fit rounded-md bg-safran px-2.5 py-2 md:w-auto md:px-3 md:pb-2.5 leading-none text-texte">
        <p className="text-[1.375rem] font-extrabold tracking-[-0.02em] whitespace-nowrap md:text-[1.75rem]">
          {fcfa(p.prix).replace(/\D+$/, "")} <span className="text-xs font-semibold tracking-normal md:text-sm">FCFA</span>
        </p>
        {enEuros && <p className="mt-1.5 border-t border-texte/30 pt-1.5 font-bold">{euros(convertir(p.prix))}</p>}
      </div>
      {p.epuise ? (
        <p className="grid min-h-12 place-items-center rounded-lg bg-texte/8 px-2 font-semibold">Épuisé</p>
      ) : quantite ? (
        <Quantite nom={p.nom} quantite={quantite} changer={changer} />
      ) : (
        <button type="button" onClick={() => changer(1)} aria-label={`Ajouter au panier : ${p.nom}`} className="bouton w-full px-3 text-prune ring-2 ring-prune ring-inset hover:bg-prune hover:text-white"><Plus />Ajouter</button>
      )}
    </article>
  );
}
