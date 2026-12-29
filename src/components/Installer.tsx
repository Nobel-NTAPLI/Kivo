"use client";

import { useEffect, useState } from "react";
import { config } from "@/config";
import { Image3D } from "./Image3D";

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
    <section className="bande grid items-center gap-x-12 overflow-hidden bg-fuchsia pt-14 text-white md:grid-cols-2 md:pt-0">
      <div className="md:py-20">
        <h2 className="titre">Garde {config.nom} sur ton téléphone</h2>
        <p className="mt-4 max-w-md text-lg">Une icône sur ton écran d&apos;accueil, et tu ouvres {config.nom} quand tu veux. Rien à télécharger dans un store.</p>
        <button type="button" onClick={installer} aria-expanded={invite ? undefined : aide} className="bouton mt-6 min-h-14 w-full bg-safran text-lg text-texte hover:bg-[#FFC248] sm:w-auto sm:px-10">
          Ajouter à l&apos;écran d&apos;accueil
        </button>
        {aide && !invite && (
          <dl className="mt-5 max-w-md space-y-3 text-lg leading-snug">
            <div><dt className="font-bold">Sur iPhone</dt><dd>Ouvre {config.nom} dans Safari, touche Partager, puis « Sur l&apos;écran d&apos;accueil ».</dd></div>
            <div><dt className="font-bold">Sur Android</dt><dd>Ouvre le menu de Chrome, puis « Ajouter à l&apos;écran d&apos;accueil ».</dd></div>
          </dl>
        )}
      </div>
      <Image3D nom="installer" largeur={900} hauteur={900} className="mx-auto -mb-16 w-[92%] max-w-xl md:-my-8 md:w-full" />
    </section>
  );
}
