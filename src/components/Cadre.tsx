"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { gerer, useCompte, useMagasinGere } from "@/commandes";
import { config } from "@/config";
import { trouverMagasin } from "@/donnees";
import { Etat, useEtat } from "./Etat";
import { Compte, Panier } from "./Icones";
import { Logo } from "./Logo";
import { ConflitMagasin, PanierOuvert } from "./PanierOuvert";

/** Ce que toutes les pages partagent : en-tête, pied de page, panier et messages. */
export function Cadre({ children }: { children: ReactNode }) {
  return <Etat><Contenu>{children}</Contenu></Etat>;
}

function Contenu({ children }: { children: ReactNode }) {
  const { nombre, message, setPanierOuvert } = useEtat();
  const compte = useCompte();
  const chemin = usePathname();
  // L'espace magasin et l'administration ont leur propre en-tête, sans panier.
  const pro = /^\/(espace-magasin|admin)/.test(chemin);
  return (
    <>
      <p className="bg-prune px-4 py-1.5 text-center text-sm text-white">Démo : magasins et prix fictifs, photos d&apos;illustration</p>

      {pro ? <EnTetePro chemin={chemin} /> : <header className="bande sticky top-0 z-20 flex h-16 items-center gap-2 border-b border-texte/10 bg-white md:h-20 md:gap-8">
        <Link href="/" className="flex h-11 shrink-0 items-center" aria-label={`${config.nom}, accueil`}><Logo className="h-10 w-auto md:h-12" /></Link>
        <Link href="/#magasins" className="hidden min-h-11 items-center rounded-lg px-3 font-semibold hover:bg-sable md:flex">Magasins</Link>
        <div className="ml-auto flex items-center gap-1 md:gap-3">
          <Link href={compte ? "/compte" : "/connexion"} className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-lg px-2.5 font-semibold hover:bg-sable">
            <Compte /><span className="sr-only sm:not-sr-only">{compte ? "Mon compte" : "Connexion"}</span>
          </Link>
          <button
            type="button"
            onClick={() => setPanierOuvert(true)}
            aria-label={`Panier, ${nombre} article${nombre > 1 ? "s" : ""}`}
            className="flex h-11 items-center gap-2 rounded-lg bg-prune pr-2.5 pl-3 font-bold text-white"
          >
            <Panier /><span className="hidden sm:inline">Panier</span>
            <span className="grid h-6 min-w-6 place-items-center rounded-full bg-safran px-1.5 text-sm text-texte tabular-nums">{nombre}</span>
          </button>
        </div>
      </header>}

      {children}

      <footer className="bande pt-9 pb-[calc(2.25rem+env(safe-area-inset-bottom))] md:flex md:items-center md:justify-between">
        <Logo className="h-11 w-auto" />
        <nav aria-label="Pied de page" className="mt-3 -ml-3 grid grid-cols-2 md:mt-0 md:-mr-3 md:flex md:flex-wrap md:justify-end">
          {[["Ma commande", "/suivi"], ["Aide", "/aide"], ["Contact", "/contact"], ["Espace magasin", "/espace-magasin"], ["Conditions", "/conditions"], ["Confidentialité", "/confidentialite"]].map(([nom, lien]) => (
            <Link key={lien} href={lien} className="flex min-h-12 items-center rounded-lg px-3 underline-offset-4 hover:underline">{nom}</Link>
          ))}
        </nav>
      </footer>

      <PanierOuvert />
      <ConflitMagasin />
      <div role="status" className="pointer-events-none fixed inset-x-4 bottom-[calc(6rem+env(safe-area-inset-bottom))] z-30 flex justify-center">
        {message && <p className="rounded-xl bg-texte px-5 py-3.5 text-center font-semibold text-white shadow-lg ring-1 ring-white/30">{message}</p>}
      </div>
    </>
  );
}

function EnTetePro({ chemin }: { chemin: string }) {
  const m = trouverMagasin(useMagasinGere());
  const admin = chemin.startsWith("/admin");
  return (
    <header className="bande sticky top-0 z-20 border-b border-texte/10 bg-white">
      <div className="flex h-16 items-center gap-4 md:h-20">
        <Link href="/" className="flex h-11 shrink-0 items-center" aria-label={`${config.nom}, retour au site`}><Logo className="h-9 w-auto md:h-11" /></Link>
        <p className="min-w-0 flex-1 truncate leading-tight font-semibold">{admin ? "Équipe" : m?.nom ?? "Espace magasin"}</p>
        {m && !admin && <button type="button" onClick={() => gerer("")} className="min-h-11 shrink-0 font-semibold text-prune underline underline-offset-4">Changer</button>}
      </div>
      {m && !admin && (
        <nav aria-label="Espace magasin" className="-mt-1 flex gap-2 pb-2.5">
          {[["Commandes", "/espace-magasin"], ["Produits et prix", "/espace-magasin/produits"]].map(([nom, lien]) => (
            <Link key={lien} href={lien} aria-current={chemin === lien ? "page" : undefined} className="flex min-h-11 items-center rounded-lg px-4 font-semibold hover:bg-sable aria-[current=page]:bg-prune aria-[current=page]:text-white">{nom}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
