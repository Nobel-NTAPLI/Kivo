"use client";

import { useEffect, useRef, useState } from "react";
import { config } from "@/config";
import { magasins, produits, type Magasin, type ProduitId } from "@/donnees";
import { enEuros, euros, fcfa, sansAccents } from "@/format";
import { Compte, Coche, Croix, Loupe, Panier } from "./Icones";
import { Installer } from "./Installer";
import { CarteProduit } from "./CarteProduit";
import { Image3D } from "./Image3D";
import { TableDeProduits } from "./TableDeProduits";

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
      <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-prune"><Loupe /></span>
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
        className="h-12 w-full rounded-full bg-creme pr-12 pl-12 text-base text-texte placeholder:text-texte/70"
      />
      {recherche && (
        <button type="button" aria-label="Effacer la recherche" onClick={() => setRecherche("")} className="absolute top-0.5 right-1 grid size-11 place-items-center text-texte">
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
      <p className="bg-nuit px-4 py-1.5 text-center text-sm text-creme">Démo : magasins et prix fictifs</p>

      <header className="bande sticky top-0 z-20 flex h-16 items-center gap-2 bg-prune text-creme md:h-20 md:gap-8">
        <a href="#haut" onClick={() => setRecherche("")} className="flex h-11 items-center font-titre text-[2rem] font-black tracking-tight" aria-label={`${config.nom}, accueil`}>
          {config.nom}
        </a>
        {champ("recherche-ordi", "relative hidden max-w-lg flex-1 md:block")}
        <div className="ml-auto flex items-center gap-1 md:gap-3">
          <button type="button" onClick={() => bientot("Connexion")} className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-full px-2.5 font-semibold hover:bg-nuit">
            <Compte /><span className="sr-only sm:not-sr-only">Connexion</span>
          </button>
          <button
            type="button"
            onClick={() => bientot("Panier")}
            aria-label={`Panier, ${nombre} article${nombre > 1 ? "s" : ""}`}
            className="flex h-11 items-center gap-2 rounded-full bg-safran pr-2 pl-3.5 font-bold text-prune"
          >
            <Panier /><span className="hidden sm:inline">Panier</span>
            <span className="grid h-7 min-w-7 place-items-center rounded-full bg-prune px-1.5 text-sm text-creme tabular-nums">{nombre}</span>
          </button>
        </div>
      </header>

      <main id="haut">
        <div className="bande bg-prune pt-1 pb-4 md:hidden">{champ("recherche-tel", "relative")}</div>

        {enRecherche ? (
          <section className="sur-clair bande min-h-[70vh] pt-8 pb-16 md:pt-14">
            <h1 className="text-4xl font-black" aria-live="polite">
              {trouves.length === 0 ? `Aucun produit pour « ${recherche.trim()} »` : `${trouves.length} produit${trouves.length > 1 ? "s" : ""} pour « ${recherche.trim()} »`}
            </h1>
            {trouves.length === 0 && <p className="mt-3 max-w-prose text-lg">Essaie un mot plus simple, comme riz, savon ou bébé.</p>}
            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">{trouves.map((p) => carte(p))}</div>
            <button type="button" onClick={() => setRecherche("")} className="bouton mt-10 bg-prune text-creme">Revenir à l&apos;accueil</button>
          </section>
        ) : (
          <>
            {/* Promesse */}
            <TableDeProduits>
              <h1 className="text-[clamp(2.5rem,11.5vw,4.5rem)] leading-[0.96] font-black tracking-tight text-safran md:text-[clamp(3rem,5vw,5rem)]">
                Tes courses sont prêtes. Il reste à les récupérer.
              </h1>
              <fieldset className="mx-auto mt-5 max-w-md">
                <legend className="sr-only">Qui récupère la commande ?</legend>
                <div className="grid grid-cols-2 gap-1 rounded-full bg-nuit p-1">
                  {([["moi", "Je récupère"], ["proche", "Pour un proche"]] as const).map(([v, texte]) => (
                    <label key={v} className="grid min-h-12 cursor-pointer place-items-center rounded-full px-2 text-center font-bold transition-colors has-checked:bg-creme has-checked:text-prune has-focus-visible:outline-3 has-focus-visible:outline-safran">
                      <input type="radio" name="mode" value={v} checked={mode === v} onChange={() => setMode(v)} className="sr-only" />
                      {texte}
                    </label>
                  ))}
                </div>
              </fieldset>
              <p className="mx-auto mt-4 min-h-[2.8em] max-w-md text-lg leading-snug" aria-live="polite">
                {enProche
                  ? "Tu paies d'où tu es. Ton proche montre le code au magasin et repart avec les courses."
                  : `Tu commandes à ${config.ville}, tu montres ton code au magasin, tu repars avec tes courses.`}
              </p>
              <a href="#magasins" className="bouton mt-4 min-h-14 w-full max-w-md bg-rose text-lg text-texte hover:bg-[#FFA6CA] sm:w-auto sm:px-10">Choisir un magasin</a>
            </TableDeProduits>

            {/* Magasins */}
            <section id="magasins" className="sur-clair bande py-14 md:py-24">
              <h2 className="titre">Magasins à {config.ville}</h2>
              <ul className="mt-7 grid gap-5 md:mt-12 md:grid-cols-3 md:gap-6">
                {magasins.map((m) => {
                  const choisi = m.id === magasinId;
                  return (
                    <li key={m.id} className="flex flex-col overflow-hidden rounded-[2rem]" style={{ background: m.fond }}>
                      <Image3D nom={m.id} largeur={900} hauteur={818} className="mx-auto w-[88%] md:w-full" />
                      <div className={`mt-auto rounded-t-[2rem] p-5 transition-colors md:p-6 ${choisi ? "bg-prune text-creme" : "bg-[#FFE0AE]"}`}>
                        <h3 className="text-[1.75rem] leading-tight font-black">{m.nom}</h3>
                        <p className="text-lg">{m.quartier}</p>
                        <dl className="mt-3 mb-5 grid grid-cols-2 gap-3 leading-snug">
                          <div><dt className="text-sm">Ouvert de</dt><dd className="text-lg font-bold">{m.horaires.replace(/(\d) h/g, "$1\u00a0h")}</dd></div>
                          <div><dt className="text-sm">Prêt en</dt><dd className="text-lg font-bold">{m.delai}</dd></div>
                        </dl>
                        <button
                          type="button"
                          aria-pressed={choisi}
                          aria-label={`${choisi ? "Magasin choisi" : "Choisir"} : ${m.nom}`}
                          onClick={() => choisir(m)}
                          className={`bouton w-full ${choisi ? "bg-safran text-prune" : "bg-prune text-creme hover:bg-nuit"}`}
                        >
                          {choisi ? <><Coche />Magasin choisi</> : "Choisir"}
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* Produits */}
            <section id="produits" className="bande bg-prune py-14 text-creme md:py-24">
              <h2 className="titre text-safran">Produits du quotidien</h2>
              <p className="mt-3 text-lg">
                {magasin ? `Retrait chez ${magasin.nom}, ${magasin.quartier}.` : "Remplis ton panier, tu choisiras le magasin ensuite."}
              </p>
              <div className="mt-7 grid grid-cols-2 gap-3 md:mt-12 md:grid-cols-4 md:gap-5">
                {produits.map((p, i) => carte(p, i === 0))}
              </div>
            </section>

            {/* Étapes */}
            <section className="bande py-14 md:py-24">
              <h2 className="titre">Comment ça marche</h2>
              <ol className="mt-6 grid gap-4 md:mt-8 md:grid-cols-3 md:gap-8">
                {[
                  { image: "choisir", t: "Choisir", d: "Un magasin près de toi ou de ton proche, puis les produits." },
                  { image: "payer", t: "Payer", d: "Par Orange Money, MTN MoMo ou carte bancaire." },
                  { image: "recuperer", t: "Récupérer", d: "Au magasin, avec le code reçu quand la commande est prête." },
                ].map(({ image, t, d }, i) => (
                  <li key={t} className="grid grid-cols-[46%_1fr] items-center gap-4 md:block">
                    <Image3D nom={image} largeur={900} hauteur={900} className="w-full" />
                    <div className="md:mt-2">
                      <h3 className="text-[1.75rem] leading-tight font-black md:text-4xl">{i + 1}. {t}</h3>
                      <p className="mt-1.5 max-w-xs text-lg leading-snug">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Frais */}
            <section className="sur-clair bande bg-safran py-14 md:py-20">
              <h2 className="titre">Les frais, dès maintenant</h2>
              <div className="mt-8 grid gap-9 md:mt-12 md:grid-cols-2 md:gap-12">
                <div>
                  <p className="font-titre text-7xl leading-none font-black tracking-tight md:text-9xl">0&nbsp;FCFA</p>
                  <p className="mt-3 max-w-md text-lg"><strong>Tu paies depuis le Cameroun.</strong> Le prix du magasin, rien de plus.</p>
                </div>
                <div>
                  <p className="font-titre text-7xl leading-none font-black tracking-tight md:text-9xl">{config.fraisFranceEuros}&nbsp;€</p>
                  <p className="mt-3 max-w-md text-lg">
                    <strong>Tu paies depuis la France.</strong> Pour {fcfa(10000)} de courses, tu paies {euros(enEuros(10000))} + {euros(config.fraisFranceEuros)}, soit {euros(enEuros(10000) + config.fraisFranceEuros)}.
                  </p>
                </div>
              </div>
            </section>

            <Installer />

            {/* Partenaires */}
            <section className="bande tissu py-10 text-creme md:py-16">
              <div className="grid items-center gap-4 rounded-[2rem] bg-prune p-6 md:grid-cols-2 md:gap-10 md:rounded-[2.75rem] md:p-14">
                <div>
                  <h2 className="titre text-safran">Vous avez un magasin&nbsp;?</h2>
                  <p className="mt-4 max-w-md text-lg">Recevez des commandes déjà payées. Sans abonnement : une commission seulement quand la commande est récupérée.</p>
                  <button type="button" onClick={() => bientot("Devenir partenaire")} className="bouton mt-6 min-h-14 w-full bg-rose text-lg text-texte hover:bg-[#FFA6CA] sm:w-auto sm:px-10">Devenir partenaire</button>
                </div>
                <Image3D nom="ndolele" largeur={900} hauteur={818} className="-mb-2 w-full" />
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="bande bg-nuit pt-10 pb-[calc(2.5rem+env(safe-area-inset-bottom))] text-creme md:flex md:items-center md:justify-between">
        <p className="font-titre text-4xl font-black">{config.nom}</p>
        <nav aria-label="Pied de page" className="mt-4 -ml-3 grid grid-cols-2 md:mt-0 md:-mr-3 md:flex">
          {["Aide", "Contact", "Conditions", "Confidentialité"].map((l) => (
            <button key={l} type="button" onClick={() => bientot(l)} className="min-h-12 rounded-lg px-3 text-left text-lg underline-offset-4 hover:underline">{l}</button>
          ))}
        </nav>
      </footer>

      <div role="status" className="pointer-events-none fixed inset-x-4 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-30 flex justify-center">
        {message && <p className="rounded-3xl bg-texte px-6 py-3.5 text-center font-semibold text-creme shadow-lg ring-2 ring-safran">{message}</p>}
      </div>
    </>
  );
}
