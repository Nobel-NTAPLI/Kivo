/** Le ticket que le client montre au magasin. Code d'exemple. */
export function TicketRetrait({ pour, className }: { pour: string; className?: string }) {
  return (
    <div className={`w-44 -rotate-3 rounded-lg bg-white text-texte shadow-[0_10px_30px_#2e073055] md:w-64 ${className ?? ""}`}>
      <p className="px-4 pt-3 pb-2 leading-tight font-bold md:px-5 md:pt-4 md:text-xl">
        Commande prête
        <span className="block text-sm font-medium md:text-base">pour {pour}</span>
      </p>
      <div className="border-t-2 border-dashed border-texte/30 px-4 pt-2 pb-3 md:px-5 md:pt-3 md:pb-4">
        <p className="text-sm">Code de retrait</p>
        <p className="text-4xl leading-none font-black tracking-wider text-fuchsia tabular-nums md:text-6xl">4827</p>
      </div>
    </div>
  );
}

type RecuProps = { titre: string; lignes: [string, string][]; total: string };

export function Recu({ titre, lignes, total }: RecuProps) {
  return (
    <div className="dentele bg-white px-5 pt-5 text-texte">
      <h3 className="text-lg font-bold md:text-xl">{titre}</h3>
      <dl className="mt-3 border-t-2 border-dashed border-texte/30 pt-3 tabular-nums md:text-lg">
        {lignes.map(([nom, montant]) => (
          <div key={nom} className="flex justify-between gap-3 py-0.5"><dt>{nom}</dt><dd className="font-semibold">{montant}</dd></div>
        ))}
        <div className="mt-3 border-t-2 border-dashed border-texte/30 pt-3">
          <dt className="font-bold">Tu paies</dt>
          <dd className="mt-1 text-[2rem] leading-none font-extrabold tracking-[-0.025em] md:text-[2.5rem] whitespace-nowrap">{total}</dd>
        </div>
      </dl>
    </div>
  );
}
