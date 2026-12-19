import type {
  AbilityDefinition,
  AnimeCharacter,
  BoardPlacementMap,
  CharacterId,
  LayoutPreset,
  MovePattern,
} from './types';

export type Wave20EffectKind =
  | 'eternity_nova'
  | 'omega_sanctuary'
  | 'oblivion_cascade'
  | 'phase_ascension'
  | 'imperial_superburst'
  | 'chrono_sanctum'
  | 'singularity_pull'
  | 'star_blink'
  | 'galaxia_spiral'
  | 'abyss_collapse'
  | 'supernova_cross'
  | 'chain_lightning'
  | 'swap_strike'
  | 'ray_3hit'
  | 'instant_stasis'
  | 'instant_summon'
  | 'enemy_seal'
  | 'diagonal_nova';

export interface Wave20EffectMeta {
  kind: Wave20EffectKind;
  maxKills?: number;
  stunReason?: 'eternity_lock' | 'sanctuary_freeze' | 'imperial_lock' | 'sanctum_stasis' | 'supernova_burn';
  summonId?: CharacterId;
  duration?: number;
}

export const WAVE20_ABILITY_EFFECTS: Record<string, Wave20EffectMeta> = {};

function makeClassicBackRank(color: 'w' | 'b', rank: '1' | '8'): BoardPlacementMap {
  const map: BoardPlacementMap = {};
  const types = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'] as const;
  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const;
  files.forEach((f, idx) => {
    map[`${f}${rank}` as keyof BoardPlacementMap] = { kind: 'chess', color, type: types[idx] };
  });
  return map;
}

function makeClassicPawns(color: 'w' | 'b', rank: '2' | '7'): BoardPlacementMap {
  const map: BoardPlacementMap = {};
  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const;
  files.forEach((f) => {
    map[`${f}${rank}` as keyof BoardPlacementMap] = { kind: 'chess', color, type: 'p' };
  });
  return map;
}

type MoveChoice =
  | 'eternity_lance_move'
  | 'omega_wraith_move'
  | 'horizon_emperor_move'
  | 'ascended_god_move';

const MOVE_LABELS: Record<MoveChoice, string> = {
  eternity_lance_move: 'Ebediyet Mızrağı (Tam Düz + 6 Çapraz + At + Deve)',
  omega_wraith_move: 'Omega Hayaleti (6 Çapraz + 5 Düz + Zebra + Dabbaba)',
  horizon_emperor_move: 'Ufuk İmparatoru (Tam Çapraz + Tam Düz + Alfil + At)',
  ascended_god_move: 'Yükselmiş Tanrı (Tam Düz + Tam Çapraz + At + Dabbaba)',
};

type AbTuple = [
  id: string,
  name: string,
  jp: string,
  desc: string,
  color: string,
  cost: number,
  cd: number,
  kind: Wave20EffectKind,
  vfx: AbilityDefinition['vfxType'],
  maxKills?: number,
  stunReason?: Wave20EffectMeta['stunReason'],
  summonId?: CharacterId,
];

interface CharSpec {
  id: CharacterId;
  name: string;
  title: string;
  series: string;
  themeColor: string;
  glowColor: string;
  quote: string;
  move: MoveChoice;
  fenProxy: 'q' | 'r' | 'b' | 'n';
  range: number;
  survival?: boolean;
  a1: AbTuple;
  a2: AbTuple;
  a3: AbTuple;
  a4: AbTuple;
}

function targetTypeFor(kind: Wave20EffectKind): AbilityDefinition['targetType'] {
  switch (kind) {
    case 'eternity_nova':
    case 'omega_sanctuary':
    case 'oblivion_cascade':
    case 'phase_ascension':
    case 'imperial_superburst':
    case 'chrono_sanctum':
    case 'singularity_pull':
    case 'star_blink':
    case 'galaxia_spiral':
    case 'abyss_collapse':
    case 'supernova_cross':
    case 'diagonal_nova':
      return 'empty_square';
    case 'ray_3hit':
      return 'ray_direction';
    case 'chain_lightning':
    case 'swap_strike':
    case 'enemy_seal':
      return 'enemy_piece';
    case 'instant_stasis':
    case 'instant_summon':
    default:
      return 'instant';
  }
}

function buildAbility(t: AbTuple): AbilityDefinition {
  const [id, name, japaneseTag, description, accentColor, cost, cooldownTurns, kind, vfxType, maxKills, stunReason, summonId] = t;
  WAVE20_ABILITY_EFFECTS[id] = {
    kind,
    maxKills:
      maxKills ??
      (kind === 'eternity_nova' || kind === 'oblivion_cascade' || kind === 'imperial_superburst' || kind === 'singularity_pull' || kind === 'galaxia_spiral' || kind === 'abyss_collapse' || kind === 'supernova_cross' || kind === 'chain_lightning'
        ? 4
        : 2),
    stunReason: stunReason ?? (kind === 'omega_sanctuary' ? 'sanctuary_freeze' : 'eternity_lock'),
    summonId,
    duration: kind === 'omega_sanctuary' || kind === 'chrono_sanctum' ? 4 : 3,
  };
  return {
    id,
    name,
    japaneseTag,
    description,
    cost,
    cooldownTurns,
    targetType: targetTypeFor(kind),
    range: kind === 'instant_stasis' || kind === 'instant_summon' ? 0 : 8,
    accentColor,
    vfxType,
  };
}

const SPECS: CharSpec[] = [
  // ================= PACK 1: DRAGON BALL & ANİME ZİRVESİ (10) =================
  {
    id: 'beerus_destroyer_apex', name: 'Beerus (Hakai Apex)', title: 'Evren 7 Yıkım Tanrısı', series: 'Dragon Ball / Anime Tanrıları',
    themeColor: '#7e22ce', glowColor: '#facc15', quote: 'Yaratmadan önce yıkım gelmelidir.', move: 'ascended_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_bee_1', 'Ebedi Hakai Küresi', '破壊', 'Yıldız patlamasıyla 4 rakibi siler, ebediyet mührü bırakır.', '#c084fc', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a2: ['w20_bee_2', 'Kıyamet Dalgası', '滅界', '5×5 çekim ve zincir yıkımla 3 rakibi yutar.', '#a855f7', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a3: ['w20_bee_3', 'Yıkım Mabedi', '神域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fde047', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a4: ['w20_bee_4', 'Tanrısal Sıçrayış', '瞬滅', 'Işınlanır, 2 rakibi siler ve kutsal bırakır.', '#e879f9', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'sanctuary_freeze'],
  },
  {
    id: 'whis_angel_ui', name: 'Whis (Melek İçgüdüsü)', title: 'Evren 7 Rehberi · Zaman Geri Alıcı', series: 'Dragon Ball / Anime Tanrıları',
    themeColor: '#38bdf8', glowColor: '#f8fafc', quote: 'Zamanı üç dakika geri sarmaya ne dersiniz?', move: 'horizon_emperor_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_whi_1', 'Omega Melek Mabedi', '天使界', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#7dd3fc', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a2: ['w20_whi_2', 'Yükselmiş İçgüdü', '極意', 'Işınlanır, 2 rakibi etkisiz kılar ve kutsal bırakır.', '#e0f2fe', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'sanctuary_freeze'],
    a3: ['w20_whi_3', 'Göksel Zaman Kilidi', '時戻', 'Tüm rakipleri 1 tur kilitler, +1 hamle verir.', '#38bdf8', 5, 4, 'instant_stasis', 'omega_sanctuary_aura', 0, 'sanctuary_freeze'],
    a4: ['w20_whi_4', 'Asa Yıldızı', '神杖', 'Yıldız patlamasıyla 3 rakibi siler.', '#bae6fd', 5, 3, 'eternity_nova', 'eternity_star_burst', 3, 'eternity_lock'],
  },
  {
    id: 'zeno_grand_omni', name: 'Zeno (Büyük Omni-Kral)', title: '12 Evrenin Mutlak Hükümdarı', series: 'Dragon Ball / Anime Tanrıları',
    themeColor: '#2563eb', glowColor: '#f472b6', quote: 'Bu evren artık pek eğlenceli değil... sil!', move: 'ascended_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_zen_1', 'Evren Silici Nova', '全消', 'Ebedi patlamayla 4 rakibi anında siler.', '#f472b6', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a2: ['w20_zen_2', 'Mutlak Hiçlik Dalgası', '無化', '5×5 hiçlik dalgasıyla 4 rakibi yok eder.', '#60a5fa', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 4, 'eternity_lock'],
    a3: ['w20_zen_3', 'Omni Mabedi', '全王', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fde047', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a4: ['w20_zen_4', 'Oyun Durdurma', '停止', 'Tüm rakipleri 1 tur kilitler, +1 hamle verir.', '#e879f9', 5, 4, 'instant_stasis', 'eternity_star_burst', 0, 'eternity_lock'],
  },
  {
    id: 'broly_legendary_apex', name: 'Broly (Efsanevi Öfke Apex)', title: 'Sınırsız Yeşil Enerji Canavarı', series: 'Dragon Ball / Anime Tanrıları',
    themeColor: '#16a34a', glowColor: '#bef264', quote: 'Gücüm taşmaya devam ediyor!', move: 'eternity_lance_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_bro_1', 'Gigantik Meteor Dalgası', '巨星', '5×5 dalgayla 3 rakibi siler ve mühürler.', '#4ade80', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a2: ['w20_bro_2', 'Omega Blaster', '絶緑', 'Hat boyunca 3 rakibi deler.', '#bef264', 4, 2, 'ray_3hit', 'eternity_star_burst', 3],
    a3: ['w20_bro_3', 'Efsanevi Yükseliş', '暴走', 'Işınlanıp 2 rakibi ezer.', '#22c55e', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'eternity_lock'],
    a4: ['w20_bro_4', 'Zümrüt Yıldız', '緑閃', '4 rakibi hedef alan yıldız patlaması.', '#84cc16', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
  },
  {
    id: 'jiren_full_power_apex', name: 'Jiren (Tam Güç Apex)', title: 'Pride Troopers · Mutlak Güç', series: 'Dragon Ball / Anime Tanrıları',
    themeColor: '#dc2626', glowColor: '#fdba74', quote: 'Güç adalettir, güç bağışlayıcılıktır!', move: 'eternity_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w20_jir_1', 'Ateş Duvarı Dalgası', '灼熱', '5×5 dalgayla 3 rakibi ezer.', '#f97316', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a2: ['w20_jir_2', 'Göz Parlaması', '眼力', '3 rakibe zincirleme darbe indirir.', '#ef4444', 4, 2, 'chain_lightning', 'phase_ascension_flash', 3],
    a3: ['w20_jir_3', 'Meditasyon Mabedi', '静寂', 'Dostlara +2 CE ve +1 kalkan verir.', '#fbbf24', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a4: ['w20_jir_4', 'Tam Güç Yükselişi', '限界', 'Işınlanıp 2 rakibi siler.', '#dc2626', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'eternity_lock'],
  },
  {
    id: 'frieza_black_apex', name: 'Black Frieza (Apex)', title: 'Evrenin En Karanlık İmparatoru', series: 'Dragon Ball / Anime Tanrıları',
    themeColor: '#18181b', glowColor: '#a855f7', quote: 'On yıllık antrenman sizin sonunuz için fazlasıyla yetti.', move: 'omega_wraith_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_fri_1', 'Kara Süpernova', '黒新星', 'Ebedi patlamayla 4 rakibi siler.', '#a855f7', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a2: ['w20_fri_2', 'İmparatorluk Dalgası', '暗黒波', '5×5 dalgayla 3 rakibi yutar.', '#7c3aed', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a3: ['w20_fri_3', 'Kara Işık Yer Değişimi', '瞬殺', 'Bir rakiple yer değiştirip çevresini kilitler.', '#c084fc', 3, 2, 'swap_strike', 'phase_ascension_flash', 1, 'eternity_lock'],
    a4: ['w20_fri_4', 'Ölüm Işını Hattı', '死光線', 'Hat boyunca 3 rakibi deler.', '#e879f9', 4, 2, 'ray_3hit', 'oblivion_cascade_wave', 3],
  },
  {
    id: 'cell_max_apex', name: 'Cell Max (Kıyamet)', title: 'Red Ribbon Nihai Biyolojik Silah', series: 'Dragon Ball / Anime Tanrıları',
    themeColor: '#991b1b', glowColor: '#84cc16', quote: 'GÜRLE VE HER ŞEYİ KÜLE ÇEVİR!', move: 'eternity_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w20_cel_1', 'Biyokıyamet Küresi', '災害球', '5×5 alanda 3 rakibi siler.', '#ef4444', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a2: ['w20_cel_2', 'Kızıl Çığlık', '咆哮', '4 rakibe yayılan yıldız patlaması.', '#84cc16', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a3: ['w20_cel_3', 'Kuyruk Mızrağı', '剛尾', 'Hat boyunca 3 rakibi keser.', '#f43f5e', 4, 2, 'ray_3hit', 'eternity_star_burst', 3],
    a4: ['w20_cel_4', 'Zırh Yenileme', '再生', '2 yardımcı savaşçı çağırır.', '#a3e635', 3, 3, 'instant_summon', 'omega_sanctuary_aura', 0, undefined, 'void_shade'],
  },
  {
    id: 'gohan_beast_apex', name: 'Gohan Beast (Apex)', title: 'Öfkenin Uyanışı · Özel Işın Topu', series: 'Dragon Ball / Anime Tanrıları',
    themeColor: '#e2e8f0', glowColor: '#e11d48', quote: 'Bir daha kimseyi koruyamama korkusu yaşamayacağım!', move: 'horizon_emperor_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_goh_1', 'Makankōsappō Beast', '魔貫光', 'Hat boyunca 3 rakibi deler.', '#f43f5e', 4, 2, 'ray_3hit', 'phase_ascension_flash', 3],
    a2: ['w20_goh_2', 'Canavar Yükselişi', '野獣', 'Işınlanır, 2 rakibi biçer ve kutsal bırakır.', '#cbd5e1', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'sanctuary_freeze'],
    a3: ['w20_goh_3', 'Kızıl-Gümüş Nova', '獣星', 'Yıldız patlamasıyla 3 rakibi siler.', '#e11d48', 5, 3, 'eternity_nova', 'eternity_star_burst', 3, 'eternity_lock'],
    a4: ['w20_goh_4', 'Koruyucu Mabed', '守護', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#f8fafc', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
  },
  {
    id: 'piccolo_orange_apex', name: 'Orange Piccolo (Apex)', title: 'Shenron Hediyesi · Namek Devi', series: 'Dragon Ball / Anime Tanrıları',
    themeColor: '#ea580c', glowColor: '#fde047', quote: 'Bu güç Shenron tarafından fazladan verildi!', move: 'eternity_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w20_pic_1', 'Turuncu Dev Mabedi', '橙神域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fb923c', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a2: ['w20_pic_2', 'Dev Yumruk Dalgası', '巨拳', '5×5 dalgayla 3 rakibi ezer.', '#f97316', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a3: ['w20_pic_3', 'Namek Mührü', '魔封波', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#eab308', 2, 2, 'enemy_seal', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a4: ['w20_pic_4', 'Yükselen Ejder', '龍昇', 'Işınlanıp 2 rakibi siler.', '#facc15', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'eternity_lock'],
  },
  {
    id: 'hit_timeskip_apex', name: 'Hit (Zaman Atlaması Apex)', title: 'Evren 6 Efsanevi Suikastçısı', series: 'Dragon Ball / Anime Tanrıları',
    themeColor: '#4338ca', glowColor: '#c084fc', quote: 'Zaman durduğunda hedefin zaten düşmüştür.', move: 'omega_wraith_move', fenProxy: 'n', range: 8, survival: true,
    a1: ['w20_hit_1', 'Zaman Atlaması İnfazı', '時飛', 'Işınlanır, 2 rakibi biçer ve mühürler.', '#818cf8', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'eternity_lock'],
    a2: ['w20_hit_2', 'Kafes Boyutu', '閃時', 'Tüm rakipleri 1 tur kilitler, +1 hamle verir.', '#c084fc', 5, 4, 'instant_stasis', 'omega_sanctuary_aura', 0, 'sanctuary_freeze'],
    a3: ['w20_hit_3', 'Görünmez Değişim', '暗転', 'Bir rakiple yer değiştirip çevresini dondurur.', '#6366f1', 3, 2, 'swap_strike', 'phase_ascension_flash', 1, 'eternity_lock'],
    a4: ['w20_hit_4', 'Kalp Kırıcı Darbe', '急所', '3 rakibe zincirleme saldırı yapar.', '#a855f7', 4, 2, 'chain_lightning', 'oblivion_cascade_wave', 3],
  },

  // ================= PACK 2: MARVEL KOZMİK VARLIKLAR (10) =================
  {
    id: 'toaa_celestial_800', name: 'One Above All (800+)', title: 'Çoklu Evrenin Tek Yazarı', series: 'Marvel Comics / Kozmik',
    themeColor: '#fef08a', glowColor: '#ffffff', quote: 'Hikaye benim elimde başlar ve benimle biter.', move: 'ascended_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_toa_1', 'Yaratılış Novası', '創造光', 'Ebedi patlamayla 4 rakibi siler, mühürler.', '#fef08a', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a2: ['w20_toa_2', 'Mutlak Işık Mabedi', '聖光界', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fde047', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a3: ['w20_toa_3', 'Yazarın Kalemi', '執筆', 'Tüm rakipleri 1 tur kilitler, +1 hamle verir.', '#ffffff', 5, 4, 'instant_stasis', 'omega_sanctuary_aura', 0, 'sanctuary_freeze'],
    a4: ['w20_toa_4', 'Sayfa Yükselişi', '昇華', 'Işınlanır, 2 rakibi siler ve kutsal bırakır.', '#facc15', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'sanctuary_freeze'],
  },
  {
    id: 'beyonder_pre_retcon_apex', name: 'Beyonder (Pre-Retcon)', title: 'Öteden Gelen Milyonlarca Evren', series: 'Marvel Comics / Kozmik',
    themeColor: '#e2e8f0', glowColor: '#38bdf8', quote: 'Arzularınızdan bile büyük bir güce sahibim.', move: 'ascended_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_bey_1', 'Öte-Boyut Dalgası', '超越波', '5×5 hiçlik dalgasıyla 4 rakibi siler.', '#38bdf8', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 4, 'eternity_lock'],
    a2: ['w20_bey_2', 'Beyaz Parıltı', '白閃', 'Yıldız patlamasıyla 4 rakibi yok eder.', '#e2e8f0', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a3: ['w20_bey_3', 'Kozmik Müdahale', '絶対', 'Tüm rakipleri 1 tur kilitler, +1 hamle verir.', '#7dd3fc', 5, 4, 'instant_stasis', 'phase_ascension_flash', 0, 'eternity_lock'],
    a4: ['w20_bey_4', 'Sırlar Dünyası', '秘密界', 'Dostlara +2 CE ve +1 kalkan verir.', '#f8fafc', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
  },
  {
    id: 'living_tribunal_apex', name: 'Living Tribunal (Apex)', title: 'Üç Yüzlü Kozmik Yargıç', series: 'Marvel Comics / Kozmik',
    themeColor: '#d97706', glowColor: '#fef08a', quote: 'Denge bozuldu; hüküm mühürlendi.', move: 'horizon_emperor_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_lt_1', 'Üç Yüzlü Hüküm', '三面裁', 'Ebedi patlamayla 4 rakibi yargılar.', '#f59e0b', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a2: ['w20_lt_2', 'Kozmik Denge Mabedi', '均衡', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fde047', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a3: ['w20_lt_3', 'Yasa Mührü', '法印', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#d97706', 2, 2, 'enemy_seal', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a4: ['w20_lt_4', 'Gerçeklik Dalgası', '裁波', '5×5 dalgayla 3 rakibi siler.', '#fbbf24', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
  },
  {
    id: 'eternity_multi_apex', name: 'Eternity (Çoklu Evren)', title: 'Zamanın ve Uzayın Canlı Bedeni', series: 'Marvel Comics / Kozmik',
    themeColor: '#1e1b4b', glowColor: '#818cf8', quote: 'Tüm galaksiler benim siluetimde yüzer.', move: 'horizon_emperor_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_ete_1', 'Ebediyet Novası', '永遠星', 'Ebedi patlamayla 4 rakibi siler.', '#818cf8', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a2: ['w20_ete_2', 'Zaman Mabedi', '時聖域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#38bdf8', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a3: ['w20_ete_3', 'Yıldız Yükselişi', '星昇', 'Işınlanır, 2 rakibi siler ve kutsal bırakır.', '#c084fc', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'sanctuary_freeze'],
    a4: ['w20_ete_4', 'Çoklu Çöküş', '多宙崩', '5×5 çekimle 3 rakibi yutar.', '#6366f1', 5, 3, 'singularity_pull', 'oblivion_cascade_wave', 3, 'eternity_lock'],
  },
  {
    id: 'infinity_multi_apex', name: 'Infinity (Sonsuzluk)', title: 'Uzayın Mutlak Vücut Bulmuş Hali', series: 'Marvel Comics / Kozmik',
    themeColor: '#0f172a', glowColor: '#22d3ee', quote: 'Mesafe yalnızca bir yanılsamadır.', move: 'omega_wraith_move', fenProxy: 'b', range: 8, survival: true,
    a1: ['w20_inf_1', 'Sonsuz Uzay Dalgası', '無限波', '5×5 dalgayla 3 rakibi siler.', '#22d3ee', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a2: ['w20_inf_2', 'Kuantum Yükseliş', '量子昇', 'Işınlanır, 2 rakibi siler.', '#38bdf8', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'sanctuary_freeze'],
    a3: ['w20_inf_3', 'Uzay Bükülmesi', '転位', 'Bir rakiple yer değiştirip dondurur.', '#06b6d4', 3, 2, 'swap_strike', 'phase_ascension_flash', 1, 'eternity_lock'],
    a4: ['w20_inf_4', 'Sonsuz Kalkan', '無盾', 'Dostlara +2 CE ve +1 kalkan verir.', '#67e8f9', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
  },
  {
    id: 'oblivion_void_apex', name: 'Oblivion (Hiçlik Apex)', title: 'Her Şeyin Öncesi ve Sonrası', series: 'Marvel Comics / Kozmik',
    themeColor: '#09090b', glowColor: '#c084fc', quote: 'Varoluş, hiçliğimin kısa bir nefesidir.', move: 'omega_wraith_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_obl_1', 'Mutlak Hiçlik Dalgası', '虚無波', '5×5 hiçlik dalgasıyla 4 rakibi yutar.', '#a855f7', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 4, 'eternity_lock'],
    a2: ['w20_obl_2', 'Kara Nova', '闇新星', 'Ebedi patlamayla 3 rakibi siler.', '#7c3aed', 5, 3, 'eternity_nova', 'eternity_star_burst', 3, 'eternity_lock'],
    a3: ['w20_obl_3', 'Silinen Gerçeklik', '忘却', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#c084fc', 5, 4, 'instant_stasis', 'oblivion_cascade_wave', 0, 'eternity_lock'],
    a4: ['w20_obl_4', 'Gölge Yükselişi', '影昇', 'Işınlanır, 2 rakibi siler.', '#6b21a8', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'eternity_lock'],
  },
  {
    id: 'death_cosmic_apex', name: 'Lady Death (Kozmik)', title: 'Kaçınılmaz Sonun Kraliçesi', series: 'Marvel Comics / Kozmik',
    themeColor: '#1f2937', glowColor: '#e879f9', quote: 'Her yıldız eninde sonunda kollarıma döner.', move: 'omega_wraith_move', fenProxy: 'b', range: 8, survival: true,
    a1: ['w20_dea_1', 'Karanlık Hasat', '死刈', '5×5 dalgayla 3 rakibi toplar.', '#e879f9', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a2: ['w20_dea_2', 'Son Nefes Mührü', '終印', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#a855f7', 2, 2, 'enemy_seal', 'oblivion_cascade_wave', 1, 'eternity_lock'],
    a3: ['w20_dea_3', 'Ölümsüz Muhafızlar', '冥兵', '2 gölge savaşçı çağırır.', '#9ca3af', 3, 3, 'instant_summon', 'omega_sanctuary_aura', 0, undefined, 'void_shade'],
    a4: ['w20_dea_4', 'Ruh Yıldızı', '魂星', 'Ebedi patlamayla 3 rakibi siler.', '#d946ef', 5, 3, 'eternity_nova', 'eternity_star_burst', 3, 'eternity_lock'],
  },
  {
    id: 'chaos_order_lord', name: 'Lord Chaos & Order', title: 'Kaos ve Düzen İkiz Egemenliği', series: 'Marvel Comics / Kozmik',
    themeColor: '#be123c', glowColor: '#38bdf8', quote: 'İki zıt irade tek dengede buluşur.', move: 'horizon_emperor_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_cao_1', 'Kaos-Düzen Patlaması', '渾沌光', 'Ebedi patlamayla 4 rakibi siler.', '#fb7185', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a2: ['w20_cao_2', 'Düzen Mabedi', '秩序界', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#38bdf8', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a3: ['w20_cao_3', 'Kaos Zinciri', '乱雷', '3 rakibe zincirleme enerji çarpar.', '#f43f5e', 4, 2, 'chain_lightning', 'oblivion_cascade_wave', 3],
    a4: ['w20_cao_4', 'Denge Yükselişi', '両儀', 'Işınlanır, 2 rakibi siler.', '#93c5fd', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'sanctuary_freeze'],
  },
  {
    id: 'phoenix_crown_apex', name: 'White Phoenix (Taç)', title: 'Beyaz Sıcak Oda · Yaşam Ateşi', series: 'Marvel Comics / Kozmik',
    themeColor: '#f8fafc', glowColor: '#f97316', quote: 'Yanan her şey küllerinden daha parlak doğar.', move: 'ascended_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_phx_1', 'Beyaz Anka Novası', '白鳳星', 'Ebedi patlamayla 4 rakibi arındırıp siler.', '#fb923c', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a2: ['w20_phx_2', 'Diriliş Mabedi', '再生界', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fef08a', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a3: ['w20_phx_3', 'Güneş Kanadı', '鳳翼', 'Hat boyunca 3 rakibi yakar.', '#f97316', 4, 2, 'ray_3hit', 'eternity_star_burst', 3],
    a4: ['w20_phx_4', 'Ateş Yükselişi', '昇炎', 'Işınlanır, 2 rakibi biçer.', '#fdba74', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'sanctuary_freeze'],
  },
  {
    id: 'franklin_richards_apex', name: 'Franklin Richards (Apex)', title: 'Cep Evrenler Yaratan Çocuk', series: 'Marvel Comics / Kozmik',
    themeColor: '#0284c7', glowColor: '#fde047', quote: 'İstediğim her an yeni bir galaksi çizebilirim!', move: 'horizon_emperor_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_fra_1', 'Cep Evren Novası', '小宇宙', 'Ebedi patlamayla 4 rakibi siler.', '#38bdf8', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a2: ['w20_fra_2', 'Gelecek Mabedi', '未来界', 'Dostlara +2 CE ve +1 kalkan verir.', '#fde047', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a3: ['w20_fra_3', 'Yıldız Çağırma', '創造兵', '2 yardımcı savaşçı çağırır.', '#7dd3fc', 3, 3, 'instant_summon', 'omega_sanctuary_aura', 0, undefined, 'hk_knight'],
    a4: ['w20_fra_4', 'Boyut Katlama', '折宙', '5×5 dalgayla 3 rakibi yutar.', '#0ea5e9', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
  },

  // ================= PACK 3: ELDEN RING & SOULS EFSANELERİ (10) =================
  {
    id: 'radagon_golden_order', name: 'Radagon (Altın Düzen)', title: 'Büyük İrade’nin Çekici', series: 'Elden Ring / Soulsborne',
    themeColor: '#b45309', glowColor: '#fde047', quote: 'Altın Düzen yeniden dövülecek!', move: 'eternity_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w20_rad_1', 'Elden Çekiç Patlaması', '黄金槌', 'Ebedi patlamayla 4 rakibi ezer.', '#facc15', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a2: ['w20_rad_2', 'Altın Düzen Mabedi', '聖律', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fde047', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a3: ['w20_rad_3', 'Işık Mızrakları', '光槍', 'Hat boyunca 3 rakibi deler.', '#f59e0b', 4, 2, 'ray_3hit', 'phase_ascension_flash', 3],
    a4: ['w20_rad_4', 'Parlayan Işınlanma', '金閃', 'Işınlanır, 2 rakibi siler.', '#fef08a', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'sanctuary_freeze'],
  },
  {
    id: 'marika_shattered_god', name: 'Marika (Parçalanmış Tanrıça)', title: 'Elden Ring’in Ebedi Kraliçesi', series: 'Elden Ring / Soulsborne',
    themeColor: '#f59e0b', glowColor: '#fef9c3', quote: 'Taşları parçala ve yeniden yüksel!', move: 'ascended_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_mar_1', 'Ebedi Lütuf Mabedi', '祝福', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fef08a', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a2: ['w20_mar_2', 'Yüzük Kırılması', '破砕', '5×5 dalgayla 3 rakibi sarsıp siler.', '#f59e0b', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a3: ['w20_mar_3', 'Erdtree Yükselişi', '黄金樹', 'Işınlanır, 2 rakibi biçer ve kutsal bırakır.', '#fbbf24', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'sanctuary_freeze'],
    a4: ['w20_mar_4', 'Kraliçe Mührü', '神印', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#fde047', 5, 4, 'instant_stasis', 'omega_sanctuary_aura', 0, 'sanctuary_freeze'],
  },
  {
    id: 'godfrey_first_lord_apex', name: 'Godfrey (İlk Elden Lordu)', title: 'Hoarah Loux · Savaşçı Kral', series: 'Elden Ring / Soulsborne',
    themeColor: '#78350f', glowColor: '#fb923c', quote: 'Uzun ve zorlu bir mücadele oldu... şimdi savaşçı olarak!', move: 'eternity_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w20_gdy_1', 'Yer Sarsan Kükreme', '地割', '5×5 dalgayla 3 rakibi savurup siler.', '#f97316', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a2: ['w20_gdy_2', 'Savaşçı İnişi', '猛襲', 'Işınlanır, 2 rakibi ezer.', '#fb923c', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'eternity_lock'],
    a3: ['w20_gdy_3', 'Aslan Muhafızı', '獅子王', '2 yardımcı savaşçı çağırır.', '#d97706', 3, 3, 'instant_summon', 'omega_sanctuary_aura', 0, undefined, 'hk_knight'],
    a4: ['w20_gdy_4', 'Kraliyet Novası', '王威', 'Yıldız patlamasıyla 3 rakibi siler.', '#fde047', 5, 3, 'eternity_nova', 'eternity_star_burst', 3, 'eternity_lock'],
  },
  {
    id: 'maliketh_destined_death_800', name: 'Maliketh (Mukadder Ölüm 800+)', title: 'Kara Kılıç · Rün Muhafızı', series: 'Elden Ring / Soulsborne',
    themeColor: '#111827', glowColor: '#dc2626', quote: 'Ey Ölüm, bir kez daha benim kılıcım ol.', move: 'omega_wraith_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_mal_1', 'Mukadder Ölüm Dalgası', '運命死', '5×5 kara alevle 4 rakibi siler.', '#ef4444', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 4, 'eternity_lock'],
    a2: ['w20_mal_2', 'Kara Kılıç Kesişi', '黒剣', 'Hat boyunca 3 rakibi biçer.', '#dc2626', 4, 2, 'ray_3hit', 'oblivion_cascade_wave', 3],
    a3: ['w20_mal_3', 'Gölge Sıçraması', '影斬', 'Işınlanır, 2 rakibi siler.', '#f87171', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'eternity_lock'],
    a4: ['w20_mal_4', 'Ölüm Mührü', '死印', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#991b1b', 2, 2, 'enemy_seal', 'oblivion_cascade_wave', 1, 'eternity_lock'],
  },
  {
    id: 'placidusax_lord_apex', name: 'Placidusax (Ejderha Lordu)', title: 'Zamanın Dışındaki Kadim Ejderha', series: 'Elden Ring / Soulsborne',
    themeColor: '#ca8a04', glowColor: '#f43f5e', quote: 'Fırtına gözünde zaman bile eğilir.', move: 'horizon_emperor_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_pla_1', 'Kızıl Yıldırım Novası', '赤雷星', 'Ebedi patlamayla 4 rakibi yakar.', '#f43f5e', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a2: ['w20_pla_2', 'Fırtına Yıldırımı', '嵐雷', '3 rakibe zincirleme kızıl yıldırım vurur.', '#eab308', 4, 2, 'chain_lightning', 'eternity_star_burst', 3],
    a3: ['w20_pla_3', 'Zaman Dışı Işınlanma', '時外', 'Işınlanır, 2 rakibi biçer.', '#fb7185', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'sanctuary_freeze'],
    a4: ['w20_pla_4', 'Ejderha Mabedi', '龍域', 'Dostlara +2 CE ve +1 kalkan verir.', '#fde047', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
  },
  {
    id: 'bayle_dread_apex', name: 'Bayle (Korkunç Ejderha)', title: 'Küllerin ve Yıldırımın Canavarı', series: 'Elden Ring / Soulsborne',
    themeColor: '#7f1d1d', glowColor: '#f97316', quote: 'Gökleri yırtan alevle uyan!', move: 'eternity_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w20_bay_1', 'Alev-Yıldırım Dalgası', '災焔', '5×5 dalgayla 3 rakibi küle çevirir.', '#f97316', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a2: ['w20_bay_2', 'Korku Yıldırımları', '恐雷', '3 rakibe zincirleme yıldırım indirir.', '#ef4444', 4, 2, 'chain_lightning', 'oblivion_cascade_wave', 3],
    a3: ['w20_bay_3', 'Yırtıcı Kanat', '翼襲', 'Işınlanıp 2 rakibi siler.', '#fb923c', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'eternity_lock'],
    a4: ['w20_bay_4', 'Küller Novası', '灰新星', 'Ebedi patlamayla 3 rakibi siler.', '#dc2626', 5, 3, 'eternity_nova', 'eternity_star_burst', 3, 'eternity_lock'],
  },
  {
    id: 'midra_frenzied_apex', name: 'Midra (Çılgın Alev Lordu)', title: 'Sarı Alevin Kaos Hükümdarı', series: 'Elden Ring / Soulsborne',
    themeColor: '#f59e0b', glowColor: '#fef08a', quote: 'Çılgın alev her şeyi tek bir ateşte birleştirsin!', move: 'omega_wraith_move', fenProxy: 'b', range: 8, survival: true,
    a1: ['w20_mid_1', 'Çılgın Alev Novası', '狂火', 'Ebedi patlamayla 4 rakibi yakar.', '#facc15', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a2: ['w20_mid_2', 'Sarı Kaos Dalgası', '混沌焔', '5×5 dalgayla 3 rakibi siler.', '#f59e0b', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a3: ['w20_mid_3', 'Delilik Bakışı', '狂眼', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#fef08a', 2, 2, 'enemy_seal', 'eternity_star_burst', 1, 'eternity_lock'],
    a4: ['w20_mid_4', 'Kaos Duraksaması', '狂止', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#fbbf24', 5, 4, 'instant_stasis', 'oblivion_cascade_wave', 0, 'eternity_lock'],
  },
  {
    id: 'messmer_abyss_apex', name: 'Messmer (Kazıkçı Apex)', title: 'Karanlık Alev ve Yılan Prensi', series: 'Elden Ring / Soulsborne',
    themeColor: '#991b1b', glowColor: '#fb7185', quote: 'Işıktan yoksun kalanlar alevimle buluşur.', move: 'eternity_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w20_mes_1', 'Kazıkçı Alev Hattı', '串刺', 'Hat boyunca 3 rakibi deler.', '#ef4444', 4, 2, 'ray_3hit', 'oblivion_cascade_wave', 3],
    a2: ['w20_mes_2', 'Abyssal Yılan Dalgası', '深淵蛇', '5×5 dalgayla 3 rakibi yutar.', '#b91c1c', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a3: ['w20_mes_3', 'Alevli Mızrak Atışı', '焔跳', 'Işınlanıp 2 rakibi siler.', '#fb7185', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'eternity_lock'],
    a4: ['w20_mes_4', 'Gölge Mabedi', '影聖', 'Dostlara +2 CE ve +1 kalkan verir.', '#f87171', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
  },
  {
    id: 'rellana_twin_moon', name: 'Rellana (İkiz Ay Şövalyesi)', title: 'Ay ve Alevin Kılıç Ustası', series: 'Elden Ring / Soulsborne',
    themeColor: '#1d4ed8', glowColor: '#f97316', quote: 'İki ayın ışığında kılıçlarım dans eder.', move: 'omega_wraith_move', fenProxy: 'n', range: 8, survival: true,
    a1: ['w20_rel_1', 'İkiz Ay Çöküşü', '双月', 'Ebedi patlamayla 3 rakibi ezer.', '#60a5fa', 5, 3, 'eternity_nova', 'eternity_star_burst', 3, 'eternity_lock'],
    a2: ['w20_rel_2', 'Alev-Ay Sıçraması', '焔月', 'Işınlanıp 2 rakibi biçer.', '#f97316', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'sanctuary_freeze'],
    a3: ['w20_rel_3', 'Büyülü Zincir', '魔斬', '3 rakibe zincirleme büyü indirir.', '#38bdf8', 4, 2, 'chain_lightning', 'phase_ascension_flash', 3],
    a4: ['w20_rel_4', 'Ay Kalkanı', '月盾', 'Dostlara +2 CE ve +1 kalkan verir.', '#93c5fd', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
  },
  {
    id: 'bayle_igons_bane', name: 'Igon (Ejderha Avcısı)', title: 'Korkusuz Çığlık · Büyük Yay', series: 'Elden Ring / Soulsborne',
    themeColor: '#44403c', glowColor: '#f59e0b', quote: 'LANET OLSUN SANA BAYLE! OKLARIM SENİ BULACAK!', move: 'eternity_lance_move', fenProxy: 'n', range: 8, survival: true,
    a1: ['w20_igo_1', 'Yıldırım Oku Hattı', '剛弓', 'Hat boyunca 3 rakibi deler.', '#f59e0b', 4, 2, 'ray_3hit', 'eternity_star_burst', 3],
    a2: ['w20_igo_2', 'İntikam Dalgası', '怨波', '5×5 dalgayla 3 rakibi sarsar.', '#d97706', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a3: ['w20_igo_3', 'Avcı Mührü', '狩印', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#fbbf24', 2, 2, 'enemy_seal', 'omega_sanctuary_aura', 1, 'eternity_lock'],
    a4: ['w20_igo_4', 'Savaş Çığlığı', '咆吼', '2 yardımcı savaşçı çağırır.', '#a8a29e', 3, 3, 'instant_summon', 'omega_sanctuary_aura', 0, undefined, 'hk_knight'],
  },

  // ================= PACK 4: SCP & ELDRITCH KORKU (10) =================
  {
    id: 'scp_001_ouroboros', name: 'SCP-001 (Ouroboros)', title: 'Kırık Tanrı · Sonsuz Döngü', series: 'SCP Vakfı / Korku',
    themeColor: '#064e3b', glowColor: '#34d399', quote: 'Başlangıç ve son aynı çemberde kilitlenir.', move: 'ascended_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_our_1', 'Ouroboros Döngüsü', '無限蛇', 'Ebedi patlamayla 4 rakibi siler.', '#34d399', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a2: ['w20_our_2', 'Kırık Tanrı Dalgası', '破神', '5×5 hiçlik dalgasıyla 4 rakibi siler.', '#10b981', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 4, 'eternity_lock'],
    a3: ['w20_our_3', 'Döngü Mabedi', '円環', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#6ee7b7', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a4: ['w20_our_4', 'Zaman Kilidi', '閉環', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#059669', 5, 4, 'instant_stasis', 'omega_sanctuary_aura', 0, 'sanctuary_freeze'],
  },
  {
    id: 'scp_001_kate_mctiriss', name: 'SCP-001 (Kayıt)', title: 'Gerçekliği Yazan Veritabanı', series: 'SCP Vakfı / Korku',
    themeColor: '#1e293b', glowColor: '#38bdf8', quote: 'Satırı değiştirdiğimde varlığın hiç olmamış sayılır.', move: 'horizon_emperor_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_kat_1', 'Veri Silme Dalgası', '記録消', '5×5 dalgayla 3 rakibi kayıttan siler.', '#38bdf8', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a2: ['w20_kat_2', 'Düzenlenmiş Gerçeklik', '改竄', 'Dostlara +2 CE ve +1 kalkan verir.', '#7dd3fc', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a3: ['w20_kat_3', 'Mühürlü Dosya', '機密', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#0284c7', 2, 2, 'enemy_seal', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a4: ['w20_kat_4', 'Erişim Yükselişi', '昇格', 'Işınlanır, 2 rakibi siler.', '#e2e8f0', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'sanctuary_freeze'],
  },
  {
    id: 'scp_001_lily_proposal', name: 'SCP-001 (Çiçeklerin Dünyası)', title: 'Son Günün Huzurlu Bahçesi', series: 'SCP Vakfı / Korku',
    themeColor: '#831843', glowColor: '#f9a8d4', quote: 'Kıyamet bile bir çiçek gibi sessizce açar.', move: 'horizon_emperor_move', fenProxy: 'b', range: 8, survival: true,
    a1: ['w20_lil_1', 'Son Bahçe Mabedi', '終花界', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#f9a8d4', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a2: ['w20_lil_2', 'Taçyaprak Novası', '花新星', 'Ebedi patlamayla 3 rakibi uyutur/siler.', '#f472b6', 5, 3, 'eternity_nova', 'eternity_star_burst', 3, 'eternity_lock'],
    a3: ['w20_lil_3', 'Huzurlu Duraksama', '安眠', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#fbcfe8', 5, 4, 'instant_stasis', 'omega_sanctuary_aura', 0, 'sanctuary_freeze'],
    a4: ['w20_lil_4', 'Bahçe Değişimi', '転花', 'Bir rakiple yer değiştirip dondurur.', '#ec4899', 3, 2, 'swap_strike', 'phase_ascension_flash', 1, 'sanctuary_freeze'],
  },
  {
    id: 'scp_001_tufto_apex', name: 'SCP-001 (Kızıl Çağırma Apex)', title: 'Kızıl Kralın Modern Gölgesi', series: 'SCP Vakfı / Korku',
    themeColor: '#7f1d1d', glowColor: '#ef4444', quote: 'Taht kanla değil, tarihin kendisiyle örülür.', move: 'ascended_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_tuf_1', 'Kızıl Taht Dalgası', '紅王波', '5×5 dalgayla 4 rakibi siler.', '#dc2626', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 4, 'eternity_lock'],
    a2: ['w20_tuf_2', 'Yedi Mühür Novası', '七印星', 'Ebedi patlamayla 4 rakibi ezer.', '#ef4444', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a3: ['w20_tuf_3', 'Kızıl Muhafızlar', '紅兵', '2 gölge savaşçı çağırır.', '#f87171', 3, 3, 'instant_summon', 'oblivion_cascade_wave', 0, undefined, 'void_shade'],
    a4: ['w20_tuf_4', 'Hüküm Zinciri', '血鎖', '3 rakibe zincirleme darbe indirir.', '#b91c1c', 4, 2, 'chain_lightning', 'oblivion_cascade_wave', 3],
  },
  {
    id: 'scp_3125_fifthist', name: 'SCP-3125 (Beşinci İrade)', title: 'Bilinmez Fikir Virüsü · Beş Yıldız', series: 'SCP Vakfı / Korku',
    themeColor: '#3b0764', glowColor: '#e879f9', quote: 'Beni kavradığın an zihnin artık bana aittir.', move: 'omega_wraith_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_312_1', 'Beş Yıldız Novası', '五星星', 'Ebedi patlamayla 4 rakibi siler.', '#e879f9', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a2: ['w20_312_2', 'Fikir İstila Dalgası', '侵蝕波', '5×5 dalgayla 3 rakibi siler.', '#a855f7', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a3: ['w20_312_3', 'Hafıza Silici', '忘却陣', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#c084fc', 5, 4, 'instant_stasis', 'oblivion_cascade_wave', 0, 'eternity_lock'],
    a4: ['w20_312_4', 'Zihin Sıçrayışı', '思念跳', 'Işınlanıp 2 rakibi biçer.', '#d946ef', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'eternity_lock'],
  },
  {
    id: 'scp_2317_worlds_apex', name: 'SCP-2317 (Dünyalar Yiyici)', title: 'Kırılan Yedi Zincirin Devi', series: 'SCP Vakfı / Korku',
    themeColor: '#450a0a', glowColor: '#fb923c', quote: 'Son zincir koptuğunda gökyüzü yanacak.', move: 'eternity_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w20_231_1', 'Yedi Zincir Kırılışı', '鎖破', '5×5 dalgayla 4 rakibi yok eder.', '#f97316', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 4, 'eternity_lock'],
    a2: ['w20_231_2', 'Dünya Yakan Nova', '滅世星', 'Ebedi patlamayla 3 rakibi siler.', '#ef4444', 5, 3, 'eternity_nova', 'eternity_star_burst', 3, 'eternity_lock'],
    a3: ['w20_231_3', 'Alev Mührü', '炎印', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#fb923c', 2, 2, 'enemy_seal', 'oblivion_cascade_wave', 1, 'eternity_lock'],
    a4: ['w20_231_4', 'Küllerden Çağrı', '魔兵', '2 gölge savaşçı çağırır.', '#dc2626', 3, 3, 'instant_summon', 'oblivion_cascade_wave', 0, undefined, 'void_shade'],
  },
  {
    id: 'scp_3999_reality_apex', name: 'SCP-3999 (Gerçeklik Çöküşü)', title: 'Anlatının Parçalanmış Özü', series: 'SCP Vakfı / Korku',
    themeColor: '#0f172a', glowColor: '#f43f5e', quote: 'Bu sayfadaki her kural benim için yeniden yazılır.', move: 'omega_wraith_move', fenProxy: 'b', range: 8, survival: true,
    a1: ['w20_399_1', 'Anlatı Çöküşü', '物語崩', '5×5 dalgayla 3 rakibi siler.', '#f43f5e', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a2: ['w20_399_2', 'Kural Değişimi', '改変', 'Bir rakiple yer değiştirip dondurur.', '#38bdf8', 3, 2, 'swap_strike', 'phase_ascension_flash', 1, 'eternity_lock'],
    a3: ['w20_399_3', 'Kilitli Sayfa', '頁封', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#fb7185', 5, 4, 'instant_stasis', 'oblivion_cascade_wave', 0, 'eternity_lock'],
    a4: ['w20_399_4', 'Boyut Yükselişi', '昇転', 'Işınlanıp 2 rakibi siler.', '#e11d48', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'eternity_lock'],
  },
  {
    id: 'scp_2747_anafabula_apex', name: 'SCP-2747 (Anafabula Apex)', title: 'Anti-Anlatı · Hikaye Yiyici', series: 'SCP Vakfı / Korku',
    themeColor: '#18181b', glowColor: '#fbbf24', quote: 'Yedi öğe tamamlandığında dünya silinir.', move: 'horizon_emperor_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_274_1', 'Anti-Anlatı Dalgası', '反物語', '5×5 dalgayla 4 rakibi yutar.', '#fbbf24', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 4, 'eternity_lock'],
    a2: ['w20_274_2', 'Dikenli Yıldız Novası', '荊星', 'Ebedi patlamayla 3 rakibi siler.', '#f59e0b', 5, 3, 'eternity_nova', 'eternity_star_burst', 3, 'eternity_lock'],
    a3: ['w20_274_3', 'Boşluk Mabedi', '空虚界', 'Dostlara +2 CE ve +1 kalkan verir.', '#94a3b8', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a4: ['w20_274_4', 'Silme Mührü', '消印', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#eab308', 2, 2, 'enemy_seal', 'oblivion_cascade_wave', 1, 'eternity_lock'],
  },
  {
    id: 'cthulhu_rlyeh_apex', name: 'Cthulhu (R’lyeh Apex)', title: 'Derinliklerin Uyanan Kadim Efendisi', series: 'Lovecraft / Kozmik',
    themeColor: '#0f766e', glowColor: '#34d399', quote: 'Ph’nglui mglw’nafh... uyanış saati geldi.', move: 'eternity_lance_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_cth_1', 'R’lyeh Çöküş Dalgası', '深淵波', '5×5 dalgayla 4 rakibi yutar.', '#2dd4bf', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 4, 'eternity_lock'],
    a2: ['w20_cth_2', 'Yıldızların Hizalanması', '星列', 'Ebedi patlamayla 3 rakibi siler.', '#34d399', 5, 3, 'eternity_nova', 'eternity_star_burst', 3, 'eternity_lock'],
    a3: ['w20_cth_3', 'Delilik Rüyası', '悪夢', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#0d9488', 5, 4, 'instant_stasis', 'oblivion_cascade_wave', 0, 'eternity_lock'],
    a4: ['w20_cth_4', 'Derinlik Muhafızları', '眷属', '2 gölge savaşçı çağırır.', '#5eead4', 3, 3, 'instant_summon', 'omega_sanctuary_aura', 0, undefined, 'void_shade'],
  },
  {
    id: 'shub_niggurath_apex', name: 'Shub-Niggurath (Apex)', title: 'Ormanın Bin Yavrulu Kara Keçisi', series: 'Lovecraft / Kozmik',
    themeColor: '#14532d', glowColor: '#a3e635', quote: 'Karanlık ağaçların arasından binlerce gölge yürür.', move: 'omega_wraith_move', fenProxy: 'b', range: 8, survival: true,
    a1: ['w20_shu_1', 'Bin Yavru Çağrısı', '千仔', '2 gölge savaşçı çağırır.', '#84cc16', 3, 3, 'instant_summon', 'omega_sanctuary_aura', 0, undefined, 'void_shade'],
    a2: ['w20_shu_2', 'Kara Orman Dalgası', '黒森波', '5×5 dalgayla 3 rakibi sarıp siler.', '#22c55e', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a3: ['w20_shu_3', 'Kadim Kök Mabedi', '古根界', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#4ade80', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a4: ['w20_shu_4', 'Spor Yıldızı', '胞星', 'Ebedi patlamayla 3 rakibi siler.', '#a3e635', 5, 3, 'eternity_nova', 'eternity_star_burst', 3, 'eternity_lock'],
  },

  // ================= PACK 5: DÜNYA MİTOLOJİSİ PANTEONU (10) =================
  {
    id: 'ra_solar_apex', name: 'Ra (Güneş Arabası Apex)', title: 'Mısır’ın Yüce Güneş Tanrısı', series: 'Mısır Mitolojisi',
    themeColor: '#ca8a04', glowColor: '#fef08a', quote: 'Şafaktan batıma her gölge ışığımda erir.', move: 'ascended_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_ra_1', 'Güneş Arabası Novası', '太陽星', 'Ebedi patlamayla 4 rakibi kavurur.', '#fde047', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a2: ['w20_ra_2', 'Altın Şafak Mabedi', '黎明界', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#facc15', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a3: ['w20_ra_3', 'Ra’nın Gözü Hattı', '太陽眼', 'Hat boyunca 3 rakibi yakar.', '#f59e0b', 4, 2, 'ray_3hit', 'eternity_star_burst', 3],
    a4: ['w20_ra_4', 'Güneş Sıçrayışı', '光跳', 'Işınlanır, 2 rakibi siler.', '#fef9c3', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'sanctuary_freeze'],
  },
  {
    id: 'anubis_underworld_apex', name: 'Anubis (Ruh Tartan Apex)', title: 'Yeraltı Rehberi ve Adalet Muhafızı', series: 'Mısır Mitolojisi',
    themeColor: '#1e1b4b', glowColor: '#fbbf24', quote: 'Kalbin bir tüyden ağır ise yolun burada biter.', move: 'omega_wraith_move', fenProxy: 'b', range: 8, survival: true,
    a1: ['w20_anu_1', 'Adalet Terazisi Mührü', '天秤印', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#fbbf24', 2, 2, 'enemy_seal', 'omega_sanctuary_aura', 1, 'eternity_lock'],
    a2: ['w20_anu_2', 'Duat Çöküş Dalgası', '冥界波', '5×5 dalgayla 3 rakibi yargılar.', '#6366f1', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a3: ['w20_anu_3', 'Çakal Muhafızları', '冥犬兵', '2 gölge savaşçı çağırır.', '#94a3b8', 3, 3, 'instant_summon', 'omega_sanctuary_aura', 0, undefined, 'void_shade'],
    a4: ['w20_anu_4', 'Ruh Yıldızı', '冥魂星', 'Ebedi patlamayla 3 rakibi siler.', '#f59e0b', 5, 3, 'eternity_nova', 'eternity_star_burst', 3, 'eternity_lock'],
  },
  {
    id: 'osiris_resurrection_apex', name: 'Osiris (Diriliş Kralı)', title: 'Ölümün ve Yeniden Doğuşun Efendisi', series: 'Mısır Mitolojisi',
    themeColor: '#15803d', glowColor: '#fde047', quote: 'Her son, daha güçlü bir dirilişin tohumudur.', move: 'horizon_emperor_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_osi_1', 'Yeşil Diriliş Mabedi', '蘇生界', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#4ade80', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a2: ['w20_osi_2', 'Nil Taşkını Dalgası', '豊穣波', '5×5 dalgayla 3 rakibi siler.', '#22c55e', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a3: ['w20_osi_3', 'Kraliyet Yükselişi', '王昇', 'Işınlanır, 2 rakibi siler ve kutsal bırakır.', '#fde047', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'sanctuary_freeze'],
    a4: ['w20_osi_4', 'Ebedi Taht', '永座', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#84cc16', 5, 4, 'instant_stasis', 'omega_sanctuary_aura', 0, 'sanctuary_freeze'],
  },
  {
    id: 'thoth_emerald_apex', name: 'Thoth (Zümrüt Tablet)', title: 'Bilgelik, Yazı ve Büyü Tanrısı', series: 'Mısır Mitolojisi',
    themeColor: '#0e7490', glowColor: '#6ee7b7', quote: 'Bilgi, yıldızların hareketinden bile keskindir.', move: 'horizon_emperor_move', fenProxy: 'b', range: 8, survival: true,
    a1: ['w20_tho_1', 'Zümrüt Mabed', '翠智界', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#6ee7b7', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a2: ['w20_tho_2', 'Bilgelik Zinciri', '智雷', '3 rakibe zincirleme büyü çarpar.', '#22d3ee', 4, 2, 'chain_lightning', 'phase_ascension_flash', 3],
    a3: ['w20_tho_3', 'Kader Değişimi', '転記', 'Bir rakiple yer değiştirip dondurur.', '#06b6d4', 3, 2, 'swap_strike', 'phase_ascension_flash', 1, 'sanctuary_freeze'],
    a4: ['w20_tho_4', 'Tablet Novası', '碑新星', 'Ebedi patlamayla 3 rakibi siler.', '#34d399', 5, 3, 'eternity_nova', 'eternity_star_burst', 3, 'eternity_lock'],
  },
  {
    id: 'odin_allfather_apex', name: 'Odin (Allfather Apex)', title: 'Asgard’ın Tek Gözlü Bilge Kralı', series: 'İskandinav Mitolojisi',
    themeColor: '#1e3a8a', glowColor: '#fde047', quote: 'Gungnir asla hedefini ıskalamaz.', move: 'ascended_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_odi_1', 'Gungnir Ebedi Mızrağı', '神槍星', 'Ebedi patlamayla 4 rakibi deler.', '#fde047', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a2: ['w20_odi_2', 'Valhalla Mabedi', '英霊界', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#60a5fa', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a3: ['w20_odi_3', 'Rün Dalgası', '符文波', '5×5 dalgayla 4 rakibi siler.', '#3b82f6', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 4, 'eternity_lock'],
    a4: ['w20_odi_4', 'Bilgelik Duraksaması', '全知止', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#93c5fd', 5, 4, 'instant_stasis', 'omega_sanctuary_aura', 0, 'sanctuary_freeze'],
  },
  {
    id: 'thor_rune_king_apex', name: 'Thor (Rune King Apex)', title: 'Rünlerin ve Yıldırımın Kralı', series: 'İskandinav Mitolojisi',
    themeColor: '#0284c7', glowColor: '#facc15', quote: 'Ragnarok’un yıldırımını rünlerle yeniden dövdüm!', move: 'eternity_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w20_tr_1', 'Mjölnir Rün Yıldırımı', '雷神撃', '3 rakibe zincirleme rün yıldırımı indirir.', '#38bdf8', 4, 2, 'chain_lightning', 'eternity_star_burst', 3],
    a2: ['w20_tr_2', 'Gök Gürültüsü Novası', '轟雷星', 'Ebedi patlamayla 4 rakibi çarpar.', '#facc15', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a3: ['w20_tr_3', 'Bifrost Yükselişi', '虹橋跳', 'Işınlanır, 2 rakibi siler.', '#7dd3fc', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'sanctuary_freeze'],
    a4: ['w20_tr_4', 'Rün Dalgası', '符嵐', '5×5 dalgayla 3 rakibi siler.', '#0ea5e9', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
  },
  {
    id: 'fenrir_ragnarok_apex', name: 'Fenrir (Ragnarok Kurdu)', title: 'Zincirleri Kıran Kıyamet Kurdu', series: 'İskandinav Mitolojisi',
    themeColor: '#374151', glowColor: '#ef4444', quote: 'Gleipnir koptuğunda güneş bile yutulacak.', move: 'omega_wraith_move', fenProxy: 'n', range: 8, survival: true,
    a1: ['w20_fen_1', 'Ragnarok Isırığı', '終狼噛', 'Işınlanır, 2 rakibi biçer.', '#ef4444', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'eternity_lock'],
    a2: ['w20_fen_2', 'Kış Uluması', '冬狼波', '5×5 dalgayla 3 rakibi siler.', '#94a3b8', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a3: ['w20_fen_3', 'Buzul Mührü', '氷印', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#38bdf8', 2, 2, 'enemy_seal', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a4: ['w20_fen_4', 'Gölge Sürüsü', '狼群', '2 gölge savaşçı çağırır.', '#64748b', 3, 3, 'instant_summon', 'oblivion_cascade_wave', 0, undefined, 'void_shade'],
  },
  {
    id: 'jormungandr_world_apex', name: 'Jörmungandr (Dünya Yılanı)', title: 'Midgard’ı Saran Dev Yılan', series: 'İskandinav Mitolojisi',
    themeColor: '#065f46', glowColor: '#22d3ee', quote: 'Kuyruğumu bıraktığım an okyanuslar göğe yükselir.', move: 'eternity_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w20_jor_1', 'Dünya Tufanı Dalgası', '大蛇波', '5×5 dalgayla 4 rakibi yutar.', '#22d3ee', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 4, 'eternity_lock'],
    a2: ['w20_jor_2', 'Zehirli Hat', '毒流', 'Hat boyunca 3 rakibi deler.', '#10b981', 4, 2, 'ray_3hit', 'oblivion_cascade_wave', 3],
    a3: ['w20_jor_3', 'Derin Deniz Mabedi', '海聖域', 'Dostlara +2 CE ve +1 kalkan verir.', '#34d399', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a4: ['w20_jor_4', 'Okyanus Novası', '海新星', 'Ebedi patlamayla 3 rakibi siler.', '#0ea5e9', 5, 3, 'eternity_nova', 'eternity_star_burst', 3, 'eternity_lock'],
  },
  {
    id: 'amaterasu_shinto_apex', name: 'Amaterasu (Güneş Aynası Apex)', title: 'Takamagahara’nın Parlayan Tanrıçası', series: 'Japon Mitolojisi',
    themeColor: '#dc2626', glowColor: '#fef08a', quote: 'Yata Aynası karanlığın her zerresini yansıtır.', move: 'ascended_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_ama_1', 'Güneş Aynası Novası', '天照星', 'Ebedi patlamayla 4 rakibi arındırıp siler.', '#fde047', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a2: ['w20_ama_2', 'Kutsal Şafak Mabedi', '神光界', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fef08a', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a3: ['w20_ama_3', 'Işık Yükselişi', '天昇', 'Işınlanır, 2 rakibi biçer ve kutsal bırakır.', '#fb7185', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'sanctuary_freeze'],
    a4: ['w20_ama_4', 'Şinto Duraksaması', '神静', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#ef4444', 5, 4, 'instant_stasis', 'omega_sanctuary_aura', 0, 'sanctuary_freeze'],
  },
  {
    id: 'susanoo_storm_apex', name: 'Susanoo (Fırtına Apex)', title: 'Fırtınaların ve Denizlerin Tanrısı', series: 'Japon Mitolojisi',
    themeColor: '#1e3a8a', glowColor: '#38bdf8', quote: 'Kusanagi kılıcım bulutları bile ikiye yarar!', move: 'eternity_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w20_sus_1', 'Kusanagi Fırtına Hattı', '草薙', 'Hat boyunca 3 rakibi keser.', '#38bdf8', 4, 2, 'ray_3hit', 'phase_ascension_flash', 3],
    a2: ['w20_sus_2', 'Fırtına Zinciri', '嵐雷', '3 rakibe zincirleme yıldırım indirir.', '#60a5fa', 4, 2, 'chain_lightning', 'eternity_star_burst', 3],
    a3: ['w20_sus_3', 'Okyanus Dalgası', '荒波', '5×5 dalgayla 3 rakibi siler.', '#2563eb', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a4: ['w20_sus_4', 'Yıldırım Yükselişi', '雷昇', 'Işınlanıp 2 rakibi siler.', '#93c5fd', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'eternity_lock'],
  },

  // ================= PACK 6: INDIE & 800+ OMEGA EFSANELERİ (10) =================
  {
    id: 'pure_vessel_800', name: 'Pure Vessel (800+)', title: 'Hollow Knight · Kusursuz Zırh', series: 'Hollow Knight',
    themeColor: '#f8fafc', glowColor: '#cbd5e1', quote: 'Düşünme. Hissetme. Yalnızca boşluğun kılıcı ol.', move: 'omega_wraith_move', fenProxy: 'n', range: 8, survival: true,
    a1: ['w20_pv_1', 'Saf Kılıç Dalgası', '純白斬', '5×5 dalgayla 3 rakibi siler.', '#e2e8f0', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a2: ['w20_pv_2', 'Kılıç Işınlaması', '閃剣', 'Işınlanır, 2 rakibi biçer ve kutsal bırakır.', '#f8fafc', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'sanctuary_freeze'],
    a3: ['w20_pv_3', 'Odak Mabedi', '集中界', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#cbd5e1', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a4: ['w20_pv_4', 'Sessiz Mühür', '無印', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#94a3b8', 2, 2, 'enemy_seal', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
  },
  {
    id: 'radiance_absolute_800', name: 'Absolute Radiance (800+)', title: 'Unutulmuş Işığın Mutlak Şafağı', series: 'Hollow Knight',
    themeColor: '#f59e0b', glowColor: '#fef9c3', quote: 'Unutulmayacağım... şafak yeniden doğuyor!', move: 'ascended_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_rad8_1', 'Mutlak Şafak Novası', '絶光星', 'Ebedi patlamayla 4 rakibi yakar.', '#fef08a', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a2: ['w20_rad8_2', 'Işık Kılıcı Hattı', '光剣線', 'Hat boyunca 3 rakibi deler.', '#fbbf24', 4, 2, 'ray_3hit', 'eternity_star_burst', 3],
    a3: ['w20_rad8_3', 'Rüya Mabedi', '夢聖域', 'Dostlara +2 CE ve +1 kalkan verir.', '#fef9c3', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a4: ['w20_rad8_4', 'Kör Edici Yükseliş', '光昇', 'Işınlanıp 2 rakibi siler.', '#f59e0b', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'sanctuary_freeze'],
  },
  {
    id: 'shade_lord_800', name: 'Shade Lord (800+)', title: 'Boşluğun Tek Gerçek Tanrısı', series: 'Hollow Knight',
    themeColor: '#09090b', glowColor: '#e2e8f0', quote: 'En derin karanlıkta tüm ışıklar diz çöker.', move: 'ascended_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_shl_1', 'Boşluk Fırtınası', '虚嵐波', '5×5 dalgayla 4 rakibi yutar.', '#94a3b8', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 4, 'eternity_lock'],
    a2: ['w20_shl_2', 'Gölge Tanrı Novası', '虚無星', 'Ebedi patlamayla 4 rakibi siler.', '#e2e8f0', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a3: ['w20_shl_3', 'Boşluk Çağrısı', '影軍', '2 gölge savaşçı çağırır.', '#64748b', 3, 3, 'instant_summon', 'oblivion_cascade_wave', 0, undefined, 'void_shade'],
    a4: ['w20_shl_4', 'Gölge Adımı', '虚跳', 'Işınlanır, 2 rakibi biçer.', '#cbd5e1', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'eternity_lock'],
  },
  {
    id: 'asriel_god_hyperdeath_apex', name: 'Asriel (Hyperdeath Apex)', title: 'Yedi Ruhlu Gökkuşağı Tanrısı', series: 'Undertale / Oyunlar',
    themeColor: '#c084fc', glowColor: '#fde047', quote: 'Sonsuz saldırı, sonsuz savunma... oyunum başlıyor!', move: 'horizon_emperor_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_asr_1', 'Hyper Goner Dalgası', '絶滅波', '5×5 dalgayla 4 rakibi çeker ve siler.', '#e879f9', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 4, 'eternity_lock'],
    a2: ['w20_asr_2', 'Gökkuşağı Novası', '虹新星', 'Ebedi patlamayla 4 rakibi siler.', '#fde047', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a3: ['w20_asr_3', 'Ruh Yıldırımı', '星雷', '3 rakibe zincirleme ışık çarpar.', '#38bdf8', 4, 2, 'chain_lightning', 'eternity_star_burst', 3],
    a4: ['w20_asr_4', 'Kayıt Mabedi', '保存界', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#f8fafc', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
  },
  {
    id: 'chara_determination_apex', name: 'Chara (Kararlılık Apex)', title: 'Silme Butonunun Gerçek Sahibi', series: 'Undertale / Oyunlar',
    themeColor: '#991b1b', glowColor: '#facc15', quote: 'Bu dünyayı sil ve bir sonrakine geç.', move: 'omega_wraith_move', fenProxy: 'n', range: 8, survival: true,
    a1: ['w20_cha_1', '999999999 Kesişi', '絶対斬', 'Ebedi patlamayla 4 rakibi siler.', '#ef4444', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a2: ['w20_cha_2', 'Silme Dalgası', '消去波', '5×5 dalgayla 3 rakibi siler.', '#dc2626', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a3: ['w20_cha_3', 'Kararlı Sıçrayış', '決意跳', 'Işınlanıp 2 rakibi biçer.', '#facc15', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'eternity_lock'],
    a4: ['w20_cha_4', 'Kayıt Kilidi', '封存', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#fb7185', 5, 4, 'instant_stasis', 'oblivion_cascade_wave', 0, 'eternity_lock'],
  },
  {
    id: 'gaster_void_800', name: 'W. D. Gaster (800+)', title: 'Zaman ve Uzaya Saçılmış Bilgin', series: 'Undertale / Oyunlar',
    themeColor: '#0f172a', glowColor: '#a855f7', quote: 'Karanlık... gittikçe daha karanlık...', move: 'omega_wraith_move', fenProxy: 'b', range: 8, survival: true,
    a1: ['w20_gas_1', 'Gaster Blaster Dalgası', '闇砲', '5×5 dalgayla 3 rakibi siler.', '#c084fc', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a2: ['w20_gas_2', 'Deney #17 Değişimi', '転移', 'Bir rakiple yer değiştirip dondurur.', '#38bdf8', 3, 2, 'swap_strike', 'phase_ascension_flash', 1, 'sanctuary_freeze'],
    a3: ['w20_gas_3', 'Boşluk Mabedi', '虚無界', 'Dostlara +2 CE ve +1 kalkan verir.', '#e2e8f0', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a4: ['w20_gas_4', 'Zaman Çatlağı', '時裂', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#a855f7', 5, 4, 'instant_stasis', 'omega_sanctuary_aura', 0, 'sanctuary_freeze'],
  },
  {
    id: 'error404_sans_apex', name: 'Error404!Sans (Apex)', title: 'Çoklu Evrenin Kod Yırtıcısı', series: 'Undertale / Oyunlar',
    themeColor: '#1e293b', glowColor: '#38bdf8', quote: 'Sadece tek bir doğru kod vardır: benimki.', move: 'ascended_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_404_1', 'Mavi Kablo Dalgası', '青線波', '5×5 dalgayla 4 rakibi siler.', '#38bdf8', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 4, 'eternity_lock'],
    a2: ['w20_404_2', 'Tanrısal Işın Hattı', '神光砲', 'Hat boyunca 3 rakibi deler.', '#22d3ee', 4, 2, 'ray_3hit', 'phase_ascension_flash', 3],
    a3: ['w20_404_3', 'Hata Sıçraması', '転誤', 'Işınlanıp 2 rakibi biçer.', '#60a5fa', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'eternity_lock'],
    a4: ['w20_404_4', 'Sistem Kilidi', '停止', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#0284c7', 5, 4, 'instant_stasis', 'omega_sanctuary_aura', 0, 'sanctuary_freeze'],
  },
  {
    id: 'moon_lord_apex', name: 'Moon Lord (Terraria Apex)', title: 'Ay’ın Kadim Kozmik Devi', series: 'Oyunlar / Terraria',
    themeColor: '#0e7490', glowColor: '#5eead4', quote: 'Yaklaşan kıyametin ışığı gözlerinden yükselir.', move: 'eternity_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w20_ml_1', 'Phantasmal Ölüm Işını', '幻光線', 'Hat boyunca 3 rakibi deler.', '#2dd4bf', 4, 2, 'ray_3hit', 'eternity_star_burst', 3],
    a2: ['w20_ml_2', 'Ay Gözü Novası', '月眼星', 'Ebedi patlamayla 4 rakibi siler.', '#5eead4', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a3: ['w20_ml_3', 'Ay Mührü', '月印', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#0891b2', 2, 2, 'enemy_seal', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a4: ['w20_ml_4', 'Kozmik Gözler', '星眼', '2 gölge savaşçı çağırır.', '#14b8a6', 3, 3, 'instant_summon', 'omega_sanctuary_aura', 0, undefined, 'void_shade'],
  },
  {
    id: 'calamitas_supreme_apex', name: 'Supreme Calamitas (Apex)', title: 'Kükürt Alevinin Cadısı', series: 'Oyunlar / Terraria',
    themeColor: '#7f1d1d', glowColor: '#fb7185', quote: 'Ateşimden kaçacak ne gökyüzü ne deniz kaldı!', move: 'omega_wraith_move', fenProxy: 'b', range: 8, survival: true,
    a1: ['w20_cal_1', 'Kükürt Alev Novası', '硫焔星', 'Ebedi patlamayla 4 rakibi yakar.', '#fb7185', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a2: ['w20_cal_2', 'Cehennem Dalgası', '獄炎波', '5×5 dalgayla 3 rakibi siler.', '#ef4444', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 3, 'eternity_lock'],
    a3: ['w20_cal_3', 'Kardeş Çağrısı', '魔弟', '2 gölge savaşçı çağırır.', '#f43f5e', 3, 3, 'instant_summon', 'oblivion_cascade_wave', 0, undefined, 'void_shade'],
    a4: ['w20_cal_4', 'Kızıl Yükseliş', '紅昇', 'Işınlanıp 2 rakibi biçer.', '#fda4af', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'eternity_lock'],
  },
  {
    id: 'eternal_omega_800', name: 'Eternal Omega (800+)', title: 'Mutlak Ebediyetin 800. Hükümdarı', series: 'Kozmik Zirve / 800+',
    themeColor: '#f8fafc', glowColor: '#a855f7', quote: 'Sekiz yüz efsane tek bir sonsuzlukta birleşti.', move: 'ascended_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w20_ome_1', 'Mutlak Ebediyet Novası', '終永星', 'Ebedi patlamayla 4 rakibi siler ve mühür bırakır.', '#c084fc', 5, 3, 'eternity_nova', 'eternity_star_burst', 4, 'eternity_lock'],
    a2: ['w20_ome_2', 'Omega Mabedi', '終聖域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fef08a', 3, 3, 'omega_sanctuary', 'omega_sanctuary_aura', 1, 'sanctuary_freeze'],
    a3: ['w20_ome_3', 'Hiçlik Şelalesi', '虚瀑波', '5×5 dalgayla 4 rakibi yok eder.', '#38bdf8', 5, 3, 'oblivion_cascade', 'oblivion_cascade_wave', 4, 'eternity_lock'],
    a4: ['w20_ome_4', 'Aşkın Yükseliş', '超越昇', 'Işınlanır, 2 rakibi siler ve kutsal bırakır.', '#f472b6', 4, 2, 'phase_ascension', 'phase_ascension_flash', 2, 'sanctuary_freeze'],
  },
];

export const WAVE20_CHARACTERS: Record<string, AnimeCharacter> = Object.fromEntries(
  SPECS.map((s) => [
    s.id,
    {
      id: s.id,
      name: s.name,
      title: s.title,
      series: s.series,
      themeColor: s.themeColor,
      glowColor: s.glowColor,
      quote: s.quote,
      movePattern: s.move as MovePattern,
      moveProfileLabel: MOVE_LABELS[s.move],
      moveRange: s.range,
      fenProxy: s.fenProxy,
      abilities: [buildAbility(s.a1), buildAbility(s.a2), buildAbility(s.a3), buildAbility(s.a4)],
    } satisfies AnimeCharacter,
  ])
);

export const WAVE20_CHARACTER_IDS: CharacterId[] = SPECS.map((s) => s.id);

export const WAVE20_SURVIVAL_IDS: CharacterId[] = SPECS.filter((s) => s.survival).map((s) => s.id);

export const WAVE20_BOSS_WEIGHT_IDS: CharacterId[] = SPECS.map((s) => s.id);

export const WAVE20_PRESETS: LayoutPreset[] = [
  {
    id: 'wave20_anime_eternal',
    name: 'Dalga 20 Anime Ebediyet: Beerus, Whis, Zeno & Black Frieza',
    description: 'Dragon Ball Süper zirve savaşçıları tek tahtada!',
    boardThemeId: 'eclipse_nebula',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'broly_legendary_apex' },
      b1: { kind: 'anime', color: 'w', characterId: 'jiren_full_power_apex' },
      c1: { kind: 'anime', color: 'w', characterId: 'beerus_destroyer_apex' },
      d1: { kind: 'anime', color: 'w', characterId: 'zeno_grand_omni' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'whis_angel_ui' },
      g1: { kind: 'anime', color: 'w', characterId: 'frieza_black_apex' },
      h1: { kind: 'anime', color: 'w', characterId: 'gohan_beast_apex' },
      c3: { kind: 'anime', color: 'w', characterId: 'piccolo_orange_apex' },
      f3: { kind: 'anime', color: 'w', characterId: 'hit_timeskip_apex' },
    },
  },
  {
    id: 'wave20_cosmic_800',
    name: 'Dalga 20 Kozmik 800+: TOAA, Beyonder, Living Tribunal & Eternity',
    description: 'Marvel kozmik hiyerarşisinin tüm zirve varlıkları!',
    boardThemeId: 'celestial_pearl',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'eternity_multi_apex' },
      b1: { kind: 'anime', color: 'w', characterId: 'infinity_multi_apex' },
      c1: { kind: 'anime', color: 'w', characterId: 'living_tribunal_apex' },
      d1: { kind: 'anime', color: 'w', characterId: 'toaa_celestial_800' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'beyonder_pre_retcon_apex' },
      g1: { kind: 'anime', color: 'w', characterId: 'oblivion_void_apex' },
      h1: { kind: 'anime', color: 'w', characterId: 'phoenix_crown_apex' },
      c3: { kind: 'anime', color: 'w', characterId: 'chaos_order_lord' },
      f3: { kind: 'anime', color: 'w', characterId: 'franklin_richards_apex' },
    },
  },
  {
    id: 'wave20_souls_legends',
    name: 'Dalga 20 Souls Efsaneleri: Radagon, Marika, Maliketh & Bayle',
    description: 'Elden Ring ve Shadow of the Erdtree efsaneleri!',
    boardThemeId: 'crimson_valhalla',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'godfrey_first_lord_apex' },
      b1: { kind: 'anime', color: 'w', characterId: 'placidusax_lord_apex' },
      c1: { kind: 'anime', color: 'w', characterId: 'radagon_golden_order' },
      d1: { kind: 'anime', color: 'w', characterId: 'marika_shattered_god' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'maliketh_destined_death_800' },
      g1: { kind: 'anime', color: 'w', characterId: 'messmer_abyss_apex' },
      h1: { kind: 'anime', color: 'w', characterId: 'bayle_dread_apex' },
      c3: { kind: 'anime', color: 'w', characterId: 'midra_frenzied_apex' },
      f3: { kind: 'anime', color: 'w', characterId: 'rellana_twin_moon' },
    },
  },
  {
    id: 'wave20_scp_eldritch',
    name: 'Dalga 20 SCP & Eldritch: Ouroboros, 3125, Anafabula & Cthulhu',
    description: 'Vakfın 001 teklifleri ve kozmik korku varlıkları!',
    boardThemeId: 'eclipse_nebula',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'scp_001_kate_mctiriss' },
      b1: { kind: 'anime', color: 'w', characterId: 'scp_001_lily_proposal' },
      c1: { kind: 'anime', color: 'w', characterId: 'scp_001_tufto_apex' },
      d1: { kind: 'anime', color: 'w', characterId: 'scp_001_ouroboros' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'scp_3125_fifthist' },
      g1: { kind: 'anime', color: 'w', characterId: 'scp_2747_anafabula_apex' },
      h1: { kind: 'anime', color: 'w', characterId: 'cthulhu_rlyeh_apex' },
      c3: { kind: 'anime', color: 'w', characterId: 'scp_2317_worlds_apex' },
      f3: { kind: 'anime', color: 'w', characterId: 'shub_niggurath_apex' },
    },
  },
  {
    id: 'wave20_myth_pantheon',
    name: 'Dalga 20 Mitoloji Panteonu: Ra, Odin, Rune King Thor & Amaterasu',
    description: 'Mısır, İskandinav ve Japon panteonlarının zirve tanrıları!',
    boardThemeId: 'crimson_valhalla',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'anubis_underworld_apex' },
      b1: { kind: 'anime', color: 'w', characterId: 'osiris_resurrection_apex' },
      c1: { kind: 'anime', color: 'w', characterId: 'ra_solar_apex' },
      d1: { kind: 'anime', color: 'w', characterId: 'odin_allfather_apex' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'thor_rune_king_apex' },
      g1: { kind: 'anime', color: 'w', characterId: 'amaterasu_shinto_apex' },
      h1: { kind: 'anime', color: 'w', characterId: 'susanoo_storm_apex' },
      c3: { kind: 'anime', color: 'w', characterId: 'fenrir_ragnarok_apex' },
      f3: { kind: 'anime', color: 'w', characterId: 'jormungandr_world_apex' },
    },
  },
  {
    id: 'wave20_apex_800',
    name: 'Dalga 20 800+ Mutlak Ebediyet: Eternal Omega, Shade Lord & Radiance',
    description: '800+ Mutlak Ebediyet final kadrosu!',
    boardThemeId: 'celestial_pearl',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'pure_vessel_800' },
      b1: { kind: 'anime', color: 'w', characterId: 'radiance_absolute_800' },
      c1: { kind: 'anime', color: 'w', characterId: 'shade_lord_800' },
      d1: { kind: 'anime', color: 'w', characterId: 'eternal_omega_800' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'asriel_god_hyperdeath_apex' },
      g1: { kind: 'anime', color: 'w', characterId: 'error404_sans_apex' },
      h1: { kind: 'anime', color: 'w', characterId: 'calamitas_supreme_apex' },
      c3: { kind: 'anime', color: 'w', characterId: 'gaster_void_800' },
      f3: { kind: 'anime', color: 'w', characterId: 'moon_lord_apex' },
    },
  },
];
