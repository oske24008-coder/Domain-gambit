import { Chess, type Color, type PieceSymbol, type Square } from 'chess.js';
import { BOARD_THEMES, CHARACTERS, CHARACTER_LIST, LAYOUT_PRESETS } from './characters';
import {
  WAVE15_ABILITY_EFFECTS,
  WAVE15_BOSS_WEIGHT_IDS,
  WAVE15_SURVIVAL_IDS,
} from './wave15Data';
import {
  WAVE16_ABILITY_EFFECTS,
  WAVE16_BOSS_WEIGHT_IDS,
  WAVE16_SURVIVAL_IDS,
} from './wave16Data';
import {
  WAVE17_ABILITY_EFFECTS,
  WAVE17_BOSS_WEIGHT_IDS,
  WAVE17_SURVIVAL_IDS,
} from './wave17Data';
import {
  WAVE18_ABILITY_EFFECTS,
  WAVE18_BOSS_WEIGHT_IDS,
  WAVE18_SURVIVAL_IDS,
} from './wave18Data';
import {
  WAVE19_ABILITY_EFFECTS,
  WAVE19_BOSS_WEIGHT_IDS,
  WAVE19_SURVIVAL_IDS,
} from './wave19Data';
import {
  WAVE20_ABILITY_EFFECTS,
  WAVE20_BOSS_WEIGHT_IDS,
  WAVE20_SURVIVAL_IDS,
} from './wave20Data';
import {
  WAVE21_ABILITY_EFFECTS,
  WAVE21_BOSS_WEIGHT_IDS,
  WAVE21_SURVIVAL_IDS,
} from './wave21Data';
import {
  WAVE22_ABILITY_EFFECTS,
  WAVE22_BOSS_WEIGHT_IDS,
  WAVE22_SURVIVAL_IDS,
} from './wave22Data';
import {
  WAVE23_ABILITY_EFFECTS,
  WAVE23_BOSS_WEIGHT_IDS,
  WAVE23_SURVIVAL_IDS,
} from './wave23Data';
import {
  WAVE24_ABILITY_EFFECTS,
  WAVE24_BOSS_WEIGHT_IDS,
  WAVE24_SURVIVAL_IDS,
} from './wave24Data';
import type {
  AbilityDefinition,
  ActiveDomain,
  BoardMarker,
  BoardMove,
  BoardPiece,
  BoardPlacementMap,
  BoardThemeId,
  CharacterId,
  MovePattern,
  PowerMode,
  StunnedSquare,
  VfxEvent,
} from './types';

export const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const;
export const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'] as const;

export const SURVIVAL_CHARACTER_IDS = new Set<CharacterId>([
  'hk_zote',
  'terminator',
  'jack_sparrow',
  'wolverine',
  'sekiro',
  'spongebob',
  'obsidian_golem',
  'guts',
  'bowser',
  'jason_voorhees',
  'rick_prime',
  'kaneki_ken',
  'omega_sentinel',
  'asura_wrath',
  'hk_grey_prince',
  'escanor_sds',
  'cell_perfect',
  'alucard_hellsing',
  'springtrap_fnaf',
  'denji_chainsaw',
  'naruto_baryon',
  'chronos_monarch',
  'eclipse_behemoth',
  'toji_fushiguro',
  'giorno_ger',
  'meliodas_sds',
  'gael_ds3',
  'arthas_lich',
  'voldemort_hp',
  'obsidian_dreadlord',
  'nezuko_kamado',
  'muzan_kibutsuji',
  'hk_white_defender',
  'malenia_goddess',
  'sephiroth_safer',
  'flowey_omega',
  'alduin_skyrim',
  'black_panther',
  'darkseid_dc',
  'dumbledore_hp',
  'sun_wukong',
  'crimson_valkyrie',
  'nexus_overlord',
  'yamamoto_genryusai',
  'hashirama_senju',
  'obito_ten_tails',
  'goku_ui',
  'sekiro_isshin',
  'undyne_ut',
  'superman_dc',
  'ghost_rider',
  'kronos_titan',
  'eternal_architect',
  'wesker_re',
  'nemesis_re',
  'ulquiorra_cifer',
  'yoriichi_tsugikuni',
  'kokushibo_kny',
  'kenjaku_jjk',
  'hakari_kinji',
  'mahoraga_jjk',
  'ainz_ooal_gown',
  'simon_gurren',
  'asriel_dreemurr',
  'nameless_king_ds3',
  'midir_ds3',
  'abyss_sovereign',
  'god_emperor_doom',
  'doom_supreme',
  'infamous_iron_man',
  'galactus_devourer',
  'beyonder_secret',
  'sentry_void',
  'dark_phoenix_jean',
  'kenpachi_zaraki',
  'kaguya_otsutsuki',
  'shigaraki_tomura',
  'kars_ultimate',
  'gilgamesh_fate',
  'davoth_dark_lord',
  'hoarah_loux',
  'soul_of_cinder',
  'roaring_titan',
  'knull_symbiote',
  'thor_rune_king',
  'hulk_worldbreaker',
  'luffy_gear5',
  'gojo_shinjuku',
  'ichigo_true_bankai',
  'radahn_consort',
  'bayle_dread',
  'eternity_marvel',
  'living_tribunal',
  'molecule_man',
  'franklin_richards',
  'scarlet_witch_hom',
  'jean_grey_white_crown',
  'dr_manhattan',
  'anti_monitor',
  'lucifer_morningstar',
  'cosmic_armor_superman',
  'doomsday_hunter',
  'spectre_dc',
  'featherine_augustus',
  'anos_voldigoad',
  'anti_spiral',
  'zamasu_fused',
  'yuji_shinjuku',
  'renji_true_bankai',
  'madara_juubidara',
  'ashen_one_ds3',
  'tarnished_elden_lord',
  'marika_eternal',
  'placidusax_elden',
  'doom_slayer_eternal',
  'kratos_ragnarok',
  'artorias_abyss',
  'void_emperor_omega',
  ...WAVE15_SURVIVAL_IDS,
  ...WAVE16_SURVIVAL_IDS,
  ...WAVE17_SURVIVAL_IDS,
  ...WAVE18_SURVIVAL_IDS,
  ...WAVE19_SURVIVAL_IDS,
  ...WAVE20_SURVIVAL_IDS,
  ...WAVE21_SURVIVAL_IDS,
  ...WAVE22_SURVIVAL_IDS,
  ...WAVE23_SURVIVAL_IDS,
  ...WAVE24_SURVIVAL_IDS,
]);

const WAVE16_BOSS_WEIGHT_SET = new Set<string>(WAVE16_BOSS_WEIGHT_IDS);
const WAVE17_BOSS_WEIGHT_SET = new Set<string>(WAVE17_BOSS_WEIGHT_IDS);
const WAVE18_BOSS_WEIGHT_SET = new Set<string>(WAVE18_BOSS_WEIGHT_IDS);
const WAVE19_BOSS_WEIGHT_SET = new Set<string>(WAVE19_BOSS_WEIGHT_IDS);
const WAVE20_BOSS_WEIGHT_SET = new Set<string>(WAVE20_BOSS_WEIGHT_IDS);
const WAVE21_BOSS_WEIGHT_SET = new Set<string>(WAVE21_BOSS_WEIGHT_IDS);
const WAVE22_BOSS_WEIGHT_SET = new Set<string>(WAVE22_BOSS_WEIGHT_IDS);
const WAVE23_BOSS_WEIGHT_SET = new Set<string>(WAVE23_BOSS_WEIGHT_IDS);
const WAVE24_BOSS_WEIGHT_SET = new Set<string>(WAVE24_BOSS_WEIGHT_IDS);

export const ALL_SQUARES: Square[] = (() => {
  const list: Square[] = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      list.push(`${FILES[c]}${RANKS[r]}` as Square);
    }
  }
  return list;
})();

export function squareToCoords(sq: Square): { col: number; row: number } {
  const col = FILES.indexOf(sq[0] as (typeof FILES)[number]);
  const row = RANKS.indexOf(sq[1] as (typeof RANKS)[number]);
  return { col, row };
}

export function coordsToSquare(col: number, row: number): Square | null {
  if (col < 0 || col > 7 || row < 0 || row > 7) return null;
  return `${FILES[col]}${RANKS[row]}` as Square;
}

export function chebyshevDist(a: Square, b: Square): number {
  const ca = squareToCoords(a);
  const cb = squareToCoords(b);
  return Math.max(Math.abs(ca.col - cb.col), Math.abs(ca.row - cb.row));
}

export function get3x3Zone(center: Square): Square[] {
  const { col, row } = squareToCoords(center);
  const res: Square[] = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      const sq = coordsToSquare(col + dc, row + dr);
      if (sq) res.push(sq);
    }
  }
  return res;
}

export function get5x5Zone(center: Square): Square[] {
  const { col, row } = squareToCoords(center);
  const res: Square[] = [];
  for (let dr = -2; dr <= 2; dr++) {
    for (let dc = -2; dc <= 2; dc++) {
      const sq = coordsToSquare(col + dc, row + dr);
      if (sq) res.push(sq);
    }
  }
  return res;
}

export function getPieceMaxHp(piece: BoardPiece): number {
  if (piece.kind === 'anime') return 3;
  switch (piece.type) {
    case 'p':
      return 1;
    case 'b':
      return 2;
    case 'n':
      return 3;
    case 'r':
      return 3;
    case 'q':
      return 5;
    case 'k':
      return 99;
  }
}

export function getRayDirection(from: Square, to: Square): { dc: number; dr: number } | null {
  if (from === to) return null;
  const a = squareToCoords(from);
  const b = squareToCoords(to);
  const dx = b.col - a.col;
  const dy = b.row - a.row;
  if (dx === 0) return { dc: 0, dr: Math.sign(dy) };
  if (dy === 0) return { dc: Math.sign(dx), dr: 0 };
  if (Math.abs(dx) === Math.abs(dy)) return { dc: Math.sign(dx), dr: Math.sign(dy) };
  return null;
}

export function getRaySquares(from: Square, to: Square, maxDist: number): Square[] {
  const dir = getRayDirection(from, to);
  if (!dir) return [];
  const start = squareToCoords(from);
  const squares: Square[] = [];
  for (let step = 1; step <= maxDist; step++) {
    const sq = coordsToSquare(start.col + dir.dc * step, start.row + dir.dr * step);
    if (!sq) break;
    squares.push(sq);
  }
  return squares;
}

export function cloneBoard(board: BoardPlacementMap): BoardPlacementMap {
  const copy: BoardPlacementMap = {};
  for (const [sq, p] of Object.entries(board) as [Square, BoardPiece | undefined][]) {
    if (p) copy[sq] = { ...p };
  }
  return copy;
}

export function getPieceDisplayName(piece: BoardPiece): string {
  if (piece.kind === 'anime') {
    if (piece.characterId === 'doctor_doom' && piece.awakened) {
      return 'Doctor Doom (Lejyon)';
    }
    if (piece.characterId === 'shade_lord' && piece.awakened) {
      return 'Shade Lord (Uyanmış)';
    }
    if (piece.characterId === 'guardian' && piece.awakened) {
      return 'Fallen Guardian';
    }
    if (piece.characterId === 'alien_pawn' && piece.awakened) {
      return 'Alien UFO';
    }
    if (piece.characterId === 'hazard_insect' && piece.awakened) {
      return 'Mutated Hazard Insect';
    }
    if (piece.characterId === 'gotham_rook' && piece.awakened) {
      return "Gotham's Queen-Rook";
    }
    if (piece.characterId === 'three_headed_knight') {
      const heads = piece.headsRemaining ?? 3;
      return heads < 3 ? `Three-Headed Knight (${heads}/3 Baş)` : CHARACTERS.three_headed_knight.name;
    }
    if (piece.characterId === 'sniper_king') {
      const ammo = piece.ammoRemaining ?? 6;
      return `Sniper King (${ammo} Mermi)`;
    }
    if (piece.characterId === 'beast_bishop' && piece.awakened) {
      return 'Beast Bishop (Uyanmış)';
    }
    if (piece.characterId === 'grim_reaper' && piece.awakened) {
      return 'The Reaper (Kıyamet)';
    }
    if (piece.characterId === 'phoenix' && piece.rebirthUsed) {
      return 'Phoenix (Yeniden Doğmuş)';
    }
    if (piece.characterId === 'necromancer' && piece.phylacteryUsed) {
      return 'Necromancer (Phylactery)';
    }
    return CHARACTERS[piece.characterId]?.name ?? String(piece.characterId);
  }
  const map: Record<PieceSymbol, string> = {
    k: 'Şah',
    q: 'Vezir',
    r: 'Kale',
    b: 'Fil',
    n: 'At',
    p: 'Piyon',
  };
  const base = map[piece.type];
  return piece.viraControlled ? `Vira ${base}` : base;
}

export function getEffectiveAnimeMovement(piece: BoardPiece): {
  movePattern: MovePattern;
  maxStepRange: number;
  label: string;
} | null {
  if (piece.kind !== 'anime') return null;
  const char = CHARACTERS[piece.characterId];
  if (!char) return null;
  if (piece.characterId === 'doctor_doom' && piece.awakened) {
    return {
      movePattern: 'queen_limited',
      maxStepRange: 6,
      label: 'Lejyon (Vezir 6 kare)',
    };
  }
  if (piece.characterId === 'god_emperor_doom' && piece.awakened) {
    return {
      movePattern: 'queen_limited',
      maxStepRange: 8,
      label: 'God Emperor (Vezir 8 kare)',
    };
  }
  if (piece.characterId === 'shade_lord') {
    if (piece.awakened) {
      return {
        movePattern: 'queen_plus_knight',
        maxStepRange: 8,
        label: 'Uyanmış (Vezir + At)',
      };
    }
    return {
      movePattern: 'queen_limited',
      maxStepRange: 2,
      label: `Uyuyan (2 kare · ${piece.shadeSummonCount ?? 0}/3 Shade)`,
    };
  }
  if (piece.characterId === 'guardian' && piece.awakened) {
    return {
      movePattern: 'guardian_step',
      maxStepRange: 3,
      label: `Fallen Guardian (3 kare · ${piece.counterShields ?? 0} Counter Shield)`,
    };
  }
  if (piece.characterId === 'gotham_rook' && piece.awakened) {
    return {
      movePattern: 'queen_limited',
      maxStepRange: 8,
      label: 'Blunder Bonusu (Vezir + Yukarı Hat Biçme)',
    };
  }
  if (piece.characterId === 'alien_pawn' && piece.awakened) {
    return {
      movePattern: 'queen_limited',
      maxStepRange: 8,
      label: 'Evrimleşmiş UFO (Tam Vezir 8 Kare)',
    };
  }
  if (piece.characterId === 'hazard_insect' && piece.awakened) {
    return {
      movePattern: 'hazard_mutated',
      maxStepRange: 5,
      label: 'Mutated Form (At + 5 Çapraz + Köşe Hücumu)',
    };
  }
  if (piece.characterId === 'three_headed_knight') {
    const heads = piece.headsRemaining ?? 3;
    return {
      movePattern: 'three_headed_knight_move',
      maxStepRange: 8,
      label: `Vezir + At + 4 Köşe + Atlama (${heads}/3 Baş)`,
    };
  }
  if (piece.characterId === 'sniper_king') {
    const ammo = piece.ammoRemaining ?? 6;
    return {
      movePattern: 'king_step',
      maxStepRange: 1,
      label: `Şah Adımı (1 Kare · ${ammo}/6 Mermi)`,
    };
  }
  if (piece.characterId === 'beast_bishop') {
    if (piece.awakened) {
      return {
        movePattern: 'queen_plus_knight',
        maxStepRange: 8,
        label: 'Uyanmış Canavar (Tam Vezir + At)',
      };
    }
    return {
      movePattern: 'beast_bishop_move',
      maxStepRange: 8,
      label: `Fil + At + 1 Düz (${piece.beastKills ?? 0}/3 Av)`,
    };
  }
  if (piece.characterId === 'grim_reaper') {
    const souls = piece.soulsHarvested ?? 0;
    if (piece.awakened) {
      return {
        movePattern: 'queen_plus_knight',
        maxStepRange: 8,
        label: `Uyanmış Azrail (Vezir + At · ${souls} Ruh)`,
      };
    }
    return {
      movePattern: 'queen_limited',
      maxStepRange: 5,
      label: `Vezir 5 Kare + Ruh Damgası (${souls}/3 Ruh)`,
    };
  }
  if (piece.characterId === 'necromancer') {
    const baseRange = piece.phylacteryUsed ? 1 : 2;
    const eaten = piece.devouredPatterns?.length ?? 0;
    return {
      movePattern: 'queen_limited',
      maxStepRange: baseRange,
      label: eaten > 0
        ? `Vezir ${baseRange} Kare + ${eaten} Çalınan Hareket`
        : piece.phylacteryUsed
        ? 'Phylactery Kullanıldı (1 Kare + Çalınanlar)'
        : '2 Kare Vezir + Ruh Yutma',
    };
  }
  if (piece.characterId === 'the_rider') {
    const hrLeft = 3 - (piece.abilityUses?.rider_hit_and_run ?? 0);
    const ssLeft = 3 - (piece.abilityUses?.rider_stay_still ?? 0);
    return {
      movePattern: 'rider_move',
      maxStepRange: 4,
      label: `7 Sıçrama Kalıbı · Vur-Kaç:${hrLeft} · Bekle:${ssLeft}`,
    };
  }
  if (piece.characterId === 'hex_king') {
    const spawned = piece.hexSpawnCount ?? 0;
    return {
      movePattern: 'hex_king_move',
      maxStepRange: 2,
      label: `Altıgen Şah (1 Kare + 2 Hex Sıçrama · ${spawned} Taş)`,
    };
  }
  return {
    movePattern: char.movePattern,
    maxStepRange: char.maxStepRange,
    label: char.moveProfileLabel,
  };
}

export function getPieceProxyType(piece: BoardPiece): PieceSymbol {
  if (piece.kind === 'chess') return piece.type;
  return CHARACTERS[piece.characterId]?.fenProxy ?? 'q';
}

export function isRoyalAnimeKingId(characterId: CharacterId): boolean {
  return characterId === 'sniper_king' || characterId === 'hex_king';
}

export function findRoyalKingSquare(board: BoardPlacementMap, side: Color): Square | null {
  for (const sq of ALL_SQUARES) {
    const p = board[sq];
    if (p?.kind === 'chess' && p.type === 'k' && p.color === side) return sq;
  }
  for (const sq of ALL_SQUARES) {
    const p = board[sq];
    if (p?.kind === 'anime' && isRoyalAnimeKingId(p.characterId) && p.color === side) return sq;
  }
  return null;
}

export function isSquareRoyalKing(board: BoardPlacementMap, sq: Square): boolean {
  const p = board[sq];
  if (!p) return false;
  if (p.kind === 'chess' && p.type === 'k') return true;
  return findRoyalKingSquare(board, p.color) === sq;
}

export function isRoyalKingPieceOnBoard(board: BoardPlacementMap, piece?: BoardPiece): boolean {
  if (!piece) return false;
  if (piece.kind === 'chess' && piece.type === 'k') return true;
  if (piece.kind === 'anime' && isRoyalAnimeKingId(piece.characterId)) {
    return !ALL_SQUARES.some((sq) => {
      const p = board[sq];
      return p?.kind === 'chess' && p.type === 'k' && p.color === piece.color;
    });
  }
  return false;
}

export interface SniperAimInfo {
  angleDeg: number;
  vx: number;
  vy: number;
  endX: number;
  endY: number;
  lockedTargetSquare: Square | null;
  pierceRayTargetSquare: Square | null;
  pierceHasEnemy: boolean;
}

const OCTANT_AIM_DIRS = [
  { dc: 0, dr: -1 },
  { dc: 1, dr: -1 },
  { dc: 1, dr: 0 },
  { dc: 1, dr: 1 },
  { dc: 0, dr: 1 },
  { dc: -1, dr: 1 },
  { dc: -1, dr: 0 },
  { dc: -1, dr: -1 },
] as const;

export function getSniperAimInfo(
  board: BoardPlacementMap,
  casterSquare: Square,
  rawAngleDeg: number,
  casterColor: Color
): SniperAimInfo {
  const angleDeg = ((rawAngleDeg % 360) + 360) % 360;
  const rad = (angleDeg * Math.PI) / 180;
  const vx = Math.sin(rad);
  const vy = -Math.cos(rad);
  const { col, row } = squareToCoords(casterSquare);
  const ox = col + 0.5;
  const oy = row + 0.5;
  const enemyColor: Color = casterColor === 'w' ? 'b' : 'w';

  let bestSq: Square | null = null;
  let bestProj = Infinity;
  let bestX = ox;
  let bestY = oy;

  for (const sq of ALL_SQUARES) {
    if (sq === casterSquare) continue;
    const p = board[sq];
    if (!p || p.color !== enemyColor || isSquareRoyalKing(board, sq)) continue;
    const tc = squareToCoords(sq);
    const tx = tc.col + 0.5;
    const ty = tc.row + 0.5;
    const dx = tx - ox;
    const dy = ty - oy;
    const proj = dx * vx + dy * vy;
    if (proj <= 0.35) continue;
    const perp = Math.abs(dx * vy - dy * vx);
    if (perp <= 0.48 && proj < bestProj) {
      bestProj = proj;
      bestSq = sq;
      bestX = tx;
      bestY = ty;
    }
  }

  let endX = ox;
  let endY = oy;
  if (bestSq) {
    endX = bestX;
    endY = bestY;
  } else {
    const tX = vx > 1e-6 ? (8 - ox) / vx : vx < -1e-6 ? -ox / vx : Infinity;
    const tY = vy > 1e-6 ? (8 - oy) / vy : vy < -1e-6 ? -oy / vy : Infinity;
    const edgeT = Math.min(tX, tY);
    endX = Math.max(0, Math.min(8, ox + vx * edgeT));
    endY = Math.max(0, Math.min(8, oy + vy * edgeT));
  }

  // Nearest 8-way chess ray for Delici Atış (sniper_piercing_shot)
  const octant = Math.round(angleDeg / 45) % 8;
  const d = OCTANT_AIM_DIRS[octant];
  const adjSq = coordsToSquare(col + d.dc, row + d.dr);
  let pierceRayTargetSquare: Square | null = adjSq;
  let pierceHasEnemy = false;
  if (adjSq) {
    const ray = getRaySquares(casterSquare, adjSq, 8);
    for (const rSq of ray) {
      const rp = board[rSq];
      if (rp && rp.color === enemyColor && !isSquareRoyalKing(board, rSq)) {
        pierceRayTargetSquare = rSq;
        pierceHasEnemy = true;
        break;
      }
    }
  }

  return {
    angleDeg,
    vx,
    vy,
    endX,
    endY,
    lockedTargetSquare: bestSq,
    pierceRayTargetSquare,
    pierceHasEnemy,
  };
}

export function boardToChess(
  board: BoardPlacementMap,
  turn: Color,
  castlingMask = 'KQkq'
): Chess {
  const chess = new Chess();
  chess.clear();
  const wRoyalSq = findRoyalKingSquare(board, 'w');
  const bRoyalSq = findRoyalKingSquare(board, 'b');

  for (const [sq, piece] of Object.entries(board) as [Square, BoardPiece | undefined][]) {
    if (!piece) continue;
    const isRoyalSlot = sq === wRoyalSq || sq === bRoyalSq;
    chess.put({ color: piece.color, type: isRoyalSlot ? 'k' : getPieceProxyType(piece) }, sq);
  }

  const parts = chess.fen().split(' ');
  parts[1] = turn;
  let castling = '';
  const wKing = board.e1;
  const bKing = board.e8;
  if (wKing?.kind === 'chess' && wKing.type === 'k' && wKing.color === 'w') {
    if (castlingMask.includes('K') && board.h1?.kind === 'chess' && board.h1.type === 'r' && board.h1.color === 'w') {
      castling += 'K';
    }
    if (castlingMask.includes('Q') && board.a1?.kind === 'chess' && board.a1.type === 'r' && board.a1.color === 'w') {
      castling += 'Q';
    }
  }
  if (bKing?.kind === 'chess' && bKing.type === 'k' && bKing.color === 'b') {
    if (castlingMask.includes('k') && board.h8?.kind === 'chess' && board.h8.type === 'r' && board.h8.color === 'b') {
      castling += 'k';
    }
    if (castlingMask.includes('q') && board.a8?.kind === 'chess' && board.a8.type === 'r' && board.a8.color === 'b') {
      castling += 'q';
    }
  }
  parts[2] = castling || '-';
  parts[3] = '-';
  chess.load(parts.join(' '));
  return chess;
}

const ORTHO_DIRS = [
  { dc: 1, dr: 0 },
  { dc: -1, dr: 0 },
  { dc: 0, dr: 1 },
  { dc: 0, dr: -1 },
] as const;

const DIAG_DIRS = [
  { dc: 1, dr: 1 },
  { dc: 1, dr: -1 },
  { dc: -1, dr: 1 },
  { dc: -1, dr: -1 },
] as const;

const ALL_DIRS = [...ORTHO_DIRS, ...DIAG_DIRS] as const;

const KNIGHT_OFFSETS = [
  { dc: 1, dr: 2 },
  { dc: 2, dr: 1 },
  { dc: 2, dr: -1 },
  { dc: 1, dr: -2 },
  { dc: -1, dr: -2 },
  { dc: -2, dr: -1 },
  { dc: -2, dr: 1 },
  { dc: -1, dr: 2 },
] as const;

const CAMEL_OFFSETS = [
  { dc: 1, dr: 3 },
  { dc: 3, dr: 1 },
  { dc: 3, dr: -1 },
  { dc: 1, dr: -3 },
  { dc: -1, dr: -3 },
  { dc: -3, dr: -1 },
  { dc: -3, dr: 1 },
  { dc: -1, dr: 3 },
] as const;

const ZEBRA_OFFSETS = [
  { dc: 2, dr: 3 },
  { dc: 3, dr: 2 },
  { dc: 3, dr: -2 },
  { dc: 2, dr: -3 },
  { dc: -2, dr: -3 },
  { dc: -3, dr: -2 },
  { dc: -3, dr: 2 },
  { dc: -2, dr: 3 },
] as const;

const GIRAFFE_OFFSETS = [
  { dc: 2, dr: 4 },
  { dc: 4, dr: 2 },
  { dc: 4, dr: -2 },
  { dc: 2, dr: -4 },
  { dc: -2, dr: -4 },
  { dc: -4, dr: -2 },
  { dc: -4, dr: 2 },
  { dc: -2, dr: 4 },
] as const;

export function canCapturePiece(attacker: BoardPiece, victim?: BoardPiece): boolean {
  if (!victim) return true;
  if (victim.kind === 'anime' && victim.characterId === 'immortal_gm') {
    return attacker.kind === 'chess' && (attacker.type === 'p' || attacker.type === 'q');
  }
  if (attacker.kind === 'anime' && attacker.characterId === 'scp_049') {
    const victimIsRoyal =
      (victim.kind === 'chess' && victim.type === 'k') ||
      (victim.kind === 'anime' && isRoyalAnimeKingId(victim.characterId));
    return Boolean(victim.pestilenceMarked) || victimIsRoyal;
  }
  return true;
}

function getPseudoTargetsForPiece(
  board: BoardPlacementMap,
  from: Square,
  piece: BoardPiece,
  attacksOnly = false,
  moveNumber = 1
): Square[] {
  const { col, row } = squareToCoords(from);
  const targets: Square[] = [];
  const isClassicKing = (p?: BoardPiece) => isRoyalKingPieceOnBoard(board, p);

  const pushRay = (dirs: readonly { dc: number; dr: number }[], maxDist: number) => {
    for (const d of dirs) {
      for (let step = 1; step <= maxDist; step++) {
        const sq = coordsToSquare(col + d.dc * step, row + d.dr * step);
        if (!sq) break;
        const occupant = board[sq];
        if (!occupant) {
          targets.push(sq);
        } else {
          if (occupant.color !== piece.color && canCapturePiece(piece, occupant)) {
            targets.push(sq);
          }
          break;
        }
      }
    }
  };

  const pushPhasingRay = (dirs: readonly { dc: number; dr: number }[], maxDist: number) => {
    for (const d of dirs) {
      for (let step = 1; step <= maxDist; step++) {
        const sq = coordsToSquare(col + d.dc * step, row + d.dr * step);
        if (!sq) break;
        const occupant = board[sq];
        if (!occupant || (occupant.color !== piece.color && canCapturePiece(piece, occupant))) {
          targets.push(sq);
        }
      }
    }
  };

  const pushLeaper = (offsets: readonly { dc: number; dr: number }[]) => {
    for (const o of offsets) {
      const sq = coordsToSquare(col + o.dc, row + o.dr);
      if (!sq) continue;
      const occupant = board[sq];
      if (!occupant || (occupant.color !== piece.color && canCapturePiece(piece, occupant))) {
        targets.push(sq);
      }
    }
  };

  const pushRider = (offsets: readonly { dc: number; dr: number }[]) => {
    for (const o of offsets) {
      for (let step = 1; step <= 7; step++) {
        const sq = coordsToSquare(col + o.dc * step, row + o.dr * step);
        if (!sq) break;
        const occupant = board[sq];
        if (!occupant) {
          targets.push(sq);
        } else {
          if (occupant.color !== piece.color && canCapturePiece(piece, occupant)) {
            targets.push(sq);
          }
          break;
        }
      }
    }
  };

  // Vira-Controlled revived pieces have restricted 2-square movement
  if (piece.viraControlled) {
    pushRay(ALL_DIRS, 2);
    return targets;
  }

  if (piece.kind === 'chess') {
    if (piece.type === 'p') {
      const dirRow = piece.color === 'w' ? -1 : 1; // White moves toward row 0 (rank 8), Black toward row 7 (rank 1)
      const startRow = piece.color === 'w' ? 6 : 1;

      if (!attacksOnly) {
        const oneForward = coordsToSquare(col, row + dirRow);
        if (oneForward && !board[oneForward]) {
          targets.push(oneForward);
          if (row === startRow) {
            const twoForward = coordsToSquare(col, row + dirRow * 2);
            if (twoForward && !board[twoForward]) {
              targets.push(twoForward);
            }
          }
        }
      }
      for (const dc of [-1, 1]) {
        const capSq = coordsToSquare(col + dc, row + dirRow);
        if (!capSq) continue;
        const occ = board[capSq];
        if (attacksOnly || (occ && occ.color !== piece.color && canCapturePiece(piece, occ))) {
          targets.push(capSq);
        }
      }
      return targets;
    }

    if (piece.type === 'n') {
      pushLeaper(KNIGHT_OFFSETS);
      return targets;
    }
    if (piece.type === 'b') {
      pushRay(DIAG_DIRS, 7);
      return targets;
    }
    if (piece.type === 'r') {
      pushRay(ORTHO_DIRS, 7);
      return targets;
    }
    if (piece.type === 'q') {
      pushRay(ALL_DIRS, 7);
      return targets;
    }
    if (piece.type === 'k') {
      // Mossy King loses diagonal movement (orthogonal 1-step only)
      pushRay(piece.mossy ? ORTHO_DIRS : ALL_DIRS, 1);
      return targets;
    }
    return targets;
  }

  // Standalone Anime / Boss Piece
  const eff = getEffectiveAnimeMovement(piece);
  if (!eff) return targets;

  switch (eff.movePattern) {
    case 'queen_limited':
      pushRay(ALL_DIRS, eff.maxStepRange);
      break;
    case 'guardian_step':
      pushRay(ALL_DIRS, 3);
      break;
    case 'queen_phasing':
      // Phasing pieces pass through pieces when moving, but CANNOT attack/checkmate through blockers!
      if (attacksOnly) {
        pushRay(ALL_DIRS, eff.maxStepRange);
      } else {
        pushPhasingRay(ALL_DIRS, eff.maxStepRange);
      }
      break;
    case 'alien_pawn_move': {
      const dirRow = piece.color === 'w' ? -1 : 1;
      const startRow = piece.color === 'w' ? 6 : 1;
      if (!attacksOnly) {
        const oneF = coordsToSquare(col, row + dirRow);
        if (oneF && !board[oneF]) {
          targets.push(oneF);
          if (row === startRow) {
            const twoF = coordsToSquare(col, row + dirRow * 2);
            if (twoF && !board[twoF]) targets.push(twoF);
          }
        }
      }
      for (const dc of [-1, 1]) {
        const capSq = coordsToSquare(col + dc, row + dirRow);
        if (!capSq) continue;
        const occ = board[capSq];
        if (attacksOnly || (occ && occ.color !== piece.color && canCapturePiece(piece, occ))) {
          targets.push(capSq);
        }
      }
      break;
    }
    case 'hazard_mutated': {
      pushLeaper(KNIGHT_OFFSETS);
      pushRay(DIAG_DIRS, 5);
      // Corner Charge: can jump/charge straight into any board corner!
      const corners: Square[] = ['a1', 'h1', 'a8', 'h8'];
      for (const cSq of corners) {
        if (cSq === from) continue;
        const occ = board[cSq];
        if (!occ || (occ.color !== piece.color && canCapturePiece(piece, occ))) {
          targets.push(cSq);
        }
      }
      break;
    }
    case 'rook_limited':
      pushRay(ORTHO_DIRS, eff.maxStepRange);
      break;
    case 'bishop_limited':
      pushRay(DIAG_DIRS, eff.maxStepRange);
      break;
    case 'knight':
      pushLeaper(KNIGHT_OFFSETS);
      break;
    case 'king_step':
      pushRay(ALL_DIRS, 1);
      break;
    case 'queen_plus_knight':
      pushRay(ALL_DIRS, eff.maxStepRange);
      pushLeaper(KNIGHT_OFFSETS);
      break;
    case 'rook_plus_knight':
      pushRay(ORTHO_DIRS, eff.maxStepRange);
      pushLeaper(KNIGHT_OFFSETS);
      break;
    case 'angel_omni':
      pushRay(ALL_DIRS, 8);
      pushRider(KNIGHT_OFFSETS);
      pushLeaper(CAMEL_OFFSETS);
      break;
    case 'orb_chaos':
      pushRay(ALL_DIRS, 8);
      pushRider(KNIGHT_OFFSETS);
      pushLeaper(CAMEL_OFFSETS);
      pushLeaper(ZEBRA_OFFSETS);
      break;
    case 'red_death_omni':
      pushRay(ALL_DIRS, 8);
      pushRider(KNIGHT_OFFSETS);
      pushRider(CAMEL_OFFSETS);
      break;
    case 'three_headed_knight_move': {
      pushRay(ALL_DIRS, 8);
      pushLeaper(KNIGHT_OFFSETS);
      // Jump directly to all 4 board corners
      const corners: Square[] = ['a1', 'h1', 'a8', 'h8'];
      for (const cSq of corners) {
        if (cSq === from) continue;
        const occ = board[cSq];
        if (!occ || (occ.color !== piece.color && canCapturePiece(piece, occ))) {
          targets.push(cSq);
        }
      }
      // Jump-over-1-blocker capture along orthogonal or diagonal rays
      for (const d of ALL_DIRS) {
        let blockers = 0;
        for (let step = 1; step <= 7; step++) {
          const sq = coordsToSquare(col + d.dc * step, row + d.dr * step);
          if (!sq) break;
          const occ = board[sq];
          if (!occ) continue;
          if (blockers === 0) {
            blockers = 1;
          } else {
            if (occ.color !== piece.color && canCapturePiece(piece, occ)) {
              targets.push(sq);
            }
            break;
          }
        }
      }
      break;
    }
    case 'beast_bishop_move':
      pushRay(DIAG_DIRS, 7);
      pushLeaper(KNIGHT_OFFSETS);
      pushRay(ORTHO_DIRS, 1);
      break;
    case 'phoenix_move':
      pushLeaper(KNIGHT_OFFSETS);
      // Flying Bishop: glides diagonally & jumps over any blocking pieces!
      pushPhasingRay(DIAG_DIRS, 7);
      break;
    case 'rider_move': {
      // 7 Jump Patterns (all leap over blockers):
      // 1. Knight (2,1), 2. Camel (3,1), 3. Giraffe (4,2)
      pushLeaper(KNIGHT_OFFSETS);
      pushLeaper(CAMEL_OFFSETS);
      pushLeaper(GIRAFFE_OFFSETS);
      // 4. 2-sq Orthogonal jump, 5. 3-sq Diagonal jump, 6. 4-sq Orthogonal jump
      pushLeaper([
        { dc: 2, dr: 0 }, { dc: -2, dr: 0 }, { dc: 0, dr: 2 }, { dc: 0, dr: -2 },
        { dc: 3, dr: 3 }, { dc: 3, dr: -3 }, { dc: -3, dr: 3 }, { dc: -3, dr: -3 },
        { dc: 4, dr: 0 }, { dc: -4, dr: 0 }, { dc: 0, dr: 4 }, { dc: 0, dr: -4 },
      ]);
      // 7. 1-sq Diagonal (DISABLED whenever The Rider sits in any of the 4 board corners!)
      const isCorner = from === 'a1' || from === 'h1' || from === 'a8' || from === 'h8';
      if (!isCorner) {
        pushLeaper(DIAG_DIRS);
      }
      break;
    }
    case 'scp_049_2_move': {
      const dirRow = piece.color === 'w' ? -1 : 1;
      if (!attacksOnly) {
        for (const d of ALL_DIRS) {
          const sq = coordsToSquare(col + d.dc, row + d.dr);
          if (sq && !board[sq]) targets.push(sq);
        }
      }
      for (const dc of [-1, 1]) {
        const capSq = coordsToSquare(col + dc, row + dirRow);
        if (!capSq) continue;
        const occ = board[capSq];
        if (attacksOnly || (occ && occ.color !== piece.color && canCapturePiece(piece, occ))) {
          targets.push(capSq);
        }
      }
      break;
    }
    case 'hex_king_move':
      pushRay(ALL_DIRS, 1);
      // 2-sq Hex Leap onto empty or capturable squares
      pushLeaper([
        { dc: 2, dr: 0 }, { dc: -2, dr: 0 }, { dc: 0, dr: 2 }, { dc: 0, dr: -2 },
        { dc: 2, dr: 2 }, { dc: 2, dr: -2 }, { dc: -2, dr: 2 }, { dc: -2, dr: -2 },
      ]);
      break;
    case 'hex_pawn_move': {
      const dirRow = piece.color === 'w' ? -1 : 1;
      const startRow = piece.color === 'w' ? 6 : 1;
      if (!attacksOnly) {
        const oneF = coordsToSquare(col, row + dirRow);
        if (oneF && !board[oneF]) {
          targets.push(oneF);
          if (row === startRow) {
            const twoF = coordsToSquare(col, row + dirRow * 2);
            if (twoF && !board[twoF]) targets.push(twoF);
          }
        }
        // Hex Pawn can also glide 1 sq diagonally forward onto empty squares
        for (const dc of [-1, 1]) {
          const diagEmpty = coordsToSquare(col + dc, row + dirRow);
          if (diagEmpty && !board[diagEmpty]) targets.push(diagEmpty);
        }
      }
      for (const dc of [-1, 1]) {
        const capSq = coordsToSquare(col + dc, row + dirRow);
        if (!capSq) continue;
        const occ = board[capSq];
        if (attacksOnly || (occ && occ.color !== piece.color && canCapturePiece(piece, occ))) {
          targets.push(capSq);
        }
      }
      break;
    }
    case 'hex_knight_move':
      pushLeaper(KNIGHT_OFFSETS);
      pushRay(ORTHO_DIRS, 1);
      break;
    case 'hex_rook_move':
      pushRay(ORTHO_DIRS, 6);
      pushRay(DIAG_DIRS, 1);
      break;
    case 'hornet_move':
      pushRay(DIAG_DIRS, eff.maxStepRange);
      pushLeaper(KNIGHT_OFFSETS);
      break;
    case 'radiance_move':
      pushRay(ALL_DIRS, eff.maxStepRange);
      pushLeaper(KNIGHT_OFFSETS);
      break;
    case 'mantis_move':
      pushRay(DIAG_DIRS, eff.maxStepRange);
      pushRay(ORTHO_DIRS, Math.min(4, eff.maxStepRange));
      break;
    case 'zote_move':
      pushRay(ALL_DIRS, 2);
      pushLeaper(KNIGHT_OFFSETS);
      break;
    case 'gandalf_move':
      pushRay(DIAG_DIRS, 7);
      pushRay(ORTHO_DIRS, 2);
      break;
    case 't800_move':
      pushRay(ORTHO_DIRS, 6);
      pushRay(DIAG_DIRS, 1);
      break;
    case 'chrono_move':
      pushRay(DIAG_DIRS, 6);
      pushLeaper(KNIGHT_OFFSETS);
      pushRay(ORTHO_DIRS, 2);
      break;
    case 'geralt_move':
      pushRay(ALL_DIRS, 4);
      pushLeaper(KNIGHT_OFFSETS);
      break;
    case 'bishop_plus_knight':
      pushRay(DIAG_DIRS, eff.maxStepRange);
      pushLeaper(KNIGHT_OFFSETS);
      break;
    case 'lightning_dash_move':
      pushRay(ORTHO_DIRS, eff.maxStepRange);
      pushLeaper(KNIGHT_OFFSETS);
      break;
    case 'alchemy_cross_move':
      pushRay(DIAG_DIRS, eff.maxStepRange);
      pushRay(ORTHO_DIRS, 2);
      break;
    case 'phantom_knight_move':
      pushLeaper(KNIGHT_OFFSETS);
      pushRay(ALL_DIRS, 2);
      break;
    case 'void_cannon_move':
      pushRay(DIAG_DIRS, Math.min(3, eff.maxStepRange));
      for (const d of ORTHO_DIRS) {
        let screened = false;
        for (let step = 1; step <= 7; step++) {
          const sq = coordsToSquare(col + d.dc * step, row + d.dr * step);
          if (!sq) break;
          const occ = board[sq];
          if (!screened) {
            if (!occ) {
              if (!attacksOnly && step <= eff.maxStepRange) targets.push(sq);
            } else {
              screened = true;
            }
          } else {
            if (!occ) {
              if (attacksOnly) targets.push(sq);
              continue;
            }
            if (occ.color !== piece.color && canCapturePiece(piece, occ)) {
              targets.push(sq);
            }
            break;
          }
        }
      }
      break;
    case 'hk_zoteling_move': {
      const dirRow = piece.color === 'w' ? -1 : 1;
      if (!attacksOnly) {
        for (const d of ALL_DIRS) {
          const sq = coordsToSquare(col + d.dc, row + d.dr);
          if (sq && !board[sq]) targets.push(sq);
        }
      }
      for (const dc of [-1, 1]) {
        const capSq = coordsToSquare(col + dc, row + dirRow);
        if (!capSq) continue;
        const occ = board[capSq];
        if (attacksOnly || (occ && occ.color !== piece.color && canCapturePiece(piece, occ))) {
          targets.push(capSq);
        }
      }
      break;
    }
    case 'dragon_soar_move':
      pushRay(DIAG_DIRS, 4);
      pushLeaper(KNIGHT_OFFSETS);
      pushLeaper([
        { dc: 2, dr: 0 },
        { dc: -2, dr: 0 },
        { dc: 0, dr: 2 },
        { dc: 0, dr: -2 },
      ]);
      break;
    case 'imperial_guard_move':
      pushRay(ALL_DIRS, 3);
      pushLeaper(CAMEL_OFFSETS);
      break;
    case 'multiverse_doom_march':
      pushRay(ORTHO_DIRS, 4);
      pushRay(DIAG_DIRS, 2);
      pushLeaper(KNIGHT_OFFSETS);
      break;
    case 'sorcerer_supreme_move':
      pushRay(DIAG_DIRS, eff.maxStepRange);
      pushRay(ORTHO_DIRS, 2);
      pushLeaper(CAMEL_OFFSETS);
      break;
    case 'cosmic_architect_move':
      pushRay(ORTHO_DIRS, eff.maxStepRange);
      pushRay(DIAG_DIRS, 2);
      pushLeaper(CAMEL_OFFSETS);
      pushLeaper(KNIGHT_OFFSETS);
      break;
    case 'multiverse_judge_move':
      pushRay(ALL_DIRS, 4);
      pushLeaper(CAMEL_OFFSETS);
      pushLeaper([
        { dc: 2, dr: 0 },
        { dc: -2, dr: 0 },
        { dc: 0, dr: 2 },
        { dc: 0, dr: -2 },
      ]);
      break;
    case 'quantum_phase_move':
      pushPhasingRay(ALL_DIRS, 3);
      pushLeaper(KNIGHT_OFFSETS);
      break;
    case 'celestial_horizon_move':
      pushRay(DIAG_DIRS, eff.maxStepRange);
      pushRay(ORTHO_DIRS, 3);
      pushLeaper([
        { dc: 3, dr: 2 }, { dc: 3, dr: -2 }, { dc: -3, dr: 2 }, { dc: -3, dr: -2 },
        { dc: 2, dr: 3 }, { dc: 2, dr: -3 }, { dc: -2, dr: 3 }, { dc: -2, dr: -3 },
      ]);
      break;
    case 'omniversal_crown_move':
      pushRay(ORTHO_DIRS, 3);
      pushRay(DIAG_DIRS, 3);
      pushLeaper(KNIGHT_OFFSETS);
      pushLeaper([
        { dc: 3, dr: 1 }, { dc: 3, dr: -1 }, { dc: -3, dr: 1 }, { dc: -3, dr: -1 },
        { dc: 1, dr: 3 }, { dc: 1, dr: -3 }, { dc: -1, dr: 3 }, { dc: -1, dr: -3 },
      ]);
      break;
    case 'elder_rift_move':
      pushRay(ORTHO_DIRS, 2);
      pushRay(DIAG_DIRS, eff.maxStepRange);
      pushLeaper([
        { dc: 3, dr: 2 }, { dc: 3, dr: -2 }, { dc: -3, dr: 2 }, { dc: -3, dr: -2 },
        { dc: 2, dr: 3 }, { dc: 2, dr: -3 }, { dc: -2, dr: 3 }, { dc: -2, dr: -3 },
      ]);
      break;
    case 'dreamer_void_move':
      pushRay(ORTHO_DIRS, eff.maxStepRange);
      pushRay(DIAG_DIRS, 2);
      pushLeaper(KNIGHT_OFFSETS);
      pushLeaper([
        { dc: 2, dr: 2 }, { dc: 2, dr: -2 }, { dc: -2, dr: 2 }, { dc: -2, dr: -2 },
      ]);
      break;
    case 'sovereign_eclipse_move':
      pushRay(ORTHO_DIRS, 4);
      pushRay(DIAG_DIRS, 4);
      pushLeaper(KNIGHT_OFFSETS);
      pushLeaper([
        { dc: 3, dr: 2 }, { dc: 3, dr: -2 }, { dc: -3, dr: 2 }, { dc: -3, dr: -2 },
        { dc: 2, dr: 3 }, { dc: 2, dr: -3 }, { dc: -2, dr: 3 }, { dc: -2, dr: -3 },
      ]);
      break;
    case 'serpent_coil_move':
      pushRay(DIAG_DIRS, eff.maxStepRange);
      pushRay(ORTHO_DIRS, 3);
      pushLeaper([
        { dc: 2, dr: 2 }, { dc: 2, dr: -2 }, { dc: -2, dr: 2 }, { dc: -2, dr: -2 },
        { dc: 2, dr: 0 }, { dc: -2, dr: 0 }, { dc: 0, dr: 2 }, { dc: 0, dr: -2 },
      ]);
      break;
    case 'nexus_horizon_move':
      pushRay(ORTHO_DIRS, eff.maxStepRange);
      pushRay(DIAG_DIRS, 3);
      pushLeaper([
        { dc: 3, dr: 1 }, { dc: 3, dr: -1 }, { dc: -3, dr: 1 }, { dc: -3, dr: -1 },
        { dc: 1, dr: 3 }, { dc: 1, dr: -3 }, { dc: -1, dr: 3 }, { dc: -1, dr: -3 },
      ]);
      break;
    case 'starlight_emperor_move':
      pushRay(ORTHO_DIRS, eff.maxStepRange);
      pushRay(DIAG_DIRS, 3);
      pushLeaper(KNIGHT_OFFSETS);
      pushLeaper([
        { dc: 3, dr: 2 }, { dc: 3, dr: -2 }, { dc: -3, dr: 2 }, { dc: -3, dr: -2 },
        { dc: 2, dr: 3 }, { dc: 2, dr: -3 }, { dc: -2, dr: 3 }, { dc: -2, dr: -3 },
      ]);
      break;
    case 'hydra_fang_move':
      pushRay(ORTHO_DIRS, 4);
      pushRay(DIAG_DIRS, 4);
      pushLeaper([
        { dc: 3, dr: 1 }, { dc: 3, dr: -1 }, { dc: -3, dr: 1 }, { dc: -3, dr: -1 },
        { dc: 1, dr: 3 }, { dc: 1, dr: -3 }, { dc: -1, dr: 3 }, { dc: -1, dr: -3 },
        { dc: 2, dr: 2 }, { dc: 2, dr: -2 }, { dc: -2, dr: 2 }, { dc: -2, dr: -2 },
      ]);
      break;
    case 'quantum_monarch_move':
      pushRay(ORTHO_DIRS, 5);
      pushRay(DIAG_DIRS, 2);
      pushLeaper(KNIGHT_OFFSETS);
      pushLeaper([
        { dc: 2, dr: 0 }, { dc: -2, dr: 0 }, { dc: 0, dr: 2 }, { dc: 0, dr: -2 },
      ]);
      break;
    case 'astral_titan_move':
      pushRay(DIAG_DIRS, eff.maxStepRange);
      pushRay(ORTHO_DIRS, 4);
      pushLeaper([
        { dc: 3, dr: 1 }, { dc: 3, dr: -1 }, { dc: -3, dr: 1 }, { dc: -3, dr: -1 },
        { dc: 1, dr: 3 }, { dc: 1, dr: -3 }, { dc: -1, dr: 3 }, { dc: -1, dr: -3 },
        { dc: 3, dr: 2 }, { dc: 3, dr: -2 }, { dc: -3, dr: 2 }, { dc: -3, dr: -2 },
        { dc: 2, dr: 3 }, { dc: 2, dr: -3 }, { dc: -2, dr: 3 }, { dc: -2, dr: -3 },
      ]);
      break;
    case 'galaxy_breaker_move':
      pushRay(ORTHO_DIRS, eff.maxStepRange);
      pushRay(DIAG_DIRS, 4);
      pushLeaper(KNIGHT_OFFSETS);
      pushLeaper([
        { dc: 3, dr: 2 }, { dc: 3, dr: -2 }, { dc: -3, dr: 2 }, { dc: -3, dr: -2 },
        { dc: 2, dr: 3 }, { dc: 2, dr: -3 }, { dc: -2, dr: 3 }, { dc: -2, dr: -3 },
      ]);
      break;
    case 'eclipse_phantom_move':
      pushRay(DIAG_DIRS, 5);
      pushRay(ORTHO_DIRS, 3);
      pushLeaper(KNIGHT_OFFSETS);
      pushLeaper([
        { dc: 3, dr: 1 }, { dc: 3, dr: -1 }, { dc: -3, dr: 1 }, { dc: -3, dr: -1 },
        { dc: 1, dr: 3 }, { dc: 1, dr: -3 }, { dc: -1, dr: 3 }, { dc: -1, dr: -3 },
      ]);
      break;
    case 'mythic_sovereign_move':
      pushRay(DIAG_DIRS, eff.maxStepRange);
      pushRay(ORTHO_DIRS, 5);
      pushLeaper(KNIGHT_OFFSETS);
      pushLeaper([
        { dc: 2, dr: 2 }, { dc: 2, dr: -2 }, { dc: -2, dr: 2 }, { dc: -2, dr: -2 },
      ]);
      break;
    case 'eternal_apex_move':
      pushRay(ORTHO_DIRS, eff.maxStepRange);
      pushRay(DIAG_DIRS, eff.maxStepRange);
      pushLeaper([
        { dc: 2, dr: 0 }, { dc: -2, dr: 0 }, { dc: 0, dr: 2 }, { dc: 0, dr: -2 },
      ]);
      break;
    case 'imperial_lance_move':
      pushRay(ORTHO_DIRS, 7);
      pushRay(DIAG_DIRS, 5);
      pushLeaper(KNIGHT_OFFSETS);
      pushLeaper([
        { dc: 2, dr: 0 }, { dc: -2, dr: 0 }, { dc: 0, dr: 2 }, { dc: 0, dr: -2 },
      ]);
      break;
    case 'nova_wraith_move':
      pushRay(DIAG_DIRS, 5);
      pushRay(ORTHO_DIRS, 4);
      pushLeaper([
        { dc: 3, dr: 1 }, { dc: 3, dr: -1 }, { dc: -3, dr: 1 }, { dc: -3, dr: -1 },
        { dc: 1, dr: 3 }, { dc: -1, dr: 3 }, { dc: 1, dr: -3 }, { dc: -1, dr: -3 },
        { dc: 3, dr: 2 }, { dc: 3, dr: -2 }, { dc: -3, dr: 2 }, { dc: -3, dr: -2 },
        { dc: 2, dr: 3 }, { dc: -2, dr: 3 }, { dc: 2, dr: -3 }, { dc: -2, dr: -3 },
      ]);
      break;
    case 'pantheon_ruler_move':
      pushRay(DIAG_DIRS, 7);
      pushRay(ORTHO_DIRS, 7);
      pushLeaper([
        { dc: 2, dr: 2 }, { dc: 2, dr: -2 }, { dc: -2, dr: 2 }, { dc: -2, dr: -2 },
      ]);
      break;
    case 'singularity_lord_move':
      pushRay(ORTHO_DIRS, 7);
      pushRay(DIAG_DIRS, 7);
      pushLeaper(KNIGHT_OFFSETS);
      break;
    case 'eternity_lance_move':
      pushRay(ORTHO_DIRS, 7);
      pushRay(DIAG_DIRS, 6);
      pushLeaper([
        ...KNIGHT_OFFSETS,
        { dc: 3, dr: 1 }, { dc: 3, dr: -1 }, { dc: -3, dr: 1 }, { dc: -3, dr: -1 },
        { dc: 1, dr: 3 }, { dc: -1, dr: 3 }, { dc: 1, dr: -3 }, { dc: -1, dr: -3 },
      ]);
      break;
    case 'omega_wraith_move':
      pushRay(DIAG_DIRS, 6);
      pushRay(ORTHO_DIRS, 5);
      pushLeaper([
        { dc: 3, dr: 2 }, { dc: 3, dr: -2 }, { dc: -3, dr: 2 }, { dc: -3, dr: -2 },
        { dc: 2, dr: 3 }, { dc: -2, dr: 3 }, { dc: 2, dr: -3 }, { dc: -2, dr: -3 },
        { dc: 2, dr: 0 }, { dc: -2, dr: 0 }, { dc: 0, dr: 2 }, { dc: 0, dr: -2 },
      ]);
      break;
    case 'horizon_emperor_move':
      pushRay(DIAG_DIRS, 7);
      pushRay(ORTHO_DIRS, 7);
      pushLeaper([
        ...KNIGHT_OFFSETS,
        { dc: 2, dr: 2 }, { dc: 2, dr: -2 }, { dc: -2, dr: 2 }, { dc: -2, dr: -2 },
      ]);
      break;
    case 'ascended_god_move':
      pushRay(ORTHO_DIRS, 7);
      pushRay(DIAG_DIRS, 7);
      pushLeaper([
        ...KNIGHT_OFFSETS,
        { dc: 2, dr: 0 }, { dc: -2, dr: 0 }, { dc: 0, dr: 2 }, { dc: 0, dr: -2 },
      ]);
      break;
    case 'infinity_lance_move':
      pushRay(ORTHO_DIRS, 7);
      pushRay(DIAG_DIRS, 7);
      pushLeaper([
        ...KNIGHT_OFFSETS,
        { dc: 3, dr: 1 }, { dc: 3, dr: -1 }, { dc: -3, dr: 1 }, { dc: -3, dr: -1 },
        { dc: 1, dr: 3 }, { dc: -1, dr: 3 }, { dc: 1, dr: -3 }, { dc: -1, dr: -3 },
      ]);
      break;
    case 'apex_phantom_move':
      pushRay(DIAG_DIRS, 6);
      pushRay(ORTHO_DIRS, 6);
      pushLeaper([
        { dc: 3, dr: 2 }, { dc: 3, dr: -2 }, { dc: -3, dr: 2 }, { dc: -3, dr: -2 },
        { dc: 2, dr: 3 }, { dc: -2, dr: 3 }, { dc: 2, dr: -3 }, { dc: -2, dr: -3 },
        { dc: 2, dr: 2 }, { dc: 2, dr: -2 }, { dc: -2, dr: 2 }, { dc: -2, dr: -2 },
      ]);
      break;
    case 'pantheon_crown_move':
      pushRay(DIAG_DIRS, 7);
      pushRay(ORTHO_DIRS, 7);
      pushLeaper([
        ...KNIGHT_OFFSETS,
        { dc: 2, dr: 0 }, { dc: -2, dr: 0 }, { dc: 0, dr: 2 }, { dc: 0, dr: -2 },
      ]);
      break;
    case 'transcendent_god_move':
      pushRay(ORTHO_DIRS, 7);
      pushRay(DIAG_DIRS, 7);
      pushLeaper([
        ...KNIGHT_OFFSETS,
        { dc: 2, dr: 2 }, { dc: 2, dr: -2 }, { dc: -2, dr: 2 }, { dc: -2, dr: -2 },
        { dc: 2, dr: 0 }, { dc: -2, dr: 0 }, { dc: 0, dr: 2 }, { dc: 0, dr: -2 },
      ]);
      break;
    case 'singularity_lance_move':
      pushRay(ORTHO_DIRS, 7);
      pushRay(DIAG_DIRS, 7);
      pushLeaper([
        ...KNIGHT_OFFSETS,
        { dc: 3, dr: 2 }, { dc: 3, dr: -2 }, { dc: -3, dr: 2 }, { dc: -3, dr: -2 },
        { dc: 2, dr: 3 }, { dc: -2, dr: 3 }, { dc: 2, dr: -3 }, { dc: -2, dr: -3 },
      ]);
      break;
    case 'citadel_wraith_move':
      pushRay(DIAG_DIRS, 6);
      pushRay(ORTHO_DIRS, 6);
      pushLeaper([
        { dc: 3, dr: 1 }, { dc: 3, dr: -1 }, { dc: -3, dr: 1 }, { dc: -3, dr: -1 },
        { dc: 1, dr: 3 }, { dc: -1, dr: 3 }, { dc: 1, dr: -3 }, { dc: -1, dr: -3 },
        { dc: 2, dr: 0 }, { dc: -2, dr: 0 }, { dc: 0, dr: 2 }, { dc: 0, dr: -2 },
      ]);
      break;
    case 'sovereign_crown_move':
      pushRay(DIAG_DIRS, 7);
      pushRay(ORTHO_DIRS, 7);
      pushLeaper([
        ...KNIGHT_OFFSETS,
        { dc: 2, dr: 2 }, { dc: 2, dr: -2 }, { dc: -2, dr: 2 }, { dc: -2, dr: -2 },
      ]);
      break;
    case 'absolute_apex_move':
      pushRay(ORTHO_DIRS, 7);
      pushRay(DIAG_DIRS, 7);
      pushLeaper([
        ...KNIGHT_OFFSETS,
        { dc: 2, dr: 2 }, { dc: 2, dr: -2 }, { dc: -2, dr: 2 }, { dc: -2, dr: -2 },
        { dc: 2, dr: 0 }, { dc: -2, dr: 0 }, { dc: 0, dr: 2 }, { dc: 0, dr: -2 },
        { dc: 3, dr: 2 }, { dc: 3, dr: -2 }, { dc: -3, dr: 2 }, { dc: -3, dr: -2 },
        { dc: 2, dr: 3 }, { dc: -2, dr: 3 }, { dc: 2, dr: -3 }, { dc: -2, dr: -3 },
      ]);
      break;
    case 'omni_eclipse_move':
      pushRay(ORTHO_DIRS, 7);
      pushRay(DIAG_DIRS, 7);
      pushLeaper([
        ...KNIGHT_OFFSETS,
        { dc: 3, dr: 1 }, { dc: 3, dr: -1 }, { dc: -3, dr: 1 }, { dc: -3, dr: -1 },
        { dc: 1, dr: 3 }, { dc: -1, dr: 3 }, { dc: 1, dr: -3 }, { dc: -1, dr: -3 },
      ]);
      break;
    case 'astral_bastion_move':
      pushRay(ORTHO_DIRS, 7);
      pushRay(DIAG_DIRS, 5);
      pushLeaper([
        { dc: 2, dr: 0 }, { dc: -2, dr: 0 }, { dc: 0, dr: 2 }, { dc: 0, dr: -2 },
        { dc: 2, dr: 2 }, { dc: 2, dr: -2 }, { dc: -2, dr: 2 }, { dc: -2, dr: -2 },
      ]);
      break;
    case 'fracture_titan_move':
      pushRay(DIAG_DIRS, 7);
      pushRay(ORTHO_DIRS, 5);
      pushLeaper([
        ...KNIGHT_OFFSETS,
        { dc: 3, dr: 2 }, { dc: 3, dr: -2 }, { dc: -3, dr: 2 }, { dc: -3, dr: -2 },
        { dc: 2, dr: 3 }, { dc: -2, dr: 3 }, { dc: 2, dr: -3 }, { dc: -2, dr: -3 },
      ]);
      break;
    case 'zenith_apex_move':
      pushRay(ORTHO_DIRS, 7);
      pushRay(DIAG_DIRS, 7);
      pushLeaper([
        ...KNIGHT_OFFSETS,
        { dc: 2, dr: 2 }, { dc: 2, dr: -2 }, { dc: -2, dr: 2 }, { dc: -2, dr: -2 },
        { dc: 2, dr: 0 }, { dc: -2, dr: 0 }, { dc: 0, dr: 2 }, { dc: 0, dr: -2 },
        { dc: 3, dr: 1 }, { dc: 3, dr: -1 }, { dc: -3, dr: 1 }, { dc: -3, dr: -1 },
        { dc: 1, dr: 3 }, { dc: -1, dr: 3 }, { dc: 1, dr: -3 }, { dc: -1, dr: -3 },
        { dc: 3, dr: 2 }, { dc: 3, dr: -2 }, { dc: -3, dr: 2 }, { dc: -3, dr: -2 },
        { dc: 2, dr: 3 }, { dc: -2, dr: 3 }, { dc: 2, dr: -3 }, { dc: -2, dr: -3 },
      ]);
      break;
    case 'milat_eclipse_move':
      pushRay(ORTHO_DIRS, 7);
      pushRay(DIAG_DIRS, 7);
      pushLeaper([
        ...KNIGHT_OFFSETS,
        { dc: 3, dr: 1 }, { dc: 3, dr: -1 }, { dc: -3, dr: 1 }, { dc: -3, dr: -1 },
        { dc: 1, dr: 3 }, { dc: -1, dr: 3 }, { dc: 1, dr: -3 }, { dc: -1, dr: -3 },
      ]);
      break;
    case 'milat_bastion_move':
      pushRay(ORTHO_DIRS, 7);
      pushRay(DIAG_DIRS, 6);
      pushLeaper([
        { dc: 2, dr: 0 }, { dc: -2, dr: 0 }, { dc: 0, dr: 2 }, { dc: 0, dr: -2 },
        { dc: 2, dr: 2 }, { dc: 2, dr: -2 }, { dc: -2, dr: 2 }, { dc: -2, dr: -2 },
      ]);
      break;
    case 'milat_chronos_move':
      pushRay(DIAG_DIRS, 7);
      pushRay(ORTHO_DIRS, 6);
      pushLeaper([
        ...KNIGHT_OFFSETS,
        { dc: 3, dr: 2 }, { dc: 3, dr: -2 }, { dc: -3, dr: 2 }, { dc: -3, dr: -2 },
        { dc: 2, dr: 3 }, { dc: -2, dr: 3 }, { dc: 2, dr: -3 }, { dc: -2, dr: -3 },
      ]);
      break;
    case 'milat_transcendent_move':
      pushRay(ORTHO_DIRS, 7);
      pushRay(DIAG_DIRS, 7);
      pushLeaper([
        ...KNIGHT_OFFSETS,
        { dc: 2, dr: 2 }, { dc: 2, dr: -2 }, { dc: -2, dr: 2 }, { dc: -2, dr: -2 },
        { dc: 2, dr: 0 }, { dc: -2, dr: 0 }, { dc: 0, dr: 2 }, { dc: 0, dr: -2 },
        { dc: 3, dr: 1 }, { dc: 3, dr: -1 }, { dc: -3, dr: 1 }, { dc: -3, dr: -1 },
        { dc: 1, dr: 3 }, { dc: -1, dr: 3 }, { dc: 1, dr: -3 }, { dc: -1, dr: -3 },
        { dc: 3, dr: 2 }, { dc: 3, dr: -2 }, { dc: -3, dr: 2 }, { dc: -3, dr: -2 },
        { dc: 2, dr: 3 }, { dc: -2, dr: 3 }, { dc: 2, dr: -3 }, { dc: -2, dr: -3 },
      ]);
      break;
  }

  // Necromancer Soul Devour: merges permanently devoured piece movement patterns & allows devouring own revived allies!
  if (piece.characterId === 'necromancer') {
    const patterns = piece.devouredPatterns ?? [];
    for (const pat of patterns) {
      if (pat === 'p') {
        const dirRow = piece.color === 'w' ? -1 : 1;
        if (!attacksOnly) {
          const f1 = coordsToSquare(col, row + dirRow);
          if (f1 && !board[f1]) targets.push(f1);
        }
        for (const dc of [-1, 1]) {
          const capSq = coordsToSquare(col + dc, row + dirRow);
          if (!capSq) continue;
          const occ = board[capSq];
          if (attacksOnly || (occ && occ.color !== piece.color && canCapturePiece(piece, occ))) {
            targets.push(capSq);
          }
        }
      } else if (pat === 'n') {
        pushLeaper(KNIGHT_OFFSETS);
      } else if (pat === 'b') {
        pushRay(DIAG_DIRS, 7);
      } else if (pat === 'r') {
        pushRay(ORTHO_DIRS, 7);
      } else if (pat === 'q') {
        pushRay(ALL_DIRS, 7);
      }
    }
    if (!attacksOnly) {
      // Allow devouring adjacent/reachable friendly undead allies (revivedByNecro)
      for (const d of ALL_DIRS) {
        for (let step = 1; step <= (eff.maxStepRange || 2); step++) {
          const sq = coordsToSquare(col + d.dc * step, row + d.dr * step);
          if (!sq) break;
          const occ = board[sq];
          if (occ) {
            if (occ.color === piece.color && occ.revivedByNecro) {
              targets.push(sq);
            }
            break;
          }
        }
      }
    }
  }

  // Gotham's Rook Rule 1: starting on move 7, moving straight up cleaves through enemy non-king pieces!
  if (piece.characterId === 'gotham_rook' && moveNumber >= 7 && !attacksOnly) {
    const upDr = piece.color === 'w' ? -1 : 1;
    for (let step = 1; step <= 7; step++) {
      const sq = coordsToSquare(col, row + upDr * step);
      if (!sq) break;
      const occ = board[sq];
      if (!occ) {
        targets.push(sq);
      } else if (occ.color === piece.color || isClassicKing(occ)) {
        if (occ.color !== piece.color && isClassicKing(occ)) {
          targets.push(sq);
        }
        break;
      } else {
        targets.push(sq);
        // Continues upward past enemy non-king pieces!
      }
    }
  }

  return targets;
}

export function isSquareAttackedOnBoard(
  board: BoardPlacementMap,
  targetSq: Square,
  byColor: Color
): boolean {
  for (const sq of ALL_SQUARES) {
    const p = board[sq];
    if (!p || p.color !== byColor) continue;
    const attacks = getPseudoTargetsForPiece(board, sq, p, true);
    if (attacks.includes(targetSq)) return true;
  }
  return false;
}

export function isSideKingInCheck(board: BoardPlacementMap, side: Color): boolean {
  const enemy: Color = side === 'w' ? 'b' : 'w';
  const kingSq = findRoyalKingSquare(board, side);
  if (!kingSq) return false;
  return isSquareAttackedOnBoard(board, kingSq, enemy);
}

function buildSanLabel(piece: BoardPiece, from: Square, to: Square, captured?: BoardPiece, promo?: string): string {
  if (piece.kind === 'chess') {
    if (piece.type === 'k' && from === 'e1' && to === 'g1') return 'O-O';
    if (piece.type === 'k' && from === 'e1' && to === 'c1') return 'O-O-O';
    if (piece.type === 'k' && from === 'e8' && to === 'g8') return 'O-O';
    if (piece.type === 'k' && from === 'e8' && to === 'c8') return 'O-O-O';
    const prefix = piece.type === 'p' ? (captured ? from[0] : '') : piece.type.toUpperCase();
    const capSym = captured ? 'x' : '';
    const promoSym = promo ? `=${promo.toUpperCase()}` : '';
    return `${prefix}${capSym}${to}${promoSym}`;
  }
  const capSym = captured ? 'x' : '';
  return `${capSym}${to}`;
}

export function getLegalMovesForBoard(
  board: BoardPlacementMap,
  turn: Color,
  stunnedSquares: StunnedSquare[],
  square?: Square,
  castlingMask = 'KQkq',
  moveNumber = 1
): BoardMove[] {
  const stunnedSet = new Set(stunnedSquares.map((s) => s.square));
  const enemy: Color = turn === 'w' ? 'b' : 'w';
  const candidateSquares = square ? [square] : ALL_SQUARES;
  const moves: BoardMove[] = [];

  for (const from of candidateSquares) {
    const piece = board[from];
    if (!piece || piece.color !== turn) continue;

    const isClassicKing = piece.kind === 'chess' && piece.type === 'k';
    const isRoyalSlot = isSquareRoyalKing(board, from);
    if (!isRoyalSlot && stunnedSet.has(from)) continue;

    const rawTargets = getPseudoTargetsForPiece(board, from, piece, false, moveNumber);
    // Deduplicate targets
    const seen = new Set<Square>();
    for (const to of rawTargets) {
      if (seen.has(to)) continue;
      seen.add(to);

      const captured = board[to];
      if (captured && !canCapturePiece(piece, captured)) continue;
      // Simulate move to verify own King is safe
      const simBoard = cloneBoard(board);
      delete simBoard[from];

      // Pawn promotion check
      const isPawnPromo =
        piece.kind === 'chess' && piece.type === 'p' && (to[1] === '8' || to[1] === '1');

      if (isPawnPromo) {
        const promoTypes: ('q' | 'r' | 'b' | 'n')[] = ['q', 'r', 'b', 'n'];
        simBoard[to] = { kind: 'chess', color: turn, type: 'q' };
        if (!isSideKingInCheck(simBoard, turn)) {
          for (const pr of promoTypes) {
            moves.push({
              from,
              to,
              color: turn,
              piece,
              captured,
              promotion: pr,
              san: buildSanLabel(piece, from, to, captured, pr),
            });
          }
        }
      } else {
        simBoard[to] = { ...piece };
        if (!isSideKingInCheck(simBoard, turn)) {
          moves.push({
            from,
            to,
            color: turn,
            piece,
            captured,
            san: buildSanLabel(piece, from, to, captured),
          });
        }
      }
    }

    // Castling for classic King
    if (isClassicKing && !isSideKingInCheck(board, turn)) {
      if (turn === 'w' && from === 'e1') {
        if (
          castlingMask.includes('K') &&
          !board.f1 &&
          !board.g1 &&
          board.h1?.kind === 'chess' &&
          board.h1.type === 'r' &&
          board.h1.color === 'w' &&
          !stunnedSet.has('h1') &&
          !isSquareAttackedOnBoard(board, 'f1', enemy) &&
          !isSquareAttackedOnBoard(board, 'g1', enemy)
        ) {
          moves.push({ from: 'e1', to: 'g1', color: 'w', piece, san: 'O-O' });
        }
        if (
          castlingMask.includes('Q') &&
          !board.d1 &&
          !board.c1 &&
          !board.b1 &&
          board.a1?.kind === 'chess' &&
          board.a1.type === 'r' &&
          board.a1.color === 'w' &&
          !stunnedSet.has('a1') &&
          !isSquareAttackedOnBoard(board, 'd1', enemy) &&
          !isSquareAttackedOnBoard(board, 'c1', enemy)
        ) {
          moves.push({ from: 'e1', to: 'c1', color: 'w', piece, san: 'O-O-O' });
        }
      }
      if (turn === 'b' && from === 'e8') {
        if (
          castlingMask.includes('k') &&
          !board.f8 &&
          !board.g8 &&
          board.h8?.kind === 'chess' &&
          board.h8.type === 'r' &&
          board.h8.color === 'b' &&
          !stunnedSet.has('h8') &&
          !isSquareAttackedOnBoard(board, 'f8', enemy) &&
          !isSquareAttackedOnBoard(board, 'g8', enemy)
        ) {
          moves.push({ from: 'e8', to: 'g8', color: 'b', piece, san: 'O-O' });
        }
        if (
          castlingMask.includes('q') &&
          !board.d8 &&
          !board.c8 &&
          !board.b8 &&
          board.a8?.kind === 'chess' &&
          board.a8.type === 'r' &&
          board.a8.color === 'b' &&
          !stunnedSet.has('a8') &&
          !isSquareAttackedOnBoard(board, 'd8', enemy) &&
          !isSquareAttackedOnBoard(board, 'c8', enemy)
        ) {
          moves.push({ from: 'e8', to: 'c8', color: 'b', piece, san: 'O-O-O' });
        }
      }
    }
  }

  return moves;
}

export function getBoardGameStatus(
  board: BoardPlacementMap,
  turn: Color,
  castlingMask = 'KQkq'
): {
  inCheck: boolean;
  isCheckmate: boolean;
  isStalemate: boolean;
  isDraw: boolean;
  isGameOver: boolean;
} {
  const inCheck = isSideKingInCheck(board, turn);
  const legal = getLegalMovesForBoard(board, turn, [], undefined, castlingMask);
  if (legal.length === 0) {
    return {
      inCheck,
      isCheckmate: inCheck,
      isStalemate: !inCheck,
      isDraw: !inCheck,
      isGameOver: true,
    };
  }
  return {
    inCheck,
    isCheckmate: false,
    isStalemate: false,
    isDraw: false,
    isGameOver: false,
  };
}

function updateCastlingMaskAfterMove(mask: string, from: Square, to: Square): string {
  let next = mask;
  if (from === 'e1') next = next.replace('K', '').replace('Q', '');
  if (from === 'e8') next = next.replace('k', '').replace('q', '');
  if (from === 'h1' || to === 'h1') next = next.replace('K', '');
  if (from === 'a1' || to === 'a1') next = next.replace('Q', '');
  if (from === 'h8' || to === 'h8') next = next.replace('k', '');
  if (from === 'a8' || to === 'a8') next = next.replace('q', '');
  return next || '-';
}

function findEmptySpawnSquare(
  board: BoardPlacementMap,
  preferredSquares: Square[]
): Square | null {
  for (const sq of preferredSquares) {
    if (!board[sq]) return sq;
  }
  return null;
}

function applyOrbChainErase(
  board: BoardPlacementMap,
  orbColor: Color,
  enemyColor: Color,
  centerSq: Square,
  directCapture: BoardPiece | undefined,
  capturedList: { square: Square; piece: BoardPiece }[]
): { erasedCount: number; queenErased: boolean; paintedPawns: number; affectedSquares: Square[] } {
  const isClassicKing = (p?: BoardPiece) => isRoyalKingPieceOnBoard(board, p);
  const consumedTypes = new Set<PieceSymbol>();
  const affectedSquares: Square[] = [centerSq];
  let queenErased = false;
  let erasedCount = 0;

  if (directCapture?.kind === 'chess') {
    consumedTypes.add(directCapture.type);
    if (directCapture.type === 'q') queenErased = true;
  }

  // Consume adjacent 3x3 enemy non-king pieces
  for (const sq of get3x3Zone(centerSq)) {
    const t = board[sq];
    if (t && t.color === enemyColor && !isClassicKing(t)) {
      if (t.kind === 'chess') {
        consumedTypes.add(t.type);
        if (t.type === 'q') queenErased = true;
      }
      delete board[sq];
      capturedList.push({ square: sq, piece: t });
      affectedSquares.push(sq);
      erasedCount++;
    }
  }

  // Determine next-stronger enemy piece types to chain-erase across the board
  const eraseTargets = new Set<PieceSymbol>();
  if (consumedTypes.has('p')) eraseTargets.add('n');
  if (consumedTypes.has('n') || consumedTypes.has('b')) eraseTargets.add('r');
  if (consumedTypes.has('r')) eraseTargets.add('q');

  if (eraseTargets.size > 0) {
    for (const sq of ALL_SQUARES) {
      const p = board[sq];
      if (p?.kind === 'chess' && p.color === enemyColor && eraseTargets.has(p.type)) {
        if (p.type === 'q') queenErased = true;
        delete board[sq];
        capturedList.push({ square: sq, piece: p });
        affectedSquares.push(sq);
        erasedCount++;
      }
    }
  }

  // If enemy Queen was erased/consumed: White Paint all surviving enemy pawns & grow Green Moss on enemy King!
  let paintedPawns = 0;
  if (queenErased) {
    for (const sq of ALL_SQUARES) {
      const p = board[sq];
      if (p?.kind === 'chess' && p.color === enemyColor) {
        if (p.type === 'p') {
          board[sq] = { ...p, color: orbColor };
          affectedSquares.push(sq);
          paintedPawns++;
        } else if (p.type === 'k') {
          board[sq] = { ...p, mossy: true };
          affectedSquares.push(sq);
        }
      }
    }
  }

  return { erasedCount, queenErased, paintedPawns, affectedSquares };
}

export function executeNormalMoveOnBoard(
  board: BoardPlacementMap,
  turn: Color,
  from: Square,
  to: Square,
  promotion: 'q' | 'r' | 'b' | 'n' = 'q',
  castlingMask = 'KQkq',
  markers: BoardMarker[] = [],
  moveNumber = 1
): {
  ok: boolean;
  nextBoard: BoardPlacementMap;
  nextTurn: Color;
  nextCastlingMask: string;
  nextMarkers: BoardMarker[];
  capturedPiece?: BoardPiece;
  bonusCapturedPieces: { square: Square; piece: BoardPiece }[];
  defenderCapturedPieces: { square: Square; piece: BoardPiece }[];
  iceFrozenSquares: Square[];
  extraStunnedSquares: StunnedSquare[];
  grantsExtraMoves?: number;
  cooldownPenaltyToAdd?: number;
  san: string;
  actorName: string;
  isCheck: boolean;
  isCheckmate: boolean;
  isStalemate: boolean;
  isDraw: boolean;
  passiveVfx?: {
    vfxType: AbilityDefinition['vfxType'];
    characterId: CharacterId;
    title: string;
    subtitle: string;
    color: string;
    affectedSquares: Square[];
  };
} {
  const legal = getLegalMovesForBoard(board, turn, [], from, castlingMask, moveNumber);
  const chosen = legal.find((m) => m.to === to && (!m.promotion || m.promotion === promotion));
  const movingPiece = board[from];
  if (!chosen || !movingPiece) {
    return {
      ok: false,
      nextBoard: board,
      nextTurn: turn,
      nextCastlingMask: castlingMask,
      nextMarkers: markers,
      bonusCapturedPieces: [],
      defenderCapturedPieces: [],
      iceFrozenSquares: [],
      extraStunnedSquares: [],
      san: '',
      actorName: '',
      isCheck: false,
      isCheckmate: false,
      isStalemate: false,
      isDraw: false,
    };
  }

  const nextBoard = cloneBoard(board);
  let nextMarkers = [...markers];
  const enemyColor: Color = turn === 'w' ? 'b' : 'w';
  const isClassicKing = (p?: BoardPiece) => isRoyalKingPieceOnBoard(nextBoard, p);

  let capturedPiece = nextBoard[to];
  const bonusCapturedPieces: { square: Square; piece: BoardPiece }[] = [];
  const defenderCapturedPieces: { square: Square; piece: BoardPiece }[] = [];
  const iceFrozenSquares: Square[] = [];
  const extraStunnedSquares: StunnedSquare[] = [];
  let grantsExtraMoves = 0;
  let cooldownPenaltyToAdd = 0;
  let passiveVfx:
    | {
        vfxType: AbilityDefinition['vfxType'];
        characterId: CharacterId;
        title: string;
        subtitle: string;
        color: string;
        affectedSquares: Square[];
      }
    | undefined;

  // Three-Headed Knight Defense:
  // - vs Enemy Knight: 3 Heads (3 -> 2 -> 1 -> 0) absorb capture and vaporize attacker!
  // - If killed (0 heads left vs Knight OR captured by non-Knight): all allied Knights (n) are cleared!
  if (capturedPiece?.kind === 'anime' && capturedPiece.characterId === 'three_headed_knight') {
    const isKnightAttacker = movingPiece.kind === 'chess' && movingPiece.type === 'n';
    const heads = capturedPiece.headsRemaining ?? 3;
    if (isKnightAttacker && heads > 0) {
      const nextHeads = heads - 1;
      delete nextBoard[from];
      nextBoard[to] = {
        ...capturedPiece,
        headsRemaining: nextHeads,
      };
      defenderCapturedPieces.push({ square: from, piece: movingPiece });
      const nextCastlingEarly = updateCastlingMaskAfterMove(castlingMask, from, to);
      const earlyStatus = getBoardGameStatus(nextBoard, enemyColor, nextCastlingEarly);
      return {
        ok: true,
        nextBoard,
        nextTurn: enemyColor,
        nextCastlingMask: nextCastlingEarly,
        nextMarkers,
        bonusCapturedPieces,
        defenderCapturedPieces,
        iceFrozenSquares,
        extraStunnedSquares,
        san: `${chosen.san} (Baş Feda)`,
        actorName: getPieceDisplayName(movingPiece),
        isCheck: earlyStatus.inCheck,
        isCheckmate: earlyStatus.isCheckmate,
        isStalemate: earlyStatus.isStalemate,
        isDraw: earlyStatus.isDraw,
        passiveVfx: {
          vfxType: 'cerberus_charge',
          characterId: 'three_headed_knight',
          title: 'ÜÇ BAŞLI SAVUNMA!',
          subtitle: `Rakip At püskürtüldü! Three-Headed Knight ${nextHeads} başla ayakta (${nextHeads}/3)!`,
          color: '#38bdf8',
          affectedSquares: [from, to],
        },
      };
    }

    // Otherwise Three-Headed Knight falls and clears all allied classic Knights!
    const fallenColor = capturedPiece.color;
    const clearedKnights: Square[] = [to];
    for (const sq of ALL_SQUARES) {
      const p = nextBoard[sq];
      if (p?.kind === 'chess' && p.color === fallenColor && p.type === 'n') {
        delete nextBoard[sq];
        defenderCapturedPieces.push({ square: sq, piece: p });
        clearedKnights.push(sq);
      }
    }
    passiveVfx = {
      vfxType: 'cerberus_charge',
      characterId: 'three_headed_knight',
      title: 'ÜÇ BAŞLI AT DÜŞTÜ!',
      subtitle: 'Three-Headed Knight yok edildi — tüm dost Atlar tahtadan silindi!',
      color: '#ef4444',
      affectedSquares: clearedKnights,
    };
  }

  // Fallen Guardian Counter Shield (3x): vaporizes attacker and preserves Guardian!
  if (
    capturedPiece?.kind === 'anime' &&
    capturedPiece.characterId === 'guardian' &&
    (capturedPiece.counterShields ?? 0) > 0 &&
    !isClassicKing(movingPiece)
  ) {
    delete nextBoard[from];
    nextBoard[to] = {
      ...capturedPiece,
      counterShields: (capturedPiece.counterShields ?? 1) - 1,
    };
    defenderCapturedPieces.push({ square: from, piece: movingPiece });
    const nextCastlingEarly = updateCastlingMaskAfterMove(castlingMask, from, to);
    const earlyStatus = getBoardGameStatus(nextBoard, enemyColor, nextCastlingEarly);
    return {
      ok: true,
      nextBoard,
      nextTurn: enemyColor,
      nextCastlingMask: nextCastlingEarly,
      nextMarkers,
      bonusCapturedPieces,
      defenderCapturedPieces,
      iceFrozenSquares,
      extraStunnedSquares,
      san: `${chosen.san} (Kalkan)`,
      actorName: getPieceDisplayName(movingPiece),
      isCheck: earlyStatus.inCheck,
      isCheckmate: earlyStatus.isCheckmate,
      isStalemate: earlyStatus.isStalemate,
      isDraw: earlyStatus.isDraw,
      passiveVfx: {
        vfxType: 'rage_slash',
        characterId: 'guardian',
        title: 'COUNTER SHIELD!',
        subtitle: `Fallen Guardian kalkanı saldıranı buharlaştırdı (${nextBoard[to]!.counterShields} kalkan kaldı)!`,
        color: '#f59e0b',
        affectedSquares: [from, to],
      },
    };
  }

  // Check Doctor Doom's Doombot Decoy passive when Doom would be captured!
  if (
    capturedPiece?.kind === 'anime' &&
    capturedPiece.characterId === 'doctor_doom' &&
    !capturedPiece.doombotUsed
  ) {
    const doomColor = capturedPiece.color;
    const escapeRanks = doomColor === 'w' ? ['1', '2', '3'] : ['8', '7', '6'];
    const escapeCandidates = ALL_SQUARES.filter((s) => escapeRanks.includes(s[1]) && s !== to);
    const safeEscape = findEmptySpawnSquare(nextBoard, escapeCandidates);
    if (safeEscape) {
      nextBoard[safeEscape] = { ...capturedPiece, doombotUsed: true };
      const decoyCandidates = ALL_SQUARES.filter((s) => escapeRanks.includes(s[1]) && s !== safeEscape && s !== to);
      const decoySq = findEmptySpawnSquare(nextBoard, decoyCandidates);
      if (decoySq) {
        nextBoard[decoySq] = { kind: 'chess', color: doomColor, type: 'n' };
      }
      capturedPiece = undefined; // Decoy absorbed the capture!
      passiveVfx = {
        vfxType: 'plasma_beam',
        characterId: 'doctor_doom',
        title: 'DOOMBOT DECOY!',
        subtitle: `Yok edilen bir Doombot’tu! Gerçek Doom ${safeEscape.toUpperCase()} karesine çekildi.`,
        color: '#22c55e',
        affectedSquares: decoySq ? [to, safeEscape, decoySq] : [to, safeEscape],
      };
    }
  }

  // Dark Lord 1x Respawn (with +1 cooldown penalty)
  if (
    capturedPiece?.kind === 'anime' &&
    capturedPiece.characterId === 'dark_lord' &&
    !capturedPiece.respawnUsed
  ) {
    const dlColor = capturedPiece.color;
    const escapeRanks = dlColor === 'w' ? ['1', '2', '3'] : ['8', '7', '6'];
    const escapeSq = findEmptySpawnSquare(
      nextBoard,
      ALL_SQUARES.filter((s) => escapeRanks.includes(s[1]) && s !== to && s !== from)
    );
    if (escapeSq) {
      nextBoard[escapeSq] = {
        ...capturedPiece,
        respawnUsed: true,
        cooldownPenalty: (capturedPiece.cooldownPenalty ?? 0) + 1,
      };
      cooldownPenaltyToAdd = 1;
      capturedPiece = undefined;
      passiveVfx = {
        vfxType: 'vira_spikes',
        characterId: 'dark_lord',
        title: 'DARK LORD YENİDEN DOĞDU!',
        subtitle: `Dark Lord ${escapeSq.toUpperCase()} karesinde yeniden dirildi (+1 tur bekleme cezası)!`,
        color: '#ef4444',
        affectedSquares: [to, escapeSq],
      };
    }
  }

  // Gotham's Rook "THE ROOK!" Sacrifice Trigger on capture (Move 7+)
  if (
    capturedPiece?.kind === 'anime' &&
    capturedPiece.characterId === 'gotham_rook' &&
    moveNumber >= 7 &&
    !capturedPiece.respawnUsed
  ) {
    const rookColor = capturedPiece.color;
    const attackerRooks = ALL_SQUARES.filter((sq) => {
      const p = nextBoard[sq];
      return p?.kind === 'chess' && p.color === turn && p.type === 'r';
    });
    const affected: Square[] = [to];
    let triggerDesc = '';
    if (attackerRooks.length >= 2) {
      for (const rSq of attackerRooks) {
        const rp = nextBoard[rSq];
        if (rp) {
          delete nextBoard[rSq];
          defenderCapturedPieces.push({ square: rSq, piece: rp });
          affected.push(rSq);
        }
      }
      triggerDesc = '2 Kale silindi!';
    } else if (attackerRooks.length === 1) {
      const enemyQueenSq = ALL_SQUARES.find((sq) => {
        const p = nextBoard[sq];
        return p?.kind === 'chess' && p.color === turn && p.type === 'q';
      });
      if (enemyQueenSq) {
        extraStunnedSquares.push({ square: enemyQueenSq, turnsRemaining: 4, reason: 'the_rook_freeze' });
        affected.push(enemyQueenSq);
      }
      triggerDesc = 'Rakip Vezir 4 tur donduruldu!';
    } else {
      for (const sq of get3x3Zone(to)) {
        const p = nextBoard[sq];
        if (p && p.color === turn && !isClassicKing(p)) {
          delete nextBoard[sq];
          defenderCapturedPieces.push({ square: sq, piece: p });
          affected.push(sq);
        }
      }
      triggerDesc = '3×3 alan parçalandı!';
    }
    const homeSq: Square = rookColor === 'w' ? 'd2' : 'd7';
    const respawnSq = !nextBoard[homeSq]
      ? homeSq
      : findEmptySpawnSquare(
          nextBoard,
          ALL_SQUARES.filter((s) => (rookColor === 'w' ? ['2', '1', '3'] : ['7', '8', '6']).includes(s[1]) && s !== to)
        );
    if (respawnSq) {
      nextBoard[respawnSq] = { ...capturedPiece, respawnUsed: true, awakened: true };
      affected.push(respawnSq);
      capturedPiece = undefined;
    }
    passiveVfx = {
      vfxType: 'the_rook',
      characterId: 'gotham_rook',
      title: 'THE ROOK!!',
      subtitle: `Levy Rozman tahtaya indi: ${triggerDesc} Gotham Kalesi ${respawnSq?.toUpperCase() || ''} karesine döndü!`,
      color: '#ef4444',
      affectedSquares: affected,
    };
  }

  // Phoenix Rebirth Passive (1st Death): 3x3 fiery explosion wipes nearby enemies & respawns Phoenix at starting square!
  let phoenixReborn = false;
  if (
    capturedPiece?.kind === 'anime' &&
    capturedPiece.characterId === 'phoenix' &&
    !capturedPiece.rebirthUsed
  ) {
    const pColor = capturedPiece.color;
    const blastSquares: Square[] = [];
    for (const zSq of get3x3Zone(to)) {
      const target = nextBoard[zSq];
      if (target && target.color === turn && !isClassicKing(target)) {
        delete nextBoard[zSq];
        defenderCapturedPieces.push({ square: zSq, piece: target });
        blastSquares.push(zSq);
      }
    }
    if (!isClassicKing(movingPiece)) {
      defenderCapturedPieces.push({ square: from, piece: movingPiece });
      phoenixReborn = true;
    }
    const homeSq: Square = pColor === 'w' ? 'e2' : 'e7';
    const respawnSq =
      !nextBoard[homeSq] && homeSq !== to
        ? homeSq
        : findEmptySpawnSquare(
            nextBoard,
            ALL_SQUARES.filter((s) => (pColor === 'w' ? ['2', '1', '3'] : ['7', '8', '6']).includes(s[1]) && s !== to)
          );
    if (respawnSq) {
      nextBoard[respawnSq] = { ...capturedPiece, rebirthUsed: true };
      blastSquares.push(respawnSq);
      capturedPiece = undefined;
    }
    passiveVfx = {
      vfxType: 'phoenix_fire',
      characterId: 'phoenix',
      title: 'ANKA KÜLLERİNDEN DOĞDU (REBIRTH)!',
      subtitle: `3×3 alev patlaması ${blastSquares.length - 1} düşmanı küle çevirdi ve Phoenix ${respawnSq?.toUpperCase() || ''} karesinde doğdu!`,
      color: '#f97316',
      affectedSquares: blastSquares,
    };
  }

  // Necromancer Phylactery Revival (2 Lives): 1st capture respawns beside own King with 1-sq range & +2 cooldown penalty!
  if (
    capturedPiece?.kind === 'anime' &&
    capturedPiece.characterId === 'necromancer' &&
    !capturedPiece.phylacteryUsed
  ) {
    const nColor = capturedPiece.color;
    const allyKingSq = findRoyalKingSquare(nextBoard, nColor);
    const adjKing = allyKingSq
      ? get3x3Zone(allyKingSq).filter((sq) => sq !== allyKingSq && sq !== to && !nextBoard[sq])
      : [];
    const escapeSq =
      adjKing[0] ??
      findEmptySpawnSquare(
        nextBoard,
        ALL_SQUARES.filter((s) => (nColor === 'w' ? ['1', '2', '3'] : ['8', '7', '6']).includes(s[1]) && s !== to)
      );
    if (escapeSq) {
      nextBoard[escapeSq] = {
        ...capturedPiece,
        phylacteryUsed: true,
        cooldownPenalty: (capturedPiece.cooldownPenalty ?? 0) + 2,
      };
      cooldownPenaltyToAdd = Math.max(cooldownPenaltyToAdd, 2);
      capturedPiece = undefined;
      passiveVfx = {
        vfxType: 'necro_ritual',
        characterId: 'necromancer',
        title: 'PHYLACTERY REVİVAL!',
        subtitle: `Necromancer Şahının yanından (${escapeSq.toUpperCase()}) 2. hayatına dirildi (+2 tur bekleme)!`,
        color: '#22c55e',
        affectedSquares: [to, escapeSq],
      };
    }
  }

  // Rick Hologram EMP Trap on Capture: stuns non-king attacker for 1 turn!
  if (capturedPiece?.kind === 'anime' && capturedPiece.characterId === 'rick_hologram' && !isClassicKing(movingPiece)) {
    extraStunnedSquares.push({ square: to, turnsRemaining: 1, reason: 'chaos_hex' });
    passiveVfx = {
      vfxType: 'hologram_clone',
      characterId: 'rick_hologram',
      title: 'HOLOGRAM PARÇALANDI!',
      subtitle: `${to.toUpperCase()} karesindeki Rick Prime hologramı EMP şoku yaydı: saldıran taş 1 tur kilitlendi!`,
      color: '#22d3ee',
      affectedSquares: [to],
    };
  }

  // Zote, Terminator, Wave 6-10 Immortals 1x Survival beside allied King
  if (
    capturedPiece?.kind === 'anime' &&
    SURVIVAL_CHARACTER_IDS.has(capturedPiece.characterId) &&
    !capturedPiece.respawnUsed
  ) {
    const rColor = capturedPiece.color;
    const allyKingSq = findRoyalKingSquare(nextBoard, rColor);
    const adjKing = allyKingSq
      ? get3x3Zone(allyKingSq).filter((sq) => sq !== allyKingSq && sq !== to && !nextBoard[sq])
      : [];
    const escapeSq =
      adjKing[0] ??
      findEmptySpawnSquare(
        nextBoard,
        ALL_SQUARES.filter((s) => (rColor === 'w' ? ['1', '2', '3'] : ['8', '7', '6']).includes(s[1]) && s !== to)
      );
    if (escapeSq) {
      const cid = capturedPiece.characterId;
      nextBoard[escapeSq] = { ...capturedPiece, respawnUsed: true };
      capturedPiece = undefined;
      passiveVfx = {
        vfxType:
          cid === 'hk_zote' || cid === 'hk_grey_prince'
            ? 'soul_void'
            : cid === 'jack_sparrow' || cid === 'spongebob'
            ? 'teleport'
            : cid === 'guts' || cid === 'jason_voorhees' || cid === 'kaneki_ken' || cid === 'gael_ds3'
            ? 'crimson_portal'
            : cid === 'bowser' || cid === 'asura_wrath' || cid === 'alduin_skyrim'
            ? 'dragon_breath'
            : cid === 'rick_prime'
            ? 'hologram_clone'
            : cid === 'omega_sentinel' || cid === 'hk_white_defender' || cid === 'black_panther'
            ? 'shield_dome'
            : cid === 'escanor_sds' || cid === 'dumbledore_hp' || cid === 'sun_wukong'
            ? 'celestial_meteor'
            : cid === 'cell_perfect' || cid === 'flowey_omega'
            ? 'cyber_glitch_hack'
            : cid === 'alucard_hellsing' || cid === 'meliodas_sds' || cid === 'obsidian_dreadlord' || cid === 'muzan_kibutsuji'
            ? 'shadow_domain_slash'
            : cid === 'springtrap_fnaf' || cid === 'sephiroth_safer' || cid === 'darkseid_dc' || cid === 'nexus_overlord'
            ? 'cosmic_eclipse'
            : cid === 'denji_chainsaw' || cid === 'eclipse_behemoth' || cid === 'malenia_goddess'
            ? 'infernal_chains'
            : cid === 'naruto_baryon' || cid === 'nezuko_kamado' || cid === 'crimson_valkyrie'
            ? 'sun_breathing'
            : cid === 'chronos_monarch'
            ? 'chronos_shatter'
            : cid === 'giorno_ger'
            ? 'golden_requiem'
            : cid === 'toji_fushiguro'
            ? 'anime_speedlines'
            : cid === 'arthas_lich'
            ? 'frost_blizzard'
            : cid === 'voldemort_hp'
            ? 'venom_blast'
            : cid === 'ulquiorra_cifer' || cid === 'kenjaku_jjk' || cid === 'ainz_ooal_gown' || cid === 'abyss_sovereign'
            ? 'dimensional_rift'
            : cid === 'yoriichi_tsugikuni' || cid === 'kokushibo_kny' || cid === 'mahoraga_jjk'
            ? 'divine_judgement_slash'
            : cid === 'hakari_kinji' || cid === 'simon_gurren' || cid === 'asriel_dreemurr'
            ? 'astral_nova'
            : cid === 'nameless_king_ds3' || cid === 'midir_ds3' || cid === 'doom_supreme' || cid === 'thor_rune_king' || cid === 'bayle_dread'
            ? 'eldritch_storm'
            : cid === 'god_emperor_doom' || cid === 'beyonder_secret' || cid === 'luffy_gear5' || cid === 'radahn_consort'
            ? 'battleworld_decree'
            : cid === 'galactus_devourer' || cid === 'knull_symbiote' || cid === 'roaring_titan' || cid === 'davoth_dark_lord'
            ? 'chaos_reality_crush'
            : cid === 'infamous_iron_man' || cid === 'gojo_shinjuku'
            ? 'doom_mystic_sigil'
            : 'scarlet_flame',
        characterId: cid,
        title:
          cid === 'hk_zote'
            ? 'İLKE 57: ASLA ÖLME!'
            : cid === 'jack_sparrow'
            ? 'AMA BENİ DUYMUŞSUNUZ!'
            : cid === 'wolverine'
            ? 'İYİLEŞME FAKTÖRÜ!'
            : cid === 'sekiro'
            ? 'EJDERHA KANI DİRİLİŞİ!'
            : cid === 'spongebob'
            ? 'SÜNGER ESNEKLİĞİ!'
            : cid === 'obsidian_golem'
            ? 'VOLKANİK DİRENİŞ!'
            : cid === 'guts'
            ? 'BERSERKER ZIRHI UYANDI!'
            : cid === 'bowser'
            ? 'KOOPA KABUK DİRİLİŞİ!'
            : cid === 'jason_voorhees'
            ? 'CRYSTAL LAKE ÖLÜMSÜZLÜĞÜ!'
            : cid === 'rick_prime'
            ? 'HOLOGRAMA VURDUN!'
            : cid === 'kaneki_ken'
            ? 'KAKUJA DİRİLİŞİ!'
            : cid === 'omega_sentinel'
            ? 'KOZMİK YENİLENME!'
            : cid === 'asura_wrath'
            ? 'GAZAP ÖLÜMSÜZLÜĞÜ!'
            : cid === 'hk_grey_prince'
            ? 'RÜYA ŞÖVALYESİ DÜŞMEZ!'
            : cid === 'escanor_sds'
            ? 'GÜNEŞ BATMADI!'
            : cid === 'cell_perfect'
            ? 'ÇEKİRDEK YENİLENMESİ!'
            : cid === 'alucard_hellsing'
            ? 'ÖLÜMSÜZ DRACULA!'
            : cid === 'springtrap_fnaf'
            ? 'I ALWAYS COME BACK!'
            : cid === 'denji_chainsaw'
            ? 'POCHİTA KALBİ ATIYOR!'
            : cid === 'naruto_baryon'
            ? 'BARYON ÇEKİRDEĞİ DİRİLİŞİ!'
            : cid === 'chronos_monarch'
            ? 'ZAMAN GERİ SARILDI!'
            : cid === 'eclipse_behemoth'
            ? 'TUTULMA ZIRHI KIRILMADI!'
            : cid === 'toji_fushiguro'
            ? 'GÖKSEL KISIT REFLEKSİ!'
            : cid === 'giorno_ger'
            ? 'SIFIRA DÖNÜŞ: ÖLÜM İPTAL!'
            : cid === 'meliodas_sds'
            ? 'İBLİS KRAL LANETİ!'
            : cid === 'gael_ds3'
            ? 'KARANLIK RUH YENİDEN UYANDI!'
            : cid === 'arthas_lich'
            ? 'DONMUŞ TAHT ÖLÜMSÜZLÜĞÜ!'
            : cid === 'voldemort_hp'
            ? 'HORTKULUK PARÇASI AKTİF!'
            : cid === 'obsidian_dreadlord'
            ? 'OBSİDYEN KALP DİRİLİŞİ!'
            : cid === 'nezuko_kamado'
            ? 'ŞEYTAN KANI YENİLENMESİ!'
            : cid === 'muzan_kibutsuji'
            ? 'BEŞ BEYİN ÖLÜMSÜZLÜĞÜ!'
            : cid === 'hk_white_defender'
            ? 'ONURLU ŞÖVALYE YENİLENMESİ!'
            : cid === 'malenia_goddess'
            ? 'KIZIL ÇÜRÜME TANRIÇASI!'
            : cid === 'sephiroth_safer'
            ? 'SÜPERNOVA YENİDEN DOĞUŞU!'
            : cid === 'flowey_omega'
            ? 'SAVE FILE GERİ YÜKLENDİ!'
            : cid === 'alduin_skyrim'
            ? 'EJDERHA RUHU ÖLMEZ!'
            : cid === 'black_panther'
            ? 'VİBRANYUM KİNETİK YÜKLEME!'
            : cid === 'darkseid_dc'
            ? 'APOKOLİPS ÖLÜMSÜZLÜĞÜ!'
            : cid === 'dumbledore_hp'
            ? 'FAWKES ANKA KÜLÜNDEN DOĞDU!'
            : cid === 'sun_wukong'
            ? 'YEDİ KAT ÖLÜMSÜZLÜK!'
            : cid === 'crimson_valkyrie'
            ? 'KIZIL TÜY DİRİLİŞİ!'
            : cid === 'nexus_overlord'
            ? 'NEXUS GERÇEKLİK YEDEĞİ!'
            : cid === 'yamamoto_genryusai'
            ? 'ZANKA NO TACHI: KÜL DİRİLİŞİ!'
            : cid === 'hashirama_senju'
            ? 'SENJU HÜCRESİ YENİLENMESİ!'
            : cid === 'obito_ten_tails'
            ? 'KAMUİ BOYUT SIYRIŞI!'
            : cid === 'goku_ui'
            ? 'OTONOM ULTRA İÇGÜDÜ KAÇIŞI!'
            : cid === 'sekiro_isshin'
            ? 'KILIÇ AZİZİ ÖLÜMSÜZLÜĞÜ!'
            : cid === 'undyne_ut'
            ? 'AZMİN GERÇEK KAHRAMANI!'
            : cid === 'superman_dc'
            ? 'SARI GÜNEŞ YENİLENMESİ!'
            : cid === 'ghost_rider'
            ? 'ZARATHOS CEHENNEM ATEŞİ!'
            : cid === 'kronos_titan'
            ? 'TİTAN ZAMAN SIÇRAMASI!'
            : cid === 'eternal_architect'
            ? 'MİMAR DİZGE RESTORASYONU!'
            : cid === 'wesker_re'
            ? 'UROBOROS HÜCRE DİRİLİŞİ!'
            : cid === 'nemesis_re'
            ? 'PARAZİT MUTASYON AYAĞA KALKIŞI!'
            : cid === 'ulquiorra_cifer'
            ? 'SEGUNDA ETAPA: HIZLI YENİLENME!'
            : cid === 'yoriichi_tsugikuni'
            ? 'GÜNEŞ NEFESİ ÖLÜMSÜZLÜĞÜ!'
            : cid === 'kokushibo_kny'
            ? 'AY İBLİSİ REJENERASYONU!'
            : cid === 'kenjaku_jjk'
            ? 'BEYİN PARAZİTİ KAÇIŞI!'
            : cid === 'hakari_kinji'
            ? 'JACKPOT! ÖLÜMSÜZLÜK DÖNGÜSÜ!'
            : cid === 'mahoraga_jjk'
            ? 'ÇARK DÖNDÜ: UYUM SAĞLANDI!'
            : cid === 'ainz_ooal_gown'
            ? 'NAZARİCK ÖLÜM MUHAFAZASI!'
            : cid === 'simon_gurren'
            ? 'SPİRAL İRADE KIRILMAZ!'
            : cid === 'asriel_dreemurr'
            ? 'SONSUZ RUHLAR DİRİLİŞİ!'
            : cid === 'nameless_king_ds3'
            ? 'FIRTINA KRALI YENİDEN YÜKSELDİ!'
            : cid === 'midir_ds3'
            ? 'KARANLIK YUTAN PULLARI DAYANDI!'
            : cid === 'abyss_sovereign'
            ? 'ABİS HÜKÜMDARI TEKİLLİK DİRİLİŞİ!'
            : cid === 'god_emperor_doom'
            ? 'BATTLEWORLD HÜKMÜ SÜRÜYOR!'
            : cid === 'doom_supreme'
            ? 'BAŞBÜYÜCÜ DOOM GERİ DÖNDÜ!'
            : cid === 'galactus_devourer'
            ? 'GALACTUS YENİDEN UYANDI!'
            : cid === 'beyonder_secret'
            ? 'BEYONDER GERÇEKLİĞİ YENİLEDİ!'
            : cid === 'knull_symbiote'
            ? 'KARANLIK KRAL ASLA ÖLMEZ!'
            : cid === 'luffy_gear5'
            ? 'ÖZGÜRLÜK DAVULLARI ÇALIYOR!'
            : cid === 'gojo_shinjuku'
            ? 'EN GÜÇLÜ AYAKTA!'
            : cid === 'thor_rune_king'
            ? 'RÜNLERİN KRALI YÜKSELDİ!'
            : cid === 'davoth_dark_lord'
            ? 'IMMORA’NIN YARATICISI DİRİLDİ!'
            : "I'LL BE BACK!",
        subtitle:
          cid === 'hk_zote'
            ? `Zote ${escapeSq.toUpperCase()} karesine yuvarlanıp Şahın yanında hayatta kaldı!`
            : cid === 'jack_sparrow'
            ? `Jack Sparrow ${escapeSq.toUpperCase()} karesine kıvrakça kaçtı!`
            : cid === 'wolverine'
            ? `Wolverine Adamantium yenilenmesiyle ${escapeSq.toUpperCase()} karesinde ayağa kalktı!`
            : cid === 'sekiro'
            ? `Sekiro Ejderha Kanı ile ${escapeSq.toUpperCase()} karesinde yeniden dirildi!`
            : cid === 'spongebob'
            ? `SüngerBob darbeden sekip ${escapeSq.toUpperCase()} karesinde neşeyle zıpladı!`
            : cid === 'obsidian_golem'
            ? `Obsidyen Golem magmadan dövülen zırhıyla ${escapeSq.toUpperCase()} karesinde doğruldu!`
            : cid === 'guts'
            ? `Guts Berserker Zırhı ile ${escapeSq.toUpperCase()} karesinde yeniden ayağa kalktı!`
            : cid === 'bowser'
            ? `Bowser zırhlı kabuğuyla ${escapeSq.toUpperCase()} karesinde hayatta kaldı!`
            : cid === 'jason_voorhees'
            ? `Jason Voorhees ${escapeSq.toUpperCase()} karesinde yeniden yükseldi!`
            : cid === 'rick_prime'
            ? `Rick Prime sadece bir hologramdı! Gerçek Rick ${escapeSq.toUpperCase()} karesinden gülümsüyor!`
            : cid === 'kaneki_ken'
            ? `Ken Kaneki Kagune yenilenmesiyle ${escapeSq.toUpperCase()} karesinde yeniden dirildi!`
            : cid === 'omega_sentinel'
            ? `Omega Sentinel Zero boyutsal yedekten ${escapeSq.toUpperCase()} karesine indi!`
            : cid === 'asura_wrath'
            ? `Asura öfkesinden doğup ${escapeSq.toUpperCase()} karesinde yeniden ayağa kalktı!`
            : cid === 'hk_grey_prince'
            ? `Grey Prince Zote ${escapeSq.toUpperCase()} karesine yuvarlanıp doğruldu!`
            : cid === 'escanor_sds'
            ? `Escanor öğle ateşiyle ${escapeSq.toUpperCase()} karesinde yeniden parladı!`
            : cid === 'cell_perfect'
            ? `Perfect Cell tek hücreden ${escapeSq.toUpperCase()} karesinde yenilendi!`
            : cid === 'alucard_hellsing'
            ? `Alucard bir ruh feda edip ${escapeSq.toUpperCase()} karesinde dirildi!`
            : cid === 'springtrap_fnaf'
            ? `Springtrap enkazdan çıkıp ${escapeSq.toUpperCase()} karesine geri döndü!`
            : cid === 'denji_chainsaw'
            ? `Denji kan içip ${escapeSq.toUpperCase()} karesinde testeresini yeniden çalıştırdı!`
            : cid === 'naruto_baryon'
            ? `Naruto Kurama çakrasıyla ${escapeSq.toUpperCase()} karesinde yeniden ayağa kalktı!`
            : cid === 'chronos_monarch'
            ? `Chronos Monarch zamanı geri alıp ${escapeSq.toUpperCase()} karesine çekildi!`
            : cid === 'eclipse_behemoth'
            ? `Eclipse Behemoth gölge kalkanıyla ${escapeSq.toUpperCase()} karesinde doğruldu!`
            : cid === 'toji_fushiguro'
            ? `Toji insanüstü refleksle saldırıdan sıyrılıp ${escapeSq.toUpperCase()} karesine sıçradı!`
            : cid === 'giorno_ger'
            ? `Giorno GER bu saldırıyı sıfıra döndürüp ${escapeSq.toUpperCase()} karesinde belirdi!`
            : cid === 'meliodas_sds'
            ? `Meliodas İblis Kral lanetiyle ${escapeSq.toUpperCase()} karesinde yeniden doğdu!`
            : cid === 'gael_ds3'
            ? `Slave Knight Gael karanlık ateşle ${escapeSq.toUpperCase()} karesinde doğruldu!`
            : cid === 'arthas_lich'
            ? `Lich King Arthas buz küllerinden ${escapeSq.toUpperCase()} karesinde uyandı!`
            : cid === 'voldemort_hp'
            ? `Lord Voldemort gizli Hortkuluk sayesinde ${escapeSq.toUpperCase()} karesinde yeniden cisimlendi!`
            : cid === 'obsidian_dreadlord'
            ? `Obsidian Dreadlord lav zırhıyla ${escapeSq.toUpperCase()} karesinde dirildi!`
            : cid === 'nezuko_kamado'
            ? `Nezuko pembe kan yenilenmesiyle ${escapeSq.toUpperCase()} karesinde ayağa kalktı!`
            : cid === 'muzan_kibutsuji'
            ? `Muzan hücrelerini bölüp ${escapeSq.toUpperCase()} karesinde yeniden şekillendi!`
            : cid === 'hk_white_defender'
            ? `White Defender asil zırhıyla ${escapeSq.toUpperCase()} karesinde doğruldu!`
            : cid === 'malenia_goddess'
            ? `Malenia Kızıl Çürüme çiçekleriyle ${escapeSq.toUpperCase()} karesinde yeniden açtı!`
            : cid === 'sephiroth_safer'
            ? `Safer-Sephiroth melek kanatlarıyla ${escapeSq.toUpperCase()} karesine süzüldü!`
            : cid === 'flowey_omega'
            ? `Omega Flowey eski kaydı yükleyip ${escapeSq.toUpperCase()} karesine geri sıçradı!`
            : cid === 'alduin_skyrim'
            ? `Alduin ejderha ruhuyla ${escapeSq.toUpperCase()} karesinde göklere yükseldi!`
            : cid === 'black_panther'
            ? `Black Panther Vibranyum darbesini emip ${escapeSq.toUpperCase()} karesine sıçradı!`
            : cid === 'darkseid_dc'
            ? `Darkseid Omega avatarıyla ${escapeSq.toUpperCase()} karesinde yeniden belirdi!`
            : cid === 'dumbledore_hp'
            ? `Dumbledore Fawkes’un küllerinden ${escapeSq.toUpperCase()} karesinde doğruldu!`
            : cid === 'sun_wukong'
            ? `Sun Wukong ölümsüzlük şeftalisiyle ${escapeSq.toUpperCase()} karesine sıçradı!`
            : cid === 'crimson_valkyrie'
            ? `Crimson Valkyrie alev kanatlarıyla ${escapeSq.toUpperCase()} karesine süzüldü!`
            : cid === 'nexus_overlord'
            ? `Nexus Overlord alternatif zaman çizgisinden ${escapeSq.toUpperCase()} karesine indi!`
            : cid === 'yamamoto_genryusai'
            ? `Başkomutan Yamamoto Güneş küllerinden ${escapeSq.toUpperCase()} karesine indi!`
            : cid === 'hashirama_senju'
            ? `Hashirama Senju bilge çakrasıyla ${escapeSq.toUpperCase()} karesinde iyileşti!`
            : cid === 'obito_ten_tails'
            ? `Obito Kamui ile darbeden sıyrılıp ${escapeSq.toUpperCase()} karesinde belirdi!`
            : cid === 'goku_ui'
            ? `UI Goku otonom içgüdüyle sıyrılıp ${escapeSq.toUpperCase()} karesine çekildi!`
            : cid === 'sekiro_isshin'
            ? `Sword Saint Isshin Mortal Blade ölümsüzlüğüyle ${escapeSq.toUpperCase()} karesinde doğruldu!`
            : cid === 'undyne_ut'
            ? `Undyne the Undying gerçek azmiyle ${escapeSq.toUpperCase()} karesinde ayağa kalktı!`
            : cid === 'superman_dc'
            ? `Superman sarı güneş ışınlarıyla ${escapeSq.toUpperCase()} karesinde yenilendi!`
            : cid === 'ghost_rider'
            ? `Ghost Rider cehennem ateşiyle ${escapeSq.toUpperCase()} karesinde yeniden yükseldi!`
            : cid === 'kronos_titan'
            ? `Kronos zaman çizgisini büküp ${escapeSq.toUpperCase()} karesine sıçradı!`
            : cid === 'eternal_architect'
            ? `Eternal Architect kuralı sıfırlayıp ${escapeSq.toUpperCase()} karesinde belirdi!`
            : cid === 'wesker_re'
            ? `Albert Wesker Uroboros rejenerasyonuyla ${escapeSq.toUpperCase()} karesinde doğruldu!`
            : cid === 'nemesis_re'
            ? `Nemesis mutasyon zırhıyla ${escapeSq.toUpperCase()} karesinde yeniden ayağa kalktı!`
            : cid === 'ulquiorra_cifer'
            ? `Ulquiorra Murcielago yenilenmesiyle ${escapeSq.toUpperCase()} karesinde yeniden doğdu!`
            : cid === 'yoriichi_tsugikuni'
            ? `Yoriichi şeffaf dünyayla darbeyi savuşturup ${escapeSq.toUpperCase()} karesine geçti!`
            : cid === 'kokushibo_kny'
            ? `Kokushibo iblis kanıyla ${escapeSq.toUpperCase()} karesinde yeniden şekillendi!`
            : cid === 'kenjaku_jjk'
            ? `Kenjaku yedek bedenine geçerek ${escapeSq.toUpperCase()} karesinde belirdi!`
            : cid === 'hakari_kinji'
            ? `Hakari 4 dakika 11 saniye Jackpot ile ${escapeSq.toUpperCase()} karesinde iyileşti!`
            : cid === 'mahoraga_jjk'
            ? `Mahoraga çarkını çevirip darbeye uyum sağlayarak ${escapeSq.toUpperCase()} karesine indi!`
            : cid === 'ainz_ooal_gown'
            ? `Ainz Ooal Gown diriliş yüzüğüyle ${escapeSq.toUpperCase()} karesinde doğruldu!`
            : cid === 'simon_gurren'
            ? `Simon Spiral enerjiyle imkansızı yarıp ${escapeSq.toUpperCase()} karesine çıktı!`
            : cid === 'asriel_dreemurr'
            ? `Asriel Dreemurr umut ve rüyalarla ${escapeSq.toUpperCase()} karesinde yeniden parladı!`
            : cid === 'nameless_king_ds3'
            ? `Nameless King yıldırım fırtınasından ${escapeSq.toUpperCase()} karesine indi!`
            : cid === 'midir_ds3'
            ? `Darkeater Midir abis alevleriyle ${escapeSq.toUpperCase()} karesinde doğruldu!`
            : cid === 'abyss_sovereign'
            ? `Abyss Sovereign hiçlik tekilliğinden ${escapeSq.toUpperCase()} karesinde yeniden doğdu!`
            : cid === 'god_emperor_doom'
            ? `God Emperor Doom Battleworld iradesiyle ${escapeSq.toUpperCase()} karesinde doğruldu!`
            : cid === 'doom_supreme'
            ? `Doom Supreme büyü portalından ${escapeSq.toUpperCase()} karesine sıçradı!`
            : cid === 'infamous_iron_man'
            ? `Infamous Iron Man ark-büyü zırhıyla ${escapeSq.toUpperCase()} karesinde yeniden açıldı!`
            : cid === 'galactus_devourer'
            ? `Galactus Power Cosmic ile ${escapeSq.toUpperCase()} karesinde yeniden şekillendi!`
            : cid === 'beyonder_secret'
            ? `The Beyonder gerçekliği büküp ${escapeSq.toUpperCase()} karesine yerleşti!`
            : cid === 'knull_symbiote'
            ? `Knull karanlık simbiyotlardan ${escapeSq.toUpperCase()} karesinde yeniden yükseldi!`
            : cid === 'luffy_gear5'
            ? `Gear 5 Luffy lastik gibi zıplayıp ${escapeSq.toUpperCase()} karesinde gülmeye devam etti!`
            : cid === 'gojo_shinjuku'
            ? `Shinjuku Gojo Ters Lanet Tekniğiyle ${escapeSq.toUpperCase()} karesinde iyileşti!`
            : cid === 'davoth_dark_lord'
            ? `Davoth Immora alevleriyle ${escapeSq.toUpperCase()} karesinde doğruldu!`
            : cid === 'thor_rune_king'
            ? `Rune King Thor rün gücüyle ${escapeSq.toUpperCase()} karesinde yeniden parladı!`
            : `${CHARACTERS[cid]?.name ?? cid} ${escapeSq.toUpperCase()} karesinde yeniden ayağa kalktı!`,
        color:
          cid === 'hk_zote' || cid === 'hk_grey_prince'
            ? '#94a3b8'
            : cid === 'jack_sparrow' || cid === 'escanor_sds' || cid === 'chronos_monarch' || cid === 'giorno_ger' || cid === 'sun_wukong' || cid === 'dumbledore_hp' || cid === 'kronos_titan' || cid === 'eternal_architect' || cid === 'yoriichi_tsugikuni' || cid === 'mahoraga_jjk' || cid === 'nameless_king_ds3'
            ? '#f59e0b'
            : cid === 'wolverine' || cid === 'hk_white_defender'
            ? '#eab308'
            : cid === 'sekiro' || cid === 'bowser' || cid === 'asura_wrath' || cid === 'denji_chainsaw' || cid === 'alduin_skyrim' || cid === 'yamamoto_genryusai' || cid === 'ghost_rider'
            ? '#f97316'
            : cid === 'spongebob' || cid === 'flowey_omega'
            ? '#fde047'
            : cid === 'obsidian_golem' || cid === 'naruto_baryon'
            ? '#ea580c'
            : cid === 'jason_voorhees' || cid === 'sephiroth_safer' || cid === 'sekiro_isshin'
            ? '#64748b'
            : cid === 'rick_prime' || cid === 'omega_sentinel' || cid === 'hashirama_senju' || cid === 'hakari_kinji' || cid === 'ulquiorra_cifer'
            ? '#4ade80'
            : cid === 'cell_perfect' || cid === 'toji_fushiguro' || cid === 'voldemort_hp'
            ? '#22c55e'
            : cid === 'springtrap_fnaf'
            ? '#84cc16'
            : cid === 'kaneki_ken' || cid === 'obsidian_dreadlord' || cid === 'malenia_goddess' || cid === 'crimson_valkyrie' || cid === 'nezuko_kamado'
            ? '#e11d48'
            : cid === 'alucard_hellsing' || cid === 'gael_ds3' || cid === 'muzan_kibutsuji' || cid === 'darkseid_dc' || cid === 'nemesis_re' || cid === 'simon_gurren'
            ? '#dc2626'
            : cid === 'meliodas_sds' || cid === 'black_panther' || cid === 'nexus_overlord' || cid === 'obito_ten_tails' || cid === 'kokushibo_kny' || cid === 'kenjaku_jjk' || cid === 'ainz_ooal_gown' || cid === 'midir_ds3' || cid === 'abyss_sovereign'
            ? '#a855f7'
            : cid === 'arthas_lich' || cid === 'goku_ui' || cid === 'undyne_ut' || cid === 'superman_dc' || cid === 'asriel_dreemurr'
            ? '#38bdf8'
            : cid === 'eclipse_behemoth'
            ? '#f43f5e'
            : '#ef4444',
        affectedSquares: [to, escapeSq],
      };
    }
  }

  delete nextBoard[from];

  if (phoenixReborn) {
    // Attacker was incinerated inside Phoenix's 3x3 Rebirth explosion!
    delete nextBoard[to];
  } else if (movingPiece.kind === 'chess' && movingPiece.type === 'p' && chosen.promotion) {
    nextBoard[to] = { kind: 'chess', color: movingPiece.color, type: chosen.promotion };
  } else {
    nextBoard[to] = { ...movingPiece };
  }

  // Gotham's Rook Rule 1: Move 7+ straight upward cleave captures all enemy non-king pieces in path!
  if (movingPiece.kind === 'anime' && movingPiece.characterId === 'gotham_rook' && moveNumber >= 7) {
    const ca = squareToCoords(from);
    const cb = squareToCoords(to);
    const upDr = movingPiece.color === 'w' ? -1 : 1;
    if (ca.col === cb.col && Math.sign(cb.row - ca.row) === upDr) {
      const cleaved: Square[] = [];
      for (let r = ca.row + upDr; r !== cb.row; r += upDr) {
        const pathSq = coordsToSquare(ca.col, r);
        if (!pathSq) break;
        const occ = nextBoard[pathSq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ)) {
          delete nextBoard[pathSq];
          bonusCapturedPieces.push({ square: pathSq, piece: occ });
          cleaved.push(pathSq);
        }
      }
      if (cleaved.length > 0) {
        passiveVfx = {
          vfxType: 'the_rook',
          characterId: 'gotham_rook',
          title: 'YUKARI HAT BİÇME!',
          subtitle: `Gotham Kalesi yukarı çıkarken yolundaki ${cleaved.length} taşı biçti!`,
          color: '#f59e0b',
          affectedSquares: [from, ...cleaved, to],
        };
      }
    }
  }

  // Handle castling rook shift
  if (movingPiece.kind === 'chess' && movingPiece.type === 'k') {
    if (from === 'e1' && to === 'g1' && nextBoard.h1) {
      nextBoard.f1 = nextBoard.h1;
      delete nextBoard.h1;
    } else if (from === 'e1' && to === 'c1' && nextBoard.a1) {
      nextBoard.d1 = nextBoard.a1;
      delete nextBoard.a1;
    } else if (from === 'e8' && to === 'g8' && nextBoard.h8) {
      nextBoard.f8 = nextBoard.h8;
      delete nextBoard.h8;
    } else if (from === 'e8' && to === 'c8' && nextBoard.a8) {
      nextBoard.d8 = nextBoard.a8;
      delete nextBoard.a8;
    }
  }

  // Marker Interactions on Landing Square (`to`)
  const hitBomb = nextMarkers.find((m) => m.square === to && m.type === 'roaring_bomb' && m.owner !== turn);
  if (hitBomb) {
    nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'roaring_bomb'));
    const stepped = nextBoard[to];
    if (stepped && !isClassicKing(stepped)) {
      delete nextBoard[to];
      bonusCapturedPieces.push({ square: to, piece: stepped });
      passiveVfx = {
        vfxType: 'roaring_slash',
        characterId: 'roaring_knight',
        title: 'ROARING BOMB PATLADI!',
        subtitle: `${to.toUpperCase()} karesindeki tuzak taşı havaya uçurdu!`,
        color: '#f43f5e',
        affectedSquares: [to],
      };
    }
  } else {
    // Stepping onto enemy's Dark Fountain seals it
    const hitFountain = nextMarkers.find(
      (m) => m.square === to && m.type === 'dark_fountain' && m.owner !== turn
    );
    if (hitFountain) {
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'dark_fountain'));
    }
    // Stepping onto enemy's Phoenix Flame incinerates non-King pieces immediately!
    const hitFlame = nextMarkers.find(
      (m) => m.square === to && m.type === 'phoenix_flame' && m.owner !== turn
    );
    if (hitFlame) {
      const stepped = nextBoard[to];
      if (stepped && !isClassicKing(stepped)) {
        delete nextBoard[to];
        bonusCapturedPieces.push({ square: to, piece: stepped });
        passiveVfx = {
          vfxType: 'phoenix_fire',
          characterId: 'phoenix',
          title: 'ALEV İZİNDE KÜL OLDU!',
          subtitle: `${to.toUpperCase()} karesine basan taş Phoenix’in alevinde yandı!`,
          color: '#f97316',
          affectedSquares: [to],
        };
      }
    }
    // Stepping onto enemy's Hex Tile curses/stuns non-King pieces for 1 turn!
    const hitHex = nextMarkers.find(
      (m) => m.square === to && m.type === 'hex_tile' && m.owner !== turn
    );
    if (hitHex) {
      const stepped = nextBoard[to];
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 1, reason: 'hex_curse' });
      }
    }
    // Stepping onto enemy's Silk Trap freezes non-King pieces for 2 turns (Hornet is immune)
    const hitSilk = nextMarkers.find(
      (m) => m.square === to && m.type === 'silk_trap' && m.owner !== turn
    );
    if (hitSilk) {
      const stepped = nextBoard[to];
      if (!(stepped?.kind === 'anime' && stepped.characterId === 'hk_hornet')) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'silk_trap'));
        if (stepped && !isClassicKing(stepped)) {
          extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'silk_trap' });
          passiveVfx = {
            vfxType: 'silk_needle',
            characterId: 'hk_hornet',
            title: 'İPEK TUZAĞI TETİKLENDİ!',
            subtitle: `${to.toUpperCase()} karesindeki ipek ağı taşı 2 tur bağladı!`,
            color: '#fb7185',
            affectedSquares: [to],
          };
        }
      }
    }
    // Stepping onto enemy's Gravity Well locks non-King pieces for 1 turn
    const hitGravity = nextMarkers.find(
      (m) => m.square === to && m.type === 'gravity_well' && m.owner !== turn
    );
    if (hitGravity) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'gravity_well'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 1, reason: 'gravity_well' });
        passiveVfx = {
          vfxType: 'black_hole',
          characterId: 'steve_warden',
          title: 'YERÇEKİMİ ÇUKURU!',
          subtitle: `${to.toUpperCase()} karesine basan taş 1 tur yerçekimiyle kilitlendi!`,
          color: '#06b6d4',
          affectedSquares: [to],
        };
      }
    }
    // Stepping onto friendly Soul Beacon cleanses debuffs immediately
    const hitBeacon = nextMarkers.find(
      (m) => m.square === to && m.type === 'soul_beacon' && m.owner === turn
    );
    if (hitBeacon) {
      const stepped = nextBoard[to];
      if (stepped && (stepped.infectedTurns || stepped.soulMarkTurns || stepped.pestilenceMarked)) {
        nextBoard[to] = { ...stepped, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
      }
    }
    // Stepping onto enemy's Thunder Totem shocks non-King pieces for 1 turn; friendly clears debuffs
    const hitTotem = nextMarkers.find((m) => m.square === to && m.type === 'thunder_totem');
    if (hitTotem) {
      const stepped = nextBoard[to];
      if (hitTotem.owner !== turn && stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 1, reason: 'thunder_shock' });
        passiveVfx = {
          vfxType: 'thunder_godspeed',
          characterId: 'storm_sovereign',
          title: 'YILDIRIM TOTEMİ TETİKLENDİ!',
          subtitle: `${to.toUpperCase()} karesine basan taş yıldırım şokuyla 1 tur kilitlendi!`,
          color: '#eab308',
          affectedSquares: [to],
        };
      } else if (hitTotem.owner === turn && stepped && (stepped.infectedTurns || stepped.soulMarkTurns || stepped.pestilenceMarked)) {
        nextBoard[to] = { ...stepped, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
      }
    }
    // Stepping onto enemy's Ice Glacier freezes non-King pieces for 2 turns!
    const hitGlacier = nextMarkers.find(
      (m) => m.square === to && m.type === 'ice_glacier' && m.owner !== turn
    );
    if (hitGlacier) {
      const stepped = nextBoard[to];
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'red_death_ice' });
        passiveVfx = {
          vfxType: 'frost_blizzard',
          characterId: 'glacier_emperor',
          title: 'BUZUL TUZAĞI DONDU!',
          subtitle: `${to.toUpperCase()} karesine basan taş 2 tur buza saplandı!`,
          color: '#38bdf8',
          affectedSquares: [to],
        };
      }
    }
    // Stepping onto Blood Altar curses non-King enemies with blood_curse (1 turn); cleanses allies
    const hitAltar = nextMarkers.find((m) => m.square === to && m.type === 'blood_altar');
    if (hitAltar) {
      const stepped = nextBoard[to];
      if (hitAltar.owner !== turn && stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 1, reason: 'blood_curse' });
        passiveVfx = {
          vfxType: 'adolla_burst',
          characterId: 'yamamoto_genryusai',
          title: 'KAN SUNAĞI LANETİ!',
          subtitle: `${to.toUpperCase()} karesindeki taş kan sunağı lanetiyle 1 tur kilitlendi!`,
          color: '#f43f5e',
          affectedSquares: [to],
        };
      } else if (hitAltar.owner === turn && stepped && (stepped.infectedTurns || stepped.soulMarkTurns || stepped.pestilenceMarked)) {
        nextBoard[to] = { ...stepped, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
      }
    }
    // Stepping onto enemy's Time Rift locks non-King pieces in chrono_stasis for 2 turns!
    const hitRift = nextMarkers.find(
      (m) => m.square === to && m.type === 'time_rift' && m.owner !== turn
    );
    if (hitRift) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'time_rift'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'chrono_stasis' });
        passiveVfx = {
          vfxType: 'ope_room',
          characterId: 'trafalgar_law',
          title: 'ZAMAN ÇATLAĞI TETİKLENDİ!',
          subtitle: `${to.toUpperCase()} karesine basan taş 2 tur zaman stazında dondu!`,
          color: '#38bdf8',
          affectedSquares: [to],
        };
      }
    }
    // Stepping onto enemy's Void Snare locks non-King pieces for 2 turns & consumes snare
    const hitVoidSnare = nextMarkers.find(
      (m) => m.square === to && m.type === 'void_snare' && m.owner !== turn
    );
    if (hitVoidSnare) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'void_snare'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'void_snare_lock' });
        passiveVfx = {
          vfxType: 'dimensional_rift',
          characterId: 'abyss_sovereign',
          title: 'BOŞLUK TUZAĞI KİLİDİ!',
          subtitle: `${to.toUpperCase()} karesine basan taş 2 tur boyutsal ağa yakalandı!`,
          color: '#a855f7',
          affectedSquares: [to],
        };
      }
    }
    // Stepping onto Radiant Sanctum cleanses allies and burns/locks non-King enemies 1 turn
    const hitSanctum = nextMarkers.find((m) => m.square === to && m.type === 'radiant_sanctum');
    if (hitSanctum) {
      const stepped = nextBoard[to];
      if (hitSanctum.owner !== turn && stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 1, reason: 'sanctum_burn' });
        passiveVfx = {
          vfxType: 'astral_nova',
          characterId: 'solar_emperor',
          title: 'IŞIK TAPINAĞI YARGISI!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş kutsal ışıkla 1 tur kilitlendi!`,
          color: '#fde047',
          affectedSquares: [to],
        };
      } else if (hitSanctum.owner === turn && stepped && (stepped.infectedTurns || stepped.soulMarkTurns || stepped.pestilenceMarked)) {
        nextBoard[to] = { ...stepped, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
      }
    }
    // Stepping onto Doom Bastion cleanses allies & shocks enemy non-Kings 2 turns
    const hitBastion = nextMarkers.find((m) => m.square === to && m.type === 'doom_bastion');
    if (hitBastion) {
      const stepped = nextBoard[to];
      if (hitBastion.owner !== turn && stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'latverian_shock' });
        passiveVfx = {
          vfxType: 'doom_mystic_sigil',
          characterId: 'doctor_doom',
          title: 'LATVERIA KALESİ ŞOKU!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş 2 tur Latverian şokuna yakalandı!`,
          color: '#10b981',
          affectedSquares: [to],
        };
      } else if (hitBastion.owner === turn && stepped && (stepped.infectedTurns || stepped.soulMarkTurns || stepped.pestilenceMarked)) {
        nextBoard[to] = { ...stepped, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
      }
    }
    // Stepping onto Arcane Vortex banishes/locks enemy non-Kings 2 turns
    const hitVortex = nextMarkers.find((m) => m.square === to && m.type === 'arcane_vortex' && m.owner !== turn);
    if (hitVortex) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'arcane_vortex'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'vortex_banish' });
        passiveVfx = {
          vfxType: 'doom_mystic_sigil',
          characterId: 'doom_supreme',
          title: 'BÜYÜ GİRDABI SÜRGÜNÜ!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş 2 tur boyutsal sürgüne kilitlendi!`,
          color: '#a855f7',
          affectedSquares: [to],
        };
      }
    }
    // Stepping onto Chaos Prism (Wave 13) fractures enemy non-Kings 2 turns
    const hitPrism = nextMarkers.find((m) => m.square === to && m.type === 'chaos_prism' && m.owner !== turn);
    if (hitPrism) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'chaos_prism'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'prism_fracture' });
        passiveVfx = {
          vfxType: 'chaos_reality_crush',
          characterId: 'knull_symbiote',
          title: 'KAOS PRİZMASI KIRILMASI!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş prizma kırılmasıyla 2 tur kilitlendi!`,
          color: '#f43f5e',
          affectedSquares: [to],
        };
      }
    }
    // Stepping onto Reality Anchor (Wave 14) locks enemy non-Kings in quantum_lock for 2 turns
    const hitAnchor = nextMarkers.find((m) => m.square === to && m.type === 'reality_anchor' && m.owner !== turn);
    if (hitAnchor) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'reality_anchor'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'quantum_lock' });
        passiveVfx = {
          vfxType: 'reality_fracture_wave',
          characterId: 'dr_manhattan',
          title: 'GERÇEKLİK ÇAPASI KİLİDİ!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş kuantum kilidine alındı!`,
          color: '#38bdf8',
          affectedSquares: [to],
        };
      }
    }
    // Stepping onto Singularity Core (Wave 14) detonates a 3x3 judgment collapse
    const hitCore = nextMarkers.find((m) => m.square === to && m.type === 'singularity_core' && m.owner !== turn);
    if (hitCore) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'singularity_core'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'judgment_seal' });
        passiveVfx = {
          vfxType: 'quantum_collapse',
          characterId: 'living_tribunal',
          title: 'TEKİLLİK ÇEKİRDEĞİ PATLAMASI!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş yargı mührüyle 2 tur donduruldu!`,
          color: '#e879f9',
          affectedSquares: get3x3Zone(to),
        };
      }
    }
    // Stepping onto Astral Obelisk (Wave 15) binds enemy non-Kings for 2 turns
    const hitObelisk = nextMarkers.find((m) => m.square === to && m.type === 'astral_obelisk' && m.owner !== turn);
    if (hitObelisk) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'astral_obelisk'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'astral_bind' });
        passiveVfx = {
          vfxType: 'astral_obelisk_pulse',
          characterId: 'toaa_avatar',
          title: 'ASTRAL DİKİLİTAŞ BAĞI!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş 2 tur astral bağla mühürlendi!`,
          color: '#fde047',
          affectedSquares: [to],
        };
      }
    }
    // Stepping onto Oblivion Mine (Wave 15) triggers a cross (+) blast & oblivion_burn
    const hitMine = nextMarkers.find((m) => m.square === to && m.type === 'oblivion_mine' && m.owner !== turn);
    if (hitMine) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'oblivion_mine'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'oblivion_burn' });
        passiveVfx = {
          vfxType: 'oblivion_cross_blast',
          characterId: 'cthulhu_outer',
          title: 'HİÇLİK MAYINI PATLAMASI!',
          subtitle: `${to.toUpperCase()} karesinde artı (+) hiçlik patlaması tetiklendi!`,
          color: '#d946ef',
          affectedSquares: get3x3Zone(to),
        };
      }
    }
    // Stepping onto Chrono Nexus (Wave 16) locks enemy non-Kings for 2 turns with chrono_lock
    const hitNexus = nextMarkers.find((m) => m.square === to && m.type === 'chrono_nexus' && m.owner !== turn);
    if (hitNexus) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'chrono_nexus'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'chrono_lock' });
        passiveVfx = {
          vfxType: 'chrono_nexus_wave',
          characterId: 'omega_sovereign_560',
          title: 'ZAMAN KESİŞİMİ KİLİDİ!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş 2 tur zaman kilidine yakalandı!`,
          color: '#22d3ee',
          affectedSquares: [to],
        };
      }
    }
    // Stepping onto Eclipse Bomb (Wave 16) triggers an X-diagonal blast & eclipse_burn
    const hitEclipse = nextMarkers.find((m) => m.square === to && m.type === 'eclipse_bomb' && m.owner !== turn);
    if (hitEclipse) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'eclipse_bomb'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'eclipse_burn' });
        passiveVfx = {
          vfxType: 'eclipse_x_blast',
          characterId: 'scarlet_king_scp',
          title: 'TUTULMA BOMBASI PATLAMASI!',
          subtitle: `${to.toUpperCase()} karesinde X-çapraz tutulma patlaması tetiklendi!`,
          color: '#ef4444',
          affectedSquares: get3x3Zone(to),
        };
      }
    }
    // Stepping onto Supernova Flare (Wave 17) inflicts supernova_burn for 2 turns
    const hitFlare = nextMarkers.find((m) => m.square === to && m.type === 'supernova_flare' && m.owner !== turn);
    if (hitFlare) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'supernova_flare'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'supernova_burn' });
        passiveVfx = {
          vfxType: 'supernova_starburst',
          characterId: 'apex_monarch_620',
          title: 'SÜPERNOVA ALEVİ!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş 2 tur süpernova yanığına yakalandı!`,
          color: '#fde047',
          affectedSquares: get3x3Zone(to),
        };
      }
    }
    // Stepping onto Prism Mirror (Wave 17) reflects enemies with vortex_pull stun
    const hitMirror = nextMarkers.find((m) => m.square === to && m.type === 'prism_mirror' && m.owner !== turn);
    if (hitMirror) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'prism_mirror'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'vortex_pull' });
        passiveVfx = {
          vfxType: 'prism_kaleidoscope',
          characterId: 'starlight_emperor_620',
          title: 'PRİZMA AYNASI YANSIMASI!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş ayna yansımasıyla 2 tur sarsıldı!`,
          color: '#38bdf8',
          affectedSquares: [to],
        };
      }
    }
    // Stepping onto Starlight Rift (Wave 18) inflicts starlight_burn for 2 turns
    const hitStarlightRift = nextMarkers.find((m) => m.square === to && m.type === 'starlight_rift' && m.owner !== turn);
    if (hitStarlightRift) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'starlight_rift'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'starlight_burn' });
        passiveVfx = {
          vfxType: 'rift_cataclysm',
          characterId: 'eternal_architect_680',
          title: 'YILDIZ YARIĞI YANIĞI!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş 2 tur yıldız yarığında kilitlendi!`,
          color: '#c084fc',
          affectedSquares: get3x3Zone(to),
        };
      }
    }
    // Stepping onto Soul Aegis (Wave 18) reflects enemies with aegis_reflect stun
    const hitAegis = nextMarkers.find((m) => m.square === to && m.type === 'soul_aegis' && m.owner !== turn);
    if (hitAegis) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'soul_aegis'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'aegis_reflect' });
        passiveVfx = {
          vfxType: 'aegis_sanctum_pulse',
          characterId: 'astral_sovereign_680',
          title: 'RUH KALKANI YANSIMASI!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş ruh kalkanından sekerek 2 tur kilitlendi!`,
          color: '#2dd4bf',
          affectedSquares: [to],
        };
      }
    }
    // Stepping onto Imperial Seal (Wave 19) inflicts imperial_lock for 2 turns
    const hitImperialSeal = nextMarkers.find((m) => m.square === to && m.type === 'imperial_seal' && m.owner !== turn);
    if (hitImperialSeal) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'imperial_seal'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'imperial_lock' });
        passiveVfx = {
          vfxType: 'imperial_star_nova',
          characterId: 'imperial_singularity_740',
          title: 'İMPARATORLUK MÜHRÜ!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş 2 tur imparatorluk kilidine alındı!`,
          color: '#fbbf24',
          affectedSquares: get3x3Zone(to),
        };
      }
    }
    // Stepping onto Chrono Sanctum (Wave 19) inflicts sanctum_stasis for 2 turns
    const hitChronoSanctum = nextMarkers.find((m) => m.square === to && m.type === 'chrono_sanctum' && m.owner !== turn);
    if (hitChronoSanctum) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'chrono_sanctum'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'sanctum_stasis' });
        passiveVfx = {
          vfxType: 'chrono_sanctum_dome',
          characterId: 'imperial_singularity_740',
          title: 'ZAMAN MABEDİ STAZI!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş zaman mabedinde 2 tur donduruldu!`,
          color: '#22d3ee',
          affectedSquares: [to],
        };
      }
    }
    // Stepping onto Eternity Brand (Wave 20) inflicts eternity_lock for 2 turns
    const hitEternityBrand = nextMarkers.find((m) => m.square === to && m.type === 'eternity_brand' && m.owner !== turn);
    if (hitEternityBrand) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'eternity_brand'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'eternity_lock' });
        passiveVfx = {
          vfxType: 'eternity_star_burst',
          characterId: 'eternal_omega_800',
          title: 'EBEDİYET DAMGASI!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş 2 tur ebediyet kilidine alındı!`,
          color: '#e879f9',
          affectedSquares: get3x3Zone(to),
        };
      }
    }
    // Stepping onto Omega Sanctuary (Wave 20) inflicts sanctuary_freeze for 2 turns
    const hitOmegaSanctuary = nextMarkers.find((m) => m.square === to && m.type === 'omega_sanctuary' && m.owner !== turn);
    if (hitOmegaSanctuary) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'omega_sanctuary'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'sanctuary_freeze' });
        passiveVfx = {
          vfxType: 'omega_sanctuary_aura',
          characterId: 'eternal_omega_800',
          title: 'OMEGA MABEDİ DONMASI!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş omega mabedinde 2 tur donduruldu!`,
          color: '#fef08a',
          affectedSquares: [to],
        };
      }
    }
    // Stepping onto Infinity Sigil (Wave 21) inflicts infinity_lock for 2 turns
    const hitInfinitySigil = nextMarkers.find((m) => m.square === to && m.type === 'infinity_sigil' && m.owner !== turn);
    if (hitInfinitySigil) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'infinity_sigil'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'infinity_lock' });
        passiveVfx = {
          vfxType: 'infinity_nova_burst',
          characterId: 'infinity_paragon_860',
          title: 'SONSUZLUK MÜHRÜ!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş 2 tur sonsuzluk kilidine alındı!`,
          color: '#38bdf8',
          affectedSquares: get3x3Zone(to),
        };
      }
    }
    // Stepping onto Apex Dome (Wave 21) inflicts dome_stasis for 2 turns
    const hitApexDome = nextMarkers.find((m) => m.square === to && m.type === 'apex_dome' && m.owner !== turn);
    if (hitApexDome) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'apex_dome'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'dome_stasis' });
        passiveVfx = {
          vfxType: 'apex_dome_pulse',
          characterId: 'infinity_paragon_860',
          title: 'APEX KUBBE STAZI!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş apex kubbesinde 2 tur donduruldu!`,
          color: '#22d3ee',
          affectedSquares: [to],
        };
      }
    }
    // Stepping onto Singularity Seal (Wave 22) inflicts singularity_bind for 2 turns
    const hitSingularitySeal = nextMarkers.find((m) => m.square === to && m.type === 'singularity_seal' && m.owner !== turn);
    if (hitSingularitySeal) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'singularity_seal'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'singularity_bind' });
        passiveVfx = {
          vfxType: 'singularity_nova_wave',
          characterId: 'singularity_sovereign_920',
          title: 'TEKİLLİK MÜHRÜ!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş 2 tur tekillik kilidine alındı!`,
          color: '#c084fc',
          affectedSquares: get3x3Zone(to),
        };
      }
    }
    // Stepping onto Sovereign Bastion (Wave 22) inflicts citadel_freeze for 2 turns
    const hitSovereignBastion = nextMarkers.find((m) => m.square === to && m.type === 'sovereign_bastion' && m.owner !== turn);
    if (hitSovereignBastion) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'sovereign_bastion'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'citadel_freeze' });
        passiveVfx = {
          vfxType: 'sovereign_bastion_pulse',
          characterId: 'singularity_sovereign_920',
          title: 'EGEMEN HİSAR DONMASI!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş egemen hisarda 2 tur donduruldu!`,
          color: '#2dd4bf',
          affectedSquares: [to],
        };
      }
    }
    // Stepping onto Eclipse Rune (Wave 23) inflicts eclipse_bind for 2 turns
    const hitEclipseRune = nextMarkers.find((m) => m.square === to && m.type === 'eclipse_rune' && m.owner !== turn);
    if (hitEclipseRune) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'eclipse_rune'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'eclipse_bind' });
        passiveVfx = {
          vfxType: 'omni_eclipse_wave',
          characterId: 'infinity_sovereign_980',
          title: 'TUTULMA RÜNÜ!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş 2 tur tutulma kilidine alındı!`,
          color: '#fb7185',
          affectedSquares: get3x3Zone(to),
        };
      }
    }
    // Stepping onto Astral Bulwark (Wave 23) inflicts bulwark_stasis for 2 turns
    const hitAstralBulwark = nextMarkers.find((m) => m.square === to && m.type === 'astral_bulwark' && m.owner !== turn);
    if (hitAstralBulwark) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'astral_bulwark'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'bulwark_stasis' });
        passiveVfx = {
          vfxType: 'astral_bulwark_dome',
          characterId: 'infinity_sovereign_980',
          title: 'ASTRAL BURÇ STAZI!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş astral burçta 2 tur donduruldu!`,
          color: '#4ade80',
          affectedSquares: [to],
        };
      }
    }
    // Stepping onto Horizon Rune (Wave 24) inflicts horizon_bind for 2 turns
    const hitHorizonRune = nextMarkers.find((m) => m.square === to && m.type === 'horizon_rune' && m.owner !== turn);
    if (hitHorizonRune) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'horizon_rune'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'horizon_bind' });
        passiveVfx = {
          vfxType: 'celestial_horizon_wave',
          characterId: 'transcendent_emperor_1040',
          title: 'UFUK RÜNÜ!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş 2 tur ufuk kilidine alındı!`,
          color: '#fde047',
          affectedSquares: get3x3Zone(to),
        };
      }
    }
    // Stepping onto Eternity Bastion (Wave 24) inflicts bastion_stasis for 2 turns
    const hitEternityBastion = nextMarkers.find((m) => m.square === to && m.type === 'eternity_bastion' && m.owner !== turn);
    if (hitEternityBastion) {
      const stepped = nextBoard[to];
      nextMarkers = nextMarkers.filter((m) => !(m.square === to && m.type === 'eternity_bastion'));
      if (stepped && !isClassicKing(stepped)) {
        extraStunnedSquares.push({ square: to, turnsRemaining: 2, reason: 'bastion_stasis' });
        passiveVfx = {
          vfxType: 'eternity_bastion_dome',
          characterId: 'transcendent_emperor_1040',
          title: 'EBEDİ HİSAR STAZI!',
          subtitle: `${to.toUpperCase()} karesindeki rakip taş ebedi hisarda 2 tur donduruldu!`,
          color: '#22d3ee',
          affectedSquares: [to],
        };
      }
    }
  }

  // Doctor Doom Latverian Legion Passive (6+ captures/charge -> awakened 6-sq Queen, separate from God Emperor Doom!)
  const movedNow = nextBoard[to];
  if (movedNow?.kind === 'anime' && movedNow.characterId === 'doctor_doom' && capturedPiece && !movedNow.awakened) {
    const nextCharge = (movedNow.siphonCharge ?? 0) + 2;
    movedNow.siphonCharge = nextCharge;
    if (nextCharge >= 6) {
      movedNow.awakened = true;
      passiveVfx = {
        vfxType: 'doom_mystic_sigil',
        characterId: 'doctor_doom',
        title: 'DOCTOR DOOM UYANDI!',
        subtitle: 'Latverian Siphon doldu! Doom Lejyon formunda 6 kare Vezir hareketine geçti!',
        color: '#10b981',
        affectedSquares: [to],
      };
    }
  }

  // Shade Lord Dormant Passive: spawns a Void Shade on back 2 ranks & awakens at 3 Shades!
  if (movedNow?.kind === 'anime' && movedNow.characterId === 'shade_lord' && !movedNow.awakened) {
    const backRanks = turn === 'w' ? ['1', '2', '3'] : ['8', '7', '6'];
    const pool = ALL_SQUARES.filter((sq) => backRanks.includes(sq[1]) && !nextBoard[sq]);
    const spawnSq = pool.length > 0 ? pool[0] : null;
    if (spawnSq) {
      nextBoard[spawnSq] = { kind: 'anime', color: turn, characterId: 'void_shade' };
      const count = (movedNow.shadeSummonCount ?? 0) + 1;
      movedNow.shadeSummonCount = count;
      if (count >= 3) {
        movedNow.awakened = true;
        passiveVfx = {
          vfxType: 'void_flood',
          characterId: 'shade_lord',
          title: 'SHADE LORD UYANDI!',
          subtitle: '3+ Void Shade doğdu! Artık Vezir + At olarak hareket ediyor!',
          color: '#a855f7',
          affectedSquares: [to, spawnSq],
        };
      }
    }
  }

  // Roaring Knight Passive: 1x1 Sword Slash on landing + Dark Fountain spawn on capture -> The Roaring at 4!
  if (movedNow?.kind === 'anime' && movedNow.characterId === 'roaring_knight') {
    const ring = get3x3Zone(to).filter((s) => s !== to);
    const slashed: Square[] = [];
    for (const s of ring) {
      const target = nextBoard[s];
      if (target && target.color === enemyColor && !isClassicKing(target)) {
        delete nextBoard[s];
        bonusCapturedPieces.push({ square: s, piece: target });
        slashed.push(s);
      }
    }

    if (capturedPiece || slashed.length > 0) {
      // Spawn a Dark Fountain on an empty central square
      const centerPool = ALL_SQUARES.filter(
        (sq) =>
          ['3', '4', '5', '6'].includes(sq[1]) &&
          !nextBoard[sq] &&
          !nextMarkers.some((m) => m.square === sq)
      );
      if (centerPool.length > 0) {
        const fSq = centerPool[0];
        nextMarkers.push({ square: fSq, type: 'dark_fountain', owner: turn });
        const ownedFountains = nextMarkers.filter((m) => m.type === 'dark_fountain' && m.owner === turn);
        if (ownedFountains.length >= 4) {
          // Trigger THE ROARING: convert fountains to Titans!
          const titanSquares: Square[] = [];
          for (const f of ownedFountains) {
            if (!nextBoard[f.square]) {
              nextBoard[f.square] = { kind: 'anime', color: turn, characterId: 'titan' };
              titanSquares.push(f.square);
            }
          }
          nextMarkers = nextMarkers.filter((m) => !(m.type === 'dark_fountain' && m.owner === turn));
          passiveVfx = {
            vfxType: 'dark_fountain',
            characterId: 'roaring_knight',
            title: 'THE ROARING BAŞLADI!',
            subtitle: `4 Karanlık Pınar taştı ve ${titanSquares.length} Titan doğdu!`,
            color: '#f43f5e',
            affectedSquares: titanSquares,
          };
        } else if (slashed.length > 0) {
          passiveVfx = {
            vfxType: 'roaring_slash',
            characterId: 'roaring_knight',
            title: 'KÜKREYEN KILIÇ KESİMİ!',
            subtitle: `İniş çevresinde ${slashed.length} taş biçildi ve Karanlık Pınar (${fSq.toUpperCase()}) açıldı!`,
            color: '#f8fafc',
            affectedSquares: [to, ...slashed, fSq],
          };
        }
      } else if (slashed.length > 0) {
        passiveVfx = {
          vfxType: 'roaring_slash',
          characterId: 'roaring_knight',
          title: 'KÜKREYEN KILIÇ KESİMİ!',
          subtitle: `İniş çevresindeki ${slashed.length} rakip taş biçildi!`,
          color: '#f8fafc',
          affectedSquares: [to, ...slashed],
        };
      }
    }
  }

  // Orb of Death Passive: Adjacent 3x3 Consume + Chain Erase + White Paint & Mossy King on Queen
  if (movedNow?.kind === 'anime' && movedNow.characterId === 'orb_of_death') {
    const chain = applyOrbChainErase(nextBoard, turn, enemyColor, to, capturedPiece, bonusCapturedPieces);
    if (chain.erasedCount > 0 || chain.queenErased) {
      passiveVfx = {
        vfxType: 'orb_erase',
        characterId: 'orb_of_death',
        title: chain.queenErased ? 'VEZİR YUTULDU · YOSUN ŞAH!' : 'ORB OF DEATH ZİNCİRLEME SİLME!',
        subtitle: chain.queenErased
          ? `${chain.paintedPawns} piyon beyaza boyandı ve rakip Şah yosun tuttu (çapraz yok)!`
          : `${chain.erasedCount} rakip taş zincirleme olarak silindi!`,
        color: '#ec4899',
        affectedSquares: chain.affectedSquares,
      };
    }
  }

  // Red Death Passive: 5x5 Ice Freeze Aura on landing (up to 3 enemy non-king pieces)
  if (movedNow?.kind === 'anime' && movedNow.characterId === 'red_death') {
    const zone5 = get5x5Zone(to).filter((s) => s !== to);
    for (const s of zone5) {
      if (iceFrozenSquares.length >= 3) break;
      const t = nextBoard[s];
      if (t && t.color === enemyColor && !isClassicKing(t)) {
        iceFrozenSquares.push(s);
      }
    }
    if (iceFrozenSquares.length > 0 && !passiveVfx) {
      passiveVfx = {
        vfxType: 'red_laser',
        characterId: 'red_death',
        title: 'RED DEATH BUZ AURASı!',
        subtitle: `5×5 alandaki ${iceFrozenSquares.length} rakip taş buza hapsedildi!`,
        color: '#38bdf8',
        affectedSquares: [to, ...iceFrozenSquares],
      };
    }
  }

  // Alien Pawn Back-Rank Evolution -> UFO (Queen-tier)
  if (
    movedNow?.kind === 'anime' &&
    movedNow.characterId === 'alien_pawn' &&
    !movedNow.awakened &&
    ((turn === 'w' && to[1] === '8') || (turn === 'b' && to[1] === '1'))
  ) {
    movedNow.awakened = true;
    passiveVfx = {
      vfxType: 'ufo_beam',
      characterId: 'alien_pawn',
      title: 'ALIEN PAWN → UFO EVRİMİ!',
      subtitle: 'Uzaylı Piyon son sıraya ulaştı ve tam Vezir gücünde UFO’ya dönüştü!',
      color: '#22c55e',
      affectedSquares: [to],
    };
  }

  // Hazard Insect Passives: Venom Pool every 2 captures, Minion every 5 moves, Mutated Virus Infection
  if (movedNow?.kind === 'anime' && movedNow.characterId === 'hazard_insect') {
    movedNow.hazardMoves = (movedNow.hazardMoves ?? 0) + 1;
    if (capturedPiece) {
      movedNow.hazardCaptures = (movedNow.hazardCaptures ?? 0) + 1;
      if (movedNow.hazardCaptures % 2 === 0) {
        const zone3 = get3x3Zone(to);
        for (const zSq of zone3) {
          if (!nextMarkers.some((m) => m.square === zSq && m.type === 'venom_pool' && m.owner === turn)) {
            nextMarkers.push({ square: zSq, type: 'venom_pool', owner: turn, turnsRemaining: 3 });
          }
        }
        passiveVfx = {
          vfxType: 'venom_blast',
          characterId: 'hazard_insect',
          title: 'ZEHİR HAVUZU (3×3)!',
          subtitle: 'Her 2 yakalamada 3×3 zehir havuzu 3 tur boyunca rakipleri eritir!',
          color: '#84cc16',
          affectedSquares: zone3,
        };
      }
      if (movedNow.awakened && !isClassicKing(capturedPiece)) {
        const adjEmpty = get3x3Zone(to).find((sq) => !nextBoard[sq]);
        if (adjEmpty) {
          nextBoard[adjEmpty] = {
            ...capturedPiece,
            color: turn,
            viraControlled: true,
            infectedTurns: 5,
          };
          grantsExtraMoves = Math.max(grantsExtraMoves, 2);
        }
      }
    }
    if (movedNow.hazardMoves % 5 === 0) {
      const mSq = get3x3Zone(to).find((sq) => !nextBoard[sq]);
      if (mSq) {
        nextBoard[mSq] = { kind: 'anime', color: turn, characterId: 'hazard_minion', minionMoves: 0 };
      }
    }
  }

  // Hazard Minion 5-Move Rook Cross Detonation -> evolves Hazard Insect at 3 explosions!
  if (movedNow?.kind === 'anime' && movedNow.characterId === 'hazard_minion') {
    const moves = (movedNow.minionMoves ?? 0) + 1;
    movedNow.minionMoves = moves;
    if (moves >= 5) {
      delete nextBoard[to];
      const { col, row } = squareToCoords(to);
      const blastSquares: Square[] = [to];
      for (let i = 0; i < 8; i++) {
        const rSq = coordsToSquare(i, row);
        const fSq = coordsToSquare(col, i);
        if (rSq) blastSquares.push(rSq);
        if (fSq) blastSquares.push(fSq);
      }
      for (const bSq of blastSquares) {
        const target = nextBoard[bSq];
        if (target && target.color === enemyColor && !isClassicKing(target)) {
          delete nextBoard[bSq];
          bonusCapturedPieces.push({ square: bSq, piece: target });
        }
      }
      const insectSq = ALL_SQUARES.find((sq) => {
        const p = nextBoard[sq];
        return p?.kind === 'anime' && p.color === turn && p.characterId === 'hazard_insect';
      });
      if (insectSq) {
        const insect = nextBoard[insectSq]!;
        if (insect.kind === 'anime') {
          const exps = (insect.hazardExplosions ?? 0) + 1;
          insect.hazardExplosions = exps;
          if (exps >= 3 && !insect.awakened) {
            insect.awakened = true;
          }
        }
      }
      passiveVfx = {
        vfxType: 'venom_blast',
        characterId: 'hazard_insect',
        title: 'HAZARD MİNİON PATLADI!',
        subtitle: '5. hamle doldu! Yatay ve dikey hat boyunca kale haç patlaması gerçekleşti!',
        color: '#eab308',
        affectedSquares: blastSquares,
      };
    }
  }

  // Three-Headed Knight Adjacent Enemy Knight Trigger: enemy Knight landing in 3x3 grants 1 extra turn!
  if (movingPiece.kind === 'chess' && movingPiece.type === 'n') {
    const adjCerberus = get3x3Zone(to).find((sq) => {
      const p = nextBoard[sq];
      return sq !== to && p?.kind === 'anime' && p.color === enemyColor && p.characterId === 'three_headed_knight';
    });
    if (adjCerberus) {
      grantsExtraMoves = Math.max(grantsExtraMoves, 1);
      if (!passiveVfx) {
        passiveVfx = {
          vfxType: 'cerberus_charge',
          characterId: 'three_headed_knight',
          title: 'ÜÇ BAŞLI PUSU · +1 EKSTRA TUR!',
          subtitle: `Rakip At ${adjCerberus.toUpperCase()} yanına kondu! Three-Headed Knight sahibine ücretsiz hamle açtı!`,
          color: '#f59e0b',
          affectedSquares: [to, adjCerberus],
        };
      }
    }
  }

  // Beast Bishop Capture Passive: cleaves 1 adjacent enemy & awakens at 3 kills!
  if (movedNow?.kind === 'anime' && movedNow.characterId === 'beast_bishop' && capturedPiece) {
    let kills = (movedNow.beastKills ?? 0) + 1;
    const cleaved: Square[] = [to];
    for (const zSq of get3x3Zone(to)) {
      if (zSq === to) continue;
      const victim = nextBoard[zSq];
      if (victim && victim.color === enemyColor && !isClassicKing(victim)) {
        delete nextBoard[zSq];
        bonusCapturedPieces.push({ square: zSq, piece: victim });
        cleaved.push(zSq);
        kills++;
        break;
      }
    }
    movedNow.beastKills = kills;
    if (kills >= 3 && !movedNow.awakened) {
      movedNow.awakened = true;
      passiveVfx = {
        vfxType: 'beast_slash',
        characterId: 'beast_bishop',
        title: 'BEAST BISHOP UYANDI!',
        subtitle: `3+ av tamamlandı (${kills})! Zümrüt Canavar artık tam Vezir + At formunda!`,
        color: '#22c55e',
        affectedSquares: cleaved,
      };
    } else if (cleaved.length > 1 && !passiveVfx) {
      passiveVfx = {
        vfxType: 'beast_slash',
        characterId: 'beast_bishop',
        title: 'BEAST SLASH!',
        subtitle: `Beast Bishop yakalama sonrası bitişik ${cleaved[1].toUpperCase()} taşını da biçti!`,
        color: '#a3e635',
        affectedSquares: cleaved,
      };
    }
  }

  // The Reaper Passives: Direct capture harvests +1 Soul; landing applies Soul Mark (3 turns) to adjacent 3x3 enemies!
  if (movedNow?.kind === 'anime' && movedNow.characterId === 'grim_reaper') {
    let souls = movedNow.soulsHarvested ?? 0;
    if (capturedPiece) {
      souls += 1;
      movedNow.soulsHarvested = souls;
    }
    const newlyMarked: Square[] = [];
    for (const zSq of get3x3Zone(to)) {
      if (zSq === to) continue;
      const target = nextBoard[zSq];
      if (target && target.color === enemyColor && !isClassicKing(target) && !target.soulMarkTurns) {
        nextBoard[zSq] = { ...target, soulMarkTurns: 3 };
        newlyMarked.push(zSq);
      }
    }
    if (souls >= 3 && !movedNow.awakened) {
      movedNow.awakened = true;
      passiveVfx = {
        vfxType: 'reaper_scythe',
        characterId: 'grim_reaper',
        title: 'THE REAPER UYANDI!',
        subtitle: `3+ Ruh biçildi! Ölüm Azraili artık tam Vezir + At formunda!`,
        color: '#dc2626',
        affectedSquares: [to, ...newlyMarked],
      };
    } else if (newlyMarked.length > 0 && !passiveVfx) {
      passiveVfx = {
        vfxType: 'reaper_scythe',
        characterId: 'grim_reaper',
        title: 'RUH DAMGASI (3 TUR)!',
        subtitle: `Yanındaki ${newlyMarked.length} rakip taş 3 turluk ölüm sayacına alındı!`,
        color: '#f43f5e',
        affectedSquares: [to, ...newlyMarked],
      };
    }
  }

  // Reversed Curse: if a Soul-Marked piece captures an enemy piece before expiring, trigger Reversed Curse VFX & break mark!
  if (movingPiece.soulMarkTurns && movingPiece.soulMarkTurns > 0 && capturedPiece && movedNow) {
    movedNow.soulMarkTurns = undefined;
    if (!passiveVfx) {
      passiveVfx = {
        vfxType: 'reaper_scythe',
        characterId: 'grim_reaper',
        title: 'LANET GERİ TEPTİ!',
        subtitle: `Ruh Damgalı taş ${to.toUpperCase()} karesinde karşı saldırı yapıp laneti bozdu!`,
        color: '#fb7185',
        affectedSquares: [from, to],
      };
    }
  }

  // Vira Spikes Virus Transmission on movement: infected piece spreads virus to up to 2 adjacent teammates!
  if (movedNow?.infectedTurns && movedNow.infectedTurns > 0) {
    let spread = 0;
    for (const s of get3x3Zone(to)) {
      if (s === to || spread >= 2) continue;
      const ally = nextBoard[s];
      if (ally && ally.color === turn && !isClassicKing(ally) && !ally.infectedTurns) {
        nextBoard[s] = { ...ally, infectedTurns: 3 };
        spread++;
      }
    }
  }

  // Phoenix Flame Trail Passive: leaves 2-turn phoenix_flame along moved path!
  if (movedNow?.kind === 'anime' && movedNow.characterId === 'phoenix') {
    const flameSquares: Square[] = [from];
    const dir = getRayDirection(from, to);
    if (dir && Math.abs(dir.dc) === 1 && Math.abs(dir.dr) === 1) {
      const stepDist = chebyshevDist(from, to);
      const ca = squareToCoords(from);
      for (let s = 1; s < stepDist; s++) {
        const midSq = coordsToSquare(ca.col + dir.dc * s, ca.row + dir.dr * s);
        if (midSq && !nextBoard[midSq]) flameSquares.push(midSq);
      }
    }
    for (const fSq of flameSquares) {
      nextMarkers = nextMarkers.filter((m) => !(m.square === fSq && m.type === 'phoenix_flame'));
      nextMarkers.push({ square: fSq, type: 'phoenix_flame', owner: turn, turnsRemaining: 2 });
    }
  }

  // Necromancer Soul Devour Passive: absorbs captured piece movement pattern (including devoured friendly revived allies!)
  if (movedNow?.kind === 'anime' && movedNow.characterId === 'necromancer' && capturedPiece) {
    const absorbed: PieceSymbol =
      capturedPiece.kind === 'chess'
        ? capturedPiece.type === 'k'
          ? 'q'
          : capturedPiece.type
        : (CHARACTERS[capturedPiece.characterId]?.fenProxy ?? 'q');
    const prevPatterns = movedNow.devouredPatterns ?? [];
    if (!prevPatterns.includes(absorbed)) {
      movedNow.devouredPatterns = [...prevPatterns, absorbed];
    }
    if (capturedPiece.color !== turn) {
      movedNow.necroGraveyard = [...(movedNow.necroGraveyard ?? []), absorbed];
    } else {
      // Friendly devour should not be logged as enemy capture in Black/White captured tray
      capturedPiece = undefined;
    }
    if (!passiveVfx) {
      passiveVfx = {
        vfxType: 'necro_ritual',
        characterId: 'necromancer',
        title: 'RUH YUTULDU (SOUL DEVOUR)!',
        subtitle: `Necromancer ${getPieceDisplayName({ kind: 'chess', color: turn, type: absorbed })} hareketini kalıcı olarak emdi!`,
        color: '#22c55e',
        affectedSquares: [to],
      };
    }
  }

  // The Rider Double Capture Passive: Knight (2,1) capture chains to 1 enemy in jump range from landing square!
  if (movedNow?.kind === 'anime' && movedNow.characterId === 'the_rider' && capturedPiece) {
    const ca = squareToCoords(from);
    const cb = squareToCoords(to);
    const adx = Math.abs(cb.col - ca.col);
    const ady = Math.abs(cb.row - ca.row);
    const isKnightJump = (adx === 2 && ady === 1) || (adx === 1 && ady === 2);
    if (isKnightJump) {
      const followTargets = getPseudoTargetsForPiece(nextBoard, to, movedNow, false, moveNumber);
      let bestBonusSq: Square | null = null;
      let bestBonusVal = -1;
      for (const cand of followTargets) {
        const occ = nextBoard[cand];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        const val = occ.kind === 'chess' ? PIECE_VALUE[occ.type] : 900;
        if (val > bestBonusVal) {
          bestBonusVal = val;
          bestBonusSq = cand;
        }
      }
      if (bestBonusSq && nextBoard[bestBonusSq]) {
        const extraVictim = nextBoard[bestBonusSq]!;
        delete nextBoard[bestBonusSq];
        bonusCapturedPieces.push({ square: bestBonusSq, piece: extraVictim });
        if (!passiveVfx) {
          passiveVfx = {
            vfxType: 'rider_charge',
            characterId: 'the_rider',
            title: 'ÇİFTE YAKALAMA (DOUBLE CAPTURE)!',
            subtitle: `At sıçrayışı zincirlendi! ${bestBonusSq.toUpperCase()} karesindeki ${getPieceDisplayName(extraVictim)} de düşürüldü!`,
            color: '#ef4444',
            affectedSquares: [from, to, bestBonusSq],
          };
        }
      }
    }
  }

  // SCP-049 Cure Passive: capturing a Pestilence-marked enemy non-King converts it to SCP-049's team (Pawns -> SCP-049-2)!
  if (
    movedNow?.kind === 'anime' &&
    movedNow.characterId === 'scp_049' &&
    capturedPiece &&
    !isClassicKing(capturedPiece)
  ) {
    const spawnSq = !nextBoard[from]
      ? from
      : get3x3Zone(to).find((sq) => !nextBoard[sq]) ?? get3x3Zone(from).find((sq) => !nextBoard[sq]);
    if (spawnSq) {
      const converted: BoardPiece =
        capturedPiece.kind === 'chess' && capturedPiece.type === 'p'
          ? { kind: 'anime', color: turn, characterId: 'scp_049_2' }
          : { ...capturedPiece, color: turn, pestilenceMarked: false };
      nextBoard[spawnSq] = converted;
      passiveVfx = {
        vfxType: 'scp_cure',
        characterId: 'scp_049',
        title: 'THE CURE · TEDAVİ EDİLDİ!',
        subtitle: `Vebalı taş ${spawnSq.toUpperCase()} karesinde ${getPieceDisplayName(converted)} olarak saflara katıldı!`,
        color: '#10b981',
        affectedSquares: [to, spawnSq],
      };
    }
  }

  // Hex King Passives: leaves glowing purple hex_tile & spawns Hex Pawn when capturing!
  if (movedNow?.kind === 'anime' && movedNow.characterId === 'hex_king') {
    nextMarkers = nextMarkers.filter((m) => !(m.square === from && m.type === 'hex_tile'));
    nextMarkers.push({ square: from, type: 'hex_tile', owner: turn, turnsRemaining: 4 });
    const ownHexTiles = nextMarkers.filter((m) => m.type === 'hex_tile' && m.owner === turn);
    if (ownHexTiles.length > 8) {
      const oldest = ownHexTiles[0];
      nextMarkers = nextMarkers.filter((m) => m !== oldest);
    }
    if (capturedPiece && !isClassicKing(capturedPiece) && !nextBoard[from]) {
      nextBoard[from] = { kind: 'anime', color: turn, characterId: 'hex_pawn' };
      movedNow.hexSpawnCount = (movedNow.hexSpawnCount ?? 0) + 1;
      if (!passiveVfx) {
        passiveVfx = {
          vfxType: 'hex_magic',
          characterId: 'hex_king',
          title: 'HEX ORDUSU DOĞDU!',
          subtitle: `Hex King ${from.toUpperCase()} karesinde sadık bir Hex Pawn yarattı!`,
          color: '#a855f7',
          affectedSquares: [from, to],
        };
      }
    }
  }

  // Hex Pawn Back-Rank Promotion -> Hex Sentinel (hex_rook)!
  if (
    movedNow?.kind === 'anime' &&
    movedNow.characterId === 'hex_pawn' &&
    ((turn === 'w' && to[1] === '8') || (turn === 'b' && to[1] === '1'))
  ) {
    nextBoard[to] = { kind: 'anime', color: turn, characterId: 'hex_rook' };
    passiveVfx = {
      vfxType: 'hex_magic',
      characterId: 'hex_king',
      title: 'HEX TERFİSİ · HEX SENTİNEL!',
      subtitle: `Hex Pawn son sıraya ulaşıp Hex Sentinel Kalesine yükseldi!`,
      color: '#eab308',
      affectedSquares: [to],
    };
  }

  // The Knight Soul Focus / Dracula Blood Thirst: capture cleanses infections/marks and restores HP
  if (
    movedNow?.kind === 'anime' &&
    (movedNow.characterId === 'hk_knight' || movedNow.characterId === 'dracula') &&
    capturedPiece
  ) {
    movedNow.infectedTurns = undefined;
    movedNow.soulMarkTurns = undefined;
    movedNow.pestilenceMarked = false;
    if (typeof movedNow.maxHp === 'number') movedNow.hp = movedNow.maxHp;
  }

  // The Radiance & Malenia Infection Aura: moving infects adjacent non-King enemies
  if (
    movedNow?.kind === 'anime' &&
    (movedNow.characterId === 'hk_radiance' || movedNow.characterId === 'elden_malenia')
  ) {
    const maxInfect = movedNow.characterId === 'hk_radiance' ? 2 : 1;
    let infectedCount = 0;
    for (const zSq of get3x3Zone(to)) {
      if (zSq === to || infectedCount >= maxInfect) continue;
      const foe = nextBoard[zSq];
      if (foe && foe.color === enemyColor && !isClassicKing(foe) && !foe.infectedTurns) {
        nextBoard[zSq] = { ...foe, infectedTurns: 3 };
        infectedCount++;
      }
    }
  }

  // Troupe Master Grimm & Scorpion Scarlet/Hellfire Trail: leaves 2-turn phoenix_flame behind
  if (
    movedNow?.kind === 'anime' &&
    (movedNow.characterId === 'hk_grimm' || movedNow.characterId === 'scorpion') &&
    !nextBoard[from]
  ) {
    nextMarkers = nextMarkers.filter((m) => !(m.square === from && m.type === 'phoenix_flame'));
    nextMarkers.push({ square: from, type: 'phoenix_flame', owner: turn, turnsRemaining: 2 });
  }

  // Chrono Weaver Time Trail: leaves 2-turn hex_tile behind
  if (movedNow?.kind === 'anime' && movedNow.characterId === 'chrono_weaver' && !nextBoard[from]) {
    nextMarkers = nextMarkers.filter((m) => !(m.square === from && m.type === 'hex_tile'));
    nextMarkers.push({ square: from, type: 'hex_tile', owner: turn, turnsRemaining: 2 });
  }

  // Darth Vader / Volt Valkyrie / Sub-Zero capture shock/freeze: stuns or freezes 1 adjacent non-King enemy for 1 turn
  if (
    movedNow?.kind === 'anime' &&
    (movedNow.characterId === 'darth_vader' ||
      movedNow.characterId === 'volt_valkyrie' ||
      movedNow.characterId === 'sub_zero') &&
    capturedPiece
  ) {
    const adjFoeSq = get3x3Zone(to).find((sq) => {
      const p = nextBoard[sq];
      return sq !== to && p && p.color === enemyColor && !isClassicKing(p);
    });
    if (adjFoeSq) {
      extraStunnedSquares.push({
        square: adjFoeSq,
        turnsRemaining: 1,
        reason:
          movedNow.characterId === 'darth_vader'
            ? 'crimson_bands'
            : movedNow.characterId === 'sub_zero'
            ? 'red_death_ice'
            : 'chaos_hex',
      });
    }
  }

  // Doom Slayer Glory Kill: capturing destroys 1 adjacent enemy Pawn
  if (movedNow?.kind === 'anime' && movedNow.characterId === 'doom_slayer' && capturedPiece) {
    const adjPawnSq = get3x3Zone(to).find((sq) => {
      const p = nextBoard[sq];
      return sq !== to && p && p.color === enemyColor && p.kind === 'chess' && p.type === 'p';
    });
    if (adjPawnSq && nextBoard[adjPawnSq]) {
      const bonusPawn = nextBoard[adjPawnSq]!;
      delete nextBoard[adjPawnSq];
      bonusCapturedPieces.push({ square: adjPawnSq, piece: bonusPawn });
      passiveVfx = {
        vfxType: 'scarlet_flame',
        characterId: 'doom_slayer',
        title: 'GLORY KILL!',
        subtitle: `Doom Slayer yanındaki ${adjPawnSq.toUpperCase()} piyonunu da parçaladı!`,
        color: '#22c55e',
        affectedSquares: [to, adjPawnSq],
      };
    }
  }

  // Permanent Pestilence Marking whenever SCP-049 is on board: any enemy piece threatening an ally becomes permanently marked!
  for (const doctorSide of ['w', 'b'] as const) {
    const hasDoctor = ALL_SQUARES.some((sq) => {
      const p = nextBoard[sq];
      return p?.kind === 'anime' && p.color === doctorSide && p.characterId === 'scp_049';
    });
    if (!hasDoctor) continue;
    const foeSide: Color = doctorSide === 'w' ? 'b' : 'w';
    const allySquares = ALL_SQUARES.filter((sq) => nextBoard[sq]?.color === doctorSide);
    for (const foeSq of ALL_SQUARES) {
      const foePiece = nextBoard[foeSq];
      if (!foePiece || foePiece.color !== foeSide || isClassicKing(foePiece) || foePiece.pestilenceMarked) {
        continue;
      }
      const foeAttacks = getPseudoTargetsForPiece(nextBoard, foeSq, foePiece, true, moveNumber);
      if (foeAttacks.some((tSq) => allySquares.includes(tSq))) {
        nextBoard[foeSq] = { ...foePiece, pestilenceMarked: true };
      }
    }
  }

  const nextCastling = updateCastlingMaskAfterMove(castlingMask, from, to);
  const nextTurn: Color = enemyColor;
  let status = getBoardGameStatus(nextBoard, nextTurn, nextCastling);

  // Necromancer Undead Check Counter: when allied King is placed in check, Necromancer summons an undead shield beside the King!
  if (status.inCheck) {
    const necroSq = ALL_SQUARES.find((sq) => {
      const p = nextBoard[sq];
      return p?.kind === 'anime' && p.color === nextTurn && p.characterId === 'necromancer';
    });
    const checkedKingSq = findRoyalKingSquare(nextBoard, nextTurn);
    if (necroSq && checkedKingSq) {
      const guardSq = get3x3Zone(checkedKingSq).find((sq) => {
        if (sq === checkedKingSq || nextBoard[sq]) return false;
        const probe = cloneBoard(nextBoard);
        probe[sq] = { kind: 'chess', color: nextTurn, type: 'p', revivedByNecro: true };
        return !isSideKingInCheck(probe, nextTurn);
      });
      if (guardSq) {
        nextBoard[guardSq] = { kind: 'chess', color: nextTurn, type: 'p', revivedByNecro: true };
        status = getBoardGameStatus(nextBoard, nextTurn, nextCastling);
        if (!passiveVfx) {
          passiveVfx = {
            vfxType: 'necro_ritual',
            characterId: 'necromancer',
            title: 'ÖLÜMSÜZ ŞAH KORUMASI!',
            subtitle: `Şah tehdidi üzerine Necromancer ${guardSq.toUpperCase()} karesine ölümsüz muhafız dikti!`,
            color: '#22c55e',
            affectedSquares: [necroSq, guardSq, checkedKingSq],
          };
        }
      }
    }
  }

  // The Angel Passive: Whenever defender's King is put in check, The Angel teleports onto the attacking piece and obliterates it!
  if (status.inCheck) {
    const angelSq = ALL_SQUARES.find((sq) => {
      const p = nextBoard[sq];
      return p?.kind === 'anime' && p.color === nextTurn && p.characterId === 'the_angel';
    });
    const checkedKingSq = findRoyalKingSquare(nextBoard, nextTurn);
    if (angelSq && checkedKingSq) {
      const attackerSq = ALL_SQUARES.find((sq) => {
        const p = nextBoard[sq];
        if (!p || p.color !== turn || isClassicKing(p)) return false;
        if (p.kind === 'anime' && p.characterId === 'immortal_gm') return false;
        return getPseudoTargetsForPiece(nextBoard, sq, p, true).includes(checkedKingSq);
      });
      if (attackerSq) {
        const angelPiece = nextBoard[angelSq]!;
        const attackerPiece = nextBoard[attackerSq]!;
        delete nextBoard[angelSq];
        nextBoard[attackerSq] = angelPiece;
        defenderCapturedPieces.push({ square: attackerSq, piece: attackerPiece });
        status = getBoardGameStatus(nextBoard, nextTurn, nextCastling);
        passiveVfx = {
          vfxType: 'angel_sword',
          characterId: 'the_angel',
          title: 'ANGELIC RETRIBUTION!',
          subtitle: `Şah tehdidi algılandı! Melek ${attackerSq.toUpperCase()} karesindeki saldıranı ışınlanıp sildi!`,
          color: '#fde047',
          affectedSquares: [angelSq, attackerSq, checkedKingSq],
        };
      }
    }
  }

  // The Guardian Passive: 1st & 2nd Check King Auto-Step, 3rd Check Rage Slash (3x3), Checkmate -> Fallen Guardian (3x Counter Shield)!
  if (status.inCheck) {
    const guardianSq = ALL_SQUARES.find((sq) => {
      const p = nextBoard[sq];
      return p?.kind === 'anime' && p.color === nextTurn && p.characterId === 'guardian';
    });
    const checkedKingSq = findRoyalKingSquare(nextBoard, nextTurn);

    if (guardianSq && checkedKingSq) {
      const guardianPiece = nextBoard[guardianSq]!;
      const kingPiece = nextBoard[checkedKingSq]!;
      if (guardianPiece.kind === 'anime') {
        const checksCount = (guardianPiece.checksSaved ?? 0) + 1;
        guardianPiece.checksSaved = checksCount;

        if (status.isCheckmate && !guardianPiece.awakened) {
          // Fallen Guardian Awakening: saves King once & gains 3 Counter Shields!
          guardianPiece.awakened = true;
          guardianPiece.counterShields = 3;
          const cleared: Square[] = [guardianSq, checkedKingSq];
          for (const sq of ALL_SQUARES) {
            const p = nextBoard[sq];
            if (p && p.color === turn && !isClassicKing(p)) {
              if (getPseudoTargetsForPiece(nextBoard, sq, p, true).includes(checkedKingSq)) {
                delete nextBoard[sq];
                defenderCapturedPieces.push({ square: sq, piece: p });
                cleared.push(sq);
              }
            }
          }
          status = getBoardGameStatus(nextBoard, nextTurn, nextCastling);
          passiveVfx = {
            vfxType: 'rage_slash',
            characterId: 'guardian',
            title: 'FALLEN GUARDIAN UYANDI!',
            subtitle: 'Şah düştü ama Guardian 3 Counter Shield ile Fallen Guardian olarak dirildi!',
            color: '#f59e0b',
            affectedSquares: cleared,
          };
        } else if (checksCount % 3 === 0) {
          // 3rd Check: Rage Slash onto checking piece + 3x3 cleave!
          const attackerSq = ALL_SQUARES.find((sq) => {
            const p = nextBoard[sq];
            if (!p || p.color !== turn || isClassicKing(p)) return false;
            if (p.kind === 'anime' && p.characterId === 'immortal_gm') return false;
            return getPseudoTargetsForPiece(nextBoard, sq, p, true).includes(checkedKingSq);
          });
          if (attackerSq) {
            const slashedSquares: Square[] = [guardianSq];
            for (const zSq of get3x3Zone(attackerSq)) {
              const victim = nextBoard[zSq];
              if (victim && victim.color === turn && !isClassicKing(victim)) {
                delete nextBoard[zSq];
                defenderCapturedPieces.push({ square: zSq, piece: victim });
                slashedSquares.push(zSq);
              }
            }
            if (!nextBoard[attackerSq]) {
              delete nextBoard[guardianSq];
              nextBoard[attackerSq] = guardianPiece;
            }
            status = getBoardGameStatus(nextBoard, nextTurn, nextCastling);
            passiveVfx = {
              vfxType: 'rage_slash',
              characterId: 'guardian',
              title: '3. ŞAH · RAGE SLASH!',
              subtitle: `3. Şah tehdidinde Guardian atıldı ve ${attackerSq.toUpperCase()} çevresinde 3×3 alanı biçti!`,
              color: '#38bdf8',
              affectedSquares: slashedSquares,
            };
          }
        } else {
          // 1st & 2nd Check: White King automatically steps away to a safe adjacent square!
          const safeStep = get3x3Zone(checkedKingSq).find((sq) => {
            if (sq === checkedKingSq || nextBoard[sq]) return false;
            const probe = cloneBoard(nextBoard);
            delete probe[checkedKingSq];
            probe[sq] = kingPiece;
            return !isSideKingInCheck(probe, nextTurn);
          });
          if (safeStep) {
            delete nextBoard[checkedKingSq];
            nextBoard[safeStep] = kingPiece;
            status = getBoardGameStatus(nextBoard, nextTurn, nextCastling);
            passiveVfx = {
              vfxType: 'rage_slash',
              characterId: 'guardian',
              title: `GUARDIAN KORUMASI (${checksCount % 3}/3)`,
              subtitle: `Guardian devreye girdi! Şah ${safeStep.toUpperCase()} karesine güvenle çekildi.`,
              color: '#38bdf8',
              affectedSquares: [checkedKingSq, safeStep, guardianSq],
            };
          }
        }
      }
    }
  }

  return {
    ok: true,
    nextBoard,
    nextTurn,
    nextCastlingMask: nextCastling,
    nextMarkers,
    capturedPiece,
    bonusCapturedPieces,
    defenderCapturedPieces,
    iceFrozenSquares,
    extraStunnedSquares,
    grantsExtraMoves: grantsExtraMoves > 0 ? grantsExtraMoves : undefined,
    cooldownPenaltyToAdd: cooldownPenaltyToAdd > 0 ? cooldownPenaltyToAdd : undefined,
    san: chosen.san,
    actorName: getPieceDisplayName(movingPiece),
    isCheck: status.inCheck,
    isCheckmate: status.isCheckmate,
    isStalemate: status.isStalemate,
    isDraw: status.isDraw,
    passiveVfx,
  };
}

export interface AbilityTargetValidation {
  validTargets: Square[];
  reason?: string;
}

export function getValidAbilityTargets(
  board: BoardPlacementMap,
  turn: Color,
  casterSquare: Square,
  ability: AbilityDefinition,
  energy: number,
  powerMode: PowerMode,
  cooldownRemaining: number,
  markers: BoardMarker[] = [],
  stunnedSquares: StunnedSquare[] = []
): AbilityTargetValidation {
  const piece = board[casterSquare];
  if (!piece || piece.kind !== 'anime') {
    return { validTargets: [], reason: 'Özel güç yalnızca Anime / Boss taşlarında kullanılır.' };
  }

  const isCasterStunned = stunnedSquares.some((s) => s.square === casterSquare);
  if (isCasterStunned && ability.id !== 'sniper_reload') {
    return { validTargets: [], reason: 'Geri tepme kilidi (1 tur dondu)!' };
  }

  const effectiveCost = powerMode === 'unlimited' ? 0 : ability.cost;
  if (energy < effectiveCost) {
    return { validTargets: [], reason: `Yetersiz enerji (${effectiveCost} CE gerekir).` };
  }
  if (powerMode === 'balanced' && cooldownRemaining > 0) {
    return { validTargets: [], reason: `Bekleme süresi: ${cooldownRemaining} tur.` };
  }

  const casterColor = piece.color;
  const enemyColor: Color = casterColor === 'w' ? 'b' : 'w';
  const isClassicKing = (p?: BoardPiece) => isRoyalKingPieceOnBoard(board, p);

  const w15 = WAVE15_ABILITY_EFFECTS[ability.id];
  if (w15) {
    if (w15.kind === 'instant_stasis' || w15.kind === 'instant_summon') {
      return { validTargets: [casterSquare] };
    }
    if (w15.kind === 'ray_3hit') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      const targets: Square[] = [];
      for (const d of [...ORTHO_DIRS, ...DIAG_DIRS]) {
        for (let step = 1; step <= 7; step++) {
          const sq = coordsToSquare(cCol + d.dc * step, cRow + d.dr * step);
          if (sq) targets.push(sq);
        }
      }
      return { validTargets: targets };
    }
    if (w15.kind === 'blink_leap' || w15.kind === 'astral_obelisk' || w15.kind === 'oblivion_mine') {
      const empties = ALL_SQUARES.filter((sq) => sq !== casterSquare && !board[sq]);
      return {
        validTargets: empties,
        reason: empties.length === 0 ? 'Boş kare bulunamadı.' : undefined,
      };
    }
    if (w15.kind === 'zone_5x5') {
      return { validTargets: ALL_SQUARES };
    }
    if (w15.kind === 'enemy_seal') {
      const enemies = ALL_SQUARES.filter((sq) => {
        const occ = board[sq];
        return occ && occ.color === enemyColor && !isClassicKing(occ);
      });
      return {
        validTargets: enemies,
        reason: enemies.length === 0 ? 'Kilitlenecek rakip taş yok.' : undefined,
      };
    }
  }

  const w16 = WAVE16_ABILITY_EFFECTS[ability.id];
  if (w16) {
    if (w16.kind === 'instant_stasis' || w16.kind === 'instant_summon') {
      return { validTargets: [casterSquare] };
    }
    if (w16.kind === 'ray_3hit' || w16.kind === 'diagonal_nova') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      const dirs = w16.kind === 'diagonal_nova' ? DIAG_DIRS : [...ORTHO_DIRS, ...DIAG_DIRS];
      const targets: Square[] = [];
      for (const d of dirs) {
        for (let step = 1; step <= 7; step++) {
          const sq = coordsToSquare(cCol + d.dc * step, cRow + d.dr * step);
          if (sq) targets.push(sq);
        }
      }
      return { validTargets: targets.length > 0 ? targets : ALL_SQUARES };
    }
    if (w16.kind === 'blink_leap' || w16.kind === 'chrono_nexus' || w16.kind === 'eclipse_bomb') {
      const empties = ALL_SQUARES.filter((sq) => sq !== casterSquare && !board[sq]);
      return {
        validTargets: empties,
        reason: empties.length === 0 ? 'Boş kare bulunamadı.' : undefined,
      };
    }
    if (w16.kind === 'zone_5x5') {
      return { validTargets: ALL_SQUARES };
    }
    if (w16.kind === 'enemy_seal' || w16.kind === 'chain_lightning') {
      const enemies = ALL_SQUARES.filter((sq) => {
        const occ = board[sq];
        return occ && occ.color === enemyColor && !isClassicKing(occ);
      });
      return {
        validTargets: enemies,
        reason: enemies.length === 0 ? 'Hedeflenebilir rakip taş yok.' : undefined,
      };
    }
    if (w16.kind === 'swap_strike') {
      const pieces = ALL_SQUARES.filter((sq) => {
        const occ = board[sq];
        return sq !== casterSquare && occ && !isClassicKing(occ);
      });
      return {
        validTargets: pieces,
        reason: pieces.length === 0 ? 'Yer değiştirilecek taş yok.' : undefined,
      };
    }
  }

  const w17 = WAVE17_ABILITY_EFFECTS[ability.id];
  if (w17) {
    if (w17.kind === 'instant_stasis' || w17.kind === 'instant_summon') {
      return { validTargets: [casterSquare] };
    }
    if (w17.kind === 'ray_3hit' || w17.kind === 'diagonal_nova') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      const dirs = w17.kind === 'diagonal_nova' ? DIAG_DIRS : [...ORTHO_DIRS, ...DIAG_DIRS];
      const targets: Square[] = [];
      for (const d of dirs) {
        for (let step = 1; step <= 7; step++) {
          const sq = coordsToSquare(cCol + d.dc * step, cRow + d.dr * step);
          if (sq) targets.push(sq);
        }
      }
      return { validTargets: targets.length > 0 ? targets : ALL_SQUARES };
    }
    if (
      w17.kind === 'blink_leap' ||
      w17.kind === 'quantum_jump' ||
      w17.kind === 'chrono_nexus' ||
      w17.kind === 'eclipse_bomb' ||
      w17.kind === 'prism_mirror' ||
      w17.kind === 'supernova_cross' ||
      w17.kind === 'void_vortex'
    ) {
      const empties = ALL_SQUARES.filter((sq) => sq !== casterSquare && !board[sq]);
      return {
        validTargets: empties,
        reason: empties.length === 0 ? 'Boş kare bulunamadı.' : undefined,
      };
    }
    if (w17.kind === 'zone_5x5') {
      return { validTargets: ALL_SQUARES };
    }
    if (w17.kind === 'enemy_seal' || w17.kind === 'chain_lightning') {
      const enemies = ALL_SQUARES.filter((sq) => {
        const occ = board[sq];
        return occ && occ.color === enemyColor && !isClassicKing(occ);
      });
      return {
        validTargets: enemies,
        reason: enemies.length === 0 ? 'Hedeflenebilir rakip taş yok.' : undefined,
      };
    }
    if (w17.kind === 'swap_strike') {
      const pieces = ALL_SQUARES.filter((sq) => {
        const occ = board[sq];
        return sq !== casterSquare && occ && !isClassicKing(occ);
      });
      return {
        validTargets: pieces,
        reason: pieces.length === 0 ? 'Yer değiştirilecek taş yok.' : undefined,
      };
    }
  }

  const w18 = WAVE18_ABILITY_EFFECTS[ability.id];
  if (w18) {
    if (w18.kind === 'instant_stasis' || w18.kind === 'instant_summon') {
      return { validTargets: [casterSquare] };
    }
    if (w18.kind === 'ray_3hit' || w18.kind === 'diagonal_nova') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      const dirs = w18.kind === 'diagonal_nova' ? DIAG_DIRS : [...ORTHO_DIRS, ...DIAG_DIRS];
      const targets: Square[] = [];
      for (const d of dirs) {
        for (let step = 1; step <= 7; step++) {
          const sq = coordsToSquare(cCol + d.dc * step, cRow + d.dr * step);
          if (sq) targets.push(sq);
        }
      }
      return { validTargets: targets.length > 0 ? targets : ALL_SQUARES };
    }
    if (
      w18.kind === 'galaxia_spiral' ||
      w18.kind === 'soul_aegis' ||
      w18.kind === 'abyss_collapse' ||
      w18.kind === 'mirror_step' ||
      w18.kind === 'quantum_jump' ||
      w18.kind === 'chrono_nexus' ||
      w18.kind === 'eclipse_bomb' ||
      w18.kind === 'prism_mirror' ||
      w18.kind === 'supernova_cross' ||
      w18.kind === 'void_vortex'
    ) {
      const empties = ALL_SQUARES.filter((sq) => sq !== casterSquare && !board[sq]);
      return {
        validTargets: empties,
        reason: empties.length === 0 ? 'Boş kare bulunamadı.' : undefined,
      };
    }
    if (w18.kind === 'zone_5x5') {
      return { validTargets: ALL_SQUARES };
    }
    if (w18.kind === 'enemy_seal' || w18.kind === 'chain_lightning') {
      const enemies = ALL_SQUARES.filter((sq) => {
        const occ = board[sq];
        return occ && occ.color === enemyColor && !isClassicKing(occ);
      });
      return {
        validTargets: enemies,
        reason: enemies.length === 0 ? 'Hedeflenebilir rakip taş yok.' : undefined,
      };
    }
    if (w18.kind === 'swap_strike') {
      const pieces = ALL_SQUARES.filter((sq) => {
        const occ = board[sq];
        return sq !== casterSquare && occ && !isClassicKing(occ);
      });
      return {
        validTargets: pieces,
        reason: pieces.length === 0 ? 'Yer değiştirilecek taş yok.' : undefined,
      };
    }
  }

  const w24 = WAVE24_ABILITY_EFFECTS[ability.id];
  if (w24) {
    if (w24.kind === 'instant_stasis' || w24.kind === 'instant_summon') {
      return { validTargets: [casterSquare] };
    }
    if (w24.kind === 'ray_3hit') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      const targets: Square[] = [];
      for (const d of [...ORTHO_DIRS, ...DIAG_DIRS]) {
        for (let step = 1; step <= 7; step++) {
          const sq = coordsToSquare(cCol + d.dc * step, cRow + d.dr * step);
          if (sq) targets.push(sq);
        }
      }
      return { validTargets: targets.length > 0 ? targets : ALL_SQUARES };
    }
    if (
      w24.kind === 'celestial_horizon_burst' ||
      w24.kind === 'eternity_bastion_wall' ||
      w24.kind === 'chronos_fracture_pull' ||
      w24.kind === 'transcendent_apex_stride'
    ) {
      const empties = ALL_SQUARES.filter((sq) => sq !== casterSquare && !board[sq]);
      return {
        validTargets: empties,
        reason: empties.length === 0 ? 'Boş kare bulunamadı.' : undefined,
      };
    }
    if (w24.kind === 'chain_lightning' || w24.kind === 'enemy_seal') {
      const enemies = ALL_SQUARES.filter((sq) => {
        const occ = board[sq];
        return occ && occ.color === enemyColor && !isClassicKing(occ);
      });
      return {
        validTargets: enemies,
        reason: enemies.length === 0 ? 'Hedeflenebilir rakip taş yok.' : undefined,
      };
    }
    if (w24.kind === 'swap_strike') {
      const pieces = ALL_SQUARES.filter((sq) => {
        const occ = board[sq];
        return sq !== casterSquare && occ && !isClassicKing(occ);
      });
      return {
        validTargets: pieces,
        reason: pieces.length === 0 ? 'Yer değiştirilecek taş yok.' : undefined,
      };
    }
  }

  const w23 = WAVE23_ABILITY_EFFECTS[ability.id];
  if (w23) {
    if (w23.kind === 'instant_stasis' || w23.kind === 'instant_summon') {
      return { validTargets: [casterSquare] };
    }
    if (w23.kind === 'ray_3hit') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      const targets: Square[] = [];
      for (const d of [...ORTHO_DIRS, ...DIAG_DIRS]) {
        for (let step = 1; step <= 7; step++) {
          const sq = coordsToSquare(cCol + d.dc * step, cRow + d.dr * step);
          if (sq) targets.push(sq);
        }
      }
      return { validTargets: targets.length > 0 ? targets : ALL_SQUARES };
    }
    if (
      w23.kind === 'omni_eclipse_burst' ||
      w23.kind === 'astral_sanctuary_wall' ||
      w23.kind === 'reality_fracture_pull' ||
      w23.kind === 'zenith_rift_stride' ||
      w23.kind === 'singularity_nova' ||
      w23.kind === 'sovereign_citadel' ||
      w23.kind === 'chrono_abyss_collapse' ||
      w23.kind === 'omega_horizon_blink'
    ) {
      const empties = ALL_SQUARES.filter((sq) => sq !== casterSquare && !board[sq]);
      return {
        validTargets: empties,
        reason: empties.length === 0 ? 'Boş kare bulunamadı.' : undefined,
      };
    }
    if (w23.kind === 'chain_lightning' || w23.kind === 'enemy_seal') {
      const enemies = ALL_SQUARES.filter((sq) => {
        const occ = board[sq];
        return occ && occ.color === enemyColor && !isClassicKing(occ);
      });
      return {
        validTargets: enemies,
        reason: enemies.length === 0 ? 'Hedeflenebilir rakip taş yok.' : undefined,
      };
    }
    if (w23.kind === 'swap_strike') {
      const pieces = ALL_SQUARES.filter((sq) => {
        const occ = board[sq];
        return sq !== casterSquare && occ && !isClassicKing(occ);
      });
      return {
        validTargets: pieces,
        reason: pieces.length === 0 ? 'Yer değiştirilecek taş yok.' : undefined,
      };
    }
  }

  const w22 = WAVE22_ABILITY_EFFECTS[ability.id];
  if (w22) {
    if (w22.kind === 'instant_stasis' || w22.kind === 'instant_summon') {
      return { validTargets: [casterSquare] };
    }
    if (w22.kind === 'ray_3hit') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      const targets: Square[] = [];
      for (const d of [...ORTHO_DIRS, ...DIAG_DIRS]) {
        for (let step = 1; step <= 7; step++) {
          const sq = coordsToSquare(cCol + d.dc * step, cRow + d.dr * step);
          if (sq) targets.push(sq);
        }
      }
      return { validTargets: targets.length > 0 ? targets : ALL_SQUARES };
    }
    if (
      w22.kind === 'singularity_nova' ||
      w22.kind === 'sovereign_citadel' ||
      w22.kind === 'chrono_abyss_collapse' ||
      w22.kind === 'omega_horizon_blink' ||
      w22.kind === 'infinity_cataclysm' ||
      w22.kind === 'apex_aegis_dome' ||
      w22.kind === 'eclipse_rift_pull' ||
      w22.kind === 'transcend_warp'
    ) {
      const empties = ALL_SQUARES.filter((sq) => sq !== casterSquare && !board[sq]);
      return {
        validTargets: empties,
        reason: empties.length === 0 ? 'Boş kare bulunamadı.' : undefined,
      };
    }
    if (w22.kind === 'chain_lightning' || w22.kind === 'enemy_seal') {
      const enemies = ALL_SQUARES.filter((sq) => {
        const occ = board[sq];
        return occ && occ.color === enemyColor && !isClassicKing(occ);
      });
      return {
        validTargets: enemies,
        reason: enemies.length === 0 ? 'Hedeflenebilir rakip taş yok.' : undefined,
      };
    }
    if (w22.kind === 'swap_strike') {
      const pieces = ALL_SQUARES.filter((sq) => {
        const occ = board[sq];
        return sq !== casterSquare && occ && !isClassicKing(occ);
      });
      return {
        validTargets: pieces,
        reason: pieces.length === 0 ? 'Yer değiştirilecek taş yok.' : undefined,
      };
    }
  }

  const w21 = WAVE21_ABILITY_EFFECTS[ability.id];
  if (w21) {
    if (w21.kind === 'instant_stasis' || w21.kind === 'instant_summon') {
      return { validTargets: [casterSquare] };
    }
    if (w21.kind === 'ray_3hit') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      const targets: Square[] = [];
      for (const d of [...ORTHO_DIRS, ...DIAG_DIRS]) {
        for (let step = 1; step <= 7; step++) {
          const sq = coordsToSquare(cCol + d.dc * step, cRow + d.dr * step);
          if (sq) targets.push(sq);
        }
      }
      return { validTargets: targets.length > 0 ? targets : ALL_SQUARES };
    }
    if (
      w21.kind === 'infinity_cataclysm' ||
      w21.kind === 'apex_aegis_dome' ||
      w21.kind === 'eclipse_rift_pull' ||
      w21.kind === 'transcend_warp' ||
      w21.kind === 'eternity_nova' ||
      w21.kind === 'omega_sanctuary' ||
      w21.kind === 'oblivion_cascade' ||
      w21.kind === 'phase_ascension' ||
      w21.kind === 'imperial_superburst' ||
      w21.kind === 'chrono_sanctum' ||
      w21.kind === 'singularity_pull' ||
      w21.kind === 'star_blink'
    ) {
      const empties = ALL_SQUARES.filter((sq) => sq !== casterSquare && !board[sq]);
      return {
        validTargets: empties,
        reason: empties.length === 0 ? 'Boş kare bulunamadı.' : undefined,
      };
    }
    if (w21.kind === 'chain_lightning' || w21.kind === 'enemy_seal') {
      const enemies = ALL_SQUARES.filter((sq) => {
        const occ = board[sq];
        return occ && occ.color === enemyColor && !isClassicKing(occ);
      });
      return {
        validTargets: enemies,
        reason: enemies.length === 0 ? 'Hedeflenebilir rakip taş yok.' : undefined,
      };
    }
    if (w21.kind === 'swap_strike') {
      const pieces = ALL_SQUARES.filter((sq) => {
        const occ = board[sq];
        return sq !== casterSquare && occ && !isClassicKing(occ);
      });
      return {
        validTargets: pieces,
        reason: pieces.length === 0 ? 'Yer değiştirilecek taş yok.' : undefined,
      };
    }
  }

  const w20 = WAVE20_ABILITY_EFFECTS[ability.id];
  if (w20) {
    if (w20.kind === 'instant_stasis' || w20.kind === 'instant_summon') {
      return { validTargets: [casterSquare] };
    }
    if (w20.kind === 'ray_3hit' || w20.kind === 'diagonal_nova') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      const dirs = w20.kind === 'diagonal_nova' ? DIAG_DIRS : [...ORTHO_DIRS, ...DIAG_DIRS];
      const targets: Square[] = [];
      for (const d of dirs) {
        for (let step = 1; step <= 7; step++) {
          const sq = coordsToSquare(cCol + d.dc * step, cRow + d.dr * step);
          if (sq) targets.push(sq);
        }
      }
      return { validTargets: targets.length > 0 ? targets : ALL_SQUARES };
    }
    if (
      w20.kind === 'eternity_nova' ||
      w20.kind === 'omega_sanctuary' ||
      w20.kind === 'oblivion_cascade' ||
      w20.kind === 'phase_ascension' ||
      w20.kind === 'imperial_superburst' ||
      w20.kind === 'chrono_sanctum' ||
      w20.kind === 'singularity_pull' ||
      w20.kind === 'star_blink' ||
      w20.kind === 'galaxia_spiral' ||
      w20.kind === 'abyss_collapse' ||
      w20.kind === 'supernova_cross'
    ) {
      const empties = ALL_SQUARES.filter((sq) => sq !== casterSquare && !board[sq]);
      return {
        validTargets: empties,
        reason: empties.length === 0 ? 'Boş kare bulunamadı.' : undefined,
      };
    }
    if (w20.kind === 'enemy_seal' || w20.kind === 'chain_lightning') {
      const enemies = ALL_SQUARES.filter((sq) => {
        const occ = board[sq];
        return occ && occ.color === enemyColor && !isClassicKing(occ);
      });
      return {
        validTargets: enemies,
        reason: enemies.length === 0 ? 'Hedeflenecek rakip taş yok.' : undefined,
      };
    }
    if (w20.kind === 'swap_strike') {
      const pieces = ALL_SQUARES.filter((sq) => sq !== casterSquare && board[sq] && !isClassicKing(board[sq]));
      return {
        validTargets: pieces,
        reason: pieces.length === 0 ? 'Yer değiştirilecek taş yok.' : undefined,
      };
    }
  }

  const w19 = WAVE19_ABILITY_EFFECTS[ability.id];
  if (w19) {
    if (w19.kind === 'instant_stasis' || w19.kind === 'instant_summon') {
      return { validTargets: [casterSquare] };
    }
    if (w19.kind === 'ray_3hit' || w19.kind === 'diagonal_nova') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      const dirs = w19.kind === 'diagonal_nova' ? DIAG_DIRS : [...ORTHO_DIRS, ...DIAG_DIRS];
      const targets: Square[] = [];
      for (const d of dirs) {
        for (let step = 1; step <= 7; step++) {
          const sq = coordsToSquare(cCol + d.dc * step, cRow + d.dr * step);
          if (sq) targets.push(sq);
        }
      }
      return { validTargets: targets.length > 0 ? targets : ALL_SQUARES };
    }
    if (
      w19.kind === 'imperial_superburst' ||
      w19.kind === 'chrono_sanctum' ||
      w19.kind === 'singularity_pull' ||
      w19.kind === 'star_blink' ||
      w19.kind === 'galaxia_spiral' ||
      w19.kind === 'soul_aegis' ||
      w19.kind === 'abyss_collapse' ||
      w19.kind === 'mirror_step' ||
      w19.kind === 'supernova_cross' ||
      w19.kind === 'prism_mirror' ||
      w19.kind === 'void_vortex'
    ) {
      const empties = ALL_SQUARES.filter((sq) => sq !== casterSquare && !board[sq]);
      return {
        validTargets: empties,
        reason: empties.length === 0 ? 'Boş kare bulunamadı.' : undefined,
      };
    }
    if (w19.kind === 'enemy_seal' || w19.kind === 'chain_lightning') {
      const enemies = ALL_SQUARES.filter((sq) => {
        const occ = board[sq];
        return occ && occ.color === enemyColor && !isClassicKing(occ);
      });
      return {
        validTargets: enemies,
        reason: enemies.length === 0 ? 'Hedeflenebilir rakip taş yok.' : undefined,
      };
    }
    if (w19.kind === 'swap_strike') {
      const pieces = ALL_SQUARES.filter((sq) => {
        const occ = board[sq];
        return sq !== casterSquare && occ && !isClassicKing(occ);
      });
      return {
        validTargets: pieces,
        reason: pieces.length === 0 ? 'Yer değiştirilecek taş yok.' : undefined,
      };
    }
  }

  if (ability.id === 'sniper_shot' || ability.id === 'sniper_piercing_shot') {
    const reqAmmo = ability.id === 'sniper_piercing_shot' ? 2 : 1;
    const ammo = piece.ammoRemaining ?? 6;
    if (ammo < reqAmmo) {
      return { validTargets: [], reason: 'Mermi kalmadı — Şarjör Yenile kullan!' };
    }
  }

  if (ability.id === 'sniper_reload') {
    const ammo = piece.ammoRemaining ?? 6;
    if (ammo >= 6 && !isCasterStunned) {
      return { validTargets: [], reason: 'Şarjör zaten dolu (6/6).' };
    }
  }

  if (ability.id === 'reaper_soul_harvest') {
    const hasMarked = ALL_SQUARES.some((sq) => {
      const p = board[sq];
      return p && p.color === enemyColor && !isClassicKing(p) && (p.soulMarkTurns ?? 0) > 0;
    });
    if (!hasMarked) {
      return { validTargets: [], reason: 'Tahtada Ruh Damgalı rakip taş yok.' };
    }
  }

  if (ability.id === 'void_flood') {
    const hasShade = ALL_SQUARES.some((sq) => {
      const p = board[sq];
      return p?.kind === 'anime' && p.color === casterColor && p.characterId === 'void_shade';
    });
    if (!hasShade) {
      return { validTargets: [], reason: 'Önce Void Shade çağırmalısın (Shade Swarm / hareket).' };
    }
  }

  if (ability.id === 'infinity_snap' || ability.id === 'reverse_time' || ability.id === 'hk_infection_plague') {
    const hasVictim = ALL_SQUARES.some((sq) => {
      const p = board[sq];
      return p && p.color === enemyColor && !isClassicKing(p);
    });
    if (!hasVictim) {
      return { validTargets: [], reason: 'Tahtada etkilenecek rakip taş yok.' };
    }
  }

  if (ability.id === 'vira_spikes') {
    const hasAdjEnemy = get3x3Zone(casterSquare).some((sq) => {
      const p = board[sq];
      return sq !== casterSquare && p && p.color === enemyColor && !isClassicKing(p);
    });
    if (!hasAdjEnemy) {
      return { validTargets: [], reason: 'Etrafında (3×3) enfekte edilecek rakip taş yok.' };
    }
  }

  if (ability.id === 'levy_stand') {
    const { col, row } = squareToCoords(casterSquare);
    const upDr = casterColor === 'w' ? -1 : 1;
    let foundFront = false;
    for (let step = 1; step <= 7; step++) {
      const sq = coordsToSquare(col, row + upDr * step);
      if (!sq) break;
      const p = board[sq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        foundFront = true;
        break;
      }
    }
    if (!foundFront) {
      return { validTargets: [], reason: 'Tam önünde yakalanabilecek rakip taş yok.' };
    }
  }

  if (ability.maxUses) {
    const used = piece.abilityUses?.[ability.id] ?? 0;
    if (used >= ability.maxUses) {
      return { validTargets: [], reason: `Kullanım hakkı bitti (${ability.maxUses}/${ability.maxUses}).` };
    }
  }

  let candidates: Square[] = [];

  if (ability.targetType === 'instant') {
    candidates = [casterSquare];
  } else if (ability.targetType === 'enemy_piece') {
    candidates = ALL_SQUARES.filter((sq) => {
      const target = board[sq];
      if (!target || target.color !== enemyColor || isClassicKing(target)) return false;
      if (
        (ability.id === 'void_tendrils' ||
          ability.id === 'reality_warp' ||
          ability.id === 'neo_code_rewrite' ||
          ability.id === 'kirby_inhale' ||
          ability.id === 'evil_morty_mind_control' ||
          ability.id === 'ultron_network_override' ||
          ability.id === 'springtrap_glitchtrap' ||
          ability.id === 'sauron_one_ring' ||
          ability.id === 'palpatine_sith_manipulation' ||
          ability.id === 'lelouch_absolute_obedience') &&
        target.kind === 'chess' &&
        target.type === 'q'
      ) {
        return false;
      }
      if (ability.id === 'rider_hit_and_run') {
        const ca = squareToCoords(casterSquare);
        const cb = squareToCoords(sq);
        const dx = Math.abs(cb.col - ca.col);
        const dy = Math.abs(cb.row - ca.row);
        return (dx === 2 && dy === 1) || (dx === 1 && dy === 2);
      }
      if (ability.id === 'scp_surgical_cure' && !target.pestilenceMarked) {
        return false;
      }
      return chebyshevDist(casterSquare, sq) <= ability.range;
    });
  } else if (ability.targetType === 'ray_direction') {
    candidates = ALL_SQUARES.filter((sq) => {
      if (sq === casterSquare) return false;
      const dir = getRayDirection(casterSquare, sq);
      if (!dir) return false;
      if (ability.id === 'red_death_laser' && (Math.abs(dir.dc) !== 1 || Math.abs(dir.dr) !== 1)) {
        return false;
      }
      return chebyshevDist(casterSquare, sq) <= ability.range;
    });
  } else if (ability.targetType === 'zone_3x3' || ability.targetType === 'zone_5x5') {
    candidates = ALL_SQUARES.filter((sq) => chebyshevDist(casterSquare, sq) <= ability.range);
  } else if (ability.targetType === 'empty_square') {
    candidates = ALL_SQUARES.filter((sq) => {
      if (board[sq]) return false;
      if (
        (ability.id === 'shadow_clone' ||
          ability.id === 'obsidian_wall' ||
          ability.id === 'edward_alchemy_wall' ||
          ability.id === 'herobrine_obsidian_cage') &&
        (sq[1] === '1' || sq[1] === '8')
      ) {
        return false;
      }
      if (ability.id === 'necro_revive_rotten' && (sq[1] === '1' || sq[1] === '8')) {
        return false;
      }
      if (ability.id === 'dark_fountain' && markers.some((m) => m.square === sq)) return false;
      return chebyshevDist(casterSquare, sq) <= ability.range;
    });
  }

  const inCheckNow = isSideKingInCheck(board, turn);
  const validTargets = candidates.filter((targetSq) => {
    const sim = simulateAbilityOnBoard(
      board,
      casterSquare,
      targetSq,
      ability,
      casterColor,
      false,
      markers
    );
    if (!sim.ok) return false;
    if (
      ability.id === 'za_warudo' ||
      ability.id === 'infinite_void' ||
      ability.id === 'domain_expansion_gotb' ||
      ability.id === 'giorno_return_to_zero' ||
      ability.id === 'jotaro_star_platinum_world' ||
      ability.id === 'astral_time_fracture' ||
      ability.id === 'esdeath_mahapadma' ||
      ability.id === 'flowey_save_load_rewind' ||
      ability.id === 'flash_flashpoint_time' ||
      ability.id === 'nexus_overlord_decree' ||
      ability.id === 'hakari_idle_death_gamble' ||
      ability.id === 'asriel_hyper_goner' ||
      ability.id === 'reverse_flash_negative_speed' ||
      ability.id === 'abyss_sovereign_singularity' ||
      ability.id === 'god_emperor_omnipotent_stasis' ||
      ability.id === 'doom_2099_net_overdrive' ||
      ability.id === 'doom_ramatut_chrono_decree' ||
      ability.id === 'beyonder_prismatic_stasis' ||
      ability.id === 'dark_phoenix_white_hot_room' ||
      ability.id === 'kenpachi_reiatsu_crush' ||
      ability.id === 'kars_ultimate_evolution' ||
      ability.id === 'tengen_musical_score' ||
      ability.id === 'luffy_gear5_drums_liberation' ||
      ability.id === 'gojo_shinjuku_unlimited_stasis' ||
      ability.id === 'eternity_time_stasis' ||
      ability.id === 'white_phoenix_rebirth_stasis' ||
      ability.id === 'manhattan_quantum_stasis' ||
      ability.id === 'lucifer_lightbringer_stasis' ||
      ability.id === 'wally_mobius_stasis' ||
      ability.id === 'featherine_story_stasis' ||
      ability.id === 'antispiral_despair_stasis' ||
      ability.id === 'juubidara_infinite_tsukuyomi' ||
      ability.id === 'void_emp_apex_stasis' ||
      ability.id === 'doom_bot_legion' ||
      ability.id === 'doom_supreme_multiverse_summon' ||
      ability.id === 'galactus_herald_call' ||
      ability.id === 'pontiff_shadow_clone_rift' ||
      ability.id === 'knull_abyss_swarm_call' ||
      ability.id === 'franklin_galactus_call' ||
      ability.id === 'antimonitor_qward_call' ||
      ability.id === 'bwl_dark_knights_call'
    ) {
      return true;
    }
    return !isSideKingInCheck(sim.nextBoard, casterColor);
  });

  if (validTargets.length === 0 && candidates.length > 0 && inCheckNow) {
    return { validTargets: [], reason: 'Şah altındasın — bu güç Şah tehditini kaldırmıyor.' };
  }
  if (validTargets.length === 0) {
    return { validTargets: [], reason: 'Menzilde geçerli hedef yok.' };
  }
  return { validTargets };
}

export interface AbilitySimulationResult {
  ok: boolean;
  nextBoard: BoardPlacementMap;
  nextTurn: Color;
  nextMarkers: BoardMarker[];
  affectedSquares: Square[];
  capturedPieces: { square: Square; piece: BoardPiece }[];
  stunnedToAdd: StunnedSquare[];
  clearIceReason?: boolean;
  clearCasterStun?: boolean;
  domainToAdd?: ActiveDomain;
  grantsTimeStopMoves?: number;
  grantsInfiniteVoidTurns?: number;
  summaryText: string;
}

export function simulateAbilityOnBoard(
  sourceBoard: BoardPlacementMap,
  casterSquare: Square,
  targetSquare: Square,
  ability: AbilityDefinition,
  casterColor: Color,
  keepTurnForTimeStop: boolean,
  sourceMarkers: BoardMarker[] = []
): AbilitySimulationResult {
  const nextBoard = cloneBoard(sourceBoard);
  let nextMarkers = [...sourceMarkers];
  const enemyColor: Color = casterColor === 'w' ? 'b' : 'w';
  const capturedPieces: { square: Square; piece: BoardPiece }[] = [];
  const affectedSquares: Square[] = [];
  const stunnedToAdd: StunnedSquare[] = [];
  let domainToAdd: ActiveDomain | undefined;
  let grantsTimeStopMoves = 0;
  let grantsInfiniteVoidTurns = 0;
  let summaryText = ability.name;

  const casterPiece = nextBoard[casterSquare];
  if (!casterPiece || casterPiece.kind !== 'anime') {
    return {
      ok: false,
      nextBoard: sourceBoard,
      nextTurn: casterColor,
      nextMarkers: sourceMarkers,
      affectedSquares,
      capturedPieces,
      stunnedToAdd,
      summaryText: '',
    };
  }

  const isClassicKing = (p?: BoardPiece) => isRoyalKingPieceOnBoard(nextBoard, p);

  const w15 = WAVE15_ABILITY_EFFECTS[ability.id];
  if (w15) {
    const stunReason = w15.stunReason ?? 'astral_bind';
    if (w15.kind === 'instant_stasis') {
      affectedSquares.push(casterSquare);
      let frozen = 0;
      for (const sq of ALL_SQUARES) {
        const foe = nextBoard[sq];
        if (foe && foe.color === enemyColor && !isClassicKing(foe)) {
          stunnedToAdd.push({ square: sq, turnsRemaining: 1, reason: stunReason });
          affectedSquares.push(sq);
          frozen++;
        }
      }
      grantsTimeStopMoves = 1;
      summaryText = `${ability.name}! ${frozen} rakip taş 1 tur kilitlendi ve +1 ekstra hamle kazanıldı!`;
    } else if (w15.kind === 'instant_summon') {
      const summonId = w15.summonId ?? 'void_shade';
      const empties = get3x3Zone(casterSquare).filter((sq) => sq !== casterSquare && !nextBoard[sq]);
      const fallbackEmpties = ALL_SQUARES.filter((sq) => !nextBoard[sq]);
      const spawnList = (empties.length > 0 ? empties : fallbackEmpties).slice(0, 2);
      affectedSquares.push(casterSquare);
      for (const spSq of spawnList) {
        nextBoard[spSq] = { kind: 'anime', color: casterColor, characterId: summonId };
        affectedSquares.push(spSq);
      }
      summaryText = `${ability.name}! ${spawnList.length} müttefik gölge savaşçısı çağrıldı!`;
    } else if (w15.kind === 'ray_3hit') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const dc = Math.sign(tCol - cCol);
      const dr = Math.sign(tRow - cRow);
      affectedSquares.push(casterSquare);
      let hits = 0;
      for (let step = 1; step <= 7 && hits < 3; step++) {
        const sq = coordsToSquare(cCol + dc * step, cRow + dr * step);
        if (!sq) break;
        affectedSquares.push(sq);
        const occ = nextBoard[sq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ)) {
          capturedPieces.push({ square: sq, piece: occ });
          delete nextBoard[sq];
          hits++;
        }
      }
      summaryText = `${ability.name}! Hat boyunca ${hits} rakip taş yok edildi!`;
    } else if (w15.kind === 'blink_leap') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextBoard[targetSquare] = casterPiece;
      delete nextBoard[casterSquare];
      affectedSquares.push(casterSquare, targetSquare);
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine anında ışınlandı!`;
    } else if (w15.kind === 'astral_obelisk') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'astral_obelisk'));
      nextMarkers.push({ square: targetSquare, type: 'astral_obelisk', owner: casterColor, turnsRemaining: 4 });
      affectedSquares.push(casterSquare, targetSquare);
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Astral Dikilitaş dikildi (4 tur +1 CE & arındırma)!`;
    } else if (w15.kind === 'oblivion_mine') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'oblivion_mine'));
      nextMarkers.push({ square: targetSquare, type: 'oblivion_mine', owner: casterColor, turnsRemaining: 3 });
      affectedSquares.push(casterSquare, targetSquare);
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine artı (+) patlayan Hiçlik Mayını kuruldu!`;
    } else if (w15.kind === 'zone_5x5') {
      const zone = get5x5Zone(targetSquare);
      let destroyed = 0;
      let locked = 0;
      for (const zSq of zone) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (destroyed < 3) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          destroyed++;
        } else if (locked < 2) {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: stunReason });
          locked++;
        }
      }
      summaryText = `${ability.name}! 5×5 alanda ${destroyed} taş silindi, ${locked} taş 2 tur kilitlendi!`;
    } else if (w15.kind === 'enemy_seal') {
      const occ = nextBoard[targetSquare];
      if (!occ || occ.color !== enemyColor || isClassicKing(occ)) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      if (occ.kind === 'anime' && occ.counterShields) {
        nextBoard[targetSquare] = { ...occ, counterShields: 0 };
      }
      stunnedToAdd.push({ square: targetSquare, turnsRemaining: 2, reason: stunReason });
      affectedSquares.push(casterSquare, targetSquare);
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesindeki rakip kalkanı kırılıp 2 tur kilitlendi!`;
    }
    return {
      ok: true,
      nextBoard,
      nextTurn: keepTurnForTimeStop || grantsTimeStopMoves > 0 ? casterColor : enemyColor,
      nextMarkers,
      affectedSquares,
      capturedPieces,
      stunnedToAdd,
      grantsTimeStopMoves: grantsTimeStopMoves > 0 ? grantsTimeStopMoves : undefined,
      summaryText,
    };
  }

  const w17 = WAVE17_ABILITY_EFFECTS[ability.id];
  if (w17) {
    const stunReason = w17.stunReason ?? 'supernova_burn';
    if (w17.kind === 'supernova_cross') {
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const allDirs = [...ORTHO_DIRS, ...DIAG_DIRS];
      const blastSquares: Square[] = [targetSquare];
      for (const d of allDirs) {
        for (let step = 1; step <= 3; step++) {
          const sq = coordsToSquare(tCol + d.dc * step, tRow + d.dr * step);
          if (sq) blastSquares.push(sq);
        }
      }
      let hits = 0;
      const maxK = w17.maxKills ?? 3;
      for (const sq of blastSquares) {
        affectedSquares.push(sq);
        const occ = nextBoard[sq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: sq, piece: occ });
          delete nextBoard[sq];
          hits++;
        } else {
          stunnedToAdd.push({ square: sq, turnsRemaining: 1, reason: 'supernova_burn' });
        }
      }
      if (!nextBoard[targetSquare]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'supernova_flare'));
        nextMarkers.push({ square: targetSquare, type: 'supernova_flare', owner: casterColor, turnsRemaining: 2 });
      }
      summaryText = `${ability.name}! 8 yönlü Süpernova ${hits} rakip taşı silip kor alevi bıraktı!`;
    } else if (w17.kind === 'prism_mirror') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'prism_mirror'));
      nextMarkers.push({ square: targetSquare, type: 'prism_mirror', owner: casterColor, turnsRemaining: 3 });
      // Cleanse caster
      const curCaster = nextBoard[casterSquare];
      if (curCaster && (curCaster.infectedTurns || curCaster.soulMarkTurns || curCaster.pestilenceMarked)) {
        nextBoard[casterSquare] = { ...curCaster, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
      }
      // Stun closest enemy inside 3x3 around mirror
      let stunned = 0;
      for (const zSq of get3x3Zone(targetSquare)) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ) && stunned < 2) {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 1, reason: 'vortex_pull' });
          stunned++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Prizma Aynası (+1 CE & arınma) kuruldu, ${stunned} rakip sarsıldı!`;
    } else if (w17.kind === 'void_vortex') {
      const zone = get3x3Zone(targetSquare);
      let hits = 0;
      const maxK = w17.maxKills ?? 2;
      for (const zSq of zone) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          hits++;
        } else {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: 'vortex_pull' });
        }
      }
      if (!nextBoard[targetSquare]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'gravity_well'));
        nextMarkers.push({ square: targetSquare, type: 'gravity_well', owner: casterColor, turnsRemaining: 2 });
      }
      summaryText = `${ability.name}! Girdap ${hits} rakip taşı yuttu ve çekim alanı bıraktı!`;
    } else if (w17.kind === 'quantum_jump') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextBoard[targetSquare] = casterPiece;
      delete nextBoard[casterSquare];
      affectedSquares.push(casterSquare, targetSquare);
      // Leave supernova_flare ember on departed square
      nextMarkers = nextMarkers.filter((m) => !(m.square === casterSquare && m.type === 'supernova_flare'));
      nextMarkers.push({ square: casterSquare, type: 'supernova_flare', owner: casterColor, turnsRemaining: 2 });
      let hits = 0;
      const maxK = w17.maxKills ?? 2;
      for (const zSq of get3x3Zone(targetSquare)) {
        if (zSq === targetSquare) continue;
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ) && hits < maxK) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          hits++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine kuantum sıçrama yapıldı, ${hits} rakip biçildi!`;
    } else if (w17.kind === 'instant_stasis') {
      grantsTimeStopMoves = 1;
      affectedSquares.push(casterSquare);
      for (const sq of ALL_SQUARES) {
        const occ = nextBoard[sq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ)) {
          stunnedToAdd.push({ square: sq, turnsRemaining: 1, reason: stunReason });
          affectedSquares.push(sq);
        }
      }
      summaryText = `${ability.name}! Tüm rakipler 1 tur kilitlendi ve +1 ekstra hamle kazanıldı!`;
    } else if (w17.kind === 'instant_summon') {
      const summonId = w17.summonId ?? 'void_shade';
      const empties = get3x3Zone(casterSquare).filter((sq) => sq !== casterSquare && !nextBoard[sq]);
      const fallbackEmpties = ALL_SQUARES.filter((sq) => !nextBoard[sq]);
      const spawnList = (empties.length > 0 ? empties : fallbackEmpties).slice(0, 2);
      affectedSquares.push(casterSquare);
      for (const spSq of spawnList) {
        nextBoard[spSq] = { kind: 'anime', color: casterColor, characterId: summonId };
        affectedSquares.push(spSq);
      }
      summaryText = `${ability.name}! ${spawnList.length} müttefik savaşçı çağrıldı!`;
    } else if (w17.kind === 'ray_3hit') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const dc = Math.sign(tCol - cCol);
      const dr = Math.sign(tRow - cRow);
      affectedSquares.push(casterSquare);
      let hits = 0;
      for (let step = 1; step <= 7 && hits < 3; step++) {
        const sq = coordsToSquare(cCol + dc * step, cRow + dr * step);
        if (!sq) break;
        affectedSquares.push(sq);
        const occ = nextBoard[sq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ)) {
          capturedPieces.push({ square: sq, piece: occ });
          delete nextBoard[sq];
          hits++;
        }
      }
      summaryText = `${ability.name}! Hat boyunca ${hits} rakip taş yok edildi!`;
    } else if (w17.kind === 'diagonal_nova') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      affectedSquares.push(casterSquare);
      let hits = 0;
      for (const d of DIAG_DIRS) {
        for (let step = 1; step <= 7; step++) {
          const sq = coordsToSquare(cCol + d.dc * step, cRow + d.dr * step);
          if (!sq) break;
          affectedSquares.push(sq);
          const occ = nextBoard[sq];
          if (occ && occ.color === enemyColor && !isClassicKing(occ) && hits < 3) {
            capturedPieces.push({ square: sq, piece: occ });
            delete nextBoard[sq];
            hits++;
          }
        }
      }
      summaryText = `${ability.name}! Çapraz hatlarda ${hits} rakip taş biçildi!`;
    } else if (w17.kind === 'chain_lightning') {
      const startOcc = nextBoard[targetSquare];
      if (!startOcc || startOcc.color !== enemyColor || isClassicKing(startOcc)) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      let curSq: Square = targetSquare;
      let hits = 0;
      affectedSquares.push(casterSquare);
      for (let chain = 0; chain < 3; chain++) {
        const occ = nextBoard[curSq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) break;
        capturedPieces.push({ square: curSq, piece: occ });
        delete nextBoard[curSq];
        affectedSquares.push(curSq);
        hits++;
        const { col: cc, row: cr } = squareToCoords(curSq);
        let bestSq: Square | null = null;
        let bestDist = Infinity;
        for (const cand of ALL_SQUARES) {
          const cOcc = nextBoard[cand];
          if (!cOcc || cOcc.color !== enemyColor || isClassicKing(cOcc)) continue;
          const { col: tc, row: tr } = squareToCoords(cand);
          const dist = Math.abs(tc - cc) + Math.abs(tr - cr);
          if (dist < bestDist) {
            bestDist = dist;
            bestSq = cand;
          }
        }
        if (!bestSq) break;
        curSq = bestSq;
      }
      summaryText = `${ability.name}! Zincirleme enerji ${hits} rakip taşı yok etti!`;
    } else if (w17.kind === 'swap_strike') {
      const targetOcc = nextBoard[targetSquare];
      if (!targetOcc || isClassicKing(targetOcc) || targetSquare === casterSquare) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextBoard[targetSquare] = casterPiece;
      nextBoard[casterSquare] = targetOcc;
      affectedSquares.push(casterSquare, targetSquare);
      let stunned = 0;
      for (const zSq of get3x3Zone(targetSquare)) {
        const occ = nextBoard[zSq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ)) {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 1, reason: stunReason });
          affectedSquares.push(zSq);
          stunned++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} ile yer değiştirildi, ${stunned} rakip sersemletildi!`;
    } else if (w17.kind === 'blink_leap') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextBoard[targetSquare] = casterPiece;
      delete nextBoard[casterSquare];
      affectedSquares.push(casterSquare, targetSquare);
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine anında ışınlandı!`;
    } else if (w17.kind === 'chrono_nexus') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'chrono_nexus'));
      nextMarkers.push({ square: targetSquare, type: 'chrono_nexus', owner: casterColor, turnsRemaining: 4 });
      affectedSquares.push(casterSquare, targetSquare);
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine +1 CE veren Zaman Kesişimi kuruldu!`;
    } else if (w17.kind === 'eclipse_bomb') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'eclipse_bomb'));
      nextMarkers.push({ square: targetSquare, type: 'eclipse_bomb', owner: casterColor, turnsRemaining: 2 });
      affectedSquares.push(casterSquare, targetSquare);
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine X-çapraz patlayan Tutulma Bombası kuruldu!`;
    } else if (w17.kind === 'zone_5x5') {
      const zone = get5x5Zone(targetSquare);
      let destroyed = 0;
      let locked = 0;
      for (const zSq of zone) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (destroyed < 3) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          destroyed++;
        } else if (locked < 2) {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: stunReason });
          locked++;
        }
      }
      summaryText = `${ability.name}! 5×5 alanda ${destroyed} taş silindi, ${locked} taş 2 tur kilitlendi!`;
    } else if (w17.kind === 'enemy_seal') {
      const occ = nextBoard[targetSquare];
      if (!occ || occ.color !== enemyColor || isClassicKing(occ)) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      if (occ.kind === 'anime' && occ.counterShields) {
        nextBoard[targetSquare] = { ...occ, counterShields: 0 };
      }
      stunnedToAdd.push({ square: targetSquare, turnsRemaining: 2, reason: stunReason });
      affectedSquares.push(casterSquare, targetSquare);
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesindeki rakip kalkanı kırılıp 2 tur kilitlendi!`;
    }
    return {
      ok: true,
      nextBoard,
      nextTurn: keepTurnForTimeStop || grantsTimeStopMoves > 0 ? casterColor : enemyColor,
      nextMarkers,
      affectedSquares,
      capturedPieces,
      stunnedToAdd,
      grantsTimeStopMoves: grantsTimeStopMoves > 0 ? grantsTimeStopMoves : undefined,
      summaryText,
    };
  }

  const w18 = WAVE18_ABILITY_EFFECTS[ability.id];
  if (w18) {
    const stunReason = w18.stunReason ?? 'starlight_burn';
    if (w18.kind === 'galaxia_spiral') {
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const spiralOffsets = [
        { dc: 0, dr: 0 },
        { dc: 1, dr: 0 }, { dc: -1, dr: 0 }, { dc: 0, dr: 1 }, { dc: 0, dr: -1 },
        { dc: 1, dr: 1 }, { dc: -1, dr: -1 }, { dc: 1, dr: -1 }, { dc: -1, dr: 1 },
        { dc: 2, dr: 1 }, { dc: -2, dr: -1 }, { dc: 1, dr: -2 }, { dc: -1, dr: 2 },
        { dc: 2, dr: -1 }, { dc: -2, dr: 1 }, { dc: -1, dr: -2 }, { dc: 1, dr: 2 },
        { dc: 3, dr: 0 }, { dc: -3, dr: 0 }, { dc: 0, dr: 3 }, { dc: 0, dr: -3 },
      ];
      let hits = 0;
      const maxK = w18.maxKills ?? 3;
      for (const off of spiralOffsets) {
        const sq = coordsToSquare(tCol + off.dc, tRow + off.dr);
        if (!sq) continue;
        affectedSquares.push(sq);
        const occ = nextBoard[sq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: sq, piece: occ });
          delete nextBoard[sq];
          hits++;
        } else {
          stunnedToAdd.push({ square: sq, turnsRemaining: 1, reason: 'starlight_burn' });
        }
      }
      if (!nextBoard[targetSquare]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'starlight_rift'));
        nextMarkers.push({ square: targetSquare, type: 'starlight_rift', owner: casterColor, turnsRemaining: 2 });
      }
      summaryText = `${ability.name}! Galaksi Sarmalı ${hits} rakip taşı silip yıldız yarığı bıraktı!`;
    } else if (w18.kind === 'soul_aegis') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'soul_aegis'));
      nextMarkers.push({ square: targetSquare, type: 'soul_aegis', owner: casterColor, turnsRemaining: 3 });
      const curCaster = nextBoard[casterSquare];
      if (curCaster && (curCaster.infectedTurns || curCaster.soulMarkTurns || curCaster.pestilenceMarked)) {
        nextBoard[casterSquare] = { ...curCaster, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
      }
      let shielded = 0;
      let stunned = 0;
      for (const zSq of get3x3Zone(targetSquare)) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ) continue;
        if (occ.color === casterColor && occ.kind === 'anime') {
          nextBoard[zSq] = {
            ...occ,
            infectedTurns: undefined,
            soulMarkTurns: undefined,
            pestilenceMarked: false,
            counterShields: Math.min(3, (occ.counterShields ?? 0) + 1),
          };
          shielded++;
        } else if (occ.color === enemyColor && !isClassicKing(occ) && stunned < 1) {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: 'aegis_reflect' });
          stunned++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Ruh Kalkanı (+1 CE, ${shielded} müttefike kalkan) kuruldu!`;
    } else if (w18.kind === 'abyss_collapse') {
      const zone = get5x5Zone(targetSquare);
      let hits = 0;
      const maxK = w18.maxKills ?? 3;
      for (const zSq of zone) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          hits++;
        } else {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: 'starlight_burn' });
        }
      }
      if (!nextBoard[targetSquare]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'starlight_rift'));
        nextMarkers.push({ square: targetSquare, type: 'starlight_rift', owner: casterColor, turnsRemaining: 2 });
      }
      summaryText = `${ability.name}! 5×5 Hiçlik Çöküşü ${hits} rakip taşı yutup yıldız yarığı açtı!`;
    } else if (w18.kind === 'mirror_step') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextBoard[targetSquare] = casterPiece;
      delete nextBoard[casterSquare];
      affectedSquares.push(casterSquare, targetSquare);
      nextMarkers = nextMarkers.filter((m) => !(m.square === casterSquare && m.type === 'soul_aegis'));
      nextMarkers.push({ square: casterSquare, type: 'soul_aegis', owner: casterColor, turnsRemaining: 3 });
      let hits = 0;
      const maxK = w18.maxKills ?? 2;
      const candidates = [...new Set([...get3x3Zone(targetSquare), ...get3x3Zone(casterSquare)])];
      for (const zSq of candidates) {
        if (zSq === targetSquare) continue;
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ) && hits < maxK) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          hits++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Ayna Adımı atıldı, ${hits} rakip biçildi ve Ruh Kalkanı bırakıldı!`;
    } else if (w18.kind === 'supernova_cross') {
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const blastSquares: Square[] = [targetSquare];
      for (const d of [...ORTHO_DIRS, ...DIAG_DIRS]) {
        for (let step = 1; step <= 3; step++) {
          const sq = coordsToSquare(tCol + d.dc * step, tRow + d.dr * step);
          if (sq) blastSquares.push(sq);
        }
      }
      let hits = 0;
      const maxK = w18.maxKills ?? 3;
      for (const sq of blastSquares) {
        affectedSquares.push(sq);
        const occ = nextBoard[sq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: sq, piece: occ });
          delete nextBoard[sq];
          hits++;
        } else {
          stunnedToAdd.push({ square: sq, turnsRemaining: 1, reason: 'supernova_burn' });
        }
      }
      if (!nextBoard[targetSquare]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'supernova_flare'));
        nextMarkers.push({ square: targetSquare, type: 'supernova_flare', owner: casterColor, turnsRemaining: 2 });
      }
      summaryText = `${ability.name}! 8 yönlü Süpernova ${hits} rakip taşı silip kor alevi bıraktı!`;
    } else if (w18.kind === 'prism_mirror') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'prism_mirror'));
      nextMarkers.push({ square: targetSquare, type: 'prism_mirror', owner: casterColor, turnsRemaining: 3 });
      let stunned = 0;
      for (const zSq of get3x3Zone(targetSquare)) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ) && stunned < 2) {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 1, reason: 'vortex_pull' });
          stunned++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Prizma Aynası kuruldu!`;
    } else if (w18.kind === 'void_vortex') {
      let hits = 0;
      const maxK = w18.maxKills ?? 2;
      for (const zSq of get3x3Zone(targetSquare)) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          hits++;
        } else {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: 'vortex_pull' });
        }
      }
      if (!nextBoard[targetSquare]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'gravity_well'));
        nextMarkers.push({ square: targetSquare, type: 'gravity_well', owner: casterColor, turnsRemaining: 2 });
      }
      summaryText = `${ability.name}! Girdap ${hits} rakip taşı yuttu!`;
    } else if (w18.kind === 'quantum_jump') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextBoard[targetSquare] = casterPiece;
      delete nextBoard[casterSquare];
      affectedSquares.push(casterSquare, targetSquare);
      nextMarkers = nextMarkers.filter((m) => !(m.square === casterSquare && m.type === 'supernova_flare'));
      nextMarkers.push({ square: casterSquare, type: 'supernova_flare', owner: casterColor, turnsRemaining: 2 });
      let hits = 0;
      const maxK = w18.maxKills ?? 2;
      for (const zSq of get3x3Zone(targetSquare)) {
        if (zSq === targetSquare) continue;
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ) && hits < maxK) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          hits++;
        }
      }
      summaryText = `${ability.name}! Kuantum sıçrama ile ${hits} rakip biçildi!`;
    } else if (w18.kind === 'instant_stasis') {
      grantsTimeStopMoves = 1;
      affectedSquares.push(casterSquare);
      for (const sq of ALL_SQUARES) {
        const occ = nextBoard[sq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ)) {
          stunnedToAdd.push({ square: sq, turnsRemaining: 1, reason: stunReason });
          affectedSquares.push(sq);
        }
      }
      summaryText = `${ability.name}! Tüm rakipler 1 tur kilitlendi ve +1 ekstra hamle kazanıldı!`;
    } else if (w18.kind === 'instant_summon') {
      const summonId = w18.summonId ?? 'void_shade';
      const empties = get3x3Zone(casterSquare).filter((sq) => sq !== casterSquare && !nextBoard[sq]);
      const fallbackEmpties = ALL_SQUARES.filter((sq) => !nextBoard[sq]);
      const spawnList = (empties.length > 0 ? empties : fallbackEmpties).slice(0, 2);
      affectedSquares.push(casterSquare);
      for (const spSq of spawnList) {
        nextBoard[spSq] = { kind: 'anime', color: casterColor, characterId: summonId };
        affectedSquares.push(spSq);
      }
      summaryText = `${ability.name}! ${spawnList.length} müttefik savaşçı çağrıldı!`;
    } else if (w18.kind === 'ray_3hit') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const dc = Math.sign(tCol - cCol);
      const dr = Math.sign(tRow - cRow);
      affectedSquares.push(casterSquare);
      let hits = 0;
      for (let step = 1; step <= 7 && hits < 3; step++) {
        const sq = coordsToSquare(cCol + dc * step, cRow + dr * step);
        if (!sq) break;
        affectedSquares.push(sq);
        const occ = nextBoard[sq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ)) {
          capturedPieces.push({ square: sq, piece: occ });
          delete nextBoard[sq];
          hits++;
        }
      }
      summaryText = `${ability.name}! Hat boyunca ${hits} rakip taş yok edildi!`;
    } else if (w18.kind === 'diagonal_nova') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      affectedSquares.push(casterSquare);
      let hits = 0;
      for (const d of DIAG_DIRS) {
        for (let step = 1; step <= 7; step++) {
          const sq = coordsToSquare(cCol + d.dc * step, cRow + d.dr * step);
          if (!sq) break;
          affectedSquares.push(sq);
          const occ = nextBoard[sq];
          if (occ && occ.color === enemyColor && !isClassicKing(occ) && hits < 3) {
            capturedPieces.push({ square: sq, piece: occ });
            delete nextBoard[sq];
            hits++;
          }
        }
      }
      summaryText = `${ability.name}! Çapraz hatlarda ${hits} rakip taş biçildi!`;
    } else if (w18.kind === 'chain_lightning') {
      const startOcc = nextBoard[targetSquare];
      if (!startOcc || startOcc.color !== enemyColor || isClassicKing(startOcc)) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      let curSq: Square = targetSquare;
      let hits = 0;
      affectedSquares.push(casterSquare);
      for (let chain = 0; chain < 3; chain++) {
        const occ = nextBoard[curSq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) break;
        capturedPieces.push({ square: curSq, piece: occ });
        delete nextBoard[curSq];
        affectedSquares.push(curSq);
        hits++;
        const { col: cc, row: cr } = squareToCoords(curSq);
        let bestSq: Square | null = null;
        let bestDist = Infinity;
        for (const cand of ALL_SQUARES) {
          const cOcc = nextBoard[cand];
          if (!cOcc || cOcc.color !== enemyColor || isClassicKing(cOcc)) continue;
          const { col: tc, row: tr } = squareToCoords(cand);
          const dist = Math.abs(tc - cc) + Math.abs(tr - cr);
          if (dist < bestDist) {
            bestDist = dist;
            bestSq = cand;
          }
        }
        if (!bestSq) break;
        curSq = bestSq;
      }
      summaryText = `${ability.name}! Zincirleme enerji ${hits} rakip taşı yok etti!`;
    } else if (w18.kind === 'swap_strike') {
      const targetOcc = nextBoard[targetSquare];
      if (!targetOcc || isClassicKing(targetOcc) || targetSquare === casterSquare) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextBoard[targetSquare] = casterPiece;
      nextBoard[casterSquare] = targetOcc;
      affectedSquares.push(casterSquare, targetSquare);
      let stunned = 0;
      for (const zSq of get3x3Zone(targetSquare)) {
        const occ = nextBoard[zSq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ)) {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 1, reason: stunReason });
          affectedSquares.push(zSq);
          stunned++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} ile yer değiştirildi, ${stunned} rakip sersemletildi!`;
    } else if (w18.kind === 'chrono_nexus') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'chrono_nexus'));
      nextMarkers.push({ square: targetSquare, type: 'chrono_nexus', owner: casterColor, turnsRemaining: 4 });
      affectedSquares.push(casterSquare, targetSquare);
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine +1 CE veren Zaman Kesişimi kuruldu!`;
    } else if (w18.kind === 'eclipse_bomb') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'eclipse_bomb'));
      nextMarkers.push({ square: targetSquare, type: 'eclipse_bomb', owner: casterColor, turnsRemaining: 2 });
      affectedSquares.push(casterSquare, targetSquare);
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine X-çapraz patlayan Tutulma Bombası kuruldu!`;
    } else if (w18.kind === 'zone_5x5') {
      const zone = get5x5Zone(targetSquare);
      let destroyed = 0;
      let locked = 0;
      for (const zSq of zone) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (destroyed < 3) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          destroyed++;
        } else if (locked < 2) {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: stunReason });
          locked++;
        }
      }
      summaryText = `${ability.name}! 5×5 alanda ${destroyed} taş silindi, ${locked} taş 2 tur kilitlendi!`;
    } else if (w18.kind === 'enemy_seal') {
      const occ = nextBoard[targetSquare];
      if (!occ || occ.color !== enemyColor || isClassicKing(occ)) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      if (occ.kind === 'anime' && occ.counterShields) {
        nextBoard[targetSquare] = { ...occ, counterShields: 0 };
      }
      stunnedToAdd.push({ square: targetSquare, turnsRemaining: 2, reason: stunReason });
      affectedSquares.push(casterSquare, targetSquare);
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesindeki rakip kalkanı kırılıp 2 tur kilitlendi!`;
    }
    return {
      ok: true,
      nextBoard,
      nextTurn: keepTurnForTimeStop || grantsTimeStopMoves > 0 ? casterColor : enemyColor,
      nextMarkers,
      affectedSquares,
      capturedPieces,
      stunnedToAdd,
      grantsTimeStopMoves: grantsTimeStopMoves > 0 ? grantsTimeStopMoves : undefined,
      summaryText,
    };
  }

  const w24 = WAVE24_ABILITY_EFFECTS[ability.id];
  if (w24) {
    const stunReason24 = w24.stunReason ?? 'horizon_bind';
    if (w24.kind === 'celestial_horizon_burst') {
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const starSquares: Square[] = [targetSquare];
      for (const d of ORTHO_DIRS) {
        for (let step = 1; step <= 5; step++) {
          const sq = coordsToSquare(tCol + d.dc * step, tRow + d.dr * step);
          if (sq) starSquares.push(sq);
        }
      }
      for (const d of DIAG_DIRS) {
        for (let step = 1; step <= 5; step++) {
          const sq = coordsToSquare(tCol + d.dc * step, tRow + d.dr * step);
          if (sq) starSquares.push(sq);
        }
      }
      let hits = 0;
      const maxK = w24.maxKills ?? 5;
      for (const sq of starSquares) {
        affectedSquares.push(sq);
        const occ = nextBoard[sq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: sq, piece: occ });
          delete nextBoard[sq];
          hits++;
        } else {
          stunnedToAdd.push({ square: sq, turnsRemaining: 2, reason: 'horizon_bind' });
        }
      }
      if (!nextBoard[targetSquare]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'horizon_rune'));
        nextMarkers.push({ square: targetSquare, type: 'horizon_rune', owner: casterColor, turnsRemaining: w24.duration ?? 4 });
      }
      summaryText = `${ability.name}! 1040+ Kozmik Milat Dalgası ${hits} rakip taşı silip Ufuk Rünü bıraktı!`;
    } else if (w24.kind === 'eternity_bastion_wall') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'eternity_bastion'));
      nextMarkers.push({ square: targetSquare, type: 'eternity_bastion', owner: casterColor, turnsRemaining: w24.duration ?? 4 });
      const curCaster = nextBoard[casterSquare];
      if (curCaster && (curCaster.infectedTurns || curCaster.soulMarkTurns || curCaster.pestilenceMarked)) {
        nextBoard[casterSquare] = { ...curCaster, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
      }
      let shielded = 0;
      let stunned = 0;
      for (const zSq of get3x3Zone(targetSquare)) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ) continue;
        if (occ.color === casterColor && occ.kind === 'anime') {
          nextBoard[zSq] = {
            ...occ,
            infectedTurns: undefined,
            soulMarkTurns: undefined,
            pestilenceMarked: false,
            counterShields: Math.min(4, (occ.counterShields ?? 0) + 1),
          };
          shielded++;
        } else if (occ.color === enemyColor && !isClassicKing(occ) && stunned < 2) {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: 'bastion_stasis' });
          stunned++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Ebedi Hisar kuruldu (${shielded} müttefike kalkan)!`;
    } else if (w24.kind === 'chronos_fracture_pull') {
      const zone = get5x5Zone(targetSquare);
      let hits = 0;
      const maxK = w24.maxKills ?? 4;
      for (const zSq of zone) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          hits++;
        } else {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: 'horizon_bind' });
        }
      }
      if (!nextBoard[targetSquare]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'horizon_rune'));
        nextMarkers.push({ square: targetSquare, type: 'horizon_rune', owner: casterColor, turnsRemaining: w24.duration ?? 4 });
      }
      summaryText = `${ability.name}! 5×5 Zaman Çöküşü ${hits} rakip taşı silip Ufuk Rünü bıraktı!`;
    } else if (w24.kind === 'transcendent_apex_stride') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextBoard[targetSquare] = casterPiece;
      delete nextBoard[casterSquare];
      affectedSquares.push(casterSquare, targetSquare);
      nextMarkers = nextMarkers.filter((m) => !(m.square === casterSquare && m.type === 'eternity_bastion'));
      nextMarkers.push({ square: casterSquare, type: 'eternity_bastion', owner: casterColor, turnsRemaining: w24.duration ?? 4 });
      let hits = 0;
      const maxK = w24.maxKills ?? 3;
      const candidates = [...new Set([...get3x3Zone(targetSquare), ...get3x3Zone(casterSquare)])];
      for (const zSq of candidates) {
        if (zSq === targetSquare) continue;
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ) && hits < maxK) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          hits++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Aşkın Milat Sıçrayışı yapıldı, ${hits} rakip silindi ve Ebedi Hisar bırakıldı!`;
    } else if (w24.kind === 'chain_lightning') {
      let hits = 0;
      const maxK = w24.maxKills ?? 3;
      const first = nextBoard[targetSquare];
      if (first && first.color === enemyColor && !isClassicKing(first)) {
        capturedPieces.push({ square: targetSquare, piece: first });
        delete nextBoard[targetSquare];
        affectedSquares.push(targetSquare);
        hits++;
      }
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const others = ALL_SQUARES.filter((sq) => {
        if (sq === targetSquare) return false;
        const occ = nextBoard[sq];
        return occ && occ.color === enemyColor && !isClassicKing(occ);
      }).sort((a, b) => {
        const ac = squareToCoords(a);
        const bc = squareToCoords(b);
        return Math.hypot(ac.col - tCol, ac.row - tRow) - Math.hypot(bc.col - tCol, bc.row - tRow);
      });
      for (const sq of others.slice(0, Math.max(0, maxK - hits))) {
        const occ = nextBoard[sq];
        if (occ) {
          capturedPieces.push({ square: sq, piece: occ });
          delete nextBoard[sq];
          affectedSquares.push(sq);
          hits++;
        }
      }
      summaryText = `${ability.name}! Zincirleme Kozmik Yıldırım ${hits} rakibi sildi!`;
    } else if (w24.kind === 'enemy_seal') {
      const target = nextBoard[targetSquare];
      if (target && target.color === enemyColor && !isClassicKing(target)) {
        affectedSquares.push(targetSquare);
        stunnedToAdd.push({ square: targetSquare, turnsRemaining: 3, reason: stunReason24 });
        for (const zSq of get3x3Zone(targetSquare)) {
          const foe = nextBoard[zSq];
          if (zSq !== targetSquare && foe && foe.color === enemyColor && !isClassicKing(foe)) {
            stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: stunReason24 });
            affectedSquares.push(zSq);
          }
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} ve çevresi mühürlendi!`;
    } else if (w24.kind === 'swap_strike') {
      const other = nextBoard[targetSquare];
      if (other && !isClassicKing(other)) {
        nextBoard[targetSquare] = casterPiece;
        nextBoard[casterSquare] = other;
        affectedSquares.push(casterSquare, targetSquare);
        if (other.color === enemyColor) {
          stunnedToAdd.push({ square: casterSquare, turnsRemaining: 2, reason: stunReason24 });
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} ile takas yapıldı!`;
    } else if (w24.kind === 'ray_3hit') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const dc = Math.sign(tCol - cCol);
      const dr = Math.sign(tRow - cRow);
      let hits = 0;
      const maxK = w24.maxKills ?? 3;
      if (dc !== 0 || dr !== 0) {
        for (let step = 1; step <= 7; step++) {
          const sq = coordsToSquare(cCol + dc * step, cRow + dr * step);
          if (!sq) break;
          affectedSquares.push(sq);
          const occ = nextBoard[sq];
          if (occ && occ.color === enemyColor && !isClassicKing(occ) && hits < maxK) {
            capturedPieces.push({ square: sq, piece: occ });
            delete nextBoard[sq];
            hits++;
          }
        }
      }
      summaryText = `${ability.name}! Delici 1040+ ışını ${hits} rakip taşı biçti!`;
    } else if (w24.kind === 'instant_stasis') {
      for (const sq of ALL_SQUARES) {
        const occ = nextBoard[sq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ)) {
          stunnedToAdd.push({ square: sq, turnsRemaining: 1, reason: 'bastion_stasis' });
          affectedSquares.push(sq);
        }
      }
      grantsTimeStopMoves = 1;
      summaryText = `${ability.name}! Tüm rakipler 1 tur donduruldu ve +1 ek hamle kazanıldı!`;
    } else if (w24.kind === 'instant_summon') {
      const summonId = w24.summonId ?? 'void_shade';
      const empties = get3x3Zone(casterSquare).filter((sq) => sq !== casterSquare && !nextBoard[sq]);
      let spawned = 0;
      for (const sq of empties.slice(0, 2)) {
        nextBoard[sq] = {
          kind: 'anime',
          color: casterColor,
          characterId: summonId,
        };
        affectedSquares.push(sq);
        spawned++;
      }
      summaryText = `${ability.name}! ${spawned} dost müttefik çağrıldı!`;
    }
    return {
      ok: true,
      nextBoard,
      nextTurn: grantsTimeStopMoves > 0 ? casterColor : enemyColor,
      nextMarkers,
      affectedSquares,
      capturedPieces,
      stunnedToAdd,
      grantsTimeStopMoves: grantsTimeStopMoves > 0 ? grantsTimeStopMoves : undefined,
      summaryText,
    };
  }

  const w23 = WAVE23_ABILITY_EFFECTS[ability.id];
  if (w23) {
    const stunReason23 = w23.stunReason ?? 'eclipse_bind';
    if (w23.kind === 'omni_eclipse_burst' || w23.kind === 'singularity_nova') {
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const starSquares: Square[] = [targetSquare];
      for (const d of ORTHO_DIRS) {
        for (let step = 1; step <= 4; step++) {
          const sq = coordsToSquare(tCol + d.dc * step, tRow + d.dr * step);
          if (sq) starSquares.push(sq);
        }
      }
      for (const d of DIAG_DIRS) {
        for (let step = 1; step <= 4; step++) {
          const sq = coordsToSquare(tCol + d.dc * step, tRow + d.dr * step);
          if (sq) starSquares.push(sq);
        }
      }
      let hits = 0;
      const maxK = w23.maxKills ?? 5;
      for (const sq of starSquares) {
        affectedSquares.push(sq);
        const occ = nextBoard[sq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: sq, piece: occ });
          delete nextBoard[sq];
          hits++;
        } else {
          stunnedToAdd.push({ square: sq, turnsRemaining: 2, reason: 'eclipse_bind' });
        }
      }
      if (!nextBoard[targetSquare]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'eclipse_rune'));
        nextMarkers.push({ square: targetSquare, type: 'eclipse_rune', owner: casterColor, turnsRemaining: w23.duration ?? 3 });
      }
      summaryText = `${ability.name}! Aşkın Tutulma Dalgası ${hits} rakip taşı silip rün bıraktı!`;
    } else if (w23.kind === 'astral_sanctuary_wall' || w23.kind === 'sovereign_citadel') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'astral_bulwark'));
      nextMarkers.push({ square: targetSquare, type: 'astral_bulwark', owner: casterColor, turnsRemaining: w23.duration ?? 4 });
      const curCaster = nextBoard[casterSquare];
      if (curCaster && (curCaster.infectedTurns || curCaster.soulMarkTurns || curCaster.pestilenceMarked)) {
        nextBoard[casterSquare] = { ...curCaster, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
      }
      let shielded = 0;
      let stunned = 0;
      for (const zSq of get3x3Zone(targetSquare)) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ) continue;
        if (occ.color === casterColor && occ.kind === 'anime') {
          nextBoard[zSq] = {
            ...occ,
            infectedTurns: undefined,
            soulMarkTurns: undefined,
            pestilenceMarked: false,
            counterShields: Math.min(4, (occ.counterShields ?? 0) + 1),
          };
          shielded++;
        } else if (occ.color === enemyColor && !isClassicKing(occ) && stunned < 2) {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: 'bulwark_stasis' });
          stunned++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Astral Burç kuruldu (${shielded} müttefike kalkan)!`;
    } else if (w23.kind === 'reality_fracture_pull' || w23.kind === 'chrono_abyss_collapse') {
      const zone = get5x5Zone(targetSquare);
      let hits = 0;
      const maxK = w23.maxKills ?? 4;
      for (const zSq of zone) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          hits++;
        } else {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: 'eclipse_bind' });
        }
      }
      if (!nextBoard[targetSquare]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'eclipse_rune'));
        nextMarkers.push({ square: targetSquare, type: 'eclipse_rune', owner: casterColor, turnsRemaining: w23.duration ?? 3 });
      }
      summaryText = `${ability.name}! 5×5 Gerçeklik Çatlağı ${hits} rakip taşı silip tutulma rünü bıraktı!`;
    } else if (w23.kind === 'zenith_rift_stride' || w23.kind === 'omega_horizon_blink') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextBoard[targetSquare] = casterPiece;
      delete nextBoard[casterSquare];
      affectedSquares.push(casterSquare, targetSquare);
      nextMarkers = nextMarkers.filter((m) => !(m.square === casterSquare && m.type === 'astral_bulwark'));
      nextMarkers.push({ square: casterSquare, type: 'astral_bulwark', owner: casterColor, turnsRemaining: w23.duration ?? 4 });
      let hits = 0;
      const maxK = w23.maxKills ?? 3;
      const candidates = [...new Set([...get3x3Zone(targetSquare), ...get3x3Zone(casterSquare)])];
      for (const zSq of candidates) {
        if (zSq === targetSquare) continue;
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ) && hits < maxK) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          hits++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Zenith Sıçrayışı yapıldı, ${hits} rakip silindi ve Astral Burç bırakıldı!`;
    } else if (w23.kind === 'chain_lightning') {
      let hits = 0;
      const maxK = w23.maxKills ?? 3;
      const first = nextBoard[targetSquare];
      if (first && first.color === enemyColor && !isClassicKing(first)) {
        capturedPieces.push({ square: targetSquare, piece: first });
        delete nextBoard[targetSquare];
        affectedSquares.push(targetSquare);
        hits++;
      }
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const others = ALL_SQUARES.filter((sq) => {
        if (sq === targetSquare) return false;
        const occ = nextBoard[sq];
        return occ && occ.color === enemyColor && !isClassicKing(occ);
      }).sort((a, b) => {
        const ac = squareToCoords(a);
        const bc = squareToCoords(b);
        return Math.hypot(ac.col - tCol, ac.row - tRow) - Math.hypot(bc.col - tCol, bc.row - tRow);
      });
      for (const sq of others.slice(0, Math.max(0, maxK - hits))) {
        const occ = nextBoard[sq];
        if (occ) {
          capturedPieces.push({ square: sq, piece: occ });
          delete nextBoard[sq];
          affectedSquares.push(sq);
          hits++;
        }
      }
      summaryText = `${ability.name}! Zincirleme tutulma yıldırımı ${hits} rakibi sildi!`;
    } else if (w23.kind === 'enemy_seal') {
      const target = nextBoard[targetSquare];
      if (target && target.color === enemyColor && !isClassicKing(target)) {
        affectedSquares.push(targetSquare);
        stunnedToAdd.push({ square: targetSquare, turnsRemaining: 3, reason: stunReason23 });
        for (const zSq of get3x3Zone(targetSquare)) {
          const foe = nextBoard[zSq];
          if (zSq !== targetSquare && foe && foe.color === enemyColor && !isClassicKing(foe)) {
            stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: stunReason23 });
            affectedSquares.push(zSq);
          }
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} ve çevresi mühürlendi!`;
    } else if (w23.kind === 'swap_strike') {
      const other = nextBoard[targetSquare];
      if (other && !isClassicKing(other)) {
        nextBoard[targetSquare] = casterPiece;
        nextBoard[casterSquare] = other;
        affectedSquares.push(casterSquare, targetSquare);
        if (other.color === enemyColor) {
          stunnedToAdd.push({ square: casterSquare, turnsRemaining: 2, reason: stunReason23 });
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} ile takas yapıldı!`;
    } else if (w23.kind === 'ray_3hit') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const dc = Math.sign(tCol - cCol);
      const dr = Math.sign(tRow - cRow);
      let hits = 0;
      const maxK = w23.maxKills ?? 3;
      if (dc !== 0 || dr !== 0) {
        for (let step = 1; step <= 7; step++) {
          const sq = coordsToSquare(cCol + dc * step, cRow + dr * step);
          if (!sq) break;
          affectedSquares.push(sq);
          const occ = nextBoard[sq];
          if (occ && occ.color === enemyColor && !isClassicKing(occ) && hits < maxK) {
            capturedPieces.push({ square: sq, piece: occ });
            delete nextBoard[sq];
            hits++;
          }
        }
      }
      summaryText = `${ability.name}! Delici aşkın ışın ${hits} rakip taşı biçti!`;
    } else if (w23.kind === 'instant_stasis') {
      for (const sq of ALL_SQUARES) {
        const occ = nextBoard[sq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ)) {
          stunnedToAdd.push({ square: sq, turnsRemaining: 1, reason: 'bulwark_stasis' });
          affectedSquares.push(sq);
        }
      }
      grantsTimeStopMoves = 1;
      summaryText = `${ability.name}! Tüm rakipler 1 tur donduruldu ve +1 ek hamle kazanıldı!`;
    } else if (w23.kind === 'instant_summon') {
      const summonId = w23.summonId ?? 'void_shade';
      const empties = get3x3Zone(casterSquare).filter((sq) => sq !== casterSquare && !nextBoard[sq]);
      let spawned = 0;
      for (const sq of empties.slice(0, 2)) {
        nextBoard[sq] = {
          kind: 'anime',
          color: casterColor,
          characterId: summonId,
        };
        affectedSquares.push(sq);
        spawned++;
      }
      summaryText = `${ability.name}! ${spawned} dost müttefik çağrıldı!`;
    }
    return {
      ok: true,
      nextBoard,
      nextTurn: grantsTimeStopMoves > 0 ? casterColor : enemyColor,
      nextMarkers,
      affectedSquares,
      capturedPieces,
      stunnedToAdd,
      grantsTimeStopMoves: grantsTimeStopMoves > 0 ? grantsTimeStopMoves : undefined,
      summaryText,
    };
  }

  const w22 = WAVE22_ABILITY_EFFECTS[ability.id];
  if (w22) {
    const stunReason22 = w22.stunReason ?? 'singularity_bind';
    if (w22.kind === 'singularity_nova' || w22.kind === 'infinity_cataclysm') {
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const starSquares: Square[] = [targetSquare];
      for (const d of ORTHO_DIRS) {
        for (let step = 1; step <= 4; step++) {
          const sq = coordsToSquare(tCol + d.dc * step, tRow + d.dr * step);
          if (sq) starSquares.push(sq);
        }
      }
      for (const d of DIAG_DIRS) {
        for (let step = 1; step <= 3; step++) {
          const sq = coordsToSquare(tCol + d.dc * step, tRow + d.dr * step);
          if (sq) starSquares.push(sq);
        }
      }
      let hits = 0;
      const maxK = w22.maxKills ?? 4;
      for (const sq of starSquares) {
        affectedSquares.push(sq);
        const occ = nextBoard[sq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: sq, piece: occ });
          delete nextBoard[sq];
          hits++;
        } else {
          stunnedToAdd.push({ square: sq, turnsRemaining: 2, reason: 'singularity_bind' });
        }
      }
      if (!nextBoard[targetSquare]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'singularity_seal'));
        nextMarkers.push({ square: targetSquare, type: 'singularity_seal', owner: casterColor, turnsRemaining: w22.duration ?? 3 });
      }
      summaryText = `${ability.name}! Mutlak Tekillik Novası ${hits} rakip taşı silip mühür bıraktı!`;
    } else if (w22.kind === 'sovereign_citadel' || w22.kind === 'apex_aegis_dome') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'sovereign_bastion'));
      nextMarkers.push({ square: targetSquare, type: 'sovereign_bastion', owner: casterColor, turnsRemaining: w22.duration ?? 4 });
      const curCaster = nextBoard[casterSquare];
      if (curCaster && (curCaster.infectedTurns || curCaster.soulMarkTurns || curCaster.pestilenceMarked)) {
        nextBoard[casterSquare] = { ...curCaster, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
      }
      let shielded = 0;
      let stunned = 0;
      for (const zSq of get3x3Zone(targetSquare)) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ) continue;
        if (occ.color === casterColor && occ.kind === 'anime') {
          nextBoard[zSq] = {
            ...occ,
            infectedTurns: undefined,
            soulMarkTurns: undefined,
            pestilenceMarked: false,
            counterShields: Math.min(3, (occ.counterShields ?? 0) + 1),
          };
          shielded++;
        } else if (occ.color === enemyColor && !isClassicKing(occ) && stunned < 2) {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: 'citadel_freeze' });
          stunned++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Egemen Hisar kuruldu (${shielded} müttefike kalkan)!`;
    } else if (w22.kind === 'chrono_abyss_collapse' || w22.kind === 'eclipse_rift_pull') {
      const zone = get5x5Zone(targetSquare);
      let hits = 0;
      const maxK = w22.maxKills ?? 4;
      for (const zSq of zone) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          hits++;
        } else {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: 'singularity_bind' });
        }
      }
      if (!nextBoard[targetSquare]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'singularity_seal'));
        nextMarkers.push({ square: targetSquare, type: 'singularity_seal', owner: casterColor, turnsRemaining: w22.duration ?? 3 });
      }
      summaryText = `${ability.name}! 5×5 Zaman Uçurumu ${hits} rakip taşı silip tekillik mührü bıraktı!`;
    } else if (w22.kind === 'omega_horizon_blink' || w22.kind === 'transcend_warp') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextBoard[targetSquare] = casterPiece;
      delete nextBoard[casterSquare];
      affectedSquares.push(casterSquare, targetSquare);
      nextMarkers = nextMarkers.filter((m) => !(m.square === casterSquare && m.type === 'sovereign_bastion'));
      nextMarkers.push({ square: casterSquare, type: 'sovereign_bastion', owner: casterColor, turnsRemaining: w22.duration ?? 4 });
      let hits = 0;
      const maxK = w22.maxKills ?? 2;
      const candidates = [...new Set([...get3x3Zone(targetSquare), ...get3x3Zone(casterSquare)])];
      for (const zSq of candidates) {
        if (zSq === targetSquare) continue;
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ) && hits < maxK) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          hits++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Omega Ufuk Sıçrayışı yapıldı, ${hits} rakip silindi ve Egemen Hisar bırakıldı!`;
    } else if (w22.kind === 'chain_lightning') {
      let hits = 0;
      const maxK = w22.maxKills ?? 3;
      const first = nextBoard[targetSquare];
      if (first && first.color === enemyColor && !isClassicKing(first)) {
        affectedSquares.push(targetSquare);
        capturedPieces.push({ square: targetSquare, piece: first });
        delete nextBoard[targetSquare];
        hits++;
      }
      const rest = ALL_SQUARES.filter((sq) => {
        const occ = nextBoard[sq];
        return occ && occ.color === enemyColor && !isClassicKing(occ);
      });
      for (const sq of rest) {
        if (hits >= maxK) break;
        const occ = nextBoard[sq];
        if (!occ) continue;
        affectedSquares.push(sq);
        capturedPieces.push({ square: sq, piece: occ });
        delete nextBoard[sq];
        hits++;
      }
      summaryText = `${ability.name}! Zincirleme enerji ${hits} rakip taşı vurdu!`;
    } else if (w22.kind === 'swap_strike') {
      const targetOcc = nextBoard[targetSquare];
      if (!targetOcc || isClassicKing(targetOcc)) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextBoard[targetSquare] = casterPiece;
      nextBoard[casterSquare] = targetOcc;
      affectedSquares.push(casterSquare, targetSquare);
      if (targetOcc.color === enemyColor) {
        stunnedToAdd.push({ square: casterSquare, turnsRemaining: 2, reason: stunReason22 });
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} ile yer değiştirildi ve çevresi kilitlendi!`;
    } else if (w22.kind === 'ray_3hit') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const dc = Math.sign(tCol - cCol);
      const dr = Math.sign(tRow - cRow);
      let hits = 0;
      const maxK = w22.maxKills ?? 3;
      if (dc !== 0 || dr !== 0) {
        for (let step = 1; step <= 7; step++) {
          const sq = coordsToSquare(cCol + dc * step, cRow + dr * step);
          if (!sq) break;
          affectedSquares.push(sq);
          const occ = nextBoard[sq];
          if (occ && occ.color === enemyColor && !isClassicKing(occ) && hits < maxK) {
            capturedPieces.push({ square: sq, piece: occ });
            delete nextBoard[sq];
            hits++;
          }
        }
      }
      summaryText = `${ability.name}! Hat kesişi ${hits} rakip taşı biçti!`;
    } else if (w22.kind === 'enemy_seal') {
      const occ = nextBoard[targetSquare];
      if (occ && occ.color === enemyColor && !isClassicKing(occ)) {
        nextBoard[targetSquare] = { ...occ, counterShields: 0 };
        stunnedToAdd.push({ square: targetSquare, turnsRemaining: 2, reason: stunReason22 });
        affectedSquares.push(targetSquare);
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesindeki rakibin kalkanı kırıldı ve 2 tur kilitlendi!`;
    } else if (w22.kind === 'instant_stasis') {
      for (const sq of ALL_SQUARES) {
        const occ = nextBoard[sq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ)) {
          stunnedToAdd.push({ square: sq, turnsRemaining: 1, reason: stunReason22 });
          affectedSquares.push(sq);
        }
      }
      grantsTimeStopMoves = 1;
      summaryText = `${ability.name}! Tüm rakipler 1 tur donduruldu ve +1 ek hamle kazanıldı!`;
    } else if (w22.kind === 'instant_summon') {
      const summonId = w22.summonId ?? 'void_shade';
      const empties = get3x3Zone(casterSquare).filter((sq) => sq !== casterSquare && !nextBoard[sq]);
      let spawned = 0;
      for (const sq of empties.slice(0, 2)) {
        nextBoard[sq] = {
          kind: 'anime',
          color: casterColor,
          characterId: summonId,
        };
        affectedSquares.push(sq);
        spawned++;
      }
      summaryText = `${ability.name}! ${spawned} dost müttefik çağrıldı!`;
    }
    return {
      ok: true,
      nextBoard,
      nextTurn: grantsTimeStopMoves > 0 ? casterColor : enemyColor,
      nextMarkers,
      affectedSquares,
      capturedPieces,
      stunnedToAdd,
      grantsTimeStopMoves: grantsTimeStopMoves > 0 ? grantsTimeStopMoves : undefined,
      summaryText,
    };
  }

  const w21 = WAVE21_ABILITY_EFFECTS[ability.id];
  if (w21) {
    const stunReason21 = w21.stunReason ?? 'infinity_lock';
    if (w21.kind === 'infinity_cataclysm' || w21.kind === 'eternity_nova' || w21.kind === 'imperial_superburst') {
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const starSquares: Square[] = [targetSquare];
      for (const d of ORTHO_DIRS) {
        for (let step = 1; step <= 4; step++) {
          const sq = coordsToSquare(tCol + d.dc * step, tRow + d.dr * step);
          if (sq) starSquares.push(sq);
        }
      }
      for (const d of DIAG_DIRS) {
        for (let step = 1; step <= 3; step++) {
          const sq = coordsToSquare(tCol + d.dc * step, tRow + d.dr * step);
          if (sq) starSquares.push(sq);
        }
      }
      let hits = 0;
      const maxK = w21.maxKills ?? 4;
      for (const sq of starSquares) {
        affectedSquares.push(sq);
        const occ = nextBoard[sq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: sq, piece: occ });
          delete nextBoard[sq];
          hits++;
        } else {
          stunnedToAdd.push({ square: sq, turnsRemaining: 2, reason: 'infinity_lock' });
        }
      }
      if (!nextBoard[targetSquare]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'infinity_sigil'));
        nextMarkers.push({ square: targetSquare, type: 'infinity_sigil', owner: casterColor, turnsRemaining: w21.duration ?? 3 });
      }
      summaryText = `${ability.name}! Sonsuzluk Yıkımı ${hits} rakip taşı silip mühür bıraktı!`;
    } else if (w21.kind === 'apex_aegis_dome' || w21.kind === 'omega_sanctuary' || w21.kind === 'chrono_sanctum') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'apex_dome'));
      nextMarkers.push({ square: targetSquare, type: 'apex_dome', owner: casterColor, turnsRemaining: w21.duration ?? 4 });
      const curCaster = nextBoard[casterSquare];
      if (curCaster && (curCaster.infectedTurns || curCaster.soulMarkTurns || curCaster.pestilenceMarked)) {
        nextBoard[casterSquare] = { ...curCaster, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
      }
      let shielded = 0;
      let stunned = 0;
      for (const zSq of get3x3Zone(targetSquare)) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ) continue;
        if (occ.color === casterColor && occ.kind === 'anime') {
          nextBoard[zSq] = {
            ...occ,
            infectedTurns: undefined,
            soulMarkTurns: undefined,
            pestilenceMarked: false,
            counterShields: Math.min(3, (occ.counterShields ?? 0) + 1),
          };
          shielded++;
        } else if (occ.color === enemyColor && !isClassicKing(occ) && stunned < 2) {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: 'dome_stasis' });
          stunned++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Apex Kalkan Kubbesi kuruldu (${shielded} müttefike kalkan)!`;
    } else if (w21.kind === 'eclipse_rift_pull' || w21.kind === 'oblivion_cascade' || w21.kind === 'singularity_pull') {
      const zone = get5x5Zone(targetSquare);
      let hits = 0;
      const maxK = w21.maxKills ?? 4;
      for (const zSq of zone) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          hits++;
        } else {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: 'infinity_lock' });
        }
      }
      if (!nextBoard[targetSquare]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'infinity_sigil'));
        nextMarkers.push({ square: targetSquare, type: 'infinity_sigil', owner: casterColor, turnsRemaining: w21.duration ?? 3 });
      }
      summaryText = `${ability.name}! 5×5 Tutulma Yarığı ${hits} rakip taşı silip sonsuzluk mührü bıraktı!`;
    } else if (w21.kind === 'transcend_warp' || w21.kind === 'phase_ascension' || w21.kind === 'star_blink') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextBoard[targetSquare] = casterPiece;
      delete nextBoard[casterSquare];
      affectedSquares.push(casterSquare, targetSquare);
      nextMarkers = nextMarkers.filter((m) => !(m.square === casterSquare && m.type === 'apex_dome'));
      nextMarkers.push({ square: casterSquare, type: 'apex_dome', owner: casterColor, turnsRemaining: w21.duration ?? 4 });
      let hits = 0;
      const maxK = w21.maxKills ?? 2;
      const candidates = [...new Set([...get3x3Zone(targetSquare), ...get3x3Zone(casterSquare)])];
      for (const zSq of candidates) {
        if (zSq === targetSquare) continue;
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ) && hits < maxK) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          hits++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Aşkın Sıçrayış yapıldı, ${hits} rakip silindi ve Apex Kubbesi bırakıldı!`;
    } else if (w21.kind === 'chain_lightning') {
      let hits = 0;
      const maxK = w21.maxKills ?? 3;
      const first = nextBoard[targetSquare];
      if (first && first.color === enemyColor && !isClassicKing(first)) {
        affectedSquares.push(targetSquare);
        capturedPieces.push({ square: targetSquare, piece: first });
        delete nextBoard[targetSquare];
        hits++;
      }
      const rest = ALL_SQUARES.filter((sq) => {
        const occ = nextBoard[sq];
        return occ && occ.color === enemyColor && !isClassicKing(occ);
      });
      for (const sq of rest) {
        if (hits >= maxK) break;
        const occ = nextBoard[sq];
        if (!occ) continue;
        affectedSquares.push(sq);
        capturedPieces.push({ square: sq, piece: occ });
        delete nextBoard[sq];
        hits++;
      }
      summaryText = `${ability.name}! Zincirleme enerji ${hits} rakip taşı vurdu!`;
    } else if (w21.kind === 'swap_strike') {
      const targetOcc = nextBoard[targetSquare];
      if (!targetOcc || isClassicKing(targetOcc)) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextBoard[targetSquare] = casterPiece;
      nextBoard[casterSquare] = targetOcc;
      affectedSquares.push(casterSquare, targetSquare);
      if (targetOcc.color === enemyColor) {
        stunnedToAdd.push({ square: casterSquare, turnsRemaining: 2, reason: stunReason21 });
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} ile yer değiştirildi ve çevresi kilitlendi!`;
    } else if (w21.kind === 'ray_3hit') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const dc = Math.sign(tCol - cCol);
      const dr = Math.sign(tRow - cRow);
      let hits = 0;
      const maxK = w21.maxKills ?? 3;
      if (dc !== 0 || dr !== 0) {
        for (let step = 1; step <= 7; step++) {
          const sq = coordsToSquare(cCol + dc * step, cRow + dr * step);
          if (!sq) break;
          affectedSquares.push(sq);
          const occ = nextBoard[sq];
          if (occ && occ.color === enemyColor && !isClassicKing(occ) && hits < maxK) {
            capturedPieces.push({ square: sq, piece: occ });
            delete nextBoard[sq];
            hits++;
          }
        }
      }
      summaryText = `${ability.name}! Hat kesişi ${hits} rakip taşı biçti!`;
    } else if (w21.kind === 'enemy_seal') {
      const occ = nextBoard[targetSquare];
      if (occ && occ.color === enemyColor && !isClassicKing(occ)) {
        nextBoard[targetSquare] = { ...occ, counterShields: 0 };
        stunnedToAdd.push({ square: targetSquare, turnsRemaining: 2, reason: stunReason21 });
        affectedSquares.push(targetSquare);
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesindeki rakibin kalkanı kırıldı ve 2 tur kilitlendi!`;
    } else if (w21.kind === 'instant_stasis') {
      for (const sq of ALL_SQUARES) {
        const occ = nextBoard[sq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ)) {
          stunnedToAdd.push({ square: sq, turnsRemaining: 1, reason: stunReason21 });
          affectedSquares.push(sq);
        }
      }
      grantsTimeStopMoves = 1;
      summaryText = `${ability.name}! Tüm rakipler 1 tur donduruldu ve +1 ek hamle kazanıldı!`;
    } else if (w21.kind === 'instant_summon') {
      const summonId = w21.summonId ?? 'void_shade';
      const empties = get3x3Zone(casterSquare).filter((sq) => sq !== casterSquare && !nextBoard[sq]);
      let spawned = 0;
      for (const sq of empties.slice(0, 2)) {
        nextBoard[sq] = {
          kind: 'anime',
          color: casterColor,
          characterId: summonId,
        };
        affectedSquares.push(sq);
        spawned++;
      }
      summaryText = `${ability.name}! ${spawned} dost müttefik çağrıldı!`;
    }
    return {
      ok: true,
      nextBoard,
      nextTurn: grantsTimeStopMoves > 0 ? casterColor : enemyColor,
      nextMarkers,
      affectedSquares,
      capturedPieces,
      stunnedToAdd,
      grantsTimeStopMoves: grantsTimeStopMoves > 0 ? grantsTimeStopMoves : undefined,
      summaryText,
    };
  }

  const w20 = WAVE20_ABILITY_EFFECTS[ability.id];
  if (w20) {
    const stunReason20 = w20.stunReason ?? 'eternity_lock';
    if (w20.kind === 'eternity_nova' || w20.kind === 'imperial_superburst') {
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const starSquares: Square[] = [targetSquare];
      for (const d of ORTHO_DIRS) {
        for (let step = 1; step <= 4; step++) {
          const sq = coordsToSquare(tCol + d.dc * step, tRow + d.dr * step);
          if (sq) starSquares.push(sq);
        }
      }
      for (const d of DIAG_DIRS) {
        for (let step = 1; step <= 3; step++) {
          const sq = coordsToSquare(tCol + d.dc * step, tRow + d.dr * step);
          if (sq) starSquares.push(sq);
        }
      }
      let hits = 0;
      const maxK = w20.maxKills ?? 4;
      for (const sq of starSquares) {
        affectedSquares.push(sq);
        const occ = nextBoard[sq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: sq, piece: occ });
          delete nextBoard[sq];
          hits++;
        } else {
          stunnedToAdd.push({ square: sq, turnsRemaining: 2, reason: 'eternity_lock' });
        }
      }
      if (!nextBoard[targetSquare]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'eternity_brand'));
        nextMarkers.push({ square: targetSquare, type: 'eternity_brand', owner: casterColor, turnsRemaining: 3 });
      }
      summaryText = `${ability.name}! Ebediyet Yıldız Patlaması ${hits} rakip taşı silip damga bıraktı!`;
    } else if (w20.kind === 'omega_sanctuary' || w20.kind === 'chrono_sanctum') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'omega_sanctuary'));
      nextMarkers.push({ square: targetSquare, type: 'omega_sanctuary', owner: casterColor, turnsRemaining: 4 });
      const curCaster = nextBoard[casterSquare];
      if (curCaster && (curCaster.infectedTurns || curCaster.soulMarkTurns || curCaster.pestilenceMarked)) {
        nextBoard[casterSquare] = { ...curCaster, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
      }
      let shielded = 0;
      let stunned = 0;
      for (const zSq of get3x3Zone(targetSquare)) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ) continue;
        if (occ.color === casterColor && occ.kind === 'anime') {
          nextBoard[zSq] = {
            ...occ,
            infectedTurns: undefined,
            soulMarkTurns: undefined,
            pestilenceMarked: false,
            counterShields: Math.min(3, (occ.counterShields ?? 0) + 1),
          };
          shielded++;
        } else if (occ.color === enemyColor && !isClassicKing(occ) && stunned < 2) {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: 'sanctuary_freeze' });
          stunned++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Omega Mabedi kuruldu (${shielded} müttefike kalkan)!`;
    } else if (w20.kind === 'oblivion_cascade' || w20.kind === 'singularity_pull' || w20.kind === 'abyss_collapse') {
      const zone = get5x5Zone(targetSquare);
      let hits = 0;
      const maxK = w20.maxKills ?? 4;
      for (const zSq of zone) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          hits++;
        } else {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: 'eternity_lock' });
        }
      }
      if (!nextBoard[targetSquare]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'eternity_brand'));
        nextMarkers.push({ square: targetSquare, type: 'eternity_brand', owner: casterColor, turnsRemaining: 3 });
      }
      summaryText = `${ability.name}! 5×5 Hiçlik Şelalesi ${hits} rakip taşı silip ebediyet damgası bıraktı!`;
    } else if (w20.kind === 'phase_ascension' || w20.kind === 'star_blink') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextBoard[targetSquare] = casterPiece;
      delete nextBoard[casterSquare];
      affectedSquares.push(casterSquare, targetSquare);
      nextMarkers = nextMarkers.filter((m) => !(m.square === casterSquare && m.type === 'omega_sanctuary'));
      nextMarkers.push({ square: casterSquare, type: 'omega_sanctuary', owner: casterColor, turnsRemaining: 4 });
      let hits = 0;
      const maxK = w20.maxKills ?? 2;
      const candidates = [...new Set([...get3x3Zone(targetSquare), ...get3x3Zone(casterSquare)])];
      for (const zSq of candidates) {
        if (zSq === targetSquare) continue;
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ) && hits < maxK) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          hits++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Faz Yükselişi yapıldı, ${hits} rakip silindi ve Omega Mabedi bırakıldı!`;
    } else if (w20.kind === 'galaxia_spiral' || w20.kind === 'supernova_cross') {
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      let hits = 0;
      const maxK = w20.maxKills ?? 3;
      const pts: Square[] = [];
      for (const d of [...ORTHO_DIRS, ...DIAG_DIRS]) {
        for (let step = 1; step <= 3; step++) {
          const sq = coordsToSquare(tCol + d.dc * step, tRow + d.dr * step);
          if (sq) pts.push(sq);
        }
      }
      for (const sq of pts) {
        affectedSquares.push(sq);
        const occ = nextBoard[sq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: sq, piece: occ });
          delete nextBoard[sq];
          hits++;
        } else {
          stunnedToAdd.push({ square: sq, turnsRemaining: 1, reason: 'eternity_lock' });
        }
      }
      summaryText = `${ability.name}! Kozmik dalga ${hits} rakip taşı silip süpürdü!`;
    } else if (w20.kind === 'chain_lightning') {
      let hits = 0;
      const maxK = w20.maxKills ?? 3;
      const first = nextBoard[targetSquare];
      if (first && first.color === enemyColor && !isClassicKing(first)) {
        affectedSquares.push(targetSquare);
        capturedPieces.push({ square: targetSquare, piece: first });
        delete nextBoard[targetSquare];
        hits++;
      }
      const rest = ALL_SQUARES.filter((sq) => {
        const occ = nextBoard[sq];
        return occ && occ.color === enemyColor && !isClassicKing(occ);
      });
      for (const sq of rest) {
        if (hits >= maxK) break;
        const occ = nextBoard[sq];
        if (!occ) continue;
        affectedSquares.push(sq);
        capturedPieces.push({ square: sq, piece: occ });
        delete nextBoard[sq];
        hits++;
      }
      summaryText = `${ability.name}! Zincirleme enerji ${hits} rakip taşı vurdu!`;
    } else if (w20.kind === 'swap_strike') {
      const targetOcc = nextBoard[targetSquare];
      if (!targetOcc || isClassicKing(targetOcc)) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextBoard[targetSquare] = casterPiece;
      nextBoard[casterSquare] = targetOcc;
      affectedSquares.push(casterSquare, targetSquare);
      if (targetOcc.color === enemyColor) {
        stunnedToAdd.push({ square: casterSquare, turnsRemaining: 2, reason: stunReason20 });
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} ile yer değiştirildi ve çevresi kilitlendi!`;
    } else if (w20.kind === 'ray_3hit' || w20.kind === 'diagonal_nova') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const dc = Math.sign(tCol - cCol);
      const dr = Math.sign(tRow - cRow);
      let hits = 0;
      const maxK = w20.maxKills ?? 3;
      if (dc !== 0 || dr !== 0) {
        for (let step = 1; step <= 7; step++) {
          const sq = coordsToSquare(cCol + dc * step, cRow + dr * step);
          if (!sq) break;
          affectedSquares.push(sq);
          const occ = nextBoard[sq];
          if (occ && occ.color === enemyColor && !isClassicKing(occ) && hits < maxK) {
            capturedPieces.push({ square: sq, piece: occ });
            delete nextBoard[sq];
            hits++;
          }
        }
      }
      summaryText = `${ability.name}! Hat kesişi ${hits} rakip taşı biçti!`;
    } else if (w20.kind === 'enemy_seal') {
      const occ = nextBoard[targetSquare];
      if (occ && occ.color === enemyColor && !isClassicKing(occ)) {
        nextBoard[targetSquare] = { ...occ, counterShields: 0 };
        stunnedToAdd.push({ square: targetSquare, turnsRemaining: 2, reason: stunReason20 });
        affectedSquares.push(targetSquare);
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesindeki rakibin kalkanı kırıldı ve 2 tur kilitlendi!`;
    } else if (w20.kind === 'instant_stasis') {
      for (const sq of ALL_SQUARES) {
        const occ = nextBoard[sq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ)) {
          stunnedToAdd.push({ square: sq, turnsRemaining: 1, reason: stunReason20 });
          affectedSquares.push(sq);
        }
      }
      grantsTimeStopMoves = 1;
      summaryText = `${ability.name}! Tüm rakipler 1 tur donduruldu ve +1 ek hamle kazanıldı!`;
    } else if (w20.kind === 'instant_summon') {
      const summonId = w20.summonId ?? 'void_shade';
      const empties = get3x3Zone(casterSquare).filter((sq) => sq !== casterSquare && !nextBoard[sq]);
      let spawned = 0;
      for (const sq of empties.slice(0, 2)) {
        nextBoard[sq] = {
          kind: 'anime',
          color: casterColor,
          characterId: summonId,
        };
        affectedSquares.push(sq);
        spawned++;
      }
      summaryText = `${ability.name}! ${spawned} yardımcı savaşçı çağrıldı!`;
    }
    return {
      ok: true,
      nextBoard,
      nextTurn: grantsTimeStopMoves > 0 ? casterColor : enemyColor,
      nextMarkers,
      affectedSquares,
      capturedPieces,
      stunnedToAdd,
      grantsTimeStopMoves: grantsTimeStopMoves > 0 ? grantsTimeStopMoves : undefined,
      summaryText,
    };
  }

  const w19 = WAVE19_ABILITY_EFFECTS[ability.id];
  if (w19) {
    const stunReason = w19.stunReason ?? 'imperial_lock';
    if (w19.kind === 'imperial_superburst') {
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const starSquares: Square[] = [targetSquare];
      for (const d of ORTHO_DIRS) {
        for (let step = 1; step <= 3; step++) {
          const sq = coordsToSquare(tCol + d.dc * step, tRow + d.dr * step);
          if (sq) starSquares.push(sq);
        }
      }
      for (const d of DIAG_DIRS) {
        for (let step = 1; step <= 2; step++) {
          const sq = coordsToSquare(tCol + d.dc * step, tRow + d.dr * step);
          if (sq) starSquares.push(sq);
        }
      }
      let hits = 0;
      const maxK = w19.maxKills ?? 3;
      for (const sq of starSquares) {
        affectedSquares.push(sq);
        const occ = nextBoard[sq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: sq, piece: occ });
          delete nextBoard[sq];
          hits++;
        } else {
          stunnedToAdd.push({ square: sq, turnsRemaining: 2, reason: 'imperial_lock' });
        }
      }
      if (!nextBoard[targetSquare]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'imperial_seal'));
        nextMarkers.push({ square: targetSquare, type: 'imperial_seal', owner: casterColor, turnsRemaining: 3 });
      }
      summaryText = `${ability.name}! İmparatorluk Yıldız Patlaması ${hits} rakip taşı silip mühür bıraktı!`;
    } else if (w19.kind === 'chrono_sanctum') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'chrono_sanctum'));
      nextMarkers.push({ square: targetSquare, type: 'chrono_sanctum', owner: casterColor, turnsRemaining: 3 });
      const curCaster = nextBoard[casterSquare];
      if (curCaster && (curCaster.infectedTurns || curCaster.soulMarkTurns || curCaster.pestilenceMarked)) {
        nextBoard[casterSquare] = { ...curCaster, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
      }
      let shielded = 0;
      let stunned = 0;
      for (const zSq of get3x3Zone(targetSquare)) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ) continue;
        if (occ.color === casterColor && occ.kind === 'anime') {
          nextBoard[zSq] = {
            ...occ,
            infectedTurns: undefined,
            soulMarkTurns: undefined,
            pestilenceMarked: false,
            counterShields: Math.min(3, (occ.counterShields ?? 0) + 1),
          };
          shielded++;
        } else if (occ.color === enemyColor && !isClassicKing(occ) && stunned < 1) {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: 'imperial_lock' });
          stunned++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Zaman Mabedi kuruldu (${shielded} müttefike kalkan)!`;
    } else if (w19.kind === 'singularity_pull') {
      const zone = get5x5Zone(targetSquare);
      let hits = 0;
      const maxK = w19.maxKills ?? 3;
      for (const zSq of zone) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          hits++;
        } else {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: 'imperial_lock' });
        }
      }
      if (!nextBoard[targetSquare]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'imperial_seal'));
        nextMarkers.push({ square: targetSquare, type: 'imperial_seal', owner: casterColor, turnsRemaining: 3 });
      }
      summaryText = `${ability.name}! 5×5 Tekillik Çekimi ${hits} rakip taşı yutup mühür bıraktı!`;
    } else if (w19.kind === 'star_blink') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextBoard[targetSquare] = casterPiece;
      delete nextBoard[casterSquare];
      affectedSquares.push(casterSquare, targetSquare);
      nextMarkers = nextMarkers.filter((m) => !(m.square === casterSquare && m.type === 'chrono_sanctum'));
      nextMarkers.push({ square: casterSquare, type: 'chrono_sanctum', owner: casterColor, turnsRemaining: 3 });
      let hits = 0;
      const maxK = w19.maxKills ?? 2;
      const candidates = [...new Set([...get3x3Zone(targetSquare), ...get3x3Zone(casterSquare)])];
      for (const zSq of candidates) {
        if (zSq === targetSquare) continue;
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ) && hits < maxK) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          hits++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Yıldız Sıçraması yapıldı, ${hits} rakip biçildi ve Zaman Mabedi bırakıldı!`;
    } else if (w19.kind === 'galaxia_spiral') {
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const spiralOffsets = [
        { dc: 0, dr: 0 },
        { dc: 1, dr: 0 }, { dc: -1, dr: 0 }, { dc: 0, dr: 1 }, { dc: 0, dr: -1 },
        { dc: 1, dr: 1 }, { dc: -1, dr: -1 }, { dc: 1, dr: -1 }, { dc: -1, dr: 1 },
        { dc: 2, dr: 1 }, { dc: -2, dr: -1 }, { dc: 1, dr: -2 }, { dc: -1, dr: 2 },
        { dc: 2, dr: -1 }, { dc: -2, dr: 1 }, { dc: -1, dr: -2 }, { dc: 1, dr: 2 },
        { dc: 3, dr: 0 }, { dc: -3, dr: 0 }, { dc: 0, dr: 3 }, { dc: 0, dr: -3 },
      ];
      let hits = 0;
      const maxK = w19.maxKills ?? 3;
      for (const off of spiralOffsets) {
        const sq = coordsToSquare(tCol + off.dc, tRow + off.dr);
        if (!sq) continue;
        affectedSquares.push(sq);
        const occ = nextBoard[sq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: sq, piece: occ });
          delete nextBoard[sq];
          hits++;
        } else {
          stunnedToAdd.push({ square: sq, turnsRemaining: 1, reason: 'starlight_burn' });
        }
      }
      if (!nextBoard[targetSquare]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'starlight_rift'));
        nextMarkers.push({ square: targetSquare, type: 'starlight_rift', owner: casterColor, turnsRemaining: 2 });
      }
      summaryText = `${ability.name}! Galaksi Sarmalı ${hits} rakip taşı silip yıldız yarığı bıraktı!`;
    } else if (w19.kind === 'soul_aegis') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'soul_aegis'));
      nextMarkers.push({ square: targetSquare, type: 'soul_aegis', owner: casterColor, turnsRemaining: 3 });
      let shielded = 0;
      let stunned = 0;
      for (const zSq of get3x3Zone(targetSquare)) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ) continue;
        if (occ.color === casterColor && occ.kind === 'anime') {
          nextBoard[zSq] = {
            ...occ,
            infectedTurns: undefined,
            soulMarkTurns: undefined,
            pestilenceMarked: false,
            counterShields: Math.min(3, (occ.counterShields ?? 0) + 1),
          };
          shielded++;
        } else if (occ.color === enemyColor && !isClassicKing(occ) && stunned < 1) {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: 'aegis_reflect' });
          stunned++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Ruh Kalkanı (${shielded} müttefik) kuruldu!`;
    } else if (w19.kind === 'abyss_collapse') {
      const zone = get5x5Zone(targetSquare);
      let hits = 0;
      const maxK = w19.maxKills ?? 3;
      for (const zSq of zone) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          hits++;
        } else {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: 'starlight_burn' });
        }
      }
      if (!nextBoard[targetSquare]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'starlight_rift'));
        nextMarkers.push({ square: targetSquare, type: 'starlight_rift', owner: casterColor, turnsRemaining: 2 });
      }
      summaryText = `${ability.name}! 5×5 Hiçlik Çöküşü ${hits} rakip taşı yuttu!`;
    } else if (w19.kind === 'mirror_step') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextBoard[targetSquare] = casterPiece;
      delete nextBoard[casterSquare];
      affectedSquares.push(casterSquare, targetSquare);
      nextMarkers = nextMarkers.filter((m) => !(m.square === casterSquare && m.type === 'soul_aegis'));
      nextMarkers.push({ square: casterSquare, type: 'soul_aegis', owner: casterColor, turnsRemaining: 3 });
      let hits = 0;
      const maxK = w19.maxKills ?? 2;
      const candidates = [...new Set([...get3x3Zone(targetSquare), ...get3x3Zone(casterSquare)])];
      for (const zSq of candidates) {
        if (zSq === targetSquare) continue;
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ) && hits < maxK) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          hits++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Ayna Adımı atıldı, ${hits} rakip biçildi!`;
    } else if (w19.kind === 'supernova_cross') {
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const blastSquares: Square[] = [targetSquare];
      for (const d of [...ORTHO_DIRS, ...DIAG_DIRS]) {
        for (let step = 1; step <= 3; step++) {
          const sq = coordsToSquare(tCol + d.dc * step, tRow + d.dr * step);
          if (sq) blastSquares.push(sq);
        }
      }
      let hits = 0;
      const maxK = w19.maxKills ?? 3;
      for (const sq of blastSquares) {
        affectedSquares.push(sq);
        const occ = nextBoard[sq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: sq, piece: occ });
          delete nextBoard[sq];
          hits++;
        } else {
          stunnedToAdd.push({ square: sq, turnsRemaining: 1, reason: 'supernova_burn' });
        }
      }
      if (!nextBoard[targetSquare]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'supernova_flare'));
        nextMarkers.push({ square: targetSquare, type: 'supernova_flare', owner: casterColor, turnsRemaining: 2 });
      }
      summaryText = `${ability.name}! 8 yönlü Süpernova ${hits} rakip taşı sildi!`;
    } else if (w19.kind === 'prism_mirror') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'prism_mirror'));
      nextMarkers.push({ square: targetSquare, type: 'prism_mirror', owner: casterColor, turnsRemaining: 3 });
      let stunned = 0;
      for (const zSq of get3x3Zone(targetSquare)) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ) && stunned < 2) {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 1, reason: 'vortex_pull' });
          stunned++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Prizma Aynası kuruldu!`;
    } else if (w19.kind === 'void_vortex') {
      let hits = 0;
      const maxK = w19.maxKills ?? 2;
      for (const zSq of get3x3Zone(targetSquare)) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (hits < maxK) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          hits++;
        } else {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: 'vortex_pull' });
        }
      }
      if (!nextBoard[targetSquare]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'gravity_well'));
        nextMarkers.push({ square: targetSquare, type: 'gravity_well', owner: casterColor, turnsRemaining: 2 });
      }
      summaryText = `${ability.name}! Girdap ${hits} rakip taşı yuttu!`;
    } else if (w19.kind === 'chain_lightning') {
      const startOcc = nextBoard[targetSquare];
      if (!startOcc || startOcc.color !== enemyColor || isClassicKing(startOcc)) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      let curSq: Square = targetSquare;
      let hits = 0;
      affectedSquares.push(casterSquare);
      for (let chain = 0; chain < 3; chain++) {
        const occ = nextBoard[curSq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) break;
        capturedPieces.push({ square: curSq, piece: occ });
        delete nextBoard[curSq];
        affectedSquares.push(curSq);
        hits++;
        const { col: cc, row: cr } = squareToCoords(curSq);
        let bestSq: Square | null = null;
        let bestDist = Infinity;
        for (const cand of ALL_SQUARES) {
          const cOcc = nextBoard[cand];
          if (!cOcc || cOcc.color !== enemyColor || isClassicKing(cOcc)) continue;
          const { col: tc, row: tr } = squareToCoords(cand);
          const dist = Math.abs(tc - cc) + Math.abs(tr - cr);
          if (dist < bestDist) {
            bestDist = dist;
            bestSq = cand;
          }
        }
        if (!bestSq) break;
        curSq = bestSq;
      }
      summaryText = `${ability.name}! Zincirleme enerji ${hits} rakip taşı yok etti!`;
    } else if (w19.kind === 'diagonal_nova') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      affectedSquares.push(casterSquare);
      let hits = 0;
      for (const d of DIAG_DIRS) {
        for (let step = 1; step <= 7; step++) {
          const sq = coordsToSquare(cCol + d.dc * step, cRow + d.dr * step);
          if (!sq) break;
          affectedSquares.push(sq);
          const occ = nextBoard[sq];
          if (occ && occ.color === enemyColor && !isClassicKing(occ) && hits < 3) {
            capturedPieces.push({ square: sq, piece: occ });
            delete nextBoard[sq];
            hits++;
          }
        }
      }
      summaryText = `${ability.name}! Çapraz hatlarda ${hits} rakip taş biçildi!`;
    } else if (w19.kind === 'swap_strike') {
      const targetOcc = nextBoard[targetSquare];
      if (!targetOcc || isClassicKing(targetOcc) || targetSquare === casterSquare) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextBoard[targetSquare] = casterPiece;
      nextBoard[casterSquare] = targetOcc;
      affectedSquares.push(casterSquare, targetSquare);
      let stunned = 0;
      for (const zSq of get3x3Zone(targetSquare)) {
        const occ = nextBoard[zSq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ)) {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 1, reason: stunReason });
          affectedSquares.push(zSq);
          stunned++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} ile yer değiştirildi, ${stunned} rakip sersemletildi!`;
    } else if (w19.kind === 'ray_3hit') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const dc = Math.sign(tCol - cCol);
      const dr = Math.sign(tRow - cRow);
      affectedSquares.push(casterSquare);
      let hits = 0;
      for (let step = 1; step <= 7 && hits < 3; step++) {
        const sq = coordsToSquare(cCol + dc * step, cRow + dr * step);
        if (!sq) break;
        affectedSquares.push(sq);
        const occ = nextBoard[sq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ)) {
          capturedPieces.push({ square: sq, piece: occ });
          delete nextBoard[sq];
          hits++;
        }
      }
      summaryText = `${ability.name}! Hat boyunca ${hits} rakip taş yok edildi!`;
    } else if (w19.kind === 'instant_stasis') {
      grantsTimeStopMoves = 1;
      affectedSquares.push(casterSquare);
      for (const sq of ALL_SQUARES) {
        const occ = nextBoard[sq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ)) {
          stunnedToAdd.push({ square: sq, turnsRemaining: 1, reason: stunReason });
          affectedSquares.push(sq);
        }
      }
      summaryText = `${ability.name}! Tüm rakipler 1 tur kilitlendi ve +1 ekstra hamle kazanıldı!`;
    } else if (w19.kind === 'instant_summon') {
      const summonId = w19.summonId ?? 'void_shade';
      const empties = get3x3Zone(casterSquare).filter((sq) => sq !== casterSquare && !nextBoard[sq]);
      const fallbackEmpties = ALL_SQUARES.filter((sq) => !nextBoard[sq]);
      const spawnList = (empties.length > 0 ? empties : fallbackEmpties).slice(0, 2);
      affectedSquares.push(casterSquare);
      for (const spSq of spawnList) {
        nextBoard[spSq] = { kind: 'anime', color: casterColor, characterId: summonId };
        affectedSquares.push(spSq);
      }
      summaryText = `${ability.name}! ${spawnList.length} müttefik savaşçı çağrıldı!`;
    } else if (w19.kind === 'enemy_seal') {
      const occ = nextBoard[targetSquare];
      if (!occ || occ.color !== enemyColor || isClassicKing(occ)) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      if (occ.kind === 'anime' && occ.counterShields) {
        nextBoard[targetSquare] = { ...occ, counterShields: 0 };
      }
      stunnedToAdd.push({ square: targetSquare, turnsRemaining: 2, reason: stunReason });
      affectedSquares.push(casterSquare, targetSquare);
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesindeki rakip kalkanı kırılıp 2 tur kilitlendi!`;
    }
    return {
      ok: true,
      nextBoard,
      nextTurn: keepTurnForTimeStop || grantsTimeStopMoves > 0 ? casterColor : enemyColor,
      nextMarkers,
      affectedSquares,
      capturedPieces,
      stunnedToAdd,
      grantsTimeStopMoves: grantsTimeStopMoves > 0 ? grantsTimeStopMoves : undefined,
      summaryText,
    };
  }

  const w16 = WAVE16_ABILITY_EFFECTS[ability.id];
  if (w16) {
    const stunReason = w16.stunReason ?? 'chrono_lock';
    if (w16.kind === 'instant_stasis') {
      grantsTimeStopMoves = 1;
      affectedSquares.push(casterSquare);
      for (const sq of ALL_SQUARES) {
        const occ = nextBoard[sq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ)) {
          stunnedToAdd.push({ square: sq, turnsRemaining: 1, reason: stunReason });
          affectedSquares.push(sq);
        }
      }
      summaryText = `${ability.name}! Tüm rakipler 1 tur kilitlendi ve +1 ekstra hamle kazanıldı!`;
    } else if (w16.kind === 'instant_summon') {
      const summonId = w16.summonId ?? 'void_shade';
      const empties = get3x3Zone(casterSquare).filter((sq) => sq !== casterSquare && !nextBoard[sq]);
      const fallbackEmpties = ALL_SQUARES.filter((sq) => !nextBoard[sq]);
      const spawnList = (empties.length > 0 ? empties : fallbackEmpties).slice(0, 2);
      affectedSquares.push(casterSquare);
      for (const spSq of spawnList) {
        nextBoard[spSq] = { kind: 'anime', color: casterColor, characterId: summonId };
        affectedSquares.push(spSq);
      }
      summaryText = `${ability.name}! ${spawnList.length} müttefik gölge savaşçısı çağrıldı!`;
    } else if (w16.kind === 'ray_3hit') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      const { col: tCol, row: tRow } = squareToCoords(targetSquare);
      const dc = Math.sign(tCol - cCol);
      const dr = Math.sign(tRow - cRow);
      affectedSquares.push(casterSquare);
      let hits = 0;
      for (let step = 1; step <= 7 && hits < 3; step++) {
        const sq = coordsToSquare(cCol + dc * step, cRow + dr * step);
        if (!sq) break;
        affectedSquares.push(sq);
        const occ = nextBoard[sq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ)) {
          capturedPieces.push({ square: sq, piece: occ });
          delete nextBoard[sq];
          hits++;
        }
      }
      summaryText = `${ability.name}! Hat boyunca ${hits} rakip taş yok edildi!`;
    } else if (w16.kind === 'diagonal_nova') {
      const { col: cCol, row: cRow } = squareToCoords(casterSquare);
      affectedSquares.push(casterSquare);
      let hits = 0;
      for (const d of DIAG_DIRS) {
        for (let step = 1; step <= 7; step++) {
          const sq = coordsToSquare(cCol + d.dc * step, cRow + d.dr * step);
          if (!sq) break;
          affectedSquares.push(sq);
          const occ = nextBoard[sq];
          if (occ && occ.color === enemyColor && !isClassicKing(occ) && hits < 3) {
            capturedPieces.push({ square: sq, piece: occ });
            delete nextBoard[sq];
            hits++;
          }
        }
      }
      summaryText = `${ability.name}! Çapraz hatlarda ${hits} rakip taş biçildi!`;
    } else if (w16.kind === 'chain_lightning') {
      const startOcc = nextBoard[targetSquare];
      if (!startOcc || startOcc.color !== enemyColor || isClassicKing(startOcc)) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      let curSq: Square = targetSquare;
      let hits = 0;
      affectedSquares.push(casterSquare);
      for (let chain = 0; chain < 3; chain++) {
        const occ = nextBoard[curSq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) break;
        capturedPieces.push({ square: curSq, piece: occ });
        delete nextBoard[curSq];
        affectedSquares.push(curSq);
        hits++;
        const { col: cc, row: cr } = squareToCoords(curSq);
        let bestSq: Square | null = null;
        let bestDist = Infinity;
        for (const cand of ALL_SQUARES) {
          const cOcc = nextBoard[cand];
          if (!cOcc || cOcc.color !== enemyColor || isClassicKing(cOcc)) continue;
          const { col: tc, row: tr } = squareToCoords(cand);
          const dist = Math.abs(tc - cc) + Math.abs(tr - cr);
          if (dist < bestDist) {
            bestDist = dist;
            bestSq = cand;
          }
        }
        if (!bestSq) break;
        curSq = bestSq;
      }
      summaryText = `${ability.name}! Zincirleme enerji ${hits} rakip taşı sıçrayarak yok etti!`;
    } else if (w16.kind === 'swap_strike') {
      const targetOcc = nextBoard[targetSquare];
      if (!targetOcc || isClassicKing(targetOcc) || targetSquare === casterSquare) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextBoard[targetSquare] = casterPiece;
      nextBoard[casterSquare] = targetOcc;
      affectedSquares.push(casterSquare, targetSquare);
      let stunned = 0;
      for (const zSq of get3x3Zone(targetSquare)) {
        const occ = nextBoard[zSq];
        if (occ && occ.color === enemyColor && !isClassicKing(occ)) {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 1, reason: stunReason });
          affectedSquares.push(zSq);
          stunned++;
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} ile yer değiştirildi, ${stunned} rakip sersemletildi!`;
    } else if (w16.kind === 'blink_leap') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextBoard[targetSquare] = casterPiece;
      delete nextBoard[casterSquare];
      affectedSquares.push(casterSquare, targetSquare);
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine anında ışınlandı!`;
    } else if (w16.kind === 'chrono_nexus') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'chrono_nexus'));
      nextMarkers.push({ square: targetSquare, type: 'chrono_nexus', owner: casterColor, turnsRemaining: 4 });
      affectedSquares.push(casterSquare, targetSquare);
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine +1 CE veren Zaman Kesişimi kuruldu!`;
    } else if (w16.kind === 'eclipse_bomb') {
      if (nextBoard[targetSquare]) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'eclipse_bomb'));
      nextMarkers.push({ square: targetSquare, type: 'eclipse_bomb', owner: casterColor, turnsRemaining: 2 });
      affectedSquares.push(casterSquare, targetSquare);
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine X-çapraz patlayan Tutulma Bombası kuruldu!`;
    } else if (w16.kind === 'zone_5x5') {
      const zone = get5x5Zone(targetSquare);
      let destroyed = 0;
      let locked = 0;
      for (const zSq of zone) {
        affectedSquares.push(zSq);
        const occ = nextBoard[zSq];
        if (!occ || occ.color !== enemyColor || isClassicKing(occ)) continue;
        if (destroyed < 3) {
          capturedPieces.push({ square: zSq, piece: occ });
          delete nextBoard[zSq];
          destroyed++;
        } else if (locked < 2) {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: stunReason });
          locked++;
        }
      }
      summaryText = `${ability.name}! 5×5 alanda ${destroyed} taş silindi, ${locked} taş 2 tur kilitlendi!`;
    } else if (w16.kind === 'enemy_seal') {
      const occ = nextBoard[targetSquare];
      if (!occ || occ.color !== enemyColor || isClassicKing(occ)) {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      if (occ.kind === 'anime' && occ.counterShields) {
        nextBoard[targetSquare] = { ...occ, counterShields: 0 };
      }
      stunnedToAdd.push({ square: targetSquare, turnsRemaining: 2, reason: stunReason });
      affectedSquares.push(casterSquare, targetSquare);
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesindeki rakip kalkanı kırılıp 2 tur kilitlendi!`;
    }
    return {
      ok: true,
      nextBoard,
      nextTurn: keepTurnForTimeStop || grantsTimeStopMoves > 0 ? casterColor : enemyColor,
      nextMarkers,
      affectedSquares,
      capturedPieces,
      stunnedToAdd,
      grantsTimeStopMoves: grantsTimeStopMoves > 0 ? grantsTimeStopMoves : undefined,
      summaryText,
    };
  }

  let clearIceReason = false;
  let clearCasterStun = false;

  if (ability.id === 'za_warudo') {
    grantsTimeStopMoves = 3;
    affectedSquares.push(casterSquare);
    summaryText = 'ZA WARUDO! Zaman 3 hamleliğine durduruldu';
    return {
      ok: true,
      nextBoard,
      nextTurn: casterColor,
      nextMarkers,
      affectedSquares,
      capturedPieces,
      stunnedToAdd,
      grantsTimeStopMoves,
      summaryText,
    };
  }

  if (ability.id === 'infinite_void' || ability.id === 'domain_expansion_gotb') {
    const freezeTurns = ability.id === 'domain_expansion_gotb' ? 3 : 2;
    grantsInfiniteVoidTurns = freezeTurns;
    for (const sq of ALL_SQUARES) {
      const p = nextBoard[sq];
      if (p && p.color === enemyColor) {
        affectedSquares.push(sq);
        stunnedToAdd.push({ square: sq, turnsRemaining: freezeTurns, reason: 'infinite_void' });
      }
    }
    domainToAdd = {
      id: `void_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      type: 'infinite_void',
      owner: casterColor,
      center: casterSquare,
      squares: ALL_SQUARES,
      turnsRemaining: freezeTurns,
      label:
        ability.id === 'domain_expansion_gotb'
          ? 'God of the Board: Karanlık Dünya'
          : 'Infinite Void (Tüm Arena Dondu)',
    };
    summaryText =
      ability.id === 'domain_expansion_gotb'
        ? `Domain Expansion! Tüm tahta ${freezeTurns} tur boyunca karanlık dünyaya hapsedildi!`
        : `Muryokusho! Tüm rakip taşlar (${stunnedToAdd.length}) 2 tur boyunca dondu!`;
    return {
      ok: true,
      nextBoard,
      nextTurn: casterColor,
      nextMarkers,
      affectedSquares,
      capturedPieces,
      stunnedToAdd,
      domainToAdd,
      grantsInfiniteVoidTurns,
      summaryText,
    };
  }

  if (
    ability.id === 'giorno_return_to_zero' ||
    ability.id === 'jotaro_star_platinum_world' ||
    ability.id === 'astral_time_fracture' ||
    ability.id === 'esdeath_mahapadma' ||
    ability.id === 'flowey_save_load_rewind' ||
    ability.id === 'flash_flashpoint_time' ||
    ability.id === 'nexus_overlord_decree' ||
    ability.id === 'hakari_idle_death_gamble' ||
    ability.id === 'asriel_hyper_goner' ||
    ability.id === 'reverse_flash_negative_speed' ||
    ability.id === 'abyss_sovereign_singularity' ||
    ability.id === 'god_emperor_omnipotent_stasis' ||
    ability.id === 'doom_2099_net_overdrive' ||
    ability.id === 'doom_ramatut_chrono_decree' ||
    ability.id === 'beyonder_prismatic_stasis' ||
    ability.id === 'dark_phoenix_white_hot_room' ||
    ability.id === 'kenpachi_reiatsu_crush' ||
    ability.id === 'kars_ultimate_evolution' ||
    ability.id === 'tengen_musical_score' ||
    ability.id === 'luffy_gear5_drums_liberation' ||
    ability.id === 'gojo_shinjuku_unlimited_stasis' ||
    ability.id === 'eternity_time_stasis' ||
    ability.id === 'white_phoenix_rebirth_stasis' ||
    ability.id === 'manhattan_quantum_stasis' ||
    ability.id === 'lucifer_lightbringer_stasis' ||
    ability.id === 'wally_mobius_stasis' ||
    ability.id === 'featherine_story_stasis' ||
    ability.id === 'antispiral_despair_stasis' ||
    ability.id === 'juubidara_infinite_tsukuyomi' ||
    ability.id === 'void_emp_apex_stasis'
  ) {
    if (ability.id === 'kars_ultimate_evolution') {
      casterPiece.awakened = true;
    }
    for (const sq of ALL_SQUARES) {
      const p = nextBoard[sq];
      if (p && p.color === enemyColor) {
        affectedSquares.push(sq);
        stunnedToAdd.push({
          square: sq,
          turnsRemaining: 1,
          reason:
            ability.id === 'giorno_return_to_zero'
              ? 'crimson_bands'
              : ability.id === 'esdeath_mahapadma'
              ? 'red_death_ice'
              : ability.id === 'flash_flashpoint_time' ||
                ability.id === 'reverse_flash_negative_speed' ||
                ability.id === 'doom_2099_net_overdrive'
              ? 'latverian_shock'
              : ability.id === 'abyss_sovereign_singularity'
              ? 'void_snare_lock'
              : ability.id === 'asriel_hyper_goner' || ability.id === 'dark_phoenix_white_hot_room'
              ? 'sanctum_burn'
              : ability.id === 'doom_ramatut_chrono_decree'
              ? 'chrono_stasis'
              : ability.id === 'god_emperor_omnipotent_stasis' || ability.id === 'beyonder_prismatic_stasis'
              ? 'prism_fracture'
              : 'infinite_void',
        });
      }
    }
    grantsTimeStopMoves = 1;
    grantsInfiniteVoidTurns = 1;
    domainToAdd = {
      id: `w12_time_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      type: 'infinite_void',
      owner: casterColor,
      center: casterSquare,
      squares: ALL_SQUARES,
      turnsRemaining: 1,
      label:
        ability.id === 'giorno_return_to_zero'
          ? 'GER: Sıfıra Dönüş'
          : ability.id === 'jotaro_star_platinum_world'
          ? 'Star Platinum: The World'
          : ability.id === 'esdeath_mahapadma'
          ? 'Esdeath: Mahapadma (Buz Zamanı)'
          : ability.id === 'flowey_save_load_rewind'
          ? 'Omega Flowey: SAVE/LOAD'
          : ability.id === 'flash_flashpoint_time'
          ? 'Flash: Flashpoint Zaman Kırılması'
          : ability.id === 'nexus_overlord_decree'
          ? 'Nexus: Yargı Fermanı'
          : ability.id === 'hakari_idle_death_gamble'
          ? 'Hakari: Idle Death Gamble'
          : ability.id === 'asriel_hyper_goner'
          ? 'Asriel: Hyper Goner'
          : ability.id === 'reverse_flash_negative_speed'
          ? 'Reverse Flash: Negatif Hız Kuvveti'
          : ability.id === 'abyss_sovereign_singularity'
          ? 'Abyss Sovereign: Tekillik Mührü'
          : ability.name,
    };
    summaryText = `${ability.name}! Tüm rakipler 1 tur durduruldu ve +1 ekstra hamle kazanıldı!`;
    return {
      ok: true,
      nextBoard,
      nextTurn: casterColor,
      nextMarkers,
      affectedSquares,
      capturedPieces,
      stunnedToAdd,
      domainToAdd,
      grantsTimeStopMoves,
      grantsInfiniteVoidTurns,
      summaryText,
    };
  }

  // --- WAVE 12 & 13 MULTIVERSE SUMMON INSTANTS (DOOMBOT SENTINELS / HERALDS / CLONES / SYMBIOTES) ---
  if (
    ability.id === 'doom_bot_legion' ||
    ability.id === 'doom_supreme_multiverse_summon' ||
    ability.id === 'galactus_herald_call' ||
    ability.id === 'pontiff_shadow_clone_rift' ||
    ability.id === 'knull_abyss_swarm_call' ||
    ability.id === 'franklin_galactus_call' ||
    ability.id === 'antimonitor_qward_call' ||
    ability.id === 'bwl_dark_knights_call'
  ) {
    if (ability.id === 'doom_bot_legion') {
      casterPiece.awakened = true;
      casterPiece.siphonCharge = Math.max(casterPiece.siphonCharge ?? 0, 6);
    }
    const summonCharId: CharacterId =
      ability.id === 'pontiff_shadow_clone_rift'
        ? 'shadow_soldier'
        : ability.id === 'knull_abyss_swarm_call'
        ? 'void_shade'
        : 'doombot_sentinel';
    const candidates = [
      ...get3x3Zone(casterSquare).filter((sq) => sq !== casterSquare),
      ...ALL_SQUARES,
    ];
    let spawned = 0;
    for (const sq of candidates) {
      if (spawned >= 2) break;
      if (!nextBoard[sq]) {
        nextBoard[sq] = { kind: 'anime', color: casterColor, characterId: summonCharId };
        affectedSquares.push(sq);
        spawned++;
      }
    }
    affectedSquares.push(casterSquare);
    if (ability.id === 'knull_abyss_swarm_call') {
      for (const sq of ALL_SQUARES) {
        const p = nextBoard[sq];
        if (p && p.color === enemyColor) {
          stunnedToAdd.push({ square: sq, turnsRemaining: 1, reason: 'void_snare_lock' });
          affectedSquares.push(sq);
        }
      }
      grantsInfiniteVoidTurns = 1;
    }
    if (ability.id === 'doom_bot_legion' || ability.id === 'doom_supreme_multiverse_summon') {
      for (const sq of get3x3Zone(casterSquare)) {
        const ally = nextBoard[sq];
        if (ally && ally.color === casterColor && (ally.infectedTurns || ally.soulMarkTurns || ally.pestilenceMarked)) {
          nextBoard[sq] = { ...ally, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
        }
      }
    }
    summaryText = `${ability.name}! ${spawned} adet ${CHARACTERS[summonCharId]?.name ?? summonCharId} sahaya çağrıldı!`;
    return {
      ok: true,
      nextBoard,
      nextTurn: keepTurnForTimeStop ? casterColor : enemyColor,
      nextMarkers,
      affectedSquares,
      capturedPieces,
      stunnedToAdd,
      grantsInfiniteVoidTurns,
      summaryText,
    };
  }

  // --- DOCTOR DOOM ABILITIES ---
  if (ability.id === 'plasma_beam') {
    const ray = getRaySquares(casterSquare, targetSquare, ability.range);
    let hits = 0;
    for (const sq of ray) {
      affectedSquares.push(sq);
      const p = nextBoard[sq];
      if (p) {
        if (p.color === enemyColor && !isClassicKing(p)) {
          delete nextBoard[sq];
          capturedPieces.push({ square: sq, piece: p });
          hits++;
          casterPiece.siphonCharge = (casterPiece.siphonCharge ?? 0) + 2;
          if (casterPiece.siphonCharge >= 6) casterPiece.awakened = true;
        }
        break;
      }
    }
    summaryText = `Plasma Beam${hits > 0 ? ' (İsabet!)' : ''}`;
  } else if (ability.id === 'crimson_bands') {
    const target = nextBoard[targetSquare];
    if (!target || target.color !== enemyColor || isClassicKing(target)) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    affectedSquares.push(targetSquare);
    stunnedToAdd.push({ square: targetSquare, turnsRemaining: 2, reason: 'crimson_bands' });
    summaryText = `Crimson Bands of Cyttorak: ${targetSquare.toUpperCase()} 2 tur zincirlendi!`;
  } else if (ability.id === 'doom_time_platform') {
    if (nextBoard[targetSquare]) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    delete nextBoard[casterSquare];
    nextBoard[targetSquare] = casterPiece;
    nextMarkers = nextMarkers.filter((m) => !(m.square === casterSquare && m.type === 'time_rift'));
    nextMarkers.push({ square: casterSquare, type: 'time_rift', owner: casterColor, turnsRemaining: 3 });
    const zone = get3x3Zone(targetSquare);
    affectedSquares.push(casterSquare, ...zone);
    let frozen = 0;
    for (const zSq of zone) {
      const p = nextBoard[zSq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        stunnedToAdd.push({ square: zSq, turnsRemaining: 1, reason: 'chrono_stasis' });
        frozen++;
      }
    }
    summaryText = `Latveria Zaman Platformu! ${targetSquare.toUpperCase()} karesine ışınlandı, Zaman Çatlağı kurdu ve ${frozen} rakibi dondurdu!`;
  } else if (ability.id === 'god_emperor_ascend') {
    casterPiece.awakened = true;
    casterPiece.siphonCharge = 12;
    const zone = get3x3Zone(targetSquare);
    affectedSquares.push(...zone);
    const centerP = nextBoard[targetSquare];
    if (centerP && centerP.color === enemyColor && !isClassicKing(centerP)) {
      delete nextBoard[targetSquare];
      capturedPieces.push({ square: targetSquare, piece: centerP });
    }
    for (const sq of zone) {
      const p = nextBoard[sq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        stunnedToAdd.push({ square: sq, turnsRemaining: 1, reason: 'crimson_bands' });
      }
    }
    summaryText = 'GOD EMPEROR DOOM! Beyaz-altın forma yükseldi ve 3×3 alanı sarstı!';
  }
  // --- SHADE LORD ABILITIES ---
  else if (ability.id === 'shade_swarm') {
    const spawnOrder: Square[] = [];
    for (const rank of ['4', '5', '3', '6', '2', '1']) {
      for (const file of ['d', 'e', 'c', 'f', 'b', 'g', 'a', 'h']) {
        spawnOrder.push(`${file}${rank}` as Square);
      }
    }
    let spawned = 0;
    for (const sq of spawnOrder) {
      if (spawned >= 4) break;
      if (!nextBoard[sq]) {
        nextBoard[sq] = { kind: 'anime', color: casterColor, characterId: 'void_shade' };
        affectedSquares.push(sq);
        spawned++;
      }
    }
    casterPiece.shadeSummonCount = (casterPiece.shadeSummonCount ?? 0) + spawned;
    casterPiece.awakened = true;
    summaryText = `Shade Swarm! ${spawned} Void Shade doğdu ve Shade Lord Vezir+At olarak uyandı!`;
  } else if (ability.id === 'void_tendrils') {
    const target = nextBoard[targetSquare];
    if (!target || target.color !== enemyColor || isClassicKing(target)) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    capturedPieces.push({ square: targetSquare, piece: target });
    nextBoard[targetSquare] = { kind: 'anime', color: casterColor, characterId: 'void_shade' };
    affectedSquares.push(targetSquare);
    casterPiece.shadeSummonCount = (casterPiece.shadeSummonCount ?? 0) + 1;
    if ((casterPiece.shadeSummonCount ?? 0) >= 3) casterPiece.awakened = true;
    summaryText = `Void Tendrils! ${targetSquare.toUpperCase()} ele geçirilip Void Shade’e dönüştürüldü!`;
  } else if (ability.id === 'void_flood') {
    let transformed = 0;
    for (const sq of ALL_SQUARES) {
      const p = nextBoard[sq];
      if (p?.kind === 'anime' && p.color === casterColor && p.characterId === 'void_shade') {
        nextBoard[sq] = { kind: 'chess', color: casterColor, type: 'q' };
        affectedSquares.push(sq);
        transformed++;
      }
    }
    casterPiece.awakened = true;
    summaryText = `VOID FLOOD! Tahtadaki ${transformed} Void Shade klasik Vezir’e (♕) dönüştü!`;
  }
  // --- ROARING KNIGHT ABILITIES ---
  else if (ability.id === 'diagonal_cut') {
    const ray = getRaySquares(casterSquare, targetSquare, ability.range);
    let hits = 0;
    for (const sq of ray) {
      affectedSquares.push(sq);
      const p = nextBoard[sq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        delete nextBoard[sq];
        capturedPieces.push({ square: sq, piece: p });
        hits++;
      }
    }
    summaryText = `Diagonal Cut! Hat boyunca ${hits} rakip taş biçildi!`;
  } else if (ability.id === 'dark_fountain') {
    if (nextBoard[targetSquare] || nextMarkers.some((m) => m.square === targetSquare)) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    nextMarkers.push({ square: targetSquare, type: 'dark_fountain', owner: casterColor });
    affectedSquares.push(targetSquare);
    const owned = nextMarkers.filter((m) => m.type === 'dark_fountain' && m.owner === casterColor);
    if (owned.length >= 4) {
      const titanSquares: Square[] = [];
      for (const f of owned) {
        if (!nextBoard[f.square]) {
          nextBoard[f.square] = { kind: 'anime', color: casterColor, characterId: 'titan' };
          titanSquares.push(f.square);
        }
      }
      nextMarkers = nextMarkers.filter((m) => !(m.type === 'dark_fountain' && m.owner === casterColor));
      affectedSquares.push(...titanSquares);
      summaryText = `THE ROARING! 4 Pınar taştı ve ${titanSquares.length} Titan doğdu!`;
    } else {
      summaryText = `Dark Fountain açıldı (${owned.length}/4 Pınar)`;
    }
  } else if (ability.id === 'roaring_bombs') {
    const zone = get3x3Zone(targetSquare);
    affectedSquares.push(...zone);
    const centerP = nextBoard[targetSquare];
    if (centerP && centerP.color === enemyColor && !isClassicKing(centerP)) {
      delete nextBoard[targetSquare];
      capturedPieces.push({ square: targetSquare, piece: centerP });
    }
    let bombs = 0;
    for (const sq of zone) {
      if (bombs >= 4) break;
      if (!nextBoard[sq] && !nextMarkers.some((m) => m.square === sq)) {
        nextMarkers.push({ square: sq, type: 'roaring_bomb', owner: casterColor });
        bombs++;
      }
    }
    summaryText = `Roaring Bombs! Merkez vuruldu ve ${bombs} patlayıcı tuzak kuruldu!`;
  }
  // --- MARVEL & GAMING CHARACTER ABILITIES + EXISTING ANIME ABILITIES ---
  else if (ability.id === 'infinity_snap' || ability.id === 'bill_reality_snap') {
    const enemyTargets = ALL_SQUARES.filter((sq) => {
      const p = nextBoard[sq];
      return p && p.color === enemyColor && !isClassicKing(p);
    });
    if (enemyTargets.length === 0) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    const maxSnap =
      ability.id === 'bill_reality_snap'
        ? Math.min(2, enemyTargets.length)
        : Math.min(3, Math.max(1, Math.ceil(enemyTargets.length / 2)), enemyTargets.length);
    const step = enemyTargets.length / maxSnap;
    const pickedIndices = new Set<number>();
    for (let i = 0; i < maxSnap; i++) {
      pickedIndices.add(Math.min(enemyTargets.length - 1, Math.floor(i * step)));
    }
    for (const idx of pickedIndices) {
      const sq = enemyTargets[idx];
      const victim = nextBoard[sq];
      if (victim) {
        delete nextBoard[sq];
        capturedPieces.push({ square: sq, piece: victim });
        affectedSquares.push(sq);
      }
    }
    summaryText =
      ability.id === 'bill_reality_snap'
        ? `Kâbus Şıklatması! ${capturedPieces.length} rakip taş kaosta silindi!`
        : `Infinity Snap! ${capturedPieces.length} rakip taş toza dönüştü!`;
  } else if (
    ability.id === 'hollow_purple' ||
    ability.id === 'unibeam' ||
    ability.id === 'gaster_blaster'
  ) {
    const ray = getRaySquares(casterSquare, targetSquare, ability.range);
    let hits = 0;
    for (const sq of ray) {
      affectedSquares.push(sq);
      const p = nextBoard[sq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        delete nextBoard[sq];
        capturedPieces.push({ square: sq, piece: p });
        hits++;
        if (hits >= 2) break;
      }
    }
    summaryText = `${ability.name} (${hits} taş yok edildi)`;
  } else if (
    ability.id === 'checkmate_knives' ||
    ability.id === 'fuga' ||
    ability.id === 'rasenshuriken' ||
    ability.id === 'kamehameha' ||
    ability.id === 'getsuga_tenshou' ||
    ability.id === 'magnetic_repulse'
  ) {
    const ray = getRaySquares(casterSquare, targetSquare, ability.range);
    let hits = 0;
    for (const sq of ray) {
      affectedSquares.push(sq);
      const p = nextBoard[sq];
      if (p) {
        if (p.color === enemyColor && !isClassicKing(p)) {
          delete nextBoard[sq];
          capturedPieces.push({ square: sq, piece: p });
          hits++;
        }
        break;
      }
    }
    summaryText = `${ability.name}${hits > 0 ? ' (İsabet!)' : ''}`;
  } else if (ability.id === 'serious_punch') {
    const ray = getRaySquares(casterSquare, targetSquare, ability.range);
    let knocked = false;
    for (let i = 0; i < ray.length; i++) {
      const sq = ray[i];
      affectedSquares.push(sq);
      const p = nextBoard[sq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        if (!knocked) {
          delete nextBoard[sq];
          capturedPieces.push({ square: sq, piece: p });
          knocked = true;
        } else {
          const nextSq = ray[i + 1];
          if (nextSq && !nextBoard[nextSq]) {
            delete nextBoard[sq];
            nextBoard[nextSq] = p;
          }
          break;
        }
      }
    }
    summaryText = `${ability.name}${knocked ? ' (Tam İsabet!)' : ''}`;
  } else if (
    ability.id === 'road_roller' ||
    ability.id === 'cleave' ||
    ability.id === 'normal_punches' ||
    ability.id === 'red_roc' ||
    ability.id === 'susanoo_slash' ||
    ability.id === 'lethal_bite' ||
    ability.id === 'katana_flurry' ||
    ability.id === 'immortal_strike'
  ) {
    const target = nextBoard[targetSquare];
    if (!target || target.color !== enemyColor || isClassicKing(target)) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    delete nextBoard[targetSquare];
    capturedPieces.push({ square: targetSquare, piece: target });
    affectedSquares.push(targetSquare);
    summaryText = `${ability.name} ile taş yok edildi`;
  } else if (ability.id === 'angelic_sword') {
    const zone = get5x5Zone(targetSquare);
    affectedSquares.push(...zone);
    let slain = 0;
    for (const sq of zone) {
      const p = nextBoard[sq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        delete nextBoard[sq];
        capturedPieces.push({ square: sq, piece: p });
        slain++;
      }
    }
    summaryText = `Angelic Sword (5×5)! ${slain} rakip taş göksel kılıçla silindi!`;
  } else if (ability.id === 'reverse_time') {
    const pawnRank = enemyColor === 'b' ? '7' : '2';
    const backRank = enemyColor === 'b' ? '8' : '1';
    const fallbackRank = enemyColor === 'b' ? '6' : '3';
    const toRewind: { origSq: Square; piece: BoardPiece }[] = [];

    for (const sq of ALL_SQUARES) {
      const p = nextBoard[sq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        toRewind.push({ origSq: sq, piece: p });
        delete nextBoard[sq];
      }
    }

    const backFilesPref: Record<string, string[]> = {
      r: ['a', 'h', 'b', 'g', 'c', 'f', 'd', 'e'],
      n: ['b', 'g', 'a', 'h', 'c', 'f', 'd', 'e'],
      b: ['c', 'f', 'b', 'g', 'd', 'a', 'h', 'e'],
      q: ['d', 'c', 'f', 'b', 'g', 'a', 'h', 'e'],
    };

    for (const item of toRewind) {
      const p = item.piece;
      const origFile = item.origSq[0];
      let dest: Square | null = null;

      if (p.kind === 'chess' && p.type === 'p') {
        const candidates = [
          `${origFile}${pawnRank}` as Square,
          ...FILES.map((f) => `${f}${pawnRank}` as Square),
          ...FILES.map((f) => `${f}${fallbackRank}` as Square),
          item.origSq,
        ];
        dest = candidates.find((sq) => !nextBoard[sq]) ?? item.origSq;
      } else {
        const typeKey = p.kind === 'chess' ? p.type : 'q';
        const filesOrder = backFilesPref[typeKey] || ['d', 'c', 'f', 'b', 'g', 'a', 'h', 'e'];
        const candidates = [
          ...filesOrder.map((f) => `${f}${backRank}` as Square),
          ...filesOrder.map((f) => `${f}${pawnRank}` as Square),
          ...filesOrder.map((f) => `${f}${fallbackRank}` as Square),
          item.origSq,
        ];
        dest = candidates.find((sq) => !nextBoard[sq]) ?? item.origSq;
      }
      nextBoard[dest] = p;
      affectedSquares.push(dest);
    }
    summaryText = `Reverse Time! ${toRewind.length} rakip taş başlangıç sırasına geri sarıldı!`;
  } else if (ability.id === 'five_line_vaporize') {
    const ray = getRaySquares(casterSquare, targetSquare, 5);
    let hits = 0;
    for (const sq of ray) {
      affectedSquares.push(sq);
      const p = nextBoard[sq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        delete nextBoard[sq];
        capturedPieces.push({ square: sq, piece: p });
        hits++;
      }
    }
    summaryText = `5-Line Vaporize! 5 kare hat boyunca ${hits} taş buharlaştırıldı!`;
  } else if (ability.id === 'chain_erase_pulse') {
    const chain = applyOrbChainErase(nextBoard, casterColor, enemyColor, targetSquare, undefined, capturedPieces);
    affectedSquares.push(...chain.affectedSquares);
    summaryText = chain.queenErased
      ? `Vezir Silindi! ${chain.paintedPawns} piyon beyaza boyandı ve Şah yosun tuttu!`
      : `Zincirleme Kaos: ${chain.erasedCount} rakip taş silindi!`;
  } else if (ability.id === 'orb_spawn_helpers') {
    const pawnRanks = casterColor === 'w' ? ['2', '3', '4'] : ['7', '6', '5'];
    const knightRanks = casterColor === 'w' ? ['1', '2', '3'] : ['8', '7', '6'];
    let pawns = 0;
    for (const sq of ALL_SQUARES) {
      if (pawns >= 4) break;
      if (pawnRanks.includes(sq[1]) && !nextBoard[sq]) {
        nextBoard[sq] = { kind: 'chess', color: casterColor, type: 'p' };
        affectedSquares.push(sq);
        pawns++;
      }
    }
    const knightSq = ALL_SQUARES.find((sq) => knightRanks.includes(sq[1]) && !nextBoard[sq]);
    if (knightSq) {
      nextBoard[knightSq] = { kind: 'chess', color: casterColor, type: 'n' };
      affectedSquares.push(knightSq);
    }
    summaryText = `Orb Yardımcıları: ${pawns} Piyon${knightSq ? ' + 1 At' : ''} çağrıldı!`;
  } else if (ability.id === 'red_death_laser') {
    const ray = getRaySquares(casterSquare, targetSquare, ability.range);
    let damaged = 0;
    let slain = 0;
    for (const sq of ray) {
      affectedSquares.push(sq);
      const p = nextBoard[sq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        const maxHp = p.maxHp ?? getPieceMaxHp(p);
        const curHp = p.hp ?? maxHp;
        const nextHp = curHp - 1;
        damaged++;
        if (nextHp <= 0) {
          delete nextBoard[sq];
          capturedPieces.push({ square: sq, piece: p });
          slain++;
        } else {
          nextBoard[sq] = { ...p, hp: nextHp, maxHp };
        }
      }
    }
    summaryText = `Kızıl Fil Lazeri: ${damaged} taşa 1 HP hasar (${slain} elendi)!`;
  } else if (ability.id === 'crimson_blizzard') {
    const zone = get5x5Zone(targetSquare);
    affectedSquares.push(...zone);
    clearIceReason = true;
    let damaged = 0;
    let slain = 0;
    for (const sq of zone) {
      const p = nextBoard[sq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        const maxHp = p.maxHp ?? getPieceMaxHp(p);
        const curHp = p.hp ?? maxHp;
        const nextHp = curHp - 1;
        damaged++;
        if (nextHp <= 0) {
          delete nextBoard[sq];
          capturedPieces.push({ square: sq, piece: p });
          slain++;
        } else {
          nextBoard[sq] = { ...p, hp: nextHp, maxHp };
          if (stunnedToAdd.length < 3) {
            stunnedToAdd.push({ square: sq, turnsRemaining: 2, reason: 'red_death_ice' });
          }
        }
      }
    }
    summaryText = `Kızıl Buz Fırtınası: ${damaged} hasar (${slain} elendi), ${stunnedToAdd.length} dondu!`;
  } else if (ability.id === 'web_snare' || ability.id === 'blue_soul') {
    const target = nextBoard[targetSquare];
    if (!target || target.color !== enemyColor || isClassicKing(target)) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    affectedSquares.push(targetSquare);
    stunnedToAdd.push({ square: targetSquare, turnsRemaining: 2, reason: 'web_snare' });
    summaryText = `${ability.name}: ${targetSquare.toUpperCase()} 2 tur kilitlendi!`;
  } else if (ability.id === 'reality_warp') {
    const target = nextBoard[targetSquare];
    if (!target || target.color !== enemyColor || isClassicKing(target) || (target.kind === 'chess' && target.type === 'q')) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    capturedPieces.push({ square: targetSquare, piece: target });
    const convertedType = targetSquare[1] === '1' || targetSquare[1] === '8' ? 'n' : 'p';
    nextBoard[targetSquare] = { kind: 'chess', color: casterColor, type: convertedType };
    affectedSquares.push(targetSquare);
    summaryText = `Gerçeklik Bükümü! ${targetSquare.toUpperCase()} kendi taşına dönüştü!`;
  } else if (
    ability.id === 'spinning_slash' ||
    ability.id === 'symbiote_tendril' ||
    ability.id === 'divine_check_smite'
  ) {
    const target = nextBoard[targetSquare];
    if (!target || target.color !== enemyColor || isClassicKing(target)) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    delete nextBoard[targetSquare];
    delete nextBoard[casterSquare];
    nextBoard[targetSquare] = casterPiece;
    capturedPieces.push({ square: targetSquare, piece: target });
    affectedSquares.push(casterSquare, targetSquare);
    summaryText = `${ability.name} ile ${targetSquare.toUpperCase()} karesi ele geçirildi`;
  } else if (ability.id === 'lapse_blue') {
    const target = nextBoard[targetSquare];
    if (!target || target.color !== enemyColor || isClassicKing(target)) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    const ca = squareToCoords(casterSquare);
    const cb = squareToCoords(targetSquare);
    const stepCol = cb.col - Math.sign(cb.col - ca.col);
    const stepRow = cb.row - Math.sign(cb.row - ca.row);
    const pullSq = coordsToSquare(stepCol, stepRow);
    affectedSquares.push(targetSquare);
    if (pullSq && !nextBoard[pullSq]) {
      delete nextBoard[targetSquare];
      nextBoard[pullSq] = target;
      affectedSquares.push(pullSq);
    }
    summaryText = `Lapse: Blue rakip taşı çekti`;
  } else if (ability.id === 'malevolent_shrine') {
    const zone = get3x3Zone(targetSquare);
    affectedSquares.push(...zone);
    let slain = 0;
    for (const sq of zone) {
      const p = nextBoard[sq];
      if (p && p.color === enemyColor && !isClassicKing(p) && slain < 2) {
        delete nextBoard[sq];
        capturedPieces.push({ square: sq, piece: p });
        slain++;
      }
    }
    domainToAdd = {
      id: `shrine_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      type: 'malevolent_shrine',
      owner: casterColor,
      center: targetSquare,
      squares: zone,
      turnsRemaining: 2,
      label: 'Malevolent Shrine',
    };
    summaryText = `Malevolent Shrine (${slain} taş doğrandı)`;
  } else if (ability.id === 'table_flip') {
    const zone = get3x3Zone(targetSquare);
    affectedSquares.push(...zone);
    const movable: { sq: Square; piece: BoardPiece }[] = [];
    const emptyPool: Square[] = [];
    for (const sq of zone) {
      const p = nextBoard[sq];
      if (p && !isClassicKing(p)) {
        movable.push({ sq, piece: p });
        delete nextBoard[sq];
        emptyPool.push(sq);
      } else if (!p) {
        emptyPool.push(sq);
      }
    }
    if (emptyPool.length > 0) {
      for (let i = 0; i < movable.length; i++) {
        const destSq = emptyPool[(i + 1) % emptyPool.length];
        const moved = movable[i].piece;
        const rankChar = destSq[1];
        if (moved.kind === 'chess' && moved.type === 'p' && (rankChar === '1' || rankChar === '8')) {
          const safeDest = emptyPool.find((s) => s[1] !== '1' && s[1] !== '8' && !nextBoard[s]) || destSq;
          nextBoard[safeDest] = moved;
          if (moved.color === enemyColor) {
            stunnedToAdd.push({ square: safeDest, turnsRemaining: 1, reason: 'table_flip' });
          }
        } else {
          nextBoard[destSq] = moved;
          if (moved.color === enemyColor) {
            stunnedToAdd.push({ square: destSq, turnsRemaining: 1, reason: 'table_flip' });
          }
        }
      }
    }
    summaryText = `Serious Table Flip (${movable.length} taş savruldu)`;
  } else if (
    ability.id === 'bajrang_gun' ||
    ability.id === 'meteor' ||
    ability.id === 'power_stone_smash' ||
    ability.id === 'chaos_hex' ||
    ability.id === 'supernova'
  ) {
    const zone = get3x3Zone(targetSquare);
    affectedSquares.push(...zone);
    const centerP = nextBoard[targetSquare];
    if (centerP && centerP.color === enemyColor && !isClassicKing(centerP)) {
      delete nextBoard[targetSquare];
      capturedPieces.push({ square: targetSquare, piece: centerP });
    }
    const stunTurns = ability.id === 'chaos_hex' || ability.id === 'supernova' ? 2 : 1;
    const stunReason = ability.id === 'chaos_hex' ? 'chaos_hex' : 'bajrang_gun';
    for (const sq of zone) {
      if (sq === targetSquare) continue;
      const p = nextBoard[sq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        stunnedToAdd.push({ square: sq, turnsRemaining: stunTurns, reason: stunReason });
      }
    }
    summaryText = `${ability.name} bölgeyi sarstı!`;
  } else if (ability.id === 'blades_of_chaos' || ability.id === 'judgment_cut') {
    const zone = get3x3Zone(targetSquare);
    affectedSquares.push(...zone);
    let slain = 0;
    for (const sq of zone) {
      const p = nextBoard[sq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        if (slain < 2) {
          delete nextBoard[sq];
          capturedPieces.push({ square: sq, piece: p });
          slain++;
        } else if (ability.id === 'judgment_cut') {
          stunnedToAdd.push({ square: sq, turnsRemaining: 1, reason: 'crimson_bands' });
        }
      }
    }
    summaryText = `${ability.name} (${slain} taş biçildi)`;
  } else if (ability.id === 'shadow_clone' || ability.id === 'obsidian_wall') {
    if (nextBoard[targetSquare] || targetSquare[1] === '1' || targetSquare[1] === '8') {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    nextBoard[targetSquare] = { kind: 'chess', color: casterColor, type: 'p' };
    affectedSquares.push(targetSquare);
    summaryText = `${ability.name}: ${targetSquare.toUpperCase()} karesinde piyon belirdi`;
  } else if (
    ability.id === 'instant_transmission' ||
    ability.id === 'odm_dash' ||
    ability.id === 'shunpo' ||
    ability.id === 'web_swing' ||
    ability.id === 'illusion_swap' ||
    ability.id === 'grandmaster_gambit'
  ) {
    if (nextBoard[targetSquare]) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    delete nextBoard[casterSquare];
    nextBoard[targetSquare] = casterPiece;
    affectedSquares.push(casterSquare, targetSquare);
    summaryText = `${ability.name} ile ${targetSquare.toUpperCase()} karesine geçildi`;
  }
  // --- CHESS BEAST VIDEO SERIES 2 ABILITIES ---
  else if (ability.id === 'rage_slash') {
    const target = nextBoard[targetSquare];
    if (!target || target.color !== enemyColor || isClassicKing(target)) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    delete nextBoard[casterSquare];
    for (const zSq of get3x3Zone(targetSquare)) {
      affectedSquares.push(zSq);
      const p = nextBoard[zSq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        delete nextBoard[zSq];
        capturedPieces.push({ square: zSq, piece: p });
      }
    }
    nextBoard[targetSquare] = casterPiece;
    summaryText = `Rage Slash! ${capturedPieces.length} rakip taş 3×3 darbeyle biçildi!`;
  } else if (ability.id === 'fallen_counter_stance') {
    casterPiece.awakened = true;
    casterPiece.counterShields = 3;
    for (const zSq of get3x3Zone(casterSquare)) {
      affectedSquares.push(zSq);
      const p = nextBoard[zSq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        delete nextBoard[zSq];
        capturedPieces.push({ square: zSq, piece: p });
      }
    }
    summaryText = 'Fallen Guardian Uyandı! 3 Counter Shield aktif!';
  } else if (ability.id === 'vira_spikes') {
    let infected = 0;
    for (const zSq of get3x3Zone(casterSquare)) {
      if (zSq === casterSquare) continue;
      const p = nextBoard[zSq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        nextBoard[zSq] = { ...p, infectedTurns: 3 };
        affectedSquares.push(zSq);
        infected++;
      }
    }
    if (infected === 0) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    summaryText = `Vira Spikes! ${infected} taş enfekte edildi (3 turda patlar ve yayılır)!`;
  } else if (ability.id === 'vira_control') {
    if (nextBoard[targetSquare]) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    nextBoard[targetSquare] = {
      kind: 'chess',
      color: casterColor,
      type: 'n',
      viraControlled: true,
    };
    affectedSquares.push(targetSquare);
    summaryText = `V1raC0ntr0l! ${targetSquare.toUpperCase()} karesinde Vira kontrollü müttefik dirildi!`;
  } else if (ability.id === 'levy_stand') {
    const { col, row } = squareToCoords(casterSquare);
    const upDr = casterColor === 'w' ? -1 : 1;
    let victimSq: Square | null = null;
    for (let step = 1; step <= 7; step++) {
      const sq = coordsToSquare(col, row + upDr * step);
      if (!sq) break;
      const p = nextBoard[sq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        victimSq = sq;
        break;
      }
    }
    if (!victimSq) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    const vic = nextBoard[victimSq]!;
    delete nextBoard[victimSq];
    capturedPieces.push({ square: victimSq, piece: vic });
    affectedSquares.push(casterSquare, victimSq);
    summaryText = `The Levy Stand! ${victimSq.toUpperCase()} karesindeki taş yakalandı!`;
  } else if (ability.id === 'the_rook_sacrifice') {
    const enemyRooks = ALL_SQUARES.filter((sq) => {
      const p = nextBoard[sq];
      return p?.kind === 'chess' && p.color === enemyColor && p.type === 'r';
    });
    let detail = '';
    if (enemyRooks.length >= 2) {
      for (const rSq of enemyRooks) {
        const rp = nextBoard[rSq];
        if (rp) {
          delete nextBoard[rSq];
          capturedPieces.push({ square: rSq, piece: rp });
          affectedSquares.push(rSq);
        }
      }
      detail = 'Rakibin 2 kalesi silindi!';
    } else if (enemyRooks.length === 1) {
      const qSq = ALL_SQUARES.find((sq) => {
        const p = nextBoard[sq];
        return p?.kind === 'chess' && p.color === enemyColor && p.type === 'q';
      });
      if (qSq) {
        stunnedToAdd.push({ square: qSq, turnsRemaining: 4, reason: 'the_rook_freeze' });
        affectedSquares.push(qSq);
      }
      detail = 'Rakip Vezir 4 tur donduruldu!';
    } else {
      for (const zSq of get3x3Zone(casterSquare)) {
        affectedSquares.push(zSq);
        const p = nextBoard[zSq];
        if (p && p.color === enemyColor && !isClassicKing(p)) {
          delete nextBoard[zSq];
          capturedPieces.push({ square: zSq, piece: p });
        }
      }
      detail = '3×3 bölge parçalandı!';
    }
    casterPiece.awakened = true;
    const homeSq: Square = casterColor === 'w' ? 'd2' : 'd7';
    if (casterSquare !== homeSq && !nextBoard[homeSq]) {
      delete nextBoard[casterSquare];
      nextBoard[homeSq] = casterPiece;
      affectedSquares.push(homeSq);
    }
    summaryText = `THE ROOK! ${detail} Çapraz hareket açıldı!`;
  } else if (ability.id === 'alien_clone_swarm') {
    let cloned = 0;
    for (const zSq of get3x3Zone(casterSquare)) {
      if (cloned >= 2) break;
      if (!nextBoard[zSq] && zSq[1] !== '1' && zSq[1] !== '8') {
        nextBoard[zSq] = { kind: 'anime', color: casterColor, characterId: 'alien_pawn' };
        affectedSquares.push(zSq);
        cloned++;
      }
    }
    const dirRow = casterColor === 'w' ? -1 : 1;
    const alienSqs = ALL_SQUARES.filter((sq) => {
      const p = nextBoard[sq];
      return p?.kind === 'anime' && p.color === casterColor && p.characterId === 'alien_pawn' && !p.awakened;
    });
    for (const aSq of alienSqs) {
      const p = nextBoard[aSq];
      if (!p) continue;
      const { col, row } = squareToCoords(aSq);
      const diagCap = [-1, 1]
        .map((dc) => coordsToSquare(col + dc, row + dirRow))
        .find((sq) => sq && nextBoard[sq]?.color === enemyColor && !isClassicKing(nextBoard[sq]));
      const stepF = coordsToSquare(col, row + dirRow);
      const dest = diagCap || (stepF && !nextBoard[stepF] ? stepF : null);
      if (dest) {
        const cap = nextBoard[dest];
        if (cap) capturedPieces.push({ square: dest, piece: cap });
        delete nextBoard[aSq];
        const evolved = (casterColor === 'w' && dest[1] === '8') || (casterColor === 'b' && dest[1] === '1');
        nextBoard[dest] = evolved && p.kind === 'anime' ? { ...p, awakened: true } : p;
        affectedSquares.push(dest);
      }
    }
    summaryText = `Uzaylı Klon Sürüsü! ${cloned} klon doğdu ve sürü ilerledi!`;
  } else if (ability.id === 'ufo_abduction') {
    const target = nextBoard[targetSquare];
    if (!target || target.color !== enemyColor || isClassicKing(target)) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    capturedPieces.push({ square: targetSquare, piece: target });
    nextBoard[targetSquare] = { kind: 'anime', color: casterColor, characterId: 'alien_pawn' };
    affectedSquares.push(targetSquare);
    summaryText = `UFO Işınlama! ${targetSquare.toUpperCase()} kaçırılıp uzaylı klona dönüştürüldü!`;
  } else if (ability.id === 'ufo_evolve') {
    casterPiece.awakened = true;
    let beamed = 0;
    for (const zSq of get3x3Zone(casterSquare)) {
      affectedSquares.push(zSq);
      const p = nextBoard[zSq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        delete nextBoard[zSq];
        capturedPieces.push({ square: zSq, piece: p });
        beamed++;
      }
    }
    summaryText = `UFO Evrimi Tamamlandı! Tam Vezir gücü + ${beamed} rakip taş ışınlandı!`;
  } else if (ability.id === 'venom_pool') {
    const zone3 = get3x3Zone(targetSquare);
    affectedSquares.push(...zone3);
    let melted = 0;
    for (const zSq of zone3) {
      if (!nextMarkers.some((m) => m.square === zSq && m.type === 'venom_pool' && m.owner === casterColor)) {
        nextMarkers.push({ square: zSq, type: 'venom_pool', owner: casterColor, turnsRemaining: 3 });
      }
      const p = nextBoard[zSq];
      if (p && p.color === enemyColor && !isClassicKing(p) && melted < 2) {
        delete nextBoard[zSq];
        capturedPieces.push({ square: zSq, piece: p });
        melted++;
      }
    }
    summaryText = `Zehir Havuzu (3×3)! ${melted} taş eridi ve 3 turluk asit alanı kuruldu!`;
  } else if (ability.id === 'hazard_minion_blast') {
    let detonated = 0;
    // Detonate existing minion or self if minion
    const existingMinionSq =
      casterPiece.characterId === 'hazard_minion'
        ? casterSquare
        : ALL_SQUARES.find((sq) => {
            const p = nextBoard[sq];
            return p?.kind === 'anime' && p.color === casterColor && p.characterId === 'hazard_minion';
          });
    if (existingMinionSq) {
      delete nextBoard[existingMinionSq];
      const { col, row } = squareToCoords(existingMinionSq);
      for (let i = 0; i < 8; i++) {
        const rSq = coordsToSquare(i, row);
        const fSq = coordsToSquare(col, i);
        for (const bSq of [rSq, fSq]) {
          if (!bSq) continue;
          affectedSquares.push(bSq);
          const p = nextBoard[bSq];
          if (p && p.color === enemyColor && !isClassicKing(p)) {
            delete nextBoard[bSq];
            capturedPieces.push({ square: bSq, piece: p });
            detonated++;
          }
        }
      }
      if (casterPiece.characterId === 'hazard_insect') {
        casterPiece.hazardExplosions = (casterPiece.hazardExplosions ?? 0) + 1;
        if (casterPiece.hazardExplosions >= 3) casterPiece.awakened = true;
      }
    }
    if (casterPiece.characterId === 'hazard_insect' && !nextBoard[targetSquare]) {
      nextBoard[targetSquare] = { kind: 'anime', color: casterColor, characterId: 'hazard_minion', minionMoves: 0 };
      affectedSquares.push(targetSquare);
    }
    summaryText = existingMinionSq
      ? `Hazard Minion Haç Patlaması! ${detonated} taş yok edildi!`
      : `Hazard Minion ${targetSquare.toUpperCase()} karesine bırakıldı!`;
  } else if (ability.id === 'mutated_acid_surge') {
    casterPiece.awakened = true;
    grantsTimeStopMoves = 2;
    const kingSq = findRoyalKingSquare(nextBoard, casterColor);
    const shieldCenter = kingSq ?? casterSquare;
    for (const zSq of get3x3Zone(shieldCenter)) {
      affectedSquares.push(zSq);
      if (!nextMarkers.some((m) => m.square === zSq && m.type === 'acid_shield' && m.owner === casterColor)) {
        nextMarkers.push({ square: zSq, type: 'acid_shield', owner: casterColor, turnsRemaining: 5 });
      }
      const p = nextBoard[zSq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        delete nextBoard[zSq];
        capturedPieces.push({ square: zSq, piece: p });
      }
    }
    summaryText = 'MUTATED HAZARD INSECT! Şaha 3×3 Asit Kalkanı örüldü ve 2 hamle hakkı açıldı!';
  }
  // --- CHESS BEAST VIDEO SERIES 3 ABILITIES (Three-Headed Knight, Sniper King, Beast Bishop, Reaper) ---
  else if (ability.id === 'cerberus_jump_cleave') {
    const target = nextBoard[targetSquare];
    if (!target || target.color !== enemyColor || isClassicKing(target)) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    delete nextBoard[casterSquare];
    delete nextBoard[targetSquare];
    capturedPieces.push({ square: targetSquare, piece: target });
    nextBoard[targetSquare] = casterPiece;
    affectedSquares.push(casterSquare, targetSquare);
    for (const zSq of get3x3Zone(targetSquare)) {
      if (zSq === targetSquare) continue;
      const adj = nextBoard[zSq];
      if (adj && adj.color === enemyColor && !isClassicKing(adj)) {
        delete nextBoard[zSq];
        capturedPieces.push({ square: zSq, piece: adj });
        affectedSquares.push(zSq);
        break;
      }
    }
    summaryText = `Üç Başlı Sıçrayış! ${capturedPieces.length} rakip taş avlandı!`;
  } else if (ability.id === 'cerberus_corner_ambush') {
    if (nextBoard[targetSquare]) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    delete nextBoard[casterSquare];
    nextBoard[targetSquare] = casterPiece;
    grantsTimeStopMoves = 1;
    affectedSquares.push(casterSquare, targetSquare);
    summaryText = `Köşe Hücumu! ${targetSquare.toUpperCase()} karesine uçtu ve +1 ücretsiz hamle kazandı!`;
  } else if (ability.id === 'hydra_knight_roar') {
    let slain = 0;
    for (const zSq of get3x3Zone(casterSquare)) {
      if (zSq === casterSquare) continue;
      affectedSquares.push(zSq);
      const adj = nextBoard[zSq];
      if (adj && adj.color === enemyColor && !isClassicKing(adj) && slain < 2) {
        delete nextBoard[zSq];
        capturedPieces.push({ square: zSq, piece: adj });
        slain++;
      }
    }
    const summonSq =
      get3x3Zone(casterSquare).find((sq) => !nextBoard[sq]) ??
      ALL_SQUARES.find((sq) => (casterColor === 'w' ? ['1', '2', '3'] : ['8', '7', '6']).includes(sq[1]) && !nextBoard[sq]);
    if (summonSq) {
      nextBoard[summonSq] = { kind: 'chess', color: casterColor, type: 'n' };
      affectedSquares.push(summonSq);
    }
    summaryText = `Üçlü Kükreme! ${slain} rakip silindi${summonSq ? ` ve ${summonSq.toUpperCase()} karesine dost At çağrıldı` : ''}!`;
  } else if (ability.id === 'sniper_shot') {
    const ammo = casterPiece.ammoRemaining ?? 6;
    const target = nextBoard[targetSquare];
    if (ammo < 1 || !target || target.color !== enemyColor || isClassicKing(target)) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    delete nextBoard[targetSquare];
    capturedPieces.push({ square: targetSquare, piece: target });
    casterPiece.ammoRemaining = ammo - 1;
    stunnedToAdd.push({ square: casterSquare, turnsRemaining: 1, reason: 'sniper_recoil' });
    affectedSquares.push(casterSquare, targetSquare);
    summaryText = `TAM İSABET! ${targetSquare.toUpperCase()} uzaktan vuruldu (${ammo - 1}/6 mermi, 1 tur geri tepme)!`;
  } else if (ability.id === 'sniper_piercing_shot') {
    const ammo = casterPiece.ammoRemaining ?? 6;
    if (ammo < 2) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    const ray = getRaySquares(casterSquare, targetSquare, ability.range);
    let hits = 0;
    for (const sq of ray) {
      affectedSquares.push(sq);
      const p = nextBoard[sq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        delete nextBoard[sq];
        capturedPieces.push({ square: sq, piece: p });
        hits++;
        if (hits >= 2) break;
      }
    }
    casterPiece.ammoRemaining = ammo - 2;
    stunnedToAdd.push({ square: casterSquare, turnsRemaining: 1, reason: 'sniper_recoil' });
    summaryText = `Delici Atış (Part 4)! Hat boyunca ${hits} taş vuruldu (${ammo - 2}/6 mermi)!`;
  } else if (ability.id === 'sniper_reload') {
    const ammo = casterPiece.ammoRemaining ?? 6;
    casterPiece.ammoRemaining = Math.min(6, ammo + 2);
    clearCasterStun = true;
    affectedSquares.push(casterSquare);
    summaryText = `Şarjör Yenilendi! (${casterPiece.ammoRemaining}/6 Mermi hazır ve geri tepme çözüldü)`;
  } else if (ability.id === 'beast_fang_dash') {
    const target = nextBoard[targetSquare];
    if (!target || target.color !== enemyColor || isClassicKing(target)) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    delete nextBoard[casterSquare];
    delete nextBoard[targetSquare];
    capturedPieces.push({ square: targetSquare, piece: target });
    affectedSquares.push(casterSquare, targetSquare);
    for (const zSq of get3x3Zone(targetSquare)) {
      if (zSq === targetSquare) continue;
      const adj = nextBoard[zSq];
      if (adj && adj.color === enemyColor && !isClassicKing(adj)) {
        delete nextBoard[zSq];
        capturedPieces.push({ square: zSq, piece: adj });
        affectedSquares.push(zSq);
        break;
      }
    }
    casterPiece.beastKills = (casterPiece.beastKills ?? 0) + capturedPieces.length;
    if ((casterPiece.beastKills ?? 0) >= 3) casterPiece.awakened = true;
    nextBoard[targetSquare] = casterPiece;
    summaryText = `Canavar Pençesi! ${capturedPieces.length} rakip taş parçalandı!`;
  } else if (ability.id === 'beast_antler_nova') {
    const zone = get3x3Zone(targetSquare);
    affectedSquares.push(...zone);
    let slain = 0;
    for (const zSq of zone) {
      const p = nextBoard[zSq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        if (slain < 2) {
          delete nextBoard[zSq];
          capturedPieces.push({ square: zSq, piece: p });
          slain++;
        } else {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: 'crimson_bands' });
        }
      }
    }
    casterPiece.beastKills = (casterPiece.beastKills ?? 0) + slain;
    if ((casterPiece.beastKills ?? 0) >= 3) casterPiece.awakened = true;
    summaryText = `Zümrüt Boynuz Patlaması! ${slain} taş silindi ve kalanlar 2 tur dondu!`;
  } else if (ability.id === 'beast_clone_pounce') {
    if (nextBoard[targetSquare]) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    nextBoard[targetSquare] = { kind: 'chess', color: casterColor, type: 'b' };
    casterPiece.awakened = true;
    affectedSquares.push(casterSquare, targetSquare);
    summaryText = `Vahşi Klon & Uyanış! ${targetSquare.toUpperCase()} karesinde dost Fil belirdi ve Beast Bishop uyandı!`;
  } else if (ability.id === 'reaper_scythe_sweep') {
    const zone = get3x3Zone(targetSquare);
    affectedSquares.push(...zone);
    let slain = 0;
    let marked = 0;
    for (const zSq of zone) {
      const p = nextBoard[zSq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        if (slain < 2) {
          delete nextBoard[zSq];
          capturedPieces.push({ square: zSq, piece: p });
          slain++;
        } else {
          nextBoard[zSq] = { ...p, soulMarkTurns: 3 };
          marked++;
        }
      }
    }
    casterPiece.soulsHarvested = (casterPiece.soulsHarvested ?? 0) + slain;
    if ((casterPiece.soulsHarvested ?? 0) >= 3) casterPiece.awakened = true;
    summaryText = `Ölüm Tırpanı! ${slain} ruh biçildi${marked > 0 ? `, ${marked} taşa Ruh Damgası vuruldu` : ''}!`;
  } else if (ability.id === 'reaper_soul_mark') {
    const target = nextBoard[targetSquare];
    if (!target || target.color !== enemyColor || isClassicKing(target)) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    affectedSquares.push(targetSquare);
    if ((target.soulMarkTurns ?? 0) > 0) {
      delete nextBoard[targetSquare];
      capturedPieces.push({ square: targetSquare, piece: target });
      casterPiece.soulsHarvested = (casterPiece.soulsHarvested ?? 0) + 1;
      if ((casterPiece.soulsHarvested ?? 0) >= 3) casterPiece.awakened = true;
      summaryText = `Ruh Hasadı! Damgalı ${targetSquare.toUpperCase()} taşı anında biçildi!`;
    } else {
      nextBoard[targetSquare] = { ...target, soulMarkTurns: 3 };
      summaryText = `Ruh Damgası! ${targetSquare.toUpperCase()} 3 turluk ölüm sayacına girdi!`;
    }
  } else if (ability.id === 'reaper_soul_harvest') {
    let harvested = 0;
    for (const sq of ALL_SQUARES) {
      const p = nextBoard[sq];
      if (p && p.color === enemyColor && !isClassicKing(p) && (p.soulMarkTurns ?? 0) > 0) {
        delete nextBoard[sq];
        capturedPieces.push({ square: sq, piece: p });
        affectedSquares.push(sq);
        harvested++;
      }
    }
    if (harvested === 0) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    casterPiece.soulsHarvested = (casterPiece.soulsHarvested ?? 0) + harvested;
    casterPiece.awakened = true;
    summaryText = `BÜYÜK RUH HASADI! ${harvested} damgalı ruh biçildi ve The Reaper uyandı!`;
  }
  // --- CHESS BEAST PART 4 ABILITIES (Phoenix, Necromancer, The Rider, SCP-049, Hex King) ---
  else if (ability.id === 'phoenix_fireball') {
    const ray = getRaySquares(casterSquare, targetSquare, ability.range);
    let hits = 0;
    for (const sq of ray) {
      affectedSquares.push(sq);
      nextMarkers = nextMarkers.filter((m) => !(m.square === sq && m.type === 'phoenix_flame'));
      nextMarkers.push({ square: sq, type: 'phoenix_flame', owner: casterColor, turnsRemaining: 2 });
      const p = nextBoard[sq];
      if (p) {
        if (p.color === enemyColor && !isClassicKing(p)) {
          delete nextBoard[sq];
          capturedPieces.push({ square: sq, piece: p });
          hits++;
        }
        break;
      }
    }
    summaryText = `Fireball! ${hits > 0 ? 'Hedef küle döndü ve alev izi bırakıldı!' : 'Hat boyunca alev topu fırlatıldı!'}`;
  } else if (ability.id === 'phoenix_flame_trail') {
    if (nextBoard[targetSquare]) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    const dir = getRayDirection(casterSquare, targetSquare);
    const trailSquares: Square[] = [casterSquare];
    if (dir) {
      const dist = chebyshevDist(casterSquare, targetSquare);
      const ca = squareToCoords(casterSquare);
      for (let s = 1; s < dist; s++) {
        const mSq = coordsToSquare(ca.col + dir.dc * s, ca.row + dir.dr * s);
        if (mSq) trailSquares.push(mSq);
      }
    }
    delete nextBoard[casterSquare];
    nextBoard[targetSquare] = casterPiece;
    for (const fSq of trailSquares) {
      nextMarkers = nextMarkers.filter((m) => !(m.square === fSq && m.type === 'phoenix_flame'));
      nextMarkers.push({ square: fSq, type: 'phoenix_flame', owner: casterColor, turnsRemaining: 2 });
    }
    affectedSquares.push(...trailSquares, targetSquare);
    summaryText = `Flame Trail! ${trailSquares.length} kare 2 turluk ölümcül alevle tutuşturuldu!`;
  } else if (ability.id === 'necro_revive_rotten') {
    if (nextBoard[targetSquare]) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    const pool = [...(casterPiece.necroGraveyard ?? [])];
    const order: PieceSymbol[] = ['q', 'r', 'b', 'n', 'p'];
    let picked: PieceSymbol = 'p';
    for (const sym of order) {
      const idx = pool.indexOf(sym);
      if (idx !== -1) {
        picked = sym;
        pool.splice(idx, 1);
        break;
      }
    }
    casterPiece.necroGraveyard = pool;
    nextBoard[targetSquare] = {
      kind: 'chess',
      color: casterColor,
      type: picked,
      revivedByNecro: true,
    };
    affectedSquares.push(casterSquare, targetSquare);
    summaryText = `Revive the Rotten! ${targetSquare.toUpperCase()} karesinde dost ${getPieceDisplayName(nextBoard[targetSquare]!)} diriltildi!`;
  } else if (ability.id === 'necro_soul_attack') {
    const target = nextBoard[targetSquare];
    if (!target || target.color !== enemyColor || isClassicKing(target)) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    const absorbed: PieceSymbol =
      target.kind === 'chess'
        ? target.type === 'k'
          ? 'q'
          : target.type
        : (CHARACTERS[target.characterId]?.fenProxy ?? 'q');
    delete nextBoard[targetSquare];
    capturedPieces.push({ square: targetSquare, piece: target });
    const prevPatterns = casterPiece.devouredPatterns ?? [];
    if (!prevPatterns.includes(absorbed)) {
      casterPiece.devouredPatterns = [...prevPatterns, absorbed];
    }
    casterPiece.necroGraveyard = [...(casterPiece.necroGraveyard ?? []), absorbed];
    affectedSquares.push(casterSquare, targetSquare);
    summaryText = `Soul Attack! ${targetSquare.toUpperCase()} taşı yok edildi, mezarlığa eklendi ve hareketi yutuldu!`;
  } else if (ability.id === 'rider_hit_and_run') {
    const target = nextBoard[targetSquare];
    const used = casterPiece.abilityUses?.rider_hit_and_run ?? 0;
    if (used >= 3 || !target || target.color !== enemyColor || isClassicKing(target)) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    delete nextBoard[targetSquare];
    capturedPieces.push({ square: targetSquare, piece: target });
    casterPiece.abilityUses = { ...(casterPiece.abilityUses ?? {}), rider_hit_and_run: used + 1 };
    affectedSquares.push(casterSquare, targetSquare);
    summaryText = `Hit & Run (${used + 1}/3)! ${targetSquare.toUpperCase()} vuruldu ve The Rider karesine döndü!`;
  } else if (ability.id === 'rider_stay_still') {
    const used = casterPiece.abilityUses?.rider_stay_still ?? 0;
    if (used >= 3) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    casterPiece.abilityUses = { ...(casterPiece.abilityUses ?? {}), rider_stay_still: used + 1 };
    affectedSquares.push(casterSquare);
    summaryText = `Stay Still (${used + 1}/3)! The Rider yerinde bekledi ve sırayı rakibe verdi!`;
  } else if (ability.id === 'scp_diagnose_pestilence') {
    const target = nextBoard[targetSquare];
    if (!target || target.color !== enemyColor || isClassicKing(target)) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    nextBoard[targetSquare] = { ...target, pestilenceMarked: true };
    affectedSquares.push(casterSquare, targetSquare);
    summaryText = `Veba Teşhisi! ${targetSquare.toUpperCase()} kalıcı Veba Damgası aldı!`;
  } else if (ability.id === 'scp_surgical_cure') {
    const target = nextBoard[targetSquare];
    if (!target || target.color !== enemyColor || isClassicKing(target) || !target.pestilenceMarked) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    capturedPieces.push({ square: targetSquare, piece: target });
    const converted: BoardPiece =
      target.kind === 'chess' && target.type === 'p'
        ? { kind: 'anime', color: casterColor, characterId: 'scp_049_2' }
        : { ...target, color: casterColor, pestilenceMarked: false };
    nextBoard[targetSquare] = converted;
    affectedSquares.push(casterSquare, targetSquare);
    summaryText = `The Cure! ${targetSquare.toUpperCase()} tedavi edilip ${getPieceDisplayName(converted)} olarak orduya katıldı!`;
  } else if (ability.id === 'hex_summon_guard') {
    if (nextBoard[targetSquare]) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    const count = casterPiece.hexSpawnCount ?? 0;
    const mod = count % 4;
    const spawnId: CharacterId = mod === 3 ? 'hex_rook' : mod === 2 ? 'hex_knight' : 'hex_pawn';
    nextBoard[targetSquare] = { kind: 'anime', color: casterColor, characterId: spawnId };
    casterPiece.hexSpawnCount = count + 1;
    nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'hex_tile'));
    nextMarkers.push({ square: targetSquare, type: 'hex_tile', owner: casterColor, turnsRemaining: 4 });
    affectedSquares.push(casterSquare, targetSquare);
    summaryText = `Hex Ordusu! ${targetSquare.toUpperCase()} karesinde ${CHARACTERS[spawnId]?.name ?? spawnId} yaratıldı!`;
  } else if (ability.id === 'hex_curse_ring') {
    const zone = get3x3Zone(targetSquare);
    affectedSquares.push(...zone);
    let cursed = 0;
    let knightSpawned: Square | null = null;
    for (const zSq of zone) {
      nextMarkers = nextMarkers.filter((m) => !(m.square === zSq && m.type === 'hex_tile'));
      nextMarkers.push({ square: zSq, type: 'hex_tile', owner: casterColor, turnsRemaining: 4 });
      const p = nextBoard[zSq];
      if (p && p.color === enemyColor && !isClassicKing(p) && cursed < 2) {
        stunnedToAdd.push({ square: zSq, turnsRemaining: 1, reason: 'hex_curse' });
        cursed++;
      } else if (!p && !knightSpawned && casterPiece.characterId === 'hex_king') {
        nextBoard[zSq] = { kind: 'anime', color: casterColor, characterId: 'hex_knight' };
        casterPiece.hexSpawnCount = (casterPiece.hexSpawnCount ?? 0) + 1;
        knightSpawned = zSq;
      }
    }
    summaryText = `Altıgen Lanet Çemberi! ${cursed} rakip 1 tur kilitlendi${knightSpawned ? ` ve ${knightSpawned.toUpperCase()} karesinde Hex Knight doğdu` : ''}!`;
  } else if (ability.id === 'hex_sovereign_nova') {
    const zone = get3x3Zone(casterSquare).filter((sq) => sq !== casterSquare);
    affectedSquares.push(casterSquare, ...zone);
    let slain = 0;
    for (const zSq of zone) {
      nextMarkers = nextMarkers.filter((m) => !(m.square === zSq && m.type === 'hex_tile'));
      nextMarkers.push({ square: zSq, type: 'hex_tile', owner: casterColor, turnsRemaining: 4 });
      const p = nextBoard[zSq];
      if (p && p.color === enemyColor && !isClassicKing(p) && slain < 2) {
        delete nextBoard[zSq];
        capturedPieces.push({ square: zSq, piece: p });
        slain++;
      }
    }
    const rookSq = zone.find((sq) => !nextBoard[sq]);
    if (rookSq) {
      nextBoard[rookSq] = { kind: 'anime', color: casterColor, characterId: 'hex_rook' };
      casterPiece.hexSpawnCount = (casterPiece.hexSpawnCount ?? 0) + 1;
      affectedSquares.push(rookSq);
    }
    summaryText = `Hex Hükümdar Patlaması! ${slain} taş temizlendi${rookSq ? ` ve ${rookSq.toUpperCase()} karesinde Hex Sentinel yükseldi` : ''}!`;
  } else if (
    ability.id === 'hk_vengeful_spirit' ||
    ability.id === 'hk_needle_throw' ||
    ability.id === 'hk_soul_daggers' ||
    ability.id === 'hk_sunbeam_wall' ||
    ability.id === 'hk_mantis_boomerang' ||
    ability.id === 'vader_saber_throw' ||
    ability.id === 't800_shotgun' ||
    ability.id === 'sonic_spin_dash' ||
    ability.id === 'link_sword_beam' ||
    ability.id === 'doom_bfg' ||
    ability.id === 'solar_corona' ||
    ability.id === 'malenia_waterfowl' ||
    ability.id === 'cuphead_peashooter' ||
    ability.id === 'pikachu_thunderbolt' ||
    ability.id === 'jack_cannon_broadside' ||
    ability.id === 'batman_batarang' ||
    ability.id === 'zeus_thunderbolt' ||
    ability.id === 'aang_air_scooter' ||
    ability.id === 'edward_alchemy_spike' ||
    ability.id === 'radahn_gravity_spear' ||
    ability.id === 'sekiro_prosthetic_shuriken' ||
    ability.id === 'lara_dual_pistols' ||
    ability.id === 'samus_charge_beam' ||
    ability.id === 'ryu_hadouken' ||
    ability.id === 'giant_plasma_cannon' ||
    ability.id === 'indy_boulder_trap' ||
    ability.id === 'thor_mjolnir_throw' ||
    ability.id === 'poseidon_tsunami' ||
    ability.id === 'gumball_paintball' ||
    ability.id === 'mikasa_thunder_spear' ||
    ability.id === 'paladin_astral_lance' ||
    ability.id === 'vegeta_final_flash' ||
    ability.id === 'zoro_onigiri' ||
    ability.id === 'frieren_zoltraak' ||
    ability.id === 'guts_dragonslayer' ||
    ability.id === 'bakugo_ap_shot' ||
    ability.id === 'hk_soul_barrage' ||
    ability.id === 'hk_lost_kin_dash' ||
    ability.id === 'nier_pod_laser' ||
    ability.id === 'cloud_blade_beam' ||
    ability.id === 'aloy_tearblast' ||
    ability.id === 'megaman_x_buster' ||
    ability.id === 'chunli_kikoken' ||
    ability.id === 'freddy_nightmare_claws' ||
    ability.id === 'rick_ion_cannon' ||
    ability.id === 'finn_scarlet_slash' ||
    ability.id === 'athena_spear_wisdom' ||
    ability.id === 'leviathan_tsunami' ||
    ability.id === 'rick_prime_portal_laser' ||
    ability.id === 'ford_magnet_gun' ||
    ability.id === 'ultron_reality_beam' ||
    ability.id === 'aizen_raikoho' ||
    ability.id === 'yhwach_heizen_heilig' ||
    ability.id === 'rimuru_megiddo' ||
    ability.id === 'rimuru_storm_dragon' ||
    ability.id === 'mob_unknown_percent' ||
    ability.id === 'kaneki_kakuja_barrage' ||
    ability.id === 'hk_pale_void_shriek' ||
    ability.id === 'strange_bolts_balthakk' ||
    ability.id === 'lex_kryptonite_laser' ||
    ability.id === 'homelander_laser_eyes' ||
    ability.id === 'broly_gigantic_roar' ||
    ability.id === 'shanks_kamusari' ||
    ability.id === 'glados_turret_laser' ||
    ability.id === 'shadow_chaos_spear' ||
    ability.id === 'v1_coin_ricochet' ||
    ability.id === 'sentinel_photon_laser' ||
    ability.id === 'david_cyberskeleton' ||
    ability.id === 'lucy_monowire' ||
    ability.id === 'asura_mantra_beam' ||
    ability.id === 'gpz_flailing_charge' ||
    ability.id === 'sisters_triple_lunge' ||
    ability.id === 'escanor_divine_sword' ||
    ability.id === 'cell_solar_kamehameha' ||
    ability.id === 'frieza_death_beam' ||
    ability.id === 'sasuke_indras_arrow' ||
    ability.id === 'alucard_jackal_casull' ||
    ability.id === 'spike_swordfish_strafe' ||
    ability.id === 'po_chi_dragon' ||
    ability.id === 'optimus_ion_blaster' ||
    ability.id === 'megatron_fusion_cannon' ||
    ability.id === 'zero_z_saber' ||
    ability.id === 'aetherion_astral_blade' ||
    ability.id === 'archon_gravity_collapse' ||
    ability.id === 'denji_chain_ripcord' ||
    ability.id === 'all_might_detroit_wind' ||
    ability.id === 'naruto_baryon_rasengan' ||
    ability.id === 'zoro_dragon_damnation' ||
    ability.id === 'meruem_zero_rage' ||
    ability.id === 'joker_sinful_shell' ||
    ability.id === 'warden_sonic_boom' ||
    ability.id === 'traitor_infection_scythes' ||
    ability.id === 'raiden_mk_god_ray' ||
    ability.id === 'nero_red_queen_exceed' ||
    ability.id === 'solaire_sunlight_spear' ||
    ability.id === 'jinx_zap_laser' ||
    ability.id === 'invincible_viltrum_charge' ||
    ability.id === 'palpatine_force_lightning' ||
    ability.id === 'seraph_spectrum_beam' ||
    ability.id === 'chronos_paradox_beam' ||
    ability.id === 'yuta_true_love_beam' ||
    ability.id === 'toji_chain_thousand_miles' ||
    ability.id === 'whitebeard_seaquake_tilt' ||
    ability.id === 'minato_kurama_flash' ||
    ability.id === 'giorno_muda_requiem' ||
    ability.id === 'jotaro_star_finger' ||
    ability.id === 'hk_nosk_skitter_rush' ||
    ability.id === 'hk_hive_needle_dash' ||
    ability.id === 'hk_watcher_roll_smash' ||
    ability.id === 'hk_markoth_dream_nails' ||
    ability.id === 'chara_erase_world' ||
    ability.id === 'papyrus_bone_trousle' ||
    ability.id === 'gael_corona_discus' ||
    ability.id === 'godfrey_golden_axe_cleave' ||
    ability.id === 'artorias_wolf_greatsword' ||
    ability.id === 'arthas_defile_zone' ||
    ability.id === 'sylvanas_shadow_dagger' ||
    ability.id === 'link_totk_master_beam' ||
    ability.id === 'captain_shield_ricochet' ||
    ability.id === 'hulk_thunder_clap' ||
    ability.id === 'luke_green_saber_arc' ||
    ability.id === 'shrek_onion_layers' ||
    ability.id === 'void_seraphim_lances' ||
    ability.id === 'astral_starlight_ray' ||
    ability.id === 'obsidian_dread_cleave' ||
    ability.id === 'zenitsu_flaming_thunder_god' ||
    ability.id === 'muzan_spine_whips' ||
    ability.id === 'hisoka_card_fan' ||
    ability.id === 'kenpachi_eyepatch_off' ||
    ability.id === 'madara_light_fang' ||
    ability.id === 'gohan_special_beam_cannon' ||
    ability.id === 'sukuna_world_cutting_slash' ||
    ability.id === 'hk_shockwave_crawl' ||
    ability.id === 'hk_crystal_laser_beam' ||
    ability.id === 'hk_white_knight_charge' ||
    ability.id === 'hk_sly_great_dash_slash' ||
    ability.id === 'malenia_phantom_spirits' ||
    ability.id === 'radagon_golden_spear' ||
    ability.id === 'safer_heartless_angel' ||
    ability.id === 'asgore_trident_break' ||
    ability.id === 'flowey_vine_nuke' ||
    ability.id === 'fury_bowser_hyper_breath' ||
    ability.id === 'akuma_messatsu_gohadou' ||
    ability.id === 'kazuya_devil_beam' ||
    ability.id === 'thor_stormbreaker_throw' ||
    ability.id === 'flash_lightning_tornado' ||
    ability.id === 'darkseid_omega_beams' ||
    ability.id === 'obiwan_force_push' ||
    ability.id === 'wukong_giant_staff' ||
    ability.id === 'storm_sov_tempest_ray' ||
    ability.id === 'valkyrie_valhalla_cleave' ||
    ability.id === 'ichibei_ichimonji_slash' ||
    ability.id === 'urahara_scream_benihime' ||
    ability.id === 'hashirama_deep_forest' ||
    ability.id === 'netero_99_hand_ray' ||
    ability.id === 'jiren_glare_ray' ||
    ability.id === 'jiren_red_heat_beam' ||
    ability.id === 'trafalgar_law_gamma_knife' ||
    ability.id === 'blackbeard_dark_pull_ray' ||
    ability.id === 'tatsumaki_psychic_lance' ||
    ability.id === 'hk_sheo_rainbow_brush' ||
    ability.id === 'hk_oro_mato_nail_ray' ||
    ability.id === 'hk_xero_betrayal_ray' ||
    ability.id === 'hk_galien_orb_barrage' ||
    ability.id === 'hk_lace_silk_parry_ray' ||
    ability.id === 'sekiro_isshin_dragon_flash' ||
    ability.id === 'ranni_adula_moonblade' ||
    ability.id === 'blaidd_frost_greatsword' ||
    ability.id === 'spamton_big_shot' ||
    ability.id === 'jevil_carousel_ray' ||
    ability.id === 'wesker_cobra_strike' ||
    ability.id === 'nemesis_tentacle_pull' ||
    ability.id === 'ryu_hayabusa_dragon_ray' ||
    ability.id === 'ekko_timewinder' ||
    ability.id === 'vi_vault_breaker' ||
    ability.id === 'undyne_justice_spear' ||
    ability.id === 'superman_heat_vision' ||
    ability.id === 'wonder_woman_lasso_truth' ||
    ability.id === 'silver_surfer_board_dash' ||
    ability.id === 'kylo_crossguard_slash' ||
    ability.id === 'astral_prism_ray' ||
    ability.id === 'crimson_shogun_execution_ray' ||
    ability.id === 'tempest_seraph_bolt_ray' ||
    ability.id === 'void_harbinger_beam' ||
    ability.id === 'eternal_architect_prism_ray' ||
    ability.id === 'byakuya_shukei_hakuteiken' ||
    ability.id === 'ulquiorra_cero_oscuras' ||
    ability.id === 'yoriichi_clear_world_ray' ||
    ability.id === 'kokushibo_crescent_storm' ||
    ability.id === 'akaza_air_type_barrage' ||
    ability.id === 'giyu_constant_flux' ||
    ability.id === 'sanemi_dust_whirlwind' ||
    ability.id === 'mahoraga_extermination_blade' ||
    ability.id === 'kizaru_ama_no_murakumo' ||
    ability.id === 'garp_love_fist_ray' ||
    ability.id === 'lelouch_shinkiro_beam' ||
    ability.id === 'simon_giga_drill_break' ||
    ability.id === 'trunks_sword_of_hope' ||
    ability.id === 'hk_elder_hu_pancake_slam' ||
    ability.id === 'hk_gorb_mind_spears' ||
    ability.id === 'asriel_chaos_buster' ||
    ability.id === 'mettaton_heart_beam' ||
    ability.id === 'susie_rude_buster' ||
    ability.id === 'morgott_holy_spear_charge' ||
    ability.id === 'nameless_king_sunlight_spear' ||
    ability.id === 'zagreus_bloodstone_cast' ||
    ability.id === 'leon_parry_silver_blade' ||
    ability.id === 'green_lantern_ring_beam' ||
    ability.id === 'reverse_flash_paradox_dash' ||
    ability.id === 'mace_windu_force_slam' ||
    ability.id === 'raiden_musou_no_hitotachi' ||
    ability.id === 'solar_emperor_helion_lance' ||
    ability.id === 'doom_2099_nanite_ray' ||
    ability.id === 'doom_herald_power_cosmic' ||
    ability.id === 'galactus_cosmic_beam' ||
    ability.id === 'dark_phoenix_star_beam' ||
    ability.id === 'black_bolt_whisper' ||
    ability.id === 'kaguya_all_killing_ash' ||
    ability.id === 'mihawk_yoru_crescent' ||
    ability.id === 'gilgamesh_gate_of_babylon' ||
    ability.id === 'saber_excalibur_ray' ||
    ability.id === 'davoth_hell_blade_ray' ||
    ability.id === 'soul_of_cinder_great_lance' ||
    ability.id === 'queen_battery_acid_beam' ||
    ability.id === 'roaring_titan_fountain_beam' ||
    ability.id === 'knull_all_black_ray' ||
    ability.id === 'thor_rune_odin_ray' ||
    ability.id === 'cgr_highway_beam' ||
    ability.id === 'hulk_gamma_thunderclap_ray' ||
    ability.id === 'luffy_gear5_dawn_gatling' ||
    ability.id === 'ichigo_true_getsuga_jujisho' ||
    ability.id === 'radahn_miquella_light_ray' ||
    ability.id === 'bayle_flame_lightning_ray' ||
    ability.id === 'eternity_cosmos_ray' ||
    ability.id === 'tribunal_golden_beam' ||
    ability.id === 'molecule_disintegrate_ray' ||
    ability.id === 'franklin_nova_ray' ||
    ability.id === 'hom_scarlet_ray' ||
    ability.id === 'onslaught_magnetic_ray' ||
    ability.id === 'omega_mag_pole_ray' ||
    ability.id === 'white_phoenix_crown_ray' ||
    ability.id === 'golden_sentry_watch_ray' ||
    ability.id === 'manhattan_atom_ray' ||
    ability.id === 'antimonitor_shadow_ray' ||
    ability.id === 'lucifer_starlight_ray' ||
    ability.id === 'cas_heat_vision_ray' ||
    ability.id === 'wally_speed_force_ray' ||
    ability.id === 'doomsday_bone_ray' ||
    ability.id === 'brainiac_coluan_ray' ||
    ability.id === 'featherine_quill_ray' ||
    ability.id === 'anos_destruction_ray' ||
    ability.id === 'antispiral_granzeboma_ray' ||
    ability.id === 'zamasu_blades_ray' ||
    ability.id === 'jiren_heat_ray' ||
    ability.id === 'yuji_black_flash_ray' ||
    ability.id === 'renji_hikotsu_taiho_ray' ||
    ability.id === 'juubidara_light_fang_ray' ||
    ability.id === 'prime_wb_murakumo_ray' ||
    ability.id === 'ashen_one_sunlight_ray' ||
    ability.id === 'tarnished_wave_gold_ray' ||
    ability.id === 'placidusax_red_lightning_ray' ||
    ability.id === 'slayer_shield_saw_ray' ||
    ability.id === 'kratos_draupnir_ray' ||
    ability.id === 'vergil_dimension_ray' ||
    ability.id === 'infamous_iron_repulsor' ||
    ability.id === 'doom_sorcerer_crimson_ray' ||
    ability.id === 'doom_dino_cosmic_roar' ||
    ability.id === 'doom_ramatut_sphinx_beam' ||
    ability.id === 'sentry_photon_dash' ||
    ability.id === 'killmonger_multiverse_spear' ||
    ability.id === 'shigaraki_all_for_one_surge' ||
    ability.id === 'doflamingo_overheat_whip' ||
    ability.id === 'kars_light_blade_ray' ||
    ability.id === 'rem_al_huma_freeze' ||
    ability.id === 'yuno_spirit_zephyr' ||
    ability.id === 'god_tamer_beast_charge' ||
    ability.id === 'godrick_dragon_graft_flame' ||
    ability.id === 'pontiff_dual_greatsword' ||
    ability.id === 'thanatos_soul_reap' ||
    ability.id === 'melinoe_hecate_torch_ray' ||
    ability.id === 'apocalypse_atomic_ray'
  ) {
    const maxHits =
      ability.id === 'gohan_special_beam_cannon' ||
      ability.id === 'fury_bowser_hyper_breath' ||
      ability.id === 'darkseid_omega_beams' ||
      ability.id === 'wukong_giant_staff' ||
      ability.id === 'simon_giga_drill_break' ||
      ability.id === 'raiden_musou_no_hitotachi'
        ? 4
        : ability.id === 'hk_sunbeam_wall' ||
      ability.id === 'doom_bfg' ||
      ability.id === 'malenia_waterfowl' ||
      ability.id === 'zeus_thunderbolt' ||
      ability.id === 'giant_plasma_cannon' ||
      ability.id === 'poseidon_tsunami' ||
      ability.id === 'vegeta_final_flash' ||
      ability.id === 'frieren_zoltraak' ||
      ability.id === 'guts_dragonslayer' ||
      ability.id === 'nier_pod_laser' ||
      ability.id === 'megaman_x_buster' ||
      ability.id === 'rick_ion_cannon' ||
      ability.id === 'leviathan_tsunami' ||
      ability.id === 'rick_prime_portal_laser' ||
      ability.id === 'ford_magnet_gun' ||
      ability.id === 'ultron_reality_beam' ||
      ability.id === 'aizen_raikoho' ||
      ability.id === 'yhwach_heizen_heilig' ||
      ability.id === 'rimuru_megiddo' ||
      ability.id === 'rimuru_storm_dragon' ||
      ability.id === 'mob_unknown_percent' ||
      ability.id === 'kaneki_kakuja_barrage' ||
      ability.id === 'hk_pale_void_shriek' ||
      ability.id === 'strange_bolts_balthakk' ||
      ability.id === 'lex_kryptonite_laser' ||
      ability.id === 'homelander_laser_eyes' ||
      ability.id === 'broly_gigantic_roar' ||
      ability.id === 'shanks_kamusari' ||
      ability.id === 'glados_turret_laser' ||
      ability.id === 'shadow_chaos_spear' ||
      ability.id === 'v1_coin_ricochet' ||
      ability.id === 'sentinel_photon_laser' ||
      ability.id === 'david_cyberskeleton' ||
      ability.id === 'lucy_monowire' ||
      ability.id === 'asura_mantra_beam' ||
      ability.id === 'sisters_triple_lunge' ||
      ability.id === 'escanor_divine_sword' ||
      ability.id === 'cell_solar_kamehameha' ||
      ability.id === 'frieza_death_beam' ||
      ability.id === 'sasuke_indras_arrow' ||
      ability.id === 'alucard_jackal_casull' ||
      ability.id === 'spike_swordfish_strafe' ||
      ability.id === 'po_chi_dragon' ||
      ability.id === 'optimus_ion_blaster' ||
      ability.id === 'megatron_fusion_cannon' ||
      ability.id === 'zero_z_saber' ||
      ability.id === 'aetherion_astral_blade' ||
      ability.id === 'archon_gravity_collapse' ||
      ability.id === 'denji_chain_ripcord' ||
      ability.id === 'all_might_detroit_wind' ||
      ability.id === 'naruto_baryon_rasengan' ||
      ability.id === 'zoro_dragon_damnation' ||
      ability.id === 'meruem_zero_rage' ||
      ability.id === 'joker_sinful_shell' ||
      ability.id === 'warden_sonic_boom' ||
      ability.id === 'raiden_mk_god_ray' ||
      ability.id === 'nero_red_queen_exceed' ||
      ability.id === 'solaire_sunlight_spear' ||
      ability.id === 'invincible_viltrum_charge' ||
      ability.id === 'palpatine_force_lightning' ||
      ability.id === 'seraph_spectrum_beam' ||
      ability.id === 'chronos_paradox_beam' ||
      ability.id === 'yuta_true_love_beam' ||
      ability.id === 'toji_chain_thousand_miles' ||
      ability.id === 'whitebeard_seaquake_tilt' ||
      ability.id === 'minato_kurama_flash' ||
      ability.id === 'giorno_muda_requiem' ||
      ability.id === 'jotaro_star_finger' ||
      ability.id === 'hk_nosk_skitter_rush' ||
      ability.id === 'hk_hive_needle_dash' ||
      ability.id === 'hk_watcher_roll_smash' ||
      ability.id === 'hk_markoth_dream_nails' ||
      ability.id === 'chara_erase_world' ||
      ability.id === 'papyrus_bone_trousle' ||
      ability.id === 'gael_corona_discus' ||
      ability.id === 'godfrey_golden_axe_cleave' ||
      ability.id === 'artorias_wolf_greatsword' ||
      ability.id === 'arthas_defile_zone' ||
      ability.id === 'sylvanas_shadow_dagger' ||
      ability.id === 'link_totk_master_beam' ||
      ability.id === 'captain_shield_ricochet' ||
      ability.id === 'hulk_thunder_clap' ||
      ability.id === 'luke_green_saber_arc' ||
      ability.id === 'shrek_onion_layers' ||
      ability.id === 'void_seraphim_lances' ||
      ability.id === 'astral_starlight_ray' ||
      ability.id === 'obsidian_dread_cleave' ||
      ability.id === 'zenitsu_flaming_thunder_god' ||
      ability.id === 'muzan_spine_whips' ||
      ability.id === 'hisoka_card_fan' ||
      ability.id === 'kenpachi_eyepatch_off' ||
      ability.id === 'madara_light_fang' ||
      ability.id === 'sukuna_world_cutting_slash' ||
      ability.id === 'hk_shockwave_crawl' ||
      ability.id === 'hk_crystal_laser_beam' ||
      ability.id === 'hk_white_knight_charge' ||
      ability.id === 'hk_sly_great_dash_slash' ||
      ability.id === 'malenia_phantom_spirits' ||
      ability.id === 'radagon_golden_spear' ||
      ability.id === 'safer_heartless_angel' ||
      ability.id === 'asgore_trident_break' ||
      ability.id === 'flowey_vine_nuke' ||
      ability.id === 'akuma_messatsu_gohadou' ||
      ability.id === 'kazuya_devil_beam' ||
      ability.id === 'thor_stormbreaker_throw' ||
      ability.id === 'flash_lightning_tornado' ||
      ability.id === 'obiwan_force_push' ||
      ability.id === 'storm_sov_tempest_ray' ||
      ability.id === 'valkyrie_valhalla_cleave' ||
      ability.id === 'ichibei_ichimonji_slash' ||
      ability.id === 'urahara_scream_benihime' ||
      ability.id === 'netero_99_hand_ray' ||
      ability.id === 'jiren_glare_ray' ||
      ability.id === 'trafalgar_law_gamma_knife' ||
      ability.id === 'blackbeard_dark_pull_ray' ||
      ability.id === 'tatsumaki_psychic_lance' ||
      ability.id === 'hk_sheo_rainbow_brush' ||
      ability.id === 'hk_oro_mato_nail_ray' ||
      ability.id === 'hk_xero_betrayal_ray' ||
      ability.id === 'hk_galien_orb_barrage' ||
      ability.id === 'hk_lace_silk_parry_ray' ||
      ability.id === 'sekiro_isshin_dragon_flash' ||
      ability.id === 'ranni_adula_moonblade' ||
      ability.id === 'blaidd_frost_greatsword' ||
      ability.id === 'spamton_big_shot' ||
      ability.id === 'jevil_carousel_ray' ||
      ability.id === 'wesker_cobra_strike' ||
      ability.id === 'nemesis_tentacle_pull' ||
      ability.id === 'ryu_hayabusa_dragon_ray' ||
      ability.id === 'ekko_timewinder' ||
      ability.id === 'vi_vault_breaker' ||
      ability.id === 'undyne_justice_spear' ||
      ability.id === 'superman_heat_vision' ||
      ability.id === 'wonder_woman_lasso_truth' ||
      ability.id === 'silver_surfer_board_dash' ||
      ability.id === 'kylo_crossguard_slash' ||
      ability.id === 'astral_prism_ray' ||
      ability.id === 'crimson_shogun_execution_ray' ||
      ability.id === 'tempest_seraph_bolt_ray' ||
      ability.id === 'void_harbinger_beam' ||
      ability.id === 'eternal_architect_prism_ray' ||
      ability.id === 'byakuya_shukei_hakuteiken' ||
      ability.id === 'ulquiorra_cero_oscuras' ||
      ability.id === 'yoriichi_clear_world_ray' ||
      ability.id === 'kokushibo_crescent_storm' ||
      ability.id === 'akaza_air_type_barrage' ||
      ability.id === 'giyu_constant_flux' ||
      ability.id === 'sanemi_dust_whirlwind' ||
      ability.id === 'mahoraga_extermination_blade' ||
      ability.id === 'kizaru_ama_no_murakumo' ||
      ability.id === 'garp_love_fist_ray' ||
      ability.id === 'lelouch_shinkiro_beam' ||
      ability.id === 'trunks_sword_of_hope' ||
      ability.id === 'hk_gorb_mind_spears' ||
      ability.id === 'asriel_chaos_buster' ||
      ability.id === 'mettaton_heart_beam' ||
      ability.id === 'susie_rude_buster' ||
      ability.id === 'morgott_holy_spear_charge' ||
      ability.id === 'nameless_king_sunlight_spear' ||
      ability.id === 'leon_parry_silver_blade' ||
      ability.id === 'green_lantern_ring_beam' ||
      ability.id === 'reverse_flash_paradox_dash' ||
      ability.id === 'mace_windu_force_slam' ||
      ability.id === 'solar_emperor_helion_lance' ||
      ability.id === 'doom_2099_nanite_ray' ||
      ability.id === 'doom_herald_power_cosmic' ||
      ability.id === 'galactus_cosmic_beam' ||
      ability.id === 'dark_phoenix_star_beam' ||
      ability.id === 'black_bolt_whisper' ||
      ability.id === 'kaguya_all_killing_ash' ||
      ability.id === 'mihawk_yoru_crescent' ||
      ability.id === 'gilgamesh_gate_of_babylon' ||
      ability.id === 'saber_excalibur_ray' ||
      ability.id === 'davoth_hell_blade_ray' ||
      ability.id === 'soul_of_cinder_great_lance' ||
      ability.id === 'queen_battery_acid_beam' ||
      ability.id === 'roaring_titan_fountain_beam' ||
      ability.id === 'knull_all_black_ray' ||
      ability.id === 'thor_rune_odin_ray' ||
      ability.id === 'cgr_highway_beam' ||
      ability.id === 'hulk_gamma_thunderclap_ray' ||
      ability.id === 'luffy_gear5_dawn_gatling' ||
      ability.id === 'ichigo_true_getsuga_jujisho' ||
      ability.id === 'radahn_miquella_light_ray' ||
      ability.id === 'bayle_flame_lightning_ray' ||
      ability.id === 'eternity_cosmos_ray' ||
      ability.id === 'tribunal_golden_beam' ||
      ability.id === 'molecule_disintegrate_ray' ||
      ability.id === 'franklin_nova_ray' ||
      ability.id === 'hom_scarlet_ray' ||
      ability.id === 'onslaught_magnetic_ray' ||
      ability.id === 'omega_mag_pole_ray' ||
      ability.id === 'white_phoenix_crown_ray' ||
      ability.id === 'golden_sentry_watch_ray' ||
      ability.id === 'manhattan_atom_ray' ||
      ability.id === 'antimonitor_shadow_ray' ||
      ability.id === 'lucifer_starlight_ray' ||
      ability.id === 'cas_heat_vision_ray' ||
      ability.id === 'wally_speed_force_ray' ||
      ability.id === 'doomsday_bone_ray' ||
      ability.id === 'brainiac_coluan_ray' ||
      ability.id === 'featherine_quill_ray' ||
      ability.id === 'anos_destruction_ray' ||
      ability.id === 'antispiral_granzeboma_ray' ||
      ability.id === 'zamasu_blades_ray' ||
      ability.id === 'jiren_heat_ray' ||
      ability.id === 'yuji_black_flash_ray' ||
      ability.id === 'renji_hikotsu_taiho_ray' ||
      ability.id === 'juubidara_light_fang_ray' ||
      ability.id === 'prime_wb_murakumo_ray' ||
      ability.id === 'ashen_one_sunlight_ray' ||
      ability.id === 'tarnished_wave_gold_ray' ||
      ability.id === 'placidusax_red_lightning_ray' ||
      ability.id === 'slayer_shield_saw_ray' ||
      ability.id === 'kratos_draupnir_ray' ||
      ability.id === 'vergil_dimension_ray'
        ? 3
        : 2;
    const ray = getRaySquares(casterSquare, targetSquare, ability.range);
    let hits = 0;
    for (const sq of ray) {
      affectedSquares.push(sq);
      const p = nextBoard[sq];
      if (!p) continue;
      if (p.color === casterColor) {
        if (ability.vfxType === 'portal_laser_barrage' || ability.id === 'warden_sonic_boom') continue;
        break;
      }
      if (p.color === enemyColor && !isClassicKing(p)) {
        delete nextBoard[sq];
        capturedPieces.push({ square: sq, piece: p });
        hits++;
        if (hits >= maxHits) break;
      } else {
        break;
      }
    }
    summaryText = `${ability.name}! ${hits} rakip taş biçildi!`;
  } else if (
    ability.id === 'hk_scarlet_bats' ||
    ability.id === 'gandalf_flame_anor' ||
    ability.id === 'geralt_igni' ||
    ability.id === 'godzilla_atomic_breath' ||
    ability.id === 'ben10_heatblast' ||
    ability.id === 'tanjiro_hinokami' ||
    ability.id === 'mario_fire_flower' ||
    ability.id === 'ra_solar_beam' ||
    ability.id === 'golem_magma_trail' ||
    ability.id === 'bowser_giga_breath' ||
    ability.id === 'constantine_hellfire' ||
    ability.id === 'dragon_elder_breath' ||
    ability.id === 'dragonborn_fire_breath' ||
    ability.id === 'omniman_planetary_flare' ||
    ability.id === 'nkg_fire_bats' ||
    ability.id === 'sasuke_amaterasu_blaze' ||
    ability.id === 'maliketh_black_blade' ||
    ability.id === 'eclipse_corona_ray' ||
    ability.id === 'kaido_bology_breath' ||
    ability.id === 'meliodas_hellblaze' ||
    ability.id === 'voldemort_fiendfyre' ||
    ability.id === 'rengoku_rising_sun' ||
    ability.id === 'mustang_pinpoint_incinerate' ||
    ability.id === 'messmer_impale_pierce' ||
    ability.id === 'alduin_unrelenting_fire' ||
    ability.id === 'yamamoto_west_flame' ||
    ability.id === 'shinra_rapid_kick_ray' ||
    ability.id === 'quetzalcoatl_wind_serpent' ||
    ability.id === 'midir_abyssal_roar'
  ) {
    const maxHits =
      ability.id === 'godzilla_atomic_breath' ||
      ability.id === 'ra_solar_beam' ||
      ability.id === 'dragon_elder_breath' ||
      ability.id === 'dragonborn_fire_breath' ||
      ability.id === 'omniman_planetary_flare' ||
      ability.id === 'maliketh_black_blade' ||
      ability.id === 'eclipse_corona_ray' ||
      ability.id === 'kaido_bology_breath' ||
      ability.id === 'meliodas_hellblaze' ||
      ability.id === 'voldemort_fiendfyre' ||
      ability.id === 'rengoku_rising_sun' ||
      ability.id === 'mustang_pinpoint_incinerate' ||
      ability.id === 'messmer_impale_pierce' ||
      ability.id === 'alduin_unrelenting_fire' ||
      ability.id === 'yamamoto_west_flame' ||
      ability.id === 'shinra_rapid_kick_ray' ||
      ability.id === 'quetzalcoatl_wind_serpent' ||
      ability.id === 'midir_abyssal_roar'
        ? 3
        : ability.id === 'gandalf_flame_anor' ||
          ability.id === 'ben10_heatblast' ||
          ability.id === 'tanjiro_hinokami' ||
          ability.id === 'mario_fire_flower' ||
          ability.id === 'golem_magma_trail' ||
          ability.id === 'bowser_giga_breath' ||
          ability.id === 'constantine_hellfire' ||
          ability.id === 'nkg_fire_bats' ||
          ability.id === 'sasuke_amaterasu_blaze'
        ? 2
        : 1;
    const ray = getRaySquares(casterSquare, targetSquare, ability.range);
    let hits = 0;
    for (const sq of ray) {
      affectedSquares.push(sq);
      const p = nextBoard[sq];
      if (!p) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === sq && m.type === 'phoenix_flame'));
        nextMarkers.push({ square: sq, type: 'phoenix_flame', owner: casterColor, turnsRemaining: 2 });
        continue;
      }
      if (p.color === casterColor) break;
      if (p.color === enemyColor && !isClassicKing(p)) {
        delete nextBoard[sq];
        capturedPieces.push({ square: sq, piece: p });
        nextMarkers = nextMarkers.filter((m) => !(m.square === sq && m.type === 'phoenix_flame'));
        nextMarkers.push({ square: sq, type: 'phoenix_flame', owner: casterColor, turnsRemaining: 2 });
        hits++;
        if (hits >= maxHits) break;
      } else {
        break;
      }
    }
    summaryText = `${ability.name}! ${hits} rakip kül oldu ve hatta alev izi bırakıldı!`;
  } else if (
    ability.id === 'elsa_ice_spire' ||
    ability.id === 'lich_glacial_lance' ||
    ability.id === 'ciri_white_frost' ||
    ability.id === 'glacier_emp_glacial_lance'
  ) {
    const ray = getRaySquares(casterSquare, targetSquare, ability.range);
    let hits = 0;
    let frozen = 0;
    for (const sq of ray) {
      affectedSquares.push(sq);
      const p = nextBoard[sq];
      if (!p) continue;
      if (p.color === casterColor) {
        if (ability.vfxType === 'portal_laser_barrage') continue;
        break;
      }
      if (p.color === enemyColor && !isClassicKing(p)) {
        if (hits === 0) {
          delete nextBoard[sq];
          capturedPieces.push({ square: sq, piece: p });
          hits++;
        } else {
          stunnedToAdd.push({ square: sq, turnsRemaining: 2, reason: 'red_death_ice' });
          frozen++;
          break;
        }
      } else {
        break;
      }
    }
    summaryText = `${ability.name}! ${hits} taş kırıldı${frozen > 0 ? ', arkasındaki taş 2 tur donduruldu' : ''}!`;
  } else if (
    ability.id === 'hk_desolate_dive' ||
    ability.id === 'valkyrie_thunder_drop' ||
    ability.id === 'pacman_warp_tunnel' ||
    ability.id === 'chrono_blink' ||
    ability.id === 'pikachu_volt_tackle' ||
    ability.id === 'jack_compass_dash' ||
    ability.id === 'batman_grapple_fear' ||
    ability.id === 'ben10_xlr8_rush' ||
    ability.id === 'ronin_mono_dash' ||
    ability.id === 'lara_grappling_strike' ||
    ability.id === 'kirby_warp_star' ||
    ability.id === 'thor_bifrost_slam' ||
    ability.id === 'mikasa_ackerman_blitz' ||
    ability.id === 'guts_berserk_leap' ||
    ability.id === 'hk_soul_dive' ||
    ability.id === 'hk_heroic_burrow' ||
    ability.id === 'rick_portal_gun' ||
    ability.id === 'jack_jump_good' ||
    ability.id === 'kang_chrono_portal' ||
    ability.id === 'homelander_sonic_slam' ||
    ability.id === 'shadow_chaos_control' ||
    ability.id === 'strange_multiverse_portal' ||
    ability.id === 'evil_morty_golden_rift' ||
    ability.id === 'hk_pale_monarch_wings' ||
    ability.id === 'david_sandevistan' ||
    ability.id === 'ciri_dimension_hop' ||
    ability.id === 'yoruichi_flash_step' ||
    ability.id === 'cell_instant_warp' ||
    ability.id === 'sasuke_amenotejikara' ||
    ability.id === 'herobrine_shadow_tp' ||
    ability.id === 'aetherion_dim_step' ||
    ability.id === 'dragonborn_whirlwind_sprint' ||
    ability.id === 'raiden_lightning_dash' ||
    ability.id === 'nkg_crimson_dive' ||
    ability.id === 'spike_jkd_kick' ||
    ability.id === 'optimus_roll_out' ||
    ability.id === 'gpz_shockwave_fall' ||
    ability.id === 'all_might_plus_ultra_leap' ||
    ability.id === 'naruto_baryon_flash' ||
    ability.id === 'joker_phantom_step' ||
    ability.id === 'raiden_mk_thunder_fly' ||
    ability.id === 'miguel_dimensional_leap' ||
    ability.id === 'invincible_sky_slam' ||
    ability.id === 'chronos_hourglass_step' ||
    ability.id === 'toji_heavenly_ambush' ||
    ability.id === 'kaido_flame_dragon_torch' ||
    ability.id === 'minato_flying_raijin' ||
    ability.id === 'meliodas_assault_slash' ||
    ability.id === 'godfrey_hoarah_loux_slam' ||
    ability.id === 'artorias_abyss_somersault' ||
    ability.id === 'link_totk_ascend_blink' ||
    ability.id === 'hulk_gamma_leap' ||
    ability.id === 'rengoku_ninth_form' ||
    ability.id === 'hk_champion_mace_slam' ||
    ability.id === 'hk_tyrant_dive_slam' ||
    ability.id === 'messmer_flame_assault' ||
    ability.id === 'obiwan_high_ground' ||
    ability.id === 'wukong_somersault_cloud' ||
    ability.id === 'valkyrie_crimson_dive' ||
    ability.id === 'ulquiorra_murcielago_dash' ||
    ability.id === 'giyu_striking_tide' ||
    ability.id === 'kizaru_yata_mirror_blink' ||
    ability.id === 'katakuri_future_sight_step' ||
    ability.id === 'trunks_heat_dome_blast' ||
    ability.id === 'hk_no_eyes_spectral_dash' ||
    ability.id === 'susie_axe_vault' ||
    ability.id === 'nameless_king_wyvern_dive' ||
    ability.id === 'zagreus_olympian_dash' ||
    ability.id === 'doom_hound_latverian_leap' ||
    ability.id === 'doom_dino_apex_pounce' ||
    ability.id === 'doom_panther_hellfire_pounce' ||
    ability.id === 'black_bolt_electron_leap' ||
    ability.id === 'kenpachi_bankai_rampage' ||
    ability.id === 'isshiki_dimensional_kick' ||
    ability.id === 'mihawk_black_blade_leap' ||
    ability.id === 'rem_oni_blood_dash' ||
    ability.id === 'tengen_shinobi_blink' ||
    ability.id === 'winged_nosk_ceiling_drop' ||
    ability.id === 'godrick_bear_witness_leap' ||
    ability.id === 'hulk_rage_leap' ||
    ability.id === 'bayle_jagged_peak_leap' ||
    ability.id === 'golden_sentry_leap' ||
    ability.id === 'cas_armor_leap' ||
    ability.id === 'wally_infinite_mass_leap' ||
    ability.id === 'doomsday_meteor_leap' ||
    ability.id === 'yuji_divergent_leap' ||
    ability.id === 'prime_wb_bisento_leap' ||
    ability.id === 'placidusax_storm_leap' ||
    ability.id === 'slayer_flail_leap' ||
    ability.id === 'vergil_mirage_leap' ||
    ability.id === 'artorias_somersault_leap'
  ) {
    if (nextBoard[targetSquare]) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    delete nextBoard[casterSquare];
    nextBoard[targetSquare] = casterPiece;
    affectedSquares.push(casterSquare, targetSquare);
    if (
      ability.id === 'chrono_blink' ||
      ability.id === 'ben10_xlr8_rush' ||
      ability.id === 'rick_portal_gun' ||
      ability.id === 'kang_chrono_portal' ||
      ability.id === 'shadow_chaos_control' ||
      ability.id === 'strange_multiverse_portal' ||
      ability.id === 'evil_morty_golden_rift' ||
      ability.id === 'hk_pale_monarch_wings' ||
      ability.id === 'david_sandevistan' ||
      ability.id === 'ciri_dimension_hop' ||
      ability.id === 'yoruichi_flash_step' ||
      ability.id === 'cell_instant_warp' ||
      ability.id === 'sasuke_amenotejikara' ||
      ability.id === 'herobrine_shadow_tp' ||
      ability.id === 'aetherion_dim_step' ||
      ability.id === 'naruto_baryon_flash' ||
      ability.id === 'joker_phantom_step' ||
      ability.id === 'miguel_dimensional_leap' ||
      ability.id === 'chronos_hourglass_step' ||
      ability.id === 'ulquiorra_murcielago_dash' ||
      ability.id === 'kizaru_yata_mirror_blink' ||
      ability.id === 'katakuri_future_sight_step' ||
      ability.id === 'hk_no_eyes_spectral_dash' ||
      ability.id === 'zagreus_olympian_dash'
    ) {
      if (ability.id === 'chrono_blink') {
        nextMarkers = nextMarkers.filter((m) => !(m.square === casterSquare && m.type === 'hex_tile'));
        nextMarkers.push({ square: casterSquare, type: 'hex_tile', owner: casterColor, turnsRemaining: 2 });
      }
      grantsTimeStopMoves = 1;
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine sıçradı ve +1 ekstra hamle kazandı!`;
    } else if (ability.id === 'pacman_warp_tunnel') {
      summaryText = `Warp Tüneli! Pac-Man ${targetSquare.toUpperCase()} karesine fırladı!`;
    } else if (
      ability.id === 'ronin_mono_dash' ||
      ability.id === 'mikasa_ackerman_blitz' ||
      ability.id === 'guts_berserk_leap' ||
      ability.id === 'hk_heroic_burrow' ||
      ability.id === 'jack_jump_good' ||
      ability.id === 'homelander_sonic_slam' ||
      ability.id === 'dragonborn_whirlwind_sprint' ||
      ability.id === 'raiden_lightning_dash' ||
      ability.id === 'nkg_crimson_dive' ||
      ability.id === 'spike_jkd_kick' ||
      ability.id === 'optimus_roll_out' ||
      ability.id === 'toji_heavenly_ambush' ||
      ability.id === 'minato_flying_raijin' ||
      ability.id === 'link_totk_ascend_blink' ||
      ability.id === 'giyu_striking_tide' ||
      ability.id === 'trunks_heat_dome_blast'
    ) {
      const adjEnemy = get3x3Zone(targetSquare).find((sq) => {
        if (sq === targetSquare) return false;
        const p = nextBoard[sq];
        return p && p.color === enemyColor && !isClassicKing(p);
      });
      if (adjEnemy && nextBoard[adjEnemy]) {
        const vic = nextBoard[adjEnemy]!;
        delete nextBoard[adjEnemy];
        capturedPieces.push({ square: adjEnemy, piece: vic });
        affectedSquares.push(adjEnemy);
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine indi${adjEnemy ? ` ve ${adjEnemy.toUpperCase()} taşını biçti` : ''}!`;
    } else {
      let slain = 0;
      let stunned = 0;
      const maxSlain =
        ability.id === 'hk_desolate_dive' ||
        ability.id === 'thor_bifrost_slam' ||
        ability.id === 'hk_soul_dive' ||
        ability.id === 'gpz_shockwave_fall' ||
        ability.id === 'invincible_sky_slam' ||
        ability.id === 'kaido_flame_dragon_torch' ||
        ability.id === 'godfrey_hoarah_loux_slam' ||
        ability.id === 'artorias_abyss_somersault' ||
        ability.id === 'hulk_gamma_leap' ||
        ability.id === 'rengoku_ninth_form' ||
        ability.id === 'hk_champion_mace_slam' ||
        ability.id === 'hk_tyrant_dive_slam' ||
        ability.id === 'messmer_flame_assault' ||
        ability.id === 'obiwan_high_ground' ||
        ability.id === 'wukong_somersault_cloud' ||
        ability.id === 'valkyrie_crimson_dive' ||
        ability.id === 'nameless_king_wyvern_dive'
          ? 2
          : ability.id === 'all_might_plus_ultra_leap' ||
            ability.id === 'meliodas_assault_slash' ||
            ability.id === 'susie_axe_vault'
          ? 1
          : 0;
      const dashStunReason: StunnedSquare['reason'] =
        ability.id === 'hk_desolate_dive' ||
        ability.id === 'jack_compass_dash' ||
        ability.id === 'lara_grappling_strike' ||
        ability.id === 'gpz_shockwave_fall' ||
        ability.id === 'all_might_plus_ultra_leap' ||
        ability.id === 'invincible_sky_slam' ||
        ability.id === 'godfrey_hoarah_loux_slam' ||
        ability.id === 'hulk_gamma_leap' ||
        ability.id === 'hk_champion_mace_slam' ||
        ability.id === 'wukong_somersault_cloud' ||
        ability.id === 'susie_axe_vault'
          ? 'table_flip'
          : ability.id === 'nameless_king_wyvern_dive'
          ? 'thunder_shock'
          : ability.id === 'batman_grapple_fear'
          ? 'infinite_void'
          : 'chaos_hex';
      for (const zSq of get3x3Zone(targetSquare)) {
        if (zSq === targetSquare) continue;
        affectedSquares.push(zSq);
        const p = nextBoard[zSq];
        if (p && p.color === enemyColor && !isClassicKing(p)) {
          if (slain < maxSlain) {
            delete nextBoard[zSq];
            capturedPieces.push({ square: zSq, piece: p });
            slain++;
          } else {
            stunnedToAdd.push({
              square: zSq,
              turnsRemaining: 1,
              reason: dashStunReason,
            });
            stunned++;
          }
        }
        if ((ability.id === 'rengoku_ninth_form' || ability.id === 'messmer_flame_assault') && !nextBoard[zSq]) {
          nextMarkers = nextMarkers.filter((m) => !(m.square === zSq && m.type === 'phoenix_flame'));
          nextMarkers.push({ square: zSq, type: 'phoenix_flame', owner: casterColor, turnsRemaining: 2 });
        }
      }
      summaryText = `${ability.name}! ${slain} düşman ezildi, ${stunned} rakip 1 tur sersemledi!`;
    }
  } else if (
    ability.id === 'hk_abyss_shriek' ||
    ability.id === 'hk_gossamer_storm' ||
    ability.id === 'wick_pencil_trick' ||
    ability.id === 'pacman_power_pellet' ||
    ability.id === 'dante_devil_trigger' ||
    ability.id === 'neo_bullet_time' ||
    ability.id === 'nkg_pufferfish_hell'
  ) {
    const zone = get3x3Zone(casterSquare).filter((sq) => sq !== casterSquare);
    affectedSquares.push(casterSquare, ...zone);
    const maxSlain =
      ability.id === 'hk_abyss_shriek'
        ? 3
        : ability.id === 'pacman_power_pellet'
        ? 2
        : ability.id === 'neo_bullet_time'
        ? 0
        : 1;
    const stunTurns = ability.id === 'pacman_power_pellet' || ability.id === 'neo_bullet_time' ? 2 : 1;
    let slain = 0;
    let stunned = 0;
    for (const zSq of zone) {
      const p = nextBoard[zSq];
      if (!p || p.color !== enemyColor || isClassicKing(p)) continue;
      if (slain < maxSlain) {
        delete nextBoard[zSq];
        capturedPieces.push({ square: zSq, piece: p });
        slain++;
      } else if (ability.id !== 'hk_abyss_shriek') {
        stunnedToAdd.push({
          square: zSq,
          turnsRemaining: stunTurns,
          reason:
            ability.id === 'hk_gossamer_storm'
              ? 'silk_trap'
              : ability.id === 'neo_bullet_time'
              ? 'infinite_void'
              : 'table_flip',
        });
        stunned++;
      }
    }
    if (ability.id === 'dante_devil_trigger' || ability.id === 'neo_bullet_time') {
      grantsTimeStopMoves = 1;
    }
    summaryText = `${ability.name}! ${slain} rakip düşürüldü${stunned > 0 ? `, ${stunned} rakip kilitlendi` : ''}${
      grantsTimeStopMoves > 0 ? ' (+1 ekstra hamle!)' : ''
    }!`;
  } else if (
    ability.id === 'sonic_chaos_boost' ||
    ability.id === 'mario_super_star' ||
    ability.id === 'killua_godspeed' ||
    ability.id === 'bayo_witch_time' ||
    ability.id === 'empress_time_anchor' ||
    ability.id === 'shanks_haki_burst' ||
    ability.id === 'homelander_tyrant_roar' ||
    ability.id === 'strange_time_loop' ||
    ability.id === 'diavolo_time_erase' ||
    ability.id === 'jinx_shimmer_rush' ||
    ability.id === 'goku_ui_silver_instinct' ||
    ability.id === 'ekko_chronobreak' ||
    ability.id === 'superman_solar_flare' ||
    ability.id === 'kronos_time_collapse' ||
    ability.id === 'eternal_architect_rewrite'
  ) {
    const zone = get3x3Zone(casterSquare).filter((sq) => sq !== casterSquare);
    affectedSquares.push(casterSquare, ...zone);
    let shocked = 0;
    const stunTurns =
      ability.id === 'killua_godspeed' ||
      ability.id === 'bayo_witch_time' ||
      ability.id === 'shanks_haki_burst' ||
      ability.id === 'homelander_tyrant_roar' ||
      ability.id === 'strange_time_loop' ||
      ability.id === 'diavolo_time_erase' ||
      ability.id === 'kronos_time_collapse' ||
      ability.id === 'eternal_architect_rewrite'
        ? 2
        : 1;
    for (const zSq of zone) {
      const p = nextBoard[zSq];
      if (p && p.color === enemyColor && !isClassicKing(p)) {
        stunnedToAdd.push({
          square: zSq,
          turnsRemaining: stunTurns,
          reason:
            ability.id === 'bayo_witch_time' ||
            ability.id === 'strange_time_loop' ||
            ability.id === 'diavolo_time_erase' ||
            ability.id === 'kronos_time_collapse' ||
            ability.id === 'eternal_architect_rewrite'
              ? 'infinite_void'
              : ability.id === 'ekko_chronobreak'
              ? 'chrono_stasis'
              : 'chaos_hex',
        });
        shocked++;
      }
    }
    grantsTimeStopMoves = 1;
    summaryText = `${ability.name}! ${shocked} düşman ${stunTurns} tur şoklandı ve +1 ekstra hamle açıldı!`;
  } else if (ability.id === 'solar_flare') {
    const zone = get3x3Zone(casterSquare).filter((sq) => sq !== casterSquare);
    affectedSquares.push(casterSquare, ...zone);
    let slain = 0;
    for (const zSq of zone) {
      const p = nextBoard[zSq];
      if (p && p.color === enemyColor && !isClassicKing(p) && slain < 1) {
        delete nextBoard[zSq];
        capturedPieces.push({ square: zSq, piece: p });
        slain++;
      }
      if (!nextBoard[zSq]) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === zSq && m.type === 'phoenix_flame'));
        nextMarkers.push({ square: zSq, type: 'phoenix_flame', owner: casterColor, turnsRemaining: 2 });
      }
    }
    summaryText = `Güneş Patlaması! ${slain} rakip yandı ve 3×3 çevre alevlendi!`;
  } else if (
    ability.id === 'hk_silk_trap' ||
    ability.id === 'link_remote_bomb' ||
    ability.id === 'subzero_ice_clone' ||
    ability.id === 'joker_jack_in_box' ||
    ability.id === 'heisenberg_blue_sky' ||
    ability.id === 'edward_alchemy_wall' ||
    ability.id === 'snake_c4_charge' ||
    ability.id === 'pennywise_red_balloon' ||
    ability.id === 'sherlock_checkmate_trap' ||
    ability.id === 'aloy_focus_trap' ||
    ability.id === 'rick_prime_quantum_mine' ||
    ability.id === 'yhwach_zankt_zwinger' ||
    ability.id === 'glados_companion_trap' ||
    ability.id === 'hk_collector_drop' ||
    ability.id === 'pyramid_barbed_cage' ||
    ability.id === 'herobrine_obsidian_cage' ||
    ability.id === 'jinx_flame_chompers' ||
    ability.id === 'denji_hell_chains' ||
    ability.id === 'warden_deep_dark_well' ||
    ability.id === 'miguel_canon_event_web' ||
    ability.id === 'chronos_gravity_clock' ||
    ability.id === 'eclipse_obsidian_chains' ||
    ability.id === 'all_might_symbol_beacon' ||
    ability.id === 'naruto_kurama_beacon' ||
    ability.id === 'solaire_praise_the_sun' ||
    ability.id === 'seraph_radiant_beacon' ||
    ability.id === 'pain_chibaku_tensei' ||
    ability.id === 'hk_hive_honey_well' ||
    ability.id === 'papyrus_blue_attack' ||
    ability.id === 'artorias_abyss_well' ||
    ability.id === 'voldemort_dark_mark' ||
    ability.id === 'shrek_mud_pit' ||
    ability.id === 'void_seraphim_well' ||
    ability.id === 'obsidian_cursed_well' ||
    ability.id === 'pain_soul_beacon' ||
    ability.id === 'minato_kunai_beacon' ||
    ability.id === 'giorno_life_beacon' ||
    ability.id === 'hk_hive_beacon' ||
    ability.id === 'hk_markoth_beacon' ||
    ability.id === 'papyrus_spaghetti_beacon' ||
    ability.id === 'ghost_recon_beacon' ||
    ability.id === 'captain_avengers_beacon' ||
    ability.id === 'luke_jedi_beacon' ||
    ability.id === 'void_seraphim_beacon' ||
    ability.id === 'astral_starlight_beacon' ||
    ability.id === 'zenitsu_thunder_totem' ||
    ability.id === 'nezuko_blood_heal_beacon' ||
    ability.id === 'hisoka_texture_surprise' ||
    ability.id === 'kurapika_healing_thumb' ||
    ability.id === 'esdeath_ice_cavalry' ||
    ability.id === 'sukuna_kamutoke_storm' ||
    ability.id === 'hk_crystal_shard_trap' ||
    ability.id === 'hk_tyrant_soul_beacon' ||
    ability.id === 'hk_white_honor_beacon' ||
    ability.id === 'radagon_order_beacon' ||
    ability.id === 'fury_bowser_sludge_pool' ||
    ability.id === 'zelda_silent_princess_beacon' ||
    ability.id === 'thor_thunder_beacon' ||
    ability.id === 'panther_wakanda_beacon' ||
    ability.id === 'dumbledore_fawkes_beacon' ||
    ability.id === 'storm_sov_totem' ||
    ability.id === 'glacier_emp_permafrost' ||
    ability.id === 'oracle_astral_beacon' ||
    ability.id === 'nexus_gravity_singularity' ||
    ability.id === 'ichibei_ink_shrine' ||
    ability.id === 'urahara_benihime_stitch' ||
    ability.id === 'yamamoto_south_altar' ||
    ability.id === 'obito_gedo_altar' ||
    ability.id === 'trafalgar_law_ope_room' ||
    ability.id === 'blackbeard_black_vortex' ||
    ability.id === 'tatsumaki_telekinetic_anchor' ||
    ability.id === 'shinra_adolla_pillar' ||
    ability.id === 'hk_sheo_palette_altar' ||
    ability.id === 'hk_xero_cursed_altar' ||
    ability.id === 'hk_galien_deepnest_mark' ||
    ability.id === 'ranni_frost_glacier' ||
    ability.id === 'spamton_strings_altar' ||
    ability.id === 'nemesis_blood_altar' ||
    ability.id === 'ekko_parallel_convergence' ||
    ability.id === 'undyne_green_soul_altar' ||
    ability.id === 'silver_surfer_cosmic_rift' ||
    ability.id === 'ghost_rider_blood_altar' ||
    ability.id === 'kylo_force_freeze' ||
    ability.id === 'quetzalcoatl_sun_altar' ||
    ability.id === 'kronos_chronos_rift' ||
    ability.id === 'astral_rift_gate' ||
    ability.id === 'crimson_shogun_honor_altar' ||
    ability.id === 'tempest_seraph_sanctum' ||
    ability.id === 'void_harbinger_rift' ||
    ability.id === 'kenjaku_cursed_womb_snare' ||
    ability.id === 'hk_no_eyes_haunted_snare' ||
    ability.id === 'hk_marmu_bounce_trap' ||
    ability.id === 'morgott_omen_shackle' ||
    ability.id === 'mohg_bloodboon_trap' ||
    ability.id === 'kassandra_spartan_trap' ||
    ability.id === 'carnage_symbiote_snare' ||
    ability.id === 'abyss_sovereign_void_rift' ||
    ability.id === 'kyoraku_katen_sanctum' ||
    ability.id === 'giyu_dead_calm_sanctum' ||
    ability.id === 'ainz_nazarick_throne' ||
    ability.id === 'hk_elder_hu_sanctum' ||
    ability.id === 'kris_save_point_sanctum' ||
    ability.id === 'green_lantern_oath_beacon' ||
    ability.id === 'raiden_euthymia_sanctum' ||
    ability.id === 'solar_emperor_corona_sanctum' ||
    ability.id === 'god_emperor_beyonder_rift' ||
    ability.id === 'doom_supreme_darkhold_bastion' ||
    ability.id === 'infamous_iron_arcane_shield' ||
    ability.id === 'doom_2099_cyber_bastion' ||
    ability.id === 'killmonger_wakanda_bastion' ||
    ability.id === 'saber_avalon_bastion' ||
    ability.id === 'god_tamer_colosseum_bastion' ||
    ability.id === 'davoth_immora_bastion' ||
    ability.id === 'soul_of_cinder_kiln_nova' ||
    ability.id === 'noelle_healing_prayer_bastion' ||
    ability.id === 'queen_giga_shield_bastion' ||
    ability.id === 'doom_supreme_vishanti_seal' ||
    ability.id === 'doom_sorcerer_earthx_vortex' ||
    ability.id === 'doom_herald_nova_vortex' ||
    ability.id === 'doom_ramatut_sands_vortex' ||
    ability.id === 'sentry_void_tendrils' ||
    ability.id === 'kaguya_amenominaka_vortex' ||
    ability.id === 'shigaraki_ground_collapse' ||
    ability.id === 'yuno_neverland_vortex' ||
    ability.id === 'pontiff_irithyll_vortex' ||
    ability.id === 'melinoe_crossroads_vortex' ||
    ability.id === 'roaring_titan_fountain_spawn' ||
    ability.id === 'knull_symbiote_prism' ||
    ability.id === 'thor_rune_wisdom_prism' ||
    ability.id === 'apocalypse_celestial_prism' ||
    ability.id === 'mephisto_infernal_prism' ||
    ability.id === 'luffy_gear5_toon_prism' ||
    ability.id === 'gojo_shinjuku_prism_limit' ||
    ability.id === 'ichigo_tensa_flash_prism' ||
    ability.id === 'radahn_gravity_prism' ||
    ability.id === 'midra_maddening_prism' ||
    ability.id === 'eternity_reality_anchor' ||
    ability.id === 'molecule_quantum_anchor' ||
    ability.id === 'franklin_star_anchor' ||
    ability.id === 'hom_chaos_anchor' ||
    ability.id === 'white_phoenix_hot_room' ||
    ability.id === 'manhattan_mars_anchor' ||
    ability.id === 'lucifer_will_anchor' ||
    ability.id === 'cas_thought_anchor' ||
    ability.id === 'wally_quantum_anchor' ||
    ability.id === 'spectre_wrath_anchor' ||
    ability.id === 'featherine_memory_anchor' ||
    ability.id === 'anos_source_anchor' ||
    ability.id === 'jiren_meditation_anchor' ||
    ability.id === 'renji_baboon_anchor' ||
    ability.id === 'ashen_one_bonfire_anchor' ||
    ability.id === 'tarnished_grace_anchor' ||
    ability.id === 'marika_erdtree_anchor' ||
    ability.id === 'kratos_leviathan_anchor' ||
    ability.id === 'artorias_wolf_anchor' ||
    ability.id === 'void_emp_genesis_anchor' ||
    ability.id === 'tribunal_singularity_core' ||
    ability.id === 'onslaught_astral_core' ||
    ability.id === 'omega_mag_core_drop' ||
    ability.id === 'golden_sentry_core_drop' ||
    ability.id === 'antimonitor_crisis_core' ||
    ability.id === 'bwl_metal_core' ||
    ability.id === 'brainiac_skull_core' ||
    ability.id === 'antispiral_labyrinth_core' ||
    ability.id === 'zamasu_halo_core' ||
    ability.id === 'juubidara_truth_core' ||
    ability.id === 'slayer_bfg_core' ||
    ability.id === 'void_emp_singularity_core'
  ) {
    if (nextBoard[targetSquare]) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    affectedSquares.push(casterSquare, targetSquare);
    if (ability.id === 'edward_alchemy_wall' || ability.id === 'herobrine_obsidian_cage') {
      if (targetSquare[1] === '1' || targetSquare[1] === '8') {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      nextBoard[targetSquare] = { kind: 'chess', color: casterColor, type: 'p' };
      for (const zSq of get3x3Zone(targetSquare)) {
        if (zSq === targetSquare) continue;
        const p = nextBoard[zSq];
        if (p && p.color === enemyColor && !isClassicKing(p)) {
          stunnedToAdd.push({ square: zSq, turnsRemaining: 1, reason: 'table_flip' });
          affectedSquares.push(zSq);
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesinde dost Piyon belirdi ve çevre sarsıldı!`;
    } else if (ability.id === 'heisenberg_blue_sky') {
      nextMarkers = nextMarkers.filter(
        (m) => !(m.square === targetSquare && (m.type === 'venom_pool' || m.type === 'hex_tile'))
      );
      nextMarkers.push({ square: targetSquare, type: 'venom_pool', owner: casterColor, turnsRemaining: 2 });
      nextMarkers.push({ square: targetSquare, type: 'hex_tile', owner: casterColor, turnsRemaining: 2 });
      summaryText = `Mavi Kristal Tuzağı ${targetSquare.toUpperCase()} karesine döşendi!`;
    } else if (
      ability.id === 'denji_hell_chains' ||
      ability.id === 'warden_deep_dark_well' ||
      ability.id === 'miguel_canon_event_web' ||
      ability.id === 'chronos_gravity_clock' ||
      ability.id === 'eclipse_obsidian_chains' ||
      ability.id === 'pain_chibaku_tensei' ||
      ability.id === 'hk_hive_honey_well' ||
      ability.id === 'papyrus_blue_attack' ||
      ability.id === 'artorias_abyss_well' ||
      ability.id === 'voldemort_dark_mark' ||
      ability.id === 'shrek_mud_pit' ||
      ability.id === 'void_seraphim_well' ||
      ability.id === 'obsidian_cursed_well' ||
      ability.id === 'fury_bowser_sludge_pool' ||
      ability.id === 'nexus_gravity_singularity' ||
      ability.id === 'blackbeard_black_vortex' ||
      ability.id === 'tatsumaki_telekinetic_anchor'
    ) {
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'gravity_well'));
      nextMarkers.push({ square: targetSquare, type: 'gravity_well', owner: casterColor, turnsRemaining: 3 });
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesinde Yerçekimi Çukuru açıldı (3 tur)!`;
    } else if (
      ability.id === 'all_might_symbol_beacon' ||
      ability.id === 'naruto_kurama_beacon' ||
      ability.id === 'solaire_praise_the_sun' ||
      ability.id === 'seraph_radiant_beacon' ||
      ability.id === 'pain_soul_beacon' ||
      ability.id === 'minato_kunai_beacon' ||
      ability.id === 'giorno_life_beacon' ||
      ability.id === 'hk_hive_beacon' ||
      ability.id === 'hk_markoth_beacon' ||
      ability.id === 'papyrus_spaghetti_beacon' ||
      ability.id === 'ghost_recon_beacon' ||
      ability.id === 'captain_avengers_beacon' ||
      ability.id === 'luke_jedi_beacon' ||
      ability.id === 'void_seraphim_beacon' ||
      ability.id === 'astral_starlight_beacon' ||
      ability.id === 'nezuko_blood_heal_beacon' ||
      ability.id === 'kurapika_healing_thumb' ||
      ability.id === 'hk_tyrant_soul_beacon' ||
      ability.id === 'hk_white_honor_beacon' ||
      ability.id === 'radagon_order_beacon' ||
      ability.id === 'zelda_silent_princess_beacon' ||
      ability.id === 'panther_wakanda_beacon' ||
      ability.id === 'dumbledore_fawkes_beacon' ||
      ability.id === 'oracle_astral_beacon'
    ) {
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'soul_beacon'));
      nextMarkers.push({ square: targetSquare, type: 'soul_beacon', owner: casterColor, turnsRemaining: 3 });
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Ruh Feneri dikildi (3 tur arındırır ve +1 CE verir)!`;
    } else if (
      ability.id === 'zenitsu_thunder_totem' ||
      ability.id === 'sukuna_kamutoke_storm' ||
      ability.id === 'hk_crystal_shard_trap' ||
      ability.id === 'thor_thunder_beacon' ||
      ability.id === 'storm_sov_totem' ||
      ability.id === 'tempest_seraph_sanctum'
    ) {
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'thunder_totem'));
      nextMarkers.push({ square: targetSquare, type: 'thunder_totem', owner: casterColor, turnsRemaining: 3 });
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Yıldırım Totemi dikildi (3 tur)!`;
    } else if (ability.id === 'esdeath_ice_cavalry' || ability.id === 'glacier_emp_permafrost') {
      nextMarkers = nextMarkers.filter(
        (m) =>
          !(
            m.square === targetSquare &&
            (m.type === 'ice_glacier' || m.type === 'phoenix_flame' || m.type === 'venom_pool')
          )
      );
      nextMarkers.push({ square: targetSquare, type: 'ice_glacier', owner: casterColor, turnsRemaining: 3 });
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesi Buzul Alanına dönüştürüldü (3 tur)!`;
    } else if (
      ability.id === 'ichibei_ink_shrine' ||
      ability.id === 'yamamoto_south_altar' ||
      ability.id === 'obito_gedo_altar' ||
      ability.id === 'shinra_adolla_pillar' ||
      ability.id === 'hk_sheo_palette_altar' ||
      ability.id === 'hk_xero_cursed_altar' ||
      ability.id === 'spamton_strings_altar' ||
      ability.id === 'nemesis_blood_altar' ||
      ability.id === 'undyne_green_soul_altar' ||
      ability.id === 'ghost_rider_blood_altar' ||
      ability.id === 'quetzalcoatl_sun_altar' ||
      ability.id === 'crimson_shogun_honor_altar'
    ) {
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'blood_altar'));
      nextMarkers.push({ square: targetSquare, type: 'blood_altar', owner: casterColor, turnsRemaining: 3 });
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Kan Sunağı dikildi (3 tur lanet & +1 CE)!`;
    } else if (
      ability.id === 'urahara_benihime_stitch' ||
      ability.id === 'trafalgar_law_ope_room' ||
      ability.id === 'hk_galien_deepnest_mark' ||
      ability.id === 'ranni_frost_glacier' ||
      ability.id === 'ekko_parallel_convergence' ||
      ability.id === 'silver_surfer_cosmic_rift' ||
      ability.id === 'kylo_force_freeze' ||
      ability.id === 'kronos_chronos_rift' ||
      ability.id === 'astral_rift_gate' ||
      ability.id === 'void_harbinger_rift'
    ) {
      nextMarkers = nextMarkers.filter(
        (m) =>
          !(
            m.square === targetSquare &&
            (m.type === 'time_rift' || m.type === 'phoenix_flame' || m.type === 'dark_fountain')
          )
      );
      nextMarkers.push({ square: targetSquare, type: 'time_rift', owner: casterColor, turnsRemaining: 3 });
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesinde Zaman Çatlağı açıldı (3 tur)!`;
    } else if (
      ability.id === 'kenjaku_cursed_womb_snare' ||
      ability.id === 'hk_no_eyes_haunted_snare' ||
      ability.id === 'hk_marmu_bounce_trap' ||
      ability.id === 'morgott_omen_shackle' ||
      ability.id === 'mohg_bloodboon_trap' ||
      ability.id === 'kassandra_spartan_trap' ||
      ability.id === 'carnage_symbiote_snare' ||
      ability.id === 'abyss_sovereign_void_rift'
    ) {
      nextMarkers = nextMarkers.filter(
        (m) =>
          !(
            m.square === targetSquare &&
            (m.type === 'void_snare' || m.type === 'phoenix_flame' || m.type === 'soul_beacon')
          )
      );
      nextMarkers.push({ square: targetSquare, type: 'void_snare', owner: casterColor, turnsRemaining: 3 });
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Boşluk Tuzağı kuruldu (3 tur)!`;
    } else if (
      ability.id === 'kyoraku_katen_sanctum' ||
      ability.id === 'giyu_dead_calm_sanctum' ||
      ability.id === 'ainz_nazarick_throne' ||
      ability.id === 'hk_elder_hu_sanctum' ||
      ability.id === 'kris_save_point_sanctum' ||
      ability.id === 'green_lantern_oath_beacon' ||
      ability.id === 'raiden_euthymia_sanctum' ||
      ability.id === 'solar_emperor_corona_sanctum'
    ) {
      nextMarkers = nextMarkers.filter(
        (m) =>
          !(
            m.square === targetSquare &&
            (m.type === 'radiant_sanctum' || m.type === 'phoenix_flame' || m.type === 'soul_beacon')
          )
      );
      nextMarkers.push({ square: targetSquare, type: 'radiant_sanctum', owner: casterColor, turnsRemaining: 3 });
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Işık Tapınağı dikildi (3 tur arındırır, +1 CE verir ve düşmanı kilitler)!`;
    } else if (
      ability.id === 'god_emperor_beyonder_rift' ||
      ability.id === 'doom_supreme_darkhold_bastion' ||
      ability.id === 'infamous_iron_arcane_shield' ||
      ability.id === 'doom_2099_cyber_bastion' ||
      ability.id === 'killmonger_wakanda_bastion' ||
      ability.id === 'saber_avalon_bastion' ||
      ability.id === 'god_tamer_colosseum_bastion' ||
      ability.id === 'davoth_immora_bastion' ||
      ability.id === 'soul_of_cinder_kiln_nova' ||
      ability.id === 'noelle_healing_prayer_bastion' ||
      ability.id === 'queen_giga_shield_bastion'
    ) {
      nextMarkers = nextMarkers.filter(
        (m) => !(m.square === targetSquare && (m.type === 'doom_bastion' || m.type === 'radiant_sanctum'))
      );
      nextMarkers.push({ square: targetSquare, type: 'doom_bastion', owner: casterColor, turnsRemaining: 3 });
      if (
        ability.id === 'god_emperor_beyonder_rift' ||
        ability.id === 'killmonger_wakanda_bastion' ||
        ability.id === 'god_tamer_colosseum_bastion' ||
        ability.id === 'davoth_immora_bastion' ||
        ability.id === 'soul_of_cinder_kiln_nova' ||
        ability.id === 'noelle_healing_prayer_bastion' ||
        ability.id === 'queen_giga_shield_bastion'
      ) {
        delete nextBoard[casterSquare];
        nextBoard[targetSquare] = casterPiece;
        affectedSquares.push(casterSquare);
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Doom Kalesi kuruldu (3 tur arındırır, +1 CE verir ve rakipleri şoklar)!`;
    } else if (
      ability.id === 'doom_supreme_vishanti_seal' ||
      ability.id === 'doom_sorcerer_earthx_vortex' ||
      ability.id === 'doom_herald_nova_vortex' ||
      ability.id === 'doom_ramatut_sands_vortex' ||
      ability.id === 'sentry_void_tendrils' ||
      ability.id === 'kaguya_amenominaka_vortex' ||
      ability.id === 'shigaraki_ground_collapse' ||
      ability.id === 'yuno_neverland_vortex' ||
      ability.id === 'pontiff_irithyll_vortex' ||
      ability.id === 'melinoe_crossroads_vortex' ||
      ability.id === 'roaring_titan_fountain_spawn'
    ) {
      nextMarkers = nextMarkers.filter(
        (m) => !(m.square === targetSquare && (m.type === 'arcane_vortex' || m.type === 'void_snare'))
      );
      nextMarkers.push({ square: targetSquare, type: 'arcane_vortex', owner: casterColor, turnsRemaining: 3 });
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesinde Büyü Girdabı açıldı (3 tur boyunca basan rakibi 2 tur sürgüne kilitler)!`;
    } else if (
      ability.id === 'knull_symbiote_prism' ||
      ability.id === 'thor_rune_wisdom_prism' ||
      ability.id === 'apocalypse_celestial_prism' ||
      ability.id === 'mephisto_infernal_prism' ||
      ability.id === 'luffy_gear5_toon_prism' ||
      ability.id === 'gojo_shinjuku_prism_limit' ||
      ability.id === 'ichigo_tensa_flash_prism' ||
      ability.id === 'radahn_gravity_prism' ||
      ability.id === 'midra_maddening_prism'
    ) {
      nextMarkers = nextMarkers.filter(
        (m) => !(m.square === targetSquare && (m.type === 'chaos_prism' || m.type === 'arcane_vortex'))
      );
      nextMarkers.push({ square: targetSquare, type: 'chaos_prism', owner: casterColor, turnsRemaining: 3 });
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Kaos Prizması dikildi (3 tur +1 CE ve 2 tur kırılma kilidi)!`;
    } else if (
      ability.id === 'eternity_reality_anchor' ||
      ability.id === 'molecule_quantum_anchor' ||
      ability.id === 'franklin_star_anchor' ||
      ability.id === 'hom_chaos_anchor' ||
      ability.id === 'white_phoenix_hot_room' ||
      ability.id === 'manhattan_mars_anchor' ||
      ability.id === 'lucifer_will_anchor' ||
      ability.id === 'cas_thought_anchor' ||
      ability.id === 'wally_quantum_anchor' ||
      ability.id === 'spectre_wrath_anchor' ||
      ability.id === 'featherine_memory_anchor' ||
      ability.id === 'anos_source_anchor' ||
      ability.id === 'jiren_meditation_anchor' ||
      ability.id === 'renji_baboon_anchor' ||
      ability.id === 'ashen_one_bonfire_anchor' ||
      ability.id === 'tarnished_grace_anchor' ||
      ability.id === 'marika_erdtree_anchor' ||
      ability.id === 'kratos_leviathan_anchor' ||
      ability.id === 'artorias_wolf_anchor' ||
      ability.id === 'void_emp_genesis_anchor'
    ) {
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'reality_anchor'));
      nextMarkers.push({ square: targetSquare, type: 'reality_anchor', owner: casterColor, turnsRemaining: 3 });
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Gerçeklik Çapası dikildi (3 tur arındırma + kuantum kilidi)!`;
    } else if (
      ability.id === 'tribunal_singularity_core' ||
      ability.id === 'onslaught_astral_core' ||
      ability.id === 'omega_mag_core_drop' ||
      ability.id === 'golden_sentry_core_drop' ||
      ability.id === 'antimonitor_crisis_core' ||
      ability.id === 'bwl_metal_core' ||
      ability.id === 'brainiac_skull_core' ||
      ability.id === 'antispiral_labyrinth_core' ||
      ability.id === 'zamasu_halo_core' ||
      ability.id === 'juubidara_truth_core' ||
      ability.id === 'slayer_bfg_core' ||
      ability.id === 'void_emp_singularity_core'
    ) {
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'singularity_core'));
      nextMarkers.push({ square: targetSquare, type: 'singularity_core', owner: casterColor, turnsRemaining: 3 });
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} karesine Tekillik Çekirdeği yerleştirildi (3 tur sonra 3×3 çöker)!`;
    } else {
      const mType =
        ability.id === 'hk_silk_trap' ||
        ability.id === 'subzero_ice_clone' ||
        ability.id === 'sherlock_checkmate_trap' ||
        ability.id === 'aloy_focus_trap' ||
        ability.id === 'hk_collector_drop' ||
        ability.id === 'pyramid_barbed_cage' ||
        ability.id === 'hisoka_texture_surprise'
          ? 'silk_trap'
          : 'roaring_bomb';
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === mType));
      nextMarkers.push({
        square: targetSquare,
        type: mType,
        owner: casterColor,
        turnsRemaining: mType === 'silk_trap' ? 3 : undefined,
      });
      summaryText = `${ability.name} ${targetSquare.toUpperCase()} karesine yerleştirildi!`;
    }
  } else if (
    ability.id === 'hk_pv_focus' ||
    ability.id === 'hk_light_orbs' ||
    ability.id === 'hk_cloak_spikes' ||
    ability.id === 'gandalf_shall_not_pass' ||
    ability.id === 'harry_patronum' ||
    ability.id === 'elsa_freeze_aura' ||
    ability.id === 'geralt_yrden' ||
    ability.id === 'chief_plasma_grenade' ||
    ability.id === 'chrono_paradox' ||
    ability.id === 'prism_shatter' ||
    ability.id === 'kraken_tentacles' ||
    ability.id === 'kraken_ink' ||
    ability.id === 'scorpion_hellfire' ||
    ability.id === 'ezio_smoke_bomb' ||
    ability.id === 'malenia_scarlet_aeonia' ||
    ability.id === 'cuphead_super_art' ||
    ability.id === 'arthur_dynamite' ||
    ability.id === 'joker_laughing_gas' ||
    ability.id === 'godzilla_titan_stomp' ||
    ability.id === 'wolverine_adamantium_cross' ||
    ability.id === 'heisenberg_mercury' ||
    ability.id === 'anubis_mummy_curse' ||
    ability.id === 'dracula_bat_swarm' ||
    ability.id === 'slender_static' ||
    ability.id === 'aang_avatar_state' ||
    ability.id === 'tanjiro_water_wheel' ||
    ability.id === 'ronin_emp' ||
    ability.id === 'architect_gravity' ||
    ability.id === 'lich_absolute_zero' ||
    ability.id === 'radahn_starscourge' ||
    ability.id === 'samus_power_bomb' ||
    ability.id === 'snake_stinger' ||
    ability.id === 'giant_shield_dome' ||
    ability.id === 'predator_wrist_blades' ||
    ability.id === 'xeno_acid_blood' ||
    ability.id === 'ghostface_caller_dread' ||
    ability.id === 'pennywise_deadlights' ||
    ability.id === 'odin_raven_omen' ||
    ability.id === 'hades_soul_harvest' ||
    ability.id === 'poseidon_whirlpool' ||
    ability.id === 'ra_sun_disk' ||
    ability.id === 'bob_bubble_blast' ||
    ability.id === 'gumball_cartoon_chaos' ||
    ability.id === 'eren_rumbling_stomp' ||
    ability.id === 'paladin_sanctuary' ||
    ability.id === 'nyx_acid_swarm' ||
    ability.id === 'golem_seismic_slam' ||
    ability.id === 'vegeta_big_bang' ||
    ability.id === 'zoro_ashura' ||
    ability.id === 'itachi_amaterasu' ||
    ability.id === 'jinwoo_rulers_authority' ||
    ability.id === 'deku_detroit_smash' ||
    ability.id === 'makima_control_chain' ||
    ability.id === 'bakugo_howitzer' ||
    ability.id === 'erza_heavens_wheel' ||
    ability.id === 'erza_nakagami_armor' ||
    ability.id === 'hk_dung_barrage' ||
    ability.id === 'hk_infection_cascade' ||
    ability.id === 'hk_uumuu_zap' ||
    ability.id === 'nier_virtuous_treaty' ||
    ability.id === 'cloud_omnislash' ||
    ability.id === 'megaman_frost_shield' ||
    ability.id === 'chunli_lightning_legs' ||
    ability.id === 'bowser_koopa_slam' ||
    ability.id === 'luigi_poltergust' ||
    ability.id === 'ganon_calamity_wave' ||
    ability.id === 'jason_lake_dread' ||
    ability.id === 'freddy_dream_snare' ||
    ability.id === 'constantine_demon_ward' ||
    ability.id === 'finn_jake_suit' ||
    ability.id === 'jack_katana_tempest' ||
    ability.id === 'athena_aegis_dome' ||
    ability.id === 'fenrir_ragnarok_howl' ||
    ability.id === 'amaterasu_sun_bloom' ||
    ability.id === 'empress_singularity' ||
    ability.id === 'dragon_cyclone' ||
    ability.id === 'valkyrie_blizzard' ||
    ability.id === 'valkyrie_ice_shield' ||
    ability.id === 'leviathan_abyss_surge' ||
    ability.id === 'bill_weirdmageddon' ||
    ability.id === 'kang_timeline_erase' ||
    ability.id === 'lex_warsuit_shield' ||
    ability.id === 'omniman_shockwave' ||
    ability.id === 'aizen_kurohitsugi' ||
    ability.id === 'yhwach_sankt_altar' ||
    ability.id === 'yhwach_almighty' ||
    ability.id === 'rimuru_beelzebuth' ||
    ability.id === 'broly_omega_blaster' ||
    ability.id === 'mob_telekinesis' ||
    ability.id === 'mob_psychic_shield' ||
    ability.id === 'kaneki_centipede' ||
    ability.id === 'glados_neurotoxin' ||
    ability.id === 'dragonborn_fus_ro_dah' ||
    ability.id === 'hk_collector_claws' ||
    ability.id === 'hk_pale_buzzsaw' ||
    ability.id === 'v1_railcannon' ||
    ability.id === 'vecna_clock_toll' ||
    ability.id === 'evil_morty_eyepatch_emp' ||
    ability.id === 'ford_journal_ward' ||
    ability.id === 'ford_infinity_dice' ||
    ability.id === 'ultron_galaxy_bite' ||
    ability.id === 'lex_orbital_strike' ||
    ability.id === 'aizen_fragor' ||
    ability.id === 'rimuru_raphael_heal' ||
    ability.id === 'shanks_gryphon_cleave' ||
    ability.id === 'shadow_chaos_blast' ||
    ability.id === 'smith_system_erase' ||
    ability.id === 'sentinel_cosmic_purge' ||
    ability.id === 'sentinel_aegis_protocol' ||
    ability.id === 'david_gorilla_arms' ||
    ability.id === 'lucy_short_circuit' ||
    ability.id === 'ciri_elder_blood' ||
    ability.id === 'raiden_blade_mode' ||
    ability.id === 'raiden_emp_grenade' ||
    ability.id === 'asura_six_arms' ||
    ability.id === 'asura_planet_shatter' ||
    ability.id === 'nkg_flame_pillars' ||
    ability.id === 'sisters_spinning_scythes' ||
    ability.id === 'yoruichi_shunko_raijin' ||
    ability.id === 'escanor_cruel_sun' ||
    ability.id === 'escanor_rhitta_slash' ||
    ability.id === 'escanor_noon_purge' ||
    ability.id === 'cell_perfect_barrier' ||
    ability.id === 'frieza_supernova' ||
    ability.id === 'sasuke_chibaku_tensei' ||
    ability.id === 'alucard_restraint_zero' ||
    ability.id === 'springtrap_phantom_dread' ||
    ability.id === 'pyramid_great_knife' ||
    ability.id === 'po_belly_bounce' ||
    ability.id === 'sauron_mace_shockwave' ||
    ability.id === 'optimus_energon_axe' ||
    ability.id === 'optimus_matrix_leadership' ||
    ability.id === 'megatron_dark_energon' ||
    ability.id === 'shaokahn_wrath_hammer' ||
    ability.id === 'herobrine_nether_lightning' ||
    ability.id === 'herobrine_glitch_breach' ||
    ability.id === 'zero_rekkoha' ||
    ability.id === 'zero_cyber_elf' ||
    ability.id === 'aetherion_starfall_meteor' ||
    ability.id === 'aetherion_void_bastion' ||
    ability.id === 'archon_abyssal_decree' ||
    ability.id === 'denji_pochita_revive' ||
    ability.id === 'all_might_united_states' ||
    ability.id === 'diavolo_epitaph_counter' ||
    ability.id === 'naruto_baryon_tails' ||
    ability.id === 'zoro_enma_purgatory' ||
    ability.id === 'meruem_en_radar' ||
    ability.id === 'maliketh_destined_death' ||
    ability.id === 'joker_all_out_attack' ||
    ability.id === 'warden_sculk_shriek' ||
    ability.id === 'traitor_ground_pound' ||
    ability.id === 'raiden_mk_electrocute' ||
    ability.id === 'nero_showdown' ||
    ability.id === 'solaire_sun_bro_rally' ||
    ability.id === 'miguel_arachno_slammed' ||
    ability.id === 'jinx_super_mega_rocket' ||
    ability.id === 'invincible_sonic_clap' ||
    ability.id === 'palpatine_unlimited_power' ||
    ability.id === 'seraph_prism_supernova' ||
    ability.id === 'chronos_time_fracture' ||
    ability.id === 'eclipse_black_sun' ||
    ability.id === 'yuta_rika_manifest' ||
    ability.id === 'yuta_copy_cursed_speech' ||
    ability.id === 'toji_playful_cloud' ||
    ability.id === 'kaido_ragnaraku_slam' ||
    ability.id === 'whitebeard_gura_shatter' ||
    ability.id === 'pain_shinra_tensei' ||
    ability.id === 'minato_odama_rasengan' ||
    ability.id === 'jotaro_ora_ora_barrage' ||
    ability.id === 'meliodas_full_counter' ||
    ability.id === 'hk_nosk_ceiling_bile' ||
    ability.id === 'hk_hive_bee_swarm' ||
    ability.id === 'hk_watcher_bounce_crush' ||
    ability.id === 'hk_markoth_shield_spin' ||
    ability.id === 'chara_real_knife_slash' ||
    ability.id === 'papyrus_cool_dude_slam' ||
    ability.id === 'gael_blood_dark_soul' ||
    ability.id === 'godfrey_earthshaker' ||
    ability.id === 'artorias_abyssal_surge' ||
    ability.id === 'arthas_remorseless_winter' ||
    ability.id === 'sylvanas_banshee_wail' ||
    ability.id === 'ghost_ac130_strike' ||
    ability.id === 'link_totk_ultrahand_drop' ||
    ability.id === 'captain_mjolnir_thunder' ||
    ability.id === 'hulk_smash_quake' ||
    ability.id === 'luke_force_projection' ||
    ability.id === 'voldemort_crucio_wave' ||
    ability.id === 'shrek_ogre_roar' ||
    ability.id === 'void_seraphim_judgement' ||
    ability.id === 'obsidian_cataclysm' ||
    ability.id === 'nezuko_exploding_blood' ||
    ability.id === 'kurapika_emperor_time' ||
    ability.id === 'mustang_ignition_snap' ||
    ability.id === 'esdeath_hagelsprung' ||
    ability.id === 'kenpachi_nozarashi' ||
    ability.id === 'madara_limbo_hengoku' ||
    ability.id === 'gohan_beast_roar' ||
    ability.id === 'sukuna_kamino_fuga' ||
    ability.id === 'hk_barrel_rain' ||
    ability.id === 'hk_crystal_ceiling_beams' ||
    ability.id === 'hk_tyrant_orb_clock' ||
    ability.id === 'hk_white_crest_eruption' ||
    ability.id === 'hk_sly_cyclone_slash' ||
    ability.id === 'radagon_triple_slam' ||
    ability.id === 'asgore_fireball_ring' ||
    ability.id === 'fury_bowser_spike_rain' ||
    ability.id === 'zelda_light_seal_nova' ||
    ability.id === 'akuma_kongou_slam' ||
    ability.id === 'kazuya_hell_lancer' ||
    ability.id === 'panther_kinetic_burst' ||
    ability.id === 'dumbledore_water_sphere' ||
    ability.id === 'storm_sov_eye_hurricane' ||
    ability.id === 'oracle_star_transmute' ||
    ability.id === 'ichibei_futen_taisatsuryo' ||
    ability.id === 'urahara_crimson_veil' ||
    ability.id === 'hashirama_wood_dragon' ||
    ability.id === 'obito_truth_orb_blast' ||
    ability.id === 'netero_guanyin_palm' ||
    ability.id === 'goku_ui_kamehameha' ||
    ability.id === 'jiren_power_impact' ||
    ability.id === 'shinra_corna_impact' ||
    ability.id === 'hk_sheo_great_slash' ||
    ability.id === 'hk_xero_dream_nails' ||
    ability.id === 'hk_lace_flurry_fencing' ||
    ability.id === 'sekiro_isshin_one_mind' ||
    ability.id === 'blaidd_wolfs_assault' ||
    ability.id === 'wesker_uroboros_surge' ||
    ability.id === 'ryu_hayabusa_art_inferno' ||
    ability.id === 'vi_excessive_force' ||
    ability.id === 'superman_arctic_breath' ||
    ability.id === 'ghost_rider_hellfire_chains' ||
    ability.id === 'kylo_knight_fury' ||
    ability.id === 'crimson_shogun_blood_slash' ||
    ability.id === 'kyoraku_karamatsu_shinju' ||
    ability.id === 'byakuya_senbonzakura_kageyoshi' ||
    ability.id === 'kokushibo_see_through_cleave' ||
    ability.id === 'akaza_destructive_death' ||
    ability.id === 'sanemi_wind_typhoon' ||
    ability.id === 'kenjaku_womb_profusion' ||
    ability.id === 'hakari_train_door_smash' ||
    ability.id === 'katakuri_buzz_cut_mochi' ||
    ability.id === 'garp_blue_hole_slam' ||
    ability.id === 'lelouch_tactical_collapse' ||
    ability.id === 'trunks_burning_attack' ||
    ability.id === 'hk_elder_hu_rings' ||
    ability.id === 'hk_no_eyes_wail' ||
    ability.id === 'hk_marmu_curl_bounce' ||
    ability.id === 'hk_gorb_cerebral_blast' ||
    ability.id === 'mettaton_disco_spotlight' ||
    ability.id === 'kris_x_slash' ||
    ability.id === 'susie_red_buster_slam' ||
    ability.id === 'morgott_cursed_swords' ||
    ability.id === 'mohg_nihil_ritual' ||
    ability.id === 'zagreus_stygian_cleave' ||
    ability.id === 'leon_flashbang_breach' ||
    ability.id === 'carnage_crimson_tendrils' ||
    ability.id === 'green_lantern_emerald_fist' ||
    ability.id === 'mace_windu_vaapad_flurry' ||
    ability.id === 'raiden_baleful_omen' ||
    ability.id === 'infamous_iron_latverian_strike' ||
    ability.id === 'doom_sorcerer_astral_sigil' ||
    ability.id === 'doom_hound_pack_hunt' ||
    ability.id === 'doom_herald_board_surge' ||
    ability.id === 'doom_panther_vibranium_slash' ||
    ability.id === 'killmonger_golden_jaguar' ||
    ability.id === 'black_bolt_master_blow' ||
    ability.id === 'isshiki_daikokuten_cubes' ||
    ability.id === 'mihawk_iceberg_bisect' ||
    ability.id === 'kars_squirrel_swarm' ||
    ability.id === 'rem_morningstar_smash' ||
    ability.id === 'saber_mana_burst' ||
    ability.id === 'yuno_star_magic_conjunction' ||
    ability.id === 'tengen_sound_breathing_5th' ||
    ability.id === 'god_tamer_spit_volley' ||
    ability.id === 'winged_nosk_infection_orb' ||
    ability.id === 'godrick_earthquake_stomp' ||
    ability.id === 'hoarah_loux_serosh_roar' ||
    ability.id === 'melinoe_moonstone_sigil'
  ) {
    const zone = get3x3Zone(targetSquare);
    affectedSquares.push(...zone);
    let slain = 0;
    let stunned = 0;
    let maxSlain = 0;
    let stunTurns = 1;
    let stunReason: StunnedSquare['reason'] = 'chaos_hex';
    if (
      ability.id === 'hk_pv_focus' ||
      ability.id === 'hk_light_orbs' ||
      ability.id === 'chief_plasma_grenade' ||
      ability.id === 'prism_shatter' ||
      ability.id === 'malenia_scarlet_aeonia' ||
      ability.id === 'cuphead_super_art' ||
      ability.id === 'arthur_dynamite' ||
      ability.id === 'godzilla_titan_stomp' ||
      ability.id === 'wolverine_adamantium_cross' ||
      ability.id === 'heisenberg_mercury' ||
      ability.id === 'aang_avatar_state' ||
      ability.id === 'architect_gravity' ||
      ability.id === 'radahn_starscourge' ||
      ability.id === 'samus_power_bomb' ||
      ability.id === 'eren_rumbling_stomp' ||
      ability.id === 'golem_seismic_slam' ||
      ability.id === 'vegeta_big_bang' ||
      ability.id === 'zoro_ashura' ||
      ability.id === 'jinwoo_rulers_authority' ||
      ability.id === 'deku_detroit_smash' ||
      ability.id === 'bakugo_howitzer' ||
      ability.id === 'erza_heavens_wheel' ||
      ability.id === 'nier_virtuous_treaty' ||
      ability.id === 'cloud_omnislash' ||
      ability.id === 'chunli_lightning_legs' ||
      ability.id === 'ganon_calamity_wave' ||
      ability.id === 'jack_katana_tempest' ||
      ability.id === 'fenrir_ragnarok_howl' ||
      ability.id === 'amaterasu_sun_bloom' ||
      ability.id === 'empress_singularity' ||
      ability.id === 'valkyrie_blizzard' ||
      ability.id === 'bill_weirdmageddon' ||
      ability.id === 'kang_timeline_erase' ||
      ability.id === 'omniman_shockwave' ||
      ability.id === 'aizen_kurohitsugi' ||
      ability.id === 'yhwach_sankt_altar' ||
      ability.id === 'yhwach_almighty' ||
      ability.id === 'rimuru_beelzebuth' ||
      ability.id === 'broly_omega_blaster' ||
      ability.id === 'mob_telekinesis' ||
      ability.id === 'kaneki_centipede' ||
      ability.id === 'dragonborn_fus_ro_dah' ||
      ability.id === 'hk_collector_claws' ||
      ability.id === 'hk_pale_buzzsaw' ||
      ability.id === 'v1_railcannon' ||
      ability.id === 'vecna_clock_toll' ||
      ability.id === 'ultron_galaxy_bite' ||
      ability.id === 'lex_orbital_strike' ||
      ability.id === 'aizen_fragor' ||
      ability.id === 'shanks_gryphon_cleave' ||
      ability.id === 'shadow_chaos_blast' ||
      ability.id === 'smith_system_erase' ||
      ability.id === 'sentinel_cosmic_purge' ||
      ability.id === 'david_gorilla_arms' ||
      ability.id === 'ciri_elder_blood' ||
      ability.id === 'raiden_blade_mode' ||
      ability.id === 'asura_six_arms' ||
      ability.id === 'asura_planet_shatter' ||
      ability.id === 'nkg_flame_pillars' ||
      ability.id === 'sisters_spinning_scythes' ||
      ability.id === 'yoruichi_shunko_raijin' ||
      ability.id === 'escanor_cruel_sun' ||
      ability.id === 'escanor_rhitta_slash' ||
      ability.id === 'cell_perfect_barrier' ||
      ability.id === 'frieza_supernova' ||
      ability.id === 'sasuke_chibaku_tensei' ||
      ability.id === 'alucard_restraint_zero' ||
      ability.id === 'pyramid_great_knife' ||
      ability.id === 'sauron_mace_shockwave' ||
      ability.id === 'optimus_energon_axe' ||
      ability.id === 'megatron_dark_energon' ||
      ability.id === 'shaokahn_wrath_hammer' ||
      ability.id === 'herobrine_nether_lightning' ||
      ability.id === 'zero_rekkoha' ||
      ability.id === 'aetherion_starfall_meteor' ||
      ability.id === 'archon_abyssal_decree' ||
      ability.id === 'denji_pochita_revive' ||
      ability.id === 'all_might_united_states' ||
      ability.id === 'naruto_baryon_tails' ||
      ability.id === 'zoro_enma_purgatory' ||
      ability.id === 'maliketh_destined_death' ||
      ability.id === 'joker_all_out_attack' ||
      ability.id === 'traitor_ground_pound' ||
      ability.id === 'raiden_mk_electrocute' ||
      ability.id === 'nero_showdown' ||
      ability.id === 'miguel_arachno_slammed' ||
      ability.id === 'jinx_super_mega_rocket' ||
      ability.id === 'palpatine_unlimited_power' ||
      ability.id === 'seraph_prism_supernova' ||
      ability.id === 'chronos_time_fracture' ||
      ability.id === 'eclipse_black_sun' ||
      ability.id === 'yuta_rika_manifest' ||
      ability.id === 'toji_playful_cloud' ||
      ability.id === 'kaido_ragnaraku_slam' ||
      ability.id === 'whitebeard_gura_shatter' ||
      ability.id === 'pain_shinra_tensei' ||
      ability.id === 'jotaro_ora_ora_barrage' ||
      ability.id === 'meliodas_full_counter' ||
      ability.id === 'hk_markoth_shield_spin' ||
      ability.id === 'chara_real_knife_slash' ||
      ability.id === 'gael_blood_dark_soul' ||
      ability.id === 'godfrey_earthshaker' ||
      ability.id === 'arthas_remorseless_winter' ||
      ability.id === 'ghost_ac130_strike' ||
      ability.id === 'link_totk_ultrahand_drop' ||
      ability.id === 'captain_mjolnir_thunder' ||
      ability.id === 'hulk_smash_quake' ||
      ability.id === 'void_seraphim_judgement' ||
      ability.id === 'obsidian_cataclysm' ||
      ability.id === 'nezuko_exploding_blood' ||
      ability.id === 'kurapika_emperor_time' ||
      ability.id === 'mustang_ignition_snap' ||
      ability.id === 'esdeath_hagelsprung' ||
      ability.id === 'kenpachi_nozarashi' ||
      ability.id === 'madara_limbo_hengoku' ||
      ability.id === 'gohan_beast_roar' ||
      ability.id === 'sukuna_kamino_fuga' ||
      ability.id === 'hk_barrel_rain' ||
      ability.id === 'hk_crystal_ceiling_beams' ||
      ability.id === 'hk_tyrant_orb_clock' ||
      ability.id === 'hk_white_crest_eruption' ||
      ability.id === 'hk_sly_cyclone_slash' ||
      ability.id === 'radagon_triple_slam' ||
      ability.id === 'asgore_fireball_ring' ||
      ability.id === 'fury_bowser_spike_rain' ||
      ability.id === 'zelda_light_seal_nova' ||
      ability.id === 'akuma_kongou_slam' ||
      ability.id === 'kazuya_hell_lancer' ||
      ability.id === 'panther_kinetic_burst' ||
      ability.id === 'dumbledore_water_sphere' ||
      ability.id === 'storm_sov_eye_hurricane' ||
      ability.id === 'oracle_star_transmute' ||
      ability.id === 'ichibei_futen_taisatsuryo' ||
      ability.id === 'urahara_crimson_veil' ||
      ability.id === 'hashirama_wood_dragon' ||
      ability.id === 'obito_truth_orb_blast' ||
      ability.id === 'netero_guanyin_palm' ||
      ability.id === 'goku_ui_kamehameha' ||
      ability.id === 'jiren_power_impact' ||
      ability.id === 'shinra_corna_impact' ||
      ability.id === 'hk_sheo_great_slash' ||
      ability.id === 'hk_xero_dream_nails' ||
      ability.id === 'hk_lace_flurry_fencing' ||
      ability.id === 'sekiro_isshin_one_mind' ||
      ability.id === 'blaidd_wolfs_assault' ||
      ability.id === 'wesker_uroboros_surge' ||
      ability.id === 'ryu_hayabusa_art_inferno' ||
      ability.id === 'vi_excessive_force' ||
      ability.id === 'superman_arctic_breath' ||
      ability.id === 'ghost_rider_hellfire_chains' ||
      ability.id === 'kylo_knight_fury' ||
      ability.id === 'crimson_shogun_blood_slash' ||
      ability.id === 'kyoraku_karamatsu_shinju' ||
      ability.id === 'byakuya_senbonzakura_kageyoshi' ||
      ability.id === 'kokushibo_see_through_cleave' ||
      ability.id === 'akaza_destructive_death' ||
      ability.id === 'sanemi_wind_typhoon' ||
      ability.id === 'kenjaku_womb_profusion' ||
      ability.id === 'hakari_train_door_smash' ||
      ability.id === 'katakuri_buzz_cut_mochi' ||
      ability.id === 'garp_blue_hole_slam' ||
      ability.id === 'lelouch_tactical_collapse' ||
      ability.id === 'trunks_burning_attack' ||
      ability.id === 'hk_elder_hu_rings' ||
      ability.id === 'hk_marmu_curl_bounce' ||
      ability.id === 'hk_gorb_cerebral_blast' ||
      ability.id === 'mettaton_disco_spotlight' ||
      ability.id === 'kris_x_slash' ||
      ability.id === 'susie_red_buster_slam' ||
      ability.id === 'morgott_cursed_swords' ||
      ability.id === 'mohg_nihil_ritual' ||
      ability.id === 'zagreus_stygian_cleave' ||
      ability.id === 'carnage_crimson_tendrils' ||
      ability.id === 'green_lantern_emerald_fist' ||
      ability.id === 'mace_windu_vaapad_flurry' ||
      ability.id === 'raiden_baleful_omen' ||
      ability.id === 'infamous_iron_latverian_strike' ||
      ability.id === 'doom_sorcerer_astral_sigil' ||
      ability.id === 'doom_hound_pack_hunt' ||
      ability.id === 'doom_herald_board_surge' ||
      ability.id === 'doom_panther_vibranium_slash' ||
      ability.id === 'killmonger_golden_jaguar' ||
      ability.id === 'black_bolt_master_blow' ||
      ability.id === 'isshiki_daikokuten_cubes' ||
      ability.id === 'mihawk_iceberg_bisect' ||
      ability.id === 'kars_squirrel_swarm' ||
      ability.id === 'rem_morningstar_smash' ||
      ability.id === 'saber_mana_burst' ||
      ability.id === 'yuno_star_magic_conjunction' ||
      ability.id === 'tengen_sound_breathing_5th' ||
      ability.id === 'god_tamer_spit_volley' ||
      ability.id === 'winged_nosk_infection_orb' ||
      ability.id === 'godrick_earthquake_stomp' ||
      ability.id === 'hoarah_loux_serosh_roar' ||
      ability.id === 'melinoe_moonstone_sigil'
    ) {
      maxSlain = 2;
    } else if (
      ability.id === 'hk_cloak_spikes' ||
      ability.id === 'gandalf_shall_not_pass' ||
      ability.id === 'harry_patronum' ||
      ability.id === 'kraken_tentacles' ||
      ability.id === 'scorpion_hellfire' ||
      ability.id === 'joker_laughing_gas' ||
      ability.id === 'anubis_mummy_curse' ||
      ability.id === 'dracula_bat_swarm' ||
      ability.id === 'tanjiro_water_wheel' ||
      ability.id === 'lich_absolute_zero' ||
      ability.id === 'snake_stinger' ||
      ability.id === 'predator_wrist_blades' ||
      ability.id === 'xeno_acid_blood' ||
      ability.id === 'odin_raven_omen' ||
      ability.id === 'hades_soul_harvest' ||
      ability.id === 'poseidon_whirlpool' ||
      ability.id === 'ra_sun_disk' ||
      ability.id === 'gumball_cartoon_chaos' ||
      ability.id === 'nyx_acid_swarm' ||
      ability.id === 'itachi_amaterasu' ||
      ability.id === 'hk_dung_barrage' ||
      ability.id === 'hk_infection_cascade' ||
      ability.id === 'hk_uumuu_zap' ||
      ability.id === 'megaman_frost_shield' ||
      ability.id === 'bowser_koopa_slam' ||
      ability.id === 'luigi_poltergust' ||
      ability.id === 'jason_lake_dread' ||
      ability.id === 'dragon_cyclone' ||
      ability.id === 'leviathan_abyss_surge' ||
      ability.id === 'glados_neurotoxin' ||
      ability.id === 'evil_morty_eyepatch_emp' ||
      ability.id === 'ford_infinity_dice' ||
      ability.id === 'lucy_short_circuit' ||
      ability.id === 'raiden_emp_grenade' ||
      ability.id === 'springtrap_phantom_dread' ||
      ability.id === 'po_belly_bounce' ||
      ability.id === 'herobrine_glitch_breach' ||
      ability.id === 'diavolo_epitaph_counter' ||
      ability.id === 'meruem_en_radar' ||
      ability.id === 'warden_sculk_shriek' ||
      ability.id === 'solaire_sun_bro_rally' ||
      ability.id === 'invincible_sonic_clap' ||
      ability.id === 'yuta_copy_cursed_speech' ||
      ability.id === 'minato_odama_rasengan' ||
      ability.id === 'hk_nosk_ceiling_bile' ||
      ability.id === 'hk_hive_bee_swarm' ||
      ability.id === 'hk_watcher_bounce_crush' ||
      ability.id === 'papyrus_cool_dude_slam' ||
      ability.id === 'artorias_abyssal_surge' ||
      ability.id === 'sylvanas_banshee_wail' ||
      ability.id === 'luke_force_projection' ||
      ability.id === 'voldemort_crucio_wave' ||
      ability.id === 'shrek_ogre_roar' ||
      ability.id === 'hk_no_eyes_wail' ||
      ability.id === 'leon_flashbang_breach'
    ) {
      maxSlain = 1;
    }
    if (
      ability.id === 'gandalf_shall_not_pass' ||
      ability.id === 'elsa_freeze_aura' ||
      ability.id === 'chrono_paradox' ||
      ability.id === 'ezio_smoke_bomb' ||
      ability.id === 'anubis_mummy_curse' ||
      ability.id === 'slender_static' ||
      ability.id === 'ronin_emp' ||
      ability.id === 'lich_absolute_zero' ||
      ability.id === 'giant_shield_dome' ||
      ability.id === 'ghostface_caller_dread' ||
      ability.id === 'pennywise_deadlights' ||
      ability.id === 'poseidon_whirlpool' ||
      ability.id === 'bob_bubble_blast' ||
      ability.id === 'paladin_sanctuary' ||
      ability.id === 'jinwoo_rulers_authority' ||
      ability.id === 'erza_nakagami_armor' ||
      ability.id === 'hk_dung_barrage' ||
      ability.id === 'megaman_frost_shield' ||
      ability.id === 'bowser_koopa_slam' ||
      ability.id === 'luigi_poltergust' ||
      ability.id === 'ganon_calamity_wave' ||
      ability.id === 'jason_lake_dread' ||
      ability.id === 'freddy_dream_snare' ||
      ability.id === 'constantine_demon_ward' ||
      ability.id === 'finn_jake_suit' ||
      ability.id === 'athena_aegis_dome' ||
      ability.id === 'fenrir_ragnarok_howl' ||
      ability.id === 'empress_singularity' ||
      ability.id === 'valkyrie_blizzard' ||
      ability.id === 'valkyrie_ice_shield' ||
      ability.id === 'leviathan_abyss_surge' ||
      ability.id === 'bill_weirdmageddon' ||
      ability.id === 'kang_timeline_erase' ||
      ability.id === 'lex_warsuit_shield' ||
      ability.id === 'aizen_kurohitsugi' ||
      ability.id === 'yhwach_almighty' ||
      ability.id === 'rimuru_beelzebuth' ||
      ability.id === 'mob_telekinesis' ||
      ability.id === 'mob_psychic_shield' ||
      ability.id === 'dragonborn_fus_ro_dah' ||
      ability.id === 'hk_pale_buzzsaw' ||
      ability.id === 'vecna_clock_toll' ||
      ability.id === 'evil_morty_eyepatch_emp' ||
      ability.id === 'ford_journal_ward' ||
      ability.id === 'ultron_galaxy_bite' ||
      ability.id === 'lex_orbital_strike' ||
      ability.id === 'rimuru_raphael_heal' ||
      ability.id === 'shadow_chaos_blast' ||
      ability.id === 'smith_system_erase' ||
      ability.id === 'sentinel_cosmic_purge' ||
      ability.id === 'sentinel_aegis_protocol' ||
      ability.id === 'lucy_short_circuit' ||
      ability.id === 'raiden_emp_grenade' ||
      ability.id === 'asura_planet_shatter' ||
      ability.id === 'nkg_flame_pillars' ||
      ability.id === 'yoruichi_shunko_raijin' ||
      ability.id === 'escanor_cruel_sun' ||
      ability.id === 'escanor_noon_purge' ||
      ability.id === 'frieza_supernova' ||
      ability.id === 'sasuke_chibaku_tensei' ||
      ability.id === 'alucard_restraint_zero' ||
      ability.id === 'springtrap_phantom_dread' ||
      ability.id === 'po_belly_bounce' ||
      ability.id === 'sauron_mace_shockwave' ||
      ability.id === 'optimus_matrix_leadership' ||
      ability.id === 'megatron_dark_energon' ||
      ability.id === 'shaokahn_wrath_hammer' ||
      ability.id === 'herobrine_nether_lightning' ||
      ability.id === 'herobrine_glitch_breach' ||
      ability.id === 'zero_cyber_elf' ||
      ability.id === 'aetherion_starfall_meteor' ||
      ability.id === 'aetherion_void_bastion' ||
      ability.id === 'archon_abyssal_decree' ||
      ability.id === 'all_might_united_states' ||
      ability.id === 'diavolo_epitaph_counter' ||
      ability.id === 'naruto_baryon_tails' ||
      ability.id === 'meruem_en_radar' ||
      ability.id === 'maliketh_destined_death' ||
      ability.id === 'warden_sculk_shriek' ||
      ability.id === 'traitor_ground_pound' ||
      ability.id === 'raiden_mk_electrocute' ||
      ability.id === 'solaire_sun_bro_rally' ||
      ability.id === 'invincible_sonic_clap' ||
      ability.id === 'palpatine_unlimited_power' ||
      ability.id === 'seraph_prism_supernova' ||
      ability.id === 'chronos_time_fracture' ||
      ability.id === 'eclipse_black_sun' ||
      ability.id === 'yuta_copy_cursed_speech' ||
      ability.id === 'whitebeard_gura_shatter' ||
      ability.id === 'arthas_remorseless_winter' ||
      ability.id === 'sylvanas_banshee_wail' ||
      ability.id === 'hulk_smash_quake' ||
      ability.id === 'voldemort_crucio_wave' ||
      ability.id === 'shrek_ogre_roar' ||
      ability.id === 'obsidian_cataclysm' ||
      ability.id === 'kurapika_emperor_time' ||
      ability.id === 'esdeath_hagelsprung' ||
      ability.id === 'madara_limbo_hengoku' ||
      ability.id === 'gohan_beast_roar' ||
      ability.id === 'hk_white_crest_eruption' ||
      ability.id === 'radagon_triple_slam' ||
      ability.id === 'zelda_light_seal_nova' ||
      ability.id === 'akuma_kongou_slam' ||
      ability.id === 'kazuya_hell_lancer' ||
      ability.id === 'panther_kinetic_burst' ||
      ability.id === 'dumbledore_water_sphere' ||
    ability.id === 'storm_sov_eye_hurricane' ||
    ability.id === 'oracle_star_transmute' ||
    ability.id === 'ichibei_futen_taisatsuryo' ||
    ability.id === 'hashirama_wood_dragon' ||
    ability.id === 'goku_ui_kamehameha' ||
    ability.id === 'sekiro_isshin_one_mind' ||
    ability.id === 'blaidd_wolfs_assault' ||
    ability.id === 'superman_arctic_breath' ||
    ability.id === 'kylo_knight_fury' ||
    ability.id === 'kyoraku_karamatsu_shinju' ||
    ability.id === 'kokushibo_see_through_cleave' ||
    ability.id === 'kenjaku_womb_profusion' ||
    ability.id === 'garp_blue_hole_slam' ||
    ability.id === 'lelouch_tactical_collapse' ||
    ability.id === 'hk_no_eyes_wail' ||
    ability.id === 'leon_flashbang_breach' ||
    ability.id === 'raiden_baleful_omen'
  ) {
    stunTurns = 2;
  }
  if (
    ability.id === 'elsa_freeze_aura' ||
    ability.id === 'lich_absolute_zero' ||
    ability.id === 'megaman_frost_shield' ||
    ability.id === 'ganon_calamity_wave' ||
    ability.id === 'fenrir_ragnarok_howl' ||
    ability.id === 'valkyrie_blizzard' ||
    ability.id === 'chronos_time_fracture' ||
    ability.id === 'arthas_remorseless_winter' ||
    ability.id === 'esdeath_hagelsprung' ||
    ability.id === 'blaidd_wolfs_assault' ||
    ability.id === 'superman_arctic_breath' ||
    ability.id === 'kokushibo_see_through_cleave'
  ) {
    stunReason = 'red_death_ice';
  }
  if (
    ability.id === 'sekiro_isshin_one_mind' ||
    ability.id === 'wesker_uroboros_surge' ||
    ability.id === 'crimson_shogun_blood_slash' ||
    ability.id === 'mohg_nihil_ritual' ||
    ability.id === 'carnage_crimson_tendrils'
  ) {
    stunReason = 'blood_curse';
  }
  if (
    ability.id === 'geralt_yrden' ||
    ability.id === 'anubis_mummy_curse' ||
    ability.id === 'constantine_demon_ward' ||
    ability.id === 'oracle_star_transmute'
  ) {
    stunReason = 'hex_curse';
  }
  if (ability.id === 'kraken_ink') stunReason = 'web_snare';
  if (ability.id === 'kazuya_hell_lancer' || ability.id === 'storm_sov_eye_hurricane' || ability.id === 'raiden_baleful_omen') {
    stunReason = 'thunder_shock';
  }
  if (
    ability.id === 'ezio_smoke_bomb' ||
    ability.id === 'godzilla_titan_stomp' ||
    ability.id === 'tanjiro_water_wheel' ||
    ability.id === 'radahn_starscourge' ||
    ability.id === 'snake_stinger' ||
    ability.id === 'eren_rumbling_stomp' ||
    ability.id === 'hk_dung_barrage' ||
    ability.id === 'bowser_koopa_slam' ||
    ability.id === 'finn_jake_suit' ||
    ability.id === 'po_belly_bounce' ||
    ability.id === 'sauron_mace_shockwave' ||
    ability.id === 'shaokahn_wrath_hammer' ||
    ability.id === 'all_might_united_states' ||
    ability.id === 'traitor_ground_pound' ||
    ability.id === 'miguel_arachno_slammed' ||
    ability.id === 'invincible_sonic_clap' ||
    ability.id === 'toji_playful_cloud' ||
    ability.id === 'whitebeard_gura_shatter' ||
    ability.id === 'godfrey_earthshaker' ||
    ability.id === 'hulk_smash_quake' ||
    ability.id === 'shrek_ogre_roar' ||
    ability.id === 'obsidian_cataclysm' ||
    ability.id === 'gohan_beast_roar' ||
    ability.id === 'hk_barrel_rain' ||
    ability.id === 'hk_white_crest_eruption' ||
    ability.id === 'fury_bowser_spike_rain' ||
    ability.id === 'akuma_kongou_slam' ||
    ability.id === 'panther_kinetic_burst' ||
    ability.id === 'netero_guanyin_palm' ||
    ability.id === 'jiren_power_impact' ||
    ability.id === 'vi_excessive_force' ||
    ability.id === 'hakari_train_door_smash' ||
    ability.id === 'garp_blue_hole_slam' ||
    ability.id === 'hk_marmu_curl_bounce' ||
    ability.id === 'akaza_destructive_death' ||
    ability.id === 'katakuri_buzz_cut_mochi'
  ) {
    stunReason = 'table_flip';
  }
  if (
    ability.id === 'slender_static' ||
    ability.id === 'ghostface_caller_dread' ||
    ability.id === 'pennywise_deadlights' ||
    ability.id === 'jason_lake_dread' ||
    ability.id === 'freddy_dream_snare' ||
    ability.id === 'springtrap_phantom_dread' ||
    ability.id === 'diavolo_epitaph_counter' ||
    ability.id === 'warden_sculk_shriek' ||
    ability.id === 'seraph_prism_supernova' ||
    ability.id === 'eclipse_black_sun' ||
    ability.id === 'yuta_copy_cursed_speech' ||
    ability.id === 'sylvanas_banshee_wail' ||
    ability.id === 'madara_limbo_hengoku' ||
    ability.id === 'hk_tyrant_orb_clock' ||
    ability.id === 'ichibei_futen_taisatsuryo' ||
    ability.id === 'obito_truth_orb_blast' ||
    ability.id === 'kyoraku_karamatsu_shinju' ||
    ability.id === 'hk_no_eyes_wail' ||
    ability.id === 'leon_flashbang_breach' ||
    ability.id === 'lelouch_tactical_collapse'
  ) {
    stunReason = 'infinite_void';
  }
  if (
    ability.id === 'giant_shield_dome' ||
    ability.id === 'poseidon_whirlpool' ||
    ability.id === 'paladin_sanctuary' ||
    ability.id === 'erza_nakagami_armor' ||
    ability.id === 'athena_aegis_dome' ||
    ability.id === 'valkyrie_ice_shield' ||
    ability.id === 'luigi_poltergust' ||
    ability.id === 'leviathan_abyss_surge' ||
    ability.id === 'ford_journal_ward' ||
    ability.id === 'rimuru_raphael_heal' ||
    ability.id === 'sentinel_aegis_protocol' ||
    ability.id === 'optimus_matrix_leadership' ||
    ability.id === 'zero_cyber_elf' ||
    ability.id === 'aetherion_void_bastion' ||
    ability.id === 'naruto_baryon_tails' ||
    ability.id === 'maliketh_destined_death' ||
    ability.id === 'solaire_sun_bro_rally' ||
    ability.id === 'kurapika_emperor_time' ||
    ability.id === 'radagon_triple_slam' ||
    ability.id === 'zelda_light_seal_nova' ||
    ability.id === 'dumbledore_water_sphere' ||
    ability.id === 'hashirama_wood_dragon' ||
    ability.id === 'kylo_knight_fury' ||
    ability.id === 'kenjaku_womb_profusion' ||
    ability.id === 'morgott_cursed_swords'
  ) {
    stunReason = 'crimson_bands';
  }

  const noStunRemainder =
    ability.id === 'chief_plasma_grenade' ||
    ability.id === 'prism_shatter' ||
    ability.id === 'cuphead_super_art' ||
    ability.id === 'wolverine_adamantium_cross' ||
    ability.id === 'architect_gravity' ||
    ability.id === 'scorpion_hellfire' ||
    ability.id === 'arthur_dynamite' ||
    ability.id === 'samus_power_bomb' ||
    ability.id === 'predator_wrist_blades' ||
    ability.id === 'ra_sun_disk' ||
    ability.id === 'golem_seismic_slam' ||
    ability.id === 'erza_heavens_wheel' ||
    ability.id === 'nier_virtuous_treaty' ||
    ability.id === 'cloud_omnislash' ||
    ability.id === 'chunli_lightning_legs' ||
    ability.id === 'jack_katana_tempest' ||
    ability.id === 'bakugo_howitzer' ||
    ability.id === 'amaterasu_sun_bloom' ||
    ability.id === 'aizen_fragor' ||
    ability.id === 'shanks_gryphon_cleave' ||
    ability.id === 'david_gorilla_arms' ||
    ability.id === 'raiden_blade_mode' ||
    ability.id === 'asura_six_arms' ||
    ability.id === 'sisters_spinning_scythes' ||
    ability.id === 'escanor_rhitta_slash' ||
    ability.id === 'pyramid_great_knife' ||
    ability.id === 'optimus_energon_axe' ||
    ability.id === 'zero_rekkoha' ||
    ability.id === 'zoro_enma_purgatory' ||
    ability.id === 'joker_all_out_attack' ||
    ability.id === 'nero_showdown' ||
    ability.id === 'hk_sheo_great_slash' ||
    ability.id === 'hk_xero_dream_nails' ||
    ability.id === 'hk_lace_flurry_fencing';

  for (const zSq of zone) {
    if (ability.id === 'geralt_yrden' || ability.id === 'hk_crystal_ceiling_beams') {
      nextMarkers = nextMarkers.filter((m) => !(m.square === zSq && m.type === 'hex_tile'));
      nextMarkers.push({ square: zSq, type: 'hex_tile', owner: casterColor, turnsRemaining: 3 });
    }
    const p = nextBoard[zSq];
    if (!p) {
      if (
        ability.id === 'scorpion_hellfire' ||
        ability.id === 'arthur_dynamite' ||
        ability.id === 'predator_wrist_blades' ||
        ability.id === 'ra_sun_disk' ||
        ability.id === 'itachi_amaterasu' ||
        ability.id === 'bakugo_howitzer' ||
        ability.id === 'nkg_flame_pillars' ||
        ability.id === 'escanor_cruel_sun' ||
        ability.id === 'jinx_super_mega_rocket' ||
        ability.id === 'mustang_ignition_snap' ||
        ability.id === 'sukuna_kamino_fuga' ||
        ability.id === 'asgore_fireball_ring' ||
        ability.id === 'shinra_corna_impact' ||
        ability.id === 'ryu_hayabusa_art_inferno' ||
        ability.id === 'ghost_rider_hellfire_chains' ||
        ability.id === 'susie_red_buster_slam' ||
        ability.id === 'zagreus_stygian_cleave'
      ) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === zSq && m.type === 'phoenix_flame'));
        nextMarkers.push({ square: zSq, type: 'phoenix_flame', owner: casterColor, turnsRemaining: 2 });
      } else if (ability.id === 'glados_neurotoxin' || ability.id === 'hk_nosk_ceiling_bile') {
        nextMarkers = nextMarkers.filter((m) => !(m.square === zSq && m.type === 'venom_pool'));
        nextMarkers.push({ square: zSq, type: 'venom_pool', owner: casterColor, turnsRemaining: 2 });
      }
      continue;
    }
    if (
      (ability.id === 'harry_patronum' ||
        ability.id === 'aang_avatar_state' ||
        ability.id === 'giant_shield_dome' ||
        ability.id === 'paladin_sanctuary' ||
        ability.id === 'erza_nakagami_armor' ||
        ability.id === 'constantine_demon_ward' ||
        ability.id === 'finn_jake_suit' ||
        ability.id === 'athena_aegis_dome' ||
        ability.id === 'amaterasu_sun_bloom' ||
        ability.id === 'valkyrie_ice_shield' ||
        ability.id === 'lex_warsuit_shield' ||
        ability.id === 'yhwach_sankt_altar' ||
        ability.id === 'mob_psychic_shield' ||
        ability.id === 'ford_journal_ward' ||
        ability.id === 'rimuru_raphael_heal' ||
        ability.id === 'sentinel_aegis_protocol' ||
        ability.id === 'escanor_noon_purge' ||
        ability.id === 'optimus_matrix_leadership' ||
        ability.id === 'zero_cyber_elf' ||
        ability.id === 'aetherion_void_bastion' ||
        ability.id === 'solaire_sun_bro_rally' ||
        ability.id === 'nezuko_exploding_blood' ||
        ability.id === 'zelda_light_seal_nova' ||
        ability.id === 'oracle_star_transmute' ||
        ability.id === 'urahara_crimson_veil' ||
        ability.id === 'byakuya_senbonzakura_kageyoshi' ||
        ability.id === 'trunks_burning_attack' ||
        ability.id === 'kris_x_slash' ||
        ability.id === 'green_lantern_emerald_fist') &&
      p.color === casterColor
    ) {
      if (p.infectedTurns || p.soulMarkTurns || p.pestilenceMarked) {
        nextBoard[zSq] = { ...p, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
      }
      continue;
    }
    if (p.color !== enemyColor || isClassicKing(p)) continue;
    const canGandalfSlay =
      ability.id !== 'gandalf_shall_not_pass' ||
      (p.kind === 'chess' && (p.type === 'p' || p.type === 'n'));
    if (slain < maxSlain && canGandalfSlay) {
      delete nextBoard[zSq];
      capturedPieces.push({ square: zSq, piece: p });
      slain++;
    } else if (
      ability.id === 'hk_light_orbs' ||
      ability.id === 'malenia_scarlet_aeonia' ||
      ability.id === 'joker_laughing_gas' ||
      ability.id === 'xeno_acid_blood' ||
      ability.id === 'gumball_cartoon_chaos' ||
      ability.id === 'nyx_acid_swarm' ||
      ability.id === 'hk_infection_cascade'
    ) {
      nextBoard[zSq] = { ...p, infectedTurns: 3 };
      stunned++;
    } else if (
      ability.id === 'dracula_bat_swarm' ||
      ability.id === 'odin_raven_omen' ||
      ability.id === 'hades_soul_harvest' ||
      ability.id === 'makima_control_chain'
    ) {
      nextBoard[zSq] = { ...p, soulMarkTurns: 3 };
      stunned++;
    } else if (!noStunRemainder) {
      stunnedToAdd.push({ square: zSq, turnsRemaining: stunTurns, reason: stunReason });
      stunned++;
    }
  }
  if (ability.id === 'kraken_tentacles') {
    const emptyTentacleSq = zone.find((sq) => !nextBoard[sq]);
    if (emptyTentacleSq) {
      nextBoard[emptyTentacleSq] = { kind: 'anime', color: casterColor, characterId: 'kraken_tentacle' };
    }
  }
  summaryText = `${ability.name}! ${slain} rakip düşürüldü${stunned > 0 ? `, ${stunned} rakip etkilendi` : ''}!`;
} else if (
  ability.id === 'muzan_shockwave_scream' ||
  ability.id === 'madara_chibaku_meteors' ||
  ability.id === 'messmer_abyssal_serpent' ||
  ability.id === 'safer_supernova_apocalypse' ||
  ability.id === 'flowey_bullet_hell_ring' ||
  ability.id === 'alduin_meteor_storm' ||
  ability.id === 'darkseid_anti_life_nova' ||
  ability.id === 'dumbledore_firestorm' ||
  ability.id === 'glacier_emp_absolute_zero' ||
  ability.id === 'nexus_eclipse_collapse' ||
  ability.id === 'yamamoto_north_tenchi' ||
  ability.id === 'hashirama_thousand_hands' ||
  ability.id === 'netero_zero_hand' ||
  ability.id === 'blackbeard_quake_shatter' ||
  ability.id === 'tatsumaki_meteor_drop' ||
  ability.id === 'hk_oro_mato_cyclone' ||
  ability.id === 'hk_galien_spinning_scythe' ||
  ability.id === 'sekiro_isshin_lightning_reversal' ||
  ability.id === 'ranni_dark_moon' ||
  ability.id === 'spamton_pipis_cannon' ||
  ability.id === 'jevil_devils_knife' ||
  ability.id === 'nemesis_rocket_launcher' ||
  ability.id === 'undyne_spear_barrage' ||
  ability.id === 'wonder_woman_bracelet_shock' ||
  ability.id === 'silver_surfer_power_cosmic' ||
  ability.id === 'quetzalcoatl_piedra_sol' ||
  ability.id === 'kronos_titan_scythe' ||
  ability.id === 'astral_starfall' ||
  ability.id === 'tempest_seraph_judgment' ||
  ability.id === 'void_harbinger_oblivion' ||
  ability.id === 'eternal_architect_cosmic_seal' ||
  ability.id === 'ulquiorra_lanza_del_relampago' ||
  ability.id === 'yoriichi_thirteenth_form' ||
  ability.id === 'kokushibo_moon_catastrophe' ||
  ability.id === 'mahoraga_adaptation_purge' ||
  ability.id === 'kizaru_yasakani_magatama' ||
  ability.id === 'garp_galaxy_impact' ||
  ability.id === 'simon_super_tengen_toppa' ||
  ability.id === 'asriel_angel_of_death' ||
  ability.id === 'nameless_king_storm_wrath' ||
  ability.id === 'midir_darkeater_beam' ||
  ability.id === 'solar_emperor_supernova_5x5' ||
  ability.id === 'abyss_sovereign_oblivion_5x5' ||
  ability.id === 'god_emperor_battleworld_law' ||
  ability.id === 'doom_supreme_eldritch_storm' ||
  ability.id === 'doom_dino_jurassic_meteor' ||
  ability.id === 'galactus_world_devourer' ||
  ability.id === 'beyonder_secret_wars_5x5' ||
  ability.id === 'sentry_million_suns' ||
  ability.id === 'dark_phoenix_raptor_5x5' ||
  ability.id === 'kenpachi_nozarashi_cleave' ||
  ability.id === 'kaguya_expansive_truth' ||
  ability.id === 'shigaraki_decay_wave' ||
  ability.id === 'doflamingo_birdcage_5x5' ||
  ability.id === 'gilgamesh_enumaelish_5x5' ||
  ability.id === 'davoth_dark_realm_5x5' ||
  ability.id === 'hoarah_loux_earthshaker' ||
  ability.id === 'soul_of_cinder_gywn_blitz' ||
  ability.id === 'thanatos_mortality_5x5' ||
  ability.id === 'noelle_snowgrave_5x5' ||
  ability.id === 'roaring_titan_earth_crush' ||
  ability.id === 'knull_necrosword_5x5' ||
  ability.id === 'thor_rune_bifrost_5x5' ||
  ability.id === 'apocalypse_survival_5x5' ||
  ability.id === 'cgr_penance_hellfire_5x5' ||
  ability.id === 'mephisto_hell_contract_5x5' ||
  ability.id === 'hulk_worldbreaker_quake_5x5' ||
  ability.id === 'luffy_gear5_bajrang_5x5' ||
  ability.id === 'gojo_shinjuku_200_purple' ||
  ability.id === 'ichigo_horn_salvation_5x5' ||
  ability.id === 'radahn_consort_promised_5x5' ||
  ability.id === 'bayle_dread_tyrant_5x5' ||
  ability.id === 'midra_frenzied_flame_5x5' ||
  ability.id === 'eternity_universal_5x5' ||
  ability.id === 'tribunal_multiverse_5x5' ||
  ability.id === 'molecule_atomic_unmake_5x5' ||
  ability.id === 'franklin_pocket_universe_5x5' ||
  ability.id === 'hom_no_more_mutants_5x5' ||
  ability.id === 'onslaught_psionic_5x5' ||
  ability.id === 'omega_mag_asteroid_5x5' ||
  ability.id === 'white_phoenix_creation_5x5' ||
  ability.id === 'golden_sentry_sun_5x5' ||
  ability.id === 'manhattan_intrinsic_5x5' ||
  ability.id === 'antimonitor_antimatter_5x5' ||
  ability.id === 'lucifer_morningstar_5x5' ||
  ability.id === 'cas_story_rewrite_5x5' ||
  ability.id === 'bwl_mad_laugh_5x5' ||
  ability.id === 'doomsday_evolution_5x5' ||
  ability.id === 'spectre_vengeance_5x5' ||
  ability.id === 'featherine_script_rewrite_5x5' ||
  ability.id === 'anos_venuzdonoa_5x5' ||
  ability.id === 'antispiral_infinity_5x5' ||
  ability.id === 'zamasu_divine_wrath_5x5' ||
  ability.id === 'jiren_glare_5x5' ||
  ability.id === 'yuji_benevolent_shrine_5x5' ||
  ability.id === 'renji_soo_zabimaru_5x5' ||
  ability.id === 'prime_wb_sea_quake_5x5' ||
  ability.id === 'ashen_one_lord_5x5' ||
  ability.id === 'tarnished_elden_stars_5x5' ||
  ability.id === 'marika_shattering_5x5' ||
  ability.id === 'placidusax_ruin_5x5' ||
  ability.id === 'slayer_dark_crucible_5x5' ||
  ability.id === 'kratos_hope_spartan_5x5' ||
  ability.id === 'vergil_sin_judgment_5x5' ||
  ability.id === 'artorias_abyss_5x5' ||
  ability.id === 'void_emp_collapse_5x5'
) {
  const zone = get5x5Zone(targetSquare);
  affectedSquares.push(...zone);
  let slain = 0;
  let stunned = 0;
  let flamesPlaced = 0;
  const stunReason: StunnedSquare['reason'] =
    ability.id === 'glacier_emp_absolute_zero' ||
    ability.id === 'ranni_dark_moon' ||
    ability.id === 'noelle_snowgrave_5x5'
      ? 'red_death_ice'
      : ability.id === 'sekiro_isshin_lightning_reversal' ||
        ability.id === 'wonder_woman_bracelet_shock' ||
        ability.id === 'tempest_seraph_judgment' ||
        ability.id === 'ulquiorra_lanza_del_relampago' ||
        ability.id === 'nameless_king_storm_wrath' ||
        ability.id === 'thor_rune_bifrost_5x5' ||
        ability.id === 'bayle_dread_tyrant_5x5'
      ? 'thunder_shock'
      : ability.id === 'abyss_sovereign_oblivion_5x5' ||
        ability.id === 'kaguya_expansive_truth' ||
        ability.id === 'roaring_titan_earth_crush'
      ? 'vortex_banish'
      : ability.id === 'god_emperor_battleworld_law' ||
        ability.id === 'doom_supreme_eldritch_storm' ||
        ability.id === 'davoth_dark_realm_5x5'
      ? 'latverian_shock'
      : ability.id === 'knull_necrosword_5x5' ||
        ability.id === 'beyonder_secret_wars_5x5' ||
        ability.id === 'gojo_shinjuku_200_purple' ||
        ability.id === 'midra_frenzied_flame_5x5' ||
        ability.id === 'apocalypse_survival_5x5'
      ? 'prism_fracture'
      : ability.id === 'molecule_atomic_unmake_5x5' ||
        ability.id === 'manhattan_intrinsic_5x5' ||
        ability.id === 'onslaught_psionic_5x5' ||
        ability.id === 'void_emp_collapse_5x5'
      ? 'quantum_lock'
      : ability.id === 'tribunal_multiverse_5x5' ||
        ability.id === 'cas_story_rewrite_5x5' ||
        ability.id === 'spectre_vengeance_5x5' ||
        ability.id === 'featherine_script_rewrite_5x5' ||
        ability.id === 'marika_shattering_5x5'
      ? 'judgment_seal'
      : ability.id === 'solar_emperor_supernova_5x5' ||
        ability.id === 'sentry_million_suns' ||
        ability.id === 'dark_phoenix_raptor_5x5' ||
        ability.id === 'radahn_consort_promised_5x5'
      ? 'sanctum_burn'
      : ability.id === 'kokushibo_moon_catastrophe' ||
        ability.id === 'midir_darkeater_beam' ||
        ability.id === 'thanatos_mortality_5x5' ||
        ability.id === 'mephisto_hell_contract_5x5'
      ? 'blood_curse'
      : ability.id === 'kronos_titan_scythe' ||
        ability.id === 'astral_starfall' ||
        ability.id === 'eternal_architect_cosmic_seal' ||
        ability.id === 'asriel_angel_of_death' ||
        ability.id === 'gilgamesh_enumaelish_5x5'
      ? 'chrono_stasis'
      : ability.id === 'madara_chibaku_meteors' ||
        ability.id === 'hashirama_thousand_hands' ||
        ability.id === 'blackbeard_quake_shatter' ||
        ability.id === 'tatsumaki_meteor_drop' ||
        ability.id === 'garp_galaxy_impact' ||
        ability.id === 'simon_super_tengen_toppa' ||
        ability.id === 'hoarah_loux_earthshaker' ||
        ability.id === 'hulk_worldbreaker_quake_5x5' ||
        ability.id === 'luffy_gear5_bajrang_5x5'
      ? 'table_flip'
      : ability.id === 'flowey_bullet_hell_ring' ||
        ability.id === 'darkseid_anti_life_nova' ||
        ability.id === 'nexus_eclipse_collapse' ||
        ability.id === 'netero_zero_hand' ||
        ability.id === 'silver_surfer_power_cosmic' ||
        ability.id === 'void_harbinger_oblivion' ||
        ability.id === 'kizaru_yasakani_magatama' ||
        ability.id === 'galactus_world_devourer'
      ? 'infinite_void'
      : 'crimson_bands';
  const leavesFlame =
    ability.id === 'messmer_abyssal_serpent' ||
    ability.id === 'alduin_meteor_storm' ||
    ability.id === 'dumbledore_firestorm' ||
    ability.id === 'safer_supernova_apocalypse' ||
    ability.id === 'yamamoto_north_tenchi' ||
    ability.id === 'nemesis_rocket_launcher' ||
    ability.id === 'quetzalcoatl_piedra_sol' ||
    ability.id === 'yoriichi_thirteenth_form' ||
    ability.id === 'midir_darkeater_beam' ||
    ability.id === 'solar_emperor_supernova_5x5' ||
    ability.id === 'dark_phoenix_raptor_5x5' ||
    ability.id === 'soul_of_cinder_gywn_blitz' ||
    ability.id === 'cgr_penance_hellfire_5x5' ||
    ability.id === 'midra_frenzied_flame_5x5' ||
    ability.id === 'bayle_dread_tyrant_5x5';
  for (const zSq of zone) {
    const p = nextBoard[zSq];
    if (!p) {
      if (leavesFlame && flamesPlaced < 4) {
        nextMarkers = nextMarkers.filter((m) => !(m.square === zSq && m.type === 'phoenix_flame'));
        nextMarkers.push({ square: zSq, type: 'phoenix_flame', owner: casterColor, turnsRemaining: 2 });
        flamesPlaced++;
      }
      continue;
    }
    if (p.color !== enemyColor || isClassicKing(p)) continue;
    if (slain < 3) {
      delete nextBoard[zSq];
      capturedPieces.push({ square: zSq, piece: p });
      slain++;
    } else if (stunned < 2) {
      stunnedToAdd.push({ square: zSq, turnsRemaining: 2, reason: stunReason });
      stunned++;
    }
  }
  summaryText = `${ability.name} (5×5)! ${slain} rakip yıkıldı${stunned > 0 ? `, ${stunned} rakip 2 tur kilitlendi` : ''}!`;
  } else if (ability.id === 'hk_infection_plague') {
    const victims = ALL_SQUARES.filter((sq) => {
      const p = nextBoard[sq];
      return p && p.color === enemyColor && !isClassicKing(p) && !p.infectedTurns;
    }).slice(0, 3);
    if (victims.length === 0) {
      const fallback = ALL_SQUARES.filter((sq) => {
        const p = nextBoard[sq];
        return p && p.color === enemyColor && !isClassicKing(p);
      }).slice(0, 3);
      victims.push(...fallback);
    }
    for (const vSq of victims) {
      const vp = nextBoard[vSq]!;
      nextBoard[vSq] = { ...vp, infectedTurns: 3 };
      affectedSquares.push(vSq);
    }
    summaryText = `Enfeksiyon Salgını! ${victims.length} rakip taş 3 tur içinde patlayacak!`;
  } else if (
    ability.id === 'hk_mantis_ambush' ||
    ability.id === 'hk_summon_zotelings' ||
    ability.id === 'mirror_clone' ||
    ability.id === 'architect_rift_anchor' ||
    ability.id === 'hades_underworld_gate' ||
    ability.id === 'nyx_hatch_drone' ||
    ability.id === 'jinwoo_arise' ||
    ability.id === 'frieren_flores' ||
    ability.id === 'amaterasu_divine_brush' ||
    ability.id === 'rick_prime_hologram_clone' ||
    ability.id === 'bill_nightmare_spawn' ||
    ability.id === 'ultron_drone_swarm' ||
    ability.id === 'aizen_kyoka_suigetsu' ||
    ability.id === 'hk_collector_jar' ||
    ability.id === 'hk_pale_seal' ||
    ability.id === 'strange_mirror_clones' ||
    ability.id === 'smith_clone_virus' ||
    ability.id === 'cell_jr_summon' ||
    ability.id === 'gpz_volatile_zoteling' ||
    ability.id === 'sisters_ambush_ally' ||
    ability.id === 'alucard_baskerville' ||
    ability.id === 'sauron_nazgul_summon' ||
    ability.id === 'archon_construct_summon' ||
    ability.id === 'meruem_royal_consume' ||
    ability.id === 'seraph_crystal_echo' ||
    ability.id === 'byakuya_senkei_swords' ||
    ability.id === 'ainz_ia_shub_niggurath' ||
    ability.id === 'hk_gorb_ascension_echo' ||
    ability.id === 'carnage_offspring_spawn'
  ) {
    if (nextBoard[targetSquare]) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    const summonId: CharacterId =
      ability.id === 'hk_mantis_ambush' || ability.id === 'sisters_ambush_ally'
        ? 'hk_mantis_ally'
        : ability.id === 'hk_summon_zotelings' || ability.id === 'hk_collector_jar' || ability.id === 'gpz_volatile_zoteling'
        ? 'hk_zoteling'
        : ability.id === 'architect_rift_anchor' ||
          ability.id === 'hades_underworld_gate' ||
          ability.id === 'bill_nightmare_spawn' ||
          ability.id === 'alucard_baskerville' ||
          ability.id === 'archon_construct_summon' ||
          ability.id === 'ainz_ia_shub_niggurath'
        ? 'void_construct'
        : ability.id === 'nyx_hatch_drone' || ability.id === 'meruem_royal_consume' || ability.id === 'carnage_offspring_spawn'
        ? 'hive_drone'
        : ability.id === 'jinwoo_arise' || ability.id === 'sauron_nazgul_summon'
        ? 'shadow_soldier'
        : ability.id === 'frieren_flores' ||
          ability.id === 'amaterasu_divine_brush' ||
          ability.id === 'hk_pale_seal' ||
          ability.id === 'seraph_crystal_echo' ||
          ability.id === 'byakuya_senkei_swords'
        ? 'crystal_totem'
        : ability.id === 'rick_prime_hologram_clone'
        ? 'rick_hologram'
        : ability.id === 'ultron_drone_swarm' || ability.id === 'cell_jr_summon'
        ? 'omega_drone'
        : 'mirror_echo';
    nextBoard[targetSquare] = { kind: 'anime', color: casterColor, characterId: summonId };
    affectedSquares.push(casterSquare, targetSquare);
    if (
      ability.id === 'architect_rift_anchor' ||
      ability.id === 'hades_underworld_gate' ||
      ability.id === 'amaterasu_divine_brush' ||
      ability.id === 'bill_nightmare_spawn'
    ) {
      nextMarkers = nextMarkers.filter((m) => !(m.square === targetSquare && m.type === 'hex_tile'));
      nextMarkers.push({ square: targetSquare, type: 'hex_tile', owner: casterColor, turnsRemaining: 3 });
    }
    if (
      ability.id === 'frieren_flores' ||
      ability.id === 'hk_pale_seal' ||
      ability.id === 'seraph_crystal_echo' ||
      ability.id === 'byakuya_senkei_swords'
    ) {
      for (const zSq of get3x3Zone(targetSquare)) {
        const ally = nextBoard[zSq];
        if (ally && ally.color === casterColor && (ally.infectedTurns || ally.soulMarkTurns || ally.pestilenceMarked)) {
          nextBoard[zSq] = { ...ally, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
        }
      }
    }
    if (
      ability.id === 'rick_prime_hologram_clone' ||
      ability.id === 'aizen_kyoka_suigetsu' ||
      ability.id === 'strange_mirror_clones' ||
      ability.id === 'smith_clone_virus' ||
      ability.id === 'hk_gorb_ascension_echo'
    ) {
      const holoStunTurns = ability.id === 'smith_clone_virus' ? 1 : 2;
      for (const zSq of get3x3Zone(targetSquare)) {
        if (zSq === targetSquare) continue;
        affectedSquares.push(zSq);
        const foe = nextBoard[zSq];
        if (foe && foe.color === enemyColor && !isClassicKing(foe)) {
          stunnedToAdd.push({ square: zSq, turnsRemaining: holoStunTurns, reason: 'chaos_hex' });
        }
      }
    }
    if (
      ability.id === 'hk_mantis_ambush' ||
      ability.id === 'jinwoo_arise' ||
      ability.id === 'ultron_drone_swarm' ||
      ability.id === 'hk_collector_jar' ||
      ability.id === 'cell_jr_summon' ||
      ability.id === 'sisters_ambush_ally' ||
      ability.id === 'alucard_baskerville' ||
      ability.id === 'sauron_nazgul_summon' ||
      ability.id === 'archon_construct_summon' ||
      ability.id === 'meruem_royal_consume' ||
      ability.id === 'ainz_ia_shub_niggurath' ||
      ability.id === 'carnage_offspring_spawn'
    ) {
      const adjEnemy = get3x3Zone(targetSquare).find((sq) => {
        const p = nextBoard[sq];
        return p && p.color === enemyColor && !isClassicKing(p);
      });
      if (adjEnemy && nextBoard[adjEnemy]) {
        const vic = nextBoard[adjEnemy]!;
        delete nextBoard[adjEnemy];
        capturedPieces.push({ square: adjEnemy, piece: vic });
        affectedSquares.push(adjEnemy);
      }
    }
    summaryText = `${CHARACTERS[summonId]?.name ?? summonId} ${targetSquare.toUpperCase()} karesinde savaşa katıldı!`;
  } else if (ability.id === 'rick_prime_omega_device') {
    const target = nextBoard[targetSquare];
    if (!target || target.color !== enemyColor || isClassicKing(target)) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    const maxErased = 99;
    const isSameSpecies = (p: BoardPiece): boolean => {
      if (target.kind === 'chess' && p.kind === 'chess') return p.type === target.type;
      if (target.kind === 'anime' && p.kind === 'anime') return p.characterId === target.characterId;
      return false;
    };
    affectedSquares.push(casterSquare, targetSquare);
    delete nextBoard[targetSquare];
    capturedPieces.push({ square: targetSquare, piece: target });
    let erased = 1;
    for (const sq of ALL_SQUARES) {
      if (erased >= maxErased) break;
      if (sq === targetSquare) continue;
      const p = nextBoard[sq];
      if (!p || p.color !== enemyColor || isClassicKing(p)) continue;
      if (isSameSpecies(p)) {
        delete nextBoard[sq];
        capturedPieces.push({ square: sq, piece: p });
        affectedSquares.push(sq);
        erased++;
      }
    }
    // Against unique anime bosses on board, Rick Prime's Omega wave also shreds 1 adjacent enemy Pawn/guard if only 1 copy existed
    if (erased === 1) {
      const bonusSq = get3x3Zone(targetSquare).find((sq) => {
        const p = nextBoard[sq];
        return p && p.color === enemyColor && !isClassicKing(p);
      });
      if (bonusSq && nextBoard[bonusSq]) {
        const bp = nextBoard[bonusSq]!;
        delete nextBoard[bonusSq];
        capturedPieces.push({ square: bonusSq, piece: bp });
        affectedSquares.push(bonusSq);
        erased++;
      }
    }
    summaryText = `${ability.name}! Çoklu evrende toplam ${erased} eşleşen rakip taş silindi!`;
  } else if (
    ability.id === 'hk_life_ender' ||
    ability.id === 'vader_force_choke' ||
    ability.id === 'wick_double_tap' ||
    ability.id === 'harry_expelliarmus' ||
    ability.id === 't800_hasta_la_vista' ||
    ability.id === 'chief_energy_sword' ||
    ability.id === 'doom_meathook' ||
    ability.id === 'valkyrie_chain' ||
    ability.id === 'dante_rebellion_cleave' ||
    ability.id === 'subzero_ice_ball' ||
    ability.id === 'scorpion_get_over_here' ||
    ability.id === 'ezio_hidden_blade' ||
    ability.id === 'arthur_dead_eye' ||
    ability.id === 'neo_code_rewrite' ||
    ability.id === 'wolverine_berserker' ||
    ability.id === 'zeus_sky_judgment' ||
    ability.id === 'anubis_scales_maat' ||
    ability.id === 'dracula_crimson_bite' ||
    ability.id === 'slender_abduct' ||
    ability.id === 'sekiro_mortal_blade' ||
    ability.id === 'hitman_silverballers' ||
    ability.id === 'hitman_fiber_wire' ||
    ability.id === 'kirby_inhale' ||
    ability.id === 'ryu_shoryuken' ||
    ability.id === 'predator_plasma_caster' ||
    ability.id === 'xeno_tail_impale' ||
    ability.id === 'indy_whip_snatch' ||
    ability.id === 'ghostface_ambush' ||
    ability.id === 'sherlock_deduction' ||
    ability.id === 'odin_gungnir' ||
    ability.id === 'bob_karate_chop' ||
    ability.id === 'eren_hardening_punch' ||
    ability.id === 'killua_lightning_palm' ||
    ability.id === 'kira_death_note' ||
    ability.id === 'kira_shinigami_eyes' ||
    ability.id === 'itachi_tsukuyomi' ||
    ability.id === 'deku_blackwhip' ||
    ability.id === 'makima_bang' ||
    ability.id === 'hk_monomon_slash' ||
    ability.id === 'bayo_wicked_weave' ||
    ability.id === 'luigi_green_thunder' ||
    ability.id === 'ganon_warlock_punch' ||
    ability.id === 'jason_machete_cleave' ||
    ability.id === 'chucky_good_guy_ambush' ||
    ability.id === 'chucky_voodoo_curse' ||
    ability.id === 'fenrir_chain_breaker' ||
    ability.id === 'omniman_meteor_dash' ||
    ability.id === 'kaneki_kagune' ||
    ability.id === 'vecna_mind_curse' ||
    ability.id === 'vecna_vines_snare' ||
    ability.id === 'evil_morty_mind_control' ||
    ability.id === 'bill_stone_curse' ||
    ability.id === 'ultron_network_override' ||
    ability.id === 'kang_temporal_cage' ||
    ability.id === 'broly_berserk_rush' ||
    ability.id === 'v1_whiplash_slam' ||
    ability.id === 'smith_agent_dodge' ||
    ability.id === 'lucy_deep_breach' ||
    ability.id === 'ciri_blink_slash' ||
    ability.id === 'raiden_zandatsu' ||
    ability.id === 'asura_wrath_leap' ||
    ability.id === 'yoruichi_thunder_claw' ||
    ability.id === 'frieza_telekinesis' ||
    ability.id === 'frieza_emperor_rush' ||
    ability.id === 'alucard_soul_drain' ||
    ability.id === 'spike_jericho_draw' ||
    ability.id === 'springtrap_glitchtrap' ||
    ability.id === 'springtrap_ambush' ||
    ability.id === 'pyramid_judgment' ||
    ability.id === 'po_wuxi_finger' ||
    ability.id === 'sauron_one_ring' ||
    ability.id === 'sauron_eye_barad_dur' ||
    ability.id === 'megatron_tyrant_charge' ||
    ability.id === 'shaokahn_shoulder_ram' ||
    ability.id === 'shaokahn_soul_steal' ||
    ability.id === 'archon_soul_rend' ||
    ability.id === 'denji_blood_chainsaw' ||
    ability.id === 'diavolo_crimson_donut' ||
    ability.id === 'zoro_king_haki_dash' ||
    ability.id === 'meruem_tail_strike' ||
    ability.id === 'maliketh_beast_clergyman' ||
    ability.id === 'joker_arsene_curse' ||
    ability.id === 'traitor_mantis_lunge' ||
    ability.id === 'nero_devil_bringer' ||
    ability.id === 'miguel_lazer_claws' ||
    ability.id === 'palpatine_sith_manipulation' ||
    ability.id === 'palpatine_order_66' ||
    ability.id === 'eclipse_titan_charge' ||
    ability.id === 'yuta_jacobs_ladder' ||
    ability.id === 'toji_inverted_spear' ||
    ability.id === 'kaido_thunder_bagua' ||
    ability.id === 'whitebeard_murakumogiri' ||
    ability.id === 'pain_bansho_tenin' ||
    ability.id === 'giorno_infinite_death_loop' ||
    ability.id === 'jotaro_bearing_shot' ||
    ability.id === 'meliodas_revenge_counter' ||
    ability.id === 'hk_nosk_mimic_ambush' ||
    ability.id === 'hk_watcher_nail_sweep' ||
    ability.id === 'chara_determination_strike' ||
    ability.id === 'gael_repeating_crossbow' ||
    ability.id === 'arthas_frostmourne_hungers' ||
    ability.id === 'sylvanas_black_arrow' ||
    ability.id === 'ghost_tactical_sniper' ||
    ability.id === 'link_totk_flurry_rush' ||
    ability.id === 'luke_force_crush' ||
    ability.id === 'voldemort_avada_kedavra' ||
    ability.id === 'astral_paradox_erase' ||
    ability.id === 'obsidian_soul_reap' ||
    ability.id === 'rengoku_flame_tiger' ||
    ability.id === 'zenitsu_godspeed' ||
    ability.id === 'nezuko_berserk_kick' ||
    ability.id === 'muzan_blood_curse' ||
    ability.id === 'hisoka_bungee_snatch' ||
    ability.id === 'kurapika_chain_jail' ||
    ability.id === 'mustang_scarlet_seal' ||
    ability.id === 'kenpachi_brutal_leap' ||
    ability.id === 'gohan_beast_blitz' ||
    ability.id === 'hk_sly_pinpoint_strike' ||
    ability.id === 'malenia_rot_bloom' ||
    ability.id === 'safer_pale_horse' ||
    ability.id === 'asgore_orange_blue_slash' ||
    ability.id === 'zelda_recall_seal' ||
    ability.id === 'akuma_raging_demon' ||
    ability.id === 'kazuya_ewgf_shock' ||
    ability.id === 'alduin_sovngarde_revive' ||
    ability.id === 'panther_claws_pounce' ||
    ability.id === 'flash_infinite_mass_punch' ||
    ability.id === 'darkseid_apokolips_fist' ||
    ability.id === 'obiwan_soresu_mind_trick' ||
    ability.id === 'wukong_immortal_peach' ||
    ability.id === 'valkyrie_undying_feather' ||
    ability.id === 'oracle_fate_bind' ||
    ability.id === 'obito_kamui_banish' ||
    ability.id === 'goku_ui_dodge_strike' ||
    ability.id === 'trafalgar_law_shambles' ||
    ability.id === 'hk_oro_mato_dash_slash' ||
    ability.id === 'hk_lace_golden_riposte' ||
    ability.id === 'blaidd_frost_leap' ||
    ability.id === 'jevil_chaos_swap' ||
    ability.id === 'wesker_phantom_dash' ||
    ability.id === 'ryu_hayabusa_izuna_drop' ||
    ability.id === 'vi_cease_and_desist' ||
    ability.id === 'wonder_woman_zeus_slash' ||
    ability.id === 'ghost_rider_penance_stare' ||
    ability.id === 'kyoraku_kageoni_ambush' ||
    ability.id === 'yoriichi_sun_halo_step' ||
    ability.id === 'akaza_compass_needle' ||
    ability.id === 'sanemi_marechi_rush' ||
    ability.id === 'kenjaku_gravity_swap' ||
    ability.id === 'hakari_jackpot_rush' ||
    ability.id === 'mahoraga_wheel_dash' ||
    ability.id === 'katakuri_mochi_pull' ||
    ability.id === 'ainz_grasp_heart' ||
    ability.id === 'lelouch_absolute_obedience' ||
    ability.id === 'simon_lagann_impact' ||
    ability.id === 'hk_marmu_caterpillar_rush' ||
    ability.id === 'mettaton_leg_blitz' ||
    ability.id === 'kris_courage_dash' ||
    ability.id === 'mohg_trident_skewers' ||
    ability.id === 'midir_tail_sweep_dash' ||
    ability.id === 'leon_roundhouse_kick' ||
    ability.id === 'kassandra_hero_strike' ||
    ability.id === 'kassandra_rush_assassinate' ||
    ability.id === 'reverse_flash_vibrating_hand' ||
    ability.id === 'mace_windu_shatterpoint' ||
    ability.id === 'beyonder_reality_swap' ||
    ability.id === 'galactus_ultimate_nullifier' ||
    ability.id === 'doom_hound_feral_snare' ||
    ability.id === 'doom_panther_penance_stare' ||
    ability.id === 'isshiki_sukunahikona' ||
    ability.id === 'doflamingo_parasite_thread' ||
    ability.id === 'gilgamesh_chains_of_enkidu' ||
    ability.id === 'winged_nosk_screech_freeze' ||
    ability.id === 'hoarah_loux_powerbomb' ||
    ability.id === 'thanatos_death_approaches' ||
    ability.id === 'noelle_iceshock_seal' ||
    ability.id === 'queen_detachable_hands' ||
    ability.id === 'cgr_cosmic_chain_snare' ||
    ability.id === 'mephisto_soul_prison' ||
    ability.id === 'midra_lord_gaze_snare' ||
    ability.id === 'molecule_matter_swap' ||
    ability.id === 'tribunal_judgment_seal' ||
    ability.id === 'hom_hex_snare' ||
    ability.id === 'onslaught_mind_lock' ||
    ability.id === 'omega_mag_iron_snare' ||
    ability.id === 'bwl_visor_snare' ||
    ability.id === 'brainiac_bottle_snare' ||
    ability.id === 'spectre_judgment_snare' ||
    ability.id === 'anos_heartbeat_snare' ||
    ability.id === 'yuji_soul_dismantle' ||
    ability.id === 'renji_serpent_snare' ||
    ability.id === 'marika_hammer_snare'
  ) {
    const target = nextBoard[targetSquare];
    if (!target || target.color !== enemyColor || isClassicKing(target)) {
      return {
        ok: false,
        nextBoard: sourceBoard,
        nextTurn: casterColor,
        nextMarkers: sourceMarkers,
        affectedSquares,
        capturedPieces,
        stunnedToAdd,
        summaryText: '',
      };
    }
    affectedSquares.push(casterSquare, targetSquare);
    if (
      ability.id === 'pain_bansho_tenin' ||
      ability.id === 'hk_nosk_mimic_ambush' ||
      ability.id === 'hisoka_bungee_snatch' ||
      ability.id === 'trafalgar_law_shambles' ||
      ability.id === 'jevil_chaos_swap' ||
      ability.id === 'kenjaku_gravity_swap' ||
      ability.id === 'katakuri_mochi_pull' ||
      ability.id === 'beyonder_reality_swap' ||
      ability.id === 'molecule_matter_swap'
    ) {
      nextBoard[targetSquare] = casterPiece;
      if (ability.id === 'hk_nosk_mimic_ambush') {
        nextBoard[casterSquare] = { ...target, infectedTurns: 2 };
        summaryText = `Nosk Taklitçi Pusu! ${targetSquare.toUpperCase()} ile yer değiştirdi ve enfeksiyon bulaştırdı!`;
      } else if (ability.id === 'hisoka_bungee_snatch') {
        nextBoard[casterSquare] = target;
        stunnedToAdd.push({ square: casterSquare, turnsRemaining: 2, reason: 'web_snare' });
        summaryText = `Bungee Gum Çekişi! ${targetSquare.toUpperCase()} ile yer değiştirildi ve 2 tur sakızla bağlandı!`;
      } else if (ability.id === 'katakuri_mochi_pull') {
        nextBoard[casterSquare] = target;
        stunnedToAdd.push({ square: casterSquare, turnsRemaining: 2, reason: 'web_snare' });
        summaryText = `Mochi Çekişi! ${targetSquare.toUpperCase()} ile yer değiştirildi ve hedef 2 tur mochi ağına yapıştı!`;
      } else if (ability.id === 'trafalgar_law_shambles') {
        nextBoard[casterSquare] = target;
        stunnedToAdd.push({ square: casterSquare, turnsRemaining: 1, reason: 'chrono_stasis' });
        summaryText = `ROOM: Shambles! ${targetSquare.toUpperCase()} ile yer değiştirildi ve hedef 1 tur donduruldu!`;
      } else if (ability.id === 'jevil_chaos_swap') {
        nextBoard[casterSquare] = target;
        stunnedToAdd.push({ square: casterSquare, turnsRemaining: 1, reason: 'chaos_hex' });
        summaryText = `Kaos Değiş Tokuşu! ${targetSquare.toUpperCase()} ile yer değiştirildi ve hedef 1 tur şoklandı!`;
      } else if (ability.id === 'beyonder_reality_swap') {
        nextBoard[casterSquare] = target;
        stunnedToAdd.push({ square: casterSquare, turnsRemaining: 2, reason: 'prism_fracture' });
        summaryText = `Beyonder Gerçeklik Takası! ${targetSquare.toUpperCase()} ile yer değiştirildi ve hedef 2 tur donduruldu!`;
      } else {
        nextBoard[casterSquare] = target;
        stunnedToAdd.push({ square: casterSquare, turnsRemaining: 2, reason: 'crimson_bands' });
        summaryText = `${ability.name}! ${targetSquare.toUpperCase()} çekilip yer değiştirildi ve 2 tur kilitlendi!`;
      }
    } else if (ability.id === 'galactus_ultimate_nullifier') {
      if (target.kind === 'chess' && target.type === 'q') {
        stunnedToAdd.push({ square: targetSquare, turnsRemaining: 3, reason: 'void_snare_lock' });
        summaryText = `Ultimate Nullifier! ${targetSquare.toUpperCase()} karesindeki Vezir 3 tur mutlak staza hapsedildi!`;
      } else {
        delete nextBoard[targetSquare];
        capturedPieces.push({ square: targetSquare, piece: target });
        summaryText = `Ultimate Nullifier! ${targetSquare.toUpperCase()} varoluştan silindi!`;
      }
    } else if (
      ability.id === 'harry_expelliarmus' ||
      ability.id === 'kang_temporal_cage' ||
      ability.id === 'frieza_telekinesis' ||
      ability.id === 'kurapika_chain_jail' ||
      ability.id === 'zelda_recall_seal' ||
      ability.id === 'obiwan_soresu_mind_trick' ||
      ability.id === 'oracle_fate_bind' ||
      ability.id === 'mace_windu_shatterpoint' ||
      ability.id === 'doom_hound_feral_snare' ||
      ability.id === 'doom_panther_penance_stare' ||
      ability.id === 'isshiki_sukunahikona' ||
      ability.id === 'doflamingo_parasite_thread' ||
      ability.id === 'gilgamesh_chains_of_enkidu' ||
      ability.id === 'winged_nosk_screech_freeze' ||
      ability.id === 'hoarah_loux_powerbomb' ||
      ability.id === 'thanatos_death_approaches' ||
      ability.id === 'noelle_iceshock_seal' ||
      ability.id === 'queen_detachable_hands' ||
      ability.id === 'cgr_cosmic_chain_snare' ||
      ability.id === 'mephisto_soul_prison' ||
      ability.id === 'midra_lord_gaze_snare' ||
      ability.id === 'tribunal_judgment_seal' ||
      ability.id === 'hom_hex_snare' ||
      ability.id === 'onslaught_mind_lock' ||
      ability.id === 'omega_mag_iron_snare' ||
      ability.id === 'bwl_visor_snare' ||
      ability.id === 'brainiac_bottle_snare' ||
      ability.id === 'spectre_judgment_snare' ||
      ability.id === 'anos_heartbeat_snare' ||
      ability.id === 'yuji_soul_dismantle' ||
      ability.id === 'renji_serpent_snare' ||
      ability.id === 'marika_hammer_snare'
    ) {
      if (target.kind === 'anime') {
        nextBoard[targetSquare] = { ...target, counterShields: 0 };
      }
      stunnedToAdd.push({
        square: targetSquare,
        turnsRemaining: 2,
        reason:
          ability.id === 'oracle_fate_bind'
            ? 'hex_curse'
            : ability.id === 'noelle_iceshock_seal'
            ? 'red_death_ice'
            : ability.id === 'doom_hound_feral_snare' || ability.id === 'queen_detachable_hands'
            ? 'latverian_shock'
            : ability.id === 'midra_lord_gaze_snare'
            ? 'prism_fracture'
            : 'crimson_bands',
      });
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} kalkanları kırıldı ve 2 tur kilitlendi!`;
    } else if (ability.id === 'deku_blackwhip') {
      stunnedToAdd.push({ square: targetSquare, turnsRemaining: 2, reason: 'crimson_bands' });
      summaryText = `Blackwhip Kilidi! ${targetSquare.toUpperCase()} 2 tur karanlık kırbaçla bağlandı!`;
    } else if (ability.id === 'subzero_ice_ball') {
      stunnedToAdd.push({ square: targetSquare, turnsRemaining: 2, reason: 'red_death_ice' });
      summaryText = `Kriyo Buz Küresi! ${targetSquare.toUpperCase()} 2 tur donduruldu!`;
    } else if (ability.id === 'indy_whip_snatch') {
      stunnedToAdd.push({ square: targetSquare, turnsRemaining: 2, reason: 'web_snare' });
      summaryText = `Kırbaç Kilidi! ${targetSquare.toUpperCase()} 2 tur bağlandı!`;
    } else if (ability.id === 'killua_lightning_palm') {
      stunnedToAdd.push({ square: targetSquare, turnsRemaining: 2, reason: 'chaos_hex' });
      summaryText = `İzutsushi Yıldırım Avucu! ${targetSquare.toUpperCase()} 2 tur elektrikle kilitlendi!`;
    } else if (ability.id === 'vecna_vines_snare') {
      nextBoard[targetSquare] = { ...target, infectedTurns: 3 };
      summaryText = `Sarmaşık Enfeksiyonu! ${targetSquare.toUpperCase()} 3 tur içinde patlayacak!`;
    } else if (
      ability.id === 'anubis_scales_maat' ||
      ability.id === 'sherlock_deduction' ||
      ability.id === 'kira_shinigami_eyes' ||
      ability.id === 'itachi_tsukuyomi' ||
      ability.id === 'chucky_voodoo_curse' ||
      ability.id === 'vecna_mind_curse' ||
      ability.id === 'bill_stone_curse' ||
      ability.id === 'lucy_deep_breach' ||
      ability.id === 'pyramid_judgment' ||
      ability.id === 'sauron_eye_barad_dur' ||
      ability.id === 'shaokahn_soul_steal' ||
      ability.id === 'archon_soul_rend' ||
      ability.id === 'joker_arsene_curse' ||
      ability.id === 'palpatine_order_66'
    ) {
      nextBoard[targetSquare] = { ...target, soulMarkTurns: 3 };
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} 3 turluk Ruh Damgası aldı!`;
    } else if (
      ability.id === 'neo_code_rewrite' ||
      ability.id === 'kirby_inhale' ||
      ability.id === 'evil_morty_mind_control' ||
      ability.id === 'ultron_network_override' ||
      ability.id === 'springtrap_glitchtrap' ||
      ability.id === 'sauron_one_ring' ||
      ability.id === 'palpatine_sith_manipulation' ||
      ability.id === 'lelouch_absolute_obedience'
    ) {
      if (target.kind === 'chess' && target.type === 'q') {
        return {
          ok: false,
          nextBoard: sourceBoard,
          nextTurn: casterColor,
          nextMarkers: sourceMarkers,
          affectedSquares,
          capturedPieces,
          stunnedToAdd,
          summaryText: '',
        };
      }
      capturedPieces.push({ square: targetSquare, piece: target });
      const convertedType: PieceSymbol = targetSquare[1] === '1' || targetSquare[1] === '8' ? 'n' : 'p';
      nextBoard[targetSquare] = { kind: 'chess', color: casterColor, type: convertedType };
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} kendi takımına geçti!`;
    } else if (ability.id === 'hk_life_ender' && !(target.kind === 'chess' && target.type === 'p')) {
      stunnedToAdd.push({ square: targetSquare, turnsRemaining: 2, reason: 'table_flip' });
      summaryText = `Life Ender! ${targetSquare.toUpperCase()} 2 tur sersemledi!`;
    } else {
      delete nextBoard[targetSquare];
      capturedPieces.push({ square: targetSquare, piece: target });
      if (
        ability.id === 'chief_energy_sword' ||
        ability.id === 'doom_meathook' ||
        ability.id === 'scorpion_get_over_here' ||
        ability.id === 'ezio_hidden_blade' ||
        ability.id === 'wolverine_berserker' ||
        ability.id === 'sekiro_mortal_blade' ||
        ability.id === 'hitman_fiber_wire' ||
        ability.id === 'ryu_shoryuken' ||
        ability.id === 'xeno_tail_impale' ||
        ability.id === 'ghostface_ambush' ||
        ability.id === 'bob_karate_chop' ||
        ability.id === 'hk_monomon_slash' ||
        ability.id === 'jason_machete_cleave' ||
        ability.id === 'chucky_good_guy_ambush' ||
        ability.id === 'fenrir_chain_breaker' ||
        ability.id === 'omniman_meteor_dash' ||
        ability.id === 'kaneki_kagune' ||
        ability.id === 'broly_berserk_rush' ||
        ability.id === 'v1_whiplash_slam' ||
        ability.id === 'smith_agent_dodge' ||
        ability.id === 'ciri_blink_slash' ||
        ability.id === 'raiden_zandatsu' ||
        ability.id === 'asura_wrath_leap' ||
        ability.id === 'yoruichi_thunder_claw' ||
        ability.id === 'frieza_emperor_rush' ||
        ability.id === 'alucard_soul_drain' ||
        ability.id === 'springtrap_ambush' ||
        ability.id === 'megatron_tyrant_charge' ||
        ability.id === 'shaokahn_shoulder_ram' ||
        ability.id === 'denji_blood_chainsaw' ||
        ability.id === 'diavolo_crimson_donut' ||
        ability.id === 'zoro_king_haki_dash' ||
        ability.id === 'maliketh_beast_clergyman' ||
        ability.id === 'traitor_mantis_lunge' ||
        ability.id === 'miguel_lazer_claws' ||
        ability.id === 'eclipse_titan_charge' ||
        ability.id === 'toji_inverted_spear' ||
        ability.id === 'kaido_thunder_bagua' ||
        ability.id === 'meliodas_revenge_counter' ||
        ability.id === 'chara_determination_strike' ||
        ability.id === 'link_totk_flurry_rush' ||
        ability.id === 'zenitsu_godspeed' ||
        ability.id === 'kenpachi_brutal_leap' ||
        ability.id === 'gohan_beast_blitz' ||
        ability.id === 'hk_sly_pinpoint_strike' ||
        ability.id === 'akuma_raging_demon' ||
        ability.id === 'panther_claws_pounce' ||
        ability.id === 'flash_infinite_mass_punch' ||
        ability.id === 'goku_ui_dodge_strike' ||
        ability.id === 'hk_oro_mato_dash_slash' ||
        ability.id === 'hk_lace_golden_riposte' ||
        ability.id === 'blaidd_frost_leap' ||
        ability.id === 'wesker_phantom_dash' ||
        ability.id === 'ryu_hayabusa_izuna_drop' ||
        ability.id === 'vi_cease_and_desist' ||
        ability.id === 'wonder_woman_zeus_slash' ||
        ability.id === 'kyoraku_kageoni_ambush' ||
        ability.id === 'yoriichi_sun_halo_step' ||
        ability.id === 'akaza_compass_needle' ||
        ability.id === 'sanemi_marechi_rush' ||
        ability.id === 'hakari_jackpot_rush' ||
        ability.id === 'mahoraga_wheel_dash' ||
        ability.id === 'simon_lagann_impact' ||
        ability.id === 'hk_marmu_caterpillar_rush' ||
        ability.id === 'mettaton_leg_blitz' ||
        ability.id === 'kris_courage_dash' ||
        ability.id === 'mohg_trident_skewers' ||
        ability.id === 'leon_roundhouse_kick' ||
        ability.id === 'kassandra_rush_assassinate' ||
        ability.id === 'reverse_flash_vibrating_hand'
      ) {
        delete nextBoard[casterSquare];
        nextBoard[targetSquare] = casterPiece;
      }
      if (
        ability.id === 'dracula_crimson_bite' ||
        ability.id === 'sekiro_mortal_blade' ||
        ability.id === 'raiden_zandatsu' ||
        ability.id === 'alucard_soul_drain' ||
        ability.id === 'denji_blood_chainsaw' ||
        ability.id === 'arthas_frostmourne_hungers' ||
        ability.id === 'obsidian_soul_reap' ||
        ability.id === 'alduin_sovngarde_revive' ||
        ability.id === 'wukong_immortal_peach' ||
        ability.id === 'valkyrie_undying_feather' ||
        ability.id === 'yoriichi_sun_halo_step' ||
        ability.id === 'mahoraga_wheel_dash' ||
        ability.id === 'mohg_trident_skewers'
      ) {
        casterPiece.infectedTurns = undefined;
        casterPiece.soulMarkTurns = undefined;
        casterPiece.pestilenceMarked = false;
      }
      if (
        ability.id === 'ezio_hidden_blade' ||
        ability.id === 'ryu_shoryuken' ||
        ability.id === 'ghostface_ambush' ||
        ability.id === 'yoruichi_thunder_claw' ||
        ability.id === 'springtrap_ambush' ||
        ability.id === 'zoro_king_haki_dash' ||
        ability.id === 'miguel_lazer_claws' ||
        ability.id === 'kazuya_ewgf_shock' ||
        ability.id === 'reverse_flash_vibrating_hand'
      ) {
        const adjFoe = get3x3Zone(targetSquare).find((sq) => {
          if (sq === targetSquare) return false;
          const p = nextBoard[sq];
          return p && p.color === enemyColor && !isClassicKing(p);
        });
        if (adjFoe) {
          stunnedToAdd.push({
            square: adjFoe,
            turnsRemaining: 1,
            reason:
              ability.id === 'kazuya_ewgf_shock' || ability.id === 'reverse_flash_vibrating_hand'
                ? 'thunder_shock'
                : 'table_flip',
          });
          affectedSquares.push(adjFoe);
        }
      }
      if (
        ability.id === 'dante_rebellion_cleave' ||
        ability.id === 'arthur_dead_eye' ||
        ability.id === 'hitman_silverballers' ||
        ability.id === 'eren_hardening_punch' ||
        ability.id === 'asura_wrath_leap' ||
        ability.id === 'spike_jericho_draw' ||
        ability.id === 'meruem_tail_strike' ||
        ability.id === 'nero_devil_bringer' ||
        ability.id === 'rengoku_flame_tiger' ||
        ability.id === 'nezuko_berserk_kick' ||
        ability.id === 'darkseid_apokolips_fist' ||
        ability.id === 'ainz_grasp_heart' ||
        ability.id === 'midir_tail_sweep_dash' ||
        ability.id === 'kassandra_hero_strike'
      ) {
        const adjPawn = get3x3Zone(targetSquare).find((sq) => {
          if (sq === targetSquare) return false;
          const p = nextBoard[sq];
          return p && p.color === enemyColor && p.kind === 'chess' && p.type === 'p';
        });
        if (adjPawn && nextBoard[adjPawn]) {
          const bp = nextBoard[adjPawn]!;
          delete nextBoard[adjPawn];
          capturedPieces.push({ square: adjPawn, piece: bp });
          affectedSquares.push(adjPawn);
        }
      }
      if (
        ability.id === 'valkyrie_chain' ||
        ability.id === 'zeus_sky_judgment' ||
        ability.id === 'odin_gungnir'
      ) {
        const bounceSq = ALL_SQUARES.find((sq) => {
          if (sq === targetSquare) return false;
          const p = nextBoard[sq];
          return p && p.color === enemyColor && !isClassicKing(p) && chebyshevDist(targetSquare, sq) <= 3;
        });
        if (bounceSq && nextBoard[bounceSq]) {
          const bp = nextBoard[bounceSq]!;
          affectedSquares.push(bounceSq);
          if (bp.kind === 'chess' && (bp.type === 'p' || bp.type === 'n')) {
            delete nextBoard[bounceSq];
            capturedPieces.push({ square: bounceSq, piece: bp });
          } else {
            stunnedToAdd.push({ square: bounceSq, turnsRemaining: 2, reason: 'chaos_hex' });
          }
        }
      }
      summaryText = `${ability.name}! ${targetSquare.toUpperCase()} yok edildi!`;
    }
  }

  const nextTurn: Color =
    keepTurnForTimeStop || grantsTimeStopMoves > 0 ? casterColor : enemyColor;
  try {
    boardToChess(nextBoard, nextTurn, '-');
  } catch {
    return {
      ok: false,
      nextBoard: sourceBoard,
      nextTurn: casterColor,
      nextMarkers: sourceMarkers,
      affectedSquares,
      capturedPieces,
      stunnedToAdd,
      summaryText: '',
    };
  }

  return {
    ok: true,
    nextBoard,
    nextTurn,
    nextMarkers,
    affectedSquares,
    capturedPieces,
    stunnedToAdd,
    clearIceReason,
    clearCasterStun,
    domainToAdd,
    grantsTimeStopMoves,
    grantsInfiniteVoidTurns,
    summaryText,
  };
}

export function tickMarkersAndInfections(
  board: BoardPlacementMap,
  markers: BoardMarker[],
  endingTurnColor: Color
): {
  nextBoard: BoardPlacementMap;
  nextMarkers: BoardMarker[];
  victims: { square: Square; piece: BoardPiece; reason: 'virus' | 'venom' | 'soul_mark' }[];
  stunnedFromMarkers: StunnedSquare[];
  beaconEnergyBonus: number;
} {
  const nextBoard = cloneBoard(board);
  const victims: { square: Square; piece: BoardPiece; reason: 'virus' | 'venom' | 'soul_mark' }[] = [];
  const stunnedFromMarkers: StunnedSquare[] = [];
  let beaconEnergyBonus = 0;
  const isClassicKing = (p?: BoardPiece) => isRoyalKingPieceOnBoard(nextBoard, p);

  // 1. Tick Vira Spikes / Virus infection & Reaper Soul Mark countdowns on endingTurnColor pieces
  for (const sq of ALL_SQUARES) {
    const p = nextBoard[sq];
    if (!p || p.color !== endingTurnColor || isClassicKing(p)) continue;

    if (p.infectedTurns && p.infectedTurns > 0) {
      const rem = p.infectedTurns - 1;
      if (rem <= 0) {
        delete nextBoard[sq];
        victims.push({ square: sq, piece: p, reason: 'virus' });
        continue;
      } else {
        nextBoard[sq] = { ...p, infectedTurns: rem };
      }
    }

    const cur = nextBoard[sq];
    if (cur && cur.soulMarkTurns && cur.soulMarkTurns > 0) {
      const remSoul = cur.soulMarkTurns - 1;
      if (remSoul <= 0) {
        delete nextBoard[sq];
        victims.push({ square: sq, piece: cur, reason: 'soul_mark' });
        // Increment allied Grim Reaper soulsHarvested and awaken at 3+
        for (const rSq of ALL_SQUARES) {
          const rp = nextBoard[rSq];
          if (rp?.kind === 'anime' && rp.color !== endingTurnColor && rp.characterId === 'grim_reaper') {
            const nextSouls = (rp.soulsHarvested ?? 0) + 1;
            nextBoard[rSq] = {
              ...rp,
              soulsHarvested: nextSouls,
              awakened: rp.awakened || nextSouls >= 3,
            };
            break;
          }
        }
      } else {
        nextBoard[sq] = { ...cur, soulMarkTurns: remSoul };
      }
    }
  }

  // 2. Tick Venom Pools, Acid Shields, Phoenix Flames, Hex Tiles, Silk Traps, Gravity Wells, Soul Beacons, Thunder Totems & Ice Glaciers
  const nextMarkers: BoardMarker[] = [];
  for (const m of markers) {
    if (
      m.type !== 'venom_pool' &&
      m.type !== 'acid_shield' &&
      m.type !== 'phoenix_flame' &&
      m.type !== 'hex_tile' &&
      m.type !== 'silk_trap' &&
      m.type !== 'gravity_well' &&
      m.type !== 'soul_beacon' &&
      m.type !== 'thunder_totem' &&
      m.type !== 'ice_glacier' &&
      m.type !== 'blood_altar' &&
      m.type !== 'time_rift' &&
      m.type !== 'void_snare' &&
      m.type !== 'radiant_sanctum' &&
      m.type !== 'doom_bastion' &&
      m.type !== 'arcane_vortex' &&
      m.type !== 'chaos_prism' &&
      m.type !== 'reality_anchor' &&
      m.type !== 'singularity_core' &&
      m.type !== 'astral_obelisk' &&
      m.type !== 'oblivion_mine' &&
      m.type !== 'chrono_nexus' &&
      m.type !== 'eclipse_bomb' &&
      m.type !== 'supernova_flare' &&
      m.type !== 'prism_mirror' &&
      m.type !== 'starlight_rift' &&
      m.type !== 'soul_aegis' &&
      m.type !== 'imperial_seal' &&
      m.type !== 'chrono_sanctum' &&
      m.type !== 'eternity_brand' &&
      m.type !== 'omega_sanctuary' &&
      m.type !== 'infinity_sigil' &&
      m.type !== 'apex_dome' &&
      m.type !== 'singularity_seal' &&
      m.type !== 'sovereign_bastion' &&
      m.type !== 'eclipse_rune' &&
      m.type !== 'astral_bulwark' &&
      m.type !== 'horizon_rune' &&
      m.type !== 'eternity_bastion'
    ) {
      nextMarkers.push(m);
      continue;
    }
    if (m.type === 'void_snare') {
      if (m.owner !== endingTurnColor) {
        const hitSq =
          nextBoard[m.square] && nextBoard[m.square]!.color === endingTurnColor && !isClassicKing(nextBoard[m.square])
            ? m.square
            : get3x3Zone(m.square).find((zSq) => {
                const foe = nextBoard[zSq];
                return foe && foe.color === endingTurnColor && !isClassicKing(foe);
              });
        if (hitSq) {
          stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'void_snare_lock' });
        }
        const rem = (m.turnsRemaining ?? 3) - 1;
        if (rem > 0) {
          nextMarkers.push({ ...m, turnsRemaining: rem });
        }
      } else {
        nextMarkers.push(m);
      }
      continue;
    }
    if (m.type === 'radiant_sanctum') {
      if (m.owner === endingTurnColor) {
        for (const zSq of get3x3Zone(m.square)) {
          const ally = nextBoard[zSq];
          if (ally && ally.color === endingTurnColor && (ally.infectedTurns || ally.soulMarkTurns || ally.pestilenceMarked)) {
            nextBoard[zSq] = { ...ally, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
          }
        }
        beaconEnergyBonus = Math.min(1, beaconEnergyBonus + 1);
        nextMarkers.push(m);
      } else {
        const burnedSq = get3x3Zone(m.square).find((zSq) => {
          const foe = nextBoard[zSq];
          return foe && foe.color === endingTurnColor && !isClassicKing(foe);
        });
        if (burnedSq) {
          stunnedFromMarkers.push({ square: burnedSq, turnsRemaining: 1, reason: 'sanctum_burn' });
        }
        const rem = (m.turnsRemaining ?? 3) - 1;
        if (rem > 0) {
          nextMarkers.push({ ...m, turnsRemaining: rem });
        }
      }
      continue;
    }
    if (m.type === 'doom_bastion') {
      if (m.owner === endingTurnColor) {
        for (const zSq of get3x3Zone(m.square)) {
          const ally = nextBoard[zSq];
          if (ally && ally.color === endingTurnColor && (ally.infectedTurns || ally.soulMarkTurns || ally.pestilenceMarked)) {
            nextBoard[zSq] = { ...ally, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
          }
        }
        beaconEnergyBonus = Math.min(1, beaconEnergyBonus + 1);
        nextMarkers.push(m);
      } else {
        const hitSq = get3x3Zone(m.square).find((zSq) => {
          const foe = nextBoard[zSq];
          return foe && foe.color === endingTurnColor && !isClassicKing(foe);
        });
        if (hitSq) {
          stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'latverian_shock' });
        }
        const rem = (m.turnsRemaining ?? 3) - 1;
        if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      }
      continue;
    }
    if (m.type === 'arcane_vortex') {
      if (m.owner !== endingTurnColor) {
        const hitSq = get3x3Zone(m.square).find((zSq) => {
          const foe = nextBoard[zSq];
          return foe && foe.color === endingTurnColor && !isClassicKing(foe);
        });
        if (hitSq) {
          stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'vortex_banish' });
        }
        const rem = (m.turnsRemaining ?? 3) - 1;
        if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      } else {
        nextMarkers.push(m);
      }
      continue;
    }
    if (m.type === 'chaos_prism') {
      if (m.owner === endingTurnColor) {
        beaconEnergyBonus = Math.min(1, beaconEnergyBonus + 1);
        nextMarkers.push(m);
      } else {
        const hitSq = get3x3Zone(m.square).find((zSq) => {
          const foe = nextBoard[zSq];
          return foe && foe.color === endingTurnColor && !isClassicKing(foe);
        });
        if (hitSq) {
          stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'prism_fracture' });
        }
        const rem = (m.turnsRemaining ?? 3) - 1;
        if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      }
      continue;
    }
    if (m.type === 'reality_anchor') {
      if (m.owner === endingTurnColor) {
        for (const zSq of get3x3Zone(m.square)) {
          const ally = nextBoard[zSq];
          if (ally && ally.color === endingTurnColor && (ally.infectedTurns || ally.soulMarkTurns || ally.pestilenceMarked)) {
            nextBoard[zSq] = { ...ally, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
          }
        }
        beaconEnergyBonus = Math.min(2, beaconEnergyBonus + 1);
        nextMarkers.push(m);
      } else {
        const hitSq = get3x3Zone(m.square).find((zSq) => {
          const foe = nextBoard[zSq];
          return foe && foe.color === endingTurnColor && !isClassicKing(foe);
        });
        if (hitSq) {
          stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'quantum_lock' });
        }
        const rem = (m.turnsRemaining ?? 3) - 1;
        if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      }
      continue;
    }
    if (m.type === 'singularity_core') {
      const rem = (m.turnsRemaining ?? 3) - 1;
      if (rem <= 0) {
        let destroyed = 0;
        for (const zSq of get3x3Zone(m.square)) {
          if (destroyed >= 2) break;
          const victim = nextBoard[zSq];
          if (victim && victim.color !== m.owner && !isClassicKing(victim)) {
            delete nextBoard[zSq];
            destroyed++;
          }
        }
      } else {
        nextMarkers.push({ ...m, turnsRemaining: rem });
      }
      continue;
    }
    if (m.type === 'supernova_flare') {
      if (m.owner !== endingTurnColor) {
        const hitSq = get3x3Zone(m.square).find((zSq) => {
          const occ = nextBoard[zSq];
          return occ && occ.color === endingTurnColor && !isClassicKing(occ);
        });
        if (hitSq) {
          const victim = nextBoard[hitSq];
          if (victim && victim.kind === 'chess' && victim.type === 'p') {
            delete nextBoard[hitSq];
          } else {
            stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'supernova_burn' });
          }
        }
      }
      const rem = (m.turnsRemaining ?? 2) - 1;
      if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      continue;
    }
    if (m.type === 'prism_mirror') {
      if (m.owner === endingTurnColor) {
        for (const zSq of get3x3Zone(m.square)) {
          const ally = nextBoard[zSq];
          if (ally && ally.color === endingTurnColor && (ally.infectedTurns || ally.soulMarkTurns || ally.pestilenceMarked)) {
            nextBoard[zSq] = { ...ally, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
          }
        }
        beaconEnergyBonus = Math.min(2, beaconEnergyBonus + 1);
      } else {
        const hitSq = get3x3Zone(m.square).find((zSq) => {
          const occ = nextBoard[zSq];
          return occ && occ.color === endingTurnColor && !isClassicKing(occ);
        });
        if (hitSq) {
          stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'vortex_pull' });
        }
      }
      const rem = (m.turnsRemaining ?? 3) - 1;
      if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      continue;
    }
    if (m.type === 'starlight_rift') {
      if (m.owner !== endingTurnColor) {
        const hitSq = get3x3Zone(m.square).find((zSq) => {
          const occ = nextBoard[zSq];
          return occ && occ.color === endingTurnColor && !isClassicKing(occ);
        });
        if (hitSq) {
          const victim = nextBoard[hitSq];
          if (victim && victim.kind === 'chess' && victim.type === 'p') {
            delete nextBoard[hitSq];
          } else {
            stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'starlight_burn' });
          }
        }
      }
      const rem = (m.turnsRemaining ?? 2) - 1;
      if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      continue;
    }
    if (m.type === 'soul_aegis') {
      if (m.owner === endingTurnColor) {
        for (const zSq of get3x3Zone(m.square)) {
          const ally = nextBoard[zSq];
          if (ally && ally.color === endingTurnColor) {
            nextBoard[zSq] = {
              ...ally,
              infectedTurns: undefined,
              soulMarkTurns: undefined,
              pestilenceMarked: false,
              counterShields: ally.kind === 'anime' ? Math.min(3, (ally.counterShields ?? 0) + 1) : ally.counterShields,
            };
          }
        }
        beaconEnergyBonus = Math.min(2, beaconEnergyBonus + 1);
      } else {
        const hitSq = get3x3Zone(m.square).find((zSq) => {
          const occ = nextBoard[zSq];
          return occ && occ.color === endingTurnColor && !isClassicKing(occ);
        });
        if (hitSq) {
          stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'aegis_reflect' });
        }
      }
      const rem = (m.turnsRemaining ?? 3) - 1;
      if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      continue;
    }
    if (m.type === 'imperial_seal') {
      if (m.owner !== endingTurnColor) {
        const hitSq = get3x3Zone(m.square).find((zSq) => {
          const occ = nextBoard[zSq];
          return occ && occ.color === endingTurnColor && !isClassicKing(occ);
        });
        if (hitSq) {
          const victim = nextBoard[hitSq];
          if (victim && victim.kind === 'chess' && victim.type === 'p') {
            delete nextBoard[hitSq];
          } else {
            stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'imperial_lock' });
          }
        }
      }
      const rem = (m.turnsRemaining ?? 3) - 1;
      if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      continue;
    }
    if (m.type === 'chrono_sanctum') {
      if (m.owner === endingTurnColor) {
        for (const zSq of get3x3Zone(m.square)) {
          const ally = nextBoard[zSq];
          if (ally && ally.color === endingTurnColor) {
            nextBoard[zSq] = {
              ...ally,
              infectedTurns: undefined,
              soulMarkTurns: undefined,
              pestilenceMarked: false,
              counterShields: ally.kind === 'anime' ? Math.min(3, (ally.counterShields ?? 0) + 1) : ally.counterShields,
            };
          }
        }
        beaconEnergyBonus = Math.min(2, beaconEnergyBonus + 1);
      } else {
        const hitSq = get3x3Zone(m.square).find((zSq) => {
          const occ = nextBoard[zSq];
          return occ && occ.color === endingTurnColor && !isClassicKing(occ);
        });
        if (hitSq) {
          stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'sanctum_stasis' });
        }
      }
      const rem = (m.turnsRemaining ?? 3) - 1;
      if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      continue;
    }
    if (m.type === 'eternity_brand') {
      if (m.owner !== endingTurnColor) {
        const hitSq =
          nextBoard[m.square] && nextBoard[m.square]!.color === endingTurnColor && !isClassicKing(nextBoard[m.square])
            ? m.square
            : get3x3Zone(m.square).find((zSq) => {
                const occ = nextBoard[zSq];
                return occ && occ.color === endingTurnColor && !isClassicKing(occ);
              });
        if (hitSq) {
          const foe = nextBoard[hitSq];
          if (foe && foe.kind === 'chess' && foe.type === 'p') {
            delete nextBoard[hitSq];
          } else if (foe) {
            stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'eternity_lock' });
          }
        }
      }
      const rem = (m.turnsRemaining ?? 3) - 1;
      if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      continue;
    }
    if (m.type === 'omega_sanctuary') {
      if (m.owner === endingTurnColor) {
        for (const zSq of get3x3Zone(m.square)) {
          const ally = nextBoard[zSq];
          if (ally && ally.color === endingTurnColor) {
            nextBoard[zSq] = {
              ...ally,
              infectedTurns: undefined,
              soulMarkTurns: undefined,
              pestilenceMarked: false,
              counterShields: ally.kind === 'anime' ? Math.min(3, (ally.counterShields ?? 0) + 1) : ally.counterShields,
            };
          }
        }
        beaconEnergyBonus = Math.min(4, beaconEnergyBonus + 2);
      } else {
        const hitSq = get3x3Zone(m.square).find((zSq) => {
          const occ = nextBoard[zSq];
          return occ && occ.color === endingTurnColor && !isClassicKing(occ);
        });
        if (hitSq) {
          stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'sanctuary_freeze' });
        }
      }
      const rem = (m.turnsRemaining ?? 4) - 1;
      if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      continue;
    }
    if (m.type === 'infinity_sigil') {
      if (m.owner !== endingTurnColor) {
        const hitSq = get3x3Zone(m.square).find((zSq) => {
          const foe = nextBoard[zSq];
          return foe && foe.color === endingTurnColor && !isClassicKing(foe);
        });
        if (hitSq) {
          const foe = nextBoard[hitSq];
          if (foe && foe.kind === 'chess' && foe.type === 'p') {
            delete nextBoard[hitSq];
          } else if (foe) {
            stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'infinity_lock' });
          }
        }
      }
      const rem = (m.turnsRemaining ?? 3) - 1;
      if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      continue;
    }
    if (m.type === 'apex_dome') {
      if (m.owner === endingTurnColor) {
        for (const zSq of get3x3Zone(m.square)) {
          const ally = nextBoard[zSq];
          if (ally && ally.color === endingTurnColor) {
            nextBoard[zSq] = {
              ...ally,
              infectedTurns: undefined,
              soulMarkTurns: undefined,
              pestilenceMarked: false,
              counterShields: ally.kind === 'anime' ? Math.min(3, (ally.counterShields ?? 0) + 1) : ally.counterShields,
            };
          }
        }
        beaconEnergyBonus = Math.min(4, beaconEnergyBonus + 2);
      } else {
        const hitSq = get3x3Zone(m.square).find((zSq) => {
          const occ = nextBoard[zSq];
          return occ && occ.color === endingTurnColor && !isClassicKing(occ);
        });
        if (hitSq) {
          stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'dome_stasis' });
        }
      }
      const rem = (m.turnsRemaining ?? 4) - 1;
      if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      continue;
    }
    if (m.type === 'singularity_seal') {
      if (m.owner !== endingTurnColor) {
        const hitSq = get3x3Zone(m.square).find((zSq) => {
          const foe = nextBoard[zSq];
          return foe && foe.color === endingTurnColor && !isClassicKing(foe);
        });
        if (hitSq) {
          const foe = nextBoard[hitSq];
          if (foe && foe.kind === 'chess' && foe.type === 'p') {
            delete nextBoard[hitSq];
          } else if (foe) {
            stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'singularity_bind' });
          }
        }
      }
      const rem = (m.turnsRemaining ?? 3) - 1;
      if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      continue;
    }
    if (m.type === 'sovereign_bastion') {
      if (m.owner === endingTurnColor) {
        for (const zSq of get3x3Zone(m.square)) {
          const ally = nextBoard[zSq];
          if (ally && ally.color === endingTurnColor) {
            nextBoard[zSq] = {
              ...ally,
              infectedTurns: undefined,
              soulMarkTurns: undefined,
              pestilenceMarked: false,
              counterShields: ally.kind === 'anime' ? Math.min(3, (ally.counterShields ?? 0) + 1) : ally.counterShields,
            };
          }
        }
        beaconEnergyBonus = Math.min(4, beaconEnergyBonus + 2);
      } else {
        const hitSq = get3x3Zone(m.square).find((zSq) => {
          const occ = nextBoard[zSq];
          return occ && occ.color === endingTurnColor && !isClassicKing(occ);
        });
        if (hitSq) {
          stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'citadel_freeze' });
        }
      }
      const rem = (m.turnsRemaining ?? 4) - 1;
      if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      continue;
    }
    if (m.type === 'eclipse_rune') {
      if (m.owner !== endingTurnColor) {
        const hitSq = get3x3Zone(m.square).find((zSq) => {
          const foe = nextBoard[zSq];
          return foe && foe.color === endingTurnColor && !isClassicKing(foe);
        });
        if (hitSq) {
          const foe = nextBoard[hitSq];
          if (foe && foe.kind === 'chess' && foe.type === 'p') {
            delete nextBoard[hitSq];
          } else if (foe) {
            stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'eclipse_bind' });
          }
        }
      }
      const rem = (m.turnsRemaining ?? 3) - 1;
      if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      continue;
    }
    if (m.type === 'astral_bulwark') {
      if (m.owner === endingTurnColor) {
        for (const zSq of get3x3Zone(m.square)) {
          const ally = nextBoard[zSq];
          if (ally && ally.color === endingTurnColor) {
            nextBoard[zSq] = {
              ...ally,
              infectedTurns: undefined,
              soulMarkTurns: undefined,
              pestilenceMarked: false,
              counterShields: ally.kind === 'anime' ? Math.min(4, (ally.counterShields ?? 0) + 1) : ally.counterShields,
            };
          }
        }
        beaconEnergyBonus = Math.min(4, beaconEnergyBonus + 2);
      } else {
        const hitSq = get3x3Zone(m.square).find((zSq) => {
          const occ = nextBoard[zSq];
          return occ && occ.color === endingTurnColor && !isClassicKing(occ);
        });
        if (hitSq) {
          stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'bulwark_stasis' });
        }
      }
      const rem = (m.turnsRemaining ?? 4) - 1;
      if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      continue;
    }
    if (m.type === 'horizon_rune') {
      if (m.owner !== endingTurnColor) {
        const hitSq = get3x3Zone(m.square).find((zSq) => {
          const foe = nextBoard[zSq];
          return foe && foe.color === endingTurnColor && !isClassicKing(foe);
        });
        if (hitSq) {
          const foe = nextBoard[hitSq];
          if (foe && foe.kind === 'chess' && foe.type === 'p') {
            delete nextBoard[hitSq];
          } else if (foe) {
            stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'horizon_bind' });
          }
        }
      }
      const rem = (m.turnsRemaining ?? 4) - 1;
      if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      continue;
    }
    if (m.type === 'eternity_bastion') {
      if (m.owner === endingTurnColor) {
        for (const zSq of get3x3Zone(m.square)) {
          const ally = nextBoard[zSq];
          if (ally && ally.color === endingTurnColor) {
            nextBoard[zSq] = {
              ...ally,
              infectedTurns: undefined,
              soulMarkTurns: undefined,
              pestilenceMarked: false,
              counterShields: ally.kind === 'anime' ? Math.min(4, (ally.counterShields ?? 0) + 1) : ally.counterShields,
            };
          }
        }
        beaconEnergyBonus = Math.min(4, beaconEnergyBonus + 2);
      } else {
        const hitSq = get3x3Zone(m.square).find((zSq) => {
          const occ = nextBoard[zSq];
          return occ && occ.color === endingTurnColor && !isClassicKing(occ);
        });
        if (hitSq) {
          stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'bastion_stasis' });
        }
      }
      const rem = (m.turnsRemaining ?? 4) - 1;
      if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      continue;
    }
    if (m.type === 'astral_obelisk') {
      if (m.owner === endingTurnColor) {
        for (const zSq of get3x3Zone(m.square)) {
          const ally = nextBoard[zSq];
          if (ally && ally.color === endingTurnColor && (ally.infectedTurns || ally.soulMarkTurns || ally.pestilenceMarked)) {
            nextBoard[zSq] = { ...ally, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
          }
        }
        beaconEnergyBonus = Math.min(2, beaconEnergyBonus + 1);
        nextMarkers.push(m);
      } else {
        const hitSq = get3x3Zone(m.square).find((zSq) => {
          const foe = nextBoard[zSq];
          return foe && foe.color === endingTurnColor && !isClassicKing(foe);
        });
        if (hitSq) {
          stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'astral_bind' });
        }
        const rem = (m.turnsRemaining ?? 4) - 1;
        if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      }
      continue;
    }
    if (m.type === 'oblivion_mine') {
      const rem = (m.turnsRemaining ?? 3) - 1;
      if (rem <= 0) {
        const { col: mCol, row: mRow } = squareToCoords(m.square);
        const crossSquares: Square[] = [m.square];
        for (const d of ORTHO_DIRS) {
          for (let step = 1; step <= 2; step++) {
            const cSq = coordsToSquare(mCol + d.dc * step, mRow + d.dr * step);
            if (cSq) crossSquares.push(cSq);
          }
        }
        let destroyed = 0;
        for (const cSq of crossSquares) {
          const victim = nextBoard[cSq];
          if (!victim || victim.color === m.owner || isClassicKing(victim)) continue;
          if (destroyed < 2) {
            delete nextBoard[cSq];
            destroyed++;
          } else {
            stunnedFromMarkers.push({ square: cSq, turnsRemaining: 1, reason: 'oblivion_burn' });
          }
        }
      } else {
        nextMarkers.push({ ...m, turnsRemaining: rem });
      }
      continue;
    }
    if (m.type === 'chrono_nexus') {
      if (m.owner === endingTurnColor) {
        for (const zSq of get3x3Zone(m.square)) {
          const ally = nextBoard[zSq];
          if (ally && ally.color === endingTurnColor && (ally.infectedTurns || ally.soulMarkTurns || ally.pestilenceMarked)) {
            nextBoard[zSq] = { ...ally, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
          }
        }
        beaconEnergyBonus = Math.min(2, beaconEnergyBonus + 1);
        const rem = (m.turnsRemaining ?? 4) - 1;
        if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      } else {
        const hitSq = get3x3Zone(m.square).find((zSq) => {
          const occ = nextBoard[zSq];
          return occ && occ.color === endingTurnColor && !isClassicKing(occ);
        });
        if (hitSq) {
          stunnedFromMarkers.push({ square: hitSq, turnsRemaining: 1, reason: 'chrono_lock' });
        }
        const rem = (m.turnsRemaining ?? 4) - 1;
        if (rem > 0) nextMarkers.push({ ...m, turnsRemaining: rem });
      }
      continue;
    }
    if (m.type === 'eclipse_bomb') {
      const rem = (m.turnsRemaining ?? 2) - 1;
      if (rem <= 0) {
        const { col: mCol, row: mRow } = squareToCoords(m.square);
        const xSquares: Square[] = [m.square];
        for (const d of DIAG_DIRS) {
          for (let step = 1; step <= 2; step++) {
            const cSq = coordsToSquare(mCol + d.dc * step, mRow + d.dr * step);
            if (cSq) xSquares.push(cSq);
          }
        }
        let destroyed = 0;
        for (const cSq of xSquares) {
          const victim = nextBoard[cSq];
          if (!victim || victim.color === m.owner || isClassicKing(victim)) continue;
          if (destroyed < 2) {
            delete nextBoard[cSq];
            destroyed++;
          } else {
            stunnedFromMarkers.push({ square: cSq, turnsRemaining: 1, reason: 'eclipse_burn' });
          }
        }
      } else {
        nextMarkers.push({ ...m, turnsRemaining: rem });
      }
      continue;
    }
    if (m.type === 'soul_beacon') {
      if (m.owner === endingTurnColor) {
        for (const zSq of get3x3Zone(m.square)) {
          const ally = nextBoard[zSq];
          if (ally && ally.color === endingTurnColor && (ally.infectedTurns || ally.soulMarkTurns || ally.pestilenceMarked)) {
            nextBoard[zSq] = { ...ally, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
          }
        }
        beaconEnergyBonus = Math.min(1, beaconEnergyBonus + 1);
        const rem = (m.turnsRemaining ?? 3) - 1;
        if (rem > 0) {
          nextMarkers.push({ ...m, turnsRemaining: rem });
        }
      } else {
        nextMarkers.push(m);
      }
      continue;
    }
    if (m.type === 'thunder_totem') {
      if (m.owner === endingTurnColor) {
        for (const zSq of get3x3Zone(m.square)) {
          const ally = nextBoard[zSq];
          if (ally && ally.color === endingTurnColor && (ally.infectedTurns || ally.soulMarkTurns || ally.pestilenceMarked)) {
            nextBoard[zSq] = { ...ally, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
          }
        }
        beaconEnergyBonus = Math.min(1, beaconEnergyBonus + 1);
        nextMarkers.push(m);
      } else {
        const shockedSq = get3x3Zone(m.square).find((zSq) => {
          const foe = nextBoard[zSq];
          return foe && foe.color === endingTurnColor && !isClassicKing(foe);
        });
        if (shockedSq) {
          stunnedFromMarkers.push({ square: shockedSq, turnsRemaining: 1, reason: 'thunder_shock' });
        }
        const rem = (m.turnsRemaining ?? 3) - 1;
        if (rem > 0) {
          nextMarkers.push({ ...m, turnsRemaining: rem });
        }
      }
      continue;
    }
    if (m.type === 'ice_glacier') {
      if (m.owner !== endingTurnColor) {
        const target = nextBoard[m.square];
        if (target && target.color === endingTurnColor && !isClassicKing(target)) {
          stunnedFromMarkers.push({ square: m.square, turnsRemaining: 2, reason: 'red_death_ice' });
        }
        const rem = (m.turnsRemaining ?? 3) - 1;
        if (rem > 0) {
          nextMarkers.push({ ...m, turnsRemaining: rem });
        }
      } else {
        nextMarkers.push(m);
      }
      continue;
    }
    if (m.type === 'blood_altar') {
      if (m.owner === endingTurnColor) {
        for (const zSq of get3x3Zone(m.square)) {
          const ally = nextBoard[zSq];
          if (ally && ally.color === endingTurnColor && (ally.infectedTurns || ally.soulMarkTurns || ally.pestilenceMarked)) {
            nextBoard[zSq] = { ...ally, infectedTurns: undefined, soulMarkTurns: undefined, pestilenceMarked: false };
          }
        }
        beaconEnergyBonus = Math.min(1, beaconEnergyBonus + 1);
        nextMarkers.push(m);
      } else {
        const cursedSq = get3x3Zone(m.square).find((zSq) => {
          const foe = nextBoard[zSq];
          return foe && foe.color === endingTurnColor && !isClassicKing(foe);
        });
        if (cursedSq) {
          stunnedFromMarkers.push({ square: cursedSq, turnsRemaining: 1, reason: 'blood_curse' });
        }
        const rem = (m.turnsRemaining ?? 3) - 1;
        if (rem > 0) {
          nextMarkers.push({ ...m, turnsRemaining: rem });
        }
      }
      continue;
    }
    if (m.type === 'time_rift') {
      if (m.owner !== endingTurnColor) {
        const target = nextBoard[m.square];
        if (target && target.color === endingTurnColor && !isClassicKing(target)) {
          stunnedFromMarkers.push({ square: m.square, turnsRemaining: 2, reason: 'chrono_stasis' });
        }
        const rem = (m.turnsRemaining ?? 3) - 1;
        if (rem > 0) {
          nextMarkers.push({ ...m, turnsRemaining: rem });
        }
      } else {
        nextMarkers.push(m);
      }
      continue;
    }

    if (m.owner !== endingTurnColor) {
      const target = nextBoard[m.square];
      if (
        (m.type === 'venom_pool' || m.type === 'acid_shield' || m.type === 'phoenix_flame') &&
        target &&
        target.color === endingTurnColor &&
        !isClassicKing(target)
      ) {
        delete nextBoard[m.square];
        victims.push({ square: m.square, piece: target, reason: 'venom' });
      } else if (m.type === 'gravity_well' && target && target.color === endingTurnColor && !isClassicKing(target)) {
        stunnedFromMarkers.push({ square: m.square, turnsRemaining: 1, reason: 'gravity_well' });
      }
      const rem = (m.turnsRemaining ?? 3) - 1;
      if (rem > 0) {
        nextMarkers.push({ ...m, turnsRemaining: rem });
      }
    } else {
      nextMarkers.push(m);
    }
  }

  return { nextBoard, nextMarkers, victims, stunnedFromMarkers, beaconEnergyBonus };
}

export function tickDomainsAndStuns(
  board: BoardPlacementMap,
  domains: ActiveDomain[],
  stunned: StunnedSquare[],
  endingTurnColor: Color
): {
  nextBoard: BoardPlacementMap;
  nextDomains: ActiveDomain[];
  nextStunned: StunnedSquare[];
  shrineVictim?: { square: Square; piece: BoardPiece };
} {
  const nextBoard = cloneBoard(board);
  let shrineVictim: { square: Square; piece: BoardPiece } | undefined;

  const nextDomains: ActiveDomain[] = [];
  for (const dom of domains) {
    if (dom.owner !== endingTurnColor) {
      if (dom.type === 'malevolent_shrine' && !shrineVictim) {
        for (const sq of dom.squares) {
          const p = nextBoard[sq];
          if (p && p.color === endingTurnColor && !isRoyalKingPieceOnBoard(nextBoard, p)) {
            delete nextBoard[sq];
            shrineVictim = { square: sq, piece: p };
            break;
          }
        }
      }
      const rem = dom.turnsRemaining - 1;
      if (rem > 0) {
        nextDomains.push({ ...dom, turnsRemaining: rem });
      }
    } else {
      nextDomains.push(dom);
    }
  }

  const nextStunned: StunnedSquare[] = [];
  for (const st of stunned) {
    const p = nextBoard[st.square];
    if (!p) continue;
    if (p.color === endingTurnColor) {
      const rem = st.turnsRemaining - 1;
      if (rem > 0) nextStunned.push({ ...st, turnsRemaining: rem });
    } else {
      nextStunned.push(st);
    }
  }

  return { nextBoard, nextDomains, nextStunned, shrineVictim };
}

// Pure-TS Alpha-Beta fallback bot supporting ALL fairy-chess pieces too
const PIECE_VALUE: Record<PieceSymbol, number> = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 950,
  k: 20000,
};

function evaluateBoardMaterial(board: BoardPlacementMap): number {
  let score = 0;
  for (const sq of ALL_SQUARES) {
    const p = board[sq];
    if (!p) continue;
    const { col, row } = squareToCoords(sq);
    const centerBonus = (3.5 - Math.abs(3.5 - col)) * 4 + (3.5 - Math.abs(3.5 - row)) * 4;
    let base = 0;
    if (p.kind === 'chess') {
      base = PIECE_VALUE[p.type] + (p.type !== 'k' ? centerBonus : 0);
    } else {
      const cid = p.characterId;
      if (isSquareRoyalKing(board, sq)) {
        base = PIECE_VALUE.k;
      } else {
        base =
          cid === 'shade_lord' ||
          cid === 'doctor_doom' ||
          cid === 'roaring_knight' ||
          cid === 'titan' ||
          cid === 'thanos' ||
          cid === 'scarlet_witch' ||
          cid === 'three_headed_knight' ||
          cid === 'grim_reaper' ||
          cid === 'phoenix' ||
          cid === 'necromancer' ||
          cid === 'the_rider' ||
          cid === 'hk_radiance' ||
          cid === 'hk_pure_vessel' ||
          cid === 'darth_vader' ||
          cid === 'gandalf' ||
          cid === 'sonic' ||
          cid === 'doom_slayer' ||
          cid === 'chrono_weaver' ||
          cid === 'solar_colossus' ||
          cid === 'dante' ||
          cid === 'elden_malenia' ||
          cid === 'godzilla' ||
          cid === 'zeus' ||
          cid === 'neo' ||
          cid === 'avatar_aang' ||
          cid === 'dracula' ||
          cid === 'void_architect' ||
          cid === 'elden_radahn' ||
          cid === 'iron_giant' ||
          cid === 'thor_myth' ||
          cid === 'odin_myth' ||
          cid === 'hades_myth' ||
          cid === 'poseidon' ||
          cid === 'ra_myth' ||
          cid === 'eren_yeager' ||
          cid === 'killua' ||
          cid === 'star_paladin' ||
          cid === 'vegeta' ||
          cid === 'sung_jinwoo' ||
          cid === 'frieren' ||
          cid === 'makima' ||
          cid === '2b_nier' ||
          cid === 'bayonetta' ||
          cid === 'cloud_strife' ||
          cid === 'athena_myth' ||
          cid === 'fenrir_myth' ||
          cid === 'amaterasu_myth' ||
          cid === 'chrono_empress' ||
          cid === 'tempest_dragon' ||
          cid === 'rick_prime' ||
          cid === 'ultron' ||
          cid === 'yhwach' ||
          cid === 'aizen_sosuke' ||
          cid === 'broly_dbs' ||
          cid === 'omni_man' ||
          cid === 'bill_cipher' ||
          cid === 'omega_sentinel' ||
          cid === 'hk_pale_king' ||
          cid === 'asura_wrath' ||
          cid === 'hk_grimm_nightmare' ||
          cid === 'escanor_sds' ||
          cid === 'cell_perfect' ||
          cid === 'frieza_black' ||
          cid === 'sasuke_rinnegan' ||
          cid === 'alucard_hellsing' ||
          cid === 'sauron_lotr' ||
          cid === 'optimus_prime' ||
          cid === 'megatron_tf' ||
          cid === 'steve_herobrine' ||
          cid === 'aetherion_cosmic' ||
          cid === 'abyssal_archon' ||
          cid === 'denji_chainsaw' ||
          cid === 'all_might' ||
          cid === 'diavolo_kc' ||
          cid === 'naruto_baryon' ||
          cid === 'zoro_king_hell' ||
          cid === 'meruem_hxh' ||
          cid === 'maliketh_er' ||
          cid === 'joker_p5' ||
          cid === 'invincible_mark' ||
          cid === 'palpatine_sw' ||
          cid === 'prism_seraph' ||
          cid === 'chronos_monarch' ||
          cid === 'eclipse_behemoth' ||
          cid === 'yuta_okkotsu' ||
          cid === 'toji_fushiguro' ||
          cid === 'kaido_op' ||
          cid === 'whitebeard_op' ||
          cid === 'pain_nagato' ||
          cid === 'minato_namikaze' ||
          cid === 'giorno_ger' ||
          cid === 'jotaro_kujo' ||
          cid === 'meliodas_sds' ||
          cid === 'chara_ut' ||
          cid === 'gael_ds3' ||
          cid === 'godfrey_er' ||
          cid === 'artorias_ds' ||
          cid === 'arthas_lich' ||
          cid === 'sylvanas_wow' ||
          cid === 'link_totk' ||
          cid === 'captain_america' ||
          cid === 'hulk_marvel' ||
          cid === 'luke_skywalker' ||
          cid === 'voldemort_hp' ||
          cid === 'void_seraphim' ||
          cid === 'astral_chronomancer' ||
          cid === 'obsidian_dreadlord' ||
          cid === 'rengoku_kyojuro' ||
          cid === 'muzan_kibutsuji' ||
          cid === 'esdeath_akame' ||
          cid === 'kenpachi_bleach' ||
          cid === 'madara_six_paths' ||
          cid === 'gohan_beast' ||
          cid === 'sukuna_heian' ||
          cid === 'hk_soul_tyrant' ||
          cid === 'hk_sly' ||
          cid === 'malenia_goddess' ||
          cid === 'messmer_er' ||
          cid === 'radagon_er' ||
          cid === 'sephiroth_safer' ||
          cid === 'asgore_ut' ||
          cid === 'flowey_omega' ||
          cid === 'bowser_fury' ||
          cid === 'alduin_skyrim' ||
          cid === 'thor_marvel' ||
          cid === 'flash_barry' ||
          cid === 'darkseid_dc' ||
          cid === 'dumbledore_hp' ||
          cid === 'sun_wukong' ||
          cid === 'storm_sovereign' ||
          cid === 'glacier_emperor' ||
          cid === 'crimson_valkyrie' ||
          cid === 'celestial_oracle' ||
          cid === 'nexus_overlord' ||
          cid === 'ichibei_hyosube' ||
          cid === 'yamamoto_genryusai' ||
          cid === 'hashirama_senju' ||
          cid === 'obito_ten_tails' ||
          cid === 'netero_hxh' ||
          cid === 'goku_ui' ||
          cid === 'jiren_dbs' ||
          cid === 'trafalgar_law' ||
          cid === 'blackbeard_op' ||
          cid === 'tatsumaki_opm' ||
          cid === 'shinra_fire_force' ||
          cid === 'hk_oro_mato' ||
          cid === 'sekiro_isshin' ||
          cid === 'ranni_elden' ||
          cid === 'spamton_neo' ||
          cid === 'jevil_deltarune' ||
          cid === 'wesker_re' ||
          cid === 'nemesis_re' ||
          cid === 'undyne_ut' ||
          cid === 'superman_dc' ||
          cid === 'wonder_woman' ||
          cid === 'silver_surfer' ||
          cid === 'ghost_rider' ||
          cid === 'kronos_titan' ||
          cid === 'astral_archmage' ||
          cid === 'crimson_shogun' ||
          cid === 'tempest_seraph' ||
          cid === 'void_harbinger' ||
          cid === 'eternal_architect' ||
          cid === 'ulquiorra_cifer' ||
          cid === 'yoriichi_tsugikuni' ||
          cid === 'kokushibo_kny' ||
          cid === 'kenjaku_jjk' ||
          cid === 'hakari_kinji' ||
          cid === 'mahoraga_jjk' ||
          cid === 'kizaru_op' ||
          cid === 'garp_op' ||
          cid === 'ainz_ooal_gown' ||
          cid === 'simon_gurren' ||
          cid === 'asriel_dreemurr' ||
          cid === 'nameless_king_ds3' ||
          cid === 'midir_ds3' ||
          cid === 'reverse_flash_dc' ||
          cid === 'raiden_shogun_gi' ||
          cid === 'solar_emperor' ||
          cid === 'abyss_sovereign' ||
          cid === 'god_emperor_doom' ||
          cid === 'doom_supreme' ||
          cid === 'galactus_devourer' ||
          cid === 'beyonder_secret' ||
          cid === 'davoth_dark_lord' ||
          cid === 'knull_symbiote' ||
          cid === 'thor_rune_king' ||
          cid === 'luffy_gear5' ||
          cid === 'gojo_shinjuku' ||
          cid === 'radahn_consort' ||
          cid === 'roaring_titan' ||
          cid === 'eternity_marvel' ||
          cid === 'living_tribunal' ||
          cid === 'molecule_man' ||
          cid === 'franklin_richards' ||
          cid === 'scarlet_witch_hom' ||
          cid === 'jean_grey_white_crown' ||
          cid === 'dr_manhattan' ||
          cid === 'anti_monitor' ||
          cid === 'lucifer_morningstar' ||
          cid === 'cosmic_armor_superman' ||
          cid === 'featherine_augustus' ||
          cid === 'anos_voldigoad' ||
          cid === 'anti_spiral' ||
          cid === 'void_emperor_omega' ||
          WAVE15_BOSS_WEIGHT_IDS.has(cid) ||
          WAVE16_BOSS_WEIGHT_SET.has(cid) ||
          WAVE17_BOSS_WEIGHT_SET.has(cid) ||
          WAVE18_BOSS_WEIGHT_SET.has(cid) ||
          WAVE19_BOSS_WEIGHT_SET.has(cid) ||
          WAVE20_BOSS_WEIGHT_SET.has(cid) ||
          WAVE21_BOSS_WEIGHT_SET.has(cid) ||
          WAVE22_BOSS_WEIGHT_SET.has(cid) ||
          WAVE23_BOSS_WEIGHT_SET.has(cid) ||
          WAVE24_BOSS_WEIGHT_SET.has(cid)
            ? 1250 + centerBonus
            : cid === 'void_shade' ||
              cid === 'scp_049_2' ||
              cid === 'hex_pawn' ||
              cid === 'hk_zoteling' ||
              cid === 'kraken_tentacle' ||
              cid === 'void_construct' ||
              cid === 'hive_drone' ||
              cid === 'crystal_totem' ||
              cid === 'omega_drone'
            ? 260 + centerBonus
            : cid === 'hex_knight' ||
              cid === 'hk_mantis_ally' ||
              cid === 'mirror_echo' ||
              cid === 'shadow_soldier' ||
              cid === 'rick_hologram' ||
              cid === 'doombot_sentinel'
            ? 450 + centerBonus
            : cid === 'hex_rook'
            ? 650 + centerBonus
            : 850 + centerBonus;
      }
    }
    score += p.color === 'w' ? base : -base;
  }
  return score;
}

export function findBestFallbackMove(
  board: BoardPlacementMap,
  turn: Color,
  stunnedSquares: StunnedSquare[],
  depth = 2
): BoardMove | null {
  const legal = getLegalMovesForBoard(board, turn, stunnedSquares);
  if (legal.length === 0) return null;

  const isMax = turn === 'w';

  function applySimMove(src: BoardPlacementMap, m: BoardMove): BoardPlacementMap {
    const nb = cloneBoard(src);
    delete nb[m.from];
    if (m.piece.kind === 'chess' && m.piece.type === 'p' && m.promotion) {
      nb[m.to] = { kind: 'chess', color: m.color, type: m.promotion };
    } else {
      nb[m.to] = { ...m.piece };
    }
    return nb;
  }

  function minimax(
    node: BoardPlacementMap,
    nodeTurn: Color,
    d: number,
    alpha: number,
    beta: number,
    maximizing: boolean
  ): number {
    if (d === 0) return evaluateBoardMaterial(node);
    const moves = getLegalMovesForBoard(node, nodeTurn, []);
    if (moves.length === 0) {
      if (isSideKingInCheck(node, nodeTurn)) return maximizing ? -99999 : 99999;
      return 0;
    }
    const ordered = moves.slice(0, 24);
    if (maximizing) {
      let best = -Infinity;
      for (const m of ordered) {
        best = Math.max(best, minimax(applySimMove(node, m), 'b', d - 1, alpha, beta, false));
        alpha = Math.max(alpha, best);
        if (beta <= alpha) break;
      }
      return best;
    } else {
      let best = Infinity;
      for (const m of ordered) {
        best = Math.min(best, minimax(applySimMove(node, m), 'w', d - 1, alpha, beta, true));
        beta = Math.min(beta, best);
        if (beta <= alpha) break;
      }
      return best;
    }
  }

  let chosen = legal[0];
  let bestEval = isMax ? -Infinity : Infinity;
  const ordered = [...legal].sort((a, b) => (b.captured ? 1 : 0) - (a.captured ? 1 : 0));

  for (const m of ordered) {
    const nextB = applySimMove(board, m);
    const val = minimax(
      nextB,
      turn === 'w' ? 'b' : 'w',
      Math.max(0, depth - 1),
      -Infinity,
      Infinity,
      !isMax
    );
    if (isMax ? val > bestEval : val < bestEval) {
      bestEval = val;
      chosen = m;
    }
  }
  return chosen;
}

export interface SavedBoardLayout {
  name: string;
  boardThemeId: BoardThemeId;
  pieces: BoardPlacementMap;
}

export const BOARD_LAYOUT_STORAGE_KEY = 'anime_chess_board_layout_v3';

export function validateBoardLayout(pieces: BoardPlacementMap): { valid: boolean; reason?: string } {
  let wClassicKings = 0;
  let bClassicKings = 0;
  let wSniperKings = 0;
  let bSniperKings = 0;
  for (const [sq, p] of Object.entries(pieces) as [Square, BoardPiece | undefined][]) {
    if (!p) continue;
    if (p.kind === 'chess' && p.type === 'k') {
      if (p.color === 'w') wClassicKings++;
      else bClassicKings++;
    }
    if (p.kind === 'anime' && !CHARACTERS[p.characterId]) {
      return {
        valid: false,
        reason: `Bilinmeyen veya eski karakter kimliği tespit edildi (${p.characterId}).`,
      };
    }
    if (p.kind === 'anime' && isRoyalAnimeKingId(p.characterId)) {
      if (p.color === 'w') wSniperKings++;
      else bSniperKings++;
    }
    if (p.kind === 'chess' && p.type === 'p' && (sq[1] === '1' || sq[1] === '8')) {
      return { valid: false, reason: 'Klasik Piyonlar 1. veya 8. sıraya yerleştirilemez.' };
    }
  }
  if (wClassicKings > 1 || bClassicKings > 1) {
    return {
      valid: false,
      reason: 'Her renkte en fazla 1 Klasik Şah bulunabilir.',
    };
  }
  if ((wClassicKings === 0 && wSniperKings === 0) || (bClassicKings === 0 && bSniperKings === 0)) {
    return {
      valid: false,
      reason: 'Her iki tarafta da en az 1 Şah (Klasik, Nişancı veya Hex Şah) bulunmalıdır.',
    };
  }
  try {
    boardToChess(pieces, 'w');
  } catch {
    return { valid: false, reason: 'Bu tahta dizilimi geçerli bir satranç konumu oluşturmuyor.' };
  }
  return { valid: true };
}

export function loadSavedBoardLayout(): SavedBoardLayout {
  const def = LAYOUT_PRESETS[0];
  const fallback: SavedBoardLayout = {
    name: def.name,
    boardThemeId: def.boardThemeId,
    pieces: cloneBoard(def.pieces),
  };
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const raw = window.localStorage.getItem(BOARD_LAYOUT_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as SavedBoardLayout;
    if (!parsed || typeof parsed !== 'object' || !parsed.pieces || !validateBoardLayout(parsed.pieces).valid) {
      return fallback;
    }
    const safeTheme =
      parsed.boardThemeId && BOARD_THEMES[parsed.boardThemeId]
        ? parsed.boardThemeId
        : def.boardThemeId;
    return {
      name: typeof parsed.name === 'string' && parsed.name.trim() ? parsed.name : def.name,
      boardThemeId: safeTheme,
      pieces: parsed.pieces,
    };
  } catch {
    return fallback;
  }
}

export function saveBoardLayout(layout: SavedBoardLayout): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(BOARD_LAYOUT_STORAGE_KEY, JSON.stringify(layout));
    }
  } catch {
    // Ignore storage quota errors
  }
}

export function generateRandomTeamBoard(options?: {
  themeMode?: 'mixed' | 'hollow_knight' | 'anime' | 'boss_clash';
  includeBlackAnime?: boolean;
  boardThemeId?: BoardThemeId;
}): SavedBoardLayout {
  const mode = options?.themeMode ?? 'mixed';
  const includeBlackAnime = options?.includeBlackAnime ?? false;

  const basePool = CHARACTER_LIST.filter((c) => !c.editorHidden && !isRoyalAnimeKingId(c.id));
  let filteredPool = basePool;
  if (mode === 'hollow_knight') {
    filteredPool = basePool.filter((c) => c.series.toLowerCase().includes('hollow knight'));
  } else if (mode === 'anime') {
    filteredPool = basePool.filter((c) => c.series.toLowerCase().includes('anime'));
  } else if (mode === 'boss_clash') {
    filteredPool = basePool.filter((c) => c.abilities.length >= 3);
  }
  const activePool = filteredPool.length >= 7 ? filteredPool : basePool;

  const shuffled = [...activePool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  const pieces: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
  };
  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const;
  for (const f of files) {
    pieces[`${f}2` as Square] = { kind: 'chess', color: 'w', type: 'p' };
    pieces[`${f}7` as Square] = { kind: 'chess', color: 'b', type: 'p' };
  }

  const backFiles = ['a', 'b', 'c', 'd', 'f', 'g', 'h'] as const;
  backFiles.forEach((f, idx) => {
    const ch = shuffled[idx % shuffled.length];
    pieces[`${f}1` as Square] = {
      kind: 'anime',
      color: 'w',
      characterId: ch.id,
      respawnUsed: false,
    };
  });

  if (includeBlackAnime) {
    backFiles.forEach((f, idx) => {
      const ch = shuffled[(idx + 7) % shuffled.length];
      pieces[`${f}8` as Square] = {
        kind: 'anime',
        color: 'b',
        characterId: ch.id,
        respawnUsed: false,
      };
    });
  } else {
    pieces.a8 = { kind: 'chess', color: 'b', type: 'r' };
    pieces.b8 = { kind: 'chess', color: 'b', type: 'n' };
    pieces.c8 = { kind: 'chess', color: 'b', type: 'b' };
    pieces.d8 = { kind: 'chess', color: 'b', type: 'q' };
    pieces.f8 = { kind: 'chess', color: 'b', type: 'b' };
    pieces.g8 = { kind: 'chess', color: 'b', type: 'n' };
    pieces.h8 = { kind: 'chess', color: 'b', type: 'r' };
  }

  const themeChoices: BoardThemeId[] =
    mode === 'hollow_knight'
      ? ['obsidian', 'cairo']
      : mode === 'anime'
      ? ['shibuya', 'tournament']
      : ['obsidian', 'shibuya', 'tournament', 'cairo'];
  const boardThemeId = options?.boardThemeId ?? themeChoices[Math.floor(Math.random() * themeChoices.length)];
  const modeLabel =
    mode === 'hollow_knight'
      ? 'Hallownest Karması'
      : mode === 'anime'
      ? 'Anime All-Stars'
      : mode === 'boss_clash'
      ? 'Rastgele Boss Kadrosu'
      : 'Rastgele Süper Kadro';

  return {
    name: modeLabel,
    boardThemeId,
    pieces,
  };
}

export function createVfxEvent(
  vfxType: VfxEvent['vfxType'],
  characterId: CharacterId,
  title: string,
  subtitle: string,
  color: string,
  affectedSquares: Square[],
  casterSquare?: Square,
  targetSquare?: Square
): VfxEvent {
  return {
    id: Date.now() + Math.floor(Math.random() * 10000),
    vfxType,
    characterId,
    title,
    subtitle,
    color,
    affectedSquares,
    casterSquare,
    targetSquare,
  };
}

export interface TeamSynergyInfo {
  id: string;
  label: string;
  bonusText: string;
  bonusCe: number;
  count: number;
  color: string;
  nextThreshold?: number;
  nextBonusCe?: number;
}

/**
 * Computes the strongest universe synergy active on a side's board.
 * Fielding 3+ special characters from the same faction grants bonus CE income per turn.
 */
export function getActiveTeamSynergy(board: BoardPlacementMap, color: Color): TeamSynergyInfo | null {
  const counts: Record<string, number> = {
    doom: 0,
    cosmic: 0,
    dc_cosmic: 0,
    anime_gods: 0,
    souls: 0,
    hollow: 0,
    mythology: 0,
    scp_eldritch: 0,
    sci_fi_starwars: 0,
    indie_original: 0,
    warhammer_scifi: 0,
    dark_fantasy: 0,
  };
  for (const sq of ALL_SQUARES) {
    const p = board[sq];
    if (!p || p.color !== color || p.kind !== 'anime') continue;
    const ch = CHARACTERS[p.characterId];
    if (!ch || ch.editorHidden) continue;
    const s = `${ch.series} ${ch.name}`.toLowerCase();
    if (s.includes('doom') || s.includes('latveria')) counts.doom++;
    if (s.includes('kozmik') || s.includes('cosmic') || s.includes('galactus') || s.includes('beyond') || s.includes('toaa') || s.includes('omega sovereign') || s.includes('apex monarch') || s.includes('eternal architect') || s.includes('astral sovereign') || s.includes('imperial singularity') || s.includes('imparatorluk')) counts.cosmic++;
    if (s.includes('dc kozmik') || s.includes('vertigo') || s.includes('dc')) counts.dc_cosmic++;
    if (s.includes('anime tanrı') || s.includes('shinza') || s.includes('umineko') || s.includes('dragon ball') || s.includes('bleach') || s.includes('jujutsu') || s.includes('one piece') || s.includes('naruto') || s.includes('boruto') || s.includes('solo leveling') || s.includes('instant death') || s.includes('magi') || s.includes('jojo') || s.includes('fate') || s.includes('one punch') || s.includes('gintama') || s.includes('chainsaw')) counts.anime_gods++;
    if (s.includes('souls') || s.includes('elden') || s.includes('dark souls') || s.includes('bloodborne') || s.includes('sekiro') || s.includes('smt') || s.includes('persona') || s.includes('dmc') || s.includes('final fantasy') || s.includes('god of war') || s.includes('asura') || s.includes('nintendo')) counts.souls++;
    if (s.includes('hollow')) counts.hollow++;
    if (s.includes('mitoloji') || s.includes('kadim')) counts.mythology++;
    if (s.includes('scp') || s.includes('lovecraft') || s.includes('korku') || s.includes('hellraiser') || s.includes('backrooms') || s.includes('zalgo') || s.includes('analog')) counts.scp_eldritch++;
    if (s.includes('star wars') || s.includes('sci-fi') || s.includes('marvel comics') || s.includes('dc comics')) counts.sci_fi_starwars++;
    if (s.includes('indie') || s.includes('undertale') || s.includes('özgün') || s.includes('touhou') || s.includes('terraria') || s.includes('ultrakill')) counts.indie_original++;
    if (s.includes('warhammer') || s.includes('bilim kurgu') || s.includes('doctor who') || s.includes('halo') || s.includes('transformers') || s.includes('ben 10')) counts.warhammer_scifi++;
    if (s.includes('berserk') || s.includes('karanlık fantezi') || s.includes('bloodborne') || s.includes('sekiro')) counts.dark_fantasy++;
  }
  const defs: { key: keyof typeof counts; label: string; bonusText: string; color: string }[] = [
    { key: 'doom', label: 'Doom İttifakı', bonusText: '+1 CE/tur', color: '#22c55e' },
    { key: 'cosmic', label: 'Kozmik Panteon', bonusText: '+1 CE/tur', color: '#38bdf8' },
    { key: 'dc_cosmic', label: 'DC Çoklu Evren', bonusText: '+1 CE/tur', color: '#eab308' },
    { key: 'anime_gods', label: 'Anime Tanrıları', bonusText: '+1 CE/tur', color: '#e879f9' },
    { key: 'souls', label: 'Souls & Oyun Lordları', bonusText: '+1 CE/tur', color: '#f97316' },
    { key: 'hollow', label: 'Hallownest Ordusu', bonusText: '+1 CE/tur', color: '#94a3b8' },
    { key: 'mythology', label: 'Mitoloji & Kadimler', bonusText: '+1 CE/tur', color: '#14b8a6' },
    { key: 'scp_eldritch', label: 'SCP & Kadim Korku', bonusText: '+1 CE/tur', color: '#ef4444' },
    { key: 'sci_fi_starwars', label: 'Galaksi & Çizgi Roman', bonusText: '+1 CE/tur', color: '#60a5fa' },
    { key: 'indie_original', label: 'Indie, Touhou & Özgün Zirve', bonusText: '+1 CE/tur', color: '#22d3ee' },
    { key: 'warhammer_scifi', label: 'Bilim Kurgu & 40K', bonusText: '+1 CE/tur', color: '#facc15' },
    { key: 'dark_fantasy', label: 'Karanlık Fantezi', bonusText: '+1 CE/tur', color: '#a855f7' },
  ];
  let best: TeamSynergyInfo | null = null;
  for (const d of defs) {
    const cnt = counts[d.key];
    if (cnt >= 3 && (!best || cnt > best.count)) {
      const tiers: [number, number][] = [
        [26, 11],
        [22, 10],
        [20, 9],
        [18, 8],
        [16, 7],
        [14, 6],
        [12, 5],
        [10, 4],
        [8, 3],
        [6, 2],
        [3, 1],
      ];
      let bonusCe = 1;
      let nextThreshold: number | undefined;
      let nextBonusCe: number | undefined;
      for (let i = 0; i < tiers.length; i++) {
        if (cnt >= tiers[i][0]) {
          bonusCe = tiers[i][1];
          if (i > 0) {
            nextThreshold = tiers[i - 1][0];
            nextBonusCe = tiers[i - 1][1];
          }
          break;
        }
      }
      best = {
        id: d.key,
        label: d.label,
        bonusText: `+${bonusCe} CE/tur`,
        bonusCe,
        count: cnt,
        color: d.color,
        nextThreshold,
        nextBonusCe,
      };
    }
  }
  return best;
}
