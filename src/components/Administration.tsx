"use client";

import { commission, estOuverte, resoudre, sommeCourses, useCommandes, useDemandes, useExemples } from "@/commandes";
import { magasins, trouverMagasin } from "@/donnees";
import { fcfa } from "@/format";
import { useMaintenant } from "@/memoire";
import { heureDe, nomJour } from "@/temps";
import { Attente, NoteDemo } from "./Champs";
import { EtiquetteStatut } from "./EtiquetteStatut";

/** Pour l'équipe KIVO : magasins, commissions, problèmes, demandes. */
export function Administration() {
  useExemples();
  const commandes = [...useCommandes()].sort((a, b) => (b.dates.payee ?? 0) - (a.dates.payee ?? 0));
  const demandes = useDemandes();
  const maintenant = useMaintenant();
  if (!maintenant) return <Attente />;
  const problemes = commandes.filter((c) => c.probleme && !c.probleme.resolu);
  const lignes = magasins.map((m) => {
    const siennes = commandes.filter((c) => c.magasinId === m.id);
    const remises = siennes.filter((c) => c.statut === "recuperee");
    return { m, enCours: siennes.filter(estOuverte).length, remises: remises.length, ventes: remises.reduce((s, c) => s + sommeCourses(c), 0), part: remises.reduce((s, c) => s + commission(sommeCourses(c)), 0) };
  });
  const total = (cle: "enCours" | "remises" | "ventes" | "part") => lignes.reduce((s, l) => s + l[cle], 0);

  return (
    <main className="bande min-h-[70vh] py-8 md:py-12">
      <h1 className="titre text-prune">Administration</h1>
      <NoteDemo className="mt-5 max-w-2xl">chiffres calculés sur les commandes d&apos;exemple et d&apos;essai de cet appareil. Dans la vraie version, cette page demandera un mot de passe.</NoteDemo>

      <section className="mt-10">
        <h2 className="sous-titre">Magasins et commissions</h2>
        <div className="mt-3 -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0" tabIndex={0} role="region" aria-label="Tableau des magasins, défile sur le côté">
          <table className="w-full min-w-[34rem] text-left tabular-nums">
            <thead className="border-b-2 border-texte/30 text-sm"><tr>{["Magasin", "En cours", "Remises", "Ventes", "Commission"].map((t, i) => <th key={t} scope="col" className={`py-2 ${i ? "pl-4 text-right" : ""}`}>{t}</th>)}</tr></thead>
            <tbody>
              {lignes.map((l) => <tr key={l.m.id} className="border-b border-texte/15"><th scope="row" className="py-3 font-semibold">{l.m.nom}</th><td className="pl-4 text-right">{l.enCours}</td><td className="pl-4 text-right">{l.remises}</td><td className="pl-4 text-right whitespace-nowrap">{fcfa(l.ventes)}</td><td className="pl-4 text-right whitespace-nowrap">{fcfa(l.part)}</td></tr>)}
            </tbody>
            <tfoot className="font-extrabold"><tr><th scope="row" className="py-3">Total</th><td className="pl-4 text-right">{total("enCours")}</td><td className="pl-4 text-right">{total("remises")}</td><td className="pl-4 text-right whitespace-nowrap">{fcfa(total("ventes"))}</td><td className="pl-4 text-right whitespace-nowrap">{fcfa(total("part"))}</td></tr></tfoot>
          </table>
        </div>
      </section>

      <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
        <section>
          <h2 className="sous-titre">Problèmes à régler ({problemes.length})</h2>
          {problemes.length ? (
            <ul className="mt-3 grid gap-3">
              {problemes.map((c) => (
                <li key={c.numero} className="rounded-xl bg-sable p-4">
                  <p className="font-bold">{c.numero}, {trouverMagasin(c.magasinId)?.nom}</p>
                  <p className="mt-1 break-words">{c.probleme!.texte}</p>
                  <p className="mt-1 text-sm text-texte/75">{c.nom}, signalé {nomJour(c.probleme!.le, maintenant)} à {heureDe(c.probleme!.le)}</p>
                  <button type="button" onClick={() => resoudre(c.numero)} className="bouton mt-3 bg-prune text-white">Marquer comme réglé</button>
                </li>
              ))}
            </ul>
          ) : <p className="mt-2">Aucun problème signalé.</p>}

          <h2 className="sous-titre mt-11">Demandes reçues ({demandes.length})</h2>
          {demandes.length ? (
            <ul className="mt-3 grid gap-3">
              {demandes.map((d) => (
                <li key={d.le} className="rounded-xl p-4 ring-1 ring-texte/20 ring-inset">
                  <p className="font-bold">{d.type === "partenaire" ? "Nouveau magasin" : "Message"}<span className="font-normal text-texte/75">, {nomJour(d.le, maintenant)} à {heureDe(d.le)}</span></p>
                  <dl className="mt-2">{d.champs.map(([t, v]) => <div key={t}><dt className="text-sm text-texte/75">{t}</dt><dd className="mb-1.5 break-words">{v}</dd></div>)}</dl>
                </li>
              ))}
            </ul>
          ) : <p className="mt-2">Les demandes de partenariat et les messages arrivent ici.</p>}
        </section>

        <section>
          <h2 className="sous-titre">Commandes ({commandes.length})</h2>
          <ul className="mt-2">
            {commandes.map((c) => (
              <li key={c.numero} className="flex items-center justify-between gap-3 border-b border-texte/15 py-3">
                <span className="leading-tight"><strong>{c.numero}</strong>, {trouverMagasin(c.magasinId)?.nom}<span className="mt-1 block text-sm text-texte/75">{c.nom}, {fcfa(sommeCourses(c))}{c.exemple ? ", exemple" : ""}</span></span>
                <EtiquetteStatut statut={c.statut} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
