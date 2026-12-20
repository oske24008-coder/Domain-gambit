import type {
  AbilityDefinition,
  AnimeCharacter,
  BoardPlacementMap,
  CharacterId,
  LayoutPreset,
  MovePattern,
} from './types';

export type Wave23EffectKind =
  | 'omni_eclipse_burst'
  | 'astral_sanctuary_wall'
  | 'reality_fracture_pull'
  | 'zenith_rift_stride'
  | 'singularity_nova'
  | 'sovereign_citadel'
  | 'chrono_abyss_collapse'
  | 'omega_horizon_blink'
  | 'chain_lightning'
  | 'swap_strike'
  | 'ray_3hit'
  | 'instant_stasis'
  | 'instant_summon'
  | 'enemy_seal';

export interface Wave23EffectMeta {
  kind: Wave23EffectKind;
  maxKills?: number;
  stunReason?: 'eclipse_bind' | 'bulwark_stasis' | 'singularity_bind' | 'citadel_freeze';
  summonId?: CharacterId;
  duration?: number;
}

export const WAVE23_ABILITY_EFFECTS: Record<string, Wave23EffectMeta> = {};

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
  | 'omni_eclipse_move'
  | 'astral_bastion_move'
  | 'fracture_titan_move'
  | 'zenith_apex_move';

const MOVE_LABELS: Record<MoveChoice, string> = {
  omni_eclipse_move: 'Mutlak Tutulma (Tam Düz + Tam Çapraz + At + Deve)',
  astral_bastion_move: 'Astral Burç (7 Düz + 5 Çapraz + Dabbaba + Alfil)',
  fracture_titan_move: 'Çatlak Titanı (7 Çapraz + 5 Düz + Zebra + At)',
  zenith_apex_move: 'Zenith Zirvesi (Tam Düz + Tam Çapraz + At + Alfil + Dabbaba + Deve + Zebra)',
};

const TARGET_FOR_KIND: Record<Wave23EffectKind, AbilityDefinition['targetType']> = {
  omni_eclipse_burst: 'empty_square',
  astral_sanctuary_wall: 'empty_square',
  reality_fracture_pull: 'empty_square',
  zenith_rift_stride: 'empty_square',
  singularity_nova: 'empty_square',
  sovereign_citadel: 'empty_square',
  chrono_abyss_collapse: 'empty_square',
  omega_horizon_blink: 'empty_square',
  chain_lightning: 'enemy_piece',
  enemy_seal: 'enemy_piece',
  swap_strike: 'enemy_piece',
  ray_3hit: 'empty_square',
  instant_stasis: 'instant',
  instant_summon: 'instant',
};

interface SeedEntry {
  id: CharacterId;
  name: string;
  title: string;
  series: string;
  themeColor: string;
  accent2: string;
  quote: string;
  move: MoveChoice;
  fenProxy: 'q' | 'r' | 'b' | 'n';
  jpTag: string;
  sigName: string;
  sigKind: Wave23EffectKind;
  sigVfx: AbilityDefinition['vfxType'];
  defName: string;
  defKind: Wave23EffectKind;
  defVfx: AbilityDefinition['vfxType'];
  riftName: string;
  riftKind: Wave23EffectKind;
  riftVfx: AbilityDefinition['vfxType'];
  ultName: string;
  ultKind: Wave23EffectKind;
  ultVfx: AbilityDefinition['vfxType'];
  summonId?: CharacterId;
}

const SEEDS: SeedEntry[] = [
  // === PACK 1: Anime & Manga Aşkınları 980+ (10) ===
  {
    id: 'goku_true_omni_980', name: 'Goku (True Omni 980+)', title: 'Mutlak İçgüdü Tanrısı · 1× Diriliş',
    series: 'Anime · Dragon Ball · 980+', themeColor: '#e0f2fe', accent2: '#38bdf8',
    quote: 'Sınırların ötesinde yeni bir gökyüzü var!', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '極意超越',
    sigName: 'Mutlak Tutulma Kamehameha', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Gümüş Astral Burç', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Boyut Kırılması Dalgası', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Zenith Işınlanma Darbesi', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'vegeta_omni_ego_980', name: 'Vegeta (Omni Ego 980+)', title: 'Yıkım Prensi · 1× Diriliş',
    series: 'Anime · Dragon Ball · 980+', themeColor: '#c084fc', accent2: '#f43f5e',
    quote: 'Yıkım ateşi gururumla birleşti!', move: 'fracture_titan_move', fenProxy: 'q', jpTag: '破壊神威',
    sigName: 'Hakai Tutulma Patlaması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Mor Yıkım Kalkanı', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Final Çatlak Çekimi', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Zincir Yıldırım Gururu', ultKind: 'chain_lightning', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'luffy_sun_god_980', name: 'Luffy (Nika 980+)', title: 'Güneş Tanrısı Özgürlük · 1× Diriliş',
    series: 'Anime · One Piece · 980+', themeColor: '#fef08a', accent2: '#f97316',
    quote: 'Özgürlük davulları tüm tahtada çalıyor!', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '太陽神覚醒',
    sigName: 'Güneş Tutulması Bajrang', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Beyaz Bulut Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Toon Çatlak Çekimi', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Nika Ufuk Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'ichigo_mugetsu_980', name: 'Ichigo (Mugetsu 980+)', title: 'Ay’sız Gökyüzü Kılıcı · 1× Diriliş',
    series: 'Anime · Bleach · 980+', themeColor: '#38bdf8', accent2: '#1e293b',
    quote: 'Kılıcımın kendisi karanlığı biçer.', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '無月終焉',
    sigName: 'Mugetsu Tutulma Kesişi', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Ruh Kralı Hisarı', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Getsuga Işın Çizgisi', riftKind: 'ray_3hit', riftVfx: 'reality_fracture_burst',
    ultName: 'Shunpo Zenith Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'naruto_rikudo_980', name: 'Naruto (Rikudo 980+)', title: 'Altı Yol Bilgesi · 1× Diriliş',
    series: 'Anime · Naruto · 980+', themeColor: '#fb923c', accent2: '#fde047',
    quote: 'Asla pes etmem—bütün takımım yanımda!', move: 'astral_bastion_move', fenProxy: 'q', jpTag: '六道仙人',
    sigName: 'Rikudo Tutulma Rasenshuriken', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Kurama Astral Kubbesi', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Kage Bunshin Çağrısı', riftKind: 'instant_summon', riftVfx: 'zenith_rift_flash', summonId: 'void_shade',
    ultName: 'Hakikat Küresi Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'sasuke_indra_980', name: 'Sasuke (Indra 980+)', title: 'Gölge Rinnegan · 1× Diriliş',
    series: 'Anime · Naruto · 980+', themeColor: '#a855f7', accent2: '#38bdf8',
    quote: 'Karanlıktan tahtayı koruyan göz benim.', move: 'fracture_titan_move', fenProxy: 'q', jpTag: '因陀羅矢',
    sigName: 'Indra Tutulma Oku', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Susanoo Astral Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Amenotejikara Değişimi', riftKind: 'swap_strike', riftVfx: 'zenith_rift_flash',
    ultName: 'Kirin Yıldırım Zinciri', ultKind: 'chain_lightning', ultVfx: 'reality_fracture_burst',
  },
  {
    id: 'tanjiro_sun_king_980', name: 'Tanjiro (Sun King 980+)', title: 'On Üçüncü Nefes Ustası · 1× Diriliş',
    series: 'Anime · Demon Slayer · 980+', themeColor: '#ef4444', accent2: '#fde047',
    quote: 'Şafak sökene kadar kılıcım durmayacak!', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '日之呼吸',
    sigName: 'Hinokami Tutulma Çemberi', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Şafak Astral Kalkanı', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Ateş Ejderi Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Güneş Nefesi Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'gojo_beyond_980', name: 'Gojo (Beyond 980+)', title: 'Aşkın Sonsuzluk · 1× Diriliş',
    series: 'Anime · Jujutsu Kaisen · 980+', themeColor: '#67e8f9', accent2: '#c084fc',
    quote: 'Sıfırın bile ötesindeki boşluğa hoş geldin.', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '無限超越',
    sigName: 'Mor Tutulma Boşluğu', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Limitless Astral Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Sonsuz Hiçlik Stazı', riftKind: 'instant_stasis', riftVfx: 'reality_fracture_burst',
    ultName: 'Kızıl-Mavi Sıçrayış', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'sukuna_heian_980', name: 'Sukuna (Heian 980+)', title: 'Lanetler Kralı · 1× Diriliş',
    series: 'Anime · Jujutsu Kaisen · 980+', themeColor: '#fb7185', accent2: '#991b1b',
    quote: 'Tüm tahta tapınağımın sunağıdır.', move: 'fracture_titan_move', fenProxy: 'q', jpTag: '伏魔御厨',
    sigName: 'Dünyayı Kesen Tutulma', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Kızıl Tapınak Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Kamutoke Yıldırım Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Fuga Alev Oku', ultKind: 'ray_3hit', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'rimuru_akashic_980', name: 'Rimuru (Akashic 980+)', title: 'Kozmik Akashik Hükümdar · 1× Diriliş',
    series: 'Anime · Tensura · 980+', themeColor: '#38bdf8', accent2: '#2dd4bf',
    quote: 'Tüm yetenekler kayıtlarımda saklı.', move: 'astral_bastion_move', fenProxy: 'q', jpTag: '虚空之神',
    sigName: 'Azathoth Tutulma Dalgası', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Ciel Astral Kalkanı', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Turn Null Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Akashik Sıçrayış', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },

  // === PACK 2: Kozmik & Çizgi Roman 980+ (10) ===
  {
    id: 'lucifer_morningstar_980', name: 'Lucifer (980+)', title: 'Sabah Yıldızı Işığı · 1× Diriliş',
    series: 'DC Kozmik · Vertigo · 980+', themeColor: '#fde047', accent2: '#f43f5e',
    quote: 'İrade her kuraldan üstündür.', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '明星支配',
    sigName: 'Işıkgetiren Tutulma Novası', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Altın Kanat Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Yaratılış Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Yıldızlararası Sıçrayış', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'michael_demiurgos_980', name: 'Michael (Demiurgos 980+)', title: 'İlahi Güç Pınarı · 1× Diriliş',
    series: 'DC Kozmik · Vertigo · 980+', themeColor: '#facc15', accent2: '#38bdf8',
    quote: 'Yaratılışın alevi tüm gölgeleri dağıtır.', move: 'astral_bastion_move', fenProxy: 'q', jpTag: '創世光輪',
    sigName: 'Demiurgos Tutulma Patlaması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Gümüş Şehir Hisarı', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Göksel Mühür', riftKind: 'enemy_seal', riftVfx: 'astral_bulwark_dome',
    ultName: 'İlahi Zaman Durdurma', ultKind: 'instant_stasis', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'presence_source_980', name: 'The Presence (980+)', title: 'Kaynak ve Mutlak Işık · 1× Diriliş',
    series: 'DC Kozmik · Vertigo · 980+', themeColor: '#fef08a', accent2: '#f8fafc',
    quote: 'Her başlangıç ve her bitiş tek bir düşüncededir.', move: 'zenith_apex_move', fenProxy: 'q', jpTag: '万象起源',
    sigName: 'Kaynak Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Sonsuz Işık Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Kozmik Yeniden Yazım', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Mutlak Sıçrayış', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'cas_thought_980', name: 'Cosmic Armor (980+)', title: 'Düşünce Robotu · 1× Diriliş',
    series: 'DC Kozmik · Multiverse · 980+', themeColor: '#3b82f6', accent2: '#ef4444',
    quote: 'Hikâyeyi koruyan zırh kırılmaz!', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '物語守護',
    sigName: 'Anlatı Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Kripton Astral Kubbesi', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Göz Lazeri Işını', riftKind: 'ray_3hit', riftVfx: 'reality_fracture_burst',
    ultName: 'Adaptasyon Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'dr_manhattan_980', name: 'Dr. Manhattan (980+)', title: 'Kuantum Gözlemci · 1× Diriliş',
    series: 'DC Kozmik · Watchmen · 980+', themeColor: '#22d3ee', accent2: '#e0f2fe',
    quote: 'Tüm hamleleri aynı anda görüyorum.', move: 'fracture_titan_move', fenProxy: 'q', jpTag: '量子全知',
    sigName: 'Mavi Atom Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Mars Kristal Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Zaman Çizgisi Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Kuantum Stazı', ultKind: 'instant_stasis', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'darkest_knight_980', name: 'Darkest Knight (980+)', title: 'Kriz Enerjisi Gölgesi · 1× Diriliş',
    series: 'DC Kozmik · Metal · 980+', themeColor: '#a855f7', accent2: '#14b8a6',
    quote: 'Karanlık enerji her kareyi yeniden şekillendirir.', move: 'fracture_titan_move', fenProxy: 'q', jpTag: '暗黒騎士',
    sigName: 'Kriz Tutulma Fırtınası', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Karanlık Çoklu Evren Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Boyut Çöküşü', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Gölge Yer Değişimi', ultKind: 'swap_strike', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'mandrakk_monitor_980', name: 'Mandrakk (980+)', title: 'Karanlık Monitör · 1× Diriliş',
    series: 'DC Kozmik · Multiverse · 980+', themeColor: '#ef4444', accent2: '#7f1d1d',
    quote: 'Evrenlerin ışığı benim gölgemde söner.', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '監視終焉',
    sigName: 'Kızıl Tutulma Dalgası', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Kızıl Monitör Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Boşluk Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Kara Kanat Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'knull_abyss_980', name: 'Knull (Abyss 980+)', title: 'Simbiyot Tanrısı · 1× Diriliş',
    series: 'Marvel Kozmik · 980+', themeColor: '#f43f5e', accent2: '#0f172a',
    quote: 'Işıktan önce karanlık vardı.', move: 'fracture_titan_move', fenProxy: 'q', jpTag: '深淵王',
    sigName: 'Necrosword Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Yaşayan Uçurum Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Simbiyot Ordusu', riftKind: 'instant_summon', riftVfx: 'reality_fracture_burst', summonId: 'void_shade',
    ultName: 'Karanlık Kılıç Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'god_doom_980', name: 'God Doom (980+)', title: 'Battleworld İmparatoru · 1× Diriliş',
    series: 'Marvel Kozmik · Doom · 980+', themeColor: '#22c55e', accent2: '#fde047',
    quote: 'Doom için yalnızca kusursuz zafer vardır!', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '至高皇帝',
    sigName: 'Battleworld Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Latveria Astral Kalesi', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Kozmik Mühür', riftKind: 'enemy_seal', riftVfx: 'astral_bulwark_dome',
    ultName: 'Doom Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'galactus_lifebringer_980', name: 'Galactus (Lifebringer 980+)', title: 'Yaşam Getiren Dev · 1× Diriliş',
    series: 'Marvel Kozmik · 980+', themeColor: '#eab308', accent2: '#38bdf8',
    quote: 'Yıkım değil, kozmik denge getiriyorum.', move: 'astral_bastion_move', fenProxy: 'q', jpTag: '生命創造',
    sigName: 'Altın Kozmos Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Kozmik Denge Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Yıldız Çekimi', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Kozmik Sıçrayış', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },

  // === PACK 3: Oyun & Souls İlahları 980+ (10) ===
  {
    id: 'kratos_hope_980', name: 'Kratos (Hope 980+)', title: 'Umut Savaş Tanrısı · 1× Diriliş',
    series: 'Oyun · God of War · 980+', themeColor: '#ef4444', accent2: '#fde047',
    quote: 'Umut bıçaklardan daha güçlüdür.', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '希望戦神',
    sigName: 'Sparta Tutulma Öfkesi', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Kalkan Duvarı Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Leviathan Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Kaos Bıçağı Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'doom_slayer_980', name: 'Doom Slayer (980+)', title: 'Cehennem Fatihi · 1× Diriliş',
    series: 'Oyun · DOOM · 980+', themeColor: '#22c55e', accent2: '#f97316',
    quote: 'Son kareye kadar durmadan savaş!', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '地獄殺戮',
    sigName: 'BFG-10K Tutulma Atışı', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Praetor Astral Zırhı', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Crucible Işını', riftKind: 'ray_3hit', riftVfx: 'reality_fracture_burst',
    ultName: 'Meathook Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'dante_sdt_980', name: 'Dante (SDT 980+)', title: 'Günah Şeytan Tetikleyici · 1× Diriliş',
    series: 'Oyun · DMC · 980+', themeColor: '#dc2626', accent2: '#fb923c',
    quote: 'Gösteri zamanı—jackpot!', move: 'fracture_titan_move', fenProxy: 'q', jpTag: '真魔人覚醒',
    sigName: 'Judgment Tutulma Kesişi', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Royal Guard Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Trickster Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Devil Trigger Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'vergil_sdt_980', name: 'Vergil (SDT 980+)', title: 'Fırtına Yaklaşıyor · 1× Diriliş',
    series: 'Oyun · DMC · 980+', themeColor: '#38bdf8', accent2: '#6366f1',
    quote: 'Motivasyonum sınır tanımıyor!', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '次元斬絶',
    sigName: 'Yamato Tutulma Kesişi', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Mavi Kılıç Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Judgment Cut End', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Doppelganger Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'sephiroth_safer_980', name: 'Sephiroth (Safer 980+)', title: 'Tek Kanatlı Melek · 1× Diriliş',
    series: 'Oyun · Final Fantasy · 980+', themeColor: '#a855f7', accent2: '#fde047',
    quote: 'Gökyüzü süpernova ışığıyla yanacak.', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '片翼天使',
    sigName: 'Supernova Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Altı Kanat Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Octaslash Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Meteor Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'radahn_consort_980', name: 'Consort Radahn (980+)', title: 'Söz Verilmiş Eş · 1× Diriliş',
    series: 'Oyun · Elden Ring · 980+', themeColor: '#fde047', accent2: '#c084fc',
    quote: 'Yerçekimi ve kutsal ışık tek kılıçta!', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '約束王',
    sigName: 'Işık Hızı Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Kutsal Taht Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Yerçekimi Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Starscourge Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'miquella_god_980', name: 'Miquella (God 980+)', title: 'Şefkat Tanrısı · 1× Diriliş',
    series: 'Oyun · Elden Ring · 980+', themeColor: '#fef08a', accent2: '#fde68a',
    quote: 'Bin yıllık barış ışığı yayılıyor.', move: 'astral_bastion_move', fenProxy: 'q', jpTag: '慈愛神',
    sigName: 'Altın Şafak Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Işık Halesi Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Kalp Mührü', riftKind: 'enemy_seal', riftVfx: 'astral_bulwark_dome',
    ultName: 'Kutsal Sıçrayış', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'marika_eternal_980', name: 'Marika (Eternal 980+)', title: 'Ebedi Kraliçe · 1× Diriliş',
    series: 'Oyun · Elden Ring · 980+', themeColor: '#facc15', accent2: '#38bdf8',
    quote: 'Elden Yüzüğü tahtanın düzenidir.', move: 'astral_bastion_move', fenProxy: 'q', jpTag: '永遠女王',
    sigName: 'Altın Düzen Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Erdtree Astral Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Rune Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Ebedi Staz', ultKind: 'instant_stasis', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'maliketh_death_980', name: 'Maliketh (Death 980+)', title: 'Kara Kılıç Bekçisi · 1× Diriliş',
    series: 'Oyun · Elden Ring · 980+', themeColor: '#dc2626', accent2: '#1f2937',
    quote: 'Kaderin Ölümü tahtada yankılanıyor.', move: 'fracture_titan_move', fenProxy: 'q', jpTag: '黒剣死神',
    sigName: 'Kader Ölümü Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Kızıl Pençe Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Kızıl Kılıç Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Gölge Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'isshin_saint_980', name: 'Isshin (Saint 980+)', title: 'Kılıç Azizi · 1× Diriliş',
    series: 'Oyun · Sekiro · 980+', themeColor: '#e2e8f0', accent2: '#38bdf8',
    quote: 'Tereddüt etmek kaybetmektir!', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '剣聖一心',
    sigName: 'Ashina Tutulma Kesişi', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Fırtına Kalkanı Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Yıldırım Terslemesi', riftKind: 'chain_lightning', riftVfx: 'reality_fracture_burst',
    ultName: 'Ejderha Flaş Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },

  // === PACK 4: SCP & Kozmik Korku 980+ (10) ===
  {
    id: 'scarlet_king_980', name: 'Scarlet King (980+)', title: 'Kızıl Taht Hükümdarı · 1× Diriliş',
    series: 'SCP & Korku · 980+', themeColor: '#ef4444', accent2: '#facc15',
    quote: 'Yedi zincir çözüldüğünde tahta kızıl parlar.', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '緋王降臨',
    sigName: 'Yedi Mühür Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Kızıl Hisar Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Kıyamet Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Kızıl Taht Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'scp_3812_ascend_980', name: 'SCP-3812 (980+)', title: 'Sonsuz Anlatı Yükselişi · 1× Diriliş',
    series: 'SCP & Korku · 980+', themeColor: '#c084fc', accent2: '#e2e8f0',
    quote: 'Her katmanın bir üstüne çıkmaya devam ediyorum.', move: 'zenith_apex_move', fenProxy: 'q', jpTag: '無限上昇',
    sigName: 'Anlatı Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Katman Dışı Burç', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Üst Katman Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Yükseliş Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'scp_6820_adapt_980', name: 'SCP-6820 (980+)', title: 'Yok Edilemez Adaptasyon · 1× Diriliş',
    series: 'SCP & Korku · 980+', themeColor: '#4ade80', accent2: '#a855f7',
    quote: 'Her silinme beni daha güçlü kılar.', move: 'fracture_titan_move', fenProxy: 'q', jpTag: '絶対適応',
    sigName: 'Noosfer Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Antimemetik Burç', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Kavram Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Adaptasyon Stazı', ultKind: 'instant_stasis', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'yog_sothoth_980', name: 'Yog-Sothoth (980+)', title: 'Kapı ve Anahtar · 1× Diriliş',
    series: 'Lovecraft & Korku · 980+', themeColor: '#a855f7', accent2: '#fde047',
    quote: 'Tüm zaman ve uzay aynı kürelerin içindedir.', move: 'zenith_apex_move', fenProxy: 'q', jpTag: '門扉鍵神',
    sigName: 'Küreler Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Ebedi Kapı Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Boyutlararası Çatlak', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Anahtar Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'shub_niggurath_980', name: 'Shub-Niggurath (980+)', title: 'Kara Orman Tanrıçası · 1× Diriliş',
    series: 'Lovecraft & Korku · 980+', themeColor: '#10b981', accent2: '#3f6212',
    quote: 'Bin genç gölge tahtada beliriyor.', move: 'astral_bastion_move', fenProxy: 'q', jpTag: '黒山羊母',
    sigName: 'Orman Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Kök Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Gölge Sürüsü', riftKind: 'instant_summon', riftVfx: 'reality_fracture_burst', summonId: 'void_shade',
    ultName: 'Orman Stazı', ultKind: 'instant_stasis', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'scp_001_swann_980', name: 'Swann Proposal (980+)', title: 'Yazar Katmanı · 1× Diriliş',
    series: 'SCP & Korku · 980+', themeColor: '#f8fafc', accent2: '#38bdf8',
    quote: 'Son hamleyi kalem belirler.', move: 'astral_bastion_move', fenProxy: 'q', jpTag: '著者領域',
    sigName: 'Kalem Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Beyaz Sayfa Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Paragraf Silme', riftKind: 'enemy_seal', riftVfx: 'astral_bulwark_dome',
    ultName: 'Yeni Bölüm Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'scp_001_gate_980', name: 'Gate Guardian (980+)', title: 'Alevli Kılıç Muhafızı · 1× Diriliş',
    series: 'SCP & Korku · 980+', themeColor: '#fbbf24', accent2: '#ef4444',
    quote: 'HAZIRLAN—bu kapıdan geçilemez!', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '炎剣門衛',
    sigName: 'Güneş Kılıcı Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Cennet Kapısı Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Alev Işını', riftKind: 'ray_3hit', riftVfx: 'reality_fracture_burst',
    ultName: 'Koruyucu Staz', ultKind: 'instant_stasis', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'gabriel_mandela_980', name: 'Gabriel (Analog 980+)', title: 'Sahte Şafak Habercisi · 1× Diriliş',
    series: 'Analog Korku · 980+', themeColor: '#e2e8f0', accent2: '#6366f1',
    quote: 'Hiçbir şey göründüğü gibi değil.', move: 'fracture_titan_move', fenProxy: 'q', jpTag: '偽天使',
    sigName: 'Alternatif Tutulma', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Gölge Kanat Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Yer Değiştirme Oyunu', riftKind: 'swap_strike', riftVfx: 'zenith_rift_flash',
    ultName: 'Sessiz Staz', ultKind: 'instant_stasis', ultVfx: 'reality_fracture_burst',
  },
  {
    id: 'backrooms_entity_980', name: 'Backrooms Sovereign (980+)', title: 'Sonsuz Sarı Koridor · 1× Diriliş',
    series: 'Analog Korku · 980+', themeColor: '#facc15', accent2: '#713f12',
    quote: 'Seviye 0’dan çıkış yok.', move: 'fracture_titan_move', fenProxy: 'q', jpTag: '無限廊下',
    sigName: 'No-Clip Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Sarı Duvar Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Koridor Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Seviye Atlayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'slenderman_void_980', name: 'Slender Void (980+)', title: 'Sessiz Orman Gölgesi · 1× Diriliş',
    series: 'Korku · Efsane · 980+', themeColor: '#94a3b8', accent2: '#0f172a',
    quote: 'Sekiz sayfanın hepsi tamamlandı.', move: 'astral_bastion_move', fenProxy: 'q', jpTag: '無顔怪異',
    sigName: 'Statik Tutulma', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Sisli Orman Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Gölge Mührü', riftKind: 'enemy_seal', riftVfx: 'astral_bulwark_dome',
    ultName: 'Sessiz Sıçrayış', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },

  // === PACK 5: Dünya Mitolojisi 980+ (10) ===
  {
    id: 'zeus_olympus_980', name: 'Zeus (Olympus 980+)', title: 'Göklerin Şimşek Kralı · 1× Diriliş',
    series: 'Mitoloji · Yunan · 980+', themeColor: '#fde047', accent2: '#38bdf8',
    quote: 'Olimpos’un yıldırımı tahtayı aydınlatır!', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '雷霆全王',
    sigName: 'Olimpos Tutulma Yıldırımı', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Aegis Astral Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Zincir Yıldırım Hükmü', riftKind: 'chain_lightning', riftVfx: 'reality_fracture_burst',
    ultName: 'Gökyüzü Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'poseidon_tide_980', name: 'Poseidon (Tide 980+)', title: 'Okyanusların Efendisi · 1× Diriliş',
    series: 'Mitoloji · Yunan · 980+', themeColor: '#0ea5e9', accent2: '#2dd4bf',
    quote: 'Derin sular her kaleyi yıkar.', move: 'astral_bastion_move', fenProxy: 'q', jpTag: '海神怒濤',
    sigName: 'Trident Tutulma Dalgası', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Atlantis Astral Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Girdap Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Dalga Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'hades_underworld_980', name: 'Hades (980+)', title: 'Yeraltı Hükümdarı · 1× Diriliş',
    series: 'Mitoloji · Yunan · 980+', themeColor: '#a855f7', accent2: '#334155',
    quote: 'Tüm yollar sonunda benim diyarıma çıkar.', move: 'fracture_titan_move', fenProxy: 'q', jpTag: '冥界支配',
    sigName: 'Bident Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Görünmezlik Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Styx Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Gölge Çağrısı', ultKind: 'instant_summon', ultVfx: 'zenith_rift_flash', summonId: 'void_shade',
  },
  {
    id: 'shiva_tandava_980', name: 'Shiva (Tandava 980+)', title: 'Kozmik Dansçı · 1× Diriliş',
    series: 'Mitoloji · Hint · 980+', themeColor: '#38bdf8', accent2: '#f97316',
    quote: 'Üçüncü göz açıldığında yenilenme başlar.', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '破壊舞踊',
    sigName: 'Tandava Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Kailash Astral Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Trishula Işını', riftKind: 'ray_3hit', riftVfx: 'reality_fracture_burst',
    ultName: 'Kozmik Sıçrayış', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'kali_mahakali_980', name: 'Mahakali (980+)', title: 'Zaman ve Dönüşüm · 1× Diriliş',
    series: 'Mitoloji · Hint · 980+', themeColor: '#ec4899', accent2: '#fbbf24',
    quote: 'Karanlıkta parlayan bilgelik kılıcı benim.', move: 'fracture_titan_move', fenProxy: 'q', jpTag: '大黒天女',
    sigName: 'Kızıl Zaman Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Lotus Astral Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Zaman Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Zaman Stazı', ultKind: 'instant_stasis', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'sun_wukong_buddha_980', name: 'Sun Wukong (980+)', title: 'Muzaffer Savaş Budası · 1× Diriliş',
    series: 'Mitoloji · Çin · 980+', themeColor: '#fbbf24', accent2: '#ef4444',
    quote: 'Altın sopa yetmiş iki dönüşümden güçlüdür!', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '闘戦勝仏',
    sigName: 'Ruyi Jingu Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Bulut Taht Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Yetmiş İki Kopya', riftKind: 'instant_summon', riftVfx: 'reality_fracture_burst', summonId: 'void_shade',
    ultName: 'Takla Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'chronos_titan_980', name: 'Chronos (Titan 980+)', title: 'Zaman Nehri Efendisi · 1× Diriliş',
    series: 'Mitoloji · Kadim · 980+', themeColor: '#2dd4bf', accent2: '#fde047',
    quote: 'Her saniye benim ellerimden akar.', move: 'astral_bastion_move', fenProxy: 'q', jpTag: '時空巨神',
    sigName: 'Saat Kulesi Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Ebedi Saat Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Zaman Çöküşü', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Zamanı Durdur', ultKind: 'instant_stasis', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'nyx_primordial_980', name: 'Nyx (Primordial 980+)', title: 'Kadim Gece Tanrıçası · 1× Diriliş',
    series: 'Mitoloji · Yunan · 980+', themeColor: '#6366f1', accent2: '#c084fc',
    quote: 'Yıldızların doğuşundan önce gece vardı.', move: 'fracture_titan_move', fenProxy: 'q', jpTag: '原初夜神',
    sigName: 'Gece Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Yıldız Örtüsü Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Karanlık Mühür', riftKind: 'enemy_seal', riftVfx: 'astral_bulwark_dome',
    ultName: 'Gece Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'horus_solar_980', name: 'Horus (Solar 980+)', title: 'Göklerin Şahin Tanrısı · 1× Diriliş',
    series: 'Mitoloji · Mısır · 980+', themeColor: '#f59e0b', accent2: '#38bdf8',
    quote: 'Güneş ve ay gözlerimdedir.', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '天空隼神',
    sigName: 'Horus Gözü Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Piramit Astral Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Güneş Işını', riftKind: 'ray_3hit', riftVfx: 'reality_fracture_burst',
    ultName: 'Şahin Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'izanagi_creation_980', name: 'Izanagi (980+)', title: 'Yaratılış Mızrağı · 1× Diriliş',
    series: 'Mitoloji · Japon · 980+', themeColor: '#67e8f9', accent2: '#fde047',
    quote: 'Gök köprüsünden yeni bir dünya doğar.', move: 'astral_bastion_move', fenProxy: 'q', jpTag: '国産神',
    sigName: 'Amenonuhoko Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Gök Köprüsü Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Okyanus Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Yaratılış Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },

  // === PACK 6: Indie, Sci-Fi & 980+ Mutlak Zirve (10) ===
  {
    id: 'alien_x_omni_980', name: 'Alien X (980+)', title: 'Celestialsapien Zirvesi · 1× Diriliş',
    series: 'Bilim Kurgu · Ben 10 · 980+', themeColor: '#38bdf8', accent2: '#e2e8f0',
    quote: 'Tek bir kararla evren yeniden çizilir.', move: 'zenith_apex_move', fenProxy: 'q', jpTag: '宇宙創生',
    sigName: 'Galaksi Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Yıldız Zırhı Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Evren Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Celestial Staz', ultKind: 'instant_stasis', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'unicron_chaos_980', name: 'Unicron (980+)', title: 'Kaos Getiren Dev · 1× Diriliş',
    series: 'Bilim Kurgu · Transformers · 980+', themeColor: '#f97316', accent2: '#334155',
    quote: 'Gezegenler gibi satranç taşları da eğilir.', move: 'fracture_titan_move', fenProxy: 'q', jpTag: '混沌巨星',
    sigName: 'Gezegen Yutan Tutulma', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Çelik Halka Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Kaos Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Karanlık Işın', ultKind: 'ray_3hit', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'emperor_mankind_980', name: 'God Emperor (40K 980+)', title: 'Altın Taht Işığı · 1× Diriliş',
    series: 'Bilim Kurgu · Warhammer 40K · 980+', themeColor: '#facc15', accent2: '#ef4444',
    quote: 'Astronomican ışığı asla sönmez!', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '黄金玉座',
    sigName: 'Psişik Tutulma', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Altın Taht Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Warp Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'İlahi Sıçrayış', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'the_doctor_980', name: 'The Doctor (980+)', title: 'Zaman Lordu Stratejisti · 1× Diriliş',
    series: 'Bilim Kurgu · Doctor Who · 980+', themeColor: '#60a5fa', accent2: '#fde047',
    quote: 'TARDIS ile her çıkmazdan bir kapı açarım!', move: 'astral_bastion_move', fenProxy: 'q', jpTag: '時間領主',
    sigName: 'Zaman Girdabı Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'TARDIS Astral Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Boyut Değişimi', riftKind: 'swap_strike', riftVfx: 'zenith_rift_flash',
    ultName: 'Zaman Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'shade_lord_980', name: 'Shade Lord (980+)', title: 'Boşluk Tanrısı · 1× Diriliş',
    series: 'Indie · Hollow Knight · 980+', themeColor: '#94a3b8', accent2: '#38bdf8',
    quote: 'Hallownest’in sessizliği şimdi mutlak güç.', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '虚無之王',
    sigName: 'Boşluk Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Gölge Taht Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Gölge Çağrısı', riftKind: 'instant_summon', riftVfx: 'reality_fracture_burst', summonId: 'void_shade',
    ultName: 'Gölge Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'nkg_nightmare_980', name: 'Nightmare King (980+)', title: 'Kızıl Kâbus Şefi · 1× Diriliş',
    series: 'Indie · Hollow Knight · 980+', themeColor: '#f43f5e', accent2: '#fbbf24',
    quote: 'Kızıl alev dansı başlıyor!', move: 'fracture_titan_move', fenProxy: 'q', jpTag: '悪夢王',
    sigName: 'Kâbus Tutulma Dansı', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Kızıl Alev Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Ateş Yarasaları', riftKind: 'ray_3hit', riftVfx: 'reality_fracture_burst',
    ultName: 'Pelerin Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'yukari_boundary_980', name: 'Yukari Yakumo (980+)', title: 'Sınırlar Ustası · 1× Diriliş',
    series: 'Indie · Touhou · 980+', themeColor: '#c084fc', accent2: '#fde047',
    quote: 'Hamle ve gerçek arasındaki sınırı büküyorum.', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '境界妖怪',
    sigName: 'Sınır Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Gap Astral Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Sınır Takası', riftKind: 'swap_strike', riftVfx: 'zenith_rift_flash',
    ultName: 'Portal Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'reimu_fantasy_980', name: 'Reimu Hakurei (980+)', title: 'Tapınak Rahibesi · 1× Diriliş',
    series: 'Indie · Touhou · 980+', themeColor: '#ef4444', accent2: '#f8fafc',
    quote: 'Fantasy Nature açıldı—dokunulamazım!', move: 'astral_bastion_move', fenProxy: 'q', jpTag: '夢想天生',
    sigName: 'Yin-Yang Tutulması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Hakurei Bariyer Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Tılsım Mührü', riftKind: 'enemy_seal', riftVfx: 'astral_bulwark_dome',
    ultName: 'Rüya Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'steve_creative_980', name: 'Steve (Creative 980+)', title: 'Sonsuz Blok Mimarı · 1× Diriliş',
    series: 'Oyun · Indie · 980+', themeColor: '#22d3ee', accent2: '#4ade80',
    quote: 'Tek bir komut bloğu tüm kuralları değiştirir.', move: 'omni_eclipse_move', fenProxy: 'q', jpTag: '創造神',
    sigName: 'TNT Tutulma Patlaması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Bedrock Astral Burcu', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Komut Çatlağı', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Ender Pearl Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
  {
    id: 'infinity_sovereign_980', name: 'Infinity Sovereign (980+)', title: '980+ Aşkın Sonsuzluk Zirvesi · 1× Diriliş',
    series: 'Özgün Kozmik · 980+', themeColor: '#38bdf8', accent2: '#fde047',
    quote: 'Dokuz yüz seksen efsane tek bir aşkın tahtta!', move: 'zenith_apex_move', fenProxy: 'q', jpTag: '九百八十',
    sigName: 'Aşkın Tutulma Patlaması', sigKind: 'omni_eclipse_burst', sigVfx: 'omni_eclipse_wave',
    defName: 'Astral Burç Kalesi', defKind: 'astral_sanctuary_wall', defVfx: 'astral_bulwark_dome',
    riftName: 'Gerçeklik Çatlağı Çekimi', riftKind: 'reality_fracture_pull', riftVfx: 'reality_fracture_burst',
    ultName: 'Zenith Yırtık Sıçrayışı', ultKind: 'zenith_rift_stride', ultVfx: 'zenith_rift_flash',
  },
];

export const WAVE23_CHARACTERS: Record<string, AnimeCharacter> = {};
export const WAVE23_CHARACTER_IDS: CharacterId[] = [];
export const WAVE23_SURVIVAL_IDS: CharacterId[] = [];
export const WAVE23_BOSS_WEIGHT_IDS: CharacterId[] = [];

for (const s of SEEDS) {
  const mk = (
    suffix: string,
    name: string,
    cost: number,
    cd: number,
    kind: Wave23EffectKind,
    vfx: AbilityDefinition['vfxType'],
    desc: string,
    color: string,
    maxKills?: number,
    stunReason?: Wave23EffectMeta['stunReason'],
    summonId?: CharacterId
  ): AbilityDefinition => {
    const id = `w23_${s.id}_${suffix}`;
    WAVE23_ABILITY_EFFECTS[id] = {
      kind,
      maxKills,
      stunReason,
      summonId,
      duration: kind === 'astral_sanctuary_wall' || kind === 'zenith_rift_stride' ? 4 : 3,
    };
    return {
      id,
      name,
      japaneseTag: s.jpTag,
      description: desc,
      cost,
      cooldownTurns: cd,
      targetType: TARGET_FOR_KIND[kind],
      range: kind === 'instant_stasis' || kind === 'instant_summon' ? 0 : 7,
      accentColor: color,
      vfxType: vfx,
    };
  };

  WAVE23_CHARACTERS[s.id] = {
    id: s.id,
    name: s.name,
    title: s.title,
    series: s.series,
    themeColor: s.themeColor,
    glowColor: `${s.themeColor}88`,
    quote: s.quote,
    moveProfileLabel: MOVE_LABELS[s.move],
    movePattern: s.move as MovePattern,
    fenProxy: s.fenProxy,
    maxStepRange: 7,
    abilities: [
      mk('sig', s.sigName, 5, 3, s.sigKind, s.sigVfx, 'Geniş tutulma dalgasıyla 5 rakibi siler ve Tutulma Rünü bırakır.', s.themeColor, 5, 'eclipse_bind'),
      mk('def', s.defName, 3, 2, s.defKind, s.defVfx, 'Astral Burç kurar: dostlara arınma, +1 kalkan ve +2 CE; rakibe staz.', s.accent2, undefined, 'bulwark_stasis'),
      mk('rift', s.riftName, 4, 3, s.riftKind, s.riftVfx, '5×5 gerçeklik çatlağı veya özel teknikle rakipleri biçer ve kilitler.', s.themeColor, 4, 'eclipse_bind', s.summonId),
      mk('ult', s.ultName, 4, 3, s.ultKind, s.ultVfx, 'Zenith sıçrayışı (Astral Burç bırakır + 3 rakip siler) veya final hamlesi.', s.accent2, 3, 'bulwark_stasis', s.summonId),
    ],
  };
  WAVE23_CHARACTER_IDS.push(s.id);
  WAVE23_SURVIVAL_IDS.push(s.id);
  WAVE23_BOSS_WEIGHT_IDS.push(s.id);
}

export const WAVE23_PRESETS: LayoutPreset[] = [
  {
    id: 'wave23_anime_980',
    name: 'Dalga 23 Anime 980+: Goku, Vegeta, Luffy, Ichigo & Gojo',
    description: '980+ Aşkın Sonsuzluk anime efsaneleri tam siyah orduya karşı!',
    boardThemeId: 'imperial_crimson',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'vegeta_omni_ego_980' },
      b1: { kind: 'anime', color: 'w', characterId: 'luffy_sun_god_980' },
      c1: { kind: 'anime', color: 'w', characterId: 'ichigo_mugetsu_980' },
      d1: { kind: 'anime', color: 'w', characterId: 'goku_true_omni_980' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'naruto_rikudo_980' },
      g1: { kind: 'anime', color: 'w', characterId: 'sasuke_indra_980' },
      h1: { kind: 'anime', color: 'w', characterId: 'gojo_beyond_980' },
      c3: { kind: 'anime', color: 'w', characterId: 'sukuna_heian_980' },
      f3: { kind: 'anime', color: 'w', characterId: 'rimuru_akashic_980' },
    },
  },
  {
    id: 'wave23_cosmic_980',
    name: 'Dalga 23 Kozmik 980+: Lucifer, Michael, Presence & God Doom',
    description: 'DC ve Marvel kozmik varlıklarının aşkın çarpışması!',
    boardThemeId: 'astral_nebula',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'michael_demiurgos_980' },
      b1: { kind: 'anime', color: 'w', characterId: 'presence_source_980' },
      c1: { kind: 'anime', color: 'w', characterId: 'cas_thought_980' },
      d1: { kind: 'anime', color: 'w', characterId: 'lucifer_morningstar_980' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'dr_manhattan_980' },
      g1: { kind: 'anime', color: 'w', characterId: 'darkest_knight_980' },
      h1: { kind: 'anime', color: 'w', characterId: 'god_doom_980' },
      c3: { kind: 'anime', color: 'w', characterId: 'knull_abyss_980' },
      f3: { kind: 'anime', color: 'w', characterId: 'galactus_lifebringer_980' },
    },
  },
  {
    id: 'wave23_souls_980',
    name: 'Dalga 23 Oyun & Souls 980+: Kratos, Doom Slayer, Dante & Radahn',
    description: 'Elden Ring, God of War, DOOM ve DMC zirvesi!',
    boardThemeId: 'eternal_jade',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'doom_slayer_980' },
      b1: { kind: 'anime', color: 'w', characterId: 'dante_sdt_980' },
      c1: { kind: 'anime', color: 'w', characterId: 'vergil_sdt_980' },
      d1: { kind: 'anime', color: 'w', characterId: 'kratos_hope_980' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'sephiroth_safer_980' },
      g1: { kind: 'anime', color: 'w', characterId: 'radahn_consort_980' },
      h1: { kind: 'anime', color: 'w', characterId: 'maliketh_death_980' },
      c3: { kind: 'anime', color: 'w', characterId: 'marika_eternal_980' },
      f3: { kind: 'anime', color: 'w', characterId: 'isshin_saint_980' },
    },
  },
  {
    id: 'wave23_scp_980',
    name: 'Dalga 23 SCP & Korku 980+: Scarlet King, 3812, Yog-Sothoth & Swann',
    description: 'Kozmik korku ve anlatı bozan SCP ordusu!',
    boardThemeId: 'imperial_crimson',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'scp_3812_ascend_980' },
      b1: { kind: 'anime', color: 'w', characterId: 'scp_6820_adapt_980' },
      c1: { kind: 'anime', color: 'w', characterId: 'yog_sothoth_980' },
      d1: { kind: 'anime', color: 'w', characterId: 'scarlet_king_980' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'scp_001_swann_980' },
      g1: { kind: 'anime', color: 'w', characterId: 'scp_001_gate_980' },
      h1: { kind: 'anime', color: 'w', characterId: 'gabriel_mandela_980' },
      c3: { kind: 'anime', color: 'w', characterId: 'backrooms_entity_980' },
      f3: { kind: 'anime', color: 'w', characterId: 'slenderman_void_980' },
    },
  },
  {
    id: 'wave23_myth_980',
    name: 'Dalga 23 Mitoloji 980+: Zeus, Poseidon, Hades, Shiva & Wukong',
    description: 'Dünya mitolojilerinin 980+ panteonu!',
    boardThemeId: 'eternal_jade',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'poseidon_tide_980' },
      b1: { kind: 'anime', color: 'w', characterId: 'hades_underworld_980' },
      c1: { kind: 'anime', color: 'w', characterId: 'shiva_tandava_980' },
      d1: { kind: 'anime', color: 'w', characterId: 'zeus_olympus_980' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'kali_mahakali_980' },
      g1: { kind: 'anime', color: 'w', characterId: 'sun_wukong_buddha_980' },
      h1: { kind: 'anime', color: 'w', characterId: 'chronos_titan_980' },
      c3: { kind: 'anime', color: 'w', characterId: 'nyx_primordial_980' },
      f3: { kind: 'anime', color: 'w', characterId: 'horus_solar_980' },
    },
  },
  {
    id: 'wave23_apex_980',
    name: 'Dalga 23 980+ Aşkın Sonsuzluk: Infinity Sovereign & Zirve Kadro',
    description: '980+ Aşkın Sonsuzluk final kadrosu!',
    boardThemeId: 'astral_nebula',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'alien_x_omni_980' },
      b1: { kind: 'anime', color: 'w', characterId: 'unicron_chaos_980' },
      c1: { kind: 'anime', color: 'w', characterId: 'emperor_mankind_980' },
      d1: { kind: 'anime', color: 'w', characterId: 'infinity_sovereign_980' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'shade_lord_980' },
      g1: { kind: 'anime', color: 'w', characterId: 'yukari_boundary_980' },
      h1: { kind: 'anime', color: 'w', characterId: 'steve_creative_980' },
      c3: { kind: 'anime', color: 'w', characterId: 'nkg_nightmare_980' },
      f3: { kind: 'anime', color: 'w', characterId: 'reimu_fantasy_980' },
    },
  },
];
