import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { CSSProperties } from "react";
import { Cadre } from "@/components/Cadre";
import { ServiceWorker } from "@/components/ServiceWorker";
import { config, variablesCouleurs } from "@/config";
import "./globals.css";

const titre = localFont({ src: "../fonts/gabarito.woff2", weight: "400 900", variable: "--police-logo", display: "swap" });
const corps = localFont({ src: "../fonts/figtree.woff2", weight: "300 900", variable: "--police-corps", display: "swap" });

export const metadata: Metadata = {
  title: `${config.nom} : tes courses à récupérer à ${config.ville}`,
  description: config.description,
  applicationName: config.nom,
  appleWebApp: { capable: true, title: config.nom, statusBarStyle: "default" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: config.couleurs.prune, width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" data-scroll-behavior="smooth" className={`${titre.variable} ${corps.variable}`} style={variablesCouleurs as CSSProperties}>
      <body>
        <Cadre>{children}</Cadre>
        <ServiceWorker />
      </body>
    </html>
  );
}
