import type { Metadata } from "next";
import Link from "next/link";
import { FormulaireDemande } from "@/components/FormulaireDemande";
import { Logo } from "@/components/Logo";
import { Photo } from "@/components/Photo";
import { config } from "@/config";
import { fcfa } from "@/format";

export const metadata: Metadata = { title: `Devenir partenaire : ${config.nom}`, description: "Recevez des commandes déjà payées, à retirer dans votre magasin." };

const vente = 20_000;
const taux = `${config.commission * 100} %`.replace(" ", "\u00a0");

export default function Page() {
  return (
    <main>
      <section className="grid bg-safran md:grid-cols-[1.08fr_1fr]">
        <Photo nom="commercant" alt="Un commerçant souriant devant les rayons de sa boutique" largeur={1300} hauteur={1130} sizes="(min-width: 768px) 50vw, 60vw" prioritaire className="h-64 w-full object-[50%_30%] md:order-2 md:h-full md:max-h-[34rem]" />
        <div className="px-5 py-10 md:self-center md:py-16 md:pr-16 md:pl-[max(1.25rem,calc((100vw-76rem)/2))]">
          <h1 className="text-[clamp(2rem,10vw,3.5rem)] leading-[1.06] font-extrabold tracking-[-0.025em] text-prune md:text-[clamp(3rem,5.4vw,5rem)] md:leading-none">Des commandes déjà payées</h1>
          <p className="mt-4 max-w-md md:text-lg">Vos clients commandent en ligne, au Cameroun ou depuis la France. Vous préparez, ils viennent chercher.</p>
          <a href="#demande" className="bouton mt-6 min-h-14 w-full max-w-md bg-fuchsia text-lg text-white hover:bg-prune">Proposer mon magasin</a>
        </div>
      </section>

      <section className="bande py-12 md:py-20">
        <h2 className="titre">Une commande, trois gestes</h2>
        <ol className="mt-6 grid gap-7 md:mt-9 md:grid-cols-3 md:gap-10">
          {([
            ["Préparer", "La commande arrive déjà payée. Vous rassemblez les produits. S'il en manque un, vous le signalez et le client est remboursé."],
            ["Toucher « Prête »", "Le client ou son proche reçoit un code de retrait. Vous pouvez ajouter une photo du panier."],
            ["Vérifier le code", "La personne donne son code, vous le tapez, son nom s'affiche. Vous remettez les courses."],
          ] as const).map(([t, d], i) => (
            <li key={t} className="border-t-4 border-prune pt-4"><h3 className="text-2xl leading-tight font-bold"><span className="text-fuchsia">{i + 1}.</span> {t}</h3><p className="mt-2 leading-normal">{d}</p></li>
          ))}
        </ol>
        <Link href="/espace-magasin" className="bouton mt-8 text-prune ring-2 ring-prune ring-inset hover:bg-prune hover:text-white">Essayer l&apos;espace magasin</Link>
      </section>

      <section className="bande bg-sable py-12 md:grid md:grid-cols-2 md:items-center md:gap-16 md:py-20">
        <div>
          <h2 className="titre">{taux}, seulement si c&apos;est vendu</h2>
          <p className="mt-3 max-w-md md:text-lg">Pas d&apos;abonnement ni de frais d&apos;entrée. La commission est comptée quand la commande est récupérée.</p>
        </div>
        <div className="dentele mt-7 bg-white px-5 pt-5 md:mt-0">
          <h3 className="text-lg font-bold">Exemple pour une commande</h3>
          <dl className="mt-3 border-t-2 border-dashed border-texte/30 pt-3 tabular-nums">
            <div className="flex justify-between gap-3 py-0.5"><dt>Courses du client</dt><dd>{fcfa(vente)}</dd></div>
            <div className="flex justify-between gap-3 py-0.5"><dt>Commission {config.nom}</dt><dd>− {fcfa(vente * config.commission)}</dd></div>
            <div className="mt-3 border-t-2 border-dashed border-texte/30 pt-3"><dt className="font-bold">Vous recevez</dt><dd className="mt-1 text-[2rem] leading-none font-extrabold tracking-[-0.025em] whitespace-nowrap">{fcfa(vente * (1 - config.commission))}</dd></div>
          </dl>
        </div>
      </section>

      <section id="demande" className="bande sur-sombre grid gap-8 bg-prune py-12 text-white md:grid-cols-2 md:gap-16 md:py-20">
        <div>
          <Logo clair className="mb-6 h-14 w-auto md:h-20" />
          <h2 className="titre">Parlons de votre magasin</h2>
          <p className="mt-3 max-w-md text-white/90 md:text-lg">On commence à {config.ville}, avec les produits secs du quotidien : riz, huile, sucre, savon.</p>
        </div>
        <FormulaireDemande vous type="partenaire" bouton="Envoyer ma demande" merci="Merci, votre demande est notée." questions={[
          { nom: "magasin", titre: "Nom du magasin", auto: "organization" },
          { nom: "quartier", titre: "Quartier" },
          { nom: "responsable", titre: "Votre nom", auto: "name" },
          { nom: "tel", titre: "Votre numéro de téléphone", tel: true, auto: "tel" },
          { nom: "message", titre: "Comment suivez-vous votre stock ?", long: true, facultatif: true },
        ]} />
      </section>
    </main>
  );
}
