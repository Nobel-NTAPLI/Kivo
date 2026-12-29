import type { Produit } from "@/donnees";
import { enEuros as convertir, euros, fcfa } from "@/format";
import { Moins, Plus } from "./Icones";
import { Image3D } from "./Image3D";

const fonds = { riz: "#FFB21A", huile: "#FF8DBB", lait: "#FFD68A", savon: "#8FD8D3", couches: "#FFC0D8" };

/** Petits objets agrandis dans leur carte. */
const zooms = { riz: "scale-110", huile: "scale-125", lait: "scale-110", savon: "scale-110", couches: "scale-110" };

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
    <article className={`sur-clair flex flex-col overflow-hidden rounded-3xl text-texte ${grande ? "col-span-2 md:row-span-2 md:rounded-[2rem]" : ""}`} style={{ background: fonds[p.id] }}>
      <div className={`grid flex-1 place-items-center overflow-hidden ${grande ? "-mb-6" : ""}`}>
        <Image3D nom={p.id} largeur={900} hauteur={900} className={`${grande ? "w-full max-w-[36rem]" : "w-full max-w-72"} ${zooms[p.id]} ${epuise ? "opacity-45 grayscale" : ""}`} />
      </div>
      <div className={grande ? "relative flex items-end justify-between gap-4 p-4 md:p-7" : "flex flex-col p-3.5 pt-0 md:p-5 md:pt-0"}>
        <div className={grande ? "" : "mb-3"}>
          <h3 className={`leading-tight font-black ${grande ? "text-[1.7rem] whitespace-nowrap md:text-5xl" : "text-xl md:text-2xl"}`}>{p.nom}</h3>
          <p className="leading-snug">{p.format.replace(/(\d) /g, "$1\u00a0")}</p>
          <p className={`mt-1 font-titre font-black ${grande ? "text-2xl md:text-4xl" : "text-xl md:text-2xl"}`}>{fcfa(p.prix)}</p>
          {enEuros && <p className="font-bold">{euros(convertir(p.prix))}</p>}
        </div>
        <div className={grande ? "w-36 shrink-0 md:w-44" : ""}>
          {epuise ? (
            <p className="grid min-h-12 place-items-center rounded-3xl bg-texte/12 px-2 text-center text-sm leading-tight font-semibold">Épuisé chez {epuise}</p>
          ) : quantite ? (
            <div className="flex h-12 items-center justify-between rounded-full bg-prune text-creme">
              <button type="button" onClick={() => changer(-1)} aria-label={`Retirer un ${p.nom}`} className="grid size-12 place-items-center rounded-full"><Moins /></button>
              <span className="text-lg font-bold tabular-nums" aria-live="polite">{quantite}</span>
              <button type="button" onClick={() => changer(1)} aria-label={`Ajouter un ${p.nom}`} className="grid size-12 place-items-center rounded-full"><Plus /></button>
            </div>
          ) : (
            <button type="button" onClick={() => changer(1)} aria-label={`Ajouter au panier : ${p.nom}`} className="bouton w-full bg-prune px-3 text-creme hover:bg-nuit"><Plus />Ajouter</button>
          )}
        </div>
      </div>
    </article>
  );
}
