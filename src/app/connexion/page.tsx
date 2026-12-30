import type { Metadata } from "next";
import { PageConnexion } from "@/components/PageCompte";
import { config } from "@/config";

export const metadata: Metadata = { title: `Connexion : ${config.nom}` };

export default function Page() {
  return <PageConnexion />;
}
