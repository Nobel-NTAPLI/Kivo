/** Données d'exemple : magasins, produits et prix fictifs. */
export const rayons = ["Épicerie", "Petit-déjeuner", "Hygiène et maison"] as const;
export type Rayon = (typeof rayons)[number];

const catalogue = {
  riz: { nom: "Riz parfumé", format: "Sac de 5 kg", rayon: "Épicerie", motsCles: "céréale" },
  huile: { nom: "Huile végétale", format: "Bidon de 5 L", rayon: "Épicerie", motsCles: "cuisine friture" },
  pates: { nom: "Spaghetti", format: "Paquet de 500 g", rayon: "Épicerie", motsCles: "pâtes" },
  farine: { nom: "Farine de blé", format: "Sachet de 1 kg", rayon: "Épicerie", motsCles: "beignet gâteau" },
  sucre: { nom: "Sucre en morceaux", format: "Boîte de 1 kg", rayon: "Épicerie", motsCles: "carreaux" },
  sardines: { nom: "Sardines à l'huile", format: "Boîte de 125 g", rayon: "Épicerie", motsCles: "poisson conserve" },
  sel: { nom: "Sel de cuisine", format: "Sachet de 1 kg", rayon: "Épicerie", motsCles: "assaisonnement" },
  lait: { nom: "Lait en poudre", format: "Sachet de 400 g", rayon: "Petit-déjeuner", motsCles: "" },
  cafe: { nom: "Café soluble", format: "Pot de 100 g", rayon: "Petit-déjeuner", motsCles: "" },
  biscuits: { nom: "Biscuits", format: "Paquet de 200 g", rayon: "Petit-déjeuner", motsCles: "goûter gâteau" },
  savon: { nom: "Savon de ménage", format: "Pain de 400 g", rayon: "Hygiène et maison", motsCles: "lessive" },
  papier: { nom: "Papier toilette", format: "Lot de 6 rouleaux", rayon: "Hygiène et maison", motsCles: "hygiénique" },
  dentifrice: { nom: "Dentifrice", format: "Tube de 75 ml", rayon: "Hygiène et maison", motsCles: "dents" },
} satisfies Record<string, { nom: string; format: string; rayon: Rayon; motsCles: string }>;

export type ProduitId = keyof typeof catalogue;
export type Produit = { id: ProduitId; nom: string; format: string; rayon: Rayon; motsCles: string; prix: number; epuise: boolean; photo?: string };
/** Ce qu'un magasin a changé dans son espace, par rapport aux données de départ. */
export type Ajustements = Partial<Record<ProduitId, { prix?: number; epuise?: boolean; photo?: string }>>;

export type Magasin = {
  id: string;
  nom: string;
  quartier: string;
  /** Heures d'ouverture et de fermeture. */
  ouvre: number;
  ferme: number;
  /** Temps de préparation, en minutes. */
  preparation: number;
  /** Prix en FCFA. Un produit absent d'ici n'est pas vendu par ce magasin. */
  prix: Partial<Record<ProduitId, number>>;
  epuises: ProduitId[];
};

export const magasins: Magasin[] = [
  {
    id: "soleya", nom: "Épicerie Soleya", quartier: "Bastos", ouvre: 8, ferme: 21, preparation: 120,
    prix: { riz: 4500, huile: 7500, pates: 500, farine: 650, sucre: 1000, sardines: 600, sel: 250, lait: 2600, cafe: 2200, biscuits: 750, savon: 450, papier: 1500, dentifrice: 900 },
    epuises: ["farine"],
  },
  {
    id: "ndolele", nom: "Marché Ndolélé", quartier: "Essos", ouvre: 7, ferme: 22, preparation: 180,
    prix: { riz: 4300, huile: 7200, pates: 450, farine: 600, sucre: 950, sardines: 550, sel: 200, lait: 2500, biscuits: 700, savon: 400, papier: 1400 },
    epuises: [],
  },
  {
    id: "kamoa", nom: "Supérette Kamoa", quartier: "Biyem-Assi", ouvre: 8, ferme: 20, preparation: 90,
    prix: { riz: 4600, huile: 7600, pates: 500, sucre: 1000, sardines: 600, lait: 2700, cafe: 2300, biscuits: 800, savon: 450, dentifrice: 950 },
    epuises: ["savon"],
  },
];

export const trouverMagasin = (id: string | null) => magasins.find((m) => m.id === id);

/** Les produits vendus par un magasin, avec ses prix, dans l'ordre du catalogue. */
export const produitsDe = (m: Magasin, ajustements: Ajustements = {}): Produit[] =>
  (Object.keys(catalogue) as ProduitId[]).flatMap((id) => {
    const prix = m.prix[id];
    return prix === undefined ? [] : [{ id, ...catalogue[id], prix, epuise: m.epuises.includes(id), ...ajustements[id] }];
  });
