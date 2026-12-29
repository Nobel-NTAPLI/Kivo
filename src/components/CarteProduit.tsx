import type { Produit } from "@/donnees";
import { enEuros as convertir, euros, fcfa } from "@/format";
import { DessinProduit } from "./Dessins";
import { Moins, Plus } from "./Icones";

const fonds = { riz: "#FFD27A", huile: "#D5E8DC", lait: "#D3E3F3", savon: "#FFE9BF", couches: "#FBD8CF" };

type Props = {
  produit: Produit;
  grande: boolean;
  quantite: number;
  enEuros: boolean;
  /** Nom du magasin où le produit manque, sinon null. */
  epuise: string | null;
  changer: (delta: number) => void;
};

export function CarteProduit({ produit: p, grande, quantite, enEuros, epuise, changer }: Props) {
  return (
    <article className={`flex flex-col ${grande ? "col-span-2 md:row-span-2" : ""}`}>
      <div
        className={`grid place-items-center rounded-2xl ${grande ? "flex-1 py-6 md:py-10" : "py-5"}`}
        style={{ background: fonds[p.id] }}
      >
        <DessinProduit id={p.id} className={`${grande ? "h-56 md:h-96" : "h-36 md:h-40"} ${epuise ? "opacity-45 grayscale" : ""}`} />
      </div>
      <div className={grande ? "mt-3 flex items-end justify-between gap-4" : "mt-3 flex flex-1 flex-col"}>
        <div className={grande ? "" : "mb-3"}>
          <h3 className={`leading-tight font-bold ${grande ? "text-2xl md:text-3xl" : "text-lg"}`}>{p.nom}</h3>
          <p className="leading-snug">{p.format.replace(/(\d) /g, "$1\u00a0")}</p>
          <p className={`mt-1 font-titre font-extrabold ${grande ? "text-2xl" : "text-xl"}`}>{fcfa(p.prix)}</p>
          {enEuros && <p className="font-semibold text-vert">{euros(convertir(p.prix))}</p>}
        </div>
        <div className={grande ? "w-36 shrink-0 md:w-44" : "mt-auto"}>
          {epuise ? (
            <p className="grid min-h-12 place-items-center rounded-[0.875rem] bg-texte/8 px-2 text-center text-sm leading-tight font-semibold">Épuisé chez {epuise}</p>
          ) : quantite ? (
            <div className="flex h-12 items-center justify-between rounded-[0.875rem] bg-vert text-blanc">
              <button type="button" onClick={() => changer(-1)} aria-label={`Retirer un ${p.nom}`} className="grid size-12 place-items-center"><Moins /></button>
              <span className="text-lg font-bold tabular-nums" aria-live="polite">{quantite}</span>
              <button type="button" onClick={() => changer(1)} aria-label={`Ajouter un ${p.nom}`} className="grid size-12 place-items-center"><Plus /></button>
            </div>
          ) : (
            <button type="button" onClick={() => changer(1)} aria-label={`Ajouter au panier : ${p.nom}`} className="bouton w-full bg-vert px-3 text-blanc hover:bg-[#0B3D26]"><Plus />Ajouter</button>
          )}
        </div>
      </div>
    </article>
  );
}
