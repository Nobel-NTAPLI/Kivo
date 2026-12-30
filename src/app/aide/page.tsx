import type { Metadata } from "next";
import Link from "next/link";
import { config } from "@/config";
import { euros } from "@/format";

export const metadata: Metadata = { title: `Aide : ${config.nom}` };

const parties: [string, [string, string][]][] = [
  ["Commander", [
    ["Puis-je commander dans deux magasins à la fois ?", "Non, une commande se retire dans un seul magasin. Passe deux commandes si tu veux acheter dans deux magasins."],
    ["Faut-il un compte ?", "Non. Un compte sert à retrouver tes commandes et à garder le numéro de tes proches."],
    ["Et si un produit manque ?", "Le magasin le signale pendant la préparation. Tu paies seulement ce que tu reçois, le reste est remboursé."],
  ]],
  ["Payer", [
    ["Comment payer ?", "Au Cameroun, avec Orange Money ou MTN MoMo. Depuis la France, par carte bancaire."],
    ["Combien coûte le service ?", `Rien au Cameroun : tu paies le prix du magasin. Depuis la France, ${euros(config.fraisFranceEuros)} par commande, affichés avant de payer.`],
  ]],
  ["Récupérer", [
    ["Quand arrive le code ?", "Quand le magasin a tout préparé. Il s'affiche dans le suivi de ta commande, et tu peux l'envoyer à ton proche par WhatsApp."],
    ["Que faut-il montrer au magasin ?", "Le code à 4 chiffres, et donner le nom écrit sur la commande. Le code ne sert qu'une fois."],
    ["Et si je suis en retard ?", `Le magasin garde ta commande ${config.gardeHeures} heures après le créneau choisi.`],
  ]],
  ["Annuler et être remboursé", [
    ["Puis-je annuler ?", "Oui, tant que le magasin n'a pas commencé la préparation. Ouvre ta commande et touche « Annuler la commande »."],
    ["Comment suis-je remboursé ?", "Sur le moyen de paiement utilisé : ton compte Mobile Money ou ta carte."],
    ["Il y a un problème avec mes courses", "Ouvre ta commande et touche « Signaler un problème ». Vérifie si possible les produits avant de quitter le magasin."],
  ]],
];

export default function Page() {
  return (
    <main className="bande py-9 pb-16 md:py-16">
      <h1 className="titre text-prune">Aide</h1>
      <div className="mt-8 grid gap-10 md:mt-12 md:grid-cols-2 md:gap-x-16">
        {parties.map(([titre, questions]) => (
          <section key={titre}>
            <h2 className="sous-titre">{titre}</h2>
            <div className="mt-2">
              {questions.map(([q, r]) => (
                <details key={q} className="group border-b border-texte/15">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-2 font-semibold [&::-webkit-details-marker]:hidden">{q}<span aria-hidden="true" className="text-2xl leading-none text-fuchsia transition-transform group-open:rotate-45">+</span></summary>
                  <p className="pb-4 leading-relaxed">{r}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
      <p className="mt-12">Tu ne trouves pas ? <Link href="/contact" className="font-semibold text-prune underline underline-offset-4">Écris-nous</Link>.</p>
    </main>
  );
}
