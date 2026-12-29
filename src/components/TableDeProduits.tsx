import type { CSSProperties, ReactNode } from "react";

/*
 * Les produits posés sur le tissu. Chaque image contient son ombre.
 * l = largeur, x et y = centre, en % de la zone ; r = rotation.
 * Sur téléphone la zone est au-dessus du texte ; sur ordinateur le texte est au centre.
 */
const poses = [
  { nom: "riz", tel: [29, 34, 62], ordi: [11, 27, 31], r: -11 },
  { nom: "huile", tel: [62, 30, 48], ordi: [24, 18, 24], r: 16 },
  { nom: "lait", tel: [86, 27, 58], ordi: [78, 15, 30], r: -9 },
  { nom: "couches", tel: [82, 72, 64], ordi: [90, 30, 33], r: 10 },
  { nom: "tel", tel: [52, 74, 46], ordi: [89, 73, 25], r: -9 },
  { nom: "biscuits", tel: [17, 81, 39], ordi: [9.5, 66, 22], r: 12 },
  { nom: "pates", tel: [2, 60, 48], ordi: [22, 86, 28], r: -58 },
  { nom: "tomate", tel: [99, 48, 40], ordi: [76, 57, 21], r: -18 },
  { nom: "savon", tel: [45, 5, 32], ordi: [75, 88, 18], r: 14 },
  { nom: "savonbleu", tel: null, ordi: [5, 92, 18], r: -20 },
] as const;

export function TableDeProduits({ children }: { children: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-prune text-creme md:grid md:min-h-[clamp(40rem,56vw,56rem)] md:place-items-center md:py-12">
      <div className="tissu relative aspect-[10/8.2] overflow-hidden md:absolute md:inset-0 md:aspect-auto" aria-hidden="true">
        {poses.map(({ nom, tel, ordi, r }, n) => (
          <div
            key={nom}
            className={`absolute top-(--ty) left-(--tx) w-(--tl) -translate-1/2 md:top-(--oy) md:left-(--ox) md:w-(--ol) ${tel ? "" : "hidden md:block"}`}
            style={{ "--tx": `${tel?.[0]}%`, "--ty": `${tel?.[1]}%`, "--tl": `${tel?.[2]}%`, "--ox": `${ordi[0]}%`, "--oy": `${ordi[1]}%`, "--ol": `${ordi[2]}%`, "--r": `${r}deg`, "--n": n } as CSSProperties}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/images/${nom}.webp`}
              srcSet={`/images/${nom}-petit.webp 450w, /images/${nom}.webp 900w`}
              // 0.6 : sur téléphone, une image un peu plus légère que l'écran ne le permet, pour la 3G.
              sizes={`(min-width: 768px) ${ordi[2]}vw, ${Math.round((tel?.[2] ?? 10) * 0.6)}vw`}
              width={900}
              height={900}
              alt=""
              className="pose block h-auto w-full"
            />
          </div>
        ))}
      </div>
      <div className="relative -mt-9 rounded-t-[2.25rem] bg-prune px-5 pt-7 pb-8 text-center md:mt-0 md:w-[min(47%,42rem)] md:rounded-[2.75rem] md:px-[clamp(1.5rem,3.4vw,3.5rem)] md:py-[clamp(1.75rem,3.4vw,3.5rem)] md:shadow-[0_24px_50px_#1d031ccc]">
        {children}
      </div>
    </section>
  );
}
