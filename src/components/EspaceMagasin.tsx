"use client";

import { useState, type FormEvent } from "react";
import { ajouterPhoto, commission, estOuverte, marquerManquant, nombreArticles, passer, remettreAZero, sommeCourses, sommeManquants, useCommandes, type Commande } from "@/commandes";
import type { Magasin } from "@/donnees";
import { fcfa, format } from "@/format";
import { heureDe, jourDe, nomJour, texteCreneau } from "@/temps";
import { BoutonPhoto } from "./BoutonPhoto";
import { NoteDemo } from "./Champs";
import { EntreeMagasin } from "./EntreeMagasin";
import { EtiquetteStatut } from "./EtiquetteStatut";
import { Fenetre } from "./Fenetre";
import { useEtat } from "./Etat";
import { Logo } from "./Logo";

export const EspaceMagasin = () => <EntreeMagasin>{(m, maintenant) => <Commandes key={m.id} m={m} maintenant={maintenant} />}</EntreeMagasin>;

function Commandes({ m, maintenant }: { m: Magasin; maintenant: number }) {
  const { annoncer } = useEtat();
  const [reset, setReset] = useState(false);
  const toutes = useCommandes().filter((c) => c.magasinId === m.id);
  const parCreneau = (a: Commande, b: Commande) => a.creneau - b.creneau;
  const aPreparer = toutes.filter((c) => c.statut === "payee" || c.statut === "preparation").sort(parCreneau);
  const pretes = toutes.filter((c) => c.statut === "prete").sort(parCreneau);
  const jour = toutes.filter((c) => c.statut === "recuperee" && jourDe(c.dates.recuperee!) === jourDe(maintenant)).sort((a, b) => b.dates.recuperee! - a.dates.recuperee!);
  const ventes = jour.reduce((s, c) => s + sommeCourses(c), 0);
  const part = jour.reduce((s, c) => s + commission(sommeCourses(c)), 0);

  return (
    <main className="bg-sable">
      <div className="bande grid gap-9 py-7 md:grid-cols-[1fr_22rem] md:gap-12 md:py-12">
        <div className="md:col-start-1">
          <h1 className="titre text-prune">Vos commandes</h1>
        </div>

        <aside className="grid content-start gap-6 md:col-start-2 md:row-span-3 md:row-start-1">
          <VerifierCode m={m} commandes={toutes} maintenant={maintenant} />
          <section className="hidden md:block"><Ventes ventes={ventes} part={part} jour={jour} /></section>
        </aside>

        <section>
          <h2 className="sous-titre">À préparer ({aPreparer.length})</h2>
          {aPreparer.length ? (
            <ul className="mt-3 grid gap-4">{aPreparer.map((c) => <li key={c.numero}><Carte c={c} maintenant={maintenant} /></li>)}</ul>
          ) : <p className="mt-2">Tout est préparé. Les nouvelles commandes arrivent ici.</p>}
        </section>

        <section>
          <h2 className="sous-titre">Prêtes, à remettre ({pretes.length})</h2>
          {pretes.length ? (
            <ul className="mt-3 grid gap-3">
              {pretes.map((c) => (
                <li key={c.numero} className="rounded-xl bg-white p-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="leading-snug"><strong className="text-lg">{c.nom}</strong><br />{nombreArticles(c)} articles, {texteCreneau(c.creneau, maintenant)}</p>
                    <span className="text-sm text-texte/75">{c.numero}</span>
                  </div>
                  <div className="mt-2 flex items-center gap-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {c.photo && <img src={c.photo} alt={`Panier de ${c.nom}`} className="size-16 rounded-lg object-cover" />}
                    <BoutonPhoto texte={c.photo ? "Changer la photo du panier" : "Ajouter une photo du panier"} nom={c.nom} garder={(p) => ajouterPhoto(c.numero, p)} className="underline underline-offset-4" />
                  </div>
                </li>
              ))}
            </ul>
          ) : <p className="mt-2">Aucune commande en attente de retrait.</p>}
        </section>

        <section className="md:hidden"><Ventes ventes={ventes} part={part} jour={jour} /></section>

        <div className="md:col-span-2">
          <NoteDemo>
            les commandes au nom d&apos;Aline M., Serge T., Mireille K. et Paul E. sont des exemples. Passez une commande côté client, elle arrive ici aussitôt.
            {reset ? (
              <span className="mt-2 flex flex-wrap items-center gap-x-5">Effacer aussi vos commandes d&apos;essai et vos prix ?
                <button type="button" onClick={() => { remettreAZero(); setReset(false); annoncer("La démo repart de zéro"); }} className="min-h-11 font-bold text-prune underline underline-offset-4">Oui, tout effacer</button>
                <button type="button" onClick={() => setReset(false)} className="min-h-11 font-bold text-prune underline underline-offset-4">Non</button>
              </span>
            ) : <button type="button" onClick={() => setReset(true)} className="block min-h-11 font-bold text-prune underline underline-offset-4">Remettre la démo à zéro</button>}
          </NoteDemo>
        </div>
      </div>
    </main>
  );
}

/** Une commande à préparer : confirmer, cocher ce qui manque, puis « Prête ». */
function Carte({ c, maintenant }: { c: Commande; maintenant: number }) {
  const { annoncer } = useEtat();
  const nouvelle = c.statut === "payee";
  const manque = sommeManquants(c);
  const vide = !c.lignes.some((l) => !l.manquant);
  return (
    <article className="rounded-xl bg-white p-4 md:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="leading-snug">
          <h3 className="text-lg font-bold">{c.nom}</h3>
          <p>Retrait {texteCreneau(c.creneau, maintenant)}</p>
          <p className="text-sm text-texte/75">{c.numero}, payée {nomJour(c.dates.payee!, maintenant)} à {heureDe(c.dates.payee!)}</p>
        </div>
        <EtiquetteStatut statut={c.statut} />
      </div>
      <ul className="mt-3 border-t border-texte/10">
        {c.lignes.map((l) => (
          <li key={l.id} className="flex min-h-12 items-center justify-between gap-3 border-b border-texte/10">
            <span className={`leading-tight ${l.manquant ? "line-through opacity-75" : ""}`}><strong className="tabular-nums">{l.quantite} ×</strong> {l.nom} <span className="text-sm text-texte/75">{format(l.format)}</span></span>
            {!nouvelle && <button type="button" aria-pressed={!!l.manquant} aria-label={`${l.nom} : il en manque`} onClick={() => marquerManquant(c.numero, l.id)} className={`min-h-11 shrink-0 rounded-lg px-3 text-sm font-semibold ${l.manquant ? "bg-fuchsia text-white" : "text-prune underline underline-offset-4"}`}>{l.manquant ? "Manquant" : "Il en manque"}</button>}
          </li>
        ))}
      </ul>
      {manque > 0 && <p className="mt-3 text-sm font-semibold text-fuchsia">{fcfa(manque)} seront remboursés au client.</p>}
      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="text-lg font-extrabold tabular-nums">{fcfa(sommeCourses(c))}</p>
        {nouvelle ? (
          <button type="button" onClick={() => passer(c.numero, "preparation")} className="bouton bg-prune text-white hover:bg-nuit">Préparer</button>
        ) : vide ? (
          <button type="button" onClick={() => { passer(c.numero, "annulee"); annoncer("Commande annulée et remboursée"); }} className="bouton bg-prune text-white">Annuler et rembourser</button>
        ) : (
          <button type="button" onClick={() => { passer(c.numero, "prete"); annoncer(`${c.nom} a reçu son code`); }} className="bouton bg-safran px-8 text-texte hover:bg-[#FFC248]">Prête</button>
        )}
      </div>
    </article>
  );
}

/** Le client donne son code, le magasin le tape et voit quoi remettre, et à qui. */
function VerifierCode({ m, commandes, maintenant }: { m: Magasin; commandes: Commande[]; maintenant: number }) {
  const { annoncer } = useEtat();
  const [code, setCode] = useState("");
  const [erreur, setErreur] = useState("");
  const [trouvee, setTrouvee] = useState<string | null>(null);
  const c = commandes.find((x) => x.numero === trouvee && x.statut === "prete");
  const essai = commandes.find((x) => x.exemple && x.statut === "prete");

  const verifier = (e: FormEvent) => {
    e.preventDefault();
    const x = commandes.find((y) => y.code === code);
    if (code.length < 4) setErreur("Le code a 4 chiffres.");
    else if (!x || x.statut === "annulee") setErreur(`Aucune commande de ${m.nom} n'a ce code.`);
    else if (x.statut === "recuperee") setErreur(`Ce code a déjà servi, ${nomJour(x.dates.recuperee!, maintenant)} à ${heureDe(x.dates.recuperee!)}.`);
    else if (estOuverte(x) && x.statut !== "prete") setErreur("Cette commande n'est pas encore prête.");
    else {
      setErreur("");
      setTrouvee(x.numero);
    }
  };
  const fermer = () => setTrouvee(null);

  return (
    <section className="rounded-xl bg-safran p-5">
      <form onSubmit={verifier} noValidate>
        <label htmlFor="code" className="sous-titre block text-prune">Un client est là ?</label>
        <p id="code-aide" className="mt-1">Tapez le code qu&apos;il vous donne.</p>
        <div className="mt-3 flex gap-2.5">
          <input id="code" inputMode="numeric" autoComplete="off" maxLength={4} value={code} onChange={(e) => { setCode(e.target.value.replace(/\D/g, "")); setErreur(""); }} aria-invalid={!!erreur} aria-describedby={erreur ? "code-erreur" : "code-aide"} className="champ min-h-14 min-w-0 flex-1 text-center text-3xl font-black tracking-[0.25em] tabular-nums" />
          <button type="submit" className="bouton min-h-14 bg-prune text-white hover:bg-nuit">Vérifier</button>
        </div>
        {erreur && <p id="code-erreur" role="alert" className="mt-3 rounded-lg bg-white px-3 py-2 font-semibold text-fuchsia">{erreur}</p>}
        {essai && <p className="mt-3 text-sm"><strong>Démo :</strong> essayez {essai.code}, le code de {essai.nom}</p>}
      </form>

      <Fenetre ouverte={!!c} fermer={fermer} titre="Remettre la commande" className="m-auto max-h-[92dvh] w-[calc(100%-2.5rem)] max-w-md overflow-y-auto rounded-2xl">
        {c && (
          <div className="p-6">
            <p className="font-semibold text-fuchsia">Code bon, commande {c.numero}</p>
            <h2 className="mt-1 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-prune">Remettre à {c.nom}</h2>
            <p className="mt-1">Vérifiez le nom de la personne.</p>
            <ul className="mt-4 border-t border-texte/10">
              {c.lignes.filter((l) => !l.manquant).map((l) => <li key={l.id} className="border-b border-texte/10 py-2"><strong className="tabular-nums">{l.quantite} ×</strong> {l.nom} <span className="text-sm text-texte/75">{format(l.format)}</span></li>)}
            </ul>
            <p className="mt-3 font-semibold">Déjà payé : rien à encaisser.</p>
            <div className="mt-5 grid gap-3">
              <button type="button" onClick={() => { passer(c.numero, "recuperee"); setCode(""); fermer(); annoncer(`Commande remise à ${c.nom}`); }} className="bouton min-h-14 bg-fuchsia text-lg text-white hover:bg-prune">C&apos;est remis</button>
              <button type="button" onClick={fermer} className="bouton text-prune ring-2 ring-prune ring-inset">Pas maintenant</button>
            </div>
          </div>
        )}
      </Fenetre>
    </section>
  );
}

function Ventes({ ventes, part, jour }: { ventes: number; part: number; jour: Commande[] }) {
  return (
    <div className="dentele bg-white px-5 pt-5">
      <Logo className="mb-4 h-8 w-auto" />
      <h2 className="text-lg font-bold">Ventes du jour</h2>
      <dl className="mt-3 border-t-2 border-dashed border-texte/30 pt-3 tabular-nums">
        <div className="flex justify-between gap-3 py-0.5"><dt>{jour.length} commande{jour.length > 1 ? "s" : ""} remise{jour.length > 1 ? "s" : ""}</dt><dd>{fcfa(ventes)}</dd></div>
        <div className="flex justify-between gap-3 py-0.5"><dt>Commission KIVO</dt><dd>{part ? "− " : ""}{fcfa(part)}</dd></div>
        <div className="mt-3 border-t-2 border-dashed border-texte/30 pt-3"><dt className="font-bold">Vous recevez</dt><dd className="mt-1 text-[2rem] leading-none font-extrabold tracking-[-0.025em] whitespace-nowrap">{fcfa(ventes - part)}</dd></div>
      </dl>
      {jour.length > 0 && <ul className="mt-4 text-sm">{jour.slice(0, 5).map((c) => <li key={c.numero} className="flex justify-between gap-3 py-0.5"><span>{heureDe(c.dates.recuperee!)}, {c.nom}</span><span className="tabular-nums">{fcfa(sommeCourses(c))}</span></li>)}</ul>}
    </div>
  );
}
