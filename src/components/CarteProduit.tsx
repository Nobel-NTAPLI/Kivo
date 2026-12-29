import type { Produit } from "@/donnees";
import { enEuros as convertir, euros, fcfa } from "@/format";
import { Moins, Plus } from "./Icones";
import { Photo } from "./Photo";

type Props = {
  produit: Produit;
  quantite: number;
  enEuros: boolean;
  /** Nom du magasin où le produit manque, sinon null. */
  epuise: string | null;
  changer: (delta: number) => void;
  /** Occupe deux colonnes sur petit écran, pour finir la grille sans trou. */
  large?: boolean;
};

export function CarteProduit({ produit: p, quantite, enEuros, epuise, changer, large }: Props) {
  return (
    <article className={`flex flex-col ${large ? "col-span-2 lg:col-span-1" : ""}`}>
      <Photo nom={p.id} alt="" largeur={800} hauteur={800} sizes={large ? "(min-width: 1024px) 18vw, 70vw" : "(min-width: 1024px) 18vw, (min-width: 768px) 30vw, 34vw"} className={`w-full ${large ? "aspect-[2/1] lg:aspect-square" : "aspect-square"} rounded-xl ${epuise ? "opacity-50 grayscale" : ""}`} />
      <h3 className="mt-3 text-lg leading-tight font-bold">{p.nom}</h3>
      <p className="text-texte/75">{p.format.replace(/(\d) /g, "$1\u00a0")}</p>
      {/* Étiquette de rayon */}
      <div className="mt-2 mb-3 rounded-md bg-safran px-3 pt-2 pb-2.5 leading-none text-texte">
        <p className="text-[1.75rem] font-black tracking-[-0.04em] whitespace-nowrap">
          {fcfa(p.prix).replace(/\D+$/, "")} <span className="text-sm font-bold tracking-normal">FCFA</span>
        </p>
        {enEuros && <p className="mt-1.5 border-t border-texte/30 pt-1.5 font-bold">{euros(convertir(p.prix))}</p>}
      </div>
      <div className="mt-auto">
        {epuise ? (
          <p className="grid min-h-12 place-items-center rounded-lg bg-texte/8 px-2 text-center text-sm leading-tight font-semibold">Épuisé chez {epuise}</p>
        ) : quantite ? (
          <div className="flex h-12 items-center justify-between rounded-lg bg-prune text-white">
            <button type="button" onClick={() => changer(-1)} aria-label={`Retirer un ${p.nom}`} className="grid size-12 place-items-center"><Moins /></button>
            <span className="text-lg font-bold tabular-nums" aria-live="polite">{quantite}</span>
            <button type="button" onClick={() => changer(1)} aria-label={`Ajouter un ${p.nom}`} className="grid size-12 place-items-center"><Plus /></button>
          </div>
        ) : (
          <button type="button" onClick={() => changer(1)} aria-label={`Ajouter au panier : ${p.nom}`} className="bouton w-full px-3 text-prune ring-2 ring-prune ring-inset hover:bg-prune hover:text-white"><Plus />Ajouter</button>
        )}
      </div>
    </article>
  );
}
