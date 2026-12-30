import type { Metadata } from "next";
import { Suspense } from "react";
import { Attente } from "@/components/Champs";
import { PageSuivi } from "@/components/PageSuivi";
import { config } from "@/config";

export const metadata: Metadata = { title: `Suivi de commande : ${config.nom}` };

export default function Page() {
  return <Suspense fallback={<Attente />}><PageSuivi /></Suspense>;
}
