"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { config } from "@/config";
import { Etat, useEtat } from "./Etat";
import { Compte, Panier } from "./Icones";
import { ConflitMagasin, PanierOuvert } from "./PanierOuvert";

/** Ce que toutes les pages partagent : en-tête, pied de page, panier et messages. */
export function Cadre({ children }: { children: ReactNode }) {
  return <Etat><Contenu>{children}</Contenu></Etat>;
}

function Contenu({ children }: { children: ReactNode }) {
  const { nombre, message, bientot, setPanierOuvert } = useEtat();
  return (
    <>
      <p className="bg-prune px-4 py-1.5 text-center text-sm text-white">Démo : magasins et prix fictifs, photos d&apos;illustration</p>

      <header className="bande sticky top-0 z-20 flex h-16 items-center gap-2 border-b border-texte/10 bg-white md:h-20 md:gap-8">
        <Link href="/" className="flex h-11 items-center font-logo text-[2rem] font-black tracking-tight text-prune" aria-label={`${config.nom}, accueil`}>{config.nom}</Link>
        <Link href="/#magasins" className="hidden min-h-11 items-center rounded-lg px-3 font-semibold hover:bg-sable md:flex">Magasins</Link>
        <div className="ml-auto flex items-center gap-1 md:gap-3">
          <button type="button" onClick={() => bientot("Connexion")} className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-lg px-2.5 font-semibold hover:bg-sable">
            <Compte /><span className="sr-only sm:not-sr-only">Connexion</span>
          </button>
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
      </header>

      {children}

      <footer className="bande pt-9 pb-[calc(2.25rem+env(safe-area-inset-bottom))] md:flex md:items-center md:justify-between">
        <p className="font-logo text-3xl font-black text-prune">{config.nom}</p>
        <nav aria-label="Pied de page" className="mt-3 -ml-3 grid grid-cols-2 md:mt-0 md:-mr-3 md:flex">
          {["Aide", "Contact", "Conditions", "Confidentialité"].map((l) => (
            <button key={l} type="button" onClick={() => bientot(l)} className="min-h-12 rounded-lg px-3 text-left underline-offset-4 hover:underline">{l}</button>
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
