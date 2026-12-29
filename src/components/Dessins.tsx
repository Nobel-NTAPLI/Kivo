import type { ProduitId } from "@/donnees";

/*
 * Dessins vectoriels provisoires, sans marque. Ils pèsent quelques Ko.
 * Lumière en haut à gauche, ombre à droite. Chaque produit tient dans 200 × 220.
 */
const V = "var(--c-vert)";
const M = "var(--c-mangue)";
const police = { fontFamily: "var(--font-titre)", fontWeight: 800 } as const;

export function Riz() {
  return (
    <>
      <path d="M44 30c-4 26-20 62-20 112 0 34 6 58 16 66 30 6 90 6 120 0 10-8 16-32 16-66 0-50-16-86-20-112Z" fill="#FBF4E2" />
      <path d="M156 30c4 26 20 62 20 112 0 34-6 58-16 66-14 3-34 4-54 4 34-30 46-100 32-182Z" fill="#E7D9B7" />
      <path d="M40 20c20-7 100-7 120 0l-4 18c-30 5-82 5-112 0Z" fill="#EFE3C4" />
      <path d="M46 33c30 5 78 5 108 0" fill="none" stroke="#C0392B" strokeWidth="3" strokeDasharray="7 5" />
      <path d="M27 104c46 9 100 9 146 0 2 12 3 26 3 38 0 10-1 20-2 28-48 8-100 8-148 0-1-8-2-18-2-28 0-12 1-26 3-38Z" fill={V} />
      <path d="M173 104c2 12 3 26 3 38 0 10-1 20-2 28-15 3-31 4-47 5 8-20 12-43 13-67 11-1 22-2 33-4Z" fill="#0B3D26" />
      <text x="98" y="142" textAnchor="middle" fontSize="38" fill="#fff" style={police}>RIZ</text>
      <text x="98" y="162" textAnchor="middle" fontSize="16" fill={M} style={police}>parfumé 5 kg</text>
      <g fill="#fff" stroke="#D9C693" strokeWidth="1.500">
        <ellipse cx="82" cy="72" rx="13" ry="5" transform="rotate(-28 82 72)" />
        <ellipse cx="104" cy="82" rx="13" ry="5" transform="rotate(14 104 82)" />
        <ellipse cx="112" cy="62" rx="13" ry="5" transform="rotate(-62 112 62)" />
      </g>
    </>
  );
}

export function Huile() {
  return (
    <>
      <rect x="82" y="6" width="36" height="24" rx="5" fill="#C0392B" />
      <path d="M106 6h7a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5h-7Z" fill="#932A1F" />
      <path d="M85 30h30v18c0 14 27 20 27 46v104c0 9-6 14-14 14H72c-8 0-14-5-14-14V94c0-26 27-32 27-46Z" fill="#F6C443" />
      <path d="M115 48c0 14 27 20 27 46v104c0 9-6 14-14 14h-16c8-4 11-9 11-18V98c0-24-18-28-18-46V30h10Z" fill="#DD9E1C" />
      <path d="M70 92c1-12 8-17 14-24" fill="none" stroke="#FFF0BE" strokeWidth="6" strokeLinecap="round" />
      <path d="M58 108h84v68H58Z" fill="#fff" />
      <path d="M123 108h19v68h-19Z" fill="#E6E9E4" />
      <path d="M94 116c10 10 14 16 14 22a14 14 0 0 1-28 0c0-6 4-12 14-22Z" fill={M} />
      <text x="95" y="169" textAnchor="middle" fontSize="16" fill={V} style={police}>HUILE</text>
    </>
  );
}

export function Lait() {
  return (
    <>
      <path d="M38 50h124v146c0 9-28 16-62 16s-62-7-62-16Z" fill="#2C6FB7" />
      <path d="M130 50h32v146c0 6-13 11-32 14Z" fill="#1E5490" />
      <path d="M38 74c30 12 94 12 124 0v30c-34 34-78-4-124 22Z" fill="#fff" />
      <path d="M130 81c12-2 24-4 32-7v30c-10 10-21 14-32 15Z" fill="#DCE6EF" />
      <ellipse cx="100" cy="50" rx="66" ry="17" fill="#C9D1D6" />
      <ellipse cx="100" cy="46" rx="66" ry="17" fill={M} />
      <ellipse cx="100" cy="45" rx="55" ry="12" fill="#FFC760" />
      <text x="96" y="158" textAnchor="middle" fontSize="36" fill="#fff" style={police}>LAIT</text>
      <text x="96" y="180" textAnchor="middle" fontSize="16" fill="#fff" style={police}>en poudre</text>
      <path d="M48 130v58" stroke="#6FA4DC" strokeWidth="5" strokeLinecap="round" />
    </>
  );
}

export function Savon() {
  return (
    <>
      <path d="m20 150 22-20h138l-14 20Z" fill="#E9CF8C" />
      <path d="M20 150h146v56a6 6 0 0 1-6 6H26a6 6 0 0 1-6-6Z" fill="#D6B563" />
      <path d="m166 150 14-20v54l-14 24Z" fill="#AD8A3C" />
      <path d="m34 80 26-20h122l-16 20Z" fill="#F6E3AE" />
      <path d="M34 80h132v50H34Z" fill="#E6C97A" />
      <path d="m166 80 16-20v52l-16 18Z" fill="#BC9846" />
      <rect x="46" y="90" width="108" height="30" rx="5" fill="none" stroke="#B8944A" strokeWidth="2.500" />
      <text x="100" y="113" textAnchor="middle" fontSize="22" fill="#7D5F1E" style={police}>SAVON</text>
      <text x="93" y="191" textAnchor="middle" fontSize="26" fill="#7D5F1E" style={police}>400 g</text>
      <g fill="#fff" stroke="#BFD9CB" strokeWidth="2.500">
        <circle cx="38" cy="42" r="13" /><circle cx="62" cy="24" r="8" />
      </g>
    </>
  );
}

export function Couches() {
  return (
    <>
      <path d="M72 38c0-32 56-32 56 0" fill="none" stroke="#D8674F" strokeWidth="9" />
      <path d="M30 42c40-9 100-9 140 0 9 50 9 110 0 164-40 8-100 8-140 0-9-54-9-114 0-164Z" fill="#F2836B" />
      <path d="M144 37c9 1 18 3 26 5 9 50 9 110 0 164-9 2-19 3-30 4 13-52 14-120 4-173Z" fill="#D8674F" />
      <path d="M54 82c30 7 62 7 92 0-2 14-6 20-14 25-12 7-14 17-16 31-10 4-22 4-32 0-2-14-4-24-16-31-8-5-12-11-14-25Z" fill="#fff" />
      <path d="M54 82c30 7 62 7 92 0l-2 12c-28 6-60 6-88 0Z" fill="#FFE1D9" />
      <path d="m56 85 16 3v8l-14-3ZM144 85l-16 3v8l14-3Z" fill={M} />
      <text x="98" y="172" textAnchor="middle" fontSize="24" fill="#fff" style={police}>COUCHES</text>
      <text x="98" y="193" textAnchor="middle" fontSize="17" fill="#17211B" style={police}>taille 3</text>
      <path d="M36 60c-4 40-4 80 0 118" fill="none" stroke="#FBB3A3" strokeWidth="5" strokeLinecap="round" />
    </>
  );
}

const produits = { riz: Riz, huile: Huile, lait: Lait, savon: Savon, couches: Couches };

export function DessinProduit({ id, className }: { id: ProduitId; className?: string }) {
  const D = produits[id];
  return (
    <svg viewBox="0 0 200 220" className={className} aria-hidden="true">
      <ellipse cx="104" cy="210" rx="84" ry="9" fill="#17211B" opacity=".14" />
      <D />
    </svg>
  );
}

function Pose({ x, y, l, r = 0, children }: { x: number; y: number; l: number; r?: number; children: React.ReactNode }) {
  const e = l / 200;
  return <g transform={`translate(${x} ${y}) scale(${e}) rotate(${r} 100 110)`}>{children}</g>;
}

/** Le sac de courses prêt, avec son code de retrait. */
export function SacPret({ pour, className }: { pour: string; className?: string }) {
  return (
    <svg viewBox="0 0 560 500" className={className} role="img" aria-label="Un sac de courses prêt, avec un ticket portant le code de retrait 4827">
      <circle cx="270" cy="232" r="224" fill={M} />
      <path d="M46 232a224 224 0 0 1 100-186 260 260 0 0 0 10 372A224 224 0 0 1 46 232Z" fill="#FFC45A" />
      <rect x="-1500" y="424" width="3600" height="100" fill="#0B3D26" />
      <Pose x={106} y={42} l={164} r={-7}><Riz /></Pose>
      <Pose x={278} y={50} l={156} r={6}><Couches /></Pose>
      <Pose x={196} y={16} l={160}><Huile /></Pose>
      <path d="M122 196h300l18 250H104Z" fill="#fff" />
      <path d="M368 196h54l18 250h-60Z" fill="#DDE8E1" />
      <path d="M122 196h300l2 20H120Z" fill="#E9F1EC" />
      <path d="M226 226v-26c0-56 100-56 100 0v26" fill="none" stroke={V} strokeWidth="11" strokeLinecap="round" />
      <circle cx="226" cy="228" r="8" fill={M} /><circle cx="326" cy="228" r="8" fill={M} />
      <text x="240" y="350" textAnchor="middle" fontSize="92" letterSpacing="-2" fill={V} style={{ ...police, fontWeight: 900 }}>KIVO</text>
      <Pose x={14} y={296} l={150}><Savon /></Pose>
      <g transform="rotate(7 440 370)">
        <path d="M344 300h192a10 10 0 0 1 10 10v44a13 13 0 0 0 0 26v54a10 10 0 0 1-10 10H344a10 10 0 0 1-10-10v-54a13 13 0 0 0 0-26v-44a10 10 0 0 1 10-10Z" fill="#17211B" opacity=".22" transform="translate(7 9)" />
        <path d="M344 300h192a10 10 0 0 1 10 10v44a13 13 0 0 0 0 26v54a10 10 0 0 1-10 10H344a10 10 0 0 1-10-10v-54a13 13 0 0 0 0-26v-44a10 10 0 0 1 10-10Z" fill="#FFF8E9" />
        <path d="M352 367h176" stroke="#D8C79E" strokeWidth="3" strokeDasharray="7 7" />
        <text x="440" y="327" textAnchor="middle" fontSize="19" fill="#17211B" style={{ ...police, fontWeight: 600 }}>Commande prête</text>
        <text x="440" y="351" textAnchor="middle" fontSize="19" fill={V} style={police}>{pour}</text>
        <text x="444" y="424" textAnchor="middle" fontSize="54" letterSpacing="7" fill="#17211B" style={police}>4827</text>
      </g>
    </svg>
  );
}

/** Trois devantures différentes, une par magasin. */
export function Devanture({ id, className }: { id: string; className?: string }) {
  const c =
    id === "soleya"
      ? { mur: "#FFD98F", ombre: "#EDBC5F", store: V, store2: "#fff", ciel: "#D9EEE3" }
      : id === "ndolele"
        ? { mur: "#F2836B", ombre: "#D8674F", store: "#fff", store2: M, ciel: "#FFE7B8" }
        : { mur: "#7DB79A", ombre: "#5E9C7D", store: "#2C6FB7", store2: "#fff", ciel: "#DCE9F5" };
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <rect width="320" height="200" fill={c.ciel} />
      {id === "soleya" && <><circle cx="262" cy="44" r="24" fill={M} /><path d="M40 178V84" stroke="#7A5A34" strokeWidth="8" /><path d="M40 88C18 62 2 70-6 86c18-6 32-4 46 2Zm0 0c-6-32 10-46 28-46-12 14-18 28-28 46Zm0 0c22-22 44-14 52 4-18-8-34-8-52-4Z" fill={V} /></>}
      {id === "ndolele" && <path d="M0 120c30-26 60-26 90-4s60 6 90-14 80-18 140 12v70H0Z" fill="#F3C978" />}
      {id === "kamoa" && <><path d="M0 178V92h46V68h44v110ZM250 178V80h40v26h30v72Z" fill="#B7CDE2" /><path d="M58 82h10v12H58Zm0 24h10v12H58Zm206-10h10v12h-10Z" fill="#fff" /></>}
      <path d={id === "ndolele" ? "M66 64 160 30l94 34v116H66Z" : id === "kamoa" ? "M70 44h180v136H70Z" : "M66 62h188v118H66Z"} fill={c.mur} />
      <path d={id === "ndolele" ? "M160 30l94 34v116h-24V64Z" : id === "kamoa" ? "M230 44h20v136h-20Z" : "M232 62h22v118h-22Z"} fill={c.ombre} />
      {id === "kamoa" && <rect x="62" y="36" width="196" height="12" rx="3" fill={V} />}
      <rect x="82" y="112" width="82" height="50" rx="3" fill="#17211B" />
      <path d="M86 116h74v42H86Z" fill="#FFF3D0" />
      <path d="M86 138h74M92 128h9v10h-9Zm14-4h9v14h-9Zm15 6h13v8h-13Zm20-7h9v15h-9ZM94 148h12v10H94Zm18-3h9v13h-9Zm17 4h14v9h-14Z" fill={V} stroke="#C99A3A" strokeWidth="1.500" />
      <rect x="180" y="110" width="42" height="70" rx="3" fill="#17211B" />
      <path d="M185 115h32v65h-32Z" fill="#CFE5EC" /><circle cx="211" cy="148" r="3" fill="#17211B" />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M${64 + i * 24} 82h24v20a12 12 0 0 1-24 0Z`} fill={i % 2 ? c.store2 : c.store} />
      ))}
      <path d="M64 82h192v7H64Z" fill="#17211B" opacity=".14" />
      <rect y="178" width="320" height="22" fill="#17211B" opacity=".82" />
      <path d="M84 178v-14h30v14Z" fill="#B98A4A" /><circle cx="92" cy="163" r="6" fill={M} /><circle cx="104" cy="162" r="7" fill="#C0392B" />
    </svg>
  );
}

export function EtapeChoisir({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 160" className={className} aria-hidden="true">
      <path d="M58 70h112l-12 78H70Z" fill={M} /><path d="M140 70h30l-12 78h-26Z" fill="#DD9212" />
      <Pose x={66} y={2} l={64} r={-8}><Riz /></Pose><Pose x={106} y={0} l={62} r={6}><Lait /></Pose>
      <path d="M54 66h120v14H54Z" fill={V} />
      <path d="M86 94v40M106 94v40M126 94v40" stroke="#B97708" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function EtapePayer({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 160" className={className} aria-hidden="true">
      <rect x="68" y="6" width="84" height="146" rx="14" fill="#17211B" /><rect x="75" y="14" width="70" height="130" rx="8" fill="#fff" />
      <circle cx="110" cy="56" r="21" fill={V} /><path d="m100 56 7 7 13-14" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <text x="110" y="100" textAnchor="middle" fontSize="18" fill="#17211B" style={police}>Payé</text>
      <rect x="85" y="112" width="50" height="18" rx="6" fill={M} />
      <g transform="rotate(-9 50 104)"><rect x="8" y="78" width="80" height="50" rx="7" fill="#2C6FB7" /><path d="M8 90h80v10H8Z" fill="#17211B" /><rect x="16" y="110" width="26" height="8" rx="2" fill="#fff" /></g>
    </svg>
  );
}

export function EtapeRecuperer({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 160" className={className} aria-hidden="true">
      <Pose x={52} y={4} l={60} r={-8}><Couches /></Pose><Pose x={92} y={-4} l={62} r={5}><Huile /></Pose>
      <path d="M46 54h108l8 96H38Z" fill={V} /><path d="M130 54h24l8 96h-28Z" fill="#0B3D26" />
      <path d="M74 68V56c0-24 44-24 44 0v12" fill="none" stroke={M} strokeWidth="6" strokeLinecap="round" />
      <g transform="rotate(6 150 118)"><rect x="104" y="92" width="96" height="48" rx="8" fill="#FFF8E9" stroke="#17211B" strokeWidth="2" /><text x="153" y="127" textAnchor="middle" fontSize="32" letterSpacing="3" fill="#17211B" style={police}>4827</text></g>
    </svg>
  );
}

/** Un écran de téléphone avec l'icône de l'application. */
export function EcranAccueil({ nom, className }: { nom: string; className?: string }) {
  const teintes = ["#BFD9CB", "#F4C9BE", "#C4D8EC", "#FFE1A8", "#D5DDD8", "#BFD9CB", "#C4D8EC"];
  return (
    <svg viewBox="0 0 260 230" className={className} aria-hidden="true">
      <path d="M22 240V34A26 26 0 0 1 48 8h164a26 26 0 0 1 26 26v206Z" fill="#17211B" />
      <path d="M32 240V36a18 18 0 0 1 18-18h160a18 18 0 0 1 18 18v204Z" fill="#fff" />
      <rect x="106" y="25" width="48" height="9" rx="4.500" fill="#17211B" />
      {teintes.map((t, i) => {
        const n = [0, 3, 4, 7, 8, 9, 10][i]; // laisse la place de la grande icône
        return <rect key={i} x={48 + (n % 4) * 44} y={56 + Math.floor(n / 4) * 62} width="32" height="32" rx="9" fill={t} />;
      })}
      <rect x="92" y="50" width="78" height="78" rx="20" fill={V} />
      <text x="131" y="99" textAnchor="middle" fontSize="28" fill={M} style={{ ...police, fontWeight: 900 }}>{nom}</text>
      <text x="131" y="148" textAnchor="middle" fontSize="15" fill="#17211B" style={police}>{nom}</text>
    </svg>
  );
}
