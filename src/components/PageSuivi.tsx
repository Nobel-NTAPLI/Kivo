"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { gerer, moyens, passer, signaler, somme, sommeCourses, sommeManquants, useMesCommandes, type Commande, type Statut } from "@/commandes";
import { config } from "@/config";
import { trouverMagasin } from "@/donnees";
import { horaires } from "@/format";
import { useMaintenant } from "@/memoire";
import { heureDe, nomJour, texteCreneau } from "@/temps";
import { Attente, Champ, PageVide } from "./Champs";
import { Coche } from "./Icones";
import { Logo } from "./Logo";
import { EtiquetteStatut } from "./EtiquetteStatut";

const etapes: { statut: Statut; titre: string; detail: string }[] = [
  { statut: "payee", titre: "Payée", detail: "Le magasin vérifie que tout est disponible." },
  { statut: "preparation", titre: "En préparation", detail: "Le magasin prépare tes courses." },
  { statut: "prete", titre: "Prête", detail: "Tu peux passer la récupérer avec le code." },
  { statut: "recuperee", titre: "Récupérée", detail: "Les courses ont été remises." },
];

/** Suivi d'une commande : où elle en est, puis le code de retrait quand elle est prête. */
export function PageSuivi() {
  const numero = useSearchParams().get("n");
  const commandes = useMesCommandes();
  const maintenant = useMaintenant();
  if (!maintenant) return <Attente />;
  const c = numero ? commandes.find((x) => x.numero === numero) : commandes[0];
  if (!c) {
    return (
      <PageVide titre={numero ? "Commande introuvable" : "Pas encore de commande"}>
        <p>{numero ? `La commande ${numero} n'est pas sur cet appareil. Ouvre-la sur le téléphone qui a servi à commander.` : "Quand tu auras payé, tu suivras ta commande ici et tu y trouveras ton code."}</p>
        <Link href="/#magasins" className="bouton mt-6 bg-prune text-white">Voir les magasins</Link>
      </PageVide>
    );
  }
  return <Suivi key={c.numero} c={c} maintenant={maintenant} autres={commandes.filter((x) => x !== c)} />;
}

function Suivi({ c, maintenant, autres }: { c: Commande; maintenant: number; autres: Commande[] }) {
  const [annuler, setAnnuler] = useState(false);
  const m = trouverMagasin(c.magasinId)!;
  const proche = c.pour === "proche";
  const rang = etapes.findIndex((e) => e.statut === c.statut);
  const manquants = sommeManquants(c);
  const texteCode = `Bonjour ${c.nom}, tes courses sont prêtes chez ${m.nom} (${m.quartier}, ${config.ville}). Ton code de retrait : ${c.code}. Retrait ${texteCreneau(c.creneau, maintenant)}. Commande ${c.numero}.`;

  const titres: Record<Statut, string> = {
    payee: "Merci, c'est payé",
    preparation: "On prépare tes courses",
    prete: proche ? `${c.nom} peut y aller` : "Tes courses sont prêtes",
    recuperee: "C'est récupéré",
    annulee: "Commande annulée",
  };

  return (
    <main>
      <section className="bg-safran">
        <div className="bande grid gap-7 py-9 md:grid-cols-[1.2fr_1fr] md:items-center md:py-14">
          <div>
            <p className="font-semibold">Commande {c.numero}</p>
            <h1 className="titre mt-2 text-prune" aria-live="polite">{titres[c.statut]}</h1>
            <p className="mt-3 max-w-md md:text-lg">
              {c.statut === "annulee"
                ? `Tu seras remboursé de ${somme(sommeCourses(c) + manquants, c.pays, true)} sur ${moyens[c.moyen].nom}.`
                : c.statut === "recuperee"
                  ? `Remise ${proche ? `à ${c.nom} ` : ""}${nomJour(c.dates.recuperee!, maintenant)} à ${heureDe(c.dates.recuperee!)}, chez ${m.nom}.`
                  : <>Retrait {texteCreneau(c.creneau, maintenant)}, chez <strong>{m.nom}</strong>, {m.quartier}.</>}
            </p>
          </div>
          {c.statut === "prete" ? (
            <div className="rounded-xl bg-white shadow-[0_10px_30px_#2e073040] md:-rotate-2">
              <div className="flex items-center justify-between gap-4 px-5 pt-4 pb-3">
                <p className="leading-tight">Au nom de<br /><strong>{c.nom}</strong></p>
                <Logo className="h-9 w-auto shrink-0" />
              </div>
              <div className="border-t-2 border-dashed border-texte/30 px-5 pt-3 pb-5">
                <p>Code de retrait</p>
                <p className="text-[4.5rem] leading-none font-black tracking-wider text-fuchsia tabular-nums">{c.code}</p>
                <p className="mt-2 text-sm">Il ne sert qu&apos;une fois. Ne le donne qu&apos;au magasin{proche ? ` ou à ${c.nom}` : ""}.</p>
              </div>
            </div>
          ) : (c.statut === "payee" || c.statut === "preparation") && (
            <p className="rounded-xl bg-white px-5 py-4 leading-snug"><strong>Ton code arrive bientôt.</strong><br />Il s&apos;affichera ici quand la commande sera prête.</p>
          )}
        </div>
      </section>

      <div className="bande grid gap-10 py-10 md:grid-cols-[1.2fr_1fr] md:gap-16 md:py-14">
        <div>
          {c.statut === "prete" && proche && (
            <a href={`https://wa.me/237${c.tel}?text=${encodeURIComponent(texteCode)}`} target="_blank" rel="noopener noreferrer" className="bouton mb-9 min-h-14 w-full bg-fuchsia text-lg text-white hover:bg-prune sm:w-auto">Envoyer le code sur WhatsApp</a>
          )}
          {c.photo && (
            <figure className="mb-9">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.photo} alt="Ton panier préparé, photographié par le magasin" className="w-full max-w-md rounded-xl" />
              <figcaption className="mt-2 text-sm text-texte/75">Ton panier, photographié par {m.nom}.</figcaption>
            </figure>
          )}

          {c.statut !== "annulee" && (
            <ol aria-label="Étapes de la commande">
              {etapes.map((e, i) => {
                const fait = i <= rang;
                return (
                  <li key={e.statut} aria-current={i === rang ? "step" : undefined} className="relative grid grid-cols-[2.25rem_1fr] gap-4 pb-7 last:pb-0">
                    {i < etapes.length - 1 && <span aria-hidden="true" className={`absolute top-9 bottom-0 left-[1.0625rem] w-0.5 ${i < rang ? "bg-prune" : "bg-texte/20"}`} />}
                    <span aria-hidden="true" className={`grid size-9 place-items-center rounded-full font-bold ${fait ? "bg-prune text-white" : "text-texte/75 ring-2 ring-texte/20 ring-inset"}`}>{fait ? <Coche /> : i + 1}</span>
                    <div className="pt-1">
                      <p className={`text-lg leading-tight ${fait ? "font-bold" : "text-texte/75"}`}>{e.titre}{c.dates[e.statut] && <span className="font-normal text-texte/75">, {heureDe(c.dates[e.statut]!)}</span>}</p>
                      {i === rang && <p className="mt-1">{e.statut === "prete" && proche ? `${c.nom} peut passer avec le code.` : e.detail}</p>}
                    </div>
                  </li>
                );
              })}
            </ol>
          )}

          {(c.statut === "payee" || c.statut === "preparation" || c.statut === "prete") && (
            <p className="mt-9 rounded-lg border-2 border-dashed border-texte/25 px-4 py-3 text-sm leading-snug">
              <strong>Démo :</strong> pour faire avancer cette commande, joue le rôle du magasin dans l&apos;<Link href="/espace-magasin" onClick={() => gerer(m.id)} className="font-bold text-prune underline underline-offset-2">espace magasin</Link>.
            </p>
          )}
          {c.statut === "payee" && (annuler ? (
            <div className="mt-6">
              <p className="font-semibold">Annuler et être remboursé ?</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <button type="button" onClick={() => passer(c.numero, "annulee")} className="bouton bg-prune text-white">Oui, annuler</button>
                <button type="button" onClick={() => setAnnuler(false)} className="bouton text-prune ring-2 ring-prune ring-inset">Garder ma commande</button>
              </div>
            </div>
          ) : <button type="button" onClick={() => setAnnuler(true)} className="mt-4 min-h-11 font-semibold text-prune underline underline-offset-4">Annuler la commande</button>)}
          {c.statut !== "payee" && c.statut !== "annulee" && <Probleme c={c} />}
        </div>

        <div>
          <section aria-label="Reçu" className="dentele bg-sable px-5 pt-5">
            <Logo className="mb-4 h-8 w-auto" />
            <h2 className="text-lg font-bold">Ton reçu</h2>
            <dl className="mt-3 border-t-2 border-dashed border-texte/30 pt-3 tabular-nums">
              {c.lignes.map((l) => (
                <div key={l.id} className="flex justify-between gap-3 py-0.5">
                  <dt className={l.manquant ? "line-through" : ""}>{l.quantite} × {l.nom}</dt><dd className="shrink-0">{l.manquant ? "Manquant" : somme(l.prix * l.quantite, c.pays)}</dd>
                </div>
              ))}
              {c.pays === "france" && <div className="flex justify-between gap-3 py-0.5"><dt>Frais {config.nom}</dt><dd>{somme(0, "france", true)}</dd></div>}
              <div className="mt-3 flex justify-between gap-3 border-t-2 border-dashed border-texte/30 pt-3 font-bold"><dt>Payé avec {moyens[c.moyen].nom}</dt><dd className="shrink-0">{somme(sommeCourses(c) + manquants, c.pays, true)}</dd></div>
              {manquants > 0 && c.statut !== "annulee" && <div className="mt-1 flex justify-between gap-3 font-bold text-fuchsia"><dt>Remboursé</dt><dd className="shrink-0">{somme(manquants, c.pays)}</dd></div>}
            </dl>
          </section>
          <h2 className="sous-titre mt-9">{m.nom}</h2>
          <p className="mt-1">{m.quartier}, {config.ville}<br />Ouvert de {horaires(m)}</p>
          {autres.length > 0 && (
            <>
              <h2 className="sous-titre mt-9">Tes autres commandes</h2>
              <ListeCommandes commandes={autres.slice(0, 4)} maintenant={maintenant} />
            </>
          )}
        </div>
      </div>
    </main>
  );
}

export function ListeCommandes({ commandes, maintenant }: { commandes: Commande[]; maintenant: number }) {
  return (
    <ul className="mt-3 grid gap-2.5">
      {commandes.map((c) => (
        <li key={c.numero}>
          <Link href={`/suivi?n=${c.numero}`} className="flex min-h-16 items-center justify-between gap-3 rounded-xl px-4 py-3 ring-1 ring-texte/20 ring-inset hover:bg-sable">
            <span className="leading-tight"><strong>{trouverMagasin(c.magasinId)?.nom}</strong><span className="mt-1 block text-sm text-texte/75">{c.numero}, {nomJour(c.dates.payee!, maintenant)}, {somme(sommeCourses(c), c.pays, true)}</span></span>
            <EtiquetteStatut statut={c.statut} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Litige : visible dans l'administration. */
function Probleme({ c }: { c: Commande }) {
  const [ouvert, setOuvert] = useState(false);
  const [texte, setTexte] = useState("");
  const [verifie, setVerifie] = useState(false);
  if (c.probleme) return <p className="mt-6 rounded-lg bg-sable px-4 py-3"><strong>{c.probleme.resolu ? "Problème réglé" : "Problème signalé"} :</strong> {c.probleme.texte}</p>;
  if (!ouvert) return <button type="button" onClick={() => setOuvert(true)} className="mt-4 min-h-11 font-semibold text-prune underline underline-offset-4">Signaler un problème</button>;
  return (
    <form noValidate className="mt-6 max-w-md" onSubmit={(e) => { e.preventDefault(); setVerifie(true); if (texte.trim().length > 4) signaler(c.numero, texte.trim()); }}>
      <Champ long titre="Que s'est-il passé ?" value={texte} onChange={(e) => setTexte(e.target.value)} maxLength={500} erreur={verifie && texte.trim().length < 5 ? "Décris le problème en quelques mots." : undefined} />
      <button type="submit" className="bouton mt-4 bg-prune text-white">Envoyer</button>
    </form>
  );
}
