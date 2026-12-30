import type { Metadata } from "next";
import { Texte } from "@/components/Texte";
import { config } from "@/config";
import { euros } from "@/format";

export const metadata: Metadata = { title: `Conditions : ${config.nom}` };

export default function Page() {
  return (
    <Texte
      titre="Conditions"
      intro={<p><strong>Texte provisoire de la démo.</strong> Aucune vraie vente n&apos;a lieu sur ce site. Ces règles décrivent le service prévu et seront relues par un professionnel avant l&apos;ouverture.</p>}
      parties={[
        ["Le service", <p key="1">{config.nom} permet de commander des courses en ligne dans un magasin de {config.ville} et de les y récupérer. Les produits sont vendus par le magasin choisi, au prix affiché.</p>],
        ["Prix et frais", <p key="1">Les prix sont en francs CFA. Le service est gratuit pour un paiement depuis le Cameroun. Pour un paiement depuis la France, {euros(config.fraisFranceEuros)} s&apos;ajoutent à chaque commande. L&apos;équivalent en euros suit le taux fixe de 1 € pour {String(config.fcfaParEuro).replace(".", ",")} FCFA.</p>],
        ["Retrait", <p key="1">La commande est remise à la personne qui donne le code et le nom écrit sur la commande. Le code ne sert qu&apos;une fois. Le magasin garde la commande {config.gardeHeures} heures après le créneau choisi.</p>],
        ["Produit manquant", <p key="1">Un produit payé mais indisponible est remboursé. Si tout manque, la commande est annulée et remboursée en entier, frais compris.</p>],
        ["Annulation", <p key="1">Tu peux annuler tant que le magasin n&apos;a pas commencé la préparation. Tu es alors remboursé en entier.</p>],
        ["Produits non proposés", <p key="1">Au départ : pas de produits frais ou surgelés, d&apos;alcool, de médicaments ni de lait infantile.</p>],
      ]}
    />
  );
}
