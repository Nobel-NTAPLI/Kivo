# KIVO

Commande de courses en ligne à Yaoundé, retrait en magasin avec un code. Démo : magasins et prix fictifs.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # version finale
```

- `src/config.ts` : nom, couleurs, taux de change, frais
- `src/donnees.ts` : magasins et produits d'exemple
- `src/components/Accueil.tsx` : page d'accueil, on y choisit son magasin
- `src/components/PageMagasin.tsx` : page d'un magasin (`/magasin/soleya`), ses produits et ses prix
- `src/commandes.ts` : commandes, comptes et réglages des magasins, gardés dans le navigateur
- `src/components/PageRetrait.tsx`, `PagePaiement.tsx`, `PageSuivi.tsx` : de la commande au code de retrait
- `src/components/EspaceMagasin.tsx`, `ProduitsMagasin.tsx` : côté magasin (`/espace-magasin`)
- `src/components/Administration.tsx` : côté équipe (`/admin`)
- `src/components/Etat.tsx` : panier (un seul magasin à la fois), gardé sur le téléphone
- `public/images/` : photos en deux tailles, voir « Photos »
- `src/app/manifest.ts` et `public/sw.js` : installation sur l'écran d'accueil et ouverture hors ligne

L'installation demande une adresse en HTTPS (ou `localhost`), avec la version finale (`npm run build && npm start`).
Si le nom change, refaire aussi les icônes PNG de `public/` et `src/app/`.

## Photos

Photos Pexels, utilisables sans crédit obligatoire selon la [licence Pexels](https://www.pexels.com/license/). Les personnes et marques visibles ne cautionnent pas KIVO : ne pas le laisser entendre. Photos provisoires : pour mettre les tiennes, voir `photos/LISEZ-MOI.md`.

- `hero-moi` : https://www.pexels.com/photo/30688912/
- `hero-proche` : https://www.pexels.com/photo/5711715/
- `soleya` : https://www.pexels.com/photo/40240966/
- `ndolele` : https://www.pexels.com/photo/40414759/
- `kamoa` : https://www.pexels.com/photo/21582444/
- `riz` : https://www.pexels.com/photo/31555433/
- `huile` : https://www.pexels.com/photo/12284682/
- `lait` : https://www.pexels.com/photo/12625114/
- `savon` : https://www.pexels.com/photo/7615872/
- `pates` : https://www.pexels.com/photo/4039704/
- `farine` : https://www.pexels.com/photo/17236203/
- `sucre` : https://www.pexels.com/photo/2523659/
- `sardines` : https://www.pexels.com/photo/13499754/
- `sel` : https://www.pexels.com/photo/6690894/
- `cafe` : https://www.pexels.com/photo/35797060/
- `biscuits` : https://www.pexels.com/photo/4110541/
- `papier` : https://www.pexels.com/photo/3958197/
- `dentifrice` : https://www.pexels.com/photo/4465127/
- `choisir` : https://www.pexels.com/photo/27398372/
- `payer` : https://www.pexels.com/photo/4560063/
- `recuperer` : https://www.pexels.com/photo/13432287/
- `commercant` : https://www.pexels.com/photo/30020992/
