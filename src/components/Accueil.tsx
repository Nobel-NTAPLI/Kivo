"use client";

import { useEffect, useRef, useState } from "react";
import { config } from "@/config";
import { magasins, produits, type Magasin, type ProduitId } from "@/donnees";
import { enEuros, euros, fcfa, sansAccents } from "@/format";
import { Compte, Coche, Croix, Loupe, Panier } from "./Icones";
import { Installer } from "./Installer";
import { CarteProduit } from "./CarteProduit";
import { Photo } from "./Photo";
import { Recu, TicketRetrait } from "./Papiers";

export type Mode = "moi" | "proche";
type Quantites = Partial<Record<ProduitId, number>>;
type Memoire = { mode: Mode; magasinId: string | null; panier: Quantites };

const CLE = "kivo-accueil";
const rayons = ["Épicerie", "Petit-déjeuner", "Hygiène", "Maison"];

/** Ne garde que des valeurs connues, au cas où la copie enregistrée serait ancienne ou abîmée. */
function relire(): Memoire | null {
  try {
    const m = JSON.parse(localStorage.getItem(CLE) ?? "null");
    if (!m) return null;
    const panier: Quantites = {};
    for (const { id } of produits) {
      const q = m.panier?.[id];
      if (Number.isInteger(q) && q > 0 && q <= 99) panier[id] = q;
    }
    return {
      mode: m.mode === "proche" ? "proche" : "moi",
      magasinId: magasins.some((x) => x.id === m.magasinId) ? m.magasinId : null,
      panier,
    };
  } catch {
    return null;
  }
}

export function Accueil() {
  const [mode, setMode] = useState<Mode>("moi");
  const [magasinId, setMagasinId] = useState<string | null>(null);
  const [panier, setPanier] = useState<Quantites>({});
  const [recherche, setRecherche] = useState("");
  const [message, setMessage] = useState("");
  const [relu, setRelu] = useState(false);
  const minuteur = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const m = relire();
    if (m) {
      setMode(m.mode);
      setMagasinId(m.magasinId);
      setPanier(m.panier);
    }
    setRelu(true);
    return () => clearTimeout(minuteur.current);
  }, []);

  useEffect(() => {
    if (!relu) return;
    try {
      localStorage.setItem(CLE, JSON.stringify({ mode, magasinId, panier }));
    } catch {
      // Navigation privée : la page marche quand même, sans mémoire.
    }
  }, [relu, mode, magasinId, panier]);

  const dire = (texte: string) => {
    clearTimeout(minuteur.current);
    setMessage(texte);
    minuteur.current = setTimeout(() => setMessage(""), 3500);
  };
  const bientot = (page: string) => dire(`${page} : bientôt disponible`);

  const magasin = magasins.find((m) => m.id === magasinId);
  const nombre = Object.values(panier).reduce((a, b) => a + b, 0);
  const enProche = mode === "proche";

  const choisir = (m: Magasin) => {
    setMagasinId(m.id);
    const retires = produits.filter((p) => m.epuises.includes(p.id) && panier[p.id]);
    if (retires.length) {
      setPanier(Object.fromEntries(Object.entries(panier).filter(([id]) => !m.epuises.includes(id as ProduitId))));
      dire(`${retires.map((p) => p.nom).join(", ")} : épuisé chez ${m.nom}, retiré du panier`);
    } else {
      dire(`Retrait chez ${m.nom}, ${m.quartier}`);
    }
  };

  const changer = (id: ProduitId, delta: number) =>
    setPanier((avant) => {
      const q = Math.min(99, Math.max(0, (avant[id] ?? 0) + delta));
      const { [id]: _, ...reste } = avant;
      return q ? { ...reste, [id]: q } : reste;
    });

  const mots = sansAccents(recherche).split(/\s+/).filter(Boolean);
  const trouves = produits.filter((p) => {
    const texte = sansAccents(`${p.nom} ${p.format} ${p.motsCles}`);
    return mots.every((m) => texte.includes(m));
  });
  const enRecherche = mots.length > 0;

  const champ = (id: string, className: string) => (
    <form
      role="search"
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        (document.activeElement as HTMLElement | null)?.blur();
      }}
    >
      <label htmlFor={id} className="sr-only">Rechercher un produit</label>
      <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center"><Loupe /></span>
      <input
        id={id}
        type="search"
        value={recherche}
        onChange={(e) => {
          setRecherche(e.target.value);
          window.scrollTo({ top: 0, behavior: "instant" });
        }}
        placeholder="Riz, huile, savon"
        autoComplete="off"
        enterKeyHint="search"
        className="h-12 w-full rounded-[0.625rem] bg-sable pr-12 pl-11 text-base ring-1 ring-texte/15 placeholder:text-texte/70"
      />
      {recherche && (
        <button type="button" aria-label="Effacer la recherche" onClick={() => setRecherche("")} className="absolute top-0.5 right-0.5 grid size-11 place-items-center">
          <Croix />
        </button>
      )}
    </form>
  );

  const carte = (p: (typeof produits)[number], large = false) => (
    <CarteProduit
      key={p.id}
      produit={p}
      large={large}
      quantite={panier[p.id] ?? 0}
      enEuros={enProche}
      epuise={magasin?.epuises.includes(p.id) ? magasin.nom : null}
      changer={(d) => changer(p.id, d)}
    />
  );
  const grille = "grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-6 lg:grid-cols-5";

  return (
    <>
      <p className="bg-prune px-4 py-1.5 text-center text-sm text-white">Démo : magasins et prix fictifs, photos d&apos;illustration</p>

      <header className="bande sticky top-0 z-20 flex h-16 items-center gap-2 border-b border-texte/10 bg-white md:h-20 md:gap-8">
        <a href="#haut" onClick={() => setRecherche("")} className="flex h-11 items-center font-logo text-[2rem] font-black tracking-tight text-prune" aria-label={`${config.nom}, accueil`}>
          {config.nom}
        </a>
        {champ("recherche-ordi", "relative hidden max-w-lg flex-1 md:block")}
        <div className="ml-auto flex items-center gap-1 md:gap-3">
          <button type="button" onClick={() => bientot("Connexion")} className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-lg px-2.5 font-semibold hover:bg-sable">
            <Compte /><span className="sr-only sm:not-sr-only">Connexion</span>
          </button>
          <button
            type="button"
            onClick={() => bientot("Panier")}
            aria-label={`Panier, ${nombre} article${nombre > 1 ? "s" : ""}`}
            className="flex h-11 items-center gap-2 rounded-lg bg-prune pr-2.5 pl-3 font-bold text-white"
          >
            <Panier /><span className="hidden sm:inline">Panier</span>
            <span className="grid h-6 min-w-6 place-items-center rounded-full bg-safran px-1.5 text-sm text-texte tabular-nums">{nombre}</span>
          </button>
        </div>
      </header>

      <main id="haut">
        <nav aria-label="Rayons" className="bande hidden gap-1 border-b border-texte/10 md:flex">
          {rayons.map((x) => (
            <button key={x} type="button" onClick={() => setRecherche(x)} className="-ml-3 min-h-12 rounded-lg px-3 pr-6 font-semibold underline-offset-4 hover:text-fuchsia hover:underline">{x}</button>
          ))}
        </nav>
        <div className="bande py-3 md:hidden">{champ("recherche-tel", "relative")}</div>

        {enRecherche ? (
          <section className="bande min-h-[70vh] pt-5 pb-16 md:pt-12">
            <h1 className="titre" aria-live="polite">
              {trouves.length === 0 ? `Aucun produit pour « ${recherche.trim()} »` : `${trouves.length} produit${trouves.length > 1 ? "s" : ""} pour « ${recherche.trim()} »`}
            </h1>
            {trouves.length === 0 && <p className="mt-3 max-w-prose text-lg">Essaie un mot plus simple, comme riz, savon ou huile.</p>}
            <div className={`mt-6 ${grille}`}>{trouves.map((p) => carte(p))}</div>
            <button type="button" onClick={() => setRecherche("")} className="bouton mt-10 bg-prune text-white">Revenir à l&apos;accueil</button>
          </section>
        ) : (
          <>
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
                <fieldset className="mt-6 max-w-md md:mt-8">
                  <legend className="sr-only">Qui récupère la commande ?</legend>
                  <div className="grid grid-cols-2 rounded-[0.625rem] ring-2 ring-prune ring-inset">
                    {([["moi", "Je récupère"], ["proche", "Pour un proche"]] as const).map(([v, texte]) => (
                      <label key={v} className="grid min-h-12 cursor-pointer place-items-center rounded-[0.625rem] px-2 text-center font-bold text-prune has-checked:bg-prune has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-prune">
                        <input type="radio" name="mode" value={v} checked={mode === v} onChange={() => setMode(v)} className="sr-only" />
                        {texte}
                      </label>
                    ))}
                  </div>
                </fieldset>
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
              <h2 className="titre">Magasins à {config.ville}</h2>
              <ul className="mt-6 grid gap-9 md:mt-9 md:grid-cols-3 md:gap-6">
                {magasins.map((m) => {
                  const choisi = m.id === magasinId;
                  return (
                    <li key={m.id} className="flex flex-col">
                      <div className="relative">
                        <Photo nom={m.id} alt="" largeur={1000} hauteur={750} sizes="(min-width: 768px) 32vw, 60vw" className={`aspect-[4/3] w-full rounded-xl ${choisi ? "outline-4 outline-offset-2 outline-prune" : ""}`} />
                        <p className="absolute bottom-0 left-0 rounded-tr-xl rounded-bl-xl bg-prune px-4 py-2.5 leading-none text-white">
                          Prêt en <strong className="text-xl">{m.delai.replaceAll(" ", "\u00a0")}</strong>
                        </p>
                      </div>
                      <h3 className="mt-4 text-2xl leading-tight font-bold">{m.nom}</h3>
                      <p className="mt-1 mb-4">
                        {m.quartier}, ouvert de {m.horaires.replace(/(\d) h/g, "$1\u00a0h").replace(" à ", " à\u00a0")}
                      </p>
                      <button
                        type="button"
                        aria-pressed={choisi}
                        aria-label={`${choisi ? "Magasin choisi" : "Choisir"} : ${m.nom}`}
                        onClick={() => choisir(m)}
                        className={`bouton mt-auto w-full ring-2 ring-prune ring-inset ${choisi ? "bg-prune text-white" : "bg-white text-prune hover:bg-prune hover:text-white"}`}
                      >
                        {choisi ? <><Coche />Magasin choisi</> : "Choisir"}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* Produits */}
            <section id="produits" className="bande py-12 md:py-20">
              <h2 className="titre">Produits du quotidien</h2>
              <p className="mt-2 text-lg">
                {magasin ? `Retrait chez ${magasin.nom}, ${magasin.quartier}.` : "Remplis ton panier, tu choisiras le magasin ensuite."}
              </p>
              <div className={`mt-6 md:mt-9 ${grille}`}>{produits.map((p, i) => carte(p, i === 0))}</div>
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
          </>
        )}
      </main>

      <footer className="bande pt-9 pb-[calc(2.25rem+env(safe-area-inset-bottom))] md:flex md:items-center md:justify-between">
        <p className="font-logo text-3xl font-black text-prune">{config.nom}</p>
        <nav aria-label="Pied de page" className="mt-3 -ml-3 grid grid-cols-2 md:mt-0 md:-mr-3 md:flex">
          {["Aide", "Contact", "Conditions", "Confidentialité"].map((l) => (
            <button key={l} type="button" onClick={() => bientot(l)} className="min-h-12 rounded-lg px-3 text-left underline-offset-4 hover:underline">{l}</button>
          ))}
        </nav>
      </footer>

      <div role="status" className="pointer-events-none fixed inset-x-4 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-30 flex justify-center">
        {message && <p className="rounded-xl bg-texte px-5 py-3.5 text-center font-semibold text-white shadow-lg ring-1 ring-white/30">{message}</p>}
      </div>
    </>
  );
}
