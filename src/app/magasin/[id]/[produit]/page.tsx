import type { Metadata } from "next";
import { PageProduit } from "@/components/PageProduit";
import { config } from "@/config";
import { magasins, produitsDe, trouverMagasin } from "@/donnees";

type Props = { params: Promise<{ id: string; produit: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => magasins.flatMap((m) => produitsDe(m).map((p) => ({ id: m.id, produit: p.id })));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, produit } = await params;
  const m = trouverMagasin(id);
  const p = m && produitsDe(m).find((x) => x.id === produit);
  return { title: `${p?.nom}, ${m?.nom} : ${config.nom}` };
}

export default async function Page({ params }: Props) {
  return <PageProduit {...await params} />;
}
