import type { ReactNode } from "react";

/** Mise en page des textes longs : conditions, confidentialité. */
export function Texte({ titre, intro, parties }: { titre: string; intro: ReactNode; parties: [string, ReactNode][] }) {
  return (
    <main className="bande py-9 pb-16 md:py-16">
      <h1 className="titre text-prune">{titre}</h1>
      <div className="mt-4 max-w-2xl md:text-lg">{intro}</div>
      {parties.map(([t, contenu]) => (
        <section key={t} className="mt-9 max-w-2xl">
          <h2 className="sous-titre">{t}</h2>
          <div className="mt-2 grid gap-3 leading-relaxed">{contenu}</div>
        </section>
      ))}
    </main>
  );
}
