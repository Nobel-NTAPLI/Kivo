import type { SVGProps } from "react";

const Icone = (p: SVGProps<SVGSVGElement>) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p} />
);

export const Loupe = () => <Icone><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></Icone>;
export const Panier = () => <Icone><path d="M3 10h18l-2 10H5L3 10Z" /><path d="m8 10 3-6M16 10l-3-6M9 14v3M15 14v3" /></Icone>;
export const Compte = () => <Icone><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4.500 4-6 8-6s7 1.500 8 6" /></Icone>;
export const Croix = () => <Icone><path d="m6 6 12 12M18 6 6 18" /></Icone>;
export const Plus = () => <Icone><path d="M12 5v14M5 12h14" /></Icone>;
export const Moins = () => <Icone><path d="M5 12h14" /></Icone>;
export const Coche = () => <Icone><path d="m5 12.500 4.500 4.500L19 7.500" /></Icone>;
export const Retour = () => <Icone><path d="M19 12H5m6-6-6 6 6 6" /></Icone>;
