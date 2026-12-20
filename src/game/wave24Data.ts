import type {
  AbilityDefinition,
  AnimeCharacter,
  BoardPlacementMap,
  CharacterId,
  LayoutPreset,
} from './types';

export type Wave24EffectKind =
  | 'celestial_horizon_burst'
  | 'eternity_bastion_wall'
  | 'chronos_fracture_pull'
  | 'transcendent_apex_stride'
  | 'chain_lightning'
  | 'swap_strike'
  | 'ray_3hit'
  | 'instant_stasis'
  | 'instant_summon'
  | 'enemy_seal';

export interface Wave24EffectMeta {
  kind: Wave24EffectKind;
  maxKills?: number;
  stunReason?: 'horizon_bind' | 'bastion_stasis';
  summonId?: CharacterId;
  duration?: number;
}

export const WAVE24_ABILITY_EFFECTS: Record<string, Wave24EffectMeta> = {};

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
  | 'milat_eclipse_move'
  | 'milat_bastion_move'
  | 'milat_chronos_move'
  | 'milat_transcendent_move';

const MOVE_LABELS: Record<MoveChoice, string> = {
  milat_eclipse_move: 'Kozmik Milat Tutulması (Tam Düz + Tam Çapraz + At + Deve)',
  milat_bastion_move: 'Ebedi Hisar (7 Düz + 6 Çapraz + Dabbaba + Alfil)',
  milat_chronos_move: 'Zaman Titanı (7 Çapraz + 6 Düz + Zebra + At)',
  milat_transcendent_move: '1040+ Aşkın Milat (Tam Düz + Tam Çapraz + At + Alfil + Dabbaba + Deve + Zebra)',
};

const TARGET_FOR_KIND: Record<Wave24EffectKind, AbilityDefinition['targetType']> = {
  celestial_horizon_burst: 'empty_square',
  eternity_bastion_wall: 'empty_square',
  chronos_fracture_pull: 'empty_square',
  transcendent_apex_stride: 'empty_square',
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
  sigKind: Wave24EffectKind;
  sigVfx: AbilityDefinition['vfxType'];
  defName: string;
  defKind: Wave24EffectKind;
  defVfx: AbilityDefinition['vfxType'];
  riftName: string;
  riftKind: Wave24EffectKind;
  riftVfx: AbilityDefinition['vfxType'];
  ultName: string;
  ultKind: Wave24EffectKind;
  ultVfx: AbilityDefinition['vfxType'];
  summonId?: CharacterId;
}

const SEEDS: SeedEntry[] = [
  // === PACK 1: Anime 1040+ Milat (10) ===
  {
    id: 'goku_cosmic_milat_1040', name: 'Goku (Kozmik Milat 1040+)', title: '1040+ Sonsuz İçgüdü · 1× Diriliş',
    series: 'Anime · Dragon Ball · 1040+', themeColor: '#7dd3fc', accent2: '#fde047',
    quote: 'Bin kırk evrenin ötesinde gerçek savaş başlar!', move: 'milat_eclipse_move', fenProxy: 'q', jpTag: '紀元極意',
    sigName: 'Kozmik Milat Kamehameha', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Gümüş Ebediyet Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Zaman Çatlağı Patlaması', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Aşkın Işın Darbesi', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'vegeta_milat_ego_1040', name: 'Vegeta (Milat Ego 1040+)', title: 'Yıkım İmparatoru · 1× Diriliş',
    series: 'Anime · Dragon Ball · 1040+', themeColor: '#c084fc', accent2: '#fb7185',
    quote: 'Her darbe gururumu daha da parlatır!', move: 'milat_chronos_move', fenProxy: 'q', jpTag: '破壊紀元',
    sigName: 'Hakai Ufuk Patlaması', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Mor Yıkım Kubbesi', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Final Flash Çöküşü', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Zincir Yıkım Yıldırımı', ultKind: 'chain_lightning', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'gohan_beast_milat_1040', name: 'Gohan Beast (1040+)', title: 'Vahşi Uyanış Zirvesi · 1× Diriliş',
    series: 'Anime · Dragon Ball · 1040+', themeColor: '#e2e8f0', accent2: '#ef4444',
    quote: 'İçimdeki canavar artık kimseye boyun eğmez!', move: 'milat_eclipse_move', fenProxy: 'q', jpTag: '野獣覚醒',
    sigName: 'Makankosappo Işını', sigKind: 'ray_3hit', sigVfx: 'celestial_horizon_wave',
    defName: 'Gümüş Zırh Burcu', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Kızıl Çatlak Dalgası', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Canavar Milat Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'broly_omega_milat_1040', name: 'Broly (Omega Milat 1040+)', title: 'Efsanevi Öfke Devleti · 1× Diriliş',
    series: 'Anime · Dragon Ball · 1040+', themeColor: '#4ade80', accent2: '#facc15',
    quote: 'Gücüm taşmaya devam ediyor!', move: 'milat_chronos_move', fenProxy: 'r', jpTag: '伝説暴走',
    sigName: 'Zümrüt Ufuk Süpernovası', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Dev Çarpma Kalkanı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Gezegen Parçalayan Çatlak', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Omega Takas Ezmesi', ultKind: 'swap_strike', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'luffy_dawn_milat_1040', name: 'Luffy (Şafak Milat 1040+)', title: 'Özgürlük Şafağı · 1× Diriliş',
    series: 'Anime · One Piece · 1040+', themeColor: '#fef08a', accent2: '#fb923c',
    quote: 'Yeni çağın davulu şimdi çalıyor!', move: 'milat_eclipse_move', fenProxy: 'q', jpTag: '夜明け太陽',
    sigName: 'Şafak Bajrang Yıldızı', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Güneş Bulutu Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Toon Çizgi Çöküşü', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Gear Şafak Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'zoro_enma_milat_1040', name: 'Zoro (Enma Milat 1040+)', title: 'Cehennem Kralı Üç Kılıç · 1× Diriliş',
    series: 'Anime · One Piece · 1040+', themeColor: '#34d399', accent2: '#a855f7',
    quote: 'Kral Haki kılıçlarımda alevleniyor!', move: 'milat_bastion_move', fenProxy: 'r', jpTag: '閻魔冥王',
    sigName: 'Ashura Üçlü Kesiş', sigKind: 'ray_3hit', sigVfx: 'celestial_horizon_wave',
    defName: 'Enma Zümrüt Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Cehennem Ejderi Çatlağı', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Onigiri Aşkın Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'ichigo_bankai_milat_1040', name: 'Ichigo (Milat Bankai 1040+)', title: 'Gerçek Tensa Zangetsu · 1× Diriliş',
    series: 'Anime · Bleach · 1040+', themeColor: '#38bdf8', accent2: '#f97316',
    quote: 'Kaderin kılıcını ikiye böldüm!', move: 'milat_eclipse_move', fenProxy: 'q', jpTag: '真斬月光',
    sigName: 'Getsuga Gran Rey Patlaması', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Ruh Kalkanı Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Boynuzlu Hollow Işını', riftKind: 'ray_3hit', riftVfx: 'chronos_fracture_burst',
    ultName: 'Songetsu Aşkın Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'aizen_hogyoku_milat_1040', name: 'Aizen (Hogyoku Milat 1040+)', title: 'Kyoka Suigetsu Zirvesi · 1× Diriliş',
    series: 'Anime · Bleach · 1040+', themeColor: '#c084fc', accent2: '#f8fafc',
    quote: 'En başından beri illüzyonumun içindeydin.', move: 'milat_bastion_move', fenProxy: 'b', jpTag: '鏡花崩玉',
    sigName: 'Hado 99 Goryutenmetsu', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Hogyoku Mühür Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Kyoka Mutlak Mührü', riftKind: 'enemy_seal', riftVfx: 'chronos_fracture_burst',
    ultName: 'İllüzyon Yer Değişimi', ultKind: 'swap_strike', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'saitama_milat_zero_1040', name: 'Saitama (Milat Sıfır 1040+)', title: 'Sınırsız Tek Yumruk · 1× Diriliş',
    series: 'Anime · One Punch Man · 1040+', themeColor: '#fde047', accent2: '#ef4444',
    quote: 'Ciddi bir yumruk her evreni sıfırlar.', move: 'milat_transcendent_move', fenProxy: 'q', jpTag: '零拳一撃',
    sigName: 'Sıfır Zaman Yumruğu', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Pelerin Mutlak Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Ciddi Masa Devirme', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Kozmik Hapşırma Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'jinwoo_monarch_milat_1040', name: 'Sung Jinwoo (Milat 1040+)', title: 'Ebedi Gölge Hükümdarı · 1× Diriliş',
    series: 'Anime · Solo Leveling · 1040+', themeColor: '#818cf8', accent2: '#c084fc',
    quote: 'Ayağa kalkın—bin kırk gölge emrimde!', move: 'milat_bastion_move', fenProxy: 'q', jpTag: '影君主醒',
    sigName: 'Hükümdar Ufuk Patlaması', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Gölge Kalesi Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Arise Gölge Çağrısı', riftKind: 'instant_summon', riftVfx: 'chronos_fracture_burst', summonId: 'shadow_soldier',
    ultName: 'Gölge Takas Kesişi', ultKind: 'swap_strike', ultVfx: 'transcendent_apex_flash',
  },

  // === PACK 2: Kozmik Marvel & DC 1040+ Milat (10) ===
  {
    id: 'toaa_milat_source_1040', name: 'The One Above All (1040+)', title: 'Mutlak Yaratıcı Kaynak · 1× Diriliş',
    series: 'Kozmik · Marvel Comics · 1040+', themeColor: '#fef08a', accent2: '#f59e0b',
    quote: 'Tüm çizimler tek bir kalemin ucunda başlar.', move: 'milat_transcendent_move', fenProxy: 'q', jpTag: '至上創造',
    sigName: 'Altın Kalem Yıldız Dalgası', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Yaratılış Işık Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Çoklu Evren Çatlağı', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Mutlak Aşkın Sıçrayış', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'presence_milat_crown_1040', name: 'The Presence (Milat 1040+)', title: 'Gümüş Şehir Tacı · 1× Diriliş',
    series: 'Kozmik · DC Comics · 1040+', themeColor: '#f8fafc', accent2: '#fde047',
    quote: 'Işığın hüküm sürdüğü yerde gölge titrer.', move: 'milat_transcendent_move', fenProxy: 'q', jpTag: '銀都天主',
    sigName: 'Gümüş Şehir Süpernovası', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'İlahi Taç Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Zaman Durdurma Hükmü', riftKind: 'instant_stasis', riftVfx: 'chronos_fracture_burst',
    ultName: 'Altın Taht Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'lucifer_milat_dawn_1040', name: 'Lucifer (Şafak Milat 1040+)', title: 'Sabah Yıldızı İradesi · 1× Diriliş',
    series: 'Kozmik · DC Comics · 1040+', themeColor: '#fde047', accent2: '#f43f5e',
    quote: 'Kendi evrenimin kurallarını yalnızca ben yazarım.', move: 'milat_eclipse_move', fenProxy: 'q', jpTag: '晨星意志',
    sigName: 'Sabah Yıldızı Patlaması', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Altın Kanat Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Yıldız Çöküşü Çatlağı', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Lux Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'beyonder_milat_omega_1040', name: 'Beyonder (Omega Milat 1040+)', title: 'Ötesi’nin Mutlak Efendisi · 1× Diriliş',
    series: 'Kozmik · Marvel Comics · 1040+', themeColor: '#e2e8f0', accent2: '#38bdf8',
    quote: 'Savaş Dünyası benim yeni oyun tahtam!', move: 'milat_eclipse_move', fenProxy: 'q', jpTag: '超越彼方',
    sigName: 'Ötesi Yıldız Dalgası', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Beyaz Işık Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Boyut Silme Çatlağı', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Kozmik Zincir Şimşek', ultKind: 'chain_lightning', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'living_tribunal_milat_1040', name: 'Living Tribunal (1040+)', title: 'Üç Yüzlü Kozmik Mahkeme · 1× Diriliş',
    series: 'Kozmik · Marvel Comics · 1040+', themeColor: '#f59e0b', accent2: '#a855f7',
    quote: 'Üç yüzüm kozmik denge için kararını verdi.', move: 'milat_bastion_move', fenProxy: 'b', jpTag: '三面審判',
    sigName: 'Yargı Işını', sigKind: 'ray_3hit', sigVfx: 'celestial_horizon_wave',
    defName: 'Denge Terazisi Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Mahkeme Mührü', riftKind: 'enemy_seal', riftVfx: 'chronos_fracture_burst',
    ultName: 'Altın Yargı Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'molecule_man_milat_1040', name: 'Molecule Man (1040+)', title: 'Atomların Çizgi Mimarı · 1× Diriliş',
    series: 'Kozmik · Marvel Comics · 1040+', themeColor: '#22d3ee', accent2: '#c084fc',
    quote: 'Her kareyi tek bir molekülden yeniden inşa ederim.', move: 'milat_chronos_move', fenProxy: 'b', jpTag: '分子創造',
    sigName: 'Kuantum Ufuk Patlaması', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Molekül Kalkan Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Madde Takası', riftKind: 'swap_strike', riftVfx: 'chronos_fracture_burst',
    ultName: 'Zincir Atom Şoku', ultKind: 'chain_lightning', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'sentry_golden_milat_1040', name: 'Sentry (Altın Milat 1040+)', title: 'Bir Milyon Patlayan Güneş · 1× Diriliş',
    series: 'Kozmik · Marvel Comics · 1040+', themeColor: '#facc15', accent2: '#1e293b',
    quote: 'Bir milyon güneşin parıltısı karanlığı yakar!', move: 'milat_eclipse_move', fenProxy: 'q', jpTag: '百万太陽',
    sigName: 'Güneş Patlaması Dalgası', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Altın Aegis Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Void Karanlık Çatlağı', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Işık Hızı Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'spectre_wrath_milat_1040', name: 'The Spectre (Milat 1040+)', title: 'Kozmik İntikam Ruhu · 1× Diriliş',
    series: 'Kozmik · DC Comics · 1040+', themeColor: '#4ade80', accent2: '#f8fafc',
    quote: 'Adaletin hayaleti hiçbir taşı kaçırmaz.', move: 'milat_bastion_move', fenProxy: 'b', jpTag: '天罰幽霊',
    sigName: 'Zümrüt İlahi Işın', sigKind: 'ray_3hit', sigVfx: 'celestial_horizon_wave',
    defName: 'Yeşil Pelerin Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Ruh Mührü', riftKind: 'enemy_seal', riftVfx: 'chronos_fracture_burst',
    ultName: 'İntikam Stazı', ultKind: 'instant_stasis', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'perpetua_multiverse_1040', name: 'Perpetua (Milat 1040+)', title: 'Çoklu Evrenin Anası · 1× Diriliş',
    series: 'Kozmik · DC Comics · 1040+', themeColor: '#f43f5e', accent2: '#38bdf8',
    quote: 'Kriz enerjisi ellerimde şekilleniyor!', move: 'milat_chronos_move', fenProxy: 'q', jpTag: '多元創造',
    sigName: 'Kriz Enerjisi Patlaması', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Karanlık Yaratılış Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Yedi Kuvvet Çatlağı', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Kozmik Yıkım Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'thanos_astral_milat_1040', name: 'Thanos (Astral Milat 1040+)', title: 'Astral Düzenleyicinin Sahibi · 1× Diriliş',
    series: 'Kozmik · Marvel Comics · 1040+', themeColor: '#a855f7', accent2: '#fbbf24',
    quote: 'Gerçeklik bile benim bir parmak şıklatmama bakar.', move: 'milat_eclipse_move', fenProxy: 'q', jpTag: '宇宙規律',
    sigName: 'Sonsuzluk Ufuk Patlaması', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Altın Eldiven Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Astral Çöküş', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Kaçınılmaz Sıçrayış', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },

  // === PACK 3: Oyun, Souls & Hollow Knight 1040+ Milat (10) ===
  {
    id: 'kratos_milat_sparta_1040', name: 'Kratos (Milat Sparta 1040+)', title: 'Umut & Savaş Tanrısı · 1× Diriliş',
    series: 'Oyun · God of War · 1040+', themeColor: '#ef4444', accent2: '#fde047',
    quote: 'Kaderin zincirlerini baltamla kırarım!', move: 'milat_eclipse_move', fenProxy: 'q', jpTag: '希望戦神',
    sigName: 'Kaos Kılıçları Ufuk Dalgası', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Sparta Kalkanı Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Leviathan Buz Çatlağı', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Draupnir Savaş Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'doom_slayer_milat_1040', name: 'Doom Slayer (Milat 1040+)', title: 'Ebedi Cehennem Avcısı · 1× Diriliş',
    series: 'Doom · Oyun · 1040+', themeColor: '#22c55e', accent2: '#ef4444',
    quote: 'Cehennem bile süngümün önünde titrer!', move: 'milat_chronos_move', fenProxy: 'r', jpTag: '破滅殺戮',
    sigName: 'BFG 1040+ Ufuk Işını', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Praetor Zırh Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Crucible Kılıç Çizgisi', riftKind: 'ray_3hit', riftVfx: 'chronos_fracture_burst',
    ultName: 'Meathook Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'dante_milat_rebellion_1040', name: 'Dante (Milat Jackpot 1040+)', title: 'Kızıl Şeytan Avcısı · 1× Diriliş',
    series: 'Oyun · Devil May Cry · 1040+', themeColor: '#f43f5e', accent2: '#38bdf8',
    quote: 'Stil puanım SSS’in de ötesine geçti!', move: 'milat_eclipse_move', fenProxy: 'q', jpTag: '魔人風格',
    sigName: 'Sin Devil Trigger Dalgası', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Royal Guard Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Jackpot Çift Işın', riftKind: 'ray_3hit', riftVfx: 'chronos_fracture_burst',
    ultName: 'Trickster Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'vergil_yamato_milat_1040', name: 'Vergil (Yamato Milat 1040+)', title: 'Fırtınanın Kendisi · 1× Diriliş',
    series: 'Oyun · Devil May Cry · 1040+', themeColor: '#38bdf8', accent2: '#c084fc',
    quote: 'Yaklaşan fırtına benim—tek bir kesiş yeter.', move: 'milat_eclipse_move', fenProxy: 'q', jpTag: '次元斬絶',
    sigName: 'Judgment Cut End Dalgası', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Mavi Kılıç Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Boyut Zaman Stazı', riftKind: 'instant_stasis', riftVfx: 'chronos_fracture_burst',
    ultName: 'Yamato Işınlanma Darbesi', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'malenia_bloom_milat_1040', name: 'Malenia (Kızıl Çiçek 1040+)', title: 'Çürüme Tanrıçası · 1× Diriliş',
    series: 'Souls · Elden Ring · 1040+', themeColor: '#fb7185', accent2: '#fbbf24',
    quote: 'Ben Miquella’nın kılıcıyım ve hiç yenilmedim.', move: 'milat_bastion_move', fenProxy: 'q', jpTag: '腐敗女神',
    sigName: 'Waterfowl Ufuk Dansı', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Kızıl Aeonia Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Çiçek Çöküşü', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Altın Kılıç Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'messmer_impaler_1040', name: 'Messmer the Impaler (1040+)', title: 'Gölge Diyarının Alevi · 1× Diriliş',
    series: 'Souls · Elden Ring · 1040+', themeColor: '#f97316', accent2: '#dc2626',
    quote: 'Işıktan yoksun kalanlar alevimle arınacak.', move: 'milat_chronos_move', fenProxy: 'r', jpTag: '穿刺火炎',
    sigName: 'Messmer Yılan Alevi', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Kara Ateş Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Mızrak Delici Işını', riftKind: 'ray_3hit', riftVfx: 'chronos_fracture_burst',
    ultName: 'Alev Yılanı Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'bayle_tyrant_milat_1040', name: 'Bayle the Dread (1040+)', title: 'Korkunç Ejderha Lordu · 1× Diriliş',
    series: 'Souls · Elden Ring · 1040+', themeColor: '#fb923c', accent2: '#facc15',
    quote: 'Lanet olsun sana Bayle—kükreyişim dağı yıkar!', move: 'milat_chronos_move', fenProxy: 'r', jpTag: '暴竜雷炎',
    sigName: 'Alev Yıldırım Patlaması', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Ejderha Pulu Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Kızıl Yıldırım Zinciri', riftKind: 'chain_lightning', riftVfx: 'chronos_fracture_burst',
    ultName: 'Kanatlı Tiran Çatlağı', ultKind: 'chronos_fracture_pull', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'knight_void_milat_1040', name: 'The Knight (Hiçlik 1040+)', title: 'Hallownest Gölge Tacı · 1× Diriliş',
    series: 'Hollow Knight · Oyun · 1040+', themeColor: '#94a3b8', accent2: '#f8fafc',
    quote: 'Hiçlikten doğan sessizlik her ışığı yutar.', move: 'milat_bastion_move', fenProxy: 'n', jpTag: '虚無王冠',
    sigName: 'Abyss Shriek Dalgası', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Ruh Kabuğu Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Gölge Kardeş Çağrısı', riftKind: 'instant_summon', riftVfx: 'chronos_fracture_burst', summonId: 'void_shade',
    ultName: 'Shade Cloak Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'hornet_silksong_milat_1040', name: 'Hornet (Silksong 1040+)', title: 'İpek ve İğne Muhafızı · 1× Diriliş',
    series: 'Hollow Knight · Oyun · 1040+', themeColor: '#f43f5e', accent2: '#e2e8f0',
    quote: 'Shaw! İğnemden hızlısı bu tahtada yok!', move: 'milat_eclipse_move', fenProxy: 'b', jpTag: '絹糸針剣',
    sigName: 'İpek Fırtınası Işını', sigKind: 'ray_3hit', sigVfx: 'celestial_horizon_wave',
    defName: 'Dokuma İpek Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'İpek Tuzak Mührü', riftKind: 'enemy_seal', riftVfx: 'chronos_fracture_burst',
    ultName: 'İğne Takas Darbesi', ultKind: 'swap_strike', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'v1_ultrakill_milat_1040', name: 'V1 (ULTRAKILL 1040+)', title: 'Kan Yakıtlı Makine · 1× Diriliş',
    series: 'Indie · ULTRAKILL · 1040+', themeColor: '#38bdf8', accent2: '#fde047',
    quote: 'İNSANLIK ÖLDÜ. KAN YAKITTIR. TAHTA DOLUDUR.', move: 'milat_eclipse_move', fenProxy: 'n', jpTag: '極殺機械',
    sigName: 'Railcannon Madeni Para Işını', sigKind: 'ray_3hit', sigVfx: 'celestial_horizon_wave',
    defName: 'Feedbacker Kalkan Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Marksman Zincir Sekme', riftKind: 'chain_lightning', riftVfx: 'chronos_fracture_burst',
    ultName: 'Slam Storage Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },

  // === PACK 4: SCP & Kozmik Korku 1040+ Milat (10) ===
  {
    id: 'scarlet_king_milat_1040', name: 'Scarlet King (Milat 1040+)', title: 'Yedi Mühürlü Kızıl Kral · 1× Diriliş',
    series: 'SCP · Korku · 1040+', themeColor: '#ef4444', accent2: '#fbbf24',
    quote: 'Yedi zincir koptu—kızıl taht yükseliyor!', move: 'milat_transcendent_move', fenProxy: 'q', jpTag: '深紅王冠',
    sigName: 'Yedi Mühür Ufuk Patlaması', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Kan Tahtı Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Ağaç Çürümesi Çöküşü', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Kızıl Yıkım Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'scp_3812_milat_1040', name: 'SCP-3812 (Anlatı Üstü 1040+)', title: 'Katmanları Aşan Varlık · 1× Diriliş',
    series: 'SCP · Kozmik · 1040+', themeColor: '#c084fc', accent2: '#38bdf8',
    quote: 'Bu hikayenin bile bir üst katmanına çıktım.', move: 'milat_transcendent_move', fenProxy: 'q', jpTag: '叙事超越',
    sigName: 'Katman Silme Dalgası', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Anlatı Koruma Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Gerçeklik Yeniden Yazımı', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Üst Katman Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'scp_2747_anafabula_1040', name: 'SCP-2747 (Anafabula 1040+)', title: 'Yedi Dikenli Anti-Anlatı · 1× Diriliş',
    series: 'SCP · Kozmik · 1040+', themeColor: '#1e293b', accent2: '#f43f5e',
    quote: 'Yedi diken belirdiğinde bütün kareler silinir.', move: 'milat_chronos_move', fenProxy: 'b', jpTag: '七棘消滅',
    sigName: 'Yedi Diken Patlaması', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Siyah Diken Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Anlatı Mühürleme', riftKind: 'enemy_seal', riftVfx: 'chronos_fracture_burst',
    ultName: 'Boşluk Takas Kesişi', ultKind: 'swap_strike', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'scp_3125_fifth_1040', name: 'SCP-3125 (Beşinci Yıldız 1040+)', title: 'Beş Boyutlu Fikir Canavarı · 1× Diriliş',
    series: 'SCP · Korku · 1040+', themeColor: '#f43f5e', accent2: '#a855f7',
    quote: 'Beni düşündüğün anda aklın bana geçer.', move: 'milat_bastion_move', fenProxy: 'b', jpTag: '第五星辰',
    sigName: 'Beş Köşeli Yıldız Dalgası', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Antimemetik Hisar', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Zihin Stazı', riftKind: 'instant_stasis', riftVfx: 'chronos_fracture_burst',
    ultName: 'Beşinci Zincir Şimşek', ultKind: 'chain_lightning', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'azathoth_milat_dream_1040', name: 'Azathoth (Kör Rüya 1040+)', title: 'Kaos Merkezindeki Sultan · 1× Diriliş',
    series: 'Lovecraft · Korku · 1040+', themeColor: '#a855f7', accent2: '#fde047',
    quote: 'Gözlerimi açarsam tüm evren uyanışta erir.', move: 'milat_transcendent_move', fenProxy: 'q', jpTag: '盲目痴愚',
    sigName: 'Kaos Flütü Patlaması', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Dış Tanrı Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Rüya Çöküşü Çatlağı', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Kör Sultan Stazı', ultKind: 'instant_stasis', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'nyarlathotep_milat_1040', name: 'Nyarlathotep (Milat 1040+)', title: 'Bin Yüzlü Sürünen Kaos · 1× Diriliş',
    series: 'Lovecraft · Korku · 1040+', themeColor: '#dc2626', accent2: '#38bdf8',
    quote: 'Her yüzüm yeni bir tuzak, her hamlem bir bilmece.', move: 'milat_eclipse_move', fenProxy: 'q', jpTag: '千面混沌',
    sigName: 'Kara Firavun Patlaması', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Obsidyen Maske Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Yüz Değiştirme Takası', riftKind: 'swap_strike', riftVfx: 'chronos_fracture_burst',
    ultName: 'Gölge Elçisi Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'hastur_yellow_milat_1040', name: 'Hastur (Sarı Kral 1040+)', title: 'Carcosa’nın Efendisi · 1× Diriliş',
    series: 'Lovecraft · Korku · 1040+', themeColor: '#eab308', accent2: '#1e293b',
    quote: 'Sarı İşaret çizildiğinde Carcosa buraya iner.', move: 'milat_bastion_move', fenProxy: 'b', jpTag: '黄衣之王',
    sigName: 'Sarı İşaret Dalgası', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Carcosa Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Kraliyet Mührü', riftKind: 'enemy_seal', riftVfx: 'chronos_fracture_burst',
    ultName: 'Çifte Güneş Işını', ultKind: 'ray_3hit', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'cthulhu_milat_abyss_1040', name: 'Cthulhu (R’lyeh Milat 1040+)', title: 'Derinlerin Yüce Rahibi · 1× Diriliş',
    series: 'Lovecraft · Korku · 1040+', themeColor: '#10b981', accent2: '#38bdf8',
    quote: 'Ölü R’lyeh’in derinliklerinden uyanıyorum!', move: 'milat_chronos_move', fenProxy: 'r', jpTag: '深海旧神',
    sigName: 'R’lyeh Gelgit Dalgası', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Mercan Tapınak Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Dokunaç Çöküşü', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Derin Çağrı', ultKind: 'instant_summon', ultVfx: 'transcendent_apex_flash', summonId: 'kraken_tentacle',
  },
  {
    id: 'zalgo_hivemind_milat_1040', name: 'Zalgo (Milat Kaos 1040+)', title: 'Yedi Ağızlı Karanlık · 1× Diriliş',
    series: 'Korku · Analog · 1040+', themeColor: '#f43f5e', accent2: '#0f172a',
    quote: 'O geliyor... tahtadaki her harf bükülüyor.', move: 'milat_chronos_move', fenProxy: 'b', jpTag: '混沌侵食',
    sigName: 'Zalgo Bozulma Dalgası', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Karanlık Hisar', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Kaos Mührü', riftKind: 'enemy_seal', riftVfx: 'chronos_fracture_burst',
    ultName: 'Zincir Bozulma Şoku', ultKind: 'chain_lightning', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'boiled_one_milat_1040', name: 'The Boiled One (1040+)', title: 'Analog Yayın Fenomeni · 1× Diriliş',
    series: 'Korku · Analog · 1040+', themeColor: '#fb7185', accent2: '#fde047',
    quote: 'Ekranı kapatsan bile sesimi duymaya devam edersin.', move: 'milat_bastion_move', fenProxy: 'b', jpTag: '現象放送',
    sigName: 'Frekans Felç Dalgası', sigKind: 'instant_stasis', sigVfx: 'celestial_horizon_wave',
    defName: 'Yayın Kulesi Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Zihin Kilidi Mührü', riftKind: 'enemy_seal', riftVfx: 'chronos_fracture_burst',
    ultName: 'Kızıl Sinyal Patlaması', ultKind: 'chronos_fracture_pull', ultVfx: 'transcendent_apex_flash',
  },

  // === PACK 5: Dünya Mitolojisi & Bilim Kurgu 1040+ Milat (10) ===
  {
    id: 'zeus_milat_thunder_1040', name: 'Zeus (Milat Olimpos 1040+)', title: 'Göklerin Mutlak Kralı · 1× Diriliş',
    series: 'Mitoloji · Yunan · 1040+', themeColor: '#fde047', accent2: '#38bdf8',
    quote: 'Olimpos’un yıldırımı bin kırk göğü aydınlatır!', move: 'milat_transcendent_move', fenProxy: 'q', jpTag: '天雷神王',
    sigName: 'Olimpos Yıldırım Dalgası', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Aegis Gökyüzü Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Kraliyet Zincir Yıldırımı', riftKind: 'chain_lightning', riftVfx: 'chronos_fracture_burst',
    ultName: 'Kartal Gök Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'odin_milat_yggdrasil_1040', name: 'Odin (Yggdrasil Milat 1040+)', title: 'Dokuz Diyarın Bilge Kralı · 1× Diriliş',
    series: 'Mitoloji · İskandinav · 1040+', themeColor: '#38bdf8', accent2: '#f59e0b',
    quote: 'Gungnir asla ıskalamaz—dokuz diyar şahittir.', move: 'milat_eclipse_move', fenProxy: 'q', jpTag: '世界樹王',
    sigName: 'Gungnir Rün Patlaması', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Valhalla Rün Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Kuzgun Mızrak Işını', riftKind: 'ray_3hit', riftVfx: 'chronos_fracture_burst',
    ultName: 'Bifrost Aşkın Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'thor_milat_mjolnir_1040', name: 'Thor (Mjolnir Milat 1040+)', title: 'Ragnarok Fırtına Tanrısı · 1× Diriliş',
    series: 'Mitoloji · İskandinav · 1040+', themeColor: '#60a5fa', accent2: '#fde047',
    quote: 'Mjolnir indiğinde dağlar bile secde eder!', move: 'milat_chronos_move', fenProxy: 'r', jpTag: '雷鎚神威',
    sigName: 'Mjolnir Gök Gürültüsü', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Asgard Çekiç Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Şimşek Zinciri', riftKind: 'chain_lightning', riftVfx: 'chronos_fracture_burst',
    ultName: 'Fırtına Yaran Sıçrayış', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'ra_amun_milat_1040', name: 'Amun-Ra (Güneş Milat 1040+)', title: 'Ebedi Güneş Kayığı · 1× Diriliş',
    series: 'Mitoloji · Mısır · 1040+', themeColor: '#f59e0b', accent2: '#fef08a',
    quote: 'Güneşin ilk ışığı her karanlığı dağıtır!', move: 'milat_eclipse_move', fenProxy: 'q', jpTag: '太陽神舟',
    sigName: 'Güneş Diski Süpernovası', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Piramit Güneş Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Horus Altın Işını', riftKind: 'ray_3hit', riftVfx: 'chronos_fracture_burst',
    ultName: 'Şafak Kayığı Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'anubis_scales_milat_1040', name: 'Anubis (Terazi Milat 1040+)', title: 'Duat Kapısının Yargıcı · 1× Diriliş',
    series: 'Mitoloji · Mısır · 1040+', themeColor: '#fbbf24', accent2: '#6366f1',
    quote: 'Kalbin tüy kadar hafif değilse yargı kesindir.', move: 'milat_bastion_move', fenProxy: 'b', jpTag: '冥界天秤',
    sigName: 'Duat Ruh Çöküşü', sigKind: 'chronos_fracture_pull', sigVfx: 'celestial_horizon_wave',
    defName: 'Altın Çakal Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Gerçeklik Mührü', riftKind: 'enemy_seal', riftVfx: 'chronos_fracture_burst',
    ultName: 'Ruh Takası', ultKind: 'swap_strike', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'brahma_cosmos_milat_1040', name: 'Brahma (Yaratılış 1040+)', title: 'Dört Yüzlü Kozmik Mimar · 1× Diriliş',
    series: 'Mitoloji · Hindu · 1040+', themeColor: '#fb923c', accent2: '#fef08a',
    quote: 'Dört Veda tek bir kozmik nefeste birleşir.', move: 'milat_bastion_move', fenProxy: 'b', jpTag: '四面創世',
    sigName: 'Nilüfer Yaratılış Dalgası', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Lotus Taht Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Brahmastra Işını', riftKind: 'ray_3hit', riftVfx: 'chronos_fracture_burst',
    ultName: 'Dört Yön Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'vishnu_preserver_1040', name: 'Vishnu (Sudarshana 1040+)', title: 'Kozmik Düzen Koruyucusu · 1× Diriliş',
    series: 'Mitoloji · Hindu · 1040+', themeColor: '#38bdf8', accent2: '#fde047',
    quote: 'Sudarshana Çakrası dönerken düzen bozulmaz.', move: 'milat_eclipse_move', fenProxy: 'q', jpTag: '法輪守護',
    sigName: 'Sudarshana Çakra Dalgası', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Vaikuntha Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Zaman Koruma Stazı', riftKind: 'instant_stasis', riftVfx: 'chronos_fracture_burst',
    ultName: 'Garuda Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'wukong_victorious_milat_1040', name: 'Sun Wukong (Zafer Budası 1040+)', title: 'Yüce Gökler Eşiti · 1× Diriliş',
    series: 'Mitoloji · Kadim · 1040+', themeColor: '#fde047', accent2: '#ef4444',
    quote: 'Yetmiş iki dönüşümle her klonum bir kraldır!', move: 'milat_transcendent_move', fenProxy: 'q', jpTag: '闘戦勝仏',
    sigName: 'Ruyi Jingu Bang Patlaması', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Bulut Sırığı Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: '72 Klon Çağrısı', riftKind: 'instant_summon', riftVfx: 'chronos_fracture_burst', summonId: 'mirror_echo',
    ultName: 'Somersault Bulut Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'quetzalcoatl_solar_milat_1040', name: 'Quetzalcoatl (Milat 1040+)', title: 'Tüylü Güneş Yılanı · 1× Diriliş',
    series: 'Mitoloji · Kadim · 1040+', themeColor: '#2dd4bf', accent2: '#fbbf24',
    quote: 'Rüzgarın ve sabah yıldızının nefesi üzerinizde!', move: 'milat_chronos_move', fenProxy: 'b', jpTag: '羽蛇太陽',
    sigName: 'Güneş Rüzgarı Dalgası', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Yeşim Tapınak Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Tüylü Yıldırım Zinciri', riftKind: 'chain_lightning', riftVfx: 'chronos_fracture_burst',
    ultName: 'Gök Yılanı Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'emperor_gold_milat_1040', name: 'Altın Taht İmparatoru (1040+)', title: 'İnsanlığın Ölümsüz Işığı · 1× Diriliş',
    series: 'Warhammer · Bilim Kurgu · 1040+', themeColor: '#fbbf24', accent2: '#f43f5e',
    quote: 'Astronomican ışığı en karanlık yıldızı bile delip geçer!', move: 'milat_transcendent_move', fenProxy: 'q', jpTag: '黄金玉座',
    sigName: 'Astronomican Patlaması', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Altın Zırh Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Psişik İmparator Işını', riftKind: 'ray_3hit', riftVfx: 'chronos_fracture_burst',
    ultName: 'Custodes Çağrısı', ultKind: 'instant_summon', ultVfx: 'transcendent_apex_flash', summonId: 'omega_drone',
  },

  // === PACK 6: 1040+ Kozmik Milat Apex & Özgün Zirve (10) ===
  {
    id: 'alien_x_milat_forge_1040', name: 'Alien X (Milat Forge 1040+)', title: 'Yaratılış Ocağı Celestial · 1× Diriliş',
    series: 'Bilim Kurgu · Ben 10 · 1040+', themeColor: '#38bdf8', accent2: '#e2e8f0',
    quote: 'Üç ses onayladı: yeni bir evren yaratılıyor.', move: 'milat_transcendent_move', fenProxy: 'q', jpTag: '星雲創造',
    sigName: 'Galaktik Sıfırlama Dalgası', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Yıldızlı Hisar', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Zaman Durdurma Oyu', riftKind: 'instant_stasis', riftVfx: 'chronos_fracture_burst',
    ultName: 'Omnitrix Aşkın Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'primus_cybertron_1040', name: 'Primus (Cybertron 1040+)', title: 'Düzenin Kozmik Çekirdeği · 1× Diriliş',
    series: 'Bilim Kurgu · Transformers · 1040+', themeColor: '#38bdf8', accent2: '#fbbf24',
    quote: 'Tüm Matrix’in ışığı tek bir tahtta birleşti.', move: 'milat_bastion_move', fenProxy: 'r', jpTag: '創造中枢',
    sigName: 'Matrix Yıldız Patlaması', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Cybertron Çekirdek Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Enerjon Zincir Şoku', riftKind: 'chain_lightning', riftVfx: 'chronos_fracture_burst',
    ultName: 'Autobot Takas Koruması', ultKind: 'swap_strike', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'simon_sttgl_milat_1040', name: 'Simon (Super Tengen Toppa 1040+)', title: 'Galaksilerden Büyük Matkap · 1× Diriliş',
    series: 'Anime · Gurren Lagann · 1040+', themeColor: '#ef4444', accent2: '#38bdf8',
    quote: 'Matkabım gökleri değil, doğrudan kaderi deler!', move: 'milat_eclipse_move', fenProxy: 'q', jpTag: '天元突破',
    sigName: 'Super Giga Drill Break', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Spiral Enerji Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Olasılık Füzesi Çatlağı', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Galaksi Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'anos_venuzdonoa_milat_1040', name: 'Anos (Venuzdonoa 1040+)', title: 'Mantığı Yok Eden Kılıç · 1× Diriliş',
    series: 'Anime · Özgün · 1040+', themeColor: '#c084fc', accent2: '#ef4444',
    quote: 'Öldürüldüğüm için öleceğimi mi sandın?', move: 'milat_transcendent_move', fenProxy: 'q', jpTag: '理滅剣主',
    sigName: 'Venuzdonoa Mantık Yıkımı', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'İblis Kalesi Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Egil Grone Angdroa', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Kılıç Aşkın Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'featherine_script_1040', name: 'Featherine (Altın Yazıt 1040+)', title: 'Senaryo Cadısı Zirvesi · 1× Diriliş',
    series: 'Anime · Umineko · 1040+', themeColor: '#fb7185', accent2: '#fde047',
    quote: 'Bir kalem darbesiyle bu maçın sonunu yeniden yazarım.', move: 'milat_transcendent_move', fenProxy: 'q', jpTag: '観劇脚本',
    sigName: 'Kırmızı Hakikat Dalgası', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Altın Kitap Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Senaryo Durdurma', riftKind: 'instant_stasis', riftVfx: 'chronos_fracture_burst',
    ultName: 'Altın Kelebek Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'reimu_milat_border_1040', name: 'Reimu (Fantezi Mührü 1040+)', title: 'Hakurei Sınır Rahibesi · 1× Diriliş',
    series: 'Indie · Touhou · 1040+', themeColor: '#ef4444', accent2: '#f8fafc',
    quote: 'Fantezi Doğası aktif—hiçbir saldırı bana ulaşamaz!', move: 'milat_eclipse_move', fenProxy: 'q', jpTag: '夢想天生',
    sigName: 'Fantasy Nature Patlaması', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Hakurei Bariyer Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Yin-Yang Mührü', riftKind: 'enemy_seal', riftVfx: 'chronos_fracture_burst',
    ultName: 'Sınır Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'marisa_master_milat_1040', name: 'Marisa (Master Spark 1040+)', title: 'Sıradan Yıldız Büyücüsü · 1× Diriliş',
    series: 'Indie · Touhou · 1040+', themeColor: '#fde047', accent2: '#a855f7',
    quote: 'Tüm gökkuşağı gücünü tek bir lazere doldurdum, ze!', move: 'milat_chronos_move', fenProxy: 'b', jpTag: '極彩魔砲',
    sigName: 'Blazing Star Işını', sigKind: 'ray_3hit', sigVfx: 'celestial_horizon_wave',
    defName: 'Mini-Hakkero Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Yıldız Yağmuru Çatlağı', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Süpürge Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'sans_milat_judgment_1040', name: 'Sans (Yargı Salonu 1040+)', title: 'KARMA Koruyucusu · 1× Diriliş',
    series: 'Indie · Undertale · 1040+', themeColor: '#38bdf8', accent2: '#f8fafc',
    quote: 'İyi bir gün... bu karelerde kötü zaman geçireceksin.', move: 'milat_bastion_move', fenProxy: 'n', jpTag: '審判因果',
    sigName: 'Gaster Blaster Işını', sigKind: 'ray_3hit', sigVfx: 'celestial_horizon_wave',
    defName: 'Kemik Kalkan Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Mavi Ruh Çekimi', riftKind: 'swap_strike', riftVfx: 'chronos_fracture_burst',
    ultName: 'Kısayol Işınlanma', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'asriel_hyperdeath_milat_1040', name: 'Asriel (Hyperdeath 1040+)', title: 'Mutlak Ölüm Tanrısı · 1× Diriliş',
    series: 'Indie · Undertale · 1040+', themeColor: '#e879f9', accent2: '#fde047',
    quote: 'Yedi ruhun gökkuşağı tüm zaman çizelgelerini sarstı!', move: 'milat_transcendent_move', fenProxy: 'q', jpTag: '虹星神威',
    sigName: 'Hyper Goner Ufuk Patlaması', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Gökkuşağı Kalp Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Yıldız Alevi Çöküşü', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Chaos Saber Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
  {
    id: 'transcendent_emperor_1040', name: 'Transcendent Emperor (1040+)', title: '1040+ Kozmik Milat Tahtı · 1× Diriliş',
    series: 'Kozmik · Özgün Zirve · 1040+', themeColor: '#fde047', accent2: '#38bdf8',
    quote: 'Bin kırk efsanenin tahtında yeni bir milat doğuyor!', move: 'milat_transcendent_move', fenProxy: 'q', jpTag: '千四十皇',
    sigName: 'Kozmik Milat Ufuk Patlaması', sigKind: 'celestial_horizon_burst', sigVfx: 'celestial_horizon_wave',
    defName: 'Ebedi Milat Hisarı', defKind: 'eternity_bastion_wall', defVfx: 'eternity_bastion_dome',
    riftName: 'Zaman Çöküşü Çatlağı', riftKind: 'chronos_fracture_pull', riftVfx: 'chronos_fracture_burst',
    ultName: 'Aşkın Milat Sıçrayışı', ultKind: 'transcendent_apex_stride', ultVfx: 'transcendent_apex_flash',
  },
];

export const WAVE24_CHARACTERS: Record<string, AnimeCharacter> = {};
export const WAVE24_CHARACTER_IDS: CharacterId[] = [];
export const WAVE24_SURVIVAL_IDS: CharacterId[] = [];
export const WAVE24_BOSS_WEIGHT_IDS: CharacterId[] = [];

for (const s of SEEDS) {
  const mk = (
    slot: 'sig' | 'def' | 'rift' | 'ult',
    name: string,
    cost: number,
    cd: number,
    kind: Wave24EffectKind,
    vfx: AbilityDefinition['vfxType'],
    desc: string,
    color: string,
    maxKills?: number,
    stunReason?: Wave24EffectMeta['stunReason'],
    summonId?: CharacterId
  ): AbilityDefinition => {
    const id = `w24_${s.id}_${slot}`;
    WAVE24_ABILITY_EFFECTS[id] = { kind, maxKills, stunReason, summonId, duration: 4 };
    return {
      id,
      name,
      japaneseTag: s.jpTag,
      description: desc,
      cost,
      cooldownTurns: cd,
      targetType: TARGET_FOR_KIND[kind],
      vfxType: vfx,
      accentColor: color,
    };
  };

  WAVE24_CHARACTERS[s.id] = {
    id: s.id,
    name: s.name,
    title: s.title,
    series: s.series,
    themeColor: s.themeColor,
    glowColor: `${s.themeColor}66`,
    quote: s.quote,
    moveProfileLabel: MOVE_LABELS[s.move],
    movePattern: s.move,
    fenProxy: s.fenProxy,
    maxStepRange: 7,
    abilities: [
      mk('sig', s.sigName, 3, 2, s.sigKind, s.sigVfx, '8 yönlü 5 kare Kozmik Milat patlaması ve Ufuk Rünü yerleştirir.', s.themeColor, 5, 'horizon_bind', s.summonId),
      mk('def', s.defName, 3, 2, s.defKind, s.defVfx, 'Ebedi Hisar kurar: dostlara arınma, +1 kalkan ve +2 CE; rakibe staz.', s.accent2, undefined, 'bastion_stasis'),
      mk('rift', s.riftName, 4, 3, s.riftKind, s.riftVfx, '5×5 zaman çatlağı veya özel teknikle rakipleri biçer ve kilitler.', s.themeColor, 4, 'horizon_bind', s.summonId),
      mk('ult', s.ultName, 4, 3, s.ultKind, s.ultVfx, 'Aşkın Milat sıçrayışı (Ebedi Hisar bırakır + 3 rakip siler) veya final hamlesi.', s.accent2, 3, 'bastion_stasis', s.summonId),
    ],
  };
  WAVE24_CHARACTER_IDS.push(s.id);
  WAVE24_SURVIVAL_IDS.push(s.id);
  WAVE24_BOSS_WEIGHT_IDS.push(s.id);
}

export const WAVE24_PRESETS: LayoutPreset[] = [
  {
    id: 'wave24_anime_1040',
    name: 'Dalga 24 Anime 1040+: Goku, Vegeta, Gohan, Broly & Luffy',
    description: '1040+ Kozmik Milat anime efsaneleri tam siyah orduya karşı!',
    boardThemeId: 'celestial_dawn',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'vegeta_milat_ego_1040' },
      b1: { kind: 'anime', color: 'w', characterId: 'gohan_beast_milat_1040' },
      c1: { kind: 'anime', color: 'w', characterId: 'luffy_dawn_milat_1040' },
      d1: { kind: 'anime', color: 'w', characterId: 'goku_cosmic_milat_1040' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'ichigo_bankai_milat_1040' },
      g1: { kind: 'anime', color: 'w', characterId: 'saitama_milat_zero_1040' },
      h1: { kind: 'anime', color: 'w', characterId: 'jinwoo_monarch_milat_1040' },
      c3: { kind: 'anime', color: 'w', characterId: 'zoro_enma_milat_1040' },
      f3: { kind: 'anime', color: 'w', characterId: 'aizen_hogyoku_milat_1040' },
    },
  },
  {
    id: 'wave24_cosmic_1040',
    name: 'Dalga 24 Kozmik 1040+: TOAA, Presence, Lucifer & Beyonder',
    description: 'Marvel ve DC çoklu evren mimarlarının 1040+ çarpışması!',
    boardThemeId: 'quantum_obsidian',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'presence_milat_crown_1040' },
      b1: { kind: 'anime', color: 'w', characterId: 'lucifer_milat_dawn_1040' },
      c1: { kind: 'anime', color: 'w', characterId: 'beyonder_milat_omega_1040' },
      d1: { kind: 'anime', color: 'w', characterId: 'toaa_milat_source_1040' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'living_tribunal_milat_1040' },
      g1: { kind: 'anime', color: 'w', characterId: 'molecule_man_milat_1040' },
      h1: { kind: 'anime', color: 'w', characterId: 'sentry_golden_milat_1040' },
      c3: { kind: 'anime', color: 'w', characterId: 'perpetua_multiverse_1040' },
      f3: { kind: 'anime', color: 'w', characterId: 'thanos_astral_milat_1040' },
    },
  },
  {
    id: 'wave24_souls_1040',
    name: 'Dalga 24 Oyun & Souls 1040+: Kratos, Slayer, Vergil & Malenia',
    description: 'Elden Ring, God of War, DMC, DOOM ve Hollow Knight 1040+!',
    boardThemeId: 'milat_aurelia',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'doom_slayer_milat_1040' },
      b1: { kind: 'anime', color: 'w', characterId: 'dante_milat_rebellion_1040' },
      c1: { kind: 'anime', color: 'w', characterId: 'vergil_yamato_milat_1040' },
      d1: { kind: 'anime', color: 'w', characterId: 'kratos_milat_sparta_1040' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'malenia_bloom_milat_1040' },
      g1: { kind: 'anime', color: 'w', characterId: 'messmer_impaler_1040' },
      h1: { kind: 'anime', color: 'w', characterId: 'bayle_tyrant_milat_1040' },
      c3: { kind: 'anime', color: 'w', characterId: 'knight_void_milat_1040' },
      f3: { kind: 'anime', color: 'w', characterId: 'v1_ultrakill_milat_1040' },
    },
  },
  {
    id: 'wave24_scp_1040',
    name: 'Dalga 24 SCP & Korku 1040+: Scarlet King, 3812, Azathoth & Hastur',
    description: 'Anlatı ötesi SCP ve Lovecraft korku ordusu 1040+!',
    boardThemeId: 'quantum_obsidian',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'scp_3812_milat_1040' },
      b1: { kind: 'anime', color: 'w', characterId: 'scp_2747_anafabula_1040' },
      c1: { kind: 'anime', color: 'w', characterId: 'azathoth_milat_dream_1040' },
      d1: { kind: 'anime', color: 'w', characterId: 'scarlet_king_milat_1040' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'nyarlathotep_milat_1040' },
      g1: { kind: 'anime', color: 'w', characterId: 'hastur_yellow_milat_1040' },
      h1: { kind: 'anime', color: 'w', characterId: 'cthulhu_milat_abyss_1040' },
      c3: { kind: 'anime', color: 'w', characterId: 'zalgo_hivemind_milat_1040' },
      f3: { kind: 'anime', color: 'w', characterId: 'boiled_one_milat_1040' },
    },
  },
  {
    id: 'wave24_myth_1040',
    name: 'Dalga 24 Mitoloji 1040+: Zeus, Odin, Amun-Ra, Vishnu & Wukong',
    description: 'Dünya mitolojilerinin 1040+ Kozmik Milat panteonu!',
    boardThemeId: 'celestial_dawn',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'odin_milat_yggdrasil_1040' },
      b1: { kind: 'anime', color: 'w', characterId: 'thor_milat_mjolnir_1040' },
      c1: { kind: 'anime', color: 'w', characterId: 'ra_amun_milat_1040' },
      d1: { kind: 'anime', color: 'w', characterId: 'zeus_milat_thunder_1040' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'vishnu_preserver_1040' },
      g1: { kind: 'anime', color: 'w', characterId: 'wukong_victorious_milat_1040' },
      h1: { kind: 'anime', color: 'w', characterId: 'emperor_gold_milat_1040' },
      c3: { kind: 'anime', color: 'w', characterId: 'anubis_scales_milat_1040' },
      f3: { kind: 'anime', color: 'w', characterId: 'quetzalcoatl_solar_milat_1040' },
    },
  },
  {
    id: 'wave24_apex_1040',
    name: 'Dalga 24 1040+ Kozmik Milat: Transcendent Emperor & Zirve Kadro',
    description: '1040+ Kozmik Milat tarihi final kadrosu!',
    boardThemeId: 'milat_aurelia',
    pieces: {
      ...makeClassicBackRank('b', '8'),
      ...makeClassicPawns('b', '7'),
      ...makeClassicPawns('w', '2'),
      a1: { kind: 'anime', color: 'w', characterId: 'alien_x_milat_forge_1040' },
      b1: { kind: 'anime', color: 'w', characterId: 'simon_sttgl_milat_1040' },
      c1: { kind: 'anime', color: 'w', characterId: 'anos_venuzdonoa_milat_1040' },
      d1: { kind: 'anime', color: 'w', characterId: 'transcendent_emperor_1040' },
      e1: { kind: 'chess', color: 'w', type: 'k' },
      f1: { kind: 'anime', color: 'w', characterId: 'featherine_script_1040' },
      g1: { kind: 'anime', color: 'w', characterId: 'reimu_milat_border_1040' },
      h1: { kind: 'anime', color: 'w', characterId: 'asriel_hyperdeath_milat_1040' },
      c3: { kind: 'anime', color: 'w', characterId: 'sans_milat_judgment_1040' },
      f3: { kind: 'anime', color: 'w', characterId: 'primus_cybertron_1040' },
    },
  },
];
