export type CharacterId =
  | 'efe'
  | 'sensei'
  | 'pisi'
  | 'zeynep'
  | 'nuri'
  | 'sabri'
  | 'termo'
  | 'sakir'
  | 'amper'
  | 'girdap'
  | 'desibel'
  | 'kont'
  | 'general'
  | 'induksiyon'
  | 'baron_shadow'
  | 'baron_true'
  | 'narrator';

export type Expression =
  | 'normal'
  | 'shocked'
  | 'smug'
  | 'happy'
  | 'angry'
  | 'thinking'
  | 'hurt';

export type SceneBg =
  | 'bedroom_0247'
  | 'school_hallway'
  | 'physics_basement'
  | 'canteen'
  | 'school_rooftop'
  | 'school_yard'
  | 'satellite_twist'
  | 'city_power_grid'
  | 'flooded_yard'
  | 'mirror_hall'
  | 'river_ferry'
  | 'mecha_factory'
  | 'space_station'
  | 'quantum_realm';

export type GlitchType =
  | 'none'
  | 'zero_gravity'
  | 'zero_friction'
  | 'thermal_freeze'
  | 'static_shock'
  | 'satellite_alert';

export type MusicTrack = 'none' | 'menu' | 'school' | 'dojo' | 'lab' | 'boss' | 'twist';

export type GameMode = 'story' | 'hardcore';

export type EasterEggId =
  | 'old_calculator'
  | 'newton_apple'
  | 'schrodinger_tea'
  | 'spherical_cow'
  | 'super_static'
  | 'pisi_quantum'
  | 'air_resistance_real'
  | 'rope_snap'
  | 'right_hand_cramp'
  | 'einstein_tongue';

export interface DialogueChoice {
  label: string;
  replySpeaker: CharacterId;
  replyExpression: Expression;
  replyText: string;
}

export interface DialogueLine {
  speaker: CharacterId;
  expression: Expression;
  text: string;
  bg?: SceneBg;
  leftChar?: CharacterId;
  leftExpr?: Expression;
  rightChar?: CharacterId;
  rightExpr?: Expression;
  sfxBurst?: string;
  glitch?: GlitchType;
  shake?: boolean;
  choices?: DialogueChoice[];
}

export type LessonVisualType =
  | 'kisa_muz'
  | 'kamyonet'
  | 'density_layers'
  | 'adhesion_cohesion'
  | 'durability_cube'
  | 'motion_graph'
  | 'newton_laws'
  | 'energy_bars'
  | 'work_zero'
  | 'heat_temp'
  | 'thermal_expansion'
  | 'water_4c'
  | 'electroscope_charge'
  | 'faraday_cage'
  | 'boss_recap'
  | 'ohm_circuits'
  | 'magnet_field'
  | 'pressure_pascal'
  | 'buoyancy_archimedes'
  | 'waves_properties'
  | 'optics_mirrors'
  | 'optics_refraction'
  | 'vectors_river'
  | 'kinematics_graphs'
  | 'projectile_motion'
  | 'momentum_collision'
  | 'torque_balance'
  | 'simple_machines'
  | 'electric_plates'
  | 'magnetic_right_hand'
  | 'induction_ac'
  | 'circular_motion'
  | 'angular_momentum'
  | 'kepler_gravity'
  | 'shm_pendulum'
  | 'wave_interference'
  | 'bohr_quarks'
  | 'photoelectric_relativity'
  | 'modern_tech';

export interface LessonSlide {
  title: string;
  senseiLine: string;
  keyPoints: string[];
  formula?: string;
  mnemonic?: string;
  osymWarning?: string;
  visualType: LessonVisualType;
}

export interface TrapOption {
  text: string;
  isCorrect: boolean;
  feedback: string;
}

export interface TrapAttack {
  attacker: CharacterId;
  attackName: string;
  misconceptionClaim: string;
  options: TrapOption[];
  correctLawTitle: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
  topicTag: string;
}

export interface CodexEntry {
  episodeId: number;
  title: string;
  grade: string;
  summary: string;
  formulas: { expr: string; meaning: string }[];
  mnemonics: string[];
  osymTraps: string[];
}

export interface EpisodeData {
  id: number;
  season: 1 | 2 | 3 | 4;
  code: string;
  title: string;
  subtitle: string;
  yksTopic: string;
  villain: CharacterId;
  isBoss?: boolean;
  defaultBg: SceneBg;
  musicTheme: MusicTrack;
  introDialogue: DialogueLine[];
  lessonSlides: LessonSlide[];
  minigameTitle: string;
  minigameBrief: string;
  traps: TrapAttack[];
  questions: QuizQuestion[];
  outroDialogue: DialogueLine[];
  codex: CodexEntry;
}

export interface CurriculumEpisodeMeta {
  id: number;
  season: 1 | 2 | 3 | 4;
  code: string;
  title: string;
  yksTopic: string;
  subtopics: string;
  isBoss?: boolean;
  playable: boolean;
  teaserQuote?: string;
}

export interface SeasonMeta {
  id: 1 | 2 | 3 | 4;
  exam: 'TYT' | 'AYT';
  grade: string;
  title: string;
  subtitle: string;
  accentColor: string;
  bossName: string;
  twistNote?: string;
}

export interface EpisodeCompletion {
  stars: 1 | 2 | 3;
  bestScore: number;
  maxScore: number;
  completedAt: string;
}

export interface SaveState {
  playerName: string;
  gameMode: GameMode;
  freeStudyMode: boolean;
  completedEpisodes: Record<number, EpisodeCompletion>;
  easterEggsFound: EasterEggId[];
  soundEnabled: boolean;
  musicEnabled: boolean;
  canteenBuff: 'none' | 'tost' | 'cay';
}

export interface EasterEggDef {
  id: EasterEggId;
  title: string;
  icon: string;
  hint: string;
  description: string;
}
