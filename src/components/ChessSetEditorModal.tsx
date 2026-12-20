import React, { useEffect, useState } from 'react';
import type { Color, PieceSymbol, Square } from 'chess.js';
import { Check, Dices, Eraser, RotateCcw, Search, Trash2, X } from 'lucide-react';
import {
  BOARD_THEMES,
  CHARACTERS,
  CHARACTER_LIST,
  LAYOUT_PRESETS,
  PIECE_LABELS_TR,
} from '../game/characters';
import {
  ALL_SQUARES,
  SURVIVAL_CHARACTER_IDS,
  cloneBoard,
  coordsToSquare,
  generateRandomTeamBoard,
  validateBoardLayout,
} from '../game/abilitiesEngine';
import { WAVE15_CHARACTER_IDS } from '../game/wave15Data';
import { WAVE16_CHARACTER_IDS } from '../game/wave16Data';
import { WAVE17_CHARACTER_IDS } from '../game/wave17Data';
import { WAVE18_CHARACTER_IDS } from '../game/wave18Data';
import { WAVE19_CHARACTER_IDS } from '../game/wave19Data';
import { WAVE20_CHARACTER_IDS } from '../game/wave20Data';
import { WAVE21_CHARACTER_IDS } from '../game/wave21Data';
import { WAVE22_CHARACTER_IDS } from '../game/wave22Data';
import { WAVE23_CHARACTER_IDS } from '../game/wave23Data';
import { WAVE24_CHARACTER_IDS } from '../game/wave24Data';
const WAVE16_CHARACTER_ID_SET = new Set<string>(WAVE16_CHARACTER_IDS);
const WAVE17_CHARACTER_ID_SET = new Set<string>(WAVE17_CHARACTER_IDS);
const WAVE18_CHARACTER_ID_SET = new Set<string>(WAVE18_CHARACTER_IDS);
const WAVE19_CHARACTER_ID_SET = new Set<string>(WAVE19_CHARACTER_IDS);
const WAVE20_CHARACTER_ID_SET = new Set<string>(WAVE20_CHARACTER_IDS);
const WAVE21_CHARACTER_ID_SET = new Set<string>(WAVE21_CHARACTER_IDS);
const WAVE22_CHARACTER_ID_SET = new Set<string>(WAVE22_CHARACTER_IDS);
const WAVE23_CHARACTER_ID_SET = new Set<string>(WAVE23_CHARACTER_IDS);
const WAVE24_CHARACTER_ID_SET = new Set<string>(WAVE24_CHARACTER_IDS);
import type { BoardPlacementMap, BoardPiece, BoardThemeId, CharacterId } from '../game/types';
import { CharacterAvatar } from './CharacterAvatar';
import { ClassicChessPiece } from './ClassicChessPiece';

type BrushTool =
  | { mode: 'erase' }
  | { mode: 'chess'; color: Color; type: PieceSymbol }
  | { mode: 'anime'; color: Color; characterId: CharacterId };

interface ChessSetEditorModalProps {
  isOpen: boolean;
  initialLayout: {
    name: string;
    boardThemeId: BoardThemeId;
    pieces: BoardPlacementMap;
  };
  onSave: (nextLayout: {
    name: string;
    boardThemeId: BoardThemeId;
    pieces: BoardPlacementMap;
  }) => void;
  onClose: () => void;
}

const CLASSIC_TYPES: PieceSymbol[] = ['k', 'q', 'r', 'b', 'n', 'p'];

export function ChessSetEditorModal({
  isOpen,
  initialLayout,
  onSave,
  onClose,
}: ChessSetEditorModalProps) {
  const [draftPieces, setDraftPieces] = useState<BoardPlacementMap>(() => cloneBoard(initialLayout.pieces));
  const [draftName, setDraftName] = useState<string>(initialLayout.name);
  const [draftThemeId, setDraftThemeId] = useState<BoardThemeId>(initialLayout.boardThemeId);
  const [activeTab, setActiveTab] = useState<'w' | 'b' | 'presets'>('w');
  const [categoryFilter, setCategoryFilter] = useState<
    'all' | 'wave24_1040' | 'milestone_1000' | 'wave23_980' | 'ascendant_tier' | 'wave22_920' | 'singularity_tier' | 'wave21_860' | 'infinity_tier' | 'wave20_800' | 'omega_legends' | 'wave19_740' | 'myth_gods_apex' | 'wave18_680' | 'analog_cosmic' | 'wave17_620' | 'warhammer_scifi' | 'wave16_560' | 'scp_korku' | 'wave15_500' | 'mitoloji' | 'doom' | 'dc_cosmic' | 'gods_tier' | 'hollow_knight' | 'movie' | 'game' | 'myth_horror' | 'original' | 'anime_marvel' | 'beast' | 'survival'
  >('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(120);
  const [brush, setBrush] = useState<BrushTool>({
    mode: 'anime',
    color: 'w',
    characterId: 'hk_knight',
  });

  useEffect(() => {
    if (isOpen) {
      setDraftPieces(cloneBoard(initialLayout.pieces));
      setDraftName(initialLayout.name);
      setDraftThemeId(initialLayout.boardThemeId);
    }
  }, [isOpen, initialLayout]);

  if (!isOpen) return null;

  const theme = BOARD_THEMES[draftThemeId] || BOARD_THEMES.obsidian;
  const validation = validateBoardLayout(draftPieces);

  const handleSquarePaint = (sq: Square) => {
    setDraftPieces((prev) => {
      const next = cloneBoard(prev);
      if (brush.mode === 'erase') {
        delete next[sq];
        return next;
      }

      const existing = next[sq];
      if (brush.mode === 'chess') {
        // Clicking same piece toggles it off for quick editing
        if (
          existing?.kind === 'chess' &&
          existing.color === brush.color &&
          existing.type === brush.type
        ) {
          delete next[sq];
          return next;
        }
        // If placing a King, move existing King of that color so there's always at most 1
        if (brush.type === 'k') {
          for (const kSq of ALL_SQUARES) {
            const p = next[kSq];
            if (p?.kind === 'chess' && p.type === 'k' && p.color === brush.color) {
              delete next[kSq];
            }
          }
        }
        next[sq] = { kind: 'chess', color: brush.color, type: brush.type };
        return next;
      }

      if (brush.mode === 'anime') {
        if (
          existing?.kind === 'anime' &&
          existing.color === brush.color &&
          existing.characterId === brush.characterId
        ) {
          delete next[sq];
          return next;
        }
        next[sq] = {
          kind: 'anime',
          color: brush.color,
          characterId: brush.characterId,
          ...(brush.characterId === 'three_headed_knight' ? { headsRemaining: 3 } : {}),
          ...(brush.characterId === 'sniper_king'
            ? { ammoRemaining: 6, sniperAimAngle: brush.color === 'b' ? 180 : 0 }
            : {}),
          ...(brush.characterId === 'necromancer' ? { devouredPatterns: [], necroGraveyard: [] } : {}),
          ...(brush.characterId === 'the_rider' ? { abilityUses: {} } : {}),
          ...(brush.characterId === 'hex_king' ? { hexSpawnCount: 0 } : {}),
        };
        return next;
      }
      return next;
    });
    setDraftName('Özel Oyun Düzenim');
  };

  const applyPreset = (presetId: string) => {
    const found = LAYOUT_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setDraftPieces(cloneBoard(found.pieces));
    setDraftThemeId(found.boardThemeId);
    setDraftName(found.name);
  };

  const clearBoardExceptKings = () => {
    setDraftPieces({
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
    });
    setDraftName('Boş Arena (Özel)');
  };

  const applyRandomSuperSquad = (themeMode: 'mixed' | 'boss_clash' = 'mixed') => {
    const generated = generateRandomTeamBoard({ themeMode, includeBlackAnime: false });
    setDraftPieces(generated.pieces);
    setDraftThemeId(generated.boardThemeId);
    setDraftName(generated.name);
  };

  const handleTabSwitch = (tab: 'w' | 'b' | 'presets') => {
    setActiveTab(tab);
    if (tab === 'w' || tab === 'b') {
      if (brush.mode === 'chess') setBrush({ ...brush, color: tab });
      if (brush.mode === 'anime') setBrush({ ...brush, color: tab });
    }
  };

  const handleSave = () => {
    if (!validation.valid) return;
    onSave({
      name: draftName.trim() || 'Özel Oyun Düzeni',
      boardThemeId: draftThemeId,
      pieces: draftPieces,
    });
    onClose();
  };

  const sideColor: Color = activeTab === 'b' ? 'b' : 'w';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-2.5 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="board-editor-title"
    >
      <div className="w-full max-w-5xl max-h-[94dvh] flex flex-col rounded-2xl border border-white/15 bg-[#111521] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 sm:px-6 py-3 bg-[#151a29]">
          <div className="min-w-0">
            <h2 id="board-editor-title" className="font-display text-2xl font-bold tracking-wide text-white truncate">
              Oyun Düzeni & Taş Editörü
            </h2>
            <p className="text-xs text-slate-400 truncate">
              Paletten klasik satranç taşı veya özel taş seç (Nişancı Şah ve Hex Şah normal Şahın yerine de konabilir).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Editörü Kapat"
            className="w-10 h-10 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: Interactive 8x8 Board Layout Canvas */}
          <div className="lg:col-span-6 flex flex-col items-center gap-2.5">
            <div className="w-full max-w-[420px] flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-300">
                Aktif Fırça:{' '}
                <strong className="text-amber-300">
                  {brush.mode === 'erase'
                    ? 'Silgi (Kare Temizle)'
                    : brush.mode === 'chess'
                    ? `${brush.color === 'w' ? 'Beyaz' : 'Siyah'} ${PIECE_LABELS_TR[brush.type]}`
                    : `${brush.color === 'w' ? 'Beyaz' : 'Siyah'} ${CHARACTERS[brush.characterId]?.name ?? brush.characterId}`}
                </strong>
              </span>
              <button
                type="button"
                onClick={() => setBrush({ mode: 'erase' })}
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                  brush.mode === 'erase'
                    ? 'border-rose-400 bg-rose-500/20 text-rose-200'
                    : 'border-white/15 bg-white/5 text-slate-300 hover:text-white'
                }`}
              >
                <Eraser className="w-3.5 h-3.5" />
                <span>Silgi</span>
              </button>
            </div>

            <div
              className="w-full max-w-[420px] aspect-square rounded-xl p-1.5 border-2 grid grid-cols-8 grid-rows-8 shadow-xl"
              style={{ borderColor: theme.borderAccent, backgroundColor: '#0e111a' }}
              data-testid="editor-board"
            >
              {Array.from({ length: 8 }, (_, r) =>
                Array.from({ length: 8 }, (_, c) => {
                  const sq = coordsToSquare(c, r) as Square;
                  const isLight = (r + c) % 2 === 0;
                  const piece: BoardPiece | undefined = draftPieces[sq];
                  return (
                    <button
                      key={sq}
                      type="button"
                      onClick={() => handleSquarePaint(sq)}
                      aria-label={`Düzenleme karesi ${sq}`}
                      className="relative flex items-center justify-center p-0.5 hover:ring-2 hover:ring-inset hover:ring-amber-400 focus:outline-none"
                      style={{
                        backgroundColor: isLight ? theme.lightSquare : theme.darkSquare,
                      }}
                    >
                      {piece?.kind === 'chess' && (
                        <ClassicChessPiece type={piece.type} color={piece.color} />
                      )}
                      {piece?.kind === 'anime' && (
                        <div className="w-[84%] h-[84%]">
                          <CharacterAvatar characterId={piece.characterId} color={piece.color} size="md" />
                        </div>
                      )}
                    </button>
                  );
                })
              )}
            </div>

            {!validation.valid && (
              <div className="w-full max-w-[420px] rounded-lg border border-rose-500/50 bg-rose-500/15 px-3 py-2 text-xs text-rose-200">
                {validation.reason}
              </div>
            )}

            {brush.mode === 'anime' && (
              <div
                className="w-full max-w-[420px] rounded-xl border border-white/10 bg-[#151a28] p-3 space-y-2"
                data-testid="editor-brush-preview"
              >
                {(() => {
                  const char = CHARACTERS[brush.characterId];
                  if (!char) return null;
                  return (
                    <>
                      <div className="flex items-center gap-2.5">
                        <CharacterAvatar characterId={char.id} color={brush.color} size="sm" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-white truncate">{char.name}</span>
                            {SURVIVAL_CHARACTER_IDS.has(char.id) && (
                              <span className="rounded bg-emerald-500/20 border border-emerald-400/50 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300 shrink-0">
                                1× Diriliş
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-400 truncate">
                            {char.series} · {char.title}
                          </div>
                          <div className="text-[10px] font-semibold text-amber-300 truncate">
                            {char.moveProfileLabel}
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 gap-1.5 pt-1 border-t border-white/10">
                        {char.abilities.map((ab) => (
                          <div
                            key={ab.id}
                            className="rounded-lg bg-[#10141f] border border-white/5 px-2.5 py-1.5 flex items-start justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <div className="text-[11px] font-bold text-slate-100 truncate">{ab.name}</div>
                              <div className="text-[10px] text-slate-400 leading-snug line-clamp-2">
                                {ab.description}
                              </div>
                            </div>
                            <span
                              className="font-mono-num text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 whitespace-nowrap"
                              style={{ backgroundColor: `${ab.accentColor}22`, color: ab.accentColor }}
                            >
                              {ab.cost} CE
                            </span>
                          </div>
                        ))}
                      </div>
                    </>
                  );
                })()}
              </div>
            )}
          </div>

          {/* Right: Piece Palette & Presets */}
          <div className="lg:col-span-6 space-y-4">
            {/* Tabs */}
            <div className="flex items-center gap-1.5 border-b border-white/10 pb-2.5 overflow-x-auto">
              <button
                type="button"
                onClick={() => handleTabSwitch('w')}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                  activeTab === 'w' ? 'bg-slate-100 text-slate-900' : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                Beyaz Taşlar (Sen)
              </button>
              <button
                type="button"
                onClick={() => handleTabSwitch('b')}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                  activeTab === 'b' ? 'bg-rose-500 text-white' : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                Siyah Taşlar (Bot)
              </button>
              <button
                type="button"
                onClick={() => handleTabSwitch('presets')}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                  activeTab === 'presets' ? 'bg-amber-500 text-slate-950' : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                Hazır Düzenler & Tema
              </button>
            </div>

            {activeTab === 'presets' ? (
              <div className="space-y-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Hazır Oyun Düzenleri
                    </h3>
                    <button
                      type="button"
                      onClick={clearBoardExceptKings}
                      className="inline-flex items-center gap-1 text-xs text-rose-300 hover:text-rose-200"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Tahtayı Boşalt</span>
                    </button>
                  </div>
                  <div className="space-y-2">
                    {LAYOUT_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => applyPreset(preset.id)}
                        className="w-full text-left rounded-xl border border-white/10 bg-[#171d2e] hover:border-amber-400/60 p-3 transition-colors"
                      >
                        <div className="text-sm font-bold text-white">{preset.name}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{preset.description}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Tahta Teması
                  </h3>
                  <div className="grid grid-cols-2 gap-2.5">
                    {(Object.keys(BOARD_THEMES) as BoardThemeId[]).map((key) => {
                      const t = BOARD_THEMES[key];
                      const active = draftThemeId === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setDraftThemeId(key)}
                          className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition-colors ${
                            active
                              ? 'border-sky-400 bg-sky-500/15'
                              : 'border-white/10 bg-[#171d2e] hover:border-white/25'
                          }`}
                        >
                          <div className="grid grid-cols-2 w-8 h-8 rounded overflow-hidden border border-white/20 shrink-0">
                            <div style={{ backgroundColor: t.lightSquare }} />
                            <div style={{ backgroundColor: t.darkSquare }} />
                            <div style={{ backgroundColor: t.darkSquare }} />
                            <div style={{ backgroundColor: t.lightSquare }} />
                          </div>
                          <span className="text-xs font-semibold text-white">{t.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Normal Classic Chess Pieces */}
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Klasik Satranç Taşları
                  </h3>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {CLASSIC_TYPES.map((role) => {
                      const isPicked =
                        brush.mode === 'chess' &&
                        brush.color === sideColor &&
                        brush.type === role;
                      return (
                        <button
                          key={role}
                          type="button"
                          onClick={() => setBrush({ mode: 'chess', color: sideColor, type: role })}
                          className={`flex flex-col items-center justify-center gap-1 rounded-xl border p-2 transition-all min-h-[68px] ${
                            isPicked
                              ? 'border-amber-400 bg-amber-500/20'
                              : 'border-white/10 bg-[#171d2e] hover:border-white/30'
                          }`}
                        >
                          <div className="w-8 h-8 flex items-center justify-center">
                            <ClassicChessPiece type={role} color={sideColor} />
                          </div>
                          <span className="text-[11px] font-semibold text-white">
                            {PIECE_LABELS_TR[role]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Standalone Anime / Boss / Movie / Game / Original Pieces */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Özel Güçlü Taşlar ({CHARACTER_LIST.length})
                    </h3>
                  </div>
                  <div className="relative mb-2">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setVisibleLimit(120);
                      }}
                      placeholder="Karakter veya güç ara..."
                      className="w-full rounded-lg border border-white/10 bg-[#141926] pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-wrap gap-1 mb-2.5">
                    {(
                      [
                        { id: 'all', label: 'Tümü' },
                        { id: 'wave24_1040', label: '1040+ Milat' },
                        { id: 'milestone_1000', label: '1000+ Efsane' },
                        { id: 'wave23_980', label: '980+ Sonsuzluk' },
                        { id: 'ascendant_tier', label: '980 Zirve' },
                        { id: 'wave22_920', label: '920+ Tekillik' },
                        { id: 'singularity_tier', label: '920 Zirve' },
                        { id: 'wave21_860', label: '860+ Sonsuzluk' },
                        { id: 'infinity_tier', label: '860 Zirve' },
                        { id: 'wave20_800', label: '800+ Ebediyet' },
                        { id: 'omega_legends', label: '800 Zirve' },
                        { id: 'wave19_740', label: '740+ İmparatorluk' },
                        { id: 'myth_gods_apex', label: 'Mitoloji Zirve' },
                        { id: 'wave18_680', label: '680+ Efsane' },
                        { id: 'analog_cosmic', label: 'Analog & Kozmik' },
                        { id: 'wave17_620', label: '620+ Zirve' },
                        { id: 'warhammer_scifi', label: 'Bilim Kurgu & 40K' },
                        { id: 'wave16_560', label: '560+ Zirve' },
                        { id: 'scp_korku', label: 'SCP & Korku' },
                        { id: 'wave15_500', label: '500+ Efsane' },
                        { id: 'mitoloji', label: 'Mitoloji & Kadim' },
                        { id: 'doom', label: 'Doom Evreni' },
                        { id: 'dc_cosmic', label: 'DC Kozmik' },
                        { id: 'gods_tier', label: 'Tanrı Seviye' },
                        { id: 'hollow_knight', label: 'Hollow Knight' },
                        { id: 'movie', label: 'Film & Dizi' },
                        { id: 'game', label: 'Oyun' },
                        { id: 'myth_horror', label: 'Mitoloji & Korku' },
                        { id: 'original', label: 'Özgün' },
                        { id: 'anime_marvel', label: 'Anime & Marvel' },
                        { id: 'beast', label: 'Chess Beast' },
                        { id: 'survival', label: '1× Diriliş' },
                      ] as const
                    ).map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setCategoryFilter(cat.id);
                          setVisibleLimit(120);
                        }}
                        className={`rounded-md px-2 py-1 text-[10px] font-semibold transition-colors ${
                          categoryFilter === cat.id
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-[#171d2e] text-slate-300 border border-white/10 hover:border-white/25'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                  {(() => {
                    const filteredChars = CHARACTER_LIST.filter((char) => {
                      const s = char.series.toLowerCase();
                      const isMythHorror =
                        s.includes('mitoloji') || s.includes('korku') || s.includes('çizgi film');
                      if (categoryFilter === 'wave24_1040' && !WAVE24_CHARACTER_ID_SET.has(char.id)) return false;
                      if (
                        categoryFilter === 'milestone_1000' &&
                        !WAVE24_CHARACTER_ID_SET.has(char.id) &&
                        !WAVE23_CHARACTER_ID_SET.has(char.id) &&
                        !s.includes('1040+')
                      ) {
                        return false;
                      }
                      if (categoryFilter === 'wave23_980' && !WAVE23_CHARACTER_ID_SET.has(char.id)) return false;
                      if (
                        categoryFilter === 'ascendant_tier' &&
                        !char.name.includes('980') &&
                        !char.name.includes('920') &&
                        !char.name.includes('Sovereign') &&
                        !s.includes('980+')
                      ) {
                        return false;
                      }
                      if (categoryFilter === 'wave22_920' && !WAVE22_CHARACTER_ID_SET.has(char.id)) return false;
                      if (
                        categoryFilter === 'singularity_tier' &&
                        !char.name.includes('920') &&
                        !char.name.includes('860') &&
                        !char.name.includes('Sovereign') &&
                        !s.includes('920+')
                      ) {
                        return false;
                      }
                      if (categoryFilter === 'wave21_860' && !WAVE21_CHARACTER_ID_SET.has(char.id)) return false;
                      if (
                        categoryFilter === 'infinity_tier' &&
                        !char.name.includes('860') &&
                        !char.name.includes('800') &&
                        !char.name.includes('Paragon') &&
                        !s.includes('860+')
                      ) {
                        return false;
                      }
                      if (categoryFilter === 'wave20_800' && !WAVE20_CHARACTER_ID_SET.has(char.id)) return false;
                      if (
                        categoryFilter === 'omega_legends' &&
                        !char.name.includes('800') &&
                        !char.name.includes('740') &&
                        !char.name.includes('Apex') &&
                        !s.includes('800+')
                      ) {
                        return false;
                      }
                      if (categoryFilter === 'wave19_740' && !WAVE19_CHARACTER_ID_SET.has(char.id)) return false;
                      if (
                        categoryFilter === 'myth_gods_apex' &&
                        !s.includes('mitoloji') &&
                        !s.includes('yunan') &&
                        !s.includes('hindu') &&
                        !s.includes('mısır') &&
                        !s.includes('iskandinav')
                      ) {
                        return false;
                      }
                      if (categoryFilter === 'wave18_680' && !WAVE18_CHARACTER_ID_SET.has(char.id)) return false;
                      if (
                        categoryFilter === 'analog_cosmic' &&
                        !s.includes('analog') &&
                        !s.includes('scp') &&
                        !s.includes('lovecraft') &&
                        !s.includes('kozmik') &&
                        !s.includes('cosmic')
                      ) {
                        return false;
                      }
                      if (categoryFilter === 'wave17_620' && !WAVE17_CHARACTER_ID_SET.has(char.id)) return false;
                      if (
                        categoryFilter === 'warhammer_scifi' &&
                        !s.includes('warhammer') &&
                        !s.includes('40k') &&
                        !s.includes('ben 10') &&
                        !s.includes('gurren') &&
                        !s.includes('rick') &&
                        !s.includes('star wars') &&
                        !s.includes('gundam') &&
                        !s.includes('xeelee') &&
                        !s.includes('downstreamers') &&
                        !s.includes('doctor who') &&
                        !s.includes('halo') &&
                        !s.includes('doom') &&
                        !s.includes('marvel') &&
                        !s.includes('dc')
                      ) {
                        return false;
                      }
                      if (categoryFilter === 'wave16_560' && !WAVE16_CHARACTER_ID_SET.has(char.id)) return false;
                      if (categoryFilter === 'scp_korku' && !s.includes('scp') && !s.includes('lovecraft') && !s.includes('korku') && !s.includes('hellraiser')) return false;
                      if (categoryFilter === 'wave15_500' && !WAVE15_CHARACTER_IDS.has(char.id)) return false;
                      if (categoryFilter === 'mitoloji' && !s.includes('mitoloji') && !s.includes('kadim')) return false;
                      if (categoryFilter === 'survival' && !SURVIVAL_CHARACTER_IDS.has(char.id)) return false;
                      if (categoryFilter === 'doom' && !s.includes('doom') && !s.includes('latveria')) return false;
                      if (categoryFilter === 'dc_cosmic' && !s.includes('dc')) return false;
                      if (
                        categoryFilter === 'gods_tier' &&
                        !s.includes('kozmik') &&
                        !s.includes('tanrı') &&
                        !s.includes('multiverse') &&
                        !s.includes('çoklu') &&
                        !s.includes('özgün') &&
                        !SURVIVAL_CHARACTER_IDS.has(char.id)
                      ) {
                        return false;
                      }
                      if (categoryFilter === 'hollow_knight' && !s.includes('hollow knight')) return false;
                      if (
                        categoryFilter === 'movie' &&
                        ((!s.includes('film') && !s.includes('dizi')) || s.includes('çizgi film'))
                      ) {
                        return false;
                      }
                      if (categoryFilter === 'myth_horror' && !isMythHorror) return false;
                      if (categoryFilter === 'game') {
                        const isGame =
                          s.includes('oyun') ||
                          s.includes('god of war') ||
                          s.includes('devil may cry') ||
                          s.includes('undertale') ||
                          s.includes('minecraft') ||
                          s.includes('final fantasy');
                        if (!isGame) return false;
                      }
                      if (categoryFilter === 'original' && !s.includes('özgün')) return false;
                      if (categoryFilter === 'beast' && !s.includes('chess beast') && !s.includes('chess boss')) return false;
                      if (categoryFilter === 'anime_marvel') {
                        const isKnownOther =
                          s.includes('hollow knight') ||
                          s.includes('film') ||
                          s.includes('dizi') ||
                          s.includes('oyun') ||
                          isMythHorror ||
                          s.includes('özgün') ||
                          s.includes('chess beast') ||
                          s.includes('chess boss') ||
                          s.includes('god of war') ||
                          s.includes('devil may cry') ||
                          s.includes('undertale') ||
                          s.includes('minecraft') ||
                          s.includes('final fantasy');
                        if (isKnownOther) return false;
                      }
                      if (searchQuery.trim()) {
                        const q = searchQuery.trim().toLowerCase();
                        return (
                          char.name.toLowerCase().includes(q) ||
                          char.title.toLowerCase().includes(q) ||
                          char.series.toLowerCase().includes(q) ||
                          char.moveProfileLabel.toLowerCase().includes(q) ||
                          char.abilities.some(
                            (ab) =>
                              ab.name.toLowerCase().includes(q) ||
                              ab.description.toLowerCase().includes(q)
                          )
                        );
                      }
                      return true;
                    });
                    const displayedChars = filteredChars.slice(0, visibleLimit);
                    const remainingCount = filteredChars.length - displayedChars.length;
                    return (
                      <>
                        <div className="grid grid-cols-2 gap-2">
                          {displayedChars.map((char) => {
                            const isPicked =
                              brush.mode === 'anime' &&
                              brush.color === sideColor &&
                              brush.characterId === char.id;
                            return (
                              <button
                                key={char.id}
                                type="button"
                                onClick={() =>
                                  setBrush({ mode: 'anime', color: sideColor, characterId: char.id })
                                }
                                className={`flex items-center gap-2.5 rounded-xl border p-2 text-left transition-all min-h-[56px] ${
                                  isPicked
                                    ? 'border-amber-400 bg-amber-500/20'
                                    : 'border-white/10 bg-[#171d2e] hover:border-white/30'
                                }`}
                              >
                                <CharacterAvatar characterId={char.id} color={sideColor} size="sm" />
                                <div className="min-w-0">
                                  <div className="text-xs font-bold text-white truncate">{char.name}</div>
                                  <div className="text-[10px] text-slate-400 truncate">
                                    {char.moveProfileLabel}
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                        {remainingCount > 0 && (
                          <button
                            type="button"
                            onClick={() => setVisibleLimit((prev) => prev + 120)}
                            className="mt-2.5 w-full rounded-lg border border-amber-400/40 bg-amber-500/15 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-500/25 transition-colors"
                          >
                            Daha Fazla Göster ({remainingCount} karakter daha)
                          </button>
                        )}
                      </>
                    );
                  })()}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 sm:px-6 py-3 bg-[#151a29]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => applyPreset(LAYOUT_PRESETS[0].id)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 transition-colors min-h-[40px]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Varsayılan Düzen</span>
            </button>
            <button
              type="button"
              data-testid="editor-random-squad"
              onClick={() => applyRandomSuperSquad('mixed')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/40 bg-sky-500/15 px-3 py-2 text-xs font-semibold text-sky-200 hover:bg-sky-500/25 transition-colors min-h-[40px]"
            >
              <Dices className="w-3.5 h-3.5" />
              <span>Rastgele Süper Kadro</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10 transition-colors min-h-[40px]"
            >
              Vazgeç
            </button>
            <button
              type="button"
              disabled={!validation.valid}
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-5 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400 disabled:opacity-45 disabled:cursor-not-allowed transition-colors min-h-[40px]"
            >
              <Check className="w-4 h-4" />
              <span>Düzeni Kaydet & Başlat</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
