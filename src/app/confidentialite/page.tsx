import type { Metadata } from "next";
import { Texte } from "@/components/Texte";
import { config } from "@/config";

export const metadata: Metadata = { title: `Confidentialité : ${config.nom}` };

export default function Page() {
  return (
    <Texte
      titre="Confidentialité"
      intro={<p><strong>Dans cette démo, tout reste sur ton appareil.</strong> {config.nom} n&apos;a pas encore de serveur : ce que tu écris n&apos;est envoyé à personne. Ce texte sera complété et relu par un professionnel avant l&apos;ouverture.</p>}
      parties={[
        ["Ce que le site garde sur ton appareil", <ul key="1" className="list-disc pl-5"><li>ton panier et tes commandes d&apos;essai</li><li>ton nom, ton numéro et ceux de tes proches, si tu les écris</li><li>les messages et les photos ajoutés dans la démo</li></ul>],
        ["Ce que le site ne demande jamais", <p key="1">Ton code secret Mobile Money. Le numéro de ta carte sera demandé par le prestataire de paiement, sur sa propre page.</p>],
        ["Suivi et publicité", <p key="1">Pas de publicité, pas d&apos;outil qui te suit d&apos;un site à l&apos;autre.</p>],
        ["WhatsApp", <p key="1">Si tu touches « Envoyer le code sur WhatsApp », le message et le numéro de ton proche passent par WhatsApp. Rien ne part sans ton accord.</p>],
        ["Tout effacer", <p key="1">Efface les données de ce site dans les réglages de ton navigateur : il ne restera rien.</p>],
      ]}
    />
  );
}
