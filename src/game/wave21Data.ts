import type {
  AbilityDefinition,
  AnimeCharacter,
  BoardPlacementMap,
  CharacterId,
  LayoutPreset,
  MovePattern,
} from './types';

export type Wave21EffectKind =
  | 'infinity_cataclysm'
  | 'apex_aegis_dome'
  | 'eclipse_rift_pull'
  | 'transcend_warp'
  | 'eternity_nova'
  | 'omega_sanctuary'
  | 'oblivion_cascade'
  | 'phase_ascension'
  | 'imperial_superburst'
  | 'chrono_sanctum'
  | 'singularity_pull'
  | 'star_blink'
  | 'chain_lightning'
  | 'swap_strike'
  | 'ray_3hit'
  | 'instant_stasis'
  | 'instant_summon'
  | 'enemy_seal';

export interface Wave21EffectMeta {
  kind: Wave21EffectKind;
  maxKills?: number;
  stunReason?: 'infinity_lock' | 'dome_stasis' | 'eternity_lock' | 'sanctuary_freeze';
  summonId?: CharacterId;
  duration?: number;
}

export const WAVE21_ABILITY_EFFECTS: Record<string, Wave21EffectMeta> = {};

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
  | 'infinity_lance_move'
  | 'apex_phantom_move'
  | 'pantheon_crown_move'
  | 'transcendent_god_move';

const MOVE_LABELS: Record<MoveChoice, string> = {
  infinity_lance_move: 'Sonsuzluk Mızrağı (Tam Düz + Tam Çapraz + At + Deve)',
  apex_phantom_move: 'Apex Hayaleti (6 Çapraz + 6 Düz + Zebra + Alfil)',
  pantheon_crown_move: 'Panteon Tacı (Tam Çapraz + Tam Düz + At + Dabbaba)',
  transcendent_god_move: 'Aşkın Tanrı (Tam Düz + Tam Çapraz + At + Alfil + Dabbaba)',
};

type AbTuple = [
  id: string,
  name: string,
  jp: string,
  desc: string,
  color: string,
  cost: number,
  cd: number,
  kind: Wave21EffectKind,
  vfx: AbilityDefinition['vfxType'],
  maxKills?: number,
  stunReason?: Wave21EffectMeta['stunReason'],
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

function targetTypeFor(kind: Wave21EffectKind): AbilityDefinition['targetType'] {
  switch (kind) {
    case 'infinity_cataclysm':
    case 'apex_aegis_dome':
    case 'eclipse_rift_pull':
    case 'transcend_warp':
    case 'eternity_nova':
    case 'omega_sanctuary':
    case 'oblivion_cascade':
    case 'phase_ascension':
    case 'imperial_superburst':
    case 'chrono_sanctum':
    case 'singularity_pull':
    case 'star_blink':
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
  WAVE21_ABILITY_EFFECTS[id] = {
    kind,
    maxKills:
      maxKills ??
      (kind === 'infinity_cataclysm' || kind === 'eclipse_rift_pull' || kind === 'eternity_nova' || kind === 'oblivion_cascade' || kind === 'chain_lightning'
        ? 4
        : 2),
    stunReason: stunReason ?? (kind === 'apex_aegis_dome' ? 'dome_stasis' : 'infinity_lock'),
    summonId,
    duration: kind === 'apex_aegis_dome' || kind === 'omega_sanctuary' ? 4 : 3,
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
  // ================= PACK 1: ANİME & MANGA AŞKINLIK (10) =================
  {
    id: 'goku_mui_true_860', name: 'Goku (True MUI 860+)', title: 'Gerçek Ultra İçgüdü · Gümüş Alev', series: 'Dragon Ball / Anime Tanrıları',
    themeColor: '#e2e8f0', glowColor: '#38bdf8', quote: 'Düşünmeden bile her darbe hedefine ulaşır!', move: 'transcendent_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_gok_1', 'Gümüş İçgüdü Kıyameti', '極意滅', 'Yıldız patlamasıyla 4 rakibi siler, sonsuzluk mührü bırakır.', '#38bdf8', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_gok_2', 'Kamehameha Yarığı', '亀波裂', '5×5 çekimle 4 rakibi yutar ve mühür bırakır.', '#60a5fa', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a3: ['w21_gok_3', 'İçgüdü Kubbesi', '無心域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#e0f2fe', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a4: ['w21_gok_4', 'Aşkın Işınlanma', '瞬極', 'Işınlanır, 2 rakibi siler ve kubbe bırakır.', '#7dd3fc', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'dome_stasis'],
  },
  {
    id: 'vegeta_ultra_ego_860', name: 'Vegeta (Ultra Ego 860+)', title: 'Saiyan Prensi · Yıkım İradesi', series: 'Dragon Ball / Anime Tanrıları',
    themeColor: '#7e22ce', glowColor: '#f472b6', quote: 'Her darbe beni yalnızca daha da güçlendirir!', move: 'infinity_lance_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_veg_1', 'Final Ego Kıyameti', '我儘', 'Yıldız patlamasıyla 4 rakibi siler.', '#a855f7', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_veg_2', 'Mor Hakai Yarığı', '紫破壊', '5×5 yarıkla 4 rakibi yutar.', '#c084fc', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a3: ['w21_veg_3', 'Kraliyet Zırhı Kubbesi', '王盾', 'Dostlara +2 CE ve +1 kalkan verir.', '#f472b6', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a4: ['w21_veg_4', 'Gurur Yükselişi', '誇昇', 'Işınlanıp 2 rakibi ezer.', '#9333ea', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'infinity_lock'],
  },
  {
    id: 'ichigo_true_bankai_860', name: 'Ichigo (True Bankai 860+)', title: 'Tensa Zangetsu · Ruh & Quincy', series: 'Bleach / Anime Tanrıları',
    themeColor: '#09090b', glowColor: '#38bdf8', quote: 'Kaderimi kesmek için kılıcım tek başına yeter!', move: 'infinity_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w21_ich_1', 'Getsuga Jujisho Kıyamet', '月牙天', 'Yıldız patlamasıyla 4 rakibi biçer.', '#38bdf8', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_ich_2', 'Gran Rey Cero Hattı', '王虚閃', 'Hat boyunca 3 rakibi deler.', '#f43f5e', 4, 2, 'ray_3hit', 'eclipse_rift_wave', 3],
    a3: ['w21_ich_3', 'Bankai Sıçraması', '天鎖', 'Işınlanıp 2 rakibi keser.', '#e2e8f0', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'infinity_lock'],
    a4: ['w21_ich_4', 'Blut Vene Kubbesi', '静血', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#0284c7', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
  },
  {
    id: 'naruto_six_paths_860', name: 'Naruto (Six Paths 860+)', title: 'Altı Yol Bilgesi · Kurama & Güneş', series: 'Naruto / Anime Tanrıları',
    themeColor: '#f59e0b', glowColor: '#fef08a', quote: 'Asla sözümden dönmem, bu benim ninja yolum!', move: 'pantheon_crown_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_nar_1', 'Bijuudama Rasenshuriken', '尾獣螺旋', 'Yıldız patlamasıyla 4 rakibi siler.', '#f97316', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_nar_2', 'Güneş Mührü Kubbesi', '陽印域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fde047', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a3: ['w21_nar_3', 'Kage Bunshin Çağrısı', '影分身', '2 yardımcı savaşçı çağırır.', '#facc15', 3, 3, 'instant_summon', 'apex_dome_pulse', 0, undefined, 'hk_knight'],
    a4: ['w21_nar_4', 'Sarı Işınlama', '光瞬', 'Işınlanıp 2 rakibi biçer.', '#fb923c', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'dome_stasis'],
  },
  {
    id: 'sasuke_rinnegan_860', name: 'Sasuke (Rinnegan 860+)', title: 'Gölge Hokage · Amenotejikara', series: 'Naruto / Anime Tanrıları',
    themeColor: '#4338ca', glowColor: '#c084fc', quote: 'Karanlığın içindeki tüm yükü ben taşıyacağım.', move: 'apex_phantom_move', fenProxy: 'b', range: 8, survival: true,
    a1: ['w21_sas_1', 'Amenotejikara Değişimi', '天手力', 'Bir rakiple yer değiştirip çevresini kilitler.', '#c084fc', 3, 2, 'swap_strike', 'transcend_warp_arc', 1, 'infinity_lock'],
    a2: ['w21_sas_2', 'İndra’nın Oku', '因陀羅', '3 rakibe zincirleme yıldırım çarpar.', '#818cf8', 4, 2, 'chain_lightning', 'infinity_nova_burst', 3],
    a3: ['w21_sas_3', 'Chibaku Tensei Yarığı', '地爆天', '5×5 yarıkla 4 rakibi hapseder.', '#6366f1', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a4: ['w21_sas_4', 'Susanoo Kubbesi', '須佐盾', 'Dostlara +2 CE ve +1 kalkan verir.', '#a855f7', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
  },
  {
    id: 'luffy_joyboy_860', name: 'Luffy (Joy Boy 860+)', title: 'Kurtuluş Davulu · Gear 5', series: 'One Piece / Anime Tanrıları',
    themeColor: '#f8fafc', glowColor: '#f472b6', quote: 'Dilediğim kadar özgürce dövüşeceğim!', move: 'pantheon_crown_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_luf_1', 'Bajrang Gun Kıyameti', '猿神銃', '5×5 yarıkla 4 rakibi ezer.', '#f472b6', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a2: ['w21_luf_2', 'Yıldırım Tutma', '雷掴', '3 rakibe zincirleme yıldırım savurur.', '#fde047', 4, 2, 'chain_lightning', 'infinity_nova_burst', 3],
    a3: ['w21_luf_3', 'Özgürlük Kubbesi', '解放域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#e2e8f0', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a4: ['w21_luf_4', 'Şafak Sıçrayışı', '暁跳', 'Işınlanıp 2 rakibi siler.', '#fb7185', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'dome_stasis'],
  },
  {
    id: 'zoro_king_hell_860', name: 'Zoro (Cehennem Kralı 860+)', title: 'Enma & Üç Kılıç Stili · Haki', series: 'One Piece / Anime Tanrıları',
    themeColor: '#15803d', glowColor: '#a3e635', quote: 'Bu dünyada kesemeyeceğim hiçbir şey yok!', move: 'infinity_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w21_zor_1', 'Cehennem Kralı Ejderhası', '閻王龍', 'Hat boyunca 3 rakibi biçer.', '#22c55e', 4, 2, 'ray_3hit', 'eclipse_rift_wave', 3],
    a2: ['w21_zor_2', 'Ashura Kıyameti', '阿修羅', 'Yıldız patlamasıyla 4 rakibi keser.', '#84cc16', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a3: ['w21_zor_3', 'Gölge Kesiş Sıçraması', '鬼気', 'Işınlanıp 2 rakibi siler.', '#4ade80', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'infinity_lock'],
    a4: ['w21_zor_4', 'Kılıç Mührü', '斬印', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#a3e635', 2, 2, 'enemy_seal', 'apex_dome_pulse', 1, 'infinity_lock'],
  },
  {
    id: 'jinwoo_shadow_monarch_860', name: 'Sung Jinwoo (860+)', title: 'Gölge Hükümdarı · Igris & Beru', series: 'Solo Leveling / Anime Tanrıları',
    themeColor: '#1e1b4b', glowColor: '#a855f7', quote: 'Kalk... ordum şimdi tüm tahtayı saracak!', move: 'transcendent_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_jin_1', 'Gölge Ordusu Çağrısı', '起きろ', '2 gölge savaşçı çağırır.', '#818cf8', 3, 3, 'instant_summon', 'eclipse_rift_wave', 0, undefined, 'void_shade'],
    a2: ['w21_jin_2', 'Gölge Takası', '影交換', 'Bir taşla yer değiştirip çevresini kilitler.', '#c084fc', 3, 2, 'swap_strike', 'transcend_warp_arc', 1, 'infinity_lock'],
    a3: ['w21_jin_3', 'Hükümdar Yarığı', '影裂', '5×5 yarıkla 4 rakibi yutar.', '#7c3aed', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a4: ['w21_jin_4', 'Ölüm Alanı Kubbesi', '影域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#a855f7', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
  },
  {
    id: 'rimuru_void_god_860', name: 'Rimuru (Hiçlik Tanrısı 860+)', title: 'Azathoth & Ciel · Jura Tempest', series: 'Tensura / Anime Tanrıları',
    themeColor: '#0284c7', glowColor: '#67e8f9', quote: 'Bütün yetenekleri analiz ettim—artık sıra bende.', move: 'transcendent_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_rim_1', 'Azathoth Yutma Yarığı', '虚空神', '5×5 yarıkla 4 rakibi yutar.', '#38bdf8', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a2: ['w21_rim_2', 'Ciel Kubbesi', '智之王', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#67e8f9', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a3: ['w21_rim_3', 'Yıldız Kıyameti', '星滅', 'Yıldız patlamasıyla 4 rakibi siler.', '#22d3ee', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a4: ['w21_rim_4', 'Boyut Atlaması', '空間跳', 'Işınlanıp 2 rakibi siler.', '#0ea5e9', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'dome_stasis'],
  },
  {
    id: 'anos_venuzdonoa_860', name: 'Anos Voldigoad (860+)', title: 'Venuzdonoa · Mantık Yıkan Kral', series: 'Maou Gakuin / Anime Tanrıları',
    themeColor: '#991b1b', glowColor: '#e879f9', quote: 'Öldüğüm için öleceğimi mi sandın?', move: 'transcendent_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_ano_1', 'Venuzdonoa Kıyameti', '理滅剣', 'Yıldız patlamasıyla 4 rakibi siler.', '#ef4444', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_ano_2', 'Kural Kilidi', '絶対理', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#e879f9', 5, 4, 'instant_stasis', 'apex_dome_pulse', 0, 'infinity_lock'],
    a3: ['w21_ano_3', 'Kara Şimşek Zinciri', '黒雷', '3 rakibe zincirleme lanet indirir.', '#dc2626', 4, 2, 'chain_lightning', 'eclipse_rift_wave', 3],
    a4: ['w21_ano_4', 'İblis Kral Kubbesi', '魔王城', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fb7185', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
  },

  // ================= PACK 2: MARVEL & DC 860+ KOZMİK (10) =================
  {
    id: 'presence_celestial_860', name: 'The Presence (860+)', title: 'DC Çoklu Evreninin Mutlak Kaynağı', series: 'DC Comics / Kozmik',
    themeColor: '#fef08a', glowColor: '#38bdf8', quote: 'Işık, gölge ve sonsuzluk tek sözle şekillenir.', move: 'transcendent_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_pre_1', 'Yaratılış Kıyameti', '創世滅', 'Yıldız patlamasıyla 4 rakibi siler.', '#fef08a', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_pre_2', 'Sonsuz Lütuf Kubbesi', '恩寵域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#e0f2fe', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a3: ['w21_pre_3', 'Kozmik Duraksama', '永遠止', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#facc15', 5, 4, 'instant_stasis', 'apex_dome_pulse', 0, 'dome_stasis'],
    a4: ['w21_pre_4', 'Gök Işınlaması', '天昇', 'Işınlanıp 2 rakibi siler.', '#38bdf8', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'dome_stasis'],
  },
  {
    id: 'lucifer_lightbringer_860', name: 'Lucifer Morningstar (860+)', title: 'Işık Getiren · İradenin Efendisi', series: 'DC Comics / Kozmik',
    themeColor: '#f8fafc', glowColor: '#f59e0b', quote: 'Kendi evrenimi çizerken kimseye hesap vermem.', move: 'transcendent_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_luc_1', 'Sabah Yıldızı Kıyameti', '明星滅', 'Yıldız patlamasıyla 4 rakibi yakar.', '#fbbf24', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_luc_2', 'İrade Yarığı', '意志裂', '5×5 yarıkla 4 rakibi yutar.', '#f97316', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a3: ['w21_luc_3', 'Kanat Sıçrayışı', '光翼跳', 'Işınlanıp 2 rakibi siler.', '#fef08a', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'dome_stasis'],
    a4: ['w21_luc_4', 'Sessiz Kubbe', '静域', 'Dostlara +2 CE ve +1 kalkan verir.', '#e2e8f0', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
  },
  {
    id: 'michael_demiurgos_860', name: 'Michael Demiurgos (860+)', title: 'Yaratılış Gücünün Başmeleği', series: 'DC Comics / Kozmik',
    themeColor: '#ca8a04', glowColor: '#fef9c3', quote: 'Demiurgos ateşi evrenleri yeniden doğurur.', move: 'pantheon_crown_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_mic_1', 'Demiurgos Patlaması', '創炎星', 'Yıldız patlamasıyla 4 rakibi arındırıp siler.', '#fde047', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_mic_2', 'Başmelek Kubbesi', '大天使', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fef9c3', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a3: ['w21_mic_3', 'Altın Mızrak Hattı', '聖槍線', 'Hat boyunca 3 rakibi deler.', '#f59e0b', 4, 2, 'ray_3hit', 'infinity_nova_burst', 3],
    a4: ['w21_mic_4', 'Göksel Mühür', '聖印', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#eab308', 2, 2, 'enemy_seal', 'apex_dome_pulse', 1, 'dome_stasis'],
  },
  {
    id: 'manhattan_watchmen_860', name: 'Dr. Manhattan (860+)', title: 'Kuantum Tanrısı · Tüm Zamanlar', series: 'DC Comics / Kozmik',
    themeColor: '#0284c7', glowColor: '#7dd3fc', quote: 'Geçmiş, şimdi ve gelecek aynı anda önümde duruyor.', move: 'apex_phantom_move', fenProxy: 'b', range: 8, survival: true,
    a1: ['w21_man_1', 'Atomik Dağılma', '原子消', '5×5 yarıkla 4 rakibi ayrıştırır.', '#38bdf8', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a2: ['w21_man_2', 'Mavi Duraksama', '青時止', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#7dd3fc', 5, 4, 'instant_stasis', 'apex_dome_pulse', 0, 'dome_stasis'],
    a3: ['w21_man_3', 'Kuantum Değişim', '量子転', 'Bir rakiple yer değiştirip dondurur.', '#0ea5e9', 3, 2, 'swap_strike', 'transcend_warp_arc', 1, 'infinity_lock'],
    a4: ['w21_man_4', 'Mars Kubbesi', '火星域', 'Dostlara +2 CE ve +1 kalkan verir.', '#bae6fd', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
  },
  {
    id: 'cas_thought_robot_860', name: 'Cosmic Armor Superman (860+)', title: 'Thought Robot · Hikaye Koruyucusu', series: 'DC Comics / Kozmik',
    themeColor: '#1d4ed8', glowColor: '#ef4444', quote: 'Gerçeklik ne kadar büyürse ben de o kadar büyürüm.', move: 'infinity_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w21_cas_1', 'Isı Görüşü Kıyameti', '熱視滅', 'Yıldız patlamasıyla 4 rakibi siler.', '#ef4444', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_cas_2', 'Anlatı Kubbesi', '護宙域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#60a5fa', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a3: ['w21_cas_3', 'Uyarlanma Sıçraması', '適応跳', 'Işınlanıp 2 rakibi ezer.', '#3b82f6', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'dome_stasis'],
    a4: ['w21_cas_4', 'Boyut Işını', '超光線', 'Hat boyunca 3 rakibi deler.', '#f87171', 4, 2, 'ray_3hit', 'infinity_nova_burst', 3],
  },
  {
    id: 'mandrakk_dax_nov_860', name: 'Mandrakk (860+)', title: 'Karanlık Monitör · Hikaye Avcısı', series: 'DC Comics / Kozmik',
    themeColor: '#450a0a', glowColor: '#ef4444', quote: 'Son sayfa kapandığında yalnızca ben kalacağım.', move: 'apex_phantom_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_mdk_1', 'Karanlık Akış Yarığı', '闇流裂', '5×5 yarıkla 4 rakibi yutar.', '#dc2626', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a2: ['w21_mdk_2', 'Kanlı Kıyamet', '血終星', 'Yıldız patlamasıyla 4 rakibi siler.', '#ef4444', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a3: ['w21_mdk_3', 'Gölge Mührü', '暗印', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#b91c1c', 2, 2, 'enemy_seal', 'eclipse_rift_wave', 1, 'infinity_lock'],
    a4: ['w21_mdk_4', 'Gece Sıçraması', '夜跳', 'Işınlanıp 2 rakibi biçer.', '#f87171', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'infinity_lock'],
  },
  {
    id: 'darkest_knight_860', name: 'The Darkest Knight (860+)', title: 'Kozmik Karanlığın Şövalyesi', series: 'DC Comics / Kozmik',
    themeColor: '#09090b', glowColor: '#c084fc', quote: 'Tüm krizlerin enerjisi artık benim zırhımda!', move: 'apex_phantom_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_tdk_1', 'Kriz Yıldız Kıyameti', '危機星', 'Yıldız patlamasıyla 4 rakibi siler.', '#c084fc', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_tdk_2', 'Karanlık Zincir', '闇雷', '3 rakibe zincirleme enerji indirir.', '#a855f7', 4, 2, 'chain_lightning', 'eclipse_rift_wave', 3],
    a3: ['w21_tdk_3', 'Kabus Kubbesi', '悪夢域', 'Dostlara +2 CE ve +1 kalkan verir.', '#7c3aed', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a4: ['w21_tdk_4', 'Gölge Değişimi', '影転', 'Bir rakiple yer değiştirip dondurur.', '#e879f9', 3, 2, 'swap_strike', 'transcend_warp_arc', 1, 'infinity_lock'],
  },
  {
    id: 'perpetua_multiverse_860', name: 'Perpetua (860+)', title: 'Çoklu Evrenin Kadim Mimarı', series: 'DC Comics / Kozmik',
    themeColor: '#1e1b4b', glowColor: '#f43f5e', quote: 'Yedi gizli güçle yeni bir düzen kuruyorum.', move: 'pantheon_crown_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_per_1', 'Kriz Enerji Yarığı', '七力裂', '5×5 yarıkla 4 rakibi siler.', '#f43f5e', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a2: ['w21_per_2', 'Mimar Kubbesi', '造宙域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#38bdf8', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a3: ['w21_per_3', 'Gezegen Yıldızı', '星崩', 'Yıldız patlamasıyla 3 rakibi siler.', '#818cf8', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 3, 'infinity_lock'],
    a4: ['w21_per_4', 'Kozmik Muhafız', '宙兵', '2 gölge savaşçı çağırır.', '#fb7185', 3, 3, 'instant_summon', 'apex_dome_pulse', 0, undefined, 'void_shade'],
  },
  {
    id: 'galactus_lifebringer_860', name: 'Galactus (Lifebringer 860+)', title: 'Evrenlerin Altın Yaşam Taşıyıcısı', series: 'Marvel Comics / Kozmik',
    themeColor: '#ca8a04', glowColor: '#38bdf8', quote: 'Artık tüketmiyor, yeni dünyalara hayat veriyorum.', move: 'infinity_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w21_gal_1', 'Altın Yaşam Kubbesi', '生界域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fde047', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a2: ['w21_gal_2', 'Kozmik Güç Kıyameti', '星力滅', 'Yıldız patlamasıyla 4 rakibi siler.', '#38bdf8', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a3: ['w21_gal_3', 'Galaksi Yarığı', '銀裂', '5×5 yarıkla 3 rakibi yutar.', '#eab308', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 3, 'infinity_lock'],
    a4: ['w21_gal_4', 'Elçi Sıçraması', '使者跳', 'Işınlanıp 2 rakibi biçer.', '#7dd3fc', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'dome_stasis'],
  },
  {
    id: 'knull_void_god_860', name: 'Knull (Simbiyot Tanrısı 860+)', title: 'All-Black · Uçurumun Kralı', series: 'Marvel Comics / Kozmik',
    themeColor: '#18181b', glowColor: '#ef4444', quote: 'Işık doğmadan önce karanlık zaten buradaydı.', move: 'apex_phantom_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_knu_1', 'All-Black Kesişi', '漆黒斬', 'Hat boyunca 3 rakibi biçer.', '#ef4444', 4, 2, 'ray_3hit', 'eclipse_rift_wave', 3],
    a2: ['w21_knu_2', 'Simbiyot Dalgası', '闇軍波', '5×5 yarıkla 4 rakibi yutar.', '#dc2626', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a3: ['w21_knu_3', 'Uçurum Ordusu', '黒兵', '2 gölge savaşçı çağırır.', '#991b1b', 3, 3, 'instant_summon', 'eclipse_rift_wave', 0, undefined, 'void_shade'],
    a4: ['w21_knu_4', 'Karanlık Kıyamet', '黒滅星', 'Yıldız patlamasıyla 3 rakibi siler.', '#f43f5e', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 3, 'infinity_lock'],
  },

  // ================= PACK 3: OYUN TİTANLARI 860+ (10) =================
  {
    id: 'kratos_hope_860', name: 'Kratos (Umut Tanrısı 860+)', title: 'Sparta Hayaleti · Leviathan & Chaos', series: 'God of War / Oyunlar',
    themeColor: '#991b1b', glowColor: '#38bdf8', quote: 'Kaderin bizi değil, biz kaderi yönetiriz!', move: 'infinity_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w21_kra_1', 'Sparta Öfkesi Kıyameti', '戦神怒', 'Yıldız patlamasıyla 4 rakibi ezer.', '#ef4444', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_kra_2', 'Leviathan Buz Hattı', '氷斧線', 'Hat boyunca 3 rakibi deler.', '#38bdf8', 4, 2, 'ray_3hit', 'apex_dome_pulse', 3],
    a3: ['w21_kra_3', 'Umut Kubbesi', '希望域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fde047', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a4: ['w21_kra_4', 'Kaos Sıçraması', '混沌跳', 'Işınlanıp 2 rakibi biçer.', '#f97316', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'infinity_lock'],
  },
  {
    id: 'doom_slayer_860', name: 'Doom Slayer (860+)', title: 'Cehennemin Kâbusu · BFG & Crucible', series: 'DOOM / Oyunlar',
    themeColor: '#166534', glowColor: '#ef4444', quote: 'Sadece parçala ve bitir—durma!', move: 'infinity_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w21_dsl_1', 'BFG-10000 Kıyameti', '破滅砲', 'Yıldız patlamasıyla 4 rakibi buharlaştırır.', '#4ade80', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_dsl_2', 'Crucible Kesişi', '血剣', 'Hat boyunca 3 rakibi keser.', '#ef4444', 4, 2, 'ray_3hit', 'infinity_nova_burst', 3],
    a3: ['w21_dsl_3', 'Praetor Kubbesi', '装甲域', 'Dostlara +2 CE ve +1 kalkan verir.', '#22c55e', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a4: ['w21_dsl_4', 'Glory Sıçraması', '処刑跳', 'Işınlanıp 2 rakibi siler.', '#f97316', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'infinity_lock'],
  },
  {
    id: 'dante_sdt_860', name: 'Dante (SDT 860+)', title: 'Devil May Cry · Ebony & Ivory', series: 'Devil May Cry / Oyunlar',
    themeColor: '#be123c', glowColor: '#fb7185', quote: 'Şeytanlar bile bu şovu izlerken ağlar!', move: 'apex_phantom_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_dan_1', 'Judgment Kıyameti', '審判炎', 'Yıldız patlamasıyla 4 rakibi yakar.', '#f43f5e', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_dan_2', 'Royal Guard Kubbesi', '王盾', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fb7185', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a3: ['w21_dan_3', 'Trickster Sıçrayışı', '瞬魔跳', 'Işınlanıp 2 rakibi biçer.', '#e11d48', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'dome_stasis'],
    a4: ['w21_dan_4', 'Zincir Atış', '連撃雷', '3 rakibe zincirleme saldırı yapar.', '#fda4af', 4, 2, 'chain_lightning', 'infinity_nova_burst', 3],
  },
  {
    id: 'vergil_alpha_omega_860', name: 'Vergil (Alpha & Omega 860+)', title: 'Fırtınanın Kendisi · Yamato', series: 'Devil May Cry / Oyunlar',
    themeColor: '#1e3a8a', glowColor: '#38bdf8', quote: 'Ben yaklaşan fırtınayım!', move: 'apex_phantom_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_ver_1', 'Judgment Cut End', '次元斬', '5×5 yarıkla 4 rakibi anında biçer.', '#38bdf8', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a2: ['w21_ver_2', 'Yamato Işınlaması', '閻魔跳', 'Işınlanıp 2 rakibi keser.', '#60a5fa', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'infinity_lock'],
    a3: ['w21_ver_3', 'Doppelganger Çağrısı', '分身', '2 gölge savaşçı çağırır.', '#818cf8', 3, 3, 'instant_summon', 'transcend_warp_arc', 0, undefined, 'void_shade'],
    a4: ['w21_ver_4', 'Motivasyon Mührü', '断印', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#93c5fd', 2, 2, 'enemy_seal', 'apex_dome_pulse', 1, 'infinity_lock'],
  },
  {
    id: 'sephiroth_safer_860', name: 'Sephiroth (Safer 860+)', title: 'Tek Kanatlı Melek · Supernova', series: 'Final Fantasy / Oyunlar',
    themeColor: '#09090b', glowColor: '#c084fc', quote: 'Sana bir anı olarak kalmayacağımı göstereceğim.', move: 'pantheon_crown_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_sep_1', 'Safer Supernova', '超新星', 'Yıldız patlamasıyla 4 rakibi siler.', '#c084fc', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_sep_2', 'Octaslash Hattı', '八連斬', 'Hat boyunca 3 rakibi biçer.', '#e2e8f0', 4, 2, 'ray_3hit', 'eclipse_rift_wave', 3],
    a3: ['w21_sep_3', 'Kara Kanat Kubbesi', '片翼域', 'Dostlara +2 CE ve +1 kalkan verir.', '#94a3b8', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a4: ['w21_sep_4', 'Gölge Yükselişi', '影昇', 'Işınlanıp 2 rakibi keser.', '#a855f7', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'infinity_lock'],
  },
  {
    id: 'alduin_world_eater_860', name: 'Alduin (Dünya Yiyen 860+)', title: 'İlk Ejderha · Kıyamet Kanatları', series: 'Skyrim / Oyunlar',
    themeColor: '#1f2937', glowColor: '#f97316', quote: 'Zaman geldi, bu dünyanın sonunu yutmaya geldim.', move: 'infinity_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w21_ald_1', 'Meteor Fırtınası', '流星滅', '5×5 yarıkla 4 rakibi ezer.', '#f97316', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a2: ['w21_ald_2', 'Ejderha Ateşi Kıyameti', '龍焔星', 'Yıldız patlamasıyla 3 rakibi yakar.', '#ef4444', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 3, 'infinity_lock'],
    a3: ['w21_ald_3', 'Sovngarde Sisi', '霧止', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#94a3b8', 5, 4, 'instant_stasis', 'eclipse_rift_wave', 0, 'infinity_lock'],
    a4: ['w21_ald_4', 'Kanat Sıçraması', '翼跳', 'Işınlanıp 2 rakibi ezer.', '#fb923c', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'infinity_lock'],
  },
  {
    id: 'nameless_king_860', name: 'Nameless King (860+)', title: 'Fırtına Hükümdarı · Ejderha Binicisi', series: 'Dark Souls / Soulsborne',
    themeColor: '#374151', glowColor: '#facc15', quote: 'Fırtınanın efendisi yıldırımını asla esirgemez.', move: 'infinity_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w21_nam_1', 'Fırtına Yıldırımı', '嵐雷', '3 rakibe zincirleme yıldırım çarpar.', '#facc15', 4, 2, 'chain_lightning', 'infinity_nova_burst', 3],
    a2: ['w21_nam_2', 'Güneş Mızrağı Hattı', '雷槍線', 'Hat boyunca 3 rakibi deler.', '#fde047', 4, 2, 'ray_3hit', 'infinity_nova_burst', 3],
    a3: ['w21_nam_3', 'Bulut Kubbesi', '雲域', 'Dostlara +2 CE ve +1 kalkan verir.', '#94a3b8', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a4: ['w21_nam_4', 'Yıldırım Sıçraması', '雷跳', 'Işınlanıp 2 rakibi biçer.', '#eab308', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'infinity_lock'],
  },
  {
    id: 'artorias_prime_860', name: 'Artorias (Prime 860+)', title: 'Uçurum Gezgini · Kurt Kılıcı', series: 'Dark Souls / Soulsborne',
    themeColor: '#1e3a8a', glowColor: '#c084fc', quote: 'Karanlığa karşı kalkanımı ve kılıcımı siper ederim.', move: 'apex_phantom_move', fenProxy: 'n', range: 8, survival: true,
    a1: ['w21_art_1', 'Aslan Taklası Sıçrayışı', '深淵跳', 'Işınlanıp 2 rakibi biçer.', '#60a5fa', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'infinity_lock'],
    a2: ['w21_art_2', 'Uçurum Dalgası', '深淵波', '5×5 yarıkla 3 rakibi yutar.', '#818cf8', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 3, 'infinity_lock'],
    a3: ['w21_art_3', 'Büyük Kalkan Kubbesi', '聖盾域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#38bdf8', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a4: ['w21_art_4', 'Kurt Mührü', '狼印', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#c084fc', 2, 2, 'enemy_seal', 'apex_dome_pulse', 1, 'infinity_lock'],
  },
  {
    id: 'isshin_sword_saint_860', name: 'Isshin (Kılıç Azizi 860+)', title: 'Ashina’nın Zirvesi · Tek Hamle', series: 'Sekiro / Soulsborne',
    themeColor: '#78350f', glowColor: '#fde047', quote: 'Tereddüt etmek yenilgidir!', move: 'infinity_lance_move', fenProxy: 'n', range: 8, survival: true,
    a1: ['w21_iss_1', 'Tek Zihin Kıyameti', '一心滅', 'Yıldız patlamasıyla 4 rakibi biçer.', '#fde047', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_iss_2', 'Yıldırım Tersine Çevirme', '雷返', '3 rakibe zincirleme yıldırım savurur.', '#38bdf8', 4, 2, 'chain_lightning', 'infinity_nova_burst', 3],
    a3: ['w21_iss_3', 'Ashina Mızrak Hattı', '槍閃', 'Hat boyunca 3 rakibi deler.', '#f59e0b', 4, 2, 'ray_3hit', 'eclipse_rift_wave', 3],
    a4: ['w21_iss_4', 'Ejderha Flaş Sıçraması', '龍閃', 'Işınlanıp 2 rakibi siler.', '#fbbf24', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'infinity_lock'],
  },
  {
    id: 'radahn_starscourge_860', name: 'Radahn (Yıldız Kıran 860+)', title: 'Yerçekimi Generali · Meteor İnişi', series: 'Elden Ring / Soulsborne',
    themeColor: '#7f1d1d', glowColor: '#c084fc', quote: 'Yıldızların bile hareketini benim iradem durdurur!', move: 'pantheon_crown_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_rdn_1', 'Yıldız Çöküşü Kıyameti', '星砕滅', 'Yıldız patlamasıyla 4 rakibi ezer.', '#c084fc', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_rdn_2', 'Yerçekimi Yarığı', '重力裂', '5×5 yarıkla 4 rakibi çeker.', '#a855f7', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a3: ['w21_rdn_3', 'General Sıçraması', '隕石跳', 'Işınlanıp 2 rakibi siler.', '#f97316', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'infinity_lock'],
    a4: ['w21_rdn_4', 'Kızıl Yele Kubbesi', '獅域', 'Dostlara +2 CE ve +1 kalkan verir.', '#fbbf24', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
  },

  // ================= PACK 4: SCP, BACKROOMS & ANALOG (10) =================
  {
    id: 'scp_3812_transcend_860', name: 'SCP-3812 (Aşkınlık 860+)', title: 'Her Hikaye Katmanının Üstünde', series: 'SCP Vakfı / Korku',
    themeColor: '#312e81', glowColor: '#e879f9', quote: 'Her nefesimde bir üst gerçekliğe yükseliyorum.', move: 'transcendent_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_381_1', 'Katman Aşkınlığı', '超物語', 'Yıldız patlamasıyla 4 rakibi siler.', '#e879f9', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_381_2', 'Gerçeklik Yarığı', '現裂波', '5×5 yarıkla 4 rakibi yutar.', '#c084fc', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a3: ['w21_381_3', 'Yükselen Sıçrayış', '昇跳', 'Işınlanıp 2 rakibi siler.', '#818cf8', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'dome_stasis'],
    a4: ['w21_381_4', 'Üst-Anlatı Kilidi', '上層止', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#a855f7', 5, 4, 'instant_stasis', 'apex_dome_pulse', 0, 'infinity_lock'],
  },
  {
    id: 'scp_682_leviathan_860', name: 'SCP-682 (Leviathan 860+)', title: 'Yokedilemez Kadim Sürüngen', series: 'SCP Vakfı / Korku',
    themeColor: '#14532d', glowColor: '#84cc16', quote: 'İğrenç varlıklar... bana karşı hiçbir silah işe yaramaz!', move: 'infinity_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w21_682_1', 'Uyarlanma Yarığı', '不滅裂', '5×5 yarıkla 4 rakibi ezer.', '#84cc16', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a2: ['w21_682_2', 'Asit Kıyameti', '酸滅星', 'Yıldız patlamasıyla 3 rakibi siler.', '#22c55e', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 3, 'infinity_lock'],
    a3: ['w21_682_3', 'Yenilenme Kubbesi', '再生域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#4ade80', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a4: ['w21_682_4', 'Yırtıcı Mührü', '獣印', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#a3e635', 2, 2, 'enemy_seal', 'eclipse_rift_wave', 1, 'infinity_lock'],
  },
  {
    id: 'scarlet_king_860', name: 'Scarlet King (860+)', title: 'Yedi Mühürlü Kızıl Hükümdar', series: 'SCP Vakfı / Korku',
    themeColor: '#7f1d1d', glowColor: '#ef4444', quote: 'Kızıl taht bütün diyarların küllerinden yükselecek.', move: 'transcendent_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_sk_1', 'Yedi Zincir Kıyameti', '七鎖滅', 'Yıldız patlamasıyla 4 rakibi siler.', '#ef4444', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_sk_2', 'Kızıl Yarık', '紅裂', '5×5 yarıkla 4 rakibi yutar.', '#dc2626', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a3: ['w21_sk_3', 'Kızıl Lejyon', '紅軍', '2 gölge savaşçı çağırır.', '#f87171', 3, 3, 'instant_summon', 'eclipse_rift_wave', 0, undefined, 'void_shade'],
    a4: ['w21_sk_4', 'Kraliyet Kilidi', '王印止', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#b91c1c', 5, 4, 'instant_stasis', 'eclipse_rift_wave', 0, 'infinity_lock'],
  },
  {
    id: 'scp_001_gate_860', name: 'SCP-001 (Gate Guardian 860+)', title: 'Alev Kılıçlı Cennet Muhafızı', series: 'SCP Vakfı / Korku',
    themeColor: '#ea580c', glowColor: '#fef08a', quote: 'UNUT. GERİ DÖN. BURAYA YAKLAŞMA.', move: 'pantheon_crown_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_gat_1', 'Alev Kılıcı Hattı', '焔剣線', 'Hat boyunca 3 rakibi deler.', '#fb923c', 4, 2, 'ray_3hit', 'infinity_nova_burst', 3],
    a2: ['w21_gat_2', 'Kapı Kıyameti', '門滅星', 'Yıldız patlamasıyla 4 rakibi yakar.', '#fde047', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a3: ['w21_gat_3', 'Kutsal Kapı Kubbesi', '聖門域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fef9c3', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a4: ['w21_gat_4', 'Emir Mührü', '禁印', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#f97316', 2, 2, 'enemy_seal', 'apex_dome_pulse', 1, 'dome_stasis'],
  },
  {
    id: 'scp_001_when_day_860', name: 'SCP-001 (Gün Kırıldığında)', title: 'Eritici Kızıl Güneş Felaketi', series: 'SCP Vakfı / Korku',
    themeColor: '#991b1b', glowColor: '#fbbf24', quote: 'Güneşe çık... ışığın sıcaklığını hisset.', move: 'pantheon_crown_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_wdb_1', 'Kızıl Şafak Kıyameti', '赤陽滅', 'Yıldız patlamasıyla 4 rakibi eritir.', '#fbbf24', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_wdb_2', 'Güneş Yarığı', '陽裂波', '5×5 yarıkla 3 rakibi yutar.', '#ef4444', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 3, 'infinity_lock'],
    a3: ['w21_wdb_3', 'Işık Duraksaması', '溶止', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#f97316', 5, 4, 'instant_stasis', 'infinity_nova_burst', 0, 'infinity_lock'],
    a4: ['w21_wdb_4', 'Eriyen Sürü', '溶兵', '2 gölge savaşçı çağırır.', '#dc2626', 3, 3, 'instant_summon', 'eclipse_rift_wave', 0, undefined, 'void_shade'],
  },
  {
    id: 'yog_sothoth_gate_860', name: 'Yog-Sothoth (Kapı & Anahtar)', title: 'Her Şeyi Bilen Küreler', series: 'Lovecraft / Kozmik',
    themeColor: '#1e1b4b', glowColor: '#22d3ee', quote: 'Kapı, anahtar ve bekçi aynı anda benim.', move: 'transcendent_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_yog_1', 'Küreler Kıyameti', '全球滅', 'Yıldız patlamasıyla 4 rakibi siler.', '#22d3ee', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_yog_2', 'Zaman-Uzay Yarığı', '時空裂', '5×5 yarıkla 4 rakibi yutar.', '#818cf8', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a3: ['w21_yog_3', 'Anahtar Değişimi', '鍵転', 'Bir rakiple yer değiştirip dondurur.', '#38bdf8', 3, 2, 'swap_strike', 'transcend_warp_arc', 1, 'infinity_lock'],
    a4: ['w21_yog_4', 'Sonsuz Küre Kubbesi', '球聖域', 'Dostlara +2 CE ve +1 kalkan verir.', '#67e8f9', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
  },
  {
    id: 'azathoth_dreamer_860', name: 'Azathoth (Kaos Merkezi 860+)', title: 'Kör Tanrı · Evrenin Rüyası', series: 'Lovecraft / Kozmik',
    themeColor: '#09090b', glowColor: '#a855f7', quote: 'Uyanırsam bütün yıldızlar rüya gibi silinir.', move: 'transcendent_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_aza_1', 'Rüya Sonu Kıyameti', '夢終滅', 'Yıldız patlamasıyla 4 rakibi siler.', '#a855f7', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_aza_2', 'Merkez Yarığı', '核裂波', '5×5 yarıkla 4 rakibi yutar.', '#e879f9', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a3: ['w21_aza_3', 'Kör Sessizlik', '無音止', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#c084fc', 5, 4, 'instant_stasis', 'eclipse_rift_wave', 0, 'infinity_lock'],
    a4: ['w21_aza_4', 'Flütçü Çağrısı', '魔奏', '2 gölge savaşçı çağırır.', '#7c3aed', 3, 3, 'instant_summon', 'eclipse_rift_wave', 0, undefined, 'void_shade'],
  },
  {
    id: 'backrooms_king_860', name: 'Level 0 Hükümdarı (860+)', title: 'Sonsuz Sarı Koridorların Gölgesi', series: 'Analog Korku / Backrooms',
    themeColor: '#ca8a04', glowColor: '#fde047', quote: 'Burası milyonlarca kilometrelik boş bir labirent.', move: 'apex_phantom_move', fenProxy: 'b', range: 8, survival: true,
    a1: ['w21_bkr_1', 'Noclip Değişimi', '転廊', 'Bir rakiple yer değiştirip dondurur.', '#fde047', 3, 2, 'swap_strike', 'transcend_warp_arc', 1, 'infinity_lock'],
    a2: ['w21_bkr_2', 'Koridor Yarığı', '迷裂波', '5×5 yarıkla 3 rakibi kaybeder.', '#eab308', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 3, 'infinity_lock'],
    a3: ['w21_bkr_3', 'Sonsuz Sıçrama', '無端跳', 'Işınlanıp 2 rakibi siler.', '#facc15', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'dome_stasis'],
    a4: ['w21_bkr_4', 'Floresan Kubbesi', '黄域', 'Dostlara +2 CE ve +1 kalkan verir.', '#fef08a', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
  },
  {
    id: 'entity_096_860', name: 'SCP-096 (Utangaç Dev 860+)', title: 'Yüzünü Görenlerden Kaçış Yok', series: 'SCP Vakfı / Korku',
    themeColor: '#e2e8f0', glowColor: '#f43f5e', quote: 'Tek bir piksel bile yeterliydi... şimdi geliyor.', move: 'infinity_lance_move', fenProxy: 'n', range: 8, survival: true,
    a1: ['w21_096_1', 'Durdurulamaz Hücum', '狂追', 'Işınlanıp 2 rakibi biçer.', '#f43f5e', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'infinity_lock'],
    a2: ['w21_096_2', 'Çığlık Hattı', '絶叫線', 'Hat boyunca 3 rakibi deler.', '#ef4444', 4, 2, 'ray_3hit', 'eclipse_rift_wave', 3],
    a3: ['w21_096_3', 'Korku Mührü', '恐印', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#cbd5e1', 2, 2, 'enemy_seal', 'eclipse_rift_wave', 1, 'infinity_lock'],
    a4: ['w21_096_4', 'Öfke Yarığı', '狂裂', '5×5 yarıkla 3 rakibi ezer.', '#fb7185', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 3, 'infinity_lock'],
  },
  {
    id: 'alt_gabriel_860', name: 'Alternatif Gabriel (860+)', title: 'Mandela Kataloğu · Sahte Çoban', series: 'Analog Korku / Mandela',
    themeColor: '#0f172a', glowColor: '#fef08a', quote: 'Korkma... ben senin gerçek çobanınım.', move: 'apex_phantom_move', fenProxy: 'b', range: 8, survival: true,
    a1: ['w21_gab_1', 'Sahte Işık Kıyameti', '偽光滅', 'Yıldız patlamasıyla 3 rakibi siler.', '#fef08a', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 3, 'infinity_lock'],
    a2: ['w21_gab_2', 'Zihin Değişimi', '偽転', 'Bir rakiple yer değiştirip dondurur.', '#94a3b8', 3, 2, 'swap_strike', 'transcend_warp_arc', 1, 'infinity_lock'],
    a3: ['w21_gab_3', 'Sessiz Şok', '偽止', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#e2e8f0', 5, 4, 'instant_stasis', 'apex_dome_pulse', 0, 'dome_stasis'],
    a4: ['w21_gab_4', 'Gölge Sürüsü', '偽兵', '2 gölge savaşçı çağırır.', '#64748b', 3, 3, 'instant_summon', 'eclipse_rift_wave', 0, undefined, 'void_shade'],
  },

  // ================= PACK 5: YÜKSELMİŞ DÜNYA MİTOLOJİSİ (10) =================
  {
    id: 'zeus_thunder_860', name: 'Zeus (Olimpos Kralı 860+)', title: 'Göklerin ve Yıldırımın Hükümdarı', series: 'Yunan Mitolojisi',
    themeColor: '#1d4ed8', glowColor: '#fde047', quote: 'Olimpos’un yıldırımı en yüksek zirveleri bile kırar!', move: 'pantheon_crown_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_zeu_1', 'Yıldırım Kıyameti', '雷帝滅', 'Yıldız patlamasıyla 4 rakibi çarpar.', '#fde047', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_zeu_2', 'Zincirleme Şimşek', '天雷', '3 rakibe zincirleme yıldırım indirir.', '#38bdf8', 4, 2, 'chain_lightning', 'infinity_nova_burst', 3],
    a3: ['w21_zeu_3', 'Olimpos Kubbesi', '神域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#60a5fa', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a4: ['w21_zeu_4', 'Gök Sıçraması', '雷跳', 'Işınlanıp 2 rakibi siler.', '#facc15', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'dome_stasis'],
  },
  {
    id: 'poseidon_abyss_860', name: 'Poseidon (Okyanus Efendisi 860+)', title: 'Üç Dişli Mızrak & Deprem', series: 'Yunan Mitolojisi',
    themeColor: '#0e7490', glowColor: '#67e8f9', quote: 'Bütün denizler tek işaretimle yükselir!', move: 'infinity_lance_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w21_pos_1', 'Tufan Yarığı', '海嘯裂', '5×5 yarıkla 4 rakibi yutar.', '#22d3ee', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a2: ['w21_pos_2', 'Üç Dişli Hat', '三叉線', 'Hat boyunca 3 rakibi deler.', '#67e8f9', 4, 2, 'ray_3hit', 'apex_dome_pulse', 3],
    a3: ['w21_pos_3', 'Atlantis Kubbesi', '海城域', 'Dostlara +2 CE ve +1 kalkan verir.', '#38bdf8', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a4: ['w21_pos_4', 'Dalga Sıçraması', '波跳', 'Işınlanıp 2 rakibi siler.', '#06b6d4', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'dome_stasis'],
  },
  {
    id: 'hades_helm_860', name: 'Hades (Yeraltı Kralı 860+)', title: 'Karanlık Miğfer & Bident', series: 'Yunan Mitolojisi',
    themeColor: '#1e1b4b', glowColor: '#a855f7', quote: 'Her gölge eninde sonunda benim krallığıma iner.', move: 'apex_phantom_move', fenProxy: 'b', range: 8, survival: true,
    a1: ['w21_had_1', 'Styx Yarığı', '冥河裂', '5×5 yarıkla 4 rakibi yutar.', '#818cf8', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a2: ['w21_had_2', 'Görünmez Miğfer', '隠跳', 'Işınlanıp 2 rakibi biçer.', '#c084fc', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'infinity_lock'],
    a3: ['w21_had_3', 'Ölüler Ordusu', '冥兵', '2 gölge savaşçı çağırır.', '#94a3b8', 3, 3, 'instant_summon', 'eclipse_rift_wave', 0, undefined, 'void_shade'],
    a4: ['w21_had_4', 'Kader Mührü', '冥印', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#a855f7', 2, 2, 'enemy_seal', 'eclipse_rift_wave', 1, 'infinity_lock'],
  },
  {
    id: 'shiva_cosmic_860', name: 'Shiva (Kozmik Dans 860+)', title: 'Üçüncü Göz · Nataraja', series: 'Hindu Mitolojisi',
    themeColor: '#1e3a8a', glowColor: '#f97316', quote: 'Dansım bittiğinde evren yeniden başlar.', move: 'transcendent_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_shi_1', 'Üçüncü Göz Kıyameti', '三眼滅', 'Yıldız patlamasıyla 4 rakibi siler.', '#f97316', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_shi_2', 'Kozmik Dans Yarığı', '舞裂波', '5×5 yarıkla 4 rakibi yutar.', '#38bdf8', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a3: ['w21_shi_3', 'Kailash Kubbesi', '聖山域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#e0f2fe', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a4: ['w21_shi_4', 'Zaman Dansı Kilidi', '時舞止', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#fb923c', 5, 4, 'instant_stasis', 'apex_dome_pulse', 0, 'dome_stasis'],
  },
  {
    id: 'kali_time_860', name: 'Kali (Zamanın Tanrıçası 860+)', title: 'Karanlığı Parçalayan Güç', series: 'Hindu Mitolojisi',
    themeColor: '#450a0a', glowColor: '#ef4444', quote: 'Zaman benim kılıcımda durur ve yeniden akar.', move: 'apex_phantom_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_kal_1', 'Zaman Kılıcı Kıyameti', '時剣滅', 'Yıldız patlamasıyla 4 rakibi biçer.', '#ef4444', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_kal_2', 'Karanlık Dans Yarığı', '黒舞裂', '5×5 yarıkla 3 rakibi yutar.', '#f43f5e', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 3, 'infinity_lock'],
    a3: ['w21_kal_3', 'Kıvılcım Sıçraması', '閃跳', 'Işınlanıp 2 rakibi siler.', '#fb7185', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'infinity_lock'],
    a4: ['w21_kal_4', 'Zaman Mührü', '時印', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#dc2626', 2, 2, 'enemy_seal', 'eclipse_rift_wave', 1, 'infinity_lock'],
  },
  {
    id: 'sun_wukong_buddha_860', name: 'Sun Wukong (Zafer Budası 860+)', title: '72 Dönüşüm · Ruyi Jingu Bang', series: 'Çin Mitolojisi',
    themeColor: '#b45309', glowColor: '#fde047', quote: 'Yetmiş iki dönüşümle bütün gökleri alt ettim!', move: 'transcendent_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_wuk_1', 'Altın Sopa Kıyameti', '金箍滅', 'Yıldız patlamasıyla 4 rakibi ezer.', '#fde047', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_wuk_2', 'Bulut Taklası', '筋斗雲', 'Işınlanıp 2 rakibi siler.', '#f59e0b', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'dome_stasis'],
    a3: ['w21_wuk_3', 'Klon Ordusu', '分身猿', '2 yardımcı savaşçı çağırır.', '#fbbf24', 3, 3, 'instant_summon', 'apex_dome_pulse', 0, undefined, 'hk_knight'],
    a4: ['w21_wuk_4', 'Nirvana Kubbesi', '闘戦域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fef08a', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
  },
  {
    id: 'nezha_lotus_860', name: 'Nezha (Nilüfer Prensi 860+)', title: 'Ateş Tekerlekleri & Altın Mızrak', series: 'Çin Mitolojisi',
    themeColor: '#dc2626', glowColor: '#fb923c', quote: 'Ateş tekerleklerimle bütün hatları yararım!', move: 'infinity_lance_move', fenProxy: 'n', range: 8, survival: true,
    a1: ['w21_nez_1', 'Ateş Mızrağı Hattı', '火尖槍', 'Hat boyunca 3 rakibi deler.', '#f97316', 4, 2, 'ray_3hit', 'infinity_nova_burst', 3],
    a2: ['w21_nez_2', 'Nilüfer Kubbesi', '蓮華域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fb7185', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a3: ['w21_nez_3', 'Rüzgar Ateş Sıçraması', '風火跳', 'Işınlanıp 2 rakibi siler.', '#ef4444', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'infinity_lock'],
    a4: ['w21_nez_4', 'Kızıl Çember Zinciri', '乾坤圏', '3 rakibe zincirleme darbe vurur.', '#fde047', 4, 2, 'chain_lightning', 'infinity_nova_burst', 3],
  },
  {
    id: 'quetzalcoatl_860', name: 'Quetzalcoatl (860+)', title: 'Tüylü Yılan · Şafak Yıldızı', series: 'Aztek Mitolojisi',
    themeColor: '#059669', glowColor: '#fde047', quote: 'Tüylü kanatlarım gökle yeri yeniden birleştirir.', move: 'pantheon_crown_move', fenProxy: 'b', range: 8, survival: true,
    a1: ['w21_que_1', 'Şafak Yıldızı Kıyameti', '暁星滅', 'Yıldız patlamasıyla 4 rakibi siler.', '#34d399', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_que_2', 'Zümrüt Rüzgar Kubbesi', '翠風域', 'Dostlara +2 CE ve +1 kalkan verir.', '#fde047', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a3: ['w21_que_3', 'Güneş Yılanı Hattı', '羽蛇線', 'Hat boyunca 3 rakibi deler.', '#10b981', 4, 2, 'ray_3hit', 'apex_dome_pulse', 3],
    a4: ['w21_que_4', 'Göksel Sıçrayış', '昇蛇跳', 'Işınlanıp 2 rakibi siler.', '#6ee7b7', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'dome_stasis'],
  },
  {
    id: 'kronos_scythe_860', name: 'Kronos (Zaman Tırpanı 860+)', title: 'Titanların Kralı · Mutlak Saat', series: 'Yunan Mitolojisi',
    themeColor: '#4c1d95', glowColor: '#fde047', quote: 'Hiçbir hamle zamanın hükmünden kaçamaz.', move: 'apex_phantom_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_kro_1', 'Zaman Tırpanı Yarığı', '時鎌裂', '5×5 yarıkla 4 rakibi siler.', '#c084fc', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a2: ['w21_kro_2', 'Titan Duraksaması', '時止陣', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#fde047', 5, 4, 'instant_stasis', 'apex_dome_pulse', 0, 'dome_stasis'],
    a3: ['w21_kro_3', 'Zaman Kubbesi', '永遠域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#818cf8', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a4: ['w21_kro_4', 'Saat Mührü', '刻印', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#a855f7', 2, 2, 'enemy_seal', 'apex_dome_pulse', 1, 'dome_stasis'],
  },
  {
    id: 'nyx_night_860', name: 'Nyx (İlksel Gece 860+)', title: 'Yıldızların ve Gecenin Tanrıçası', series: 'Yunan Mitolojisi',
    themeColor: '#020617', glowColor: '#818cf8', quote: 'Zeus bile gecenin derinliğine saygıyla eğilir.', move: 'apex_phantom_move', fenProxy: 'b', range: 8, survival: true,
    a1: ['w21_nyx_1', 'Gece Örtüsü Yarığı', '夜帳裂', '5×5 yarıkla 3 rakibi yutar.', '#818cf8', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 3, 'infinity_lock'],
    a2: ['w21_nyx_2', 'Yıldızlı Kubbe', '星夜域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#c084fc', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a3: ['w21_nyx_3', 'Karanlık Işınlanma', '夜瞬跳', 'Işınlanıp 2 rakibi siler.', '#38bdf8', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'dome_stasis'],
    a4: ['w21_nyx_4', 'Derin Uyku', '永眠止', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#6366f1', 5, 4, 'instant_stasis', 'apex_dome_pulse', 0, 'dome_stasis'],
  },

  // ================= PACK 6: INDIE & 860+ INFINITY PARAGON (10) =================
  {
    id: 'knight_shade_lord_860', name: 'The Knight (Void Heart 860+)', title: 'Hallownest’in Gerçek Boşluk Kalbi', series: 'Hollow Knight',
    themeColor: '#09090b', glowColor: '#e2e8f0', quote: 'Hiçlik tek bir iradede birleşti.', move: 'transcendent_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_kni_1', 'Abyss Shriek Kıyameti', '虚叫滅', 'Yıldız patlamasıyla 4 rakibi siler.', '#e2e8f0', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_kni_2', 'Gölge Yarığı', '影裂波', '5×5 yarıkla 4 rakibi yutar.', '#94a3b8', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a3: ['w21_kni_3', 'Shade Dash', '影瞬', 'Işınlanıp 2 rakibi biçer.', '#f8fafc', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'infinity_lock'],
    a4: ['w21_kni_4', 'Gölge Muhafızlar', '影軍', '2 gölge savaşçı çağırır.', '#64748b', 3, 3, 'instant_summon', 'eclipse_rift_wave', 0, undefined, 'void_shade'],
  },
  {
    id: 'hornet_weaver_860', name: 'Hornet (Dokuyucu 860+)', title: 'Pharloom Prensesi · İpek İğnesi', series: 'Hollow Knight',
    themeColor: '#be123c', glowColor: '#f8fafc', quote: 'İğnem hazır—shaw!', move: 'infinity_lance_move', fenProxy: 'n', range: 8, survival: true,
    a1: ['w21_hor_1', 'İpek İğne Hattı', '絹針線', 'Hat boyunca 3 rakibi deler.', '#f43f5e', 4, 2, 'ray_3hit', 'transcend_warp_arc', 3],
    a2: ['w21_hor_2', 'Hızlı İpek Sıçraması', '絹跳', 'Işınlanıp 2 rakibi biçer.', '#fda4af', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'dome_stasis'],
    a3: ['w21_hor_3', 'İpek Kubbesi', '絹域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#f8fafc', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a4: ['w21_hor_4', 'Ağ Mührü', '糸印', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#fb7185', 2, 2, 'enemy_seal', 'apex_dome_pulse', 1, 'dome_stasis'],
  },
  {
    id: 'grimm_nightmare_860', name: 'Nightmare King Grimm (860+)', title: 'Kabus Ateşinin Kızıl Efendisi', series: 'Hollow Knight',
    themeColor: '#7f1d1d', glowColor: '#f43f5e', quote: 'Kabus dansı en karanlık ateşle başlıyor!', move: 'apex_phantom_move', fenProxy: 'b', range: 8, survival: true,
    a1: ['w21_gri_1', 'Kızıl Sütun Kıyameti', '紅柱滅', 'Yıldız patlamasıyla 4 rakibi yakar.', '#f43f5e', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_gri_2', 'Yarasa Sıçraması', '蝙跳', 'Işınlanıp 2 rakibi biçer.', '#ef4444', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'infinity_lock'],
    a3: ['w21_gri_3', 'Kabus Yarığı', '悪夢裂', '5×5 yarıkla 3 rakibi yutar.', '#dc2626', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 3, 'infinity_lock'],
    a4: ['w21_gri_4', 'Grup Çağrısı', '劇団', '2 gölge savaşçı çağırır.', '#fb7185', 3, 3, 'instant_summon', 'eclipse_rift_wave', 0, undefined, 'void_shade'],
  },
  {
    id: 'sans_infinity_860', name: 'Sans (Sonsuzluk 860+)', title: 'Mavi Göz & Gaster Blaster', series: 'Undertale / Oyunlar',
    themeColor: '#0f172a', glowColor: '#38bdf8', quote: 'Bugün harika bir gün... kötü bir zaman geçirmek için.', move: 'apex_phantom_move', fenProxy: 'n', range: 8, survival: true,
    a1: ['w21_san_1', 'Gaster Blaster Hattı', '骨砲線', 'Hat boyunca 3 rakibi deler.', '#38bdf8', 4, 2, 'ray_3hit', 'infinity_nova_burst', 3],
    a2: ['w21_san_2', 'Kısayol Işınlaması', '短絡跳', 'Işınlanıp 2 rakibi siler.', '#7dd3fc', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'dome_stasis'],
    a3: ['w21_san_3', 'Mavi Ruh Kilidi', '青魂止', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#0284c7', 5, 4, 'instant_stasis', 'apex_dome_pulse', 0, 'dome_stasis'],
    a4: ['w21_san_4', 'Karma Yarığı', '因果裂', '5×5 yarıkla 3 rakibi yutar.', '#60a5fa', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 3, 'infinity_lock'],
  },
  {
    id: 'frisk_pacifist_860', name: 'Frisk (Kararlılık 860+)', title: 'Altın Kalp · Save & Reset', series: 'Undertale / Oyunlar',
    themeColor: '#2563eb', glowColor: '#f43f5e', quote: 'İçindeki kararlılık en güçlü kalkandır.', move: 'pantheon_crown_move', fenProxy: 'b', range: 8, survival: true,
    a1: ['w21_fri_1', 'Save Kubbesi', '記録域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fde047', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a2: ['w21_fri_2', 'Altın Kalp Değişimi', '心転', 'Bir rakiple yer değiştirip dondurur.', '#f43f5e', 3, 2, 'swap_strike', 'transcend_warp_arc', 1, 'dome_stasis'],
    a3: ['w21_fri_3', 'Barış Duraksaması', '平和止', 'Tüm rakipleri 1 tur kilitler, +1 hamle.', '#60a5fa', 5, 4, 'instant_stasis', 'apex_dome_pulse', 0, 'dome_stasis'],
    a4: ['w21_fri_4', 'Kararlı Kıyamet', '決意星', 'Yıldız patlamasıyla 3 rakibi siler.', '#fb7185', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 3, 'infinity_lock'],
  },
  {
    id: 'steve_operator_860', name: 'Steve (/op Komut 860+)', title: 'Yaratıcı Mod & Komut Bloğu', series: 'Minecraft / Oyunlar',
    themeColor: '#0e7490', glowColor: '#4ade80', quote: '/kill @e[type=enemy] — tahta temizlendi!', move: 'transcendent_god_move', fenProxy: 'r', range: 8, survival: true,
    a1: ['w21_ste_1', '/kill Kıyameti', '指令滅', 'Yıldız patlamasıyla 4 rakibi siler.', '#4ade80', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_ste_2', '/tp Işınlaması', '転送跳', 'Işınlanıp 2 rakibi siler.', '#22d3ee', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'dome_stasis'],
    a3: ['w21_ste_3', 'Totem Kubbesi', '不死域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fde047', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a4: ['w21_ste_4', '/summon Demir Golem', '召喚', '2 yardımcı savaşçı çağırır.', '#a3e635', 3, 3, 'instant_summon', 'apex_dome_pulse', 0, undefined, 'hk_knight'],
  },
  {
    id: 'terraguy_zenith_860', name: 'Terrarian (Zenith 860+)', title: 'Tüm Kılıçların Zirvesi · Zenith', series: 'Oyunlar / Terraria',
    themeColor: '#0f766e', glowColor: '#22d3ee', quote: 'On efsanevi kılıç aynı anda gökyüzünde dönüyor!', move: 'infinity_lance_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_ter_1', 'Zenith Kılıç Kıyameti', '天頂滅', 'Yıldız patlamasıyla 4 rakibi biçer.', '#22d3ee', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_ter_2', 'Terra Işın Hattı', '大地線', 'Hat boyunca 3 rakibi deler.', '#34d399', 4, 2, 'ray_3hit', 'infinity_nova_burst', 3],
    a3: ['w21_ter_3', 'Rod of Discord', '転位跳', 'Işınlanıp 2 rakibi siler.', '#e879f9', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'dome_stasis'],
    a4: ['w21_ter_4', 'Solar Zırh Kubbesi', '日域', 'Dostlara +2 CE ve +1 kalkan verir.', '#fb923c', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
  },
  {
    id: 'yukari_boundary_860', name: 'Yukari Yakumo (860+)', title: 'Sınırların Bilge Youkai’si', series: 'Touhou / Oyunlar',
    themeColor: '#6b21a8', glowColor: '#fde047', quote: 'Gerçek ile rüya arasındaki çizgiyi ben belirlerim.', move: 'apex_phantom_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_yuk_1', 'Sınır Boşluğu Yarığı', '境界裂', '5×5 yarıkla 4 rakibi yutar.', '#c084fc', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a2: ['w21_yuk_2', 'Gap Değişimi', '隙間転', 'Bir rakiple yer değiştirip dondurur.', '#fde047', 3, 2, 'swap_strike', 'transcend_warp_arc', 1, 'dome_stasis'],
    a3: ['w21_yuk_3', 'Bariyer Kubbesi', '結界域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#a855f7', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a4: ['w21_yuk_4', 'Tren Sıçraması', '列車跳', 'Işınlanıp 2 rakibi siler.', '#e879f9', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'infinity_lock'],
  },
  {
    id: 'reimu_fantasy_860', name: 'Reimu Hakurei (860+)', title: 'Hakurei Mabedi · Fantezi Cenneti', series: 'Touhou / Oyunlar',
    themeColor: '#dc2626', glowColor: '#f8fafc', quote: 'Mühürlerim hazır—hızlıca bitirelim!', move: 'pantheon_crown_move', fenProxy: 'b', range: 8, survival: true,
    a1: ['w21_rei_1', 'Fantasy Nature Kıyameti', '夢想天', 'Yıldız patlamasıyla 4 rakibi arındırıp siler.', '#f43f5e', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_rei_2', 'Hakurei Kubbesi', '博麗域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fef08a', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a3: ['w21_rei_3', 'Mühür Kartı', '封札', 'Rakibin kalkanını kırıp 2 tur kilitler.', '#ef4444', 2, 2, 'enemy_seal', 'apex_dome_pulse', 1, 'dome_stasis'],
    a4: ['w21_rei_4', 'Boyut Kayması', '浮遊跳', 'Işınlanıp 2 rakibi siler.', '#f8fafc', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'dome_stasis'],
  },
  {
    id: 'infinity_paragon_860', name: 'Infinity Paragon (860+)', title: 'Sonsuzluk Panteonunun 860. Tacı', series: 'Kozmik Zirve / 860+',
    themeColor: '#f8fafc', glowColor: '#22d3ee', quote: 'Sekiz yüz altmış efsane tek bir sonsuz taçta parlıyor!', move: 'transcendent_god_move', fenProxy: 'q', range: 8, survival: true,
    a1: ['w21_inf_1', 'Sonsuzluk Kıyameti', '無限滅', 'Yıldız patlamasıyla 4 rakibi siler ve mühür bırakır.', '#22d3ee', 5, 3, 'infinity_cataclysm', 'infinity_nova_burst', 4, 'infinity_lock'],
    a2: ['w21_inf_2', 'Apex Kalkan Kubbesi', '頂点域', 'Dostlara +2 CE, arınma ve +1 kalkan verir.', '#fef08a', 3, 3, 'apex_aegis_dome', 'apex_dome_pulse', 1, 'dome_stasis'],
    a3: ['w21_inf_3', 'Tutulma Yarığı', '蝕裂波', '5×5 yarıkla 4 rakibi yutar ve mühür bırakır.', '#c084fc', 5, 3, 'eclipse_rift_pull', 'eclipse_rift_wave', 4, 'infinity_lock'],
    a4: ['w21_inf_4', 'Aşkın Işınlama', '超越跳', 'Işınlanır, 2 rakibi siler ve kubbe bırakır.', '#f472b6', 4, 2, 'transcend_warp', 'transcend_warp_arc', 2, 'dome_stasis'],
  },
];

export const WAVE21_CHARACTERS: Record<string, AnimeCharacter> = Object.fromEntries(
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

export const WAVE21_CHARACTER_IDS: CharacterId[] = SPECS.map((s) => s.id);

export const WAVE21_SURVIVAL_IDS: CharacterId[] = SPECS.filter((s) => s.survival).map((s) => s.id);

export const WAVE21_BOSS_WEIGHT_IDS: CharacterId[] = SPECS.map((s) => s.id);

export const WAVE21_PRESETS: LayoutPreset[] = [
  {
    id: 'wave21_anime_transcend',
    name: 'Dalga 21 Anime Aşkınlık: True MUI Goku, Ultra Ego, Jinwoo & Rimuru',
    description: 'Anime dünyasının 860+ zirve savaşçıları tek tahtada!',
    boardThemeId: 'astral_sapphire',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'ichigo_true_bankai_860' },
      b1: { kind: 'anime', color: 'w', characterId: 'naruto_six_paths_860' },
      c1: { kind: 'anime', color: 'w', characterId: 'vegeta_ultra_ego_860' },
      d1: { kind: 'anime', color: 'w', characterId: 'goku_mui_true_860' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'jinwoo_shadow_monarch_860' },
      g1: { kind: 'anime', color: 'w', characterId: 'rimuru_void_god_860' },
      h1: { kind: 'anime', color: 'w', characterId: 'anos_venuzdonoa_860' },
      c3: { kind: 'anime', color: 'w', characterId: 'sasuke_rinnegan_860' },
      f3: { kind: 'anime', color: 'w', characterId: 'luffy_joyboy_860' },
    },
  },
  {
    id: 'wave21_dc_marvel_860',
    name: 'Dalga 21 DC & Marvel 860+: Presence, Lucifer, Thought Robot & Knull',
    description: 'Çizgi roman evrenlerinin en güçlü kozmik varlıkları!',
    boardThemeId: 'imperial_obsidian',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'michael_demiurgos_860' },
      b1: { kind: 'anime', color: 'w', characterId: 'manhattan_watchmen_860' },
      c1: { kind: 'anime', color: 'w', characterId: 'lucifer_lightbringer_860' },
      d1: { kind: 'anime', color: 'w', characterId: 'presence_celestial_860' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'cas_thought_robot_860' },
      g1: { kind: 'anime', color: 'w', characterId: 'darkest_knight_860' },
      h1: { kind: 'anime', color: 'w', characterId: 'knull_void_god_860' },
      c3: { kind: 'anime', color: 'w', characterId: 'perpetua_multiverse_860' },
      f3: { kind: 'anime', color: 'w', characterId: 'galactus_lifebringer_860' },
    },
  },
  {
    id: 'wave21_gaming_titans',
    name: 'Dalga 21 Oyun Titanları: Kratos, Doom Slayer, Dante, Vergil & Radahn',
    description: 'Oyun dünyasının 860+ efsanevi savaşçıları!',
    boardThemeId: 'prismatic_dawn',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'doom_slayer_860' },
      b1: { kind: 'anime', color: 'w', characterId: 'dante_sdt_860' },
      c1: { kind: 'anime', color: 'w', characterId: 'vergil_alpha_omega_860' },
      d1: { kind: 'anime', color: 'w', characterId: 'kratos_hope_860' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'sephiroth_safer_860' },
      g1: { kind: 'anime', color: 'w', characterId: 'radahn_starscourge_860' },
      h1: { kind: 'anime', color: 'w', characterId: 'isshin_sword_saint_860' },
      c3: { kind: 'anime', color: 'w', characterId: 'alduin_world_eater_860' },
      f3: { kind: 'anime', color: 'w', characterId: 'nameless_king_860' },
    },
  },
  {
    id: 'wave21_scp_backrooms',
    name: 'Dalga 21 SCP & Analog: 3812, Scarlet King, Yog-Sothoth & Backrooms',
    description: 'SCP vakfı, Lovecraft ve Backrooms efsaneleri!',
    boardThemeId: 'imperial_obsidian',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'scp_682_leviathan_860' },
      b1: { kind: 'anime', color: 'w', characterId: 'scp_001_gate_860' },
      c1: { kind: 'anime', color: 'w', characterId: 'scarlet_king_860' },
      d1: { kind: 'anime', color: 'w', characterId: 'scp_3812_transcend_860' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'yog_sothoth_gate_860' },
      g1: { kind: 'anime', color: 'w', characterId: 'azathoth_dreamer_860' },
      h1: { kind: 'anime', color: 'w', characterId: 'backrooms_king_860' },
      c3: { kind: 'anime', color: 'w', characterId: 'scp_001_when_day_860' },
      f3: { kind: 'anime', color: 'w', characterId: 'alt_gabriel_860' },
    },
  },
  {
    id: 'wave21_myth_ascended',
    name: 'Dalga 21 Mitoloji 860+: Zeus, Poseidon, Hades, Shiva & Sun Wukong',
    description: 'Yunan, Hindu, Çin ve Aztek panteonları bir arada!',
    boardThemeId: 'prismatic_dawn',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'poseidon_abyss_860' },
      b1: { kind: 'anime', color: 'w', characterId: 'hades_helm_860' },
      c1: { kind: 'anime', color: 'w', characterId: 'zeus_thunder_860' },
      d1: { kind: 'anime', color: 'w', characterId: 'sun_wukong_buddha_860' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'shiva_cosmic_860' },
      g1: { kind: 'anime', color: 'w', characterId: 'kali_time_860' },
      h1: { kind: 'anime', color: 'w', characterId: 'kronos_scythe_860' },
      c3: { kind: 'anime', color: 'w', characterId: 'nezha_lotus_860' },
      f3: { kind: 'anime', color: 'w', characterId: 'quetzalcoatl_860' },
    },
  },
  {
    id: 'wave21_apex_860',
    name: 'Dalga 21 860+ Sonsuzluk Panteonu: Infinity Paragon, Void Heart & Zenith',
    description: '860+ Sonsuzluk Panteonu final kadrosu!',
    boardThemeId: 'astral_sapphire',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'knight_shade_lord_860' },
      b1: { kind: 'anime', color: 'w', characterId: 'hornet_weaver_860' },
      c1: { kind: 'anime', color: 'w', characterId: 'grimm_nightmare_860' },
      d1: { kind: 'anime', color: 'w', characterId: 'infinity_paragon_860' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'sans_infinity_860' },
      g1: { kind: 'anime', color: 'w', characterId: 'steve_operator_860' },
      h1: { kind: 'anime', color: 'w', characterId: 'terraguy_zenith_860' },
      c3: { kind: 'anime', color: 'w', characterId: 'yukari_boundary_860' },
      f3: { kind: 'anime', color: 'w', characterId: 'reimu_fantasy_860' },
    },
  },
];
