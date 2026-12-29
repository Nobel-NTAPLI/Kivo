/** Données d'exemple : magasins et prix fictifs. */
export type ProduitId = "riz" | "huile" | "lait" | "savon" | "couches";

export type Produit = {
  id: ProduitId;
  nom: string;
  format: string;
  prix: number;
  motsCles: string;
};

export type Magasin = {
  id: string;
  nom: string;
  quartier: string;
  horaires: string;
  delai: string;
  epuises: ProduitId[];
};

export const produits: Produit[] = [
  { id: "riz", nom: "Riz parfumé", format: "Sac de 5 kg", prix: 4500, motsCles: "épicerie céréale" },
  { id: "huile", nom: "Huile végétale", format: "Bouteille de 1 L", prix: 1500, motsCles: "épicerie cuisine" },
  { id: "lait", nom: "Lait en poudre", format: "Boîte de 400 g", prix: 2600, motsCles: "petit-déjeuner" },
  { id: "savon", nom: "Savon de ménage", format: "Lot de 2 pains de 400 g", prix: 900, motsCles: "hygiène maison lessive" },
  { id: "couches", nom: "Couches bébé", format: "Taille 3, paquet de 40", prix: 6500, motsCles: "hygiène bébé" },
];

export const magasins: Magasin[] = [
  { id: "soleya", nom: "Épicerie Soleya", quartier: "Bastos", horaires: "8 h à 21 h", delai: "2 h", epuises: [] },
  { id: "ndolele", nom: "Marché Ndolélé", quartier: "Essos", horaires: "7 h à 22 h", delai: "3 h", epuises: [] },
  { id: "kamoa", nom: "Supérette Kamoa", quartier: "Biyem-Assi", horaires: "8 h à 20 h", delai: "1 h 30", epuises: ["savon"] },
];
