import React, { useState } from 'react';
import { Dices, Play, SlidersHorizontal } from 'lucide-react';
import titleArenaBg from '../assets/images/title_arena_bg_1796852464384.jpg';
import { BOSS_BOTS, MARVEL_BOTS, NORMAL_BOTS, getBotById } from '../game/bots';
import { LAYOUT_PRESETS } from '../game/characters';
import type { BotCategory, BotId, PowerMode } from '../game/types';
import { CharacterAvatar, NormalBotAvatar } from './CharacterAvatar';

interface TitleScreenProps {
  selectedBotId: BotId;
  powerMode: PowerMode;
  botPowersEnabled: boolean;
  activeLayoutName: string;
  onSelectPreset: (presetId: string) => void;
  onRandomizeSquad: () => void;
  onSelectBot: (botId: BotId) => void;
  onChangePowerMode: (m: PowerMode) => void;
  onToggleBotPowers: (enabled: boolean) => void;
  onStartGame: () => void;
  onOpenEditor: () => void;
}

export function TitleScreen({
  selectedBotId,
  powerMode,
  botPowersEnabled,
  activeLayoutName,
  onSelectPreset,
  onRandomizeSquad,
  onSelectBot,
  onChangePowerMode,
  onToggleBotPowers,
  onStartGame,
  onOpenEditor,
}: TitleScreenProps) {
  const activeBot = getBotById(selectedBotId);
  const [botCategory, setBotCategory] = useState<BotCategory>(() => activeBot.category);
  const [botSearch, setBotSearch] = useState<string>('');
  const rawDisplayedBots =
    botCategory === 'normal' ? NORMAL_BOTS : botCategory === 'marvel' ? MARVEL_BOTS : BOSS_BOTS;
  const displayedBots =
    botCategory === 'boss' && botSearch.trim()
      ? rawDisplayedBots.filter((b) => {
          const q = botSearch.trim().toLowerCase();
          return (
            b.name.toLowerCase().includes(q) ||
            b.title.toLowerCase().includes(q) ||
            String(b.elo).includes(q)
          );
        })
      : rawDisplayedBots;

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#0b0d13] flex items-center">
      {/* Generated Anime Key-Art Backdrop */}
      <img
        src={titleArenaBg}
        alt="Anime Satranç Arenası"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-right opacity-80"
      />
      {/* Left Negative Space Scrim */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(11,13,19,0.98) 0%, rgba(11,13,19,0.92) 52%, rgba(11,13,19,0.42) 100%)',
        }}
      />

      {/* Main Content Anchored in Left Calm Negative Space */}
      <main className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-10 py-6 sm:py-8 flex flex-col justify-between min-h-[100dvh]">
        <div className="my-auto max-w-2xl space-y-5">
          {/* Bespoke Inline SVG Title Emblem */}
          <div>
            <svg
              viewBox="0 0 580 118"
              className="w-full max-w-[460px] h-auto"
              role="img"
              aria-label="Anime Satranç: Domain Gambit"
            >
              <defs>
                <linearGradient id="goldEmblem" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#fef08a" />
                  <stop offset="50%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#ea580c" />
                </linearGradient>
              </defs>
              {/* Crown + Slash Crest */}
              <path
                d="M14 54 L26 24 L42 40 L56 16 L70 40 L86 24 L98 54 Z"
                fill="none"
                stroke="url(#goldEmblem)"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <path d="M8 62 L104 62" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
              <text
                x="118"
                y="54"
                fill="#f8fafc"
                fontFamily="Barlow Condensed, sans-serif"
                fontWeight="800"
                fontSize="44"
                letterSpacing="2"
              >
                ANİME SATRANÇ
              </text>
              <text
                x="120"
                y="84"
                fill="#f59e0b"
                fontFamily="Barlow Condensed, sans-serif"
                fontWeight="700"
                fontSize="17"
                letterSpacing="1.8"
              >
                NORMAL BOTLAR · ANİME & VİDEO EFSANELERİ
              </text>
            </svg>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              Kulüp ve büyükusta satranç botlarına karşı Üç Başlı At, Keskin Nişancı Şah, Canavar Fil, Azrail ve diğer efsane taşlarla klasik satranç oynayın.
            </p>
          </div>

          {/* Match Configuration Controls */}
          <div className="space-y-4">
            {/* Quick Mode / Board Layout Preset */}
            <div>
              <label
                htmlFor="title-preset-select"
                className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5"
              >
                Tahta Düzeni & Evren Modu
              </label>
              <select
                id="title-preset-select"
                value={LAYOUT_PRESETS.find((p) => p.name === activeLayoutName)?.id || 'custom'}
                onChange={(e) => {
                  if (e.target.value !== 'custom') onSelectPreset(e.target.value);
                }}
                className="w-full max-w-xl rounded-lg border border-white/15 bg-[#161b29]/95 px-3 py-2.5 text-xs sm:text-sm font-semibold text-white focus:outline-none focus:border-amber-400"
              >
                {LAYOUT_PRESETS.map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {preset.name}
                  </option>
                ))}
                {!LAYOUT_PRESETS.some((p) => p.name === activeLayoutName) && (
                  <option value="custom">{activeLayoutName}</option>
                )}
              </select>
            </div>

            {/* Bot Selector (Normal Chess Bots OR Marvel Bots) */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="inline-flex rounded-lg bg-[#161b29]/90 p-1 border border-white/10">
                  <button
                    type="button"
                    data-bot-tab="normal"
                    onClick={() => {
                      setBotCategory('normal');
                      if (activeBot.category !== 'normal') onSelectBot('ustad_demir');
                    }}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap min-h-[34px] ${
                      botCategory === 'normal'
                        ? 'bg-amber-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Normal ({NORMAL_BOTS.length})
                  </button>
                  <button
                    type="button"
                    data-bot-tab="marvel"
                    onClick={() => {
                      setBotCategory('marvel');
                      if (activeBot.category !== 'marvel') onSelectBot('loki');
                    }}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap min-h-[34px] ${
                      botCategory === 'marvel'
                        ? 'bg-rose-500 text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Marvel ({MARVEL_BOTS.length})
                  </button>
                  <button
                    type="button"
                    data-bot-tab="boss"
                    onClick={() => {
                      setBotCategory('boss');
                      if (activeBot.category !== 'boss') onSelectBot('gojo');
                    }}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap min-h-[34px] ${
                      botCategory === 'boss'
                        ? 'bg-purple-500 text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Boss Botları ({BOSS_BOTS.length})
                  </button>
                </div>

                <span className="text-xs font-mono-num font-bold text-amber-300 whitespace-nowrap">
                  {activeBot.name} · {activeBot.elo} ELO
                </span>
              </div>

              {botCategory === 'boss' && (
                <div className="mb-2">
                  <input
                    type="text"
                    value={botSearch}
                    onChange={(e) => setBotSearch(e.target.value)}
                    placeholder="Boss veya ELO ara... (örn. 3000, Apex, Garou, SCP)"
                    aria-label="Boss bot ara"
                    className="w-full rounded-lg border border-white/15 bg-[#141927]/95 px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-purple-400 focus:outline-none"
                  />
                </div>
              )}

              <div
                className={`grid grid-cols-1 sm:grid-cols-2 gap-2 ${
                  botCategory === 'boss' ? 'max-h-[310px] overflow-y-auto pr-1' : ''
                }`}
                data-testid="bot-selection-grid"
              >
                {displayedBots.map((bot) => {
                  const active = selectedBotId === bot.id;
                  return (
                    <button
                      key={bot.id}
                      type="button"
                      data-bot-id={bot.id}
                      onClick={() => onSelectBot(bot.id)}
                      className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all min-h-[58px] ${
                        active
                          ? 'border-amber-400 bg-[#1d2336] shadow-[0_0_0_1px_rgba(251,191,36,0.45)]'
                          : 'border-white/10 bg-[#141927]/90 hover:border-white/30 hover:bg-[#192032]'
                      }`}
                    >
                      <div className="shrink-0">
                        {bot.normalAvatarVariant ? (
                          <NormalBotAvatar variant={bot.normalAvatarVariant} size="sm" />
                        ) : bot.characterId ? (
                          <CharacterAvatar characterId={bot.characterId} color="b" size="sm" />
                        ) : null}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs sm:text-sm font-bold text-white truncate">
                            {bot.name}
                          </span>
                          <span
                            className="font-mono-num text-xs font-extrabold shrink-0"
                            style={{ color: active ? '#fbbf24' : bot.accentColor }}
                          >
                            {bot.elo} ELO
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400 truncate mt-0.5">
                          {bot.alignment} · {bot.intelligenceLabel}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Marvel Bot Persona Quote Preview */}
              <div
                className="mt-2 rounded-lg border border-white/10 bg-[#131826]/95 px-3 py-2 flex items-start gap-2.5"
                style={{ borderLeftWidth: '3px', borderLeftColor: activeBot.accentColor }}
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-slate-300">
                    {activeBot.title} · {activeBot.powerLabel}
                  </div>
                  <p className="text-xs italic text-slate-200 mt-0.5 leading-snug">
                    “{activeBot.dialogues.greeting[0]}”
                  </p>
                </div>
              </div>
            </div>

            {/* Energy / Power Rules */}
            <div className="flex flex-wrap items-center gap-4">
              <div>
                <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                  Özel Güç Modu
                </span>
                <div className="inline-flex rounded-lg bg-[#161b29]/90 p-1 border border-white/10">
                  <button
                    type="button"
                    onClick={() => onChangePowerMode('balanced')}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap min-h-[36px] ${
                      powerMode === 'balanced'
                        ? 'bg-slate-100 text-slate-900'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Dengeli (CE Enerji)
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangePowerMode('unlimited')}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap min-h-[36px] ${
                      powerMode === 'unlimited'
                        ? 'bg-amber-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Sınırsız Güç
                  </button>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                  Bot Özel Güçleri
                </span>
                <div className="inline-flex rounded-lg bg-[#161b29]/90 p-1 border border-white/10">
                  <button
                    type="button"
                    onClick={() => onToggleBotPowers(true)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap min-h-[36px] ${
                      botPowersEnabled
                        ? 'bg-rose-500 text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Açık
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleBotPowers(false)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap min-h-[36px] ${
                      !botPowersEnabled
                        ? 'bg-slate-100 text-slate-900'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Kapalı
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              data-start="true"
              onClick={onStartGame}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Oyuna Başla</span>
            </button>

            <button
              type="button"
              onClick={onOpenEditor}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-[#151a29]/90 px-5 py-3.5 text-sm font-semibold text-white hover:border-white/40 hover:bg-[#1c2336] transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Satranç Setini Düzenle</span>
            </button>

            <button
              type="button"
              data-testid="title-random-squad"
              onClick={onRandomizeSquad}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky-400/35 bg-sky-500/15 px-4 py-3.5 text-sm font-semibold text-sky-200 hover:border-sky-400/60 hover:bg-sky-500/25 transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
            >
              <Dices className="w-4 h-4" />
              <span>Rastgele Kadro</span>
            </button>
          </div>
        </div>

        {/* Flat Single-Line Control Hint */}
        <div className="pt-4 text-xs text-slate-400">
          Taş Seç: Tıkla veya Dokun · Özel Güçler: Seçili taşın altında açılır · Başlat: Enter / Space
        </div>
      </main>
    </div>
  );
}
