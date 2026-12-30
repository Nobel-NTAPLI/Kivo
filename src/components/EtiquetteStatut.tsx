import type { Statut } from "@/commandes";

const styles: Record<Statut, [string, string]> = {
  payee: ["Payée", "bg-fuchsia text-white"],
  preparation: ["En préparation", "bg-prune text-white"],
  prete: ["Prête", "bg-safran text-texte"],
  recuperee: ["Récupérée", "bg-texte/10 text-texte"],
  annulee: ["Annulée", "bg-texte/10 text-texte line-through"],
};

/** Étiquette d'état d'une commande. */
export function EtiquetteStatut({ statut }: { statut: Statut }) {
  const [texte, style] = styles[statut];
  return <span className={`shrink-0 rounded-md px-2.5 py-1 text-sm font-semibold whitespace-nowrap ${style}`}>{texte}</span>;
}
