"use client";

import { useEffect, useState } from "react";
import { config } from "@/config";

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
    <section className="bande bg-white py-10 md:bg-sable md:py-14">
      <div className="gap-6 md:flex md:items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icone-192.png" alt="" width={192} height={192} loading="lazy" className="size-20 md:size-24" />
        <div className="mt-4 md:mt-0">
          <h2 className="text-2xl leading-tight font-bold md:text-3xl">Garde {config.nom} sur ton écran d&apos;accueil</h2>
          <p className="mt-2 max-w-xl md:text-lg">Tu l&apos;ouvres quand tu veux, sans rien télécharger dans un store.</p>
        </div>
        <button type="button" onClick={installer} aria-expanded={invite ? undefined : aide} className="bouton mt-5 min-h-14 w-full bg-prune text-lg text-white hover:bg-nuit md:mt-0 md:ml-auto md:w-auto md:shrink-0 md:px-8">
          Ajouter à l&apos;écran d&apos;accueil
        </button>
      </div>
      {aide && !invite && (
        <dl className="mt-6 grid gap-4 text-lg leading-snug md:grid-cols-2">
          <div><dt className="font-bold">Sur iPhone</dt><dd>Ouvre {config.nom} dans Safari, touche Partager, puis « Sur l&apos;écran d&apos;accueil ».</dd></div>
          <div><dt className="font-bold">Sur Android</dt><dd>Ouvre le menu de Chrome, puis « Ajouter à l&apos;écran d&apos;accueil ».</dd></div>
        </dl>
      )}
    </section>
  );
}
