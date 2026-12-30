import type { Metadata } from "next";
import { ProduitsMagasin } from "@/components/ProduitsMagasin";
import { config } from "@/config";

export const metadata: Metadata = { title: `Produits, espace magasin : ${config.nom}` };

export default function Page() {
  return <ProduitsMagasin />;
}
