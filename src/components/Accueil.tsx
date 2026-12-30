"use client";

import Link from "next/link";
import { config } from "@/config";
import { magasins } from "@/donnees";
import { enEuros, euros, fcfa, heures } from "@/format";
import { ChoixMode } from "./ChoixMode";
import { useEtat } from "./Etat";
import { Installer } from "./Installer";
import { Recu, TicketRetrait } from "./Papiers";
import { Photo } from "./Photo";

export function Accueil() {
  const { mode, magasin, nombre, bientot } = useEtat();
  const enProche = mode === "proche";

  return (
    <main>
      {/* Promesse */}
      <section className="grid bg-safran md:min-h-[min(44rem,calc(100svh-10rem))] md:grid-cols-[1.08fr_1fr]">
        <div className="relative h-[min(33svh,19rem)] md:order-2 md:h-auto">
          {([
            ["moi", "Une cliente pousse son chariot dans un supermarché", "object-[50%_18%]"],
            ["proche", "Une femme commande depuis son canapé, sur son téléphone", "object-[50%_45%]"],
          ] as const).map(([v, alt, cadrage]) => (
            <Photo
              key={v}
              nom={`hero-${v}`}
              alt={mode === v ? alt : ""}
              largeur={1500}
              hauteur={1339}
              sizes="(min-width: 768px) 50vw, 65vw"
              prioritaire={v === "moi"}
              className={`absolute inset-0 size-full transition-opacity duration-500 ${cadrage} ${mode === v ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          <TicketRetrait pour={enProche ? "ton proche" : "toi"} className="absolute right-4 -bottom-6 md:right-auto md:bottom-12 md:-left-16" />
        </div>
        <div className="px-5 pt-10 pb-8 md:self-center md:py-14 md:pr-24 md:pl-[max(1.25rem,calc((100vw-76rem)/2))]">
          <h1 className="text-[clamp(2.625rem,12.2vw,4rem)] leading-[0.95] font-black tracking-[-0.045em] text-prune md:text-[clamp(3.25rem,6vw,6rem)]">
            Tes courses sont prêtes. Il reste à les récupérer.
          </h1>
          <ChoixMode className="mt-6 max-w-md md:mt-8" />
          <p className="mt-4 min-h-[2.8em] max-w-md text-lg leading-snug font-medium" aria-live="polite">
            {enProche
              ? "Tu paies d'où tu es. Ton proche montre le code au magasin et repart avec les courses."
              : `Tu commandes à ${config.ville}, tu montres ton code au magasin, tu repars avec tes courses.`}
          </p>
          <a href="#magasins" className="bouton mt-4 min-h-14 w-full max-w-md bg-fuchsia text-lg text-white hover:bg-prune">Choisir un magasin</a>
        </div>
      </section>

      {/* Magasins */}
      <section id="magasins" className="bande bg-sable py-12 md:py-20">
        <h2 className="titre">Choisis ton magasin</h2>
        <p className="mt-2 text-lg">Chaque magasin a ses produits et ses prix.</p>
        <ul className="mt-6 grid gap-6 md:mt-9 md:grid-cols-3">
          {magasins.map((m) => (
            <li key={m.id} className="group relative flex flex-col overflow-hidden rounded-xl bg-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-fuchsia">
              <div className="relative overflow-hidden">
                <Photo nom={m.id} alt="" largeur={1000} hauteur={750} sizes="(min-width: 768px) 32vw, 60vw" className="aspect-[3/2] w-full transition-transform duration-500 group-hover:scale-105 md:aspect-[4/3]" />
                <p className="absolute bottom-0 left-0 rounded-tr-xl bg-prune px-4 py-2.5 leading-none text-white">
                  Prêt en <strong className="text-xl">{m.delai.replaceAll(" ", "\u00a0")}</strong>
                </p>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-[1.75rem] leading-none font-black tracking-[-0.03em] text-prune">
                  {/* Le lien couvre toute la carte. */}
                  <Link href={`/magasin/${m.id}`} className="outline-none after:absolute after:inset-0">{m.nom}</Link>
                </h3>
                <p className="mt-2.5 mb-5">{m.quartier}, ouvert de {heures(m.horaires)}</p>
                <span aria-hidden="true" className="bouton mt-auto w-full bg-safran text-texte group-hover:bg-prune group-hover:text-white">
                  {m.id === magasin?.id ? `Continuer mes courses (${nombre})` : "Voir les produits"}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Étapes */}
      <section className="bande sur-sombre bg-prune py-12 text-white md:py-20">
        <h2 className="titre">Comment ça marche</h2>
        <ol className="mt-6 grid gap-7 md:mt-9 md:grid-cols-3 md:gap-6">
          {[
            { image: "choisir", t: "Choisir", d: "Un magasin près de toi ou de ton proche, puis les produits." },
            { image: "payer", t: "Payer", d: "Par Orange Money, MTN MoMo ou carte bancaire." },
            { image: "recuperer", t: "Récupérer", d: "Au magasin, avec le code reçu quand la commande est prête." },
          ].map(({ image, t, d }, i) => (
            <li key={t} className="grid grid-cols-[8.5rem_1fr] items-center gap-5 md:block">
              <Photo nom={image} alt="" largeur={1000} hauteur={1000} sizes="(min-width: 768px) 32vw, 9rem" className="aspect-square w-full rounded-xl md:aspect-[5/4]" />
              <div className="md:mt-5">
                <h3 className="text-[1.75rem] leading-tight font-extrabold md:text-4xl"><span className="text-safran">{i + 1}.</span> {t}</h3>
                <p className="mt-1.5 max-w-sm text-lg leading-snug">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Frais */}
      <section className="bande bg-fuchsia sur-sombre py-12 text-white md:grid md:grid-cols-[1fr_1.35fr] md:items-center md:gap-14 md:py-20">
        <div>
          <h2 className="titre">Les frais, dès maintenant</h2>
          <p className="mt-3 max-w-sm text-lg">Voici ce que tu paies pour {fcfa(10000)} de courses.</p>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 md:mt-0">
          <Recu titre="Depuis le Cameroun" lignes={[["Tes courses", fcfa(10000)], [`Frais ${config.nom}`, fcfa(0)]]} total={fcfa(10000)} />
          <Recu
            titre="Depuis la France"
            lignes={[["Tes courses", euros(enEuros(10000))], [`Frais ${config.nom}`, euros(config.fraisFranceEuros)]]}
            total={euros(enEuros(10000) + config.fraisFranceEuros)}
          />
        </div>
      </section>

      <Installer />

      {/* Partenaires */}
      <section className="sur-sombre grid bg-nuit text-white md:grid-cols-2">
        <Photo nom="commercant" alt="Un commerçant souriant devant les rayons de sa boutique" largeur={1300} hauteur={1130} sizes="(min-width: 768px) 50vw, 60vw" className="aspect-[5/4] w-full md:aspect-auto md:h-full md:max-h-[36rem]" />
        <div className="px-5 py-10 md:self-center md:px-14">
          <h2 className="titre">Vous avez un magasin&nbsp;?</h2>
          <p className="mt-3 max-w-md text-lg">Recevez des commandes déjà payées. Sans abonnement : une commission seulement quand la commande est récupérée.</p>
          <button type="button" onClick={() => bientot("Devenir partenaire")} className="bouton mt-6 min-h-14 w-full bg-safran text-lg text-texte hover:bg-[#FFC248] sm:w-auto sm:px-10">Devenir partenaire</button>
        </div>
      </section>
    </main>
  );
}
