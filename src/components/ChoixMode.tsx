"use client";

import { useEtat } from "./Etat";

/** Pour soi ou pour un proche. « Pour un proche » affiche aussi les prix en euros. */
export function ChoixMode({ className }: { className?: string }) {
  const { mode, setMode } = useEtat();
  return (
    <fieldset className={className}>
      <legend className="sr-only">Qui récupère la commande ?</legend>
      <div className="grid grid-cols-2 rounded-[0.625rem] ring-2 ring-prune ring-inset">
        {([["moi", "Je récupère"], ["proche", "Pour un proche"]] as const).map(([v, texte]) => (
          <label key={v} className="grid min-h-12 cursor-pointer place-items-center rounded-[0.625rem] px-3 text-center font-bold text-prune has-checked:bg-prune has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-prune">
            <input type="radio" name="mode" value={v} checked={mode === v} onChange={() => setMode(v)} className="sr-only" />
            {texte}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
