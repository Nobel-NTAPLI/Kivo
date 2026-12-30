import type { Metadata } from "next";
import { EspaceMagasin } from "@/components/EspaceMagasin";
import { config } from "@/config";

export const metadata: Metadata = { title: `Espace magasin : ${config.nom}` };

export default function Page() {
  return <EspaceMagasin />;
}
