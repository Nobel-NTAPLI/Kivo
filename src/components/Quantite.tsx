import { Moins, Plus } from "./Icones";

export function Quantite({ nom, quantite, changer, className }: { nom: string; quantite: number; changer: (delta: number) => void; className?: string }) {
  return (
    <div className={`flex h-12 items-center justify-between rounded-lg bg-prune text-white ${className ?? ""}`}>
      <button type="button" onClick={() => changer(-1)} aria-label={`Retirer un ${nom}`} className="grid size-12 place-items-center"><Moins /></button>
      <span className="text-lg font-bold tabular-nums" aria-live="polite">{quantite}</span>
      <button type="button" onClick={() => changer(1)} aria-label={`Ajouter un ${nom}`} className="grid size-12 place-items-center"><Plus /></button>
    </div>
  );
}
