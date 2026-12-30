import type { Metadata } from "next";
import { PageRetrait } from "@/components/PageRetrait";
import { config } from "@/config";

export const metadata: Metadata = { title: `Panier et retrait : ${config.nom}` };

export default function Page() {
  return <PageRetrait />;
}
