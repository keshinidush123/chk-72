export type VyuhId =
  | 'chakravyuha'
  | 'garuda'
  | 'makara'
  | 'krauncha'
  | 'ardhachandra'
  | 'vajra'
  | 'padma'
  | 'shakata'
  | 'sarvatobhadra'
  | 'mandala'
  | 'trishula'
  | 'suchi'
  | 'sarpa'
  | 'kurma'
  | 'matsya'
  | 'shringataka'
  | 'asura'
  | 'bhramara'
  | 'ardhachakra'
  | 'mahasagar'
  | 'nakshatra'
  | 'khadga_sarpa'
  | 'mahisha'
  | 'trimukha'
  | 'kamala'
  | 'bahirgamana';

export interface VyuhPoint {
  x: number; // normalized -1..1
  y: number; // normalized -1..1 (negative = up / attack front)
}

export interface FortWallSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  isGate: boolean;
  labelGu?: string;
}

export interface VyuhDefinition {
  id: VyuhId;
  numberGu: string;
  nameGu: string;
  shortLabelGu: string;
  englishName: string;
  descGu: string;
  accentColor: string;
  /** Schematic dots for crisp SVG preview & ground inlay (-1..1) */
  dots: VyuhPoint[];
  /** Golden commander position (દુર્યોધન — motionless) */
  commanderDot: VyuhPoint;
  /** Player approach point outside the formation (world coords scale ~500) */
  playerStart: VyuhPoint;
  /** Optional square fortress walls (used by Sarvatobhadra) */
  fortWalls?: FortWallSegment[];
  /** Playable unit slots chosen evenly across the silhouette */
  guardSlots: VyuhPoint[];
  /** Key hero positions for the 8 named Maharathis */
  heroSlots: VyuhPoint[];
}

export const VYUH_PDF_URL = '/assets/aistudio/vyuh-chitra_de744420.pdf';
export const VYUH_PDF_2_URL = '/assets/aistudio/vyuh-chitra-2_02bbe354.pdf';
export const VYUH_PDF_KAMAL_URL = '/assets/aistudio/vyuh-chitra-kamal_ce69e8ee.pdf';

/** Deterministic helper: build clean symmetric grid dots matching the PDF diagrams */
function filterGrid(
  cols: number,
  rows: number,
  insideFn: (ix: number, iy: number, nx: number, ny: number) => boolean
): VyuhPoint[] {
  const pts: VyuhPoint[] = [];
  for (let iy = 0; iy < rows; iy++) {
    const ny = rows === 1 ? 0 : (iy / (rows - 1)) * 2 - 1;
    for (let ix = 0; ix < cols; ix++) {
      const nx = cols === 1 ? 0 : (ix / (cols - 1)) * 2 - 1;
      if (insideFn(ix, iy, nx, ny)) {
        pts.push({ x: Number(nx.toFixed(3)), y: Number(ny.toFixed(3)) });
      }
    }
  }
  return pts;
}

/** Pick evenly spaced distinct points from a dot set so gameplay stays crisp & balanced */
function samplePoints(pts: VyuhPoint[], maxCount: number, exclude?: VyuhPoint): VyuhPoint[] {
  const filtered = exclude
    ? pts.filter((p) => Math.hypot(p.x - exclude.x, p.y - exclude.y) > 0.14)
    : pts;
  if (filtered.length <= maxCount) return filtered;
  const chosen: VyuhPoint[] = [];
  const step = filtered.length / maxCount;
  for (let i = 0; i < maxCount; i++) {
    chosen.push(filtered[Math.floor(i * step)]);
  }
  return chosen;
}

// ---------------------------------------------------------------------------
// 1. ગરુડ વ્યૂહ (Garuda Vyuha) — sharp beak, wide wings, narrow neck, tail fan
// ---------------------------------------------------------------------------
const garudaDots = filterGrid(21, 21, (_ix, _iy, nx, ny) => {
  const ax = Math.abs(nx);
  // Sharp beak at top
  if (ny < -0.58) return ax <= (ny + 1.0) * 0.48;
  // Wide spread wings
  if (ny >= -0.58 && ny <= 0.08) {
    const t = (ny + 0.58) / 0.66;
    const wingSpan = t < 0.38 ? 0.2 + (t / 0.38) * 0.78 : 0.98 - ((t - 0.38) / 0.62) * 0.64;
    return ax <= wingSpan;
  }
  // Narrow body waist
  if (ny > 0.08 && ny <= 0.42) return ax <= 0.26;
  // Diamond tail fan
  const tTail = (ny - 0.42) / 0.58;
  const tailW = tTail < 0.42 ? 0.26 + (tTail / 0.42) * 0.28 : 0.54 * (1 - (tTail - 0.42) / 0.58);
  return ax <= Math.max(0.06, tailW);
});
const garudaCommander = { x: 0, y: -0.78 };
const garudaHeroes: VyuhPoint[] = [
  { x: -0.68, y: -0.28 },
  { x: 0.68, y: -0.28 },
  { x: -0.4, y: -0.35 },
  { x: 0.4, y: -0.35 },
  { x: 0, y: -0.18 },
  { x: -0.22, y: 0.2 },
  { x: 0.22, y: 0.2 },
  { x: 0, y: 0.66 },
];

// ---------------------------------------------------------------------------
// 2. મકર વ્યૂહ (Makara Vyuha) — open jaws, broad body, side legs, thin tail
// ---------------------------------------------------------------------------
const makaraDots = filterGrid(21, 21, (_ix, _iy, nx, ny) => {
  const ax = Math.abs(nx);
  // Open jaws at top (two protruding snout prongs)
  if (ny < -0.56) {
    return (ax >= 0.14 && ax <= 0.32 && ny >= -0.96) || (ny >= -0.74 && ax <= 0.36);
  }
  // Side legs sticking straight out mid-body
  if (ny >= -0.02 && ny <= 0.12 && ax <= 0.94) return true;
  // Broad oval body
  if (ny >= -0.56 && ny <= 0.42) {
    const cy = -0.08;
    const rx = 0.6;
    const ry = 0.54;
    return (nx / rx) ** 2 + ((ny - cy) / ry) ** 2 <= 1.05;
  }
  // Narrow tapering tail at bottom
  const tailW = Math.max(0.06, 0.22 * (1 - (ny - 0.42) / 0.58));
  return ax <= tailW;
});
const makaraCommander = { x: 0, y: -0.22 };
const makaraHeroes: VyuhPoint[] = [
  { x: -0.24, y: -0.72 },
  { x: 0.24, y: -0.72 },
  { x: -0.78, y: 0.05 },
  { x: 0.78, y: 0.05 },
  { x: -0.38, y: -0.18 },
  { x: 0.38, y: -0.18 },
  { x: -0.26, y: 0.28 },
  { x: 0.26, y: 0.28 },
];

// ---------------------------------------------------------------------------
// 3. ક્રૌંચ વ્યૂહ (Krauncha Vyuha) — long crane neck, wide wings, tapering tail
// ---------------------------------------------------------------------------
const kraunchaDots = filterGrid(21, 21, (_ix, _iy, nx, ny) => {
  const ax = Math.abs(nx);
  // Long slender heron neck
  if (ny < -0.36) return ax <= (ny < -0.68 ? 0.09 : 0.14);
  // Wide wings spreading out
  if (ny >= -0.36 && ny <= 0.26) {
    const dy = Math.abs(ny + 0.08) / 0.32;
    const wingW = Math.max(0.24, 0.96 * (1 - dy * 0.74));
    return ax <= wingW;
  }
  // Tapering tail
  const t = (ny - 0.26) / 0.74;
  return ax <= Math.max(0.06, 0.46 * (1 - t));
});
const kraunchaCommander = { x: 0, y: -0.62 };
const kraunchaHeroes: VyuhPoint[] = [
  { x: -0.68, y: -0.08 },
  { x: 0.68, y: -0.08 },
  { x: -0.38, y: -0.18 },
  { x: 0.38, y: -0.18 },
  { x: 0, y: 0.02 },
  { x: -0.24, y: 0.32 },
  { x: 0.24, y: 0.32 },
  { x: 0, y: 0.68 },
];

// ---------------------------------------------------------------------------
// 4. અર્ધચંદ્ર વ્યૂહ (Ardhachandra Vyuha) — crescent moon with upward horns
// ---------------------------------------------------------------------------
const ardhachandraDots = filterGrid(21, 21, (_ix, _iy, nx, ny) => {
  // Crescent formed by outer circle minus shifted upper inner circle
  const outerR = Math.hypot(nx, ny - 0.02);
  const innerR = Math.hypot(nx, ny + 0.32);
  return outerR <= 0.92 && innerR >= 0.66 && ny >= -0.58;
});
const ardhachandraCommander = { x: 0, y: 0.66 };
const ardhachandraHeroes: VyuhPoint[] = [
  { x: -0.78, y: -0.34 },
  { x: 0.78, y: -0.34 },
  { x: -0.76, y: 0.12 },
  { x: 0.76, y: 0.12 },
  { x: -0.5, y: 0.48 },
  { x: 0.5, y: 0.48 },
  { x: -0.24, y: 0.6 },
  { x: 0.24, y: 0.6 },
];

// ---------------------------------------------------------------------------
// 5. વજ્ર વ્યૂહ (Vajra Vyuha) — thunderbolt hourglass with sharp flared ends
// ---------------------------------------------------------------------------
const vajraDots = filterGrid(21, 21, (_ix, _iy, nx, ny) => {
  const ax = Math.abs(nx);
  const ay = Math.abs(ny);
  // Narrow central waist flaring into broad diamond/pronged tips
  if (ay <= 0.18) return ax <= 0.16;
  const t = (ay - 0.18) / 0.82;
  const flare = 0.16 + Math.pow(t, 0.9) * 0.42;
  // Pronged jagged crown notches at the very ends
  if (ay >= 0.82) return ax <= flare && (ax >= 0.14 || ay <= 0.92);
  return ax <= flare;
});
const vajraCommander = { x: 0, y: 0 };
const vajraHeroes: VyuhPoint[] = [
  { x: -0.36, y: -0.74 },
  { x: 0.36, y: -0.74 },
  { x: -0.26, y: -0.44 },
  { x: 0.26, y: -0.44 },
  { x: -0.26, y: 0.44 },
  { x: 0.26, y: 0.44 },
  { x: -0.36, y: 0.74 },
  { x: 0.36, y: 0.74 },
];

// ---------------------------------------------------------------------------
// 6. પદ્મ વ્યૂહ (Padma Vyuha) — 8-petal lotus flower with central core
// ---------------------------------------------------------------------------
const padmaDots = filterGrid(21, 21, (_ix, _iy, nx, ny) => {
  const r = Math.hypot(nx, ny);
  const a = Math.atan2(ny, nx);
  const maxR = 0.56 + 0.36 * Math.abs(Math.cos(a * 4));
  return r <= maxR;
});
const padmaCommander = { x: 0, y: 0 };
const padmaHeroes: VyuhPoint[] = Array.from({ length: 8 }, (_, i) => {
  const a = (i * Math.PI * 2) / 8 - Math.PI / 2;
  return { x: Number((Math.cos(a) * 0.56).toFixed(3)), y: Number((Math.sin(a) * 0.56).toFixed(3)) };
});

// ---------------------------------------------------------------------------
// 7. શકટ વ્યૂહ (Shakata Vyuha) — ox-cart body, side wheels, front pole
// ---------------------------------------------------------------------------
const shakataDots = filterGrid(21, 21, (_ix, _iy, nx, ny) => {
  const ax = Math.abs(nx);
  // Front draft pole
  if (ny < -0.44 && ny >= -0.96 && ax <= 0.14) return true;
  // Square cart body
  if (ax <= 0.52 && ny >= -0.44 && ny <= 0.58) return true;
  // Left & right round wheels
  const leftWheel = Math.hypot(nx + 0.78, ny - 0.14);
  const rightWheel = Math.hypot(nx - 0.78, ny - 0.14);
  return leftWheel <= 0.22 || rightWheel <= 0.22;
});
const shakataCommander = { x: 0, y: 0.08 };
const shakataHeroes: VyuhPoint[] = [
  { x: 0, y: -0.78 },
  { x: -0.78, y: 0.14 },
  { x: 0.78, y: 0.14 },
  { x: -0.34, y: -0.26 },
  { x: 0.34, y: -0.26 },
  { x: -0.34, y: 0.4 },
  { x: 0.34, y: 0.4 },
  { x: 0, y: 0.42 },
];

// ---------------------------------------------------------------------------
// 8. સર્વતોભદ્ર વ્યૂહ (Sarvatobhadra Vyuha) — square double-walled fort w/ 4 gates
// ---------------------------------------------------------------------------
const sarvatobhadraDots = filterGrid(19, 19, (_ix, _iy, nx, ny) => {
  const ax = Math.abs(nx);
  const ay = Math.abs(ny);
  const isOuter =
    (Math.abs(ax - 0.92) < 0.08 && ay <= 0.94 && ay > 0.22) ||
    (Math.abs(ay - 0.92) < 0.08 && ax <= 0.94 && ax > 0.22);
  const isInner =
    (Math.abs(ax - 0.5) < 0.08 && ay <= 0.52 && ay > 0.16) ||
    (Math.abs(ay - 0.5) < 0.08 && ax <= 0.52 && ax > 0.16);
  const isCore = ax <= 0.18 && ay <= 0.18;
  return isOuter || isInner || isCore;
});
const sarvatobhadraCommander = { x: 0, y: 0 };
const sarvatobhadraHeroes: VyuhPoint[] = [
  { x: -0.72, y: -0.72 },
  { x: 0.72, y: -0.72 },
  { x: -0.72, y: 0.72 },
  { x: 0.72, y: 0.72 },
  { x: 0, y: -0.52 },
  { x: 0, y: 0.52 },
  { x: -0.52, y: 0 },
  { x: 0.52, y: 0 },
];

const sarvatobhadraWalls: FortWallSegment[] = [
  // Outer wall segments leaving 4 cardinal gates
  { x1: -0.92, y1: -0.92, x2: -0.24, y2: -0.92, isGate: false },
  { x1: -0.24, y1: -0.92, x2: 0.24, y2: -0.92, isGate: true, labelGu: 'ઉત્તર દ્વાર' },
  { x1: 0.24, y1: -0.92, x2: 0.92, y2: -0.92, isGate: false },

  { x1: -0.92, y1: 0.92, x2: -0.24, y2: 0.92, isGate: false },
  { x1: -0.24, y1: 0.92, x2: 0.24, y2: 0.92, isGate: true, labelGu: 'દક્ષિણ દ્વાર' },
  { x1: 0.24, y1: 0.92, x2: 0.92, y2: 0.92, isGate: false },

  { x1: -0.92, y1: -0.92, x2: -0.92, y2: -0.24, isGate: false },
  { x1: -0.92, y1: -0.24, x2: -0.92, y2: 0.24, isGate: true, labelGu: 'પશ્ચિમ દ્વાર' },
  { x1: -0.92, y1: 0.24, x2: -0.92, y2: 0.92, isGate: false },

  { x1: 0.92, y1: -0.92, x2: 0.92, y2: -0.24, isGate: false },
  { x1: 0.92, y1: -0.24, x2: 0.92, y2: 0.24, isGate: true, labelGu: 'પૂર્વ દ્વાર' },
  { x1: 0.92, y1: 0.24, x2: 0.92, y2: 0.92, isGate: false },

  // Inner wall segments with 4 inner gates
  { x1: -0.5, y1: -0.5, x2: -0.18, y2: -0.5, isGate: false },
  { x1: -0.18, y1: -0.5, x2: 0.18, y2: -0.5, isGate: true },
  { x1: 0.18, y1: -0.5, x2: 0.5, y2: -0.5, isGate: false },

  { x1: -0.5, y1: 0.5, x2: -0.18, y2: 0.5, isGate: false },
  { x1: -0.18, y1: 0.5, x2: 0.18, y2: 0.5, isGate: true },
  { x1: 0.18, y1: 0.5, x2: 0.5, y2: 0.5, isGate: false },

  { x1: -0.5, y1: -0.5, x2: -0.5, y2: -0.18, isGate: false },
  { x1: -0.5, y1: -0.18, x2: -0.5, y2: 0.18, isGate: true },
  { x1: -0.5, y1: 0.18, x2: -0.5, y2: 0.5, isGate: false },

  { x1: 0.5, y1: -0.5, x2: 0.5, y2: -0.18, isGate: false },
  { x1: 0.5, y1: -0.18, x2: 0.5, y2: 0.18, isGate: true },
  { x1: 0.5, y1: 0.18, x2: 0.5, y2: 0.5, isGate: false },
];

// ---------------------------------------------------------------------------
// 9. મંડળ વ્યૂહ (Mandala Vyuha) — 3 concentric sacred war rings
// ---------------------------------------------------------------------------
const mandalaDots = filterGrid(21, 21, (_ix, _iy, nx, ny) => {
  const r = Math.hypot(nx, ny);
  return (r >= 0.78 && r <= 0.94) || (r >= 0.48 && r <= 0.63) || r <= 0.24;
});
const mandalaCommander = { x: 0, y: 0 };
const mandalaHeroes: VyuhPoint[] = Array.from({ length: 8 }, (_, i) => {
  const a = (i * Math.PI * 2) / 8;
  const r = i % 2 === 0 ? 0.56 : 0.86;
  return { x: Number((Math.cos(a) * r).toFixed(3)), y: Number((Math.sin(a) * r).toFixed(3)) };
});

// ---------------------------------------------------------------------------
// 10. ત્રિશૂળ વ્યૂહ (Trishula Vyuha) — refined to match PDF (3 tall prongs + crossbar + handle)
// ---------------------------------------------------------------------------
const trishulaDots = filterGrid(21, 21, (_ix, _iy, nx, ny) => {
  const ax = Math.abs(nx);
  // Central shaft from tip down to base handle
  if (ax <= 0.08 && ny >= -0.94 && ny <= 0.94) return true;
  // Horizontal crossbar linking the 3 prongs
  if (ny >= 0.14 && ny <= 0.28 && ax <= 0.68) return true;
  // Tall outer left & right prongs
  if (ax >= 0.56 && ax <= 0.72 && ny >= -0.78 && ny <= 0.28) return true;
  return false;
});
const trishulaCommander = { x: 0, y: -0.08 };
const trishulaHeroes: VyuhPoint[] = [
  { x: 0, y: -0.82 },
  { x: -0.66, y: -0.72 },
  { x: 0.66, y: -0.72 },
  { x: -0.66, y: -0.1 },
  { x: 0.66, y: -0.1 },
  { x: 0, y: 0.28 },
  { x: -0.16, y: 0.76 },
  { x: 0.16, y: 0.76 },
];

// ---------------------------------------------------------------------------
// 11. સૂચી વ્યૂહ (Suchi Vyuha) — razor-sharp needle spearhead formation
// ---------------------------------------------------------------------------
const suchiDots = filterGrid(21, 21, (_ix, _iy, nx, ny) => {
  const ax = Math.abs(nx);
  if (ny < 0.22) {
    const t = (ny + 1.0) / 1.22;
    return ax <= Math.max(0.06, Math.pow(t, 1.35) * 0.72);
  }
  return ax <= 0.2;
});
const suchiCommander = { x: 0, y: -0.34 };
const suchiHeroes: VyuhPoint[] = [
  { x: 0, y: -0.84 },
  { x: -0.22, y: -0.38 },
  { x: 0.22, y: -0.38 },
  { x: -0.44, y: 0.04 },
  { x: 0.44, y: 0.04 },
  { x: 0, y: 0.14 },
  { x: -0.14, y: 0.56 },
  { x: 0.14, y: 0.56 },
];

// ---------------------------------------------------------------------------
// 12. સર્પ વ્યૂહ (Sarpa Vyuha) — winding S-shaped serpent sweeping sideways
// ---------------------------------------------------------------------------
const sarpaDots = filterGrid(21, 21, (_ix, _iy, nx, ny) => {
  const waveX = Math.sin(ny * Math.PI * 1.15) * 0.52;
  const dist = Math.abs(nx - waveX);
  const head = Math.hypot(nx - 0.12, ny + 0.8) <= 0.2;
  return dist <= 0.17 || head;
});
const sarpaCommander = { x: 0, y: 0 };
const sarpaHeroes: VyuhPoint[] = [
  { x: 0.12, y: -0.8 },
  { x: -0.44, y: -0.48 },
  { x: -0.46, y: -0.18 },
  { x: 0, y: 0.18 },
  { x: 0.48, y: 0.34 },
  { x: 0.42, y: 0.64 },
  { x: -0.18, y: 0.82 },
  { x: 0.22, y: -0.24 },
];

// ---------------------------------------------------------------------------
// 13. કૂર્મ વ્યૂહ (Kurma Vyuha) — refined to match PDF (wide shell, 4 flat legs, head & tail)
// ---------------------------------------------------------------------------
const kurmaDots = filterGrid(21, 21, (_ix, _iy, nx, ny) => {
  const ax = Math.abs(nx);
  const shell = (nx / 0.58) ** 2 + ((ny - 0.04) / 0.52) ** 2 <= 1.0;
  const head = Math.hypot(nx, ny + 0.68) <= 0.18 || (ax <= 0.1 && ny >= -0.92 && ny <= -0.45);
  const tail = ax <= 0.09 && ny >= 0.48 && ny <= 0.9;
  const upperLegs = ax >= 0.34 && ax <= 0.94 && ny >= -0.34 && ny <= -0.12;
  const lowerLegs = ax >= 0.34 && ax <= 0.88 && ny >= 0.32 && ny <= 0.54;
  return shell || head || tail || upperLegs || lowerLegs;
});
const kurmaCommander = { x: 0, y: 0 };
const kurmaHeroes: VyuhPoint[] = [
  { x: 0, y: -0.74 },
  { x: -0.68, y: -0.38 },
  { x: 0.68, y: -0.38 },
  { x: -0.68, y: 0.4 },
  { x: 0.68, y: 0.4 },
  { x: -0.34, y: -0.2 },
  { x: 0.34, y: -0.2 },
  { x: 0, y: 0.66 },
];

// ---------------------------------------------------------------------------
// 14. મત્સ્ય વ્યૂહ (Matsya Vyuha) — broad fish with side fins & forked tail
// ---------------------------------------------------------------------------
const matsyaDots = filterGrid(21, 21, (_ix, _iy, nx, ny) => {
  const ax = Math.abs(nx);
  const body = (nx / 0.48) ** 2 + ((ny + 0.1) / 0.66) ** 2 <= 1.0;
  const fins = ny >= -0.22 && ny <= 0.18 && ax >= 0.42 && ax <= 0.86 && Math.abs(ny + 0.04) <= (0.9 - ax) * 0.6;
  const forkedTail = ny >= 0.46 && ny <= 0.94 && ax <= (ny - 0.38) * 0.95 && ax >= (ny - 0.68) * 0.55;
  return body || fins || forkedTail;
});
const matsyaCommander = { x: 0, y: -0.22 };
const matsyaHeroes: VyuhPoint[] = [
  { x: 0, y: -0.68 },
  { x: -0.68, y: -0.02 },
  { x: 0.68, y: -0.02 },
  { x: -0.32, y: -0.28 },
  { x: 0.32, y: -0.28 },
  { x: 0, y: 0.24 },
  { x: -0.36, y: 0.82 },
  { x: 0.36, y: 0.82 },
];

// ---------------------------------------------------------------------------
// 15. શૃંગાટક વ્યૂહ (Shringataka Vyuha) — horned 3-peak citadel
// ---------------------------------------------------------------------------
const shringatakaDots = filterGrid(21, 21, (_ix, _iy, nx, ny) => {
  const ax = Math.abs(nx);
  const base = ny >= 0.04 && ny <= 0.78 && ax <= 0.92;
  const centerPeak = ny <= 0.08 && ny >= -0.92 && ax <= (ny + 0.94) * 0.34;
  const sidePeaks = ny <= 0.08 && ny >= -0.68 && Math.abs(ax - 0.62) <= (ny + 0.7) * 0.36;
  return base || centerPeak || sidePeaks;
});
const shringatakaCommander = { x: 0, y: 0.38 };
const shringatakaHeroes: VyuhPoint[] = [
  { x: 0, y: -0.74 },
  { x: -0.62, y: -0.46 },
  { x: 0.62, y: -0.46 },
  { x: -0.68, y: 0.24 },
  { x: 0.68, y: 0.24 },
  { x: -0.34, y: 0.56 },
  { x: 0.34, y: 0.56 },
  { x: 0, y: 0.12 },
];

// ---------------------------------------------------------------------------
// 16. અસુર વ્યૂહ (Asura Vyuha) — horned demon fortress with broad wall
// ---------------------------------------------------------------------------
const asuraDots = filterGrid(21, 21, (_ix, _iy, nx, ny) => {
  const ax = Math.abs(nx);
  const horns = ny >= -0.92 && ny <= -0.2 && ax >= 0.34 && ax <= 0.86 && Math.abs(ax - (0.86 + (ny + 0.92) * -0.46)) <= 0.16;
  const brow = ny >= -0.32 && ny <= 0.22 && ax <= 0.76;
  const torso = ny >= 0.22 && ny <= 0.82 && ax <= 0.92 - (ny - 0.22) * 0.32;
  return horns || brow || torso;
});
const asuraCommander = { x: 0, y: 0.12 };
const asuraHeroes: VyuhPoint[] = [
  { x: -0.72, y: -0.76 },
  { x: 0.72, y: -0.76 },
  { x: -0.58, y: -0.14 },
  { x: 0.58, y: -0.14 },
  { x: -0.72, y: 0.36 },
  { x: 0.72, y: 0.36 },
  { x: -0.34, y: 0.68 },
  { x: 0.34, y: 0.68 },
];

// ---------------------------------------------------------------------------
// 17. ભ્રમર વ્યૂહ (Bhramara Vyuha) — spiraling bee-swarm vortex
// ---------------------------------------------------------------------------
const bhramaraDots = filterGrid(21, 21, (_ix, _iy, nx, ny) => {
  const r = Math.hypot(nx, ny);
  if (r > 0.94) return false;
  if (r < 0.22) return true;
  const a = Math.atan2(ny, nx);
  const spiral = Math.sin(a * 3 + r * 7.2);
  return spiral > 0.22;
});
const bhramaraCommander = { x: 0, y: 0 };
const bhramaraHeroes: VyuhPoint[] = Array.from({ length: 8 }, (_, i) => {
  const a = (i * Math.PI * 2) / 8 + 0.3;
  const r = i % 2 === 0 ? 0.44 : 0.78;
  return { x: Number((Math.cos(a) * r).toFixed(3)), y: Number((Math.sin(a) * r).toFixed(3)) };
});

// ---------------------------------------------------------------------------
// 18. અર્ધચક્ર વ્યૂહ (Ardhachakra Vyuha) — sweeping half-wheel shield wall
// ---------------------------------------------------------------------------
const ardhachakraDots = filterGrid(21, 21, (_ix, _iy, nx, ny) => {
  const r = Math.hypot(nx, ny - 0.14);
  const arc = ny <= 0.18 && ((r >= 0.66 && r <= 0.94) || (r >= 0.32 && r <= 0.48));
  const hub = Math.hypot(nx, ny - 0.12) <= 0.18;
  return arc || hub;
});
const ardhachakraCommander = { x: 0, y: 0.14 };
const ardhachakraHeroes: VyuhPoint[] = [
  { x: -0.78, y: -0.02 },
  { x: 0.78, y: -0.02 },
  { x: -0.58, y: -0.48 },
  { x: 0.58, y: -0.48 },
  { x: 0, y: -0.68 },
  { x: -0.36, y: -0.18 },
  { x: 0.36, y: -0.18 },
  { x: 0, y: -0.26 },
];

// ---------------------------------------------------------------------------
// 19. મહાસાગર વ્યૂહ (Mahasagar Vyuha) — triple sweeping ocean wave crests
// ---------------------------------------------------------------------------
const mahasagarDots = filterGrid(21, 21, (_ix, _iy, nx, ny) => {
  const wave = Math.sin(nx * Math.PI * 2.0) * 0.16;
  const crest1 = Math.abs(ny + 0.54 - wave) <= 0.11;
  const crest2 = Math.abs(ny - 0.02 + wave) <= 0.11;
  const crest3 = Math.abs(ny - 0.56 - wave) <= 0.11;
  const pillar = Math.abs(nx) <= 0.16 && ny >= -0.26 && ny <= 0.32;
  return (crest1 || crest2 || crest3 || pillar) && Math.abs(nx) <= 0.92;
});
const mahasagarCommander = { x: 0, y: 0.02 };
const mahasagarHeroes: VyuhPoint[] = [
  { x: -0.68, y: -0.48 },
  { x: 0.68, y: -0.48 },
  { x: 0, y: -0.54 },
  { x: -0.68, y: 0.02 },
  { x: 0.68, y: 0.02 },
  { x: -0.68, y: 0.56 },
  { x: 0.68, y: 0.56 },
  { x: 0, y: 0.58 },
];

// Simple circular preview dots for original Chakravyuha 72
const chakraDots: VyuhPoint[] = [];
for (const r of [0.92, 0.72, 0.52, 0.32]) {
  const n = Math.round(r * 26);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    chakraDots.push({ x: Math.cos(a) * r, y: Math.sin(a) * r });
  }
}

export const VYUH_DEFINITIONS: Record<VyuhId, VyuhDefinition> = {
  chakravyuha: {
    id: 'chakravyuha',
    numberGu: '૦૦',
    nameGu: 'ચક્રવ્યૂહ ૭૨',
    shortLabelGu: 'ચક્રવ્યૂહ',
    englishName: 'CHAKRAVYUHA 72',
    descGu: 'સાત ફરતા ગોળ ઘેરા, બંધ થતાં દ્વાર અને કેન્દ્રમાં સ્થિર દુર્યોધન.',
    accentColor: '#c97b24',
    dots: chakraDots,
    commanderDot: { x: 0, y: 0 },
    playerStart: { x: 0, y: -1.14 },
    guardSlots: [],
    heroSlots: [],
  },
  bahirgamana: {
    id: 'bahirgamana',
    numberGu: '૨૬',
    nameGu: 'બહિર્ગમન ચક્રવ્યૂહ',
    shortLabelGu: 'બહિર્ગમન',
    englishName: 'BAHIRGAMANA VYUHA',
    descGu: 'યોદ્ધા કેન્દ્રમાં ફસાયેલો છે — અંદરના ઘેરાથી બહાર તરફ દ્વાર તોડીને, બધા શત્રુઓને હરાવીને બહાર નીકળો.',
    accentColor: '#c95c24',
    dots: chakraDots,
    commanderDot: { x: 0, y: -1.08 },
    playerStart: { x: 0, y: 0 },
    guardSlots: [],
    heroSlots: [],
  },
  garuda: {
    id: 'garuda',
    numberGu: '૦૧',
    nameGu: 'ગરુડ વ્યૂહ',
    shortLabelGu: 'ગરુડ',
    englishName: 'GARUDA VYUHA',
    descGu: 'ગરુડ પક્ષીની આકૃતિ — આગળ અણીદાર ચાંચ, બંને પાંખો ફેલાયેલી અને પાછળ પૂંછડીનો પંખો. ઝડપી હુમલા માટે.',
    accentColor: '#b56c2a',
    dots: garudaDots,
    commanderDot: garudaCommander,
    playerStart: { x: 0, y: -1.14 },
    guardSlots: samplePoints(garudaDots, 44, garudaCommander),
    heroSlots: garudaHeroes,
  },
  makara: {
    id: 'makara',
    numberGu: '૦૨',
    nameGu: 'મકર વ્યૂહ',
    shortLabelGu: 'મકર',
    englishName: 'MAKARA VYUHA',
    descGu: 'મગરની આકૃતિ — આગળ ખુલ્લું જડબું, વચ્ચે પહોળું શરીર, બંને બાજુ પગ અને પાછળ પાતળી પૂંછડી. ખતરનાક હુમલો.',
    accentColor: '#3f7c66',
    dots: makaraDots,
    commanderDot: makaraCommander,
    playerStart: { x: 0, y: -1.14 },
    guardSlots: samplePoints(makaraDots, 44, makaraCommander),
    heroSlots: makaraHeroes,
  },
  krauncha: {
    id: 'krauncha',
    numberGu: '૦૩',
    nameGu: 'ક્રૌંચ વ્યૂહ',
    shortLabelGu: 'ક્રૌંચ',
    englishName: 'KRAUNCHA VYUHA',
    descGu: 'ક્રૌંચ પક્ષી (સારસ)ની આકૃતિ — લાંબી પાતળી ગરદન, ફેલાયેલી પાંખો અને પૂંછડી. રક્ષણ અને હુમલો, બંને માટે.',
    accentColor: '#4c6f9c',
    dots: kraunchaDots,
    commanderDot: kraunchaCommander,
    playerStart: { x: 0, y: -1.14 },
    guardSlots: samplePoints(kraunchaDots, 44, kraunchaCommander),
    heroSlots: kraunchaHeroes,
  },
  ardhachandra: {
    id: 'ardhachandra',
    numberGu: '૦૪',
    nameGu: 'અર્ધચંદ્ર વ્યૂહ',
    shortLabelGu: 'અર્ધચંદ્ર',
    englishName: 'ARDHACHANDRA VYUHA',
    descGu: 'અડધા ચંદ્રની આકૃતિ — બંને શિંગડાં આગળની તરફ; શત્રુને વચ્ચે ઘેરવા માટે.',
    accentColor: '#5c558c',
    dots: ardhachandraDots,
    commanderDot: ardhachandraCommander,
    playerStart: { x: 0, y: -0.96 },
    guardSlots: samplePoints(ardhachandraDots, 42, ardhachandraCommander),
    heroSlots: ardhachandraHeroes,
  },
  vajra: {
    id: 'vajra',
    numberGu: '૦૫',
    nameGu: 'વજ્ર વ્યૂહ',
    shortLabelGu: 'વજ્ર',
    englishName: 'VAJRA VYUHA',
    descGu: 'વજ્ર (વીજળી)ની આકૃતિ — વચ્ચે પાતળી કમર, બંને છેડે અણીદાર પ્રહાર. શત્રુની રચના તોડવા માટે.',
    accentColor: '#8e4a8e',
    dots: vajraDots,
    commanderDot: vajraCommander,
    playerStart: { x: 0, y: -1.14 },
    guardSlots: samplePoints(vajraDots, 44, vajraCommander),
    heroSlots: vajraHeroes,
  },
  padma: {
    id: 'padma',
    numberGu: '૦૬',
    nameGu: 'પદ્મ વ્યૂહ',
    shortLabelGu: 'પદ્મ',
    englishName: 'PADMA VYUHA',
    descGu: 'કમળના ફૂલની આકૃતિ — વચ્ચે ગોળ કેન્દ્ર અને ચારે બાજુ આઠ પાંખડીઓ. છેતરવા માટે.',
    accentColor: '#a84f6e',
    dots: padmaDots,
    commanderDot: padmaCommander,
    playerStart: { x: 0, y: -1.14 },
    guardSlots: samplePoints(padmaDots, 46, padmaCommander),
    heroSlots: padmaHeroes,
  },
  shakata: {
    id: 'shakata',
    numberGu: '૦૭',
    nameGu: 'શકટ વ્યૂહ',
    shortLabelGu: 'શકટ',
    englishName: 'SHAKATA VYUHA',
    descGu: 'બળદગાડીની આકૃતિ — ચોરસ ગાડું, બંને બાજુ પૈડાં અને આગળ નીકળેલો દાંડો. હુમલાખોર વ્યૂહ.',
    accentColor: '#8c5d2f',
    dots: shakataDots,
    commanderDot: shakataCommander,
    playerStart: { x: 0, y: -1.14 },
    guardSlots: samplePoints(shakataDots, 44, shakataCommander),
    heroSlots: shakataHeroes,
  },
  sarvatobhadra: {
    id: 'sarvatobhadra',
    numberGu: '૦૮',
    nameGu: 'સર્વતોભદ્ર વ્યૂહ',
    shortLabelGu: 'સર્વતોભદ્ર',
    englishName: 'SARVATOBHADRA VYUHA',
    descGu: 'ચોરસ કિલ્લો — બહારની અને અંદરની દીવાલો, ચારે દિશામાં દરવાજા અને વચ્ચે મુખ્ય કેન્દ્ર. દરેક બાજુથી મજબૂત રક્ષણ.',
    accentColor: '#7c3518',
    dots: sarvatobhadraDots,
    commanderDot: sarvatobhadraCommander,
    playerStart: { x: 0, y: -1.14 },
    fortWalls: sarvatobhadraWalls,
    guardSlots: samplePoints(sarvatobhadraDots, 44, sarvatobhadraCommander),
    heroSlots: sarvatobhadraHeroes,
  },
  mandala: {
    id: 'mandala',
    numberGu: '૦૯',
    nameGu: 'મંડળ વ્યૂહ',
    shortLabelGu: 'મંડળ',
    englishName: 'MANDALA VYUHA',
    descGu: 'ત્રણ ગોળ રક્ષા-વર્તુળોની પવિત્ર રચના — ચારે તરફથી સમતોલ હુમલો અને રક્ષણ.',
    accentColor: '#4c7361',
    dots: mandalaDots,
    commanderDot: mandalaCommander,
    playerStart: { x: 0, y: -1.14 },
    guardSlots: samplePoints(mandalaDots, 44, mandalaCommander),
    heroSlots: mandalaHeroes,
  },
  trishula: {
    id: 'trishula',
    numberGu: '૧૦',
    nameGu: 'ત્રિશૂળ વ્યૂહ',
    shortLabelGu: 'ત્રિશૂળ',
    englishName: 'TRISHULA VYUHA',
    descGu: 'ત્રણ અણીદાર શૂળવાળી ભયંકર રચના — મધ્ય અને બંને બાજુથી એકસાથે પ્રહાર.',
    accentColor: '#9c4128',
    dots: trishulaDots,
    commanderDot: trishulaCommander,
    playerStart: { x: 0, y: -1.14 },
    guardSlots: samplePoints(trishulaDots, 44, trishulaCommander),
    heroSlots: trishulaHeroes,
  },
  suchi: {
    id: 'suchi',
    numberGu: '૧૧',
    nameGu: 'સૂચી વ્યૂહ',
    shortLabelGu: 'સૂચી',
    englishName: 'SUCHI VYUHA',
    descGu: 'સોય જેવી અણીદાર મોખરે રચના — દુશ્મનની હરોળને ચીરી નાખવા માટે.',
    accentColor: '#6d5c38',
    dots: suchiDots,
    commanderDot: suchiCommander,
    playerStart: { x: 0, y: -1.14 },
    guardSlots: samplePoints(suchiDots, 42, suchiCommander),
    heroSlots: suchiHeroes,
  },
  sarpa: {
    id: 'sarpa',
    numberGu: '૧૨',
    nameGu: 'સર્પ વ્યૂહ',
    shortLabelGu: 'સર્પ',
    englishName: 'SARPA VYUHA',
    descGu: 'વળાંકદાર નાગ જેવી સેના — બાજુથી લપસીને અચાનક હુમલો કરે છે.',
    accentColor: '#3f6e49',
    dots: sarpaDots,
    commanderDot: sarpaCommander,
    playerStart: { x: 0, y: -1.14 },
    guardSlots: samplePoints(sarpaDots, 44, sarpaCommander),
    heroSlots: sarpaHeroes,
  },
  kurma: {
    id: 'kurma',
    numberGu: '૧૩',
    nameGu: 'કૂર્મ વ્યૂહ',
    shortLabelGu: 'કૂર્મ',
    englishName: 'KURMA VYUHA',
    descGu: 'કાચબાના કવચ જેવી મજબૂત રચના — ચારે ખૂણે રક્ષક પગ અને કેન્દ્રમાં કમાન્ડર.',
    accentColor: '#5c6b42',
    dots: kurmaDots,
    commanderDot: kurmaCommander,
    playerStart: { x: 0, y: -1.14 },
    guardSlots: samplePoints(kurmaDots, 44, kurmaCommander),
    heroSlots: kurmaHeroes,
  },
  matsya: {
    id: 'matsya',
    numberGu: '૧૪',
    nameGu: 'મત્સ્ય વ્યૂહ',
    shortLabelGu: 'મત્સ્ય',
    englishName: 'MATSYA VYUHA',
    descGu: 'માછલીના આકારની ચપળ રચના — બંને બાજુ પાંખિયા અને પાછળ ફાંટાવાળી પૂંછડી.',
    accentColor: '#386c8c',
    dots: matsyaDots,
    commanderDot: matsyaCommander,
    playerStart: { x: 0, y: -1.14 },
    guardSlots: samplePoints(matsyaDots, 44, matsyaCommander),
    heroSlots: matsyaHeroes,
  },
  shringataka: {
    id: 'shringataka',
    numberGu: '૧૫',
    nameGu: 'શૃંગાટક વ્યૂહ',
    shortLabelGu: 'શૃંગાટક',
    englishName: 'SHRINGATAKA VYUHA',
    descGu: 'ત્રણ શિખરોવાળો ત્રિકોણી કિલ્લો — દરેક શિખર પર મહારથીઓનું રક્ષણ.',
    accentColor: '#8f4c36',
    dots: shringatakaDots,
    commanderDot: shringatakaCommander,
    playerStart: { x: 0, y: -1.14 },
    guardSlots: samplePoints(shringatakaDots, 46, shringatakaCommander),
    heroSlots: shringatakaHeroes,
  },
  asura: {
    id: 'asura',
    numberGu: '૧૬',
    nameGu: 'અસુર વ્યૂહ',
    shortLabelGu: 'અસુર',
    englishName: 'ASURA VYUHA',
    descGu: 'બે શિંગડાવાળી વિશાળ દિવાલ રચના — આગળના ભાગે ઘાતક દબાણ બનાવે.',
    accentColor: '#6b3248',
    dots: asuraDots,
    commanderDot: asuraCommander,
    playerStart: { x: 0, y: -1.14 },
    guardSlots: samplePoints(asuraDots, 46, asuraCommander),
    heroSlots: asuraHeroes,
  },
  bhramara: {
    id: 'bhramara',
    numberGu: '૧૭',
    nameGu: 'ભ્રમર વ્યૂહ',
    shortLabelGu: 'ભ્રમર',
    englishName: 'BHRAMARA VYUHA',
    descGu: 'ભમરાની જેમ ચકરાતી રચના — ત્રણ સર્પાકાર ધારાઓ શત્રુને વચ્ચે ફસાવે છે.',
    accentColor: '#7a5a18',
    dots: bhramaraDots,
    commanderDot: bhramaraCommander,
    playerStart: { x: 0, y: -1.14 },
    guardSlots: samplePoints(bhramaraDots, 46, bhramaraCommander),
    heroSlots: bhramaraHeroes,
  },
  ardhachakra: {
    id: 'ardhachakra',
    numberGu: '૧૮',
    nameGu: 'અર્ધચક્ર વ્યૂહ',
    shortLabelGu: 'અર્ધચક્ર',
    englishName: 'ARDHACHAKRA VYUHA',
    descGu: 'અડધા પૈડાની બેવડી ઢાલ રચના — આગળથી હુમલો કરનારને બંને બાજુથી ઘેરે છે.',
    accentColor: '#485282',
    dots: ardhachakraDots,
    commanderDot: ardhachakraCommander,
    playerStart: { x: 0, y: -1.14 },
    guardSlots: samplePoints(ardhachakraDots, 46, ardhachakraCommander),
    heroSlots: ardhachakraHeroes,
  },
  mahasagar: {
    id: 'mahasagar',
    numberGu: '૧૯',
    nameGu: 'મહાસાગર વ્યૂહ',
    shortLabelGu: 'મહાસાગર',
    englishName: 'MAHASAGAR VYUHA',
    descGu: 'સમુદ્રની ત્રણ મહાલહેરો જેવી સેના — એક પછી એક ત્રણ હરોળને ભેદવી પડે.',
    accentColor: '#285a7c',
    dots: mahasagarDots,
    commanderDot: mahasagarCommander,
    playerStart: { x: 0, y: -1.14 },
    guardSlots: samplePoints(mahasagarDots, 48, mahasagarCommander),
    heroSlots: mahasagarHeroes,
  },
  nakshatra: {
    id: 'nakshatra',
    numberGu: '૨૦',
    nameGu: 'નક્ષત્ર મંડળ',
    shortLabelGu: 'નક્ષત્ર',
    englishName: 'NAKSHATRA MANDALA',
    descGu: 'તારાઓનું વર્તુળ — બે ગોળ વલયો વચ્ચે આઠ તારા-ઝૂમખાં અને વચ્ચે કેન્દ્ર. ચારે બાજુ સંતુલિત રક્ષણ.',
    accentColor: '#3a5d8c',
    dots: (() => {
      const pts: VyuhPoint[] = [];
      for (let i = 0; i < 36; i++) {
        const a = (i / 36) * Math.PI * 2;
        pts.push({ x: Number((Math.cos(a) * 0.92).toFixed(3)), y: Number((Math.sin(a) * 0.92).toFixed(3)) });
      }
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        pts.push({ x: Number((Math.cos(a) * 0.58).toFixed(3)), y: Number((Math.sin(a) * 0.58).toFixed(3)) });
      }
      for (let s = 0; s < 8; s++) {
        const sa = (s * Math.PI * 2) / 8;
        const cx = Math.cos(sa) * 0.75;
        const cy = Math.sin(sa) * 0.75;
        const offs = [
          [0, 0],
          [0.09, 0],
          [-0.09, 0],
          [0, 0.09],
          [0, -0.09],
        ];
        for (const [ox, oy] of offs) {
          pts.push({ x: Number((cx + ox).toFixed(3)), y: Number((cy + oy).toFixed(3)) });
        }
      }
      return pts;
    })(),
    commanderDot: { x: 0, y: 0 },
    playerStart: { x: 0, y: -1.14 },
    guardSlots: (() => {
      const slots: VyuhPoint[] = [];
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        slots.push({ x: Number((Math.cos(a) * 0.92).toFixed(3)), y: Number((Math.sin(a) * 0.92).toFixed(3)) });
      }
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2 + 0.1;
        slots.push({ x: Number((Math.cos(a) * 0.58).toFixed(3)), y: Number((Math.sin(a) * 0.58).toFixed(3)) });
      }
      return slots;
    })(),
    heroSlots: Array.from({ length: 8 }, (_, i) => {
      const a = (i * Math.PI * 2) / 8;
      return { x: Number((Math.cos(a) * 0.75).toFixed(3)), y: Number((Math.sin(a) * 0.75).toFixed(3)) };
    }),
  },
  khadga_sarpa: {
    id: 'khadga_sarpa',
    numberGu: '૨૧',
    nameGu: 'ખડ્ગ સર્પ',
    shortLabelGu: 'ખડ્ગ સર્પ',
    englishName: 'KHADGA SARPA',
    descGu: 'વળાંક લેતો તલવાર જેવો સર્પ — ઉપર અણી, નીચે મૂઠ. શત્રુની પંક્તિમાં વળીને ઘૂસવા માટે.',
    accentColor: '#3f6d63',
    dots: filterGrid(21, 21, (_ix, _iy, nx, ny) => {
      const ax = Math.abs(nx);
      // Hilt & pommel at bottom
      if (ny >= 0.4 && ny <= 0.92) return ax <= 0.11 || (ny >= 0.8 && ax <= 0.2);
      // Wide horizontal cross-guard
      if (ny >= 0.3 && ny <= 0.42 && ax <= 0.48) return true;
      // Sharp triangular tip
      if (ny <= -0.78 && ax <= (ny + 0.98) * 0.55) return true;
      // Sharp zigzag serpent blade
      const wave = Math.sin(((ny + 0.78) / 1.08) * Math.PI * 4.2) * 0.32;
      return ny >= -0.78 && ny <= 0.3 && Math.abs(nx - wave) <= 0.12;
    }),
    commanderDot: { x: 0, y: 0.36 },
    playerStart: { x: 0, y: -1.14 },
    guardSlots: samplePoints(
      filterGrid(21, 21, (_ix, _iy, nx, ny) => {
        const ax = Math.abs(nx);
        if (ny >= 0.4 && ny <= 0.92) return ax <= 0.11 || (ny >= 0.8 && ax <= 0.2);
        if (ny >= 0.3 && ny <= 0.42 && ax <= 0.48) return true;
        if (ny <= -0.78 && ax <= (ny + 0.98) * 0.55) return true;
        const wave = Math.sin(((ny + 0.78) / 1.08) * Math.PI * 4.2) * 0.32;
        return ny >= -0.78 && ny <= 0.3 && Math.abs(nx - wave) <= 0.12;
      }),
      44,
      { x: 0, y: 0.36 }
    ),
    heroSlots: [
      { x: 0, y: -0.78 },
      { x: 0.28, y: -0.52 },
      { x: -0.28, y: -0.22 },
      { x: 0.28, y: 0.06 },
      { x: -0.4, y: 0.36 },
      { x: 0.4, y: 0.36 },
      { x: 0, y: 0.64 },
      { x: 0, y: 0.84 },
    ],
  },
  mahisha: {
    id: 'mahisha',
    numberGu: '૨૨',
    nameGu: 'મહિષ વ્યૂહ',
    shortLabelGu: 'મહિષ',
    englishName: 'MAHISHA VYUHA',
    descGu: 'ભેંસની આકૃતિ — આગળ વળેલાં બે શિંગડાં, પહોળું શરીર, ચાર પગ અને પાછળ પૂંછડી. તીવ્ર હુમલો.',
    accentColor: '#5c3c2a',
    dots: filterGrid(21, 21, (_ix, _iy, nx, ny) => {
      const ax = Math.abs(nx);
      // Curved outward buffalo horns
      const hornDist = Math.abs(ax - (0.14 + Math.max(0, -0.46 - ny) * 1.15));
      const horns = ny >= -0.9 && ny <= -0.48 && hornDist <= 0.11;
      // Stout head + neck
      const head = Math.hypot(nx, ny + 0.44) <= 0.24 || (ax <= 0.16 && ny >= -0.4 && ny <= -0.05);
      // Broad oval body
      const body = (nx / 0.56) ** 2 + ((ny - 0.26) / 0.42) ** 2 <= 1.0;
      // 4 sturdy horizontal legs
      const legs =
        (ax >= 0.44 && ax <= 0.88 && ny >= -0.06 && ny <= 0.1) ||
        (ax >= 0.44 && ax <= 0.86 && ny >= 0.38 && ny <= 0.54);
      // Tail
      const tail = ax <= 0.08 && ny >= 0.6 && ny <= 0.92;
      return horns || head || body || legs || tail;
    }),
    commanderDot: { x: 0, y: -0.48 },
    playerStart: { x: 0, y: -1.14 },
    guardSlots: samplePoints(
      filterGrid(21, 21, (_ix, _iy, nx, ny) => {
        const ax = Math.abs(nx);
        const hornDist = Math.abs(ax - (0.14 + Math.max(0, -0.46 - ny) * 1.15));
        const horns = ny >= -0.9 && ny <= -0.48 && hornDist <= 0.11;
        const head = Math.hypot(nx, ny + 0.44) <= 0.24 || (ax <= 0.16 && ny >= -0.4 && ny <= -0.05);
        const body = (nx / 0.56) ** 2 + ((ny - 0.26) / 0.42) ** 2 <= 1.0;
        const legs =
          (ax >= 0.44 && ax <= 0.88 && ny >= -0.06 && ny <= 0.1) ||
          (ax >= 0.44 && ax <= 0.86 && ny >= 0.38 && ny <= 0.54);
        const tail = ax <= 0.08 && ny >= 0.6 && ny <= 0.92;
        return horns || head || body || legs || tail;
      }),
      46,
      { x: 0, y: -0.48 }
    ),
    heroSlots: [
      { x: -0.56, y: -0.78 },
      { x: 0.56, y: -0.78 },
      { x: -0.76, y: 0.02 },
      { x: 0.76, y: 0.02 },
      { x: -0.74, y: 0.46 },
      { x: 0.74, y: 0.46 },
      { x: -0.28, y: 0.24 },
      { x: 0.28, y: 0.24 },
    ],
  },
  trimukha: {
    id: 'trimukha',
    numberGu: '૨૩',
    nameGu: 'ત્રિમુખ વ્યૂહ',
    shortLabelGu: 'ત્રિમુખ',
    englishName: 'TRIMUKHA VYUHA',
    descGu: 'ત્રણ મુખની આકૃતિ — ત્રણ ગોળ ફાંકા કેન્દ્રની આસપાસ ત્રિકોણમાં જોડાયેલા. ત્રણ દિશામાં એકસાથે ધસારો.',
    accentColor: '#7a4562',
    dots: filterGrid(21, 21, (_ix, _iy, nx, ny) => {
      const top = Math.hypot(nx, ny + 0.44) <= 0.4;
      const bl = Math.hypot(nx + 0.44, ny - 0.36) <= 0.4;
      const br = Math.hypot(nx - 0.44, ny - 0.36) <= 0.4;
      const core = Math.hypot(nx, ny - 0.08) <= 0.28;
      return top || bl || br || core;
    }),
    commanderDot: { x: 0, y: 0.06 },
    playerStart: { x: 0, y: -1.14 },
    guardSlots: samplePoints(
      filterGrid(21, 21, (_ix, _iy, nx, ny) => {
        const top = Math.hypot(nx, ny + 0.44) <= 0.4;
        const bl = Math.hypot(nx + 0.44, ny - 0.36) <= 0.4;
        const br = Math.hypot(nx - 0.44, ny - 0.36) <= 0.4;
        const core = Math.hypot(nx, ny - 0.08) <= 0.28;
        return top || bl || br || core;
      }),
      46,
      { x: 0, y: 0.06 }
    ),
    heroSlots: [
      { x: 0, y: -0.68 },
      { x: -0.26, y: -0.34 },
      { x: 0.26, y: -0.34 },
      { x: -0.66, y: 0.34 },
      { x: 0.66, y: 0.34 },
      { x: -0.26, y: 0.54 },
      { x: 0.26, y: 0.54 },
      { x: 0, y: 0.28 },
    ],
  },
  kamala: {
    id: 'kamala',
    numberGu: '૨૪',
    nameGu: 'કમળ વ્યૂહ',
    shortLabelGu: 'કમળ',
    englishName: 'KAMALA VYUHA',
    descGu: 'કમળના ફૂલની આકૃતિ — વચ્ચે ગોળ કેન્દ્ર, આસપાસ આઠ નાની પાંખડીઓ અને બહાર આઠ મોટી પાંખડીઓ.',
    accentColor: '#b0486a',
    dots: filterGrid(21, 21, (_ix, _iy, nx, ny) => {
      const r = Math.hypot(nx, ny);
      const a = Math.atan2(ny, nx);
      // 8 long outer sharp star petals + 8 smaller inner petals + solid center
      const outerPetals = 0.42 + 0.52 * Math.pow(Math.abs(Math.cos(a * 4)), 3.2);
      const innerPetals = 0.38 + 0.22 * Math.pow(Math.abs(Math.cos(a * 4 + Math.PI / 4)), 1.6);
      return r <= Math.max(outerPetals, innerPetals);
    }),
    commanderDot: { x: 0, y: 0 },
    playerStart: { x: 0, y: -1.14 },
    guardSlots: samplePoints(
      filterGrid(21, 21, (_ix, _iy, nx, ny) => {
        const r = Math.hypot(nx, ny);
        const a = Math.atan2(ny, nx);
        const outerPetals = 0.42 + 0.52 * Math.pow(Math.abs(Math.cos(a * 4)), 3.2);
        const innerPetals = 0.38 + 0.22 * Math.pow(Math.abs(Math.cos(a * 4 + Math.PI / 4)), 1.6);
        return r <= Math.max(outerPetals, innerPetals);
      }),
      48,
      { x: 0, y: 0 }
    ),
    heroSlots: Array.from({ length: 8 }, (_, i) => {
      const a = (i * Math.PI * 2) / 8 - Math.PI / 2;
      const r = i % 2 === 0 ? 0.68 : 0.56;
      return { x: Number((Math.cos(a) * r).toFixed(3)), y: Number((Math.sin(a) * r).toFixed(3)) };
    }),
  },
};

export const VYUH_ORDER: VyuhId[] = [
  'garuda',
  'makara',
  'krauncha',
  'ardhachandra',
  'vajra',
  'mandala',
  'padma',
  'kamala',
  'shakata',
  'trishula',
  'suchi',
  'sarpa',
  'khadga_sarpa',
  'kurma',
  'matsya',
  'nakshatra',
  'shringataka',
  'asura',
  'mahisha',
  'bhramara',
  'trimukha',
  'sarvatobhadra',
  'ardhachakra',
  'mahasagar',
  'chakravyuha',
  'bahirgamana',
];

export const EIGHT_NEW_VYUHS: VyuhId[] = [
  'garuda',
  'makara',
  'krauncha',
  'ardhachandra',
  'vajra',
  'padma',
  'shakata',
  'sarvatobhadra',
];

export const ALL_CUSTOM_VYUHS: VyuhId[] = VYUH_ORDER.filter(
  (id) => id !== 'chakravyuha' && id !== 'bahirgamana'
);
