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
- `src/components/Dessins.tsx` : illustrations provisoires, à remplacer par des photos
- `src/app/manifest.ts` et `public/sw.js` : installation sur l'écran d'accueil et ouverture hors ligne

L'installation demande une adresse en HTTPS (ou `localhost`), avec la version finale (`npm run build && npm start`).
Si le nom change, refaire aussi les icônes PNG de `public/` et `src/app/`.
