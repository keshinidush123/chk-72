import type { VyuhId } from './vyuhs';

export type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'VICTORY' | 'GAME_OVER';

export interface TierDefinition {
  /** 1 = outermost (Pankhadi / Rajas), 7 = center (Karnika / Duryodhana) */
  tier: number;
  labelGu: string;
  sectionGu: string;
  defendersGu: string;
  motionGu: string;
  verseRef: string;
  innerRadius: number;
  outerRadius: number;
  colorBase: string;
  colorShade: string;
  colorAccent: string;
  colorStroke: string;
  /** Angular speed in radians/sec (0 for Tier 7 Karnika — Duryodhana never moves) */
  rotSpeed: number;
  /** Total formation units on this ring (sum across all 7 tiers = 72) */
  unitCount: number;
  /** Number of breachable lotus gates / seams on the ring */
  gateCount: number;
  /** Named heroes from the Drona Parva PDF */
  heroes: {
    nameGu: string;
    hp: number;
    angleOffset: number;
    role: 'maharathi' | 'gatekeeper' | 'sovereign';
    weapon: 'bow' | 'mace' | 'spear' | 'chakra';
  }[];
  guardHp: number;
  fireInterval: number;
  projectileSpeed: number;
  gateMaxHp: number;
}

/**
 * Authentic 7-tier Chakravyuha (Padmavyuha) blueprint
 * Source: Mahabharata, Drona Parva (7.33.12; 7.34.2–3, 9–10, 15, 18–20)
 * Total Guardian Formations across all 7 tiers: 18 + 15 + 12 + 11 + 7 + 8 + 1 = 72
 */
export const TIER_DEFINITIONS: TierDefinition[] = [
  {
    tier: 1,
    labelGu: 'સ્તર ૧ · પાંખડી',
    sectionGu: 'પાંખડી (સૌથી બહારનું ઘેરું)',
    defendersGu: 'રાજાઓ',
    motionGu: 'ભ્રમણ કરતા',
    verseRef: '૭.૩૪.૨',
    innerRadius: 640,
    outerRadius: 692,
    colorBase: '#d8b0c2',
    colorShade: '#b98aa0',
    colorAccent: '#8e516e',
    colorStroke: '#6f4256',
    rotSpeed: 0.11,
    unitCount: 18,
    gateCount: 4,
    heroes: [],
    guardHp: 38,
    fireInterval: 2.35,
    projectileSpeed: 215,
    gateMaxHp: 65,
  },
  {
    tier: 2,
    labelGu: 'સ્તર ૨ · કેસર',
    sectionGu: 'કેસર (તંતુ)',
    defendersGu: 'રાજકુમારો',
    motionGu: 'ભ્રમણ કરતા',
    verseRef: '૭.૩૪.૩',
    innerRadius: 542,
    outerRadius: 594,
    colorBase: '#b1b9d1',
    colorShade: '#8c96b4',
    colorAccent: '#546188',
    colorStroke: '#465070',
    rotSpeed: -0.15,
    unitCount: 15,
    gateCount: 3,
    heroes: [],
    guardHp: 46,
    fireInterval: 2.15,
    projectileSpeed: 230,
    gateMaxHp: 78,
  },
  {
    tier: 3,
    labelGu: 'સ્તર ૩ · મધ્ય ઘેરો (બાહ્ય)',
    sectionGu: 'મધ્ય ઘેરો',
    defendersGu: 'ભૂરિશ્રવા, શલ્ય, શકુનિ',
    motionGu: 'ભ્રમણ કરતા',
    verseRef: '૭.૩૪.૧૮–૨૦',
    innerRadius: 444,
    outerRadius: 496,
    colorBase: '#97b06f',
    colorShade: '#789151',
    colorAccent: '#485d27',
    colorStroke: '#3f5222',
    rotSpeed: 0.18,
    unitCount: 12,
    gateCount: 3,
    heroes: [
      { nameGu: 'ભૂરિશ્રવા', hp: 135, angleOffset: 0, role: 'maharathi', weapon: 'spear' },
      { nameGu: 'શલ્ય', hp: 145, angleOffset: (Math.PI * 2) / 3, role: 'maharathi', weapon: 'mace' },
      { nameGu: 'શકુનિ', hp: 115, angleOffset: (Math.PI * 4) / 3, role: 'maharathi', weapon: 'bow' },
    ],
    guardHp: 56,
    fireInterval: 1.95,
    projectileSpeed: 245,
    gateMaxHp: 90,
  },
  {
    tier: 4,
    labelGu: 'સ્તર ૪ · મધ્ય ઘેરો (મધ્ય)',
    sectionGu: 'મધ્ય ઘેરો',
    defendersGu: 'અશ્વત્થામા અને ધૃતરાષ્ટ્રના ૩૦ પુત્રો',
    motionGu: 'ભ્રમણ કરતા',
    verseRef: '૭.૩૪.૧૮–૨૦',
    innerRadius: 346,
    outerRadius: 398,
    colorBase: '#7d9b52',
    colorShade: '#607a39',
    colorAccent: '#364d19',
    colorStroke: '#314417',
    rotSpeed: -0.22,
    unitCount: 11,
    gateCount: 2,
    heroes: [
      { nameGu: 'અશ્વત્થામા', hp: 185, angleOffset: Math.PI * 0.15, role: 'maharathi', weapon: 'bow' },
    ],
    guardHp: 64,
    fireInterval: 1.85,
    projectileSpeed: 255,
    gateMaxHp: 105,
  },
  {
    tier: 5,
    labelGu: 'સ્તર ૫ · દ્વાર ઘેરો',
    sectionGu: 'મધ્ય ઘેરો (દ્વાર-રક્ષક)',
    defendersGu: 'જયદ્રથ (સિંધુરાજ)',
    motionGu: 'ભ્રમણ કરતો · પાછળ દ્વાર બંધ કરે',
    verseRef: '૭.૩૪.૧૮–૨૦',
    innerRadius: 248,
    outerRadius: 300,
    colorBase: '#9e8f53',
    colorShade: '#7d703b',
    colorAccent: '#4f451d',
    colorStroke: '#453c1a',
    rotSpeed: 0.25,
    unitCount: 7,
    gateCount: 2,
    heroes: [
      { nameGu: 'જયદ્રથ', hp: 220, angleOffset: -Math.PI / 2, role: 'gatekeeper', weapon: 'mace' },
    ],
    guardHp: 74,
    fireInterval: 1.75,
    projectileSpeed: 265,
    gateMaxHp: 118,
  },
  {
    tier: 6,
    labelGu: 'સ્તર ૬ · આંતરિક ઘેરો',
    sectionGu: 'આંતરિક ઘેરો',
    defendersGu: 'કર્ણ, દુઃશાસન, કૃપ',
    motionGu: 'ભ્રમણ કરતા · કેન્દ્રની નજીક',
    verseRef: '૭.૩૪.૯',
    innerRadius: 150,
    outerRadius: 202,
    colorBase: '#de9a4c',
    colorShade: '#bc782e',
    colorAccent: '#784412',
    colorStroke: '#663a10',
    rotSpeed: -0.29,
    unitCount: 8,
    gateCount: 2,
    heroes: [
      { nameGu: 'કર્ણ', hp: 265, angleOffset: -Math.PI / 2, role: 'maharathi', weapon: 'bow' },
      { nameGu: 'દુઃશાસન', hp: 210, angleOffset: Math.PI / 6, role: 'maharathi', weapon: 'mace' },
      { nameGu: 'કૃપ', hp: 195, angleOffset: (Math.PI * 5) / 6, role: 'maharathi', weapon: 'spear' },
    ],
    guardHp: 85,
    fireInterval: 1.55,
    projectileSpeed: 280,
    gateMaxHp: 132,
  },
  {
    tier: 7,
    labelGu: 'સ્તર ૭ · કર્ણિકા (કેન્દ્ર)',
    sectionGu: 'કર્ણિકા (કેન્દ્ર)',
    defendersGu: 'દુર્યોધન',
    motionGu: 'સ્થિર · હલતો નથી',
    verseRef: '૭.૩૪.૩',
    innerRadius: 0,
    outerRadius: 104,
    colorBase: '#cf7b27',
    colorShade: '#a45b16',
    colorAccent: '#5d2e07',
    colorStroke: '#522906',
    rotSpeed: 0,
    unitCount: 1,
    gateCount: 0,
    heroes: [
      { nameGu: 'દુર્યોધન', hp: 620, angleOffset: 0, role: 'sovereign', weapon: 'chakra' },
    ],
    guardHp: 0,
    fireInterval: 1.4,
    projectileSpeed: 270,
    gateMaxHp: 0,
  },
];

export const TOTAL_GUARDIANS = TIER_DEFINITIONS.reduce((acc, t) => acc + t.unitCount, 0); // 72
export const AGNEYA_MAX_CHARGES = 1;

export type ThrowableWeaponId = 'gada' | 'bhala' | 'talwar' | 'katari' | 'chakra' | 'parashu';

export interface ThrowableWeaponConfig {
  id: ThrowableWeaponId;
  labelGu: string;
  descGu: string;
  color: string;
  speed: number;
  damage: number;
  cooldown: number;
  radius: number;
  gateMult: number;
  maxLife: number;
  count: number;
  pierce: boolean;
  breaksShield: boolean;
  deflectsArrows: boolean;
}

export const THROWABLE_WEAPONS: Record<ThrowableWeaponId, ThrowableWeaponConfig> = {
  gada: {
    id: 'gada',
    labelGu: 'ગદા',
    descGu: 'ઢાલ અને દ્વાર તોડનાર ભારે ગદા',
    color: '#f2b84b',
    speed: 590,
    damage: 52,
    cooldown: 0.62,
    radius: 15,
    gateMult: 1.65,
    maxLife: 1.05,
    count: 1,
    pierce: true,
    breaksShield: true,
    deflectsArrows: true,
  },
  bhala: {
    id: 'bhala',
    labelGu: 'ભાલું',
    descGu: 'વેગથી ચીરી જતું અણીદાર ભાલું',
    color: '#d9b26f',
    speed: 820,
    damage: 44,
    cooldown: 0.44,
    radius: 11,
    gateMult: 1.35,
    maxLife: 0.92,
    count: 1,
    pierce: true,
    breaksShield: false,
    deflectsArrows: false,
  },
  talwar: {
    id: 'talwar',
    labelGu: 'તલવાર',
    descGu: 'તીર કાપીને ફરતી ધારદાર તલવાર',
    color: '#d9e3f0',
    speed: 650,
    damage: 42,
    cooldown: 0.48,
    radius: 14,
    gateMult: 1.15,
    maxLife: 0.95,
    count: 1,
    pierce: true,
    breaksShield: false,
    deflectsArrows: true,
  },
  katari: {
    id: 'katari',
    labelGu: 'કટારી',
    descGu: 'એકસાથે ૩ ઝડપી કટારીઓનો પ્રહાર',
    color: '#b8d8e8',
    speed: 740,
    damage: 25,
    cooldown: 0.38,
    radius: 9,
    gateMult: 1.0,
    maxLife: 0.8,
    count: 3,
    pierce: false,
    breaksShield: false,
    deflectsArrows: false,
  },
  chakra: {
    id: 'chakra',
    labelGu: 'ચક્ર',
    descGu: 'વિજળી ગતિએ ફરતું ધારદાર ચક્ર',
    color: '#ffd96b',
    speed: 675,
    damage: 48,
    cooldown: 0.56,
    radius: 14,
    gateMult: 1.25,
    maxLife: 1.02,
    count: 1,
    pierce: true,
    breaksShield: false,
    deflectsArrows: true,
  },
  parashu: {
    id: 'parashu',
    labelGu: 'પરશુ',
    descGu: 'ઢાલ અને કિલ્લાના દ્વાર ચીરતો પરશુ',
    color: '#d99864',
    speed: 545,
    damage: 58,
    cooldown: 0.68,
    radius: 16,
    gateMult: 1.85,
    maxLife: 1.02,
    count: 1,
    pierce: true,
    breaksShield: true,
    deflectsArrows: true,
  },
};

export const THROWABLE_WEAPON_ORDER: ThrowableWeaponId[] = [
  'gada',
  'bhala',
  'talwar',
  'katari',
  'chakra',
  'parashu',
];

export type ArrowStyleId = 'suvarna' | 'agni' | 'vayu' | 'vajra';

export interface ArrowStyleConfig {
  id: ArrowStyleId;
  labelGu: string;
  color: string;
  glowColor: string;
  tipColor: string;
  speed: number;
  damage: number;
  cooldown: number;
  radius: number;
  gateMult: number;
}

export const ARROW_STYLES: Record<ArrowStyleId, ArrowStyleConfig> = {
  suvarna: {
    id: 'suvarna',
    labelGu: 'સુવર્ણ',
    color: '#ffd670',
    glowColor: 'rgba(255, 214, 112, 0.36)',
    tipColor: '#fff6ce',
    speed: 640,
    damage: 24,
    cooldown: 0.19,
    radius: 5,
    gateMult: 1.0,
  },
  agni: {
    id: 'agni',
    labelGu: 'અગ્નિ',
    color: '#ff6e24',
    glowColor: 'rgba(255, 110, 36, 0.5)',
    tipColor: '#ffe89e',
    speed: 605,
    damage: 28,
    cooldown: 0.21,
    radius: 6,
    gateMult: 1.18,
  },
  vayu: {
    id: 'vayu',
    labelGu: 'વાયુ',
    color: '#80e5ff',
    glowColor: 'rgba(128, 229, 255, 0.45)',
    tipColor: '#ecfbff',
    speed: 775,
    damage: 19,
    cooldown: 0.14,
    radius: 4.5,
    gateMult: 0.92,
  },
  vajra: {
    id: 'vajra',
    labelGu: 'વજ્ર',
    color: '#d49cff',
    glowColor: 'rgba(212, 156, 255, 0.48)',
    tipColor: '#fff29e',
    speed: 695,
    damage: 34,
    cooldown: 0.26,
    radius: 6.5,
    gateMult: 1.12,
  },
};

export const ARROW_STYLE_ORDER: ArrowStyleId[] = ['suvarna', 'agni', 'vayu', 'vajra'];

export type DivyastraId =
  | 'agneyastra'
  | 'brahmastra'
  | 'narayanastra'
  | 'vasavi'
  | 'nagastra'
  | 'varunastra'
  | 'vayavyastra';

export interface DivyastraConfig {
  id: DivyastraId;
  nameGu: string;
  shortLabelGu: string;
  wieldersGu: string;
  effectGu: string;
  maxCharges: number;
  color: string;
  borderColor: string;
  bgColor: string;
  hoverBgColor: string;
  glowColor: string;
}

export const DIVYASTRA_CONFIGS: Record<DivyastraId, DivyastraConfig> = {
  agneyastra: {
    id: 'agneyastra',
    nameGu: 'આગ્નેયાસ્ત્ર',
    shortLabelGu: 'આગ્નેય',
    wieldersGu: 'અર્જુન, દ્રોણ, કૃપ',
    effectGu: 'એક જ વાર — એક અગ્નિ-તીર ૭ સળગતા તીરોમાં ફાટે, ધુમાડો અને દ્વાર પર વધુ અસર',
    maxCharges: 1,
    color: '#ff6e24',
    borderColor: '#ffe28a',
    bgColor: '#cc3f12',
    hoverBgColor: '#e04816',
    glowColor: 'rgba(255, 118, 28, 0.85)',
  },
  brahmastra: {
    id: 'brahmastra',
    nameGu: 'બ્રહ્માસ્ત્ર',
    shortLabelGu: 'બ્રહ્મ',
    wieldersGu: 'અર્જુન, અશ્વત્થામા, દ્રોણ',
    effectGu: 'એક જ વાર — આકાશમાં ફરતું તેજોચક્ર, પ્રકાશનો વરસાદ અને પ્રચંડ ધડાકો',
    maxCharges: 1,
    color: '#ffd65c',
    borderColor: '#fff5b8',
    bgColor: '#b07b0a',
    hoverBgColor: '#c98e0e',
    glowColor: 'rgba(255, 224, 110, 0.9)',
  },
  narayanastra: {
    id: 'narayanastra',
    nameGu: 'નારાયણાસ્ત્ર',
    shortLabelGu: 'નારાયણ',
    wieldersGu: 'અશ્વત્થામા',
    effectGu: 'એક જ વાર — સોનેરી તીરોનો વિશાળ વરસાદ જે બધી દિશામાં શત્રુઓને ભેદે',
    maxCharges: 1,
    color: '#f7b93e',
    borderColor: '#fff0ad',
    bgColor: '#9c5a0d',
    hoverBgColor: '#b56a12',
    glowColor: 'rgba(248, 194, 72, 0.88)',
  },
  vasavi: {
    id: 'vasavi',
    nameGu: 'વાસવી શક્તિ',
    shortLabelGu: 'વાસવી',
    wieldersGu: 'કર્ણ (ઇન્દ્ર પાસેથી)',
    effectGu: 'એક જ વાર — વીજળીની ગતિએ અચૂક વાર, ઢાલ અને રક્ષકોને આરપાર ભેદે',
    maxCharges: 1,
    color: '#fff199',
    borderColor: '#ffffff',
    bgColor: '#4c599e',
    hoverBgColor: '#5e6eb8',
    glowColor: 'rgba(200, 224, 255, 0.95)',
  },
  nagastra: {
    id: 'nagastra',
    nameGu: 'નાગાસ્ત્ર',
    shortLabelGu: 'નાગ',
    wieldersGu: 'કર્ણ (અશ્વસેનનું)',
    effectGu: 'એક જ વાર — ફૂંફાડા સાથે સર્પની જેમ લહેરાતું તીર જે શત્રુ તરફ વળે',
    maxCharges: 1,
    color: '#5ad683',
    borderColor: '#c4ffd6',
    bgColor: '#1f6b41',
    hoverBgColor: '#278250',
    glowColor: 'rgba(84, 222, 128, 0.85)',
  },
  varunastra: {
    id: 'varunastra',
    nameGu: 'વારુણાસ્ત્ર',
    shortLabelGu: 'વારુણ',
    wieldersGu: 'અર્જુન, ભૂરિશ્રવા',
    effectGu: 'એક જ વાર — જળનો વરસાદ, અગ્નિ-તીર શાંત કરે અને બાષ્પ ઊઠાવે',
    maxCharges: 1,
    color: '#4fc3ff',
    borderColor: '#cceeff',
    bgColor: '#145f8c',
    hoverBgColor: '#1a75ab',
    glowColor: 'rgba(88, 196, 255, 0.85)',
  },
  vayavyastra: {
    id: 'vayavyastra',
    nameGu: 'વાયવ્યાસ્ત્ર',
    shortLabelGu: 'વાયવ્ય',
    wieldersGu: 'અર્જુન, જયદ્રથ',
    effectGu: 'એક જ વાર — ચક્રાવત અને ધૂળની આંધી, તીરોને વિખેરી નાખે',
    maxCharges: 1,
    color: '#c9e6ea',
    borderColor: '#f2fcff',
    bgColor: '#486a73',
    hoverBgColor: '#58808a',
    glowColor: 'rgba(205, 236, 242, 0.82)',
  },
};

export const DIVYASTRA_PLAYABLE_ORDER: DivyastraId[] = [
  'agneyastra',
  'brahmastra',
  'narayanastra',
  'vasavi',
  'nagastra',
  'varunastra',
  'vayavyastra',
];

export interface DivyastraLoreEntry {
  nameGu: string;
  wieldersGu: string;
  effectGu: string;
  playable: boolean;
}

export const DIVYASTRA_LORE_ENTRIES: DivyastraLoreEntry[] = [
  ...DIVYASTRA_PLAYABLE_ORDER.map((id) => ({
    nameGu: DIVYASTRA_CONFIGS[id].nameGu,
    wieldersGu: DIVYASTRA_CONFIGS[id].wieldersGu,
    effectGu: DIVYASTRA_CONFIGS[id].effectGu,
    playable: true,
  })),
  {
    nameGu: 'પાશુપતાસ્ત્ર',
    wieldersGu: 'અર્જુન (શિવ પાસેથી)',
    effectGu: 'ત્રિશૂળ જેવો પ્રકાશ અને ત્રણે દિશામાં અગ્નિ; મહાભારતના યુદ્ધમાં પ્રયોગ થયો નથી',
    playable: false,
  },
  {
    nameGu: 'વૈષ્ણવાસ્ત્ર',
    wieldersGu: 'ભગદત્ત',
    effectGu: 'સોનેરી ચક્ર; કૃષ્ણે વક્ષસ્થળે ઝીલી લીધું અને એ માળા બની ગયું',
    playable: false,
  },
];

export interface DivyastraShot {
  number: number;
  titleGu: string;
  descGu: string;
  cameraGu: string;
}

export const DIVYASTRA_SHOT_SEQUENCE: DivyastraShot[] = [
  { number: 1, titleGu: 'મંત્ર-આવાહન', descGu: 'યોદ્ધો ધનુષ્ય ખેંચે છે; તીર પર સોનેરી પ્રકાશ ચમકે છે', cameraGu: 'ક્લોઝ-અપ, ધીમો મોશન' },
  { number: 2, titleGu: 'અગ્નિ-સ્તંભ', descGu: 'તીર છૂટે છે; આકાશમાં અગ્નિનો સ્તંભ અને સેના ઊડી જાય છે', cameraGu: 'વાઈડ શોટ, ઊંચો ખૂણો' },
  { number: 3, titleGu: 'બ્રહ્માસ્ત્ર તેજોચક્ર', descGu: 'આકાશમાં ફરતું તેજોચક્ર; નીચે ધૂળ અને ધુમાડો', cameraGu: 'આકાશ તરફ ઊભું નીચેનું દૃશ્ય' },
  { number: 4, titleGu: 'નારાયણાસ્ત્ર વર્ષા', descGu: 'સોનેરી તીરોનો વરસાદ; શરણ લેવાથી અસ્ત્ર શાંત થાય છે', cameraGu: 'સાઈડ શોટ' },
  { number: 5, titleGu: 'વાસવી શક્તિ', descGu: 'વીજળીની ગતિએ ફૂટીને પર્વત જેવા શત્રુને વીંધે છે', cameraGu: 'ટ્રેકિંગ શોટ' },
  { number: 6, titleGu: 'અગ્નિ-જળ ટક્કર', descGu: 'આગ્નેયાસ્ત્ર અને વારુણાસ્ત્રની ટક્કર; બાષ્પ અને વરસાદ', cameraGu: 'વાઈડ શોટ, અંતે ક્લોઝ-અપ' },
];

export interface ShotMilestone {
  number: number;
  titleGu: string;
  descGu: string;
  cameraGu: string;
}

export const SHOT_SEQUENCE: ShotMilestone[] = [
  {
    number: 1,
    titleGu: 'વ્યૂહ દર્શન',
    descGu: 'સાત ફરતા વલય, કેન્દ્રમાં સ્થિર દુર્યોધન',
    cameraGu: 'આકાશમાંથી ઊભું નીચેનું દૃશ્ય',
  },
  {
    number: 2,
    titleGu: 'અભિમન્યુ પ્રવેશ',
    descGu: 'બહારના સ્તર સામે રથ, ધનુષ અને બાણ',
    cameraGu: 'રથની પાછળથી ટ્રેકિંગ',
  },
  {
    number: 3,
    titleGu: 'સ્તર ભેદન',
    descGu: 'સૈનિકોને ચીરીને અંદરની તરફ પ્રયાણ',
    cameraGu: 'નીચા કોણે ધીમો મોશન',
  },
  {
    number: 4,
    titleGu: 'દ્વાર બંધ',
    descGu: 'પ્રવેશ પછી પાછળ દ્વાર બંધ, ચક્ર ફરી ઘૂમે',
    cameraGu: 'પાછળથી ઊંચો શોટ',
  },
  {
    number: 5,
    titleGu: 'મહારથી યુદ્ધ',
    descGu: 'કર્ણ, દુઃશાસન, અશ્વત્થામા, જયદ્રથ સાથે સંગ્રામ',
    cameraGu: 'ક્લોઝ-અપ અને સાઈડ શોટ',
  },
  {
    number: 6,
    titleGu: 'કર્ણિકા — અંતિમ દ્વંદ્વ',
    descGu: 'કેન્દ્રના સ્થિર દુર્યોધન સામે આમને-સામને',
    cameraGu: 'બંને ચહેરા પર ક્લોઝ-અપ',
  },
];

export type DifficultyMode = 'simple' | 'medium' | 'hard';
export type LevelId =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 14
  | 15
  | 16
  | 17
  | 18
  | 19
  | 20
  | 21
  | 22
  | 23
  | 24
  | 25
  | 26;

export interface DifficultyConfig {
  id: DifficultyMode;
  labelGu: string;
  playerHp: number;
  playerShieldHp: number;
  ringSpeedMult: number;
  enemyHpMult: number;
  enemyDamageMult: number;
  enemyFireIntervalMult: number;
  enemyShieldMult: number;
  scoreMult: number;
  healDropChance: number;
}

export const DIFFICULTY_CONFIGS: Record<DifficultyMode, DifficultyConfig> = {
  simple: {
    id: 'simple',
    labelGu: 'સરળ',
    playerHp: 245,
    playerShieldHp: 135,
    ringSpeedMult: 0.76,
    enemyHpMult: 0.78,
    enemyDamageMult: 0.65,
    enemyFireIntervalMult: 1.32,
    enemyShieldMult: 0.72,
    scoreMult: 0.85,
    healDropChance: 0.28,
  },
  medium: {
    id: 'medium',
    labelGu: 'મધ્યમ',
    playerHp: 185,
    playerShieldHp: 100,
    ringSpeedMult: 1.0,
    enemyHpMult: 1.0,
    enemyDamageMult: 1.0,
    enemyFireIntervalMult: 1.0,
    enemyShieldMult: 1.0,
    scoreMult: 1.0,
    healDropChance: 0.16,
  },
  hard: {
    id: 'hard',
    labelGu: 'કઠિન',
    playerHp: 150,
    playerShieldHp: 82,
    ringSpeedMult: 1.34,
    enemyHpMult: 1.3,
    enemyDamageMult: 1.38,
    enemyFireIntervalMult: 0.78,
    enemyShieldMult: 1.35,
    scoreMult: 1.5,
    healDropChance: 0.1,
  },
};

export const DIFFICULTY_ORDER: DifficultyMode[] = ['simple', 'medium', 'hard'];

export interface LevelTheme {
  groundBase: string;
  groundGrainA: string;
  groundGrainB: string;
  groundGrainC: string;
  groundStreak: string;
  sunInner: string;
  sunMid: string;
  sunOuter: string;
  vignetteEdge: string;
  shadowColor: string;
  dustColor: string;
  isDark: boolean;
  ringColors: { base: string; shade: string; accent: string; stroke: string }[];
  vanguardBg: string;
  vanguardStroke: string;
  vanguardTitle: string;
  vanguardSub: string;
  nameplateColor: string;
  torchGlow: boolean;
}

export interface LevelConfig {
  id: LevelId;
  vyuhId: VyuhId;
  labelGu: string;
  titleGu: string;
  subtitleGu: string;
  ringSpeedMult: number;
  enemyHpMult: number;
  gateHpMult: number;
  enemyFireIntervalMult: number;
  enemyShieldMult: number;
  scoreMult: number;
  duryodhanaPetals: number;
  theme: LevelTheme;
}

const THEME_NOON: LevelTheme = {
  groundBase: '#e7d6b6',
  groundGrainA: 'rgba(138, 102, 62, 0.11)',
  groundGrainB: 'rgba(255, 245, 224, 0.18)',
  groundGrainC: 'rgba(104, 72, 42, 0.08)',
  groundStreak: 'rgba(145, 108, 65, 0.08)',
  sunInner: 'rgba(255, 245, 210, 0.35)',
  sunMid: 'rgba(232, 208, 165, 0.08)',
  sunOuter: 'rgba(130, 88, 44, 0.2)',
  vignetteEdge: 'rgba(66, 40, 18, 0.34)',
  shadowColor: 'rgba(72, 46, 20, 0.16)',
  dustColor: '232, 206, 158',
  isDark: false,
  ringColors: [
    { base: '#d8b0c2', shade: '#b98aa0', accent: '#8e516e', stroke: '#6f4256' },
    { base: '#b1b9d1', shade: '#8c96b4', accent: '#546188', stroke: '#465070' },
    { base: '#97b06f', shade: '#789151', accent: '#485d27', stroke: '#3f5222' },
    { base: '#7d9b52', shade: '#607a39', accent: '#364d19', stroke: '#314417' },
    { base: '#9e8f53', shade: '#7d703b', accent: '#4f451d', stroke: '#453c1a' },
    { base: '#de9a4c', shade: '#bc782e', accent: '#784412', stroke: '#663a10' },
    { base: '#cf7b27', shade: '#a45b16', accent: '#5d2e07', stroke: '#522906' },
  ],
  vanguardBg: 'rgba(244, 232, 206, 0.78)',
  vanguardStroke: 'rgba(110, 74, 42, 0.45)',
  vanguardTitle: '#3b2412',
  vanguardSub: '#6b4728',
  nameplateColor: '#2b180a',
  torchGlow: false,
};

const THEME_SUNSET: LevelTheme = {
  groundBase: '#cb9978',
  groundGrainA: 'rgba(102, 46, 30, 0.14)',
  groundGrainB: 'rgba(255, 210, 160, 0.15)',
  groundGrainC: 'rgba(72, 28, 22, 0.1)',
  groundStreak: 'rgba(128, 56, 32, 0.11)',
  sunInner: 'rgba(255, 198, 122, 0.34)',
  sunMid: 'rgba(196, 110, 68, 0.12)',
  sunOuter: 'rgba(76, 28, 24, 0.32)',
  vignetteEdge: 'rgba(48, 18, 14, 0.44)',
  shadowColor: 'rgba(54, 22, 16, 0.24)',
  dustColor: '238, 168, 118',
  isDark: false,
  ringColors: [
    { base: '#c9888b', shade: '#9e5d64', accent: '#6d2d37', stroke: '#57222b' },
    { base: '#b594aa', shade: '#8d6d83', accent: '#553a4e', stroke: '#442e3e' },
    { base: '#9e8c57', shade: '#7a6939', accent: '#4e421d', stroke: '#3e3416' },
    { base: '#b2744a', shade: '#8c5330', accent: '#5b3016', stroke: '#4a2610' },
    { base: '#9f6a4f', shade: '#794932', accent: '#4e2918', stroke: '#3e2012' },
    { base: '#d47f3a', shade: '#a95a20', accent: '#6c320b', stroke: '#592808' },
    { base: '#c45721', shade: '#913810', accent: '#521d05', stroke: '#421604' },
  ],
  vanguardBg: 'rgba(246, 222, 196, 0.82)',
  vanguardStroke: 'rgba(104, 42, 24, 0.52)',
  vanguardTitle: '#3a180d',
  vanguardSub: '#6b321d',
  nameplateColor: '#2c1108',
  torchGlow: true,
};

const THEME_NIGHT: LevelTheme = {
  groundBase: '#1f2538',
  groundGrainA: 'rgba(148, 168, 220, 0.08)',
  groundGrainB: 'rgba(245, 225, 170, 0.07)',
  groundGrainC: 'rgba(10, 12, 24, 0.22)',
  groundStreak: 'rgba(130, 152, 204, 0.06)',
  sunInner: 'rgba(218, 228, 255, 0.16)',
  sunMid: 'rgba(72, 86, 134, 0.08)',
  sunOuter: 'rgba(10, 12, 26, 0.42)',
  vignetteEdge: 'rgba(8, 10, 22, 0.62)',
  shadowColor: 'rgba(6, 8, 18, 0.45)',
  dustColor: '198, 178, 130',
  isDark: true,
  ringColors: [
    { base: '#6e5070', shade: '#513754', accent: '#996d9c', stroke: '#c7a474' },
    { base: '#415578', shade: '#2f3f5d', accent: '#6d8abf', stroke: '#b89b6e' },
    { base: '#3d5c52', shade: '#2b433b', accent: '#6ca18d', stroke: '#c4a66a' },
    { base: '#4d5d3f', shade: '#37442c', accent: '#8ca36a', stroke: '#c8a665' },
    { base: '#6e573b', shade: '#503d27', accent: '#b89056', stroke: '#d8b468' },
    { base: '#8c4c2d', shade: '#66341c', accent: '#df8b46', stroke: '#f0c46c' },
    { base: '#a65c1f', shade: '#733c0f', accent: '#f4bc58', stroke: '#ffe08a' },
  ],
  vanguardBg: 'rgba(36, 40, 62, 0.88)',
  vanguardStroke: 'rgba(218, 178, 104, 0.55)',
  vanguardTitle: '#fae9c2',
  vanguardSub: '#d4be8e',
  nameplateColor: '#fff2cc',
  torchGlow: true,
};

export const LEVEL_CONFIGS: Record<LevelId, LevelConfig> = {
  1: { id: 1, vyuhId: 'garuda', labelGu: 'લેવલ ૧', titleGu: 'ગરુડ વ્યૂહ', subtitleGu: 'બપોરનું કુરુક્ષેત્ર · ઝડપી હુમલો', ringSpeedMult: 1.0, enemyHpMult: 0.9, gateHpMult: 0.9, enemyFireIntervalMult: 1.1, enemyShieldMult: 0.88, scoreMult: 1.0, duryodhanaPetals: 6, theme: THEME_NOON },
  2: { id: 2, vyuhId: 'makara', labelGu: 'લેવલ ૨', titleGu: 'મકર વ્યૂહ', subtitleGu: 'બપોરનું કુરુક્ષેત્ર · ખુલ્લું જડબું', ringSpeedMult: 1.03, enemyHpMult: 0.94, gateHpMult: 0.93, enemyFireIntervalMult: 1.07, enemyShieldMult: 0.92, scoreMult: 1.06, duryodhanaPetals: 6, theme: THEME_NOON },
  3: { id: 3, vyuhId: 'krauncha', labelGu: 'લેવલ ૩', titleGu: 'ક્રૌંચ વ્યૂહ', subtitleGu: 'બપોરનું કુરુક્ષેત્ર · રક્ષણ અને હુમલો', ringSpeedMult: 1.06, enemyHpMult: 0.98, gateHpMult: 0.96, enemyFireIntervalMult: 1.05, enemyShieldMult: 0.96, scoreMult: 1.12, duryodhanaPetals: 6, theme: THEME_NOON },
  4: { id: 4, vyuhId: 'ardhachandra', labelGu: 'લેવલ ૪', titleGu: 'અર્ધચંદ્ર વ્યૂહ', subtitleGu: 'બપોરનું કુરુક્ષેત્ર · ઘેરાબંધી', ringSpeedMult: 1.09, enemyHpMult: 1.02, gateHpMult: 0.99, enemyFireIntervalMult: 1.02, enemyShieldMult: 1.0, scoreMult: 1.18, duryodhanaPetals: 7, theme: THEME_NOON },
  5: { id: 5, vyuhId: 'vajra', labelGu: 'લેવલ ૫', titleGu: 'વજ્ર વ્યૂહ', subtitleGu: 'બપોરનું કુરુક્ષેત્ર · અણીદાર પ્રહાર', ringSpeedMult: 1.12, enemyHpMult: 1.06, gateHpMult: 1.02, enemyFireIntervalMult: 1.0, enemyShieldMult: 1.04, scoreMult: 1.25, duryodhanaPetals: 7, theme: THEME_NOON },
  6: { id: 6, vyuhId: 'mandala', labelGu: 'લેવલ ૬', titleGu: 'મંડળ વ્યૂહ', subtitleGu: 'બપોરનું કુરુક્ષેત્ર · ત્રણ વર્તુળ', ringSpeedMult: 1.14, enemyHpMult: 1.1, gateHpMult: 1.06, enemyFireIntervalMult: 0.98, enemyShieldMult: 1.08, scoreMult: 1.32, duryodhanaPetals: 7, theme: THEME_NOON },
  7: { id: 7, vyuhId: 'padma', labelGu: 'લેવલ ૭', titleGu: 'પદ્મ વ્યૂહ', subtitleGu: 'સંધ્યા રણભૂમિ · આઠ પાંખડી કમળ', ringSpeedMult: 1.16, enemyHpMult: 1.14, gateHpMult: 1.1, enemyFireIntervalMult: 0.96, enemyShieldMult: 1.12, scoreMult: 1.38, duryodhanaPetals: 8, theme: THEME_SUNSET },
  8: { id: 8, vyuhId: 'kamala', labelGu: 'લેવલ ૮', titleGu: 'કમળ વ્યૂહ', subtitleGu: 'સંધ્યા રણભૂમિ · સોળ પાંખડી કમળ', ringSpeedMult: 1.18, enemyHpMult: 1.18, gateHpMult: 1.13, enemyFireIntervalMult: 0.94, enemyShieldMult: 1.16, scoreMult: 1.45, duryodhanaPetals: 8, theme: THEME_SUNSET },
  9: { id: 9, vyuhId: 'shakata', labelGu: 'લેવલ ૯', titleGu: 'શકટ વ્યૂહ', subtitleGu: 'સંધ્યા રણભૂમિ · હુમલાખોર રથ', ringSpeedMult: 1.2, enemyHpMult: 1.22, gateHpMult: 1.16, enemyFireIntervalMult: 0.92, enemyShieldMult: 1.2, scoreMult: 1.52, duryodhanaPetals: 8, theme: THEME_SUNSET },
  10: { id: 10, vyuhId: 'trishula', labelGu: 'લેવલ ૧૦', titleGu: 'ત્રિશૂળ વ્યૂહ', subtitleGu: 'સંધ્યા રણભૂમિ · ત્રણ અણીદાર દાંતા', ringSpeedMult: 1.22, enemyHpMult: 1.26, gateHpMult: 1.2, enemyFireIntervalMult: 0.9, enemyShieldMult: 1.24, scoreMult: 1.6, duryodhanaPetals: 9, theme: THEME_SUNSET },
  11: { id: 11, vyuhId: 'suchi', labelGu: 'લેવલ ૧૧', titleGu: 'સૂચી વ્યૂહ', subtitleGu: 'સંધ્યા રણભૂમિ · અણીદાર સોય', ringSpeedMult: 1.24, enemyHpMult: 1.3, gateHpMult: 1.23, enemyFireIntervalMult: 0.88, enemyShieldMult: 1.27, scoreMult: 1.68, duryodhanaPetals: 9, theme: THEME_SUNSET },
  12: { id: 12, vyuhId: 'sarpa', labelGu: 'લેવલ ૧૨', titleGu: 'સર્પ વ્યૂહ', subtitleGu: 'સંધ્યા રણભૂમિ · વળાંકદાર નાગ', ringSpeedMult: 1.26, enemyHpMult: 1.34, gateHpMult: 1.26, enemyFireIntervalMult: 0.87, enemyShieldMult: 1.3, scoreMult: 1.76, duryodhanaPetals: 9, theme: THEME_SUNSET },
  13: { id: 13, vyuhId: 'khadga_sarpa', labelGu: 'લેવલ ૧૩', titleGu: 'ખડ્ગ સર્પ', subtitleGu: 'સંધ્યા રણભૂમિ · તલવાર જેવો સર્પ', ringSpeedMult: 1.28, enemyHpMult: 1.38, gateHpMult: 1.3, enemyFireIntervalMult: 0.85, enemyShieldMult: 1.34, scoreMult: 1.84, duryodhanaPetals: 10, theme: THEME_SUNSET },
  14: { id: 14, vyuhId: 'kurma', labelGu: 'લેવલ ૧૪', titleGu: 'કૂર્મ વ્યૂહ', subtitleGu: 'સંધ્યા રણભૂમિ · કવચિત કાચબો', ringSpeedMult: 1.3, enemyHpMult: 1.42, gateHpMult: 1.33, enemyFireIntervalMult: 0.84, enemyShieldMult: 1.38, scoreMult: 1.92, duryodhanaPetals: 10, theme: THEME_SUNSET },
  15: { id: 15, vyuhId: 'matsya', labelGu: 'લેવલ ૧૫', titleGu: 'મત્સ્ય વ્યૂહ', subtitleGu: 'સંધ્યા રણભૂમિ · ચપળ માછલી', ringSpeedMult: 1.32, enemyHpMult: 1.48, gateHpMult: 1.36, enemyFireIntervalMult: 0.82, enemyShieldMult: 1.42, scoreMult: 2.0, duryodhanaPetals: 10, theme: THEME_SUNSET },
  16: { id: 16, vyuhId: 'nakshatra', labelGu: 'લેવલ ૧૬', titleGu: 'નક્ષત્ર મંડળ', subtitleGu: 'રાત્રિ ચક્રવ્યૂહ · આઠ તારા-ઝૂમખાં', ringSpeedMult: 1.35, enemyHpMult: 1.54, gateHpMult: 1.4, enemyFireIntervalMult: 0.8, enemyShieldMult: 1.45, scoreMult: 2.1, duryodhanaPetals: 10, theme: THEME_NIGHT },
  17: { id: 17, vyuhId: 'shringataka', labelGu: 'લેવલ ૧૭', titleGu: 'શૃંગાટક વ્યૂહ', subtitleGu: 'રાત્રિ ચક્રવ્યૂહ · ત્રણ શિખરો', ringSpeedMult: 1.38, enemyHpMult: 1.6, gateHpMult: 1.44, enemyFireIntervalMult: 0.79, enemyShieldMult: 1.48, scoreMult: 2.2, duryodhanaPetals: 11, theme: THEME_NIGHT },
  18: { id: 18, vyuhId: 'asura', labelGu: 'લેવલ ૧૮', titleGu: 'અસુર વ્યૂહ', subtitleGu: 'રાત્રિ ચક્રવ્યૂહ · શિંગડાવાળો દુર્ગ', ringSpeedMult: 1.41, enemyHpMult: 1.66, gateHpMult: 1.48, enemyFireIntervalMult: 0.77, enemyShieldMult: 1.52, scoreMult: 2.3, duryodhanaPetals: 11, theme: THEME_NIGHT },
  19: { id: 19, vyuhId: 'mahisha', labelGu: 'લેવલ ૧૯', titleGu: 'મહિષ વ્યૂહ', subtitleGu: 'રાત્રિ ચક્રવ્યૂહ · તીવ્ર હુમલો', ringSpeedMult: 1.44, enemyHpMult: 1.72, gateHpMult: 1.52, enemyFireIntervalMult: 0.76, enemyShieldMult: 1.55, scoreMult: 2.42, duryodhanaPetals: 11, theme: THEME_NIGHT },
  20: { id: 20, vyuhId: 'bhramara', labelGu: 'લેવલ ૨૦', titleGu: 'ભ્રમર વ્યૂહ', subtitleGu: 'રાત્રિ ચક્રવ્યૂહ · ચકરાતી સેના', ringSpeedMult: 1.47, enemyHpMult: 1.78, gateHpMult: 1.56, enemyFireIntervalMult: 0.74, enemyShieldMult: 1.58, scoreMult: 2.54, duryodhanaPetals: 11, theme: THEME_NIGHT },
  21: { id: 21, vyuhId: 'trimukha', labelGu: 'લેવલ ૨૧', titleGu: 'ત્રિમુખ વ્યૂહ', subtitleGu: 'રાત્રિ ચક્રવ્યૂહ · ત્રણ દિશાથી ધસારો', ringSpeedMult: 1.5, enemyHpMult: 1.84, gateHpMult: 1.6, enemyFireIntervalMult: 0.73, enemyShieldMult: 1.62, scoreMult: 2.66, duryodhanaPetals: 12, theme: THEME_NIGHT },
  22: { id: 22, vyuhId: 'sarvatobhadra', labelGu: 'લેવલ ૨૨', titleGu: 'સર્વતોભદ્ર વ્યૂહ', subtitleGu: 'રાત્રિ ચક્રવ્યૂહ · ચોરસ કિલ્લો', ringSpeedMult: 1.53, enemyHpMult: 1.9, gateHpMult: 1.64, enemyFireIntervalMult: 0.72, enemyShieldMult: 1.65, scoreMult: 2.8, duryodhanaPetals: 12, theme: THEME_NIGHT },
  23: { id: 23, vyuhId: 'ardhachakra', labelGu: 'લેવલ ૨૩', titleGu: 'અર્ધચક્ર વ્યૂહ', subtitleGu: 'રાત્રિ ચક્રવ્યૂહ · બેવડી ઢાલ', ringSpeedMult: 1.56, enemyHpMult: 1.96, gateHpMult: 1.68, enemyFireIntervalMult: 0.7, enemyShieldMult: 1.68, scoreMult: 2.94, duryodhanaPetals: 12, theme: THEME_NIGHT },
  24: { id: 24, vyuhId: 'mahasagar', labelGu: 'લેવલ ૨૪', titleGu: 'મહાસાગર વ્યૂહ', subtitleGu: 'રાત્રિ ચક્રવ્યૂહ · ત્રણ મહાલહેરો', ringSpeedMult: 1.59, enemyHpMult: 2.02, gateHpMult: 1.72, enemyFireIntervalMult: 0.69, enemyShieldMult: 1.72, scoreMult: 3.1, duryodhanaPetals: 13, theme: THEME_NIGHT },
  25: { id: 25, vyuhId: 'chakravyuha', labelGu: 'લેવલ ૨૫', titleGu: 'ચક્રવ્યૂહ ૭૨', subtitleGu: 'મહાસંગ્રામ · ૭ ફરતા ઘેરા', ringSpeedMult: 1.62, enemyHpMult: 2.12, gateHpMult: 1.78, enemyFireIntervalMult: 0.66, enemyShieldMult: 1.78, scoreMult: 3.5, duryodhanaPetals: 14, theme: THEME_NIGHT },
  26: { id: 26, vyuhId: 'bahirgamana', labelGu: 'લેવલ ૨૬', titleGu: 'બહિર્ગમન ચક્રવ્યૂહ', subtitleGu: 'કેન્દ્રથી બહાર નીકળો · અંદરથી દ્વાર ભેદો', ringSpeedMult: 1.45, enemyHpMult: 1.95, gateHpMult: 1.45, enemyFireIntervalMult: 0.72, enemyShieldMult: 1.55, scoreMult: 3.8, duryodhanaPetals: 14, theme: THEME_NIGHT },
};

export const LEVEL_ORDER: LevelId[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
  21, 22, 23, 24, 25, 26,
];

export interface HudSnapshot {
  state: GameState;
  vyuhId: VyuhId;
  difficulty: DifficultyMode;
  level: LevelId;
  hp: number;
  maxHp: number;
  shieldHp: number;
  shieldMaxHp: number;
  shieldActive: boolean;
  shieldBroken: boolean;
  shieldRecoverPct: number; // 0..1 when reforging after break
  dashCharge: number; // 0..1
  gadaCharge: number; // 0..1
  agneyaCharges: number;
  agneyaMaxCharges: number;
  activeDivyastra: DivyastraId;
  divyastraCharges: Record<DivyastraId, number>;
  enemyDivyastraLeft: number;
  arrowStyle: ArrowStyleId;
  throwableWeapon: ThrowableWeaponId;
  score: number;
  bestScore: number;
  currentTier: number; // 0 = outside, 1..7 = inside that ring
  deepestTier: number; // 0..7
  defeatedCount: number;
  totalGuardians: number;
  elapsedSec: number;
  sealedTier: number; // highest tier whose gate has slammed shut behind player
  shotNumber: number; // 1..6
  eventBannerGu: string | null;
  activeBoss: {
    nameGu: string;
    tier: number;
    hp: number;
    maxHp: number;
    shieldHp: number;
    shieldMaxHp: number;
    shieldBroken: boolean;
  } | null;
  muted: boolean;
  combo: number;
}

export interface SavedStats {
  bestScore: number;
  bestTimeSec: number | null;
  highestTier: number;
  victories: number;
  highestLevelCleared: number;
}

export const STORAGE_KEY = 'chakravyuh72_stats_v1';
export const PDF_ASSET_URL = '/assets/aistudio/Chakravyuha_7_star_prompt_73dc0118.pdf';
