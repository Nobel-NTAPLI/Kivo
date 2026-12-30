import type { MetadataRoute } from "next";
import { config } from "@/config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: `${config.nom}, courses à récupérer`,
    short_name: config.nom,
    description: config.description,
    lang: "fr",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: config.couleurs.prune,
    theme_color: config.couleurs.prune,
    icons: [
      { src: "/icone-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icone-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icone-masque-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
