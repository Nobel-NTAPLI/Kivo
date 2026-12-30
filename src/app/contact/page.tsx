import type { Metadata } from "next";
import Link from "next/link";
import { FormulaireDemande } from "@/components/FormulaireDemande";
import { config } from "@/config";

export const metadata: Metadata = { title: `Contact : ${config.nom}` };

export default function Page() {
  return (
    <main className="bg-sable">
      <div className="bande grid gap-8 py-9 pb-14 md:grid-cols-2 md:gap-16 md:py-16">
        <div>
          <h1 className="titre text-prune">Nous écrire</h1>
          <p className="mt-3 max-w-md md:text-lg">Une question sur une commande ? Regarde d&apos;abord l&apos;<Link href="/aide" className="font-semibold text-prune underline underline-offset-4">aide</Link>. Pour un problème de retrait, ouvre ta <Link href="/suivi" className="font-semibold text-prune underline underline-offset-4">commande</Link> et touche « Signaler un problème ».</p>
        </div>
        <FormulaireDemande type="contact" bouton="Envoyer" merci="Merci, ton message est noté." questions={[
          { nom: "nom", titre: "Ton nom", auto: "name" },
          { nom: "tel", titre: "Ton numéro de téléphone", tel: true, auto: "tel" },
          { nom: "commande", titre: "Numéro de commande", facultatif: true },
          { nom: "message", titre: "Ton message", long: true },
        ]} />
      </div>
    </main>
  );
}
