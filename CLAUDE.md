# KIVO

Commande de courses en ligne à Yaoundé, paiement en ligne, retrait en magasin avec un code. Projet personnel de Nobel, au stade de la démo. Lui répondre en français, simplement.

## Méthode
- Une seule page à la fois. Attendre l'accord de Nobel avant la suivante.
- Mobile d'abord (390 px), puis ordinateur (1280 px).
- Vérifier avec `npx tsc --noEmit` et `npm run build`.

## Technique
Next.js 16 (App Router), React 19, TypeScript, Tailwind 4. Site installable (PWA), pas d'app Play Store au départ. Pas encore de serveur ni de base de données : les données d'exemple sont dans `src/donnees.ts`.
- `src/config.ts` : nom, couleurs, taux de change, frais.
- `src/components/Etat.tsx` : panier et mode, gardés dans `localStorage`.
- `src/components/Cadre.tsx` : en-tête, pied de page, panier, messages.
- `src/components/Logo.tsx` : logo de Nobel, à ne pas redessiner. `clair` pour un fond sombre.
- `public/sw.js` : ouverture hors ligne. Ajouter les nouvelles pages à la liste et changer le numéro de `CACHE`.

## Parcours décidé
1. L'accueil présente les magasins, jamais des produits à vendre.
2. Un clic sur un magasin ouvre sa page : on y voit ses produits et on les ajoute au panier.
3. Panier, paiement, puis code de retrait à montrer au magasin.
- « Pour un proche » : la personne paie d'où elle est, les prix s'affichent aussi en euros.

Choix de Claude, à confirmer par Nobel : un panier ne concerne qu'un seul magasin ; chaque magasin a ses prix.

## Paiement
Orange Money et MTN MoMo au Cameroun, carte bancaire pour la diaspora. Le prestataire carte n'est pas choisi. Dans la démo, les paiements sont simulés.

## Style
- Couleurs prune, safran et fuchsia. Titres très gros, prix en étiquettes de rayon, frais en reçus de caisse, code sur un ticket.
- Vraies photos seulement : pas de rendu 3D ni de dessins. Nobel fournit les photos (`photos/LISEZ-MOI.md`, puis `npm run photos`). Celles en place sont provisoires.
- Tutoiement pour les clients, vouvoiement pour les magasins.
- Boutons d'au moins 44 px, images légères pour la 3G.
- Pas de faux avis, de faux chiffres ni de logos de vrais magasins. La démo dit que les magasins et les prix sont fictifs.

## État
Faits : accueil, page Magasin, panier en fenêtre. Pas faits : paiement, code de retrait, connexion, espace magasin, pages du pied de page (elles disent « bientôt disponible »).
