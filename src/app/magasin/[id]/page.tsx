import type { Metadata } from "next";
import { PageMagasin } from "@/components/PageMagasin";
import { config } from "@/config";
import { magasins, trouverMagasin } from "@/donnees";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => magasins.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = trouverMagasin((await params).id);
  return { title: `${m?.nom}, ${m?.quartier} : ${config.nom}` };
}

export default async function Page({ params }: Props) {
  return <PageMagasin id={(await params).id} />;
}
