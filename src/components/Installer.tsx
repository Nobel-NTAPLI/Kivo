"use client";

import { useEffect, useState } from "react";
import { config } from "@/config";
import { EcranAccueil } from "./Dessins";

/** Événement de Chrome et Edge, absent des types TypeScript. */
type InviteInstallation = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

export function Installer() {
  const [invite, setInvite] = useState<InviteInstallation | null>(null);
  const [installe, setInstalle] = useState(false);
  const [aide, setAide] = useState(false);

  useEffect(() => {
    const garder = (e: Event) => {
      e.preventDefault();
      setInvite(e as InviteInstallation);
    };
    const fini = () => setInstalle(true);
    if (matchMedia("(display-mode: standalone)").matches || (navigator as { standalone?: boolean }).standalone) fini();
    addEventListener("beforeinstallprompt", garder);
    addEventListener("appinstalled", fini);
    return () => {
      removeEventListener("beforeinstallprompt", garder);
      removeEventListener("appinstalled", fini);
    };
  }, []);

  if (installe) return null;

  const installer = async () => {
    if (!invite) return setAide(!aide);
    await invite.prompt();
    await invite.userChoice;
    setInvite(null); // Une invitation ne sert qu'une fois.
  };

  return (
    <section className="sur-clair bande grid items-end gap-x-12 overflow-hidden bg-clair pt-14 md:grid-cols-[1fr_24rem] md:pt-16">
      <div className="md:self-center md:pb-16">
        <h2 className="text-3xl leading-tight font-extrabold md:text-5xl">Garde {config.nom} sur ton téléphone</h2>
        <p className="mt-3 max-w-md text-lg">Une icône sur ton écran d&apos;accueil, et tu ouvres {config.nom} quand tu veux. Rien à télécharger dans un store.</p>
        <button type="button" onClick={installer} aria-expanded={invite ? undefined : aide} className="bouton mt-6 min-h-14 w-full bg-vert text-lg text-blanc hover:bg-[#0B3D26] sm:w-auto sm:px-8">
          Ajouter à l&apos;écran d&apos;accueil
        </button>
        {aide && !invite && (
          <dl className="mt-5 max-w-md space-y-3 text-lg leading-snug">
            <div><dt className="font-bold">Sur iPhone</dt><dd>Ouvre {config.nom} dans Safari, touche Partager, puis « Sur l&apos;écran d&apos;accueil ».</dd></div>
            <div><dt className="font-bold">Sur Android</dt><dd>Ouvre le menu de Chrome, puis « Ajouter à l&apos;écran d&apos;accueil ».</dd></div>
          </dl>
        )}
      </div>
      <EcranAccueil nom={config.nom} className="mx-auto mt-8 block w-72 md:w-full" />
    </section>
  );
}
