# KIVO

Commande de courses en ligne à Yaoundé, retrait en magasin avec un code. Démo : magasins et prix fictifs.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # version finale
```

- `src/config.ts` : nom, couleurs, taux de change, frais
- `src/donnees.ts` : magasins et produits d'exemple
- `src/components/Accueil.tsx` : page d'accueil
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
- `choisir` : https://www.pexels.com/photo/27398372/
- `payer` : https://www.pexels.com/photo/4560063/
- `recuperer` : https://www.pexels.com/photo/13432287/
- `commercant` : https://www.pexels.com/photo/30020992/
