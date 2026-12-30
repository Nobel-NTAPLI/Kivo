"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { creerCommande, enregistrerRetrait, moyens, somme, telCameroun, useCompte, useRetrait, type Moyen, type Pays } from "@/commandes";
import { config } from "@/config";
import { telephone } from "@/format";
import { useMaintenant } from "@/memoire";
import { creneaux, texteCreneau } from "@/temps";
import { Attente, Champ, Choix, NoteDemo, PageVide, viserErreur } from "./Champs";
import { useEtat } from "./Etat";
import { Fenetre } from "./Fenetre";
import { Retour } from "./Icones";
import { Recapitulatif } from "./Recapitulatif";

/** Étape 2 : payer. Dans la démo, aucun argent ne bouge et aucun numéro de carte n'est demandé. */
export function PagePaiement() {
  const { relu, magasin: m, mode, lignes, total, vider } = useEtat();
  const compte = useCompte();
  const retrait = useRetrait();
  const maintenant = useMaintenant();
  const router = useRouter();
  const [paysChoisi, setPays] = useState<Pays | null>(null);
  const [mobile, setMobile] = useState<Exclude<Moyen, "carte">>("orange");
  const [telSaisi, setTel] = useState<string | null>(null);
  const [verifie, setVerifie] = useState(false);
  const [attente, setAttente] = useState(false);
  const [refus, setRefus] = useState(false);
  const [paye, setPaye] = useState(false);

  if (paye) return <PageVide titre="Paiement accepté"><p role="status">Ta commande part au magasin…</p></PageVide>;
  if (!relu || !maintenant) return <Attente />;
  if (!m) {
    return (
      <PageVide titre="Rien à payer">
        <p>Ton panier est vide.</p>
        <Link href="/#magasins" className="bouton mt-6 bg-prune text-white">Voir les magasins</Link>
      </PageVide>
    );
  }
  // L'heure choisie peut être passée si la page est restée ouverte, ou ne pas convenir à un autre magasin.
  if (!retrait || !creneaux(m, maintenant).some((j) => j.heures.includes(retrait.creneau))) {
    return (
      <PageVide titre="Choisis d'abord le retrait">
        <p>{retrait ? "L'heure choisie n'est plus possible. Prends un autre créneau." : "Dis qui récupère les courses, et quand."}</p>
        <Link href="/retrait" className="bouton mt-6 bg-prune text-white">Choisir le retrait</Link>
      </PageVide>
    );
  }

  const pays = paysChoisi ?? (mode === "proche" ? "france" : "cameroun");
  const france = pays === "france";
  const moyen: Moyen = france ? "carte" : mobile;
  const tel = telSaisi ?? telCameroun(compte?.tel ?? "") ?? (mode === "moi" ? retrait.tel : "");
  const telBon = telCameroun(tel);
  const aPayer = somme(total, pays, true);

  const payer = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setVerifie(true);
    setRefus(false);
    if (!france && !telBon) return viserErreur(e.currentTarget);
    setAttente(true);
  };
  const accepter = () => {
    const c = creerCommande({
      magasinId: m.id, pour: mode, nom: retrait.nom, tel: retrait.tel, creneau: retrait.creneau, pays, moyen,
      lignes: lignes.map(({ id, nom, format, prix, quantite }) => ({ id, nom, format, prix, quantite })),
    });
    setPaye(true);
    setAttente(false);
    vider();
    enregistrerRetrait(null);
    router.replace(`/suivi?n=${c.numero}`);
  };

  return (
    <main className="bg-sable">
      <form onSubmit={payer} noValidate className="bande grid gap-10 py-8 md:grid-cols-[1.4fr_1fr] md:gap-16 md:py-14">
        <div>
          <Link href="/retrait" className="-ml-1 inline-flex min-h-11 items-center gap-1.5 font-bold text-prune underline-offset-4 hover:underline"><Retour />Panier et retrait</Link>
          <h1 className="titre mt-1 text-prune">Paiement</h1>
          <p className="mt-3">Retrait par <strong>{retrait.nom}</strong>, {texteCreneau(retrait.creneau, maintenant)}.</p>

          <div className="mt-8 grid gap-8">
            <Choix<Pays> titre="D'où paies-tu ?" valeur={pays} choisir={(v) => { setPays(v); setRefus(false); }} className="sm:grid-cols-2" options={[
              { valeur: "cameroun", titre: "Du Cameroun", detail: "Orange Money ou MTN MoMo, sans frais" },
              { valeur: "france", titre: "De France", detail: `Carte bancaire, ${somme(0, "france", true)} de frais` },
            ]} />
            {france ? (
              <div>
                <h2 className="mb-2 font-semibold">Carte bancaire</h2>
                <p>Tu paieras sur la page sécurisée de notre prestataire. {config.nom} ne voit jamais ton numéro de carte.</p>
              </div>
            ) : (
              <>
                <Choix titre="Avec quel compte ?" valeur={mobile} choisir={(v) => { setMobile(v); setRefus(false); }} className="sm:grid-cols-2" options={[{ valeur: "orange", titre: moyens.orange.nom }, { valeur: "mtn", titre: moyens.mtn.nom }]} />
                <Champ titre={`Ton numéro ${moyens[mobile].nom}`} aide="Tu confirmes ensuite sur ton téléphone, avec ton code secret." type="tel" inputMode="tel" autoComplete="tel" value={tel} onChange={(e) => setTel(e.target.value)} erreur={verifie && !telBon ? "Écris un numéro camerounais : 9 chiffres qui commencent par 6." : undefined} className="max-w-sm" />
              </>
            )}
          </div>
        </div>

        <div className="md:sticky md:top-28 md:self-start">
          <Recapitulatif pays={pays} />
          {refus && <p role="alert" className="mt-5 rounded-lg bg-white px-4 py-3 font-semibold text-fuchsia">Le paiement n&apos;est pas passé. Rien n&apos;a été débité, tu peux réessayer ou changer de moyen de paiement.</p>}
          <button type="submit" className="bouton mt-6 min-h-14 w-full bg-fuchsia text-lg text-white hover:bg-prune">Payer {aPayer}</button>
          <NoteDemo className="mt-4">le paiement est simulé, aucun argent n&apos;est débité.</NoteDemo>
        </div>
      </form>

      <Fenetre ouverte={attente} fermer={() => setAttente(false)} titre="Confirmer le paiement" className="m-auto w-[calc(100%-2.5rem)] max-w-md rounded-2xl">
        <div className="p-6">
          <h2 className="sous-titre text-prune">{france ? "Page sécurisée du prestataire" : "Regarde ton téléphone"}</h2>
          <p className="mt-2">{france ? `Ici, tu taperas ta carte pour payer ${aPayer}.` : `${moyens[mobile].nom} t'envoie une demande de ${aPayer} au ${telephone(telBon ?? "")}. Confirme avec ton code secret.`}</p>
          <p className="mt-5 text-sm font-semibold">Démo : choisis ce qui se passe.</p>
          <div className="mt-2 grid gap-3">
            <button type="button" onClick={accepter} className="bouton bg-prune text-white">Le paiement passe</button>
            <button type="button" onClick={() => { setAttente(false); setRefus(true); }} className="bouton text-prune ring-2 ring-prune ring-inset">Le paiement est refusé</button>
          </div>
        </div>
      </Fenetre>
    </main>
  );
}
