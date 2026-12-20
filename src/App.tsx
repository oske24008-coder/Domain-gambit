import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Color, Square } from 'chess.js';
import {
  ArrowUpDown,
  Clock,
  FlaskConical,
  History,
  Palette,
  Pause,
  Radar,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Trophy,
  Undo2,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { AbilityDock, SniperAimPanel } from './components/AbilityDock';
import { CharacterAvatar, NormalBotAvatar } from './components/CharacterAvatar';
import { ChessBoard } from './components/ChessBoard';
import { ChessSetEditorModal } from './components/ChessSetEditorModal';
import { ClassicChessPiece } from './components/ClassicChessPiece';
import { DomainBackdropCanvas } from './components/DomainBackdropCanvas';
import { GameOverModal, PauseModal, PromotionModal } from './components/GameModals';
import { RelicIcon } from './components/RelicIcon';
import { CareerModal, RelicDraftModal, RelicPickerModal } from './components/SystemsModals';
import { TitleScreen } from './components/TitleScreen';
import {
  ALL_SQUARES,
  cloneBoard,
  createVfxEvent,
  executeNormalMoveOnBoard,
  findRoyalKingSquare,
  generateRandomTeamBoard,
  getActiveTeamSynergy,
  getBoardGameStatus,
  getLegalMovesForBoard,
  getPieceDisplayName,
  getSniperAimInfo,
  getValidAbilityTargets,
  isRoyalAnimeKingId,
  isSideKingInCheck,
  isSquareRoyalKing,
  loadSavedBoardLayout,
  saveBoardLayout,
  simulateAbilityOnBoard,
  tickDomainsAndStuns,
  tickMarkersAndInfections,
  type SavedBoardLayout,
} from './game/abilitiesEngine';
import { ALL_BOTS, BOSS_BOTS, getBotById, pickBotDialogue } from './game/bots';
import { BOARD_THEMES, CHARACTERS, LAYOUT_PRESETS } from './game/characters';
import {
  ELIXIR_BY_ID,
  MAX_EQUIPPED_RELICS,
  RELIC_BY_ID,
  SHOP_ELIXIRS,
  TOWER_STAGES,
  applyArenaEvent,
  applyElixirAction,
  computeThreatMap,
  createMatchMissions,
  evaluateMissions,
  getLevelFromXp,
  getNextRelicSafeSquare,
  isRelicUnlocked,
  loadCareerProfile,
  makeRelicResurrectPiece,
  pickRandomArenaEvent,
  pickRelicDraftOptions,
  purchaseElixir,
  purchaseShopRelic,
  recordMatchOutcome,
  saveCareerProfile,
  type AchievementDef,
  type ArenaEventId,
  type CareerProfile,
  type ElixirId,
  type GameModeId,
  type MatchMission,
  type RelicDef,
  type RelicId,
} from './game/gameSystems';
import { WAVE24_CHARACTER_IDS } from './game/wave24Data';
const WAVE24_ID_SET = new Set<string>(WAVE24_CHARACTER_IDS);
import { soundFx } from './game/soundFx';
import { StockfishService } from './game/stockfishService';
import type {
  AbilityDefinition,
  ActiveDomain,
  BoardMarker,
  BoardMove,
  BoardPlacementMap,
  BoardPiece,
  BotDialogueEvent,
  BotId,
  GameScreenState,
  MoveLogEntry,
  PowerMode,
  StunnedSquare,
  VfxEvent,
} from './game/types';

interface UndoSnapshot {
  board: BoardPlacementMap;
  turn: Color;
  castlingMask: string;
  playerEnergy: number;
  botEnergy: number;
  activeDomains: ActiveDomain[];
  stunnedSquares: StunnedSquare[];
  markers: BoardMarker[];
  cooldowns: Record<string, number>;
  timeStopMovesRemaining: number;
  infiniteVoidTurnsRemaining: number;
  capturedByWhite: BoardPiece[];
  capturedByBlack: BoardPiece[];
  lastMove: { from: Square; to: Square } | null;
  moveLog: MoveLogEntry[];
  enemiesDefeatedCount: number;
  maxCombo: number;
}

function CapturedPieceBadge({ piece }: { piece: BoardPiece }) {
  if (piece.kind === 'chess') {
    return (
      <span className="w-4 h-4 inline-flex items-center justify-center shrink-0">
        <ClassicChessPiece type={piece.type} color={piece.color} />
      </span>
    );
  }
  const ch = CHARACTERS[piece.characterId];
  const name = ch?.name ?? String(piece.characterId);
  return (
    <span
      title={name}
      className="w-4 h-4 rounded-sm inline-flex items-center justify-center text-[9px] font-bold text-white border border-white/25 shrink-0"
      style={{ backgroundColor: ch?.themeColor ?? '#475569' }}
    >
      {name[0] ?? '?'}
    </span>
  );
}

export default function App() {
  const [screenState, setScreenState] = useState<GameScreenState>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return 'PLAYING';
    }
    return 'TITLE';
  });

  const [savedLayout, setSavedLayout] = useState<SavedBoardLayout>(() => loadSavedBoardLayout());
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const [selectedBotId, setSelectedBotId] = useState<BotId>(() => {
    if (typeof window !== 'undefined') {
      const paramBot = new URLSearchParams(window.location.search).get('bot');
      if (paramBot && ALL_BOTS.some((b) => b.id === paramBot)) {
        return paramBot as BotId;
      }
    }
    return 'ustad_demir';
  });
  const activeBot = useMemo(() => getBotById(selectedBotId), [selectedBotId]);
  const [botSpeech, setBotSpeech] = useState<string>(() => pickBotDialogue('ustad_demir', 'greeting'));
  const [powerMode, setPowerMode] = useState<PowerMode>('balanced');
  const [botPowersEnabled, setBotPowersEnabled] = useState<boolean>(true);
  const [muted, setMuted] = useState<boolean>(false);

  // Core match state
  const [board, setBoard] = useState<BoardPlacementMap>(() => cloneBoard(savedLayout.pieces));
  const [turn, setTurn] = useState<Color>('w');
  const [castlingMask, setCastlingMask] = useState<string>('KQkq');
  const [boardFlipped, setBoardFlipped] = useState<boolean>(false);
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [activeAbility, setActiveAbility] = useState<AbilityDefinition | null>(null);
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(null);
  const [pendingPromotion, setPendingPromotion] = useState<{ from: Square; to: Square } | null>(null);

  // Anime power state
  const [playerEnergy, setPlayerEnergy] = useState<number>(5);
  const [botEnergy, setBotEnergy] = useState<number>(4);
  const [cooldowns, setCooldowns] = useState<Record<string, number>>({});
  const [activeDomains, setActiveDomains] = useState<ActiveDomain[]>([]);
  const [stunnedSquares, setStunnedSquares] = useState<StunnedSquare[]>([]);
  const [markers, setMarkers] = useState<BoardMarker[]>([]);
  const [timeStopMovesRemaining, setTimeStopMovesRemaining] = useState<number>(0);
  const [infiniteVoidTurnsRemaining, setInfiniteVoidTurnsRemaining] = useState<number>(0);

  // UI & FX state
  const [isBotThinking, setIsBotThinking] = useState<boolean>(false);
  const [evalCp, setEvalCp] = useState<number | null>(0);
  const [vfxEvent, setVfxEvent] = useState<VfxEvent | null>(null);
  const [shakeLevel, setShakeLevel] = useState<'none' | 'light' | 'heavy'>('none');
  const [flippedSquares, setFlippedSquares] = useState<Set<Square>>(new Set());
  const [capturedByWhite, setCapturedByWhite] = useState<BoardPiece[]>([]);
  const [capturedByBlack, setCapturedByBlack] = useState<BoardPiece[]>([]);
  const [moveLog, setMoveLog] = useState<MoveLogEntry[]>([]);
  const [abilitiesUsedCount, setAbilitiesUsedCount] = useState<number>(0);
  const [enemiesDefeatedCount, setEnemiesDefeatedCount] = useState<number>(0);
  const [maxCombo, setMaxCombo] = useState<number>(0);
  const [comboBanner, setComboBanner] = useState<{ count: number; bonusCe: number } | null>(null);
  const [undoStack, setUndoStack] = useState<UndoSnapshot[]>([]);
  const [mobileHistoryOpen, setMobileHistoryOpen] = useState<boolean>(false);
  const [themeToast, setThemeToast] = useState<string | null>(null);

  // Anime Satranç 2.0: Modes, Relics, Boss Rush Tower, Chaos Events, Missions & Career
  const [gameMode, setGameMode] = useState<GameModeId>('classic');
  const [equippedRelics, setEquippedRelics] = useState<RelicId[]>(['sun_core']);
  const [isRelicPickerOpen, setIsRelicPickerOpen] = useState<boolean>(false);
  const [isCareerOpen, setIsCareerOpen] = useState<boolean>(false);
  const [careerInitialTab, setCareerInitialTab] = useState<'career' | 'shop'>('career');
  const [career, setCareer] = useState<CareerProfile>(() => loadCareerProfile());
  const [elixirsUsedThisMatch, setElixirsUsedThisMatch] = useState<ElixirId[]>([]);
  const [bestSynergyThisMatch, setBestSynergyThisMatch] = useState<number>(0);
  const [towerFloor, setTowerFloor] = useState<number | null>(null);
  const [relicDraftOptions, setRelicDraftOptions] = useState<RelicDef[] | null>(null);
  const [missions, setMissions] = useState<MatchMission[]>([]);
  const [checksGivenCount, setChecksGivenCount] = useState<number>(0);
  const [lastArenaEventId, setLastArenaEventId] = useState<ArenaEventId | null>(null);
  const [systemBanner, setSystemBanner] = useState<{
    title: string;
    subtitle: string;
    color: string;
  } | null>(null);
  const [crimsonBladeUsed, setCrimsonBladeUsed] = useState<boolean>(false);
  const [phoenixAshUsed, setPhoenixAshUsed] = useState<boolean>(false);
  const [runeShieldUsed, setRuneShieldUsed] = useState<boolean>(false);
  const [showThreatRadar, setShowThreatRadar] = useState<boolean>(false);
  const [lastMatchRewards, setLastMatchRewards] = useState<{
    xpEarned: number;
    goldEarned: number;
    leveledUp: boolean;
    newlyUnlocked: AchievementDef[];
  } | null>(null);

  const [gameOverInfo, setGameOverInfo] = useState<{
    winner: 'w' | 'b' | 'draw';
    reason: string;
    dioCheckmate: boolean;
  } | null>(null);

  const stockfishRef = useRef<StockfishService | null>(null);
  const botTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const themeToastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const systemBannerTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const outcomeRecordedRef = useRef<boolean>(false);

  const playerColor: Color = 'w';
  const botColor: Color = 'b';
  const energyCap = equippedRelics.includes('cosmic_crown') ? 14 : 10;

  const pushSystemBanner = useCallback((title: string, subtitle: string, color = '#f59e0b') => {
    setSystemBanner({ title, subtitle, color });
    if (systemBannerTimerRef.current) clearTimeout(systemBannerTimerRef.current);
    systemBannerTimerRef.current = setTimeout(() => setSystemBanner(null), 2800);
  }, []);

  const chessStatus = useMemo(() => {
    return getBoardGameStatus(board, turn, castlingMask);
  }, [board, turn, castlingMask]);

  const threatMap = useMemo(() => {
    if (!showThreatRadar || screenState !== 'PLAYING') {
      return {
        enemyAttackedSquares: new Set<Square>(),
        threatenedWhiteSquares: new Set<Square>(),
      };
    }
    return computeThreatMap(board, stunnedSquares);
  }, [showThreatRadar, screenState, board, stunnedSquares]);

  const playerSynergy = useMemo(() => getActiveTeamSynergy(board, 'w'), [board]);
  const botSynergy = useMemo(() => getActiveTeamSynergy(board, 'b'), [board]);
  const careerLvl = useMemo(() => getLevelFromXp(career.xp), [career.xp]);

  useEffect(() => {
    if (screenState === 'PLAYING' && playerSynergy) {
      setBestSynergyThisMatch((prev) => Math.max(prev, playerSynergy.bonusCe));
    }
  }, [screenState, playerSynergy]);

  // Sync document.body.dataset.state
  useEffect(() => {
    const map: Record<GameScreenState, string> = {
      TITLE: 'title',
      PLAYING: 'playing',
      PAUSED: 'paused',
      GAME_OVER: 'gameover',
    };
    document.body.dataset.state = map[screenState];
  }, [screenState]);

  // Initialize & terminate Stockfish worker cleanly
  useEffect(() => {
    const sf = new StockfishService();
    stockfishRef.current = sf;
    sf.init().catch(() => {});
    return () => {
      if (botTimerRef.current) clearTimeout(botTimerRef.current);
      sf.terminate();
    };
  }, []);

  const triggerBotDialogue = useCallback(
    (event: BotDialogueEvent, botIdOverride?: BotId) => {
      const targetId = botIdOverride ?? selectedBotId;
      setBotSpeech((prev) => pickBotDialogue(targetId, event, prev));
    },
    [selectedBotId]
  );

  useEffect(() => {
    setBotSpeech(pickBotDialogue(selectedBotId, 'greeting'));
  }, [selectedBotId]);

  const triggerShake = useCallback((level: 'light' | 'heavy') => {
    setShakeLevel(level);
    setTimeout(() => setShakeLevel('none'), level === 'heavy' ? 440 : 240);
  }, []);

  const triggerVfx = useCallback(
    (evt: VfxEvent) => {
      setVfxEvent(evt);
      soundFx.playAbility(evt.vfxType);
      if (
        evt.vfxType === 'road_roller' ||
        evt.vfxType === 'hollow_purple' ||
        evt.vfxType === 'serious_punch' ||
        evt.vfxType === 'table_flip' ||
        evt.vfxType === 'malevolent_shrine' ||
        evt.vfxType === 'infinite_void' ||
        evt.vfxType === 'meteor' ||
        evt.vfxType === 'bajrang_gun' ||
        evt.vfxType === 'void_flood' ||
        evt.vfxType === 'dark_fountain' ||
        evt.vfxType === 'infinity_snap' ||
        evt.vfxType === 'chaos_magic' ||
        evt.vfxType === 'unibeam' ||
        evt.vfxType === 'gaster_blaster' ||
        evt.vfxType === 'angel_sword' ||
        evt.vfxType === 'reverse_time' ||
        evt.vfxType === 'orb_erase' ||
        evt.vfxType === 'red_laser' ||
        evt.vfxType === 'rage_slash' ||
        evt.vfxType === 'vira_spikes' ||
        evt.vfxType === 'the_rook' ||
        evt.vfxType === 'ufo_beam' ||
        evt.vfxType === 'venom_blast' ||
        evt.vfxType === 'cerberus_charge' ||
        evt.vfxType === 'sniper_shot' ||
        evt.vfxType === 'beast_slash' ||
        evt.vfxType === 'reaper_scythe' ||
        evt.vfxType === 'checkmate_da' ||
        evt.vfxType === 'soul_void' ||
        evt.vfxType === 'radiance_light' ||
        evt.vfxType === 'scarlet_flame' ||
        evt.vfxType === 'force_choke' ||
        evt.vfxType === 'arcade_volt' ||
        evt.vfxType === 'black_hole' ||
        evt.vfxType === 'lightning_storm' ||
        evt.vfxType === 'dragon_breath' ||
        evt.vfxType === 'frost_blizzard' ||
        evt.vfxType === 'tsunami_wave' ||
        evt.vfxType === 'solar_supernova' ||
        evt.vfxType === 'phantom_slash' ||
        evt.vfxType === 'orbital_laser' ||
        evt.vfxType === 'crimson_portal' ||
        evt.vfxType === 'anime_speedlines' ||
        evt.vfxType === 'omega_device' ||
        evt.vfxType === 'portal_laser_barrage' ||
        evt.vfxType === 'cyber_glitch_hack' ||
        evt.vfxType === 'celestial_meteor' ||
        evt.vfxType === 'shadow_domain_slash' ||
        evt.vfxType === 'infernal_chains' ||
        evt.vfxType === 'galactic_supernova' ||
        evt.vfxType === 'chronos_shatter' ||
        evt.vfxType === 'golden_requiem' ||
        evt.vfxType === 'tremor_quake' ||
        evt.vfxType === 'sun_breathing' ||
        evt.vfxType === 'thunder_godspeed' ||
        evt.vfxType === 'alchemy_transmute' ||
        evt.vfxType === 'cosmic_eclipse' ||
        evt.vfxType === 'ope_room' ||
        evt.vfxType === 'adolla_burst' ||
        evt.vfxType === 'big_shot_beam' ||
        evt.vfxType === 'cosmic_judgment' ||
        evt.vfxType === 'dimensional_rift' ||
        evt.vfxType === 'divine_judgement_slash' ||
        evt.vfxType === 'eldritch_storm' ||
        evt.vfxType === 'astral_nova' ||
        evt.vfxType === 'doom_mystic_sigil' ||
        evt.vfxType === 'battleworld_decree' ||
        evt.vfxType === 'multiverse_portal_army' ||
        evt.vfxType === 'chaos_reality_crush' ||
        evt.vfxType === 'reality_fracture_wave' ||
        evt.vfxType === 'celestial_judgment_beam' ||
        evt.vfxType === 'quantum_collapse' ||
        evt.vfxType === 'entropy_nova' ||
        evt.vfxType === 'omniversal_ascension' ||
        evt.vfxType === 'oblivion_cross_blast' ||
        evt.vfxType === 'astral_obelisk_pulse' ||
        evt.vfxType === 'outer_god_collapse' ||
        evt.vfxType === 'eclipse_x_blast' ||
        evt.vfxType === 'chrono_nexus_wave' ||
        evt.vfxType === 'chain_lightning_arc' ||
        evt.vfxType === 'scp_reality_tear' ||
        evt.vfxType === 'supernova_starburst' ||
        evt.vfxType === 'prism_kaleidoscope' ||
        evt.vfxType === 'quantum_implosion' ||
        evt.vfxType === 'hydra_maelstrom' ||
        evt.vfxType === 'galaxia_vortex' ||
        evt.vfxType === 'aegis_sanctum_pulse' ||
        evt.vfxType === 'rift_cataclysm' ||
        evt.vfxType === 'mirror_dimension_fold' ||
        evt.vfxType === 'imperial_star_nova' ||
        evt.vfxType === 'chrono_sanctum_dome' ||
        evt.vfxType === 'singularity_collapse' ||
        evt.vfxType === 'star_blink_arc' ||
        evt.vfxType === 'eternity_star_burst' ||
        evt.vfxType === 'omega_sanctuary_aura' ||
        evt.vfxType === 'oblivion_cascade_wave' ||
        evt.vfxType === 'phase_ascension_flash' ||
        evt.vfxType === 'infinity_nova_burst' ||
        evt.vfxType === 'apex_dome_pulse' ||
        evt.vfxType === 'eclipse_rift_wave' ||
        evt.vfxType === 'transcend_warp_arc' ||
        evt.vfxType === 'singularity_nova_wave' ||
        evt.vfxType === 'sovereign_bastion_pulse' ||
        evt.vfxType === 'chrono_abyss_burst' ||
        evt.vfxType === 'omega_horizon_flash' ||
        evt.vfxType === 'omni_eclipse_wave' ||
        evt.vfxType === 'astral_bulwark_dome' ||
        evt.vfxType === 'reality_fracture_burst' ||
        evt.vfxType === 'zenith_rift_flash' ||
        evt.vfxType === 'celestial_horizon_wave' ||
        evt.vfxType === 'eternity_bastion_dome' ||
        evt.vfxType === 'chronos_fracture_burst' ||
        evt.vfxType === 'transcendent_apex_flash'
      ) {
        triggerShake('heavy');
      } else {
        triggerShake('light');
      }
      setTimeout(() => {
        setVfxEvent((prev) => (prev?.id === evt.id ? null : prev));
      }, 1350);
    },
    [triggerShake]
  );

  const resetMatch = useCallback(
    (
      layoutOverride?: SavedBoardLayout,
      botIdOverride?: BotId,
      opts?: { modeOverride?: GameModeId; towerFloorOverride?: number | null; relicsOverride?: RelicId[] }
    ) => {
      if (botTimerRef.current) clearTimeout(botTimerRef.current);
      const targetMode = opts?.modeOverride ?? gameMode;
      const targetRelics = opts?.relicsOverride ?? equippedRelics;
      const nextFloor =
        opts?.towerFloorOverride !== undefined
          ? opts.towerFloorOverride
          : targetMode === 'boss_rush'
          ? 1
          : null;
      const stage = nextFloor ? TOWER_STAGES[nextFloor - 1] : null;
      const targetLayout = layoutOverride ?? savedLayout;
      const targetBotId = botIdOverride ?? stage?.botId ?? selectedBotId;
      if (targetMode === 'boss_rush' && stage && !botIdOverride) {
        setSelectedBotId(stage.botId);
      }
      const startEnergyCap = targetRelics.includes('cosmic_crown') ? 14 : 10;
      const startBonus =
        (targetRelics.includes('cosmic_crown') ? 2 : 0) +
        (targetRelics.includes('tactical_compass') ? 1 : 0) +
        (targetRelics.includes('storm_battery') ? 3 : 0) +
        (stage?.bonusStartCe ?? 0);

      const initialBoard = cloneBoard(targetLayout.pieces);
      if (targetRelics.includes('celestial_anvil')) {
        const wk = findRoyalKingSquare(initialBoard, 'w') ?? ('e1' as Square);
        const wkFile = wk.charCodeAt(0);
        const wkRank = Number(wk[1]);
        const allyAnime = ALL_SQUARES.filter((sq) => {
          const p = initialBoard[sq];
          return p && p.color === 'w' && p.kind === 'anime';
        }).sort((a, b) => {
          const da = Math.abs(a.charCodeAt(0) - wkFile) + Math.abs(Number(a[1]) - wkRank);
          const db = Math.abs(b.charCodeAt(0) - wkFile) + Math.abs(Number(b[1]) - wkRank);
          return da - db;
        });
        for (const sq of allyAnime.slice(0, 2)) {
          const p = initialBoard[sq];
          if (p && p.kind === 'anime') {
            initialBoard[sq] = { ...p, counterShields: Math.min(4, (p.counterShields ?? 0) + 1) };
          }
        }
      }

      setBoard(initialBoard);
      setTurn('w');
      setCastlingMask('KQkq');
      setSelectedSquare(null);
      setActiveAbility(null);
      setLastMove(null);
      setPendingPromotion(null);
      setPlayerEnergy(Math.min(startEnergyCap, 5 + startBonus));
      setBotEnergy(4);
      setCooldowns({});
      setActiveDomains([]);
      setStunnedSquares([]);
      setMarkers([]);
      setTimeStopMovesRemaining(0);
      setInfiniteVoidTurnsRemaining(0);
      setIsBotThinking(false);
      setEvalCp(0);
      setVfxEvent(null);
      setShakeLevel('none');
      setFlippedSquares(new Set());
      setCapturedByWhite([]);
      setCapturedByBlack([]);
      setMoveLog([]);
      setAbilitiesUsedCount(0);
      setEnemiesDefeatedCount(0);
      setMaxCombo(0);
      setComboBanner(null);
      setUndoStack([]);
      setGameOverInfo(null);
      setLastMatchRewards(null);
      setRelicDraftOptions(null);
      setTowerFloor(nextFloor);
      setMissions(targetMode === 'quest_duel' ? createMatchMissions() : []);
      setChecksGivenCount(0);
      setLastArenaEventId(null);
      setCrimsonBladeUsed(false);
      setPhoenixAshUsed(false);
      setRuneShieldUsed(false);
      setElixirsUsedThisMatch([]);
      setBestSynergyThisMatch(getActiveTeamSynergy(initialBoard, 'w')?.bonusCe ?? 0);
      setShowThreatRadar(targetRelics.includes('tactical_compass'));
      outcomeRecordedRef.current = false;
      setBotSpeech(pickBotDialogue(targetBotId, 'greeting'));
      setScreenState('PLAYING');

      if (targetMode === 'boss_rush' && stage) {
        pushSystemBanner(stage.title, stage.subtitle, stage.accentColor);
      } else if (targetMode === 'chaos_arena') {
        pushSystemBanner('KAOS ARENASI', 'Her 3 hamlede canlı Arena Olayı devreye girer!', '#f43f5e');
      } else if (targetMode === 'quest_duel') {
        pushSystemBanner('GÖREVLİ DÜELLO', '3 canlı görevi tamamlayıp ekstra CE & altın kazan!', '#10b981');
      } else {
        setSystemBanner(null);
      }
    },
    [savedLayout, selectedBotId, gameMode, equippedRelics, pushSystemBanner]
  );

  const toggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      soundFx.setMuted(next);
      return next;
    });
  };

  const pushUndoSnapshot = useCallback(() => {
    setUndoStack((prev) => [
      ...prev.slice(-19),
      {
        board: cloneBoard(board),
        turn,
        castlingMask,
        playerEnergy,
        botEnergy,
        activeDomains,
        stunnedSquares,
        markers,
        cooldowns,
        timeStopMovesRemaining,
        infiniteVoidTurnsRemaining,
        capturedByWhite,
        capturedByBlack,
        lastMove,
        moveLog,
        enemiesDefeatedCount,
        maxCombo,
      },
    ]);
  }, [
    board,
    turn,
    castlingMask,
    playerEnergy,
    botEnergy,
    activeDomains,
    stunnedSquares,
    markers,
    cooldowns,
    timeStopMovesRemaining,
    infiniteVoidTurnsRemaining,
    capturedByWhite,
    capturedByBlack,
    lastMove,
    moveLog,
    enemiesDefeatedCount,
    maxCombo,
  ]);

  const handleUndo = () => {
    if (isBotThinking || undoStack.length === 0) return;
    const snap = undoStack[undoStack.length - 1];
    setUndoStack((prev) => prev.slice(0, -1));
    setBoard(snap.board);
    setTurn(snap.turn);
    setCastlingMask(snap.castlingMask);
    setPlayerEnergy(snap.playerEnergy);
    setBotEnergy(snap.botEnergy);
    setActiveDomains(snap.activeDomains);
    setStunnedSquares(snap.stunnedSquares);
    setMarkers(snap.markers);
    setCooldowns(snap.cooldowns);
    setTimeStopMovesRemaining(snap.timeStopMovesRemaining);
    setInfiniteVoidTurnsRemaining(snap.infiniteVoidTurnsRemaining);
    setCapturedByWhite(snap.capturedByWhite);
    setCapturedByBlack(snap.capturedByBlack);
    setLastMove(snap.lastMove);
    setMoveLog(snap.moveLog);
    setEnemiesDefeatedCount(snap.enemiesDefeatedCount);
    setMaxCombo(snap.maxCombo);
    setComboBanner(null);
    setSelectedSquare(null);
    setActiveAbility(null);
  };

  const checkAndTriggerGameOver = useCallback(
    (probeBoard: BoardPlacementMap, probeTurn: Color, probeCastling: string, actingColor: Color, usedDio: boolean) => {
      const probeStatus = getBoardGameStatus(probeBoard, probeTurn, probeCastling);
      if (probeStatus.isCheckmate) {
        const winner: 'w' | 'b' = actingColor;
        const dioOnSide =
          usedDio ||
          ALL_SQUARES.some((sq) => {
            const p = probeBoard[sq];
            return p?.kind === 'anime' && p.color === winner && p.characterId === 'dio';
          });

        const targetColor = winner === 'w' ? 'b' : 'w';
        const targetKingSq = findRoyalKingSquare(probeBoard, targetColor) ?? ('e8' as Square);

        if (dioOnSide) {
          triggerVfx(
            createVfxEvent(
              'checkmate_da',
              'dio',
              'CHECKMATE DA!',
              'ZA WARUDO! Zaman durdu ve şah mat edildi!',
              '#f59e0b',
              [targetKingSq],
              targetKingSq,
              targetKingSq
            )
          );
        } else {
          soundFx.playAbility('checkmate_da');
        }

        setTimeStopMovesRemaining(0);
        setInfiniteVoidTurnsRemaining(0);
        triggerBotDialogue(winner === 'b' ? 'win' : 'lose');
        if (!outcomeRecordedRef.current) {
          outcomeRecordedRef.current = true;
          const completedMissions = missions.filter((m) => m.completed);
          const usedWave24Char = Object.values(targetBoard).some(
            (p) => p?.kind === 'anime' && p.color === 'w' && WAVE24_ID_SET.has(p.characterId)
          );
          const reward = recordMatchOutcome(career, {
            winner,
            mode: gameMode,
            towerFloor: towerFloor ?? 0,
            botElo: activeBot.elo,
            abilitiesUsed: abilitiesUsedCount,
            enemiesDefeated: enemiesDefeatedCount,
            maxCombo,
            equippedRelicCount: equippedRelics.length,
            missionsCompleted: completedMissions.length,
            missionBonusGold: completedMissions.reduce((acc, m) => acc + m.rewardGold, 0),
            elixirsUsedInMatch: elixirsUsedThisMatch.length,
            bestSynergyInMatch: bestSynergyThisMatch,
            usedWave24Char,
          });
          setCareer(reward.nextProfile);
          saveCareerProfile(reward.nextProfile);
          setLastMatchRewards({
            xpEarned: reward.xpEarned,
            goldEarned: reward.goldEarned,
            leveledUp: reward.leveledUp,
            newlyUnlocked: reward.newlyUnlocked,
          });
          if (reward.newlyUnlocked.length > 0) {
            soundFx.playAchievementUnlock();
          }
        }
        setTimeout(() => {
          setGameOverInfo({
            winner,
            reason:
              winner === 'w'
                ? `${activeBot.name} (${activeBot.elo} ELO) şah mat edildi!`
                : `${activeBot.name} Şahını mat etti.`,
            dioCheckmate: dioOnSide && winner === 'w',
          });
          setScreenState('GAME_OVER');
        }, 720);
        return true;
      }

      if (probeStatus.isDraw || probeStatus.isStalemate) {
        setTimeStopMovesRemaining(0);
        setInfiniteVoidTurnsRemaining(0);
        if (!outcomeRecordedRef.current) {
          outcomeRecordedRef.current = true;
          const completedMissions = missions.filter((m) => m.completed);
          const usedWave24Char = Object.values(targetBoard).some(
            (p) => p?.kind === 'anime' && p.color === 'w' && WAVE24_ID_SET.has(p.characterId)
          );
          const reward = recordMatchOutcome(career, {
            winner: 'draw',
            mode: gameMode,
            towerFloor: towerFloor ?? 0,
            botElo: activeBot.elo,
            abilitiesUsed: abilitiesUsedCount,
            enemiesDefeated: enemiesDefeatedCount,
            maxCombo,
            equippedRelicCount: equippedRelics.length,
            missionsCompleted: completedMissions.length,
            missionBonusGold: completedMissions.reduce((acc, m) => acc + m.rewardGold, 0),
            elixirsUsedInMatch: elixirsUsedThisMatch.length,
            bestSynergyInMatch: bestSynergyThisMatch,
            usedWave24Char,
          });
          setCareer(reward.nextProfile);
          saveCareerProfile(reward.nextProfile);
          setLastMatchRewards({
            xpEarned: reward.xpEarned,
            goldEarned: reward.goldEarned,
            leveledUp: reward.leveledUp,
            newlyUnlocked: reward.newlyUnlocked,
          });
        }
        setGameOverInfo({
          winner: 'draw',
          reason: probeStatus.isStalemate
            ? 'Pat (Stalemate) ile berabere!'
            : 'Beraberlik kuralı gerçekleşti.',
          dioCheckmate: false,
        });
        setScreenState('GAME_OVER');
        return true;
      }
      return false;
    },
    [
      triggerVfx,
      triggerBotDialogue,
      activeBot.name,
      activeBot.elo,
      missions,
      career,
      gameMode,
      towerFloor,
      abilitiesUsedCount,
      enemiesDefeatedCount,
      maxCombo,
      equippedRelics.length,
      elixirsUsedThisMatch.length,
      bestSynergyThisMatch,
    ]
  );

  const tickCooldowns = (prev: Record<string, number>): Record<string, number> => {
    const next: Record<string, number> = {};
    for (const [k, v] of Object.entries(prev)) {
      if (v > 1) next[k] = v - 1;
    }
    return next;
  };

  // Finalize a player's move or ability
  const commitPlayerAction = useCallback(
    (params: {
      nextBoard: BoardPlacementMap;
      nextCastlingMask: string;
      nextMarkers?: BoardMarker[];
      logEntry: MoveLogEntry;
      energyDelta: number;
      nextDomains: ActiveDomain[];
      nextStunned: StunnedSquare[];
      newCooldown?: { key: string; turns: number };
      consumeFreeze?: boolean;
      newTimeStopMoves?: number;
      newInfiniteVoidTurns?: number;
      capturedList?: BoardPiece[];
      moveHighlight?: { from: Square; to: Square };
      usedDio?: boolean;
    }) => {
      const {
        nextBoard,
        nextCastlingMask,
        nextMarkers,
        logEntry,
        energyDelta,
        nextDomains,
        nextStunned,
        newCooldown,
        consumeFreeze,
        newTimeStopMoves,
        newInfiniteVoidTurns,
        capturedList,
        moveHighlight,
        usedDio = false,
      } = params;

      let remainingTimeStop = timeStopMovesRemaining;
      let remainingVoid = infiniteVoidTurnsRemaining;

      if (typeof newTimeStopMoves === 'number' && newTimeStopMoves > 0) {
        remainingTimeStop = newTimeStopMoves;
      } else if (consumeFreeze && remainingTimeStop > 0) {
        remainingTimeStop = remainingTimeStop - 1;
      }

      if (typeof newInfiniteVoidTurns === 'number' && newInfiniteVoidTurns > 0) {
        remainingVoid = newInfiniteVoidTurns;
      } else if (consumeFreeze && remainingVoid > 0) {
        remainingVoid = remainingVoid - 1;
      }

      // If Infinite Void just ended, clear the infinite_void domain & its freeze stuns so Black can resume
      let finalDomains = nextDomains;
      let finalStunned = nextStunned;
      if (consumeFreeze && remainingVoid === 0 && infiniteVoidTurnsRemaining > 0) {
        finalDomains = nextDomains.filter((d) => d.type !== 'infinite_void');
        finalStunned = nextStunned.filter((s) => s.reason !== 'infinite_void');
      }

      const isCheckmateForBlack = getBoardGameStatus(nextBoard, 'b', nextCastlingMask).isCheckmate;

      const freezeActive = remainingTimeStop > 0 || remainingVoid > 0;
      const resolvedTurn: Color = freezeActive && !isCheckmateForBlack ? 'w' : 'b';

      const kills = capturedList?.length ?? 0;
      const comboBonusCe =
        (powerMode === 'balanced' && kills >= 4
          ? 2
          : powerMode === 'balanced' && kills >= 2
          ? 1
          : 0) + (kills >= 2 && equippedRelics.includes('shadow_bell') ? 2 : 0);

      // Relic passives on every player action
      const playerTurnNumber = Math.floor(moveLog.length / 2) + 1;
      const hasSunCore = equippedRelics.includes('sun_core');
      const hasFateDice = equippedRelics.includes('fate_dice') && playerTurnNumber % 4 === 0;
      const hasIronSeal = equippedRelics.includes('iron_seal') && playerTurnNumber <= 5;
      const hasVampire = equippedRelics.includes('vampire_chalice') && kills > 0;
      const hasInfinityMirror = equippedRelics.includes('infinity_mirror') && playerTurnNumber % 3 === 0;
      const hasTemporalCatalyst = equippedRelics.includes('temporal_catalyst') && playerTurnNumber % 5 === 0;
      const relicBonusCe =
        (hasSunCore ? 1 : 0) +
        (hasIronSeal ? 1 : 0) +
        (hasVampire ? 1 : 0) +
        (hasFateDice ? 2 : 0) +
        (hasInfinityMirror ? 1 : 0) +
        (hasTemporalCatalyst ? 2 : 0);

      // Chaos Arena dynamic event every 3 player moves
      let workingBoard = nextBoard;
      let workingStunned = finalStunned;
      let workingMarkers = nextMarkers ?? markers;
      let eventEnergyDelta = 0;
      let eventResetCd = false;

      if (gameMode === 'chaos_arena' && playerTurnNumber % 3 === 0) {
        const picked = pickRandomArenaEvent(lastArenaEventId);
        const evRes = applyArenaEvent(
          picked.id,
          workingBoard,
          workingStunned,
          workingMarkers,
          capturedByBlack
        );
        workingBoard = evRes.nextBoard;
        workingStunned = evRes.nextStunned;
        workingMarkers = evRes.nextMarkers;
        eventEnergyDelta = evRes.playerEnergyDelta;
        eventResetCd = evRes.resetCooldowns;
        if (evRes.botEnergyDelta !== 0) {
          setBotEnergy((e) => Math.max(0, Math.min(10, e + evRes.botEnergyDelta)));
        }
        if (evRes.resurrectedFromBlackCapIndex !== null) {
          const revIdx = evRes.resurrectedFromBlackCapIndex;
          setCapturedByBlack((prev) => prev.filter((_, idx) => idx !== revIdx));
        }
        setLastArenaEventId(picked.id);
        soundFx.playArenaEvent();
        pushSystemBanner(`⚡ ${picked.name.toUpperCase()}`, evRes.bannerText, picked.accentColor);
      } else if (hasTemporalCatalyst) {
        soundFx.playRelicProc();
        pushSystemBanner('⏳ ZAMAN KATALİZÖRÜ', '+2 CE enerji yüklendi!', '#a855f7');
      } else if (hasFateDice) {
        soundFx.playRelicProc();
        pushSystemBanner('🎲 KADER ZARI', '+2 CE ve 1 bekleme süresi sıfırlandı!', '#c084fc');
      } else if (hasInfinityMirror) {
        soundFx.playRelicProc();
        pushSystemBanner('🪞 SONSUZLUK AYNASI', '+1 CE ve en uzun bekleme -1 tur kısaldı!', '#38bdf8');
      }

      // Live Quest Duel mission evaluation
      let missionBonusCe = 0;
      const nextAbilitiesCount = abilitiesUsedCount + (logEntry.isAbility ? 1 : 0);
      const nextKillsTotal = enemiesDefeatedCount + kills;
      const nextMaxCombo = Math.max(maxCombo, kills);
      const nextChecksCount =
        checksGivenCount + (getBoardGameStatus(workingBoard, 'b', nextCastlingMask).inCheck ? 1 : 0);
      if (getBoardGameStatus(workingBoard, 'b', nextCastlingMask).inCheck) {
        setChecksGivenCount(nextChecksCount);
      }
      if (gameMode === 'quest_duel' && missions.length > 0) {
        const evalRes = evaluateMissions(missions, {
          abilitiesUsed: nextAbilitiesCount,
          enemiesDefeated: nextKillsTotal,
          maxCombo: nextMaxCombo,
          playerMoves: playerTurnNumber,
          checksGiven: nextChecksCount,
        });
        if (evalRes.newlyCompleted.length > 0) {
          missionBonusCe = evalRes.newlyCompleted.reduce((acc, m) => acc + m.rewardCe, 0);
          soundFx.playMissionComplete();
          const first = evalRes.newlyCompleted[0];
          pushSystemBanner(
            `🏆 GÖREV TAMAMLANDI!`,
            `${first.label} (+${first.rewardCe} CE · +${first.rewardGold} Altın)`,
            '#10b981'
          );
        }
        setMissions(evalRes.nextMissions);
      }

      setBoard(workingBoard);
      setTurn(resolvedTurn);
      setCastlingMask(nextCastlingMask);
      if (nextMarkers || gameMode === 'chaos_arena') setMarkers(workingMarkers);
      setTimeStopMovesRemaining(remainingTimeStop);
      setInfiniteVoidTurnsRemaining(remainingVoid);
      setPlayerEnergy((e) =>
        Math.max(
          0,
          Math.min(
            energyCap,
            e + energyDelta + comboBonusCe + relicBonusCe + eventEnergyDelta + missionBonusCe
          )
        )
      );
      setActiveDomains(finalDomains);
      setStunnedSquares(workingStunned);
      setSelectedSquare(null);
      setActiveAbility(null);
      if (moveHighlight) setLastMove(moveHighlight);
      if (kills > 0 && capturedList) {
        setCapturedByWhite((prev) => [...prev, ...capturedList]);
        setEnemiesDefeatedCount((prev) => prev + kills);
        setMaxCombo((prev) => Math.max(prev, kills));
        if (kills >= 2) {
          setComboBanner({ count: kills, bonusCe: comboBonusCe });
          setTimeout(() => {
            setComboBanner((cur) => (cur?.count === kills ? null : cur));
          }, 1900);
        }
      }
      setMoveLog((prev) => [...prev, logEntry]);

      setCooldowns((prev) => {
        if (eventResetCd) return {};
        const ticked = consumeFreeze && freezeActive ? { ...prev } : tickCooldowns(prev);
        if (hasFateDice) {
          const keys = Object.keys(ticked);
          if (keys.length > 0) delete ticked[keys[0]];
        }
        if (hasInfinityMirror) {
          let maxKey: string | null = null;
          let maxVal = 0;
          for (const [k, v] of Object.entries(ticked)) {
            if (v > maxVal) {
              maxVal = v;
              maxKey = k;
            }
          }
          if (maxKey) {
            if (maxVal <= 1) delete ticked[maxKey];
            else ticked[maxKey] = maxVal - 1;
          }
        }
        if (newCooldown && newCooldown.turns > 0) {
          const reduced = equippedRelics.includes('hourglass')
            ? Math.max(1, newCooldown.turns - 1)
            : newCooldown.turns;
          ticked[newCooldown.key] = reduced;
        }
        return ticked;
      });

      checkAndTriggerGameOver(workingBoard, resolvedTurn, nextCastlingMask, 'w', usedDio);
    },
    [
      timeStopMovesRemaining,
      infiniteVoidTurnsRemaining,
      powerMode,
      checkAndTriggerGameOver,
      equippedRelics,
      moveLog.length,
      gameMode,
      lastArenaEventId,
      markers,
      capturedByBlack,
      pushSystemBanner,
      abilitiesUsedCount,
      enemiesDefeatedCount,
      maxCombo,
      checksGivenCount,
      missions,
      energyCap,
    ]
  );

  // Execute a normal chess / anime movement by player
  const executePlayerChessMove = useCallback(
    (from: Square, to: Square, promotion?: 'q' | 'r' | 'b' | 'n') => {
      const movingPiece = board[from];
      if (!movingPiece) return;

      pushUndoSnapshot();
      const currentMoveNumber = Math.floor(moveLog.length / 2) + 1;
      const moveRes = executeNormalMoveOnBoard(
        board,
        turn,
        from,
        to,
        promotion || 'q',
        castlingMask,
        markers,
        currentMoveNumber
      );
      if (!moveRes.ok) return;

      if (moveRes.passiveVfx) {
        triggerVfx(
          createVfxEvent(
            moveRes.passiveVfx.vfxType,
            moveRes.passiveVfx.characterId,
            moveRes.passiveVfx.title,
            moveRes.passiveVfx.subtitle,
            moveRes.passiveVfx.color,
            moveRes.passiveVfx.affectedSquares,
            from,
            to
          )
        );
      } else if (moveRes.capturedPiece) {
        soundFx.playCapture();
      } else if (moveRes.isCheck) {
        soundFx.playCheck();
      } else {
        soundFx.playMove();
      }

      const tick = tickDomainsAndStuns(moveRes.nextBoard, activeDomains, stunnedSquares, 'w');
      const markerTick = tickMarkersAndInfections(tick.nextBoard, moveRes.nextMarkers, 'w');
      let nextStunned = tick.nextStunned;
      if (moveRes.iceFrozenSquares.length > 0) {
        nextStunned = nextStunned.filter((s) => s.reason !== 'red_death_ice');
        for (const sq of moveRes.iceFrozenSquares) {
          nextStunned.push({ square: sq, turnsRemaining: 2, reason: 'red_death_ice' });
        }
      }
      if (moveRes.extraStunnedSquares.length > 0) {
        nextStunned = [...nextStunned, ...moveRes.extraStunnedSquares];
      }
      if (markerTick.stunnedFromMarkers.length > 0) {
        nextStunned = [...nextStunned, ...markerTick.stunnedFromMarkers];
      }

      const capturedList: BoardPiece[] = [];
      if (moveRes.capturedPiece) capturedList.push(moveRes.capturedPiece);
      for (const b of moveRes.bonusCapturedPieces) capturedList.push(b.piece);
      if (tick.shrineVictim) capturedList.push(tick.shrineVictim.piece);

      const blackVictimsFromTick: BoardPiece[] = [];
      for (const v of markerTick.victims) {
        if (v.piece.color === 'b') capturedList.push(v.piece);
        else blackVictimsFromTick.push(v.piece);
      }
      if (moveRes.defenderCapturedPieces.length > 0 || blackVictimsFromTick.length > 0) {
        setCapturedByBlack((prev) => [
          ...prev,
          ...moveRes.defenderCapturedPieces.map((d) => d.piece),
          ...blackVictimsFromTick,
        ]);
      }

      const activeSyn = getActiveTeamSynergy(markerTick.nextBoard, 'w');
      const playerSynergyBonus =
        (activeSyn?.bonusCe ?? 0) +
        (activeSyn && equippedRelics.includes('lightning_crown') ? 1 : 0) +
        (activeSyn && equippedRelics.includes('sovereign_crest') ? 2 : 0);
      const energyGain =
        (capturedList.length > 0 || moveRes.isCheck ? 2 : 1) +
        markerTick.beaconEnergyBonus +
        playerSynergyBonus +
        (equippedRelics.includes('thunder_boots') ? 1 : 0);

      if (moveRes.isCheck) {
        triggerBotDialogue('playerCheck');
      } else if (capturedList.length > 0) {
        triggerBotDialogue('playerCapture');
      }

      if (moveRes.cooldownPenaltyToAdd && moveRes.cooldownPenaltyToAdd > 0) {
        setCooldowns((prev) => ({
          ...prev,
          dark_lord_vira_spikes: (prev.dark_lord_vira_spikes || 0) + moveRes.cooldownPenaltyToAdd!,
          dark_lord_vira_control: (prev.dark_lord_vira_control || 0) + moveRes.cooldownPenaltyToAdd!,
          necromancer_necro_revive_rotten:
            (prev.necromancer_necro_revive_rotten || 0) + moveRes.cooldownPenaltyToAdd!,
          necromancer_necro_soul_attack:
            (prev.necromancer_necro_soul_attack || 0) + moveRes.cooldownPenaltyToAdd!,
        }));
      }

      commitPlayerAction({
        nextBoard: markerTick.nextBoard,
        nextCastlingMask: moveRes.nextCastlingMask,
        nextMarkers: markerTick.nextMarkers,
        logEntry: {
          id: Date.now(),
          turnNumber: currentMoveNumber,
          color: 'w',
          notation: moveRes.san,
          actorName: moveRes.actorName,
        },
        energyDelta: energyGain,
        nextDomains: tick.nextDomains,
        nextStunned,
        consumeFreeze: timeStopMovesRemaining > 0 || infiniteVoidTurnsRemaining > 0,
        newTimeStopMoves: moveRes.grantsExtraMoves,
        capturedList,
        moveHighlight: { from, to },
        usedDio: movingPiece.kind === 'anime' && movingPiece.characterId === 'dio',
      });
    },
    [
      board,
      turn,
      castlingMask,
      markers,
      pushUndoSnapshot,
      triggerVfx,
      triggerBotDialogue,
      activeDomains,
      stunnedSquares,
      moveLog.length,
      timeStopMovesRemaining,
      infiniteVoidTurnsRemaining,
      equippedRelics,
      commitPlayerAction,
    ]
  );

  // Execute an anime ability by player
  const executePlayerAbility = useCallback(
    (casterSquare: Square, targetSquare: Square, ability: AbilityDefinition) => {
      const piece = board[casterSquare];
      if (!piece || piece.kind !== 'anime') return;

      pushUndoSnapshot();
      const charId = piece.characterId;
      const char = CHARACTERS[charId];
      if (!char) return;
      const keepTurn =
        ability.id === 'za_warudo' ||
        ability.id === 'infinite_void' ||
        ability.id === 'domain_expansion_gotb' ||
        timeStopMovesRemaining > 1 ||
        infiniteVoidTurnsRemaining > 1;

      const sim = simulateAbilityOnBoard(
        board,
        casterSquare,
        targetSquare,
        ability,
        'w',
        keepTurn,
        markers
      );
      if (!sim.ok) return;

      const isSelfFreezeCast =
        ability.id === 'za_warudo' ||
        ability.id === 'infinite_void' ||
        ability.id === 'domain_expansion_gotb' ||
        ability.id === 'mutated_acid_surge';
      const tick = isSelfFreezeCast
        ? { nextBoard: sim.nextBoard, nextDomains: activeDomains, nextStunned: stunnedSquares }
        : tickDomainsAndStuns(sim.nextBoard, activeDomains, stunnedSquares, 'w');
      const markerTick = isSelfFreezeCast
        ? { nextBoard: tick.nextBoard, nextMarkers: sim.nextMarkers, victims: [], stunnedFromMarkers: [], beaconEnergyBonus: 0 }
        : tickMarkersAndInfections(tick.nextBoard, sim.nextMarkers, 'w');

      const mergedDomains = sim.domainToAdd
        ? [...tick.nextDomains, sim.domainToAdd]
        : tick.nextDomains;
      let baseStunned = sim.clearIceReason
        ? tick.nextStunned.filter((s) => s.reason !== 'red_death_ice')
        : tick.nextStunned;
      if (sim.clearCasterStun) {
        baseStunned = baseStunned.filter(
          (s) => !(s.square === casterSquare && s.reason === 'sniper_recoil')
        );
      }
      const mergedStunned = [...baseStunned, ...sim.stunnedToAdd, ...markerTick.stunnedFromMarkers];

      if (ability.id === 'table_flip') {
        setFlippedSquares(new Set(sim.affectedSquares));
        setTimeout(() => setFlippedSquares(new Set()), 560);
      }

      triggerVfx(
        createVfxEvent(
          ability.vfxType,
          charId,
          ability.name,
          sim.summaryText,
          ability.accentColor,
          sim.affectedSquares,
          casterSquare,
          targetSquare
        )
      );

      setAbilitiesUsedCount((c) => c + 1);

      if (isSelfFreezeCast) {
        triggerBotDialogue('timeFreeze');
      } else if (sim.capturedPieces.length > 0 || sim.stunnedToAdd.length > 0) {
        triggerBotDialogue('abilityHit');
      }

      const useFreeBlade = equippedRelics.includes('crimson_blade') && !crimsonBladeUsed;
      if (useFreeBlade) {
        setCrimsonBladeUsed(true);
        soundFx.playRelicProc();
        pushSystemBanner('⚔️ KIZIL KILIÇ', 'İlk özel gücün 0 CE (ücretsiz) harcadı!', '#ef4444');
      }
      const cost = powerMode === 'unlimited' || useFreeBlade ? 0 : ability.cost;
      const capturedList = sim.capturedPieces.map((c) => c.piece);
      for (const v of markerTick.victims) {
        if (v.piece.color === 'b') capturedList.push(v.piece);
      }
      const comboRefund =
        powerMode === 'balanced'
          ? capturedList.length >= 3
            ? 2
            : capturedList.length === 2
            ? 1
            : 0
          : 0;
      const cooldownPenalty = piece.cooldownPenalty ?? 0;

      // Arcane Orb relic: every 2nd ability freezes 1 random enemy piece
      let extraArcaneStun: StunnedSquare[] = [];
      if (equippedRelics.includes('arcane_orb') && (abilitiesUsedCount + 1) % 2 === 0) {
        const enemies = ALL_SQUARES.filter((sq) => {
          const ep = markerTick.nextBoard[sq];
          return ep && ep.color === 'b' && !(ep.kind === 'chess' && ep.type === 'k');
        });
        if (enemies.length > 0) {
          const picked = enemies[Math.floor(Math.random() * enemies.length)];
          extraArcaneStun = [{ square: picked, turnsRemaining: 2, reason: 'time_stop' }];
          soundFx.playRelicProc();
          pushSystemBanner('🔮 BÜYÜCÜ KÜRESİ', `${picked.toUpperCase()} rakip taşı donduruldu!`, '#818cf8');
        }
      }

      const voidGrimoireRefund =
        equippedRelics.includes('void_grimoire') && capturedList.length > 0 ? 1 : 0;
      const abilitySovereignCe =
        equippedRelics.includes('sovereign_crest') && getActiveTeamSynergy(markerTick.nextBoard, 'w') ? 2 : 0;

      commitPlayerAction({
        nextBoard: markerTick.nextBoard,
        nextCastlingMask: castlingMask,
        nextMarkers: markerTick.nextMarkers,
        logEntry: {
          id: Date.now(),
          turnNumber: Math.floor(moveLog.length / 2) + 1,
          color: 'w',
          notation: targetSquare,
          actorName: char.name,
          isAbility: true,
          abilityName:
            comboRefund > 0 ? `${ability.name} (+${comboRefund} Kombo CE)` : ability.name,
        },
        energyDelta: -cost + markerTick.beaconEnergyBonus + comboRefund + voidGrimoireRefund + abilitySovereignCe,
        nextDomains: mergedDomains,
        nextStunned: [...mergedStunned, ...extraArcaneStun],
        newCooldown: { key: `${charId}_${ability.id}`, turns: ability.cooldownTurns + cooldownPenalty },
        consumeFreeze: !isSelfFreezeCast && (timeStopMovesRemaining > 0 || infiniteVoidTurnsRemaining > 0),
        newTimeStopMoves: sim.grantsTimeStopMoves,
        newInfiniteVoidTurns: sim.grantsInfiniteVoidTurns,
        capturedList,
        moveHighlight: { from: casterSquare, to: targetSquare },
        usedDio: charId === 'dio',
      });
    },
    [
      board,
      castlingMask,
      markers,
      pushUndoSnapshot,
      timeStopMovesRemaining,
      infiniteVoidTurnsRemaining,
      activeDomains,
      stunnedSquares,
      triggerVfx,
      triggerBotDialogue,
      powerMode,
      moveLog.length,
      equippedRelics,
      crimsonBladeUsed,
      abilitiesUsedCount,
      pushSystemBanner,
      commitPlayerAction,
    ]
  );

  // Rotate Sniper King's rifle aim manually without spending a turn
  const handleSetSniperAimAngle = useCallback(
    (angleDeg: number) => {
      if (!selectedSquare || screenState !== 'PLAYING' || isBotThinking) return;
      const norm = ((Math.round(angleDeg) % 360) + 360) % 360;
      setBoard((prev) => {
        const cur = prev[selectedSquare];
        if (!cur || cur.kind !== 'anime' || cur.characterId !== 'sniper_king') return prev;
        return {
          ...prev,
          [selectedSquare]: { ...cur, sniperAimAngle: norm },
        };
      });
    },
    [selectedSquare, screenState, isBotThinking]
  );

  // Handle ability button click in bottom dock
  const handleSelectAbility = useCallback(
    (ability: AbilityDefinition) => {
      if (!selectedSquare || isBotThinking || screenState !== 'PLAYING') return;
      if (ability.targetType === 'instant') {
        executePlayerAbility(selectedSquare, selectedSquare, ability);
        return;
      }

      const selPiece = board[selectedSquare];
      if (selPiece?.kind === 'anime' && selPiece.characterId === 'sniper_king') {
        const aimAngle =
          typeof selPiece.sniperAimAngle === 'number'
            ? selPiece.sniperAimAngle
            : selPiece.color === 'b'
            ? 180
            : 0;
        const aimInfo = getSniperAimInfo(board, selectedSquare, aimAngle, playerColor);
        const cd = cooldowns[`${selPiece.characterId as string}_${ability.id as string}`] || 0;
        const val = getValidAbilityTargets(
          board,
          turn,
          selectedSquare,
          ability,
          playerEnergy,
          powerMode,
          cd,
          markers,
          stunnedSquares
        );
        if (
          ability.id === 'sniper_shot' &&
          aimInfo.lockedTargetSquare &&
          val.validTargets.includes(aimInfo.lockedTargetSquare)
        ) {
          executePlayerAbility(selectedSquare, aimInfo.lockedTargetSquare, ability);
          return;
        }
        if (
          ability.id === 'sniper_piercing_shot' &&
          aimInfo.pierceHasEnemy &&
          aimInfo.pierceRayTargetSquare &&
          val.validTargets.includes(aimInfo.pierceRayTargetSquare)
        ) {
          executePlayerAbility(selectedSquare, aimInfo.pierceRayTargetSquare, ability);
          return;
        }
      }

      setActiveAbility(ability);
    },
    [
      selectedSquare,
      isBotThinking,
      screenState,
      executePlayerAbility,
      board,
      playerColor,
      cooldowns,
      turn,
      playerEnergy,
      powerMode,
      markers,
      stunnedSquares,
    ]
  );

  // Keyboard shortcuts: Enter/Space on Title, 1-4 Abilities, Esc/P Pause, M Mute
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isEditorOpen) return;
      const targetTag = e.target instanceof HTMLElement ? e.target.tagName : '';
      if (targetTag === 'INPUT' || targetTag === 'TEXTAREA' || targetTag === 'SELECT') return;

      if (screenState === 'TITLE' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        if (document.activeElement instanceof HTMLElement) {
          document.activeElement.blur();
        }
        resetMatch();
        return;
      }

      if (
        screenState === 'PLAYING' &&
        !isBotThinking &&
        !pendingPromotion &&
        turn === playerColor &&
        (e.key === '1' || e.key === '2' || e.key === '3' || e.key === '4')
      ) {
        if (!selectedSquare) return;
        const selPiece = board[selectedSquare];
        if (!selPiece || selPiece.kind !== 'anime' || selPiece.color !== playerColor) return;
        const idx = Number(e.key) - 1;
        const char = CHARACTERS[selPiece.characterId];
        if (!char) return;
        const ab = char.abilities?.[idx];
        if (!ab) return;
        const cd = cooldowns[`${char.id as string}_${ab.id as string}`] || 0;
        const val = getValidAbilityTargets(
          board,
          turn,
          selectedSquare,
          ab,
          playerEnergy,
          powerMode,
          cd,
          markers,
          stunnedSquares
        );
        if (val.validTargets.length > 0) {
          e.preventDefault();
          if (activeAbility?.id === ab.id) {
            setActiveAbility(null);
          } else {
            handleSelectAbility(ab);
          }
        }
        return;
      }

      if (
        (e.key === 'Escape' || e.key.toLowerCase() === 'p') &&
        (screenState === 'PLAYING' || screenState === 'PAUSED')
      ) {
        if (activeAbility) {
          setActiveAbility(null);
          return;
        }
        e.preventDefault();
        setScreenState((s) => (s === 'PLAYING' ? 'PAUSED' : 'PLAYING'));
      }
      if (e.key.toLowerCase() === 'm') {
        setMuted((prev) => {
          const next = !prev;
          soundFx.setMuted(next);
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    screenState,
    isEditorOpen,
    isBotThinking,
    pendingPromotion,
    turn,
    playerColor,
    selectedSquare,
    board,
    cooldowns,
    playerEnergy,
    powerMode,
    markers,
    stunnedSquares,
    activeAbility,
    resetMatch,
    handleSelectAbility,
  ]);

  // Legal normal moves for currently selected square
  const currentMoveNumber = Math.floor(moveLog.length / 2) + 1;
  const legalMovesForSelected = useMemo(() => {
    if (!selectedSquare || turn !== playerColor) return new Map<Square, BoardMove[]>();
    const legal = getLegalMovesForBoard(
      board,
      turn,
      stunnedSquares,
      selectedSquare,
      castlingMask,
      currentMoveNumber
    );
    const map = new Map<Square, BoardMove[]>();
    for (const m of legal) {
      if (
        (timeStopMovesRemaining > 0 || infiniteVoidTurnsRemaining > 0) &&
        isSquareRoyalKing(board, m.to)
      ) {
        continue;
      }
      const arr = map.get(m.to) || [];
      arr.push(m);
      map.set(m.to, arr);
    }
    return map;
  }, [
    selectedSquare,
    board,
    turn,
    castlingMask,
    currentMoveNumber,
    playerColor,
    stunnedSquares,
    timeStopMovesRemaining,
    infiniteVoidTurnsRemaining,
  ]);

  const legalMoveTargets = useMemo(() => new Set(legalMovesForSelected.keys()), [legalMovesForSelected]);

  // Valid ability target squares when targeting
  const abilityTargets = useMemo(() => {
    if (!selectedSquare || !activeAbility) return new Set<Square>();
    const p = board[selectedSquare];
    if (!p || p.kind !== 'anime') return new Set<Square>();
    const cd = cooldowns[`${p.characterId as string}_${activeAbility.id as string}`] || 0;
    const res = getValidAbilityTargets(
      board,
      turn,
      selectedSquare,
      activeAbility,
      playerEnergy,
      powerMode,
      cd,
      markers,
      stunnedSquares
    );
    return new Set(res.validTargets);
  }, [selectedSquare, activeAbility, board, turn, cooldowns, playerEnergy, powerMode, markers, stunnedSquares]);

  const handleSquareClick = (sq: Square) => {
    if (screenState !== 'PLAYING' || isBotThinking || turn !== playerColor) return;

    // 1. If targeting an anime ability, check if clicked square is a valid target
    if (activeAbility && selectedSquare) {
      if (abilityTargets.has(sq)) {
        executePlayerAbility(selectedSquare, sq, activeAbility);
        return;
      }
      const clickedPiece = board[sq];
      if (clickedPiece && clickedPiece.color === playerColor) {
        setSelectedSquare(sq);
        setActiveAbility(null);
        return;
      }
      setActiveAbility(null);
      return;
    }

    // 2. Normal movement destination
    if (selectedSquare && legalMovesForSelected.has(sq)) {
      const movesToSq = legalMovesForSelected.get(sq)!;
      const movingPiece = board[selectedSquare];
      if (movingPiece?.kind === 'chess' && movingPiece.type === 'p' && movesToSq.some((m) => m.promotion)) {
        setPendingPromotion({ from: selectedSquare, to: sq });
        return;
      }
      executePlayerChessMove(selectedSquare, sq);
      return;
    }

    // 3. Select / Deselect own piece
    const piece = board[sq];
    if (piece && piece.color === playerColor) {
      if (selectedSquare === sq) {
        setSelectedSquare(null);
      } else {
        setSelectedSquare(sq);
        setActiveAbility(null);
      }
    } else {
      setSelectedSquare(null);
      setActiveAbility(null);
    }
  };

  // Bot Turn Execution (Stockfish + Optional Standalone Anime Powers)
  useEffect(() => {
    if (screenState !== 'PLAYING') return;
    if (turn !== botColor) return;
    if (timeStopMovesRemaining > 0 || infiniteVoidTurnsRemaining > 0) return;
    if (chessStatus.isGameOver) return;

    setIsBotThinking(true);
    botTimerRef.current = setTimeout(async () => {
      try {
        const botInCheck = isSideKingInCheck(board, 'b');

        // Optional tactical Bot Anime Power from standalone black anime pieces
        if (botPowersEnabled && !botInCheck && botEnergy >= 4 && Math.random() < activeBot.abilityRate) {
          const animeSquares = ALL_SQUARES.filter((sq) => {
            const p = board[sq];
            return p?.kind === 'anime' && p.color === 'b';
          });
          for (const sq of animeSquares) {
            const p = board[sq];
            if (!p || p.kind !== 'anime') continue;
            const char = CHARACTERS[p.characterId];
            if (!char) continue;
            const offensive = char.abilities?.find(
              (a) =>
                (a.targetType === 'enemy_piece' || a.targetType === 'zone_3x3' || a.targetType === 'zone_5x5') &&
                a.cost <= botEnergy
            );
            if (!offensive) continue;
            const val = getValidAbilityTargets(board, 'b', sq, offensive, botEnergy, 'balanced', 0, markers, stunnedSquares);
            if (val.validTargets.length > 0) {
              const targetSq = val.validTargets[Math.floor(Math.random() * val.validTargets.length)];
              const sim = simulateAbilityOnBoard(board, sq, targetSq, offensive, 'b', false, markers);
              if (sim.ok && sim.capturedPieces.length > 0) {
                const tick = tickDomainsAndStuns(sim.nextBoard, activeDomains, stunnedSquares, 'b');
                const nextDomains = sim.domainToAdd
                  ? [...tick.nextDomains, sim.domainToAdd]
                  : tick.nextDomains;
                const nextStunned = [...tick.nextStunned, ...sim.stunnedToAdd];

                triggerVfx(
                  createVfxEvent(
                    offensive.vfxType,
                    char.id,
                    `${char.name}: ${offensive.name}`,
                    sim.summaryText,
                    offensive.accentColor,
                    sim.affectedSquares,
                    sq,
                    targetSq
                  )
                );

                setBoard(tick.nextBoard);
                setTurn('w');
                setBotEnergy((e) => Math.max(0, e - offensive.cost));
                setActiveDomains(nextDomains);
                setStunnedSquares(nextStunned);
                setMarkers(sim.nextMarkers);
                setCapturedByBlack((prev) => [
                  ...prev,
                  ...sim.capturedPieces.map((c) => c.piece),
                ]);
                setLastMove({ from: sq, to: targetSq });
                setMoveLog((prev) => [
                  ...prev,
                  {
                    id: Date.now(),
                    turnNumber: Math.floor(prev.length / 2) + 1,
                    color: 'b',
                    notation: targetSq,
                    actorName: char.name,
                    isAbility: true,
                    abilityName: offensive.name,
                  },
                ]);
                triggerBotDialogue('abilityHit');
                setIsBotThinking(false);
                checkAndTriggerGameOver(tick.nextBoard, 'w', castlingMask, 'b', char.id === 'dio');
                return;
              }
            }
          }
        }

        // Standard Stockfish Move filtered by unstunned pieces & anime step ranges
        const botMoveNumber = Math.floor(moveLog.length / 2) + 1;
        const allowedMoves = getLegalMovesForBoard(
          board,
          'b',
          stunnedSquares,
          undefined,
          castlingMask,
          botMoveNumber
        );
        if (allowedMoves.length === 0) {
          const tick = tickDomainsAndStuns(board, activeDomains, stunnedSquares, 'b');
          const markerTick = tickMarkersAndInfections(tick.nextBoard, markers, 'b');
          setBoard(markerTick.nextBoard);
          setMarkers(markerTick.nextMarkers);
          setTurn('w');
          setActiveDomains(tick.nextDomains);
          setStunnedSquares([...tick.nextStunned, ...markerTick.stunnedFromMarkers]);
          setMoveLog((prev) => [
            ...prev,
            {
              id: Date.now(),
              turnNumber: botMoveNumber,
              color: 'b',
              notation: 'PAS (Dondu)',
              actorName: activeBot.name,
            },
          ]);
          triggerBotDialogue('timeFreeze');
          setIsBotThinking(false);
          return;
        }

        const prevEvalCp = evalCp ?? 0;
        const uciList = allowedMoves.map((m) => `${m.from}${m.to}${m.promotion ?? ''}`);
        const sfRes = await stockfishRef.current?.getBestMove({
          board,
          turn: 'b',
          castlingMask,
          difficulty: 'chunin',
          botOverride: {
            skill: activeBot.skill,
            depth: activeBot.depth,
            moveTimeMs: activeBot.moveTimeMs,
          },
          searchMoves: uciList,
          stunnedSquares,
        });

        const chosenUci = sfRes?.uciMove && uciList.includes(sfRes.uciMove) ? sfRes.uciMove : uciList[0];
        const stockfishBlundered =
          sfRes?.evalCp !== null && sfRes?.evalCp !== undefined && sfRes.evalCp - prevEvalCp >= 150;
        if (sfRes?.evalCp !== null && sfRes?.evalCp !== undefined) {
          setEvalCp(sfRes.evalCp);
        }

        const fromSq = chosenUci.slice(0, 2) as Square;
        const toSq = chosenUci.slice(2, 4) as Square;
        const promo = chosenUci.length > 4 ? (chosenUci[4] as 'q' | 'r' | 'b' | 'n') : undefined;

        const movingPiece = board[fromSq];
        const botMove = executeNormalMoveOnBoard(
          board,
          'b',
          fromSq,
          toSq,
          promo || 'q',
          castlingMask,
          markers,
          botMoveNumber
        );
        if (!botMove.ok) {
          setIsBotThinking(false);
          return;
        }

        if (botMove.passiveVfx) {
          triggerVfx(
            createVfxEvent(
              botMove.passiveVfx.vfxType,
              botMove.passiveVfx.characterId,
              botMove.passiveVfx.title,
              botMove.passiveVfx.subtitle,
              botMove.passiveVfx.color,
              botMove.passiveVfx.affectedSquares,
              fromSq,
              toSq
            )
          );
        } else if (botMove.capturedPiece) {
          soundFx.playCapture();
        } else if (botMove.isCheck) {
          soundFx.playCheck();
        } else {
          soundFx.playMove();
        }

        const tick = tickDomainsAndStuns(botMove.nextBoard, activeDomains, stunnedSquares, 'b');
        const markerTick = tickMarkersAndInfections(tick.nextBoard, botMove.nextMarkers, 'b');

        // Gotham's Rook Blunder Bonus: Stockfish eval blunder unlocks permanent Queen diagonals!
        if (stockfishBlundered) {
          for (const gSq of ALL_SQUARES) {
            const gp = markerTick.nextBoard[gSq];
            if (gp?.kind === 'anime' && gp.color === 'w' && gp.characterId === 'gotham_rook' && !gp.awakened) {
              markerTick.nextBoard[gSq] = { ...gp, awakened: true };
              if (!botMove.passiveVfx) {
                triggerVfx(
                  createVfxEvent(
                    'the_rook',
                    'gotham_rook',
                    'BLUNDER BONUSU!',
                    'Stockfish hata yaptı! Gotham Kalesi kalıcı çapraz Vezir hamlelerini açtı!',
                    '#facc15',
                    [gSq],
                    gSq,
                    gSq
                  )
                );
              }
            }
          }
        }

        let nextBotStunned = tick.nextStunned;
        if (botMove.iceFrozenSquares.length > 0) {
          nextBotStunned = nextBotStunned.filter((s) => s.reason !== 'red_death_ice');
          for (const sq of botMove.iceFrozenSquares) {
            nextBotStunned.push({ square: sq, turnsRemaining: 2, reason: 'red_death_ice' });
          }
        }
        if (botMove.extraStunnedSquares.length > 0) {
          nextBotStunned = [...nextBotStunned, ...botMove.extraStunnedSquares];
        }
        if (markerTick.stunnedFromMarkers.length > 0) {
          nextBotStunned = [...nextBotStunned, ...markerTick.stunnedFromMarkers];
        }

        const capList: BoardPiece[] = [];
        if (botMove.capturedPiece) capList.push(botMove.capturedPiece);
        for (const b of botMove.bonusCapturedPieces) capList.push(b.piece);
        if (tick.shrineVictim) {
          capList.push(tick.shrineVictim.piece);
          triggerVfx(
            createVfxEvent(
              'cleave',
              'sukuna',
              'Malevolent Shrine Kesimi!',
              `${tick.shrineVictim.square} karesindeki taş tapınak tarafından doğrandı!`,
              '#ef4444',
              [tick.shrineVictim.square],
              tick.shrineVictim.square,
              tick.shrineVictim.square
            )
          );
        }

        const whiteCapsFromTick: BoardPiece[] = [];
        for (const v of markerTick.victims) {
          if (v.piece.color === 'w') capList.push(v.piece);
          else whiteCapsFromTick.push(v.piece);
        }

        if (botMove.cooldownPenaltyToAdd && botMove.cooldownPenaltyToAdd > 0) {
          setCooldowns((prev) => ({
            ...prev,
            dark_lord_vira_spikes: (prev.dark_lord_vira_spikes || 0) + botMove.cooldownPenaltyToAdd!,
            dark_lord_vira_control: (prev.dark_lord_vira_control || 0) + botMove.cooldownPenaltyToAdd!,
            necromancer_necro_revive_rotten:
              (prev.necromancer_necro_revive_rotten || 0) + botMove.cooldownPenaltyToAdd!,
            necromancer_necro_soul_attack:
              (prev.necromancer_necro_soul_attack || 0) + botMove.cooldownPenaltyToAdd!,
          }));
        }

        // Phoenix Ash relic: resurrect the first captured anime piece next to the king!
        const finalBotBoard = markerTick.nextBoard;
        const survivingCaps: BoardPiece[] = [...capList];
        if (equippedRelics.includes('phoenix_ash') && !phoenixAshUsed) {
          const rev = makeRelicResurrectPiece(survivingCaps);
          const safeSq = getNextRelicSafeSquare(finalBotBoard, 'w');
          if (rev && safeSq) {
            finalBotBoard[safeSq] = rev.piece;
            survivingCaps.splice(rev.index, 1);
            setPhoenixAshUsed(true);
            soundFx.playRelicProc();
            pushSystemBanner(
              '🔥 ANKA KÜLÜ',
              `${getPieceDisplayName(rev.piece)} ${safeSq.toUpperCase()} karesine dirildi!`,
              '#f97316'
            );
          }
        }

        // Rune Shield relic: grant +3 CE and reset 1 cooldown when enemy gives check!
        if (botMove.isCheck && equippedRelics.includes('rune_shield') && !runeShieldUsed) {
          setRuneShieldUsed(true);
          setPlayerEnergy((e) => Math.min(energyCap, e + 3));
          setCooldowns((prev) => {
            const next = { ...prev };
            const firstKey = Object.keys(next)[0];
            if (firstKey) delete next[firstKey];
            return next;
          });
          soundFx.playRelicProc();
          pushSystemBanner('🛡️ RÜN KALKANI', 'Şah tehdidine karşı +3 CE ve 1 bekleme sıfırlandı!', '#2dd4bf');
        }

        setBoard(finalBotBoard);
        setTurn('w');
        if (botMove.grantsExtraMoves && botMove.grantsExtraMoves > 0) {
          setTimeStopMovesRemaining((prev) => Math.max(prev, 1 + botMove.grantsExtraMoves!));
        }
        setCastlingMask(botMove.nextCastlingMask);
        setMarkers(markerTick.nextMarkers);
        const botSynergyBonus = getActiveTeamSynergy(finalBotBoard, 'b')?.bonusCe ?? 0;
        const botRelicPenalty = equippedRelics.includes('dark_goblet') ? -1 : 0;
        setBotEnergy((e) =>
          Math.max(
            0,
            Math.min(
              10,
              e + (survivingCaps.length > 0 ? 2 : 1) + markerTick.beaconEnergyBonus + botSynergyBonus + botRelicPenalty
            )
          )
        );
        setActiveDomains(tick.nextDomains);
        setStunnedSquares(nextBotStunned);
        setLastMove({ from: fromSq, to: toSq });
        if (survivingCaps.length > 0) {
          setCapturedByBlack((prev) => [...prev, ...survivingCaps]);
        }
        if (botMove.defenderCapturedPieces.length > 0 || whiteCapsFromTick.length > 0) {
          setCapturedByWhite((prev) => [
            ...prev,
            ...botMove.defenderCapturedPieces.map((d) => d.piece),
            ...whiteCapsFromTick,
          ]);
        }
        setMoveLog((prev) => [
          ...prev,
          {
            id: Date.now(),
            turnNumber: Math.floor(prev.length / 2) + 1,
            color: 'b',
            notation: botMove.san,
            actorName: movingPiece ? getPieceDisplayName(movingPiece) : activeBot.name,
          },
        ]);

        if (botMove.isCheck) {
          triggerBotDialogue('botCheck');
        } else if (capList.length > 0) {
          triggerBotDialogue('botCapture');
        } else {
          triggerBotDialogue('botMove');
        }

        setIsBotThinking(false);
        checkAndTriggerGameOver(
          markerTick.nextBoard,
          'w',
          botMove.nextCastlingMask,
          'b',
          movingPiece?.kind === 'anime' && movingPiece.characterId === 'dio'
        );
      } catch {
        setIsBotThinking(false);
      }
    }, 450);

    return () => {
      if (botTimerRef.current) clearTimeout(botTimerRef.current);
    };
  }, [
    screenState,
    board,
    turn,
    castlingMask,
    markers,
    moveLog.length,
    evalCp,
    chessStatus.isGameOver,
    botColor,
    timeStopMovesRemaining,
    infiniteVoidTurnsRemaining,
    botPowersEnabled,
    botEnergy,
    activeDomains,
    stunnedSquares,
    activeBot,
    triggerVfx,
    triggerBotDialogue,
    checkAndTriggerGameOver,
    equippedRelics,
    phoenixAshUsed,
    runeShieldUsed,
    energyCap,
    pushSystemBanner,
  ]);

  const handleSaveLayout = (nextLayout: SavedBoardLayout) => {
    setSavedLayout(nextLayout);
    saveBoardLayout(nextLayout);
    if (screenState === 'PLAYING' || screenState === 'PAUSED') {
      resetMatch(nextLayout);
    } else {
      setBoard(cloneBoard(nextLayout.pieces));
    }
  };

  const handleSelectPreset = (presetId: string) => {
    const preset = LAYOUT_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    const nextLayout: SavedBoardLayout = {
      name: preset.name,
      boardThemeId: preset.boardThemeId,
      pieces: cloneBoard(preset.pieces),
    };
    setSavedLayout(nextLayout);
    saveBoardLayout(nextLayout);
    setBoard(cloneBoard(preset.pieces));
  };

  const handleRandomizeSquad = () => {
    const generated = generateRandomTeamBoard({ themeMode: 'mixed', includeBlackAnime: false });
    const heroNames = (['a1', 'd1', 'h1'] as const)
      .map((sq) => {
        const p = generated.pieces[sq];
        return p?.kind === 'anime' ? (CHARACTERS[p.characterId]?.name?.split(' ')[0] ?? '') : '';
      })
      .filter(Boolean)
      .join(', ');
    const nextLayout: SavedBoardLayout = {
      ...generated,
      name: heroNames ? `Rastgele Kadro · ${heroNames}` : generated.name,
    };
    setSavedLayout(nextLayout);
    saveBoardLayout(nextLayout);
    setBoard(cloneBoard(nextLayout.pieces));
  };

  const handleQuickClash = () => {
    const randomBot = BOSS_BOTS[Math.floor(Math.random() * BOSS_BOTS.length)] ?? ALL_BOTS[0];
    const recentPresets = LAYOUT_PRESETS.slice(-24);
    const pool = recentPresets.length > 0 ? recentPresets : LAYOUT_PRESETS;
    const preset = pool[Math.floor(Math.random() * pool.length)];
    const themeKeys = Object.keys(BOARD_THEMES) as Array<keyof typeof BOARD_THEMES>;
    const themeId = themeKeys[Math.floor(Math.random() * themeKeys.length)] ?? preset.boardThemeId;
    const nextLayout: SavedBoardLayout = {
      name: preset.name,
      boardThemeId: themeId,
      pieces: cloneBoard(preset.pieces),
    };
    setSelectedBotId(randomBot.id);
    setSavedLayout(nextLayout);
    saveBoardLayout(nextLayout);
    resetMatch(nextLayout, randomBot.id);
  };

  const arenaTheme = BOARD_THEMES[savedLayout.boardThemeId] || BOARD_THEMES.obsidian;
  const evalPercent = useMemo(() => {
    if (evalCp === null) return 50;
    const clamped = Math.max(-800, Math.min(800, evalCp));
    return Math.round(50 + (clamped / 800) * 45);
  }, [evalCp]);

  const handleToggleRelic = (id: RelicId) => {
    if (!isRelicUnlocked(id, career.unlockedRelics)) return;
    setEquippedRelics((prev) => {
      if (prev.includes(id)) return prev.filter((r) => r !== id);
      if (prev.length >= MAX_EQUIPPED_RELICS) return prev;
      return [...prev, id];
    });
  };

  const handleBuyRelic = (relicId: RelicId) => {
    const res = purchaseShopRelic(career, relicId);
    if (!res.ok) return;
    setCareer(res.nextProfile);
    saveCareerProfile(res.nextProfile);
    soundFx.playRelicProc();
    if (res.newlyUnlocked.length > 0) soundFx.playAchievementUnlock();
  };

  const handleBuyElixir = (elixirId: ElixirId) => {
    const res = purchaseElixir(career, elixirId);
    if (!res.ok) return;
    setCareer(res.nextProfile);
    saveCareerProfile(res.nextProfile);
    soundFx.playRelicProc();
    if (res.newlyUnlocked.length > 0) soundFx.playAchievementUnlock();
  };

  const handleUseElixir = (elixirId: ElixirId) => {
    if (screenState !== 'PLAYING' || turn !== 'w' || isBotThinking || gameOverInfo) return;
    const stock = career.elixirs[elixirId] ?? 0;
    if (stock <= 0 || elixirsUsedThisMatch.includes(elixirId)) return;

    const applied = applyElixirAction(
      elixirId,
      board,
      stunnedSquares,
      playerEnergy,
      energyCap,
      cooldowns
    );
    setBoard(applied.nextBoard);
    setStunnedSquares(applied.nextStunned);
    setPlayerEnergy(applied.nextPlayerEnergy);
    setCooldowns(applied.nextCooldowns);
    setElixirsUsedThisMatch((prev) => [...prev, elixirId]);

    const nextCareer: CareerProfile = {
      ...career,
      elixirs: {
        ...career.elixirs,
        [elixirId]: Math.max(0, stock - 1),
      },
      elixirsUsedTotal: career.elixirsUsedTotal + 1,
    };
    setCareer(nextCareer);
    saveCareerProfile(nextCareer);
    soundFx.playRelicProc();
    const def = ELIXIR_BY_ID[elixirId];
    pushSystemBanner(`🧪 ${def.name.toUpperCase()}`, applied.bannerText, def.color);
  };

  const handleOpenNextTowerDraft = () => {
    const opts = pickRelicDraftOptions(equippedRelics, 3, Math.random, career.unlockedRelics);
    setRelicDraftOptions(opts);
  };

  const handlePickTowerRelic = (relicId: RelicId) => {
    const nextRelics = equippedRelics.includes(relicId)
      ? equippedRelics
      : [...equippedRelics, relicId];
    setEquippedRelics(nextRelics);
    setRelicDraftOptions(null);
    const nextFloor = Math.min(TOWER_STAGES.length, (towerFloor ?? 1) + 1);
    const nextStage = TOWER_STAGES[nextFloor - 1];
    if (nextStage) {
      setSelectedBotId(nextStage.botId);
      resetMatch(undefined, nextStage.botId, {
        modeOverride: 'boss_rush',
        towerFloorOverride: nextFloor,
        relicsOverride: nextRelics,
      });
    }
  };

  const handleSkipTowerRelic = () => {
    setRelicDraftOptions(null);
    const nextFloor = Math.min(TOWER_STAGES.length, (towerFloor ?? 1) + 1);
    const nextStage = TOWER_STAGES[nextFloor - 1];
    if (nextStage) {
      setSelectedBotId(nextStage.botId);
      resetMatch(undefined, nextStage.botId, {
        modeOverride: 'boss_rush',
        towerFloorOverride: nextFloor,
      });
    }
  };

  if (screenState === 'TITLE') {
    return (
      <>
        <TitleScreen
          selectedBotId={selectedBotId}
          powerMode={powerMode}
          botPowersEnabled={botPowersEnabled}
          activeLayoutName={savedLayout.name}
          gameMode={gameMode}
          equippedRelics={equippedRelics}
          careerLevel={careerLvl.level}
          careerGold={career.gold}
          unlockedAchievementsCount={career.unlockedAchievements.length}
          onSelectMode={(m) => {
            setGameMode(m);
            if (m === 'boss_rush') {
              setSelectedBotId(TOWER_STAGES[0].botId);
            }
          }}
          onOpenRelics={() => setIsRelicPickerOpen(true)}
          onOpenCareer={() => {
            setCareerInitialTab('career');
            setIsCareerOpen(true);
          }}
          onSelectPreset={handleSelectPreset}
          onRandomizeSquad={handleRandomizeSquad}
          onQuickClash={handleQuickClash}
          onSelectBot={setSelectedBotId}
          onChangePowerMode={setPowerMode}
          onToggleBotPowers={setBotPowersEnabled}
          onStartGame={() => resetMatch()}
          onOpenEditor={() => setIsEditorOpen(true)}
        />
        <ChessSetEditorModal
          isOpen={isEditorOpen}
          initialLayout={savedLayout}
          onSave={handleSaveLayout}
          onClose={() => setIsEditorOpen(false)}
        />
        <RelicPickerModal
          isOpen={isRelicPickerOpen}
          equipped={equippedRelics}
          unlockedShopRelics={career.unlockedRelics}
          onToggleRelic={handleToggleRelic}
          onOpenShop={() => {
            setIsRelicPickerOpen(false);
            setCareerInitialTab('shop');
            setIsCareerOpen(true);
          }}
          onClose={() => setIsRelicPickerOpen(false)}
        />
        <CareerModal
          isOpen={isCareerOpen}
          profile={career}
          initialTab={careerInitialTab}
          onBuyRelic={handleBuyRelic}
          onBuyElixir={handleBuyElixir}
          onClose={() => setIsCareerOpen(false)}
        />
      </>
    );
  }

  return (
    <div
      className="relative min-h-[100dvh] w-full flex flex-col overflow-x-hidden"
      style={{ backgroundColor: arenaTheme.arenaBg }}
    >
      {/* Persistent Full-Arena Domain Animation Backdrop (Gojo Infinite Void, Sukuna Shrine, DIO Za Warudo) */}
      <DomainBackdropCanvas
        activeDomains={activeDomains}
        timeStopMovesRemaining={timeStopMovesRemaining}
      />

      {/* Compact World-Matched Arena Top Strip */}
      <header className="relative z-10 w-full border-b border-white/10 bg-[#0e121c]/90 px-3 sm:px-6 py-2 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 shrink-0">
          <span className="font-display text-base sm:text-xl font-extrabold tracking-wide text-white whitespace-nowrap shrink-0">
            ANİME SATRANÇ
          </span>
          <span className="hidden sm:inline text-xs text-slate-400 whitespace-nowrap font-mono-num">
            · {activeBot.name} ({activeBot.elo} ELO)
          </span>
        </div>

        {/* Live Energy & Domain/Time-Stop Readout */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {infiniteVoidTurnsRemaining > 0 && (
            <div className="inline-flex items-center gap-1 rounded-md bg-sky-500/20 border border-sky-400/55 px-2 py-1 text-[11px] sm:text-xs font-mono-num font-bold text-sky-200 whitespace-nowrap">
              <Sparkles className="w-3.5 h-3.5 text-sky-300" />
              <span className="sm:hidden">VOID: {infiniteVoidTurnsRemaining}</span>
              <span className="hidden sm:inline">INFINITE VOID: {infiniteVoidTurnsRemaining}</span>
            </div>
          )}

          {timeStopMovesRemaining > 0 && (
            <div className="inline-flex items-center gap-1 rounded-md bg-amber-500/20 border border-amber-400/50 px-2 py-1 text-[11px] sm:text-xs font-mono-num font-bold text-amber-300 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5" />
              <span className="sm:hidden">ZW: {timeStopMovesRemaining}</span>
              <span className="hidden sm:inline">ZA WARUDO: {timeStopMovesRemaining}</span>
            </div>
          )}

          <div className="inline-flex items-center gap-1 rounded-md bg-[#161c2c] border border-white/10 px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-mono-num font-bold text-amber-300 whitespace-nowrap">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>{powerMode === 'unlimited' ? '∞ CE' : `${playerEnergy}/${energyCap}`}</span>
          </div>

          {towerFloor !== null && (
            <div
              data-testid="tower-floor-pill"
              className="hidden sm:inline-flex items-center gap-1 rounded-md bg-purple-500/20 border border-purple-400/50 px-2 py-1 text-[11px] font-mono-num font-bold text-purple-200 whitespace-nowrap"
            >
              <Trophy className="w-3 h-3" />
              <span>KAT {towerFloor}/{TOWER_STAGES.length}</span>
            </div>
          )}

          {gameMode === 'chaos_arena' && (
            <div
              data-testid="chaos-countdown-pill"
              className="hidden sm:inline-flex items-center gap-1 rounded-md bg-rose-500/20 border border-rose-400/50 px-2 py-1 text-[11px] font-mono-num font-bold text-rose-200 whitespace-nowrap"
            >
              <Sparkles className="w-3 h-3" />
              <span>Olay: {3 - ((Math.floor(moveLog.length / 2)) % 3)} tur</span>
            </div>
          )}

          <div
            data-testid="match-stat-pill"
            title="Bu maçta kullanılan güç ve alınan düşman taşı"
            className="hidden md:inline-flex items-center gap-2 rounded-md bg-[#161c2c] border border-white/10 px-2.5 py-1 text-[11px] font-mono-num text-slate-200 whitespace-nowrap"
          >
            <span className="text-amber-300">Güç {abilitiesUsedCount}</span>
            <span className="text-slate-600">·</span>
            <span className="text-rose-300">Yıkım {enemiesDefeatedCount}</span>
          </div>
        </div>

        {/* Compact Arena Actions */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            data-testid="threat-radar-toggle"
            onClick={() => setShowThreatRadar((v) => !v)}
            title="Tehdit Haritası (Rakip Saldırı Kareleri)"
            aria-label="Tehdit Haritasını Aç veya Kapat"
            className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors ${
              showThreatRadar
                ? 'border-rose-400 bg-rose-500/25 text-rose-200'
                : 'border-white/15 bg-[#161c2c] text-slate-200 hover:bg-white/10'
            }`}
          >
            <Radar className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsEditorOpen(true)}
            title="Oyun Düzeni ve Taş Editörü"
            aria-label="Oyun Düzeni ve Taş Editörü"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#161c2c] px-2.5 py-2 text-xs font-semibold text-white hover:border-amber-400/60 transition-colors min-h-[38px]"
          >
            <SlidersHorizontal className="w-4 h-4 text-amber-400" />
            <span className="hidden md:inline">Düzeni Editle</span>
          </button>

          <button
            type="button"
            onClick={handleUndo}
            disabled={undoStack.length === 0 || isBotThinking}
            title="Hamleyi Geri Al"
            aria-label="Hamleyi Geri Al"
            className="w-9 h-9 rounded-lg border border-white/15 bg-[#161c2c] flex items-center justify-center text-slate-200 hover:bg-white/10 disabled:opacity-40 transition-colors"
          >
            <Undo2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              const order = Object.keys(BOARD_THEMES) as Array<keyof typeof BOARD_THEMES>;
              const idx = order.indexOf(savedLayout.boardThemeId);
              const nextThemeId = order[(idx + 1) % order.length];
              setSavedLayout((prev) => ({ ...prev, boardThemeId: nextThemeId }));
              const nextName = BOARD_THEMES[nextThemeId]?.name ?? String(nextThemeId);
              setThemeToast(nextName);
              if (themeToastTimerRef.current) clearTimeout(themeToastTimerRef.current);
              themeToastTimerRef.current = setTimeout(() => setThemeToast(null), 1900);
            }}
            title={`Tahta Teması: ${arenaTheme.name}`}
            aria-label="Tahta Temasını Değiştir"
            className="hidden sm:flex w-9 h-9 rounded-lg border border-white/15 bg-[#161c2c] items-center justify-center text-amber-300 hover:bg-white/10 transition-colors"
          >
            <Palette className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setBoardFlipped((f) => !f)}
            title="Tahtayı Çevir"
            aria-label="Tahtayı Çevir"
            className="hidden sm:flex w-9 h-9 rounded-lg border border-white/15 bg-[#161c2c] items-center justify-center text-slate-200 hover:bg-white/10 transition-colors"
          >
            <ArrowUpDown className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={toggleMute}
            title={muted ? 'Sesi Aç [M]' : 'Sesi Kapat [M]'}
            aria-label={muted ? 'Sesi Aç' : 'Sesi Kapat'}
            className="w-9 h-9 rounded-lg border border-white/15 bg-[#161c2c] flex items-center justify-center text-slate-200 hover:bg-white/10 transition-colors"
          >
            {muted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setScreenState('PAUSED')}
            title="Duraklat [P]"
            aria-label="Oyunu Duraklat"
            className="w-9 h-9 rounded-lg border border-white/15 bg-[#161c2c] flex items-center justify-center text-slate-200 hover:bg-white/10 transition-colors"
          >
            <Pause className="w-4 h-4" />
          </button>
        </div>
      </header>

      {themeToast && (
        <div
          data-testid="theme-toast"
          className="fixed top-14 left-1/2 -translate-x-1/2 z-40 rounded-lg border border-amber-400/50 bg-[#121623]/95 px-3.5 py-1.5 text-xs font-semibold text-amber-200 shadow-lg pointer-events-none"
        >
          Tema: {themeToast}
        </div>
      )}

      {systemBanner && (
        <div
          data-testid="system-banner"
          className="fixed top-14 left-1/2 -translate-x-1/2 z-40 rounded-xl border bg-[#101524]/95 px-4 py-2 shadow-2xl pointer-events-none text-center max-w-[92vw]"
          style={{ borderColor: `${systemBanner.color}99` }}
        >
          <div className="text-xs font-display font-extrabold tracking-wide" style={{ color: systemBanner.color }}>
            {systemBanner.title}
          </div>
          <div className="text-[11px] text-slate-200">{systemBanner.subtitle}</div>
        </div>
      )}

      {/* Main Arena Playfield */}
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-2.5 sm:px-6 py-2.5 sm:py-3 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-3.5 lg:gap-6">
        {/* Center Column: Opponent Strip + Board + Selected Piece Ability Dock */}
        <div className="w-full max-w-[500px] flex flex-col gap-2">
          {/* Opponent (Marvel Character Bot) Strip + Live Speech Bubble */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="shrink-0">
                  {activeBot.normalAvatarVariant ? (
                    <NormalBotAvatar variant={activeBot.normalAvatarVariant} size="sm" />
                  ) : activeBot.characterId ? (
                    <CharacterAvatar characterId={activeBot.characterId} color="b" size="sm" />
                  ) : null}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-semibold text-white">
                    <span className="truncate font-bold">{activeBot.name}</span>
                    <span
                      className="font-mono-num font-bold shrink-0"
                      style={{ color: activeBot.accentColor }}
                    >
                      {activeBot.elo} ELO
                    </span>
                    <span className="hidden sm:inline text-[11px] text-slate-400 truncate">
                      · {activeBot.intelligenceLabel}
                    </span>
                    {isBotThinking && (
                      <span className="text-amber-400 font-mono-num shrink-0">Düşünüyor...</span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 h-4 overflow-hidden">
                    {capturedByBlack.slice(-10).map((p, idx) => (
                      <CapturedPieceBadge key={idx} piece={p} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {chessStatus.inCheck && (
                  <span className="text-xs font-bold text-rose-400">
                    {turn === 'w' ? 'ŞAH ALTINDASIN!' : 'RAKİP ŞAH ALTINDA!'}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setMobileHistoryOpen((v) => !v)}
                  className="lg:hidden inline-flex items-center gap-1 rounded-md border border-white/15 bg-[#151a28] px-2.5 py-1.5 text-xs font-semibold text-slate-200"
                >
                  <History className="w-3.5 h-3.5" />
                  <span>Hamleler ({moveLog.length})</span>
                </button>
              </div>
            </div>

            {/* Marvel Bot In-Character Live Speech Bubble */}
            <div
              data-testid="bot-speech-bubble"
              className="rounded-lg border border-white/10 bg-[#121623]/92 px-3 py-1.5 text-xs text-slate-200 leading-snug"
              style={{ borderLeftWidth: '3px', borderLeftColor: activeBot.accentColor }}
            >
              <span className="font-bold text-white mr-1.5">{activeBot.name}:</span>
              <span className="italic text-slate-300">“{botSpeech}”</span>
            </div>
          </div>

          {/* 8x8 Chessboard */}
          <ChessBoard
            board={board}
            turn={turn}
            boardThemeId={savedLayout.boardThemeId}
            boardFlipped={boardFlipped}
            selectedSquare={selectedSquare}
            legalMoveTargets={legalMoveTargets}
            abilityTargets={abilityTargets}
            activeAbility={activeAbility}
            lastMove={lastMove}
            activeDomains={activeDomains}
            stunnedSquares={stunnedSquares}
            markers={markers}
            timeStopActive={timeStopMovesRemaining > 0}
            shakeLevel={shakeLevel}
            flippedSquares={flippedSquares}
            vfxEvent={vfxEvent}
            showThreatRadar={showThreatRadar}
            enemyAttackedSquares={threatMap.enemyAttackedSquares}
            threatenedWhiteSquares={threatMap.threatenedWhiteSquares}
            onSquareClick={handleSquareClick}
          />

          {/* Player Strip */}
          <div className="flex items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 shrink-0 flex items-center justify-center">
                {(() => {
                  const royalSq = findRoyalKingSquare(board, 'w');
                  const royalP = royalSq ? board[royalSq] : undefined;
                  if (royalP?.kind === 'anime' && isRoyalAnimeKingId(royalP.characterId)) {
                    return <CharacterAvatar characterId={royalP.characterId} color="w" size="xs" />;
                  }
                  return <ClassicChessPiece type="k" color="w" />;
                })()}
              </div>
              <span className="text-xs font-semibold text-slate-200 truncate">
                Sen · {savedLayout.name}
              </span>
              <div className="flex items-center gap-1 overflow-hidden">
                {capturedByWhite.slice(-10).map((p, idx) => (
                  <CapturedPieceBadge key={idx} piece={p} />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              {comboBanner && (
                <span
                  data-testid="combo-banner"
                  className="font-mono-num text-xs font-extrabold px-2 py-0.5 rounded bg-rose-500/20 border border-rose-400/50 text-rose-200 whitespace-nowrap"
                >
                  KO x{comboBanner.count}
                  {comboBanner.bonusCe > 0 ? ` (+${comboBanner.bonusCe} CE)` : ''}
                </span>
              )}
              <span
                className={`text-xs font-bold whitespace-nowrap ${
                  turn === 'w' ? 'text-emerald-400' : 'text-slate-400'
                }`}
              >
                {turn === 'w' ? 'Sıra Sende' : `${activeBot.name} Sırası`}
              </span>
            </div>
          </div>

          {/* Bottom Ability Dock (appears dynamically when standalone anime piece is selected) */}
          <AbilityDock
            board={board}
            turn={turn}
            selectedSquare={selectedSquare}
            activeAbility={activeAbility}
            playerColor={playerColor}
            playerEnergy={playerEnergy}
            energyCap={energyCap}
            freeAbilityReady={equippedRelics.includes('crimson_blade') && !crimsonBladeUsed}
            powerMode={powerMode}
            cooldowns={cooldowns}
            markers={markers}
            stunnedSquares={stunnedSquares}
            timeStopMovesRemaining={timeStopMovesRemaining}
            infiniteVoidTurnsRemaining={infiniteVoidTurnsRemaining}
            isBotThinking={isBotThinking}
            onSelectAbility={handleSelectAbility}
            onCancelAbility={() => setActiveAbility(null)}
            onSetSniperAimAngle={handleSetSniperAimAngle}
          />
        </div>

        {/* Side Column: Sniper Aim Controls (always visible when Sniper King selected) + Side Panel */}
        <div className="w-full max-w-[540px] lg:w-80 shrink-0 flex flex-col gap-3">
          <SniperAimPanel
            board={board}
            turn={turn}
            selectedSquare={selectedSquare}
            playerColor={playerColor}
            playerEnergy={playerEnergy}
            powerMode={powerMode}
            cooldowns={cooldowns}
            markers={markers}
            stunnedSquares={stunnedSquares}
            isBotThinking={isBotThinking}
            onSetSniperAimAngle={handleSetSniperAimAngle}
            onSelectAbility={handleSelectAbility}
          />

          <aside
            className={`w-full rounded-xl border border-white/10 bg-[#111521]/92 p-4 space-y-4 ${
              mobileHistoryOpen ? 'block' : 'hidden lg:block'
            }`}
          >
          {/* Stockfish Evaluation Meter */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-slate-300">Stockfish Değerlendirmesi</span>
              <span className="font-mono-num text-amber-300">
                {evalCp === null
                  ? '0.0'
                  : Math.abs(evalCp) >= 9000
                  ? evalCp > 0
                    ? '+MAT'
                    : '-MAT'
                  : `${evalCp >= 0 ? '+' : ''}${(evalCp / 100).toFixed(1)}`}
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden">
              <div
                className="h-full bg-slate-100 transition-all duration-300"
                style={{ width: `${evalPercent}%` }}
              />
            </div>
          </div>

          {/* Tactical Elixirs Quick-Use Bar */}
          <div data-testid="active-elixirs-panel">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-300 mb-1.5">
              <FlaskConical className="w-3.5 h-3.5" />
              <span>Savaş İksirleri</span>
            </h3>
            <div className="grid grid-cols-3 gap-1.5">
              {SHOP_ELIXIRS.map((elx) => {
                const stock = career.elixirs[elx.id] ?? 0;
                const used = elixirsUsedThisMatch.includes(elx.id);
                const ready = stock > 0 && !used && turn === 'w' && !isBotThinking && !gameOverInfo;
                return (
                  <button
                    key={elx.id}
                    type="button"
                    data-testid={`use-elixir-${elx.id}`}
                    title={`${elx.name}: ${elx.shortDesc}`}
                    disabled={!ready}
                    onClick={() => handleUseElixir(elx.id)}
                    className={`rounded-lg border px-2 py-1.5 text-left transition-all ${
                      ready
                        ? 'bg-[#172033] hover:bg-[#1f2b44] cursor-pointer'
                        : 'border-white/5 bg-[#121622] opacity-50 cursor-not-allowed'
                    }`}
                    style={ready ? { borderColor: `${elx.color}88` } : undefined}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-mono-num font-bold" style={{ color: elx.color }}>
                        {elx.badge}
                      </span>
                      <span className="text-[10px] font-mono-num text-slate-300">
                        {used ? 'OK' : `×${stock}`}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Equipped Relics Bar */}
          {equippedRelics.length > 0 && (
            <div data-testid="active-relics-panel">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Aktif Yadigârlar ({equippedRelics.length})
              </h3>
              <div className="space-y-1">
                {equippedRelics.map((id) => {
                  const r = RELIC_BY_ID[id];
                  if (!r) return null;
                  return (
                    <div
                      key={id}
                      className="flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[11px]"
                      style={{ borderColor: `${r.color}55`, backgroundColor: `${r.color}14` }}
                    >
                      <RelicIcon iconKey={r.iconKey} className="w-3.5 h-3.5 shrink-0" style={{ color: r.color }} />
                      <div className="min-w-0">
                        <div className="font-bold text-white leading-tight truncate">{r.name}</div>
                        <div className="text-[10px] text-slate-300 truncate">{r.shortDesc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Live Missions Tracker (Quest Duel Mode) */}
          {gameMode === 'quest_duel' && missions.length > 0 && (
            <div data-testid="active-missions-panel">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-1.5">
                Canlı Görevler
              </h3>
              <div className="space-y-1.5">
                {missions.map((m) => {
                  const pct = Math.min(100, Math.round((m.progress / m.target) * 100));
                  return (
                    <div
                      key={m.id}
                      className={`rounded-lg border px-2.5 py-1.5 text-[11px] ${
                        m.completed
                          ? 'border-emerald-400/60 bg-emerald-950/40'
                          : 'border-white/10 bg-[#171c2b]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={m.completed ? 'font-bold text-emerald-300 line-through' : 'font-semibold text-white'}>
                          {m.label}
                        </span>
                        <span className="font-mono-num text-[10px] text-amber-300 shrink-0">
                          {m.completed ? 'TAMAM!' : `${m.progress}/${m.target}`}
                        </span>
                      </div>
                      <div className="mt-1 h-1 w-full rounded-full bg-slate-900/80 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: m.completed ? '#10b981' : '#f59e0b',
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Active Domains List */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Aktif Domain & Efektler
            </h3>
            {activeDomains.length === 0 &&
            timeStopMovesRemaining === 0 &&
            infiniteVoidTurnsRemaining === 0 &&
            markers.length === 0 &&
            !playerSynergy &&
            !botSynergy ? (
              <p className="text-xs text-slate-500">Şu anda tahtada aktif domain yok.</p>
            ) : (
              <div className="space-y-1.5">
                {playerSynergy && (
                  <div
                    className="rounded-lg border px-3 py-2 text-xs font-medium"
                    style={{
                      borderColor: `${playerSynergy.color}88`,
                      backgroundColor: `${playerSynergy.color}18`,
                      color: '#f8fafc',
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span>
                        <span className="font-bold" style={{ color: playerSynergy.color }}>
                          TAKIM SİNERJİSİ
                        </span>{' '}
                        · {playerSynergy.label} ({playerSynergy.count} taş · {playerSynergy.bonusText})
                      </span>
                    </div>
                    {playerSynergy.nextThreshold && playerSynergy.nextBonusCe && (
                      <div className="mt-1.5">
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-900/75">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${Math.min(100, Math.round((playerSynergy.count / playerSynergy.nextThreshold) * 100))}%`,
                              backgroundColor: playerSynergy.color,
                            }}
                          />
                        </div>
                        <div className="mt-0.5 text-[10px] text-slate-300/90">
                          Sonraki seviye: {playerSynergy.count}/{playerSynergy.nextThreshold} taş (+{playerSynergy.nextBonusCe} CE/tur)
                        </div>
                      </div>
                    )}
                    {!playerSynergy.nextThreshold && (
                      <div className="mt-0.5 text-[10px] font-semibold text-amber-300">
                        MAKSİMUM SİNERJİ SEVİYESİ ({playerSynergy.bonusText})
                      </div>
                    )}
                  </div>
                )}
                {botSynergy && (
                  <div className="rounded-lg border border-rose-400/40 bg-rose-950/35 px-3 py-2 text-xs text-rose-200">
                    RAKİP SİNERJİSİ · {botSynergy.label} ({botSynergy.count} taş · {botSynergy.bonusText})
                  </div>
                )}
                {infiniteVoidTurnsRemaining > 0 && (
                  <div className="rounded-lg border border-sky-500/45 bg-sky-500/15 px-3 py-2 text-xs text-sky-200">
                    INFINITE VOID · Tüm rakip taşlar dondu ({infiniteVoidTurnsRemaining} tur)
                  </div>
                )}
                {timeStopMovesRemaining > 0 && (
                  <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
                    ZA WARUDO · Kalan durmuş zaman: {timeStopMovesRemaining} hamle
                  </div>
                )}
                {markers.filter((m) => m.type === 'dark_fountain').length > 0 && (
                  <div className="rounded-lg border border-rose-500/40 bg-rose-950/40 px-3 py-2 text-xs text-rose-200">
                    KARANLIK PINARLAR · {markers.filter((m) => m.type === 'dark_fountain').length}/4 (4’te The Roaring!)
                  </div>
                )}
                {markers.filter((m) => m.type === 'roaring_bomb').length > 0 && (
                  <div className="rounded-lg border border-orange-500/40 bg-orange-950/40 px-3 py-2 text-xs text-orange-200">
                    ROARING BOMB TUZAKLARI · {markers.filter((m) => m.type === 'roaring_bomb').length} aktif kare
                  </div>
                )}
                {markers.filter((m) => m.type === 'venom_pool').length > 0 && (
                  <div className="rounded-lg border border-lime-500/40 bg-lime-950/40 px-3 py-2 text-xs text-lime-200">
                    ZEHİR HAVUZU · {markers.filter((m) => m.type === 'venom_pool').length} kare (Rakibi eritir)
                  </div>
                )}
                {markers.filter((m) => m.type === 'acid_shield').length > 0 && (
                  <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/40 px-3 py-2 text-xs text-emerald-200">
                    ASİT KALKANI · Şah çevresinde {markers.filter((m) => m.type === 'acid_shield').length} kare koruma
                  </div>
                )}
                {markers.filter((m) => m.type === 'phoenix_flame').length > 0 && (
                  <div className="rounded-lg border border-orange-500/45 bg-orange-950/40 px-3 py-2 text-xs text-orange-200">
                    ANKA ALEV İZİ · {markers.filter((m) => m.type === 'phoenix_flame').length} yanan kare
                  </div>
                )}
                {markers.filter((m) => m.type === 'hex_tile').length > 0 && (
                  <div className="rounded-lg border border-purple-500/45 bg-purple-950/40 px-3 py-2 text-xs text-purple-200">
                    HEX LANET KAROLARI · {markers.filter((m) => m.type === 'hex_tile').length} lanetli kare
                  </div>
                )}
                {markers.filter((m) => m.type === 'silk_trap').length > 0 && (
                  <div className="rounded-lg border border-rose-400/45 bg-rose-950/40 px-3 py-2 text-xs text-rose-200">
                    İPEK TUZAKLARI · {markers.filter((m) => m.type === 'silk_trap').length} gizli ağ
                  </div>
                )}
                {markers.filter((m) => m.type === 'gravity_well').length > 0 && (
                  <div className="rounded-lg border border-purple-400/50 bg-purple-950/45 px-3 py-2 text-xs text-purple-200">
                    YERÇEKİMİ KUYUSU · {markers.filter((m) => m.type === 'gravity_well').length} çekim alanı (Basan sabitlenir)
                  </div>
                )}
                {markers.filter((m) => m.type === 'soul_beacon').length > 0 && (
                  <div className="rounded-lg border border-cyan-400/50 bg-cyan-950/40 px-3 py-2 text-xs text-cyan-200">
                    RUH FENERİ · {markers.filter((m) => m.type === 'soul_beacon').length} arındırıcı fener (+1 CE/tur)
                  </div>
                )}
                {markers.filter((m) => m.type === 'thunder_totem').length > 0 && (
                  <div className="rounded-lg border border-yellow-400/50 bg-amber-950/40 px-3 py-2 text-xs text-yellow-200">
                    YILDIRIM TOTEMİ · {markers.filter((m) => m.type === 'thunder_totem').length} şok totemi (3×3 şok &amp; +1 CE)
                  </div>
                )}
                {markers.filter((m) => m.type === 'ice_glacier').length > 0 && (
                  <div className="rounded-lg border border-sky-300/50 bg-sky-950/45 px-3 py-2 text-xs text-sky-200">
                    BUZUL ALANI · {markers.filter((m) => m.type === 'ice_glacier').length} dondurucu buzul (2 tur donma)
                  </div>
                )}
                {markers.filter((m) => m.type === 'blood_altar').length > 0 && (
                  <div className="rounded-lg border border-rose-400/50 bg-rose-950/45 px-3 py-2 text-xs text-rose-200">
                    KAN SUNAĞI · {markers.filter((m) => m.type === 'blood_altar').length} lanet sunağı (3×3 lanet &amp; +1 CE)
                  </div>
                )}
                {markers.filter((m) => m.type === 'time_rift').length > 0 && (
                  <div className="rounded-lg border border-indigo-400/50 bg-indigo-950/45 px-3 py-2 text-xs text-indigo-200">
                    ZAMAN YARIĞI · {markers.filter((m) => m.type === 'time_rift').length} krono-yarık (2 tur dondurma)
                  </div>
                )}
                {markers.filter((m) => m.type === 'void_snare').length > 0 && (
                  <div className="rounded-lg border border-fuchsia-400/50 bg-purple-950/45 px-3 py-2 text-xs text-fuchsia-200">
                    BOŞLUK TUZAĞI · {markers.filter((m) => m.type === 'void_snare').length} boşluk mührü (2 tur mühür)
                  </div>
                )}
                {markers.filter((m) => m.type === 'radiant_sanctum').length > 0 && (
                  <div className="rounded-lg border border-yellow-300/50 bg-amber-950/45 px-3 py-2 text-xs text-yellow-200">
                    IŞIK TAPINAĞI · {markers.filter((m) => m.type === 'radiant_sanctum').length} kutsal tapınak (arındırır &amp; +1 CE)
                  </div>
                )}
                {markers.filter((m) => m.type === 'doom_bastion').length > 0 && (
                  <div className="rounded-lg border border-emerald-400/50 bg-emerald-950/45 px-3 py-2 text-xs text-emerald-200">
                    DOOM KALESİ · {markers.filter((m) => m.type === 'doom_bastion').length} aktif kale (arındırır, +1 CE &amp; şoklar)
                  </div>
                )}
                {markers.filter((m) => m.type === 'arcane_vortex').length > 0 && (
                  <div className="rounded-lg border border-purple-400/50 bg-violet-950/45 px-3 py-2 text-xs text-purple-200">
                    BÜYÜ GİRDABI · {markers.filter((m) => m.type === 'arcane_vortex').length} aktif girdap (2 tur sürgün)
                  </div>
                )}
                {markers.filter((m) => m.type === 'chaos_prism').length > 0 && (
                  <div className="rounded-lg border border-rose-400/55 bg-rose-950/45 px-3 py-2 text-xs text-amber-200">
                    KAOS PRİZMASI · {markers.filter((m) => m.type === 'chaos_prism').length} aktif prizma (+1 CE &amp; 2 tur kırılma)
                  </div>
                )}
                {markers.filter((m) => m.type === 'reality_anchor').length > 0 && (
                  <div className="rounded-lg border border-sky-400/55 bg-sky-950/45 px-3 py-2 text-xs text-sky-200">
                    GERÇEKLİK ÇIPASI · {markers.filter((m) => m.type === 'reality_anchor').length} aktif çıpa (arındırır, +1 CE &amp; kuantum kilidi)
                  </div>
                )}
                {markers.filter((m) => m.type === 'singularity_core').length > 0 && (
                  <div className="rounded-lg border border-fuchsia-400/55 bg-fuchsia-950/45 px-3 py-2 text-xs text-fuchsia-200">
                    TEKİLLİK ÇEKİRDEĞİ · {markers.filter((m) => m.type === 'singularity_core').length} aktif çekirdek (3×3 süpernova patlaması)
                  </div>
                )}
                {markers.filter((m) => m.type === 'astral_obelisk').length > 0 && (
                  <div className="rounded-lg border border-yellow-300/60 bg-amber-950/45 px-3 py-2 text-xs text-amber-100">
                    ASTRAL DİKİLİTAŞ · {markers.filter((m) => m.type === 'astral_obelisk').length} aktif dikilitaş (+1 CE, arındırır &amp; Astral Bağ)
                  </div>
                )}
                {markers.filter((m) => m.type === 'oblivion_mine').length > 0 && (
                  <div className="rounded-lg border border-rose-400/60 bg-fuchsia-950/45 px-3 py-2 text-xs text-rose-200">
                    HİÇLİK MAYINI · {markers.filter((m) => m.type === 'oblivion_mine').length} aktif mayın (artı + biçimli 2 kare patlama)
                  </div>
                )}
                {markers.filter((m) => m.type === 'chrono_nexus').length > 0 && (
                  <div className="rounded-lg border border-cyan-300/60 bg-cyan-950/45 px-3 py-2 text-xs text-cyan-100">
                    ZAMAN KESİŞİMİ · {markers.filter((m) => m.type === 'chrono_nexus').length} aktif kesişim (+1 CE, arındırır &amp; Zaman Kilidi)
                  </div>
                )}
                {markers.filter((m) => m.type === 'eclipse_bomb').length > 0 && (
                  <div className="rounded-lg border border-orange-400/60 bg-red-950/45 px-3 py-2 text-xs text-orange-100">
                    TUTULMA BOMBASI · {markers.filter((m) => m.type === 'eclipse_bomb').length} aktif bomba (X çapraz 2 kare patlama)
                  </div>
                )}
                {markers.filter((m) => m.type === 'supernova_flare').length > 0 && (
                  <div className="rounded-lg border border-amber-300/65 bg-orange-950/50 px-3 py-2 text-xs text-amber-100">
                    SÜPERNOVA ALEVİ · {markers.filter((m) => m.type === 'supernova_flare').length} aktif alev (yaklaşan rakibi yakar &amp; dondurur)
                  </div>
                )}
                {markers.filter((m) => m.type === 'prism_mirror').length > 0 && (
                  <div className="rounded-lg border border-cyan-300/65 bg-fuchsia-950/45 px-3 py-2 text-xs text-cyan-100">
                    PRİZMA AYNASI · {markers.filter((m) => m.type === 'prism_mirror').length} aktif ayna (+1 CE, arındırır &amp; yansıtır)
                  </div>
                )}
                {markers.filter((m) => m.type === 'starlight_rift').length > 0 && (
                  <div className="rounded-lg border border-fuchsia-400/65 bg-indigo-950/50 px-3 py-2 text-xs text-fuchsia-100">
                    YILDIZ YARIĞI · {markers.filter((m) => m.type === 'starlight_rift').length} aktif yarık (yaklaşan rakibi yakar &amp; kilitler)
                  </div>
                )}
                {markers.filter((m) => m.type === 'soul_aegis').length > 0 && (
                  <div className="rounded-lg border border-teal-300/65 bg-teal-950/45 px-3 py-2 text-xs text-teal-100">
                    RUH KALKANI · {markers.filter((m) => m.type === 'soul_aegis').length} aktif kalkan (+1 CE, +1 Kalkan &amp; arınma)
                  </div>
                )}
                {markers.filter((m) => m.type === 'imperial_seal').length > 0 && (
                  <div className="rounded-lg border border-amber-300/70 bg-amber-950/45 px-3 py-2 text-xs text-amber-100">
                    İMPARATORLUK MÜHRÜ · {markers.filter((m) => m.type === 'imperial_seal').length} aktif mühür (piyonu siler, rakibi kilitler)
                  </div>
                )}
                {markers.filter((m) => m.type === 'chrono_sanctum').length > 0 && (
                  <div className="rounded-lg border border-cyan-300/70 bg-cyan-950/45 px-3 py-2 text-xs text-cyan-100">
                    ZAMAN MABEDİ · {markers.filter((m) => m.type === 'chrono_sanctum').length} aktif mabet (+1 CE, arınma, kalkan &amp; staz)
                  </div>
                )}
                {markers.filter((m) => m.type === 'eternity_brand').length > 0 && (
                  <div className="rounded-lg border border-fuchsia-300/70 bg-fuchsia-950/45 px-3 py-2 text-xs text-fuchsia-100">
                    EBEDİYET DAMGASI · {markers.filter((m) => m.type === 'eternity_brand').length} aktif damga (piyonu siler, rakibi kilitler)
                  </div>
                )}
                {markers.filter((m) => m.type === 'omega_sanctuary').length > 0 && (
                  <div className="rounded-lg border border-amber-200/70 bg-amber-950/45 px-3 py-2 text-xs text-amber-100">
                    OMEGA MABEDİ · {markers.filter((m) => m.type === 'omega_sanctuary').length} aktif mabet (+2 CE, arınma, kalkan &amp; donma)
                  </div>
                )}
                {markers.filter((m) => m.type === 'infinity_sigil').length > 0 && (
                  <div className="rounded-lg border border-sky-300/70 bg-sky-950/45 px-3 py-2 text-xs text-sky-100">
                    SONSUZLUK MÜHRÜ · {markers.filter((m) => m.type === 'infinity_sigil').length} aktif mühür (piyonu siler, rakibi kilitler)
                  </div>
                )}
                {markers.filter((m) => m.type === 'apex_dome').length > 0 && (
                  <div className="rounded-lg border border-yellow-200/70 bg-cyan-950/45 px-3 py-2 text-xs text-cyan-100">
                    APEX KUBBESİ · {markers.filter((m) => m.type === 'apex_dome').length} aktif kubbe (+2 CE, arınma, kalkan &amp; staz)
                  </div>
                )}
                {markers.filter((m) => m.type === 'singularity_seal').length > 0 && (
                  <div className="rounded-lg border border-purple-300/70 bg-purple-950/45 px-3 py-2 text-xs text-purple-100">
                    TEKİLLİK MÜHRÜ · {markers.filter((m) => m.type === 'singularity_seal').length} aktif mühür (piyonu siler, rakibi kilitler)
                  </div>
                )}
                {markers.filter((m) => m.type === 'sovereign_bastion').length > 0 && (
                  <div className="rounded-lg border border-teal-300/70 bg-teal-950/45 px-3 py-2 text-xs text-teal-100">
                    EGEMEN HİSAR · {markers.filter((m) => m.type === 'sovereign_bastion').length} aktif hisar (+2 CE, arınma, kalkan &amp; donma)
                  </div>
                )}
                {markers.filter((m) => m.type === 'eclipse_rune').length > 0 && (
                  <div className="rounded-lg border border-rose-300/70 bg-rose-950/45 px-3 py-2 text-xs text-rose-100">
                    TUTULMA RÜNÜ · {markers.filter((m) => m.type === 'eclipse_rune').length} aktif rün (piyonu siler, rakibi kilitler)
                  </div>
                )}
                {markers.filter((m) => m.type === 'astral_bulwark').length > 0 && (
                  <div className="rounded-lg border border-emerald-300/70 bg-emerald-950/45 px-3 py-2 text-xs text-emerald-100">
                    ASTRAL BURÇ · {markers.filter((m) => m.type === 'astral_bulwark').length} aktif burç (+2 CE, arınma, kalkan &amp; staz)
                  </div>
                )}
                {markers.filter((m) => m.type === 'horizon_rune').length > 0 && (
                  <div className="rounded-lg border border-amber-300/70 bg-amber-950/45 px-3 py-2 text-xs text-amber-100">
                    UFUK RÜNÜ (1040+) · {markers.filter((m) => m.type === 'horizon_rune').length} aktif rün (piyonu siler, rakibi kilitler)
                  </div>
                )}
                {markers.filter((m) => m.type === 'eternity_bastion').length > 0 && (
                  <div className="rounded-lg border border-cyan-300/70 bg-cyan-950/45 px-3 py-2 text-xs text-cyan-100">
                    EBEDİ HİSAR (1040+) · {markers.filter((m) => m.type === 'eternity_bastion').length} aktif hisar (+2 CE, arınma, kalkan &amp; staz)
                  </div>
                )}
                {activeDomains
                  .filter((dom) => dom.type !== 'infinite_void')
                  .map((dom) => (
                    <div
                      key={dom.id}
                      className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200"
                    >
                      {dom.label} ({dom.center.toUpperCase()}) · {dom.turnsRemaining} tur kaldı
                    </div>
                  ))}
              </div>
            )}
          </div>

          {/* Move History */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Hamle Geçmişi
              </h3>
              <button
                type="button"
                onClick={() => resetMatch()}
                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Sıfırla</span>
              </button>
            </div>
            <div className="max-h-64 overflow-y-auto space-y-1 pr-1">
              {moveLog.length === 0 ? (
                <p className="text-xs text-slate-500">Maçı başlatmak için ilk hamleni yap.</p>
              ) : (
                [...moveLog].reverse().map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between gap-2 rounded-lg bg-[#171c2b] px-2.5 py-1.5 text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono-num text-slate-500">{entry.turnNumber}.</span>
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          entry.color === 'w' ? 'bg-slate-100' : 'bg-zinc-600 ring-1 ring-white/30'
                        }`}
                      />
                      <span className="font-semibold text-white truncate">{entry.actorName}</span>
                    </div>
                    <span
                      className={`font-mono-num shrink-0 ${
                        entry.isAbility ? 'text-amber-300 font-bold' : 'text-slate-300'
                      }`}
                    >
                      {entry.isAbility ? `${entry.abilityName} (${entry.notation})` : entry.notation}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
          </aside>
        </div>
      </main>

      {/* Modals */}
      <ChessSetEditorModal
        isOpen={isEditorOpen}
        initialLayout={savedLayout}
        onSave={handleSaveLayout}
        onClose={() => setIsEditorOpen(false)}
      />

      {pendingPromotion && (
        <PromotionModal
          color={playerColor}
          onSelect={(piece) => {
            const { from, to } = pendingPromotion;
            setPendingPromotion(null);
            executePlayerChessMove(from, to, piece);
          }}
        />
      )}

      {screenState === 'PAUSED' && (
        <PauseModal
          botName={activeBot.name}
          onResume={() => setScreenState('PLAYING')}
          onRestart={() => resetMatch()}
          onGoTitle={() => setScreenState('TITLE')}
        />
      )}

      {screenState === 'GAME_OVER' && gameOverInfo && !relicDraftOptions && (
        <GameOverModal
          winner={gameOverInfo.winner}
          reason={gameOverInfo.reason}
          moveCount={moveLog.length}
          abilitiesUsed={abilitiesUsedCount}
          enemiesDefeated={enemiesDefeatedCount}
          maxCombo={maxCombo}
          dioCheckmate={gameOverInfo.dioCheckmate}
          botName={activeBot.name}
          botCharacterId={activeBot.characterId}
          botNormalAvatarVariant={activeBot.normalAvatarVariant}
          botElo={activeBot.elo}
          botQuote={botSpeech}
          xpEarned={lastMatchRewards?.xpEarned}
          goldEarned={lastMatchRewards?.goldEarned}
          leveledUp={lastMatchRewards?.leveledUp}
          newAchievements={lastMatchRewards?.newlyUnlocked}
          towerFloor={towerFloor}
          towerTotalFloors={TOWER_STAGES.length}
          onNextTowerFloor={handleOpenNextTowerDraft}
          onRestart={() => resetMatch()}
          onGoTitle={() => setScreenState('TITLE')}
        />
      )}

      {relicDraftOptions && (
        <RelicDraftModal
          floorTitle={`Kat ${towerFloor ?? 1} Tamamlandı · Sıradaki Kat: ${(towerFloor ?? 1) + 1}/${TOWER_STAGES.length}`}
          options={relicDraftOptions}
          onSelect={handlePickTowerRelic}
          onSkip={handleSkipTowerRelic}
        />
      )}
    </div>
  );
}
