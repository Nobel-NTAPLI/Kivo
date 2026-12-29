type Props = { nom: string; largeur: number; hauteur: number; className?: string };

/** Image déjà optimisée dans public/images, en deux tailles, chargée seulement à l'approche. Décorative. */
export function Image3D({ nom, largeur, hauteur, className }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/images/${nom}.webp`}
      srcSet={`/images/${nom}-petit.webp 450w, /images/${nom}.webp 900w`}
      sizes="(min-width: 768px) 33vw, 45vw"
      width={largeur}
      height={hauteur}
      alt=""
      loading="lazy"
      decoding="async"
      className={`block h-auto ${className ?? ""}`}
    />
  );
}
