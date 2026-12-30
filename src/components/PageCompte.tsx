"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ajouterProche, enregistrerCompte, telCameroun, telValide, useCompte, useMesCommandes } from "@/commandes";
import { telephone } from "@/format";
import { useMaintenant } from "@/memoire";
import { Attente, Champ, NoteDemo, PageVide, viserErreur } from "./Champs";
import { Logo } from "./Logo";
import { ListeCommandes } from "./PageSuivi";

export function PageConnexion() {
  const compte = useCompte();
  const maintenant = useMaintenant();
  const router = useRouter();
  const [nom, setNom] = useState("");
  const [tel, setTel] = useState("");
  const [verifie, setVerifie] = useState(false);
  if (!maintenant) return <Attente />;
  if (compte) return <PageVide titre={`Bonjour ${compte.nom}`}><p>Tu es déjà connecté sur cet appareil.</p><Link href="/compte" className="bouton mt-6 bg-prune text-white">Voir mon compte</Link></PageVide>;
  const erreurs = { nom: nom.trim().length < 2 ? "Écris ton nom." : undefined, tel: telValide(tel) ? undefined : "Écris un numéro complet, par exemple +33 ou +237 puis ton numéro." };
  const envoyer = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setVerifie(true);
    if (erreurs.nom || erreurs.tel) return viserErreur(e.currentTarget);
    enregistrerCompte({ nom: nom.trim(), tel: tel.trim(), proches: [] });
    router.replace("/compte");
  };
  return (
    <main className="bg-sable">
      <div className="bande grid min-h-[70vh] gap-8 py-10 md:grid-cols-2 md:gap-16 md:py-16">
        <div>
          <Logo className="mb-6 h-14 w-auto md:h-20" />
          <h1 className="titre text-prune">Connexion</h1>
          <p className="mt-3 max-w-md md:text-lg">Retrouve tes commandes et garde le numéro de tes proches. Tu peux aussi commander sans compte.</p>
        </div>
        <form onSubmit={envoyer} noValidate className="grid content-start gap-5 rounded-xl bg-white p-5 md:p-8">
          <Champ titre="Ton nom" autoComplete="name" value={nom} onChange={(e) => setNom(e.target.value)} erreur={verifie ? erreurs.nom : undefined} />
          <Champ titre="Ton numéro de téléphone" type="tel" inputMode="tel" autoComplete="tel" value={tel} onChange={(e) => setTel(e.target.value)} erreur={verifie ? erreurs.tel : undefined} />
          <button type="submit" className="bouton min-h-14 bg-fuchsia text-lg text-white hover:bg-prune">Continuer</button>
          <NoteDemo>pas de mot de passe ni de SMS. Ton nom et ton numéro restent sur cet appareil.</NoteDemo>
        </form>
      </div>
    </main>
  );
}

export function PageCompte() {
  const compte = useCompte();
  const commandes = useMesCommandes();
  const maintenant = useMaintenant();
  const [ajout, setAjout] = useState(false);
  const [nom, setNom] = useState("");
  const [tel, setTel] = useState("");
  const [verifie, setVerifie] = useState(false);
  if (!maintenant) return <Attente />;
  if (!compte) return <PageVide titre="Ton compte"><p>Connecte-toi pour voir tes commandes et tes proches.</p><Link href="/connexion" className="bouton mt-6 bg-prune text-white">Me connecter</Link></PageVide>;

  const erreurs = { nom: nom.trim().length < 2 ? "Écris son nom." : undefined, tel: telCameroun(tel) ? undefined : "Écris un numéro camerounais : 9 chiffres qui commencent par 6." };
  const ajouter = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setVerifie(true);
    if (erreurs.nom || erreurs.tel) return viserErreur(e.currentTarget);
    ajouterProche({ nom: nom.trim(), tel: telCameroun(tel)! });
    setNom(""); setTel(""); setVerifie(false); setAjout(false);
  };

  return (
    <main className="bande min-h-[70vh] py-9 md:py-14">
      <h1 className="titre text-prune">Bonjour {compte.nom}</h1>
      <p className="mt-2 flex flex-wrap items-center gap-x-5">{telephone(compte.tel)}
        <button type="button" onClick={() => enregistrerCompte(null)} className="min-h-11 font-semibold text-prune underline underline-offset-4">Me déconnecter</button>
      </p>
      <div className="mt-8 grid gap-11 md:grid-cols-[1.4fr_1fr] md:gap-16">
        <section>
          <h2 className="sous-titre">Tes commandes</h2>
          {commandes.length ? <ListeCommandes commandes={commandes} maintenant={maintenant} /> : (
            <><p className="mt-2">Tu n&apos;as pas encore commandé.</p><Link href="/#magasins" className="bouton mt-4 bg-prune text-white">Choisir un magasin</Link></>
          )}
        </section>
        <section>
          <h2 className="sous-titre">Tes proches</h2>
          <p className="mt-1">Ceux qui récupèrent les courses pour toi.</p>
          <ul className="mt-3">
            {compte.proches.map((p) => (
              <li key={p.tel} className="flex items-center justify-between gap-3 border-b border-texte/15 py-2.5">
                <span className="leading-tight"><strong>{p.nom}</strong><span className="mt-0.5 block text-sm text-texte/75">{telephone(p.tel)}</span></span>
                <button type="button" aria-label={`Retirer ${p.nom}`} onClick={() => enregistrerCompte({ ...compte, proches: compte.proches.filter((x) => x.tel !== p.tel) })} className="min-h-11 px-2 font-semibold text-prune underline underline-offset-4">Retirer</button>
              </li>
            ))}
          </ul>
          {ajout ? (
            <form onSubmit={ajouter} noValidate className="mt-5 grid gap-4 rounded-xl bg-sable p-4">
              <Champ titre="Son nom" autoComplete="off" value={nom} onChange={(e) => setNom(e.target.value)} erreur={verifie ? erreurs.nom : undefined} />
              <Champ titre="Son numéro au Cameroun" type="tel" inputMode="tel" autoComplete="off" value={tel} onChange={(e) => setTel(e.target.value)} erreur={verifie ? erreurs.tel : undefined} />
              <button type="submit" className="bouton bg-prune text-white">Ajouter</button>
            </form>
          ) : <button type="button" onClick={() => setAjout(true)} className="bouton mt-5 text-prune ring-2 ring-prune ring-inset">Ajouter un proche</button>}
        </section>
      </div>
    </main>
  );
}
