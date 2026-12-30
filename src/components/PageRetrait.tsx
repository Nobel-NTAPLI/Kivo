"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ajouterProche, enregistrerRetrait, telCameroun, useCompte, useRetrait } from "@/commandes";
import { duree, format, horaires, telephone } from "@/format";
import { useMaintenant } from "@/memoire";
import { creneaux, heureDe, nomJour } from "@/temps";
import { Attente, Champ, PageVide, viserErreur } from "./Champs";
import { ChoixMode } from "./ChoixMode";
import { useEtat } from "./Etat";
import { Retour } from "./Icones";
import { Photo } from "./Photo";
import { Quantite } from "./Quantite";
import { Recapitulatif } from "./Recapitulatif";

/** Étape 1 de la commande : vérifier le panier, dire qui récupère et quand. */
export function PageRetrait() {
  const { relu, magasin: m, mode, lignes, retires, changer } = useEtat();
  const compte = useCompte();
  const garde = useRetrait();
  const maintenant = useMaintenant();
  const router = useRouter();
  // Vide tant que rien n'est tapé : on propose alors le compte ou la dernière saisie.
  const [saisie, setSaisie] = useState<{ mode: string; nom?: string; tel?: string }>({ mode });
  const [jourChoisi, setJour] = useState<number | null>(null);
  const [heure, setHeure] = useState<number | null>(null);
  const [retenir, setRetenir] = useState(false);
  const [verifie, setVerifie] = useState(false);

  if (!relu || !maintenant) return <Attente />;
  if (!m) {
    return (
      <PageVide titre="Ton panier est vide">
        <p>{retires.length ? "Les produits que tu avais choisis ne sont plus disponibles." : "Choisis un magasin et ajoute tes produits, tu diras ensuite qui les récupère."}</p>
        <Link href="/#magasins" className="bouton mt-6 bg-prune text-white">Voir les magasins</Link>
      </PageVide>
    );
  }

  const proche = mode === "proche";
  const propre = saisie.mode === mode ? saisie : { mode };
  const nom = propre.nom ?? (proche ? "" : compte?.nom ?? garde?.nom ?? "");
  const tel = propre.tel ?? (proche ? "" : telCameroun(compte?.tel ?? "") ?? garde?.tel ?? "");
  const jours = creneaux(m, maintenant);
  const choisi = heure ?? garde?.creneau ?? null;
  const creneau = jours.some((j) => j.heures.includes(choisi!)) ? choisi : null;
  const jour = jours.find((j) => j.jour === jourChoisi) ?? jours.find((j) => j.heures.includes(creneau!)) ?? jours[0];

  const erreurs = {
    nom: nom.trim().length < 2 ? (proche ? "Écris le nom de ton proche." : "Écris ton nom.") : undefined,
    tel: telCameroun(tel) ? undefined : "Écris un numéro camerounais : 9 chiffres qui commencent par 6.",
    creneau: creneau ? undefined : "Choisis une heure de retrait.",
  };

  const continuer = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setVerifie(true);
    if (erreurs.nom || erreurs.tel || !creneau) return viserErreur(e.currentTarget);
    const personne = { nom: nom.trim(), tel: telCameroun(tel)! };
    if (proche && retenir) ajouterProche(personne);
    enregistrerRetrait({ ...personne, creneau });
    router.push("/paiement");
  };

  return (
    <main className="bg-sable">
      <form onSubmit={continuer} noValidate className="bande grid gap-10 py-8 md:grid-cols-[1.4fr_1fr] md:gap-16 md:py-14">
        <div>
          <Link href={`/magasin/${m.id}`} className="-ml-1 inline-flex min-h-11 items-center gap-1.5 font-bold text-prune underline-offset-4 hover:underline"><Retour />Continuer mes courses</Link>
          <h1 className="titre mt-1 text-prune">Panier et retrait</h1>

          {retires.length > 0 && <p role="status" className="mt-5 rounded-lg bg-white px-4 py-3 font-semibold">{retires.map((p) => p.nom).join(", ")} : plus disponible, retiré de ta commande.</p>}
          <ul className="mt-6 rounded-xl bg-white px-3 sm:px-4">
            {lignes.map((l) => (
              <li key={l.id} className="grid grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-texte/10 py-3 last:border-0">
                <Photo nom={l.id} src={l.photo} alt="" largeur={800} hauteur={800} sizes="3.5rem" className="size-12 rounded-lg min-[360px]:size-14" />
                <p className="leading-tight font-semibold">{l.nom}<span className="mt-0.5 block text-sm font-normal text-texte/75">{format(l.format)}</span></p>
                <Quantite nom={l.nom} quantite={l.quantite} changer={(d) => changer(m, l.id, d)} className="w-28 min-[360px]:w-32" />
              </li>
            ))}
          </ul>

          <h2 className="sous-titre mt-10">Qui récupère ?</h2>
          <ChoixMode className="mt-3" />
          {proche && !!compte?.proches.length && (
            <div className="mt-4 flex flex-wrap gap-2">
              {compte.proches.map((p) => (
                <button key={p.tel} type="button" aria-pressed={tel === p.tel} onClick={() => setSaisie({ mode, ...p })} className={`min-h-11 rounded-lg px-4 font-semibold ${tel === p.tel ? "bg-prune text-white" : "bg-white ring-1 ring-texte/25"}`}>{p.nom}</button>
              ))}
            </div>
          )}
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Champ titre={proche ? "Nom de ton proche" : "Ton nom"} aide="Le magasin le vérifie au retrait." autoComplete={proche ? "off" : "name"} value={nom} onChange={(e) => setSaisie({ ...propre, nom: e.target.value })} erreur={verifie ? erreurs.nom : undefined} />
            <Champ titre={proche ? "Son numéro au Cameroun" : "Ton numéro au Cameroun"} aide="Exemple : 6XX XX XX XX" type="tel" inputMode="tel" autoComplete={proche ? "off" : "tel"} value={tel} onChange={(e) => setSaisie({ ...propre, tel: e.target.value })} erreur={verifie ? erreurs.tel : undefined} />
          </div>
          {proche && compte && !compte.proches.some((p) => p.tel === telCameroun(tel)) && (
            <label className="mt-4 flex min-h-11 cursor-pointer items-center gap-3"><input type="checkbox" checked={retenir} onChange={(e) => setRetenir(e.target.checked)} className="size-5 accent-prune" />Garder ce proche dans mon compte</label>
          )}

          <h2 className="sous-titre mt-10">Quand ?</h2>
          <p className="mt-1">{m.nom} prépare en {duree(m.preparation)}, ouvert de {horaires(m)}. Heures de Yaoundé.</p>
          <div role="group" aria-label="Jour de retrait" className="mt-4 flex flex-wrap gap-2">
            {jours.map((j) => (
              <button key={j.jour} type="button" aria-pressed={j === jour} onClick={() => setJour(j.jour)} className={`min-h-11 rounded-lg px-4 font-semibold first-letter:uppercase ${j === jour ? "bg-prune text-white" : "bg-white ring-1 ring-texte/25"}`}>{nomJour(j.jour, maintenant)}</button>
            ))}
          </div>
          <fieldset className="mt-4">
            <legend className="sr-only">Heure de retrait</legend>
            <div className="grid grid-cols-2 gap-2 min-[360px]:grid-cols-3 sm:grid-cols-4">
              {jour.heures.map((h) => (
                <label key={h} className="grid min-h-12 cursor-pointer place-items-center rounded-lg bg-white px-1 text-center font-semibold whitespace-nowrap tabular-nums ring-1 ring-texte/25 ring-inset has-checked:bg-prune has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-fuchsia">
                  <input type="radio" name="creneau" checked={creneau === h} onChange={() => setHeure(h)} aria-invalid={verifie && !creneau} className="sr-only" />
                  {heureDe(h)} – {heureDe(h + 3_600_000)}
                </label>
              ))}
            </div>
            {verifie && erreurs.creneau && <p role="alert" className="mt-2 text-sm font-semibold text-fuchsia">{erreurs.creneau}</p>}
          </fieldset>
        </div>

        <div className="md:sticky md:top-28 md:self-start">
          <Recapitulatif pays={proche ? "france" : "cameroun"} />
          <button type="submit" className="bouton mt-6 min-h-14 w-full bg-fuchsia text-lg text-white hover:bg-prune">Choisir le paiement</button>
          {proche && <p className="mt-3 text-sm">Si tu paies depuis le Cameroun, il n&apos;y a pas de frais : tu le choisis à l&apos;étape suivante.</p>}
          {tel && telCameroun(tel) && nom.trim() && <p className="mt-3 text-sm text-texte/75">Retrait par {nom.trim()}, {telephone(telCameroun(tel)!)}</p>}
        </div>
      </form>
    </main>
  );
}
