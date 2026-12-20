import React from 'react';
import type { Color } from 'chess.js';
import { Award, Coins, Crown, Pause, Play, RotateCcw, Home, Sparkles } from 'lucide-react';
import { PIECE_LABELS_TR } from '../game/characters';
import type { AchievementDef } from '../game/gameSystems';
import type { CharacterId, NormalBotId } from '../game/types';
import { CharacterAvatar, NormalBotAvatar } from './CharacterAvatar';
import { ClassicChessPiece } from './ClassicChessPiece';

export function PromotionModal({
  color,
  onSelect,
}: {
  color: Color;
  onSelect: (piece: 'q' | 'r' | 'b' | 'n') => void;
}) {
  const options: ('q' | 'r' | 'b' | 'n')[] = ['q', 'r', 'b', 'n'];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Terfi Seçimi"
    >
      <div className="w-full max-w-sm rounded-2xl border border-amber-400/40 bg-[#121622] p-5 shadow-2xl">
        <h3 className="font-display text-2xl font-bold text-white mb-1">Piyon Terfisi!</h3>
        <p className="text-xs text-slate-400 mb-4">Klasik piyonunu hangi klasik taşa terfi ettirmek istiyorsun?</p>
        <div className="grid grid-cols-2 gap-2.5">
          {options.map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => onSelect(role)}
              className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#1a2030] p-3 text-left hover:border-amber-400 hover:bg-[#232b42] transition-colors min-h-[60px]"
            >
              <div className="w-9 h-9 flex items-center justify-center shrink-0">
                <ClassicChessPiece type={role} color={color} />
              </div>
              <div className="text-sm font-bold text-white">{PIECE_LABELS_TR[role]}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PauseModal({
  botName,
  onResume,
  onRestart,
  onGoTitle,
}: {
  botName?: string;
  onResume: () => void;
  onRestart: () => void;
  onGoTitle: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Oyun Duraklatıldı"
    >
      <div className="w-full max-w-sm rounded-2xl border border-white/15 bg-[#121622] p-6 shadow-2xl text-center space-y-5">
        <div className="mx-auto w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
          <Pause className="w-6 h-6" />
        </div>
        <div>
          <h2 className="font-display text-3xl font-bold text-white">Oyun Duraklatıldı</h2>
          <p className="text-xs text-slate-400 mt-1">
            {botName ? `${botName} ve zaman sayacı beklemeye alındı.` : 'Bot ve zaman sayacı beklemeye alındı.'}
          </p>
        </div>
        <div className="space-y-2.5">
          <button
            type="button"
            onClick={onResume}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400 transition-colors min-h-[46px]"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Devam Et</span>
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors min-h-[46px]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Yeniden Başlat</span>
          </button>
          <button
            type="button"
            onClick={onGoTitle}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-slate-300 hover:bg-white/5 transition-colors min-h-[46px]"
          >
            <Home className="w-4 h-4" />
            <span>Ana Menüye Dön</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function GameOverModal({
  winner,
  reason,
  moveCount,
  abilitiesUsed,
  enemiesDefeated = 0,
  maxCombo = 0,
  dioCheckmate,
  botName,
  botCharacterId,
  botNormalAvatarVariant,
  botElo,
  botQuote,
  xpEarned,
  goldEarned,
  leveledUp,
  newAchievements,
  towerFloor,
  towerTotalFloors,
  onNextTowerFloor,
  onRestart,
  onGoTitle,
}: {
  winner: 'w' | 'b' | 'draw';
  reason: string;
  moveCount: number;
  abilitiesUsed: number;
  enemiesDefeated?: number;
  maxCombo?: number;
  dioCheckmate: boolean;
  botName?: string;
  botCharacterId?: CharacterId;
  botNormalAvatarVariant?: NormalBotId;
  botElo?: number;
  botQuote?: string;
  xpEarned?: number;
  goldEarned?: number;
  leveledUp?: boolean;
  newAchievements?: AchievementDef[];
  towerFloor?: number | null;
  towerTotalFloors?: number;
  onNextTowerFloor?: () => void;
  onRestart: () => void;
  onGoTitle: () => void;
}) {
  const isPlayerWin = winner === 'w';
  const isDraw = winner === 'draw';
  const canAdvanceTower =
    isPlayerWin &&
    typeof towerFloor === 'number' &&
    typeof towerTotalFloors === 'number' &&
    towerFloor < towerTotalFloors &&
    typeof onNextTowerFloor === 'function';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Maç Sonucu"
    >
      <div className="w-full max-w-md rounded-2xl border border-amber-400/35 bg-[#121622] p-6 shadow-2xl text-center space-y-5">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center text-amber-400">
          {botNormalAvatarVariant ? (
            <NormalBotAvatar variant={botNormalAvatarVariant} size="md" />
          ) : botCharacterId ? (
            <CharacterAvatar characterId={botCharacterId} color="b" size="md" />
          ) : (
            <Crown className="w-7 h-7" />
          )}
        </div>

        <div>
          <div className="font-mono-num text-xs font-bold uppercase tracking-widest text-amber-400 mb-1">
            {dioCheckmate
              ? 'ZA WARUDO · CHECKMATE DA!'
              : isDraw
              ? 'BERABERLİK'
              : botName
              ? `${botName} · ${botElo ?? ''} ELO`
              : 'MAÇ TAMAMLANDI'}
          </div>
          <h2 className="font-display text-4xl font-extrabold text-white">
            {isPlayerWin ? 'Zafer Senin!' : isDraw ? 'Berabere Bitti' : `${botName || 'Bot'} Kazandı`}
          </h2>
          <p className="text-sm text-slate-300 mt-1.5">{reason}</p>
        </div>

        {botQuote && (
          <div className="rounded-xl border border-white/10 bg-[#171c2b] px-3.5 py-2.5 text-left">
            <div className="text-[11px] font-semibold text-amber-300">{botName || 'Rakip Bot'}:</div>
            <p className="text-xs italic text-slate-200 mt-0.5 leading-snug">“{botQuote}”</p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2.5 text-left">
          <div className="rounded-xl border border-white/10 bg-[#181d2d] p-3">
            <div className="text-[11px] uppercase tracking-wider text-slate-400">Toplam Hamle</div>
            <div className="font-mono-num text-2xl font-bold text-white">{moveCount}</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#181d2d] p-3">
            <div className="text-[11px] uppercase tracking-wider text-slate-400">Özel Güç Kullanımı</div>
            <div className="font-mono-num text-2xl font-bold text-amber-400">{abilitiesUsed}</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#181d2d] p-3">
            <div className="text-[11px] uppercase tracking-wider text-slate-400">Alınan Rakip Taş</div>
            <div className="font-mono-num text-2xl font-bold text-emerald-400">{enemiesDefeated}</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#181d2d] p-3">
            <div className="text-[11px] uppercase tracking-wider text-slate-400">Maks. Tur Kombosu</div>
            <div className="font-mono-num text-2xl font-bold text-rose-400">
              {maxCombo > 0 ? `x${maxCombo}` : '—'}
            </div>
          </div>
        </div>

        {(typeof xpEarned === 'number' || (newAchievements && newAchievements.length > 0)) && (
          <div className="rounded-xl border border-emerald-400/30 bg-emerald-950/25 p-3 text-left space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-num">
              <span className="inline-flex items-center gap-1 font-bold text-emerald-300">
                <Sparkles className="w-3.5 h-3.5" />+{xpEarned ?? 0} XP {leveledUp ? '· SEVİYE ATLADIN!' : ''}
              </span>
              <span className="inline-flex items-center gap-1 font-bold text-yellow-300">
                <Coins className="w-3.5 h-3.5" />+{goldEarned ?? 0} Altın
              </span>
            </div>
            {newAchievements && newAchievements.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {newAchievements.map((ach) => (
                  <span
                    key={ach.id}
                    className="inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-bold"
                    style={{
                      borderColor: `${ach.color}66`,
                      backgroundColor: `${ach.color}20`,
                      color: ach.color,
                    }}
                  >
                    <Award className="w-3 h-3" />
                    {ach.name}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          {canAdvanceTower ? (
            <button
              type="button"
              data-testid="tower-next-floor-btn"
              onClick={onNextTowerFloor}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-purple-500 px-5 py-3 text-sm font-bold text-white hover:bg-purple-400 transition-colors min-h-[46px]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Yadigâr Seç · Kat {(towerFloor ?? 1) + 1}</span>
            </button>
          ) : (
            <button
              type="button"
              data-start="true"
              onClick={onRestart}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400 transition-colors min-h-[46px]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Tekrar Oyna</span>
            </button>
          )}
          <button
            type="button"
            onClick={onGoTitle}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors min-h-[46px]"
          >
            <Home className="w-4 h-4" />
            <span>Ana Menü</span>
          </button>
        </div>
      </div>
    </div>
  );
}
