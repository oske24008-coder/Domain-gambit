import type { Square } from 'chess.js';
import {
  ALL_SQUARES,
  cloneBoard,
  findRoyalKingSquare,
  getLegalMovesForBoard,
  getPieceDisplayName,
  squareToCoords,
} from './abilitiesEngine';
import { CHARACTERS } from './characters';
import type {
  BoardMarker,
  BoardPlacementMap,
  BoardPiece,
  BotId,
  StunnedSquare,
} from './types';

export type GameModeId = 'classic' | 'boss_rush' | 'chaos_arena' | 'quest_duel';

export interface GameModeDef {
  id: GameModeId;
  name: string;
  tagline: string;
  badge: string;
  accentColor: string;
  description: string;
}

export const GAME_MODES: GameModeDef[] = [
  {
    id: 'classic',
    name: 'Klasik Düello',
    tagline: 'Standart 1v1',
    badge: 'KLASİK',
    accentColor: '#f59e0b',
    description: 'Seçtiğin bot ve yadigârlarla serbest satranç ve özel güç düellosu.',
  },
  {
    id: 'boss_rush',
    name: 'Sonsuz Kule',
    tagline: '5 Kat Boss Rush',
    badge: 'YENİ · KULE',
    accentColor: '#a855f7',
    description: '5 giderek zorlaşan boss katına tırman; her zaferde 3 yadigârdan 1’ini seç!',
  },
  {
    id: 'chaos_arena',
    name: 'Kaos Arenası',
    tagline: 'Dinamik Olaylar',
    badge: 'YENİ · KAOS',
    accentColor: '#f43f5e',
    description: 'Her 3 turda tahtaya canlı bir Arena Olayı iner: diriliş, fırtına, dondurma veya tuzak!',
  },
  {
    id: 'quest_duel',
    name: 'Görevli Düello',
    tagline: '3 Canlı Görev',
    badge: 'YENİ · GÖREV',
    accentColor: '#10b981',
    description: '3 taktik görevi maç içinde tamamla; her görevde anında +2 CE ve ekstra altın kazan!',
  },
];

export type RelicId =
  | 'sun_core'
  | 'hourglass'
  | 'vampire_chalice'
  | 'iron_seal'
  | 'crimson_blade'
  | 'fate_dice'
  | 'thunder_boots'
  | 'phoenix_ash'
  | 'lightning_crown'
  | 'dark_goblet'
  | 'arcane_orb'
  | 'tactical_compass'
  | 'rune_shield'
  | 'cosmic_crown'
  | 'shadow_bell'
  | 'infinity_mirror'
  | 'temporal_catalyst'
  | 'void_grimoire'
  | 'celestial_anvil'
  | 'sovereign_crest'
  | 'storm_battery';

export type RelicRarity = 'common' | 'rare' | 'mythic';

export interface RelicDef {
  id: RelicId;
  name: string;
  shortDesc: string;
  rarity: RelicRarity;
  color: string;
  shopPriceGold?: number;
  iconKey:
    | 'sun'
    | 'clock'
    | 'droplet'
    | 'shield'
    | 'sword'
    | 'dice'
    | 'zap'
    | 'flame'
    | 'crown'
    | 'moon'
    | 'sparkles'
    | 'compass'
    | 'lock'
    | 'star'
    | 'bell';
}

export const RELICS: RelicDef[] = [
  {
    id: 'sun_core',
    name: 'Güneş Çekirdeği',
    shortDesc: 'Her tur başında +1 ekstra CE üretir.',
    rarity: 'common',
    color: '#fbbf24',
    iconKey: 'sun',
  },
  {
    id: 'hourglass',
    name: 'Zaman Kum Saati',
    shortDesc: 'Tüm yetenek bekleme süreleri -1 tur kısalır.',
    rarity: 'rare',
    color: '#38bdf8',
    iconKey: 'clock',
  },
  {
    id: 'vampire_chalice',
    name: 'Vampir Kadehi',
    shortDesc: 'Taş aldığında ekstra +1 CE yenilersin.',
    rarity: 'common',
    color: '#fb7185',
    iconKey: 'droplet',
  },
  {
    id: 'iron_seal',
    name: 'Demir Kale Mührü',
    shortDesc: 'İlk 5 hamlede her tur +1 savunma CE bonusu verir.',
    rarity: 'common',
    color: '#94a3b8',
    iconKey: 'shield',
  },
  {
    id: 'crimson_blade',
    name: 'Kızıl Kılıç',
    shortDesc: 'Maçtaki ilk özel gücün 0 CE (ücretsiz) harcar!',
    rarity: 'mythic',
    color: '#ef4444',
    iconKey: 'sword',
  },
  {
    id: 'fate_dice',
    name: 'Kader Zarı',
    shortDesc: 'Her 4. hamlede 1 rastgele bekleme sıfırlanır ve +2 CE.',
    rarity: 'rare',
    color: '#c084fc',
    iconKey: 'dice',
  },
  {
    id: 'thunder_boots',
    name: 'Şimşek Çizmesi',
    shortDesc: 'Normal taş hamlesinde ekstra +1 CE kazanırsın.',
    rarity: 'common',
    color: '#22d3ee',
    iconKey: 'zap',
  },
  {
    id: 'phoenix_ash',
    name: 'Anka Külü',
    shortDesc: 'Kaybettiğin ilk anime taşını şahının yanına 1 kez diriltir!',
    rarity: 'mythic',
    color: '#f97316',
    iconKey: 'flame',
  },
  {
    id: 'lightning_crown',
    name: 'Yıldırım Tacı',
    shortDesc: 'Takım sinerji bonusu her tur ekstra +1 CE artar.',
    rarity: 'rare',
    color: '#facc15',
    iconKey: 'crown',
  },
  {
    id: 'dark_goblet',
    name: 'Karanlık Kadeh',
    shortDesc: 'Rakip botun tur sonu CE enerjisi 1 eksik artar.',
    rarity: 'rare',
    color: '#a855f7',
    iconKey: 'moon',
  },
  {
    id: 'arcane_orb',
    name: 'Büyücü Küresi',
    shortDesc: 'Her 2. özel güçte rastgele 1 rakip taşı 1 tur dondurur.',
    rarity: 'rare',
    color: '#818cf8',
    iconKey: 'sparkles',
  },
  {
    id: 'tactical_compass',
    name: 'Taktik Pusula',
    shortDesc: 'Maça otomatik Tehdit Haritası açık ve +1 CE ile başlarsın.',
    rarity: 'common',
    color: '#34d399',
    iconKey: 'compass',
  },
  {
    id: 'rune_shield',
    name: 'Rün Kalkanı',
    shortDesc: 'Şahına tehdit (ŞAH!) geldiğinde +3 CE ve 1 bekleme sıfırlama.',
    rarity: 'mythic',
    color: '#2dd4bf',
    iconKey: 'lock',
  },
  {
    id: 'cosmic_crown',
    name: 'Kozmik Taç',
    shortDesc: 'Maksimum enerji tavanı 10 → 14 olur, maça +2 CE ile başlarsın.',
    rarity: 'mythic',
    color: '#e879f9',
    iconKey: 'star',
  },
  {
    id: 'shadow_bell',
    name: 'Gölge Çanı',
    shortDesc: 'Tek turda 2+ taş (Kombo) aldığında ekstra +2 CE verir.',
    rarity: 'rare',
    color: '#f472b6',
    iconKey: 'bell',
  },
  {
    id: 'storm_battery',
    name: 'Fırtına Bataryası',
    shortDesc: 'Maça ekstra +3 başlangıç CE enerjisi ile başlarsın.',
    rarity: 'rare',
    color: '#22d3ee',
    shopPriceGold: 140,
    iconKey: 'zap',
  },
  {
    id: 'celestial_anvil',
    name: 'Göksel Örs',
    shortDesc: 'Maç başında şahının yakınındaki en fazla 2 dost anime taşına +1 Kalkan verir.',
    rarity: 'rare',
    color: '#f59e0b',
    shopPriceGold: 160,
    iconKey: 'shield',
  },
  {
    id: 'infinity_mirror',
    name: 'Sonsuzluk Aynası',
    shortDesc: 'Her 3. normal hamlede +1 CE verir ve en uzun bekleyen yeteneği -1 tur kısaltır.',
    rarity: 'rare',
    color: '#38bdf8',
    shopPriceGold: 180,
    iconKey: 'sparkles',
  },
  {
    id: 'void_grimoire',
    name: 'Hiçlik Büyü Kitabı',
    shortDesc: 'Özel güçle rakip taş sildiğinde ekstra +1 CE yenilersin.',
    rarity: 'rare',
    color: '#f43f5e',
    shopPriceGold: 200,
    iconKey: 'flame',
  },
  {
    id: 'temporal_catalyst',
    name: 'Zaman Katalizörü',
    shortDesc: 'Her 5. hamlede ücretsiz +1 ek hamle (Time Stop) veya +2 CE kazandırır.',
    rarity: 'mythic',
    color: '#a855f7',
    shopPriceGold: 260,
    iconKey: 'clock',
  },
  {
    id: 'sovereign_crest',
    name: 'Egemen Arması',
    shortDesc: 'Takım Sinerjisi aktifken her tur ekstra +2 CE ve güç akışı sağlar.',
    rarity: 'mythic',
    color: '#fde047',
    shopPriceGold: 300,
    iconKey: 'crown',
  },
];

export const RELIC_BY_ID: Record<RelicId, RelicDef> = RELICS.reduce(
  (acc, r) => {
    acc[r.id] = r;
    return acc;
  },
  {} as Record<RelicId, RelicDef>
);

export const MAX_EQUIPPED_RELICS = 3;

export function isRelicUnlocked(
  relicId: RelicId,
  unlockedShopRelics: RelicId[] = []
): boolean {
  const def = RELIC_BY_ID[relicId];
  if (!def) return false;
  if (!def.shopPriceGold) return true;
  return unlockedShopRelics.includes(relicId);
}

export function pickRelicDraftOptions(
  owned: RelicId[],
  count = 3,
  rng: () => number = Math.random,
  unlockedShopRelics: RelicId[] = []
): RelicDef[] {
  const ownedSet = new Set(owned);
  const available = RELICS.filter((r) => isRelicUnlocked(r.id, unlockedShopRelics));
  const pool = available.filter((r) => !ownedSet.has(r.id));
  const working = pool.length >= count ? [...pool] : [...available];
  const picked: RelicDef[] = [];
  while (picked.length < count && working.length > 0) {
    const idx = Math.floor(rng() * working.length);
    const [item] = working.splice(idx, 1);
    picked.push(item);
  }
  return picked;
}

export type ElixirId = 'elixir_surge' | 'elixir_cleanse' | 'elixir_reset';

export interface ElixirDef {
  id: ElixirId;
  name: string;
  shortDesc: string;
  priceGold: number;
  color: string;
  badge: string;
}

export const SHOP_ELIXIRS: ElixirDef[] = [
  {
    id: 'elixir_surge',
    name: 'Kozmik Şarj İksiri',
    shortDesc: 'Maç içinde kullanıldığında anında +4 CE enerji kazandırır.',
    priceGold: 75,
    color: '#38bdf8',
    badge: '+4 CE',
  },
  {
    id: 'elixir_cleanse',
    name: 'Arınma İksiri',
    shortDesc: 'Tüm dost taşlardaki donma/enfeksiyonu temizler ve anime taşlara +1 Kalkan verir.',
    priceGold: 90,
    color: '#10b981',
    badge: 'ARINMA',
  },
  {
    id: 'elixir_reset',
    name: 'Zaman Sıfırlama İksiri',
    shortDesc: 'Tüm yetenek bekleme sürelerini sıfırlar ve +1 CE verir.',
    priceGold: 110,
    color: '#f59e0b',
    badge: 'SIFIRLA',
  },
];

export const ELIXIR_BY_ID: Record<ElixirId, ElixirDef> = SHOP_ELIXIRS.reduce(
  (acc, e) => {
    acc[e.id] = e;
    return acc;
  },
  {} as Record<ElixirId, ElixirDef>
);

export interface TowerStage {
  floor: number;
  botId: BotId;
  title: string;
  subtitle: string;
  bonusStartCe: number;
  accentColor: string;
}

export const TOWER_STAGES: TowerStage[] = [
  {
    floor: 1,
    botId: 'loki',
    title: 'Kat 1 · Kurnazlık Salonu',
    subtitle: 'İllüzyonların efendisini aş ve ilk yadigârını kap.',
    bonusStartCe: 0,
    accentColor: '#10b981',
  },
  {
    floor: 2,
    botId: 'gojo',
    title: 'Kat 2 · Sonsuzluk Eşiği',
    subtitle: 'Mavi-kırmızı dengesini kır, yadigâr sayını artır.',
    bonusStartCe: 1,
    accentColor: '#38bdf8',
  },
  {
    floor: 3,
    botId: 'sukuna',
    title: 'Kat 3 · Kötücül Tapınak',
    subtitle: 'Kesim fırtınasından sağ çık, zirveye yaklaş.',
    bonusStartCe: 1,
    accentColor: '#f43f5e',
  },
  {
    floor: 4,
    botId: 'darkseid_dc',
    title: 'Kat 4 · Omega Tahtı',
    subtitle: 'Son sınav öncesi Omega ışınlarına diren.',
    bonusStartCe: 2,
    accentColor: '#f59e0b',
  },
  {
    floor: 5,
    botId: 'infinity_sovereign_980_bot',
    title: 'Kat 5 · Aşkın Sonsuzluk Zirvesi',
    subtitle: '3000 ELO final bossunu yen ve Kule Fatihi ol!',
    bonusStartCe: 3,
    accentColor: '#e879f9',
  },
];

export type ArenaEventId =
  | 'golden_storm'
  | 'time_fracture'
  | 'holy_resurrection'
  | 'overcharge'
  | 'shadow_traps'
  | 'meteor_strike'
  | 'energy_drain'
  | 'royal_blessing';

export interface ArenaEventDef {
  id: ArenaEventId;
  name: string;
  description: string;
  accentColor: string;
}

export const ARENA_EVENTS: ArenaEventDef[] = [
  {
    id: 'golden_storm',
    name: 'Altın Fırtınası',
    description: 'Her iki taraf +3 CE enerji kazandı!',
    accentColor: '#fbbf24',
  },
  {
    id: 'time_fracture',
    name: 'Zaman Kırılması',
    description: 'En ileri 2 rakip taş 1 tur donduruldu!',
    accentColor: '#38bdf8',
  },
  {
    id: 'holy_resurrection',
    name: 'Kutsal Diriliş',
    description: 'Kaybedilen 1 taşın şahının yakınına geri çağrıldı!',
    accentColor: '#10b981',
  },
  {
    id: 'overcharge',
    name: 'Güç Aşımı',
    description: 'Tüm yetenek bekleme süreleri sıfırlandı!',
    accentColor: '#a855f7',
  },
  {
    id: 'shadow_traps',
    name: 'Gölge Kapanı',
    description: 'Orta hatlara 2 yeni enerji rünü yerleştirildi!',
    accentColor: '#f43f5e',
  },
  {
    id: 'meteor_strike',
    name: 'Göktaşı Yağmuru',
    description: 'Boş merkez karelerde şok dalgası patladı, 1 rakip taş sersemledi!',
    accentColor: '#f97316',
  },
  {
    id: 'energy_drain',
    name: 'Enerji Sömürüsü',
    description: 'Rakipten 2 CE çekilip sana aktarıldı!',
    accentColor: '#ec4899',
  },
  {
    id: 'royal_blessing',
    name: 'Kraliyet Kutsaması',
    description: 'Şahının çevresindeki donma/etkiler temizlendi ve +2 CE!',
    accentColor: '#2dd4bf',
  },
];

export function findEmptySquareNear(
  board: BoardPlacementMap,
  center: Square
): Square | null {
  const origin = squareToCoords(center);
  const candidates: Array<{ sq: Square; dist: number }> = [];
  for (const sq of ALL_SQUARES) {
    if (board[sq]) continue;
    const c = squareToCoords(sq);
    const dist = Math.abs(c.col - origin.col) + Math.abs(c.row - origin.row);
    candidates.push({ sq, dist });
  }
  candidates.sort((a, b) => a.dist - b.dist);
  return candidates[0]?.sq ?? null;
}

export interface ArenaEventResult {
  event: ArenaEventDef;
  nextBoard: BoardPlacementMap;
  nextStunned: StunnedSquare[];
  nextMarkers: BoardMarker[];
  playerEnergyDelta: number;
  botEnergyDelta: number;
  resetCooldowns: boolean;
  bannerText: string;
  affectedSquares: Square[];
  resurrectedFromBlackCapIndex: number | null;
}

export function applyArenaEvent(
  eventId: ArenaEventId,
  board: BoardPlacementMap,
  stunnedSquares: StunnedSquare[],
  markers: BoardMarker[],
  capturedByBlack: BoardPiece[],
  rng: () => number = Math.random
): ArenaEventResult {
  const event = ARENA_EVENTS.find((e) => e.id === eventId) ?? ARENA_EVENTS[0];
  const nextBoard = cloneBoard(board);
  const nextStunned = stunnedSquares.map((s) => ({ ...s }));
  const nextMarkers = markers.map((m) => ({ ...m }));
  let playerEnergyDelta = 0;
  let botEnergyDelta = 0;
  let resetCooldowns = false;
  let bannerText = event.description;
  const affectedSquares: Square[] = [];
  let resurrectedFromBlackCapIndex: number | null = null;

  const whiteKing = findRoyalKingSquare(nextBoard, 'w') ?? ('e1' as Square);

  if (eventId === 'golden_storm') {
    playerEnergyDelta = 3;
    botEnergyDelta = 3;
    affectedSquares.push(whiteKing);
  } else if (eventId === 'time_fracture') {
    const enemySquares = ALL_SQUARES.filter((sq) => {
      const p = nextBoard[sq];
      return p && p.color === 'b' && !(p.kind === 'chess' && p.type === 'k');
    });
    // Sort by furthest down the board (highest row index)
    enemySquares.sort((a, b) => squareToCoords(b).row - squareToCoords(a).row);
    const chosen = enemySquares.slice(0, 2);
    for (const sq of chosen) {
      if (!nextStunned.some((s) => s.square === sq)) {
        nextStunned.push({ square: sq, turnsRemaining: 2, reason: 'time_stop' });
      }
      affectedSquares.push(sq);
    }
    if (chosen.length === 0) {
      playerEnergyDelta = 2;
      bannerText = 'Rakip taş kalmadı; +2 CE kazandın!';
    }
  } else if (eventId === 'holy_resurrection') {
    const emptyNear = findEmptySquareNear(nextBoard, whiteKing);
    if (emptyNear && capturedByBlack.length > 0) {
      const idx = capturedByBlack.length - 1;
      const revivePiece = { ...capturedByBlack[idx], color: 'w' as const };
      nextBoard[emptyNear] = revivePiece;
      affectedSquares.push(emptyNear);
      resurrectedFromBlackCapIndex = idx;
      bannerText = `${getPieceDisplayName(revivePiece)} ${emptyNear.toUpperCase()} karesine dirildi!`;
    } else {
      playerEnergyDelta = 3;
      bannerText = 'Dirilecek taş yok; şahına +3 CE kutsaması yağdı!';
    }
  } else if (eventId === 'overcharge') {
    resetCooldowns = true;
    playerEnergyDelta = 1;
    affectedSquares.push(whiteKing);
  } else if (eventId === 'shadow_traps') {
    const midSquares: Square[] = ['c4', 'd4', 'e4', 'f4', 'c5', 'd5', 'e5', 'f5'];
    const open = midSquares.filter((sq) => !nextMarkers.some((m) => m.square === sq));
    for (let i = 0; i < 2 && open.length > 0; i++) {
      const pickIdx = Math.floor(rng() * open.length);
      const [sq] = open.splice(pickIdx, 1);
      nextMarkers.push({
        square: sq,
        type: i === 0 ? 'eclipse_rune' : 'astral_bulwark',
        ownerColor: 'w',
        turnsRemaining: 3,
        label: i === 0 ? 'Arena Tutulma Rünü' : 'Arena Astral Burcu',
      });
      affectedSquares.push(sq);
    }
  } else if (eventId === 'meteor_strike') {
    const enemySquares = ALL_SQUARES.filter((sq) => {
      const p = nextBoard[sq];
      return p && p.color === 'b' && !(p.kind === 'chess' && p.type === 'k');
    });
    if (enemySquares.length > 0) {
      const target = enemySquares[Math.floor(rng() * enemySquares.length)];
      nextStunned.push({ square: target, turnsRemaining: 2, reason: 'eclipse_bind' });
      affectedSquares.push(target);
      bannerText = `Göktaşı ${target.toUpperCase()} karesine düştü ve rakibi kilitledi!`;
    } else {
      playerEnergyDelta = 2;
      bannerText = 'Göktaşı enerjisi +2 CE olarak yüklendi!';
    }
  } else if (eventId === 'energy_drain') {
    playerEnergyDelta = 2;
    botEnergyDelta = -2;
    affectedSquares.push(whiteKing);
  } else if (eventId === 'royal_blessing') {
    const wc = squareToCoords(whiteKing);
    for (let i = nextStunned.length - 1; i >= 0; i--) {
      const sc = squareToCoords(nextStunned[i].square);
      if (Math.abs(sc.col - wc.col) <= 2 && Math.abs(sc.row - wc.row) <= 2) {
        nextStunned.splice(i, 1);
      }
    }
    playerEnergyDelta = 2;
    affectedSquares.push(whiteKing);
  }

  return {
    event,
    nextBoard,
    nextStunned,
    nextMarkers,
    playerEnergyDelta,
    botEnergyDelta,
    resetCooldowns,
    bannerText,
    affectedSquares,
    resurrectedFromBlackCapIndex,
  };
}

export function pickRandomArenaEvent(
  lastId: ArenaEventId | null,
  rng: () => number = Math.random
): ArenaEventDef {
  const pool = lastId ? ARENA_EVENTS.filter((e) => e.id !== lastId) : ARENA_EVENTS;
  return pool[Math.floor(rng() * pool.length)] ?? ARENA_EVENTS[0];
}

export type MissionType =
  | 'use_abilities'
  | 'capture_pieces'
  | 'reach_combo'
  | 'survive_moves'
  | 'take_enemy_king_check';

export interface MatchMission {
  id: string;
  type: MissionType;
  label: string;
  progress: number;
  target: number;
  rewardCe: number;
  rewardGold: number;
  completed: boolean;
}

const MISSION_TEMPLATES: Omit<MatchMission, 'progress' | 'completed'>[] = [
  {
    id: 'm_ab_2',
    type: 'use_abilities',
    label: '2 Özel Güç Kullan',
    target: 2,
    rewardCe: 2,
    rewardGold: 40,
  },
  {
    id: 'm_ab_4',
    type: 'use_abilities',
    label: '4 Özel Güç Kullan',
    target: 4,
    rewardCe: 3,
    rewardGold: 80,
  },
  {
    id: 'm_cap_3',
    type: 'capture_pieces',
    label: '3 Rakip Taş Al',
    target: 3,
    rewardCe: 2,
    rewardGold: 50,
  },
  {
    id: 'm_cap_6',
    type: 'capture_pieces',
    label: '6 Rakip Taş Al',
    target: 6,
    rewardCe: 3,
    rewardGold: 95,
  },
  {
    id: 'm_combo_2',
    type: 'reach_combo',
    label: 'x2 Kombo Yap',
    target: 2,
    rewardCe: 2,
    rewardGold: 70,
  },
  {
    id: 'm_check_1',
    type: 'take_enemy_king_check',
    label: 'Rakibe Şah Çek',
    target: 1,
    rewardCe: 2,
    rewardGold: 60,
  },
  {
    id: 'm_survive_6',
    type: 'survive_moves',
    label: '6 Hamle Dayan',
    target: 6,
    rewardCe: 2,
    rewardGold: 45,
  },
];

export function createMatchMissions(rng: () => number = Math.random): MatchMission[] {
  const pool = [...MISSION_TEMPLATES];
  const picked: MatchMission[] = [];
  const usedTypes = new Set<MissionType>();
  while (picked.length < 3 && pool.length > 0) {
    const idx = Math.floor(rng() * pool.length);
    const [tpl] = pool.splice(idx, 1);
    if (usedTypes.has(tpl.type) && pool.length >= 2) continue;
    usedTypes.add(tpl.type);
    picked.push({ ...tpl, progress: 0, completed: false });
  }
  return picked;
}

export interface MissionProgressInput {
  abilitiesUsed: number;
  enemiesDefeated: number;
  maxCombo: number;
  playerMoves: number;
  checksGiven: number;
}

export function evaluateMissions(
  missions: MatchMission[],
  input: MissionProgressInput
): { nextMissions: MatchMission[]; newlyCompleted: MatchMission[] } {
  const newlyCompleted: MatchMission[] = [];
  const nextMissions = missions.map((m) => {
    let raw = m.progress;
    if (m.type === 'use_abilities') raw = input.abilitiesUsed;
    else if (m.type === 'capture_pieces') raw = input.enemiesDefeated;
    else if (m.type === 'reach_combo') raw = input.maxCombo;
    else if (m.type === 'survive_moves') raw = input.playerMoves;
    else if (m.type === 'take_enemy_king_check') raw = input.checksGiven;
    const progress = Math.min(m.target, raw);
    const nowDone = !m.completed && progress >= m.target;
    const updated: MatchMission = {
      ...m,
      progress,
      completed: m.completed || nowDone,
    };
    if (nowDone) newlyCompleted.push(updated);
    return updated;
  });
  return { nextMissions, newlyCompleted };
}

export type AchievementId =
  | 'first_win'
  | 'five_wins'
  | 'ten_wins'
  | 'tower_floor_3'
  | 'tower_champion'
  | 'combo_master'
  | 'ability_spammer'
  | 'slayer_25'
  | 'chaos_survivor'
  | 'quest_hunter'
  | 'relic_collector'
  | 'elo_giant_slayer'
  | 'thousand_club'
  | 'shop_spender'
  | 'relic_architect'
  | 'elixir_tactician'
  | 'grand_synergy'
  | 'apex_legend';

export interface AchievementDef {
  id: AchievementId;
  name: string;
  description: string;
  color: string;
  rewardXp: number;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'first_win', name: 'İlk Zafer', description: 'İlk maçını kazan.', color: '#fbbf24', rewardXp: 100 },
  { id: 'five_wins', name: 'Arena Ustası', description: 'Toplam 5 maç kazan.', color: '#38bdf8', rewardXp: 200 },
  { id: 'ten_wins', name: 'Büyükusta', description: 'Toplam 10 maç kazan.', color: '#a855f7', rewardXp: 400 },
  { id: 'tower_floor_3', name: 'Kule Tırmanıcısı', description: 'Sonsuz Kulede Kat 3’e ulaş.', color: '#c084fc', rewardXp: 250 },
  { id: 'tower_champion', name: 'Kule Fatihi', description: 'Sonsuz Kulenin 5 katını tamamla.', color: '#e879f9', rewardXp: 600 },
  { id: 'combo_master', name: 'Kombo Efendisi', description: 'Tek turda x3+ taş al.', color: '#f43f5e', rewardXp: 200 },
  { id: 'ability_spammer', name: 'Güç Fırtınası', description: 'Toplam 20 özel güç kullan.', color: '#f97316', rewardXp: 180 },
  { id: 'slayer_25', name: 'Taş Avcısı', description: 'Toplam 25 rakip taş al.', color: '#ef4444', rewardXp: 220 },
  { id: 'chaos_survivor', name: 'Kaos Yolcusu', description: 'Kaos Arenasında bir maç tamamla.', color: '#fb7185', rewardXp: 150 },
  { id: 'quest_hunter', name: 'Görev Avcısı', description: 'Bir maçta 3 görevin tümünü bitir.', color: '#10b981', rewardXp: 250 },
  { id: 'relic_collector', name: 'Yadigâr Bilgesi', description: '3 yadigâr takılı halde maç oyna.', color: '#2dd4bf', rewardXp: 120 },
  { id: 'elo_giant_slayer', name: 'Dev Katili', description: '2800+ ELO bir botu yen.', color: '#facc15', rewardXp: 500 },
  { id: 'thousand_club', name: '1040+ Milat Fatihi', description: '1040+ Milat karakteri veya 3005+ ELO botuna karşı zafer kazan.', color: '#38bdf8', rewardXp: 350 },
  { id: 'shop_spender', name: 'Çarşı Müdavimi', description: 'Altın Dükkanından ilk ürününü satın al.', color: '#fbbf24', rewardXp: 120 },
  { id: 'relic_architect', name: 'Yadigâr Mimarı', description: 'Dükkandan en az 2 özel yadigâr aç.', color: '#c084fc', rewardXp: 300 },
  { id: 'elixir_tactician', name: 'İksir Taktisyeni', description: 'Maç içinde toplam 3 Savaş İksiri kullan.', color: '#10b981', rewardXp: 200 },
  { id: 'grand_synergy', name: 'Büyük İttifak', description: 'Bir maçta +6 CE/tur veya üzeri Takım Sinerjisine ulaş.', color: '#e879f9', rewardXp: 280 },
  { id: 'apex_legend', name: '3000+ ELO Efsanesi', description: '3000+ ELO kozmik bir bossu yen.', color: '#fde047', rewardXp: 750 },
];

export interface CareerProfile {
  xp: number;
  gold: number;
  wins: number;
  losses: number;
  draws: number;
  totalMatches: number;
  totalAbilities: number;
  totalCaptures: number;
  bestTowerFloor: number;
  bestCombo: number;
  unlockedAchievements: AchievementId[];
  chaosMatchesPlayed: number;
  questsCompletedTotal: number;
  unlockedRelics: RelicId[];
  elixirs: Record<ElixirId, number>;
  totalGoldSpent: number;
  elixirsUsedTotal: number;
  bestSynergyBonus: number;
}

export const DEFAULT_CAREER_PROFILE: CareerProfile = {
  xp: 0,
  gold: 120,
  wins: 0,
  losses: 0,
  draws: 0,
  totalMatches: 0,
  totalAbilities: 0,
  totalCaptures: 0,
  bestTowerFloor: 0,
  bestCombo: 0,
  unlockedAchievements: [],
  chaosMatchesPlayed: 0,
  questsCompletedTotal: 0,
  unlockedRelics: [],
  elixirs: {
    elixir_surge: 1,
    elixir_cleanse: 0,
    elixir_reset: 0,
  },
  totalGoldSpent: 0,
  elixirsUsedTotal: 0,
  bestSynergyBonus: 0,
};

const CAREER_STORAGE_KEY = 'anime_satranc_career_v1';

export function getLevelFromXp(xp: number): {
  level: number;
  currentLevelXp: number;
  nextLevelXp: number;
  pct: number;
} {
  let level = 1;
  let remaining = Math.max(0, Math.floor(xp));
  let needed = 200;
  while (remaining >= needed) {
    remaining -= needed;
    level += 1;
    needed = 200 + (level - 1) * 80;
  }
  return {
    level,
    currentLevelXp: remaining,
    nextLevelXp: needed,
    pct: Math.min(100, Math.round((remaining / needed) * 100)),
  };
}

export function loadCareerProfile(): CareerProfile {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return {
        ...DEFAULT_CAREER_PROFILE,
        unlockedAchievements: [],
        unlockedRelics: [],
        elixirs: { ...DEFAULT_CAREER_PROFILE.elixirs },
      };
    }
    const raw = window.localStorage.getItem(CAREER_STORAGE_KEY);
    if (!raw) {
      return {
        ...DEFAULT_CAREER_PROFILE,
        unlockedAchievements: [],
        unlockedRelics: [],
        elixirs: { ...DEFAULT_CAREER_PROFILE.elixirs },
      };
    }
    const parsed = JSON.parse(raw) as Partial<CareerProfile>;
    return {
      ...DEFAULT_CAREER_PROFILE,
      ...parsed,
      unlockedAchievements: Array.isArray(parsed.unlockedAchievements)
        ? parsed.unlockedAchievements
        : [],
      unlockedRelics: Array.isArray(parsed.unlockedRelics)
        ? parsed.unlockedRelics
        : [],
      elixirs: {
        ...DEFAULT_CAREER_PROFILE.elixirs,
        ...(parsed.elixirs ?? {}),
      },
    };
  } catch {
    return {
      ...DEFAULT_CAREER_PROFILE,
      unlockedAchievements: [],
      unlockedRelics: [],
      elixirs: { ...DEFAULT_CAREER_PROFILE.elixirs },
    };
  }
}

export function saveCareerProfile(profile: CareerProfile): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(CAREER_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // ignore storage errors
  }
}

function applyCareerAchievementChecks(
  profile: CareerProfile,
  extra?: {
    missionsCompleted?: number;
    equippedRelicCount?: number;
    wonMatch?: boolean;
    botElo?: number;
    usedWave24Char?: boolean;
  }
): { nextProfile: CareerProfile; newlyUnlocked: AchievementDef[]; bonusXp: number } {
  const unlockedSet = new Set<AchievementId>(profile.unlockedAchievements);
  const newlyUnlocked: AchievementDef[] = [];
  let bonusXp = 0;

  const check = (id: AchievementId, condition: boolean) => {
    if (condition && !unlockedSet.has(id)) {
      unlockedSet.add(id);
      const def = ACHIEVEMENTS.find((a) => a.id === id);
      if (def) {
        newlyUnlocked.push(def);
        bonusXp += def.rewardXp;
      }
    }
  };

  check('first_win', profile.wins >= 1);
  check('five_wins', profile.wins >= 5);
  check('ten_wins', profile.wins >= 10);
  check('tower_floor_3', profile.bestTowerFloor >= 3);
  check('tower_champion', profile.bestTowerFloor >= TOWER_STAGES.length);
  check('combo_master', profile.bestCombo >= 3);
  check('ability_spammer', profile.totalAbilities >= 20);
  check('slayer_25', profile.totalCaptures >= 25);
  check('chaos_survivor', profile.chaosMatchesPlayed >= 1);
  check('quest_hunter', (extra?.missionsCompleted ?? 0) >= 3);
  check('relic_collector', (extra?.equippedRelicCount ?? 0) >= 3);
  check('elo_giant_slayer', Boolean(extra?.wonMatch) && (extra?.botElo ?? 0) >= 2800);
  check(
    'thousand_club',
    Boolean(extra?.wonMatch) && (Boolean(extra?.usedWave24Char) || (extra?.botElo ?? 0) >= 3005)
  );
  check('shop_spender', profile.totalGoldSpent > 0);
  check('relic_architect', profile.unlockedRelics.length >= 2);
  check('elixir_tactician', profile.elixirsUsedTotal >= 3);
  check('grand_synergy', profile.bestSynergyBonus >= 6);
  check('apex_legend', Boolean(extra?.wonMatch) && (extra?.botElo ?? 0) >= 3000);

  return {
    nextProfile: {
      ...profile,
      xp: profile.xp + bonusXp,
      unlockedAchievements: Array.from(unlockedSet),
    },
    newlyUnlocked,
    bonusXp,
  };
}

export function purchaseShopRelic(
  profile: CareerProfile,
  relicId: RelicId
): { ok: boolean; nextProfile: CareerProfile; error?: string; newlyUnlocked: AchievementDef[] } {
  const def = RELIC_BY_ID[relicId];
  if (!def || !def.shopPriceGold) {
    return { ok: false, nextProfile: profile, error: 'Bu yadigâr dükkanda satılmıyor.', newlyUnlocked: [] };
  }
  if (profile.unlockedRelics.includes(relicId)) {
    return { ok: false, nextProfile: profile, error: 'Bu yadigâr zaten açıldı.', newlyUnlocked: [] };
  }
  if (profile.gold < def.shopPriceGold) {
    return { ok: false, nextProfile: profile, error: 'Yetersiz altın.', newlyUnlocked: [] };
  }
  const updated: CareerProfile = {
    ...profile,
    gold: profile.gold - def.shopPriceGold,
    totalGoldSpent: profile.totalGoldSpent + def.shopPriceGold,
    unlockedRelics: [...profile.unlockedRelics, relicId],
  };
  const checked = applyCareerAchievementChecks(updated);
  return { ok: true, nextProfile: checked.nextProfile, newlyUnlocked: checked.newlyUnlocked };
}

export function purchaseElixir(
  profile: CareerProfile,
  elixirId: ElixirId
): { ok: boolean; nextProfile: CareerProfile; error?: string; newlyUnlocked: AchievementDef[] } {
  const def = ELIXIR_BY_ID[elixirId];
  if (!def) {
    return { ok: false, nextProfile: profile, error: 'İksir bulunamadı.', newlyUnlocked: [] };
  }
  if (profile.gold < def.priceGold) {
    return { ok: false, nextProfile: profile, error: 'Yetersiz altın.', newlyUnlocked: [] };
  }
  const currentCount = profile.elixirs[elixirId] ?? 0;
  const updated: CareerProfile = {
    ...profile,
    gold: profile.gold - def.priceGold,
    totalGoldSpent: profile.totalGoldSpent + def.priceGold,
    elixirs: {
      ...profile.elixirs,
      [elixirId]: currentCount + 1,
    },
  };
  const checked = applyCareerAchievementChecks(updated);
  return { ok: true, nextProfile: checked.nextProfile, newlyUnlocked: checked.newlyUnlocked };
}

export interface ElixirApplyResult {
  nextBoard: BoardPlacementMap;
  nextStunned: StunnedSquare[];
  nextPlayerEnergy: number;
  nextCooldowns: Record<string, number>;
  bannerText: string;
  affectedSquares: Square[];
}

export function applyElixirAction(
  elixirId: ElixirId,
  board: BoardPlacementMap,
  stunnedSquares: StunnedSquare[],
  playerEnergy: number,
  energyCap: number,
  cooldowns: Record<string, number>
): ElixirApplyResult {
  const nextBoard = cloneBoard(board);
  let nextStunned = stunnedSquares.map((s) => ({ ...s }));
  let nextPlayerEnergy = playerEnergy;
  let nextCooldowns = { ...cooldowns };
  const affectedSquares: Square[] = [];
  let bannerText = '';

  if (elixirId === 'elixir_surge') {
    nextPlayerEnergy = Math.min(energyCap, playerEnergy + 4);
    const wk = findRoyalKingSquare(nextBoard, 'w') ?? ('e1' as Square);
    affectedSquares.push(wk);
    bannerText = `Kozmik Şarj İksiri! +4 CE enerji yüklendi (${nextPlayerEnergy}/${energyCap} CE).`;
  } else if (elixirId === 'elixir_cleanse') {
    const allySquares = ALL_SQUARES.filter((sq) => nextBoard[sq]?.color === 'w');
    const allySet = new Set<Square>(allySquares);
    nextStunned = nextStunned.filter((s) => !allySet.has(s.square));
    for (const sq of allySquares) {
      const p = nextBoard[sq];
      if (!p) continue;
      if (p.kind === 'anime') {
        nextBoard[sq] = {
          ...p,
          infectedTurns: undefined,
          soulMarkTurns: undefined,
          pestilenceMarked: false,
          counterShields: Math.min(4, (p.counterShields ?? 0) + 1),
        };
      } else {
        nextBoard[sq] = {
          ...p,
          infectedTurns: undefined,
          soulMarkTurns: undefined,
          pestilenceMarked: false,
        };
      }
      affectedSquares.push(sq);
    }
    bannerText = `Arınma İksiri! ${affectedSquares.length} dost taş temizlendi ve anime taşlara +1 Kalkan eklendi!`;
  } else if (elixirId === 'elixir_reset') {
    nextCooldowns = {};
    nextPlayerEnergy = Math.min(energyCap, playerEnergy + 1);
    const wk = findRoyalKingSquare(nextBoard, 'w') ?? ('e1' as Square);
    affectedSquares.push(wk);
    bannerText = 'Zaman Sıfırlama İksiri! Tüm yetenek bekleme süreleri sıfırlandı ve +1 CE kazanıldı!';
  }

  return {
    nextBoard,
    nextStunned,
    nextPlayerEnergy,
    nextCooldowns,
    bannerText,
    affectedSquares,
  };
}

export interface MatchOutcomeRecord {
  winner: 'w' | 'b' | 'draw';
  mode: GameModeId;
  towerFloor: number;
  botElo: number;
  abilitiesUsed: number;
  enemiesDefeated: number;
  maxCombo: number;
  equippedRelicCount: number;
  missionsCompleted: number;
  missionBonusGold: number;
  elixirsUsedInMatch?: number;
  bestSynergyInMatch?: number;
  usedWave24Char?: boolean;
}

export function recordMatchOutcome(
  prev: CareerProfile,
  outcome: MatchOutcomeRecord
): {
  nextProfile: CareerProfile;
  xpEarned: number;
  goldEarned: number;
  leveledUp: boolean;
  newlyUnlocked: AchievementDef[];
} {
  const prevLevel = getLevelFromXp(prev.xp).level;
  const baseXp = outcome.winner === 'w' ? 140 : outcome.winner === 'draw' ? 75 : 40;
  const matchXp = baseXp + outcome.abilitiesUsed * 8 + outcome.enemiesDefeated * 6 + outcome.missionsCompleted * 25;
  const goldEarned =
    (outcome.winner === 'w' ? 100 : outcome.winner === 'draw' ? 45 : 20) +
    outcome.enemiesDefeated * 5 +
    outcome.missionBonusGold;

  const updatedBase: CareerProfile = {
    ...prev,
    xp: prev.xp + matchXp,
    gold: prev.gold + goldEarned,
    wins: prev.wins + (outcome.winner === 'w' ? 1 : 0),
    losses: prev.losses + (outcome.winner === 'b' ? 1 : 0),
    draws: prev.draws + (outcome.winner === 'draw' ? 1 : 0),
    totalMatches: prev.totalMatches + 1,
    totalAbilities: prev.totalAbilities + outcome.abilitiesUsed,
    totalCaptures: prev.totalCaptures + outcome.enemiesDefeated,
    bestTowerFloor:
      outcome.mode === 'boss_rush' && outcome.winner === 'w'
        ? Math.max(prev.bestTowerFloor, outcome.towerFloor)
        : prev.bestTowerFloor,
    bestCombo: Math.max(prev.bestCombo, outcome.maxCombo),
    chaosMatchesPlayed: prev.chaosMatchesPlayed + (outcome.mode === 'chaos_arena' ? 1 : 0),
    questsCompletedTotal: prev.questsCompletedTotal + outcome.missionsCompleted,
    elixirsUsedTotal: prev.elixirsUsedTotal + (outcome.elixirsUsedInMatch ?? 0),
    bestSynergyBonus: Math.max(prev.bestSynergyBonus, outcome.bestSynergyInMatch ?? 0),
  };

  const checked = applyCareerAchievementChecks(updatedBase, {
    missionsCompleted: outcome.missionsCompleted,
    equippedRelicCount: outcome.equippedRelicCount,
    wonMatch: outcome.winner === 'w',
    botElo: outcome.botElo,
    usedWave24Char: outcome.usedWave24Char,
  });

  const xpEarned = matchXp + checked.bonusXp;
  const leveledUp = getLevelFromXp(checked.nextProfile.xp).level > prevLevel;
  return {
    nextProfile: checked.nextProfile,
    xpEarned,
    goldEarned,
    leveledUp,
    newlyUnlocked: checked.newlyUnlocked,
  };
}

export interface ThreatMapResult {
  enemyAttackedSquares: Set<Square>;
  threatenedWhiteSquares: Set<Square>;
}

export function computeThreatMap(
  board: BoardPlacementMap,
  stunnedSquares: StunnedSquare[]
): ThreatMapResult {
  const enemyAttackedSquares = new Set<Square>();
  const threatenedWhiteSquares = new Set<Square>();
  try {
    const enemyMoves = getLegalMovesForBoard(board, 'b', stunnedSquares, undefined, '', 1);
    for (const m of enemyMoves) {
      enemyAttackedSquares.add(m.to);
      const target = board[m.to];
      if (target && target.color === 'w') {
        threatenedWhiteSquares.add(m.to);
      }
    }
    // Also mark adjacent enemy squares next to high-value characters if needed
    void CHARACTERS;
  } catch {
    // keep threat radar non-fatal
  }
  return { enemyAttackedSquares, threatenedWhiteSquares };
}

export function getNextRelicSafeSquare(board: BoardPlacementMap, color: 'w' | 'b'): Square | null {
  const kingSq = findRoyalKingSquare(board, color) ?? (color === 'w' ? ('e1' as Square) : ('e8' as Square));
  return findEmptySquareNear(board, kingSq);
}

export function makeRelicResurrectPiece(
  capturedByBlack: BoardPiece[]
): { piece: BoardPiece; index: number } | null {
  for (let i = capturedByBlack.length - 1; i >= 0; i--) {
    const p = capturedByBlack[i];
    if (p.kind === 'anime') {
      return { piece: { ...p, color: 'w' }, index: i };
    }
  }
  return null;
}
