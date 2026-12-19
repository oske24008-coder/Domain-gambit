import type {
  AbilityDefinition,
  AnimeCharacter,
  BoardPlacementMap,
  CharacterId,
  LayoutPreset,
  MovePattern,
} from './types';

export type Wave19EffectKind =
  | 'imperial_superburst'
  | 'chrono_sanctum'
  | 'singularity_pull'
  | 'star_blink'
  | 'galaxia_spiral'
  | 'soul_aegis'
  | 'abyss_collapse'
  | 'mirror_step'
  | 'supernova_cross'
  | 'prism_mirror'
  | 'void_vortex'
  | 'chain_lightning'
  | 'diagonal_nova'
  | 'swap_strike'
  | 'ray_3hit'
  | 'instant_stasis'
  | 'instant_summon'
  | 'enemy_seal';

export interface Wave19EffectMeta {
  kind: Wave19EffectKind;
  maxKills?: number;
  stunReason?: 'imperial_lock' | 'sanctum_stasis' | 'starlight_burn' | 'aegis_reflect' | 'supernova_burn';
  summonId?: CharacterId;
  duration?: number;
}

export const WAVE19_ABILITY_EFFECTS: Record<string, Wave19EffectMeta> = {};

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
  | 'imperial_lance_move'
  | 'nova_wraith_move'
  | 'pantheon_ruler_move'
  | 'singularity_lord_move';

const MOVE_LABELS: Record<MoveChoice, string> = {
  imperial_lance_move: 'İmparatorluk Mızrağı (Tam Düz + 5 Çapraz + At + Dabbaba)',
  nova_wraith_move: 'Nova Hayaleti (5 Çapraz + 4 Düz + Deve + Zebra)',
  pantheon_ruler_move: 'Panteon Hükümdarı (Tam Çapraz + Tam Düz + Alfil)',
  singularity_lord_move: 'Tekillik Lordu (Tam Düz + Tam Çapraz + At)',
};

type AbTuple = [
  id: string,
  name: string,
  jp: string,
  desc: string,
  color: string,
  cost: number,
  cd: number,
  kind: Wave19EffectKind,
  vfx: AbilityDefinition['vfxType'],
  maxKills?: number,
  stunReason?: Wave19EffectMeta['stunReason'],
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

function targetTypeFor(kind: Wave19EffectKind): AbilityDefinition['targetType'] {
  switch (kind) {
    case 'imperial_superburst':
    case 'chrono_sanctum':
    case 'singularity_pull':
    case 'star_blink':
    case 'galaxia_spiral':
    case 'soul_aegis':
    case 'abyss_collapse':
    case 'mirror_step':
    case 'supernova_cross':
    case 'prism_mirror':
    case 'void_vortex':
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
  WAVE19_ABILITY_EFFECTS[id] = {
    kind,
    maxKills:
      maxKills ??
      (kind === 'imperial_superburst' || kind === 'singularity_pull' || kind === 'galaxia_spiral' || kind === 'abyss_collapse' || kind === 'supernova_cross' || kind === 'chain_lightning'
        ? 3
        : 2),
    stunReason: stunReason ?? (kind === 'chrono_sanctum' ? 'sanctum_stasis' : 'imperial_lock'),
    summonId,
    duration: kind === 'chrono_sanctum' || kind === 'soul_aegis' || kind === 'prism_mirror' ? 3 : 2,
  };
  return {
    id,
    name,
    japaneseTag,
    description,
    cost,
    cooldownTurns,
    targetType: targetTypeFor(kind),
    range: kind === 'instant_stasis' || kind === 'instant_summon' ? 0 : 7,
    accentColor,
    vfxType,
  };
}

const SPECS: CharSpec[] = [
  // ================= PACK 1: ANİME & MANGA EFSANELERİ (10) =================
  {
    id: 'gojo_hollow_infinite', name: 'Gojo (Infinite Hollow)', title: 'Sınırsız Boşluk Apex · Altı Göz', series: 'Jujutsu / Anime Tanrıları',
    themeColor: '#38bdf8', glowColor: '#c084fc', quote: 'Sonsuzluğun ötesinde hiçbir mesafe kalmaz.', move: 'singularity_lord_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_gojo_1', 'Sınırsız Mor Patlama', '無量茈', 'Çapraz ve düz yıldızla 3 rakibi siler, mühür bırakır.', '#c084fc', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_gojo_2', 'Zaman Kutsalı: Sonsuz', '無下限', 'Dostlara +1 CE, arınma ve +1 kalkan verir.', '#38bdf8', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a3: ['w19_gojo_3', 'Mavi Tekillik', '蒼収束', '5×5 çekimle 3 rakibi yutup mühür bırakır.', '#818cf8', 4, 2, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a4: ['w19_gojo_4', 'Altı Göz Işınlaması', '瞬歩', 'Işınlanır, 2 rakibi biçer ve kutsal bırakır.', '#e0f2fe', 4, 2, 'star_blink', 'star_blink_arc', 2, 'sanctum_stasis'],
  },
  {
    id: 'sukuna_heian_apex', name: 'Sukuna (Heian Apex)', title: 'Dört Kollu Lanet Kralı', series: 'Jujutsu / Anime Tanrıları',
    themeColor: '#dc2626', glowColor: '#fb7185', quote: 'Yeryüzünde ve gökyüzünde tek efendi benim.', move: 'imperial_lance_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_suk_1', 'Dünya Kesen Tapınak', '世界斬', 'Yıldız patlamasıyla 3 rakibi doğrar, mühür bırakır.', '#ef4444', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_suk_2', 'Kamutoke Yıldırımı', '神武解', '3 rakibe zincirleme lanet yıldırımı çarpar.', '#f97316', 4, 2, 'chain_lightning', 'chain_lightning_arc', 3],
    a3: ['w19_suk_3', 'Fırın Kıyameti', '竈開', '5×5 alanda 3 rakibi yutar ve mühürler.', '#dc2626', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a4: ['w19_suk_4', 'Lanetli Duraksama', '伏魔', 'Tüm rakipleri 1 tur kilitler ve +1 hamle verir.', '#f43f5e', 5, 4, 'instant_stasis', 'imperial_star_nova', 0, 'imperial_lock'],
  },
  {
    id: 'madara_rinne_sharingan_apex', name: 'Madara (Rinne Sharingan)', title: 'Sonsuz Tsukuyomi Mimarı', series: 'Naruto / Anime Tanrıları',
    themeColor: '#991b1b', glowColor: '#c084fc', quote: 'Bu dünya sadece rüyamın bir gölgesidir.', move: 'pantheon_ruler_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_mad_1', 'Tengai Meteorları', '天碍震星', '5×5 tekillikle 3 rakibi ezer.', '#c084fc', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a2: ['w19_mad_2', 'Limbo Ayna Adımı', '輪墓', 'Işınlanıp 2 rakibi biçer, kutsal bırakır.', '#818cf8', 4, 2, 'star_blink', 'star_blink_arc', 2, 'sanctum_stasis'],
    a3: ['w19_mad_3', 'Kusursuz Susanoo', '須佐能乎', 'Hat boyunca 3 rakibi keser.', '#38bdf8', 4, 2, 'ray_3hit', 'galaxia_vortex', 3],
    a4: ['w19_mad_4', 'Sonsuz Tsukuyomi', '無限月読', 'Tüm rakipleri 1 tur kilitler, +1 hamle verir.', '#f43f5e', 5, 4, 'instant_stasis', 'chrono_sanctum_dome', 0, 'sanctum_stasis'],
  },
  {
    id: 'hashirama_shinsu_senju', name: 'Hashirama (Shinsu Senju)', title: 'Shinobi Tanrısı · Doğa Ruhu', series: 'Naruto / Anime Tanrıları',
    themeColor: '#15803d', glowColor: '#fde047', quote: 'Ağacın kökleri her fırtınayı sarar.', move: 'pantheon_ruler_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_has_1', 'Bin Elli Buda', '真数千手', 'Yıldız patlamasıyla 3 rakibi siler.', '#22c55e', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_has_2', 'Kutsal Orman Kalkanı', '仙法', 'Dostlara +1 CE, arınma ve +1 kalkan verir.', '#4ade80', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a3: ['w19_has_3', 'Kök Mührü', '明神門', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#ca8a04', 2, 2, 'enemy_seal', 'aegis_sanctum_pulse', 1, 'imperial_lock'],
    a4: ['w19_has_4', 'Doğanın Çağrısı', '木龍', '2 yardımcı savaşçı çağırır.', '#84cc16', 3, 3, 'instant_summon', 'aegis_sanctum_pulse', 0, undefined, 'hk_knight'],
  },
  {
    id: 'minato_kurama_flash', name: 'Minato (Kurama Flash)', title: 'Sarı Şimşek · Uzay-Zaman Ustası', series: 'Naruto / Anime Tanrıları',
    themeColor: '#facc15', glowColor: '#38bdf8', quote: 'Gözünü kırptığın an zaten arkandayım.', move: 'nova_wraith_move', fenProxy: 'n', range: 7, survival: true,
    a1: ['w19_min_1', 'Uçan Yıldırım Adımı', '飛雷神', 'Işınlanıp 2 rakibi biçer, kutsal bırakır.', '#fde047', 4, 2, 'star_blink', 'star_blink_arc', 2, 'sanctum_stasis'],
    a2: ['w19_min_2', 'Kurama Rasengan', '螺旋閃', '3 rakibe zincirleme yıldırım vurur.', '#f59e0b', 4, 2, 'chain_lightning', 'chain_lightning_arc', 3],
    a3: ['w19_min_3', 'Mühür Değişimi', '瞬転', 'Bir taşla yer değiştirip çevresini kilitler.', '#38bdf8', 3, 2, 'swap_strike', 'star_blink_arc', 1, 'imperial_lock'],
    a4: ['w19_min_4', 'Altın Şimşek Kutsalı', '閃光陣', 'Dostlara +1 CE ve +1 kalkan verir.', '#fef08a', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
  },
  {
    id: 'itachi_totsuka_apex', name: 'Itachi (Totsuka Apex)', title: 'Amaterasu & Yata Aynası', series: 'Naruto / Anime Tanrıları',
    themeColor: '#7f1d1d', glowColor: '#ef4444', quote: 'Her gerçek bir illüzyonun içinde saklıdır.', move: 'nova_wraith_move', fenProxy: 'b', range: 7, survival: true,
    a1: ['w19_ita_1', 'Totsuka Kılıcı', '十拳剣', '5×5 çekimle 3 rakibi mühürleyip siler.', '#ef4444', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a2: ['w19_ita_2', 'Yata Aynası Kutsalı', '八咫鏡', 'Dostlara +1 CE, arınma ve +1 kalkan verir.', '#f97316', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a3: ['w19_ita_3', 'Tsukuyomi Kilidi', '月読', 'Tüm rakipleri 1 tur kilitler, +1 hamle verir.', '#a855f7', 5, 4, 'instant_stasis', 'mirror_dimension_fold', 0, 'sanctum_stasis'],
    a4: ['w19_ita_4', 'Karga Işınlaması', '鴉分身', 'Işınlanıp 2 rakibi biçer.', '#f43f5e', 4, 2, 'star_blink', 'star_blink_arc', 2, 'imperial_lock'],
  },
  {
    id: 'aizen_hogyoku_final', name: 'Aizen (Hōgyoku Final)', title: 'Muken Aşkınlığı · Kyōka Suigetsu', series: 'Bleach / Anime Tanrıları',
    themeColor: '#4c1d95', glowColor: '#e879f9', quote: 'Tahtın tepesi en başından beri boştu.', move: 'singularity_lord_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_aiz_1', 'Kurohitsugi (Hōgyoku)', '黒棺', '5×5 tekillikle 3 rakibi ezer.', '#c084fc', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a2: ['w19_aiz_2', 'Kyōka Suigetsu', '鏡花水月', 'Tüm rakipleri 1 tur hipnotize eder, +1 hamle.', '#e879f9', 5, 4, 'instant_stasis', 'chrono_sanctum_dome', 0, 'sanctum_stasis'],
    a3: ['w19_aiz_3', 'Hado #99: Goryutenmetsu', '五龍転滅', 'Yıldız patlamasıyla 3 rakibi siler.', '#818cf8', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a4: ['w19_aiz_4', 'Muken Yer Değişimi', '幻影', 'Bir taşla yer değiştirip çevresini dondurur.', '#a855f7', 3, 2, 'swap_strike', 'star_blink_arc', 1, 'imperial_lock'],
  },
  {
    id: 'yhwach_almighty_soul_king', name: 'Yhwach (Ruh Kralı)', title: 'The Almighty · Geleceği Değiştiren', series: 'Bleach / Anime Tanrıları',
    themeColor: '#09090b', glowColor: '#38bdf8', quote: 'Gördüğüm her gelecek bana boyun eğer.', move: 'pantheon_ruler_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_yhw_1', 'Sankt Zwinger Apex', '聖域', 'Yıldız patlamasıyla 3 rakibi siler.', '#38bdf8', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_yhw_2', 'Gelecek Kutsalı', '全知全能', 'Dostlara +1 CE, arınma ve +1 kalkan verir.', '#e2e8f0', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a3: ['w19_yhw_3', 'Karanlık Sel', '霊圧奔流', '5×5 çekimle 3 rakibi yutar.', '#0284c7', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a4: ['w19_yhw_4', 'Quincy Muhafızları', '星十字', '2 müttefik savaşçı çağırır.', '#94a3b8', 3, 3, 'instant_summon', 'aegis_sanctum_pulse', 0, undefined, 'void_shade'],
  },
  {
    id: 'vegito_blue_kaioken', name: 'Vegito Blue (Kaioken)', title: 'Potara Zirvesi · Final Kamehameha', series: 'Dragon Ball / Anime Tanrıları',
    themeColor: '#0284c7', glowColor: '#f43f5e', quote: 'Mavi ışık ve kızıl öfkenin birleşimi!', move: 'imperial_lance_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_veg_1', 'Final Kamehameha Apex', '最終亀波', 'Yıldız patlamasıyla 3 rakibi buharlaştırır.', '#38bdf8', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_veg_2', 'Ruh Kılıcı Kesişi', '気円斬', 'Hat boyunca 3 rakibi keser.', '#f43f5e', 4, 2, 'ray_3hit', 'star_blink_arc', 3],
    a3: ['w19_veg_3', 'Işınlanma Yumruğu', '瞬撃', 'Işınlanıp 2 rakibi biçer.', '#22d3ee', 4, 2, 'star_blink', 'star_blink_arc', 2, 'imperial_lock'],
    a4: ['w19_veg_4', 'Kaioken Hızlandırma', '界王拳', 'Tüm rakipleri 1 tur kilitler, +1 hamle verir.', '#fb7185', 5, 4, 'instant_stasis', 'imperial_star_nova', 0, 'imperial_lock'],
  },
  {
    id: 'gogeta_ultra_instinct', name: 'Gogeta (Ultra Instinct)', title: 'Fusion Zirvesi · Yıldız Tozu', series: 'Dragon Ball / Anime Tanrıları',
    themeColor: '#e2e8f0', glowColor: '#fde047', quote: 'Ne Goku ne Vegeta — şimdi saf içgüdü!', move: 'singularity_lord_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_gog_1', 'Soul Punisher Nova', '星屑', 'Yıldız patlamasıyla 3 rakibi arındırıp siler.', '#fde047', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_gog_2', 'Gümüş İçgüdü Adımı', '身勝手', 'Işınlanıp 2 rakibi biçer, kutsal bırakır.', '#38bdf8', 4, 2, 'star_blink', 'star_blink_arc', 2, 'sanctum_stasis'],
    a3: ['w19_gog_3', 'Big Bang Yıldız Çekimi', '超星雲', '5×5 çekimle 3 rakibi siler.', '#c084fc', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a4: ['w19_gog_4', 'İçgüdü Kalkanı', '神境', 'Dostlara +1 CE, arınma ve +1 kalkan verir.', '#f8fafc', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
  },

  // ================= PACK 2: KOZMİK MARVEL, DC & SCİ-Fİ (10) =================
  {
    id: 'thanos_heart_universe', name: 'Thanos (Evrenin Kalbi)', title: 'Mutlak Kozmik Egemenlik', series: 'Marvel Comics / Kozmik',
    themeColor: '#581c87', glowColor: '#fde047', quote: 'Evrenin kalbi benim avuçlarımda atıyor.', move: 'singularity_lord_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_tha_1', 'Kalp Çöküşü', '宇宙心', '5×5 tekillikle 3 rakibi silip mühür bırakır.', '#fde047', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a2: ['w19_tha_2', 'Kozmik Hüküm Yıldızı', '絶対権', 'Yıldız patlamasıyla 3 rakibi yok eder.', '#c084fc', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a3: ['w19_tha_3', 'Sonsuzluk Kalkanı', '無限盾', 'Dostlara +1 CE ve +1 kalkan verir.', '#a855f7', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a4: ['w19_tha_4', 'Kaçınılmaz Sessizlik', '必然', 'Tüm rakipleri 1 tur kilitler, +1 hamle verir.', '#f59e0b', 5, 4, 'instant_stasis', 'singularity_collapse', 0, 'imperial_lock'],
  },
  {
    id: 'doom_sorcerer_apex', name: 'Doctor Doom (Yüce Büyücü)', title: 'Latveria Büyü İmparatoru Apex', series: 'Doom Evreni / Marvel Comics',
    themeColor: '#065f46', glowColor: '#fde047', quote: 'Bilim ve büyü Doom’un önünde diz çöker!', move: 'imperial_lance_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_dsa_1', 'Doom Yıldız Ritüeli', '至高魔', 'Yıldız patlamasıyla 3 rakibi siler.', '#10b981', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_dsa_2', 'Latveria Kutsal Kubbesi', '結界', 'Dostlara +1 CE, arınma ve +1 kalkan verir.', '#34d399', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a3: ['w19_dsa_3', 'Büyücü Tekilliği', '秘術', '5×5 çekimle 3 rakibi yutar.', '#fde047', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a4: ['w19_dsa_4', 'Doombot Lejyonu', '鉄軍団', '2 Doom askeri çağırır.', '#10b981', 3, 3, 'instant_summon', 'aegis_sanctum_pulse', 0, undefined, 'doctor_doom'],
  },
  {
    id: 'silver_surfer_black', name: 'Silver Surfer Black', title: 'Mjölnir & Karanlık Kozmos', series: 'Marvel Comics / Kozmik',
    themeColor: '#1e293b', glowColor: '#38bdf8', quote: 'Kara yıldızların arasından sörf yapıyorum.', move: 'nova_wraith_move', fenProxy: 'b', range: 7, survival: true,
    a1: ['w19_ssb_1', 'Kozmik Sörf Adımı', '星波', 'Işınlanıp 2 rakibi biçer.', '#38bdf8', 4, 2, 'star_blink', 'star_blink_arc', 2, 'sanctum_stasis'],
    a2: ['w19_ssb_2', 'Mjölnir Şimşeği', '神雷', '3 rakibe zincirleme yıldırım indirir.', '#94a3b8', 4, 2, 'chain_lightning', 'chain_lightning_arc', 3],
    a3: ['w19_ssb_3', 'Kara Yıldız Patlaması', '暗星', 'Yıldız patlamasıyla 3 rakibi siler.', '#818cf8', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a4: ['w19_ssb_4', 'Kozmik Mühür', '封印', 'Rakip kalkanını kırıp 2 tur kilitler.', '#e2e8f0', 2, 2, 'enemy_seal', 'chrono_sanctum_dome', 1, 'imperial_lock'],
  },
  {
    id: 'ghost_rider_cosmic_king', name: 'Cosmic Ghost Rider', title: 'Kozmik Penance Stare', series: 'Marvel Comics / Kozmik',
    themeColor: '#7c2d12', glowColor: '#f97316', quote: 'Tüm günahların kozmosun ateşinde yanacak.', move: 'imperial_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w19_cgr_1', 'Kozmik Penance Stare', '贖罪眼', 'Yıldız patlamasıyla 3 rakibi yakıp siler.', '#f97316', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_cgr_2', 'Cehennem Zinciri', '業鎖', '3 rakibe zincirleme ateş vurur.', '#ef4444', 4, 2, 'chain_lightning', 'chain_lightning_arc', 3],
    a3: ['w19_cgr_3', 'Motor Sıçrayışı', '炎走', 'Işınlanıp 2 rakibi biçer.', '#fde047', 4, 2, 'star_blink', 'star_blink_arc', 2, 'imperial_lock'],
    a4: ['w19_cgr_4', 'Alevli Girdap', '獄炎', '5×5 çekimle 3 rakibi yutar.', '#dc2626', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
  },
  {
    id: 'darkseid_true_form_apex', name: 'Darkseid (True Form)', title: 'Apokolips’in Gerçek Gölgesi', series: 'DC Comics / Kozmik',
    themeColor: '#0f172a', glowColor: '#ef4444', quote: 'Darkseid vardır.', move: 'pantheon_ruler_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_dkf_1', 'Omega Yaptırımı', 'Ω光線', '5×5 tekillikle 3 rakibi siler.', '#ef4444', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a2: ['w19_dkf_2', 'Anti-Yaşam Yıldızı', '反生命', 'Yıldız patlamasıyla 3 rakibi siler.', '#991b1b', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a3: ['w19_dkf_3', 'Omega Işını', '滅光', 'Hat boyunca 3 rakibi deler.', '#f43f5e', 4, 2, 'ray_3hit', 'rift_cataclysm', 3],
    a4: ['w19_dkf_4', 'Gerçek Form Sessizliği', '絶対', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#e2e8f0', 5, 4, 'instant_stasis', 'singularity_collapse', 0, 'imperial_lock'],
  },
  {
    id: 'brainiac_god_machine', name: 'Brainiac (God Machine)', title: 'Şişelenmiş Evrenler Aklı', series: 'DC Comics / Kozmik',
    themeColor: '#065f46', glowColor: '#22d3ee', quote: 'Bilginiz artık koleksiyonuma dahil edildi.', move: 'nova_wraith_move', fenProxy: 'b', range: 7, survival: true,
    a1: ['w19_brn_1', 'Veri Sıkıştırması', '収蔵', '5×5 çekimle 3 rakibi şişeler.', '#22d3ee', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a2: ['w19_brn_2', 'Kafes Ağı', '電網', 'Dostlara +1 CE ve +1 kalkan verir.', '#10b981', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a3: ['w19_brn_3', 'Kod Yıldırımı', '雷算', '3 rakibe zincirleme enerji vurur.', '#38bdf8', 4, 2, 'chain_lightning', 'chain_lightning_arc', 3],
    a4: ['w19_brn_4', 'Zihin Kilidi', '凍結', 'Rakibi mühürleyip 2 tur kilitler.', '#a3e635', 2, 2, 'enemy_seal', 'chrono_sanctum_dome', 1, 'imperial_lock'],
  },
  {
    id: 'parallax_zero_hour', name: 'Parallax (Zero Hour)', title: 'Korkunun Zaman Mimarı', series: 'DC Comics / Kozmik',
    themeColor: '#ca8a04', glowColor: '#fef08a', quote: 'Zaman çizgisini baştan çizeceğim.', move: 'imperial_lance_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_par_1', 'Sıfır Saat Patlaması', '零時', 'Yıldız patlamasıyla 3 rakibi siler.', '#fde047', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_par_2', 'Korku Kutsalı', '黄灯', 'Dostlara +1 CE ve +1 kalkan verir.', '#facc15', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a3: ['w19_par_3', 'Entropi Sıfırlama', '初期化', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#eab308', 5, 4, 'instant_stasis', 'chrono_sanctum_dome', 0, 'sanctum_stasis'],
    a4: ['w19_par_4', 'Zaman Sıçraması', '跳躍', 'Işınlanıp 2 rakibi biçer.', '#fef08a', 4, 2, 'star_blink', 'star_blink_arc', 2, 'sanctum_stasis'],
  },
  {
    id: 'ben10_ultimate_alien_x', name: 'Ben 10 (Ultimate Omnitrix)', title: 'Evrimleşmiş Celestialsapien', series: 'Ben 10 / Bilim Kurgu',
    themeColor: '#020617', glowColor: '#22c55e', quote: 'Karar onaylandı: yeni evren başlıyor!', move: 'singularity_lord_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_b10_1', 'Omnitrix Yeniden Başlat', '再構築', 'Yıldız patlamasıyla 3 rakibi siler.', '#22c55e', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_b10_2', 'Yeşil Zaman Kalkanı', '盾域', 'Dostlara +1 CE ve +1 kalkan verir.', '#4ade80', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a3: ['w19_b10_3', 'Galaksi Çekimi', '星渦', '5×5 çekimle 3 rakibi yutar.', '#16a34a', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a4: ['w19_b10_4', 'Zaman Durdurma Kararı', '審決', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#f8fafc', 5, 4, 'instant_stasis', 'chrono_sanctum_dome', 0, 'sanctum_stasis'],
  },
  {
    id: 'megatron_galvatron_apex', name: 'Galvatron (Unicron Zırhı)', title: 'Kaos Matrix Komutanı', series: 'Transformers / Bilim Kurgu',
    themeColor: '#5b21b6', glowColor: '#f97316', quote: 'Bu kötü komedi değil, mutlak fetihtir!', move: 'imperial_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w19_gal_1', 'Füzyon Yıldız Topu', '融合砲', 'Yıldız patlamasıyla 3 rakibi siler.', '#f97316', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_gal_2', 'Karanlık Energon', '暗黒核', 'Hat boyunca 3 rakibi parçalar.', '#c084fc', 4, 2, 'ray_3hit', 'singularity_collapse', 3],
    a3: ['w19_gal_3', 'Unicron Girdabı', '混沌渦', '5×5 çekimle 3 rakibi yutar.', '#a855f7', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a4: ['w19_gal_4', 'Dönüşüm Sıçraması', '変形', 'Işınlanıp 2 rakibi biçer.', '#fb923c', 4, 2, 'star_blink', 'star_blink_arc', 2, 'imperial_lock'],
  },
  {
    id: 'tardis_moment_entity', name: 'The Moment (Zaman Silahı)', title: 'Gallifrey’in Bilinçli Silahı', series: 'Doctor Who / Bilim Kurgu',
    themeColor: '#ca8a04', glowColor: '#38bdf8', quote: 'En zor karar zamanın kendisini kurtarmaktır.', move: 'pantheon_ruler_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_mom_1', 'Zaman Kilidi Kutsalı', '時鎖', 'Dostlara +1 CE, arınma ve +1 kalkan verir.', '#38bdf8', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a2: ['w19_mom_2', 'Zaman Savaşı Sonu', '終戦', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#fde047', 5, 4, 'instant_stasis', 'chrono_sanctum_dome', 0, 'sanctum_stasis'],
    a3: ['w19_mom_3', 'Vorteks Çöküşü', '時渦', '5×5 tekillikle 3 rakibi yutar.', '#0284c7', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a4: ['w19_mom_4', 'Boyutlararası Adım', '跳躍', 'Işınlanıp 2 rakibi biçer.', '#facc15', 4, 2, 'star_blink', 'star_blink_arc', 2, 'sanctum_stasis'],
  },

  // ================= PACK 3: OYUN EFSANELERİ & SOULSBORNE (10) =================
  {
    id: 'malenia_goddess_rot_apex', name: 'Malenia (Çürüme Tanrıçası)', title: 'Miquella’nın Kılıcı · Kızıl Çiçek', series: 'Elden Ring / Souls',
    themeColor: '#9f1239', glowColor: '#f43f5e', quote: 'Ben Malenia’yım ve hiç yenilgi görmedim.', move: 'nova_wraith_move', fenProxy: 'q', range: 7, survival: true,
    a1: ['w19_mal_1', 'Waterfowl Yıldız Dansı', '水鳥乱舞', 'Işınlanıp 2 rakibi biçer, kutsal bırakır.', '#f43f5e', 4, 2, 'star_blink', 'star_blink_arc', 2, 'imperial_lock'],
    a2: ['w19_mal_2', 'Kızıl Aeonia Çiçeği', '腐敗華', '5×5 çekimle 3 rakibi çürütüp siler.', '#fb7185', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a3: ['w19_mal_3', 'Altın İğne Kalkanı', '金針', 'Dostlara +1 CE ve +1 kalkan verir.', '#fde047', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a4: ['w19_mal_4', 'Kızıl Çiçek Patlaması', '紅蓮', 'Yıldız patlamasıyla 3 rakibi siler.', '#be123c', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
  },
  {
    id: 'mohg_blood_emperor_apex', name: 'Mohg (Formless Mother)', title: 'Kan Hanedanı Lordu · Nihil!', series: 'Elden Ring / Souls',
    themeColor: '#7f1d1d', glowColor: '#dc2626', quote: 'Tres! Duo! Unus! NIHIL!', move: 'imperial_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w19_moh_1', 'Nihil! Üçlü Kan Darbesi', '無双血', 'Yıldız patlamasıyla 3 rakibi siler.', '#dc2626', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_moh_2', 'Kan Alevi Çekimi', '血焔', '5×5 çekimle 3 rakibi yutar.', '#991b1b', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a3: ['w19_moh_3', 'Üç Dişli Mızrak', '聖槍', 'Hat boyunca 3 rakibi deler.', '#f87171', 4, 2, 'ray_3hit', 'rift_cataclysm', 3],
    a4: ['w19_moh_4', 'Kan Kanadı Adımı', '血翼', 'Işınlanıp 2 rakibi biçer.', '#ef4444', 4, 2, 'star_blink', 'star_blink_arc', 2, 'imperial_lock'],
  },
  {
    id: 'orphan_of_kos_apex', name: 'Orphan of Kos (Apex)', title: 'Avcı’nın Kâbusu · Sahil Çığlığı', series: 'Bloodborne / Souls',
    themeColor: '#334155', glowColor: '#38bdf8', quote: 'Kâbusun dalgaları asla dinmez...', move: 'nova_wraith_move', fenProxy: 'n', range: 7, survival: true,
    a1: ['w19_kos_1', 'Kozmik Şimşek Çığlığı', '雷叫', '3 rakibe zincirleme yıldırım indirir.', '#38bdf8', 4, 2, 'chain_lightning', 'chain_lightning_arc', 3],
    a2: ['w19_kos_2', 'Çılgın Sıçrama', '狂跳', 'Işınlanıp 2 rakibi biçer.', '#94a3b8', 4, 2, 'star_blink', 'star_blink_arc', 2, 'imperial_lock'],
    a3: ['w19_kos_3', 'Kâbus Tekilliği', '悪夢', '5×5 çekimle 3 rakibi yutar.', '#64748b', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a4: ['w19_kos_4', 'Deniz Sis Kilidi', '霧鎖', 'Rakibi 2 tur kilitler.', '#cbd5e1', 2, 2, 'enemy_seal', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
  },
  {
    id: 'gael_dark_soul_apex', name: 'Slave Knight Gael (Apex)', title: 'Karanlık Ruh’un Son Taşıyıcısı', series: 'Dark Souls / Souls',
    themeColor: '#450a0a', glowColor: '#f97316', quote: 'Ver bana o şeyi... Karanlık Ruhunu!', move: 'imperial_lance_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_gae_1', 'Karanlık Ruh Patlaması', '暗魂', 'Yıldız patlamasıyla 3 rakibi siler.', '#dc2626', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_gae_2', 'Kızıl Şimşek Yağmuru', '赤雷', '3 rakibe zincirleme yıldırım vurur.', '#f97316', 4, 2, 'chain_lightning', 'chain_lightning_arc', 3],
    a3: ['w19_gae_3', 'Kül Kılıcı Adımı', '灰躍', 'Işınlanıp 2 rakibi biçer.', '#991b1b', 4, 2, 'star_blink', 'star_blink_arc', 2, 'imperial_lock'],
    a4: ['w19_gae_4', 'Zaman Sonu Tekilliği', '終末', '5×5 çekimle 3 rakibi yutar.', '#ef4444', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
  },
  {
    id: 'soul_of_cinder_apex', name: 'Soul of Cinder (Apex)', title: 'İlk Alevin Bütün Lordları', series: 'Dark Souls / Souls',
    themeColor: '#b45309', glowColor: '#fde047', quote: 'Kül ve alev tek bir kılıçta birleşti.', move: 'pantheon_ruler_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_soc_1', 'İlk Alev Yıldızı', '初火', 'Yıldız patlamasıyla 3 rakibi yakar.', '#f59e0b', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_soc_2', 'Beşli Alev Kombo', '五連斬', 'Hat boyunca 3 rakibi keser.', '#f97316', 4, 2, 'ray_3hit', 'imperial_star_nova', 3],
    a3: ['w19_soc_3', 'Şenlik Ateşi Kutsalı', '篝火', 'Dostlara +1 CE, arınma ve +1 kalkan verir.', '#fde047', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a4: ['w19_soc_4', 'Lord Yıldırımı', '陽光槍', '3 rakibe zincirleme yıldırım indirir.', '#facc15', 4, 2, 'chain_lightning', 'chain_lightning_arc', 3],
  },
  {
    id: 'sekiro_shura_apex', name: 'Sekiro (Shura Apex)', title: 'Tek Kollu Kurt · Alevli Kılıç', series: 'Sekiro / Souls',
    themeColor: '#991b1b', glowColor: '#f59e0b', quote: 'Tereddüt etmek yenilgidir.', move: 'nova_wraith_move', fenProxy: 'n', range: 7, survival: true,
    a1: ['w19_sek_1', 'One Mind Alevi', '一心炎', 'Işınlanıp 2 rakibi biçer.', '#ef4444', 4, 2, 'star_blink', 'star_blink_arc', 2, 'imperial_lock'],
    a2: ['w19_sek_2', 'Mortal Draw', '不死斬', 'Hat boyunca 3 rakibi keser.', '#dc2626', 4, 2, 'ray_3hit', 'rift_cataclysm', 3],
    a3: ['w19_sek_3', 'Kusursuz Savuşturma', '弾き', 'Dostlara +1 CE ve +1 kalkan verir.', '#fde047', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a4: ['w19_sek_4', 'Shura Patlaması', '修羅', '5×5 alanda 3 rakibi yakıp siler.', '#f97316', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
  },
  {
    id: 'vergil_yamato_apex', name: 'Vergil (Yamato Apex)', title: 'Karanlık Şövalye · Judgement Cut', series: 'DMC / Oyun Efsaneleri',
    themeColor: '#1d4ed8', glowColor: '#38bdf8', quote: 'Gömülmüş ışıkta tek gerçek güçtür.', move: 'singularity_lord_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_ver_1', 'Judgement Cut End Apex', '次元斬絶', '5×5 alanda 3 rakibi dondurup siler.', '#38bdf8', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a2: ['w19_ver_2', 'Mirage Edge Adımı', '幻影剣', 'Işınlanıp 2 rakibi biçer.', '#60a5fa', 4, 2, 'star_blink', 'star_blink_arc', 2, 'sanctum_stasis'],
    a3: ['w19_ver_3', 'Yamato Boyut Kesişi', '閻魔刀', 'Hat boyunca 3 rakibi keser.', '#818cf8', 4, 2, 'ray_3hit', 'star_blink_arc', 3],
    a4: ['w19_ver_4', 'Odaklanmış Sessizlik', '集中', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#e0f2fe', 5, 4, 'instant_stasis', 'chrono_sanctum_dome', 0, 'sanctum_stasis'],
  },
  {
    id: 'kefka_god_magic', name: 'Kefka (Büyü Tanrısı)', title: 'Kaos Palyaçosu · Light of Judgment', series: 'Final Fantasy / Oyun Efsaneleri',
    themeColor: '#a21caf', glowColor: '#fde047', quote: 'Hayat, umut, hayaller... hepsi ne güzel patlıyor!', move: 'pantheon_ruler_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_kef_1', 'Light of Judgment', '裁光', 'Yıldız patlamasıyla 3 rakibi siler.', '#fde047', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_kef_2', 'Forsaken Kaosu', '破滅', '5×5 tekillikle 3 rakibi yutar.', '#e879f9', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a3: ['w19_kef_3', 'Heartless Angel', '心無天使', 'Rakip kalkanını kırıp 2 tur kilitler.', '#f43f5e', 2, 2, 'enemy_seal', 'singularity_collapse', 1, 'imperial_lock'],
    a4: ['w19_kef_4', 'Kaos Yıldırımı', '乱雷', '3 rakibe zincirleme büyü indirir.', '#c084fc', 4, 2, 'chain_lightning', 'chain_lightning_arc', 3],
  },
  {
    id: 'lavos_dream_devourer', name: 'Lavos (Dream Devourer)', title: 'Zaman Çizgilerini Yiyen Parazit', series: 'Final Fantasy / Oyun Efsaneleri',
    themeColor: '#4c1d95', glowColor: '#f43f5e', quote: 'Tüm zamanlar tek bir rüyada eriyor.', move: 'singularity_lord_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_lav_1', 'Zaman Yiyici Tekilliği', '夢喰', '5×5 çekimle 3 rakibi siler.', '#c084fc', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a2: ['w19_lav_2', 'Gökyüzünden Düşüş', '星落', 'Yıldız patlamasıyla 3 rakibi ezer.', '#f43f5e', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a3: ['w19_lav_3', 'Rüya Duraksaması', '夢止', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#a855f7', 5, 4, 'instant_stasis', 'chrono_sanctum_dome', 0, 'sanctum_stasis'],
    a4: ['w19_lav_4', 'Kabuk Kalkanı', '硬殻', 'Dostlara +1 CE ve +1 kalkan verir.', '#e2e8f0', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
  },
  {
    id: 'steve_creative_mode', name: 'Steve (Creative Mode)', title: 'Sınırsız Blok & /gamemode 1', series: 'Indie / Oyun Efsaneleri',
    themeColor: '#0284c7', glowColor: '#22c55e', quote: 'Yaratıcı mod açıldı. Kurallar artık bana ait!', move: 'pantheon_ruler_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_stv_1', '/kill @e[rakip]', '命令消', '5×5 çekimle 3 rakibi oyundan siler.', '#ef4444', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a2: ['w19_stv_2', 'Bedrock Kutsalı', '岩盤盾', 'Dostlara +1 CE, arınma ve +1 kalkan verir.', '#64748b', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a3: ['w19_stv_3', '/tp Işınlama', '転移', 'Işınlanıp 2 rakibi biçer.', '#22d3ee', 4, 2, 'star_blink', 'star_blink_arc', 2, 'sanctum_stasis'],
    a4: ['w19_stv_4', '/summon Ordu', '召喚', '2 yardımcı savaşçı çağırır.', '#22c55e', 3, 3, 'instant_summon', 'aegis_sanctum_pulse', 0, undefined, 'hk_knight'],
  },

  // ================= PACK 4: SCP, ANALOG & LOVECRAFT KORKU (10) =================
  {
    id: 'scp_001_swann_entity', name: 'SCP-001 (S. Andrew Swann)', title: 'Yazarların Teklifi · Meta-Kalem', series: 'SCP / Analog & Kozmik',
    themeColor: '#020617', glowColor: '#f8fafc', quote: 'Sayfanın dışından bakan biziz.', move: 'singularity_lord_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_swn_1', 'Metin Silgisi', '消筆', '5×5 çekimle 3 rakibi anlatıdan siler.', '#f8fafc', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a2: ['w19_swn_2', 'Yazar Notu Kutsalı', '注釈', 'Dostlara +1 CE ve +1 kalkan verir.', '#94a3b8', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a3: ['w19_swn_3', 'Bölüm Sonu Yıldızı', '終章', 'Yıldız patlamasıyla 3 rakibi siler.', '#818cf8', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a4: ['w19_swn_4', 'Zamanı Durdur: Edit', '休止', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#e2e8f0', 5, 4, 'instant_stasis', 'chrono_sanctum_dome', 0, 'sanctum_stasis'],
  },
  {
    id: 'scp_001_factory_god', name: 'SCP-001 (The Factory)', title: 'Sonsuz Çark & Üretim Tanrısı', series: 'SCP / Analog & Kozmik',
    themeColor: '#27272a', glowColor: '#f97316', quote: 'Çarklar hiç durmadı ve hiç durmayacak.', move: 'imperial_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w19_fac_1', 'Buhar ve Çelik Yıldızı', '鉄工場', 'Yıldız patlamasıyla 3 rakibi ezer.', '#f97316', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_fac_2', 'Üretim Hattı', '量産', '2 yardımcı savaşçı üretir.', '#eab308', 3, 3, 'instant_summon', 'aegis_sanctum_pulse', 0, undefined, 'void_shade'],
    a3: ['w19_fac_3', 'Pres Çöküşü', '圧砕', '5×5 çekimle 3 rakibi yutar.', '#ef4444', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a4: ['w19_fac_4', 'Kilitli Vardiya', '封鎖', 'Rakibi 2 tur kilitler.', '#a1a1aa', 2, 2, 'enemy_seal', 'chrono_sanctum_dome', 1, 'imperial_lock'],
  },
  {
    id: 'scp_343_creator_apex', name: 'SCP-343 (Yaratıcı Apex)', title: '“Tanrı” · Mutlak İyilik & Yaratış', series: 'SCP / Analog & Kozmik',
    themeColor: '#f8fafc', glowColor: '#fde047', quote: 'Her şey olacağı gibi olur, evlat.', move: 'pantheon_ruler_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_343_1', 'Kutsal Lütuf Kubbesi', '恩寵', 'Dostlara +1 CE, arınma ve +1 kalkan verir.', '#fde047', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a2: ['w19_343_2', 'Yaratış Işığı', '創光', 'Yıldız patlamasıyla 3 rakibi siler.', '#fef08a', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a3: ['w19_343_3', 'Huzur Sessizliği', '静寂', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#e2e8f0', 5, 4, 'instant_stasis', 'chrono_sanctum_dome', 0, 'sanctum_stasis'],
    a4: ['w19_343_4', 'Varoluş Adımı', '顕現', 'Işınlanıp 2 rakibi biçer.', '#38bdf8', 4, 2, 'star_blink', 'star_blink_arc', 2, 'sanctum_stasis'],
  },
  {
    id: 'scp_096_shy_guy_apex', name: 'SCP-096 (Shy Guy Apex)', title: 'Durdurulamaz Çığlık & Takip', series: 'SCP / Analog & Kozmik',
    themeColor: '#e2e8f0', glowColor: '#ef4444', quote: 'Sadece dört piksel bile yeterliydi...', move: 'imperial_lance_move', fenProxy: 'n', range: 8, survival: true,
    a1: ['w19_096_1', 'Durdurulamaz Hücum', '暴走', 'Işınlanıp 2 rakibi biçer.', '#ef4444', 4, 2, 'star_blink', 'star_blink_arc', 2, 'imperial_lock'],
    a2: ['w19_096_2', 'Kızıl Yırtılış', '裂断', 'Hat boyunca 3 rakibi parçalar.', '#dc2626', 4, 2, 'ray_3hit', 'rift_cataclysm', 3],
    a3: ['w19_096_3', 'Çığlık Şoku', '絶叫', '5×5 çekimle 3 rakibi ezer.', '#f43f5e', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a4: ['w19_096_4', 'Hedef Kilidi', '追跡', 'Rakibi mühürleyip 2 tur kilitler.', '#94a3b8', 2, 2, 'enemy_seal', 'singularity_collapse', 1, 'imperial_lock'],
  },
  {
    id: 'scp_106_old_man_apex', name: 'SCP-106 (Cep Boyutu)', title: 'Yaşlı Adam · Çürüme Koridoru', series: 'SCP / Analog & Kozmik',
    themeColor: '#09090b', glowColor: '#a3e635', quote: 'Koridoruma girdiğinde çıkış yoktur.', move: 'nova_wraith_move', fenProxy: 'b', range: 7, survival: true,
    a1: ['w19_106_1', 'Cep Boyutu Çekimi', '異空間', '5×5 çekimle 3 rakibi yutar.', '#84cc16', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a2: ['w19_106_2', 'Duvardan Süzülme', '透過', 'Işınlanıp 2 rakibi biçer.', '#a3e635', 4, 2, 'star_blink', 'star_blink_arc', 2, 'imperial_lock'],
    a3: ['w19_106_3', 'Karanlık Değişim', '置換', 'Bir taşla yer değiştirip çevresini kilitler.', '#4ade80', 3, 2, 'swap_strike', 'singularity_collapse', 1, 'imperial_lock'],
    a4: ['w19_106_4', 'Korozyon Mührü', '腐食', 'Rakibi 2 tur kilitler.', '#22c55e', 2, 2, 'enemy_seal', 'chrono_sanctum_dome', 1, 'imperial_lock'],
  },
  {
    id: 'nyarlathotep_thousand', name: 'Nyarlathotep (Bin Maske)', title: 'Sürünen Kaos · Dış Tanrı Elçisi', series: 'Lovecraft / Analog & Kozmik',
    themeColor: '#3b0764', glowColor: '#f43f5e', quote: 'Kaç maskem olduğunu saymaya cüret etme.', move: 'singularity_lord_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_nya_1', 'Bin Maske Patlaması', '千面', 'Yıldız patlamasıyla 3 rakibi siler.', '#e879f9', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_nya_2', 'Sürünen Kaos Tekilliği', '這混沌', '5×5 çekimle 3 rakibi yutar.', '#f43f5e', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a3: ['w19_nya_3', 'Gölge Maske Adımı', '暗躍', 'Işınlanıp 2 rakibi biçer.', '#c084fc', 4, 2, 'star_blink', 'star_blink_arc', 2, 'sanctum_stasis'],
    a4: ['w19_nya_4', 'Delilik Sessizliği', '狂気', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#a855f7', 5, 4, 'instant_stasis', 'singularity_collapse', 0, 'sanctum_stasis'],
  },
  {
    id: 'azathoth_idiot_god_apex', name: 'Azathoth (Kör Sultan Apex)', title: 'Kaos Merkezindeki Rüya Tanrısı', series: 'Lovecraft / Analog & Kozmik',
    themeColor: '#020617', glowColor: '#a855f7', quote: 'Uyanırsam bütün gerçeklik sona erer.', move: 'pantheon_ruler_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_aza_1', 'Evrensel Rüya Çöküşü', '盲痴神', '5×5 çekimle 3 rakibi siler.', '#a855f7', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a2: ['w19_aza_2', 'Kör Flüt Yıldızı', '妖笛', 'Yıldız patlamasıyla 3 rakibi ezer.', '#c084fc', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a3: ['w19_aza_3', 'Kozmik Uyku', '永眠', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#818cf8', 5, 4, 'instant_stasis', 'chrono_sanctum_dome', 0, 'sanctum_stasis'],
    a4: ['w19_aza_4', 'Kaos Kutsalı', '深淵盾', 'Dostlara +1 CE ve +1 kalkan verir.', '#f472b6', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
  },
  {
    id: 'hastur_yellow_sign_apex', name: 'Hastur (Sarı İşaret Apex)', title: 'Carcosa’nın Söylenmeyen Kralı', series: 'Lovecraft / Analog & Kozmik',
    themeColor: '#854d0e', glowColor: '#fde047', quote: 'Sarı İşareti gören bir daha unutamaz.', move: 'nova_wraith_move', fenProxy: 'b', range: 7, survival: true,
    a1: ['w19_htr_1', 'Sarı İşaret Yıldızı', '黄印', 'Yıldız patlamasıyla 3 rakibi siler.', '#fde047', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_htr_2', 'Carcosa Girdabı', '黄衣', '5×5 çekimle 3 rakibi yutar.', '#facc15', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a3: ['w19_htr_3', 'Pelerin Adımı', '霧歩', 'Işınlanıp 2 rakibi biçer.', '#eab308', 4, 2, 'star_blink', 'star_blink_arc', 2, 'imperial_lock'],
    a4: ['w19_htr_4', 'Yasak İsim Kilidi', '禁名', 'Rakibi mühürleyip 2 tur kilitler.', '#fef08a', 2, 2, 'enemy_seal', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
  },
  {
    id: 'monument_horned_serpent', name: 'Horned Serpent (Monument)', title: 'Boyutların Altındaki Dev Yılan', series: 'Analog Korku / SCP',
    themeColor: '#020617', glowColor: '#38bdf8', quote: 'Anıtların altındaki sessizliği uyandırma.', move: 'imperial_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w19_hsp_1', 'Boyut Çatlağı Yıldızı', '角蛇', 'Yıldız patlamasıyla 3 rakibi siler.', '#38bdf8', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_hsp_2', 'Alcatraz Tekilliği', '境界崩', '5×5 çekimle 3 rakibi yutar.', '#e2e8f0', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a3: ['w19_hsp_3', 'Şimşek Dalgaları', '震電', '3 rakibe zincirleme yıldırım indirir.', '#22d3ee', 4, 2, 'chain_lightning', 'chain_lightning_arc', 3],
    a4: ['w19_hsp_4', 'Harikalar Diyarı Adımı', '異界', 'Işınlanıp 2 rakibi biçer.', '#818cf8', 4, 2, 'star_blink', 'star_blink_arc', 2, 'sanctum_stasis'],
  },
  {
    id: 'gemini_iris_home_invader', name: 'The Iris (Gemini Home)', title: 'Bize Bakan Canlı Gezegen', series: 'Analog Korku / SCP',
    themeColor: '#7f1d1d', glowColor: '#22c55e', quote: 'Artık gökyüzüne bakma... o sana bakıyor.', move: 'pantheon_ruler_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_irs_1', 'Göz Çekimi Tekilliği', '紅眼', '5×5 çekimle 3 rakibi yutar.', '#ef4444', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a2: ['w19_irs_2', 'Mutasyon Kutsalı', '寄生', 'Dostlara +1 CE ve +1 kalkan verir.', '#22c55e', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a3: ['w19_irs_3', 'Kızıl Yörünge Yıldızı', '軌道', 'Yıldız patlamasıyla 3 rakibi siler.', '#dc2626', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a4: ['w19_irs_4', 'Sinyal Kilidi', '干渉', 'Rakibi 2 tur kilitler.', '#4ade80', 2, 2, 'enemy_seal', 'singularity_collapse', 1, 'imperial_lock'],
  },

  // ================= PACK 5: DÜNYA MİTOLOJİSİ & KADİMLER (10) =================
  {
    id: 'zeus_olympus_apex', name: 'Zeus (Olimpos Zirvesi)', title: 'Göklerin ve Yıldırımın Kralı', series: 'Mitoloji & Kadim',
    themeColor: '#1e3a8a', glowColor: '#fde047', quote: 'Olimpos’un yıldırımına kimse karşı duramaz!', move: 'imperial_lance_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_zeu_1', 'Master Bolt Yıldızı', '主雷', 'Yıldız patlamasıyla 3 rakibi siler.', '#fde047', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_zeu_2', 'Olimpos Fırtınası', '天雷', '3 rakibe zincirleme yıldırım indirir.', '#38bdf8', 4, 2, 'chain_lightning', 'chain_lightning_arc', 3],
    a3: ['w19_zeu_3', 'Göksel Taht Kutsalı', '神座', 'Dostlara +1 CE ve +1 kalkan verir.', '#facc15', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a4: ['w19_zeu_4', 'Şimşek İnişi', '降臨', 'Işınlanıp 2 rakibi biçer.', '#e0f2fe', 4, 2, 'star_blink', 'star_blink_arc', 2, 'imperial_lock'],
  },
  {
    id: 'hades_underworld_apex', name: 'Hades (Yeraltı Lordu)', title: 'Ölüler Diyarı & Helm of Darkness', series: 'Mitoloji & Kadim',
    themeColor: '#09090b', glowColor: '#818cf8', quote: 'Her ruh eninde sonunda tahtıma yürür.', move: 'pantheon_ruler_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_had_1', 'Tartarus Çöküşü', '冥淵', '5×5 çekimle 3 rakibi yutar.', '#818cf8', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a2: ['w19_had_2', 'Karanlık Miğfer Adımı', '隠兜', 'Işınlanıp 2 rakibi biçer.', '#6366f1', 4, 2, 'star_blink', 'star_blink_arc', 2, 'sanctum_stasis'],
    a3: ['w19_had_3', 'Ölüler Ordusu', '冥軍', '2 gölge savaşçı çağırır.', '#94a3b8', 3, 3, 'instant_summon', 'aegis_sanctum_pulse', 0, undefined, 'void_shade'],
    a4: ['w19_had_4', 'Yeraltı Sessizliği', '静冥', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#c084fc', 5, 4, 'instant_stasis', 'singularity_collapse', 0, 'sanctum_stasis'],
  },
  {
    id: 'poseidon_earthshaker', name: 'Poseidon (Yer Sarsan)', title: 'Okyanusların & Depremin Efendisi', series: 'Mitoloji & Kadim',
    themeColor: '#0c4a6e', glowColor: '#22d3ee', quote: 'Üç dişli mızrağım kıtaları ikiye böler!', move: 'imperial_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w19_pos_1', 'Tidal Yıldız Patlaması', '海嘯', 'Yıldız patlamasıyla 3 rakibi siler.', '#22d3ee', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_pos_2', 'Girdap Çekimi', '大渦', '5×5 çekimle 3 rakibi yutar.', '#0284c7', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a3: ['w19_pos_3', 'Mızrak Akımı', '三叉槍', 'Hat boyunca 3 rakibi süpürür.', '#38bdf8', 4, 2, 'ray_3hit', 'galaxia_vortex', 3],
    a4: ['w19_pos_4', 'Okyanus Kalkanı', '水盾', 'Dostlara +1 CE ve +1 kalkan verir.', '#7dd3fc', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
  },
  {
    id: 'athena_aegis_apex', name: 'Athena (Aegis Apex)', title: 'Bilgelik & Savaş Stratejisi', series: 'Mitoloji & Kadim',
    themeColor: '#f8fafc', glowColor: '#fde047', quote: 'Savaşı kaba kuvvet değil, kusursuz strateji kazanır.', move: 'pantheon_ruler_move', fenProxy: 'b', range: 8, survival: true,
    a1: ['w19_ath_1', 'Aegis Kutsal Kalkanı', '神盾', 'Dostlara +1 CE, arınma ve +1 kalkan verir.', '#fde047', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a2: ['w19_ath_2', 'Bilgelik Mızrağı', '智槍', 'Yıldız patlamasıyla 3 rakibi siler.', '#38bdf8', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a3: ['w19_ath_3', 'Stratejik Yer Değişim', '兵法', 'Bir taşla yer değiştirip çevresini kilitler.', '#e2e8f0', 3, 2, 'swap_strike', 'star_blink_arc', 1, 'sanctum_stasis'],
    a4: ['w19_ath_4', 'Baykuş Mührü', '梟印', 'Rakibi 2 tur kilitler.', '#facc15', 2, 2, 'enemy_seal', 'chrono_sanctum_dome', 1, 'imperial_lock'],
  },
  {
    id: 'shiva_nataraja_apex', name: 'Shiva (Nataraja Apex)', title: 'Kozmik Dans & Yıkımın Efendisi', series: 'Mitoloji & Kadim',
    themeColor: '#1e1b4b', glowColor: '#38bdf8', quote: 'Üçüncü gözüm açıldığında evren yeniden doğar.', move: 'singularity_lord_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_shi_1', 'Tandava Yıldız Dansı', '破壊舞', 'Yıldız patlamasıyla 3 rakibi siler.', '#38bdf8', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_shi_2', 'Üçüncü Göz Çöküşü', '第三眼', '5×5 çekimle 3 rakibi küle çevirir.', '#f97316', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a3: ['w19_shi_3', 'Trishula Şimşeği', '三叉雷', '3 rakibe zincirleme enerji indirir.', '#c084fc', 4, 2, 'chain_lightning', 'chain_lightning_arc', 3],
    a4: ['w19_shi_4', 'Kozmik Ritm Sessizliği', '静寂舞', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#fde047', 5, 4, 'instant_stasis', 'imperial_star_nova', 0, 'sanctum_stasis'],
  },
  {
    id: 'vishnu_kalki_apex', name: 'Vishnu (Kalki Avatarı)', title: 'Koruyucu & Çağın Yenileyicisi', series: 'Mitoloji & Kadim',
    themeColor: '#0284c7', glowColor: '#fde047', quote: 'Düzen bozulduğunda yeniden doğarım.', move: 'pantheon_ruler_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_vis_1', 'Sudarshana Diski', '法輪', 'Yıldız patlamasıyla 3 rakibi siler.', '#fde047', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_vis_2', 'Koruyucu Kubbe', '守護', 'Dostlara +1 CE, arınma ve +1 kalkan verir.', '#38bdf8', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a3: ['w19_vis_3', 'Kalki Süvari Adımı', '白馬', 'Işınlanıp 2 rakibi biçer.', '#f8fafc', 4, 2, 'star_blink', 'star_blink_arc', 2, 'sanctum_stasis'],
    a4: ['w19_vis_4', 'Yeni Çağ Kilidi', '新世', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#facc15', 5, 4, 'instant_stasis', 'chrono_sanctum_dome', 0, 'sanctum_stasis'],
  },
  {
    id: 'durga_mahishasura_apex', name: 'Durga (Şakti İmparatoriçesi)', title: 'Yenilmez Savaşçı Tanrıça', series: 'Mitoloji & Kadim',
    themeColor: '#991b1b', glowColor: '#f59e0b', quote: 'On kolumun her birinde adaletin silahı var.', move: 'imperial_lance_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_dur_1', 'Şakti Yıldız Hücumu', '力女神', 'Yıldız patlamasıyla 3 rakibi siler.', '#f59e0b', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_dur_2', 'Aslan Kükreyişi', '獅吼', '5×5 çekimle 3 rakibi yutar.', '#dc2626', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a3: ['w19_dur_3', 'Kutsal Silah Kalkanı', '神武盾', 'Dostlara +1 CE ve +1 kalkan verir.', '#fde047', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a4: ['w19_dur_4', 'Kızıl Çapraz Nova', '十腕斬', 'Çaprazlarda 3 rakibi biçer.', '#f97316', 4, 2, 'diagonal_nova', 'imperial_star_nova', 3],
  },
  {
    id: 'horus_sky_eye_apex', name: 'Horus (Göklerin Gözü)', title: 'Güneş & Ay Gözünün Şahin Kralı', series: 'Mitoloji & Kadim',
    themeColor: '#b45309', glowColor: '#38bdf8', quote: 'Göklerin gözü her gizli hamleyi görür.', move: 'nova_wraith_move', fenProxy: 'b', range: 7, survival: true,
    a1: ['w19_hor_1', 'Wedjat Gözü Işını', '神眼', 'Hat boyunca 3 rakibi deler.', '#fde047', 4, 2, 'ray_3hit', 'imperial_star_nova', 3],
    a2: ['w19_hor_2', 'Şahin Dalışı', '隼撃', 'Işınlanıp 2 rakibi biçer.', '#38bdf8', 4, 2, 'star_blink', 'star_blink_arc', 2, 'sanctum_stasis'],
    a3: ['w19_hor_3', 'Gök Kalkanı', '天盾', 'Dostlara +1 CE ve +1 kalkan verir.', '#f59e0b', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a4: ['w19_hor_4', 'Güneş Yıldırımı', '陽雷', '3 rakibe zincirleme enerji indirir.', '#facc15', 4, 2, 'chain_lightning', 'chain_lightning_arc', 3],
  },
  {
    id: 'set_chaos_storm_apex', name: 'Set (Kaos Fırtınası)', title: 'Çöl, Fırtına & Kızıl Kum Lordu', series: 'Mitoloji & Kadim',
    themeColor: '#7f1d1d', glowColor: '#fb923c', quote: 'Çöl fırtınası tüm krallıkları yutacak!', move: 'imperial_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w19_set_1', 'Kızıl Kum Tekilliği', '砂嵐', '5×5 çekimle 3 rakibi yutar.', '#fb923c', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a2: ['w19_set_2', 'Kaos Şimşeği', '混沌雷', '3 rakibe zincirleme yıldırım indirir.', '#ef4444', 4, 2, 'chain_lightning', 'chain_lightning_arc', 3],
    a3: ['w19_set_3', 'Çöl Fırtınası Yıldızı', '紅砂', 'Yıldız patlamasıyla 3 rakibi siler.', '#f97316', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a4: ['w19_set_4', 'Kum Değişimi', '幻砂', 'Bir taşla yer değiştirip çevresini kilitler.', '#f59e0b', 3, 2, 'swap_strike', 'star_blink_arc', 1, 'imperial_lock'],
  },
  {
    id: 'loki_ragnarok_apex', name: 'Loki (Ragnarok Zirvesi)', title: 'Hikayelerin & Hilelerin Tanrısı', series: 'Mitoloji & Kadim',
    themeColor: '#065f46', glowColor: '#fde047', quote: 'Tahtın kurallarını ben yeniden yazarım!', move: 'nova_wraith_move', fenProxy: 'b', range: 7, survival: true,
    a1: ['w19_lok_1', 'Yeşil Alev İllüzyonu', '幻炎', 'Işınlanıp 2 rakibi biçer, kutsal bırakır.', '#10b981', 4, 2, 'star_blink', 'star_blink_arc', 2, 'sanctum_stasis'],
    a2: ['w19_lok_2', 'Zaman Dalı Kutsalı', '時間樹', 'Dostlara +1 CE, arınma ve +1 kalkan verir.', '#34d399', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a3: ['w19_lok_3', 'Kopya Çağırma', '分身', '2 yardımcı savaşçı çağırır.', '#fde047', 3, 3, 'instant_summon', 'aegis_sanctum_pulse', 0, undefined, 'hk_knight'],
    a4: ['w19_lok_4', 'Hilekâr Yer Değişimi', '欺瞞', 'Bir taşla yer değiştirip çevresini dondurur.', '#4ade80', 3, 2, 'swap_strike', 'chrono_sanctum_dome', 1, 'imperial_lock'],
  },

  // ================= PACK 6: HOLLOW KNIGHT, İNDİE & 740+ ÖZGÜN ZİRVE (10) =================
  {
    id: 'grimm_troupe_master_apex', name: 'Nightmare King Grimm (Apex)', title: 'Kâbus Kalbinin Kızıl Efendisi', series: 'Hollow Knight',
    themeColor: '#7f1d1d', glowColor: '#f43f5e', quote: 'Dans başlasın, kâbus alevi parlasın!', move: 'nova_wraith_move', fenProxy: 'q', range: 7, survival: true,
    a1: ['w19_grm_1', 'Kızıl Yarasa Yıldızı', '悪夢焔', 'Yıldız patlamasıyla 3 rakibi yakıp siler.', '#f43f5e', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_grm_2', 'Kâbus Adımı', '紅躍', 'Işınlanıp 2 rakibi biçer.', '#ef4444', 4, 2, 'star_blink', 'star_blink_arc', 2, 'imperial_lock'],
    a3: ['w19_grm_3', 'Alev Sütunları', '炎柱', '5×5 çekimle 3 rakibi yutar.', '#dc2626', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a4: ['w19_grm_4', 'Kâbus Kalkanı', '紅盾', 'Dostlara +1 CE ve +1 kalkan verir.', '#fb7185', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
  },
  {
    id: 'hornet_silksong_apex', name: 'Hornet (Silksong Apex)', title: 'Hallownest & Pharloom Prensesi', series: 'Hollow Knight',
    themeColor: '#991b1b', glowColor: '#f8fafc', quote: 'SHAW! İpek ve iğne asla ıskalamaz.', move: 'nova_wraith_move', fenProxy: 'n', range: 7, survival: true,
    a1: ['w19_hrn_1', 'İpek Fırtınası', '絹嵐', 'Işınlanıp 2 rakibi biçer, kutsal bırakır.', '#f43f5e', 4, 2, 'star_blink', 'star_blink_arc', 2, 'sanctum_stasis'],
    a2: ['w19_hrn_2', 'İğne Kesişi', '針閃', 'Hat boyunca 3 rakibi deler.', '#f8fafc', 4, 2, 'ray_3hit', 'star_blink_arc', 3],
    a3: ['w19_hrn_3', 'İpek Kalkanı', '絹盾', 'Dostlara +1 CE ve +1 kalkan verir.', '#e2e8f0', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a4: ['w19_hrn_4', 'Tuzak Mührü', '絹縛', 'Rakibi 2 tur kilitler.', '#dc2626', 2, 2, 'enemy_seal', 'chrono_sanctum_dome', 1, 'imperial_lock'],
  },
  {
    id: 'hollow_knight_pure_apex', name: 'The Hollow Knight (Zirve)', title: 'Hallownest’in Kusursuz Kapısı', series: 'Hollow Knight',
    themeColor: '#1e293b', glowColor: '#e2e8f0', quote: 'Zihin yok. İrade yok. Ses yok.', move: 'pantheon_ruler_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_hkp_1', 'Saf Ruh Yıldızı', '純器', 'Yıldız patlamasıyla 3 rakibi siler.', '#e2e8f0', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_hkp_2', 'Ruh Kalkanı Kubbesi', '霊盾', 'Dostlara +1 CE ve +1 kalkan verir.', '#94a3b8', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a3: ['w19_hkp_3', 'Odak Çöküşü', '虚無', '5×5 çekimle 3 rakibi yutar.', '#38bdf8', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a4: ['w19_hkp_4', 'Zırhlı Sessizlik', '封印', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#f8fafc', 5, 4, 'instant_stasis', 'chrono_sanctum_dome', 0, 'sanctum_stasis'],
  },
  {
    id: 'sans_last_breath_apex', name: 'Sans (Last Breath Apex)', title: 'Kırılmaz Azim & Mavi Kemikler', series: 'Undertale / Indie',
    themeColor: '#0f172a', glowColor: '#38bdf8', quote: 'Hatırla evlat... ölmek yasaktır.', move: 'nova_wraith_move', fenProxy: 'n', range: 7, survival: true,
    a1: ['w19_snl_1', 'Gaster Blaster Yıldızı', '終砲', 'Yıldız patlamasıyla 3 rakibi siler.', '#38bdf8', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_snl_2', 'Zaman Kısa Yolu', '近道', 'Işınlanıp 2 rakibi biçer.', '#e2e8f0', 4, 2, 'star_blink', 'star_blink_arc', 2, 'sanctum_stasis'],
    a3: ['w19_snl_3', 'Kötü Zaman', '最悪', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#60a5fa', 5, 4, 'instant_stasis', 'chrono_sanctum_dome', 0, 'sanctum_stasis'],
    a4: ['w19_snl_4', 'Kemik Fırtınası', '骨嵐', '3 rakibe zincirleme hasar vurur.', '#f8fafc', 4, 2, 'chain_lightning', 'chain_lightning_arc', 3],
  },
  {
    id: 'papyrus_disbelief_apex', name: 'Papyrus (Disbelief Apex)', title: 'Büyük Şövalyenin İnanç Kılıcı', series: 'Undertale / Indie',
    themeColor: '#ea580c', glowColor: '#fef08a', quote: 'NYEH HEH HEH! Hâlâ sana inanıyorum!', move: 'imperial_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w19_pap_1', 'Büyük Şövalye Yıldızı', '大骨', 'Yıldız patlamasıyla 3 rakibi siler.', '#f97316', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_pap_2', 'İnanç Kalkanı', '信念盾', 'Dostlara +1 CE ve +1 kalkan verir.', '#fef08a', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a3: ['w19_pap_3', 'Mavi Kemik Kilidi', '青骨', 'Rakibi 2 tur kilitler.', '#38bdf8', 2, 2, 'enemy_seal', 'chrono_sanctum_dome', 1, 'imperial_lock'],
    a4: ['w19_pap_4', 'Spagetti Çekimi', '熱狂', '5×5 çekimle 3 rakibi yutar.', '#fb923c', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
  },
  {
    id: 'omega_flowey_apex', name: 'Omega Flowey (6 Ruh Apex)', title: 'SAVE & LOAD · Gerçeklik Oyuncağı', series: 'Undertale / Indie',
    themeColor: '#14532d', glowColor: '#facc15', quote: 'Bu dünyada öldür ya da öl!', move: 'pantheon_ruler_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_ofl_1', '6 Ruh Patlaması', '六魂', 'Yıldız patlamasıyla 3 rakibi siler.', '#facc15', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_ofl_2', 'SAVE Dosyası: Yükle', '記録', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#22c55e', 5, 4, 'instant_stasis', 'chrono_sanctum_dome', 0, 'sanctum_stasis'],
    a3: ['w19_ofl_3', 'Kök Tekilliği', '蔓渦', '5×5 çekimle 3 rakibi yutar.', '#ef4444', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a4: ['w19_ofl_4', 'Arkadaşlık Tohumu', '種子', '2 yardımcı savaşçı çağırır.', '#a3e635', 3, 3, 'instant_summon', 'aegis_sanctum_pulse', 0, undefined, 'void_shade'],
  },
  {
    id: 'v1_ultrakill_apex', name: 'V1 (Supreme Machine)', title: 'İnsanlık Öldü · Kan Yakıt', series: 'ULTRAKILL / Indie',
    themeColor: '#1d4ed8', glowColor: '#facc15', quote: 'MANKIND IS DEAD. BLOOD IS FUEL.', move: 'nova_wraith_move', fenProxy: 'n', range: 7, survival: true,
    a1: ['w19_v1a_1', 'Railcoin Yıldırımı', '硬貨砲', '3 rakibe zincirleme railgun çarpar.', '#facc15', 4, 2, 'chain_lightning', 'chain_lightning_arc', 3],
    a2: ['w19_v1a_2', 'Whiplash Adımı', '鉤撃', 'Işınlanıp 2 rakibi biçer.', '#38bdf8', 4, 2, 'star_blink', 'star_blink_arc', 2, 'imperial_lock'],
    a3: ['w19_v1a_3', 'Core Nuke Yıldızı', '核爆', 'Yıldız patlamasıyla 3 rakibi siler.', '#ef4444', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a4: ['w19_v1a_4', 'ULTRAKILL Savuşturma', '極返', 'Dostlara +1 CE ve +1 kalkan verir.', '#22d3ee', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
  },
  {
    id: 'steve_cmd_block_apex', name: 'Command Block Lord', title: 'Kızıltaş & Komut Mimarı', series: 'Indie / Oyun Efsaneleri',
    themeColor: '#c2410c', glowColor: '#22d3ee', quote: 'Her kare bir komut satırıdır.', move: 'imperial_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w19_cmd_1', 'Tekrarlayan Komut', '反復', '5×5 çekimle 3 rakibi siler.', '#f97316', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a2: ['w19_cmd_2', 'Zincir Komut', '連鎖', '3 rakibe zincirleme enerji indirir.', '#22d3ee', 4, 2, 'chain_lightning', 'chain_lightning_arc', 3],
    a3: ['w19_cmd_3', 'Zaman Tik Kutsalı', '時脈', 'Dostlara +1 CE ve +1 kalkan verir.', '#fde047', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a4: ['w19_cmd_4', 'Işınlanma Komutu', '座標', 'Işınlanıp 2 rakibi biçer.', '#38bdf8', 4, 2, 'star_blink', 'star_blink_arc', 2, 'sanctum_stasis'],
  },
  {
    id: 'nebula_emperor_740', name: 'Nebula Emperor (Özgün)', title: '740+ Bulutsu İmparatoru · Kozmos', series: 'Özgün Efsane',
    themeColor: '#312e81', glowColor: '#22d3ee', quote: 'Galaksiler tacımda parlayan tozlardır.', move: 'pantheon_ruler_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_neb_1', 'Bulutsu Süper Patlama', '星雲帝', 'Yıldız patlamasıyla 3 rakibi siler.', '#22d3ee', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_neb_2', 'Kozmik Kubbe', '天蓋', 'Dostlara +1 CE, arınma ve +1 kalkan verir.', '#fde047', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a3: ['w19_neb_3', 'Nebula Adımı', '星跳', 'Işınlanıp 2 rakibi biçer.', '#c084fc', 4, 2, 'star_blink', 'star_blink_arc', 2, 'sanctum_stasis'],
    a4: ['w19_neb_4', 'Kızıl Bulutsu Çöküşü', '崩星', '5×5 çekimle 3 rakibi yutar.', '#f472b6', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
  },
  {
    id: 'imperial_singularity_740', name: 'Imperial Singularity (740. Efsane)', title: '740+ Kozmik İmparatorluk Zirvesi', series: 'Özgün Efsane',
    themeColor: '#020617', glowColor: '#fde047', quote: 'Yedi yüz kırk efsanenin tekilliği burada birleşir.', move: 'singularity_lord_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w19_imp_1', '740+ İmparatorluk Patlaması', '帝国星', 'Yıldız patlamasıyla 3 rakibi mühürleyip siler.', '#fde047', 5, 3, 'imperial_superburst', 'imperial_star_nova', 3, 'imperial_lock'],
    a2: ['w19_imp_2', 'Mutlak Tekillik Çöküşü', '絶対点', '5×5 çekimle 3 rakibi yutup mühür bırakır.', '#c084fc', 5, 3, 'singularity_pull', 'singularity_collapse', 3, 'imperial_lock'],
    a3: ['w19_imp_3', 'İmparatorluk Zaman Kutsalı', '聖域盾', 'Dostlara +1 CE, arınma ve +1 kalkan verir.', '#22d3ee', 3, 3, 'chrono_sanctum', 'chrono_sanctum_dome', 1, 'sanctum_stasis'],
    a4: ['w19_imp_4', 'Tekillik Sessizliği', '終焉', 'Tüm rakipleri 1 tur kilitler ve +1 hamle verir.', '#f8fafc', 5, 4, 'instant_stasis', 'singularity_collapse', 0, 'sanctum_stasis'],
  },
];

export const WAVE19_CHARACTERS: Record<string, AnimeCharacter> = Object.fromEntries(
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
      moveProfileLabel: `${MOVE_LABELS[s.move]}${s.survival ? ' · 1× Diriliş' : ''}`,
      movePattern: s.move as MovePattern,
      fenProxy: s.fenProxy,
      maxStepRange: s.range,
      abilities: [buildAbility(s.a1), buildAbility(s.a2), buildAbility(s.a3), buildAbility(s.a4)],
    },
  ])
);

export const WAVE19_CHARACTER_IDS: CharacterId[] = SPECS.map((s) => s.id);
export const WAVE19_SURVIVAL_IDS: CharacterId[] = SPECS.filter((s) => s.survival).map((s) => s.id);
export const WAVE19_BOSS_WEIGHT_IDS: CharacterId[] = SPECS.map((s) => s.id);

export const WAVE19_PRESETS: LayoutPreset[] = [
  {
    id: 'wave19_anime_apex',
    name: 'Dalga 19 Anime Zirvesi: Gojo, Sukuna, Aizen, Vegito & Gogeta',
    description: 'Dalga 19 Anime & Manga efsaneleri tam siyah orduya karşı!',
    boardThemeId: 'sakura_dusk',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'gojo_hollow_infinite' },
      b1: { kind: 'anime', color: 'w', characterId: 'sukuna_heian_apex' },
      c1: { kind: 'anime', color: 'w', characterId: 'madara_rinne_sharingan_apex' },
      d1: { kind: 'anime', color: 'w', characterId: 'gogeta_ultra_instinct' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'vegito_blue_kaioken' },
      g1: { kind: 'anime', color: 'w', characterId: 'aizen_hogyoku_final' },
      h1: { kind: 'anime', color: 'w', characterId: 'yhwach_almighty_soul_king' },
      c3: { kind: 'anime', color: 'w', characterId: 'minato_kurama_flash' },
      f3: { kind: 'anime', color: 'w', characterId: 'itachi_totsuka_apex' },
    },
  },
  {
    id: 'wave19_cosmic_empire',
    name: 'Dalga 19 Kozmik İmparatorluk: Thanos, Doom, Darkseid & Ben 10',
    description: 'Marvel, DC ve Sci-Fi kozmik devleri tek tahtada!',
    boardThemeId: 'obsidian_gold',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'thanos_heart_universe' },
      b1: { kind: 'anime', color: 'w', characterId: 'doom_sorcerer_apex' },
      c1: { kind: 'anime', color: 'w', characterId: 'silver_surfer_black' },
      d1: { kind: 'anime', color: 'w', characterId: 'darkseid_true_form_apex' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'ben10_ultimate_alien_x' },
      g1: { kind: 'anime', color: 'w', characterId: 'parallax_zero_hour' },
      h1: { kind: 'anime', color: 'w', characterId: 'tardis_moment_entity' },
      c3: { kind: 'anime', color: 'w', characterId: 'ghost_rider_cosmic_king' },
      f3: { kind: 'anime', color: 'w', characterId: 'megatron_galvatron_apex' },
    },
  },
  {
    id: 'wave19_souls_gaming',
    name: 'Dalga 19 Souls & Oyun: Malenia, Gael, Vergil, Kefka & Steve',
    description: 'Elden Ring, Bloodborne, Dark Souls, DMC ve Final Fantasy zirveleri!',
    boardThemeId: 'ember_obsidian',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'malenia_goddess_rot_apex' },
      b1: { kind: 'anime', color: 'w', characterId: 'mohg_blood_emperor_apex' },
      c1: { kind: 'anime', color: 'w', characterId: 'orphan_of_kos_apex' },
      d1: { kind: 'anime', color: 'w', characterId: 'gael_dark_soul_apex' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'soul_of_cinder_apex' },
      g1: { kind: 'anime', color: 'w', characterId: 'vergil_yamato_apex' },
      h1: { kind: 'anime', color: 'w', characterId: 'kefka_god_magic' },
      c3: { kind: 'anime', color: 'w', characterId: 'sekiro_shura_apex' },
      f3: { kind: 'anime', color: 'w', characterId: 'steve_creative_mode' },
    },
  },
  {
    id: 'wave19_scp_analog',
    name: 'Dalga 19 SCP & Analog: Swann, 343, Nyarlathotep & Azathoth',
    description: 'Vakfın ve Lovecraft mitosunun en korkutucu varlıkları!',
    boardThemeId: 'aurora_void',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'scp_001_swann_entity' },
      b1: { kind: 'anime', color: 'w', characterId: 'scp_001_factory_god' },
      c1: { kind: 'anime', color: 'w', characterId: 'scp_343_creator_apex' },
      d1: { kind: 'anime', color: 'w', characterId: 'azathoth_idiot_god_apex' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'nyarlathotep_thousand' },
      g1: { kind: 'anime', color: 'w', characterId: 'hastur_yellow_sign_apex' },
      h1: { kind: 'anime', color: 'w', characterId: 'monument_horned_serpent' },
      c3: { kind: 'anime', color: 'w', characterId: 'scp_096_shy_guy_apex' },
      f3: { kind: 'anime', color: 'w', characterId: 'gemini_iris_home_invader' },
    },
  },
  {
    id: 'wave19_world_myth',
    name: 'Dalga 19 Dünya Mitolojisi: Zeus, Hades, Shiva, Vishnu & Horus',
    description: 'Yunan, Hindu, Mısır ve İskandinav panteonunun zirvesi!',
    boardThemeId: 'obsidian_gold',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'zeus_olympus_apex' },
      b1: { kind: 'anime', color: 'w', characterId: 'hades_underworld_apex' },
      c1: { kind: 'anime', color: 'w', characterId: 'poseidon_earthshaker' },
      d1: { kind: 'anime', color: 'w', characterId: 'shiva_nataraja_apex' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'vishnu_kalki_apex' },
      g1: { kind: 'anime', color: 'w', characterId: 'durga_mahishasura_apex' },
      h1: { kind: 'anime', color: 'w', characterId: 'loki_ragnarok_apex' },
      c3: { kind: 'anime', color: 'w', characterId: 'athena_aegis_apex' },
      f3: { kind: 'anime', color: 'w', characterId: 'horus_sky_eye_apex' },
    },
  },
  {
    id: 'wave19_apex_740',
    name: 'Dalga 19 740+ Zirve: Imperial Singularity, NKG, Hornet & V1',
    description: '740+ Kozmik İmparatorluk final kadrosu!',
    boardThemeId: 'aurora_void',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'grimm_troupe_master_apex' },
      b1: { kind: 'anime', color: 'w', characterId: 'hornet_silksong_apex' },
      c1: { kind: 'anime', color: 'w', characterId: 'hollow_knight_pure_apex' },
      d1: { kind: 'anime', color: 'w', characterId: 'imperial_singularity_740' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'nebula_emperor_740' },
      g1: { kind: 'anime', color: 'w', characterId: 'sans_last_breath_apex' },
      h1: { kind: 'anime', color: 'w', characterId: 'v1_ultrakill_apex' },
      c3: { kind: 'anime', color: 'w', characterId: 'omega_flowey_apex' },
      f3: { kind: 'anime', color: 'w', characterId: 'steve_cmd_block_apex' },
    },
  },
];
