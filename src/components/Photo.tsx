type Props = {
  nom: string;
  /** Photo ajoutée par le magasin, à la place du fichier. */
  src?: string;
  alt: string;
  /** Largeur du grand fichier, en pixels. Le petit fait la moitié. */
  largeur: number;
  hauteur: number;
  /** Place occupée à l'écran, pour que le navigateur prenne le bon fichier. */
  sizes: string;
  /** À mettre pour la photo du haut de page seulement. */
  prioritaire?: boolean;
  className?: string;
};

/** Photo déjà optimisée dans public/images, chargée à l'approche. */
export function Photo({ nom, src, alt, largeur, hauteur, sizes, prioritaire, className }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src ?? `/images/${nom}.webp`}
      srcSet={src ? undefined : `/images/${nom}-petit.webp ${largeur / 2}w, /images/${nom}.webp ${largeur}w`}
      sizes={sizes}
      width={largeur}
      height={hauteur}
      alt={alt}
      loading={prioritaire ? "eager" : "lazy"}
      fetchPriority={prioritaire ? "high" : undefined}
      decoding="async"
      className={`block object-cover ${className ?? ""}`}
    />
  );
}
