import type {
  AbilityDefinition,
  AnimeCharacter,
  BoardPlacementMap,
  CharacterId,
  LayoutPreset,
  MovePattern,
} from './types';

export type Wave22EffectKind =
  | 'singularity_nova'
  | 'sovereign_citadel'
  | 'chrono_abyss_collapse'
  | 'omega_horizon_blink'
  | 'infinity_cataclysm'
  | 'apex_aegis_dome'
  | 'eclipse_rift_pull'
  | 'transcend_warp'
  | 'chain_lightning'
  | 'swap_strike'
  | 'ray_3hit'
  | 'instant_stasis'
  | 'instant_summon'
  | 'enemy_seal';

export interface Wave22EffectMeta {
  kind: Wave22EffectKind;
  maxKills?: number;
  stunReason?: 'singularity_bind' | 'citadel_freeze' | 'infinity_lock' | 'dome_stasis';
  summonId?: CharacterId;
  duration?: number;
}

export const WAVE22_ABILITY_EFFECTS: Record<string, Wave22EffectMeta> = {};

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
  | 'singularity_lance_move'
  | 'citadel_wraith_move'
  | 'sovereign_crown_move'
  | 'absolute_apex_move';

const MOVE_LABELS: Record<MoveChoice, string> = {
  singularity_lance_move: 'Tekillik Mızrağı (Tam Düz + Tam Çapraz + At + Zebra)',
  citadel_wraith_move: 'Kale Hayaleti (6 Çapraz + 6 Düz + Deve + Dabbaba)',
  sovereign_crown_move: 'Egemen Tacı (Tam Çapraz + Tam Düz + At + Alfil)',
  absolute_apex_move: 'Mutlak Zirve (Tam Düz + Tam Çapraz + At + Alfil + Dabbaba + Zebra)',
};

const TARGET_FOR_KIND: Record<Wave22EffectKind, AbilityDefinition['targetType']> = {
  singularity_nova: 'empty_square',
  sovereign_citadel: 'empty_square',
  chrono_abyss_collapse: 'empty_square',
  omega_horizon_blink: 'empty_square',
  infinity_cataclysm: 'empty_square',
  apex_aegis_dome: 'empty_square',
  eclipse_rift_pull: 'empty_square',
  transcend_warp: 'empty_square',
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
  sigKind: Wave22EffectKind;
  sigVfx: AbilityDefinition['vfxType'];
  defName: string;
  defKind: Wave22EffectKind;
  defVfx: AbilityDefinition['vfxType'];
  riftName: string;
  riftKind: Wave22EffectKind;
  riftVfx: AbilityDefinition['vfxType'];
  ultName: string;
  ultKind: Wave22EffectKind;
  ultVfx: AbilityDefinition['vfxType'];
  summonId?: CharacterId;
}

const SEEDS: SeedEntry[] = [
  // === PACK 1: Anime & Manga Aşkınları (10) ===
  {
    id: 'saitama_limitless_920', name: 'Saitama (Limitless 920+)', title: 'Sınırsız Ciddi Yumruk · 1× Diriliş',
    series: 'Anime · One Punch Man · 920+', themeColor: '#fde047', accent2: '#ef4444',
    quote: 'Tek bir ciddi yumruk yeter—evrenler bile sarsılır!', move: 'singularity_lance_move', fenProxy: 'q', jpTag: '限界突破',
    sigName: 'Sıfır Tekillik Yumruğu', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Mutlak Kayıtsızlık Kalkanı', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Ciddi Masa Çöküşü', riftKind: 'chrono_abyss_collapse', riftVfx: 'chrono_abyss_burst',
    ultName: 'Jüpiter Hapşırığı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'garou_zero_920', name: 'Garou (Zero 920+)', title: 'Sıfır Noktası Kozmik Korku · 1× Diriliş',
    series: 'Anime · One Punch Man · 920+', themeColor: '#c084fc', accent2: '#38bdf8',
    quote: 'Her hareketini kopyalayıp tekillikte aşacağım!', move: 'citadel_wraith_move', fenProxy: 'q', jpTag: '零点恐怖',
    sigName: 'Nükleer Fisyon Yıldızı', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Kozmik Portal Kubbesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Gamma Işın Yarığı', riftKind: 'chrono_abyss_collapse', riftVfx: 'chrono_abyss_burst',
    ultName: 'Zaman Modu Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'mob_psycho_920', name: 'Shigeo Mob (???% 920+)', title: 'Bilinmeyen Psişik Tekillik · 1× Diriliş',
    series: 'Anime · Mob Psycho · 920+', themeColor: '#38bdf8', accent2: '#f472b6',
    quote: 'Duygularım taşarsa tahta kendini tutamaz!', move: 'sovereign_crown_move', fenProxy: 'b', jpTag: '未知領域',
    sigName: 'Psişik Tekillik Dalgası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Ruh Bariyeri Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Telekinetik Çöküş', riftKind: 'chrono_abyss_collapse', riftVfx: 'chrono_abyss_burst',
    ultName: 'Aşkın Psişik Uçuş', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'gilgamesh_ea_920', name: 'Gilgamesh (CCC Ea 920+)', title: 'Yaratılış Kılıcı Enuma Elish · 1× Diriliş',
    series: 'Anime · Fate · 920+', themeColor: '#fbbf24', accent2: '#dc2626',
    quote: 'Uruk hazinesi tüm boyutları yaran tekilliktir!', move: 'absolute_apex_move', fenProxy: 'q', jpTag: '乖離剣',
    sigName: 'Enuma Elish Tekilliği', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Babil Altın Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Babil Kapısı Yağmuru', riftKind: 'chain_lightning', riftVfx: 'infinity_nova_burst',
    ultName: 'Kralın Zirve Stazı', ultKind: 'instant_stasis', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'saber_excalibur_920', name: 'Artoria (Avalon 920+)', title: 'Kutsal Kın Mutlak Savunması · 1× Diriliş',
    series: 'Anime · Fate · 920+', themeColor: '#fde047', accent2: '#38bdf8',
    quote: 'Avalon’un ışığı altında hiçbir karanlık duramaz!', move: 'sovereign_crown_move', fenProxy: 'q', jpTag: '約束勝利',
    sigName: 'Excalibur Işık Novası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Avalon Egemen Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Kutsal Işın Kesişi', riftKind: 'ray_3hit', riftVfx: 'infinity_nova_burst',
    ultName: 'Şövalye Ufuk Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'aizen_transcend_920', name: 'Sōsuke Aizen (Hōgyoku 920+)', title: 'Mutlak Hipnoz Tekilliği · 1× Diriliş',
    series: 'Anime · Bleach · 920+', themeColor: '#a855f7', accent2: '#f8fafc',
    quote: 'Ne zamandan beri oyunun başında olduğunu sanıyordun?', move: 'citadel_wraith_move', fenProxy: 'q', jpTag: '鏡花水月',
    sigName: 'Hado 99 Goryūtenmetsu', sigKind: 'chrono_abyss_collapse', sigVfx: 'chrono_abyss_burst',
    defName: 'Hōgyoku İllüzyon Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Kurohitsugi Mührü', riftKind: 'enemy_seal', riftVfx: 'eclipse_rift_wave',
    ultName: 'Kyōka Suigetsu Yer Değişimi', ultKind: 'swap_strike', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'yhwach_almighty_920', name: 'Yhwach (Almighty 920+)', title: 'Her Şeyi Gören Gelecek · 1× Diriliş',
    series: 'Anime · Bleach · 920+', themeColor: '#e2e8f0', accent2: '#09090b',
    quote: 'Bütün gelecekleri gördüm ve senin matını seçtim.', move: 'absolute_apex_move', fenProxy: 'q', jpTag: '全知全能',
    sigName: 'Almighty Kader Çöküşü', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Wandenreich Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Ruh Kralı Gölgesi', riftKind: 'instant_summon', riftVfx: 'apex_dome_pulse', summonId: 'void_shade',
    ultName: 'Gelecek Stazı', ultKind: 'instant_stasis', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'madara_infinite_920', name: 'Madara (Sonsuz Tsukuyomi 920+)', title: 'Rinne Sharingan Ay İlahı · 1× Diriliş',
    series: 'Anime · Naruto · 920+', themeColor: '#ef4444', accent2: '#c084fc',
    quote: 'Gerçekliği kendi rüyamla yeniden yazacağım.', move: 'singularity_lance_move', fenProxy: 'r', jpTag: '無限月読',
    sigName: 'Çifte Göktaşı Tekilliği', sigKind: 'chrono_abyss_collapse', sigVfx: 'chrono_abyss_burst',
    defName: 'Kusursuz Susanoo Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Limbo Gölge Çağrısı', riftKind: 'instant_summon', riftVfx: 'transcend_warp_arc', summonId: 'void_shade',
    ultName: 'Sonsuz Tsukuyomi', ultKind: 'instant_stasis', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'kaguya_rabbit_920', name: 'Kaguya Ōtsutsuki (920+)', title: 'Chakra Atası & Boyut Anası · 1× Diriliş',
    series: 'Anime · Naruto · 920+', themeColor: '#f8fafc', accent2: '#ef4444',
    quote: 'Tüm chakra benimle başladı ve bana dönecek.', move: 'sovereign_crown_move', fenProxy: 'q', jpTag: '始祖姫',
    sigName: 'Genişleyen Hakikat Küresi', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Buz Boyutu Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Amenominaka Sıçrayışı', riftKind: 'omega_horizon_blink', riftVfx: 'omega_horizon_flash',
    ultName: 'Seksen Tanrı Yumruğu', ultKind: 'ray_3hit', ultVfx: 'infinity_nova_burst',
  },
  {
    id: 'hashirama_sage_920', name: 'Hashirama Senju (920+)', title: 'Shinobi Tanrısı Sage Mode · 1× Diriliş',
    series: 'Anime · Naruto · 920+', themeColor: '#22c55e', accent2: '#fbbf24',
    quote: 'İrade ateşi bin kollu heykelden bile yücedir!', move: 'citadel_wraith_move', fenProxy: 'r', jpTag: '仙法木遁',
    sigName: 'Bin Elli Buda Dalgası', sigKind: 'chrono_abyss_collapse', sigVfx: 'chrono_abyss_burst',
    defName: 'Kapı Mühür Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Doğa Çiçekleri Mührü', riftKind: 'enemy_seal', riftVfx: 'apex_dome_pulse',
    ultName: 'Kızıl Beş Kapı Stazı', ultKind: 'instant_stasis', ultVfx: 'omega_horizon_flash',
  },

  // === PACK 2: DC & Marvel Kozmik Zirve (10) ===
  {
    id: 'beyonder_supreme_920', name: 'Pre-Retcon Beyonder (920+)', title: 'Ötesi’nin Mutlak Efendisi · 1× Diriliş',
    series: 'Marvel Comics · 920+', themeColor: '#e2e8f0', accent2: '#38bdf8',
    quote: 'Bütün çoklu evren benim elimde bir okyanus damlası.', move: 'absolute_apex_move', fenProxy: 'q', jpTag: '超越者',
    sigName: 'Beyonder Tekillik Dalgası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Battleworld Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Gerçeklik Silme Çöküşü', riftKind: 'chrono_abyss_collapse', riftVfx: 'chrono_abyss_burst',
    ultName: 'Evren Ötesi Sıçrayış', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'toaa_radiant_920', name: 'The One Above All (920+)', title: 'Marvel’ın Yüce Yaratıcısı · 1× Diriliş',
    series: 'Marvel Comics · 920+', themeColor: '#fef08a', accent2: '#f59e0b',
    quote: 'En güçlü silah her zaman sevgi ve bilgeliktir.', move: 'absolute_apex_move', fenProxy: 'q', jpTag: '至高神',
    sigName: 'Yaratılış Işığı Novası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Mutlak Altın Kale', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Sonsuz Evren Mührü', riftKind: 'enemy_seal', riftVfx: 'sovereign_bastion_pulse',
    ultName: 'Zaman Üstü Hüküm', ultKind: 'instant_stasis', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'living_tribunal_920', name: 'Living Tribunal (920+)', title: 'Üç Yüzlü Kozmik Yargıç · 1× Diriliş',
    series: 'Marvel Comics · 920+', themeColor: '#fbbf24', accent2: '#60a5fa',
    quote: 'Kozmik denge bozulduğunda hüküm kesindir.', move: 'sovereign_crown_move', fenProxy: 'q', jpTag: '生命審判',
    sigName: 'Üçlü Yargı Tekilliği', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Mahkeme Kubbe Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Denge Zinciri', riftKind: 'chain_lightning', riftVfx: 'infinity_nova_burst',
    ultName: 'Kozmik İnfaz Çöküşü', ultKind: 'chrono_abyss_collapse', ultVfx: 'chrono_abyss_burst',
  },
  {
    id: 'eternity_cosmic_920', name: 'Eternity (920+)', title: 'Zaman & Varlığın Kendisi · 1× Diriliş',
    series: 'Marvel Comics · 920+', themeColor: '#38bdf8', accent2: '#a855f7',
    quote: 'Bütün yıldızlar ve nefesler içimde akar.', move: 'singularity_lance_move', fenProxy: 'q', jpTag: '永遠宇宙',
    sigName: 'Galaktik Zaman Novası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Ebediyet Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Zaman Uçurumu', riftKind: 'chrono_abyss_collapse', riftVfx: 'chrono_abyss_burst',
    ultName: 'Evrensel Ufuk Adımı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'infinity_cosmic_920', name: 'Infinity (920+)', title: 'Sonsuz Mekânın Egemen Kraliçesi · 1× Diriliş',
    series: 'Marvel Comics · 920+', themeColor: '#22d3ee', accent2: '#f472b6',
    quote: 'Mekânın sınırı yoksa kaçışın da yoktur.', move: 'citadel_wraith_move', fenProxy: 'b', jpTag: '無限空間',
    sigName: 'Mekân Bükülme Novası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Boyutsal Kubbe Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Boyut Takası', riftKind: 'swap_strike', riftVfx: 'transcend_warp_arc',
    ultName: 'Sonsuzluk Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'molecule_man_920', name: 'Molecule Man (920+)', title: 'Her Molekülün Mutlak Hâkimi · 1× Diriliş',
    series: 'Marvel Comics · 920+', themeColor: '#c084fc', accent2: '#34d399',
    quote: 'Bu tahtayı atomlarına ayırıp yeniden dizebilirim.', move: 'singularity_lance_move', fenProxy: 'q', jpTag: '分子支配',
    sigName: 'Atomik Çöküş Novası', sigKind: 'chrono_abyss_collapse', sigVfx: 'chrono_abyss_burst',
    defName: 'Kuantum Bağ Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Moleküler Kilit', riftKind: 'enemy_seal', riftVfx: 'eclipse_rift_wave',
    ultName: 'Evren Kutu Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'white_phoenix_920', name: 'White Phoenix of the Crown (920+)', title: 'Beyaz Sıcak Oda Hükümdarı · 1× Diriliş',
    series: 'Marvel Comics · 920+', themeColor: '#f8fafc', accent2: '#fde047',
    quote: 'Küllerimden doğan ışık bütün evrenleri ısıtır.', move: 'sovereign_crown_move', fenProxy: 'q', jpTag: '白鳳王冠',
    sigName: 'Taç Alevi Tekilliği', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Beyaz Oda Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Yeniden Doğuş Çöküşü', riftKind: 'chrono_abyss_collapse', riftVfx: 'chrono_abyss_burst',
    ultName: 'Anka Ufuk Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'anti_monitor_920', name: 'Anti-Monitor (COIE 920+)', title: 'Antimadde Sonsuz Kriz Efendisi · 1× Diriliş',
    series: 'DC Comics · 920+', themeColor: '#ef4444', accent2: '#38bdf8',
    quote: 'Pozitif evrenlerin son kırıntısını bile sileceğim!', move: 'citadel_wraith_move', fenProxy: 'r', jpTag: '反物質王',
    sigName: 'Antimadde Dalgası', sigKind: 'chrono_abyss_collapse', sigVfx: 'chrono_abyss_burst',
    defName: 'Qward Antimadde Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Kriz Işını', riftKind: 'ray_3hit', riftVfx: 'infinity_nova_burst',
    ultName: 'Gölge İblis Çağrısı', ultKind: 'instant_summon', ultVfx: 'eclipse_rift_wave', summonId: 'void_shade',
  },
  {
    id: 'superboy_prime_920', name: 'Superboy-Prime (920+)', title: 'Gerçekliği Yumruklayan Çelik · 1× Diriliş',
    series: 'DC Comics · 920+', themeColor: '#3b82f6', accent2: '#ef4444',
    quote: 'Tek bir yumrukla bütün sürekliliği kıracağım!', move: 'singularity_lance_move', fenProxy: 'q', jpTag: '現実破壊',
    sigName: 'Retcon Yumruğu', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Güneş Zırhı Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Isı Görüşü Kesişi', riftKind: 'ray_3hit', riftVfx: 'infinity_nova_burst',
    ultName: 'Zaman Duvarı Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'spectre_wrath_920', name: 'The Spectre (920+)', title: 'İlahi İntikamın Ruhu · 1× Diriliş',
    series: 'DC Comics · 920+', themeColor: '#22c55e', accent2: '#f8fafc',
    quote: 'Karanlık adaletten kaçacak tek kare yok.', move: 'sovereign_crown_move', fenProxy: 'b', jpTag: '神罰霊',
    sigName: 'İntikam Tekilliği', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Yargı Kubbe Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Ruh Mührü', riftKind: 'enemy_seal', riftVfx: 'sovereign_bastion_pulse',
    ultName: 'Yüce Hüküm Stazı', ultKind: 'instant_stasis', ultVfx: 'omega_horizon_flash',
  },

  // === PACK 3: Oyun, Souls & RPG İlahları (10) ===
  {
    id: 'malenia_goddess_920', name: 'Malenia (Goddess of Rot 920+)', title: 'Kızıl Çürüme Tanrıçası · 1× Diriliş',
    series: 'Elden Ring · 920+', themeColor: '#f43f5e', accent2: '#fbbf24',
    quote: 'Ben Miquella’nın kılıcıyım ve hiç yenilgi tatmadım.', move: 'singularity_lance_move', fenProxy: 'q', jpTag: '腐敗女神',
    sigName: 'Waterfowl Dansı Tekilliği', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Kızıl Çiçek Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Scarlet Aeonia Çöküşü', riftKind: 'chrono_abyss_collapse', riftVfx: 'chrono_abyss_burst',
    ultName: 'Kelebek Ufuk Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'radagon_golden_920', name: 'Radagon of Golden Order (920+)', title: 'Altın Düzenin Çekici · 1× Diriliş',
    series: 'Elden Ring · 920+', themeColor: '#fbbf24', accent2: '#ef4444',
    quote: 'Kırılan yüzüğü çekiç darbelerimle yeniden döveceğim.', move: 'citadel_wraith_move', fenProxy: 'r', jpTag: '黄金律',
    sigName: 'Altın Çekiç Tekilliği', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Erdtree Mühür Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Kutsal Işık Zinciri', riftKind: 'chain_lightning', riftVfx: 'infinity_nova_burst',
    ultName: 'Altın Staz', ultKind: 'instant_stasis', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'elden_beast_920', name: 'Elden Beast (920+)', title: 'Büyük İradenin Yıldız Canavarı · 1× Diriliş',
    series: 'Elden Ring · 920+', themeColor: '#fde047', accent2: '#38bdf8',
    quote: 'Karanlıkta yüzen altın takımyıldız benim kalbimdir.', move: 'sovereign_crown_move', fenProxy: 'q', jpTag: 'エルデ獣',
    sigName: 'Elden Yıldızları Novası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Kozmik Su Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Altın Dalga Çöküşü', riftKind: 'chrono_abyss_collapse', riftVfx: 'chrono_abyss_burst',
    ultName: 'Yıldız Ufuk Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'bayle_dread_920', name: 'Bayle the Dread (920+)', title: 'Korkunç Ejderha Lordu · 1× Diriliş',
    series: 'Elden Ring · 920+', themeColor: '#f97316', accent2: '#ef4444',
    quote: 'Lanet olsun sana Bayle—külleri alevle yutarım!', move: 'citadel_wraith_move', fenProxy: 'r', jpTag: '暴竜ベール',
    sigName: 'Alevli Şimşek Novası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Zirve Kor Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Ejderha Nefesi Işını', riftKind: 'ray_3hit', riftVfx: 'eclipse_rift_wave',
    ultName: 'Gökyüzü Çöküşü', ultKind: 'chrono_abyss_collapse', ultVfx: 'chrono_abyss_burst',
  },
  {
    id: 'messmer_abyss_920', name: 'Messmer the Impaler (920+)', title: 'Gölge Diyarının Kazıklayanı · 1× Diriliş',
    series: 'Elden Ring · 920+', themeColor: '#dc2626', accent2: '#09090b',
    quote: 'Işıktan yoksun olan herkes alevimle yanacak.', move: 'singularity_lance_move', fenProxy: 'q', jpTag: '串刺し公',
    sigName: 'Kara Alev Tekilliği', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Gölge Kale Mührü', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Yılan Çöküşü', riftKind: 'chrono_abyss_collapse', riftVfx: 'chrono_abyss_burst',
    ultName: 'Mızrak Ufuk Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'gael_darksoul_920', name: 'Slave Knight Gael (920+)', title: 'Karanlık Ruhun Son Taşıyıcısı · 1× Diriliş',
    series: 'Dark Souls · 920+', themeColor: '#ef4444', accent2: '#94a3b8',
    quote: 'Ver onu bana… o karanlık ruhu!', move: 'singularity_lance_move', fenProxy: 'q', jpTag: '奴隷騎士',
    sigName: 'Karanlık Ruh Tekilliği', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Küller Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Şimşek Pelerini Zinciri', riftKind: 'chain_lightning', riftVfx: 'infinity_nova_burst',
    ultName: 'Zaman Sonu Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'midir_darkeater_920', name: 'Darkeater Midir (920+)', title: 'Uçurum Yutan Ejderha · 1× Diriliş',
    series: 'Dark Souls · 920+', themeColor: '#a855f7', accent2: '#ec4899',
    quote: 'Uçurumun karanlığını yuttum, şimdi ışığı söndürürüm.', move: 'citadel_wraith_move', fenProxy: 'r', jpTag: '闇喰らい',
    sigName: 'Uçurum Lazeri Çöküşü', sigKind: 'chrono_abyss_collapse', sigVfx: 'chrono_abyss_burst',
    defName: 'Ejderha Pulu Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Karanlık Işın Kesişi', riftKind: 'ray_3hit', riftVfx: 'eclipse_rift_wave',
    ultName: 'İnsanlık Sürüsü', ultKind: 'instant_summon', ultVfx: 'apex_dome_pulse', summonId: 'void_shade',
  },
  {
    id: 'ludwig_moonlight_920', name: 'Ludwig (Holy Blade 920+)', title: 'Ay Işığının Kutsal Şövalyesi · 1× Diriliş',
    series: 'Bloodborne · 920+', themeColor: '#22d3ee', accent2: '#e2e8f0',
    quote: 'Ah, rehberim ay ışığı… başından beri yanımdaydın.', move: 'sovereign_crown_move', fenProxy: 'b', jpTag: '月光聖剣',
    sigName: 'Ay Işığı Kılıç Dalgası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Avcı Şapel Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Ay Kesişi Işını', riftKind: 'ray_3hit', riftVfx: 'infinity_nova_burst',
    ultName: 'Kutsal Atılış', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'kos_orphan_920', name: 'Orphan of Kos (920+)', title: 'Kıyıdaki Kozmik Yetim · 1× Diriliş',
    series: 'Bloodborne · 920+', themeColor: '#f472b6', accent2: '#38bdf8',
    quote: 'Okyanusun ağlayışı fırtınayı ve yıldırımı çağırır.', move: 'citadel_wraith_move', fenProxy: 'n', jpTag: 'ゴース遺子',
    sigName: 'Kıyı Yıldırımı Çöküşü', sigKind: 'chrono_abyss_collapse', sigVfx: 'chrono_abyss_burst',
    defName: 'Rüya Sahili Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Şimşek Zinciri', riftKind: 'chain_lightning', riftVfx: 'infinity_nova_burst',
    ultName: 'Frenzy Mührü', ultKind: 'enemy_seal', ultVfx: 'eclipse_rift_wave',
  },
  {
    id: 'gehr_hunter_920', name: 'Gehrman (First Hunter 920+)', title: 'İlk Avcı & Ay Tırpanı · 1× Diriliş',
    series: 'Bloodborne · 920+', themeColor: '#cbd5e1', accent2: '#38bdf8',
    quote: 'Bu gece Gehrman da ava katılıyor.', move: 'singularity_lance_move', fenProxy: 'b', jpTag: '最初の狩人',
    sigName: 'Ay Tırpanı Tekilliği', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Avcı Rüyası Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Gümüş Kurşun Mührü', riftKind: 'enemy_seal', riftVfx: 'sovereign_bastion_pulse',
    ultName: 'Gölge Adım Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },

  // === PACK 4: SCP, Lovecraft & Analog Korku (10) ===
  {
    id: 'azathoth_waking_920', name: 'Azathoth (Waking 920+)', title: 'Uyanan Kör İdiot Tanrı · 1× Diriliş',
    series: 'SCP & Lovecraft · 920+', themeColor: '#a855f7', accent2: '#f43f5e',
    quote: 'Gözlerimi açarsam tüm evrenler rüyadan silinir.', move: 'absolute_apex_move', fenProxy: 'q', jpTag: '原初混沌',
    sigName: 'Kaos Tekillik Novası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Dış Tanrı Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Rüya Çöküşü', riftKind: 'chrono_abyss_collapse', riftVfx: 'chrono_abyss_burst',
    ultName: 'Evrensel Uyanış Stazı', ultKind: 'instant_stasis', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'nyarlathotep_crawl_920', name: 'Nyarlathotep (920+)', title: 'Sürünen Kaos & Bin Yüz · 1× Diriliş',
    series: 'SCP & Lovecraft · 920+', themeColor: '#ef4444', accent2: '#09090b',
    quote: 'Bin farklı surette her satranç tahtasına fısıldarım.', move: 'citadel_wraith_move', fenProxy: 'q', jpTag: '這い寄る混沌',
    sigName: 'Kara Firavun Çöküşü', sigKind: 'chrono_abyss_collapse', sigVfx: 'chrono_abyss_burst',
    defName: 'Kaos Maskesi Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Suret Takası', riftKind: 'swap_strike', riftVfx: 'eclipse_rift_wave',
    ultName: 'Delilik Mührü', ultKind: 'enemy_seal', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'cthulhu_rlyeh_920', name: 'Cthulhu (R’lyeh 920+)', title: 'Derinlerde Bekleyen Kadim · 1× Diriliş',
    series: 'SCP & Lovecraft · 920+', themeColor: '#10b981', accent2: '#0e7490',
    quote: 'R’lyeh yükseldiğinde tahta sular altında kalır.', move: 'sovereign_crown_move', fenProxy: 'r', jpTag: '深淵支配',
    sigName: 'Derin Deniz Tekilliği', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'R’lyeh Taş Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Derin Çağrı', riftKind: 'instant_summon', riftVfx: 'apex_dome_pulse', summonId: 'void_shade',
    ultName: 'Uykudan Uyanış Stazı', ultKind: 'instant_stasis', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'hastur_yellow_920', name: 'Hastur (King in Yellow 920+)', title: 'Sarı Kral & Carcosa Hükümdarı · 1× Diriliş',
    series: 'SCP & Lovecraft · 920+', themeColor: '#fde047', accent2: '#78350f',
    quote: 'Carcosa’da kara yıldızlar doğduğunda oyun biter.', move: 'sovereign_crown_move', fenProxy: 'b', jpTag: '黄衣の王',
    sigName: 'Carcosa Tekillik Novası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Sarı İşaret Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Sarı İşaret Mührü', riftKind: 'enemy_seal', riftVfx: 'sovereign_bastion_pulse',
    ultName: 'Kara Yıldız Çöküşü', ultKind: 'chrono_abyss_collapse', ultVfx: 'chrono_abyss_burst',
  },
  {
    id: 'shub_niggurath_920', name: 'Shub-Niggurath (920+)', title: 'Bin Yavrulu Kara Keçi · 1× Diriliş',
    series: 'SCP & Lovecraft · 920+', themeColor: '#4ade80', accent2: '#09090b',
    quote: 'Ormanın gölgesinden bitmeyen sürüler doğar.', move: 'citadel_wraith_move', fenProxy: 'r', jpTag: '黒山羊',
    sigName: 'Kara Orman Çöküşü', sigKind: 'chrono_abyss_collapse', sigVfx: 'chrono_abyss_burst',
    defName: 'Kök Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Bin Yavru Çağrısı', riftKind: 'instant_summon', riftVfx: 'transcend_warp_arc', summonId: 'void_shade',
    ultName: 'Karanlık Sıçrayış', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'scp_3125_fifth_920', name: 'SCP-3125 (Fifthist 920+)', title: 'Beşinci Boyut Fikir Canavarı · 1× Diriliş',
    series: 'SCP & Lovecraft · 920+', themeColor: '#ec4899', accent2: '#a855f7',
    quote: 'Beni anladığın anda aklının tüm kareleri silinir.', move: 'singularity_lance_move', fenProxy: 'b', jpTag: '第五概念',
    sigName: 'Beşinci Fikir Tekilliği', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Antimemetik Kale', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Hafıza Silme Mührü', riftKind: 'enemy_seal', riftVfx: 'eclipse_rift_wave',
    ultName: 'Zihin Çöküşü', ultKind: 'chrono_abyss_collapse', ultVfx: 'chrono_abyss_burst',
  },
  {
    id: 'scp_2747_anafabula_920', name: 'SCP-2747 (Anafabula 920+)', title: 'Anlatı Yutan Anti-Hikâye · 1× Diriliş',
    series: 'SCP & Lovecraft · 920+', themeColor: '#f43f5e', accent2: '#09090b',
    quote: 'Yedi işaret belirdiğinde bu hikâye tamamen silinir.', move: 'absolute_apex_move', fenProxy: 'q', jpTag: '反物語',
    sigName: 'Yedi İşaret Tekilliği', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Boş Sayfa Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Anlatı Silme Çöküşü', riftKind: 'chrono_abyss_collapse', riftVfx: 'chrono_abyss_burst',
    ultName: 'Meta Sıçrayış', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'scp_173_koitern_920', name: 'Koitern (SCP-173 Prime 920+)', title: 'Göz Kırpma Kadar Hızlı İnfaz · 1× Diriliş',
    series: 'SCP & Lovecraft · 920+', themeColor: '#fbbf24', accent2: '#78716c',
    quote: 'Tek bir an gözlerini ayırma…', move: 'citadel_wraith_move', fenProxy: 'n', jpTag: '瞬殺彫刻',
    sigName: 'Anlık Kırılma Sıçrayışı', sigKind: 'omega_horizon_blink', sigVfx: 'omega_horizon_flash',
    defName: 'Beton Anıt Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Kör Nokta Takası', riftKind: 'swap_strike', riftVfx: 'transcend_warp_arc',
    ultName: 'Mutlak Göz Kırpma Stazı', ultKind: 'instant_stasis', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'scp_343_creator_920', name: 'SCP-343 (Architect 920+)', title: 'Sakin Mimar & Mutlak Yaratıcı · 1× Diriliş',
    series: 'SCP & Lovecraft · 920+', themeColor: '#fef08a', accent2: '#e2e8f0',
    quote: 'Her şey olacağı gibi olur, sadece gülümse.', move: 'sovereign_crown_move', fenProxy: 'q', jpTag: '創造主',
    sigName: 'Huzurlu Işık Novası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Sakin Mabet Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Yaratıcı Çağrısı', riftKind: 'instant_summon', riftVfx: 'sovereign_bastion_pulse', summonId: 'hk_knight',
    ultName: 'Zaman Durdurma', ultKind: 'instant_stasis', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'zalgo_corrupt_920', name: 'Zalgo (Corrupted 920+)', title: 'Yedi Ağızlı Dijital Çöküş · 1× Diriliş',
    series: 'Analog Korku · 920+', themeColor: '#dc2626', accent2: '#09090b',
    quote: 'Duvarların arkasındaki şarkı tahtayı bozuyor.', move: 'singularity_lance_move', fenProxy: 'r', jpTag: '侵食崩壊',
    sigName: 'Kaos Parazit Çöküşü', sigKind: 'chrono_abyss_collapse', sigVfx: 'chrono_abyss_burst',
    defName: 'Parazit Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Kod Zinciri', riftKind: 'chain_lightning', riftVfx: 'eclipse_rift_wave',
    ultName: 'Yedi Ağız Mührü', ultKind: 'enemy_seal', ultVfx: 'omega_horizon_flash',
  },

  // === PACK 5: Dünya Mitolojisi & Kadim Tanrılar (10) ===
  {
    id: 'odin_rune_920', name: 'Odin (Rune Allfather 920+)', title: 'Asgard’ın Bilge Rün Kralı · 1× Diriliş',
    series: 'Mitoloji · İskandinav · 920+', themeColor: '#38bdf8', accent2: '#fbbf24',
    quote: 'Dokuz diyarın bilgeliğini tek hamleye sığdırdım.', move: 'absolute_apex_move', fenProxy: 'q', jpTag: '全父神',
    sigName: 'Gungnir Tekillik Novası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Valhalla Rün Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Gungnir Işını', riftKind: 'ray_3hit', riftVfx: 'infinity_nova_burst',
    ultName: 'Bifrost Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'thor_runeking_920', name: 'Rune King Thor (920+)', title: 'Ragnarok Ötesi Gök Gürültüsü · 1× Diriliş',
    series: 'Mitoloji · İskandinav · 920+', themeColor: '#60a5fa', accent2: '#fde047',
    quote: 'Mjölnir gökleri yardığında bütün rünler uyanır!', move: 'singularity_lance_move', fenProxy: 'r', jpTag: '雷霆王',
    sigName: 'Gök Gürültüsü Novası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Fırtına Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Rün Yıldırım Zinciri', riftKind: 'chain_lightning', riftVfx: 'infinity_nova_burst',
    ultName: 'Asgard Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'ra_eternal_920', name: 'Ra (Eternal Sun 920+)', title: 'Mısır’ın Ebedi Güneş Tanrısı · 1× Diriliş',
    series: 'Mitoloji · Mısır · 920+', themeColor: '#f59e0b', accent2: '#fef08a',
    quote: 'Her şafakta karanlığı yakıp tahtı yeniden kurarım.', move: 'sovereign_crown_move', fenProxy: 'q', jpTag: '太陽神',
    sigName: 'Güneş Tekilliği Novası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Güneş Gemisi Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Ra’nın Gözü Işını', riftKind: 'ray_3hit', riftVfx: 'infinity_nova_burst',
    ultName: 'Şafak Stazı', ultKind: 'instant_stasis', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'anubis_scales_920', name: 'Anubis (Scales 920+)', title: 'Yeraltı Terazisinin Yargıcı · 1× Diriliş',
    series: 'Mitoloji · Mısır · 920+', themeColor: '#fbbf24', accent2: '#0f172a',
    quote: 'Kalbin bir tüyden hafifse yolun açık.', move: 'citadel_wraith_move', fenProxy: 'b', jpTag: '冥界天秤',
    sigName: 'Duat Yargı Çöküşü', sigKind: 'chrono_abyss_collapse', sigVfx: 'chrono_abyss_burst',
    defName: 'Anıt Mezar Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Terazi Mührü', riftKind: 'enemy_seal', riftVfx: 'sovereign_bastion_pulse',
    ultName: 'Ruh Muhafızı Çağrısı', ultKind: 'instant_summon', ultVfx: 'transcend_warp_arc', summonId: 'void_shade',
  },
  {
    id: 'amaterasu_dawn_920', name: 'Amaterasu (Dawn 920+)', title: 'Güneşin Yüce Tanrıçası · 1× Diriliş',
    series: 'Mitoloji · Japon · 920+', themeColor: '#fde047', accent2: '#ef4444',
    quote: 'Aynamın yansımasında hiçbir karanlık saklanamaz.', move: 'sovereign_crown_move', fenProxy: 'q', jpTag: '天照大神',
    sigName: 'Takamagahara Novası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Yata Aynası Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Kutsal Işık Işını', riftKind: 'ray_3hit', riftVfx: 'infinity_nova_burst',
    ultName: 'Şafak Ufuk Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'susanoo_storm_920', name: 'Susanoo (Tempest 920+)', title: 'Fırtına ve Denizlerin Kılıcı · 1× Diriliş',
    series: 'Mitoloji · Japon · 920+', themeColor: '#38bdf8', accent2: '#0f172a',
    quote: 'Fırtına kılıcım sekiz başlı ejderhayı bile yener!', move: 'singularity_lance_move', fenProxy: 'r', jpTag: '須佐之男',
    sigName: 'Kusanagi Tekillik Dalgası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Tayfun Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Şimşek Kılıç Zinciri', riftKind: 'chain_lightning', riftVfx: 'infinity_nova_burst',
    ultName: 'Fırtına Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'vishnu_preserve_920', name: 'Vishnu (Preserver 920+)', title: 'Evrenin Ebedi Koruyucusu · 1× Diriliş',
    series: 'Mitoloji · Hindu · 920+', themeColor: '#3b82f6', accent2: '#fde047',
    quote: 'Denge sarsıldığında yeniden doğup tahtayı korurum.', move: 'sovereign_crown_move', fenProxy: 'q', jpTag: '維持神',
    sigName: 'Sudarshana Chakra Novası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Vaikuntha Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Koruyucu Mühür', riftKind: 'enemy_seal', riftVfx: 'sovereign_bastion_pulse',
    ultName: 'Zaman Koruma Stazı', ultKind: 'instant_stasis', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'brahma_create_920', name: 'Brahma (Creator 920+)', title: 'Dört Yüzlü Yaratılış Kaynağı · 1× Diriliş',
    series: 'Mitoloji · Hindu · 920+', themeColor: '#fb7185', accent2: '#fde047',
    quote: 'Dört yönün tüm olasılıkları zihnimden doğar.', move: 'citadel_wraith_move', fenProxy: 'b', jpTag: '創造神',
    sigName: 'Nilüfer Tekilliği Novası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Altın Nilüfer Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Yaratılış Çağrısı', riftKind: 'instant_summon', riftVfx: 'apex_dome_pulse', summonId: 'hk_knight',
    ultName: 'Kozmik Döngü Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'fenrir_unbound_920', name: 'Fenrir (Unbound 920+)', title: 'Zincir Kıran Ragnarok Kurdu · 1× Diriliş',
    series: 'Mitoloji · İskandinav · 920+', themeColor: '#94a3b8', accent2: '#ef4444',
    quote: 'Gleipnir koptuğunda güneşi bile yakalarım!', move: 'singularity_lance_move', fenProxy: 'n', jpTag: '終末狼',
    sigName: 'Güneş Yutan Çöküş', sigKind: 'chrono_abyss_collapse', sigVfx: 'chrono_abyss_burst',
    defName: 'Ragnarok İni Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Kurt Avı Takası', riftKind: 'swap_strike', riftVfx: 'eclipse_rift_wave',
    ultName: 'Gölge Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'loki_ragnarok_920', name: 'Loki (God of Stories 920+)', title: 'Hikâyelerin Kurnaz Hükümdarı · 1× Diriliş',
    series: 'Mitoloji · İskandinav · 920+', themeColor: '#22c55e', accent2: '#fde047',
    quote: 'Zaman ağaçlarını ellerimde tutup tüm hikâyeleri örerim.', move: 'citadel_wraith_move', fenProxy: 'b', jpTag: '物語神',
    sigName: 'Yggdrasil Çöküşü', sigKind: 'chrono_abyss_collapse', sigVfx: 'chrono_abyss_burst',
    defName: 'Zaman Ağacı Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'İllüzyon Takası', riftKind: 'swap_strike', riftVfx: 'transcend_warp_arc',
    ultName: 'Hikâye Mühür Stazı', ultKind: 'instant_stasis', ultVfx: 'omega_horizon_flash',
  },

  // === PACK 6: Indie, Touhou & 920+ Tekillik Zirvesi (10) ===
  {
    id: 'pale_king_wyrm_920', name: 'Pale King (Wyrm 920+)', title: 'Hallownest’in Kadim Soluk Kralı · 1× Diriliş',
    series: 'Hollow Knight · 920+', themeColor: '#f8fafc', accent2: '#94a3b8',
    quote: 'Hiçbir bedel büyük değildir—tahtı koruyacağım.', move: 'sovereign_crown_move', fenProxy: 'q', jpTag: '蒼白王',
    sigName: 'Testere Sarayı Novası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Beyaz Saray Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Mühürlü Vessel Çağrısı', riftKind: 'instant_summon', riftVfx: 'sovereign_bastion_pulse', summonId: 'hk_knight',
    ultName: 'Hallownest Stazı', ultKind: 'instant_stasis', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'radiance_empress_920', name: 'Absolute Radiance (920+)', title: 'Rüyaların Güneş İmparatoriçesi · 1× Diriliş',
    series: 'Hollow Knight · 920+', themeColor: '#fef08a', accent2: '#f97316',
    quote: 'Unutulmuş ışığımı bütün rüyalara yayacağım!', move: 'absolute_apex_move', fenProxy: 'q', jpTag: '絶対光輝',
    sigName: 'Güneş Mızrağı Novası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Rüya Tahtı Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Işık Işını Kesişi', riftKind: 'ray_3hit', riftVfx: 'infinity_nova_burst',
    ultName: 'Güneş Ufuk Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'pure_vessel_920', name: 'Pure Vessel (920+)', title: 'Saf Hiçlik Şövalyesi · 1× Diriliş',
    series: 'Hollow Knight · 920+', themeColor: '#e2e8f0', accent2: '#38bdf8',
    quote: 'Sessiz, kusursuz ve kırılmaz.', move: 'singularity_lance_move', fenProxy: 'r', jpTag: '純粋器',
    sigName: 'Odak Çöküşü', sigKind: 'chrono_abyss_collapse', sigVfx: 'chrono_abyss_burst',
    defName: 'Ruh Zırhı Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Hançer Zinciri', riftKind: 'chain_lightning', riftVfx: 'infinity_nova_burst',
    ultName: 'Gölge Adımı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'asriel_dreamer_920', name: 'Asriel Dreemurr (920+)', title: 'Mutlak Hiperölüm Tanrısı · 1× Diriliş',
    series: 'Indie · Undertale · 920+', themeColor: '#f472b6', accent2: '#38bdf8',
    quote: 'Gökkuşağı yıldızları zaman çizelgesini sıfırlayacak!', move: 'sovereign_crown_move', fenProxy: 'q', jpTag: '極限星神',
    sigName: 'Hyper Goner Tekilliği', sigKind: 'chrono_abyss_collapse', sigVfx: 'chrono_abyss_burst',
    defName: 'Yıldız Rüyası Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Chaos Buster Işını', riftKind: 'ray_3hit', riftVfx: 'infinity_nova_burst',
    ultName: 'Yıldız Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'chara_erase_920', name: 'Chara (Erase 920+)', title: '999999 Mutlak Silme · 1× Diriliş',
    series: 'Indie · Undertale · 920+', themeColor: '#ef4444', accent2: '#fef08a',
    quote: 'Bu dünyayı silip bir sonrakine geçelim.', move: 'citadel_wraith_move', fenProxy: 'n', jpTag: '絶対消去',
    sigName: 'Mutlak Kesiş Tekilliği', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Kararlılık Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Kararlılık Mührü', riftKind: 'enemy_seal', riftVfx: 'eclipse_rift_wave',
    ultName: 'Silme Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'gaster_shatter_920', name: 'W. D. Gaster (920+)', title: 'Zaman ve Mekâna Dağılmış Bilgin · 1× Diriliş',
    series: 'Indie · Undertale · 920+', themeColor: '#cbd5e1', accent2: '#a855f7',
    quote: 'Karanlık, daha karanlık, henüz daha karanlık…', move: 'sovereign_crown_move', fenProxy: 'b', jpTag: '虚無博士',
    sigName: 'Gaster Blaster Çöküşü', sigKind: 'chrono_abyss_collapse', sigVfx: 'chrono_abyss_burst',
    defName: 'Kayıp Laboratuvar Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Mekân Takası', riftKind: 'swap_strike', riftVfx: 'transcend_warp_arc',
    ultName: 'Zaman Dışı Staz', ultKind: 'instant_stasis', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'error404_god_920', name: 'Error!404 Sans (920+)', title: 'Çoklu Evrenin Kod Hükümdarı · 1× Diriliş',
    series: 'Indie · Özgün Zirve · 920+', themeColor: '#38bdf8', accent2: '#ef4444',
    quote: 'Her kodu yeniden yazan kişi benim.', move: 'absolute_apex_move', fenProxy: 'q', jpTag: '絶対誤差',
    sigName: 'Dark Blaster Tekilliği', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Ana Kod Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Mavi İp Zinciri', riftKind: 'chain_lightning', riftVfx: 'infinity_nova_burst',
    ultName: 'Veri Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'moon_lord_celestial_920', name: 'Moon Lord (920+)', title: 'Göksel Sütunların Efendisi · 1× Diriliş',
    series: 'Indie · Terraria · 920+', themeColor: '#2dd4bf', accent2: '#fef08a',
    quote: 'Dört göksel sütun birleştiğinde sonun yaklaşır.', move: 'citadel_wraith_move', fenProxy: 'r', jpTag: '月の支配者',
    sigName: 'Phantasmal Ölüm Işını', sigKind: 'ray_3hit', sigVfx: 'infinity_nova_burst',
    defName: 'Ay Sütunu Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Ay Çöküşü', riftKind: 'chrono_abyss_collapse', riftVfx: 'chrono_abyss_burst',
    ultName: 'Göz Çağrısı', ultKind: 'instant_summon', ultVfx: 'apex_dome_pulse', summonId: 'void_shade',
  },
  {
    id: 'calamitas_brimstone_920', name: 'Supreme Calamitas (920+)', title: 'Kükürt Alevinin Yüce Cadısı · 1× Diriliş',
    series: 'Indie · Terraria · 920+', themeColor: '#fb7185', accent2: '#ef4444',
    quote: 'Ateşim en güçlü zırhları bile küle çevirir.', move: 'singularity_lance_move', fenProxy: 'b', jpTag: '硫黄魔女',
    sigName: 'Kükürt Novası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Alev Kubbe Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Cehennem Çöküşü', riftKind: 'chrono_abyss_collapse', riftVfx: 'chrono_abyss_burst',
    ultName: 'Cadı Ufuk Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
  {
    id: 'singularity_sovereign_920', name: 'Singularity Sovereign (920+)', title: '920+ Mutlak Tekillik Zirvesi · 1× Diriliş',
    series: 'Indie · Özgün Zirve · 920+', themeColor: '#c084fc', accent2: '#fde047',
    quote: 'Dokuz yüz yirmi efsane tek bir mutlak tekillikte birleşti!', move: 'absolute_apex_move', fenProxy: 'q', jpTag: '絶対特異点',
    sigName: 'Mutlak Tekillik Novası', sigKind: 'singularity_nova', sigVfx: 'singularity_nova_wave',
    defName: 'Egemen Hisar Kalesi', defKind: 'sovereign_citadel', defVfx: 'sovereign_bastion_pulse',
    riftName: 'Zaman Uçurumu Çöküşü', riftKind: 'chrono_abyss_collapse', riftVfx: 'chrono_abyss_burst',
    ultName: 'Omega Ufuk Sıçrayışı', ultKind: 'omega_horizon_blink', ultVfx: 'omega_horizon_flash',
  },
];

export const WAVE22_CHARACTERS: Record<string, AnimeCharacter> = {};
export const WAVE22_CHARACTER_IDS: CharacterId[] = [];
export const WAVE22_SURVIVAL_IDS: CharacterId[] = [];
export const WAVE22_BOSS_WEIGHT_IDS: CharacterId[] = [];

for (const s of SEEDS) {
  const mk = (
    suffix: string,
    name: string,
    cost: number,
    cd: number,
    kind: Wave22EffectKind,
    vfx: AbilityDefinition['vfxType'],
    desc: string,
    color: string,
    maxKills?: number,
    stunReason?: Wave22EffectMeta['stunReason'],
    summonId?: CharacterId
  ): AbilityDefinition => {
    const id = `w22_${s.id}_${suffix}`;
    WAVE22_ABILITY_EFFECTS[id] = {
      kind,
      maxKills,
      stunReason,
      summonId,
      duration: kind === 'sovereign_citadel' || kind === 'omega_horizon_blink' ? 4 : 3,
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

  WAVE22_CHARACTERS[s.id] = {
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
      mk('sig', s.sigName, 5, 3, s.sigKind, s.sigVfx, 'Geniş yıldız/çapraz dalgayla 4 rakibi siler ve Tekillik Mührü bırakır.', s.themeColor, 4, 'singularity_bind'),
      mk('def', s.defName, 3, 2, s.defKind, s.defVfx, 'Egemen Hisar kurar: dostlara +1 kalkan, arınma ve +2 CE, rakibe donma.', s.accent2, undefined, 'citadel_freeze'),
      mk('rift', s.riftName, 4, 3, s.riftKind, s.riftVfx, 'Boyut yarığı veya özel teknikle rakipleri biçer, kilitler ya da yer değiştirir.', s.themeColor, 3, 'singularity_bind', s.summonId),
      mk('ult', s.ultName, 4, 3, s.ultKind, s.ultVfx, 'Ufuk sıçrayışı, küresel staz veya yüksek menzilli final saldırısı yapar.', s.accent2, 2, 'citadel_freeze', s.summonId),
    ],
  };
  WAVE22_CHARACTER_IDS.push(s.id);
  WAVE22_SURVIVAL_IDS.push(s.id);
  WAVE22_BOSS_WEIGHT_IDS.push(s.id);
}

export const WAVE22_PRESETS: LayoutPreset[] = [
  {
    id: 'wave22_anime_920',
    name: 'Dalga 22 Anime Aşkınları: Saitama, Garou, Gilgamesh & Yhwach',
    description: '920+ Mutlak Tekillik anime efsaneleri tam siyah orduya karşı!',
    boardThemeId: 'celestial_amethyst',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'saitama_limitless_920' },
      b1: { kind: 'anime', color: 'w', characterId: 'garou_zero_920' },
      c1: { kind: 'anime', color: 'w', characterId: 'mob_psycho_920' },
      d1: { kind: 'anime', color: 'w', characterId: 'gilgamesh_ea_920' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'saber_excalibur_920' },
      g1: { kind: 'anime', color: 'w', characterId: 'aizen_transcend_920' },
      h1: { kind: 'anime', color: 'w', characterId: 'yhwach_almighty_920' },
      c3: { kind: 'anime', color: 'w', characterId: 'madara_infinite_920' },
      f3: { kind: 'anime', color: 'w', characterId: 'kaguya_rabbit_920' },
    },
  },
  {
    id: 'wave22_cosmic_920',
    name: 'Dalga 22 Kozmik 920+: Beyonder, TOAA, Tribunal & White Phoenix',
    description: 'Marvel ve DC kozmik varlıklarının tekillik çarpışması!',
    boardThemeId: 'solar_obsidian',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'beyonder_supreme_920' },
      b1: { kind: 'anime', color: 'w', characterId: 'living_tribunal_920' },
      c1: { kind: 'anime', color: 'w', characterId: 'eternity_cosmic_920' },
      d1: { kind: 'anime', color: 'w', characterId: 'toaa_radiant_920' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'white_phoenix_920' },
      g1: { kind: 'anime', color: 'w', characterId: 'molecule_man_920' },
      h1: { kind: 'anime', color: 'w', characterId: 'anti_monitor_920' },
      c3: { kind: 'anime', color: 'w', characterId: 'superboy_prime_920' },
      f3: { kind: 'anime', color: 'w', characterId: 'spectre_wrath_920' },
    },
  },
  {
    id: 'wave22_souls_920',
    name: 'Dalga 22 Souls & Oyun İlahları: Malenia, Radagon, Gael & Midir',
    description: 'Elden Ring, Dark Souls ve Bloodborne zirvesi!',
    boardThemeId: 'abyssal_turquoise',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'malenia_goddess_920' },
      b1: { kind: 'anime', color: 'w', characterId: 'radagon_golden_920' },
      c1: { kind: 'anime', color: 'w', characterId: 'bayle_dread_920' },
      d1: { kind: 'anime', color: 'w', characterId: 'elden_beast_920' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'messmer_abyss_920' },
      g1: { kind: 'anime', color: 'w', characterId: 'gael_darksoul_920' },
      h1: { kind: 'anime', color: 'w', characterId: 'midir_darkeater_920' },
      c3: { kind: 'anime', color: 'w', characterId: 'ludwig_moonlight_920' },
      f3: { kind: 'anime', color: 'w', characterId: 'gehr_hunter_920' },
    },
  },
  {
    id: 'wave22_scp_920',
    name: 'Dalga 22 SCP & Lovecraft: Azathoth, Nyarlathotep & Anafabula',
    description: 'Kozmik korku ve anlatı bozan SCP varlıkları!',
    boardThemeId: 'solar_obsidian',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'nyarlathotep_crawl_920' },
      b1: { kind: 'anime', color: 'w', characterId: 'cthulhu_rlyeh_920' },
      c1: { kind: 'anime', color: 'w', characterId: 'hastur_yellow_920' },
      d1: { kind: 'anime', color: 'w', characterId: 'azathoth_waking_920' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'scp_2747_anafabula_920' },
      g1: { kind: 'anime', color: 'w', characterId: 'scp_3125_fifth_920' },
      h1: { kind: 'anime', color: 'w', characterId: 'zalgo_corrupt_920' },
      c3: { kind: 'anime', color: 'w', characterId: 'scp_173_koitern_920' },
      f3: { kind: 'anime', color: 'w', characterId: 'scp_343_creator_920' },
    },
  },
  {
    id: 'wave22_myth_920',
    name: 'Dalga 22 Mitoloji 920+: Odin, Ra, Amaterasu, Vishnu & Fenrir',
    description: 'Dünya mitolojilerinin en kudretli panteonu!',
    boardThemeId: 'abyssal_turquoise',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'thor_runeking_920' },
      b1: { kind: 'anime', color: 'w', characterId: 'ra_eternal_920' },
      c1: { kind: 'anime', color: 'w', characterId: 'anubis_scales_920' },
      d1: { kind: 'anime', color: 'w', characterId: 'odin_rune_920' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'amaterasu_dawn_920' },
      g1: { kind: 'anime', color: 'w', characterId: 'susanoo_storm_920' },
      h1: { kind: 'anime', color: 'w', characterId: 'vishnu_preserve_920' },
      c3: { kind: 'anime', color: 'w', characterId: 'fenrir_unbound_920' },
      f3: { kind: 'anime', color: 'w', characterId: 'loki_ragnarok_920' },
    },
  },
  {
    id: 'wave22_apex_920',
    name: 'Dalga 22 920+ Mutlak Tekillik: Singularity Sovereign & Zirve Kadro',
    description: '920+ Mutlak Tekillik final kadrosu!',
    boardThemeId: 'celestial_amethyst',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'pale_king_wyrm_920' },
      b1: { kind: 'anime', color: 'w', characterId: 'radiance_empress_920' },
      c1: { kind: 'anime', color: 'w', characterId: 'pure_vessel_920' },
      d1: { kind: 'anime', color: 'w', characterId: 'singularity_sovereign_920' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'asriel_dreamer_920' },
      g1: { kind: 'anime', color: 'w', characterId: 'error404_god_920' },
      h1: { kind: 'anime', color: 'w', characterId: 'moon_lord_celestial_920' },
      c3: { kind: 'anime', color: 'w', characterId: 'gaster_shatter_920' },
      f3: { kind: 'anime', color: 'w', characterId: 'calamitas_brimstone_920' },
    },
  },
];
