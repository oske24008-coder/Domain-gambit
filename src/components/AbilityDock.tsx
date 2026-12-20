import React from 'react';
import type { Color, Square } from 'chess.js';
import {
  ArrowDown,
  ArrowDownLeft,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpLeft,
  ArrowUpRight,
  Clock,
  Crosshair,
  RotateCcw,
  RotateCw,
  Shield,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { CHARACTERS, PIECE_LABELS_TR } from '../game/characters';
import {
  getEffectiveAnimeMovement,
  getPieceDisplayName,
  getSniperAimInfo,
  getValidAbilityTargets,
  SURVIVAL_CHARACTER_IDS,
} from '../game/abilitiesEngine';
import type { AbilityDefinition, BoardMarker, BoardPlacementMap, PowerMode, StunnedSquare } from '../game/types';
import { CharacterAvatar } from './CharacterAvatar';
import { ClassicChessPiece } from './ClassicChessPiece';

interface AbilityDockProps {
  board: BoardPlacementMap;
  turn: Color;
  selectedSquare: Square | null;
  activeAbility: AbilityDefinition | null;
  playerColor: Color;
  playerEnergy: number;
  energyCap?: number;
  freeAbilityReady?: boolean;
  powerMode: PowerMode;
  cooldowns: Record<string, number>;
  markers: BoardMarker[];
  stunnedSquares: StunnedSquare[];
  timeStopMovesRemaining: number;
  infiniteVoidTurnsRemaining: number;
  isBotThinking: boolean;
  onSelectAbility: (ability: AbilityDefinition) => void;
  onCancelAbility: () => void;
  onSetSniperAimAngle?: (angleDeg: number) => void;
}

export function AbilityDock({
  board,
  turn,
  selectedSquare,
  activeAbility,
  playerColor,
  playerEnergy,
  energyCap = 10,
  freeAbilityReady = false,
  powerMode,
  cooldowns,
  markers,
  stunnedSquares,
  timeStopMovesRemaining,
  infiniteVoidTurnsRemaining,
  isBotThinking,
  onSelectAbility,
  onCancelAbility,
  onSetSniperAimAngle,
}: AbilityDockProps) {
  const selectedPiece = selectedSquare ? board[selectedSquare] : null;
  const isOwnSelected = selectedPiece && selectedPiece.color === playerColor;

  if (!isOwnSelected || !selectedSquare) {
    return (
      <div
        className="w-full rounded-xl border border-white/10 bg-[#121622]/95 px-4 py-3 flex items-center justify-between gap-3"
        data-testid="ability-dock-empty"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/25 flex items-center justify-center shrink-0 text-amber-400">
            {timeStopMovesRemaining > 0 || infiniteVoidTurnsRemaining > 0 ? (
              <Clock className="w-4 h-4" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-100 truncate">
              {isBotThinking
                ? 'Stockfish hamlesini düşünüyor...'
                : infiniteVoidTurnsRemaining > 0
                ? `INFINITE VOID · Tüm rakip taşlar dondu (${infiniteVoidTurnsRemaining} tur)`
                : timeStopMovesRemaining > 0
                ? `ZA WARUDO Aktif · Kalan Zaman: ${timeStopMovesRemaining} hamle`
                : 'Bir taş seç'}
            </p>
            <p className="text-xs text-slate-400 truncate">
              Klasik taşlarla satranç oyna veya anime/boss taşlarını seçip özel güç kullan.
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono-num text-amber-300 shrink-0">
          <span>{powerMode === 'unlimited' ? '∞ CE' : `${playerEnergy}/${energyCap} CE`}</span>
        </div>
      </div>
    );
  }

  if (selectedPiece.kind === 'chess') {
    return (
      <div
        className="w-full rounded-xl border border-white/12 bg-[#121622]/95 px-4 py-3 flex items-center justify-between gap-3"
        data-testid="ability-dock-classic"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/15 flex items-center justify-center p-1 shrink-0">
            <ClassicChessPiece
              type={selectedPiece.type}
              color={selectedPiece.color}
              mossy={Boolean(selectedPiece.mossy)}
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-bold text-white">
                {selectedPiece.mossy ? 'Yosunlu ' : 'Klasik '}
                {PIECE_LABELS_TR[selectedPiece.type]}
              </span>
              <span className="text-xs text-slate-400">({selectedSquare.toUpperCase()})</span>
            </div>
            <p className="text-xs text-slate-400 truncate">
              {selectedPiece.mossy
                ? 'Yosun tutmuş Şah · Sadece düz (yatay/dikey) 1 kare gidebilir!'
                : 'Klasik satranç taşı · Yeşil işaretli karelerden birine normal hamle yap.'}
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1 text-xs text-slate-400 shrink-0">
          <Shield className="w-3.5 h-3.5" />
          <span>Klasik Taş</span>
        </span>
      </div>
    );
  }

  const char = CHARACTERS[selectedPiece.characterId];
  if (!char) return null;
  const effMove = getEffectiveAnimeMovement(selectedPiece);
  const displayName = getPieceDisplayName(selectedPiece);
  const resourceSuffix =
    selectedPiece.characterId === 'sniper_king'
      ? ` · ${selectedPiece.ammoRemaining ?? 6}/6 Mermi`
      : selectedPiece.characterId === 'three_headed_knight'
      ? ` · ${selectedPiece.headsRemaining ?? 3}/3 Baş`
      : selectedPiece.characterId === 'grim_reaper'
      ? ` · ${selectedPiece.soulsHarvested ?? 0}/3 Ruh`
      : selectedPiece.characterId === 'beast_bishop'
      ? ` · ${selectedPiece.beastKills ?? 0}/3 Av`
      : selectedPiece.characterId === 'phoenix'
      ? ` · ${selectedPiece.rebirthUsed ? 'Yeniden Doğuş Kullanıldı' : 'Yeniden Doğuş Hazır'}`
      : selectedPiece.characterId === 'necromancer'
      ? ` · ${selectedPiece.devouredPatterns?.length ?? 0} Yutulan Güç${selectedPiece.phylacteryUsed ? ' · Phylactery Kullanıldı' : ''}`
      : selectedPiece.characterId === 'the_rider'
      ? ` · Vur-Kaç:${3 - (selectedPiece.abilityUses?.rider_hit_and_run ?? 0)} · Bekle:${3 - (selectedPiece.abilityUses?.rider_stay_still ?? 0)}`
      : selectedPiece.characterId === 'hex_king'
      ? ` · ${selectedPiece.hexSpawnCount ?? 0} Hex Taşı`
      : '';

  const isSniper = selectedPiece.characterId === 'sniper_king';
  const sniperAimAngle = isSniper
    ? typeof selectedPiece.sniperAimAngle === 'number'
      ? selectedPiece.sniperAimAngle
      : selectedPiece.color === 'b'
      ? 180
      : 0
    : 0;
  const sniperAimInfo = isSniper
    ? getSniperAimInfo(board, selectedSquare, sniperAimAngle, selectedPiece.color)
    : null;
  const sniperShotAbility = isSniper
    ? char.abilities.find((a) => a.id === 'sniper_shot')
    : undefined;
  const sniperShotCd = sniperShotAbility ? cooldowns[`${char.id as string}_${sniperShotAbility.id as string}`] || 0 : 0;
  const sniperShotValidation =
    isSniper && sniperShotAbility
      ? getValidAbilityTargets(
          board,
          turn,
          selectedSquare,
          sniperShotAbility,
          playerEnergy,
          powerMode,
          sniperShotCd,
          markers,
          stunnedSquares
        )
      : null;
  const canQuickFireLocked = Boolean(
    isSniper &&
      !isBotThinking &&
      sniperShotAbility &&
      sniperAimInfo?.lockedTargetSquare &&
      sniperShotValidation?.validTargets.includes(sniperAimInfo.lockedTargetSquare)
  );

  return (
    <div
      className="w-full rounded-xl border border-white/15 bg-[#121622]/95 p-2.5 shadow-lg"
      data-testid="ability-dock-active"
    >
      <div className="flex items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <CharacterAvatar
            characterId={char.id}
            color={selectedPiece.color}
            size="sm"
            awakened={selectedPiece.awakened}
            sniperAimAngle={isSniper ? sniperAimAngle : undefined}
          />
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="font-display text-lg font-bold tracking-wide text-white whitespace-nowrap shrink-0">
                {displayName}
              </span>
              <span className="text-xs text-amber-300/90 truncate">
                · {effMove?.label || char.moveProfileLabel} ({selectedSquare.toUpperCase()})
              </span>
              {SURVIVAL_CHARACTER_IDS.has(selectedPiece.characterId) && (
                <span
                  data-testid="survival-passive-badge"
                  className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                    selectedPiece.respawnUsed
                      ? 'bg-slate-800 text-slate-400 border border-white/10'
                      : 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/35'
                  }`}
                >
                  <Shield className="w-2.5 h-2.5" />
                  <span>{selectedPiece.respawnUsed ? '1× Diriliş Kullanıldı' : '1× Diriliş Hazır'}</span>
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 truncate">
              {char.title} · Ayrı Karakter Taşı{resourceSuffix}
            </p>
          </div>
        </div>

        {activeAbility ? (
          <button
            type="button"
            onClick={onCancelAbility}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/15 px-3 py-1.5 text-xs font-semibold text-rose-200 hover:bg-rose-500/25 transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
          >
            <X className="w-3.5 h-3.5" />
            <span>İptal</span>
          </button>
        ) : (
          <div className="flex flex-col items-end shrink-0">
            <span className="text-xs font-mono-num text-amber-300 whitespace-nowrap">
              {powerMode === 'unlimited' ? '∞ Enerji' : `${playerEnergy}/${energyCap} CE`}
            </span>
            {freeAbilityReady && powerMode !== 'unlimited' && (
              <span className="text-[10px] font-bold text-rose-300 whitespace-nowrap">
                İlk Güç: 0 CE
              </span>
            )}
          </div>
        )}
      </div>

      {isSniper && onSetSniperAimAngle && (
        <div className="mb-2 flex items-center justify-between gap-2 text-[11px] px-1">
          <span className="text-amber-300 font-semibold">
            {canQuickFireLocked && sniperAimInfo?.lockedTargetSquare
              ? `Nişan Kilitli (${Math.round(sniperAimAngle)}° → ${sniperAimInfo.lockedTargetSquare.toUpperCase()})`
              : `Nişan Açısı: ${Math.round(sniperAimAngle)}° · Yandaki yön panelinden çevir`}
          </span>
        </div>
      )}

      <div
        className={`grid gap-1.5 sm:gap-2 ${
          char.abilities.length === 1
            ? 'grid-cols-1'
            : char.abilities.length === 2
            ? 'grid-cols-2'
            : char.abilities.length >= 4
            ? 'grid-cols-2'
            : 'grid-cols-3'
        }`}
      >
        {char.abilities.map((ab, idx) => {
          const cd = cooldowns[`${char.id as string}_${ab.id as string}`] || 0;
          const validation = getValidAbilityTargets(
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
          const isTargeting = activeAbility?.id === ab.id;
          const canUse = validation.validTargets.length > 0 && !isBotThinking;
          const effectiveCost = powerMode === 'unlimited' ? 0 : ab.cost;

          return (
            <button
              key={ab.id}
              type="button"
              data-ability-id={ab.id}
              disabled={!canUse}
              onClick={() => (isTargeting ? onCancelAbility() : onSelectAbility(ab))}
              title={validation.reason || ab.description}
              className={`group text-left rounded-lg border p-2 sm:p-2.5 transition-all min-h-[54px] flex flex-col justify-between ${
                isTargeting
                  ? 'border-amber-400 bg-amber-500/20 shadow-[0_0_0_1px_rgba(251,191,36,0.5)]'
                  : canUse
                  ? 'border-white/10 bg-[#1a2030] hover:border-white/30 hover:bg-[#22293d]'
                  : 'border-white/5 bg-[#10141f] opacity-55 cursor-not-allowed'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-1 w-full">
                <span className="text-[11px] font-bold text-white leading-tight flex items-start gap-1 min-w-0 max-w-full">
                  {idx < 4 && (
                    <kbd className="hidden sm:inline-flex items-center justify-center rounded border border-white/15 bg-black/40 px-1 py-0.2 text-[9px] font-mono-num text-slate-400 shrink-0 mt-0.5">
                      {idx + 1}
                    </kbd>
                  )}
                  {isTargeting && <Target className="w-3 h-3 text-amber-300 shrink-0 mt-0.5" />}
                  <span className="break-words">{ab.name}</span>
                </span>
                <span
                  className="font-mono-num text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 whitespace-nowrap"
                  style={{
                    backgroundColor: canUse ? `${ab.accentColor}22` : 'rgba(255,255,255,0.06)',
                    color: canUse ? ab.accentColor : '#94a3b8',
                  }}
                >
                  {cd > 0 && powerMode === 'balanced'
                    ? `${cd}T`
                    : typeof ab.maxUses === 'number'
                    ? `${Math.max(0, ab.maxUses - (selectedPiece.abilityUses?.[ab.id] || 0))}/${ab.maxUses} · ${effectiveCost === 0 ? 'ÜCRETSİZ' : `${effectiveCost} CE`}`
                    : effectiveCost === 0
                    ? 'ÜCRETSİZ'
                    : `${effectiveCost} CE`}
                </span>
              </div>
              <p className="hidden sm:line-clamp-2 text-[11px] leading-snug text-slate-300 mt-1">
                {isTargeting
                  ? 'Tahtadan parlak hedef kareye dokun!'
                  : validation.reason
                  ? validation.reason
                  : isSniper &&
                    ab.id === 'sniper_shot' &&
                    sniperAimInfo?.lockedTargetSquare &&
                    canUse
                  ? `Nişanlı hedefe anında ateş et (${sniperAimInfo.lockedTargetSquare.toUpperCase()})`
                  : isSniper &&
                    ab.id === 'sniper_piercing_shot' &&
                    sniperAimInfo?.pierceHasEnemy &&
                    sniperAimInfo.pierceRayTargetSquare &&
                    canUse
                  ? `Nişanlı hat boyunca delici ateş et (${sniperAimInfo.pierceRayTargetSquare.toUpperCase()})`
                  : ab.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function SniperAimPanel({
  board,
  turn,
  selectedSquare,
  playerColor,
  playerEnergy,
  powerMode,
  cooldowns,
  markers,
  stunnedSquares,
  isBotThinking,
  onSetSniperAimAngle,
  onSelectAbility,
}: {
  board: BoardPlacementMap;
  turn: Color;
  selectedSquare: Square | null;
  playerColor: Color;
  playerEnergy: number;
  powerMode: PowerMode;
  cooldowns: Record<string, number>;
  markers: BoardMarker[];
  stunnedSquares: StunnedSquare[];
  isBotThinking: boolean;
  onSetSniperAimAngle: (angleDeg: number) => void;
  onSelectAbility: (ability: AbilityDefinition) => void;
}) {
  const selectedPiece = selectedSquare ? board[selectedSquare] : null;
  if (
    !selectedSquare ||
    !selectedPiece ||
    selectedPiece.color !== playerColor ||
    selectedPiece.kind !== 'anime' ||
    selectedPiece.characterId !== 'sniper_king'
  ) {
    return null;
  }

  const char = CHARACTERS.sniper_king;
  const sniperAimAngle =
    typeof selectedPiece.sniperAimAngle === 'number'
      ? selectedPiece.sniperAimAngle
      : selectedPiece.color === 'b'
      ? 180
      : 0;
  const sniperAimInfo = getSniperAimInfo(board, selectedSquare, sniperAimAngle, selectedPiece.color);
  const lockedEnemyPiece = sniperAimInfo.lockedTargetSquare
    ? board[sniperAimInfo.lockedTargetSquare]
    : null;
  const sniperShotAbility = char.abilities.find((a) => a.id === 'sniper_shot');
  const sniperShotCd = sniperShotAbility ? cooldowns[`${char.id as string}_${sniperShotAbility.id as string}`] || 0 : 0;
  const sniperShotValidation = sniperShotAbility
    ? getValidAbilityTargets(
        board,
        turn,
        selectedSquare,
        sniperShotAbility,
        playerEnergy,
        powerMode,
        sniperShotCd,
        markers,
        stunnedSquares
      )
    : null;
  const canQuickFireLocked = Boolean(
    !isBotThinking &&
      sniperShotAbility &&
      sniperAimInfo.lockedTargetSquare &&
      sniperShotValidation?.validTargets.includes(sniperAimInfo.lockedTargetSquare)
  );

  const dpadItems: { angle: number; label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
    { angle: 315, label: 'Sol Üst Nişan (315°)', Icon: ArrowUpLeft },
    { angle: 0, label: 'Yukarı Nişan (0°)', Icon: ArrowUp },
    { angle: 45, label: 'Sağ Üst Nişan (45°)', Icon: ArrowUpRight },
    { angle: 270, label: 'Sola Nişan (270°)', Icon: ArrowLeft },
    { angle: -1, label: 'Nişana Ateş Et', Icon: Crosshair },
    { angle: 90, label: 'Sağa Nişan (90°)', Icon: ArrowRight },
    { angle: 225, label: 'Sol Alt Nişan (225°)', Icon: ArrowDownLeft },
    { angle: 180, label: 'Aşağı Nişan (180°)', Icon: ArrowDown },
    { angle: 135, label: 'Sağ Alt Nişan (135°)', Icon: ArrowDownRight },
  ];

  return (
    <div
      className="w-full rounded-xl border border-amber-500/45 bg-[#121622]/95 p-3.5 shadow-xl space-y-3"
      data-testid="sniper-aim-controls"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Crosshair className="w-4 h-4 text-rose-400 shrink-0" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300 truncate">
            Nişancı Tüfeği Nişangahı
          </h3>
        </div>
        <strong className="font-mono-num text-sm text-white shrink-0" data-testid="sniper-aim-angle-value">
          {Math.round(sniperAimAngle)}°
        </strong>
      </div>

      <div className="flex items-center gap-3.5">
        {/* 8-Way Directional D-Pad */}
        <div className="grid grid-cols-3 gap-1 shrink-0" role="group" aria-label="Nişan Yön Tuşları">
          {dpadItems.map((item) => {
            if (item.angle === -1) {
              return (
                <button
                  key="fire-center"
                  type="button"
                  data-testid="sniper-quick-fire"
                  disabled={!canQuickFireLocked}
                  onClick={() => sniperShotAbility && onSelectAbility(sniperShotAbility)}
                  title={
                    canQuickFireLocked && sniperAimInfo.lockedTargetSquare
                      ? `${sniperAimInfo.lockedTargetSquare.toUpperCase()} karesine ateş et`
                      : 'Namluyu düşmana çevirince buradan ateş edebilirsin'
                  }
                  className={`w-9 h-9 rounded-md border flex items-center justify-center transition-colors ${
                    canQuickFireLocked
                      ? 'border-rose-400 bg-rose-600 text-white hover:bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.45)]'
                      : 'border-white/10 bg-[#171c2b] text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <item.Icon className="w-4 h-4" />
                </button>
              );
            }
            const isDirActive = Math.round(sniperAimAngle) === item.angle;
            return (
              <button
                key={item.angle}
                type="button"
                data-aim-dir={item.angle}
                onClick={() => onSetSniperAimAngle(item.angle)}
                aria-label={item.label}
                title={item.label}
                className={`w-9 h-9 rounded-md border flex items-center justify-center transition-colors ${
                  isDirActive
                    ? 'border-amber-400 bg-amber-500/25 text-amber-300'
                    : 'border-white/12 bg-[#161c2c] text-slate-300 hover:border-amber-400/50 hover:text-white'
                }`}
              >
                <item.Icon className="w-4 h-4" />
              </button>
            );
          })}
        </div>

        {/* 360-degree Aim Bar (Oynatma Çubuğu) + Fine Step */}
        <div className="flex-1 min-w-0 space-y-2">
          <input
            type="range"
            min={0}
            max={359}
            step={1}
            value={Math.round(sniperAimAngle)}
            onChange={(e) => onSetSniperAimAngle(Number(e.target.value))}
            aria-label="Nişancı Tüfeği Açı Çubuğu"
            data-testid="sniper-aim-slider"
            className="w-full h-2.5 rounded-lg accent-amber-400 cursor-pointer bg-slate-800"
          />

          <div className="flex items-center justify-between gap-1.5">
            <button
              type="button"
              onClick={() => onSetSniperAimAngle(sniperAimAngle - 5)}
              aria-label="Açıyı 5 derece sola çevir"
              className="flex-1 py-1 rounded border border-white/12 bg-white/5 text-[11px] font-mono-num text-slate-300 hover:text-white inline-flex items-center justify-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>-5°</span>
            </button>
            <button
              type="button"
              onClick={() => onSetSniperAimAngle(sniperAimAngle + 5)}
              aria-label="Açıyı 5 derece sağa çevir"
              className="flex-1 py-1 rounded border border-white/12 bg-white/5 text-[11px] font-mono-num text-slate-300 hover:text-white inline-flex items-center justify-center gap-1"
            >
              <span>+5°</span>
              <RotateCw className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/10 text-[11px]">
        {sniperAimInfo.lockedTargetSquare && lockedEnemyPiece ? (
          <span className="text-rose-300 font-semibold truncate" data-testid="sniper-locked-target">
            Hedef Kilitli: {sniperAimInfo.lockedTargetSquare.toUpperCase()} ({getPieceDisplayName(lockedEnemyPiece)})
          </span>
        ) : (
          <span className="text-slate-400 truncate" data-testid="sniper-locked-target">
            Namluyu rakip taşa çevir — özelliğe basınca ateş eder
          </span>
        )}
        {canQuickFireLocked && sniperShotAbility && (
          <button
            type="button"
            onClick={() => onSelectAbility(sniperShotAbility)}
            className="px-2.5 py-1 rounded bg-rose-600 hover:bg-rose-500 text-white font-bold text-[11px] whitespace-nowrap shrink-0 transition-colors"
          >
            Ateş Et
          </button>
        )}
      </div>
    </div>
  );
}
