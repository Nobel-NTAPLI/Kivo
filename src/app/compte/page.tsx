import type { Metadata } from "next";
import { PageCompte } from "@/components/PageCompte";
import { config } from "@/config";

export const metadata: Metadata = { title: `Mon compte : ${config.nom}` };

export default function Page() {
  return <PageCompte />;
}
