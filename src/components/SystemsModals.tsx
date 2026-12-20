import React, { useEffect, useState } from 'react';
import {
  Award,
  Check,
  Coins,
  Crown,
  Flame,
  FlaskConical,
  Lock,
  ShoppingBag,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  MAX_EQUIPPED_RELICS,
  RELICS,
  SHOP_ELIXIRS,
  TOWER_STAGES,
  getLevelFromXp,
  isRelicUnlocked,
  type CareerProfile,
  type ElixirId,
  type RelicDef,
  type RelicId,
} from '../game/gameSystems';
import { RARITY_LABELS_TR, RelicIcon } from './RelicIcon';

export function RelicDraftModal({
  floorTitle,
  options,
  onSelect,
  onSkip,
}: {
  floorTitle: string;
  options: RelicDef[];
  onSelect: (relicId: RelicId) => void;
  onSkip?: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Yadigâr Seçimi"
      data-testid="relic-draft-modal"
    >
      <div className="w-full max-w-2xl rounded-2xl border border-amber-400/40 bg-[#101420] p-6 shadow-2xl space-y-5">
        <div className="text-center space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono-num font-bold uppercase tracking-widest text-amber-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{floorTitle}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Yadigârını Seç!
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Sıradaki boss katında aktif olacak 1 yeni pasif güç ekle.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {options.map((relic) => (
            <button
              key={relic.id}
              type="button"
              data-draft-relic={relic.id}
              onClick={() => onSelect(relic.id)}
              className="group flex flex-col items-start gap-3 rounded-xl border border-white/15 bg-[#171d2e] p-4 text-left hover:-translate-y-0.5 hover:bg-[#1e263c] transition-all"
              style={{ borderColor: `${relic.color}66` }}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span
                  className="w-10 h-10 rounded-xl flex items-center justify-center border"
                  style={{
                    backgroundColor: `${relic.color}20`,
                    borderColor: `${relic.color}66`,
                    color: relic.color,
                  }}
                >
                  <RelicIcon iconKey={relic.iconKey} className="w-5 h-5" />
                </span>
                <span
                  className="text-[10px] font-mono-num font-bold uppercase tracking-wider px-2 py-0.5 rounded"
                  style={{
                    backgroundColor: `${relic.color}22`,
                    color: relic.color,
                  }}
                >
                  {RARITY_LABELS_TR[relic.rarity]}
                </span>
              </div>
              <div>
                <div className="text-sm font-bold text-white group-hover:text-amber-200 transition-colors">
                  {relic.name}
                </div>
                <p className="mt-1 text-xs text-slate-300 leading-snug">{relic.shortDesc}</p>
              </div>
              <div
                className="mt-auto w-full rounded-lg py-1.5 text-center text-xs font-bold transition-colors"
                style={{
                  backgroundColor: `${relic.color}25`,
                  color: relic.color,
                }}
              >
                Bu Yadigârı Al
              </div>
            </button>
          ))}
        </div>

        {onSkip && (
          <div className="text-center">
            <button
              type="button"
              onClick={onSkip}
              className="text-xs text-slate-400 hover:text-white transition-colors"
            >
              Yadigâr almadan sonraki kata geç →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function RelicPickerModal({
  isOpen,
  equipped,
  unlockedShopRelics = [],
  onToggleRelic,
  onOpenShop,
  onClose,
}: {
  isOpen: boolean;
  equipped: RelicId[];
  unlockedShopRelics?: RelicId[];
  onToggleRelic: (id: RelicId) => void;
  onOpenShop?: () => void;
  onClose: () => void;
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Yadigâr Çantası"
      data-testid="relic-picker-modal"
    >
      <div className="w-full max-w-3xl max-h-[88dvh] flex flex-col rounded-2xl border border-amber-400/35 bg-[#101420] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-white">
              Yadigâr Çantası ({equipped.length}/{MAX_EQUIPPED_RELICS})
            </h2>
            <p className="text-xs text-slate-400">
              Maça başlamadan önce oyun kurallarını değiştiren en fazla {MAX_EQUIPPED_RELICS} yadigâr seç.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {onOpenShop && (
              <button
                type="button"
                onClick={onOpenShop}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/15 px-3 py-1.5 text-xs font-bold text-amber-200 hover:bg-amber-500/25 transition-colors"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Altın Dükkanı</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {RELICS.map((relic) => {
            const unlocked = isRelicUnlocked(relic.id, unlockedShopRelics);
            const active = equipped.includes(relic.id);
            const full = !active && equipped.length >= MAX_EQUIPPED_RELICS;
            const disabled = !unlocked || full;
            return (
              <button
                key={relic.id}
                type="button"
                data-relic-id={relic.id}
                disabled={disabled}
                onClick={() => onToggleRelic(relic.id)}
                className={`relative flex items-start gap-2.5 rounded-xl border p-3 text-left transition-all ${
                  active
                    ? 'bg-[#1c243a] shadow-[0_0_0_1px_rgba(251,191,36,0.45)]'
                    : !unlocked
                    ? 'border-amber-400/15 bg-[#121622] opacity-65 cursor-not-allowed'
                    : full
                    ? 'border-white/5 bg-[#121622] opacity-45 cursor-not-allowed'
                    : 'border-white/10 bg-[#151b2b] hover:border-white/30 hover:bg-[#1a2235]'
                }`}
                style={active ? { borderColor: relic.color } : undefined}
              >
                <span
                  className="w-9 h-9 rounded-lg flex items-center justify-center border shrink-0"
                  style={{
                    backgroundColor: `${relic.color}20`,
                    borderColor: `${relic.color}55`,
                    color: relic.color,
                  }}
                >
                  <RelicIcon iconKey={relic.iconKey} className="w-4 h-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-bold text-white truncate">{relic.name}</span>
                    {active ? (
                      <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    ) : !unlocked ? (
                      <Lock className="w-3.5 h-3.5 text-amber-400/80 shrink-0" />
                    ) : null}
                  </div>
                  <div className="text-[10px] font-mono-num font-semibold mt-0.5 flex items-center gap-1.5" style={{ color: relic.color }}>
                    <span>{RARITY_LABELS_TR[relic.rarity]}</span>
                    {!unlocked && relic.shopPriceGold && (
                      <span className="text-amber-300">· Dükkan ({relic.shopPriceGold} Altın)</span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-300 leading-snug mt-1">{relic.shortDesc}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="border-t border-white/10 px-5 py-3 flex items-center justify-between gap-3 bg-[#0c101a]">
          <span className="text-xs text-slate-400">
            Seçili yadigârlar tüm oyun modlarında aktiftir ({RELICS.length} yadigâr mevcut).
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-amber-500 px-5 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400 transition-colors"
          >
            Tamam
          </button>
        </div>
      </div>
    </div>
  );
}

export function CareerModal({
  isOpen,
  profile,
  initialTab = 'career',
  onBuyRelic,
  onBuyElixir,
  onClose,
}: {
  isOpen: boolean;
  profile: CareerProfile;
  initialTab?: 'career' | 'shop';
  onBuyRelic?: (relicId: RelicId) => void;
  onBuyElixir?: (elixirId: ElixirId) => void;
  onClose: () => void;
}) {
  const [activeTab, setActiveTab] = useState<'career' | 'shop'>(initialTab);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;
  const lvl = getLevelFromXp(profile.xp);
  const unlockedSet = new Set(profile.unlockedAchievements);
  const shopRelics = RELICS.filter((r) => Boolean(r.shopPriceGold));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Kariyer ve Altın Dükkanı"
      data-testid="career-modal"
    >
      <div className="w-full max-w-3xl max-h-[88dvh] flex flex-col rounded-2xl border border-emerald-400/30 bg-[#101420] shadow-2xl overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 bg-[#0d111c]">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-amber-300 font-display text-xl font-extrabold">
              {lvl.level}
            </div>
            <div>
              <h2 className="font-display text-2xl font-extrabold text-white">
                Seviye {lvl.level} · Oyuncu Kariyeri
              </h2>
              <div className="flex items-center gap-2 mt-0.5">
                <div className="w-40 h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all"
                    style={{ width: `${lvl.pct}%` }}
                  />
                </div>
                <span className="text-[11px] font-mono-num text-slate-300">
                  {lvl.currentLevelXp}/{lvl.nextLevelXp} XP
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div
              data-testid="career-gold-balance"
              className="inline-flex items-center gap-1.5 rounded-lg border border-yellow-400/40 bg-yellow-500/15 px-3 py-1.5 text-xs font-mono-num font-bold text-yellow-300"
            >
              <Coins className="w-3.5 h-3.5" />
              <span>{profile.gold} Altın</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Tab Switcher */}
        <div className="flex items-center gap-2 border-b border-white/10 px-5 py-2.5 bg-[#0f1422]">
          <button
            type="button"
            data-testid="career-tab-career"
            onClick={() => setActiveTab('career')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
              activeTab === 'career'
                ? 'bg-emerald-500 text-slate-950'
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>Kariyer &amp; Başarımlar ({profile.unlockedAchievements.length}/{ACHIEVEMENTS.length})</span>
          </button>
          <button
            type="button"
            data-testid="career-tab-shop"
            onClick={() => setActiveTab('shop')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
              activeTab === 'shop'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Altın Dükkanı</span>
          </button>
        </div>

        {activeTab === 'career' ? (
          <div className="overflow-y-auto p-5 space-y-5">
            {/* Stats Summary */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="rounded-xl border border-white/10 bg-[#161c2c] p-3">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                  <Trophy className="w-3.5 h-3.5 text-amber-400" />
                  <span>Galibiyet</span>
                </div>
                <div className="font-mono-num text-2xl font-extrabold text-white mt-0.5">
                  {profile.wins}
                  <span className="text-xs font-medium text-slate-400"> / {profile.totalMatches} maç</span>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#161c2c] p-3">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                  <Coins className="w-3.5 h-3.5 text-yellow-400" />
                  <span>Altın</span>
                </div>
                <div className="font-mono-num text-2xl font-extrabold text-yellow-300 mt-0.5">
                  {profile.gold}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#161c2c] p-3">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                  <Crown className="w-3.5 h-3.5 text-purple-400" />
                  <span>Kule Rekoru</span>
                </div>
                <div className="font-mono-num text-2xl font-extrabold text-purple-300 mt-0.5">
                  {profile.bestTowerFloor}/{TOWER_STAGES.length}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#161c2c] p-3">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                  <Flame className="w-3.5 h-3.5 text-rose-400" />
                  <span>Maks. Kombo</span>
                </div>
                <div className="font-mono-num text-2xl font-extrabold text-rose-300 mt-0.5">
                  {profile.bestCombo > 0 ? `x${profile.bestCombo}` : '—'}
                </div>
              </div>
            </div>

            {/* 18 Achievements */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-300">
                  <Award className="w-4 h-4 text-emerald-400" />
                  <span>Başarım Rozetleri ({profile.unlockedAchievements.length}/{ACHIEVEMENTS.length})</span>
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {ACHIEVEMENTS.map((ach) => {
                  const unlocked = unlockedSet.has(ach.id);
                  return (
                    <div
                      key={ach.id}
                      className={`rounded-xl border p-3 transition-all ${
                        unlocked
                          ? 'bg-[#1a2236]'
                          : 'border-white/5 bg-[#121622] opacity-55'
                      }`}
                      style={unlocked ? { borderColor: `${ach.color}66` } : undefined}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-xs font-bold truncate"
                          style={{ color: unlocked ? ach.color : '#94a3b8' }}
                        >
                          {ach.name}
                        </span>
                        {unlocked ? (
                          <Check className="w-3.5 h-3.5 shrink-0" style={{ color: ach.color }} />
                        ) : (
                          <Lock className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                        )}
                      </div>
                      <p className="text-[11px] text-slate-300 mt-1 leading-snug">{ach.description}</p>
                      <div className="text-[10px] font-mono-num text-amber-300/90 mt-1.5">
                        +{ach.rewardXp} XP
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="overflow-y-auto p-5 space-y-5" data-testid="gold-shop-panel">
            {/* Consumable Tactical Elixirs */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
                  <FlaskConical className="w-4 h-4" />
                  <span>Savaş İksirleri (Maç İçi Taktik Güçlendiriciler)</span>
                </h3>
                <span className="text-[11px] text-slate-400">Maçta tur harcamadan anında kullanılır</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {SHOP_ELIXIRS.map((elx) => {
                  const ownedCount = profile.elixirs[elx.id] ?? 0;
                  const canAfford = profile.gold >= elx.priceGold;
                  return (
                    <div
                      key={elx.id}
                      className="flex flex-col justify-between rounded-xl border bg-[#151b2c] p-3.5"
                      style={{ borderColor: `${elx.color}55` }}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="text-[10px] font-mono-num font-bold px-2 py-0.5 rounded"
                            style={{ backgroundColor: `${elx.color}25`, color: elx.color }}
                          >
                            {elx.badge}
                          </span>
                          <span
                            data-elixir-stock={elx.id}
                            className="text-[11px] font-mono-num font-bold text-slate-300"
                          >
                            Stok: {ownedCount}
                          </span>
                        </div>
                        <div className="text-sm font-bold text-white mt-2">{elx.name}</div>
                        <p className="text-[11px] text-slate-300 leading-snug mt-1">{elx.shortDesc}</p>
                      </div>
                      <button
                        type="button"
                        data-testid={`buy-elixir-${elx.id}`}
                        disabled={!canAfford || !onBuyElixir}
                        onClick={() => onBuyElixir?.(elx.id)}
                        className={`mt-3 w-full rounded-lg py-1.5 px-3 text-xs font-bold transition-colors flex items-center justify-center gap-1.5 ${
                          canAfford
                            ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        <Coins className="w-3.5 h-3.5" />
                        <span>Satın Al · {elx.priceGold} Altın</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Unlockable Mythic & Rare Shop Relics */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                  <Sparkles className="w-4 h-4" />
                  <span>Özel Dükkan Yadigârları ({profile.unlockedRelics.length}/{shopRelics.length} Açık)</span>
                </h3>
                <span className="text-[11px] text-slate-400">Satın alınınca Yadigâr Çantasında seçilebilir</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {shopRelics.map((relic) => {
                  const unlocked = profile.unlockedRelics.includes(relic.id);
                  const price = relic.shopPriceGold ?? 150;
                  const canAfford = !unlocked && profile.gold >= price;
                  return (
                    <div
                      key={relic.id}
                      className="flex flex-col justify-between rounded-xl border bg-[#151b2c] p-3.5"
                      style={{ borderColor: unlocked ? `${relic.color}99` : 'rgba(255,255,255,0.12)' }}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="w-8 h-8 rounded-lg flex items-center justify-center border"
                            style={{
                              backgroundColor: `${relic.color}20`,
                              borderColor: `${relic.color}55`,
                              color: relic.color,
                            }}
                          >
                            <RelicIcon iconKey={relic.iconKey} className="w-4 h-4" />
                          </span>
                          <span
                            className="text-[10px] font-mono-num font-bold uppercase px-2 py-0.5 rounded"
                            style={{ backgroundColor: `${relic.color}22`, color: relic.color }}
                          >
                            {RARITY_LABELS_TR[relic.rarity]}
                          </span>
                        </div>
                        <div className="text-xs font-bold text-white mt-2">{relic.name}</div>
                        <p className="text-[11px] text-slate-300 leading-snug mt-1">{relic.shortDesc}</p>
                      </div>

                      {unlocked ? (
                        <div className="mt-3 w-full rounded-lg py-1.5 px-3 text-xs font-bold bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 flex items-center justify-center gap-1.5">
                          <Check className="w-3.5 h-3.5" />
                          <span>Çantada Açıldı</span>
                        </div>
                      ) : (
                        <button
                          type="button"
                          data-testid={`buy-relic-${relic.id}`}
                          disabled={!canAfford || !onBuyRelic}
                          onClick={() => onBuyRelic?.(relic.id)}
                          className={`mt-3 w-full rounded-lg py-1.5 px-3 text-xs font-bold transition-colors flex items-center justify-center gap-1.5 ${
                            canAfford
                              ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                              : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                          }`}
                        >
                          <Coins className="w-3.5 h-3.5" />
                          <span>Kilidi Aç · {price} Altın</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
