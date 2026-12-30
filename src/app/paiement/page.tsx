import type { Metadata } from "next";
import { PagePaiement } from "@/components/PagePaiement";
import { config } from "@/config";

export const metadata: Metadata = { title: `Paiement : ${config.nom}` };

export default function Page() {
  return <PagePaiement />;
}
