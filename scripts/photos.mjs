// Prépare les photos du dossier photos/ pour le site : recadrage, deux tailles, format WebP.
// Usage : npm run photos
import { mkdir, readdir } from "node:fs/promises";
import sharp from "sharp";

const formats = {
  "hero-moi": [1500, 1339], "hero-proche": [1500, 1339],
  soleya: [1000, 750], ndolele: [1000, 750], kamoa: [1000, 750],
  riz: [800, 800], huile: [800, 800], lait: [800, 800], savon: [800, 800], pates: [800, 800],
  farine: [800, 800], sucre: [800, 800], sardines: [800, 800], sel: [800, 800],
  cafe: [800, 800], biscuits: [800, 800], papier: [800, 800], dentifrice: [800, 800],
  choisir: [1000, 1000], payer: [1000, 1000], recuperer: [1000, 1000],
  commercant: [1300, 1130],
};

await mkdir("public/images", { recursive: true });
let faites = 0;
for (const fichier of await readdir("photos")) {
  const m = fichier.match(/^(.+)\.(jpe?g|png|webp)$/i);
  if (!m) continue;
  const nom = m[1].toLowerCase();
  const format = formats[nom];
  if (!format) {
    console.warn(`Ignorée : ${fichier}. Noms possibles : ${Object.keys(formats).join(", ")}`);
    continue;
  }
  const [l, h] = format;
  for (const [suffixe, part] of [["", 1], ["-petit", 0.5]]) {
    await sharp(`photos/${fichier}`)
      .rotate() // sens de l'appareil photo
      .resize(Math.round(l * part), Math.round(h * part), { fit: "cover", position: "attention" })
      .webp({ quality: 72 })
      .toFile(`public/images/${nom}${suffixe}.webp`);
  }
  const { width = 0, height = 0 } = await sharp(`photos/${fichier}`).metadata();
  if (Math.min(width, height) < Math.min(l, h)) console.warn(`${fichier} est petite (${width} × ${height}), elle risque d'être floue.`);
  faites++;
}
console.log(`${faites} photo(s) prête(s) dans public/images.`);
