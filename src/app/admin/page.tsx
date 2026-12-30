import type { Metadata } from "next";
import { Administration } from "@/components/Administration";
import { config } from "@/config";

export const metadata: Metadata = { title: `Administration : ${config.nom}`, robots: { index: false } };

export default function Page() {
  return <Administration />;
}
