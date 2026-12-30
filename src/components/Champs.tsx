"use client";

import { useId, type InputHTMLAttributes, type ReactNode } from "react";

type ChampProps = { titre: string; aide?: string; erreur?: string; /** Plusieurs lignes. */ long?: boolean } & Omit<InputHTMLAttributes<HTMLInputElement & HTMLTextAreaElement>, "id">;

export function Champ({ titre, aide, erreur, long, className, ...reste }: ChampProps) {
  const id = useId();
  const props = {
    ...reste,
    id,
    "aria-invalid": !!erreur,
    "aria-describedby": erreur || aide ? `${id}-aide` : undefined,
  };
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block font-semibold">{titre}</label>
      {long ? <textarea rows={4} className="champ" {...props} /> : <input className="champ" {...props} />}
      {(erreur || aide) && <p id={`${id}-aide`} className={`mt-1.5 text-sm ${erreur ? "font-semibold text-fuchsia" : "text-texte/75"}`}>{erreur ?? aide}</p>}
    </div>
  );
}

type ChoixProps<T extends string> = { titre: string; cache?: boolean; valeur: T; choisir: (v: T) => void; options: { valeur: T; titre: string; detail?: string }[]; className?: string };

/** Choix unique, en grandes cases faciles à toucher. */
export function Choix<T extends string>({ titre, cache, valeur, choisir, options, className }: ChoixProps<T>) {
  const nom = useId();
  return (
    <fieldset>
      <legend className={cache ? "sr-only" : "mb-2 font-semibold"}>{titre}</legend>
      <div className={`grid gap-2.5 ${className ?? ""}`}>
        {options.map((o) => (
          <label key={o.valeur} className="flex min-h-14 cursor-pointer items-center gap-3 rounded-[0.625rem] bg-white px-4 py-2.5 leading-tight ring-1 ring-texte/30 ring-inset has-checked:ring-3 has-checked:ring-prune has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-fuchsia">
            <input type="radio" name={nom} checked={valeur === o.valeur} onChange={() => choisir(o.valeur)} className="size-5 shrink-0 accent-prune outline-none" />
            <span><span className="font-semibold">{o.titre}</span>{o.detail && <span className="mt-0.5 block text-sm text-texte/75">{o.detail}</span>}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Après un envoi refusé, place le curseur sur le premier champ à corriger. */
export const viserErreur = (formulaire: HTMLFormElement) =>
  requestAnimationFrame(() => formulaire.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());

/** Ce que la démo ne fait pas pour de vrai, dit clairement. */
export const NoteDemo = ({ children, className }: { children: ReactNode; className?: string }) => (
  <p className={`rounded-lg border-2 border-dashed border-texte/25 px-4 py-3 text-sm leading-snug ${className ?? ""}`}><strong>Démo :</strong> {children}</p>
);

/** Page sans contenu à montrer : panier vide, commande introuvable. */
export function PageVide({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <main className="bande min-h-[60vh] py-12 md:py-20">
      <h1 className="titre text-prune">{titre}</h1>
      <div className="mt-3 max-w-lg md:text-lg">{children}</div>
    </main>
  );
}

/** Tenue de page pendant la lecture de la mémoire du téléphone. */
export const Attente = () => <main className="bande min-h-[70vh] py-12" aria-busy="true"><p className="text-texte/75">Un instant…</p></main>;
