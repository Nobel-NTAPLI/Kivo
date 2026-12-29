"use client";

import { useEffect, useRef, useState } from "react";
import { config } from "@/config";
import { magasins, produits, type Magasin, type ProduitId } from "@/donnees";
import { enEuros, euros, fcfa, sansAccents } from "@/format";
import { Devanture, EtapeChoisir, EtapePayer, EtapeRecuperer, SacPret } from "./Dessins";
import { Compte, Coche, Croix, Loupe, Panier } from "./Icones";
import { Installer } from "./Installer";
import { CarteProduit } from "./CarteProduit";

export type Mode = "moi" | "proche";
type Quantites = Partial<Record<ProduitId, number>>;
type Memoire = { mode: Mode; magasinId: string | null; panier: Quantites };

const CLE = "kivo-accueil";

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
      <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-vert"><Loupe /></span>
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
        className="h-12 w-full rounded-[0.875rem] bg-clair pr-12 pl-12 text-base ring-1 ring-vert/25 placeholder:text-texte/65"
      />
      {recherche && (
        <button type="button" aria-label="Effacer la recherche" onClick={() => setRecherche("")} className="absolute top-0.5 right-0.5 grid size-11 place-items-center">
          <Croix />
        </button>
      )}
    </form>
  );

  const carte = (p: (typeof produits)[number], grande = false) => (
    <CarteProduit
      key={p.id}
      produit={p}
      grande={grande}
      quantite={panier[p.id] ?? 0}
      enEuros={enProche}
      epuise={magasin?.epuises.includes(p.id) ? magasin.nom : null}
      changer={(d) => changer(p.id, d)}
    />
  );

  return (
    <>
      <p className="bg-clair px-4 py-1.5 text-center text-sm text-texte/80">Démo : magasins et prix fictifs</p>

      <header className="sur-clair bande sticky top-0 z-20 flex h-16 items-center gap-2 border-b border-vert/10 bg-blanc md:h-20 md:gap-6">
        <a href="#haut" onClick={() => setRecherche("")} className="flex h-11 items-center font-titre text-3xl font-black tracking-tight text-vert" aria-label={`${config.nom}, accueil`}>
          {config.nom}
        </a>
        {champ("recherche-ordi", "relative hidden max-w-xl flex-1 md:block")}
        <div className="ml-auto flex items-center gap-1">
          <button type="button" onClick={() => bientot("Connexion")} className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-xl px-2.5 font-semibold hover:bg-clair">
            <Compte /><span className="sr-only sm:not-sr-only">Connexion</span>
          </button>
          <button
            type="button"
            onClick={() => bientot("Panier")}
            aria-label={`Panier, ${nombre} article${nombre > 1 ? "s" : ""}`}
            className="flex h-11 items-center gap-2 rounded-xl bg-vert px-3.5 font-bold text-blanc"
          >
            <Panier /><span className="hidden sm:inline">Panier</span>
            <span className="grid h-6 min-w-6 place-items-center rounded-full bg-mangue px-1.5 text-sm text-texte tabular-nums">{nombre}</span>
          </button>
        </div>
      </header>

      <main id="haut">
        <div className="sur-clair bande bg-blanc py-3 md:hidden">{champ("recherche-tel", "relative")}</div>

        {enRecherche ? (
          <section className="sur-clair bande min-h-[70vh] pt-4 pb-16 md:pt-12">
            <h1 className="text-3xl font-extrabold" aria-live="polite">
              {trouves.length === 0 ? `Aucun produit pour « ${recherche.trim()} »` : `${trouves.length} produit${trouves.length > 1 ? "s" : ""} pour « ${recherche.trim()} »`}
            </h1>
            {trouves.length === 0 && <p className="mt-3 max-w-prose text-lg">Essaie un mot plus simple, comme riz, savon ou bébé.</p>}
            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-6">{trouves.map((p) => carte(p))}</div>
            <button type="button" onClick={() => setRecherche("")} className="bouton mt-10 bg-vert text-blanc">Revenir à l&apos;accueil</button>
          </section>
        ) : (
          <>
            {/* Promesse */}
            <section className="bande grid overflow-hidden bg-vert text-blanc md:grid-cols-[1.02fr_1fr] md:items-end md:gap-8">
              <div className="relative z-10 pt-8 md:self-center md:py-16">
                <h1 className="text-[2.375rem] leading-[1.04] font-extrabold tracking-tight md:text-6xl">
                  Tes courses sont prêtes. Il reste à les récupérer.
                </h1>
                <fieldset className="mt-6 max-w-md">
                  <legend className="sr-only">Qui récupère la commande ?</legend>
                  <div className="grid grid-cols-2 gap-1 rounded-2xl bg-[#0B3D26] p-1">
                    {([["moi", "Je récupère"], ["proche", "Pour un proche"]] as const).map(([v, texte]) => (
                      <label key={v} className="grid min-h-12 cursor-pointer place-items-center rounded-xl px-2 text-center font-bold transition-colors has-checked:bg-blanc has-checked:text-vert has-focus-visible:outline-3 has-focus-visible:outline-mangue">
                        <input type="radio" name="mode" value={v} checked={mode === v} onChange={() => setMode(v)} className="sr-only" />
                        {texte}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <p className="mt-4 max-w-md text-lg leading-snug md:min-h-[3em]" aria-live="polite">
                  {enProche
                    ? "Tu paies d'où tu es. Ton proche donne le code au magasin et repart avec les courses."
                    : `Tu commandes à ${config.ville}, tu donnes ton code au magasin, tu repars avec tes courses.`}
                </p>
                <a href="#magasins" className="bouton mt-5 min-h-14 w-full bg-mangue text-lg text-texte hover:bg-[#FFC04D] sm:w-auto sm:px-9">Choisir un magasin</a>
              </div>
              <SacPret pour={enProche ? "pour ton proche" : "pour toi"} className="mx-auto mt-6 -mb-px block w-full max-w-[34rem] overflow-visible md:mt-10" />
            </section>

            {/* Magasins */}
            <section id="magasins" className="sur-clair bande py-14 md:py-24">
              <h2 className="text-3xl leading-tight font-extrabold md:text-5xl">Magasins à {config.ville}</h2>
              <ul className="mt-7 grid gap-8 md:mt-10 md:grid-cols-3 md:gap-7">
                {magasins.map((m) => {
                  const choisi = m.id === magasinId;
                  return (
                    <li key={m.id} className="flex flex-col">
                      <Devanture id={m.id} className={`aspect-[16/9] w-full rounded-2xl md:aspect-[16/11] ${choisi ? "ring-4 ring-vert" : ""}`} />
                      <div className="mt-4 flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-2xl leading-tight font-bold">{m.nom}</h3>
                          <p className="text-lg">{m.quartier}</p>
                        </div>
                        <p className="shrink-0 rounded-xl bg-mangue px-3 py-1.5 text-center leading-tight">
                          <span className="block text-sm">Prêt en</span><strong className="font-titre text-xl">{m.delai}</strong>
                        </p>
                      </div>
                      <p className="mt-1 mb-4">Ouvert de {m.horaires.replace(" à ", " à\u00a0").replace(/(\d) h/g, "$1\u00a0h")}</p>
                      <button
                        type="button"
                        aria-pressed={choisi}
                        aria-label={`${choisi ? "Magasin choisi" : "Choisir"} : ${m.nom}`}
                        onClick={() => choisir(m)}
                        className={`bouton mt-auto w-full ring-2 ring-vert ring-inset ${choisi ? "bg-vert text-blanc" : "bg-blanc text-vert hover:bg-clair"}`}
                      >
                        {choisi ? <><Coche />Magasin choisi</> : "Choisir"}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* Produits */}
            <section id="produits" className="sur-clair bande bg-clair py-14 md:py-24">
              <h2 className="text-3xl leading-tight font-extrabold md:text-5xl">Produits du quotidien</h2>
              <p className="mt-2 text-lg">
                {magasin ? `Retrait chez ${magasin.nom}, ${magasin.quartier}.` : "Remplis ton panier, tu choisiras le magasin ensuite."}
              </p>
              <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-10 md:grid-cols-4 md:gap-6">
                {produits.map((p, i) => carte(p, i === 0))}
              </div>
            </section>

            {/* Étapes */}
            <section className="bande py-14 md:py-24">
              <h2 className="text-3xl leading-tight font-extrabold md:text-5xl">Comment ça marche</h2>
              <ol className="mt-8 grid gap-9 md:mt-12 md:grid-cols-3 md:gap-10">
                {[
                  { D: EtapeChoisir, t: "Choisir", d: "Un magasin près de toi ou de ton proche, puis les produits." },
                  { D: EtapePayer, t: "Payer", d: "Par Orange Money, MTN MoMo ou carte bancaire." },
                  { D: EtapeRecuperer, t: "Récupérer", d: "Au magasin, avec le code reçu quand la commande est prête." },
                ].map(({ D, t, d }, i) => (
                  <li key={t} className="grid grid-cols-[8.5rem_1fr] items-center gap-5 md:block">
                    <D className="w-full md:h-44 md:w-auto" />
                    <div className="md:mt-6">
                      <h3 className="text-2xl font-bold"><span className="text-vert">{i + 1}.</span> {t}</h3>
                      <p className="mt-1 max-w-xs text-lg leading-snug">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Frais */}
            <section className="sur-mangue bande bg-mangue py-14 md:py-20">
              <h2 className="text-3xl leading-tight font-extrabold md:text-5xl">Les frais, dès maintenant</h2>
              <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-12">
                <div>
                  <p className="font-titre text-6xl leading-none font-black md:text-8xl">0&nbsp;FCFA</p>
                  <p className="mt-3 text-lg"><strong>Tu paies depuis le Cameroun.</strong> Le prix du magasin, rien de plus.</p>
                </div>
                <div>
                  <p className="font-titre text-6xl leading-none font-black md:text-8xl">{config.fraisFranceEuros}&nbsp;€</p>
                  <p className="mt-3 text-lg">
                    <strong>Tu paies depuis la France.</strong> Pour {fcfa(10000)} de courses, tu paies {euros(enEuros(10000))} + {euros(config.fraisFranceEuros)}, soit {euros(enEuros(10000) + config.fraisFranceEuros)}.
                  </p>
                </div>
              </div>
            </section>

            <Installer />

            {/* Partenaires */}
            <section className="bande grid items-end gap-8 overflow-hidden bg-vert pt-14 text-blanc md:grid-cols-2 md:pt-20">
              <div className="md:pb-20">
                <h2 className="text-3xl leading-tight font-extrabold md:text-5xl">Vous avez un magasin&nbsp;?</h2>
                <p className="mt-4 max-w-md text-lg">Recevez des commandes déjà payées. Sans abonnement : une commission seulement quand la commande est récupérée.</p>
                <button type="button" onClick={() => bientot("Devenir partenaire")} className="bouton mt-6 min-h-14 w-full bg-mangue text-lg text-texte hover:bg-[#FFC04D] sm:w-auto sm:px-9">Devenir partenaire</button>
              </div>
              <Devanture id="ndolele" className="aspect-[16/10] w-full rounded-t-3xl" />
            </section>
          </>
        )}
      </main>

      <footer className="bande bg-texte pt-10 pb-[calc(2.5rem+env(safe-area-inset-bottom))] text-blanc md:flex md:items-center md:justify-between">
        <p className="font-titre text-3xl font-black">{config.nom}</p>
        <nav aria-label="Pied de page" className="mt-4 -ml-3 grid grid-cols-2 md:mt-0 md:-mr-3 md:flex">
          {["Aide", "Contact", "Conditions", "Confidentialité"].map((l) => (
            <button key={l} type="button" onClick={() => bientot(l)} className="min-h-12 rounded-lg px-3 text-left text-lg underline-offset-4 hover:underline">{l}</button>
          ))}
        </nav>
      </footer>

      <div role="status" className="pointer-events-none fixed inset-x-4 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-30 flex justify-center">
        {message && <p className="rounded-2xl bg-texte px-5 py-3.5 text-center font-semibold text-blanc shadow-lg ring-1 ring-blanc/25">{message}</p>}
      </div>
    </>
  );
}
