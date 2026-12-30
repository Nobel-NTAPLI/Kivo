"use client";

import Link from "next/link";
import { config } from "@/config";
import { enEuros, euros, fcfa } from "@/format";
import { useEtat } from "./Etat";
import { Fenetre } from "./Fenetre";
import { Croix } from "./Icones";
import { Photo } from "./Photo";
import { Quantite } from "./Quantite";

/** Le panier, ouvert par-dessus la page : en bas sur téléphone, à droite sur ordinateur. */
export function PanierOuvert() {
  const { mode, magasin, lignes, total, panierOuvert, setPanierOuvert, changer, bientot } = useEtat();
  const fermer = () => setPanierOuvert(false);
  const proche = mode === "proche";

  return (
    <Fenetre ouverte={panierOuvert} fermer={fermer} titre="Ton panier" className="mt-auto max-h-[92dvh] w-full max-w-none rounded-t-2xl md:my-0 md:mr-0 md:ml-auto md:h-dvh md:max-h-none md:w-[28rem] md:rounded-none">
      <div className="flex max-h-[inherit] flex-col md:h-full">
        <div className="flex items-start justify-between gap-3 px-5 pt-5 pb-4">
          <div>
            <h2 className="text-3xl leading-none font-black tracking-[-0.04em] text-prune">Ton panier</h2>
            {magasin && <p className="mt-2">Retrait chez <strong>{magasin.nom}</strong>, {magasin.quartier}</p>}
          </div>
          <button type="button" onClick={fermer} aria-label="Fermer le panier" className="-mt-2 -mr-2 grid size-12 shrink-0 place-items-center rounded-lg hover:bg-sable"><Croix /></button>
        </div>

        {magasin ? (
          <>
            <ul className="min-h-0 flex-1 overflow-y-auto border-t border-texte/10 px-5">
              {lignes.map((l) => (
                <li key={l.id} className="grid grid-cols-[3.5rem_1fr_auto] items-center gap-3 border-b border-texte/10 py-3">
                  <Photo nom={l.id} alt="" largeur={800} hauteur={800} sizes="3.5rem" className="size-14 rounded-lg" />
                  <div className="leading-tight">
                    <p className="font-bold">{l.nom}</p>
                    <p className="mt-1 tabular-nums">{fcfa(l.prix * l.quantite)}</p>
                  </div>
                  <Quantite nom={l.nom} quantite={l.quantite} changer={(d) => changer(magasin, l.id, d)} className="w-32" />
                </li>
              ))}
            </ul>
            <div className="bg-sable px-5 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
              <dl className="tabular-nums">
                {proche && (
                  <>
                    <div className="flex justify-between"><dt>Tes courses</dt><dd>{euros(enEuros(total))}</dd></div>
                    <div className="flex justify-between"><dt>Frais {config.nom} depuis la France</dt><dd>{euros(config.fraisFranceEuros)}</dd></div>
                  </>
                )}
                <div className={`flex items-end justify-between ${proche ? "mt-3 border-t-2 border-dashed border-texte/30 pt-3" : ""}`}>
                  <dt className="font-bold">Tu paies</dt>
                  <dd className="text-4xl leading-none font-black tracking-[-0.04em]">{proche ? euros(enEuros(total) + config.fraisFranceEuros) : fcfa(total)}</dd>
                </div>
              </dl>
              <button type="button" onClick={() => { fermer(); bientot("Paiement"); }} className="bouton mt-4 min-h-14 w-full bg-fuchsia text-lg text-white hover:bg-prune">Commander</button>
            </div>
          </>
        ) : (
          <div className="px-5 pt-2 pb-8">
            <p className="text-lg">Il est vide pour l&apos;instant. Choisis un magasin pour le remplir.</p>
            <Link href="/#magasins" onClick={fermer} className="bouton mt-5 w-full bg-prune text-white">Voir les magasins</Link>
          </div>
        )}
      </div>
    </Fenetre>
  );
}

/** Un panier ne concerne qu'un magasin : on demande avant de le vider. */
export function ConflitMagasin() {
  const { conflit, repondreConflit, magasin } = useEtat();
  return (
    <Fenetre ouverte={!!conflit} fermer={() => repondreConflit(false)} titre="Changer de magasin" className="m-auto w-[calc(100%-2.5rem)] max-w-md rounded-2xl">
      <div className="p-6">
        <h2 className="text-3xl leading-none font-black tracking-[-0.04em] text-prune">Changer de magasin ?</h2>
        <p className="mt-3 text-lg">
          Ton panier contient des produits du magasin {magasin?.nom}. Une commande se retire dans un seul magasin : pour acheter chez {conflit?.magasin.nom}, il faut le vider.
        </p>
        <div className="mt-6 grid gap-3">
          <button type="button" onClick={() => repondreConflit(false)} className="bouton bg-prune text-white">Garder mon panier</button>
          <button type="button" onClick={() => repondreConflit(true)} className="bouton text-prune ring-2 ring-prune ring-inset">Vider et changer</button>
        </div>
      </div>
    </Fenetre>
  );
}
