import React, { useMemo, useState } from 'react';
import type { Square } from 'chess.js';
import { BOARD_THEMES, CHARACTERS, PIECE_LABELS_TR } from '../game/characters';
import {
  FILES,
  RANKS,
  coordsToSquare,
  findRoyalKingSquare,
  get3x3Zone,
  get5x5Zone,
  getRaySquares,
  getSniperAimInfo,
  isSideKingInCheck,
  squareToCoords,
} from '../game/abilitiesEngine';
import type {
  AbilityDefinition,
  ActiveDomain,
  BoardMarker,
  BoardPlacementMap,
  BoardThemeId,
  StunnedSquare,
  VfxEvent,
} from '../game/types';
import { AnimeVfxOverlay } from './AnimeVfxOverlay';
import { CharacterAvatar } from './CharacterAvatar';
import { ClassicChessPiece } from './ClassicChessPiece';

interface ChessBoardProps {
  board: BoardPlacementMap;
  turn: 'w' | 'b';
  boardThemeId: BoardThemeId;
  boardFlipped: boolean;
  selectedSquare: Square | null;
  legalMoveTargets: Set<Square>;
  abilityTargets: Set<Square>;
  activeAbility: AbilityDefinition | null;
  lastMove: { from: Square; to: Square } | null;
  activeDomains: ActiveDomain[];
  stunnedSquares: StunnedSquare[];
  markers: BoardMarker[];
  timeStopActive: boolean;
  shakeLevel: 'none' | 'light' | 'heavy';
  flippedSquares: Set<Square>;
  vfxEvent: VfxEvent | null;
  showThreatRadar?: boolean;
  enemyAttackedSquares?: Set<Square>;
  threatenedWhiteSquares?: Set<Square>;
  onSquareClick: (sq: Square) => void;
}

export function ChessBoard({
  board,
  turn,
  boardThemeId,
  boardFlipped,
  selectedSquare,
  legalMoveTargets,
  abilityTargets,
  activeAbility,
  lastMove,
  activeDomains,
  stunnedSquares,
  markers,
  timeStopActive,
  shakeLevel,
  flippedSquares,
  vfxEvent,
  showThreatRadar = false,
  enemyAttackedSquares,
  threatenedWhiteSquares,
  onSquareClick,
}: ChessBoardProps) {
  const [hoveredSquare, setHoveredSquare] = useState<Square | null>(null);
  const theme = BOARD_THEMES[boardThemeId] || BOARD_THEMES.obsidian;
  const stunnedSet = new Set(stunnedSquares.map((s) => s.square));
  const markerMap = new Map<Square, BoardMarker>();
  for (const m of markers) markerMap.set(m.square, m);

  const hasInfiniteVoid = activeDomains.some((d) => d.type === 'infinite_void');

  const domainMap = new Map<Square, ActiveDomain>();
  for (const dom of activeDomains) {
    if (dom.type === 'infinite_void') continue;
    for (const sq of dom.squares) {
      domainMap.set(sq, dom);
    }
  }

  const previewAffectedSquares = useMemo(() => {
    if (!activeAbility || !selectedSquare || !hoveredSquare || !abilityTargets.has(hoveredSquare)) {
      return new Set<Square>();
    }
    if (activeAbility.targetType === 'zone_3x3') {
      return new Set(get3x3Zone(hoveredSquare));
    }
    if (activeAbility.targetType === 'zone_5x5') {
      return new Set(get5x5Zone(hoveredSquare));
    }
    if (activeAbility.targetType === 'ray_direction') {
      return new Set(getRaySquares(selectedSquare, hoveredSquare, activeAbility.range));
    }
    return new Set<Square>([hoveredSquare]);
  }, [activeAbility, selectedSquare, hoveredSquare, abilityTargets]);

  const inCheckSide = isSideKingInCheck(board, turn) ? turn : null;
  const inCheckKingSq = inCheckSide ? findRoyalKingSquare(board, inCheckSide) : null;

  const sniperLaserOverlay = useMemo(() => {
    if (!selectedSquare) return null;
    const p = board[selectedSquare];
    if (!p || p.kind !== 'anime' || p.characterId !== 'sniper_king') return null;
    const defaultAngle = p.color === 'b' ? 180 : 0;
    const rawAngle = typeof p.sniperAimAngle === 'number' ? p.sniperAimAngle : defaultAngle;
    const info = getSniperAimInfo(board, selectedSquare, rawAngle, p.color);
    const origin = squareToCoords(selectedSquare);
    const ox = origin.col + 0.5;
    const oy = origin.row + 0.5;
    const toSvg = (bx: number, by: number) => ({
      x: (boardFlipped ? 8 - bx : bx) * 100,
      y: (boardFlipped ? 8 - by : by) * 100,
    });
    const start = toSvg(ox, oy);
    const end = toSvg(info.endX, info.endY);
    const lockedCoords = info.lockedTargetSquare ? squareToCoords(info.lockedTargetSquare) : null;
    const lockedSvg = lockedCoords ? toSvg(lockedCoords.col + 0.5, lockedCoords.row + 0.5) : null;
    return {
      start,
      end,
      lockedTargetSquare: info.lockedTargetSquare,
      lockedSvg,
    };
  }, [board, selectedSquare, boardFlipped]);

  const rowIndices = boardFlipped ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];
  const colIndices = boardFlipped ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];

  const shakeClass =
    shakeLevel === 'heavy'
      ? 'animate-board-shake-heavy'
      : shakeLevel === 'light'
      ? 'animate-board-shake-light'
      : '';

  return (
    <div
      className={`relative w-full aspect-square rounded-xl p-1.5 sm:p-2 shadow-2xl border-2 transition-colors ${shakeClass} ${
        timeStopActive ? 'animate-za-warudo' : ''
      }`}
      style={{
        backgroundColor: hasInfiniteVoid ? 'rgba(6, 12, 26, 0.85)' : '#0e111a',
        borderColor: timeStopActive ? '#f59e0b' : hasInfiniteVoid ? '#38bdf8' : theme.borderAccent,
      }}
      data-testid="chess-board"
      onMouseLeave={() => setHoveredSquare(null)}
    >
      <div className="relative w-full h-full grid grid-cols-8 grid-rows-8 rounded-lg overflow-hidden">
        {rowIndices.map((r) =>
          colIndices.map((c) => {
            const sq = coordsToSquare(c, r) as Square;
            const isLight = (r + c) % 2 === 0;
            const piece = board[sq];
            const isSelected = selectedSquare === sq;
            const isLegalMove = legalMoveTargets.has(sq);
            const isAbilityTarget = abilityTargets.has(sq);
            const isPreviewAffected = previewAffectedSquares.has(sq);
            const isLastMove = lastMove?.from === sq || lastMove?.to === sq;
            const domain = domainMap.get(sq);
            const isStunned = stunnedSet.has(sq);
            const marker = markerMap.get(sq);
            const isKingInCheck = inCheckKingSq === sq;
            const isTableFlipped = flippedSquares.has(sq);

            const ariaLabel = !piece
              ? `${sq} Kare`
              : piece.kind === 'chess'
              ? `${sq} ${piece.color === 'w' ? 'Beyaz' : 'Siyah'} ${PIECE_LABELS_TR[piece.type]}`
              : `${sq} ${piece.color === 'w' ? 'Beyaz' : 'Siyah'} Anime Taşı (${
                  CHARACTERS[piece.characterId]?.name ?? piece.characterId
                })`;

            const showRankLabel = c === (boardFlipped ? 7 : 0);
            const showFileLabel = r === (boardFlipped ? 0 : 7);

            return (
              <button
                key={sq}
                type="button"
                onClick={() => onSquareClick(sq)}
                onMouseEnter={() => setHoveredSquare(sq)}
                aria-label={ariaLabel}
                data-square={sq}
                className="relative flex items-center justify-center p-0.5 sm:p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:z-20 select-none"
                style={{
                  backgroundColor: isLight ? theme.lightSquare : theme.darkSquare,
                  opacity: hasInfiniteVoid ? 0.9 : 1,
                }}
              >
                {isLastMove && (
                  <span className="pointer-events-none absolute inset-0 bg-amber-400/20" />
                )}

                {hasInfiniteVoid && (
                  <span className="pointer-events-none absolute inset-0 bg-sky-500/10 border border-sky-400/15" />
                )}

                {domain && (
                  <span className="pointer-events-none absolute inset-0 border bg-rose-600/22 border-rose-500/50" />
                )}

                {activeAbility && isPreviewAffected && (
                  <span
                    className="pointer-events-none absolute inset-0 z-10 opacity-35"
                    style={{ backgroundColor: activeAbility.accentColor }}
                  />
                )}

                {showThreatRadar && enemyAttackedSquares?.has(sq) && (
                  <span className="pointer-events-none absolute inset-0 bg-rose-500/18 border border-rose-400/35 z-[5]" />
                )}

                {showThreatRadar && threatenedWhiteSquares?.has(sq) && (
                  <span
                    className="pointer-events-none absolute inset-0 ring-2 ring-inset ring-rose-500 bg-rose-500/22 z-[11] animate-pulse"
                    title="Tehdit altında!"
                  />
                )}

                {isSelected && (
                  <span className="animate-selected-ring pointer-events-none absolute inset-0 ring-2 ring-inset ring-amber-400 bg-amber-400/25 z-10" />
                )}

                {isKingInCheck && (
                  <span
                    className="animate-check-alarm pointer-events-none absolute inset-0 z-10"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(239,68,68,0.88) 0%, rgba(239,68,68,0.22) 70%, transparent 100%)',
                    }}
                  />
                )}

                {showRankLabel && (
                  <span className="pointer-events-none absolute top-0.5 left-1 text-[9px] sm:text-[10px] font-mono-num font-bold text-white/45 leading-none">
                    {RANKS[r]}
                  </span>
                )}
                {showFileLabel && (
                  <span className="pointer-events-none absolute bottom-0.5 right-1 text-[9px] sm:text-[10px] font-mono-num font-bold text-white/45 leading-none">
                    {FILES[c]}
                  </span>
                )}

                {/* Dark Fountain, Roaring Bomb, Venom Pool & Acid Shield Markers */}
                {marker?.type === 'venom_pool' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-lime-500/25 border border-lime-400/50"
                    title="Zehir Havuzu (Rakip taşları eritir)"
                  />
                )}
                {marker?.type === 'acid_shield' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-emerald-500/22 border border-emerald-300/60"
                    title="Asit Kalkanı"
                  />
                )}
                {marker?.type === 'phoenix_flame' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-orange-500/30 border border-orange-400/70"
                    title={`Anka Alevi (${marker.turnsRemaining ?? 2} tur — düşmanı yakar)`}
                  />
                )}
                {marker?.type === 'hex_tile' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-purple-600/28 border border-purple-400/70"
                    title={`Hex Lanet Karosu (${marker.turnsRemaining ?? 3} tur)`}
                  />
                )}
                {marker?.type === 'silk_trap' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-rose-500/20 border border-rose-300/60"
                    title={`İpek Tuzağı (${marker.turnsRemaining ?? 3} tur — basanı 2 tur bağlar)`}
                  />
                )}
                {marker?.type === 'gravity_well' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-purple-700/25 border border-purple-400/70"
                    title={`Yerçekimi Kuyusu (${marker.turnsRemaining ?? 3} tur — basan rakibi 1 tur sabitler)`}
                  />
                )}
                {marker?.type === 'soul_beacon' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-cyan-500/22 border border-cyan-300/65"
                    title={`Ruh Feneri (${marker.turnsRemaining ?? 3} tur — 3x3 arındırır ve +1 CE verir)`}
                  />
                )}
                {marker?.type === 'thunder_totem' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-amber-400/24 border border-yellow-300/75"
                    title={`Yıldırım Totemi (${marker.turnsRemaining ?? 3} tur — 3x3 düşmanı şoklar, dosta +1 CE verir)`}
                  />
                )}
                {marker?.type === 'ice_glacier' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-sky-400/28 border border-sky-200/75"
                    title={`Buzul Alanı (${marker.turnsRemaining ?? 3} tur — ateşi söndürür ve rakibi 2 tur dondurur)`}
                  />
                )}
                {marker?.type === 'blood_altar' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-rose-600/28 border border-rose-400/75"
                    title={`Kan Sunağı (${marker.turnsRemaining ?? 3} tur — 3x3 düşmanı lanetler, dosta +1 CE verir)`}
                  />
                )}
                {marker?.type === 'time_rift' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-violet-500/28 border border-indigo-300/75"
                    title={`Zaman Yarığı (${marker.turnsRemaining ?? 3} tur — düşmanı 2 tur krono-dondurur)`}
                  />
                )}
                {marker?.type === 'void_snare' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-purple-700/30 border border-fuchsia-400/75"
                    title={`Boşluk Tuzağı (${marker.turnsRemaining ?? 3} tur — basan düşmanı 2 tur mühürler)`}
                  />
                )}
                {marker?.type === 'radiant_sanctum' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-amber-400/25 border border-yellow-300/80"
                    title={`Işık Tapınağı (${marker.turnsRemaining ?? 3} tur — dostu arındırır, +1 CE sağlar, düşmanı mühürler)`}
                  />
                )}
                {marker?.type === 'doom_bastion' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-emerald-600/28 border border-emerald-400/80"
                    title={`Doom Kalesi (${marker.turnsRemaining ?? 3} tur — dostu arındırır, +1 CE sağlar, rakibi şoklar)`}
                  />
                )}
                {marker?.type === 'arcane_vortex' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-violet-700/32 border border-purple-400/80"
                    title={`Büyü Girdabı (${marker.turnsRemaining ?? 3} tur — basan rakibi 2 tur sürgüne kilitler)`}
                  />
                )}
                {marker?.type === 'chaos_prism' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-rose-600/28 border border-amber-300/85"
                    title={`Kaos Prizması (${marker.turnsRemaining ?? 3} tur — +1 CE verir, rakibi 2 tur kırıp kilitler)`}
                  />
                )}
                {marker?.type === 'reality_anchor' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-cyan-500/25 border border-cyan-300/90"
                    title={`Gerçeklik Çapası (${marker.turnsRemaining ?? 3} tur — arındırır ve basan rakibi kuantum kilidine alır)`}
                  />
                )}
                {marker?.type === 'singularity_core' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-purple-700/32 border border-fuchsia-300/90"
                    title={`Tekillik Çekirdeği (${marker.turnsRemaining ?? 3} tur — sonunda 3×3 alanı çökertir!)`}
                  />
                )}
                {marker?.type === 'astral_obelisk' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-amber-400/24 border border-yellow-300/90"
                    title={`Astral Dikilitaş (${marker.turnsRemaining ?? 4} tur — +1 CE, arındırır ve rakibi Astral Bağ ile kilitler)`}
                  />
                )}
                {marker?.type === 'oblivion_mine' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-fuchsia-700/30 border border-rose-400/90"
                    title={`Hiçlik Mayını (${marker.turnsRemaining ?? 3} tur — artı (+) şeklinde 2 kare patlar!)`}
                  />
                )}
                {marker?.type === 'chrono_nexus' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-cyan-500/24 border border-cyan-300/90"
                    title={`Zaman Kesişimi (${marker.turnsRemaining ?? 4} tur — +1 CE, arındırır ve rakibi Zaman Kilidi ile durdurur)`}
                  />
                )}
                {marker?.type === 'eclipse_bomb' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-red-700/30 border border-orange-400/90"
                    title={`Tutulma Bombası (${marker.turnsRemaining ?? 2} tur — X çapraz şeklinde 2 kare patlar!)`}
                  />
                )}
                {marker?.type === 'supernova_flare' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-amber-500/26 border border-yellow-300/95"
                    title={`Süpernova Alevi (${marker.turnsRemaining ?? 2} tur — yaklaşan rakibi yakar ve dondurur!)`}
                  />
                )}
                {marker?.type === 'prism_mirror' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-fuchsia-500/22 border border-sky-300/95"
                    title={`Prizma Aynası (${marker.turnsRemaining ?? 3} tur — dostlara +1 CE & arınma, rakibe yansıtma!)`}
                  />
                )}
                {marker?.type === 'starlight_rift' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-sky-500/24 border border-cyan-300/95"
                    title={`Yıldız Yarığı (${marker.turnsRemaining ?? 2} tur — yaklaşan rakibi yakar ve dondurur!)`}
                  />
                )}
                {marker?.type === 'soul_aegis' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-emerald-500/22 border border-emerald-300/95"
                    title={`Ruh Kalkanı (${marker.turnsRemaining ?? 3} tur — dostlara +1 CE, arınma ve +1 kalkan!)`}
                  />
                )}
                {marker?.type === 'imperial_seal' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-amber-500/24 border border-amber-300/95"
                    title={`İmparatorluk Mührü (${marker.turnsRemaining ?? 3} tur — rakip piyonu siler, diğerlerini kilitler!)`}
                  />
                )}
                {marker?.type === 'chrono_sanctum' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-cyan-500/22 border border-cyan-300/95"
                    title={`Zaman Mabedi (${marker.turnsRemaining ?? 3} tur — dostlara +1 CE, arınma ve kalkan, rakibe staz!)`}
                  />
                )}
                {marker?.type === 'eternity_brand' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-fuchsia-500/25 border border-fuchsia-300/95"
                    title={`Ebediyet Damgası (${marker.turnsRemaining ?? 3} tur — rakip piyonu siler, diğerlerini kilitler!)`}
                  />
                )}
                {marker?.type === 'omega_sanctuary' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-amber-400/22 border border-amber-200/95"
                    title={`Omega Mabedi (${marker.turnsRemaining ?? 4} tur — dostlara +2 CE, arınma ve +1 kalkan, rakibe donma!)`}
                  />
                )}
                {marker?.type === 'infinity_sigil' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-sky-400/24 border border-sky-200/95"
                    title={`Sonsuzluk Mührü (${marker.turnsRemaining ?? 3} tur — rakip piyonu siler, diğerlerini sonsuzluk kilidine alır!)`}
                  />
                )}
                {marker?.type === 'apex_dome' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-cyan-400/24 border border-yellow-200/95"
                    title={`Apex Kalkan Kubbesi (${marker.turnsRemaining ?? 4} tur — dostlara +2 CE, arınma ve +1 kalkan, rakibe staz!)`}
                  />
                )}
                {marker?.type === 'singularity_seal' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-purple-500/26 border border-purple-300/95"
                    title={`Tekillik Mührü (${marker.turnsRemaining ?? 3} tur — rakip piyonu siler, diğerlerini tekillik kilidine alır!)`}
                  />
                )}
                {marker?.type === 'sovereign_bastion' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-teal-400/24 border border-amber-200/95"
                    title={`Egemen Hisar (${marker.turnsRemaining ?? 4} tur — dostlara +2 CE, arınma ve +1 kalkan, rakibe donma!)`}
                  />
                )}
                {marker?.type === 'eclipse_rune' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-rose-500/26 border border-amber-300/95"
                    title={`Tutulma Rünü (${marker.turnsRemaining ?? 3} tur — rakip piyonu siler, diğerlerini tutulma kilidine alır!)`}
                  />
                )}
                {marker?.type === 'astral_bulwark' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-emerald-400/24 border border-sky-200/95"
                    title={`Astral Burç (${marker.turnsRemaining ?? 4} tur — dostlara +2 CE, arınma ve +1 kalkan, rakibe staz!)`}
                  />
                )}
                {marker?.type === 'horizon_rune' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-amber-400/24 border border-sky-300/95"
                    title={`Ufuk Rünü (${marker.turnsRemaining ?? 4} tur — rakip piyonu siler, diğerlerini ufuk kilidine alır!)`}
                  />
                )}
                {marker?.type === 'eternity_bastion' && (
                  <span
                    className="pointer-events-none absolute inset-0 z-0 bg-cyan-400/24 border border-yellow-300/95"
                    title={`Ebedi Hisar (${marker.turnsRemaining ?? 4} tur — dostlara +2 CE, arınma ve +1 kalkan, rakibe staz!)`}
                  />
                )}

                {!piece && marker?.type === 'dark_fountain' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[82%] h-[82%] flex items-center justify-center"
                    title="Karanlık Pınar (4 olunca The Roaring başlar)"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <ellipse cx="32" cy="54" rx="22" ry="6" fill="#09090b" stroke="#38bdf8" strokeWidth="2" />
                      <path
                        d="M22 54 L26 8 L38 8 L42 54 Z"
                        fill="#020617"
                        stroke="#38bdf8"
                        strokeWidth="2.2"
                      />
                      <path d="M29 52 L32 10 L35 52 Z" fill="#e0f2fe" opacity="0.7" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'roaring_bomb' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[70%] h-[70%] flex items-center justify-center"
                    title="Roaring Bomb Tuzağı"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <polygon
                        points="32,4 38,24 58,32 38,40 32,60 26,40 6,32 26,24"
                        fill="#09090b"
                        stroke="#f43f5e"
                        strokeWidth="2.5"
                      />
                      <circle cx="32" cy="32" r="7" fill="#f43f5e" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'phoenix_flame' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[68%] h-[68%] flex items-center justify-center"
                    title="Anka Alev İzi"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <path
                        d="M32 6 C38 18 50 24 48 40 C47 50 40 57 32 57 C22 57 16 49 17 38 C18 28 26 22 25 14 C28 18 31 14 32 6 Z"
                        fill="#f97316"
                        stroke="#fef08a"
                        strokeWidth="2.5"
                      />
                      <path d="M32 24 C36 32 41 37 39 46 C38 51 35 54 32 54 C28 54 25 50 26 44 C26 38 30 34 32 24 Z" fill="#fde047" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'hex_tile' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[70%] h-[70%] flex items-center justify-center"
                    title="Hex Lanet Karosu"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <polygon
                        points="32,6 54,19 54,45 32,58 10,45 10,19"
                        fill="#3b0764"
                        fillOpacity="0.65"
                        stroke="#c084fc"
                        strokeWidth="3"
                      />
                      <polygon
                        points="32,16 45,24 45,40 32,48 19,40 19,24"
                        fill="none"
                        stroke="#facc15"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'silk_trap' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[72%] h-[72%] flex items-center justify-center"
                    title="Hornet İpek Tuzağı"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <line x1="8" y1="8" x2="56" y2="56" stroke="#fda4af" strokeWidth="2.4" />
                      <line x1="56" y1="8" x2="8" y2="56" stroke="#fda4af" strokeWidth="2.4" />
                      <line x1="32" y1="4" x2="32" y2="60" stroke="#fda4af" strokeWidth="2" />
                      <line x1="4" y1="32" x2="60" y2="32" stroke="#fda4af" strokeWidth="2" />
                      <circle cx="32" cy="32" r="16" fill="none" stroke="#f43f5e" strokeWidth="2" />
                      <circle cx="32" cy="32" r="7" fill="none" stroke="#ffe4e6" strokeWidth="1.8" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'gravity_well' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[74%] h-[74%] flex items-center justify-center"
                    title="Yerçekimi Kuyusu"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="32" cy="32" r="24" fill="#1e1b4b" fillOpacity="0.6" stroke="#a855f7" strokeWidth="2.2" strokeDasharray="6 4" />
                      <circle cx="32" cy="32" r="15" fill="none" stroke="#c084fc" strokeWidth="2" />
                      <circle cx="32" cy="32" r="7" fill="#09090b" stroke="#e9d5ff" strokeWidth="2" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'soul_beacon' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[72%] h-[72%] flex items-center justify-center"
                    title="Ruh Feneri"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="32" cy="32" r="22" fill="#083344" fillOpacity="0.55" stroke="#22d3ee" strokeWidth="2" />
                      <polygon points="32,10 42,32 32,54 22,32" fill="#67e8f9" stroke="#ecfeff" strokeWidth="2" />
                      <circle cx="32" cy="32" r="4.5" fill="#ffffff" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'thunder_totem' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[72%] h-[72%] flex items-center justify-center"
                    title="Yıldırım Totemi"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="32" cy="32" r="22" fill="#422006" fillOpacity="0.55" stroke="#fde047" strokeWidth="2.2" />
                      <polygon points="35,8 19,34 31,34 27,56 45,28 33,28" fill="#facc15" stroke="#fef9c3" strokeWidth="1.6" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'ice_glacier' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[72%] h-[72%] flex items-center justify-center"
                    title="Buzul Alanı"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <polygon points="32,8 50,24 44,54 20,54 14,24" fill="#0c4a6e" fillOpacity="0.65" stroke="#7dd3fc" strokeWidth="2.2" />
                      <polygon points="32,14 42,26 32,48 22,26" fill="#bae6fd" stroke="#ffffff" strokeWidth="1.5" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'blood_altar' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[72%] h-[72%] flex items-center justify-center"
                    title="Kan Sunağı"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="32" cy="32" r="22" fill="#4c0519" fillOpacity="0.7" stroke="#fb7185" strokeWidth="2.2" />
                      <polygon points="32,11 44,32 32,53 20,32" fill="#e11d48" stroke="#ffe4e6" strokeWidth="1.8" />
                      <circle cx="32" cy="32" r="5" fill="#fef08a" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'time_rift' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[72%] h-[72%] flex items-center justify-center"
                    title="Zaman Yarığı"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="32" cy="32" r="22" fill="#1e1b4b" fillOpacity="0.7" stroke="#818cf8" strokeWidth="2.2" strokeDasharray="5 3" />
                      <circle cx="32" cy="32" r="13" fill="none" stroke="#c084fc" strokeWidth="2" />
                      <line x1="32" y1="32" x2="32" y2="17" stroke="#fef08a" strokeWidth="2.4" strokeLinecap="round" />
                      <line x1="32" y1="32" x2="43" y2="36" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'void_snare' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[74%] h-[74%] flex items-center justify-center"
                    title="Boşluk Tuzağı"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="32" cy="32" r="22" fill="#2e1065" fillOpacity="0.75" stroke="#e879f9" strokeWidth="2.2" strokeDasharray="4 4" />
                      <polygon points="32,12 46,32 32,52 18,32" fill="#09090b" stroke="#c084fc" strokeWidth="2" />
                      <circle cx="32" cy="32" r="5" fill="#f0abfc" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'radiant_sanctum' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[74%] h-[74%] flex items-center justify-center"
                    title="Işık Tapınağı"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="32" cy="32" r="22" fill="#451a03" fillOpacity="0.6" stroke="#fde047" strokeWidth="2.2" />
                      <polygon points="32,8 39,25 56,32 39,39 32,56 25,39 8,32 25,25" fill="#facc15" stroke="#fef9c3" strokeWidth="1.6" />
                      <circle cx="32" cy="32" r="4.5" fill="#ffffff" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'doom_bastion' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[76%] h-[76%] flex items-center justify-center"
                    title="Doom Kalesi"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <polygon points="32,8 52,19 52,45 32,56 12,45 12,19" fill="#064e3b" fillOpacity="0.78" stroke="#34d399" strokeWidth="2.4" />
                      <polygon points="32,16 44,23 44,41 32,48 20,41 20,23" fill="none" stroke="#facc15" strokeWidth="1.8" />
                      <path d="M32 22 L38 32 L32 42 L26 32 Z" fill="#10b981" stroke="#fef08a" strokeWidth="1.5" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'arcane_vortex' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[76%] h-[76%] flex items-center justify-center"
                    title="Büyü Girdabı"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="32" cy="32" r="22" fill="#2e1065" fillOpacity="0.78" stroke="#c084fc" strokeWidth="2.2" strokeDasharray="6 3" />
                      <circle cx="32" cy="32" r="14" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="4 4" />
                      <circle cx="32" cy="32" r="6" fill="#09090b" stroke="#e879f9" strokeWidth="2" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'chaos_prism' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[76%] h-[76%] flex items-center justify-center"
                    title="Kaos Prizması"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <polygon points="32,6 54,32 32,58 10,32" fill="#4c0519" fillOpacity="0.78" stroke="#facc15" strokeWidth="2.2" />
                      <polygon points="32,14 44,32 32,50 20,32" fill="#e11d48" fillOpacity="0.85" stroke="#fef9c3" strokeWidth="1.6" />
                      <line x1="10" y1="32" x2="54" y2="32" stroke="#fde047" strokeWidth="1.5" strokeOpacity="0.75" />
                      <circle cx="32" cy="32" r="4" fill="#ffffff" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'reality_anchor' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[76%] h-[76%] flex items-center justify-center"
                    title="Gerçeklik Çapası"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="32" cy="32" r="22" fill="#083344" fillOpacity="0.82" stroke="#22d3ee" strokeWidth="2.4" />
                      <circle cx="32" cy="32" r="13" fill="none" stroke="#cffafe" strokeWidth="1.8" strokeDasharray="4 3" />
                      <path d="M32 10 L36 28 L54 32 L36 36 L32 54 L28 36 L10 32 L28 28 Z" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.2" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'singularity_core' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[78%] h-[78%] flex items-center justify-center"
                    title="Tekillik Çekirdeği"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="32" cy="32" r="22" fill="#1e1b4b" fillOpacity="0.88" stroke="#e879f9" strokeWidth="2.4" />
                      <circle cx="32" cy="32" r="11" fill="#09090b" stroke="#f0abfc" strokeWidth="2.6" />
                      <ellipse cx="32" cy="32" rx="24" ry="7" fill="none" stroke="#a855f7" strokeWidth="2.2" transform="rotate(-24 32 32)" />
                      <circle cx="32" cy="32" r="4" fill="#ffffff" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'astral_obelisk' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[76%] h-[76%] flex items-center justify-center"
                    title="Astral Dikilitaş"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <polygon points="32,6 42,20 40,54 24,54 22,20" fill="#1e293b" stroke="#fde047" strokeWidth="2.4" />
                      <polygon points="32,12 36,22 35,48 29,48 28,22" fill="#facc15" fillOpacity="0.72" />
                      <circle cx="32" cy="24" r="4" fill="#ffffff" />
                      <path d="M18 54 L46 54" stroke="#38bdf8" strokeWidth="3" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'oblivion_mine' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[78%] h-[78%] flex items-center justify-center"
                    title="Hiçlik Mayını"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <path d="M28 8 L36 8 L36 28 L56 28 L56 36 L36 36 L36 56 L28 56 L28 36 L8 36 L8 28 L28 28 Z" fill="#4a044e" stroke="#f43f5e" strokeWidth="2.2" />
                      <circle cx="32" cy="32" r="9" fill="#09090b" stroke="#e879f9" strokeWidth="2.2" />
                      <circle cx="32" cy="32" r="3.5" fill="#fb7185" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'chrono_nexus' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[76%] h-[76%] flex items-center justify-center"
                    title="Zaman Kesişimi"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="32" cy="32" r="22" fill="#083344" fillOpacity="0.88" stroke="#22d3ee" strokeWidth="2.6" />
                      <circle cx="32" cy="32" r="14" fill="none" stroke="#fde047" strokeWidth="2" strokeDasharray="5 3" />
                      <path d="M32 16 L32 32 L43 37" fill="none" stroke="#f8fafc" strokeWidth="3" strokeLinecap="round" />
                      <circle cx="32" cy="32" r="3.5" fill="#fde047" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'eclipse_bomb' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[78%] h-[78%] flex items-center justify-center"
                    title="Tutulma Bombası"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <path d="M12 18 L18 12 L32 26 L46 12 L52 18 L38 32 L52 46 L46 52 L32 38 L18 52 L12 46 L26 32 Z" fill="#7f1d1d" stroke="#fb923c" strokeWidth="2.2" />
                      <circle cx="32" cy="32" r="9" fill="#09090b" stroke="#ef4444" strokeWidth="2.4" />
                      <circle cx="32" cy="32" r="3.5" fill="#fef08a" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'supernova_flare' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[78%] h-[78%] flex items-center justify-center"
                    title="Süpernova Alevi"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <polygon points="32,6 38,24 58,24 42,35 48,54 32,42 16,54 22,35 6,24 26,24" fill="#f97316" fillOpacity="0.9" stroke="#fef08a" strokeWidth="2.2" />
                      <circle cx="32" cy="32" r="8" fill="#fef9c3" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'prism_mirror' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[76%] h-[76%] flex items-center justify-center"
                    title="Prizma Aynası"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <polygon points="32,8 54,32 32,56 10,32" fill="#0f172a" fillOpacity="0.86" stroke="#38bdf8" strokeWidth="2.6" />
                      <polygon points="32,16 46,32 32,48 18,32" fill="#ec4899" fillOpacity="0.45" stroke="#fdf4ff" strokeWidth="1.8" />
                      <circle cx="32" cy="32" r="4" fill="#fef08a" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'starlight_rift' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[78%] h-[78%] flex items-center justify-center"
                    title="Yıldız Yarığı"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="32" cy="32" r="22" fill="#082f49" fillOpacity="0.86" stroke="#38bdf8" strokeWidth="2.4" strokeDasharray="6 3" />
                      <path d="M16 32 Q32 10 48 32 Q32 54 16 32 Z" fill="#c084fc" fillOpacity="0.7" stroke="#fde047" strokeWidth="2" />
                      <circle cx="32" cy="32" r="6" fill="#fef9c3" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'soul_aegis' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[76%] h-[76%] flex items-center justify-center"
                    title="Ruh Kalkanı"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <path d="M32 6 L54 16 V34 C54 46 42 54 32 58 C22 54 10 46 10 34 V16 Z" fill="#064e3b" fillOpacity="0.88" stroke="#34d399" strokeWidth="2.6" />
                      <path d="M32 16 L44 22 V32 C44 40 38 45 32 48 C26 45 20 40 20 32 V22 Z" fill="#fde047" fillOpacity="0.35" stroke="#a7f3d0" strokeWidth="1.6" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'imperial_seal' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[78%] h-[78%] flex items-center justify-center"
                    title="İmparatorluk Mührü"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <polygon points="32,4 40,22 60,22 44,34 50,54 32,42 14,54 20,34 4,22 24,22" fill="#78350f" fillOpacity="0.9" stroke="#fbbf24" strokeWidth="2.5" />
                      <circle cx="32" cy="31" r="9" fill="#fef08a" stroke="#f59e0b" strokeWidth="2" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'chrono_sanctum' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[78%] h-[78%] flex items-center justify-center"
                    title="Zaman Mabedi"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="32" cy="32" r="23" fill="#083344" fillOpacity="0.88" stroke="#22d3ee" strokeWidth="2.6" />
                      <circle cx="32" cy="32" r="14" fill="none" stroke="#fde047" strokeWidth="1.8" strokeDasharray="5 3" />
                      <path d="M32 16 V32 L43 38" stroke="#a5f3fc" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'eternity_brand' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[80%] h-[80%] flex items-center justify-center"
                    title="Ebediyet Damgası"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <polygon points="32,4 42,20 60,16 48,32 60,48 42,44 32,60 22,44 4,48 16,32 4,16 22,20" fill="#4a044e" fillOpacity="0.9" stroke="#e879f9" strokeWidth="2.4" />
                      <circle cx="32" cy="32" r="8" fill="#fef08a" stroke="#c084fc" strokeWidth="2" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'omega_sanctuary' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[80%] h-[80%] flex items-center justify-center"
                    title="Omega Mabedi"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="32" cy="32" r="24" fill="#1e293b" fillOpacity="0.9" stroke="#fde047" strokeWidth="2.6" />
                      <path d="M20 46 H26 V41 C20 38 18 30 22 23 C26 16 38 16 42 23 C46 30 44 38 38 41 V46 H44" fill="none" stroke="#fef08a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                      <circle cx="32" cy="30" r="4" fill="#38bdf8" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'infinity_sigil' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[80%] h-[80%] flex items-center justify-center"
                    title="Sonsuzluk Mührü"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="32" cy="32" r="25" fill="#082f49" fillOpacity="0.92" stroke="#38bdf8" strokeWidth="2.4" />
                      <path d="M16 32 C16 23 26 23 32 32 C38 41 48 41 48 32 C48 23 38 23 32 32 C26 41 16 41 16 32 Z" fill="none" stroke="#fef08a" strokeWidth="3.4" strokeLinecap="round" />
                      <circle cx="32" cy="32" r="3.5" fill="#7dd3fc" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'apex_dome' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[80%] h-[80%] flex items-center justify-center"
                    title="Apex Kalkan Kubbesi"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <polygon points="32,6 54,19 54,45 32,58 10,45 10,19" fill="#083344" fillOpacity="0.9" stroke="#22d3ee" strokeWidth="2.5" />
                      <polygon points="32,16 44,23 44,41 32,48 20,41 20,23" fill="none" stroke="#fde047" strokeWidth="2.2" />
                      <circle cx="32" cy="32" r="6" fill="#fef08a" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'singularity_seal' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[80%] h-[80%] flex items-center justify-center"
                    title="Tekillik Mührü"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="32" cy="32" r="25" fill="#1e1b4b" fillOpacity="0.94" stroke="#c084fc" strokeWidth="2.6" />
                      <circle cx="32" cy="32" r="14" fill="#09090b" stroke="#fde047" strokeWidth="2.2" strokeDasharray="5 3" />
                      <circle cx="32" cy="32" r="5" fill="#f43f5e" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'sovereign_bastion' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[80%] h-[80%] flex items-center justify-center"
                    title="Egemen Hisar"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <polygon points="14,16 24,8 32,16 40,8 50,16 48,50 32,58 16,50" fill="#042f2e" fillOpacity="0.92" stroke="#2dd4bf" strokeWidth="2.4" />
                      <polygon points="32,20 40,34 32,46 24,34" fill="#fde047" stroke="#0f766e" strokeWidth="1.8" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'eclipse_rune' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[80%] h-[80%] flex items-center justify-center"
                    title="Tutulma Rünü"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="32" cy="32" r="24" fill="#2a0a16" fillOpacity="0.94" stroke="#fb7185" strokeWidth="2.8" />
                      <circle cx="36" cy="32" r="14" fill="#09090b" stroke="#fde047" strokeWidth="2" />
                      <polygon points="32,10 36,20 32,18 28,20" fill="#fde047" />
                      <polygon points="32,54 36,44 32,46 28,44" fill="#fde047" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'astral_bulwark' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[80%] h-[80%] flex items-center justify-center"
                    title="Astral Burç"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <polygon points="32,6 54,18 54,44 32,58 10,44 10,18" fill="#052e16" fillOpacity="0.92" stroke="#4ade80" strokeWidth="2.6" />
                      <circle cx="32" cy="32" r="12" fill="#0ea5e9" fillOpacity="0.4" stroke="#38bdf8" strokeWidth="2.2" />
                      <circle cx="32" cy="32" r="4" fill="#fde047" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'horizon_rune' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[80%] h-[80%] flex items-center justify-center"
                    title="Ufuk Rünü (1040+)"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <circle cx="32" cy="32" r="24" fill="#172554" fillOpacity="0.94" stroke="#fde047" strokeWidth="2.8" />
                      <polygon points="32,12 38,26 52,32 38,38 32,52 26,38 12,32 26,26" fill="#38bdf8" stroke="#fde047" strokeWidth="1.6" />
                    </svg>
                  </div>
                )}

                {!piece && marker?.type === 'eternity_bastion' && (
                  <div
                    className="animate-marker-pulse pointer-events-none relative z-10 w-[80%] h-[80%] flex items-center justify-center"
                    title="Ebedi Hisar (1040+)"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
                      <polygon points="32,6 54,18 54,44 32,58 10,44 10,18" fill="#083344" fillOpacity="0.92" stroke="#22d3ee" strokeWidth="2.6" />
                      <rect x="22" y="22" width="20" height="20" fill="#fde047" fillOpacity="0.32" stroke="#fde047" strokeWidth="2" />
                      <circle cx="32" cy="32" r="4.5" fill="#fde047" />
                    </svg>
                  </div>
                )}

                {/* Piece Rendering: Classic Chess SVG OR Standalone Anime / Boss Model */}
                {piece && (
                  <div
                    key={lastMove?.to === sq ? `arr-${sq}` : sq}
                    className={`relative z-10 w-[86%] h-[86%] flex items-center justify-center transition-transform duration-150 ${
                      isTableFlipped
                        ? 'animate-table-flip-heave'
                        : lastMove?.to === sq
                        ? 'animate-piece-arrive'
                        : ''
                    }`}
                  >
                    {piece.kind === 'chess' ? (
                      <ClassicChessPiece
                        type={piece.type}
                        color={piece.color}
                        isStunned={isStunned}
                        mossy={Boolean(piece.mossy)}
                        viraControlled={Boolean(piece.viraControlled)}
                        infectedTurns={piece.infectedTurns}
                        soulMarkTurns={piece.soulMarkTurns}
                        pestilenceMarked={Boolean(piece.pestilenceMarked)}
                      />
                    ) : (
                      <CharacterAvatar
                        characterId={piece.characterId}
                        color={piece.color}
                        size="md"
                        isStunned={isStunned}
                        isSelected={isSelected}
                        awakened={piece.awakened}
                        viraControlled={Boolean(piece.viraControlled)}
                        infectedTurns={piece.infectedTurns}
                        soulMarkTurns={piece.soulMarkTurns}
                        counterShields={piece.counterShields}
                        minionMoves={piece.minionMoves}
                        headsRemaining={piece.headsRemaining}
                        ammoRemaining={piece.ammoRemaining}
                        sniperAimAngle={
                          piece.characterId === 'sniper_king'
                            ? ((typeof piece.sniperAimAngle === 'number'
                                ? piece.sniperAimAngle
                                : piece.color === 'b'
                                ? 180
                                : 0) +
                                (boardFlipped ? 180 : 0)) %
                              360
                            : undefined
                        }
                        soulsHarvested={piece.soulsHarvested}
                        pestilenceMarked={Boolean(piece.pestilenceMarked)}
                      />
                    )}

                    {/* Segmented HP Bar when damaged by Red Death */}
                    {piece.hp !== undefined && piece.maxHp !== undefined && piece.maxHp < 50 && (
                      <div
                        className="pointer-events-none absolute -bottom-0.5 left-0.5 right-0.5 h-1.5 flex gap-0.5 rounded-sm bg-black/85 p-[1px]"
                        data-testid={`hp-bar-${sq}`}
                      >
                        {Array.from({ length: piece.maxHp }).map((_, idx) => (
                          <span
                            key={idx}
                            className={`flex-1 rounded-[1px] ${
                              idx < (piece.hp ?? 0) ? 'bg-emerald-400' : 'bg-rose-950/90'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Normal Chess / Fairy Legal Move Indicator */}
                {!activeAbility && isLegalMove && (
                  <span
                    className={`pointer-events-none absolute z-20 ${
                      piece
                        ? 'inset-1 rounded-full border-[3px] border-emerald-400/85'
                        : 'w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-emerald-400/85 shadow-sm'
                    }`}
                  />
                )}

                {/* Ability Targeting Reticle */}
                {activeAbility && isAbilityTarget && (
                  <span
                    className="animate-ability-target pointer-events-none absolute inset-0.5 z-20 rounded-md border-2 flex items-center justify-center bg-black/15"
                    style={{ borderColor: activeAbility.accentColor }}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: activeAbility.accentColor }}
                    />
                  </span>
                )}
              </button>
            );
          })
        )}

        {sniperLaserOverlay && (
          <svg
            viewBox="0 0 800 800"
            className="pointer-events-none absolute inset-0 w-full h-full z-20"
            data-testid="sniper-laser-overlay"
            aria-hidden="true"
          >
            <line
              x1={sniperLaserOverlay.start.x}
              y1={sniperLaserOverlay.start.y}
              x2={sniperLaserOverlay.end.x}
              y2={sniperLaserOverlay.end.y}
              stroke="#ef4444"
              strokeWidth="12"
              strokeLinecap="round"
              opacity="0.22"
            />
            <line
              x1={sniperLaserOverlay.start.x}
              y1={sniperLaserOverlay.start.y}
              x2={sniperLaserOverlay.end.x}
              y2={sniperLaserOverlay.end.y}
              stroke={sniperLaserOverlay.lockedTargetSquare ? '#fbbf24' : '#f43f5e'}
              strokeWidth="4"
              strokeDasharray="12 8"
              strokeLinecap="round"
              opacity="0.92"
            />
            {sniperLaserOverlay.lockedSvg && (
              <g transform={`translate(${sniperLaserOverlay.lockedSvg.x}, ${sniperLaserOverlay.lockedSvg.y})`}>
                <circle r="40" fill="rgba(239, 68, 68, 0.14)" stroke="#ef4444" strokeWidth="4" />
                <circle r="22" fill="none" stroke="#fbbf24" strokeWidth="3" />
                <line x1="-46" y1="0" x2="-16" y2="0" stroke="#ef4444" strokeWidth="4" />
                <line x1="16" y1="0" x2="46" y2="0" stroke="#ef4444" strokeWidth="4" />
                <line x1="0" y1="-46" x2="0" y2="-16" stroke="#ef4444" strokeWidth="4" />
                <line x1="0" y1="16" x2="0" y2="46" stroke="#ef4444" strokeWidth="4" />
              </g>
            )}
          </svg>
        )}

        <AnimeVfxOverlay activeEvent={vfxEvent} boardFlipped={boardFlipped} />
      </div>
    </div>
  );
}
