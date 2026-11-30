import {
  ARCHER,
  BLUNT,
  MAGE,
  MERC_LIFESTEAL_MULT,
  EVT_METEOR,
  EVT_REFLECT,
  EVT_COUNTER,
  EVT_DMG_POISON,
  EVT_DMG_POISON_ALLY,
  type MeteorWire,
  INTENT,
  type Ghost,
  newGhost,
  GHOST,
  stepGhost,
  releaseGhost,
  ghostAlpha,
  ghostHidesAggro,
  personalityOf,
  PERSONALITY_IGNORE_MAX,
  RETREAT_SEC,
  KILL_HASTE_SEC,
  SIT_COND,
  SIT_RADIUS,
  SIT_STEP,
  type SitMods,
  type SitCtx,
  AURA_RADIUS,
  RETREAT_COOLDOWN,
  sameEpithetName,
  type Personality,
  CARDS,
  ENEMY_XP,
  ARMY_AGGRO,
  ARMY_LATERAL_SPACING,
  SPACING_BY_TYPE,
  spacingBetween,
  ARMY_RANK_SPACING,
  ARMY_ENGAGE_DISTANCE,
  ARMY_LEASH,
  ARMY_MARCH_SPEED,
  ARMY_SPAWN_DISTANCE,
  KNOCK_BOSS_FACTOR,
  KNOCK_STUN_SEC,
  defenseTakenMult,
  respawnTimeMult,
  rangeMultFor,
  areaMultFor,
  extraArrowDamage,
  REVIVE_HOLD,
  reviveCost,
  DEFAULT_DIFFICULTY,
  DIFFICULTY_REDUCTION,
  dodgeChanceOf,
  EVT_DODGE,
  EVT_INVULN,
  EVT_QUIT,
  EVT_WALL_HIT,
  EVT_HEAL,
  EVT_RICE,
  EVT_TENT,
  EVT_PAY,
  ST_BIT_REST,
  TENT,
  type TentWire,
  EF_SUPPLY,
  SUPPLY,
  critDamageMult,
  castTimeMult,
  mageAreaMult,
  EVT_SKILL,
  type WallWire,
  meleeArc,
  meleeReach,
  EVT_CRIT,
  EVT_BACKSTAB,
  EVT_KNOCK,
  EVT_DMG_ALLY,
  EVT_BOSS_HIT,
  EVT_DMG_ENEMY,
  EVT_DMG_ENEMY_CRIT,
  EVT_DMG_SHIELD,
  BOSS_SIZE,
  BOSS_BASIC,
  bossBasicStats,
  BOSS_SPEED_MULT,
  EVT_ARROW_HIT,
  EVT_ENEMY_ARROW_HIT,
  EVT_REVIVE,
  EVT_SHIELD_BLOCK,
  EVT_SHIELD_BREAK,
  REVIVE_HP_FRAC,
  REVIVE_INVULN_SEC,
  REVIVE_RADIUS,
  REVIVE_DECAY_FACTOR,
  STAGE_COUNT,
  ARCHER_KITE_HOME_PULL,
  inSpearBox,
  inBox,
  usesBox,
  boxWidthMult,
  ARCHER_KITE_SPEED_MULT,
  OFFER_SIZE,
  cardRow,
  xpNeeded,
  type CardEffect,
  BULLET_DAMAGE,
  LEVELUP_PUSH_DISTANCE,
  LEVELUP_PUSH_RADIUS,
  LEVELUP_STUN_SEC,
  SWING_VISUAL_SEC,
  WEAPONS,
  WEAPON_SWITCH_DELAY_SEC,
  BULLET_RADIUS,
  BULLET_RANGE,
  BULLET_SPEED,
  CAMP_FIRST_SPAWN_SEC,
  CAV_EVADE_SEC,
  CAV_EVADE_SPEED_FRAC,
  CAV_DECAY_SEC,
  CAV_MOMENTUM_AFTER_HIT,
  CAV_FLANK_MAX_SEC,
  CAV_RETREAT_HP,
  CAV_SELF_DEFENSE,
  CAVALRY,
  CHARGE_DURATION_SEC,
  CHARGE_TARGET_RADIUS,
  CAMP_MAX,
  CAMP_OFFERS,
  CAMP_USE_RADIUS,
  SHIELD,
  cavSpeed,
  chargeBonus,
  ENEMY_ARROW_SPEED,
  ENEMY_GOLD,
  ENEMY_MAX,
  ENEMY_SPAWN_DISTANCE,
  ENEMY_SPAWN_WEIGHTS,
  ENEMY_STATS,
  ENEMY_BOX_WIDTH_MULT,
  FIRE_COOLDOWN_SEC,
  FORMATION_TURN_RATE,
  MAX_PLAYERS,
  MERC_ARROW_SPEED,
  MERC_RESPAWN_SEC,
  MERC_STATS,
  NAME_MAX_LENGTH,
  NO_TYPE,
  PLAYER_RADIUS,
  SPEAR,
  SPEAR_AVOID_RADIUS,
  TICK_RATE,
  UNIT_TYPES,
  WORLD_SIZE,
  angleDiff,
  clampToWorld,
  mercPrice,
  sanitizeInput,
  DEFAULT_PRESETS,
  layoutFormation,
  layoutProtective,
  sanitizeFormation,
  type BulletWire,
  type CampWire,
  type ChestWire,
  type RiceWire,
  type TourInfo,
  type TourMatchInfo,
  type EnemyWire,
  type EventWire,
  type GameInfo,
  type GameStatus,
  type ResultPlayer,
  type StagePhase,
  type MercWire,
  type MercStat,
  SHIELD_FRONT_ARC,
  ARCHER_STRAFE_SEC,
  ASSAULT_LEASH_MULT_CAVALRY,
  BLUNT_SHIELD_PREF,
  ENEMY_SURROUND_RANGE,
  CAV_TARGET_WEIGHT,
  GUARD_THREAT_RADIUS,
  HERO_WARD_WEIGHT,
  SPEAR_WATCH_RANGE,
  STANCE_ASSAULT,
  STANCE_DEFEND,
  STANCE_HOLD,
  STANCE_PROTECT,
  STANCE_SPREAD,
  BOSS_CAV,
  BOSS_HP_STAGE_MULT,
  ST_ROOT,
  ST_SLOW,
  ST_STUN,
  BOSS_SKILL_NAMES,
  BSK_CHARGE,
  BSK_KICK,
  BSK_ROAR,
  BSK_SLASH,
  BSK_SPRINT,
  BFX_CRASH,
  BFX_MTHRUST,
  BFX_MSWING,
  BFX_MBASH,
  BFX_MSMASH,
  MELEE_TEAM_ENEMY,
  MELEE_TEAM_BOSS,
  MELEE_TEAM_ALLY,
  BSK_STEALTH,
  EF_STEALTH,
  BFX_IMPACT,
  BFX_ROAR,
  BFX_SLASH,
  EVT_BOSSFX,
  TELE_BAND,
  TELE_CIRCLE,
  TELE_CONE,
  TELE_LINE,
  HZ_FIRE,
  HZ_RAIN,
  HZ_DRAINRING,
  type TeleWire,
  type MatchRecord,
  BOSS_NECRO,
  EF_SKEL,
  EF_ELITE,
  EF_POST,
  EF_CMD,
  EF_FLAG,
  ST_BIT_STUN,
  ST_BIT_ROOT,
  ST_BIT_SLOW,
  ST_BIT_BLIND,
  ST_BLIND,
  type TourMatchRecord,
  type TourSideRec,
  type HazardWire,
  WARD_WEIGHT,
  CHEST_OPEN_RADIUS,
  TOURNAMENT_ARENA_RADIUS,
  TerrainMap,
  generateTerrain,
  type TerrainWire,
  TOURNAMENT_END_SEC,
  TOURNAMENT_OUTRO_SEC,
  tourGames,
  TOUR_DUEL,
  TOUR_MERCS,
  TOUR_ALL,
  TOUR_POINTS,
  TOUR_MODE_NAMES,
  TOURNAMENT_START_DIST,
  isTournamentStage,
  tournamentRoundName,
  CAMP_TIER_SEC,
  CAMP_TIER_DECAY,
  SHAKEN_DEATHS,
  SQUAD_CLEAR_GOLD,
  SQUAD_FIRST_SEC,
  SQUAD_INTERVAL_MIN,
  SQUAD_INTERVAL_STAGE,
  SQUAD_MARCH_MULT,
  SQUAD_SPAWN_DISTANCE,
  SHAKEN_FRAC,
  SHAKEN_GRACE_SEC,
  SHAKEN_MIN_ARMY,
  SHAKEN_WINDOW_SEC,
  SWARM_MAX,
  SWARM_PER_MERC,
  TIER_BUY_MULT,
  TIER_RESPAWN_EXTRA,
  campMaxTier,
  decodeOffer,
  encodeOffer,
  unitCost,
  type LegendId,
  type LegendScope,
  legendKey,
  LEGEND_CONST,
  POISON_SEC,
  MERC_NAME_COUNT,
  MERC_XP_OVERFLOW,
  newCareer,
  type MercCareer,
  type ResultMerc,
  type ResultWeapon,
  type TourMvp,
  mercXpNeed,
  MERC_XP_TYPE_MULT,
  MAX_TIER,
  luckWeight,
  REROLL_MAX,
  REROLL_PER_PICK,
  REROLL_START,
  TIER_AREA,
  TIER_CAST,
  TIER_CHARGE,
  TIER_COUNTER,
  tierDmg,
  tierHp,
  skillOn,
  SK,
  ACTIVE_CD,
  EVT_MERC_SKILL,
  levelHp,
  levelDmg,
  levelXpCap,
  levelXpAt,
  mercLevel,
  promoLevel,
  TIER_REACH,
  TIER_SHIELD,
  TIER_SPEED,
  upgradeCost,
  type PlayerInput,
  type PlayerState,
  type UnitStats,
  TUNE,
} from "@mercenary/shared";
import { resolveHit, type Hit, type HitResult } from "./combat.js";
import { BossSystem } from "./boss/system.js";
import type { BossKitState } from "./boss/types.js";
import { BOSS_LORD, HALL, HALL_ENTRY, HALL_LORD, clampToHall, hallSolids, inHall, GATE_X, GATE_Y, HZ_GATE, RAMP_DOWN_AT, RAMP_OUT, RAMP_TOP_AT, RAMP_Y0, RAMP_Y1, RING, SIEGE, WALL_STRIPS, castleSolids, clampToWallTop, wallPathAt, WALL_CORNER_S, WALL_PATH_LEN, inCastleZone, inCourtyard, rampSideAt, type SiegeInfo } from "@mercenary/shared";
import { type ArmySlot, SQUAD_KINDS, armyComposition, armyLayout, armySize, bossTypeOf, squadComposition, squadLayout, squadSize } from "./stage.js";

/** 이 대상(주인공 또는 병종)에게 전설 능력이 있는가 */
/** 한 번에 n발을 쏠 때 i번째 화살의 각도 오프셋: 0번은 정면, 나머지는 좌우로 번갈아 퍼진다 */
const ENEMY_RAM_LOSS_FRAC = 0.35; // 충돌형 적 기병이 부딪힐 때 잃는 속도(아군 기병 충돌 손실 대비)
const fanOffset = (i: number, n: number): number => {
  if (i === 0 || n <= 1) return 0;
  const k = Math.ceil(i / 2);
  return (i % 2 === 1 ? 1 : -1) * k * TUNE.MULTISHOT_SPREAD;
};

const POISON_PULSE_SEC = 0.5;
/** 이보다 작은 돌격 피해는 카운터로 치지 않는다(막 출발한 기병) */
const COUNTER_MIN = 1;
/** 카운터로 밀려나는 거리(px): 돌격 피해가 클수록 멀리 튕긴다 */
const counterKnock = (amount: number): number => 50 + amount * 2;
/** 속도가 이만큼(0..1)은 붙어 있어야 카운터가 일어난다(멈춰 있는 기병은 해당 없음) */
const COUNTER_MOMENTUM = 0.1;
const DOT_RESULT = (damage: number): HitResult => ({ body: damage, shield: 0, reflected: 0, shieldBroke: false, backstab: false });

const hasLegend = (mods: Mods, id: LegendId, scope: LegendScope): boolean => mods.legends.has(legendKey(id, scope));

/** 연속 명령(Alt) 한 칸: 이동·공격·지점 방어와 기병 전술(진형 파괴 sweep·후방 공격 rear) */
interface QueuedCmd {
  kind: "move" | "attack" | "auto" | "hold" | "sweep" | "rear";
  x: number;
  y: number;
}
const QUEUE_MAX = 8; // 병종마다 줄 세울 수 있는 명령 수

/** 용병 능력치 강화 묶음(전체용 하나, 병종별 다섯). 배율 계열은 1에서, 가산 계열은 0에서 시작한다. */
type MercMods = Record<MercStat, number>;
const MULT_STATS: readonly MercStat[] = ["hp", "dmg", "atkSpeed", "speed", "range", "area", "xp"];
const newMercMods = (): MercMods => ({
  hp: 1, dmg: 1, atkSpeed: 1, speed: 1, range: 1, area: 1, respawn: 0, cast: 0,
  crit: 0, critMult: 0, defense: 0, dodge: 0, regen: 0, lifesteal: 0, pierce: 0, multi: 0, poison: 0, slow: 0, armor: 0, knock: 0, thorns: 0, xp: 1, quiver: 0,
});
/** 전체 강화와 병종 강화를 합친 값 */
const NO_PERSONALITY: Personality = { name: "", short: "", mods: {}, ignore: 0 };
const mstat = (mods: Mods, type: number, stat: MercStat): number =>
  MULT_STATS.includes(stat) ? mods.all[stat] * mods.type[type]![stat] : mods.all[stat] + mods.type[type]![stat];

/** 레벨업 카드로 쌓이는 강화 수치(배율은 1이 기본) */
interface Mods {
  legends: Set<string>; // 고른 전설 능력(legendKey: 능력@대상)
  goldMult: number;
  xpMult: number;
  bounty: number;
  all: MercMods;
  type: MercMods[];
  heroSpeed: number;
  heroDmg: number;
  heroHp: number; // 최대 체력 카드의 합(기본+레벨 체력에 합산 %)
  heroDefense: number;
  heroDodge: number;
  heroRange: number;
  heroPierce: number;
  heroMulti: number;
  heroQuiver: number; // 전통 크기 추가(발)
  cavLossMult: number; // 기병·기마가 충돌로 잃는 속도 배율(충돌 감속 카드마다 곱해서 줄어든다)
  heroPoison: number;
  heroArmor: number;
  heroCrit: number;
  heroCritMult: number;
  heroArea: number;
  heroKnock: number;
  heroThorns: number; // 근접 반사 고정 피해
  heroFireRate: number;
  heroRegen: number;
  heroLifesteal: number;
  heroShield: number; // 방패 체력 최대치 추가
  heroShieldRegen: number; // 방패 재생 속도 추가 비율
  heroCast: number; // 지팡이 시전 속도 합계(주문 시간 = 1/(1+합)배)
  heroSkillPow: number; // 스페이스 스킬 효과 합계(거리·시간·피해·크기 = 1+합배)
  heroSkill: number; // 스페이스 스킬 회복 속도 합계(쿨타임 = 1/(1+합)배)
}

const newMods = (): Mods => ({
  legends: new Set(),
  goldMult: 1,
  xpMult: 1,
  bounty: 1,
  all: newMercMods(),
  type: UNIT_TYPES.map(() => newMercMods()),
  heroSpeed: 1,
  heroDmg: 1,
  heroHp: 0,
  heroDefense: 0,
  heroDodge: 0,
  heroRange: 1,
  heroPierce: 0,
  heroMulti: 0,
  heroQuiver: 0,
  cavLossMult: 1,
  heroPoison: 0,
  heroArmor: 0,
  heroCrit: 0,
  heroCritMult: TUNE.CRIT_BASE_MULT,
  heroArea: 1,
  heroKnock: 0,
  heroThorns: 0,
  heroFireRate: 1,
  heroRegen: 0,
  heroLifesteal: 0,
  heroShield: 0,
  heroShieldRegen: 0,
  heroCast: 0,
  heroSkillPow: 0,
  heroSkill: 0,
});

export interface Slot {
  aimSet?: number; // 회전 속도를 제한한 조준 방향(TURN_HERO)
  away: boolean; // 접속이 끊겨 돌아오기를 기다리는 중. 주인공은 제자리에 서고 적에게 노려지지 않는다.
  switchCd: number; // 무기를 바꾼 직후 공격할 수 없는 남은 시간
  mods: Mods;
  state: PlayerState;
  input: PlayerInput;
  fireCd: number;
  ammo: number; // 주인공 궁수의 남은 화살
  reloadT: number; // 전통을 채우는 데 남은 시간(0이면 채우는 중이 아니다)
  arrowShots: number; // 이번 사격에서 나가는 화살 수
  dryT: number; // 금화가 모자라 못 쏜 표시가 남은 시간
  stormBurst?: boolean; // 폭풍 연사가 방금 터졌다(바로 다음 공격은 다시 터지지 않는다)
  stunT?: number; // 기절 남은 시간(움직이지도 공격하지도 못한다)
  rootT?: number; // 속박 남은 시간(움직이지 못한다)
  slowT?: number; // 둔화 남은 시간
  blindT?: number; // 실명 남은 시간(시야가 좁아진다)
  slowMult?: number; // 둔화 중 이동 속도 배율
  windT: number; // 주문(지팡이)을 외우는 남은 시간. 0이면 외우는 중이 아니다
  skillCd: number; // 스페이스 스킬 쿨타임이 남은 시간(무기를 바꿔도 공유)
  slamT: number; // 철퇴 충격파를 모으는 남은 시간(0이면 모으는 중이 아니다)
  slamMax: number;
  slamCrit: boolean;
  skillMax: number; // 마지막으로 쓴 스킬의 전체 쿨타임
  boostT: number; // 기마 가속이 남은 시간
  dashT: number; // 돌진·후퇴가 남은 시간
  dashVx: number;
  dashVy: number;
  dashStrike: boolean; // 돌진이 끝나면 찌른다(창)
  offerBoxed: boolean; // 지금 떠 있는 선택지가 상자 보너스로 뽑힌 것인가
  ghost?: Ghost; // 활 은신 스킬 상태
  picks: number[]; // 지금까지 고른 카드(CARDS 번호, 고른 순서). Tab 표에 보여 준다
  restTent: number; // 쉬고 있는 텐트 번호(0이면 쉬지 않음)
  dashHit: Set<number>; // 이번 돌진에서 이미 지나가며 벤 적(번호)
  chargeT: number; // 철퇴를 꾹 누르고 모은 시간(초). 0이면 모으는 중이 아니다
  mom: number; // 기마 주인공의 속도(0~1). 달리면 오르고 멈추면 줄어든다
  stances: number[]; // 병종별 진형 모드
  holdPts: [number, number][]; // 병종별 지점 방어 지점
  holdSets: boolean[]; // 병종별로 지점을 한 번이라도 지정했다
  holdFacings: number[]; // 병종별 지점 방어 진형이 바라보는 방향
  orders: ({ kind: number; x: number; y: number; left: number; targetId: number; seq: number } | null)[]; // 병종별 이동(1)/공격(0) 지시
  queue: QueuedCmd[][]; // 병종별 연속 명령(Alt): 진행 중인 지시가 끝나면 차례로 이어서 실행한다
  deaths: number[]; // 최근 용병이 쓰러진 시각(사기 저하 판정)
  shakenGrace: number; // 사기 저하가 다시 걸리지 않는 남은 시간
  leadFlat: number; // 카드로 얻은 통솔력(고정)
  leadPct: number; // 통솔력 비율 카드의 합
  haste: Record<string, number>; // 전장의 함성 중첩(대상별: hero 또는 병종 번호)
  hasteT: Record<string, number>;
  zones: number[]; // 진형: 병종별 구역
  spacing: number; // 진형 간격 배율
  revives: number; // 동료를 일으켜 세운 횟수
  mercLog: ResultMerc[]; // 해고·이탈로 떠난 용병의 전적(결과 화면용)
  stats: { dealt: number; taken: number; downs: number; mercDeaths: number; gold: number; wins: number; champion: number }; // 기록용 누적
  detail: SlotDetail; // 밸런스 통계용 세부 기록(병종별 고용·피해·쓰러짐, 무기별 사용 시간, 고른 카드, 스테이지별 합계)
  facing: number; // 진형이 바라보는 방향. 조준 방향을 천천히 따라간다
  difficulty: number; // 이 플레이어의 난이도(DIFFICULTY_REDUCTION 인덱스). 방에서 판이 시작되기 전에만 바뀐다
  shieldIdle: number; // 마지막으로 방패 체력이 깎인 뒤 지난 시간(초). 차오르기 시작할 때를 잰다
  shieldDelay: number; // 차오르기 시작하기까지 필요한 시간(깨졌으면 더 길다)
}

/** 밸런스 통계용 세부 기록. 배열은 병종 번호(기병·창병·궁병·검방병·둔기병·마법사) 순서다. */
export interface SlotDetail {
  hired: number[]; // 병종별 고용 횟수
  mercDeaths: number[]; // 병종별 용병 쓰러짐
  dealtMerc: number[]; // 병종별 용병이 적에게 준 피해
  dealtHero: number[]; // 주인공이 든 무기(병종 속성)별로 준 피해
  takenMerc: number[]; // 병종별 용병이 받은 피해
  takenHero: number; // 주인공이 받은 피해
  heroSec: number[]; // 무기(병종 속성)별로 든 시간(초)
  heroKills: number[]; // 무기별 처치
  heroTaken: number[]; // 무기를 든 동안 받은 피해
  cards: Record<string, number>; // 고른 카드 이름별 횟수
  stage: Record<number, [dealt: number, taken: number, heroDowns: number, mercDeaths: number]>; // 스테이지별 합계
}
const newDetail = (): SlotDetail => ({ hired: [0, 0, 0, 0, 0, 0], mercDeaths: [0, 0, 0, 0, 0, 0], dealtMerc: [0, 0, 0, 0, 0, 0], dealtHero: [0, 0, 0, 0, 0, 0], takenMerc: [0, 0, 0, 0, 0, 0], takenHero: 0, heroSec: [0, 0, 0, 0, 0, 0], heroKills: [0, 0, 0, 0, 0, 0], heroTaken: [0, 0, 0, 0, 0, 0], cards: {}, stage: {} });

interface Fighter {
  id: number;
  type: number;
  x: number;
  y: number;
  hp: number;
  atkT: number; // 공격 예비 동작 남은 시간(0이면 공격 중 아님)
  atkAng: number;
  face: number; // 바라보는 방향(마지막으로 이동·공격한 방향). 방패가 막는 방향이기도 하다
  cd: number;
  shield: number; // 방패 체력(검방병). 깨지면 0
  regenT: number; // 깨진 방패가 재생될 때까지 남은 시간(0이면 해당 없음)
  momentum: number; // 기병의 속도 0..1. 이동하면 오르고 멈추면 줄며, 공격하면 크게 준다
  chargeSnap: number; // 공격 예비 동작을 시작할 때 정해진 돌격 추가 피해
}

/** 적 AI가 보는 아군(주인공·용병) */
export interface Foe {
  x: number;
  y: number;
  r: number;
  type: number; // 병종(주인공은 NO_TYPE)
  face: number;
  shield: number;
  ranged: boolean;
  vx: number; // 이동 속도(px/s). 움직이는 대상을 앞질러 가는 데 쓴다
  vy: number;
  f: Friendly;
}

export interface Enemy extends Fighter {
  contrib?: Map<number, { d: number; t: number }>; // 이 적에게 피해를 준 용병별 피해량과 마지막 시각(어시스트 판정)
  staggerXpT?: number; // 경직 경험치를 마지막으로 준 시각
  ghost?: Ghost; // 은신(투명화) 상태: 투명도가 절반 이하면 어그로가 풀린다
  flankT: number; // 기병이 우회 접근에 쓴 시간
  evadeT: number; // 기병이 공격 뒤 물러나는 남은 시간
  cmdAtk?: number; // 진군령 계열 명령으로 곱해 둔 공격 강화(풀 때 이만큼 나눈다)
  cmdRed?: number; // 같은 명령의 받는 피해 감소 비율
  cmdKind?: number; // 받은 명령 종류(1 진군령·2 포위령·3 집결령)
  ringAng?: number; // 포위령: 포위망에서 서는 각도
  ringOut?: number; // 포위령: 이 졸개가 서는 바깥쪽 추가 거리(궁병)
  cmd?: boolean; // 군주의 진군령을 받아 대열을 갖춰 전진 중(피해 감소·공격 강화)
  flag?: boolean; // 그 대열의 깃발병(쓰러지면 대열이 무너진다)
  ram?: boolean; // 충돌형 기병: 창으로 찌르지 않고 몸으로 부딪혀 밀고 지나간다
  ramT?: number; // 부딪힌 뒤 빠져나가 속도를 다시 붙이는 남은 시간
  ramKey?: number; // 마지막으로 공격 방식(충돌/찌르기)을 정한 대상
  ramHold?: number; // 방식을 다시 정할 수 있기까지 남은 시간(대상이 오락가락해도 방식이 떨리지 않게)
  ramMin?: number; // 이번 돌진에서 대상에 가장 가까웠던 거리(이보다 멀어지면 지나친 것)
  rage?: number; // 보스군 격노 단계(이동 속도가 단계마다 조금씩 빨라진다)
  poisonT?: number; // 독이 남은 시간
  poisonDps?: number;
  poisonOwner?: number;
  poisonSrc?: Merc;
  poisonAcc?: number; // 아직 숫자로 띄우지 않은 독 피해
  venom?: boolean; // 독 화살을 쏘는 궁병(맞은 아군이 중독된다)
  stunT?: number; // 경직(움직이지도 공격하지도 못하는) 남은 시간
  slowT?: number; // 둔화(얼음 화살) 남은 시간
  slowMult?: number; // 둔화 중 이동 속도 배율
  supply?: number; // 군량병이 남은 시간(있으면 군량병)
  skel?: boolean; // 안개 속 시체에서 되살아난 스켈레톤
  bk?: BossKitState; // 장군의 스킬 상태
  invulnT?: number; // 무적 남은 시간(운석 맞춤 무적 등)
  buffT?: number; // 돌격 함성(보스군 강화)이 남은 시간
  buffMult?: number; // 그 강화로 올려 둔 피해 배율(끝나면 이만큼 나눈다. 없으면 돌격 함성 값)
  elite?: boolean; // 군주의 정예(근위대·성문 개방 돌격 기병): 전용 그림으로 그린다
  hold?: boolean; // 제자리를 지킨다(움직이지 않고 사거리 안의 대상만 공격). 성 안 수비대는 성문이 뚫리면 풀린다
  art?: boolean; // 성 안 수비대 전용 그림(성문이 뚫려 움직여도 유지)
  postS?: number; // 성벽 위 수비병이 서 있는 길 위치(WALL_PATH)
  post?: boolean; // 성벽 위 수비병(성벽 통로 안에 갇혀 있다)
  guard?: boolean; // 군주의 근위대(살아 있는 동안 군주가 받는 피해가 줄어든다)
  maxHp: number;
  shieldMax: number;
  dmgMult: number;
  boss: boolean; // 보스군의 장군
  army: boolean; // 보스군 소속(진형 자리를 지킨다)
  squad: number; // 소대 번호(0이면 소속 없음). 소대도 진형 자리를 지킨다
  slotF: number; // 진형 자리(행군 방향 기준)
  slotL: number;
}
export interface Merc extends Fighter {
  career: MercCareer; // 전적(공헌 점수의 재료)
  retreatT?: number; // 체력이 낮아 진형으로 물러나는 남은 시간(성격 "수줍은"·"늙은")
  retreatCd?: number; // 다시 물러날 수 있을 때까지
  sit?: SitMods; // 지금 켜진 성격 상황 효과(합친 값)
  sitCode?: number; // 첫 번째 켜진 규칙(+n 이로움 / -n 불리함, 0 없음)
  homeDist?: number; // 진형 자리에서 떨어진 거리(AI가 갱신)
  streak?: number; // 쓰러지지 않고 싸운 시간(초, 표시용)
  streakMerit?: number; // 쓰러지지 않고 쌓은 기여도 — 경험치 배율의 기준
  combatT?: number; // 마지막으로 피해를 주고받은 뒤 남은 "싸우는 중" 시간
  guardT?: number; // 수비 태세(창병 2단계) 남은 시간
  guardTick?: number; // 다음 찌르기까지
  skCd?: [number, number]; // 액티브 스킬(2·4단계) 쿨다운 남은 시간
  skThink?: number; // 다음 발동 판단까지
  thornFxT?: number; // 가시 방패 반사 이펙트를 마지막으로 보낸 시각
  stealthT?: number; // 은신 남은 시간(적이 노리지 못한다)
  stealthShot?: boolean; // 은신이 풀려 다음 화살이 강하다
  tauntT?: number; // 도발 결계 남은 시간(적이 이 용병을 먼저 노린다)
  dashT?: number; // 일제 질주 남은 시간
  hasteT?: number; // 성격 "날쌘": 처치 뒤 빨라진 남은 시간
  auraDmg?: number; // 성격 "늙은" 곁에 있어서 받는 공격력 보너스
  matchBase?: number; // 토너먼트 경기를 시작할 때의 공헌 점수(이번 경기의 기여도 = score - matchBase)
  owner: number;
  respawn: number;
  paid: number; // 고용에 쓴 금화(해고 환급 기준)
  evadeT: number; // 기병이 공격 뒤 물러나는 남은 시간
  flankT: number; // 기병이 우회 접근에 쓴 시간
  intent?: number; // 이번 틱에 하려는 일(INTENT). 머리 위 표시용
  ammo?: number; // 궁병 용병의 남은 화살(없으면 가득)
  reloadT?: number; // 궁병 용병 장전이 끝나기까지 남은 시간
  intentArg?: number; // 의도의 대상 병종
  orderSeen?: number; // 마지막으로 판정한 지시 번호
  ignoring?: boolean; // 지금 받은 지시를 무시하는 중(성격)
  ignoredLast?: boolean; // 바로 앞 지시를 무시했다
  ignoreT?: number; // 개인 명령을 무시한 뒤 "내 방식대로"를 보여 주는 남은 시간
  num: number; // 주인별 용병 번호(1부터)
  cmd?: { kind: "mark" | "move" | "attack"; type: number; x: number; y: number; left: number }; // 이름으로 받은 개인 명령(병종 지시·진형을 새로 주면 풀린다)
  stunT?: number; // 기절·속박 남은 시간(움직이지도 공격하지도 못한다)
  slowT?: number; // 둔화 남은 시간
  slowMult?: number; // 둔화 중 이동 속도 배율
  runId?: number; // 기병이 마지막으로 친 대상(그 뒤로 돌아 들어간다)
  cv?: { seq: number; pts: [number, number, boolean][]; i: number; t: number; done: boolean }; // 기병 전술 지시(진형 파괴·후방 공격)의 경로: [x, y, 달려 들어가는 구간인가]
  stormBurst?: boolean; // 폭풍 연사가 방금 터졌다(바로 다음 공격은 다시 터지지 않는다)
  lockId?: number; // 기병이 노리기로 정한 대상(잠시 유지한다)
  lockT?: number;
  skipId?: number; // 접근하지 못해 포기한 대상(잠시 건너뛴다)
  skipT?: number;
  stuckT?: number; // 대상에게 다가가지 못한 시간
  winX?: number; // 접근 관찰 구간의 시작 자리
  winY?: number;
  brawl?: boolean; // 기병이 마무리 싸움 중(대상 체력이 얼마 안 남아 치고 빠지지 않는다)
  tier: number; // 강화 단계 0~4
  nameId: number;
  xp: number; // 강화에 쓰는 경험치
}

export interface Bullet {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  left: number;
  hostile: boolean;
  damage: number;
  srcType: number;
  owner: number; // 처치 보상을 받을 플레이어(적 투사체는 0)
  radius: number;
  pierce: number; // 더 뚫고 지나갈 수 있는 적 수
  hi?: boolean; // 쏜 곳이 고지대인가(처음 움직일 때 정해진다)
  crit: boolean;
  hitIds: Set<number>; // 이미 맞힌 적(관통 중 중복 피해 방지)
  poison?: number; // 독 피해 비율(화살 피해 대비, 지속 POISON_SEC초)
  merc?: Merc; // 쏜 용병(경험치를 받는다)
  steal?: number; // 장군 투사체: 몸에 들어간 피해의 이 비율만큼 쏜 장군이 회복한다
  srcId?: number; // 장군 투사체를 쏜 장군 번호
  kind?: number; // 1이면 던진 철퇴(맞거나 다 날아가면 터진다). 2 이상은 장군 투사체 그림 종류(BUL_*)
  fx?: number; // 맞은 아군에게 거는 상태이상(ST_*)
  fxSec?: number;
  fxMult?: number;
  vis?: boolean; // 그림만 날아간다(피해는 서버가 따로 준다)
}

/** 마법사 방벽: 적(토너먼트에서는 상대 쪽)이 지나갈 수 없고 화살을 막는다. 부서지거나 시간이 다 되면 사라진다. */
export interface Wall {
  id: number;
  owner: number;
  x: number;
  y: number;
  ang: number; // 벽이 뻗은 방향(라디안)
  hl: number; // 반길이
  ht: number; // 반두께
  t: number; // 남은 시간(부서지지 않고 시간이 되면 사라진다)
  life: number; // 처음 시간(남은 시간 비율을 구할 때 쓴다)
}

interface Camp {
  id: number;
  x: number;
  y: number;
  left: number;
  offers: number[];
  names: number[]; // 선택지마다 미리 정해 둔 이름 번호(성격이 고용 전에 보인다)
}

/** 공격·피격 대상이 되는 아군(주인공 또는 용병)을 한 형태로 다루기 위한 뷰 */
export interface Friendly {
  x: number;
  y: number;
  radius: number;
  ownerId: number; // 반사 피해로 적을 처치했을 때 보상을 받을 플레이어
  merc?: Merc; // 용병이면 그 용병(경험치)
  /** 공격을 받는다. 되돌려줄 피해(창병의 돌격 반사)를 돌려준다. */
  hit: (h: Hit) => number;
  /** 상태이상을 건다(기절·둔화·속박). mult는 둔화 배율 */
  status: (kind: number, sec: number, mult?: number) => void;
  /** 마지막 공격에서 실제로 몸에 들어간 피해(막힌 공격이면 0) */
  lastBody?: number;
}

/** 용병 AI가 보는 대상 */
interface Target {
  x: number;
  y: number;
  r: number;
  type: number; // 병종(주인공은 NO_TYPE)
  face: number;
  shield: number;
  ranged: boolean;
  id: number;
  hero: boolean;
  hpFrac: number; // 남은 체력 비율(0~1)
}
interface Ally {
  x: number;
  y: number;
  type: number;
  hero: boolean;
  id: number;
}
interface AiCtx {
  m: Merc;
  st: UnitStats;
  dt: number;
  targets: Target[];
  allies: Ally[];
  home: [number, number];
  homeDist: number;
  owner: Slot | undefined;
  leash: number;
  assault: boolean;
  guard: boolean; // 주인공 호위(기본) 명령 중
  fort: boolean; // 보호 진형 도형 안팎의 자리를 지키는 중(검방병은 자리를 지키고, 궁병·마법사는 도형 밖으로 나가지 않는다)
  widthMult: number; // 창병 범위 증가 배율
  ignoreOrders?: boolean; // 성격 때문에 지금 받은 지시를 무시하는 중
  ordered?: boolean; // 우클릭 지시·돌격으로 움직이는 중(물러나기·지키기보다 지시가 앞선다)
}

interface Chest {
  id: number;
  x: number;
  y: number;
  owner: number;
  left: number;
}

interface TourMatch {
  a: number; // 선수 번호(0이면 빈자리: 부전승)
  b: number;
  an: string;
  bn: string;
  w: 0 | 1 | 2;
}
interface Tournament {
  rounds: { title: string; matches: TourMatch[] }[];
  r: number; // 지금 라운드
  m: number; // 지금 경기
  step: "intro" | "fight" | "outro" | "end";
  g: number; // 한 경기 안에서 지금 몇 번째 판인가(10스테이지는 세 판)
  pts: [number, number]; // 세 판 경기의 점수(a, b)
  t: number; // 이 단계에서 남은 초
  winner: string;
  mvp?: TourMvp; // 방금 끝난 판의 MVP
  champion: string;
  /** 이번 경기에서 두 선수의 남은 전력(0..1)을 시간으로 쌓은 값과 지난 시간: 시간 초과 판정은 마지막 순간이 아니라 경기 내내의 평균 전력으로 한다 */
  sa: number;
  sb: number;
  se: number;
  /** 이번 경기 통계용: 두 선수의 시작 구성과 경기 중 피해·쓰러짐 합계 */
  side: [TourSideTally, TourSideTally] | null;
}

interface TourSideTally {
  id: number;
  mercs: number[];
  dealtByType: number[];
  takenMerc: number[];
  takenHero: number;
  mercDeaths: number[];
}
const z6 = (): number[] => [0, 0, 0, 0, 0, 0];
/** 피해를 준 쪽의 병종 번호(독 등 병종이 없으면 궁병으로 센다) */
const tourType = (srcType: number): number => (srcType >= 0 && srcType < 6 ? srcType : ARCHER);

/** 시험 플레이용: MERC_STAGE_GROW_SEC=20 처럼 지정하면 성장 시간이 짧아진다 */
const growSec = (): number => (Number(process.env.MERC_STAGE_GROW_SEC) > 0 ? Number(process.env.MERC_STAGE_GROW_SEC) : TUNE.STAGE_GROW_SEC);
/** 시험 플레이용: MERC_SQUAD_FIRST_SEC=3 처럼 지정하면 첫 소대가 빨리 온다 */
const SQUAD_FIRST = Number(process.env.MERC_SQUAD_FIRST_SEC) > 0 ? Number(process.env.MERC_SQUAD_FIRST_SEC) : SQUAD_FIRST_SEC;
const SEPARATION_CELL = 32;
const EVENT_CAP = 160;

interface Army {
  x: number; // 진형 기준점(장군 뒤 중앙이 아니라 진형 맨 앞 중앙)
  y: number;
  heading: number;
}
const ENEMY_ARROW_RANGE_FACTOR = 1.2;
const MERC_ARROW_RANGE_FACTOR = 1.1;

export type BuyResult = { ok: true } | { ok: false; reason: string };

/** 서버가 전투를 계산하는 권위 있는 게임 상태. 네트워크와 무관하게 테스트할 수 있다. */
export class Game {
  tick = 0;
  time = 0;
  /** 테스트에서 적·캠프 자동 생성을 끌 때 쓴다 */
  autoSpawn = true;
  /** 보스를 쓰러뜨린 시각 기록 [스테이지, 게임 시간(초)] 과 시간 초과로 넘어간 스테이지(밸런스 통계용) */
  readonly clears: [number, number][] = [];
  readonly skips: number[] = [];
  /** 토너먼트 경기별 기록(밸런스 통계) */
  readonly tourLog: TourMatchRecord[] = [];
  /** 보스 연습 방: 고른 스테이지의 보스전부터 쉬지 않고 이어서 한다. 쓰러지면 같은 보스를 다시, 잡으면 곧바로 다음 보스 */
  rush = false;
  private slots = new Map<number, Slot>();
  private healAcc = new Map<number, { amt: number; x: number; y: number; owner: number; tick: number }>(); // 회복 숫자를 모아 두는 곳(주인공은 -번호, 용병은 번호)
  /** 회복 숫자: 재생·흡혈로 실제로 늘어난 체력을 대상별로 0.6초 모아서 한 번에 보낸다 */
  private healPop(key: number, x: number, y: number, amount: number, owner: number): void {
    if (amount <= 0.001 || owner <= 0) return;
    const h = this.healAcc.get(key);
    if (h) {
      h.amt += amount;
      h.x = x;
      h.y = y;
    } else this.healAcc.set(key, { amt: amount, x, y, owner, tick: this.tick });
  }
  private flushHeals(): void {
    for (const [key, h] of this.healAcc) {
      if (this.tick - h.tick < 12) continue;
      if (h.amt >= 0.5) this.pushEvent(EVT_HEAL, h.x, h.y, 0, Math.round(h.amt * 10) / 10, h.owner);
      this.healAcc.delete(key);
    }
  }
  private invulnPop = new Map<number, number>(); // 무적 표시를 마지막으로 띄운 틱(주인공별)
  private enemies = new Map<number, Enemy>();
  private mercs = new Map<number, Merc>();
  private camps = new Map<number, Camp>();
  private chests = new Map<number, Chest>();
  private tents = new Map<number, { id: number; x: number; y: number; left: number; variant: number }>(); // 휴식 텐트
  private tentTimer: number = TENT.firstSec;
  private rice = new Map<number, { id: number; x: number; y: number; left: number }>(); // 군량병이 떨군 쌀
  private supplyCd: number = SUPPLY.firstSec;
  private foePos = new Map<string, [number, number]>(); // 적 AI가 아군의 이동 속도를 구하려고 기억하는 지난 위치
  private tour: Tournament | null = null;
  private tourCountdown = 0; // 보스를 잡은 뒤 토너먼트가 시작되기까지 남은 초(0이면 예고 중이 아니다)
  private bossT = 0; // 보스 단계가 시작된 뒤 흐른 시간
  private rage = 0; // 보스군 격노 단계
  private rageT = 0; // 다음 격노 단계까지 흐른 시간
  private armyBase = 0; // 처음 보스군 병력(증원 수를 정하는 기준)
  private bullets: Bullet[] = [];
  private nextId = 1;
  private nextEntityId = 1;
  private spawnBudget = 0;
  private campTimer = CAMP_FIRST_SPAWN_SEC;
  private events: EventWire[] = [];
  private dmgIndex = new Map<string, number>(); // 이번 묶음에서 피해 숫자 이벤트의 위치
  private army: Army | null = null;
  stage = 1;
  phase: StagePhase = "grow";
  private phaseT = growSec(); // grow: 보스군 도착까지, break: 다음 스테이지까지
  private stageTime = 0; // 이번 스테이지에서 흐른 성장 시간(적 생성량 계산용)
  status: GameStatus = "playing";
  private armyTotal = 0;
  private squads = new Map<number, { a: Army; left: number; size: number; cmd?: boolean; kind?: number; age?: number; ringR0?: number; engageR?: number; engaged?: boolean; behind?: boolean }>(); // kind: 진군령 1·포위령 2·집결령 3, cmd: 군주의 진군령으로 임시로 짠 대열(전멸해도 보상이 없고, 명이 끝나면 풀린다)
  private nextSquadId = 1;
  private squadTimer = SQUAD_FIRST;

  constructor(private rng: () => number = Math.random) {}

  get isFull(): boolean {
    return this.slots.size >= MAX_PLAYERS;
  }

  addPlayer(name: string): number | null {
    if (this.isFull) return null;
    const id = this.nextId++;
    const clean = name.trim().slice(0, NAME_MAX_LENGTH) || `용병단${id}`;
    const slot = this.newSlot(id, clean);
    this.placeAtSpawn(slot.state, id);
    this.slots.set(id, slot);
    return id;
  }

  /** 테스트용: 카드 효과를 바로 적용한다 */
  applyCardForTest(playerId: number, effect: CardEffect): void {
    const s = this.slots.get(playerId);
    if (s) this.applyCard(s, effect);
  }

  /** 테스트용: 용병에게 경험치를 바로 준다 */
  grantMercXpForTest(mercId: number, amount: number): void {
    const m = this.mercs.get(mercId);
    if (!m) return;
    const mods = this.slots.get(m.owner)?.mods;
    m.xp = Math.min(this.xpCap(m), m.xp + amount * (mods ? this.pstat(m, mods, "xp") : 1)); // 카드 보너스만 반영(병종·단계 보정 없이)
  }

  /** 테스트용: 카드가 반영된 용병 능력치 */
  mercStatsForTest(mercId: number): UnitStats {
    return this.mercStats(this.mercs.get(mercId)!);
  }

  /** 같은 참가자들로 판을 처음부터 다시 시작한다(다시 하기) */
  // --- 지형 ---------------------------------------------------------------
  /** 이번 판의 지형(없으면 평지). 방이 게임을 시작할 때 generateTerrain()으로 만든다. */
  terrain: TerrainMap | null = null;
  /** 공성전(스테이지 10): 성이 드러나는 중이거나 드러난 상태. 아니면 null */
  siege: { t: number; solid: boolean; open: boolean; waveT: number; clock: number; sortieT: number; postT?: number; enterT?: number; hall?: boolean } | null = null;
  private terrainTrack: { o: { x: number; y: number }; px: number; py: number; r: number; en?: boolean }[] = [];

  /** 이번 판의 지형을 새로 만든다(시작 지점 둘레는 비워 둔다) */
  generateTerrain(): TerrainWire[] {
    const items = generateTerrain(this.rng, WORLD_SIZE / 2, [[0, 0, 420]]);
    this.setTerrain(items);
    return items;
  }
  setTerrain(items: readonly TerrainWire[] | null): void {
    this.terrain = items && items.length > 0 ? new TerrainMap(items, TOURNAMENT_ARENA_RADIUS + 60) : null;
  }
  terrainItems(): readonly TerrainWire[] {
    return this.terrain?.items ?? [];
  }

  /** 이번 틱에 움직이기 전의 위치를 기억한다(끝난 뒤 지형 속도 보정·충돌에 쓴다) */
  private terrainBegin(): void {
    const t = this.terrain;
    this.terrainTrack.length = 0;
    if (!t) return;
    const tr = this.terrainTrack;
    for (const s of this.slots.values()) if (!s.state.down) tr.push({ o: s.state, px: s.state.x, py: s.state.y, r: PLAYER_RADIUS });
    for (const m of this.mercs.values()) if (m.respawn <= 0) tr.push({ o: m, px: m.x, py: m.y, r: MERC_STATS[m.type]!.radius });
    for (const e of this.enemies.values()) tr.push({ o: e, px: e.x, py: e.y, r: radiusOf(e), en: true });
  }

  /** 고지대·비탈에서는 이번 틱에 움직인 만큼을 줄이고, 통과할 수 없는 지형 밖으로 밀어낸다 */
  private terrainEnd(): void {
    const t = this.terrain;
    if (!t) return;
    t.setDuel(this.phase === "tournament");
    for (const u of this.terrainTrack) {
      const o = u.o;
      let x = o.x;
      let y = o.y;
      const dx = x - u.px;
      const dy = y - u.py;
      const d = Math.hypot(dx, dy);
      if (d > 0.01 && d < 120) {
        const f = t.speedMult(x, y);
        if (f < 1) {
          x = u.px + dx * f;
          y = u.py + dy * f;
        }
      }
      // 공성전: 성문이 부서진 뒤에는 안뜰의 계단으로 성벽 위에 오를 수 있다(주인공·용병만). 위에서는 통로 안에 갇힌다.
      let pass = -1;
      if (u.en && (o as { post?: boolean }).post) {
        [x, y] = clampToWallTop(x, y); // 성벽 위 수비병은 통로 안에만 있다
        pass = this.terrain!.items.length + 7;
      } else if (this.siege?.open && !u.en) {
        const wo = o as { wall?: boolean };
        const rs = rampSideAt(x, y);
        if (rs !== 0) {
          if (!wo.wall && Math.abs(x) >= RAMP_TOP_AT) wo.wall = true; // 계단 높은 끝(모서리 쪽)에 닿으면 성벽 위에 올라선다
          else if (wo.wall && Math.abs(x) <= RAMP_DOWN_AT) wo.wall = false; // 계단 낮은 끝(중앙 쪽)에 닿으면 내려온다
        }
        if (wo.wall) [x, y] = clampToWallTop(x, y);
        if (wo.wall || rs !== 0) pass = this.terrain!.items.length + 7;
      }
      if (pass === -1 && d > 24 && !t.lineClear(u.px, u.py, x, y, u.r)) {
        // 한 틱에 멀리 움직인 몸(돌진·점프·점멸·넉백)은 성벽·바위를 뚫고 지나가지 못한다: 처음 막히는 자리 앞에서 멈춘다
        let lo = 0;
        let hi = 1;
        for (let i = 0; i < 8; i++) {
          const mid = (lo + hi) / 2;
          if (t.lineClear(u.px, u.py, u.px + (x - u.px) * mid, u.py + (y - u.py) * mid, u.r)) lo = mid;
          else hi = mid;
        }
        x = u.px + (x - u.px) * lo;
        y = u.py + (y - u.py) * lo;
      }
      if (pass === -1 && this.siege && !this.siege.open && u.py >= GATE_Y + 30 - 1e-6 && y < GATE_Y + 30 - 1e-6 && Math.abs(x - GATE_X) < SIEGE.gateHalf + u.r && this.boss.hazards.some((h) => h.kind === HZ_GATE && h.t > 0)) {
        y = GATE_Y + 30; // 닫힌 성문도 돌진으로 지나가지 못한다
      }
      [x, y] = t.pushOut(x, y, u.r, pass);
      o.x = x;
      o.y = y;
    }
  }

  /** 화살 피해 배율: 높은 곳에서 아래로 쏘면 강하고, 아래에서 위로 쏘면 약하다 */
  private arrowTerrainMult(b: Bullet, x: number, y: number): number {
    const t = this.terrain;
    if (!t || t.plateaus.length === 0) return 1;
    const targetHigh = t.elevated(x, y);
    if (b.hi && !targetHigh) return TUNE.HIGH_GROUND_ARROW_MULT;
    if (!b.hi && targetHigh) return TUNE.LOW_GROUND_ARROW_MULT;
    return 1;
  }

  /** 한 플레이어의 난이도를 바꾼다(범위 밖이면 무시). 개인별 설정이다. */
  setDifficulty(playerId: number, v: number): boolean {
    const s = this.slots.get(playerId);
    if (!s || !Number.isInteger(v) || v < 0 || v >= DIFFICULTY_REDUCTION.length) return false;
    s.difficulty = v;
    return true;
  }
  getDifficulty(playerId: number): number {
    return this.slots.get(playerId)?.difficulty ?? DEFAULT_DIFFICULTY;
  }

  /** 적에게 받는 피해에 곱한다(그 플레이어의 난이도). 토너먼트(플레이어끼리)에는 적용하지 않는다. */
  private damageTakenMult(ownerId: number): number {
    if (this.phase === "tournament") {
      // 토너먼트: 두 선수의 난이도(받는 피해 감소)를 맞춘다. 낮은 쪽을 0%로 잡고, 높은 쪽은 차이만큼만 감소한다(60%와 90%면 0%와 75%).
      const [a, b] = this.tourPair();
      if (a === 0 || b === 0 || (ownerId !== a && ownerId !== b)) return 1;
      const ra = DIFFICULTY_REDUCTION[this.slots.get(a)?.difficulty ?? DEFAULT_DIFFICULTY] ?? 0;
      const rb = DIFFICULTY_REDUCTION[this.slots.get(b)?.difficulty ?? DEFAULT_DIFFICULTY] ?? 0;
      const mine = ownerId === a ? ra : rb;
      const low = Math.min(ra, rb);
      return (1 - mine) / (1 - low);
    }
    return 1 - (DIFFICULTY_REDUCTION[this.slots.get(ownerId)?.difficulty ?? DEFAULT_DIFFICULTY] ?? 0);
  }

  reset(): void {
    this.terrain = null;
    this.siege = null;
    const old = [...this.slots.values()];
    this.slots.clear();
    this.enemies.clear();
    this.mercs.clear();
    this.camps.clear();
    this.tents.clear();
    for (const sl of this.slots.values()) {
      sl.restTent = 0;
      sl.state.rest = false;
    }
    this.bullets = [];
    this.boss.reset();
    this.rush = false;
    this.events = [];
    this.army = null;
    this.armyTotal = 0;
    this.squads.clear();
    this.squadTimer = SQUAD_FIRST;
    this.time = 0;
    this.stage = 1;
    this.phase = "grow";
    this.phaseT = growSec();
    this.stageTime = 0;
    this.status = "playing";
    this.spawnBudget = 0;
    this.campTimer = CAMP_FIRST_SPAWN_SEC;
    for (const o of old) {
      const slot = this.newSlot(o.state.id, o.state.name);
      slot.away = o.away;
      slot.zones = o.zones; // 고른 진형은 다시 시작해도 유지한다
      slot.difficulty = o.difficulty; // 난이도도 유지한다
      slot.spacing = o.spacing;
      this.placeAtSpawn(slot.state, o.state.id);
      this.slots.set(o.state.id, slot);
    }
  }

  private newSlot(id: number, name: string): Slot {
    return {
      state: {
        id,
        name,
        x: 0,
        y: 0,
        hp: TUNE.PLAYER_MAX_HP,
        maxHp: TUNE.PLAYER_MAX_HP,
        weapon: 0,
        swing: 0,
        wind: 0,
        aim: 0,
        kills: 0,
        gold: TUNE.START_GOLD,
        level: 1,
        xp: 0,
        xpNeed: xpNeeded(1),
        pending: 0,
        hs: [],
        stance: STANCE_DEFEND,
        holdX: 0,
        holdY: 0,
        stances: UNIT_TYPES.map(() => STANCE_DEFEND),
        holds: UNIT_TYPES.flatMap(() => [0, 0]),
        box: 0,
        rerolls: REROLL_START,
        legends: [],
        luck: 0,
        swarm: 0,
        shaken: 0,
        unpaid: 0,
        payT: 0,
        salary: 0,
        offer: [],
        priceMult: 1,
        leadership: TUNE.START_LEADERSHIP,
        chargeLeft: 0,
        chargeKind: 0,
        chargeX: 0,
        chargeY: 0,
        down: false,
        revive: 0,
        invuln: 0,
        alpha: 100,
        fcd: 0,
        dry: false,
        ammo: TUNE.QUIVER_SIZE,
        ammoMax: TUNE.QUIVER_SIZE,
        rl: 0,
        sk: 0,
        skMax: 0,
        bst: 0,
        shield: TUNE.HERO_SHIELD_MAX,
        shieldMax: TUNE.HERO_SHIELD_MAX,
      },
      mods: newMods(),
      away: false,
      switchCd: 0,
      input: { dx: 0, dy: 0, aim: 0, fire: false, revive: false },
      fireCd: 0,
      ammo: TUNE.QUIVER_SIZE,
      reloadT: 0,
      arrowShots: 1,
      dryT: 0,
      windT: 0,
      skillCd: 0,
      skillMax: 0,
      slamT: 0,
      slamMax: 0,
      slamCrit: false,
      boostT: 0,
      dashT: 0,
      dashVx: 0,
      dashVy: 0,
      dashStrike: false,
      dashHit: new Set(),
      restTent: 0,
      offerBoxed: false,
      picks: [],
      chargeT: 0,
      mom: 0,
      stances: UNIT_TYPES.map(() => STANCE_DEFEND),
      holdPts: UNIT_TYPES.map(() => [0, 0] as [number, number]),
      holdSets: UNIT_TYPES.map(() => false),
      holdFacings: UNIT_TYPES.map(() => 0),
      orders: UNIT_TYPES.map(() => null),
      queue: UNIT_TYPES.map(() => []),
      deaths: [],
      shakenGrace: 0,
      leadFlat: 0,
      leadPct: 0,
      haste: {},
      hasteT: {},
      zones: [...DEFAULT_PRESETS[0]!.zones],
      spacing: DEFAULT_PRESETS[0]!.spacing,
      revives: 0,
      mercLog: [],
      stats: { dealt: 0, taken: 0, downs: 0, mercDeaths: 0, gold: 0, wins: 0, champion: 0 },
      detail: newDetail(),
      facing: 0,
      shieldIdle: 99,
      shieldDelay: 0,
      difficulty: DEFAULT_DIFFICULTY,
    };
  }

  removePlayer(id: number): void {
    this.slots.delete(id);
    for (const m of [...this.mercs.values()]) if (m.owner === id) this.mercs.delete(m.id);
  }

  setInput(id: number, raw: Parameters<typeof sanitizeInput>[0]): void {
    const slot = this.slots.get(id);
    if (slot && !slot.away) slot.input = sanitizeInput(raw);
  }

  /** 접속이 끊긴 플레이어를 기다리는 동안: 입력을 멈추고, 주인공이 적의 목표가 되지 않게 한다(용병은 계속 싸운다) */
  setAway(id: number, away: boolean): void {
    const slot = this.slots.get(id);
    if (!slot) return;
    slot.away = away;
    if (away) slot.input = { dx: 0, dy: 0, aim: slot.input.aim, fire: false, revive: false };
  }

  get playerCount(): number {
    return this.slots.size;
  }

  /** 캠프에서 용병을 고용한다. 거리·금화·보유 한도를 서버가 검증한다. */
  buy(playerId: number, campId: number, offerIndex: number): BuyResult {
    const s = this.slots.get(playerId);
    const camp = this.camps.get(campId);
    if (!s || s.state.down) return { ok: false, reason: "지금은 고용할 수 없습니다" };
    if (!camp) return { ok: false, reason: "캠프가 사라졌습니다" };
    if (Math.hypot(camp.x - s.state.x, camp.y - s.state.y) > CAMP_USE_RADIUS) {
      return { ok: false, reason: "캠프가 너무 멉니다" };
    }
    const code = Number.isInteger(offerIndex) ? camp.offers[offerIndex] : undefined;
    if (code === undefined) return { ok: false, reason: "잘못된 선택입니다" };
    const { type, tier } = decodeOffer(code);
    const owned = this.countMercs(playerId);
    const need = unitCost(type, tier);
    if (this.leadershipUsed(playerId) + need > s.state.leadership) {
      return { ok: false, reason: `통솔력이 부족합니다 (${need} 필요)` };
    }
    const offerName = camp.names[offerIndex];
    const discount = this.personality && offerName !== undefined ? 1 + (personalityOf(offerName).price ?? 0) : 1; // 떠돌이는 싸다
    const price = Math.round(mercPrice(type, owned) * TIER_BUY_MULT[tier]! * s.state.priceMult * discount);
    if (s.state.gold < price) return { ok: false, reason: `금화가 부족합니다 (${price}G 필요)` };
    s.state.gold -= price;
    s.detail.hired[type] = (s.detail.hired[type] ?? 0) + 1;
    this.addMerc(playerId, type, s.state.x, s.state.y, price, tier, offerName);
    return { ok: true };
  }

  /** 쓰러진 용병을 온전한 체력으로 주인공 곁에 세운다(시간이 다 됐거나 금화를 냈을 때) */
  private reviveMerc(m: Merc, ownerSlot: Slot | undefined): void {
    const st = this.mercStats(m);
    m.respawn = 0;
    m.hp = st.hp;
    m.shield = st.shield;
    m.regenT = 0;
    m.momentum = 0;
    m.cd = 0;
    m.x = ownerSlot?.state.x ?? 0;
    m.y = ownerSlot?.state.y ?? 0;
    if (this.siege && !this.siege.open && Math.abs(m.x - SIEGE.cx) < RING.ex + 40 && m.y > RING.north - 40 && m.y < RING.south - 20) {
      m.x = GATE_X + ((m.id % 5) - 2) * 40; // 성문이 닫힌 동안 성 안에서 되살아나지 않는다: 성문 앞 마당에서 일어난다
      m.y = GATE_Y + 190;
    }
  }

  /** 금화를 내고 쓰러진 용병 한 명을 일으킨다(TUNE.REVIVE_PAY). 비용은 reviveCost(병종·승급 단계·레벨). */
  revive(playerId: number, mercId: unknown): BuyResult {
    const s = this.slots.get(playerId);
    if (!s) return { ok: false, reason: "지금은 부활시킬 수 없습니다" };
    const m = typeof mercId === "number" ? this.mercs.get(mercId) : undefined;
    if (!m || m.owner !== playerId) return { ok: false, reason: "그런 용병이 없습니다" };
    if (m.respawn <= 0) return { ok: false, reason: "쓰러진 용병이 아닙니다" };
    if (this.phase === "tournament") return { ok: false, reason: "경기 중에는 저절로 일어납니다" };
    const cost = reviveCost(m.type, m.tier, m.xp);
    if (s.state.gold < cost) return { ok: false, reason: `금화가 부족합니다 (부활 ${cost}G 필요)` };
    s.state.gold -= cost;
    this.reviveMerc(m, s);
    return { ok: true };
  }

  /** 캠프 근처에서 용병 1명을 해고하고 지불한 금화의 일부를 돌려받는다. 쓰러진 용병, 체력이 낮은 용병 순으로 내보낸다. */
  dismiss(playerId: number, type: number, mercId?: number): BuyResult {
    const s = this.slots.get(playerId);
    if (!s || s.state.down) return { ok: false, reason: "지금은 해고할 수 없습니다" };
    const nearCamp = [...this.camps.values()].some((c) => Math.hypot(c.x - s.state.x, c.y - s.state.y) <= CAMP_USE_RADIUS);
    if (!nearCamp) return { ok: false, reason: "캠프 근처에서만 해고할 수 있습니다" };
    let pick: Merc | null = null;
    for (const m of this.mercs.values()) {
      if (m.owner !== playerId || m.type !== type || (mercId !== undefined && m.id !== mercId)) continue;
      const rank = (x: Merc) => (x.respawn > 0 ? -1 : x.tier * 100000 + x.hp); // 쓰러진 용병, 낮은 단계, 체력 낮은 순
      if (!pick || rank(m) < rank(pick)) pick = m;
    }
    if (!pick) return { ok: false, reason: "해당 병종 용병이 없습니다" };
    this.retireMerc(pick);
    s.state.gold += Math.floor(pick.paid * TUNE.DISMISS_REFUND);
    return { ok: true };
  }

  /**
   * 병종(types 비트마스크, 생략하면 전체)에 이동·공격을 지시한다. 주인공 가까운 곳으로 제한하고, 일정 시간 뒤 자동으로 해제된다.
   * 적 근처(ORDER_ATTACK_PICK, 넉넉하게)를 찍으면 가장 가까운 그 적을 쫓아 공격하고, 빈 땅을 찍으면 그곳으로 이동해 자리를 지킨다.
   */
  order(playerId: number, x: unknown, y: unknown, types?: unknown, kind?: unknown, queue?: unknown): void {
    const s = this.slots.get(playerId);
    if (!s || typeof x !== "number" || typeof y !== "number") return; // 쓰러져 있어도 지시할 수 있다(쓰러진 자리 기준)
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    const k: QueuedCmd["kind"] = kind === "move" ? "move" : kind === "attack" ? "attack" : "auto";
    const run = this.queueSplit(s, this.typeMask(types), { kind: k, x, y }, queue === true);
    if (run) this.runOrder(playerId, x, y, run, kind);
  }

  /**
   * 연속 명령(Alt): queue가 아니면 병종마다 줄을 비우고 전부 지금 실행한다. queue이면 진행 중인 지시가 있는 병종은 줄 뒤에 붙이고,
   * 쉬고 있는 병종만 지금 실행한다. 지금 실행할 병종 비트마스크를 돌려준다.
   */
  private queueSplit(s: Slot, mask: number, cmd: QueuedCmd, queue: boolean): number {
    let now = 0;
    for (const t of UNIT_TYPES) {
      if (!(mask & (1 << t))) continue;
      if (!queue) {
        s.queue[t] = [];
        now |= 1 << t;
      } else if (s.orders[t] === null && s.queue[t]!.length === 0) now |= 1 << t;
      else if (s.queue[t]!.length < QUEUE_MAX) s.queue[t]!.push({ ...cmd });
    }
    return now;
  }

  /** 병종의 지시가 끝났다: 줄에 다음 명령이 있으면 이어서 실행한다 */
  private advanceQueue(s: Slot, t: number): void {
    const next = s.queue[t]!.shift();
    if (!next) return;
    const mask = 1 << t;
    const id = s.state.id;
    if (next.kind === "hold") this.holdNow(id, next.x, next.y, mask);
    else if (next.kind === "sweep" || next.kind === "rear") this.cavNow(id, next.kind, next.x, next.y);
    else this.runOrder(id, next.x, next.y, mask, next.kind === "auto" ? undefined : next.kind);
  }

  /** 지금 병종 지시가 끝났는지(이동: 모두 지점 근처에 도착, 기병 전술: 경로를 마쳤다) */
  private orderDone(s: Slot, t: number): boolean {
    const o = s.orders[t];
    if (!o) return true;
    let n = 0;
    for (const m of this.mercs.values()) {
      if (m.owner !== s.state.id || m.type !== t || m.respawn > 0) continue;
      n++;
      if (o.kind === 1 && Math.hypot(m.x - o.x, m.y - o.y) > 110) return false;
      if ((o.kind === 2 || o.kind === 3) && !(m.cv && m.cv.seq === o.seq && m.cv.done)) return false;
    }
    return n === 0 || o.kind === 1 || o.kind === 2 || o.kind === 3;
  }

  private runOrder(playerId: number, x: number, y: number, mask: number, kind?: unknown): void {
    const s = this.slots.get(playerId);
    if (!s) return;
    // 지시 지점은 화면에서 가리킨 절대 좌표다(주인공과의 거리 제한 없음. 쓰러져서 관전 중일 때도 보이는 곳을 가리킬 수 있다)
    const ox = clampToWorld(x, 20);
    const oy = clampToWorld(y, 20);
    const foes: { id: number; x: number; y: number; r: number }[] =
      this.phase === "tournament" ? this.duelFoes(playerId).map((f) => ({ id: 0, x: f.x, y: f.y, r: f.radius })) : [...this.enemies.values()].map((e) => ({ id: e.id, x: e.x, y: e.y, r: radiusOf(e) }));
    let pick: { id: number; x: number; y: number } | null = null;
    let best = Infinity;
    // kind가 "이동"이면 적 근처여도 이동이고, "공격"이면 지점에서 조금 먼 적(450px 안)까지 공격 대상으로 본다
    const pickR = kind === "attack" ? 450 : TUNE.ORDER_ATTACK_PICK;
    if (kind !== "move") {
      for (const f of foes) {
        const dd = Math.hypot(f.x - ox, f.y - oy);
        if (dd <= pickR + f.r && dd < best) {
          best = dd;
          pick = f;
        }
      }
    }
    const left = pick ? CHARGE_DURATION_SEC : TUNE.MOVE_ORDER_SEC;
    // 공격 지시는 한 마리가 아니라 가리킨 적 둘레의 무리 전체가 대상이다: 무리의 중심을 지점으로 삼고, 각 병종이 그 안에서 상성에 맞는 적을 고른다
    let ax = pick ? pick.x : ox;
    let ay = pick ? pick.y : oy;
    if (pick) {
      let sx = 0;
      let sy = 0;
      let n = 0;
      for (const f of foes) {
        if (Math.hypot(f.x - pick.x, f.y - pick.y) > TUNE.ORDER_GROUP_RADIUS) continue;
        sx += f.x;
        sy += f.y;
        n++;
      }
      if (n > 0) {
        ax = sx / n;
        ay = sy / n;
      }
    }
    this.clearMercCmds(playerId, mask);
    for (const t of UNIT_TYPES) if (mask & (1 << t)) s.orders[t] = { kind: pick ? 0 : 1, x: ax, y: ay, left, targetId: 0, seq: ++this.orderSeq };
    // 화면 표시용(마지막 지시 지점)
    s.state.chargeX = ax;
    s.state.chargeY = ay;
    s.state.chargeKind = pick ? 0 : 1;
    s.state.chargeLeft = left;
  }

  private clearMercCmds(owner: number, mask: number): void {
    for (const m of this.mercs.values()) if (m.owner === owner && m.cmd && mask & (1 << m.type)) m.cmd = undefined;
  }

  /** 이름으로 고른 용병 개인에게 명령한다: 마크(그 병종 적을 따라붙어 공격), 이동·공격(지점), 해제. 입력은 모두 검증한다. */
  mercCmd(playerId: number, ids: unknown, kind: unknown, type?: unknown, x?: unknown, y?: unknown): boolean {
    if (!this.slots.has(playerId) || !Array.isArray(ids) || ids.length === 0 || ids.length > 40) return false;
    if (kind !== "mark" && kind !== "move" && kind !== "attack" && kind !== "clear") return false;
    let cmd: Merc["cmd"];
    if (kind === "mark") {
      if (typeof type !== "number" || !Number.isInteger(type) || type < 0 || type >= UNIT_TYPES.length) return false;
      cmd = { kind, type, x: 0, y: 0, left: 60 };
    } else if (kind !== "clear") {
      if (typeof x !== "number" || typeof y !== "number" || !Number.isFinite(x) || !Number.isFinite(y)) return false;
      cmd = { kind, type: 0, x: clampToWorld(x, 20), y: clampToWorld(y, 20), left: kind === "move" ? TUNE.MOVE_ORDER_SEC : CHARGE_DURATION_SEC };
    }
    let n = 0;
    for (const id of ids) {
      const m = typeof id === "number" ? this.mercs.get(id) : undefined;
      if (!m || m.owner !== playerId) continue;
      m.cmd = cmd ? { ...cmd } : undefined;
      if (cmd && this.personality) {
        // 성격: 개인 명령도 가끔 무시한다(무시하면 바로 취소되고, 다음 명령은 따른다)
        const p = Math.min(PERSONALITY_IGNORE_MAX, this.persona(m).ignore);
        const skip = p > 0 && !m.ignoredLast && this.rng() < p;
        m.ignoredLast = skip;
        if (skip) {
          m.cmd = undefined;
          m.ignoreT = 2.5;
        }
      }
      n++;
    }
    return n > 0;
  }

  /** 개인 명령으로 움직인다. 이번 틱의 AI를 대신했으면 true(마크할 적이 없으면 평소처럼 싸운다). */
  private runMercCmd(m: Merc, cm: NonNullable<Merc["cmd"]>, c: AiCtx): boolean {
    const { st, dt } = c;
    if (cm.kind === "mark") {
      let best: Target | null = null;
      let bd = Infinity;
      for (const t of c.targets) {
        if (t.type !== cm.type) continue;
        const d = Math.hypot(t.x - m.x, t.y - m.y);
        if (d < bd) {
          bd = d;
          best = t;
        }
      }
      if (!best) return false;
      m.intent = INTENT.MARK;
      m.intentArg = best.type;
      this.attackMove(c, best);
      return true;
    }
    if (cm.kind === "move") {
      m.intent = INTENT.ORDER_MOVE;
      if (this.autoStrike(c)) return true;
      if (Math.hypot(cm.x - m.x, cm.y - m.y) > 12) this.moveToward(m, cm.x, cm.y, st.speed, dt, 8);
      return true;
    }
    let near: Target | null = null;
    let nd = TUNE.ORDER_GROUP_RADIUS * 1.5;
    for (const t of c.targets) {
      const d = Math.hypot(t.x - cm.x, t.y - cm.y);
      if (d < nd) {
        nd = d;
        near = t;
      }
    }
    m.intent = INTENT.ORDER_ATTACK;
    if (near) m.intentArg = near.type;
    if (near) this.attackMove(c, near);
    else if (Math.hypot(cm.x - m.x, cm.y - m.y) > 12) this.moveToward(m, cm.x, cm.y, st.speed, dt, 8);
    return true;
  }

  /** 기병에게 돌격 지점을 지시한다(order의 기병 전용 약식). */
  charge(playerId: number, x: unknown, y: unknown): void {
    this.order(playerId, x, y, 1 << CAVALRY);
  }

  leadershipUsed(owner: number): number {
    let n = 0;
    for (const m of this.mercs.values()) if (m.owner === owner) n += unitCost(m.type, m.tier);
    return n;
  }

  /** 통솔력 증가(레벨업 선택지 등에서 호출) */
  addLeadership(playerId: number, amount: number): void {
    const s = this.slots.get(playerId);
    if (!s) return;
    s.leadFlat += amount;
    this.recalcLeadership(s);
  }

  /** 통솔력 = (시작값 + 레벨업·카드로 얻은 고정 증가) x (1 + 비율 카드 합), 소수점은 버린다(통솔력이 낮을 때는 % 카드가 +N 카드보다 약하다) */
  private recalcLeadership(s: Slot): void {
    s.state.leadership = Math.floor((TUNE.START_LEADERSHIP + s.leadFlat) * (1 + s.leadPct) + 1e-6);
  }

  step(): void {
    if (this.slots.size === 0) {
      // 아무도 없으면 판을 초기화해, 다음에 들어온 사람이 난이도가 올라간 판을 받지 않게 한다
      this.time = 0;
      this.stage = 1;
      this.phase = "grow";
      this.phaseT = growSec();
      this.stageTime = 0;
      this.status = "playing";
      this.army = null;
      this.armyTotal = 0;
      this.squads.clear();
      this.squadTimer = SQUAD_FIRST;
      this.events = [];
      this.spawnBudget = 0;
      this.campTimer = CAMP_FIRST_SPAWN_SEC;
      this.enemies.clear();
      this.mercs.clear();
      this.camps.clear();
      this.chests.clear();
      this.rice.clear();
      this.tents.clear();
      for (const sl of this.slots.values()) {
        sl.restTent = 0;
        sl.state.rest = false;
      }
      this.tentTimer = TENT.firstSec;
      this.supplyCd = SUPPLY.firstSec;
      this.tour = null;
      this.tourCountdown = 0;
      this.bossT = 0;
      this.bullets = [];
      this.tick++;
      return;
    }
    if (this.status !== "playing") {
      this.tick++;
      return;
    }
    const dt = 1 / TICK_RATE;
    this.time += dt;
    if (this.tourCountdown > 0) {
      // 토너먼트 예고: 이 동안은 남은 적과 휴식 시간이 그대로 흐르고, 끝나면 대진이 시작된다
      this.tourCountdown -= dt;
      if (this.tourCountdown <= 0) {
        this.tourCountdown = 0;
        this.beginTournament();
      }
    }
    const duel = this.phase === "tournament";
    this.stepGhosts(dt);
    this.meleeFxLeft = 24;
    this.navBudget = 24;
    this.dbg.length = 0;
    this.trackEnemyVel(dt);
    this.updateDanger();
    this.terrainBegin();
    this.stepPlayers(dt);
    this.stepStage(dt);
    this.stepSiege(dt);
    this.stepChests(dt);
    this.stepRice(dt);
    this.stepTents(dt);
    if (!duel) {
      this.stepCamps(dt);
      this.spawnEnemies(dt);
      this.stepSquads(dt);
    }
    const friendlies = this.collectFriendlies();
    this.tickDuelPoison(dt, friendlies); // 토너먼트 독 화살과 독 궁병의 화살 모두 아군에게 독을 건다
    this.stepEmbers(dt);
    this.stepMercs(dt);
    this.stepActives(dt);
    this.separateMercs(dt);
    if (!duel) {
      this.stepEnemies(dt, friendlies);
      this.boss.stepGlobal(dt, friendlies);
      this.separateEnemies(dt);
      this.separateCross(dt);
    }
    this.limitFaces(dt);
    this.terrainEnd();
    this.stepWalls(dt);
    this.flushHeals();
    this.stepBullets(dt, friendlies);
    this.clampUnits();
    this.pruneCasts();
    // 모든 주인공이 쓰러져 있으면 게임오버(동료가 일으켜 세울 사람이 없다). 토너먼트 중에는 지는 것이 정상이라 제외한다.
    if (!duel && [...this.slots.values()].every((s) => s.state.down)) {
      if (this.rush) this.rushBegin(false); // 보스 연습: 쓰러지면 같은 보스를 처음부터 다시
      else this.status = "defeat";
    }
    this.tick++;
  }

  // --- 스냅샷 -----------------------------------------------------------

  snapshotPlayers(): PlayerState[] {
    return [...this.slots.values()].map((s) => ({
      ...s.state,
      hs: this.heroStats(s),
      poisoned: (this.duelPoison.get(-s.state.id)?.t ?? 0) > 0,
      status: ((s.stunT ?? 0) > 0 ? ST_BIT_STUN : 0) | ((s.rootT ?? 0) > 0 ? ST_BIT_ROOT : 0) | ((s.slowT ?? 0) > 0 ? ST_BIT_SLOW : 0) | ((s.blindT ?? 0) > 0 ? ST_BIT_BLIND : 0),
    }));
  }

  /** 화면에 보여 줄 주인공 능력치(지금 든 무기와 카드가 반영된 값) */
  private heroStats(s: Slot): number[] {
    const w = WEAPONS[s.state.weapon]!;
    const m = s.mods;
    const rate = m.heroFireRate;
    const r2 = (v: number) => Math.round(v * 100) / 100;
    return [
      r2(w.damage * m.heroDmg),
      r2(rate / (w.cooldown + w.windup)),
      Math.round(meleeReach(w.type, w.reach * rangeMultFor(w.type, m.heroRange), areaMultFor(w.type, m.heroArea))),
      r2(Math.max(0, m.heroCrit)),
      r2(m.heroCritMult),
      m.heroPierce,
      r2(areaMultFor(w.type, m.heroArea)),
      Math.round(m.heroKnock),
      r2(1 - defenseTakenMult(m.heroDefense)), // 화면에는 실제로 줄어드는 비율로 보여 준다
      r2(dodgeChanceOf(m.heroDodge)),
      Math.round(m.heroRegen * 1000) / 10, // 초당 최대 체력의 % (0.3)
      Math.round(TUNE.PLAYER_SPEED * m.heroSpeed * (WEAPONS[s.state.weapon]!.type === CAVALRY ? TUNE.MOUNT_SPEED_MAX : 1)),
      1 + m.heroMulti,
      r2(m.heroLifesteal),
    ];
  }

  snapshotEnemies(): EnemyWire[] {
    return [...this.enemies.values()].map((e) => [
      e.id,
      round(e.x),
      round(e.y),
      Math.max(1, Math.ceil((100 * e.hp) / e.maxHp)),
      e.type,
      progress(e, ENEMY_STATS),
      round(e.atkAng, 100),
      e.shieldMax > 0 ? Math.ceil((100 * e.shield) / e.shieldMax) : 0,
      round(e.face, 100),
      round(e.momentum, 100),
      round(e.regenT, 10),
      e.boss ? 1 : 0,
      e.poisonT && e.poisonT > 0 ? 1 : 0,
      e.bk?.show ?? 0,
      (e.boss ? this.boss.flagsOf(e) : ((e.invulnT ?? 0) > 0 ? 8 : 0) | (e.skel ? EF_SKEL : 0) | (e.supply ? EF_SUPPLY : 0) | (e.elite ? EF_ELITE : 0) | ((e.post || e.art) ? EF_ELITE | EF_POST : 0) | (e.cmd ? EF_CMD : 0) | (e.flag ? EF_FLAG : 0)) | (ghostHidesAggro(e.ghost) ? EF_STEALTH : 0),
      Math.round(ghostAlpha(e.ghost) * 100),
    ]);
  }

  /** 보스 스킬 예고(예고 단계인 스킬마다 모양) */
  snapshotBossTele(): TeleWire[] {
    return this.boss.snapshotTele();
  }

  snapshotHazards(): HazardWire[] {
    return this.boss.snapshotHazards();
  }

  snapshotMercs(): MercWire[] {
    return [...this.mercs.values()].map((m) => [
      m.id,
      round(m.x),
      round(m.y),
      Math.ceil(m.hp),
      m.type,
      m.owner,
      progress(m, MERC_STATS),
      round(m.atkAng, 100),
      round(m.respawn, 10),
      this.mercStats(m).hp,
      Math.ceil(m.shield),
      this.mercStats(m).shield,
      round(m.face, 100),
      round(m.momentum, 100),
      round(m.regenT, 10),
      m.tier,
      m.nameId,
      Math.floor(m.xp),
      (this.duelPoison.get(m.id)?.t ?? 0) > 0 ? 1 : 0,
      ((m.stunT ?? 0) > 0 ? ST_BIT_STUN : 0) | ((m.slowT ?? 0) > 0 ? ST_BIT_SLOW : 0) | ((this.slots.get(m.owner)?.restTent ?? 0) > 0 ? ST_BIT_REST : 0),
      m.respawn > 0 ? 0 : m.intent ?? 0,
      m.respawn > 0 ? -1 : m.intentArg ?? -1,
      m.num,
      Math.round(m.career.score - (this.phase === "tournament" ? m.matchBase ?? 0 : 0)),
      m.respawn > 0 ? 0 : m.sitCode ?? 0,
      Math.round(m.streak ?? 0),
    ]);
  }

  snapshotBullets(): BulletWire[] {
    return this.bullets.map((b) => [b.id, round(b.x), round(b.y), b.hostile ? 1 : 0, b.kind ?? 0, Math.round(Math.atan2(b.vy, b.vx) * 100) / 100]);
  }

  snapshotWalls(): WallWire[] {
    return this.walls.map((w) => [w.id, round(w.x), round(w.y), round(w.ang, 100), w.hl, w.ht, Math.max(1, Math.round((w.t / w.life) * 100)), w.owner]);
  }

  snapshotCamps(): CampWire[] {
    return [...this.camps.values()].map((c) => [
      c.id,
      round(c.x),
      round(c.y),
      round(c.left, 10),
      c.offers[0] ?? 0,
      c.offers[1] ?? 0,
      c.offers[2] ?? 0,
      c.names[0] ?? 0,
      c.names[1] ?? 0,
      c.names[2] ?? 0,
    ]);
  }

  // --- 테스트·디버그용 ----------------------------------------------------

  get enemyCount(): number {
    return this.enemies.size;
  }

  countMercs(owner: number): number {
    let n = 0;
    for (const m of this.mercs.values()) if (m.owner === owner) n++;
    return n;
  }

  spawnEnemyAt(x: number, y: number, type = 1): number {
    return this.makeEnemy(x, y, type).id;
  }

  /** 접속한 플레이어의 평균 레벨(적 강화 기준) */
  private averageLevel(): number {
    let sum = 0;
    let n = 0;
    for (const sl of this.slots.values()) {
      if (sl.away) continue;
      sum += sl.state.level;
      n++;
    }
    return n > 0 ? sum / n : 1;
  }

  /** 지금 스테이지의 강화가 반영된 적을 만든다 */
  private makeEnemy(x: number, y: number, type: number, extra: Partial<Enemy> = {}): Enemy {
    const id = this.nextEntityId++;
    const st = ENEMY_STATS[type]!;
    const minutes = Math.min(this.stageTime, growSec()) / 60;
    const lv = this.averageLevel() - 1;
    const hpMult = (1 + TUNE.STAGE_ENEMY_HP_GROWTH * (this.stage - 1) + TUNE.ENEMY_TIME_HP_GROWTH * minutes + TUNE.ENEMY_LEVEL_HP_GROWTH * lv) * (extra.boss ? (TUNE.BOSS_HP_BASE + TUNE.BOSS_HP_PER_STAGE * (this.stage - 1)) * (BOSS_HP_STAGE_MULT[this.stage] ?? 1) * (1 + TUNE.BOSS_LATE_HP_GROWTH * Math.max(0, this.stage - TUNE.BOSS_LATE_FROM)) : 1);
    const e: Enemy = {
      id, type, x, y,
      hp: st.hp * hpMult,
      maxHp: st.hp * hpMult,
      shield: st.shield * hpMult,
      shieldMax: st.shield * hpMult,
      dmgMult: TUNE.ENEMY_DMG_BASE * (1 + TUNE.STAGE_ENEMY_DMG_GROWTH * (this.stage - 1) + TUNE.ENEMY_TIME_DMG_GROWTH * minutes + TUNE.ENEMY_LEVEL_DMG_GROWTH * lv) * (extra.boss ? TUNE.BOSS_DMG_MULT * (1 + TUNE.BOSS_LATE_DMG_GROWTH * Math.max(0, this.stage - TUNE.BOSS_LATE_FROM)) : 1),
      flankT: 0, evadeT: 0,
      atkT: 0, atkAng: 0, face: Math.atan2(-y, -x), cd: 0, regenT: 0, momentum: 0, chargeSnap: 0, // 처음에는 중앙(플레이어가 있는 쪽)을 본다
      boss: false, army: false, squad: 0, slotF: 0, slotL: 0,
      ...extra,
    };
    // 스테이지가 오르면 일부 궁병이 독 화살을 쏜다(보스·장군 제외)
    if (type === ARCHER && !e.boss && e.venom === undefined) {
      const chance = Math.min(TUNE.VENOM_CHANCE_MAX, TUNE.VENOM_CHANCE_PER_STAGE * (this.stage - 1));
      e.venom = chance > 0 && this.rng() < chance;
    }
    this.enemies.set(id, e);
    return e;
  }

  // --- 스테이지 ------------------------------------------------------------

  info(): GameInfo {
    let bossHp = 0;
    let armyLeft = 0;
    for (const e of this.enemies.values()) {
      if (e.army) armyLeft++;
      if (e.boss) bossHp = Math.max(1, Math.ceil((100 * e.hp) / e.maxHp));
    }
    return {
      stage: this.stage,
      phase: this.phase,
      timer: this.phase === "boss" ? this.bossTimer() : this.phase === "tournament" ? 0 : Math.ceil(Math.max(0, this.phaseT)),
      status: this.status,
      bossType: bossTypeOf(this.stage),
      bossHp,
      armyLeft,
      armyTotal: this.armyTotal,
      rage: this.phase === "boss" ? this.rage : 0,
      squads: [...this.squads.values()].filter((q) => !q.cmd).length,
      tourIn: Math.ceil(this.tourCountdown),
      tour: this.phase === "tournament" ? this.tourInfo() : null,
      siege: this.siegeInfo(),
    };
  }

  result(): { status: GameStatus; stage: number; time: number; players: ResultPlayer[] } {
    return {
      status: this.status,
      stage: this.stage,
      time: Math.round(this.time),
      players: [...this.slots.values()].map((s) => ({
        name: s.state.name,
        level: s.state.level,
        kills: s.state.kills,
        revives: s.revives,
        dealt: Math.round(s.stats.dealt),
        taken: Math.round(s.stats.taken),
        downs: s.stats.downs,
        mercDeaths: s.stats.mercDeaths,
        mercs: this.countMercs(s.state.id),
        gold: Math.round(s.stats.gold),
        wins: s.stats.wins,
        champion: s.stats.champion,
        mercList: this.mercResults(s),
        weapons: this.weaponResults(s),
      })),
    };
  }

  /** 용병별 전적(떠난 용병 포함, 공헌 점수 순) */
  private mercResults(s: Slot): ResultMerc[] {
    const r1 = (v: number) => Math.round(v * 10) / 10;
    const rows: ResultMerc[] = [...s.mercLog];
    for (const m of this.mercs.values()) if (m.owner === s.state.id) rows.push(this.logMerc(m, true));
    for (const r of rows) for (const k of Object.keys(r) as (keyof ResultMerc)[]) if (typeof r[k] === "number" && !["num", "nameId", "type", "tier"].includes(k)) (r as unknown as Record<string, number>)[k] = r1(r[k] as number);
    return rows.sort((a, b) => b.score - a.score);
  }

  /** 주인공 무기별 전적(든 시간이 있는 무기만) */
  private weaponResults(s: Slot): ResultWeapon[] {
    const out: ResultWeapon[] = [];
    for (let t = 0; t < 6; t++) {
      const sec = s.detail.heroSec[t] ?? 0;
      if (sec <= 0) continue;
      out.push({ type: t, sec: Math.round(sec), dealt: Math.round(s.detail.dealtHero[t] ?? 0), kills: s.detail.heroKills[t] ?? 0, taken: Math.round(s.detail.heroTaken[t] ?? 0) });
    }
    return out;
  }

  /** 순간 효과를 가져가고 비운다 */
  takeEvents(): EventWire[] {
    const out = this.events;
    this.events = [];
    this.dmgIndex.clear();
    return out;
  }

  private pushEvent(kind: number, x: number, y: number, ang: number, val = 0, owner = 0): void {
    if (this.events.length < EVENT_CAP) this.events.push([kind, Math.round(x), Math.round(y), Math.round(ang * 100) / 100, val, owner]);
  }

  /** 피해 숫자 이벤트. 같은 대상에게 같은 종류로 한 틱에 여러 번 들어가면 합친다(전송량을 줄이고 숫자가 겹치지 않게). */
  private pushDamage(kind: number, targetId: number, x: number, y: number, amount: number, owner: number): void {
    if (amount <= 0.05 || owner <= 0) return;
    const key = `${kind}:${targetId}:${owner}`;
    const idx = this.dmgIndex.get(key);
    if (idx !== undefined) {
      this.events[idx]![4] = Math.round((this.events[idx]![4] + amount) * 10) / 10;
      return;
    }
    if (this.events.length >= EVENT_CAP) return;
    this.dmgIndex.set(key, this.events.length);
    this.pushEvent(kind, x, y, 0, Math.round(amount * 10) / 10, owner);
  }

  /** 테스트용: 성장 시간을 건너뛰고 곧바로 보스군을 부른다 */
  forceBoss(): void {
    if (this.phase === "grow") this.startArmy();
  }

  /** 보스 연습 시작: 고른 스테이지의 보스군을 곧바로 부르고, 바로 써 볼 수 있게 금화와 카드를 준다 */
  startRush(stage: number): void {
    this.rush = true;
    this.stage = Math.max(1, Math.min(STAGE_COUNT, Math.floor(stage) || 1));
    this.rushBegin(true);
  }

  /** 토너먼트 경기 중 맞은 쪽(victim)과 때린 쪽(상대)의 통계 칸. 경기 중이 아니면 null */
  private tourTally(victim: number): { me: TourSideTally; foe: TourSideTally } | null {
    const sd = this.tour?.step === "fight" ? this.tour.side : null;
    if (!sd) return null;
    if (sd[0].id === victim) return { me: sd[0], foe: sd[1] };
    if (sd[1].id === victim) return { me: sd[1], foe: sd[0] };
    return null;
  }

  /** 스테이지별 합계(밸런스 통계). 토너먼트(플레이어끼리의 대결)는 세지 않는다. */
  private stageStat(s: Slot): [number, number, number, number] {
    return (s.detail.stage[this.stage] ??= [0, 0, 0, 0]);
  }

  /** 적에게 준 피해 기록: 용병이면 병종별, 주인공이면 든 무기별로 쌓는다 */
  private addDealt(owner: Slot, src: Merc | undefined, srcType: number, amount: number): void {
    owner.stats.dealt += amount;
    if (this.phase === "tournament" || amount <= 0) return;
    if (src) owner.detail.dealtMerc[src.type] = (owner.detail.dealtMerc[src.type] ?? 0) + amount;
    else owner.detail.dealtHero[srcType >= 0 && srcType < 6 ? srcType : ARCHER] = (owner.detail.dealtHero[srcType >= 0 && srcType < 6 ? srcType : ARCHER] ?? 0) + amount;
    this.stageStat(owner)[0] += amount;
  }

  /** 한 판의 밸런스 통계 기록(플레이어마다 병종별 고용·피해·쓰러짐 등). 서버가 파일에 쌓아 기간별로 집계한다. */
  statsRecord(): MatchRecord {
    const r1 = (v: number) => Math.round(v);
    const arr = (a: number[]) => a.map(r1);
    return {
      v: 1,
      t: Date.now(),
      dur: r1(this.time),
      stage: this.stage,
      status: this.status,
      rush: this.rush,
      clears: this.clears.map(([st, tm]) => [st, r1(tm)]),
      skips: [...this.skips],
      ...(this.tourLog.length > 0 ? { tour: this.tourLog.map((x) => ({ ...x })) } : {}),
      players: [...this.slots.values()].map((s) => ({
        diff: s.difficulty,
        level: s.state.level,
        kills: s.state.kills,
        downs: s.stats.downs,
        hired: [...s.detail.hired],
        mercDeaths: [...s.detail.mercDeaths],
        dealtMerc: arr(s.detail.dealtMerc),
        dealtHero: arr(s.detail.dealtHero),
        takenMerc: arr(s.detail.takenMerc),
        takenHero: r1(s.detail.takenHero),
        heroSec: arr(s.detail.heroSec),
        cards: { ...s.detail.cards },
        stage: Object.fromEntries(Object.entries(s.detail.stage).map(([k, v]) => [k, v.map(r1)])),
      })),
    };
  }

  /** 보스 연습: 이번 스테이지 보스전을 (다시) 연다. 남은 적을 치우고 주인공·용병을 온전하게 한 뒤 보스군을 부른다. */
  private rushBegin(first: boolean): void {
    for (const e of [...this.enemies.values()]) this.enemies.delete(e.id);
    this.bullets = [];
    this.squads.clear();
    this.army = null;
    this.boss.reset();
    this.phase = "grow";
    for (const s of this.slots.values()) {
      this.tourRestore(s);
      if (first) {
        s.state.gold += 1500 * this.stage;
        s.state.pending += 3 + 2 * this.stage;
        if (s.state.offer.length === 0) s.state.offer = this.rollOffer(s);
      }
    }
    this.startArmy();
  }

  /** 테스트용: 해당 스테이지의 성장 단계 처음으로 이동한다 */
  jumpToStage(stage: number): void {
    this.stage = Math.max(1, Math.min(STAGE_COUNT, Math.floor(stage)));
    this.phase = "grow";
    this.phaseT = growSec();
    this.stageTime = 0;
    this.army = null;
    this.armyTotal = 0;
    this.squads.clear();
    this.squadTimer = SQUAD_FIRST;
  }

  private stepStage(dt: number): void {
    if (this.phase === "grow") {
      if (!this.autoSpawn) return;
      this.phaseT -= dt;
      this.stageTime += dt;
      if (this.phaseT <= 0) this.startArmy();
    } else if (this.phase === "boss") {
      this.stepArmy(dt);
      this.bossT += dt;
      if (this.autoSpawn && !this.rush && this.bossT >= TUNE.BOSS_TIMEOUT_SEC) {
        // 제한 시간 안에 장군을 못 잡으면 보스군이 격노한다: 간격마다 병력이 늘고 모두 강해진다
        this.rageT += dt;
        while (this.rageT >= TUNE.BOSS_RAGE_INTERVAL_SEC && this.rage < TUNE.BOSS_RAGE_MAX) {
          this.rageT -= TUNE.BOSS_RAGE_INTERVAL_SEC;
          this.enrageArmy();
        }
        // 격노해도 끝내 못 잡으면 강제로 다음 스테이지로(마지막 스테이지는 끝까지 잡아야 한다)
        if (TUNE.BOSS_HARD_TIMEOUT_SEC > 0 && this.bossT >= TUNE.BOSS_HARD_TIMEOUT_SEC && this.stage < STAGE_COUNT) this.skipBoss(); // 기본은 꺼져 있다(0): 보스는 잡아야 끝난다
      }
    } else if (this.phase === "tournament") {
      this.stepTournament(dt);
    } else if (this.rush) {
      this.phaseT -= dt;
      if (this.phaseT <= 0) {
        this.stage = Math.min(STAGE_COUNT, this.stage + 1); // 마지막 스테이지는 계속 반복한다
        for (const s of this.slots.values()) {
          s.state.gold += 1000 * this.stage;
          s.state.pending += 3;
          if (s.state.offer.length === 0) s.state.offer = this.rollOffer(s);
        }
        this.rushBegin(false);
      }
    } else {
      this.phaseT -= dt;
      if (this.phaseT <= 0) {
        this.stage++;
        this.squadTimer = SQUAD_FIRST;
        this.phase = "grow";
        this.phaseT = growSec();
        this.stageTime = 0;
      }
    }
  }

  // --- 공성전(스테이지 10) -------------------------------------------------------

  /** 스테이지 10에 들어가면 성이 드러나기 시작한다. instant면 곧바로 다 드러난 상태로(보스 연습·테스트) */
  private siegeEnsure(instant: boolean): void {
    if (!this.siege) {
      this.siege = { t: instant ? SIEGE.revealSec : 0, solid: false, open: false, waveT: BOSS_LORD.waveFirst, clock: 0, sortieT: 0 };
      this.terrain ??= new TerrainMap([], TOURNAMENT_ARENA_RADIUS + 60);
      this.terrain.clearWhere((it) => inCastleZone(it[1], it[2])); // 성 자리와 성문 앞 마당의 바위·나무를 치운다
    } else if (instant) this.siege.t = Math.max(this.siege.t, SIEGE.revealSec);
    if (instant && !this.siege.solid) this.siegeSolidify();
  }

  /** 성벽이 단단해지고 성문이 선다 */
  private siegeSolidify(): void {
    const s = this.siege;
    if (!s || s.solid || !this.terrain) return;
    s.solid = true;
    this.terrain.addSolids(castleSolids(), this.terrain.items.length + 7, false); // 성벽은 화살을 막지 않는다(성벽 위 적을 아래에서 쏠 수 있다)
    this.siegePlaceGate();
  }

  private siegePlaceGate(): void {
    const s = this.siege;
    if (!s || !s.solid || s.open) return;
    this.boss.hazards = this.boss.hazards.filter((h) => h.kind !== HZ_GATE);
    const hp = SIEGE.gateHp * (1 + 0.4 * Math.max(0, this.slots.size - 1));
    this.boss.addHazard({ kind: HZ_GATE, x: GATE_X, y: GATE_Y, ang: 0, a: SIEGE.gateHalf, b: 100, t: 9999, total: 9999, hp, hpMax: hp, solid: 0, d: { ht: 14, idle: 0 } }); // ht: 성문 앞면까지의 거리(그림의 문 앞면에 가깝게. 때리는 쪽이 닿을 만큼 붙어야 맞는다)
  }

  /** 성문이 부서졌다(장군 시스템이 부른다) */
  siegeGateBroken(): void {
    if (!this.siege || this.siege.open) return;
    this.siege.open = true;
    this.siege.enterT = BOSS_LORD.hallEnterSec; // 잠시 뒤 전투가 성내 전장으로 옮겨 간다
    for (const e of this.enemies.values()) if (e.hold && !e.post) e.hold = false; // 성 안 수비대가 움직이기 시작한다
    // 성벽 윗면 통로는 높은 곳이다(아래에서 올려다보며 쏘면 약하고, 위에서 쏘면 강하다)
    for (const r of WALL_STRIPS) this.terrain?.addHighRect(r[0], r[1], r[2], r[3]);
  }

  /** 성문이 부서진 뒤 안뜰의 아군 궁병 용병은 가까운 계단으로 성벽에 올라 통로에 흩어져 선다 */
  private stepWallArchers(): void {
    const s = this.siege;
    if (!s?.open || s.hall || this.phase === "tournament") return;
    for (const m of this.mercs.values()) {
      const wo = m as unknown as { wall?: boolean; climb?: boolean };
      if (m.type !== ARCHER || m.respawn > 0) continue;
      if (m.cmd) continue;
      wo.climb = false;
      // 성벽 위: 북쪽 통로에 흩어져 선다
      const slotX = -RING.ex + 60 + (((m.id * 53) % 100) / 100) * (2 * RING.ex - 120);
      if (wo.wall) {
        if (Math.abs(m.x - slotX) > 40 || Math.abs(m.y - RING.north) > 30) {
          m.cmd = { kind: "move", type: 0, x: slotX, y: RING.north, left: 8 };
          wo.climb = true;
        }
        continue;
      }
      // 안뜰에 있는 궁병만 오른다(가까운 계단의 높은 끝으로)
      if (!inCourtyard(m.x, m.y)) continue;
      const side = m.x < SIEGE.cx ? -1 : 1;
      m.cmd = { kind: "move", type: 0, x: side * (RAMP_OUT - 12), y: (RAMP_Y0 + RAMP_Y1) / 2, left: 12 };
      wo.climb = true;
    }
  }

  private siegeInfo(): SiegeInfo | null {
    const s = this.siege;
    if (!s) return null;
    const gate = this.boss.hazards.find((h) => h.kind === HZ_GATE && h.t > 0);
    return { reveal: Math.round(Math.min(1, s.t / SIEGE.revealSec) * 100), gate: s.open ? 0 : gate ? Math.max(1, Math.ceil((100 * gate.hp) / gate.hpMax)) : 100, open: s.open, sortie: s.sortieT > 0, guards: this.guardCount(), ...(s.hall ? { hall: true } : {}), ...((s.enterT ?? 0) > 0 ? { enter: Math.ceil(s.enterT!) } : {}) };
  }

  /** 군주가 서 있는 자리(성내 전장에서는 옥좌 앞) */
  lordHome(): readonly [number, number] {
    return this.siege?.hall ? HALL_LORD : [SIEGE.lordX, SIEGE.lordY];
  }

  /**
   * 성문이 부서진 뒤 전투를 성내 전장(옥좌의 방)으로 옮긴다: 필드의 졸개·성벽 수비병·장판을 치우고, 홀의 지형을 비워 벽과 기둥을 세운 뒤,
   * 군주·수비대는 북쪽 옥좌 앞에, 주인공·용병은 남쪽 입구에 선다. 그 뒤 졸개 증원은 홀 양옆·북쪽 문에서 들어온다.
   */
  private enterHall(): void {
    const s = this.siege;
    if (!s || s.hall) return;
    s.hall = true;
    this.endCommand();
    this.squads.clear();
    this.army = null;
    this.boss.hazards = [];
    this.terrain?.clearWhere((it) => inHall(it[1], it[2], 360));
    if (this.terrain) {
      const hs = hallSolids();
      this.terrain.addSolids(hs.walls, this.terrain.items.length + 8, false);
      this.terrain.addSolids(hs.pillars, this.terrain.items.length + 9, true);
    }
    for (const [id, c] of [...this.camps]) if (inHall(c.x, c.y, 360)) this.camps.delete(id);
    for (const [id, t] of [...this.tents]) if (inHall(t.x, t.y, 360)) this.tents.delete(id);
    // 졸개·성벽 수비병은 치우고, 군주·수비대·근위대만 홀로 옮긴다
    let garrison = 0;
    for (const [id, e] of [...this.enemies]) {
      if (e.boss) {
        e.x = HALL_LORD[0];
        e.y = HALL_LORD[1];
      } else if (e.guard) {
        e.x = HALL_LORD[0] + (e.x - SIEGE.lordX);
        e.y = HALL_LORD[1] + (e.y - SIEGE.lordY);
      } else if (e.art && !e.post) {
        const row = e.type === SHIELD ? 0 : e.type === SPEAR ? 1 : 2;
        const n = Math.max(1, [...this.enemies.values()].filter((o) => o.art && !o.post && o.type === e.type).length);
        const idx = garrison++ % Math.max(1, n);
        e.x = HALL_LORD[0] + (idx - (n - 1) / 2) * 52;
        e.y = HALL_LORD[1] + 250 + row * 46;
        e.hold = false;
      } else this.enemies.delete(id);
    }
    // 아군: 주인공은 입구에 나란히, 용병은 그 둘레에
    const alive = [...this.slots.values()];
    alive.forEach((sl, i) => {
      const x = HALL_ENTRY[0] + (i - (alive.length - 1) / 2) * 110;
      sl.state.x = x;
      sl.state.y = HALL_ENTRY[1];
      let k = 0;
      const mine = [...this.mercs.values()].filter((m) => m.owner === sl.state.id);
      for (const m of mine) {
        const a = (k++ / Math.max(1, mine.length)) * Math.PI * 2;
        m.x = clampToHall(x + Math.cos(a) * 70, "x", 20);
        m.y = clampToHall(HALL_ENTRY[1] + Math.sin(a) * 70, "y", 20);
        (m as unknown as { wall?: boolean }).wall = false;
        m.cmd = undefined;
      }
    });
    s.waveT = BOSS_LORD.hallWaveGap * 0.6;
  }

  private stepSiege(dt: number): void {
    if (this.stage >= STAGE_COUNT && this.phase !== "tournament") this.siegeEnsure(false);
    const s = this.siege;
    if (!s) return;
    s.t += dt;
    s.sortieT = Math.max(0, s.sortieT - dt);
    if (s.open && !s.hall && (s.enterT ?? 0) > 0) {
      s.enterT = Math.max(0, s.enterT! - dt);
      if (s.enterT <= 0) this.enterHall();
    }
    if (!s.solid && s.t >= SIEGE.revealSec * SIEGE.solidAt) this.siegeSolidify();
    if (s.open || this.phase === "boss") this.leashGuards();
    this.stepWallArchers();
    if (this.phase === "boss" && this.autoSpawn) {
      if (s.open) this.stepSiegeWaves(dt);
      else this.stepWallPosts(dt);
    }
    if (this.phase === "boss") this.moveWallPosts(dt);
  }

  /** 근위대는 군주에게서 일정 범위 안에서만 쫓아온다(범위 밖으로 나가려 하면 경계에서 멈춘다) */
  private leashGuards(): void {
    const R = BOSS_LORD.guardsLeash;
    const [hx, hy] = this.lordHome();
    for (const e of this.enemies.values()) {
      if (!e.guard) continue;
      const dx = e.x - hx;
      const dy = e.y - hy;
      const d = Math.hypot(dx, dy);
      if (d > R) {
        e.x = hx + (dx / d) * R;
        e.y = hy + (dy / d) * R;
      }
    }
  }

  /** 성문이 뚫리기 전: 성벽 위에 궁병·마법사 수비병이 끊임없이 채워진다(죽으면 몇 초 뒤 다시 나온다) */
  private stepWallPosts(dt: number): void {
    const s = this.siege!;
    s.postT = (s.postT ?? 0) - dt;
    if (s.postT > 0) return;
    s.postT = BOSS_LORD.postRespawn;
    let n = 0;
    for (const e of this.enemies.values()) if (e.post) n++;
    const want = BOSS_LORD.postBase + BOSS_LORD.postPerPlayer * Math.max(0, this.slots.size - 1);
    if (n >= Math.min(BOSS_LORD.postMax, want)) return;
    this.spawnWallPost();
  }

  /** 모서리 탑(북서·북동 중 수비병이 적은 쪽)에서 궁병(주로)·마법사 수비병 한 명이 나와 성문 쪽으로 걸어간다 */
  spawnWallPost(): number {
    let left = 0;
    let right = 0;
    for (const o of this.enemies.values()) if (o.post) (o.postS ?? 0) < WALL_PATH_LEN / 2 ? left++ : right++;
    const sp = left <= right ? WALL_CORNER_S[0] : WALL_CORNER_S[1];
    const q = wallPathAt(sp);
    const e = this.makeEnemy(q.x, q.y, this.rng() < BOSS_LORD.postMage ? MAGE : ARCHER, { hold: true, post: true, postS: sp, face: Math.PI / 2 });
    const m = 1 + Math.min(1.5, (this.siege?.clock ?? 0) / 300);
    e.maxHp *= BOSS_LORD.postHp * m;
    e.hp *= BOSS_LORD.postHp * m;
    e.dmgMult *= BOSS_LORD.postDmg;
    return e.id;
  }

  /**
   * 성벽 위 수비병은 성문 양옆(남쪽 성벽 윗면)으로 걸어가 촘촘히(postGap) 줄지어 서서 성문을 부수려는 대상을 방해한다.
   * 한 명이 쓰러지면 뒤의 수비병이 걸어서 빈자리를 메우고, 새로 나온 수비병은 탑에서 걸어와 줄 끝에 선다.
   */
  private moveWallPosts(dt: number): void {
    const left: Enemy[] = [];
    const right: Enemy[] = [];
    for (const e of this.enemies.values()) if (e.post) ((e.postS ?? 0) < WALL_PATH_LEN / 2 ? left : right).push(e);
    const place = (list: Enemy[], fromEnd: boolean) => {
      list.sort((a, b) => (fromEnd ? (b.postS ?? 0) - (a.postS ?? 0) : (a.postS ?? 0) - (b.postS ?? 0))); // 성문에 가까운 쪽부터
      list.forEach((e, i) => {
        const target = fromEnd ? WALL_PATH_LEN - i * BOSS_LORD.postGap : i * BOSS_LORD.postGap;
        const cur = e.postS ?? target;
        const step = BOSS_LORD.postSpeed * dt;
        e.postS = Math.abs(target - cur) <= step ? target : cur + Math.sign(target - cur) * step;
        const q = wallPathAt(e.postS);
        const off = (i % 2 === 0 ? 1 : -1) * 16; // 두 줄로 어긋나게 서서 촘촘하다
        e.x = q.x + q.nx * off;
        e.y = q.y + q.ny * off;
      });
    };
    place(left, false);
    place(right, true);
  }

  /** 성 안 수비대: 안뜰에 검방병·창병·둔기병이 열을 맞춰 서 있다가 성문이 뚫리면 움직인다 */
  private spawnGarrison(): number {
    const per = Math.min(BOSS_LORD.garrisonMax, BOSS_LORD.garrisonRow + BOSS_LORD.garrisonPerPlayer * Math.max(0, this.slots.size - 1));
    const rows: [number, number][] = [[SHIELD, -1555], [SPEAR, -1580], [BLUNT, -1605]];
    let made = 0;
    for (const [type, y] of rows) {
      for (let i = 0; i < per; i++) {
        const x = (i - (per - 1) / 2) * 46;
        const e = this.makeEnemy(x, y, type, { hold: true, art: true, face: Math.PI / 2 });
        e.maxHp *= BOSS_LORD.garrisonHp;
        e.hp *= BOSS_LORD.garrisonHp;
        e.shield *= BOSS_LORD.garrisonHp;
        e.shieldMax *= BOSS_LORD.garrisonHp;
        made++;
      }
    }
    return made;
  }

  /** 군주가 성을 지키는 동안 필드에는 졸개가 끊임없이 몰려온다. 시간이 갈수록 무리가 커지고 간격이 짧아지며 졸개도 강해진다. */
  private stepSiegeWaves(dt: number): void {
    const s = this.siege!;
    s.clock += dt;
    s.waveT -= dt;
    if (s.waveT > 0) return;
    const C = BOSS_LORD;
    s.waveT = s.hall ? C.hallWaveGap : Math.max(C.waveGapMin, C.waveGapStart - C.waveGapDrop * s.clock);
    let field = 0;
    for (const e of this.enemies.values()) if (!e.boss) field++;
    const want = Math.min(C.waveMax, Math.round((C.waveBase + C.waveGrow * s.clock) * (1 + 0.25 * (this.slots.size - 1))), C.fieldCap - field);
    if (want > 0) this.spawnSiegeWave(want);
  }

  /** 졸개 n기를 플레이어 둘레 먼 곳(성 반대쪽 위주)에서 등장시킨다. 만든 수를 돌려준다. */
  spawnSiegeWave(n: number): number {
    const alive = this.presentPlayers();
    if (alive.length === 0) return 0;
    const tgt = alive[Math.floor(this.rng() * alive.length)]!.state;
    const half = WORLD_SIZE / 2 - 80;
    let x = 0;
    let y = half;
    if (this.siege?.hall) {
      // 성내 전장: 홀 양옆·북쪽 문에서 증원이 들어온다(플레이어에게서 먼 곳)
      const doors: [number, number][] = [[HALL.cx - HALL.hw + 110, HALL.cy - 120], [HALL.cx + HALL.hw - 110, HALL.cy - 120], [HALL.cx - HALL.hw + 110, HALL.cy + 260], [HALL.cx + HALL.hw - 110, HALL.cy + 260], [HALL.cx - 640, HALL.cy - HALL.hh + 130], [HALL.cx + 640, HALL.cy - HALL.hh + 130]];
      doors.sort((a, b) => Math.hypot(b[0] - tgt.x, b[1] - tgt.y) - Math.hypot(a[0] - tgt.x, a[1] - tgt.y));
      const d = doors[Math.floor(this.rng() * Math.min(3, doors.length))]!;
      x = d[0];
      y = d[1];
    } else
    for (let k = 0; k < 10; k++) {
      const ang = this.rng() * Math.PI * 2;
      const r = 900 + this.rng() * 300;
      const px = tgt.x + Math.cos(ang) * r;
      const py = tgt.y + Math.sin(ang) * r;
      if (Math.abs(px) < half && Math.abs(py) < half && !inCastleZone(px, py, 80)) {
        x = px;
        y = py;
        break;
      }
      x = Math.max(-half, Math.min(half, (this.rng() - 0.5) * 2 * half));
    }
    const comp = armyComposition(this.stage, n);
    const types: number[] = [];
    comp.forEach((c, t) => { for (let i = 0; i < c; i++) types.push(t); });
    const clock = this.siege?.clock ?? 0;
    const hpM = 1 + Math.min(2, clock / 240);
    const dmgM = 1 + Math.min(1, clock / 480);
    let made = 0;
    for (const type of types.slice(0, n)) {
      const e = this.makeEnemy(clampToWorld(x + (this.rng() - 0.5) * 220, 14), clampToWorld(y + (this.rng() - 0.5) * 220, 14), type, {});
      if (this.siege?.hall) {
        e.x = clampToHall(e.x, "x", 40);
        e.y = clampToHall(e.y, "y", 40);
      }
      e.maxHp *= hpM;
      e.hp *= hpM;
      e.shield *= hpM;
      e.shieldMax *= hpM;
      e.dmgMult *= dmgM;
      made++;
    }
    return made;
  }

  /** 성문 개방 돌격: 성문이 열리고(그림) 정예 기병이 성문 앞으로 쏟아져 나온다. 닫힐 때 성문이 조금 회복한다. 만든 수를 돌려준다. */
  spawnSortie(n: number): number {
    const s = this.siege;
    if (!s) return 0;
    s.sortieT = BOSS_LORD.sortieOpenSec;
    const gate = this.boss.hazards.find((h) => h.kind === HZ_GATE && h.t > 0);
    if (gate) gate.hp = Math.min(gate.hpMax, gate.hp + (gate.hpMax * BOSS_LORD.sortieGateHeal) / 100);
    if (gate) gate.b = Math.ceil((100 * gate.hp) / gate.hpMax);
    let field = 0;
    for (const e of this.enemies.values()) if (!e.boss) field++;
    const k = Math.max(0, Math.min(n, BOSS_LORD.fieldCap - field));
    for (let i = 0; i < k; i++) {
      const x = GATE_X + (i - (k - 1) / 2) * 46;
      const e = this.makeEnemy(x, GATE_Y + 70 + (i % 2) * 34, 0, { elite: true, face: Math.PI / 2 });
      e.maxHp *= BOSS_LORD.sortieHp;
      e.hp *= BOSS_LORD.sortieHp;
      e.dmgMult *= BOSS_LORD.sortieDmg;
    }
    return k;
  }

  /** 살아 있는 근위대 수 */
  guardCount(): number {
    let n = 0;
    for (const e of this.enemies.values()) if (e.guard) n++;
    return n;
  }

  /** 근위대 소집: 군주 둘레에 병종별 정예(검방·창·궁·마법) 4명 */
  spawnGuards(): number {
    const types = [SHIELD, SPEAR, ARCHER, MAGE];
    const spots: [number, number][] = [[-150, 60], [-60, 100], [60, 100], [150, 60]];
    types.forEach((type, i) => {
      const [hx, hy] = this.lordHome();
      const e = this.makeEnemy(hx + spots[i]![0], hy + spots[i]![1], type, { guard: true, elite: true, face: Math.PI / 2 });
      e.maxHp *= BOSS_LORD.guardsHp;
      e.hp *= BOSS_LORD.guardsHp;
      e.shield *= BOSS_LORD.guardsHp;
      e.shieldMax *= BOSS_LORD.guardsHp;
      e.dmgMult *= BOSS_LORD.guardsDmg;
    });
    return types.length;
  }

  /** 보스 단계의 공성전: 군주는 성 안마당에 서 있고(성문이 부서질 때까지 무적), 졸개가 몰려오기 시작한다 */
  private startSiegeBoss(): void {
    this.siegeEnsure(true);
    this.siegePlaceGate();
    this.army = null;
    const s = this.siege!;
    s.clock = 0;
    s.waveT = BOSS_LORD.waveFirst;
    this.makeEnemy(SIEGE.lordX, SIEGE.lordY, bossTypeOf(this.stage), { boss: true, face: Math.PI / 2 });
    this.spawnGarrison();
    this.armyTotal = 1;
    this.armyBase = 1;
  }

  /** 보스군 등장: 먼 곳에서 진형을 갖춘 채 병종별로 줄지어 행군해 온다 */
  private startArmy(): void {
    const alive = this.alivePlayers();
    if (alive.length === 0) return;
    this.phase = "boss";
    this.phaseT = 0;
    this.bossT = 0;
    this.boss.reset();
    this.rage = 0;
    this.rageT = 0;
    if (this.stage >= STAGE_COUNT) {
      this.startSiegeBoss();
      return;
    }
    const cx = alive.reduce((a, s) => a + s.state.x, 0) / alive.length;
    const cy = alive.reduce((a, s) => a + s.state.y, 0) / alive.length;
    const layout = armyLayout(this.stage, armySize(this.stage, this.slots.size));
    const depth = Math.max(...layout.map((l) => -l.forward)) + 60;
    const reach = Math.max(...layout.map((l) => Math.abs(l.lateral))) + 60;
    const base = this.rng() * Math.PI * 2;
    // 진형 전체가 월드 안에 들어오는 방향을 고른다
    const half = WORLD_SIZE / 2 - 20;
    let chosen = { x: 0, y: 0, heading: 0 };
    let bestFit = -Infinity;
    for (let k = 0; k < 8; k++) {
      const ang = base + (k * Math.PI) / 4;
      const x = cx + Math.cos(ang) * ARMY_SPAWN_DISTANCE;
      const y = cy + Math.sin(ang) * ARMY_SPAWN_DISTANCE;
      const heading = ang + Math.PI;
      const hx = Math.cos(heading);
      const hy = Math.sin(heading);
      const corners = [
        [x - hx * depth + -hy * reach, y - hy * depth + hx * reach],
        [x - hx * depth - -hy * reach, y - hy * depth - hx * reach],
        [x + -hy * reach, y + hx * reach],
        [x - -hy * reach, y - hx * reach],
      ];
      const fit = -Math.max(...corners.map(([px, py]) => Math.max(Math.abs(px!) - half, Math.abs(py!) - half, 0)));
      if (fit > bestFit) {
        bestFit = fit;
        chosen = { x, y, heading };
      }
      if (fit === 0) break;
    }
    this.army = chosen;
    for (const slot of layout) {
      const [px, py] = this.armySlotPos(slot.forward, slot.lateral);
      this.makeEnemy(clampToWorld(px, 14), clampToWorld(py, 14), slot.type, {
        army: true,
        boss: slot.general,
        slotF: slot.forward,
        slotL: slot.lateral,
        face: chosen.heading,
      });
    }
    this.armyTotal = layout.length;
    this.armyBase = layout.length;
  }

  /** 보스 단계에서 화면에 보이는 시간: 격노 시작까지, 시작한 뒤에는 다음 격노 단계(또는 최대 단계면 강제 종료)까지 */
  private bossTimer(): number {
    if (this.bossT < TUNE.BOSS_TIMEOUT_SEC) return Math.ceil(TUNE.BOSS_TIMEOUT_SEC - this.bossT);
    if (this.rage < TUNE.BOSS_RAGE_MAX) return Math.max(0, Math.ceil(TUNE.BOSS_RAGE_INTERVAL_SEC - this.rageT));
    return 0;
  }

  /**
   * 보스군 격노: 증원이 합류하고(처음 병력의 일부, 병종은 보스군 비율대로) 살아 있는 보스군 전원이 강해진다.
   * 새로 합류한 병력도 지금 단계의 강화를 받는다.
   */
  private enrageArmy(): void {
    this.rage++;
    const p = 1 + TUNE.BOSS_RAGE_POWER;
    for (const e of this.enemies.values()) {
      if (!e.army) continue;
      e.maxHp *= p;
      e.hp *= p;
      e.shield *= p;
      e.shieldMax *= p;
      e.dmgMult *= p;
      e.rage = this.rage;
    }
    if (!this.army) return;
    const add = Math.max(3, Math.round(this.armyBase * TUNE.BOSS_RAGE_REINFORCE));
    const comp = armyComposition(this.stage, add);
    let minF = 0;
    for (const e of this.enemies.values()) if (e.army) minF = Math.min(minF, e.slotF);
    const types: number[] = [];
    comp.forEach((n, t) => { for (let k = 0; k < n; k++) types.push(t); });
    // 진형 맨 뒤에 새 줄을 만들어 합류한다
    const perRow = 8;
    types.forEach((type, i) => {
      const row = Math.floor(i / perRow);
      const col = i % perRow;
      const inRow = Math.min(perRow, types.length - row * perRow);
      const f = minF - ARMY_RANK_SPACING * (row + 1);
      const l = (col - (inRow - 1) / 2) * ARMY_LATERAL_SPACING;
      const [px, py] = this.armySlotPos(f, l);
      const e = this.makeEnemy(clampToWorld(px, 14), clampToWorld(py, 14), type, { army: true, slotF: f, slotL: l, face: this.army!.heading });
      const k = Math.pow(p, this.rage);
      e.maxHp *= k;
      e.hp *= k;
      e.shield *= k;
      e.shieldMax *= k;
      e.dmgMult *= k;
      e.rage = this.rage;
    });
    this.armyTotal += types.length;
  }

  private armySlotPos(f: number, l: number, army: Army | null = this.army): [number, number] {
    const a = army!;
    const c = Math.cos(a.heading);
    const sn = Math.sin(a.heading);
    return [a.x + c * f - sn * l, a.y + sn * f + c * l];
  }

  /** 진형 기준점이 가장 가까운 살아 있는 주인공을 향해 천천히 행군한다 */
  private stepArmy(dt: number): void {
    if (this.army) this.marchArmy(this.army, dt, 1);
  }

  private marchArmy(a: Army, dt: number, speedMult: number): void {
    let near: PlayerState | null = null;
    let best = Infinity;
    for (const s of this.presentPlayers()) {
      const d = Math.hypot(s.state.x - a.x, s.state.y - a.y);
      if (d < best) {
        best = d;
        near = s.state;
      }
    }
    if (!near) return;
    const want = Math.atan2(near.y - a.y, near.x - a.x);
    const turn = 0.6 * dt;
    a.heading += Math.max(-turn, Math.min(turn, angleDiff(want, a.heading)));
    if (best > 60) {
      const speed = (best > ARMY_ENGAGE_DISTANCE ? ARMY_MARCH_SPEED : ARMY_MARCH_SPEED * 0.35) * speedMult;
      const step = Math.min(speed * dt, best - 60);
      a.x += Math.cos(a.heading) * step;
      a.y += Math.sin(a.heading) * step;
    }
  }

  /** 소대: 보스가 아닐 때도 가끔 진형을 갖춘 소규모 혼성 부대가 다가온다(성장 단계에서만) */
  private stepSquads(dt: number): void {
    for (const sq of this.squads.values()) {
      if (!sq.cmd) this.marchArmy(sq.a, dt, SQUAD_MARCH_MULT);
      else if (sq.kind === 2) this.stepRing(sq, dt);
      else if (sq.kind === 3) {
        if (sq.behind) this.stepRallyFollow(sq, dt); // 성문을 공략 중인 플레이어의 뒤를 따라간다
      } else this.marchArmy(sq.a, dt, BOSS_LORD.cmdMarch / ARMY_MARCH_SPEED); // 진군령은 행군, 집결령은 제자리를 지킨다
    }
    if (!this.autoSpawn || this.phase !== "grow") return;
    this.squadTimer -= dt;
    if (this.squadTimer > 0) return;
    this.squadTimer = Math.max(SQUAD_INTERVAL_MIN, TUNE.SQUAD_INTERVAL_BASE - SQUAD_INTERVAL_STAGE * this.stage);
    if (this.squads.size >= 2 + Math.floor(this.slots.size / 3)) return; // 한꺼번에 너무 많이 오지 않게
    this.spawnSquad();
  }

  /** 소대 한 개를 먼 곳에서 진형을 갖춘 채 등장시킨다. kind를 주면 그 구성(테스트용), 없으면 무작위. */
  spawnSquad(kindIndex?: number): number {
    const alive = this.presentPlayers();
    if (alive.length === 0) return 0;
    const kind = SQUAD_KINDS[kindIndex ?? Math.floor(this.rng() * SQUAD_KINDS.length)]!;
    const layout = squadLayout(squadComposition(kind, squadSize(this.stage, this.slots.size)));
    const target = alive[Math.floor(this.rng() * alive.length)]!.state;
    const half = WORLD_SIZE / 2 - 120;
    let ang = this.rng() * Math.PI * 2;
    let ax = 0;
    let ay = 0;
    for (let k = 0; k < 8; k++, ang += Math.PI / 4) {
      ax = target.x + Math.cos(ang) * SQUAD_SPAWN_DISTANCE;
      ay = target.y + Math.sin(ang) * SQUAD_SPAWN_DISTANCE;
      if (Math.abs(ax) < half && Math.abs(ay) < half) break;
    }
    ax = Math.max(-half, Math.min(half, ax));
    ay = Math.max(-half, Math.min(half, ay));
    const id = this.nextSquadId++;
    const a: Army = { x: ax, y: ay, heading: Math.atan2(target.y - ay, target.x - ax) };
    this.squads.set(id, { a, left: layout.length, size: layout.length });
    for (const slot of layout) {
      const [px, py] = this.armySlotPos(slot.forward, slot.lateral, a);
      this.makeEnemy(clampToWorld(px, 14), clampToWorld(py, 14), slot.type, { squad: id, slotF: slot.forward, slotL: slot.lateral, face: a.heading });
    }
    return id;
  }

  /** 군주의 진군령을 받을 수 있는 필드 졸개(성벽 위·성 안 수비대·군주군 진형·소대·정예·군량병·스켈레톤·마법사는 제외) */
  private commandables(): Enemy[] {
    const out: Enemy[] = [];
    for (const e of this.enemies.values()) {
      if (e.boss || e.guard || e.post || e.art || e.hold || e.army || e.squad || e.supply || e.skel || e.elite || e.type === MAGE || e.hp <= 0) continue;
      out.push(e);
    }
    return out;
  }

  commandableCount(): number {
    return this.commandables().length;
  }

  commandSquadCount(): number {
    let n = 0;
    for (const q of this.squads.values()) if (q.cmd) n++;
    return n;
  }

  /** 명령 종류별 대열 보너스: 진군령은 균형, 집결령은 단단하게, 포위령은 공격적으로 */
  private cmdBonus(kind: number): { red: number; atk: number } {
    const C = BOSS_LORD;
    return kind === 3 ? { red: C.cmdRallyReduce, atk: C.cmdRallyAtk } : kind === 2 ? { red: C.cmdSiegeReduce, atk: C.cmdSiegeAtk } : { red: C.cmdReduce, atk: C.cmdAtk };
  }

  /** 졸개 한 명을 명령에 편입한다(대열 번호·자리·보너스) */
  private joinCommand(e: Enemy, id: number, kind: number, f: number, l: number): void {
    const b = this.cmdBonus(kind);
    e.squad = id;
    e.slotF = f;
    e.slotL = l;
    e.cmd = true;
    e.cmdRed = b.red;
    e.cmdAtk = 1 + b.atk;
    e.cmdKind = kind;
    e.dmgMult *= e.cmdAtk;
  }

  /**
   * 군주의 명령을 필드 졸개에게 내린다. 명령을 받은 졸개 수를 돌려준다(0이면 아무 일도 일어나지 않은 것).
   * kind 1 진군령: 가까운 졸개끼리 대열을 짜 플레이어를 향해 행군한다.
   * kind 2 포위령: 졸개가 플레이어 둘레에 둥글게 퍼져 포위한 뒤 한꺼번에 조여 온다(호 단위 대열, 호마다 깃발병).
   * kind 3 집결령: 졸개가 성문 앞으로 물러나 가로로 긴 방어선(방패벽)을 치고 제자리를 지킨다.
   */
  commandTroops(kind = 1): number {
    const C = BOSS_LORD;
    const list = this.commandables();
    if (list.length < C.cmdMin) return 0;
    if (kind === 2) return this.commandSiege(list);
    if (kind === 3) return this.commandRally(list);
    const groups: { x: number; y: number; members: Enemy[] }[] = [];
    for (const e of list) {
      let best: (typeof groups)[number] | null = null;
      let bd: number = C.cmdCluster;
      for (const gp of groups) {
        const d = Math.hypot(gp.x - e.x, gp.y - e.y);
        if (d < bd) {
          bd = d;
          best = gp;
        }
      }
      if (!best) groups.push({ x: e.x, y: e.y, members: [e] });
      else {
        const n = best.members.length;
        best.x = (best.x * n + e.x) / (n + 1);
        best.y = (best.y * n + e.y) / (n + 1);
        best.members.push(e);
      }
    }
    const present = this.presentPlayers();
    let total = 0;
    for (const gp of groups) {
      if (gp.members.length < 3) continue; // 너무 작은 무리는 대열을 이루지 못한다
      const comp = [0, 0, 0, 0, 0];
      for (const e of gp.members) comp[e.type]!++;
      const layout = squadLayout(comp);
      let near: PlayerState | null = null;
      let bd = Infinity;
      for (const s of present) {
        const d = Math.hypot(s.state.x - gp.x, s.state.y - gp.y);
        if (d < bd) {
          bd = d;
          near = s.state;
        }
      }
      const a: Army = { x: gp.x, y: gp.y, heading: near ? Math.atan2(near.y - gp.y, near.x - gp.x) : Math.PI / 2 };
      const id = this.nextSquadId++;
      this.squads.set(id, { a, left: gp.members.length, size: gp.members.length, cmd: true, kind: 1, age: 0 });
      const byType = new Map<number, ArmySlot[]>();
      for (const sl of layout) {
        const q = byType.get(sl.type) ?? [];
        q.push(sl);
        byType.set(sl.type, q);
      }
      let flagged = false;
      for (const type of [SHIELD, SPEAR, BLUNT, ARCHER, CAVALRY]) {
        for (const e of gp.members.filter((m) => m.type === type)) {
          const sl = byType.get(type)?.shift();
          if (!sl) continue;
          this.joinCommand(e, id, 1, sl.forward, sl.lateral);
          if (!flagged && (type === SHIELD || type === SPEAR)) {
            e.flag = true; // 앞줄의 검방병·창병 한 명이 깃발을 든다
            flagged = true;
          }
          total++;
        }
      }
      if (!flagged) {
        const first = gp.members.find((m) => m.cmd);
        if (first) first.flag = true;
      }
    }
    return total;
  }

  /** 집결령: 성문 앞 방어선. 앞에서부터 검방병 → 창병 → 둔기병 → 궁병 줄을 서고, 기병은 양 끝을 지킨다. 한 대열이고 깃발병은 맨 앞줄 가운데다. */
  private commandRally(list: Enemy[]): number {
    const C = BOSS_LORD;
    // 성문을 공략 중인 플레이어가 있으면 그 뒤(성 반대편)에 북쪽을 보고 서서 등 뒤를 잡고, 없으면 성문 바로 앞에 남쪽을 보고 방어선을 친다
    const assault = this.presentPlayers().filter((s) => Math.hypot(s.state.x - GATE_X, s.state.y - GATE_Y) <= C.cmdRallyAssault);
    const behind = assault.length > 0;
    const a: Army = behind ? this.rallyBehindRef(assault.map((s) => s.state)) : { x: GATE_X, y: GATE_Y + C.cmdRallyY, heading: Math.PI / 2 };
    const id = this.nextSquadId++;
    this.squads.set(id, { a, left: list.length, size: list.length, cmd: true, kind: 3, age: 0, behind });
    const rows: [number, number][] = [[SHIELD, 60], [SPEAR, 22], [BLUNT, -16], [ARCHER, -56]]; // [병종, 앞뒤 위치(앞이 +)]
    let total = 0;
    let widest = 0;
    for (const [type, f0] of rows) {
      const mem = list.filter((e) => e.type === type);
      for (let i = 0; i < mem.length; i++) {
        const row = Math.floor(i / C.cmdRallyRow);
        const inRow = Math.min(C.cmdRallyRow, mem.length - row * C.cmdRallyRow);
        const col = i % C.cmdRallyRow;
        const l = (col - (inRow - 1) / 2) * 40;
        widest = Math.max(widest, Math.abs(l));
        this.joinCommand(mem[i]!, id, 3, f0 - row * 34, l);
        total++;
      }
    }
    const cav = list.filter((e) => e.type === CAVALRY);
    cav.forEach((e, i) => {
      const side = i % 2 === 0 ? 1 : -1;
      this.joinCommand(e, id, 3, 22 - Math.floor(i / 2) * 36, side * (widest + 60));
      total++;
    });
    const front = list.filter((e) => e.type === SHIELD && e.cmd).sort((p, q) => Math.abs(p.slotL) - Math.abs(q.slotL))[0] ?? list.find((e) => e.cmd);
    if (front) front.flag = true;
    return total;
  }

  /** 집결령(등 뒤 모드)의 기준점: 성문을 공략 중인 플레이어들의 가운데에서 가장 먼 플레이어보다 cmdRallyBehind만큼 뒤(남쪽), 북쪽을 바라본다 */
  private rallyBehindRef(ps: PlayerState[]): Army {
    let cx = 0;
    let maxY = -Infinity;
    for (const p of ps) {
      cx += p.x;
      maxY = Math.max(maxY, p.y);
    }
    cx /= ps.length;
    return { x: Math.max(GATE_X - 500, Math.min(GATE_X + 500, cx)), y: maxY + BOSS_LORD.cmdRallyBehind, heading: -Math.PI / 2 };
  }

  /** 집결령(등 뒤 모드): 성문을 공략하는 플레이어를 따라 방어선이 움직인다 */
  private stepRallyFollow(sq: { a: Army }, dt: number): void {
    const ps = this.presentPlayers().filter((s) => Math.hypot(s.state.x - GATE_X, s.state.y - GATE_Y) <= BOSS_LORD.cmdRallyAssault + 250).map((s) => s.state);
    if (ps.length === 0) return;
    const t = this.rallyBehindRef(ps);
    const k = Math.min(1, dt * 1.2);
    sq.a.x += (t.x - sq.a.x) * k;
    sq.a.y += (t.y - sq.a.y) * k;
  }

  /**
   * 포위령: 졸개가 멀리서부터 플레이어를 빙 둘러싸고(퇴로 쪽 = 성 반대편에 더 많이 서서 길을 막는다) 점점 조여 온다.
   * 졸개를 방향 순서대로 늘어세워 호(2~4개)로 나누고 호마다 깃발병을 둔다. 자리는 매 틱 stepRing이 갱신한다.
   */
  private commandSiege(list: Enemy[]): number {
    const C = BOSS_LORD;
    const present = this.presentPlayers();
    if (present.length === 0) return 0;
    let cx = 0;
    let cy = 0;
    for (const s of present) {
      cx += s.state.x;
      cy += s.state.y;
    }
    cx /= present.length;
    cy /= present.length;
    // 퇴로 방향: 성에서 플레이어 쪽으로 이어진 방향(성에서 멀어지는 쪽). 성 근처면 남쪽
    const away = Math.hypot(cx - GATE_X, cy - GATE_Y) > 60 ? Math.atan2(cy - GATE_Y, cx - GATE_X) : Math.PI / 2;
    // 퇴로 방향을 기준으로 한 방위(−π~π) 순서로 세운다
    const rel = (e: Enemy) => angleDiff(Math.atan2(e.y - cy, e.x - cx), away);
    const sorted = [...list].sort((p, q) => rel(p) - rel(q));
    const n = sorted.length;
    // 처음 반지름: 졸개들이 서 있는 거리(중앙값)에서 시작해 멀리서 조여 온다
    const dists = sorted.map((e) => Math.hypot(e.x - cx, e.y - cy)).sort((p, q) => p - q);
    const r0 = Math.max(C.cmdRingRMin, Math.min(C.cmdRingR, dists[Math.floor(n / 2)] ?? C.cmdRingRMin));
    const arcs = Math.max(2, Math.min(4, Math.ceil(n / 10)));
    const ids: number[] = [];
    for (let k = 0; k < arcs; k++) {
      const id = this.nextSquadId++;
      ids.push(id);
      this.squads.set(id, { a: { x: cx, y: cy, heading: 0 }, left: 0, size: 0, cmd: true, kind: 2, age: 0, ringR0: r0, engageR: Math.min(r0 * 0.8, Math.max(C.cmdRingEngage, (n * 42) / (2 * Math.PI))) });
    }
    // 각도 배분: 퇴로 쪽(±cmdRetreatArc°)에 cmdRetreatShare 비율의 졸개를 촘촘히, 나머지는 성 쪽에 듬성듬성
    const half = (C.cmdRetreatArc * Math.PI) / 180;
    const mid = Math.round(n * C.cmdRetreatShare);
    const side = Math.floor((n - mid) / 2);
    sorted.forEach((e, i) => {
      let ang: number;
      if (i < side) ang = -Math.PI + (i / Math.max(1, side)) * (Math.PI - half);
      else if (i < side + mid) ang = -half + ((i - side) / Math.max(1, mid)) * 2 * half;
      else ang = half + ((i - side - mid) / Math.max(1, n - side - mid)) * (Math.PI - half);
      const arc = Math.min(arcs - 1, Math.floor((i / n) * arcs));
      const sq = this.squads.get(ids[arc]!)!;
      sq.left++;
      sq.size++;
      this.joinCommand(e, ids[arc]!, 2, 0, 0);
      e.ringAng = away + ang;
      e.ringOut = e.type === ARCHER ? C.cmdRingOut : 0;
    });
    // 호마다 가운데 근처의 근접 졸개 한 명이 깃발을 든다
    for (const id of ids) {
      const mem = sorted.filter((e) => e.squad === id);
      const flag = mem.find((e, i) => i >= mem.length / 2 && e.type !== ARCHER) ?? mem[Math.floor(mem.length / 2)];
      if (flag) flag.flag = true;
    }
    for (const id of ids) this.stepRing(this.squads.get(id)!, 0); // 첫 자리를 바로 정한다
    return n;
  }

  /** 포위령 한 호의 자리를 갱신한다: 포위 중심이 플레이어 무리를 따라가고, 자리를 잡은 뒤에는 반지름이 줄어든다. */
  private stepRing(sq: { a: Army; age?: number; ringR0?: number; engageR?: number; engaged?: boolean }, dt: number): void {
    const C = BOSS_LORD;
    sq.age = (sq.age ?? 0) + dt;
    const present = this.presentPlayers();
    if (present.length > 0) {
      let cx = 0;
      let cy = 0;
      for (const s of present) {
        cx += s.state.x;
        cy += s.state.y;
      }
      cx /= present.length;
      cy /= present.length;
      const k = dt === 0 ? 1 : Math.min(1, dt * 3);
      sq.a.x += (cx - sq.a.x) * k;
      sq.a.y += (cy - sq.a.y) * k;
    }
    const closing = Math.max(0, sq.age - C.cmdSiegeForm) / Math.max(0.1, C.cmdSiegeSec - C.cmdSiegeForm);
    const r0 = sq.ringR0 ?? C.cmdRingR;
    const r = r0 + (C.cmdRingMin - r0) * Math.min(1, closing);
    if (!sq.engaged && r <= (sq.engageR ?? C.cmdRingEngage)) sq.engaged = true; // 포위가 충분히 좁혀졌다: 졸개가 자리를 풀고 한꺼번에 달려든다
    for (const e of this.enemies.values()) {
      if (!e.cmd || e.ringAng === undefined || !e.squad || this.squads.get(e.squad)?.a !== sq.a) continue;
      const rr = r + (e.ringOut ?? 0);
      e.slotF = Math.cos(e.ringAng) * rr; // heading 0: 자리의 앞뒤가 곧 동서, 좌우가 곧 남북
      e.slotL = Math.sin(e.ringAng) * rr;
    }
  }

  /** 대열 하나를 푼다: 졸개는 다시 제각각 움직이고 강화가 사라진다 */
  private releaseCommand(id: number): void {
    for (const e of this.enemies.values()) {
      if (e.squad !== id || !e.cmd) continue;
      e.squad = 0;
      e.cmd = false;
      e.flag = false;
      e.dmgMult /= e.cmdAtk ?? 1;
      e.cmdAtk = undefined;
      e.cmdRed = undefined;
      e.cmdKind = undefined;
      e.ringAng = undefined;
      e.ringOut = undefined;
    }
    this.squads.delete(id);
  }

  /** 명령이 끝났다: 남은 대열을 모두 푼다 */
  endCommand(): void {
    for (const [id, q] of [...this.squads]) if (q.cmd) this.releaseCommand(id);
  }

  private onSquadMemberDown(id: number): void {
    const sq = this.squads.get(id);
    if (!sq) return;
    sq.left--;
    if (sq.left > 0) return;
    this.squads.delete(id);
    if (sq.cmd) return; // 진군령 대열은 보상이 없다
    // 소대를 전멸시키면 모두에게 보상
    for (const sl of this.slots.values()) {
      const bonus = Math.round(SQUAD_CLEAR_GOLD * sq.size * sl.mods.bounty);
      sl.state.gold += bonus;
      sl.stats.gold += bonus;
    }
  }


  // --- 토너먼트 --------------------------------------------------------------------
  /** 지금 경기의 두 선수 번호(경기 중이 아니면 [0, 0]) */
  private tourPair(): [number, number] {
    const t = this.tour;
    const mt = t?.rounds[t.r]?.matches[t.m];
    return t && mt && t.step !== "end" ? [mt.a, mt.b] : [0, 0];
  }

  private opponentOf(owner: number): number {
    const [a, b] = this.tourPair();
    return owner === a ? b : owner === b ? a : 0;
  }

  /** 토너먼트 중 이 플레이어가 지금 경기의 선수인가 */
  private isFighter(id: number): boolean {
    const [a, b] = this.tourPair();
    return id !== 0 && (id === a || id === b);
  }

  /** 지금 판의 방식(TOUR_DUEL·TOUR_MERCS·TOUR_ALL). 토너먼트가 아니면 null */
  private tourMode(): number | null {
    const t = this.tour;
    if (!t || this.phase !== "tournament") return null;
    const games = tourGames(this.stage);
    return games[Math.min(t.g, games.length - 1)] ?? TOUR_ALL;
  }

  /** 상대 선수의 주인공과 용병들(공격 대상) */
  private duelFoes(owner: number, all: Friendly[] = this.collectFriendlies()): Friendly[] {
    const opp = this.opponentOf(owner);
    return opp === 0 ? [] : all.filter((f) => f.ownerId === opp);
  }

  private tourName(id: number): string {
    return this.slots.get(id)?.state.name ?? "";
  }

  /** 보스를 잡은 직후: 남은 적과 상자를 뺀 모든 것을 정리하고 대진표를 짠 뒤 첫 경기를 연다 */
  private beginTournament(): void {
    const ids = [...this.slots.values()].filter((s) => !s.away).map((s) => s.state.id);
    if (ids.length < 2) {
      if (this.stage >= STAGE_COUNT) this.status = "victory";
      return;
    }
    this.enemies.clear();
    this.bullets = [];
    this.camps.clear();
    this.tents.clear();
    for (const sl of this.slots.values()) {
      sl.restTent = 0;
      sl.state.rest = false;
    }
    this.squads.clear();
    this.army = null;
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(this.rng() * (i + 1));
      [ids[i], ids[j]] = [ids[j]!, ids[i]!];
    }
    let size = 2;
    while (size < ids.length) size *= 2;
    const list = [...ids, ...new Array<number>(size - ids.length).fill(0)];
    const rounds: Tournament["rounds"] = [];
    const count = Math.log2(size);
    for (let r = 0; r < count; r++) {
      const matches: TourMatch[] = [];
      for (let k = 0; k < size / 2 ** (r + 1); k++) matches.push({ a: 0, b: 0, an: "", bn: "", w: 0 });
      rounds.push({ title: tournamentRoundName(count - r), matches });
    }
    rounds[0]!.matches.forEach((mt, k) => {
      mt.a = list[k]!;
      mt.b = list[size - 1 - k]!;
      mt.an = this.tourName(mt.a);
      mt.bn = this.tourName(mt.b);
    });
    this.phase = "tournament";
    this.tour = { rounds, r: 0, m: 0, g: 0, pts: [0, 0], step: "intro", t: TUNE.TOURNAMENT_INTRO_SEC, winner: "", champion: "", sa: 0, sb: 0, se: 0, side: null };
    this.tourAdvance();
  }

  /** 다음 경기를 찾는다: 이미 끝났거나 부전승인 경기는 넘기고, 라운드가 끝나면 승자들로 다음 라운드를 채운다 */
  private tourAdvance(): void {
    const t = this.tour!;
    for (;;) {
      const round = t.rounds[t.r]!;
      if (t.m >= round.matches.length) {
        if (t.r >= t.rounds.length - 1) return this.tourFinalDone();
        const winners = round.matches.map((mt) => (mt.w === 1 ? mt.a : mt.w === 2 ? mt.b : 0));
        t.rounds[t.r + 1]!.matches.forEach((mt, i) => {
          mt.a = winners[2 * i]!;
          mt.b = winners[2 * i + 1]!;
          mt.an = this.tourName(mt.a);
          mt.bn = this.tourName(mt.b);
        });
        t.r++;
        t.m = 0;
        continue;
      }
      const mt = round.matches[t.m]!;
      const aHere = mt.a !== 0 && this.slots.has(mt.a);
      const bHere = mt.b !== 0 && this.slots.has(mt.b);
      if (mt.w !== 0 || !aHere || !bHere) {
        if (mt.w === 0) mt.w = bHere && !aHere ? 2 : 1; // 부전승(또는 나가 버린 쪽의 기권패)
        t.m++;
        continue;
      }
      this.tourSetup(mt);
      return;
    }
  }

  /** 경기 준비: 두 선수는 경기장 양끝에 서고 체력이 가득 찬다. 나머지는 경기장 가장자리에서 관전한다. */
  private tourSetup(mt: TourMatch): void {
    const t = this.tour!;
    t.step = "intro";
    t.t = TUNE.TOURNAMENT_INTRO_SEC;
    t.winner = "";
    this.duelPoison.clear(); // 이전 전투에서 걸린 독이 경기에 이어지지 않게 한다
    let spectator = 0;
    const spectators = [...this.slots.values()].filter((s) => s.state.id !== mt.a && s.state.id !== mt.b);
    for (const s of this.slots.values()) {
      const p = s.state;
      let x: number;
      let y: number;
      if (p.id === mt.a || p.id === mt.b) {
        const west = p.id === mt.a;
        x = west ? -TOURNAMENT_START_DIST : TOURNAMENT_START_DIST;
        y = 0;
        s.facing = west ? 0 : Math.PI;
        p.aim = s.facing;
      } else {
        const ang = (spectator++ / Math.max(1, spectators.length)) * Math.PI + Math.PI * 1.1; // 경기장 아래쪽 가장자리를 따라
        x = Math.cos(ang) * (TOURNAMENT_ARENA_RADIUS + 40);
        y = Math.sin(ang) * (TOURNAMENT_ARENA_RADIUS + 40) * -1;
      }
      p.x = x;
      p.y = y;
      this.tourRestore(s);
    }
  }

  /** 주인공과 용병을 온전한 상태로 되돌리고 주인공 곁(진형 자리)에 세운다 */
  private tourRestore(s: Slot): void {
    const p = s.state;
    p.down = false;
    p.hp = p.maxHp;
    p.shield = p.shieldMax = TUNE.HERO_SHIELD_MAX + s.mods.heroShield;
    s.shieldIdle = 99;
    p.revive = 0;
    p.invuln = 0;
    s.ghost = undefined;
    s.blindT = 0;
    p.swing = 0;
    p.wind = 0;
    p.chargeLeft = 0;
    p.shaken = 0;
    s.windT = 0;
    s.chargeT = 0;
    s.fireCd = 0;
    const slotsOf = this.formationSlots(p.id);
    for (const m of this.mercs.values()) {
      if (m.owner !== p.id) continue;
      const st = this.mercStats(m);
      m.hp = st.hp;
      m.shield = st.shield;
      m.regenT = 0;
      m.respawn = 0;
      m.atkT = 0;
      m.cd = 0;
      m.momentum = 0;
      m.evadeT = 0;
      m.chargeSnap = 0;
      const home = slotsOf.get(m.id);
      m.x = home?.[0] ?? p.x;
      m.y = home?.[1] ?? p.y;
      m.face = s.facing;
    }
  }

  /** 선수의 남은 전력 0..1: 일기토는 주인공 체력, 용병전은 용병 체력 합, 단체전은 둘의 합(체력 합 / 최대치 합) */
  private tourPower(id: number, mode: number | null = this.tourMode()): number {
    const s = this.slots.get(id);
    if (!s) return 0;
    let hp = 0;
    let max = 0;
    if (mode !== TOUR_MERCS) {
      hp += s.state.down ? 0 : s.state.hp;
      max += s.state.maxHp;
    }
    if (mode !== TOUR_DUEL) {
      for (const m of this.mercs.values()) {
        if (m.owner !== id) continue;
        hp += m.respawn > 0 ? 0 : Math.max(0, m.hp);
        max += this.mercStats(m).hp;
      }
    }
    return max > 0 ? hp / max : 0;
  }

  /** 살아서 싸울 수 있는 용병 수(용병전의 승패 판정) */
  private tourMercsAlive(id: number): number {
    let n = 0;
    for (const m of this.mercs.values()) if (m.owner === id && m.respawn <= 0 && m.hp > 0) n++;
    return n;
  }

  private stepTournament(dt: number): void {
    const t = this.tour;
    if (!t) {
      this.phase = "break";
      this.phaseT = TUNE.STAGE_BREAK_SEC;
      return;
    }
    t.t -= dt;
    if (t.step === "intro") {
      if (t.t <= 0) {
        t.step = "fight";
        t.t = TUNE.TOURNAMENT_MATCH_SEC;
        t.sa = t.sb = t.se = 0;
        t.mvp = undefined;
        const fm = t.rounds[t.r]!.matches[t.m]!;
        for (const m of this.mercs.values()) if (m.owner === fm.a || m.owner === fm.b) { m.matchBase = m.career.score; m.streak = 0; m.streakMerit = 0; } // 이번 판의 기여도는 여기서부터 센다(연속 생존도 새로)
        t.side = [fm.a, fm.b].map((id): TourSideTally => {
          const mercs = z6();
          for (const m of this.mercs.values()) if (m.owner === id && m.respawn <= 0) mercs[m.type] = (mercs[m.type] ?? 0) + 1;
          return { id, mercs, dealtByType: z6(), takenMerc: z6(), takenHero: 0, mercDeaths: z6() };
        }) as [TourSideTally, TourSideTally];
      }
      return;
    }
    if (t.step === "fight") {
      const mt = t.rounds[t.r]!.matches[t.m]!;
      const mode = this.tourMode();
      const gone = (id: number) => !this.slots.get(id) || this.slots.get(id)!.away;
      // 일기토·단체전은 주인공이 쓰러지면 지고, 용병전은 용병이 모두 쓰러지면 진다(나가 버린 선수는 어느 방식이든 진다)
      const aOut = gone(mt.a) || (mode === TOUR_MERCS ? this.tourMercsAlive(mt.a) === 0 : this.slots.get(mt.a)!.state.down);
      const bOut = gone(mt.b) || (mode === TOUR_MERCS ? this.tourMercsAlive(mt.b) === 0 : this.slots.get(mt.b)!.state.down);
      if (aOut || bOut) {
        // 주인공이 쓰러진 쪽이 진다(동시에 쓰러지면 남은 용병이 많은 쪽)
        const aw = aOut && bOut ? this.tourPower(mt.a, mode) >= this.tourPower(mt.b, mode) : !aOut;
        return this.tourMatchDone(aw ? 1 : 2, aOut && bOut ? "both" : "down");
      }
      t.sa += this.tourPower(mt.a, mode) * dt;
      t.sb += this.tourPower(mt.b, mode) * dt;
      t.se += dt;
      if (t.t <= 0) {
        // 시간 초과: 경기 내내 평균 남은 전력이 높은 쪽(막판 부활·타이밍으로 뒤집히지 않는다)
        const pa = Math.round(t.sa * 1e6);
        const pb = Math.round(t.sb * 1e6);
        this.tourMatchDone(pa === pb ? (this.rng() < 0.5 ? 1 : 2) : pa > pb ? 1 : 2, "time");
      }
      return;
    }
    if (t.step === "outro") {
      if (t.t <= 0) {
        const mt = t.rounds[t.r]!.matches[t.m]!;
        if (mt.w === 0) {
          t.g++; // 세 판 경기: 아직 승부가 안 났으니 다음 판으로(같은 두 선수가 방식만 바꿔 다시 선다)
          this.tourSetup(mt);
        } else {
          t.m++;
          t.g = 0;
          t.pts = [0, 0];
          this.tourAdvance();
        }
      }
      return;
    }
    if (t.t <= 0) this.tourEnd();
  }

  /** 경기 통계: 이긴 쪽과 판정 이유, 두 선수의 구성·피해·전력을 기록한다(밸런스 통계) */
  private tourLogMatch(winner: 1 | 2, reason: "down" | "time" | "both"): void {
    const t = this.tour!;
    const mt = t.rounds[t.r]!.matches[t.m]!;
    if (!t.side) return;
    const rec: TourSideRec[] = t.side.map((sd, i) => {
      const s = this.slots.get(sd.id);
      const r1 = (v: number) => Math.round(v);
      return {
        diff: s?.difficulty ?? 0,
        level: s?.state.level ?? 0,
        weapon: s ? WEAPONS[s.state.weapon]!.type : 0,
        mercs: [...sd.mercs],
        dealtByType: sd.dealtByType.map(r1),
        takenMerc: sd.takenMerc.map(r1),
        takenHero: r1(sd.takenHero),
        mercDeaths: [...sd.mercDeaths],
        avg: t.se > 0 ? r1(((i === 0 ? t.sa : t.sb) / t.se) * 100) : r1(this.tourPower(sd.id) * 100),
        end: r1(this.tourPower(sd.id) * 100),
        down: !s || s.state.down,
      };
    });
    this.tourLog.push({ stage: this.stage, round: tourGames(this.stage).length > 1 ? `${t.rounds[t.r]!.title}·${TOUR_MODE_NAMES[this.tourMode() ?? TOUR_ALL]}` : t.rounds[t.r]!.title, dur: Math.round(TUNE.TOURNAMENT_MATCH_SEC - Math.max(0, t.t)), reason, winner: winner === 1 ? 0 : 1, sides: rec as [TourSideRec, TourSideRec] });
    void mt;
  }

  /** 이번 판에서 가장 많이 기여한 용병(두 선수의 용병 중). 근거 수치를 함께 남기고, 경험치 보너스를 준다 */
  private tourPickMvp(a: number, b: number): TourMvp | undefined {
    let best: Merc | null = null;
    let bestScore = 0;
    for (const m of this.mercs.values()) {
      if (m.owner !== a && m.owner !== b) continue;
      const sc = m.career.score - (m.matchBase ?? 0);
      if (sc > bestScore) {
        best = m;
        bestScore = sc;
      }
    }
    if (!best) return undefined;
    if (TUNE.LV_MODE || best.tier < MAX_TIER) best.xp = Math.min(this.xpCap(best), best.xp + TUNE.MXP_MVP);
    const c = best.career;
    return { owner: best.owner, num: best.num, nameId: best.nameId, type: best.type, tier: best.tier, score: Math.round(bestScore), dealt: Math.round(c.dealt), blocked: Math.round(c.blocked), kills: c.kills, assists: c.assists, special: Math.round(c.counter + c.stagger * TUNE.MXP_STAGGER) };
  }

  /** 한 판이 끝났다. 한 판짜리 경기는 곧 경기가 끝나고, 세 판 경기는 점수(3:3:4)를 더해 마지막 판에서 점수가 높은 쪽이 이긴다. */
  private tourMatchDone(winner: 1 | 2, reason: "down" | "time" | "both" = "time"): void {
    this.tourLogMatch(winner, reason);
    const t = this.tour!;
    const mt = t.rounds[t.r]!.matches[t.m]!;
    const games = tourGames(this.stage);
    const mode = this.tourMode() ?? TOUR_ALL;
    const gameWinner = winner === 1 ? mt.a : mt.b;
    t.winner = this.tourName(gameWinner);
    t.mvp = this.tourPickMvp(mt.a, mt.b);
    t.step = "outro";
    t.t = TOURNAMENT_OUTRO_SEC;
    this.bullets = [];
    if (games.length > 1) {
      t.pts[winner === 1 ? 0 : 1] += TOUR_POINTS[mode] ?? 0;
      if (t.g < games.length - 1) return; // 다음 판이 남았다(mt.w는 아직 0)
      // 마지막 판: 점수가 높은 쪽이 경기를 이긴다(3+3+4=10이라 동점이 없다)
      winner = t.pts[0] > t.pts[1] ? 1 : 2;
      t.winner = this.tourName(winner === 1 ? mt.a : mt.b);
    }
    mt.w = winner;
    const id = winner === 1 ? mt.a : mt.b;
    const s = this.slots.get(id);
    if (s) {
      s.stats.wins++;
      const gold = TUNE.TOURNAMENT_WIN_GOLD * this.stage;
      s.state.gold += gold;
      s.stats.gold += gold;
    }
  }

  /** 결승이 끝났다: 우승·준우승 보상을 주고 우승자를 발표한다 */
  private tourFinalDone(): void {
    const t = this.tour!;
    const mt = t.rounds[t.rounds.length - 1]!.matches[0]!;
    const champ = mt.w === 2 ? mt.b : mt.a;
    const second = mt.w === 2 ? mt.a : mt.b;
    t.champion = this.tourName(champ);
    t.step = "end";
    t.t = TOURNAMENT_END_SEC;
    t.r = t.rounds.length - 1;
    t.m = 0;
    const cs = this.slots.get(champ);
    if (cs) {
      cs.stats.champion++;
      const gold = TUNE.TOURNAMENT_CHAMPION_GOLD * this.stage;
      cs.state.gold += gold;
      cs.stats.gold += gold;
      this.giveXp(champ, TUNE.TOURNAMENT_CHAMPION_XP * this.stage);
    }
    const ss = this.slots.get(second);
    if (ss) {
      const gold = TUNE.TOURNAMENT_RUNNERUP_GOLD * this.stage;
      ss.state.gold += gold;
      ss.stats.gold += gold;
    }
  }

  /** 토너먼트를 마치고 모두를 회복시킨 뒤 쉬는 시간으로 돌아간다. 마지막 스테이지라면 이것으로 승리한다. */
  /** (x,y)에서 가장 가까운, 단단한 지형·고지대·비탈이 아닌 자리. 지형이 없거나 이미 괜찮으면 그대로. */
  private freeSpot(x: number, y: number, r: number): [number, number] {
    const t = this.terrain;
    if (!t) return [x, y];
    const ok = (px: number, py: number) => !t.blocked(px, py, r + 20);
    if (ok(x, y)) return [x, y];
    for (let d = 40; d <= 2000; d += 40) {
      const n = Math.max(8, Math.round((d * Math.PI * 2) / 60));
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        const px = clampToWorld(x + Math.cos(a) * d, 40);
        const py = clampToWorld(y + Math.sin(a) * d, 40);
        if (ok(px, py)) return [px, py];
      }
    }
    return [x, y];
  }

  private tourEnd(): void {
    this.terrain?.setDuel(false); // 경기장에 걸쳐 사라졌던 지형이 다시 나타난다: 그 위나 안에 서 있던 사람은 옮긴다
    for (const s of this.slots.values()) {
      [s.state.x, s.state.y] = this.freeSpot(s.state.x, s.state.y, PLAYER_RADIUS);
      this.tourRestore(s);
      s.state.invuln = 2;
      // 토너먼트 중에 내린 지시(이동·공격·지점 방어)는 끝나면 모두 풀린다
      s.orders = UNIT_TYPES.map(() => null);
      s.queue = UNIT_TYPES.map(() => []);
      this.clearMercCmds(s.state.id, (1 << UNIT_TYPES.length) - 1);
      for (const t of UNIT_TYPES) {
        if (s.stances[t] === STANCE_HOLD) s.stances[t] = STANCE_DEFEND;
        s.holdSets[t] = false;
      }
      s.state.chargeLeft = 0;
      this.syncStance(s);
    }
    this.tour = null;
    this.bullets = [];
    this.phase = "break";
    this.phaseT = TUNE.STAGE_BREAK_SEC;
    if (this.stage >= STAGE_COUNT) this.status = "victory";
  }

  tourInfo(): TourInfo | null {
    const t = this.tour;
    if (!t) return null;
    const mt = t.rounds[t.r]?.matches[t.m];
    const a = mt?.a ?? 0;
    const b = mt?.b ?? 0;
    return {
      title: t.rounds[t.r]?.title ?? "",
      step: t.step,
      t: Math.ceil(Math.max(0, t.t)),
      a,
      b,
      an: mt?.an ?? "",
      bn: mt?.bn ?? "",
      ha: Math.round(this.tourPower(a) * 100),
      hb: Math.round(this.tourPower(b) * 100),
      sa: t.se > 0 ? Math.round((t.sa / t.se) * 100) : Math.round(this.tourPower(a) * 100),
      sb: t.se > 0 ? Math.round((t.sb / t.se) * 100) : Math.round(this.tourPower(b) * 100),
      winner: t.winner,
      ...(t.mvp ? { mvp: t.mvp } : {}),
      champion: t.champion,
      rounds: t.rounds.map((r) => ({ title: r.title, matches: r.matches.map((m): TourMatchInfo => ({ a: m.an, b: m.bn, w: m.w })) })),
      now: [t.r, t.m],
      mode: this.tourMode() ?? TOUR_ALL,
      game: t.g,
      games: tourGames(this.stage).length,
      pts: tourGames(this.stage).length > 1 ? [t.pts[0], t.pts[1]] : [0, 0],
    };
  }


  /** 장군이 쓰러지면 스테이지 클리어: 남은 병사는 흩어져 일반 적이 되고, 보상과 쓰러진 동료의 부활이 주어진다 */
  private onBossDown(at: { x: number; y: number }): void {
    this.boss.reset();
    for (const e of this.enemies.values()) {
      e.army = false;
      e.boss = false;
    }
    for (const q of [...this.enemies.values()]) if (q.skel) this.enemies.delete(q.id); // 네크로맨서가 쓰러지면 스켈레톤도 사라진다
    this.army = null;
    this.clears.push([this.stage, this.time]);
    this.dropChests(at.x, at.y);
    for (const s of this.slots.values()) {
      const bonus = Math.round(TUNE.STAGE_CLEAR_GOLD * this.stage * s.mods.bounty);
      s.state.gold += bonus;
      s.stats.gold += bonus;
      this.giveXp(s.state.id, TUNE.STAGE_CLEAR_XP + 15 * this.stage);
      if (s.state.down) this.standUp(s);
    }
    this.phase = "break";
    this.phaseT = TUNE.STAGE_BREAK_SEC;
    if (this.rush) {
      this.phaseT = 4; // 보스 연습: 잠깐 상자만 줍고 곧바로 다음 보스
      return;
    }
    // 3·6·9·10 스테이지: 보스를 잡으면 남은 적을 모두 없애고 플레이어끼리 토너먼트를 연다(2명 이상일 때). 끝난 뒤에 승리 판정이 난다.
    if (this.openTournamentIfDue()) return;
    if (this.stage >= STAGE_COUNT) this.status = "victory";
  }

  /** 토너먼트 스테이지(2명 이상)이면 곧 대결이 열리도록 예고를 시작한다 */
  private openTournamentIfDue(): boolean {
    if (!isTournamentStage(this.stage) || this.slots.size < 2) return false;
    this.tourCountdown = Math.max(0.05, TUNE.TOURNAMENT_NOTICE_SEC);
    this.phaseT = Math.max(this.phaseT, TUNE.TOURNAMENT_NOTICE_SEC + 1); // 예고 중에 다음 스테이지로 넘어가지 않게
    return true;
  }

  /** 보스를 못 잡고 제한 시간이 지났다: 보스군은 사라지고 보상 없이 다음 스테이지로 넘어간다 */
  private skipBoss(): void {
    this.skips.push(this.stage);
    this.boss.reset();
    for (const e of [...this.enemies.values()]) if (e.army || e.skel) this.enemies.delete(e.id);
    this.army = null;
    for (const s of this.slots.values()) if (s.state.down) this.standUp(s);
    this.phase = "break";
    this.phaseT = TUNE.STAGE_BREAK_SEC;
    if (!this.rush) this.openTournamentIfDue(); // 보스를 못 잡고 넘어가도 토너먼트 스테이지면 대결은 연다
  }

  /** 보스를 쓰러뜨린 자리 둘레에 접속한 인원 수만큼 상자를 떨어뜨린다. 상자마다 주인이 있다. */
  private dropChests(x: number, y: number): void {
    const owners = [...this.slots.values()].filter((s) => !s.away).map((s) => s.state.id);
    owners.forEach((owner, i) => {
      const ang = (i / owners.length) * Math.PI * 2 + 0.4;
      const id = this.nextEntityId++;
      const [cx, cy] = this.terrain?.pushOut(clampToWorld(x + Math.cos(ang) * 70, 20), clampToWorld(y + Math.sin(ang) * 70, 20), 24) ?? [clampToWorld(x + Math.cos(ang) * 70, 20), clampToWorld(y + Math.sin(ang) * 70, 20)]; // 바위 안에 묻히지 않게
      this.chests.set(id, {
        id,
        x: cx,
        y: cy,
        owner,
        left: TUNE.CHEST_LIFETIME_SEC,
      });
    });
  }

  /** 주인이 다가가면 상자가 열리고, 레벨업과 별개로 카드 한 장을 고른다(상자 카드는 높은 등급이 잘 나온다) */
  private stepChests(dt: number): void {
    for (const c of [...this.chests.values()]) {
      const s = this.slots.get(c.owner);
      if (!s) {
        this.chests.delete(c.id);
        continue;
      }
      if (this.phase !== "tournament") c.left -= dt;
      if (c.left <= 0) {
        this.chests.delete(c.id);
        continue;
      }
      const p = s.state;
      if (p.down || s.away || Math.hypot(p.x - c.x, p.y - c.y) > CHEST_OPEN_RADIUS) continue;
      this.chests.delete(c.id);
      p.pending++;
      p.box++;
      if (p.offer.length === 0) p.offer = this.rollOffer(s); // 이미 레벨업 선택지가 떠 있으면 그대로 두고, 그 선택이 끝난 뒤 이어서 상자 카드가 나온다
      this.pushEvent(EVT_REVIVE, c.x, c.y, 0);
    }
  }

  /** 주문을 외우는 중인 운석(낙하 예고 표시용) */
  snapshotMeteors(): MeteorWire[] {
    const out: MeteorWire[] = [];
    for (const [key, c] of this.casts) {
      const remaining = key < 0 ? this.slots.get(-key)?.windT ?? 0 : this.mercs.get(key)?.atkT ?? this.enemies.get(key)?.atkT ?? 0;
      if (remaining <= 0) continue;
      const owner = key < 0 ? -key : this.mercs.get(key)?.owner ?? 0; // 0이면 적의 운석
      out.push([key, round(c.x), round(c.y), Math.round(100 * Math.max(0, Math.min(1, 1 - remaining / c.total))), Math.round(c.radius), owner, Math.round(c.total * 10)]);
    }
    return out;
  }

  snapshotChests(): ChestWire[] {
    return [...this.chests.values()].map((c) => [c.id, round(c.x), round(c.y), c.owner, Math.ceil(c.left)]);
  }

  addMerc(owner: number, type: number, x: number, y: number, paid = 0, tier = 0, nameId?: number): number {
    const id = this.nextEntityId++;
    const used = new Set<number>();
    const usedNames = new Set<number>();
    for (const o of this.mercs.values()) if (o.owner === owner) {
      used.add(o.num);
      usedNames.add(o.nameId);
    }
    let num = 1;
    while (used.has(num)) num++;
    const merc: Merc = { num, id, type, owner, x, y, hp: MERC_STATS[type]!.hp, atkT: 0, atkAng: 0, face: 0, cd: 0, respawn: 0, paid, evadeT: 0, flankT: 0, tier, nameId: nameId === undefined ? this.pickName(owner) : sameEpithetName(nameId, usedNames), xp: 0, shield: 0, regenT: 0, momentum: 0, chargeSnap: 0, career: newCareer() };
    if (TUNE.LV_MODE && tier > 0) merc.xp = levelXpAt(promoLevel(tier - 1)); // 높은 단계를 바로 산 용병은 그 승급 레벨에서 시작한다
    this.mercs.set(id, merc);
    merc.hp = this.mercStats(merc).hp; // 이미 받은 강화가 반영된 체력으로 시작한다
    merc.shield = this.mercStats(merc).shield;
    return id;
  }

  snapshotTents(): TentWire[] | undefined {
    if (this.tents.size === 0) return undefined;
    return [...this.tents.values()].map((t) => {
      let n = 0;
      for (const s of this.slots.values()) if (s.restTent === t.id) n++;
      return [t.id, round(t.x), round(t.y), Math.ceil(t.left), t.variant, n];
    });
  }

  private enterTent(s: Slot, id: number): boolean {
    const t = this.tents.get(id);
    if (!t || s.restTent > 0) return false;
    s.restTent = id;
    s.state.rest = true;
    s.state.x = t.x;
    s.state.y = t.y;
    s.input.dx = 0;
    s.input.dy = 0;
    s.input.fire = false;
    s.windT = 0;
    s.state.wind = 0;
    this.casts.delete(-s.state.id);
    for (const m of this.mercs.values()) {
      if (m.owner !== s.state.id) continue;
      m.x = t.x;
      m.y = t.y;
      m.atkT = 0;
    }
    this.pushEvent(EVT_TENT, t.x, t.y, 0, 0, s.state.id);
    return true;
  }

  private exitTent(s: Slot): boolean {
    const t = this.tents.get(s.restTent);
    s.restTent = 0;
    s.state.rest = false;
    const x = t?.x ?? s.state.x;
    const y = (t?.y ?? s.state.y) + 70; // 텐트 앞으로 나온다
    s.state.x = clampToWorld(x, PLAYER_RADIUS);
    s.state.y = clampToWorld(y, PLAYER_RADIUS);
    let i = 0;
    const mine = [...this.mercs.values()].filter((m) => m.owner === s.state.id);
    for (const m of mine) {
      const a = (i++ / Math.max(1, mine.length)) * Math.PI * 2;
      m.x = clampToWorld(s.state.x + Math.cos(a) * 60, 14);
      m.y = clampToWorld(s.state.y + Math.sin(a) * 60, 14);
    }
    this.pushEvent(EVT_TENT, s.state.x, s.state.y, 0, 1, s.state.id);
    return true;
  }

  /** 휴식 텐트: 성장 단계에서만 가끔 생겼다가 사라진다. 사라지거나 보스전이 시작되면 안에 있던 사람은 밖으로 나온다. */
  private stepTents(dt: number): void {
    const ejectAll = (id?: number) => {
      for (const s of this.slots.values()) if (s.restTent > 0 && (id === undefined || s.restTent === id)) this.exitTent(s);
    };
    if (this.phase !== "grow") {
      if (this.tents.size > 0 || [...this.slots.values()].some((s) => s.restTent > 0)) {
        ejectAll();
        this.tents.clear();
      }
      return;
    }
    for (const t of [...this.tents.values()]) {
      t.left -= dt;
      if (t.left <= 0) {
        ejectAll(t.id);
        this.tents.delete(t.id);
      }
    }
    if (!this.autoSpawn) return;
    this.tentTimer -= dt;
    const alive = this.alivePlayers();
    if (this.tentTimer > 0 || alive.length === 0 || this.siege?.hall) return;
    this.tentTimer = TENT.intervalSec;
    if (this.tents.size >= Math.min(TENT.max, Math.ceil(alive.length / 2))) return;
    for (let attempt = 0; attempt < 6; attempt++) {
      const around = alive[Math.floor(this.rng() * alive.length)]!.state;
      const angle = this.rng() * Math.PI * 2;
      const dist = 300 + this.rng() * 240;
      const x = clampToWorld(around.x + Math.cos(angle) * dist, 150);
      const y = clampToWorld(around.y + Math.sin(angle) * dist, 150);
      if ([...this.tents.values()].some((c) => Math.hypot(c.x - x, c.y - y) < 500)) continue;
      if ([...this.camps.values()].some((c) => Math.hypot(c.x - x, c.y - y) < 260)) continue; // 캠프와 겹치지 않게
      if (this.terrain?.blocked(x, y, 90) || (this.siege && inCastleZone(x, y, 100))) continue;
      this.spawnTentAt(x, y);
      return;
    }
  }

  spawnTentAt(x: number, y: number, variant = Math.floor(this.rng() * 2)): number {
    const id = this.nextEntityId++;
    this.tents.set(id, { id, x, y, left: TENT.lifeSec, variant });
    return id;
  }

  spawnCampAt(x: number, y: number, offers: number[]): number {
    const id = this.nextEntityId++;
    // 이름(성격)은 캠프 번호에서 정한다(난수를 쓰지 않아 다른 규칙의 난수 흐름을 건드리지 않는다)
    const names = offers.map((_, i) => Math.imul(id * 31 + i * 17 + 7, 2654435761) >>> 0).map((h) => h % MERC_NAME_COUNT);
    this.camps.set(id, { id, x, y, left: TUNE.CAMP_LIFETIME_SEC, offers, names });
    return id;
  }

  /** 같은 주인의 용병끼리 이름이 겹치지 않게 무작위로 짓는다 */
  private pickName(owner: number): number {
    const used = new Set<number>();
    for (const m of this.mercs.values()) if (m.owner === owner) used.add(m.nameId);
    let id = 0;
    for (let i = 0; i < 20; i++) {
      id = Math.floor(this.rng() * MERC_NAME_COUNT);
      if (!used.has(id)) break;
    }
    return id;
  }

  /** 용병이 공헌했다(체력 단위). 기여도가 쌓이고, 그만큼 경험치도 오른다. */
  private meritMerc(m: Merc, merit: number): void {
    if (merit <= 0) return;
    m.combatT = TUNE.MXP_COMBAT_SEC;
    m.career.score += merit;
    this.xpMerc(m, merit * TUNE.MXP_RATE); // 이번 공헌은 지금까지 쌓은 연속 생존 배율로 받고
    m.streakMerit = (m.streakMerit ?? 0) + merit; // 그 뒤에 쌓인다
  }

  /** 연속 생존 배율: 쓰러지지 않고 쌓은 기여도에 비례해 1에서 1+MXP_STREAK_MAX까지(기여를 많이 하는 용병이 더 빨리 오른다) */
  private streakMult(m: Merc): number {
    return 1 + TUNE.MXP_STREAK_MAX * Math.min(1, (m.streakMerit ?? 0) / TUNE.MXP_STREAK_MERIT);
  }

  /** 경험치를 쌓을 수 있는 한계(레벨 모드: 최고 레벨까지, 아니면 다음 단계 필요량의 일정 배수) */
  private xpCap(m: Merc): number {
    return TUNE.LV_MODE ? levelXpCap() : mercXpNeed(m.tier) * MERC_XP_OVERFLOW;
  }
  /** 레벨 모드의 레벨(아니면 0) */
  lvOf(m: Merc): number {
    return TUNE.LV_MODE ? mercLevel(m.xp) : 0;
  }
  private lvHp(m: Merc): number {
    return TUNE.LV_MODE ? levelHp(mercLevel(m.xp)) : 1;
  }
  private lvDmg(m: Merc): number {
    return TUNE.LV_MODE ? levelDmg(mercLevel(m.xp)) : 1;
  }

  /** 용병이 경험치를 얻는다(카드·단계 보너스·토너먼트 비율 반영). 기여도에는 들어가지 않는다 */
  private xpMerc(m: Merc, raw: number): void {
    if (raw <= 0 || (!TUNE.LV_MODE && m.tier >= MAX_TIER)) return;
    const mods = this.slots.get(m.owner)?.mods;
    const gain = raw * (mods ? this.pstat(m, mods, "xp") : 1) * (MERC_XP_TYPE_MULT[m.type] ?? 1) * (TUNE.LV_MODE && m.type === BLUNT && m.tier === 0 ? TUNE.MXP_BLUNT_T0 : 1) * (TUNE.LV_MODE ? 1 : 1 + TUNE.MXP_TIER_BONUS * m.tier) * this.streakMult(m) * (this.phase === "tournament" ? TUNE.MXP_TOURNAMENT : 1);
    m.xp = Math.min(this.xpCap(m), m.xp + gain);
  }

  /** 처치 보너스의 크기: 그 적(또는 쓰러뜨린 상대 용병) 체력의 일부 */
  private killMerit(maxHp: number, boss = false): number {
    return Math.min(maxHp, TUNE.MXP_KILL_CAP) * TUNE.MXP_KILL_FRAC * (boss ? 2 : 1);
  }

  getMerc(id: number): Readonly<Merc> | undefined {
    return this.mercs.get(id);
  }

  getEnemy(id: number): Readonly<Enemy> | undefined {
    return this.enemies.get(id);
  }

  getPlayer(id: number): PlayerState | undefined {
    return this.slots.get(id)?.state;
  }

  /** 용병 진형 자리(테스트용). 주인공 기준으로 플레이어가 고른 진형(병종별 구역·간격)대로 배치되고, 병종마다 자기 진형 모드(기본·돌격·지점 방어)에 따라 기준점이 다르다. */
  formationSlots(owner: number): Map<number, [number, number]> {
    const s = this.slots.get(owner);
    const out = new Map<number, [number, number]>();
    if (!s) return out;
    const alive = [...this.mercs.values()].filter((m) => m.owner === owner && m.respawn <= 0);
    const typeOf = new Map(alive.map((m) => [m.id, m.type]));
    const rel = layoutFormation(alive, s.zones, s.spacing);
    // 보호 진형을 고른 병종(검방병·창병·궁병·마법사)은 도형 배치로 덮어쓴다(기병·둔기병은 자유롭게 싸우므로 기본 자리 그대로)
    const prot = alive.filter((m) => s.stances[m.type] === STANCE_PROTECT && m.type !== CAVALRY && m.type !== BLUNT);
    if (prot.length > 0) for (const [id, pos] of layoutProtective(prot)) rel.set(id, pos);
    for (const [id, [fwd, lat]] of rel) {
      const t = typeOf.get(id) ?? 0;
      const stance = s.stances[t] ?? STANCE_DEFEND;
      // 지점 방어: 진형을 주인공이 아니라 지정한 지점에 편다(토너먼트에서는 쓰지 않는다)
      const hold = stance === STANCE_HOLD && this.phase !== "tournament";
      const face = hold ? s.holdFacings[t]! : s.facing;
      const ox = hold ? s.holdPts[t]![0] : s.state.x;
      const oy = hold ? s.holdPts[t]![1] : s.state.y;
      const fx = Math.cos(face);
      const fy = Math.sin(face);
      const adv = stance === STANCE_ASSAULT ? TUNE.ASSAULT_ADVANCE : 0; // 돌격 진형은 대열이 앞으로 나간다
      let f2 = fwd + adv;
      let l2 = lat;
      if (stance === STANCE_SPREAD) {
        // 산개: 자리를 앞뒤·좌우로 늘리고 자리마다 조금씩 어긋나게 해 한 곳에 뭉치지 않게 한다
        const a = id * 2.399963;
        f2 = fwd * TUNE.SPREAD_FORWARD + Math.cos(a) * TUNE.SPREAD_JITTER;
        l2 = lat * TUNE.SPREAD_LATERAL + Math.sin(a) * TUNE.SPREAD_JITTER;
      }
      out.set(id, [clampToWorld(ox + fx * f2 - fy * l2, 24), clampToWorld(oy + fy * f2 + fx * l2, 24)]); // 진형 자리가 맵 밖이면 가장자리로
    }
    return out;
  }

  /** 병종 비트마스크(UNIT_TYPES 번호별 1<<t)를 정리한다. 없거나 잘못되면 전체 */
  private typeMask(types: unknown): number {
    const all = (1 << UNIT_TYPES.length) - 1;
    return typeof types === "number" && Number.isInteger(types) && (types & all) !== 0 ? types & all : all;
  }

  /** 상태 표시용 요약 값을 갱신한다: 모든 병종의 진형이 같으면 그 값 */
  private syncStance(sl: Slot): void {
    if (sl.stances.every((v) => v === sl.stances[0])) sl.state.stance = sl.stances[0]!;
    sl.state.stances = [...sl.stances];
    sl.state.holds = sl.holdPts.flatMap((p) => [Math.round(p[0]), Math.round(p[1])]);
  }

  /** 용병 진형 모드(기본 / 돌격 / 지점 방어)를 바꾼다. types로 병종을 고를 수 있다(생략하면 전체). */
  setStance(playerId: number, v: unknown, types?: unknown): boolean {
    const sl = this.slots.get(playerId);
    if (!sl || (v !== STANCE_DEFEND && v !== STANCE_ASSAULT && v !== STANCE_HOLD && v !== STANCE_PROTECT && v !== STANCE_SPREAD)) return false;
    const mask = this.typeMask(types);
    this.clearMercCmds(playerId, mask);
    if (v === STANCE_HOLD) {
      // 지점을 정한 적이 없는 병종은 주인공 앞쪽에 지점을 둔다
      const need = UNIT_TYPES.filter((t) => mask & (1 << t) && !sl.holdSets[t]).reduce<number>((m, t) => m | (1 << t), 0);
      if (need) this.setHold(playerId, sl.state.x + Math.cos(sl.facing) * 120, sl.state.y + Math.sin(sl.facing) * 120, need);
    }
    for (const t of UNIT_TYPES) if (mask & (1 << t)) sl.stances[t] = v;
    this.syncStance(sl);
    return true;
  }

  /** 지점 방어: 이 지점에 진형을 펴고 지키도록 지시한다(types로 병종을 고를 수 있다) */
  setHold(playerId: number, x: unknown, y: unknown, types?: unknown, queue?: unknown): boolean {
    const sl = this.slots.get(playerId);
    if (!sl || typeof x !== "number" || typeof y !== "number" || !Number.isFinite(x) || !Number.isFinite(y)) return false;
    const run = this.queueSplit(sl, this.typeMask(types), { kind: "hold", x, y }, queue === true);
    return run ? this.holdNow(playerId, x, y, run) : true;
  }

  private holdNow(playerId: number, x: number, y: number, mask: number): boolean {
    const sl = this.slots.get(playerId);
    if (!sl) return false;
    const hx = clampToWorld(x, 60);
    const hy = clampToWorld(y, 60);
    const d = Math.hypot(hx - sl.state.x, hy - sl.state.y);
    const face = d > 40 ? Math.atan2(hy - sl.state.y, hx - sl.state.x) : sl.facing; // 주인공에서 바깥쪽을 보고 선다
    for (const t of UNIT_TYPES) {
      if (!(mask & (1 << t))) continue;
      sl.holdPts[t] = [Math.round(hx), Math.round(hy)];
      sl.holdFacings[t] = face;
      sl.holdSets[t] = true;
      sl.stances[t] = STANCE_HOLD;
    }
    if (mask === (1 << UNIT_TYPES.length) - 1) {
      sl.state.holdX = Math.round(hx);
      sl.state.holdY = Math.round(hy);
    }
    this.syncStance(sl);
    return true;
  }

  setFormation(playerId: number, raw: unknown): boolean {
    const s = this.slots.get(playerId);
    const f = sanitizeFormation(raw);
    if (!s || !f) return false;
    s.zones = f.zones;
    s.spacing = f.spacing;
    return true;
  }

  // --- 내부 ------------------------------------------------------------

  private placeAtSpawn(p: PlayerState, id: number): void {
    // 겹치지 않게 중앙 주변에 원형으로 배치
    const angle = (id * Math.PI * 2) / MAX_PLAYERS;
    p.x = Math.cos(angle) * 80;
    p.y = Math.sin(angle) * 80;
  }

  private alivePlayers(): Slot[] {
    return [...this.slots.values()].filter((s) => !s.state.down);
  }

  /** 적이 노리고 찾아오는 사람: 쓰러지지 않았고 텐트에서 쉬는 중도 아니다(텐트 안은 아무도 없는 것처럼 본다) */
  private presentPlayers(): Slot[] {
    return [...this.slots.values()].filter((s) => !s.state.down && s.restTent === 0);
  }

  private stepPlayers(dt: number): void {
    for (const s of this.slots.values()) {
      const p = s.state;
      for (const key of Object.keys(s.hasteT)) {
        s.hasteT[key]! -= dt;
        if (s.hasteT[key]! <= 0) {
          delete s.hasteT[key];
          delete s.haste[key];
        }
      }
      if (p.down) {
        s.reloadT = 0;
        p.chargeLeft = 0;
        s.windT = 0;
        p.wind = 0;
        continue;
      }
      if (s.restTent > 0) {
        // 텐트에서 쉬는 중: 움직이지도 싸우지도 않고 체력이 찬다
        const hb = p.hp;
        p.hp = Math.min(p.maxHp, p.hp + p.maxHp * TENT.healPerSec * dt);
        this.healPop(-p.id, p.x, p.y, p.hp - hb, p.id);
        s.skillCd = Math.max(0, s.skillCd - dt);
        p.sk = Math.round(s.skillCd * 10) / 10;
        s.fireCd = Math.max(0, s.fireCd - dt);
        s.dashT = 0;
        p.aim = s.input.aim;
        s.aimSet = p.aim;
        continue;
      }
      p.invuln = Math.max(0, p.invuln - dt);
      if (this.phase !== "tournament") s.detail.heroSec[WEAPONS[p.weapon]!.type] = (s.detail.heroSec[WEAPONS[p.weapon]!.type] ?? 0) + dt; // 밸런스 통계: 무기별로 든 시간
      // 상태이상: 기절(못 움직이고 못 싸움), 속박(못 움직임), 둔화(느려짐)
      const stunned = (s.stunT ?? 0) > 0;
      const rooted = (s.rootT ?? 0) > 0;
      if (s.stunT) s.stunT = Math.max(0, s.stunT - dt);
      if (s.rootT) s.rootT = Math.max(0, s.rootT - dt);
      if (s.slowT) s.slowT = Math.max(0, s.slowT - dt);
      if (s.blindT) s.blindT = Math.max(0, s.blindT - dt);
      const slowK = (s.slowT ?? 0) > 0 ? (s.slowMult ?? 0.6) : 1;
      if (stunned && s.windT > 0) {
        s.windT = 0; // 기절하면 외우던 주문이 끊긴다
        p.wind = 0;
        this.casts.delete(-p.id);
      }
      s.skillCd = Math.max(0, s.skillCd - dt);
      p.sk = Math.round(s.skillCd * 10) / 10;
      p.skMax = s.skillMax;
      s.fireCd = Math.max(0, s.fireCd - dt);
      p.fcd = Math.round(Math.max(0, s.fireCd - s.windT) * 10) / 10;
      s.dryT = Math.max(0, s.dryT - dt);
      p.dry = s.dryT > 0;
      if (s.reloadT > 0) {
        s.reloadT -= dt;
        if (s.reloadT <= 0) {
          s.reloadT = 0;
          this.finishReload(s);
        }
      }
      p.ammo = s.ammo;
      p.ammoMax = this.quiverMax(s);
      p.rl = Math.round(s.reloadT * 10) / 10;
      p.chargeLeft = Math.max(0, p.chargeLeft - dt);
      const mounted = WEAPONS[p.weapon]!.type === CAVALRY; // 기마: 달릴수록 빨라진다
      const hpBefore = p.hp;
      p.hp = Math.min(p.maxHp, p.hp + p.maxHp * s.mods.heroRegen * dt); // 초당 최大 체력의 비율
      this.healPop(-p.id, p.x, p.y, p.hp - hpBefore, p.id);
      p.shieldMax = TUNE.HERO_SHIELD_MAX + s.mods.heroShield;
      s.shieldIdle += dt;
      if (s.shieldIdle >= s.shieldDelay) p.shield = Math.min(p.shieldMax, p.shield + p.shieldMax * TUNE.HERO_SHIELD_REGEN_PCT * (1 + s.mods.heroShieldRegen) * dt);
      const duel = this.phase === "tournament";
      const fighter = duel && this.isFighter(p.id);
      // 토너먼트: 선수는 경기 시작 전·후에는 움직일 수 없고, 경기장 밖으로 나갈 수 없다. 선수가 아니면 싸울 수 없다.
      const tmode = duel ? this.tourMode() : null;
      const frozen = fighter && (this.tour?.step !== "fight" || tmode === TOUR_MERCS); // 용병전에서는 주인공이 제자리에서 지켜본다
      const casting = s.windT > 0 && WEAPONS[p.weapon]!.type === MAGE; // 주문을 외우는 동안은 움직일 수 없다
      const moving = !frozen && !casting && !stunned && !rooted && (s.input.dx !== 0 || s.input.dy !== 0);
      if (s.boostT > 0) s.boostT = Math.max(0, s.boostT - dt);
      p.bst = Math.round(s.boostT * 10) / 10;
      s.mom = mounted && s.boostT > 0 ? Math.min(1, s.mom + (dt / TUNE.CAV_RAMP_SEC) * TUNE.CAV_BOOST_REGAIN) : mounted && moving ? Math.min(1, s.mom + dt / TUNE.CAV_RAMP_SEC) : Math.max(0, s.mom - dt / CAV_DECAY_SEC);
      const bowFiring = WEAPONS[p.weapon]!.ranged && WEAPONS[p.weapon]!.type === ARCHER && s.input.fire && !frozen; // 활을 쏘는 동안은 느려진다
      const speed = this.heroSpeedNow(s) * (bowFiring ? 1 - TUNE.BOW_FIRE_SLOW : 1) * (s.slamT > 0 ? TUNE.SKILL_SLAM_MOVE : 1) * slowK;
      const hx0 = p.x;
      const hy0 = p.y;
      if (frozen) s.dashT = 0;
      if (!frozen && s.dashT > 0) {
        // 돌진·후퇴: 입력과 상관없이 정해진 방향으로 빠르게 움직인다
        const step = Math.min(dt, s.dashT);
        p.x = clampToWorld(p.x + s.dashVx * step, PLAYER_RADIUS);
        p.y = clampToWorld(p.y + s.dashVy * step, PLAYER_RADIUS);
        s.dashT -= dt;
        if (s.dashStrike && WEAPONS[p.weapon]!.type === SPEAR && !p.down) this.dashSweep(s); // 지나가는 길의 적도 벤다
        if (s.dashT <= 0 && s.dashStrike) {
          s.dashStrike = false;
          if (WEAPONS[p.weapon]!.type === SPEAR && !p.down) this.strikeHero(s); // 돌진 끝에 찌른다
        }
      } else if (!frozen && !casting && !stunned && !rooted) {
        p.x = clampToWorld(p.x + s.input.dx * speed * dt, PLAYER_RADIUS);
        p.y = clampToWorld(p.y + s.input.dy * speed * dt, PLAYER_RADIUS);
      }
      if (fighter) {
        const r = Math.hypot(p.x, p.y);
        if (r > TOURNAMENT_ARENA_RADIUS) {
          p.x *= TOURNAMENT_ARENA_RADIUS / r;
          p.y *= TOURNAMENT_ARENA_RADIUS / r;
        }
      }
      if (mounted && !p.down && !frozen) this.heroBump(s, p.x - hx0, p.y - hy0); // 달리다 부딪히면 속도를 잃고 피해를 준다
      p.aim = this.heroAim(s, dt);
      const turn = FORMATION_TURN_RATE * dt;
      s.facing += Math.max(-turn, Math.min(turn, angleDiff(p.aim, s.facing)));
      s.switchCd = Math.max(0, s.switchCd - dt);
      p.swing = Math.max(0, p.swing - dt);
      if (s.slamT > 0) {
        // 철퇴 충격파: 기절하거나 쓰러지면 끊기고, 다 모으면 제자리를 내려찍는다
        if (stunned || p.down || WEAPONS[p.weapon]!.type !== BLUNT) {
          s.slamT = 0;
          p.sm = undefined;
        } else {
          s.slamT -= dt;
          if (s.slamT <= 0) {
            s.slamT = 0;
            p.sm = undefined;
            this.slamLand(s);
          } else {
            p.sm = Math.round(s.slamT * 100) / 100;
            p.smMax = s.slamMax;
            p.smR = Math.round(TUNE.SKILL_SLAM_RADIUS * (1 + Math.max(0, s.mods.heroSkillPow)));
          }
        }
      }
      if (s.windT > 0) {
        const wc = this.casts.get(-p.id);
        if (wc && s.windT > TUNE.MAGE_LOCK_SEC) {
          // 주문을 외우는 동안은 마우스를 따라 낙하 지점이 움직이고, 마지막 순간에 고정된다
          const [tx, ty] = this.heroSpot(s, WEAPONS[p.weapon]!);
          const dx = tx - wc.x;
          const dy = ty - wc.y;
          const dl = Math.hypot(dx, dy);
          const stepLen = Math.min(dl, 900 * dt);
          if (dl > 0.001) {
            wc.x += (dx / dl) * stepLen;
            wc.y += (dy / dl) * stepLen;
          }
        }
        s.windT -= dt;
        p.wind = Math.max(0, s.windT);
        if (s.windT <= 0) {
          s.windT = 0;
          p.wind = 0;
          this.strikeHero(s);
        }
      } else if (WEAPONS[p.weapon]!.type === BLUNT) {
        this.stepMaceCharge(s, dt, !stunned && s.slamT <= 0 && s.switchCd <= 0 && (!duel || (fighter && this.tour?.step === "fight" && tmode !== TOUR_MERCS)));
      } else if (!stunned && s.input.fire && s.fireCd <= 0 && s.switchCd <= 0 && (!duel || (fighter && this.tour?.step === "fight" && tmode !== TOUR_MERCS))) this.useWeapon(s);
    }
    if (this.phase !== "tournament") this.stepRevive(dt);
  }

  /** 지금 주인공의 이동 속도(기마면 달린 만큼 빨라진다) */
  private heroSpeedNow(s: Slot): number {
    const base = TUNE.PLAYER_SPEED * s.mods.heroSpeed;
    return WEAPONS[s.state.weapon]!.type === CAVALRY ? base * (1 + (TUNE.MOUNT_SPEED_MAX - 1) * s.mom) * (s.boostT > 0 ? 1 + (TUNE.SKILL_BOOST_MULT - 1) * (1 + Math.max(0, s.mods.heroSkillPow)) : 1) : base;
  }

  /** 되돌려받은 피해(창병에게 돌격하면 자신에게 돌아온다)를 주인공이 입는다 */
  private hurtHeroReflect(s: Slot, amount: number): void {
    if (amount <= 0 || s.state.down) return;
    this.pushDamage(EVT_COUNTER, 0, s.state.x, s.state.y, amount, s.state.id);
    const f = this.collectFriendlies().find((x) => x.ownerId === s.state.id && !x.merc);
    f?.hit({ damage: amount, charge: 0, srcType: SPEAR, fromAngle: 0, dot: true });
  }

  /** 쓰러진 동료 곁에서 부활 키를 누르고 있으면 진행도가 차오르고, 떼면 서서히 줄어든다 */
  private stepRevive(dt: number): void {
    for (const d of this.slots.values()) {
      const dp = d.state;
      if (!dp.down) continue;
      const helpers = [...this.slots.values()].filter(
        (r) => !r.state.down && !r.away && r.input.revive && Math.hypot(r.state.x - dp.x, r.state.y - dp.y) <= REVIVE_RADIUS,
      );
      const helper = helpers[0];
      if (!helper) {
        dp.revive = Math.max(0, dp.revive - (dt / TUNE.REVIVE_SEC) * REVIVE_DECAY_FACTOR);
        continue;
      }
      dp.revive = Math.min(1, dp.revive + (dt * helpers.length) / TUNE.REVIVE_SEC); // 여럿이 함께 누르면 사람 수만큼 빨라진다
      if (dp.revive >= 1) {
        this.standUp(d);
        for (const h of helpers) h.revives++;
      }
    }
  }

  private standUp(s: Slot): void {
    const p = s.state;
    p.down = false;
    p.revive = 0;
    p.hp = Math.max(1, Math.round(p.maxHp * REVIVE_HP_FRAC));
    p.invuln = REVIVE_INVULN_SEC;
    p.shield = p.shieldMax = TUNE.HERO_SHIELD_MAX + s.mods.heroShield;
    s.shieldIdle = 99;
    this.pushEvent(EVT_REVIVE, p.x, p.y, 0);
  }

  /** 주인공 공격. 활은 투사체를 쏘고, 나머지는 조준 방향 부채꼴을 즉시 휘두른다. 무기마다 방패·범위 규칙이 다르다. */
  /** 전통 채우기를 시작한다(R). 움직일 수는 있지만 채우는 동안은 쏠 수 없다. 이미 가득이거나 채우는 중이면 아무 일도 없다. */
  reload(playerId: number): boolean {
    const s = this.slots.get(playerId);
    if (!s || s.state.down) return false;
    const w = WEAPONS[s.state.weapon]!;
    if (w.type !== ARCHER || !w.ranged) return false;
    return this.startReload(s);
  }

  /** 전통 크기: 기본 + 화살통 카드 */
  private quiverMax(s: Slot): number {
    return TUNE.QUIVER_SIZE + Math.round(s.mods.heroQuiver);
  }

  private startReload(s: Slot): boolean {
    if (s.reloadT > 0 || s.ammo >= this.quiverMax(s)) return false;
    if (TUNE.ARROW_COST > 0 && s.state.gold < Math.ceil(TUNE.ARROW_COST)) return false; // 금화가 한 푼도 없으면 채울 수 없다
    s.reloadT = TUNE.RELOAD_SEC;
    return true;
  }

  /** 채우기가 끝났다: 빈 만큼 채우되 금화가 모자라면 살 수 있는 만큼만 채운다(토너먼트는 무료) */
  private finishReload(s: Slot): void {
    const missing = this.quiverMax(s) - s.ammo;
    let n = missing;
    if (TUNE.ARROW_COST > 0) {
      n = Math.min(missing, Math.floor(s.state.gold / TUNE.ARROW_COST + 1e-9));
      s.state.gold -= Math.ceil(n * TUNE.ARROW_COST - 1e-9);
    }
    s.ammo += Math.max(0, n);
  }

  private useWeapon(s: Slot): void {
    const w0 = WEAPONS[s.state.weapon]!;
    if (w0.type === ARCHER && w0.ranged) {
      if (s.reloadT > 0) {
        s.dryT = 0.4; // 채우는 동안은 쏠 수 없다
        return;
      }
      if (s.ammo <= 0) {
        s.dryT = 0.8;
        this.startReload(s); // 화살이 떨어진 채 쏘려 하면 자동으로 채우기 시작한다
        return;
      }
      const n = Math.min(1 + Math.round(s.mods.heroMulti), s.ammo);
      s.arrowShots = n;
      s.ammo -= n;
    }
    if (s.ghost) releaseGhost(s.ghost); // 은신 중 공격하면 서서히 투명이 풀리기 시작한다
    const p = s.state;
    const w = WEAPONS[p.weapon]!;
    const rate = s.mods.heroFireRate * (1 + LEGEND_CONST.warcryStep * (s.haste.hero ?? 0));
    if (w.type === MAGE) {
      // 주문: 외우는 동안 움직일 수 없고, 끝나는 순간 지정한 곳에 운석이 떨어진다
      s.windT = w.windup * castTimeMult(s.mods.heroCast); // 주문 시간은 시전 속도만 줄인다(공격 속도는 후딜레이에만)
      p.wind = s.windT;
      s.fireCd = s.windT + w.cooldown / rate;
      const [x, y] = this.heroSpot(s, w);
      this.casts.set(-p.id, { x, y, total: s.windT, radius: w.splash * mageAreaMult(areaMultFor(w.type, s.mods.heroArea)) });
      return;
    }
    this.strikeHero(s);
  }

  /**
   * 철퇴: 공격 키를 꾹 누르는 동안 힘을 모으고(움직일 수 있다), 떼는 순간 모은 시간에 비례한 피해로 휘두른다.
   * 준비 시간(공격 속도 반영)만큼 모으면 최대 피해이고, 더 눌러도 늘지 않는다. 쿨타임 중에는 모이지 않는다.
   */
  private stepMaceCharge(s: Slot, dt: number, canFire: boolean): void {
    const p = s.state;
    const w = WEAPONS[p.weapon]!;
    const rate = s.mods.heroFireRate * (1 + LEGEND_CONST.warcryStep * (s.haste.hero ?? 0));
    const need = w.windup / rate;
    if (canFire && s.input.fire && s.fireCd <= 0) {
      s.chargeT = Math.min(need, s.chargeT + dt);
      p.wind = Math.max(0.001, w.windup * (1 - s.chargeT / need)); // 화면 표시용: 모을수록 줄어든다(다 모으면 0.001)
      return;
    }
    if (s.chargeT <= 0) return;
    const frac = Math.max(TUNE.MACE_MIN_CHARGE, s.chargeT / need);
    s.chargeT = 0;
    p.wind = 0;
    if (!canFire) return; // 경기가 끝났거나 무기를 바꾸는 중이면 취소
    s.fireCd = w.cooldown / rate;
    this.strikeHero(s, frac);
  }

  /** 주인공 공격이 실제로 나가는 순간 */
  /** 창 돌진: 지나가는 길에 닿은 적(토너먼트에서는 상대)에게 창 피해를 한 번씩 준다 */
  private dashSweep(s: Slot): void {
    const p = s.state;
    const w = WEAPONS[p.weapon]!;
    const reach = PLAYER_RADIUS + 14;
    const dmg = () => {
      const crit = this.rollCrit(s.mods.heroCrit);
      return { damage: w.damage * s.mods.heroDmg * (crit ? critDamageMult(s.mods.heroCrit, s.mods.heroCritMult) : 1), crit };
    };
    let reflected = 0;
    if (this.phase === "tournament") {
      for (const f of this.duelFoes(p.id)) {
        const key = f.merc ? f.merc.id : -f.ownerId; // 용병은 번호, 주인공은 -주인 번호
        if (s.dashHit.has(key) || Math.hypot(f.x - p.x, f.y - p.y) > reach + f.radius) continue;
        s.dashHit.add(key);
        const d = dmg();
        reflected += f.hit({ damage: d.damage, charge: 0, srcType: w.type, fromAngle: Math.atan2(p.y - f.y, p.x - f.x), crit: d.crit });
      }
    } else {
      for (const e of [...this.enemies.values()]) {
        if (s.dashHit.has(e.id) || Math.hypot(e.x - p.x, e.y - p.y) > reach + radiusOf(e)) continue;
        s.dashHit.add(e.id);
        const d = dmg();
        reflected += this.damageEnemy(e, { damage: d.damage, charge: 0, srcType: w.type, fromAngle: Math.atan2(p.y - e.y, p.x - e.x), crit: d.crit }, p.id);
      }
    }
    this.hurtHeroReflect(s, reflected);
  }

  private strikeHero(s: Slot, power = 1): void {
    if (s.ghost) releaseGhost(s.ghost); // 은신 중 공격하면 서서히 투명이 풀리기 시작한다
    const p = s.state;
    const w = WEAPONS[p.weapon]!;
    const crit = this.rollCrit(s.mods.heroCrit);
    const damage = w.damage * power * s.mods.heroDmg * (crit ? critDamageMult(s.mods.heroCrit, s.mods.heroCritMult) : 1);
    const heroArea = areaMultFor(w.type, s.mods.heroArea); // 범위 카드는 검·철퇴·지팡이에만 듣는다
    const reach = meleeReach(w.type, w.reach * rangeMultFor(w.type, s.mods.heroRange), heroArea);
    if (w.windup <= 0 || w.ranged) s.fireCd = w.cooldown / (s.mods.heroFireRate * (1 + LEGEND_CONST.warcryStep * (s.haste.hero ?? 0)));
    // 폭풍 연사: 치명타면 곧바로 다음 공격. 치명타 확률에 상한이 없으므로 연속으로 이어지지는 않는다(두 번에 한 번).
    if (crit && hasLegend(s.mods, "stormfire", "hero") && !s.stormBurst) {
      s.fireCd = 0;
      s.stormBurst = true;
    } else s.stormBurst = false;
    if (w.type === MAGE) {
      const cast = this.casts.get(-p.id);
      this.casts.delete(-p.id);
      if (cast) this.landMeteor(cast.x, cast.y, cast.radius, damage, p.id, crit);
      return;
    }
    if (w.ranged) {
      const n = Math.max(1, s.arrowShots);
      for (let i = 0; i < n; i++) {
        const ang = p.aim + fanOffset(i, n);
        this.bullets.push({
          id: this.nextEntityId++,
          x: p.x,
          y: p.y,
          vx: Math.cos(ang) * BULLET_SPEED,
          vy: Math.sin(ang) * BULLET_SPEED,
          left: reach,
          hostile: false,
          damage: i === 0 ? damage : damage * extraArrowDamage(n),
          srcType: w.type,
          owner: p.id,
          radius: BULLET_RADIUS,
          pierce: s.mods.heroPierce,
          crit,
          poison: s.mods.heroPoison,
          hitIds: new Set(),
        });
      }
      return;
    }
    p.swing = SWING_VISUAL_SEC;
    this.meleeFx(p.x, p.y, p.aim, reach, w.type, MELEE_TEAM_ALLY);
    this.boss.strikeBarriers(p.x, p.y, reach, damage, p.id);
    const arc = meleeArc(w.type, w.arc, heroArea);
    // 기마: 지금 속도에 비례한 돌격 피해가 붙고, 공격하면 속도를 잃는다
    const charge = w.type === CAVALRY ? TUNE.CAV_DAMAGE_PER_SPEED * this.heroSpeedNow(s) * s.mods.heroDmg * (crit ? critDamageMult(s.mods.heroCrit, s.mods.heroCritMult) : 1) : 0; // 공격력 카드가 돌격 추가 피해에도 곱해진다
    if (w.type === CAVALRY) {
      s.boostT = 0; // 공격하면 가속(최고 속도)을 잃는다
      p.bst = 0;
      s.mom *= CAV_MOMENTUM_AFTER_HIT;
    }
    let reflected = 0;
    if (this.phase === "tournament") {
      // 토너먼트: 상대 선수의 주인공과 용병이 대상이다
      const foes = this.duelFoes(p.id);
      const hitFoes: Friendly[] = [];
      for (const f of foes) {
        if (usesBox(w.type)) {
          if (!inBox(w.type, p.x, p.y, p.aim, f.x, f.y, f.radius, reach, heroArea)) continue;
        } else {
          if (Math.hypot(f.x - p.x, f.y - p.y) > reach + f.radius) continue;
          if (Math.abs(angleDiff(Math.atan2(f.y - p.y, f.x - p.x), p.aim)) > arc) continue;
        }
        hitFoes.push(f);
      }
      for (const f of hitFoes) reflected += f.hit({ damage, charge, srcType: w.type, fromAngle: Math.atan2(p.y - f.y, p.x - f.x), crit });
      if (w.splash > 0) {
        const radius = w.splash * heroArea;
        for (const f of foes) {
          if (hitFoes.includes(f) || !hitFoes.some((h) => Math.hypot(f.x - h.x, f.y - h.y) <= radius + f.radius)) continue;
          f.hit({ damage: damage * this.splashFactor(s.mods, "hero"), charge: 0, srcType: w.type, fromAngle: Math.atan2(p.y - f.y, p.x - f.x), crit });
        }
      }
      this.hurtHeroReflect(s, reflected);
      return;
    }
    const struck: Enemy[] = [];
    for (const e of this.enemies.values()) {
      if (usesBox(w.type)) {
        // 창·기마: 앞으로 뻗은 직사각형(전체 폭 30). 범위 카드는 폭을 넓힌다.
        if (!inBox(w.type, p.x, p.y, p.aim, e.x, e.y, radiusOf(e), reach, heroArea)) continue;
      } else {
        if (Math.hypot(e.x - p.x, e.y - p.y) > reach + radiusOf(e)) continue;
        if (Math.abs(angleDiff(Math.atan2(e.y - p.y, e.x - p.x), p.aim)) > arc) continue;
      }
      struck.push(e);
    }
    for (const e of struck) reflected += this.damageEnemy(e, { damage, charge, srcType: w.type, fromAngle: Math.atan2(p.y - e.y, p.x - e.x), crit }, p.id);
    if (w.splash > 0) this.splashEnemies(struck, w.splash * heroArea, damage * this.splashFactor(s.mods, "hero"), w.type, p.x, p.y, p.id);
    this.hurtHeroReflect(s, reflected);
  }

  /** 회피 판정: 피했으면 true(효과 표시를 띄운다) */
  private dodged(chance: number, x: number, y: number, owner = 0): boolean {
    if (chance <= 0 || this.rng() >= dodgeChanceOf(chance)) return false;
    this.pushEvent(EVT_DODGE, x, y, 0, 0, owner);
    return true;
  }

  private splashFactor(mods: Mods, scope: LegendScope): number {
    return TUNE.SPLASH_FACTOR * (hasLegend(mods, "splashBoost", scope) ? LEGEND_CONST.splashMult : 1);
  }

  /** 치명타 판정(공격 한 번에 한 번) */
  private rollCrit(chance: number): boolean {
    return chance > 0 && (chance >= 1 || this.rng() < chance);
  }

  // --- 스페이스 스킬 ---------------------------------------------------------------
  private walls: Wall[] = [];
  /** 장군 스킬(스킬 선택·예고·장판) */
  readonly boss = new BossSystem(this);

  private skillCooldownOf(weapon: number): number {
    return [TUNE.SKILL_CD_BOW, TUNE.SKILL_CD_SPEAR, TUNE.SKILL_CD_SWORD, TUNE.SKILL_CD_MACE, TUNE.SKILL_CD_STAFF, TUNE.SKILL_CD_MOUNT][weapon] ?? 10;
  }

  /**
   * 스페이스: 지금 든 무기의 스킬을 쓴다. 쿨타임은 모든 무기가 공유한다(무기를 바꿔도 남은 시간이 이어진다).
   * 활 후퇴 / 창 돌진 / 검 무적 / 철퇴 투척 / 지팡이 방벽 / 기마 가속.
   */
  useSkill(playerId: number): boolean {
    const s = this.slots.get(playerId);
    if (s && !s.away && !s.state.down && this.phase !== "tournament") {
      // 텐트 곁에서 스페이스: 들어가 쉬고, 쉬는 중에 다시 누르면 나온다(스킬 쿨타임과 무관)
      if (s.restTent > 0) return this.exitTent(s);
      const t = [...this.tents.values()].find((q) => Math.hypot(q.x - s.state.x, q.y - s.state.y) <= TENT.useRadius);
      if (t) return this.enterTent(s, t.id);
    }
    if (!s || s.away || s.state.down || s.skillCd > 0) return false;
    const duel = this.phase === "tournament";
    if (duel && !(this.isFighter(playerId) && this.tour?.step === "fight" && this.tourMode() !== TOUR_MERCS)) return false;
    const p = s.state;
    const widx = p.weapon;
    const w = WEAPONS[widx]!;
    const pow = 1 + Math.max(0, s.mods.heroSkillPow); // 스킬 효과 카드
    switch (w.type) {
      case ARCHER:
        // 은신: 1초간 점점 투명해져(5%) 투명 50% 이하에서 적의 어그로가 풀리고, 1초 머문 뒤 1초에 걸쳐 돌아온다(50% 이상에서 어그로 복귀)
        s.ghost = newGhost(GHOST.holdSec * pow);
        break;
      case SPEAR: {
        const dist = TUNE.SKILL_DASH_DIST * pow;
        const sec = TUNE.SKILL_DASH_SEC;
        const ang = s.input.aim;
        s.dashT = sec;
        s.dashVx = (Math.cos(ang) * dist) / sec;
        s.dashVy = (Math.sin(ang) * dist) / sec;
        s.dashStrike = true;
        s.dashHit.clear();
        break;
      }
      case SHIELD:
        p.invuln = Math.max(p.invuln, TUNE.SKILL_INVULN_SEC * pow);
        break;
      case BLUNT: {
        // 충격파: 힘을 모으는 동안 느리게만 움직이고 공격하지 못하며, 다 모으면 제자리를 내려찍는다(stepPlayers가 처리)
        if (s.slamT > 0) return false;
        s.slamT = s.slamMax = TUNE.SKILL_SLAM_CHARGE_SEC;
        s.slamCrit = this.rollCrit(s.mods.heroCrit);
        s.chargeT = 0;
        p.wind = 0;
        break;
      }
      case MAGE: {
        const [x, y] = this.heroSpot(s, w); // 사거리 안의 커서 위치
        const toward = Math.atan2(y - p.y, x - p.x);
        this.walls = this.walls.filter((q) => q.owner !== playerId); // 한 사람에 하나
        this.walls.push({ id: this.nextEntityId++, owner: playerId, x, y, ang: toward + Math.PI / 2, hl: (TUNE.SKILL_WALL_LEN * pow) / 2, ht: TUNE.SKILL_WALL_THICK / 2, t: TUNE.SKILL_WALL_SEC, life: TUNE.SKILL_WALL_SEC });
        break;
      }
      case CAVALRY: // 가속: 최고 속도로 달리지만 공격하면 그 속도를 잃는다
        s.boostT = TUNE.SKILL_BOOST_SEC;
        s.mom = 1;
        break;
      default:
        return false;
    }
    s.skillCd = s.skillMax = this.skillCooldownOf(widx) / (1 + Math.max(0, s.mods.heroSkill)); // 회복 속도 카드: 쌓은 합 x면 쿨타임 1/(1+x)배
    p.sk = s.skillCd;
    p.skMax = s.skillMax;
    p.bst = Math.round(s.boostT * 10) / 10;
    this.pushEvent(EVT_SKILL, p.x, p.y, widx, 0, playerId);
    return true;
  }

  /** 점이 벽 안(반경 r만큼 부풀린)에 있는가. 있으면 벽 좌표계의 (u, v)를 돌려준다. */
  private wallLocal(w: Wall, x: number, y: number, r: number): [number, number] | null {
    const dx = x - w.x;
    const dy = y - w.y;
    const c = Math.cos(w.ang);
    const sn = Math.sin(w.ang);
    const u = dx * c + dy * sn;
    const v = -dx * sn + dy * c;
    return Math.abs(u) <= w.hl + r && Math.abs(v) <= w.ht + r ? [u, v] : null;
  }

  /** 벽을 지나갈 수 없는 쪽(적, 토너먼트에서는 벽 주인이 아닌 쪽)을 벽 밖으로 밀어내고, 맞닿은 적이 벽을 갉는다 */
  private stepWalls(dt: number): void {
    if (this.walls.length === 0) return;
    const duel = this.phase === "tournament";
    for (const w of this.walls) {
      w.t -= dt;
      const c = Math.cos(w.ang);
      const sn = Math.sin(w.ang);
      const push = (o: { x: number; y: number }, r: number): void => {
        const loc = this.wallLocal(w, o.x, o.y, r);
        if (!loc) return;
        const [u, v] = loc;
        const penU = w.hl + r - Math.abs(u);
        const penV = w.ht + r - Math.abs(v);
        let du = 0;
        let dv = 0;
        if (penV <= penU) dv = (v >= 0 ? 1 : -1) * (penV + 0.5);
        else du = (u >= 0 ? 1 : -1) * (penU + 0.5);
        o.x += du * c - dv * sn;
        o.y += du * sn + dv * c;
      };
      if (!duel) {
        for (const e of this.enemies.values()) {
          push(e, radiusOf(e));
        }
      } else {
        for (const m of this.mercs.values()) {
          if (m.owner === w.owner || m.respawn > 0) continue;
          push(m, MERC_STATS[m.type]!.radius);
        }
        for (const s of this.slots.values()) if (s.state.id !== w.owner && !s.state.down) push(s.state, PLAYER_RADIUS);
      }
    }
    this.walls = this.walls.filter((w) => w.t > 0);
  }

  /** 철퇴 충격파: 주인공 자리를 내려찍는다. 범위 안의 모든 적(토너먼트에서는 상대 쪽)이 공격력에 비례한 피해를 입고 밀려난다. 스킬 효과 카드는 범위만 넓힌다. */
  private slamLand(s: Slot): void {
    const p = s.state;
    const w = WEAPONS[p.weapon]!;
    const r = TUNE.SKILL_SLAM_RADIUS * (1 + Math.max(0, s.mods.heroSkillPow));
    const crit = s.slamCrit;
    const damage = w.damage * TUNE.SKILL_SLAM_DAMAGE * s.mods.heroDmg * (crit ? critDamageMult(s.mods.heroCrit, s.mods.heroCritMult) : 1);
    this.pushEvent(EVT_SKILL, p.x, p.y, 3, Math.round(r), p.id); // val = 충격파 반경(10 이상)
    if (this.phase === "tournament") {
      const opp = this.opponentOf(p.id);
      for (const f of this.collectFriendlies()) {
        if (f.ownerId !== opp || Math.hypot(f.x - p.x, f.y - p.y) > r + f.radius) continue;
        f.hit({ damage, charge: 0, srcType: BLUNT, fromAngle: Math.atan2(p.y - f.y, p.x - f.x), crit });
      }
      return;
    }
    for (const e of [...this.enemies.values()]) {
      if (Math.hypot(e.x - p.x, e.y - p.y) > r + radiusOf(e)) continue;
      const ang = Math.atan2(p.y - e.y, p.x - e.x);
      this.damageEnemy(e, { damage, charge: 0, srcType: BLUNT, fromAngle: ang, crit }, p.id);
      if (this.enemies.has(e.id)) this.knockBack(e, ang, TUNE.SKILL_SLAM_KNOCK);
    }
  }

  /** 무기를 바꾼다. 바꾼 직후에는 잠깐 공격할 수 없다. */
  /** 주인공 외형(0 기본 · 1 여성). 능력에는 영향이 없고 다른 플레이어 화면에 보이는 모습만 바뀐다. */
  setLook(playerId: number, look: unknown): void {
    const s = this.slots.get(playerId);
    if (!s) return;
    s.state.lk = look === 1 ? 1 : 0;
  }

  setWeapon(playerId: number, index: unknown): boolean {
    const s = this.slots.get(playerId);
    if (!s || typeof index !== "number" || !Number.isInteger(index) || index < 0 || index >= WEAPONS.length) return false;
    if (s.state.weapon === index) return false;
    s.state.weapon = index;
    if (s.ghost) releaseGhost(s.ghost); // 은신 중 무기를 바꾸면 서서히 투명이 풀리기 시작한다
    s.reloadT = 0; // 채우던 중에 무기를 바꾸면 채우기가 멈춘다
    s.switchCd = WEAPON_SWITCH_DELAY_SEC;
    s.windT = 0;
    s.chargeT = 0;
    s.slamT = 0; // 충격파를 모으던 중이면 취소(쿨타임은 그대로)
    s.state.sm = undefined;
    s.state.wind = 0;
    s.fireCd = Math.min(s.fireCd, WEAPON_SWITCH_DELAY_SEC);
    return true;
  }

  private stepCamps(dt: number): void {
    for (const c of [...this.camps.values()]) {
      c.left -= dt;
      if (c.left <= 0) this.camps.delete(c.id);
    }
    if (!this.autoSpawn) return;
    this.campTimer -= dt;
    const alive = this.alivePlayers();
    if (this.campTimer > 0 || alive.length === 0 || this.siege?.hall) return;
    this.campTimer = TUNE.CAMP_SPAWN_INTERVAL_SEC;
    if (this.camps.size >= Math.min(CAMP_MAX, Math.ceil(alive.length / 2) + 1)) return;
    for (let attempt = 0; attempt < 6; attempt++) {
      const around = alive[Math.floor(this.rng() * alive.length)]!.state;
      const angle = this.rng() * Math.PI * 2;
      const dist = 320 + this.rng() * 200;
      const x = clampToWorld(around.x + Math.cos(angle) * dist, 150);
      const y = clampToWorld(around.y + Math.sin(angle) * dist, 150);
      if ([...this.camps.values()].some((c) => Math.hypot(c.x - x, c.y - y) < 300)) continue;
      if (this.terrain?.blocked(x, y, 90) || (this.siege && inCastleZone(x, y, 100))) continue; // 바위·고지대·성 자리에는 캠프를 세우지 않는다
      this.spawnCampAt(x, y, this.pickOffers());
      return;
    }
  }

  /** 캠프 선택지: 시간이 지날수록 높은 단계 용병이 섞여 나온다(그만큼 비싸고 통솔력도 더 든다) */
  private pickOffers(): number[] {
    const pool: number[] = [...UNIT_TYPES];
    const cap = campMaxTier(this.time);
    const offers: number[] = [];
    while (offers.length < CAMP_OFFERS && pool.length > 0) {
      const type = pool.splice(Math.floor(this.rng() * pool.length), 1)[0]!;
      let tier = 0;
      if (cap > 0) {
        // 높은 단계일수록 덜 나온다(가중치 0.6^단계)
        let total = 0;
        for (let t = 0; t <= cap; t++) total += CAMP_TIER_DECAY ** t;
        let roll = this.rng() * total;
        for (let t = 0; t <= cap; t++) {
          roll -= CAMP_TIER_DECAY ** t;
          if (roll <= 0) {
            tier = t;
            break;
          }
        }
      }
      offers.push(encodeOffer(type, tier));
    }
    return offers;
  }

  private spawnEnemies(dt: number): void {
    if (!this.autoSpawn) return;
    const alive = this.presentPlayers(); // 모두 텐트에서 쉬는 동안은 새 적이 찾아오지 않는다
    if (alive.length === 0) return;
    if (this.phase === "break") return;
    const stageMult = (1 + TUNE.STAGE_SPAWN_GROWTH * (this.stage - 1)) * (this.phase === "boss" ? 0.25 : 1);
    const perPlayer = (TUNE.ENEMY_SPAWN_BASE_PER_SEC + TUNE.ENEMY_SPAWN_GROWTH_PER_SEC * this.stageTime) * stageMult;
    // 인원이 늘수록 적도 늘지만, 아군 전력도 함께 늘어나므로 인원 수에 정비례시키지는 않는다
    this.spawnBudget += perPlayer * Math.pow(alive.length, 0.75) * dt;
    // 적 마법사는 일정 스테이지부터 낮은 생성 비율로만 나온다(수 제한은 없다)
    const weights = [...(ENEMY_SPAWN_WEIGHTS as readonly number[])];
    if (this.stage < TUNE.ENEMY_MAGE_FROM_STAGE) weights[MAGE] = 0;
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    const crowd = Math.pow(alive.length, 0.75); // 인원이 늘수록 일반 적처럼 더 자주·더 많이 나온다
    this.supplyCd -= dt * crowd;
    if (this.supplyCd <= 0) {
      this.supplyCd = SUPPLY.gapMin + this.rng() * (SUPPLY.gapMax - SUPPLY.gapMin);
      let n = 0;
      for (const o of this.enemies.values()) if (o.supply) n++;
      if (n < Math.ceil(SUPPLY.max * crowd) && this.phase !== "boss") this.spawnSupply(alive[Math.floor(this.rng() * alive.length)]!.state);
    }
    while (this.spawnBudget >= 1) {
      this.spawnBudget -= 1;
      if (this.enemies.size >= ENEMY_MAX) continue;
      const target = alive[Math.floor(this.rng() * alive.length)]!.state;
      const angle = this.rng() * Math.PI * 2;
      let roll = this.rng() * totalWeight;
      let type = 0;
      while (type < weights.length - 1 && roll >= weights[type]!) roll -= weights[type++]!;
      this.spawnEnemyAt(
        clampToWorld(target.x + Math.cos(angle) * ENEMY_SPAWN_DISTANCE, 14),
        clampToWorld(target.y + Math.sin(angle) * ENEMY_SPAWN_DISTANCE, 14),
        type,
      );
    }
  }

  /** 군량병: 플레이어에게서 조금 떨어진 곳에 나타나 곧바로 도망치기 시작한다 */
  private spawnSupply(near: PlayerState): void {
    const angle = this.rng() * Math.PI * 2;
    const hp = SUPPLY.hp * (1 + SUPPLY.hpGrow * (this.stage - 1));
    const e = this.makeEnemy(clampToWorld(near.x + Math.cos(angle) * 420, 14), clampToWorld(near.y + Math.sin(angle) * 420, 14), SPEAR, { supply: SUPPLY.lifeSec });
    e.hp = e.maxHp = hp;
    e.shield = e.shieldMax = 0;
  }

  /** 군량병의 움직임: 가장 가까운 아군에게서 멀어진다. 공격은 하지 않는다. */
  private stepSupply(e: Enemy, dt: number, friendlies: Friendly[]): void {
    e.supply = (e.supply ?? 0) - dt;
    if (e.supply <= 0) {
      this.enemies.delete(e.id); // 끝까지 도망쳐 사라졌다
      return;
    }
    let nd = Infinity;
    let nx = 0;
    let ny = 0;
    for (const f of friendlies) {
      const d = Math.hypot(f.x - e.x, f.y - e.y);
      if (d < nd) {
        nd = d;
        nx = f.x;
        ny = f.y;
      }
    }
    const speed = SUPPLY.speed * TUNE.ENEMY_SPEED_MULT;
    if (nd > SUPPLY.fleeRange) return;
    let ang = Math.atan2(e.y - ny, e.x - nx);
    // 벽에 몰리면 중앙 쪽으로 비껴 달아난다
    const edge = 90;
    const lim = WORLD_SIZE / 2 - edge;
    if (Math.abs(e.x) > lim || Math.abs(e.y) > lim) {
      const toC = Math.atan2(-e.y, -e.x);
      let diff = toC - ang;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      ang += Math.sign(diff || 1) * Math.PI * 0.45;
    }
    e.face = ang;
    const tx = clampToWorld(e.x + Math.cos(ang) * 200, 14);
    const ty = clampToWorld(e.y + Math.sin(ang) * 200, 14);
    this.moveToward(e, tx, ty, speed, dt, 0);
  }

  /** 쌀: 주인공이나 살아 있는 용병이 다가가면 먹고, 최대 체력의 20%+15만큼 회복한다 */
  private stepRice(dt: number): void {
    for (const r of [...this.rice.values()]) {
      r.left -= dt;
      if (r.left <= 0) {
        this.rice.delete(r.id);
        continue;
      }
      let eater: { x: number; y: number; hp: number; max: number; owner: number; key: number; set: (v: number) => void } | null = null;
      for (const s of this.slots.values()) {
        const p = s.state;
        if (p.down || s.away || Math.hypot(p.x - r.x, p.y - r.y) > SUPPLY.riceRadius + PLAYER_RADIUS) continue;
        eater = { x: p.x, y: p.y, hp: p.hp, max: p.maxHp, owner: p.id, key: -p.id, set: (v) => (p.hp = v) };
        break;
      }
      if (!eater) {
        for (const m of this.mercs.values()) {
          if (m.respawn > 0 || Math.hypot(m.x - r.x, m.y - r.y) > SUPPLY.riceRadius + 14) continue;
          const max = this.mercStats(m).hp;
          eater = { x: m.x, y: m.y, hp: m.hp, max, owner: m.owner, key: m.id, set: (v) => (m.hp = v) };
          break;
        }
      }
      if (!eater) continue;
      this.rice.delete(r.id);
      const amount = eater.max * SUPPLY.healFrac + SUPPLY.healFlat;
      eater.set(Math.min(eater.max, eater.hp + amount));
      this.pushEvent(EVT_RICE, r.x, r.y, 0, 1, eater.owner);
      this.pushEvent(EVT_HEAL, eater.x, eater.y, 0, Math.round(Math.min(amount, eater.max - eater.hp) * 10) / 10, eater.owner);
    }
  }

  snapshotRice(): RiceWire[] | undefined {
    if (this.rice.size === 0) return undefined;
    return [...this.rice.values()].map((r) => [r.id, round(r.x), round(r.y), Math.ceil(r.left)]);
  }

  private collectFriendlies(): Friendly[] {
    const list: Friendly[] = [];
    const mode = this.tourMode();
    for (const s of this.slots.values()) {
      if (s.state.down || s.away || s.restTent > 0) continue; // 텐트 안의 사람은 공격받지 않는다
      if (mode === TOUR_MERCS) continue; // 용병전: 주인공은 싸우지도 맞지도 않는다
      const p = s.state;
      const fr: Friendly = {
        x: p.x,
        y: p.y,
        radius: PLAYER_RADIUS,
        ownerId: p.id,
        status: (kind, sec, mult = 0.6) => this.statusHero(s, kind, sec, mult),
        hit: (h) => {
          if (p.invuln > 0 || (s.dashT > 0 && s.dashStrike) || (s.boostT > 0 && h.srcType === ARCHER && !h.dot)) {
            // 부활 직후·검 스킬·창 돌진 중에는 맞아도 피해가 없고 "무적!"만 띄운다(연속 피격은 0.4초에 한 번만).
            // 창 돌진은 p.invuln을 쓰지 않아 무적 링이 그려지지 않는다.
            if (this.tick - (this.invulnPop.get(p.id) ?? -99) >= 8) {
              this.invulnPop.set(p.id, this.tick);
              this.pushEvent(EVT_INVULN, p.x, p.y, 0, 0, p.id);
            }
            return 0;
          }
          if (!h.dot && !h.pierceGuard && this.dodged(s.mods.heroDodge, p.x, p.y, p.id)) return 0;
          // 창을 들면 창병처럼 돌격을 반사하고, 검을 들면 정면 피해를 절반으로 막는다
          const w = WEAPONS[p.weapon]!;
          const r = h.dot || h.pierceGuard
            ? DOT_RESULT(h.damage)
            : resolveHit(
                { type: NO_TYPE, spearStance: w.type === SPEAR, shield: w.type === SHIELD ? p.shield : 0, face: p.aim },
                h,
              );
          if (w.type === CAVALRY && h.srcType === SPEAR && !h.dot && !h.pierceGuard) {
            // 기마 주인공도 돌격하기 전에 창에 맞으면 속도를 잃고 돌격 피해를 되돌려받는다
            const raw = TUNE.CAV_DAMAGE_PER_SPEED * this.heroSpeedNow(s) * s.mods.heroDmg;
            const crit = this.rollCrit(s.mods.heroCrit);
            const amount = raw * (crit ? critDamageMult(s.mods.heroCrit, s.mods.heroCritMult) : 1) * TUNE.CAV_COUNTER_MULT * (1 + TIER_COUNTER[SPEAR]! * (h.srcTier ?? 0));
            if (raw >= COUNTER_MIN && s.mom >= COUNTER_MOMENTUM) {
              s.mom = 0;
              this.hurtHeroReflect(s, amount);
              const d = Math.min(TUNE.KNOCK_MAX, counterKnock(amount));
              p.x = clampToWorld(p.x - Math.cos(h.fromAngle) * d, PLAYER_RADIUS);
              p.y = clampToWorld(p.y - Math.sin(h.fromAngle) * d, PLAYER_RADIUS);
              this.pushEvent(EVT_KNOCK, p.x, p.y, h.fromAngle + Math.PI);
            }
          }
          if (w.type === SHIELD && r.shield > 0) {
            // 방패가 받아 낸 만큼 깎인다
            p.shield = r.shieldBroke ? 0 : Math.max(0, p.shield - r.shield);
            this.pushEvent(r.shieldBroke ? EVT_SHIELD_BREAK : EVT_SHIELD_BLOCK, p.x, p.y, p.aim);
          }
          if (r.body > 0 || r.shield > 0) {
            // 맞으면(몸이든 방패든) 한동안 방패가 차오르지 않는다. 깨졌으면 더 오래 걸린다.
            s.shieldIdle = 0;
            s.shieldDelay = p.shield <= 0 ? TUNE.HERO_SHIELD_BROKEN_DELAY : TUNE.HERO_SHIELD_REGEN_DELAY;
          }
          if (h.poison && h.poison > 0 && r.body > 0) this.poisonFriendly(-p.id, h.poison); // 토너먼트: 몸에 맞은 독 화살
          const taken = this.armorCut(r.body * defenseTakenMult(s.mods.heroDefense), s.mods.heroArmor) * this.damageTakenMult(p.id); // 방어력(%)이 먼저, 고정 피해 감소는 그다음(후반의 큰 피해와 독 같은 잔 피해 모두에 고정 감소가 더 잘 듣는다)
          fr.lastBody = taken;
          if (h.by && this.phase === "tournament") this.creditMercHit(h.by, taken);
          p.hp -= taken;
          s.stats.taken += taken;
          if (this.phase !== "tournament") {
            s.detail.takenHero += taken;
            s.detail.heroTaken[WEAPONS[p.weapon]!.type] = (s.detail.heroTaken[WEAPONS[p.weapon]!.type] ?? 0) + taken;
            this.stageStat(s)[1] += taken;
          } else {
            const tt = this.tourTally(p.id);
            if (tt) {
              tt.me.takenHero += taken;
              tt.foe.dealtByType[tourType(h.srcType)] = (tt.foe.dealtByType[tourType(h.srcType)] ?? 0) + taken;
            }
          }
          this.pushDamage(h.dot && h.srcType === -1 ? EVT_DMG_POISON_ALLY : EVT_DMG_ALLY, -p.id, p.x, p.y, taken, p.id); // 주인공은 음수 번호(용병 번호와 겹치지 않게)
          if (!h.dot && taken > 0 && (h.src as Enemy | undefined)?.boss) this.pushEvent(EVT_BOSS_HIT, p.x, p.y, h.fromAngle + Math.PI, Math.min(9999, Math.round(taken)), p.id); // 보스 기본 공격에 맞음
          this.thorns(s, h);
          if (p.hp <= 0) {
            p.hp = 0;
            p.down = true;
            s.stats.downs++;
            if (this.phase !== "tournament") this.stageStat(s)[2]++;
            p.revive = 0;
            p.chargeLeft = 0;
          }
          return r.reflected;
        },
      };
      list.push(fr);
    }
    for (const m of this.mercs.values()) {
      if (m.respawn > 0 || (this.slots.get(m.owner)?.restTent ?? 0) > 0) continue; // 쉬는 주인의 용병도 텐트 안에 있다
      if (mode === TOUR_DUEL) continue; // 일기토: 용병은 싸우지도 맞지도 않는다
      const fm: Friendly = {
        x: m.x,
        y: m.y,
        radius: MERC_STATS[m.type]!.radius,
        ownerId: m.owner,
        merc: m,
        status: (kind, sec, mult = 0.6) => this.statusMerc(m, kind, sec, mult),
        hit: (h) => {
          if (m.respawn > 0 || m.hp <= 0) return 0; // 이미 쓰러졌다
          const mods = this.slots.get(m.owner)?.mods;
          if (!h.dot && !h.pierceGuard && this.dodged(mods ? this.pstat(m, mods, "dodge") : 0, m.x, m.y, m.owner)) return 0;
          const r = h.dot || h.pierceGuard ? DOT_RESULT(h.damage) : resolveHit({ type: m.type, shield: m.shield, face: m.face }, h);
          this.applyShield(m, r.shield, r.shieldBroke);
          if (r.shield > 0) {
            m.career.blocked += r.shield;
            this.meritMerc(m, r.shield * TUNE.MXP_BLOCK); // 방패로 막아 낸 만큼이 기여도다
          }
          if (m.type === CAVALRY && h.srcType === SPEAR && !h.dot && !h.pierceGuard) {
            // 돌격하기 전에 창에 맞으면 속도를 잃고 쌓아 둔 돌격 피해를 되돌려받는다
            const raw = Math.max(m.chargeSnap, chargeBonus(MERC_STATS[CAVALRY]!.speed, m.momentum) * (1 + TIER_CHARGE[CAVALRY]! * m.tier));
            const amount = raw < COUNTER_MIN ? raw : this.counterAmount(raw, this.cavAtkMult(m, this.mercStats(m)), m, mods ?? newMods(), h.srcTier);
            if (raw >= COUNTER_MIN && (m.momentum >= COUNTER_MOMENTUM || m.chargeSnap > 0)) {
              m.momentum = 0;
              m.chargeSnap = 0;
              this.pushDamage(EVT_COUNTER, m.id, m.x, m.y, amount, m.owner);
              this.hurtMerc(m, amount);
              this.knockMerc(m, h.fromAngle, counterKnock(amount));
            }
          }
          if (h.poison && h.poison > 0 && r.body > 0) this.poisonFriendly(m.id, h.poison);
          let taken = this.armorCut(r.body * defenseTakenMult(mods ? mstat(mods, m.type, "defense") : 0), mods ? mstat(mods, m.type, "armor") : 0) * this.damageTakenMult(m.owner) * (1 + (m.sit?.taken ?? 0)); // 성격 상황 효과(받는 피해)
          if ((m.guardT ?? 0) > 0) taken *= 1 - SK.stanceTake; // 수비 태세 중에는 덜 맞는다
          if (m.type === CAVALRY && skillOn(CAVALRY, m.tier, 3) && (m.momentum >= COUNTER_MOMENTUM || m.chargeSnap > 0)) taken *= 1 - SK.ironHorse; // 철갑마: 돌격 중에는 덜 아프다
          if (!h.dot && taken > 0) {
            // 수호: 곁의 검방병이 피해 일부를 대신 받는다
            for (const g of this.mercs.values()) {
              if (g === m || g.owner !== m.owner || g.respawn > 0 || g.type !== SHIELD || !skillOn(SHIELD, g.tier, 3) || Math.hypot(g.x - m.x, g.y - m.y) > SK.guardRange) continue;
              const moved = taken * SK.guard;
              taken -= moved;
              this.hurtMerc(g, moved);
              break;
            }
          }
          fm.lastBody = taken;
          if (h.by && this.phase === "tournament") this.creditMercHit(h.by, taken);
          this.hurtMerc(m, taken, h.by);
          if (mods) {
            const os = this.slots.get(m.owner)!;
            os.stats.taken += taken;
            if (this.phase !== "tournament") {
              os.detail.takenMerc[m.type] = (os.detail.takenMerc[m.type] ?? 0) + taken;
              this.stageStat(os)[1] += taken;
            } else {
              const tt = this.tourTally(m.owner);
              if (tt) {
                tt.me.takenMerc[m.type] = (tt.me.takenMerc[m.type] ?? 0) + taken;
                tt.foe.dealtByType[tourType(h.srcType)] = (tt.foe.dealtByType[tourType(h.srcType)] ?? 0) + taken;
              }
            }
          }
          this.pushDamage(h.dot && h.srcType === -1 ? EVT_DMG_POISON_ALLY : EVT_DMG_ALLY, m.id, m.x, m.y, taken, m.owner); // 독 틱(dot, 병종 없음)은 보라색 숫자
          if (!h.dot && taken > 0 && (h.src as Enemy | undefined)?.boss) this.pushEvent(EVT_BOSS_HIT, m.x, m.y, h.fromAngle + Math.PI, Math.min(9999, Math.round(taken)), m.owner); // 보스 기본 공격에 맞음
          this.thorns(this.slots.get(m.owner), h, m);
          const thorn = m.type === SHIELD && skillOn(SHIELD, m.tier, 1) ? r.shield * SK.thorns : 0; // 가시 방패: 막은 피해 일부를 되돌린다
          if (thorn > 0 && this.time - (m.thornFxT ?? -9) >= 0.6) {
            m.thornFxT = this.time;
            this.pushEvent(EVT_MERC_SKILL, m.x + Math.cos(m.face) * 18, m.y + Math.sin(m.face) * 18, 0, SHIELD * 10 + 1, m.owner); // 반사 불꽃(0.6초에 한 번만)
          }
          return r.reflected + thorn;
        },
      };
      list.push(fm);
    }
    return list;
  }

  /** 주인공에게 상태이상을 건다(더 긴 쪽이 남는다). 쓰러진 주인공에게는 걸지 않는다. */
  private statusHero(s: Slot, kind: number, sec: number, mult: number): void {
    if (s.state.down || sec <= 0) return;
    if (kind === ST_STUN) s.stunT = Math.max(s.stunT ?? 0, sec);
    else if (kind === ST_ROOT) s.rootT = Math.max(s.rootT ?? 0, sec);
    else if (kind === ST_BLIND) s.blindT = Math.max(s.blindT ?? 0, sec);
    else if (kind === ST_SLOW) {
      s.slowT = Math.max(s.slowT ?? 0, sec);
      s.slowMult = Math.min(s.slowMult && s.slowT > 0 ? s.slowMult : 1, mult);
    }
  }

  private statusMerc(m: Merc, kind: number, sec: number, mult: number): void {
    if (m.respawn > 0 || sec <= 0) return;
    if (kind === ST_STUN || kind === ST_ROOT) {
      m.stunT = Math.max(m.stunT ?? 0, sec);
      m.atkT = 0;
    } else if (kind === ST_SLOW) {
      m.slowT = Math.max(m.slowT ?? 0, sec);
      m.slowMult = Math.min(m.slowMult && m.slowT > 0 ? m.slowMult : 1, mult);
    }
  }

  /** 방패 체력을 깎는다. 다 깎이면 깨지고, 일정 시간 뒤 재생된다. */
  private applyShield(f: Fighter, amount: number, broke: boolean): void {
    if (amount <= 0) return;
    f.shield = Math.max(0, f.shield - amount);
    if (broke || f.shield <= 0) {
      f.shield = 0;
      f.regenT = TUNE.SHIELD_REGEN_SEC;
      this.pushEvent(EVT_SHIELD_BREAK, f.x, f.y, f.face);
    } else {
      this.pushEvent(EVT_SHIELD_BLOCK, f.x, f.y, f.face);
    }
  }

  private regenShield(f: Fighter, max: number, dt: number): void {
    if (f.regenT <= 0) return;
    f.regenT -= dt;
    if (f.regenT <= 0) {
      f.regenT = 0;
      f.shield = max;
    }
  }

  private hurtMerc(m: Merc, amount: number, by?: Merc): void {
    if (amount <= 0) return;
    m.career.taken += amount;
    m.combatT = TUNE.MXP_COMBAT_SEC;
    this.xpMerc(m, (amount * TUNE.MXP_HURT) / (1 + TUNE.STAGE_ENEMY_DMG_GROWTH * Math.max(0, this.stage - 1))); // 버틴 만큼 경험치(기여도는 아님). 뒤 스테이지의 적은 한 방이 세므로 적 피해 배율로 나눠 "버틴 공격의 수"에 가깝게 센다
    m.hp -= amount;
    if (m.hp > 0) return;
    const owner = this.slots.get(m.owner);
    // 불사의 군단: 쓰러지는 순간 확률로 체력 절반으로 되살아난다
    if (owner && hasLegend(owner.mods, "undying", m.type) && this.rng() < LEGEND_CONST.undyingChance) {
      m.hp = Math.max(1, this.mercStats(m).hp * 0.5);
      this.pushEvent(EVT_REVIVE, m.x, m.y, 0);
      return;
    }
    this.boss.onDeath(m.x, m.y, m.type, m.owner, false); // 안개 속이면 시체가 남는다
    m.hp = 0;
    m.career.deaths++;
    m.streak = 0; // 연속 생존이 끊긴다
    m.streakMerit = 0;
    if (this.phase !== "tournament" && !TUNE.LV_MODE) m.xp *= 1 - TUNE.MXP_DEATH_LOSS; // 쓰러지면 모은 경험치 일부를 잃는다(토너먼트 제외)
    if (by && this.phase === "tournament") {
      by.career.kills++; // 토너먼트: 상대 용병을 쓰러뜨렸다
      this.meritMerc(by, this.killMerit(this.mercStats(m).hp));
    }
    m.ammo = this.mercQuiver(m); // 쓰러졌다 돌아오면 전통이 가득 찬다
    m.reloadT = 0;
    m.respawn = MERC_RESPAWN_SEC[m.type]! * (1 + TIER_RESPAWN_EXTRA * m.tier) * respawnTimeMult(owner ? mstat(owner.mods, m.type, "respawn") : 0) * (this.phase === "tournament" ? TUNE.TOURNAMENT_RESPAWN_MULT : 1);
    if (TUNE.REVIVE_PAY && this.phase !== "tournament") m.respawn = REVIVE_HOLD; // 저절로 일어나지 않는다: 금화를 내면 일어난다(revive)
    if (owner) {
      owner.stats.mercDeaths++;
      if (this.phase !== "tournament") {
        owner.detail.mercDeaths[m.type] = (owner.detail.mercDeaths[m.type] ?? 0) + 1;
        this.stageStat(owner)[3]++;
      } else {
        const tt = this.tourTally(m.owner);
        if (tt) tt.me.mercDeaths[m.type] = (tt.me.mercDeaths[m.type] ?? 0) + 1;
      }
      this.noteDeath(owner);
    }
    m.atkT = 0;
  }

  /** 짧은 시간에 여럿이 쓰러지면 사기가 꺾여 모든 용병이 공포에 질려 잠깐 도망친다 */
  private noteDeath(owner: Slot): void {
    if (this.phase === "tournament") return; // 토너먼트에서는 사기가 꺾이지 않는다
    owner.deaths.push(this.time);
    owner.deaths = owner.deaths.filter((t) => this.time - t <= SHAKEN_WINDOW_SEC);
    // 큰 부대가 짧은 시간에 크게 무너졌을 때만(작은 부대나 직후 재발 제외)
    const army = this.countMercs(owner.state.id);
    if (army >= SHAKEN_MIN_ARMY && owner.state.shaken <= 0 && owner.shakenGrace <= 0 && owner.deaths.length >= Math.max(SHAKEN_DEATHS, Math.ceil(army * SHAKEN_FRAC))) {
      owner.state.shaken = TUNE.SHAKEN_SEC;
      owner.deaths = [];
    }
  }

  /** 기병의 속도: 움직이면 최대 속도를 향해 점점 오르고, 멈추면 줄어든다 */
  private updateMomentum(f: Fighter, moved: boolean, dt: number): void {
    f.momentum = moved ? Math.min(1, f.momentum + dt / TUNE.CAV_RAMP_SEC) : Math.max(0, f.momentum - dt / CAV_DECAY_SEC);
  }

  /** 용병 AI가 보는 대상: 일반 전투에서는 적, 토너먼트에서는 상대 선수의 주인공·용병 */
  private enemyTargets(): Target[] {
    const out: Target[] = [];
    for (const e of this.enemies.values()) {
      if (ghostHidesAggro(e.ghost)) continue; // 은신(투명 50% 이하)한 적은 용병이 조준하지 못한다
      out.push({ x: e.x, y: e.y, r: radiusOf(e), type: e.type, face: e.face, shield: e.shield, ranged: ENEMY_STATS[e.type]!.ranged, id: e.id, hero: false, hpFrac: Math.max(0, e.hp) / e.maxHp });
    }
    return out;
  }

  private duelTargets(owner: number, all: Friendly[]): Target[] {
    const out: Target[] = [];
    for (const f of this.duelFoes(owner, all)) {
      if (f.merc) {
        out.push({ x: f.x, y: f.y, r: f.radius, type: f.merc.type, face: f.merc.face, shield: f.merc.shield, ranged: MERC_STATS[f.merc.type]!.ranged, id: f.merc.id, hero: false, hpFrac: Math.max(0, f.merc.hp) / this.mercStats(f.merc).hp });
      } else {
        const sl = this.slots.get(f.ownerId)!;
        if (ghostHidesAggro(sl.ghost)) continue; // 은신한 상대 주인공은 용병이 노리지 못한다
        out.push({ x: f.x, y: f.y, r: f.radius, type: NO_TYPE, face: sl.state.aim, shield: 0, ranged: WEAPONS[sl.state.weapon]!.ranged, id: -f.ownerId, hero: true, hpFrac: Math.max(0, sl.state.hp) / sl.state.maxHp });
      }
    }
    return out;
  }

  /** 같은 편(주인공 + 살아 있는 용병). 검방병·창병이 지킬 대상을 고를 때 쓴다 */
  private allyList(owner: number): Ally[] {
    const out: Ally[] = [];
    const sl = this.slots.get(owner);
    if (sl && !sl.state.down && !sl.away) out.push({ x: sl.state.x, y: sl.state.y, type: NO_TYPE, hero: true, id: -owner });
    for (const m of this.mercs.values()) if (m.owner === owner && m.respawn <= 0) out.push({ x: m.x, y: m.y, type: m.type, hero: false, id: m.id });
    return out;
  }

  /** 실제로 따르는 진형 모드: 보호 진형에서 기병·둔기병은 자유롭게 싸우므로(프리롤) 돌격처럼, 나머지는 기본처럼 움직인다 */
  private effStance(owner: Slot | undefined, type: number): number {
    const v = owner?.stances[type] ?? STANCE_DEFEND;
    if (v === STANCE_SPREAD) return STANCE_DEFEND; // 산개는 기본 진형처럼 싸우되 자리만 넓게 흩어진다
    return v === STANCE_PROTECT ? (type === CAVALRY || type === BLUNT ? STANCE_ASSAULT : STANCE_DEFEND) : v;
  }

  /** 진형 자리에서 벗어나 적을 쫓을 수 있는 거리: 돌격 진형이면 훨씬 멀리까지 쫓는다 */
  private leashOf(st: UnitStats, type: number, owner: Slot | undefined): number {
    const assault = this.effStance(owner, type) === STANCE_ASSAULT;
    return st.leash * (assault ? (type === CAVALRY ? ASSAULT_LEASH_MULT_CAVALRY : TUNE.ASSAULT_LEASH_MULT) : type === CAVALRY ? 1 : TUNE.DEFEND_LEASH_MULT);
  }

  /** 용병 급여: 성장·보스 단계에서 PAY_INTERVAL초마다 살아 있는 용병 몫을 낸다. 못 내면 사기가 꺾여 공격력이 줄고, 계속 못 내면 높은 단계 용병부터 떠난다. */
  /** 살아 있는 용병 한 명의 급여: 단계제는 통솔력 비용 x PAY_PER_COST, 레벨제는 비용 x PAY_LV_BASE x (1 + 레벨 x PAY_LV + 승급 단계 x PAY_TIER) */
  private mercSalary(m: Merc): number {
    if (!TUNE.LV_MODE) return unitCost(m.type, m.tier) * TUNE.PAY_PER_COST;
    return unitCost(m.type, m.tier) * TUNE.PAY_LV_BASE * (1 + TUNE.PAY_LV * mercLevel(m.xp) + TUNE.PAY_TIER * m.tier);
  }
  /** 지금 주는 급여 총액(살아 있는 용병만) */
  mercPayrollNow(ownerId: number): number {
    let salary = 0;
    for (const m of this.mercs.values()) if (m.owner === ownerId && m.respawn <= 0) salary += this.mercSalary(m);
    return Math.ceil(salary - 1e-9);
  }
  private stepPayroll(dt: number): void {
    const running = this.phase === "grow" || this.phase === "boss";
    for (const sl of this.slots.values()) {
      const st = sl.state;
      let salary = 0;
      salary = this.mercPayrollNow(st.id);
      st.salary = salary;
      if (!running || (TUNE.LV_MODE ? TUNE.PAY_LV_BASE : TUNE.PAY_PER_COST) <= 0 || this.countMercs(st.id) === 0) {
        st.payT = 0;
        if (this.countMercs(st.id) === 0) st.unpaid = 0;
        continue;
      }
      if (st.payT <= 0) st.payT = TUNE.PAY_INTERVAL;
      st.payT -= dt;
      if (st.payT > 0) continue;
      st.payT = TUNE.PAY_INTERVAL;
      if (salary <= 0) continue;
      if (st.gold >= salary) {
        st.gold -= salary;
        st.unpaid = 0;
        this.pushEvent(EVT_PAY, st.x, st.y, 0, salary, st.id);
        continue;
      }
      this.pushEvent(EVT_PAY, st.x, st.y, 1, salary, st.id);
      st.unpaid++;
      if (st.unpaid > TUNE.UNPAID_QUIT) this.quitOneMerc(st.id);
    }
  }

  /** 급여를 못 받은 용병 한 명이 용병단을 떠난다(가장 높은 단계 먼저, 환급 없음). */
  /** 토너먼트에서 용병이 상대에게 준 피해를 전적에 넣고 공헌 점수를 준다 */
  private creditMercHit(by: Merc, dealt: number): void {
    by.career.dealt += dealt;
    this.meritMerc(by, dealt);
  }

  /** 용병이 떠나기 전에 전적을 남긴다(결과 화면용) */
  private logMerc(m: Merc, active: boolean): ResultMerc {
    return { ...m.career, num: m.num, nameId: m.nameId, type: m.type, tier: m.tier, active };
  }
  private retireMerc(m: Merc): void {
    this.slots.get(m.owner)?.mercLog.push(this.logMerc(m, false));
    this.mercs.delete(m.id);
  }

  private quitOneMerc(owner: number): void {
    let pick: Merc | null = null;
    for (const m of this.mercs.values()) {
      if (m.owner !== owner) continue;
      if (!pick || m.tier > pick.tier || (m.tier === pick.tier && m.paid > pick.paid)) pick = m;
    }
    if (!pick) return;
    this.retireMerc(pick);
    this.pushEvent(EVT_QUIT, pick.x, pick.y, pick.tier, pick.type, owner);
  }

  private sitT = 0;
  /** 성격의 상황 효과: 0.4초마다 용병마다 주변을 읽고, 켜진 규칙의 수치를 합쳐 둔다(능력치·받는 피해 계산이 가져다 쓴다) */
  private stepSituations(dt: number): void {
    this.sitT -= dt;
    if (this.sitT > 0) return;
    this.sitT = SIT_STEP;
    const duel = this.phase === "tournament";
    const foes = duel ? null : [...this.enemies.values()];
    for (const m of this.mercs.values()) {
      const pers = this.persona(m);
      if (!pers.sit || m.respawn > 0) {
        m.sit = undefined;
        m.sitCode = 0;
        continue;
      }
      let ne = 0;
      let elite = false;
      let shield = false;
      if (foes) {
        for (const e of foes) {
          const d = Math.hypot(e.x - m.x, e.y - m.y);
          if (d <= SIT_RADIUS.enemy + radiusOf(e)) ne++;
          if ((e.elite || e.boss) && d <= SIT_RADIUS.elite) elite = true;
          if (e.shield > 0 && d <= SIT_RADIUS.shield) shield = true;
        }
      } else {
        for (const f of this.duelFoes(m.owner)) if (Math.hypot(f.x - m.x, f.y - m.y) <= SIT_RADIUS.enemy + f.radius) ne++;
      }
      let na = 0;
      for (const o of this.mercs.values()) if (o !== m && o.owner === m.owner && o.respawn <= 0 && Math.hypot(o.x - m.x, o.y - m.y) <= SIT_RADIUS.ally) na++;
      const ctx: SitCtx = { enemies: ne, allies: na, hpFrac: Math.min(1, m.hp / Math.max(1, this.mercStats(m).hp)), elite, shield, homeDist: m.homeDist ?? 0 };
      let merged: SitMods | undefined;
      let code = 0;
      let up = false;
      let down = false;
      pers.sit.forEach((rule, i) => {
        if (!SIT_COND[rule.when].test(ctx)) return;
        merged ??= {};
        for (const k of Object.keys(rule.mods) as (keyof SitMods)[]) merged[k] = (merged[k] ?? 0) + rule.mods[k]!;
        if (!code) code = rule.good ? i + 1 : -(i + 1);
        if (rule.good) up = true;
        else down = true;
      });
      m.sit = merged;
      m.sitCode = code;
      if (up) m.career.sitUp += SIT_STEP;
      if (down) m.career.sitDown += SIT_STEP;
    }
  }

  private auraT = 0;
  /** 병종별 최대 회전 속도(rad/s): 방패·둔기는 느리고 기병은 빠르다 */
  private turnRate(type: number): number {
    return type === CAVALRY ? TUNE.TURN_FAST : type === SHIELD || type === BLUNT ? TUNE.TURN_SLOW : TUNE.TURN_MID;
  }

  /** 용병·적의 몸 방향(face)을 최대 회전 속도로 제한한다. AI가 정한 새 방향을 목표로 삼아 조금씩 따라간다(공격 방향은 따로라 그대로). 보스는 스킬이 방향을 정하므로 제외 */
  private limitFaces(dt: number): void {
    if (!TUNE.TURN_LIMIT) return;
    const lim = (o: { face: number } & { faceSet?: number; faceGoal?: number }, rate: number) => {
      if (o.faceSet === undefined || !Number.isFinite(o.face)) {
        o.faceSet = o.face;
        return;
      }
      if (o.face !== o.faceSet) o.faceGoal = o.face; // AI가 새 방향을 정했다
      const goal = o.faceGoal ?? o.face;
      const d = angleDiff(goal, o.faceSet);
      const step = rate * dt;
      const nf = Math.abs(d) <= step ? goal : o.faceSet + Math.sign(d) * step;
      o.face = o.faceSet = Math.atan2(Math.sin(nf), Math.cos(nf));
    };
    for (const m of this.mercs.values()) if (m.respawn <= 0) lim(m, this.turnRate(m.type));
    for (const e of this.enemies.values()) if (!e.boss) lim(e, this.turnRate(e.type));
  }

  /** 주인공 조준 방향: 마우스가 가리키는 쪽으로 최대 회전 속도로 돈다(TURN_HERO) */
  private heroAim(s: Slot, dt: number): number {
    const want = s.input.aim;
    if (!TUNE.TURN_LIMIT || !TUNE.TURN_HERO || !Number.isFinite(want)) return want;
    const cur = s.aimSet ?? s.state.aim;
    const d = angleDiff(want, cur);
    const step = this.turnRate(WEAPONS[s.state.weapon]!.type) * dt;
    const nf = Math.abs(d) <= step ? want : cur + Math.sign(d) * step;
    s.aimSet = Math.atan2(Math.sin(nf), Math.cos(nf));
    return s.aimSet;
  }

  private stepMercs(dt: number): void {
    const alive = new Map<number, number>();
    for (const m of this.mercs.values()) {
      if ((m.hasteT ?? 0) > 0) m.hasteT = Math.max(0, m.hasteT! - dt);
      if ((m.combatT ?? 0) > 0) {
        m.combatT = Math.max(0, m.combatT! - dt);
        if (m.respawn <= 0) {
          m.streak = (m.streak ?? 0) + dt; // 싸우는 동안 연속 생존 시간이 쌓인다
          if (m.streak > m.career.bestStreak) m.career.bestStreak = m.streak;
        }
      }
      if (m.respawn > 0) continue;
      alive.set(m.owner, (alive.get(m.owner) ?? 0) + 1);
      m.career.alive += dt;
    }
    this.stepSituations(dt);
    this.auraT -= dt;
    if (this.auraT <= 0) {
      // 성격 "늙은": 곁(AURA_RADIUS 안)의 같은 주인 용병들이 공격력 보너스를 받는다(0.4초마다 갱신)
      this.auraT = 0.4;
      const olds: Merc[] = [];
      for (const m of this.mercs.values()) {
        m.auraDmg = 0;
        if (m.respawn <= 0 && this.persona(m).auraDmg) olds.push(m);
      }
      for (const o of olds) {
        const bonus = this.persona(o).auraDmg!;
        for (const m of this.mercs.values()) {
          if (m === o || m.owner !== o.owner || m.respawn > 0) continue;
          if (Math.hypot(m.x - o.x, m.y - o.y) <= AURA_RADIUS && bonus > (m.auraDmg ?? 0)) m.auraDmg = bonus;
        }
      }
    }
    for (const sl of this.slots.values()) {
      sl.state.swarm = Math.min(SWARM_MAX, (alive.get(sl.state.id) ?? 0) * SWARM_PER_MERC);
      if (sl.state.shaken > 0) {
        sl.state.shaken = Math.max(0, sl.state.shaken - dt);
        if (sl.state.shaken === 0) sl.shakenGrace = SHAKEN_GRACE_SEC;
      } else sl.shakenGrace = Math.max(0, sl.shakenGrace - dt);
    }
    this.stepPayroll(dt);
    // 병종별 지시: 시간이 다하면 풀리고, 공격 지시는 쫓던 적이 있으면 그 적의 위치를 따라간다(죽었으면 곧 풀린다)
    for (const sl of this.slots.values()) {
      for (const t of UNIT_TYPES) {
        const o = sl.orders[t];
        if (!o) continue;
        o.left -= dt;
        if (o.left <= 0 || (sl.queue[t]!.length > 0 && this.orderDone(sl, t))) {
          sl.orders[t] = null;
          this.advanceQueue(sl, t); // 연속 명령: 이 지시가 끝났으면 다음 명령을 이어서
          continue;
        }
        if (o.kind === 0 && this.phase !== "tournament") {
          // 공격 지시: 무리의 움직임을 따라 지점을 옮기고(한 마리를 쫓지 않는다), 무리가 다 사라지면 곧 풀린다
          let sx = 0;
          let sy = 0;
          let n = 0;
          for (const e of this.enemies.values()) {
            if (Math.hypot(e.x - o.x, e.y - o.y) > TUNE.ORDER_GROUP_RADIUS * 1.4) continue;
            sx += e.x;
            sy += e.y;
            n++;
          }
          if (n > 0) {
            o.x += (sx / n - o.x) * 0.2;
            o.y += (sy / n - o.y) * 0.2;
          } else o.left = Math.min(o.left, 1.5);
        }
      }
    }
    const slotsByOwner = new Map<number, Map<number, [number, number]>>();
    for (const owner of this.slots.keys()) slotsByOwner.set(owner, this.formationSlots(owner));
    // 토너먼트에서는 상대 선수의 주인공·용병이 대상이다(경기 중인 선수의 용병만 움직인다)
    const duel = this.phase === "tournament";
    const fighting = duel && this.tour?.step === "fight";
    const enemyT = duel ? [] : this.enemyTargets();
    const all = fighting ? this.collectFriendlies() : [];
    const foeCache = new Map<number, Target[]>();
    const gateSiege = this.siege;
    const gateAlive = !duel && this.phase === "boss" && !!gateSiege && !gateSiege.open && !gateSiege.hall && this.boss.hazards.some((h) => h.kind === HZ_GATE && h.t > 0);
    const allyCache = new Map<number, Ally[]>();

    for (const m of this.mercs.values()) {
      const st0 = this.mercStats(m);
      const st = (m.slowT ?? 0) > 0 ? { ...st0, speed: st0.speed * (m.slowMult ?? 0.6) } : st0; // 둔화 중에는 느리다
      const ownerSlot = this.slots.get(m.owner);
      if (ownerSlot && ownerSlot.restTent > 0) {
        // 주인이 텐트에서 쉬는 동안: 용병도 안에서 쉰다(체력이 차고, 쓰러진 용병은 더 빨리 일어난다)
        const tent = this.tents.get(ownerSlot.restTent);
        if (tent) {
          m.x = tent.x;
          m.y = tent.y;
        }
        m.atkT = 0;
        if (m.respawn >= REVIVE_HOLD) {
          // 금화를 내야 일어나는 용병은 텐트에서도 기다린다
        } else if (m.respawn > 0) {
          m.respawn = Math.max(0, m.respawn - dt * TENT.respawnBoost);
          if (m.respawn === 0) {
            m.hp = st.hp;
            m.shield = st.shield;
            m.regenT = 0;
            m.momentum = 0;
            m.cd = 0;
          }
        } else {
          const hb = m.hp;
          m.hp = Math.min(st.hp, m.hp + st.hp * TENT.healPerSec * dt);
          this.healPop(m.id, m.x, m.y, m.hp - hb, m.owner);
        }
        continue;
      }
      if (m.respawn > 0) {
        if (m.respawn >= REVIVE_HOLD) continue; // 금화를 내야 일어난다(revive)
        // 토너먼트에서도 쓰러진 용병은 되살아난다(경기 중에는 부활 시간이 TOURNAMENT_RESPAWN_MULT배로 짧다)
        m.respawn = Math.max(0, m.respawn - dt);
        if (m.respawn === 0) this.reviveMerc(m, ownerSlot);
        continue;
      }
      const tmode = duel ? this.tourMode() : null;
      if (duel && (!(fighting && this.isFighter(m.owner)) || tmode === TOUR_DUEL)) continue; // 일기토에서는 용병이 움직이지 않는다
      if (m.slowT) m.slowT = Math.max(0, m.slowT - dt);
      if (m.stunT && m.stunT > 0) {
        m.stunT -= dt; // 기절·속박: 움직이지도 공격하지도 못한다
        m.atkT = 0;
        continue;
      }
      this.regenShield(m, st.shield, dt);
      const regen = ownerSlot ? mstat(ownerSlot.mods, m.type, "regen") : 0;
      if (regen > 0) {
        const hb = m.hp;
        m.hp = Math.min(st.hp, m.hp + st.hp * regen * dt);
        this.healPop(m.id, m.x, m.y, m.hp - hb, m.owner);
      }
      m.cd = Math.max(0, m.cd - dt);
      if ((m.reloadT ?? 0) > 0) {
        // 궁병 용병 장전 중: 쏘지 못하지만(재사용 대기를 남은 장전 시간만큼 묶는다) 움직일 수 있다
        m.reloadT = Math.max(0, m.reloadT! - dt);
        if (m.reloadT === 0) m.ammo = this.mercQuiver(m);
        else m.cd = Math.max(m.cd, m.reloadT);
      }

      // 공포: 사기가 꺾인 동안 모든 용병이 싸우지 않고 적에게서 멀어지는 쪽으로 도망친다(주문·공격 준비도 끊긴다)
      if (!duel && ownerSlot && ownerSlot.state.shaken > 0 && !this.persona(m).fearImmune) {
        m.atkT = 0;
        m.evadeT = 0;
        m.intent = INTENT.FEAR;
        this.mercFlee(m, st, dt);
        continue;
      }

      m.intent = 0;
      m.intentArg = -1;
      if (m.atkT > 0) {
        m.intent = INTENT.ATTACK;
        m.intentArg = this.typeAlong(m, enemyT);
        if (m.type === MAGE && !duel) this.steerMeteor(m, st, dt); // 주문을 외우는 동안 가장 빽빽한 곳으로 낙하 지점을 옮긴다
        m.atkT -= dt;
        if (m.atkT <= 0) {
          m.atkT = 0;
          m.cd = st.cooldown;
          this.resolveMercAttack(m, st);
        }
        continue; // 예비 동작 중에는 움직이지 못한다
      }

      let targets = enemyT;
      if (duel) {
        targets = foeCache.get(m.owner) ?? this.duelTargets(m.owner, all);
        foeCache.set(m.owner, targets);
      } else if (gateAlive && m.type !== ARCHER && m.type !== MAGE) {
        // 공성전: 근접 용병은 성문도 목표로 삼는다(졸개·수비병만 쫓고 성문은 안 치던 문제). 성문 앞면에서 용병과 가장 가까운 점을 겨눈다
        targets = [...enemyT, { x: Math.max(GATE_X - SIEGE.gateHalf, Math.min(GATE_X + SIEGE.gateHalf, m.x)), y: GATE_Y + 30, r: 26, type: NO_TYPE, face: Math.PI / 2, shield: 0, ranged: false, id: -1, hero: false, hpFrac: 1 }];
      }
      let allies = allyCache.get(m.owner);
      if (!allies) {
        allies = this.allyList(m.owner);
        allyCache.set(m.owner, allies);
      }
      let home = slotsByOwner.get(m.owner)?.get(m.id) ?? [m.x, m.y];
      let leash = this.leashOf(st, m.type, ownerSlot) * (1 + (this.persona(m).leash ?? 0)); // 떠돌이는 진형에서 더 멀리 쫓는다
      let assault = this.effStance(ownerSlot, m.type) === STANCE_ASSAULT;
      const trueAssault = ownerSlot?.stances[m.type] === STANCE_ASSAULT; // 보호 진형에서 자유롭게 싸우는 병종은 해당하지 않는다
      if (trueAssault && m.type === CAVALRY) leash = 1e6; // 돌격 진형: 기병은 주인공과의 거리와 상관없이 쫓는다
      let gateFree = false; // 공성전: 근처(280px)에 졸개·수비병이 없으면 근접 용병은 성문을 치러 간다
      if (gateAlive && m.type !== ARCHER && m.type !== MAGE) {
        gateFree = true;
        for (const t of enemyT) if (Math.hypot(t.x - m.x, t.y - m.y) < 280) { gateFree = false; break; }
      }
      if (duel && tmode === TOUR_MERCS) {
        leash = 1e6; // 용병전: 주인공이 제자리에 있으므로 용병이 스스로 적진으로 나가 싸운다
        assault = true;
      }
      let guard = this.effStance(ownerSlot, m.type) === STANCE_DEFEND;
      let fort = ownerSlot?.stances[m.type] === STANCE_PROTECT && m.type !== CAVALRY && m.type !== BLUNT; // 보호 진형 도형 안팎의 자리를 지킨다
      const rawOrd = m.type === CAVALRY ? null : ownerSlot?.orders[m.type];
      const rawCav = m.type === CAVALRY ? ownerSlot?.orders[CAVALRY] ?? null : null;
      const ignoring = !!(rawOrd ?? rawCav) && !duel && this.ignoresOrder(m, (rawOrd ?? rawCav)!.seq); // 성격: 새 지시를 무시하기도 한다(상한 30%)
      const ord = ignoring ? null : rawOrd;
      if (ord) {
        // 지시를 받은 병종: 지시 지점이 새 "자리"가 된다(이동이면 그 둘레에 흩어져 서고 가까운 적과 싸우며, 공격이면 그 일대의 적을 쫓는다)
        if (ord.kind === 1) {
          const ang = m.id * 2.399;
          const rr = 20 + (m.id % 5) * 16;
          home = [clampToWorld(ord.x + Math.cos(ang) * rr, 24), clampToWorld(ord.y + Math.sin(ang) * rr, 24)];
          leash = TUNE.MOVE_ENGAGE_RADIUS;
          assault = false;
        } else {
          home = [ord.x, ord.y];
          leash = CHARGE_TARGET_RADIUS;
          assault = true;
        }
        guard = false;
        fort = false;
      }
      const c: AiCtx = {
        m,
        st,
        dt,
        targets,
        allies,
        home,
        homeDist: Math.hypot(home[0] - m.x, home[1] - m.y),
        owner: ownerSlot,
        leash,
        assault,
        guard,
        fort,
        widthMult: boxWidthMult(m.type, st.arc),
      };
      m.homeDist = c.homeDist;
      const ordNow = ignoring || m.type === CAVALRY ? null : ownerSlot?.orders[m.type] ?? null;
      c.ignoreOrders = ignoring;
      const px0 = m.x;
      const py0 = m.y;
      if (!duel && this.danger.length > 0 && !ordNow) {
        // 보스의 위험 구역(예고 모양·불길·고리)에 걸쳐 있으면 하던 일보다 먼저 벗어난다(우클릭 지시는 그대로 따른다)
        const esc = this.dangerEscape(m.x, m.y, st.radius, m.id);
        if (esc) {
          m.x += esc[0] * st.speed * 1.15 * dt;
          m.y += esc[1] * st.speed * 1.15 * dt;
          if (this.dbgOn) this.dbg.push([4, Math.round(m.x), Math.round(m.y), 0, 0]);
          m.intent = INTENT.DANGER;
          continue;
        }
      }
      {
        // 성격: 체력이 낮으면 잠깐 진형으로 물러난다(지시를 받았거나 토너먼트 중이면 그대로 싸운다)
        const rh = this.persona(m).retreatHp;
        m.retreatCd = Math.max(0, (m.retreatCd ?? 0) - dt);
        if (rh && !duel && !ordNow) {
          if ((m.retreatT ?? 0) > 0) {
            m.retreatT = m.retreatT! - dt;
            this.moveToward(m, home[0], home[1], st.speed * 1.1, dt, 8);
            m.intent = INTENT.RETURN;
            continue;
          }
          if (m.retreatCd <= 0 && m.hp < this.mercStats(m).hp * rh) {
            m.retreatT = RETREAT_SEC;
            m.retreatCd = RETREAT_COOLDOWN;
          }
        } else m.retreatT = 0;
      }
      if (m.cmd && !duel) {
        m.cmd.left -= dt;
        if (m.cmd.left <= 0) m.cmd = undefined;
        else if (this.runMercCmd(m, m.cmd, c)) continue;
      }
      if (ordNow) {
        c.ordered = true;
        this.aiOrdered(c, ordNow); // 우클릭 지시는 어떤 병종 AI(아군 지키기·물러나기·진형 복귀)보다 앞선다
      } else if (gateFree) {
        this.aiGate(c); // 성문 앞으로 가서 성문을 친다
      } else if (m.type !== CAVALRY && (trueAssault || (duel && (m.type === ARCHER || m.type === MAGE)))) {
        c.ordered = true;
        this.aiAssault(c); // 돌격 진형: 주인공과의 거리와 상관없이 가장 가까운 적에게 곧장 달려가 친다. 용병전(토너먼트)에서도 모든 용병이 이렇게 싸운다(궁병·마법사가 주인공 곁에서 안 떠나고 물러나기만 하던 문제)
      } else if (m.type !== CAVALRY && m.type !== MAGE && this.autoStrike(c)) {
        // 사거리 안에 적이 있으면 진형·지키기 동작보다 먼저 때린다
      } else {
        switch (m.type) {
          case CAVALRY: this.aiCavalry(c); break;
          case SHIELD: this.aiShield(c); break;
          case ARCHER: this.aiArcher(c); break;
          case BLUNT: this.aiBlunt(c); break;
          case MAGE: this.aiMage(c); break;
          default: this.aiSpear(c);
        }
      }
      if (!m.intent) m.intent = this.inferIntent(m, c, ordNow, trueAssault, Math.hypot(m.x - px0, m.y - py0) > 0.5);
      if ((m.ignoreT ?? 0) > 0) m.ignoreT = Math.max(0, m.ignoreT! - dt);
      if ((ignoring || (m.ignoreT ?? 0) > 0) && m.intent !== INTENT.ATTACK && m.intent !== INTENT.DANGER && m.intent !== INTENT.FEAR) m.intent = INTENT.IGNORE; // "내 방식대로 할 거야"
      if (duel) {
        const r = Math.hypot(m.x, m.y);
        if (r > TOURNAMENT_ARENA_RADIUS) {
          m.x *= TOURNAMENT_ARENA_RADIUS / r;
          m.y *= TOURNAMENT_ARENA_RADIUS / r;
        }
      }
      if (m.type === CAVALRY) this.cavBump(m, st, duel ? this.duelFoes(m.owner, all) : null, m.x - px0, m.y - py0); // 달리다 부딪히면 속도를 잃고 피해를 준다
    }
  }

  /** 용병이 겨눈 방향(atkAng)에 있는 적의 병종(머리 위 표시용). 없으면 -1 */
  private typeAlong(m: Merc, targets: readonly Target[]): number {
    let best = -1;
    let bd = 400;
    for (const t of targets) {
      if (t.type < 0) continue;
      const d = Math.hypot(t.x - m.x, t.y - m.y);
      if (d >= bd || Math.abs(angleDiff(Math.atan2(t.y - m.y, t.x - m.x), m.atkAng)) > 0.4) continue;
      bd = d;
      best = t.type;
    }
    return best;
  }

  private goals = new WeakMap<object, [number, number]>();
  /** AI가 따로 정하지 않은 틱의 의도를 상태에서 읽어 낸다(머리 위 표시용) */
  private inferIntent(m: Merc, c: AiCtx, ord: { kind: number } | null, trueAssault: boolean, moved: boolean): number {
    if (m.atkT > 0) return INTENT.ATTACK;
    const cord = m.type === CAVALRY && !c.ignoreOrders ? c.owner?.orders[CAVALRY] ?? null : null; // 기병의 지시는 기병 AI가 따로 처리한다
    if (ord || cord) return (ord ?? cord)!.kind === 1 ? INTENT.ORDER_MOVE : INTENT.ORDER_ATTACK;
    if (m.type === CAVALRY && m.evadeT > 0) return INTENT.EVADE;
    if (trueAssault && (moved || c.targets.length > 0)) return INTENT.CHARGE;
    if (moved) {
      const g = this.goals.get(m);
      if (g && Math.hypot(g[0] - c.home[0], g[1] - c.home[1]) > 60) {
        // 진형 자리가 아닌 곳(적)으로 가는 중: 그 지점에 있는 적의 병종을 알린다
        let bd = 70;
        for (const t of c.targets) {
          const d = Math.hypot(t.x - g[0], t.y - g[1]);
          if (d < bd && t.type >= 0) {
            bd = d;
            m.intentArg = t.type;
          }
        }
        return INTENT.CHASE;
      }
      return INTENT.RETURN;
    }
    return c.guard ? INTENT.GUARD : INTENT.HOLD;
  }

  // --- 병종별 역할 AI ---------------------------------------------------------------
  // 기본 진형: 주인공 곁 진형 자리를 지키며 그 둘레의 적과 싸운다. 돌격 진형: 대열이 앞으로 나가 더 멀리 쫓는다.
  // 검방병은 취약한 아군을 지키고, 궁병은 최대 사거리 근처에서 방패 정면을 피해 쏘고, 기병은 측면·후면에서 궁병·둔기병을 노리고,
  // 둔기병은 검방병을 먼저 노리고, 창병은 적 기병을 주시하며 아군을 덮는다.

  /** 지키는 아군(ward)과 위협(threat)을 잇는 선 위의 지점: 둘 사이의 중간쯤(GUARD_MID_FRAC)에 서되, 아군에 너무 붙지는 않는다. 위협이 다가올수록 그 지점도 앞으로 좁혀 온다. */
  private guardPoint(ward: { x: number; y: number }, tx: number, ty: number, minDist: number): [number, number] {
    const d = Math.hypot(tx - ward.x, ty - ward.y) || 1;
    const g = Math.min(d, Math.max(minDist, d * TUNE.GUARD_MID_FRAC));
    return [ward.x + ((tx - ward.x) / d) * g, ward.y + ((ty - ward.y) / d) * g];
  }

  /** 공포에 질린 용병: 가까운 적들(가까울수록 크게)에게서 멀어지는 방향으로 달아난다 */
  private mercFlee(m: Merc, st: UnitStats, dt: number): void {
    let vx = 0;
    let vy = 0;
    for (const e of this.enemies.values()) {
      const dx = m.x - e.x;
      const dy = m.y - e.y;
      const d = Math.hypot(dx, dy);
      if (d > 500) continue;
      const w = 1 / (d + 40);
      vx += (dx / (d || 1)) * w;
      vy += (dy / (d || 1)) * w;
    }
    const l = Math.hypot(vx, vy);
    if (l < 1e-9) return; // 주위에 적이 없으면 그 자리에서 숨을 고른다
    const sp = st.speed * TUNE.SHAKEN_FLEE_SPEED;
    m.x = clampToWorld(m.x + (vx / l) * sp * dt, st.radius);
    m.y = clampToWorld(m.y + (vy / l) * sp * dt, st.radius);
    m.face = Math.atan2(vy, vx);
  }

  /** 몸이 바라보는 방향 앞쪽 TURN_ATK_ARC도 안에 목표가 있는가. 아니면 그쪽으로 돌도록 방향만 정해 두고 false(공격은 돈 뒤에) */
  private inStrikeArc(o: { face: number; faceSet?: number; type: number }, ang: number): boolean {
    if (!TUNE.TURN_LIMIT || TUNE.TURN_ATK_ARC <= 0 || o.type === MAGE) return true;
    const body = o.faceSet ?? o.face;
    if (Math.abs(angleDiff(ang, body)) <= (TUNE.TURN_ATK_ARC * Math.PI) / 360) return true;
    o.face = ang; // 새 목표 방향: 제한된 속도로 돈다
    return false;
  }

  private startAttack(m: Merc, st: UnitStats, ang: number): void {
    if (!this.inStrikeArc(m as Merc & { faceSet?: number }, ang)) return;
    m.atkT = st.windup;
    m.atkAng = ang;
    m.face = ang;
  }

  /** 진형 자리로 돌아간다. 멀리 떨어졌다면 따라붙도록 더 빨리 움직인다. 대열은 주인공이 바라보는 쪽을 향한다. */
  private aiGoHome(c: AiCtx): void {
    // 멀어질수록 빨리 따라붙는다(주인공이 달려도 대열이 뒤처지지 않게)
    const speed = c.homeDist > 120 ? c.st.speed * Math.min(TUNE.CATCHUP_MAX, 1 + c.homeDist / 160) : c.st.speed;
    this.moveToward(c.m, c.home[0], c.home[1], speed, c.dt, 4);
    if (c.owner) c.m.face = c.owner.facing;
  }

  /** 주인공 호위 중에 주인공 둘레의 위협인가(진형 자리에서 멀어도 막으러 나선다) */
  private threatensHero(c: AiCtx, t: { x: number; y: number }): boolean {
    return c.guard && !!c.owner && !c.owner.state.down && Math.hypot(t.x - c.owner.state.x, t.y - c.owner.state.y) <= TUNE.GUARD_HERO_RADIUS;
  }

  /** 지킬 만한 아군: 취약도(병종별 가중치) / (1 + 거리). exclude에 든 병종은 뺀다 */
  private pickWard(c: AiCtx, exclude: readonly number[]): Ally | null {
    let ward: Ally | null = null;
    let best = -1;
    for (const a of c.allies) {
      if (exclude.includes(a.type)) continue;
      const w = (a.hero ? HERO_WARD_WEIGHT : WARD_WEIGHT[a.type] ?? 1) / (1 + Math.hypot(a.x - c.m.x, a.y - c.m.y) / 260);
      if (w > best) {
        best = w;
        ward = a;
      }
    }
    return ward;
  }

  private nearestTarget(c: AiCtx, from: { x: number; y: number }, limit: number): { t: Target; d: number } | null {
    let best: { t: Target; d: number } | null = null;
    for (const t of c.targets) {
      const d = Math.hypot(t.x - from.x, t.y - from.y);
      if (d <= limit && (!best || d < best.d)) best = { t, d };
    }
    return best;
  }

  /** 이 병종이 지금 선 자리에서 이 대상을 칠 수 있는가(창병은 직사각형 범위, 원거리는 사거리, 근접은 사거리+대상 크기) */
  private canStrike(c: AiCtx, t: Target): boolean {
    const { m, st } = c;
    if (m.type === SPEAR) return inSpearBox(m.x, m.y, Math.atan2(t.y - m.y, t.x - m.x), t.x, t.y, t.r, st.reach, c.widthMult);
    const d = Math.hypot(t.x - m.x, t.y - m.y);
    if (m.type === ARCHER) return d <= st.reach && this.arrowClear(m, t);
    return st.ranged ? d <= st.reach : d <= st.reach + t.r;
  }

  /** 화살이 바위·폐허에 막히지 않고 대상까지 가는가 */
  private arrowClear(a: { x: number; y: number }, b: { x: number; y: number }): boolean {
    return !this.terrain || this.terrain.lineClear(a.x, a.y, b.x, b.y, 3, true);
  }

  /** 궁병: 더 높은 곳(고지대 윗면)이 가까이 있으면 올라가 쏜다(높은 곳에서 아래로 쏘면 화살이 세다). 길은 moveToward가 올라가는 길로 안내한다. */
  private seekHighGround(c: AiCtx, target: Target): boolean {
    const t = this.terrain;
    const { m, st } = c;
    if (!t || t.plateaus.length === 0 || t.elevated(m.x, m.y) || c.assault || c.fort) return false;
    let best: { x: number; y: number } | null = null;
    let bd = 230;
    for (const p of t.plateaus) {
      if (!t.liveObj(p.obj)) continue;
      for (const top of p.tops) {
        const d = Math.hypot(top.x - m.x, top.y - m.y);
        if (d >= bd) continue;
        if (Math.hypot(top.x - target.x, top.y - target.y) > st.reach * 0.9) continue; // 올라가서도 쏠 수 있는 거리여야 한다
        if (Math.hypot(top.x - c.home[0], top.y - c.home[1]) > c.leash + 120) continue;
        bd = d;
        best = top;
      }
    }
    if (!best) return false;
    m.intent = INTENT.HIGH;
    this.moveToward(m, best.x, best.y, st.speed, c.dt, 18);
    return true;
  }

  /** 칠 수 있는 대상 중 병종 성향(둔기병은 방패 든 적, 창병은 기병, 궁병은 방패 정면이 아닌 적)을 반영해 가장 알맞은 것 */
  private pickStrike(c: AiCtx): Target | null {
    const { m } = c;
    let best: Target | null = null;
    let bs = Infinity;
    for (const t of c.targets) {
      if (!this.canStrike(c, t)) continue;
      let sc = Math.hypot(t.x - m.x, t.y - m.y);
      if (m.type === BLUNT && t.type === SHIELD && t.shield > 0) sc /= BLUNT_SHIELD_PREF;
      if (m.type === SPEAR && t.type === CAVALRY) sc /= 2;
      if (m.type === ARCHER) sc *= (this.frontalShield(t, m) ? 3 : 1) * (t.ranged ? 0.85 : 1);
      if (m.type === SHIELD && this.frontalShield(t, m)) sc *= 1.6;
      if (sc < bs) {
        bs = sc;
        best = t;
      }
    }
    return best;
  }

  /**
   * 사거리 안에 적이 있고 공격할 수 있으면 곧바로 친다(진형·지키기·후퇴 동작보다 먼저). 쳤으면 true.
   * 궁병은 근접 적이 몸에 거의 붙었을 때만 쏘지 않고 물러난다.
   */
  private autoStrike(c: AiCtx): boolean {
    const { m, st } = c;
    if (m.cd > 0 || m.atkT > 0) return false;
    if (m.type === ARCHER) {
      for (const t of c.targets) {
        if (t.ranged) continue;
        if (Math.hypot(t.x - m.x, t.y - m.y) < t.r + st.radius + 14) return false; // 코앞의 근접 적: 쏘지 말고 거리를 벌린다
      }
    }
    const t = this.pickStrike(c);
    if (!t) return false;
    if (m.type === BLUNT && !(t.type === SHIELD && t.shield > 0)) {
      // 둔기병은 방패 든 검방병을 먼저 노린다: 조금만 더 가면 칠 수 있는 방패병이 있으면 다른 적을 치지 않고 그쪽으로 간다(AI에 맡긴다)
      const pref = c.targets.find((q) => q.type === SHIELD && q.shield > 0 && Math.hypot(q.x - m.x, q.y - m.y) <= st.reach + q.r + 50);
      if (pref) return false;
    }
    this.startAttack(m, st, Math.atan2(t.y - m.y, t.x - m.x));
    return true;
  }

  /** 사거리에 들어오려고 목표 쪽으로 가는 거리(병종마다 적당한 거리에 선다) */
  private engageDist(c: AiCtx): number {
    const { m, st } = c;
    if (m.type === ARCHER) return st.reach * TUNE.ARCHER_REACH_FRAC;
    if (m.type === MAGE) return st.reach * 0.85;
    return st.reach * 0.6;
  }

  /** 대상에게 다가가 치는 공통 동작(우클릭 공격 지시·돌격 진형). 사거리 안이면 치고, 아니면 곧장 간다. */
  private attackMove(c: AiCtx, target: Target): void {
    const { m, st, dt } = c;
    const d = Math.hypot(target.x - m.x, target.y - m.y);
    m.face = Math.atan2(target.y - m.y, target.x - m.x);
    if (m.type === MAGE) {
      if (d <= st.reach) return this.aiMage(c);
    } else if (this.canStrike(c, target)) {
      if (m.cd <= 0) this.startAttack(m, st, m.face);
      else if (m.type === ARCHER && d > st.reach * TUNE.ASSAULT_ARCHER_FRAC + 20) this.moveToward(m, target.x, target.y, st.speed, dt, Math.max(4, st.reach * TUNE.ASSAULT_ARCHER_FRAC)); // 재사용 대기 중에도 적에게 다가간다(돌격 진형의 궁병이 주인공 곁에 서서 쏘기만 하지 않는다)
      return;
    }
    const speed = d > 300 ? st.speed * Math.min(TUNE.CATCHUP_MAX, 1.3) : st.speed;
    this.moveToward(m, target.x, target.y, speed, dt, Math.max(4, this.engageDist(c)));
  }

  /** 공성전: 성문 앞(용병과 가장 가까운 성문 앞면 점)으로 가서 성문을 친다. 졸개·수비병이 가까이 오면 평소 AI로 돌아간다. */
  private aiGate(c: AiCtx): void {
    const { m, st, dt } = c;
    const gx = Math.max(GATE_X - SIEGE.gateHalf + 8, Math.min(GATE_X + SIEGE.gateHalf - 8, m.x));
    const gy = GATE_Y + 20;
    const d = Math.hypot(gx - m.x, gy - m.y);
    m.face = Math.atan2(GATE_Y - m.y, gx - m.x);
    if (d <= st.reach * 0.7 + 14) {
      if (m.cd <= 0 && m.atkT <= 0) this.startAttack(m, st, m.face);
      return;
    }
    this.moveToward(m, gx, gy, st.speed, dt, 6);
  }

  /** 우클릭 지시(이동·공격): 최우선 명령. 다른 판단 없이 그대로 따른다. */
  private aiOrdered(c: AiCtx, ord: { kind: number; x: number; y: number }): void {
    const { m, st, dt } = c;
    if (ord.kind === 1) {
      // 이동: 지점(둘레에 흩어진 자리)으로 간다. 도착한 뒤에야 사거리 안의 적과 싸운다.
      if (c.homeDist > 18) {
        const speed = c.homeDist > 120 ? st.speed * Math.min(TUNE.CATCHUP_MAX, 1 + c.homeDist / 160) : st.speed;
        this.moveToward(m, c.home[0], c.home[1], speed, dt, 6);
        m.face = Math.atan2(c.home[1] - m.y, c.home[0] - m.x);
        return;
      }
      if (m.type === MAGE) return this.aiMage(c);
      this.autoStrike(c);
      return;
    }
    // 공격: 지시 지점 일대의 적을 쫓아 친다. 이미 사거리에 든 적이 있으면 그 적부터 친다.
    if (m.type !== MAGE && this.autoStrike(c)) return;
    let target: Target | null = null;
    let best = Infinity;
    for (const t of c.targets) {
      const dg = Math.hypot(t.x - ord.x, t.y - ord.y);
      if (dg > TUNE.ORDER_GROUP_RADIUS * 1.4) continue;
      const sc = Math.hypot(t.x - m.x, t.y - m.y) * (m.type === BLUNT && t.type === SHIELD && t.shield > 0 ? 1 / BLUNT_SHIELD_PREF : 1);
      if (sc < best) {
        best = sc;
        target = t;
      }
    }
    if (target) return this.attackMove(c, target);
    if (c.homeDist > 18) this.moveToward(m, c.home[0], c.home[1], st.speed, dt, 6); // 대상이 없으면 지점으로 가서 기다린다
  }

  /** 돌격 진형: 주인공과의 거리와 상관없이 가장 가까운 적에게 곧장 달려가 친다. 적이 없으면 진형으로 돌아온다. */
  private aiAssault(c: AiCtx): void {
    const { m } = c;
    if (m.type !== MAGE && this.autoStrike(c)) return;
    let target: Target | null = null;
    let best = Infinity;
    for (const t of c.targets) {
      const sc = Math.hypot(t.x - m.x, t.y - m.y) * (m.type === BLUNT && t.type === SHIELD && t.shield > 0 ? 1 / BLUNT_SHIELD_PREF : 1) * (m.type === ARCHER && this.frontalShield(t, m) ? 2 : 1);
      if (sc < best) {
        best = sc;
        target = t;
      }
    }
    if (target) return this.attackMove(c, target);
    this.aiGoHome(c);
  }

  /** 검방병: 다른 병종에 붙어서 가장 취약한 아군(궁병·주인공 순)을 지킨다. 그 아군과 위협 사이에 서서 방패 정면으로 막는다. */
  private aiShield(c: AiCtx): void {
    const { m, st } = c;
    if (c.assault) {
      // 공격 지시·공격 진형: 지킬 아군을 따라다니지 않고 가까운 적에게 곧장 달려가 친다(방패 정면은 약간 피한다)
      let target: Target | null = null;
      let score = Infinity;
      for (const t of c.targets) {
        const d = Math.hypot(t.x - m.x, t.y - m.y);
        if (d > st.reach + t.r + 14 && Math.hypot(t.x - c.home[0], t.y - c.home[1]) > c.leash + st.reach + 30 && !this.threatensHero(c, t)) continue;
        const sc = d * (this.frontalShield(t, m) ? 1.6 : 1);
        if (sc < score) {
          score = sc;
          target = t;
        }
      }
      if (target) {
        // 이미 사거리 안에 붙은 적이 있으면 그 적을 친다(다른 적을 향해 가다가 앞의 적에게 막혀 서서 안 때리는 일이 없게)
        let inReach: Target | null = null;
        let reachScore = Infinity;
        for (const t of c.targets) {
          const d = Math.hypot(t.x - m.x, t.y - m.y);
          if (d > st.reach + t.r) continue;
          const sc = d * (this.frontalShield(t, m) ? 1.6 : 1);
          if (sc < reachScore) {
            reachScore = sc;
            inReach = t;
          }
        }
        const hit = inReach ?? target;
        const d = Math.hypot(hit.x - m.x, hit.y - m.y);
        m.face = Math.atan2(hit.y - m.y, hit.x - m.x);
        if (d <= st.reach + hit.r) {
          if (m.cd <= 0) this.startAttack(m, st, m.face);
          return;
        }
        this.moveToward(m, target.x, target.y, st.speed, c.dt, st.reach * 0.6);
        return;
      }
      this.aiGoHome(c);
      return;
    }
    const ward = c.fort ? null : this.pickWard(c, [SHIELD]); // 보호 진형에서는 아군을 쫓지 않고 꼭짓점을 지킨다
    const guardLimit = c.leash * 1.6 + 160; // 진형에서 너무 멀리 떨어진 곳까지 지키러 가지는 않는다
    const near = this.nearestTarget(c, m, st.reach + 14);
    if (ward) {
      const threat = this.nearestTarget(c, ward, GUARD_THREAT_RADIUS);
      if (threat) {
        const [gx, gy] = this.guardPoint(ward, threat.t.x, threat.t.y, TUNE.GUARD_DIST); // 궁병 옆이 아니라 궁병과 적 사이의 중간
        if (Math.hypot(gx - c.home[0], gy - c.home[1]) <= guardLimit) {
          m.face = Math.atan2(threat.t.y - m.y, threat.t.x - m.x); // 방패 정면을 위협 쪽으로
          if (near) {
            if (m.cd <= 0) this.startAttack(m, st, Math.atan2(near.t.y - m.y, near.t.x - m.x)); // 가까이 온 적은 막으며 친다
            return;
          }
          this.moveToward(m, gx, gy, st.speed * (c.homeDist > 150 ? 1.4 : 1), c.dt, 6);
          return;
        }
      }
    }
    if (near) {
      m.face = Math.atan2(near.t.y - m.y, near.t.x - m.x);
      if (m.cd <= 0) this.startAttack(m, st, m.face);
      return;
    }
    this.aiGoHome(c);
  }

  /** 방패가 정면을 막고 있는 적인가(that이 from에게 정면을 보이고 있는가) */
  private frontalShield(t: Target, from: { x: number; y: number }): boolean {
    return t.type === SHIELD && t.shield > 0 && Math.abs(angleDiff(Math.atan2(from.y - t.y, from.x - t.x), t.face)) < SHIELD_FRONT_ARC + 0.2;
  }

  /**
   * 궁병: 가능한 최대 사거리 근처에서 쏜다. 방패가 정면을 막는 적은 뒤로 미루고, 그 적을 쏴야 하면 옆으로 돌아 정면을 피한다.
   * 근접 적이 다가오면 근접 사거리 밖으로 물러나며 쏜다(진형 쪽으로 끌려 적진 반대편으로 달아나지 않는다).
   */
  private aiArcher(c: AiCtx): void {
    const { m, st, dt } = c;
    const roam = TUNE.ARCHER_ROAM * (c.assault ? 1.8 : 1) * (c.fort ? 0.3 : 1);
    // 근접 위협 카이팅
    let threat: Target | null = null;
    let gapBest = Infinity;
    for (const t of c.targets) {
      if (t.ranged) continue;
      const d = Math.hypot(t.x - m.x, t.y - m.y);
      const danger = (t.hero ? 50 : ENEMY_STATS[t.type]?.reach ?? MERC_STATS[t.type]?.reach ?? 40) + t.r + st.radius + TUNE.ARCHER_KITE_MARGIN;
      if (d >= danger || d - danger >= gapBest) continue;
      threat = t;
      gapBest = d - danger;
    }
    // 대상 고르기: 사거리 안(또는 진형 근처)의 적 중 방패 정면이 아닌 쪽을 먼저, 먼 거리의 원거리 적을 약간 선호
    let target: Target | null = null;
    let score = Infinity;
    let frontal = false;
    for (const t of c.targets) {
      const d = Math.hypot(t.x - m.x, t.y - m.y);
      if (d > st.reach * 1.6 || (d > st.reach && Math.hypot(t.x - c.home[0], t.y - c.home[1]) > roam + st.reach)) continue;
      const f = this.frontalShield(t, m);
      const sc = d * (f ? 3 : 1) * (t.ranged ? 0.85 : 1);
      if (sc < score) {
        score = sc;
        target = t;
        frontal = f;
      }
    }
    if (threat) {
      m.face = Math.atan2(threat.y - m.y, threat.x - m.x);
      m.intent = INTENT.KITE;
      if (target && m.cd <= 0 && gapBest > -TUNE.ARCHER_KITE_MARGIN * 0.6 && !frontal) {
        this.startAttack(m, st, Math.atan2(target.y - m.y, target.x - m.x)); // 아주 가깝지 않을 때는 한 발 쏘고 다시 물러난다
        return;
      }
      let ax = m.x - threat.x;
      let ay = m.y - threat.y;
      const al = Math.hypot(ax, ay) || 1;
      ax /= al;
      ay /= al;
      const hl = c.homeDist || 1;
      ax += ((c.home[0] - m.x) / hl) * ARCHER_KITE_HOME_PULL;
      ay += ((c.home[1] - m.y) / hl) * ARCHER_KITE_HOME_PULL;
      const ll = Math.hypot(ax, ay) || 1;
      const step = st.speed * ARCHER_KITE_SPEED_MULT * dt;
      m.x += (ax / ll) * step;
      m.y += (ay / ll) * step;
      return;
    }
    if (!target) {
      m.flankT = 0;
      this.aiGoHome(c);
      return;
    }
    const d = Math.hypot(target.x - m.x, target.y - m.y);
    const ang = Math.atan2(target.y - m.y, target.x - m.x);
    const desired = st.reach * TUNE.ARCHER_REACH_FRAC;
    m.face = ang;
    if (frontal && m.flankT < ARCHER_STRAFE_SEC) {
      // 방패 정면을 피해 대상 둘레를 돌며 사거리 끝 거리를 유지한다
      m.flankT += dt;
      const away = Math.atan2(m.y - target.y, m.x - target.x);
      const side = angleDiff(away, target.face) >= 0 ? 1 : -1;
      const tan = away + side * (Math.PI / 2);
      const radial = Math.max(-1, Math.min(1, (desired - d) / 80));
      let vx = Math.cos(tan) + Math.cos(away) * radial * 0.8;
      let vy = Math.sin(tan) + Math.sin(away) * radial * 0.8;
      const vl = Math.hypot(vx, vy) || 1;
      vx /= vl;
      vy /= vl;
      const nx = m.x + vx * st.speed * 0.9 * dt;
      const ny = m.y + vy * st.speed * 0.9 * dt;
      if (Math.hypot(nx - c.home[0], ny - c.home[1]) <= roam + 80) {
        m.x = nx;
        m.y = ny;
      }
      return;
    }
    if (!frontal) m.flankT = 0;
    if (d > st.reach) {
      this.moveToward(m, target.x, target.y, st.speed, dt, desired); // 사거리 끝까지 다가간다
      return;
    }
    if (d < desired * 0.7 && !(m.cd <= 0 && d > desired * 0.5)) {
      m.x += Math.cos(ang + Math.PI) * st.speed * 1.05 * dt; // 너무 가까우면 사거리 끝 거리로 물러난다
      m.y += Math.sin(ang + Math.PI) * st.speed * 1.05 * dt;
      return;
    }
    if (!this.arrowClear(m, target)) {
      m.intent = INTENT.LOS;
      this.moveToward(m, target.x, target.y, st.speed, dt, desired * 0.5); // 바위·폐허가 화살을 막으면 사선이 트이는 곳으로 돌아간다
      return;
    }
    if (m.cd <= 0) this.startAttack(m, st, ang);
    else if (this.seekHighGround(c, target)) return;
  }

  /** 둔기병: 방패 든 검방병을 먼저 노린다(방패 특화). 준비 동작이 길어 가까이 붙은 뒤 한 방을 내리친다. */
  private aiBlunt(c: AiCtx): void {
    const { m, st } = c;
    let target: Target | null = null;
    let score = Infinity;
    for (const t of c.targets) {
      const d = Math.hypot(t.x - m.x, t.y - m.y);
      // 진형 자리에서 멀리 뒤처져 있어도 바로 곁(사거리 안)의 적은 가만히 맞고 있지 않고 맞서 싸운다
      if (d > st.reach + t.r + 14 && Math.hypot(t.x - c.home[0], t.y - c.home[1]) > c.leash + st.reach + 30 && !this.threatensHero(c, t)) continue;
      const sc = d / (t.type === SHIELD && t.shield > 0 ? BLUNT_SHIELD_PREF : 1);
      if (sc < score) {
        score = sc;
        target = t;
      }
    }
    if (target) {
      const d = Math.hypot(target.x - m.x, target.y - m.y);
      m.face = Math.atan2(target.y - m.y, target.x - m.x);
      if (d <= st.reach + target.r) {
        if (m.cd <= 0) this.startAttack(m, st, m.face);
        return;
      }
      if (c.homeDist <= c.leash || this.threatensHero(c, target)) {
        this.moveToward(m, target.x, target.y, st.speed, c.dt, st.reach * 0.6);
        return;
      }
    }
    this.aiGoHome(c);
  }

  /** 창병: 적 기병을 주시하다가, 기병이 노리는 취약한 아군(궁병·주인공) 앞에 서서 창으로 막는다. 기병이 없으면 가까운 적과 싸운다. */
  private aiSpear(c: AiCtx): void {
    const { m, st } = c;
    const canHit = (t: Target) => inSpearBox(m.x, m.y, Math.atan2(t.y - m.y, t.x - m.x), t.x, t.y, t.r, st.reach, c.widthMult);
    // 지킬 아군(궁병·주인공)이 있으면 그 아군과 위협(기병을 먼저) 사이의 중간에서 막는다. 아군 옆으로 가지 않는다.
    const wardFirst = this.pickWard(c, [SPEAR, CAVALRY]);
    if (wardFirst && !c.assault) {
      let threat: Target | null = null;
      let ts = Infinity;
      for (const t of c.targets) {
        const d = Math.hypot(t.x - wardFirst.x, t.y - wardFirst.y);
        if (d > GUARD_THREAT_RADIUS) continue;
        const sc = d / (t.type === CAVALRY ? 2 : 1);
        if (sc < ts) {
          ts = sc;
          threat = t;
        }
      }
      if (threat) {
        m.face = Math.atan2(threat.y - m.y, threat.x - m.x); // 창끝을 위협 쪽으로
        if (m.cd <= 0) {
          const hit = canHit(threat) ? threat : c.targets.find((t) => canHit(t));
          if (hit) return this.startAttack(m, st, Math.atan2(hit.y - m.y, hit.x - m.x));
        }
        const [gx, gy] = this.guardPoint(wardFirst, threat.x, threat.y, TUNE.SPEAR_COVER_DIST);
        if (Math.hypot(gx - c.home[0], gy - c.home[1]) <= c.leash * 1.6 + 160) {
          this.moveToward(m, gx, gy, st.speed * (c.homeDist > 150 ? 1.4 : 1), c.dt, 8);
          return;
        }
      }
    }
    const cavs = c.targets.filter((t) => t.type === CAVALRY && Math.hypot(t.x - m.x, t.y - m.y) <= SPEAR_WATCH_RANGE);
    if (cavs.length > 0) {
      const ward = null as Ally | null;
      const ref = ward ?? { x: c.home[0], y: c.home[1] };
      let cav = cavs[0]!;
      let cd = Infinity;
      for (const t of cavs) {
        const d = Math.hypot(t.x - ref.x, t.y - ref.y);
        if (d < cd) {
          cd = d;
          cav = t;
        }
      }
      const ang = Math.atan2(cav.y - m.y, cav.x - m.x);
      m.face = ang;
      if (m.cd <= 0) {
        if (canHit(cav)) return this.startAttack(m, st, ang);
        const other = c.targets.find((t) => canHit(t));
        if (other) return this.startAttack(m, st, Math.atan2(other.y - m.y, other.x - m.x));
      }
      // 기병과 지킬 아군 사이에 서서 창끝을 기병 쪽으로 겨눈다
      const [gx, gy] = this.guardPoint(ref, cav.x, cav.y, TUNE.SPEAR_COVER_DIST);
      if (Math.hypot(gx - c.home[0], gy - c.home[1]) <= c.leash * 1.6 + 160) {
        this.moveToward(m, gx, gy, st.speed * (c.homeDist > 150 ? 1.4 : 1), c.dt, 8);
        return;
      }
    }
    let target: Target | null = null;
    let score = Infinity;
    for (const t of c.targets) {
      const dm = Math.hypot(t.x - m.x, t.y - m.y);
      if (dm > st.reach + t.r + 14 && Math.hypot(t.x - c.home[0], t.y - c.home[1]) > c.leash + st.reach + 30 && !this.threatensHero(c, t)) continue; // 곁의 적과는 뒤처져 있어도 싸운다
      const sc = dm / (t.type === CAVALRY ? 2 : 1);
      if (sc < score) {
        score = sc;
        target = t;
      }
    }
    if (target) {
      const ang = Math.atan2(target.y - m.y, target.x - m.x);
      m.face = ang;
      if (canHit(target)) {
        if (m.cd <= 0) this.startAttack(m, st, ang);
        return;
      }
      if (c.homeDist <= c.leash || this.threatensHero(c, target)) {
        this.moveToward(m, target.x, target.y, st.speed, c.dt, st.reach * 0.8);
        return;
      }
    }
    this.aiGoHome(c);
  }

  /**
   * 기병: 진형 날개에서 대기하다가, 궁병·둔기병을 노려 옆·뒤로 돌아 들어간다(정면의 방패는 나중, 창병은 피한다).
   * 달릴수록 속도가 붙어 돌격 피해가 커지고, 공격한 뒤에는 속도를 잃고 잠깐 물러난다. 우클릭 돌격 지시 중에는 활동 범위를 넘어 지점으로 나간다.
   */
  /**
   * 기병 전술 지시: sweep(진형 파괴) = 적 진형의 옆구리를 길이 방향으로 쓸고 지나간다, rear(후방 공격) = 진형을 크게 돌아 뒤로 들어가 등 뒤를 가로지른다.
   * 적 진형은 마우스가 가리킨 적 둘레의 무리(토너먼트에서는 상대 전체)다.
   */
  cavOrder(playerId: number, mode: unknown, x: unknown, y: unknown, queue?: unknown): void {
    const s = this.slots.get(playerId);
    if (!s || (mode !== "sweep" && mode !== "rear") || typeof x !== "number" || typeof y !== "number" || !Number.isFinite(x) || !Number.isFinite(y)) return;
    const run = this.queueSplit(s, 1 << CAVALRY, { kind: mode, x, y }, queue === true);
    if (run) this.cavNow(playerId, mode, x, y);
  }

  private cavNow(playerId: number, mode: "sweep" | "rear", x: number, y: number): void {
    const s = this.slots.get(playerId);
    if (!s) return;
    let pts: { x: number; y: number }[];
    if (this.phase === "tournament") {
      const foes = this.duelFoes(playerId);
      const mercs = foes.filter((f) => f.merc);
      pts = (mercs.length > 0 ? mercs : foes).map((f) => ({ x: f.x, y: f.y }));
    } else {
      let best = Infinity;
      let pick: Enemy | null = null;
      for (const e of this.enemies.values()) {
        const d = Math.hypot(e.x - x, e.y - y);
        if (d <= 450 + radiusOf(e) && d < best) {
          best = d;
          pick = e;
        }
      }
      if (!pick) return;
      pts = [...this.enemies.values()].filter((e) => Math.hypot(e.x - pick!.x, e.y - pick!.y) <= TUNE.ORDER_GROUP_RADIUS * 1.5).map((e) => ({ x: e.x, y: e.y }));
    }
    if (pts.length === 0) return;
    let ax = 0;
    let ay = 0;
    for (const p of pts) {
      ax += p.x;
      ay += p.y;
    }
    ax /= pts.length;
    ay /= pts.length;
    this.clearMercCmds(playerId, 1 << CAVALRY);
    s.orders[CAVALRY] = { kind: mode === "sweep" ? 2 : 3, x: ax, y: ay, left: CHARGE_DURATION_SEC, targetId: 0, seq: ++this.orderSeq };
    s.state.chargeX = ax;
    s.state.chargeY = ay;
    s.state.chargeKind = 0;
    s.state.chargeLeft = CHARGE_DURATION_SEC;
  }

  /** 진형 파괴·후방 공격의 경로를 짠다(적 진형의 위치·방향을 보고 한 번만) */
  private planCavRun(c: AiCtx, ord: { kind: number; x: number; y: number; seq: number }): NonNullable<Merc["cv"]> {
    const { m } = c;
    const empty = { seq: ord.seq, pts: [] as [number, number, boolean][], i: 0, t: 0, done: true };
    const near = c.targets.filter((t) => Math.hypot(t.x - ord.x, t.y - ord.y) <= 650);
    const body = near.filter((t) => !t.hero);
    const foes = body.length > 0 ? body : near;
    if (foes.length === 0) return empty;
    let cx = 0;
    let cy = 0;
    for (const t of foes) {
      cx += t.x;
      cy += t.y;
    }
    cx /= foes.length;
    cy /= foes.length;
    const arena = this.phase === "tournament" ? TOURNAMENT_ARENA_RADIUS - 50 : 1e9;
    const clampP = (px: number, py: number): [number, number] => {
      const r = Math.hypot(px, py);
      return r > arena ? [(px * arena) / r, (py * arena) / r] : [clampToWorld(px, 24), clampToWorld(py, 24)];
    };
    const pts: [number, number, boolean][] = [];
    if (ord.kind === 2) {
      // 진형 파괴: 진형의 긴 방향(공분산의 주축)을 따라, 내 쪽 가장자리를 끝에서 끝까지 달려 지나간다
      let sxx = 0;
      let syy = 0;
      let sxy = 0;
      for (const t of foes) {
        sxx += (t.x - cx) ** 2;
        syy += (t.y - cy) ** 2;
        sxy += (t.x - cx) * (t.y - cy);
      }
      let ang = 0.5 * Math.atan2(2 * sxy, sxx - syy);
      const extent = (a: number) => {
        let lo = Infinity;
        let hi = -Infinity;
        let hw = 0;
        for (const t of foes) {
          const u = (t.x - cx) * Math.cos(a) + (t.y - cy) * Math.sin(a);
          const n = -(t.x - cx) * Math.sin(a) + (t.y - cy) * Math.cos(a);
          lo = Math.min(lo, u);
          hi = Math.max(hi, u);
          hw = Math.max(hw, Math.abs(n));
        }
        return { lo, hi, hw };
      };
      let ex = extent(ang);
      if (ex.hi - ex.lo < 90) {
        // 거의 한 덩어리면 내가 오는 방향과 직각으로 지나간다
        ang = Math.atan2(m.y - cy, m.x - cx) + Math.PI / 2;
        ex = extent(ang);
      }
      const ux = Math.cos(ang);
      const uy = Math.sin(ang);
      const nx = -uy;
      const ny = ux;
      const pm = (m.x - cx) * ux + (m.y - cy) * uy;
      const dir = pm >= 0 ? -1 : 1; // 내가 가까운 쪽 끝에서 먼 쪽 끝으로 달린다
      const start = dir > 0 ? ex.lo : ex.hi;
      const end = dir > 0 ? ex.hi : ex.lo;
      const side = (m.x - cx) * nx + (m.y - cy) * ny >= 0 ? 1 : -1;
      const lat = Math.min(70, ex.hw * 0.3);
      const at = (t: number, o: number): [number, number] => clampP(cx + ux * t + nx * o, cy + uy * t + ny * o);
      pts.push([...at(start - dir * 260, side * (ex.hw + 70)), false], [...at(start - dir * 130, side * lat), false], [...at(end + dir * 240, side * lat), true]);
    } else {
      // 후방 공격: 적이 바라보는 반대쪽(뒤)으로 진형 바깥을 크게 돌아 들어가, 뒤에서 앞으로 가로지른다
      let fx = 0;
      let fy = 0;
      let rad = 80;
      for (const t of foes) {
        fx += Math.cos(t.face);
        fy += Math.sin(t.face);
        rad = Math.max(rad, Math.hypot(t.x - cx, t.y - cy));
      }
      const fa = Math.hypot(fx, fy) < 0.3 * foes.length ? Math.atan2(m.y - cy, m.x - cx) : Math.atan2(fy, fx); // 방향이 제각각이면 내 쪽을 앞으로 본다
      const rear = fa + Math.PI;
      const ra = rad + 170;
      const a0 = Math.atan2(m.y - cy, m.x - cx);
      const diff = angleDiff(rear, a0);
      const steps = Math.min(4, Math.ceil(Math.abs(diff) / 0.8));
      if (Math.abs(diff) > 0.35) for (let k = 1; k <= steps; k++) pts.push([...clampP(cx + Math.cos(a0 + (diff * k) / steps) * ra, cy + Math.sin(a0 + (diff * k) / steps) * ra), false]);
      pts.push([...clampP(cx + Math.cos(rear) * (rad + 60), cy + Math.sin(rear) * (rad + 60)), false]);
      pts.push([...clampP(cx - Math.cos(rear) * (rad + 120), cy - Math.sin(rear) * (rad + 120)), true]);
    }
    return { seq: ord.seq, pts, i: 0, t: 0, done: false };
  }

  /** 기병 전술 지시를 따라 경로의 다음 지점으로 달린다. 이 틱에 움직였으면 true(끝났거나 경로가 없으면 false: 평소 AI로) */
  private cavSpecial(c: AiCtx, ord: { kind: number; x: number; y: number; seq: number }): boolean {
    const { m, st, dt } = c;
    let cv = m.cv;
    if (!cv || cv.seq !== ord.seq) cv = m.cv = this.planCavRun(c, ord);
    if (cv.done) return false;
    cv.t += dt;
    if (cv.t > 8 || cv.i >= cv.pts.length) {
      cv.done = true;
      return false;
    }
    const [gx, gy, run] = cv.pts[cv.i]!;
    if (Math.hypot(gx - m.x, gy - m.y) <= (cv.i === cv.pts.length - 1 ? 50 : 45)) {
      cv.i++;
      if (cv.i >= cv.pts.length) {
        cv.done = true;
        return false;
      }
    }
    const [tx, ty, trun] = cv.pts[cv.i]!;
    void run;
    const spears = trun ? [] : c.targets.filter((t) => t.type === SPEAR); // 달려 들어가는 구간은 창병도 피하지 않고 밀고 들어간다
    this.updateMomentum(m, this.steer(m, tx, ty, cavSpeed(st.speed, m.momentum), dt, spears, null, 20), dt);
    return true;
  }

  /** 기병이 달리다 몸으로 부딪힌다: 속도를 일부 잃고, 잃은 속도만큼 대상에게 피해를 준다(창병도 똑같이 받는다) */
  /** 기병의 공격력 배율(공격력 카드·군세·급여 미지급 등. 단계 배율은 돌격 배수가 따로 있어 뺀다). 돌격·충돌 추가 피해에도 곱한다. */
  private cavAtkMult(m: Merc, st: UnitStats): number {
    return st.damage / (MERC_STATS[CAVALRY]!.damage * tierDmg(m.tier) * this.lvDmg(m));
  }

  /** 창에 먼저 찔린 용병 기병이 되돌려받는 카운터 피해: 쌓아 둔 돌격 피해 x 공격력 x 치명타 x 카운터 배율 x 찌른 창병의 단계 보너스 */
  private counterAmount(raw: number, atk: number, m: Merc, mods: Mods, srcTier = 0): number {
    const critChance = this.pstat(m, mods, "crit");
    const crit = this.rollCrit(critChance);
    const critMult = critDamageMult(critChance, TUNE.CRIT_BASE_MULT + mstat(mods, CAVALRY, "critMult"));
    return raw * atk * (crit ? critMult : 1) * TUNE.CAV_COUNTER_MULT * (1 + TIER_COUNTER[SPEAR]! * srcTier);
  }

  private rams = new Map<string, number>(); // "기병:대상" -> 다시 부딪힐 수 있는 틱
  private cavBump(m: Merc, st: UnitStats, foes: Friendly[] | null, dx: number, dy: number): void {
    if (m.respawn > 0 || m.momentum < TUNE.CAV_COLLIDE_MIN_MOM || TUNE.CAV_COLLIDE_MULT <= 0) return;
    const dl = Math.hypot(dx, dy);
    const fx = dl > 0.5 ? dx / dl : Math.cos(m.face);
    const fy = dl > 0.5 ? dy / dl : Math.sin(m.face);
    const try1 = (vx: number, vy: number, vr: number, key: string, sp: number, apply: (h: Hit) => number): void => {
      const d = Math.hypot(vx - m.x, vy - m.y);
      if (d > (st.radius + vr) * sp + 6 || // 용병끼리는 서로 밀려나므로 간격이 벌어지는 만큼 여유를 둔다
 ((vx - m.x) * fx + (vy - m.y) * fy) / (d || 1) < 0.2) return; // 앞에 있는 대상만
      if ((this.rams.get(key) ?? 0) > this.tick || m.momentum < TUNE.CAV_COLLIDE_MIN_MOM) return;
      this.rams.set(key, this.tick + Math.ceil(TUNE.CAV_COLLIDE_CD * TICK_RATE)); // 시간은 토너먼트에서 멈추므로 틱으로 센다
      const before = cavSpeed(st.speed, m.momentum);
      this.pushEvent(EVT_KNOCK, vx, vy, Math.atan2(vy - m.y, vx - m.x));
      const mods = this.slots.get(m.owner)?.mods ?? newMods();
      const lost = before - cavSpeed(st.speed, m.momentum * (1 - TUNE.CAV_COLLIDE_LOSS)); // 피해는 카드로 줄이기 전의 기본 손실 기준(충돌 피해는 그대로)
      m.momentum *= 1 - TUNE.CAV_COLLIDE_LOSS * mods.cavLossMult; // 실제로 잃는 속도는 충돌 감속 카드로 줄어든다
      const critChance = this.pstat(m, mods, "crit");
      const crit = this.rollCrit(critChance);
      const critMult = critDamageMult(critChance, TUNE.CRIT_BASE_MULT + mstat(mods, CAVALRY, "critMult"));
      const dmg = TUNE.CAV_DAMAGE_PER_SPEED * lost * TUNE.CAV_COLLIDE_MULT * (crit ? critMult : 1) * this.cavAtkMult(m, st) * (1 + TIER_CHARGE[CAVALRY]! * m.tier) * (hasLegend(mods, "chargeBoost", CAVALRY) ? LEGEND_CONST.chargeMult : 1);
      const back = apply({ damage: dmg, charge: 0, srcType: CAVALRY, fromAngle: Math.atan2(m.y - vy, m.x - vx), crit });
      if (back > 0) {
        this.pushDamage(EVT_REFLECT, m.id, m.x, m.y, back, m.owner);
        this.hurtMerc(m, back);
      }
    };
    if (foes) {
      for (const f of foes) try1(f.x, f.y, f.radius, `${m.id}:${f.merc ? f.merc.id : -f.ownerId}`, f.merc ? spacingBetween(CAVALRY, true, f.merc.type, true) : 1, (h) => f.hit(h));
    } else {
      for (const e of this.enemies.values()) {
        if (e.hp <= 0) continue;
        try1(e.x, e.y, radiusOf(e), `${m.id}:${e.id}`, spacingBetween(CAVALRY, true, e.type, true), (h) => this.damageEnemy(e, h, m.owner, m));
      }
    }
    if (this.rams.size > 600) for (const [k, until] of this.rams) if (until <= this.tick) this.rams.delete(k);
  }

  private aiCavalry(c: AiCtx): void {
    const { m, st, dt } = c;
    const owner = c.owner;
    const spears = c.targets.filter((t) => t.type === SPEAR);
    if (m.lockT) m.lockT = Math.max(0, m.lockT - dt);
    if (m.skipT) m.skipT = Math.max(0, m.skipT - dt);
    if (!c.ignoreOrders && owner?.orders[CAVALRY]?.kind === 1) m.evadeT = 0; // 이동 지시는 치고 빠지기보다 앞선다
    const tac = c.ignoreOrders ? null : owner?.orders[CAVALRY] ?? null;
    if (tac && tac.kind >= 2) {
      m.evadeT = 0; // 진형 파괴·후방 공격은 치고 빠지기보다 앞선다
      if (this.cavSpecial(c, tac)) return;
    }
    if (m.evadeT > 0) {
      // 한 대 치고 빠진다: 대상에서 떨어져 후방으로 돌아 들어가며 속도를 다시 붙인다
      const prey = c.targets.find((t) => t.id === m.runId);
      const hurt = m.hp <= st.hp * CAV_RETREAT_HP;
      if (!prey || hurt) {
        m.evadeT = 0; // 대상이 사라졌거나 체력이 낮으면 달리기를 멈추고 아래 규칙대로
      } else {
        m.evadeT = Math.max(0, m.evadeT - dt);
        const d = Math.hypot(m.x - prey.x, m.y - prey.y);
        const a = Math.atan2(m.y - prey.y, m.x - prey.x);
        const diff = angleDiff(prey.face + Math.PI, a); // 대상 뒤쪽까지 남은 각도
        const radius = TUNE.CAV_RUNUP_DIST;
        let turn = Math.max(-0.6, Math.min(0.6, diff));
        if (Math.abs(turn) < 0.35) turn = (diff >= 0 ? 1 : -1) * 0.35; // 이미 뒤쪽이어도 멈추지 말고 원을 그리며 속도를 붙인다
        let gx = prey.x + Math.cos(a + turn) * radius;
        let gy = prey.y + Math.sin(a + turn) * radius;
        // 진형에서 너무 멀리 벗어나지 않게 한다
        const hx = gx - c.home[0];
        const hy = gy - c.home[1];
        const hd = Math.hypot(hx, hy);
        if (hd > c.leash) {
          gx = c.home[0] + (hx / hd) * c.leash;
          gy = c.home[1] + (hy / hd) * c.leash;
        }
        const sp = cavSpeed(st.speed, m.momentum);
        this.updateMomentum(m, this.steer(m, gx, gy, sp, dt, spears, prey, 4), dt);
        const ready = m.momentum >= TUNE.CAV_RUNUP_READY && Math.abs(diff) < 1.1 && d >= TUNE.CAV_RUNUP_DIST * 0.6;
        if (ready) m.evadeT = 0; // 충분히 달렸고 옆·뒤를 잡았으면 다시 돌격한다
        return;
      }
    }
    const healthy = m.hp > st.hp * CAV_RETREAT_HP; // 체력이 낮으면 모험을 멈추고 복귀한다
    const ord = c.ignoreOrders ? null : owner?.orders[CAVALRY] ?? null;
    const charging = !!ord; // 우클릭 지시는 체력이 낮아도 따른다(대상을 찾아 싸우는 것만 체력이 받쳐 줄 때 한다)
    const anchor: [number, number] = charging ? [ord!.x, ord!.y] : c.home;
    const moveOrder = charging && ord!.kind === 1; // 이동 지시: 그곳까지 싸우지 않고 가서 자리를 지킨다
    const arrived = moveOrder && Math.hypot(m.x - anchor[0], m.y - anchor[1]) <= TUNE.MOVE_ENGAGE_RADIUS + 60;
    let target: Target | null = null;
    let best = Infinity;
    if (healthy && (!moveOrder || arrived)) {
      const radius = charging ? (moveOrder ? TUNE.MOVE_ENGAGE_RADIUS : CHARGE_TARGET_RADIUS) : c.leash;
      for (const t of c.targets) {
        if (Math.hypot(t.x - anchor[0], t.y - anchor[1]) > radius) continue;
        if (t.id === m.skipId && (m.skipT ?? 0) > 0) continue; // 접근하지 못해 포기한 대상
        const d = Math.hypot(t.x - m.x, t.y - m.y);
        if (t.type === SPEAR && d > CAV_SELF_DEFENSE) continue; // 창병은 상대하지 않는다
        // 창병 적이 곁에 붙어 있는 대상은 접근하기 어려우므로 점수를 깎는다(창병이 없는 대상을 먼저)
        let guards = 0;
        for (const sp of spears) if (sp !== t && Math.hypot(sp.x - t.x, sp.y - t.y) < 130) guards++;
        const score = (d / (t.hero ? 1.2 : CAV_TARGET_WEIGHT[t.type] ?? 1)) * (1 + 0.8 * guards) * (t.type === SPEAR ? 4 : 1); // 몸에 붙은 창병은 다른 대상이 없을 때만 상대한다
        if (score < best) {
          best = score;
          target = t;
        }
      }
      // 한 번 정한 대상은 잠깐 유지해 이쪽저쪽으로 왔다갔다 하지 않는다(대상이 사라졌거나 범위를 벗어나면 다시 고른다)
      const locked = m.lockId && (m.lockT ?? 0) > 0 ? c.targets.find((t) => t.id === m.lockId && !(t.id === m.skipId && (m.skipT ?? 0) > 0) && Math.hypot(t.x - anchor[0], t.y - anchor[1]) <= radius) : undefined;
      if (locked && !(locked.type === SPEAR && Math.hypot(locked.x - m.x, locked.y - m.y) > CAV_SELF_DEFENSE)) target = locked;
      else if (target) {
        m.lockId = target.id;
        m.lockT = 2;
        m.winX = undefined;
      }
    }
    const speed = cavSpeed(st.speed, m.momentum);
    if (target) {
      const reachNow = st.reach + target.r;
      const d = Math.hypot(target.x - m.x, target.y - m.y);
      if (d <= reachNow) {
        if (m.cd <= 0 && this.inStrikeArc(m as Merc & { faceSet?: number }, Math.atan2(target.y - m.y, target.x - m.x))) {
          m.atkT = st.windup;
          m.atkAng = Math.atan2(target.y - m.y, target.x - m.x);
          m.face = m.atkAng;
          m.chargeSnap = chargeBonus(st.speed, m.momentum) * (1 + TIER_CHARGE[CAVALRY]! * m.tier); // 지금까지 붙은 속도가 돌격 피해가 된다(단계마다 배수가 늘어난다)
          m.flankT = 0;
          m.runId = target.id;
          m.brawl = target.hpFrac <= TUNE.CAV_FINISH_HP || target.ranged; // 지시받은 적은 끝까지. 상대가 거의 죽었거나 궁병이면 빠지지 않고 끝까지 쫓아 싸운다
        }
        return;
      }
      // 1.5초 동안 거의 제자리였다면(창병·아군에 막혀 왔다갔다) 이 대상을 잠시 포기하고 다른 대상을 찾는다
      if (m.winX === undefined) {
        m.winX = m.x;
        m.winY = m.y;
        m.stuckT = 0;
      }
      m.stuckT = (m.stuckT ?? 0) + dt;
      if (m.stuckT >= 1.5) {
        const moved = Math.hypot(m.x - m.winX, m.y - (m.winY ?? m.y));
        m.winX = undefined;
        if (moved < st.speed * 1.5 * 0.3) {
          m.skipId = target.id;
          m.skipT = 3;
          m.lockId = 0;
          return;
        }
      }
      // 대상의 정면에서는 곧장 들어가지 않고, 대상 둘레를 돌아 옆·뒤로 접근한다(너무 오래 걸리면 돌격)
      let gx = target.x;
      let gy = target.y;
      const theta = angleDiff(Math.atan2(m.y - target.y, m.x - target.x), target.face);
      if (d > 70 && target.hpFrac > TUNE.CAV_FINISH_HP && !target.ranged && Math.abs(theta) < (Math.PI * 100) / 180 && m.flankT < CAV_FLANK_MAX_SEC) {
        m.flankT += dt;
        const phi = target.face + (theta >= 0 ? 1 : -1) * Math.min(Math.PI, Math.abs(theta) + 0.7);
        const radius = Math.min(220, Math.max(reachNow + 40, d));
        gx = target.x + Math.cos(phi) * radius;
        gy = target.y + Math.sin(phi) * radius;
      }
      this.updateMomentum(m, this.steer(m, gx, gy, speed, dt, spears, target, 0), dt);
      return;
    }
    m.flankT = 0;
    if (charging) {
      this.updateMomentum(m, this.steer(m, anchor[0], anchor[1], speed, dt, spears, null, 20), dt);
      return;
    }
    // 대열을 따라잡을 때는 최대 속도로 달린다
    const catchUp = c.homeDist > 150 ? st.speed : speed;
    this.updateMomentum(m, this.steer(m, c.home[0], c.home[1], catchUp, dt, spears, null, 4), dt);
  }

  /** 목표를 향해 움직이되, 창병 적 가까이로는 들어가지 않고 비껴 돌아간다. 움직였으면 true. */
  private steer(m: Merc, gx: number, gy: number, speed: number, dt: number, spears: { x: number; y: number }[], ignore: { x: number; y: number } | null, stop: number): boolean {
    let dx = gx - m.x;
    let dy = gy - m.y;
    const dist = Math.hypot(dx, dy);
    if (dist <= stop) return false;
    dx /= dist;
    dy /= dist;
    for (const sp of spears) {
      if (sp === ignore) continue;
      const sd = Math.hypot(m.x - sp.x, m.y - sp.y);
      if (sd >= SPEAR_AVOID_RADIUS || sd < 0.001) continue;
      // 가려는 쪽 앞에 있는 창병만 피한다(뒤나 옆의 창병 때문에 밀려나 제자리에서 떨지 않게). 목표가 창병 바로 곁이면 피하지 않고 들어간다.
      if (((sp.x - m.x) / sd) * dx + ((sp.y - m.y) / sd) * dy < 0.25) continue;
      if (Math.hypot(sp.x - gx, sp.y - gy) < 110) continue;
      const w = (1 - sd / SPEAR_AVOID_RADIUS) * 1.5;
      dx += ((m.x - sp.x) / sd) * w;
      dy += ((m.y - sp.y) / sd) * w;
    }
    const len = Math.hypot(dx, dy) || 1;
    const step = Math.min(speed * dt, dist - stop);
    const [wx, wy] = this.navGoal(m, gx, gy);
    let [ux, uy] = [dx / len, dy / len];
    if (wx !== gx || wy !== gy) {
      const wl = Math.hypot(wx - m.x, wy - m.y) || 1; // 길을 돌아가야 하면 그 방향으로(창병 회피는 접어 둔다)
      [ux, uy] = [(wx - m.x) / wl, (wy - m.y) / wl];
    }
    [ux, uy] = this.detour(m, ux, uy, step, dt);
    this.dbgGoal(m, gx, gy);
    this.goals.set(m, [gx, gy]);
    m.x += ux * step;
    m.y += uy * step;
    return true;
  }

  /** 목표를 향해 한 걸음. 움직였으면 true. */
  private moveToward(f: { x: number; y: number }, tx: number, ty: number, speed: number, dt: number, stop: number): boolean {
    const way = this.terrain?.route(f.x, f.y, tx, ty); // 고지대는 올라가는 길로만 오르내린다
    if (way) {
      tx = way[0];
      ty = way[1];
      stop = Math.min(stop, 4);
    }
    const d = Math.hypot(tx - f.x, ty - f.y);
    if (d <= stop) return false;
    const step = Math.min(speed * dt, d - stop);
    if ((f as { climb?: boolean }).climb) {
      // 성벽에 오르는 중: 성벽 충돌을 피해 돌아가지 않고 계단 쪽으로 곧장 간다(성벽 위 이동은 terrainEnd가 통로 안으로 가둔다)
      f.x += ((tx - f.x) / d) * step;
      f.y += ((ty - f.y) / d) * step;
      return true;
    }
    const [wx, wy] = this.navGoal(f, tx, ty);
    const wd = Math.hypot(wx - f.x, wy - f.y) || 1;
    const [ux, uy] = this.detour(f, (wx - f.x) / wd, (wy - f.y) / wd, step, dt);
    this.dbgGoal(f, tx, ty);
    this.goals.set(f, [tx, ty]);
    f.x += ux * step;
    f.y += uy * step;
    return true;
  }

  // --- AI 보조: 위험 구역 회피 · 적 속도 추적 · 디버그 ------------------------------------

  private meleeFxLeft = 24;
  /**
   * 일반 근접 공격이 나갈 때의 효과(창·기병은 찌르기 줄기, 나머지는 휘두르기 호). 한 틱에 보내는 수를 제한해 큰 전투에서도 가볍게 한다.
   * 이벤트의 owner 칸에 사거리 x 4 + 편(MELEE_TEAM_*)을 실어 보낸다.
   */
  private meleeFx(x: number, y: number, ang: number, reach: number, type: number, team: number): void {
    if (this.meleeFxLeft <= 0) return;
    this.meleeFxLeft--;
    const thrust = type === SPEAR || type === CAVALRY;
    // 검방병·둔기병은 눈에 띄게(밀치기 베기 / 내려찍기). 장군의 기본 공격은 장군 쪽 연출이 따로 있다
    const kind = thrust ? BFX_MTHRUST : team !== MELEE_TEAM_BOSS && type === SHIELD ? BFX_MBASH : team !== MELEE_TEAM_BOSS && type === BLUNT ? BFX_MSMASH : BFX_MSWING;
    this.pushEvent(EVT_BOSSFX, x, y, ang, kind, Math.round(Math.min(600, reach)) * 4 + team);
  }

  /** 은신(투명화) 시간을 흘리고, 주인공 투명도를 상태에 싣는다. 장군의 은신은 스킬이 끝났는데 안 풀렸으면 풀어 준다. */
  private stepGhosts(dt: number): void {
    for (const s of this.slots.values()) {
      if (s.ghost && !stepGhost(s.ghost, dt)) s.ghost = undefined;
      if (s.state.down && s.ghost) s.ghost = undefined;
      s.state.alpha = Math.round(ghostAlpha(s.ghost) * 100);
    }
    for (const e of this.enemies.values()) {
      if (!e.ghost) continue;
      if (e.ghost.hold === Infinity && e.ghost.phase !== 2 && e.bk?.cur?.id !== BSK_STEALTH) releaseGhost(e.ghost); // 은신 스킬 밖에서는 계속 투명할 수 없다
      if (!stepGhost(e.ghost, dt)) e.ghost = undefined;
    }
  }

  /** 개발용 AI 표시(F9). 켜져 있으면 개체의 목표 지점·길·위험 구역을 상태에 실어 보낸다. */
  dbgOn = false;
  private dbg: number[][] = [];
  private dbgKind(f: object): number {
    const id = (f as { id?: number }).id;
    return id !== undefined && this.mercs.has(id) ? 0 : 1;
  }
  private dbgGoal(f: { x: number; y: number }, tx: number, ty: number): void {
    if (this.dbgOn && this.dbg.length < 600) this.dbg.push([this.dbgKind(f), Math.round(f.x), Math.round(f.y), Math.round(tx), Math.round(ty)]);
  }
  private dbgPath(f: { x: number; y: number }, wx: number, wy: number): void {
    if (this.dbgOn && this.dbg.length < 600) this.dbg.push([2, Math.round(f.x), Math.round(f.y), Math.round(wx), Math.round(wy)]);
  }
  snapshotDebug(): number[][] | undefined {
    return this.dbgOn ? this.dbg : undefined;
  }

  /** 적의 이동 속도(px/s, 부드럽게): 마법사가 움직이는 적 앞을 겨누는 데 쓴다 */
  private eVel = new Map<number, [number, number, number, number]>();
  private trackEnemyVel(dt: number): void {
    for (const e of this.enemies.values()) {
      const old = this.eVel.get(e.id);
      if (!old) {
        this.eVel.set(e.id, [e.x, e.y, 0, 0]);
        continue;
      }
      let vx = (e.x - old[0]) / dt;
      let vy = (e.y - old[1]) / dt;
      const sp = Math.hypot(vx, vy);
      if (sp > 400) {
        vx = (vx / sp) * 400; // 순간이동 같은 큰 변화는 속도로 보지 않는다
        vy = (vy / sp) * 400;
      }
      old[2] += (vx - old[2]) * 0.25;
      old[3] += (vy - old[3]) * 0.25;
      old[0] = e.x;
      old[1] = e.y;
    }
    if (this.eVel.size > this.enemies.size + 50) for (const id of [...this.eVel.keys()]) if (!this.enemies.has(id)) this.eVel.delete(id);
  }

  /** 보스의 위험 구역(불길·화살비 예고·생명 흡수 고리와 스킬 예고 모양). 용병이 피해 서기 위한 목록으로, 매 틱 다시 만든다. */
  private danger: ({ k: "c"; x: number; y: number; r: number } | { k: "l"; x: number; y: number; ang: number; len: number; w: number } | { k: "s"; x: number; y: number; ang: number; half: number; r: number } | { k: "b"; x: number; y: number; r0: number; r1: number })[] = [];
  private updateDanger(): void {
    this.danger.length = 0;
    if (this.phase !== "boss" && this.boss.hazards.length === 0) return;
    for (const h of this.boss.hazards) {
      if (h.t <= 0 && h.delay <= 0) continue;
      if (h.kind === HZ_FIRE || h.kind === HZ_DRAINRING || (h.kind === HZ_RAIN && h.delay > 0)) this.danger.push({ k: "c", x: h.x, y: h.y, r: h.a });
    }
    if (this.phase === "boss") {
      for (const w of this.boss.snapshotTele()) {
        const [kind, x, y, ang, a, b] = w as unknown as number[];
        if (kind === TELE_CIRCLE) this.danger.push({ k: "c", x: x!, y: y!, r: a! });
        else if (kind === TELE_LINE) this.danger.push({ k: "l", x: x!, y: y!, ang: ang!, len: a!, w: b! });
        else if (kind === TELE_CONE) this.danger.push({ k: "s", x: x!, y: y!, ang: ang!, half: a!, r: b! });
        else if (kind === TELE_BAND) this.danger.push({ k: "b", x: x!, y: y!, r0: a!, r1: b! });
      }
    }
    if (this.dbgOn) for (const z of this.danger) if (z.k === "c") this.dbg.push([3, Math.round(z.x), Math.round(z.y), Math.round(z.r), 0]);
  }

  /** (x,y)의 몸(반지름 r)이 위험 구역 안이거나 가까우면, 그곳에서 벗어나는 단위 방향을 돌려준다 */
  private dangerEscape(x: number, y: number, r: number, id: number): [number, number] | null {
    const M = 24; // 여유
    let ex = 0;
    let ey = 0;
    let hit = false;
    for (const z of this.danger) {
      if (z.k === "c") {
        const d = Math.hypot(x - z.x, y - z.y);
        if (d >= z.r + r + M) continue;
        const nx = d > 0.001 ? (x - z.x) / d : Math.cos(id);
        const ny = d > 0.001 ? (y - z.y) / d : Math.sin(id);
        ex += nx;
        ey += ny;
        hit = true;
      } else if (z.k === "l") {
        const cs = Math.cos(z.ang);
        const sn = Math.sin(z.ang);
        const u = (x - z.x) * cs + (y - z.y) * sn;
        const v = -(x - z.x) * sn + (y - z.y) * cs;
        if (u < -r || u > z.len + r || Math.abs(v) >= z.w / 2 + r + M) continue;
        const sg = v === 0 ? (id & 1 ? 1 : -1) : Math.sign(v);
        ex += -sn * sg;
        ey += cs * sg;
        hit = true;
      } else if (z.k === "s") {
        const d = Math.hypot(x - z.x, y - z.y);
        if (d >= z.r + r + M) continue;
        let da = Math.atan2(y - z.y, x - z.x) - z.ang;
        while (da > Math.PI) da -= Math.PI * 2;
        while (da < -Math.PI) da += Math.PI * 2;
        if (Math.abs(da) > z.half + (r + M) / Math.max(40, d)) continue;
        const sg = da === 0 ? (id & 1 ? 1 : -1) : Math.sign(da);
        const a2 = z.ang + sg * Math.PI / 2; // 부채꼴의 옆으로 빠진다
        ex += Math.cos(a2);
        ey += Math.sin(a2);
        hit = true;
      } else {
        const d = Math.hypot(x - z.x, y - z.y);
        if (d <= z.r0 - r - M || d >= z.r1 + r + M) continue;
        const out = d > (z.r0 + z.r1) / 2 ? 1 : -1;
        const nx = d > 0.001 ? (x - z.x) / d : 1;
        const ny = d > 0.001 ? (y - z.y) / d : 0;
        ex += nx * out;
        ey += ny * out;
        hit = true;
      }
    }
    if (!hit) return null;
    const l = Math.hypot(ex, ey);
    return l < 0.001 ? [Math.cos(id), Math.sin(id)] : [ex / l, ey / l];
  }

  private navDead = new Map<string, number>(); // 길이 없던 (출발 칸, 도착 칸) -> 이 시각까지 다시 찾지 않는다
  private navs = new WeakMap<object, { path: [number, number][]; tx: number; ty: number; age: number }>();
  private navBudget = 0;

  /**
   * 길 찾기: 목표로 곧장 가는 길이 바위·산·절벽에 막혀 있으면 격자 A*로 찾은 다음 꺾이는 지점을 돌려준다(막히지 않았으면 목표 그대로).
   * 개체마다 찾은 길을 기억하고, 1초가 지나거나 목표가 크게 움직이면 다시 찾는다. 한 틱에 찾는 횟수는 제한한다.
   */
  private navGoal(f: { x: number; y: number }, tx: number, ty: number): [number, number] {
    const t = this.terrain;
    if (!t || t.solids.length === 0) return [tx, ty];
    const d = Math.hypot(tx - f.x, ty - f.y);
    const look = Math.min(d, 420);
    const lx = f.x + ((tx - f.x) / (d || 1)) * look;
    const ly = f.y + ((ty - f.y) / (d || 1)) * look;
    if (t.lineClear(f.x, f.y, lx, ly, 12)) {
      this.navs.delete(f);
      return [tx, ty];
    }
    let st = this.navs.get(f);
    const stale = !st || st.age > 1 || Math.hypot(st.tx - tx, st.ty - ty) > 160;
    if (stale && this.navBudget > 0) {
      // 갈 수 없는 곳(닫힌 성 안 등)으로 가는 길 찾기는 격자 전체를 뒤져서 가장 비싸다. 비슷한 출발·도착 칸이면 잠시 결과를 같이 쓴다.
      const nk = `${Math.floor(f.x / 200)},${Math.floor(f.y / 200)},${Math.floor(tx / 200)},${Math.floor(ty / 200)}`;
      if ((this.navDead.get(nk) ?? 0) > this.time) {
        st = { path: [], tx, ty, age: -2 }; // 막힌 곳으로 간주하고 3초쯤 뒤에 다시 시도한다
        this.navs.set(f, st);
      } else {
        this.navBudget--;
        const path = t.findPath(f.x, f.y, tx, ty, 12);
        if (path === null) {
          this.navDead.set(nk, this.time + 4);
          if (this.navDead.size > 400) for (const [k, until] of this.navDead) if (until <= this.time) this.navDead.delete(k);
        }
        st = { path: path ?? [], tx, ty, age: path === null ? -2 : 0 };
        this.navs.set(f, st);
      }
    }
    if (!st) return [tx, ty];
    st.age += 1 / TICK_RATE;
    while (st.path.length > 0 && Math.hypot(st.path[0]![0] - f.x, st.path[0]![1] - f.y) < 36) st.path.shift();
    const w = st.path[0];
    if (w) this.dbgPath(f, w[0], w[1]);
    return w ? [w[0], w[1]] : [tx, ty];
  }

  private detours = new WeakMap<object, { side: number; lx: number; ly: number; t: number; commit: number }>();

  /**
   * 가려는 방향 앞에 바위·나무·절벽이 있으면 비껴가는 방향을 고른다. 정면으로 부딪혀 미끄러지지도 못하고 서 있거나,
   * 벽처럼 늘어선 지형 앞에서 좌우로 떠는 일이 없도록, 막히면 한쪽 방향을 정해 한동안 그쪽으로 돌아간다.
   */
  private detour(f: { x: number; y: number }, ux: number, uy: number, step: number, dt: number): [number, number] {
    const t = this.terrain;
    if (!t || t.solids.length === 0) return [ux, uy];
    let st = this.detours.get(f);
    if (!st) this.detours.set(f, (st = { side: this.rng() < 0.5 ? 1 : -1, lx: f.x, ly: f.y, t: 0, commit: 0 }));
    // 제대로 못 나아가고 있으면(기대한 거리의 30% 미만) 막힌 시간을 쌓는다
    st.t += dt;
    if (st.t >= 0.5) {
      const moved = Math.hypot(f.x - st.lx, f.y - st.ly);
      if (moved < step * (st.t / dt) * 0.15) {
        st.side = -st.side; // 갇혔으면 반대쪽으로 돌아가 본다
        st.commit = 1.5;
      }
      st.lx = f.x;
      st.ly = f.y;
      st.t = 0;
    }
    const clear = (dx: number, dy: number): boolean => {
      for (const k of [26, 52, 80]) if (t.hitsSolid(f.x + dx * k, f.y + dy * k, 12)) return false;
      return true;
    };
    st.commit = Math.max(0, st.commit - dt);
    if (this.dbgOn && st.commit > 0) this.dbg.push([5, Math.round(f.x), Math.round(f.y), 0, 0]);
    if (st.commit <= 0 && clear(ux, uy)) return [ux, uy];
    const base = Math.atan2(uy, ux);
    for (const deg of [35, 70, 105, 140]) {
      for (const sgn of [st.side, -st.side]) {
        const a = base + (sgn * deg * Math.PI) / 180;
        const dx = Math.cos(a);
        const dy = Math.sin(a);
        if (clear(dx, dy)) {
          if (sgn !== st.side) st.side = sgn; // 돌아가는 쪽을 유지한다
          return [dx, dy];
        }
      }
    }
    return [ux, uy];
  }

  private resolveMercAttack(m: Merc, st: UnitStats): void {
    const mods = this.slots.get(m.owner)?.mods ?? newMods();
    const crit = this.rollCrit(this.pstat(m, mods, "crit"));
    const critChance = this.pstat(m, mods, "crit");
    const critMult = critDamageMult(critChance, TUNE.CRIT_BASE_MULT + mstat(mods, m.type, "critMult"));
    const dmg = st.damage * (crit ? critMult : 1) * (m.stealthShot ? SK.stealthBonus : 1);
    if (m.type === ARCHER) m.stealthShot = false; // 은신이 풀린 뒤 첫 화살
    if (crit && hasLegend(mods, "stormfire", m.type) && !m.stormBurst) {
      m.cd = 0;
      m.stormBurst = true;
    } else m.stormBurst = false;
    if (m.type === MAGE) {
      const cast = this.casts.get(m.id);
      this.casts.delete(m.id);
      if (cast) this.landMeteor(cast.x, cast.y, cast.radius, dmg, m.owner, crit, m);
      return;
    }
    if (st.ranged) {
      const n = 1 + Math.round(mstat(mods, m.type, "multi"));
      if (m.type === ARCHER) {
        // 전통: 쏜 화살 수만큼 줄고, 다 쏘면 장전한다(장전 중에는 AI가 쏘지 못한다)
        m.ammo = Math.max(0, (m.ammo ?? this.mercQuiver(m)) - n);
        if (m.ammo <= 0) m.reloadT = TUNE.MERC_RELOAD_SEC;
      }
      for (let i = 0; i < n; i++) {
        const ang = m.atkAng + fanOffset(i, n);
        this.bullets.push({
          id: this.nextEntityId++,
          x: m.x,
          y: m.y,
          vx: Math.cos(ang) * MERC_ARROW_SPEED,
          vy: Math.sin(ang) * MERC_ARROW_SPEED,
          left: st.reach * MERC_ARROW_RANGE_FACTOR,
          hostile: false,
          damage: i === 0 ? dmg : dmg * extraArrowDamage(n),
          srcType: m.type,
          owner: m.owner,
          radius: 4,
          pierce: Math.round(mstat(mods, m.type, "pierce")),
          crit,
          poison: mstat(mods, m.type, "poison") + (skillOn(ARCHER, m.tier, 1) ? SK.poisonMult : 0),
          hitIds: new Set(),
          merc: m,
        });
      }
      return;
    }
    const charge = m.type === CAVALRY ? m.chargeSnap * this.cavAtkMult(m, st) * (crit ? critMult : 1) * (hasLegend(mods, "chargeBoost", CAVALRY) ? LEGEND_CONST.chargeMult : 1) : 0; // 돌격 추가 피해도 공격력(카드·군세 등)을 받는다
    if (m.type === CAVALRY) {
      m.evadeT = m.brawl ? 0 : TUNE.CAV_RUNUP_SEC; // 치고 빠지기(마무리 싸움 중에는 빠지지 않는다)
      m.momentum *= CAV_MOMENTUM_AFTER_HIT; // 부딪히면 속도를 잃는다
    }
    m.chargeSnap = 0;
    this.meleeFx(m.x, m.y, m.atkAng, st.reach, m.type, MELEE_TEAM_ALLY);
    this.boss.strikeBarriers(m.x, m.y, st.reach, dmg, m.owner); // 거대 방패·얼음벽·성문을 때린다
    if (this.phase === "tournament") {
      const foes = this.duelFoes(m.owner);
      const hitFoes: Friendly[] = [];
      for (const f of foes) {
        if (usesBox(m.type)) {
          if (!inBox(m.type, m.x, m.y, m.atkAng, f.x, f.y, f.radius, st.reach, boxWidthMult(m.type, st.arc))) continue;
        } else {
          if (Math.hypot(f.x - m.x, f.y - m.y) > st.reach + f.radius) continue;
          if (Math.abs(angleDiff(Math.atan2(f.y - m.y, f.x - m.x), m.atkAng)) > st.arc) continue;
        }
        hitFoes.push(f);
      }
      let back = 0;
      for (const f of hitFoes) back += f.hit({ damage: dmg, charge, srcType: m.type, srcTier: m.tier, fromAngle: Math.atan2(m.y - f.y, m.x - f.x), crit, by: m });
      if (st.splash > 0) {
        for (const f of foes) {
          if (hitFoes.includes(f) || !hitFoes.some((h) => Math.hypot(f.x - h.x, f.y - h.y) <= st.splash + f.radius)) continue;
          f.hit({ damage: dmg * this.splashFactor(mods, m.type), charge: 0, srcType: m.type, fromAngle: Math.atan2(m.y - f.y, m.x - f.x), crit, by: m });
        }
      }
      if (back > 0) {
        this.pushDamage(EVT_REFLECT, m.id, m.x, m.y, back, m.owner);
        this.hurtMerc(m, back);
      }
      return;
    }
    const struck: Enemy[] = [];
    for (const e of this.enemies.values()) {
      if (usesBox(m.type)) {
        // 창병·기병은 직사각형 찌르기. 범위 증가 능력은 폭에 적용된다.
        if (!inBox(m.type, m.x, m.y, m.atkAng, e.x, e.y, radiusOf(e), st.reach, boxWidthMult(m.type, st.arc))) continue;
      } else {
        if (Math.hypot(e.x - m.x, e.y - m.y) > st.reach + radiusOf(e)) continue;
        if (Math.abs(angleDiff(Math.atan2(e.y - m.y, e.x - m.x), m.atkAng)) > st.arc) continue;
      }
      struck.push(e);
    }
    let reflected = 0;
    for (const e of struck) {
      reflected += this.damageEnemy(e, { damage: dmg, charge, srcType: m.type, srcTier: m.tier, fromAngle: Math.atan2(m.y - e.y, m.x - e.x), crit }, m.owner, m);
    }
    if (st.splash > 0) this.splashEnemies(struck, st.splash, dmg * this.splashFactor(mods, m.type), m.type, m.x, m.y, m.owner, m);
    if (struck.length > 0) this.meleeSkills(m, struck, dmg, charge, crit);
    if (reflected > 0) {
      this.pushDamage(EVT_REFLECT, m.id, m.x, m.y, reflected, m.owner);
      this.hurtMerc(m, reflected); // 창병에게 돌격하면 그 피해가 자신에게 돌아온다
    }
  }

  /** 근접 패시브 스킬: 기병 돌파(다음 적 최대 2명에게 60%), 창병 연속 찌르기(확률로 한 번 더) */
  private meleeSkills(m: Merc, struck: Enemy[], dmg: number, charge: number, crit: boolean): void {
    if (m.type === CAVALRY && skillOn(CAVALRY, m.tier, 1) && charge > 0) {
      const first = struck[0]!;
      const near = [...this.enemies.values()]
        .filter((o) => !struck.includes(o) && o.hp > 0 && Math.hypot(o.x - first.x, o.y - first.y) <= SK.breakRange)
        .sort((a, b) => Math.hypot(a.x - first.x, a.y - first.y) - Math.hypot(b.x - first.x, b.y - first.y))
        .slice(0, SK.breakCount);
      for (const o of near) this.damageEnemy(o, { damage: (dmg + charge) * SK.breakFrac, charge: 0, srcType: m.type, srcTier: m.tier, fromAngle: Math.atan2(m.y - o.y, m.x - o.x), crit }, m.owner, m);
    }
    if (m.type === SPEAR && skillOn(SPEAR, m.tier, 1)) {
      // 2단 찌르기: 찌른 적을 곧바로 한 번 더 찌른다
      for (const t of struck) if (t.hp > 0) this.damageEnemy(t, { damage: dmg * SK.doubleFrac, charge: 0, srcType: m.type, srcTier: m.tier, fromAngle: Math.atan2(m.y - t.y, m.x - t.x), crit }, m.owner, m);
    }
    if (m.type === SPEAR && skillOn(SPEAR, m.tier, 3) && this.rng() < SK.sweepChance) {
      // 휩쓸기: 창을 크게 휘둘러 전방 넓은 부채꼴의 모든 적을 훑는다
      const range = this.mercStats(m).reach * SK.sweepRange;
      for (const t of this.enemies.values()) {
        if (t.hp <= 0 || Math.hypot(t.x - m.x, t.y - m.y) > range + radiusOf(t)) continue;
        if (Math.abs(angleDiff(Math.atan2(t.y - m.y, t.x - m.x), m.atkAng)) > SK.sweepHalf) continue;
        this.damageEnemy(t, { damage: dmg * SK.sweepFrac, charge: 0, srcType: m.type, srcTier: m.tier, fromAngle: Math.atan2(m.y - t.y, m.x - t.x), crit }, m.owner, m);
      }
      this.pushEvent(EVT_MERC_SKILL, m.x, m.y, m.atkAng, SPEAR * 10 + 3, m.owner);
    }
  }

  /** 범위 공격: 맞힌 대상들 주변의 다른 적에게 일부 피해를 준다 */
  private splashEnemies(struck: Enemy[], radius: number, damage: number, srcType: number, fromX: number, fromY: number, ownerId: number, src?: Merc): void {
    const hit = new Set(struck.map((e) => e.id));
    for (const e of [...this.enemies.values()]) {
      if (hit.has(e.id)) continue;
      if (!struck.some((s) => Math.hypot(s.x - e.x, s.y - e.y) <= radius)) continue;
      this.damageEnemy(e, { damage, charge: 0, srcType, fromAngle: Math.atan2(fromY - e.y, fromX - e.x) }, ownerId, src);
    }
  }

  /** 적이 공격을 받는다. 방패·창병 반사 규칙을 적용하고, 되돌려줄 피해를 돌려준다. src는 때린 용병(없으면 주인공). */
  private damageEnemy(e: Enemy, hit0: Hit, ownerId: number, src?: Merc): number {
    // 장군 스킬이 피해를 바꾸거나(반사·쉴드·방어력) 막는다(무적)
    const adj = this.boss.preHit(e, hit0, ownerId, src);
    if (!adj) return 0;
    let hit = adj;
    if (e.cmd && e.cmdRed) hit = { ...hit, damage: hit.damage * (1 - e.cmdRed), charge: hit.charge * (1 - e.cmdRed) }; // 군주의 명령으로 대열을 이룬 졸개는 받는 피해가 줄어든다
    const owner = this.slots.get(ownerId);
    const scope: LegendScope = src ? src.type : "hero"; // 때린 쪽(주인공 또는 그 병종)에게만 전설이 적용된다
    const has = (id: LegendId) => !!owner && hasLegend(owner.mods, id, scope);
    // 처형: 체력이 얼마 안 남은 적에게는 피해가 몇 배로 들어간다
    if (has("execute") && e.hp < e.maxHp * LEGEND_CONST.executeBelow) hit = { ...hit, damage: hit.damage * LEGEND_CONST.executeMult };
    if (src?.type === BLUNT && skillOn(BLUNT, src.tier, 1) && e.shield > 0) hit = { ...hit, damage: hit.damage * (1 + SK.crush) }; // 분쇄: 방패 있는 적에게 더 세다
    const r = resolveHit({ type: e.type, shield: e.shield, face: e.face }, hit);
    this.applyShield(e, r.shield, r.shieldBroke);
    if (e.type === CAVALRY && hit.srcType === SPEAR && !hit.dot && !hit.pierceGuard) {
      // 돌격하기 전에 창에 맞으면 속도를 잃고 쌓아 둔 돌격 피해를 되돌려받는다
      // 창병 용병은 단계가 오를수록 카운터가 세다
      const amount = Math.max(e.chargeSnap, chargeBonus(this.enemySpeed(e), e.momentum)) * (src?.type === SPEAR ? 1 + TIER_COUNTER[SPEAR]! * src.tier : 1) * TUNE.CAV_COUNTER_MULT;
      if (amount >= COUNTER_MIN && (e.momentum >= COUNTER_MOMENTUM || e.chargeSnap > 0)) {
        e.momentum = 0;
        e.chargeSnap = 0;
        e.hp -= amount;
        if (src?.type === SPEAR) {
          src.career.counter += amount;
          this.meritMerc(src, amount * TUNE.MXP_COUNTER); // 창병: 돌격을 되받아친 피해도 기여도다
        }
        this.pushDamage(EVT_COUNTER, e.id, e.x, e.y, amount, ownerId);
        this.knockBack(e, hit.fromAngle, counterKnock(amount)); // 부딪히기 전에 창에 막혀 뒤로 튕겨 난다
      }
    }
    const dealt = Math.min(r.body, Math.max(0, e.hp));
    e.hp -= r.body;
    if (owner) this.addDealt(owner, src, hit.srcType, dealt + r.shield);
    if (src) {
      const amt = dealt + r.shield;
      src.career.dealt += amt;
      if (hit.crit) src.career.crits++;
      if (hit.charge > 0 && src.type === CAVALRY) src.career.charge += hit.charge;
      // 준 피해가 기여도의 바탕이다. 기병의 돌격 몫과 궁병·마법사의 후방 화력은 조금 더 쳐준다(맞붙어 싸우는 병종보다 때리는 시간이 짧다)
      const chargeShare = hit.charge > 0 && src.type === CAVALRY ? (amt * hit.charge) / Math.max(1e-9, hit.damage + hit.charge) : 0;
      this.meritMerc(src, amt + chargeShare * TUNE.MXP_CHARGE_BONUS + (src.type === ARCHER || src.type === MAGE ? amt * TUNE.MXP_RANGED_DMG : 0));
      if (amt > 0) {
        const c = (e.contrib ??= new Map()).get(src.id);
        e.contrib.set(src.id, { d: (c?.d ?? 0) + amt, t: this.time });
      }
    }
    if (hit.poison && hit.poison > 0 && r.body > 0 && e.hp > 0) {
      if (src && skillOn(ARCHER, src.tier, 1) && !(e.poisonT && e.poisonT > 0)) this.pushEvent(EVT_MERC_SKILL, e.x, e.y, 0, ARCHER * 10 + 1, ownerId); // 독이 새로 묻은 순간
      this.poisonEnemy(e, hit.poison, ownerId, src); // 방패에 막힌 화살은 독이 묻지 않는다
    }
    if (src?.type === ARCHER && skillOn(ARCHER, src.tier, 3) && hit.srcType === ARCHER && !hit.dot && r.body > 0 && e.hp > 0) {
      if (!(e.slowT && e.slowT > 0)) this.pushEvent(EVT_MERC_SKILL, e.x, e.y, 0, ARCHER * 10 + 3, ownerId); // 새로 느려진 순간
      e.slowT = Math.max(e.slowT ?? 0, SK.iceSec); // 얼음 화살
      e.slowMult = Math.max(0.3, SK.iceMult - (owner ? mstat(owner.mods, ARCHER, "slow") : 0)); // 둔화 강화 카드
    }
    // 흡혈: 카드로 쌓은 비율 + 전설 피의 갈증(치명타는 2배). 때린 쪽(주인공 또는 그 병종)만 회복한다.
    const steal = (owner ? (src ? this.pstat(src, owner.mods, "lifesteal") : owner.mods.heroLifesteal) : 0) + (has("bloodthirst") ? LEGEND_CONST.bloodthirstFrac : 0);
    if (steal > 0 && dealt > 0) this.lifesteal(owner!, src, dealt * steal * (hit.crit && has("bloodthirst") ? 2 : 1));
    if (hit.crit) this.pushEvent(EVT_CRIT, e.x, e.y, 0);
    this.pushDamage(hit.crit ? EVT_DMG_ENEMY_CRIT : EVT_DMG_ENEMY, e.id, e.x, e.y, r.body, ownerId);
    this.pushDamage(EVT_DMG_SHIELD, e.id, e.x, e.y, r.shield, ownerId);
    if (r.backstab && r.body + r.shield > 0) this.pushEvent(EVT_BACKSTAB, e.x, e.y, hit.fromAngle + Math.PI);
    if (e.hp > 0 && src?.type === BLUNT && r.body + r.shield > 0 && (!TUNE.LV_MODE || skillOn(BLUNT, src.tier, 1))) {
      // 둔기병의 타격은 맞은 적을 잠깐 경직시킨다(단계가 오를수록 길다, 보스는 덜 걸린다)
      const sec = (TUNE.LV_MODE ? SK.staggerSec : TUNE.BLUNT_STAGGER_SEC + TUNE.BLUNT_STAGGER_PER_TIER * src.tier) * (e.boss ? TUNE.BLUNT_STAGGER_BOSS_FRAC : 1);
      if (sec > (e.stunT ?? 0)) e.stunT = sec;
      e.atkT = 0;
      if (skillOn(BLUNT, src.tier, 3) && this.rng() < SK.shockChance) {
        // 충격파: 경직이 곁의 적에게 번진다
        const near = [...this.enemies.values()]
          .filter((o) => o !== e && !o.boss && o.hp > 0 && Math.hypot(o.x - e.x, o.y - e.y) <= SK.shockRange)
          .sort((x, y) => Math.hypot(x.x - e.x, x.y - e.y) - Math.hypot(y.x - e.x, y.y - e.y))
          .slice(0, SK.shockCount);
        for (const o of near) if (sec * SK.shockFrac > (o.stunT ?? 0)) { o.stunT = sec * SK.shockFrac; o.atkT = 0; }
      }
      if (this.time - (e.staggerXpT ?? -9) >= 0.6) {
        e.staggerXpT = this.time;
        src.career.stagger++;
        this.meritMerc(src, TUNE.MXP_STAGGER); // 둔기병: 적을 묶어 두는 것도 기여다
      }
    }
    if (e.boss) this.boss.onHit(e, hit, ownerId, src);
    if (e.hp <= 0) this.killEnemy(e, ownerId, src);
    else if (owner && r.body + r.shield > 0 && !(e.boss && e.bk?.cur)) this.knockBack(e, hit.fromAngle, src ? mstat(owner.mods, src.type, "knock") : owner.mods.heroKnock); // 장군은 스킬을 쓰는 동안 밀리지 않는다
    return r.reflected;
  }

  /** 적의 현재 최대 이동 속도(보스·격노 반영) */
  private enemySpeed(e: Enemy): number {
    return ENEMY_STATS[e.type]!.speed * (e.boss ? BOSS_SPEED_MULT : 1) * (e.skel ? BOSS_NECRO.skelSpeed : 1) * TUNE.ENEMY_SPEED_MULT * (1 + TUNE.BOSS_RAGE_SPEED * (e.rage ?? 0)) * ((e.slowT ?? 0) > 0 ? (e.slowMult ?? 1) : 1);
  }

  /** 독: total만큼의 피해를 POISON_SEC초에 걸쳐 준다. 다시 맞으면 시간이 새로 시작하고 더 센 쪽을 따른다. */
  private poisonEnemy(e: Enemy, total: number, ownerId: number, src?: Merc): void {
    const dps = total / POISON_SEC;
    e.poisonDps = Math.max(dps, e.poisonT && e.poisonT > 0 ? (e.poisonDps ?? 0) : 0);
    e.poisonT = POISON_SEC;
    e.poisonOwner = ownerId;
    e.poisonSrc = src;
  }

  // --- 마법사: 운석 -------------------------------------------------------------
  /** 주문을 외우는 중인 운석. 키는 시전자(용병 번호, 주인공은 -번호). 진행도는 시전자의 준비 시간에서 구한다. */
  /** 불씨(마법사 3단계): 운석이 떨어진 자리에 남아 지속 피해를 주는 불 */
  private embers: { x: number; y: number; r: number; t: number; dps: number; owner: number; src?: Merc }[] = [];
  private casts = new Map<number, { x: number; y: number; total: number; radius: number; scanT?: number }>();

  /** 맵 바깥으로 나간 유닛(밀려남·도망·추격·진형 자리가 맵 밖일 때 등)을 안으로 되돌린다 */
  private clampUnits(): void {
    for (const m of this.mercs.values()) {
      const r = MERC_STATS[m.type]!.radius;
      m.x = clampToWorld(m.x, r);
      m.y = clampToWorld(m.y, r);
    }
    for (const e of this.enemies.values()) {
      const r = radiusOf(e);
      e.x = clampToWorld(e.x, r);
      e.y = clampToWorld(e.y, r);
    }
    for (const s of this.slots.values()) {
      s.state.x = clampToWorld(s.state.x, PLAYER_RADIUS);
      s.state.y = clampToWorld(s.state.y, PLAYER_RADIUS);
    }
    if (this.siege?.hall) {
      // 성내 전장: 홀 안에서만 움직인다
      for (const m of this.mercs.values()) {
        m.x = clampToHall(m.x, "x", 14);
        m.y = clampToHall(m.y, "y", 14);
      }
      for (const e of this.enemies.values()) {
        e.x = clampToHall(e.x, "x", 14);
        e.y = clampToHall(e.y, "y", 14);
      }
      for (const s of this.slots.values()) {
        s.state.x = clampToHall(s.state.x, "x", PLAYER_RADIUS);
        s.state.y = clampToHall(s.state.y, "y", PLAYER_RADIUS);
      }
    }
  }

  /** 시전이 끊긴 운석(시전자가 쓰러졌거나 무기를 바꿨거나 부활한 경우)을 치운다 */
  private pruneCasts(): void {
    for (const key of [...this.casts.keys()]) {
      const active = key < 0 ? (this.slots.get(-key)?.windT ?? 0) > 0 && !this.slots.get(-key)!.state.down : (() => {
        const m = this.mercs.get(key);
        if (m) return m.respawn <= 0 && m.atkT > 0;
        const en = this.enemies.get(key); // 적 마법사
        return !!en && en.atkT > 0;
      })();
      if (!active) this.casts.delete(key);
    }
  }

  /** 주인공이 마우스로 가리킨 낙하 지점(사거리 안으로 제한) */
  private heroSpot(s: Slot, w: { reach: number; type: number }): [number, number] {
    const p = s.state;
    const maxD = w.reach * rangeMultFor(w.type, s.mods.heroRange);
    const d = Math.max(40, Math.min(maxD, s.input.dist && s.input.dist > 0 ? s.input.dist : maxD * 0.7));
    return [clampToWorld(p.x + Math.cos(p.aim) * d, 10), clampToWorld(p.y + Math.sin(p.aim) * d, 10)];
  }

  /** 점들 가운데 반경 안에 가장 많이(가중치 합) 모이는 곳을 찾는다. 모인 점들의 무게중심을 돌려준다. */
  private meteorSpot(from: { x: number; y: number }, reach: number, radius: number, pts: { x: number; y: number; w: number }[]): [number, number] | null {
    const cand = pts.filter((t) => Math.hypot(t.x - from.x, t.y - from.y) <= reach).sort((a, b) => Math.hypot(a.x - from.x, a.y - from.y) - Math.hypot(b.x - from.x, b.y - from.y)).slice(0, 60);
    let best = -1;
    let bx = 0;
    let by = 0;
    for (const c of cand) {
      let sum = 0;
      let cx = 0;
      let cy = 0;
      for (const t of pts) {
        if (Math.hypot(t.x - c.x, t.y - c.y) > radius * 0.85) continue;
        sum += t.w;
        cx += t.x * t.w;
        cy += t.y * t.w;
      }
      if (sum > best) {
        best = sum;
        bx = cx / sum;
        by = cy / sum;
      }
    }
    if (best <= 0) return null;
    // 사거리 끝을 넘지 않게
    const d = Math.hypot(bx - from.x, by - from.y);
    if (d > reach) {
      bx = from.x + ((bx - from.x) / d) * reach;
      by = from.y + ((by - from.y) / d) * reach;
    }
    return [bx, by];
  }

  /** 적들의 위치(가중치 포함). lead초 뒤의 예상 위치로 치면 움직이는 적 앞을 겨눈다(한 번에 150px까지만 앞선다). */
  private enemyPoints(lead = 0): { x: number; y: number; w: number }[] {
    return [...this.enemies.values()].map((e) => {
      let x = e.x;
      let y = e.y;
      const v = lead > 0 ? this.eVel.get(e.id) : undefined;
      if (v) {
        let dx = v[2] * lead;
        let dy = v[3] * lead;
        const dl = Math.hypot(dx, dy);
        if (dl > 150) {
          dx *= 150 / dl;
          dy *= 150 / dl;
        }
        x += dx;
        y += dy;
      }
      return { x, y, w: e.boss ? 6 : e.type === ARCHER ? 1.4 : 1 };
    });
  }

  /** 용병 마법사가 주문을 외우는 동안(낙하 직전까지) 가장 빽빽한 곳으로 낙하 지점을 천천히 옮긴다 */
  private steerMeteor(m: Merc, st: UnitStats, dt: number): void {
    const cast = this.casts.get(m.id);
    if (!cast || m.atkT <= TUNE.MAGE_LOCK_SEC) return;
    cast.scanT = (cast.scanT ?? 0) - dt;
    if (cast.scanT > 0) return;
    cast.scanT = 0.3;
    const spot = this.meteorSpot(m, st.reach, cast.radius, this.enemyPoints(Math.min(1.5, m.atkT)));
    if (!spot) return;
    const dx = spot[0] - cast.x;
    const dy = spot[1] - cast.y;
    const dl = Math.hypot(dx, dy);
    const k = dl > 150 ? 150 / dl : 1; // 한 번에 너무 멀리 튀지 않게
    cast.x += dx * k;
    cast.y += dy * k;
  }

  /** 운석이 떨어져 폭발한다: 반경 안의 적(토너먼트에서는 상대 선수)에게 방패를 무시한 큰 피해. 중심이 가장 세고 가장자리는 약하다. */
  private landMeteor(x: number, y: number, radius: number, damage: number, ownerId: number, crit: boolean, src?: Merc): void {
    this.boss.meteorBarriers(x, y, radius, damage); // 얼음벽은 범위 공격이 맞은 조각마다 1회 깎인다
    this.pushEvent(EVT_METEOR, x, y, src ? 0 : 2, radius, ownerId); // owner = 쏜 플레이어, ang 2 = 주인공이 직접 쏜 마법(파랑), 용병 마법사는 초록
    const scale = (d: number) => 1 - TUNE.MAGE_FALLOFF * Math.min(1, d / radius);
    if (this.phase === "tournament") {
      for (const f of this.duelFoes(ownerId)) {
        const d = Math.hypot(f.x - x, f.y - y);
        if (d > radius + f.radius) continue;
        f.hit({ damage: damage * scale(d), charge: 0, srcType: MAGE, fromAngle: Math.atan2(y - f.y, x - f.x), crit, pierceGuard: true, by: src });
      }
      return;
    }
    let struck = 0;
    for (const e of [...this.enemies.values()]) {
      const d = Math.hypot(e.x - x, e.y - y);
      if (d > radius + radiusOf(e)) continue;
      struck++;
      this.damageEnemy(e, { damage: damage * scale(d), charge: 0, srcType: MAGE, fromAngle: Math.atan2(y - e.y, x - e.x), crit, pierceGuard: true }, ownerId, src);
    }
    if (src && skillOn(MAGE, src.tier, 3)) {
      this.embers.push({ x, y, r: radius * 0.8, t: SK.emberSec, dps: damage * SK.emberDps, owner: ownerId, src });
      this.pushEvent(EVT_MERC_SKILL, x, y, radius * 0.8, MAGE * 10 + 3, ownerId); // ang = 불이 타는 반경
    }
    if (src && struck > 1) src.career.aoe += struck - 1; // 한 번에 여럿 맞힌 횟수(기록만. 피해는 각 적에게 준 만큼 이미 기여도에 들어간다)
  }

  private pendingMeteors: { t: number; x: number; y: number; radius: number; dmg: number; owner: number; src: Merc }[] = [];

  /** 액티브 스킬(2·4단계): 쿨다운이 돌아오면 상황을 보고 자동으로 쓴다. 토너먼트에서는 쓰지 않는다. */
  private stepActives(dt: number): void {
    if (!TUNE.LV_MODE || this.phase === "tournament") return;
    if (this.pendingMeteors.length > 0) {
      for (const q of this.pendingMeteors) {
        q.t -= dt;
        if (q.t <= 0) this.landMeteor(q.x, q.y, q.radius, q.dmg, q.owner, false, q.src);
      }
      this.pendingMeteors = this.pendingMeteors.filter((q) => q.t > 0);
    }
    for (const m of this.mercs.values()) {
      if (m.respawn > 0) {
        m.stealthT = 0;
        continue;
      }
      if ((m.stealthT ?? 0) > 0) {
        m.stealthT = Math.max(0, m.stealthT! - dt);
        if (m.stealthT === 0) {
          m.stealthShot = true;
          this.pushEvent(EVT_MERC_SKILL, m.x, m.y, 0, ARCHER * 10 + 5, m.owner); // 은신이 풀림(소리만, 번호 5는 스킬 표에 없는 '해제')
        }
      }
      if ((m.tauntT ?? 0) > 0) m.tauntT = Math.max(0, m.tauntT! - dt);
      if ((m.dashT ?? 0) > 0) m.dashT = Math.max(0, m.dashT! - dt);
      if ((m.guardT ?? 0) > 0) this.stepGuard(m, dt);
      const cd = (m.skCd ??= [0, 0]);
      cd[0] = Math.max(0, cd[0] - dt);
      cd[1] = Math.max(0, cd[1] - dt);
      if (m.stunT && m.stunT > 0) continue;
      m.skThink = (m.skThink ?? 0) - dt;
      if (m.skThink > 0) continue;
      m.skThink = 0.25;
      for (const n of [2, 4] as const) {
        const i = n / 2 - 1;
        if (cd[i]! > 0 || !skillOn(m.type, m.tier, n)) continue;
        if (this.tryActive(m, n)) cd[i] = ACTIVE_CD[m.type]![i]!;
      }
    }
  }

  /** 수비 태세: 쉬지 않고 정면 부채꼴(가장 가까운 적 쪽)을 찌르고, 그 안으로 날아오는 적 화살을 막는다 */
  private stepGuard(m: Merc, dt: number): void {
    m.guardT = Math.max(0, m.guardT! - dt);
    m.guardTick = (m.guardTick ?? 0) - dt;
    if (m.guardTick > 0) return;
    m.guardTick = SK.stanceStep;
    const st = this.mercStats(m);
    const range = st.reach * SK.stanceRange;
    const target = this.nearestEnemyTo(m, range);
    const ang = target ? Math.atan2(target.y - m.y, target.x - m.x) : m.atkAng;
    let hit = false;
    for (const e of this.enemiesNear(m.x, m.y, range)) {
      if (Math.abs(angleDiff(Math.atan2(e.y - m.y, e.x - m.x), ang)) > SK.stanceHalf) continue;
      this.skillHit(m, e, SK.stanceDmg);
      hit = true;
    }
    this.bullets = this.bullets.filter((b) => !(b.hostile && Math.hypot(b.x - m.x, b.y - m.y) <= range && Math.abs(angleDiff(Math.atan2(b.y - m.y, b.x - m.x), ang)) <= SK.stanceHalf));
    if (hit || target) this.pushEvent(EVT_MERC_SKILL, m.x, m.y, ang, SPEAR * 10 + 6, m.owner); // 찌르는 모습(이름 글자 없이)
  }

  private enemiesNear(x: number, y: number, r: number): Enemy[] {
    const out: Enemy[] = [];
    for (const e of this.enemies.values()) if (e.hp > 0 && Math.hypot(e.x - x, e.y - y) <= r + radiusOf(e)) out.push(e);
    return out;
  }
  private nearestEnemyTo(m: Merc, r: number): Enemy | undefined {
    let best: Enemy | undefined;
    let bd = Infinity;
    for (const e of this.enemies.values()) {
      if (e.hp <= 0) continue;
      const d = Math.hypot(e.x - m.x, e.y - m.y) - radiusOf(e);
      if (d < bd && d <= r) {
        bd = d;
        best = e;
      }
    }
    return best;
  }
  private skillHit(m: Merc, e: Enemy, mult: number, pierce = false): void {
    const st = this.mercStats(m);
    this.damageEnemy(e, { damage: st.damage * mult, charge: 0, srcType: m.type, srcTier: m.tier, fromAngle: Math.atan2(m.y - e.y, m.x - e.x), crit: false, pierceGuard: pierce }, m.owner, m);
  }
  private stunEnemy(e: Enemy, sec: number): void {
    const t = e.boss ? sec * 0.3 : sec;
    if (t > (e.stunT ?? 0)) e.stunT = t;
    e.atkT = 0;
  }
  private skillFx(m: Merc, n: number, ang: number, x = m.x, y = m.y): void {
    this.pushEvent(EVT_MERC_SKILL, x, y, ang, m.type * 10 + n, m.owner);
  }

  /** 조건이 맞으면 스킬을 써서 true를 돌려준다 */
  private tryActive(m: Merc, n: 2 | 4): boolean {
    const st = this.mercStats(m);
    const away = (e: Enemy) => Math.atan2(m.y - e.y, m.x - e.x);
    switch (m.type) {
      case ARCHER: {
        if (n === 2) {
          const e = this.nearestEnemyTo(m, SK.jumpTrigger);
          if (!e) return false;
          const a = away(e);
          this.skillFx(m, n, a);
          m.x = clampToWorld(m.x + Math.cos(a) * SK.jumpDist, 14);
          m.y = clampToWorld(m.y + Math.sin(a) * SK.jumpDist, 14);
          this.skillFx(m, n, a);
          return true;
        }
        const e = this.nearestEnemyTo(m, st.reach * 1.1);
        if (!e) return false;
        m.stealthT = SK.stealthSec;
        this.skillFx(m, n, 0);
        return true;
      }
      case CAVALRY: {
        const e = this.nearestEnemyTo(m, n === 2 ? 700 : SK.phantomLen);
        if (!e) return false;
        const a = Math.atan2(e.y - m.y, e.x - m.x);
        if (n === 2) {
          if (m.momentum > 0.5) return false;
          for (const o of this.mercs.values()) {
            if (o.owner !== m.owner || o.type !== CAVALRY || o.respawn > 0 || Math.hypot(o.x - m.x, o.y - m.y) > SK.dashRadius) continue;
            o.dashT = SK.dashSec;
            o.momentum = Math.max(o.momentum, 0.8);
          }
          this.skillFx(m, n, a);
          return true;
        }
        this.skillFx(m, n, a);
        const c = Math.cos(a);
        const sn = Math.sin(a);
        for (const t of this.enemies.values()) {
          if (t.hp <= 0) continue;
          const dx = t.x - m.x;
          const dy = t.y - m.y;
          const along = dx * c + dy * sn;
          const side = Math.abs(-dx * sn + dy * c);
          if (along < 0 || along > SK.phantomLen || side > SK.phantomWid / 2 + radiusOf(t)) continue;
          this.skillHit(m, t, SK.phantomDmg);
        }
        return true;
      }
      case SPEAR: {
        if (n === 2) {
          // 수비 태세: 사거리 안에 적이 둘 이상이면 3초간 정면을 쉬지 않고 찌르며 화살을 막는다
          const near = this.enemiesNear(m.x, m.y, st.reach * SK.stanceRange);
          if (near.length < SK.stanceTrigger || (m.guardT ?? 0) > 0) return false;
          m.guardT = SK.stanceSec;
          m.guardTick = 0;
          this.skillFx(m, n, Math.atan2(near[0]!.y - m.y, near[0]!.x - m.x));
          return true;
        }
        const e = this.nearestEnemyTo(m, SK.lungeRange);
        if (!e) return false;
        const a = Math.atan2(e.y - m.y, e.x - m.x);
        const d = Math.max(0, Math.hypot(e.x - m.x, e.y - m.y) - st.reach * 0.7);
        this.skillFx(m, n, a);
        m.x = clampToWorld(m.x + Math.cos(a) * d, 14);
        m.y = clampToWorld(m.y + Math.sin(a) * d, 14);
        this.skillHit(m, e, SK.lungeDmg);
        this.stunEnemy(e, 0.5);
        return true;
      }
      case SHIELD: {
        if (n === 2) {
          const near = this.enemiesNear(m.x, m.y, st.reach + 40);
          if (near.length === 0) return false;
          for (const e of near) {
            this.skillHit(m, e, SK.bashDmg);
            this.knockBack(e, away(e), SK.bashKnock);
            this.stunEnemy(e, SK.bashStun);
          }
          this.skillFx(m, n, m.atkAng);
          return true;
        }
        if (this.enemiesNear(m.x, m.y, SK.tauntRange).length < 3) return false;
        m.tauntT = SK.tauntSec;
        this.skillFx(m, n, 0);
        return true;
      }
      case BLUNT: {
        if (n === 2) {
          let best: Enemy | undefined;
          let bc = 1;
          for (const e of this.enemies.values()) {
            if (e.hp <= 0 || Math.hypot(e.x - m.x, e.y - m.y) > SK.leapRange) continue;
            const c = this.enemiesNear(e.x, e.y, SK.leapRadius).length;
            if (c > bc) {
              bc = c;
              best = e;
            }
          }
          if (!best) return false;
          const a = Math.atan2(best.y - m.y, best.x - m.x);
          m.x = clampToWorld(best.x - Math.cos(a) * 40, 14);
          m.y = clampToWorld(best.y - Math.sin(a) * 40, 14);
          this.skillFx(m, n, a, best.x, best.y);
          for (const e of this.enemiesNear(best.x, best.y, SK.leapRadius)) {
            this.skillHit(m, e, SK.leapDmg);
            this.stunEnemy(e, SK.leapStun);
          }
          return true;
        }
        if (this.enemiesNear(m.x, m.y, SK.quakeRadius - 20).length < 3) return false;
        this.skillFx(m, n, 0);
        for (const e of this.enemiesNear(m.x, m.y, SK.quakeRadius)) {
          this.skillHit(m, e, SK.quakeDmg);
          this.stunEnemy(e, SK.quakeStun);
        }
        return true;
      }
      case MAGE: {
        if (n === 2) {
          const e = this.nearestEnemyTo(m, SK.blinkTrigger);
          if (!e) return false;
          const a = away(e);
          this.skillFx(m, n, a);
          m.x = clampToWorld(m.x + Math.cos(a) * SK.blinkDist, 14);
          m.y = clampToWorld(m.y + Math.sin(a) * SK.blinkDist, 14);
          this.skillFx(m, n, a);
          this.casts.delete(m.id); // 외우던 주문은 끊긴다
          return true;
        }
        const pool = this.enemiesNear(m.x, m.y, st.reach);
        if (pool.length < 3) return false;
        const spots: Enemy[] = [];
        for (const e of pool.sort((a, b) => this.enemiesNear(b.x, b.y, st.splash).length - this.enemiesNear(a.x, a.y, st.splash).length)) {
          if (spots.every((s) => Math.hypot(s.x - e.x, s.y - e.y) > st.splash)) spots.push(e);
          if (spots.length >= SK.chainCount) break;
        }
        spots.forEach((e, i) => this.pendingMeteors.push({ t: 0.3 + i * SK.chainGap, x: e.x, y: e.y, radius: st.splash, dmg: st.damage, owner: m.owner, src: m }));
        this.skillFx(m, n, 0);
        return true;
      }
    }
    return false;
  }

  /** 불씨: 남은 시간 동안 안의 적에게 초당 피해(방패 무시) */
  private stepEmbers(dt: number): void {
    if (this.embers.length === 0) return;
    for (const f of this.embers) {
      f.t -= dt;
      for (const e of [...this.enemies.values()]) {
        if (e.hp <= 0 || Math.hypot(e.x - f.x, e.y - f.y) > f.r + radiusOf(e)) continue;
        this.damageEnemy(e, { damage: f.dps * dt, charge: 0, srcType: MAGE, fromAngle: 0, pierceGuard: true, dot: true }, f.owner, f.src);
      }
    }
    this.embers = this.embers.filter((f) => f.t > 0);
  }

  /** 마법사: 궁병처럼 근접한 적에게서 거리를 벌리고, 사거리 안에서 적이 가장 많이 모인 곳에 운석을 떨어뜨린다. 주문을 외우는(3초) 동안은 움직이지 못한다. */
  private aiMage(c: AiCtx): void {
    const { m, st, dt } = c;
    // 가까이 온 근접 위협에서 물러난다(주문을 시작하지 않는다)
    let threat: Target | null = null;
    let gapBest = Infinity;
    for (const t of c.targets) {
      if (t.ranged) continue;
      const d = Math.hypot(t.x - m.x, t.y - m.y);
      const danger = (t.hero ? 50 : ENEMY_STATS[t.type]?.reach ?? MERC_STATS[t.type]?.reach ?? 40) + t.r + st.radius + TUNE.ARCHER_KITE_MARGIN + 30;
      if (d >= danger || d - danger >= gapBest) continue;
      threat = t;
      gapBest = d - danger;
    }
    if (threat && !c.ordered) {
      m.face = Math.atan2(threat.y - m.y, threat.x - m.x);
      m.intent = INTENT.KITE;
      let ax = m.x - threat.x;
      let ay = m.y - threat.y;
      const al = Math.hypot(ax, ay) || 1;
      ax /= al;
      ay /= al;
      const hl = c.homeDist || 1;
      ax += ((c.home[0] - m.x) / hl) * ARCHER_KITE_HOME_PULL;
      ay += ((c.home[1] - m.y) / hl) * ARCHER_KITE_HOME_PULL;
      const ll = Math.hypot(ax, ay) || 1;
      const step = st.speed * ARCHER_KITE_SPEED_MULT * dt;
      m.x += (ax / ll) * step;
      m.y += (ay / ll) * step;
      return;
    }
    const duel0 = this.phase === "tournament";
    if (m.cd <= 0 && c.targets.length > 0) {
      const spot = this.meteorSpot(m, st.reach, st.splash, duel0 ? c.targets.map((t) => ({ x: t.x, y: t.y, w: t.hero ? 3 : 1 })) : this.enemyPoints(1.5));
      if (spot) {
        m.atkT = st.windup;
        m.atkAng = Math.atan2(spot[1] - m.y, spot[0] - m.x);
        m.face = m.atkAng;
        this.casts.set(m.id, { x: spot[0], y: spot[1], total: st.windup, radius: st.splash });
        return;
      }
    }
    // 사거리 밖에 적이 있으면 진형에서 조금(마법사의 활동 범위) 앞으로 나가 사거리 끝 근처에 선다
    const near = m.cd <= 0 ? this.nearestTarget(c, m, st.reach + 170) : null;
    if (near && c.homeDist < (c.fort ? 60 : 200)) {
      m.face = Math.atan2(near.t.y - m.y, near.t.x - m.x);
      this.moveToward(m, near.t.x, near.t.y, st.speed, dt, st.reach * TUNE.ARCHER_REACH_FRAC);
      return;
    }
    this.aiGoHome(c);
  }

  /** 토너먼트: 독에 걸린 선수(주인공은 -번호, 용병은 용병 번호) */
  private duelPoison = new Map<number, { t: number; dps: number; pulse: number }>();

  private poisonFriendly(key: number, total: number): void {
    const dps = total / POISON_SEC;
    const cur = this.duelPoison.get(key);
    this.duelPoison.set(key, { t: POISON_SEC, dps: Math.max(dps, cur && cur.t > 0 ? cur.dps : 0), pulse: cur?.pulse ?? POISON_PULSE_SEC });
  }

  /** 토너먼트 독: 0.5초마다 한 번씩 지속 피해로 들어간다(피해 감소 카드가 매번 적용되어 잔 피해에 강하다) */
  private tickDuelPoison(dt: number, friendlies: Friendly[]): void {
    for (const [key, p] of [...this.duelPoison]) {
      const f = friendlies.find((x) => (x.merc ? x.merc.id : -x.ownerId) === key);
      p.t -= dt;
      if (!f || p.t <= 0) {
        this.duelPoison.delete(key);
        continue;
      }
      p.pulse -= dt;
      if (p.pulse <= 0) {
        p.pulse += POISON_PULSE_SEC;
        f.hit({ damage: p.dps * POISON_PULSE_SEC, charge: 0, srcType: -1, fromAngle: 0, dot: true });
      }
    }
  }

  /** 독 피해를 한 틱 입힌다. 숫자는 0.5초마다 모아서 띄운다. 죽으면 true */
  private tickPoison(e: Enemy, dt: number): boolean {
    if (!e.poisonT || e.poisonT <= 0) return false;
    const step = Math.min(dt, e.poisonT);
    e.poisonT -= dt;
    const dmg = (e.poisonDps ?? 0) * step;
    const owner = this.slots.get(e.poisonOwner ?? 0);
    const dealt = Math.min(dmg, Math.max(0, e.hp));
    e.hp -= dmg;
    e.poisonAcc = (e.poisonAcc ?? 0) + dmg;
    if (owner) this.addDealt(owner, e.poisonSrc, ARCHER, dealt);
    if (e.poisonSrc) { e.poisonSrc.career.dealt += dealt; this.meritMerc(e.poisonSrc, dealt); }
    if (e.poisonAcc >= 1 || (e.poisonT <= 0 && e.poisonAcc > 0.05)) {
      this.pushDamage(EVT_DMG_POISON, e.id, e.x, e.y, e.poisonAcc, e.poisonOwner ?? 0);
      e.poisonAcc = 0;
    }
    if (e.hp <= 0) {
      this.killEnemy(e, e.poisonOwner ?? 0, e.poisonSrc);
      return true;
    }
    return false;
  }

  /** 고정 피해 감소: 한 번에 받는 피해에서 flat을 뺀다(상한 없음). 기본은 0까지 줄어 피해가 아예 안 들어올 수 있다(독도 막는다). */
  private armorCut(body: number, flat: number): number {
    if (body <= 0 || flat <= 0) return body;
    return Math.max(Math.min(body, TUNE.ARMOR_MIN_DAMAGE), body - flat);
  }

  /** 넉백: 맞은 적이 공격해 온 쪽 반대로 밀려나고, 하던 공격 동작이 끊기며 잠깐 공격하지 못한다. 보스는 덜 밀린다. */
  private knockBack(e: Enemy, fromAngle: number, amount: number): void {
    if (amount <= 0) return;
    const dist = Math.min(TUNE.KNOCK_MAX, amount * (e.boss ? KNOCK_BOSS_FACTOR : 1));
    e.x = clampToWorld(e.x - Math.cos(fromAngle) * dist, 14);
    e.y = clampToWorld(e.y - Math.sin(fromAngle) * dist, 14);
    e.atkT = 0;
    e.cd = Math.max(e.cd, KNOCK_STUN_SEC);
    this.pushEvent(EVT_KNOCK, e.x, e.y, fromAngle + Math.PI);
  }

  /** 용병이 밀려난다(창병 카운터). 하던 공격은 끊기고 잠깐 움직일 수 없다. */
  private knockMerc(m: Merc, fromAngle: number, amount: number): void {
    const dist = Math.min(TUNE.KNOCK_MAX, amount);
    m.x = clampToWorld(m.x - Math.cos(fromAngle) * dist, 14);
    m.y = clampToWorld(m.y - Math.sin(fromAngle) * dist, 14);
    m.atkT = 0;
    m.cd = Math.max(m.cd, KNOCK_STUN_SEC);
    this.pushEvent(EVT_KNOCK, m.x, m.y, fromAngle + Math.PI);
  }

  /** 피의 갈증: 때린 쪽(용병 또는 주인공)이 체력을 회복한다 */
  private lifesteal(owner: Slot, src: Merc | undefined, amount: number): void {
    if (src) {
      if (src.respawn <= 0) {
        const hb = src.hp;
        src.hp = Math.min(this.mercStats(src).hp, src.hp + amount * (MERC_LIFESTEAL_MULT[src.type] ?? 1));
        this.healPop(src.id, src.x, src.y, src.hp - hb, src.owner);
      }
    } else if (!owner.state.down) {
      const hb = owner.state.hp;
      owner.state.hp = Math.min(owner.state.maxHp, owner.state.hp + amount);
      this.healPop(-owner.state.id, owner.state.x, owner.state.y, owner.state.hp - hb, owner.state.id);
    }
  }

  /** 되돌려받은 피해(방패·방어와 무관하게 몸에 직접 들어간다) */
  private reflectToEnemy(e: Enemy, amount: number, ownerId: number, src?: Merc): void {
    this.pushDamage(EVT_REFLECT, e.id, e.x, e.y, amount, ownerId);
    // 반사로 준 피해도 흡혈(카드·전설)을 받는다
    const owner = this.slots.get(ownerId);
    if (owner) {
      const scope: LegendScope = src ? src.type : "hero";
      const steal = (src ? this.pstat(src, owner.mods, "lifesteal") : owner.mods.heroLifesteal) + (hasLegend(owner.mods, "bloodthirst", scope) ? LEGEND_CONST.bloodthirstFrac : 0);
      const dealt = Math.min(amount, Math.max(0, e.hp));
      if (steal > 0 && dealt > 0) this.lifesteal(owner, src, dealt * steal);
      this.addDealt(owner, src, src ? src.type : SPEAR, dealt);
    }
    if (src) { src.career.dealt += amount; this.meritMerc(src, amount); }
    e.hp -= amount;
    if (e.hp <= 0) this.killEnemy(e, ownerId, src);
  }

  /** 근접 반사(카드): 근접 공격을 받을 때마다 고정 피해를 공격자에게 돌려준다(방어·방패와 무관). 화살·마법·독에는 없다. */
  private thorns(owner: Slot | undefined, h: Hit, src?: Merc): void {
    if (!owner || h.dot || h.pierceGuard || !h.src) return;
    const flat = src ? mstat(owner.mods, src.type, "thorns") : owner.mods.heroThorns;
    if (flat <= 0) return;
    const attacker = h.src as Enemy;
    // 반사 피해도 공격력(%)·단계 배율을 받는다
    const dmgMult = src ? this.pstat(src, owner.mods, "dmg") * tierDmg(src.tier) * this.lvDmg(src) : owner.mods.heroDmg;
    if (this.enemies.has(attacker.id)) this.reflectToEnemy(attacker, flat * dmgMult, owner.state.id, src);
  }

  private killEnemy(e: Enemy, ownerId: number, src?: Merc): void {
    if (!this.enemies.delete(e.id)) return; // 이미 쓰러짐
    if (e.supply) {
      const id = this.nextEntityId++;
      this.rice.set(id, { id, x: e.x, y: e.y, left: SUPPLY.riceSec });
      this.pushEvent(EVT_RICE, e.x, e.y, 0, 0, ownerId);
    }
    if (!e.boss) this.boss.onDeath(e.x, e.y, e.type, 0, !!e.skel); // 안개 속이면 시체가 남는다
    const owner = this.slots.get(ownerId);
    const killBonus = this.killMerit(e.maxHp, !!e.boss);
    if (src) {
      src.career.kills++;
      this.meritMerc(src, killBonus * (src.type === ARCHER || src.type === MAGE ? 1 + TUNE.MXP_RANGED_KILL : 1)); // 막타: 그 적 체력의 일부를 더 인정한다
      if (this.persona(src).killHaste) src.hasteT = KILL_HASTE_SEC; // 날쌘: 처치하면 잠깐 빨라진다
    }
    if (e.contrib && e.contrib.size > 0) {
      // 어시스트: 최근 몇 초 안에 피해를 준 다른 용병들이 처치 보너스의 일부를, 준 피해의 제곱 비율로 나눈다(많이 준 쪽이 더 가져간다)
      const mates: { m: Merc; w: number }[] = [];
      let total = 0;
      for (const [mid, c] of e.contrib) {
        const mm = this.mercs.get(mid);
        if (!mm || mm === src || this.time - c.t > TUNE.MXP_ASSIST_SEC) continue;
        const w = c.d * c.d;
        mates.push({ m: mm, w });
        total += w;
      }
      for (const a of mates) {
        a.m.career.assists++;
        this.meritMerc(a.m, killBonus * TUNE.MXP_ASSIST_POOL * (a.w / total));
      }
    }
    const wscope = String(src ? src.type : "hero");
    if (owner && hasLegend(owner.mods, "warcry", src ? src.type : "hero")) {
      owner.haste[wscope] = Math.min(LEGEND_CONST.warcryMax, (owner.haste[wscope] ?? 0) + 1);
      owner.hasteT[wscope] = LEGEND_CONST.warcrySec;
    }
    if (owner) {
      owner.state.kills++;
      if (!src && this.phase !== "tournament") { const wt = WEAPONS[owner.state.weapon]!.type; owner.detail.heroKills[wt] = (owner.detail.heroKills[wt] ?? 0) + 1; }
      const loot = Math.round((ENEMY_GOLD[e.type] ?? 0) * owner.mods.goldMult * (e.boss ? 5 : 1));
      owner.state.gold += loot;
      owner.stats.gold += loot;
    }
    // 경험치: 일부는 처치한 사람에게, 나머지는 모든 플레이어에게 똑같이 나눈다
    const xp = (ENEMY_XP[e.type] ?? 0) * (e.boss ? 5 : 1);
    const shared = (xp * TUNE.XP_TEAM_SHARE) / this.slots.size;
    for (const s of this.slots.values()) this.giveXp(s.state.id, shared);
    if (owner) this.giveXp(owner.state.id, xp * (1 - TUNE.XP_TEAM_SHARE));
    if (e.flag && e.squad && this.squads.get(e.squad)?.cmd) {
      this.pushEvent(EVT_BOSSFX, e.x, e.y, 0, BFX_IMPACT); // 깃발이 꺾이며 대열이 무너진다
      this.releaseCommand(e.squad);
    }
    if (e.squad) this.onSquadMemberDown(e.squad);
    if (e.boss) this.onBossDown(e);
  }

  /** 경험치를 주고, 레벨업하면 선택 횟수를 쌓는다. 선택지는 한 번에 하나씩 뜬다. */
  /** 주인공 최대 체력 = (기본 + 레벨당 증가) x (1 + 체력 카드 합). 늘어난 만큼 지금 체력도 올려 준다 */
  private recalcHeroHp(s: Slot): void {
    const p = s.state;
    const base = TUNE.PLAYER_MAX_HP + TUNE.HERO_HP_PER_LEVEL * (p.level - 1);
    const next = Math.round(base * (1 + s.mods.heroHp));
    const delta = next - p.maxHp;
    p.maxHp = next;
    if (delta > 0) p.hp += delta;
    else p.hp = Math.min(p.hp, p.maxHp);
  }

  giveXp(playerId: number, amount: number): void {
    const s = this.slots.get(playerId);
    if (!s || amount <= 0) return;
    const p = s.state;
    p.xp += amount * s.mods.xpMult; // 경험치 획득 능력
    let leveled = false;
    while (p.xp >= p.xpNeed) {
      p.xp -= p.xpNeed;
      p.level++;
      this.recalcHeroHp(s);
      s.leadFlat += TUNE.LEADERSHIP_PER_LEVEL; // 레벨업마다 통솔력
      p.xpNeed = xpNeeded(p.level);
      p.pending++;
      leveled = true;
    }
    if (leveled) this.recalcLeadership(s);
    if (leveled && !p.down) this.levelUpPush(p);
    if (p.pending > 0 && p.offer.length === 0) p.offer = this.rollOffer(s);
  }

  /** 레벨업 순간 주변 적을 밀어내고 잠깐 공격하지 못하게 한다(카드를 고를 숨 돌릴 틈) */
  private levelUpPush(p: PlayerState): void {
    for (const e of this.enemies.values()) {
      const dx = e.x - p.x;
      const dy = e.y - p.y;
      const d = Math.hypot(dx, dy);
      if (d > LEVELUP_PUSH_RADIUS) continue;
      const nx = d > 0.001 ? dx / d : Math.cos(e.id);
      const ny = d > 0.001 ? dy / d : Math.sin(e.id);
      e.x = clampToWorld(e.x + nx * LEVELUP_PUSH_DISTANCE, 14);
      e.y = clampToWorld(e.y + ny * LEVELUP_PUSH_DISTANCE, 14);
      e.atkT = 0; // 하던 공격 동작을 끊는다
      e.cd = Math.max(e.cd, LEVELUP_STUN_SEC);
    }
  }

  /** 레벨업 카드를 고른다. 선택은 각자 하며 게임은 멈추지 않는다. */
  pick(playerId: number, index: number): boolean {
    const s = this.slots.get(playerId);
    if (!s || s.state.pending <= 0 || !Number.isInteger(index)) return false;
    const offer = s.state.offer;
    const rowMode = offer.length === OFFER_SIZE * 2;
    const ci = offer[index];
    const card = ci !== undefined && ci >= 0 ? CARDS[ci] : undefined;
    if (!card) return false;
    this.applyCard(s, card.effect);
    s.picks.push(ci!);
    s.detail.cards[card.name] = (s.detail.cards[card.name] ?? 0) + 1;
    if (rowMode) {
      // 고른 줄은 비우고(-1), 다른 줄도 다 골랐거나 고를 카드가 없으면 레벨업 선택이 끝난다
      const r0 = Math.floor(index / OFFER_SIZE) * OFFER_SIZE;
      for (let k = r0; k < r0 + OFFER_SIZE; k++) offer[k] = -1;
      if (offer.some((v) => v >= 0)) return true;
    }
    s.state.rerolls = Math.min(REROLL_MAX, s.state.rerolls + REROLL_PER_PICK); // 레벨업 한 번을 마칠 때마다 새로고침 1회 적립
    s.state.pending--;
    if (s.offerBoxed && s.state.box > 0) s.state.box--; // 상자 보너스로 뽑힌 선택지를 골랐을 때만 상자를 쓴 것으로 센다
    s.state.offer = s.state.pending > 0 ? this.rollOffer(s) : [];
    return true;
  }

  /** 지금까지 고른 카드(CARDS 번호) */
  getPicks(playerId: number): number[] {
    return [...(this.slots.get(playerId)?.picks ?? [])];
  }

  /** 지금 제시된 카드를 새로 뽑는다(새로고침 1회 소모). 가능하면 지금 나온 카드는 제외한다. */
  reroll(playerId: number): boolean {
    const s = this.slots.get(playerId);
    if (!s || s.state.offer.length === 0 || s.state.rerolls <= 0) return false;
    s.state.rerolls--;
    const before = s.state.offer;
    const next = this.rollOffer(s, before);
    if (before.length === OFFER_SIZE * 2) {
      // 이미 고른 줄(모두 -1)은 그대로 비워 둔다
      for (const r0 of [0, OFFER_SIZE]) if (before.slice(r0, r0 + OFFER_SIZE).every((v) => v < 0)) for (let k = r0; k < r0 + OFFER_SIZE; k++) next[k] = -1;
    }
    s.state.offer = next;
    return true;
  }

  /** 서로 다른 카드 3장. 가중치로 뽑되, 가진 병종만 해당 카드가 나오고 세 장이 모두 같은 종류가 되지는 않게 한다. */
  private rollOffer(s: Slot, exclude: readonly number[] = []): number[] {
    s.offerBoxed = s.state.box > 0;
    const owned = new Set<number>();
    for (const m of this.mercs.values()) if (m.owner === s.state.id) owned.add(m.type);
    const count = (t: number) => [...this.mercs.values()].filter((m) => m.owner === s.state.id && m.type === t).length;
    let eligible = CARDS.map((c, i) => ({ c, i })).filter(
      ({ c }) =>
        (c.minLevel ?? 1) <= s.state.level &&
        (c.unitType === undefined || owned.has(c.unitType)) &&
        !(c.unique && c.effect.k === "legend" && s.state.legends.includes(legendKey(c.effect.id, c.effect.scope))),
    );
    const allEligible = eligible;
    // 새로고침은 방금 본 카드를 빼고 뽑는다(남는 카드가 모자라면 그대로 둔다)
    const fresh = eligible.filter(({ i }) => !exclude.includes(i));
    if (fresh.length >= OFFER_SIZE) eligible = fresh;
    // 한 병종을 많이 거느릴수록 그 병종 카드가 더 자주 나온다(최대 2배)
    // 통솔력이 거의 다 찼으면 통솔력 카드가 더 자주 나온다(자리가 없어 용병을 못 사는 일이 없도록)
    const leadFull = this.leadershipUsed(s.state.id) >= s.state.leadership - 1 ? 2.5 : 1;
    const weightOf = (c: (typeof CARDS)[number]) =>
      (c.unitType === undefined ? c.weight : c.weight * Math.min(2, 1 + 0.25 * (count(c.unitType) - 1))) * luckWeight(c.rarity, s.state.luck + (s.state.box > 0 ? TUNE.CHEST_LUCK_BONUS : 0)) * (c.effect.k === "leadership" || c.effect.k === "leadershipPct" ? leadFull : 1); // 행운이 높을수록 높은 등급이 잘 뜬다
    const drawN = (from: typeof eligible, n: number): number[] => {
      const pool = [...from];
      const out: number[] = [];
      while (out.length < n && pool.length > 0) {
        let roll = this.rng() * pool.reduce((sum, { c }) => sum + weightOf(c), 0);
        let k = 0;
        while (k < pool.length - 1 && roll >= weightOf(pool[k]!.c)) roll -= weightOf(pool[k++]!.c);
        out.push(pool.splice(k, 1)[0]!.i);
      }
      return out;
    };
    if (TUNE.CARD_ROWS) {
      // 두 줄: 주인공·운영 카드 3장 + 용병 카드 3장(모자라면 -1로 채운다). 새로고침은 방금 본 카드를 빼고 뽑는다
      const rowCards = (row: 0 | 1): number[] => {
        const base = allEligible.filter(({ c }) => cardRow(c) === row);
        const freshRow = base.filter(({ i }) => !exclude.includes(i));
        let picked = drawN(freshRow.length >= OFFER_SIZE ? freshRow : base, OFFER_SIZE);
        // 주인공 줄은 규모(통솔력·금화 등) 카드만 세 장 나오지 않게, 주인공 강화·전설이 한 장은 섞이도록 몇 번 다시 뽑는다
        for (let attempt = 0; row === 0 && attempt < 8 && picked.every((i) => CARDS[i]!.category === 0); attempt++) picked = drawN(freshRow.length >= OFFER_SIZE ? freshRow : base, OFFER_SIZE);
        while (picked.length < OFFER_SIZE) picked.push(-1);
        return picked;
      };
      return [...rowCards(0), ...rowCards(1)];
    }
    let best: number[] = [];
    for (let attempt = 0; attempt < 8; attempt++) {
      const pool = [...eligible];
      const picked: number[] = [];
      while (picked.length < OFFER_SIZE && pool.length > 0) {
        let roll = this.rng() * pool.reduce((sum, { c }) => sum + weightOf(c), 0);
        let k = 0;
        while (k < pool.length - 1 && roll >= weightOf(pool[k]!.c)) roll -= weightOf(pool[k++]!.c);
        picked.push(pool.splice(k, 1)[0]!.i);
      }
      best = picked;
      if (new Set(picked.map((i) => CARDS[i]!.category)).size > 1) break;
    }
    return best;
  }

  private applyCard(s: Slot, e: CardEffect): void {
    const m = s.mods;
    const p = s.state;
    // 용병 최대 체력이 바뀌면 지금 체력도 늘어난 만큼 함께 올려 준다
    const before = new Map<number, number>();
    for (const merc of this.mercs.values()) if (merc.owner === p.id) before.set(merc.id, this.mercStats(merc).hp);
    switch (e.k) {
      case "leadership": s.leadFlat += e.v; this.recalcLeadership(s); break;
      case "leadershipPct": s.leadPct += e.v; this.recalcLeadership(s); break;
      case "priceMult": p.priceMult *= e.v; break;
      case "goldMult": m.goldMult += e.v; break;
      case "xpMult": m.xpMult += e.v; break;
      case "bounty": m.bounty += e.v; break;
      case "luck": p.luck += e.v; break;
      case "mercStat": {
        const target = e.type === undefined ? m.all : m.type[e.type]!;
        target[e.stat] += e.v;
        if (e.stat === "quiver") for (const merc of this.mercs.values()) if (merc.owner === p.id && merc.type === ARCHER && merc.ammo !== undefined && (e.type === undefined || e.type === merc.type)) merc.ammo += Math.round(e.v); // 늘어난 만큼 지금 전통에도 채워 준다
        break;
      }
      case "legend":
        if (!m.legends.has(legendKey(e.id, e.scope))) {
          m.legends.add(legendKey(e.id, e.scope));
          p.legends.push(legendKey(e.id, e.scope));
        }
        break;
      case "heroMaxHp":
        m.heroHp += e.v;
        this.recalcHeroHp(s);
        break;
      case "heroSpeed": m.heroSpeed += e.v; break;
      case "heroDmg": m.heroDmg += e.v; break;
      case "heroKnock": m.heroKnock += e.v; break;
      case "heroThorns": m.heroThorns += e.v; break;
      case "heroDefense": m.heroDefense += e.v; break;
      case "heroDodge": m.heroDodge += e.v; break;
      case "heroRange": m.heroRange += e.v; break;
      case "heroPierce": m.heroPierce += e.v; break;
      case "heroMulti": m.heroMulti += e.v; break;
      case "cavKeep": m.cavLossMult *= 1 - e.v; break;
      case "heroQuiver": m.heroQuiver += Math.round(e.v); s.ammo += Math.round(e.v); break;
      case "heroPoison": m.heroPoison += e.v; break;
      case "heroArmor": m.heroArmor += e.v; break;
      case "heroCrit": m.heroCrit += e.v; break;
      case "heroCritMult": m.heroCritMult += e.v; break;
      case "heroArea": m.heroArea += e.v; break;
      case "heroFireRate": m.heroFireRate += e.v; break;
      case "heroRegen": m.heroRegen += e.v; break;
      case "heroShield": m.heroShield += e.v; p.shield += e.v; p.shieldMax += e.v; break;
      case "heroShieldRegen": m.heroShieldRegen += e.v; break;
      case "heroCast": m.heroCast += e.v; break;
      case "heroSkillPow": m.heroSkillPow += e.v; break;
      case "heroSkill": m.heroSkill += e.v; break;
      case "heroLifesteal": m.heroLifesteal += e.v; break;
    }
    for (const merc of this.mercs.values()) {
      const old = before.get(merc.id);
      if (old === undefined || merc.respawn > 0) continue;
      merc.hp += this.mercStats(merc).hp - old;
    }
  }

  private orderSeq = 0;
  /**
   * 지시(우클릭·개인 명령)를 무시하는가. 새 지시를 처음 받은 순간 한 번만 정한다(그 지시가 끝날 때까지 유지). 상한 30%이고,
   * 바로 앞 지시를 무시했다면 이번 지시는 반드시 따른다(연속으로 무시하지 않는다).
   */
  private ignoresOrder(m: Merc, seq: number): boolean {
    const p = Math.min(PERSONALITY_IGNORE_MAX, this.persona(m).ignore);
    if (p <= 0) return false;
    if (m.orderSeen !== seq) {
      m.orderSeen = seq;
      m.ignoring = !m.ignoredLast && this.rng() < p;
      m.ignoredLast = m.ignoring;
    }
    return !!m.ignoring;
  }
  /** 성격 효과를 켠다(테스트는 MERC_NO_PERSONALITY로 꺼서 지시·능력치가 흔들리지 않게 한다) */
  personality = !process.env.MERC_NO_PERSONALITY;
  private persona(m: Merc): Personality {
    return this.personality ? personalityOf(m.nameId) : NO_PERSONALITY;
  }
  /** 카드 능력치에 성격 보정을 더한 값: 배율 능력은 (1 + 값)배, 나머지는 더한다 */
  private pstat(m: Merc, mods: Mods, stat: MercStat): number {
    const base = mstat(mods, m.type, stat);
    const d = (this.persona(m).mods[stat] ?? 0) + (m.sit?.[stat] ?? 0); // 성격 + 지금 켜진 상황 효과
    if (!d) return base;
    return MULT_STATS.includes(stat) ? base * (1 + d) : base + d;
  }

  /** 궁병 용병의 전통 크기(기본 + 화살 수 카드) */
  mercQuiver(m: Merc): number {
    const mods = this.slots.get(m.owner)?.mods;
    return TUNE.MERC_QUIVER_SIZE + (mods ? Math.round(mstat(mods, m.type, "quiver")) : 0);
  }

  /** 레벨업 카드와 강화 단계가 반영된 용병 능력치 */
  mercStats(m: Merc): UnitStats {
    const base = MERC_STATS[m.type]!;
    const slot = this.slots.get(m.owner);
    const mods = slot?.mods;
    if (!mods) return base;
    const t = m.type;
    const tier = m.tier;
    const power = 1 + TUNE.MERC_TIER_POWER * tier; // 단계가 오를수록 더 강해지는 보너스(스노우볼)
    const hpMult = this.pstat(m, mods, "hp") * tierHp(tier) * this.lvHp(m) * power;
    const area = areaMultFor(t, this.pstat(m, mods, "area")); // 범위 카드는 검방병·둔기병·마법사에게만 듣는다
    const pers = this.persona(m);
    const maxHp = Math.round(base.hp * hpMult);
    const quick = (m.hasteT ?? 0) > 0 ? 1 + (pers.killHaste ?? 0) : 1; // 날쌘: 처치 뒤 잠깐 빨라진다
    return {
      ...base,
      hp: maxHp,
      shield: Math.round(base.shield * hpMult * (1 + TIER_SHIELD[t]! * tier)),
      damage: base.damage * this.pstat(m, mods, "dmg") * tierDmg(tier) * this.lvDmg(m) * power * (1 + (slot?.state.swarm ?? 0)) * (1 - TUNE.UNPAID_DMG * Math.min(slot?.state.unpaid ?? 0, TUNE.UNPAID_MAX)) * (1 + (m.auraDmg ?? 0)),
      windup: base.windup * castTimeMult(mstat(mods, t, "cast") + TIER_CAST[t]! * tier) * (skillOn(t, tier, 1) && t === MAGE ? 1 - SK.focusCast : 1),
      cooldown: base.cooldown / quick / (this.pstat(m, mods, "atkSpeed") * (1 + LEGEND_CONST.warcryStep * (this.slots.get(m.owner)?.haste[String(t)] ?? 0))),
      speed: base.speed * Math.min(TUNE.MERC_SPEED_CAP, this.pstat(m, mods, "speed") * (1 + TIER_SPEED[t]! * tier) * quick * ((m.dashT ?? 0) > 0 ? SK.dashSpeed : 1)), // 속도 카드·질주·날쌘 성격이 겹쳐도 상한을 넘지 않는다
      reach: meleeReach(t, base.reach * rangeMultFor(t, this.pstat(m, mods, "range")) * (1 + TIER_REACH[t]! * tier) , area * (1 + TIER_AREA[t]! * tier)),
      splash: base.splash * (t === MAGE ? mageAreaMult(area) : area) * (1 + TIER_AREA[t]! * tier) * (skillOn(t, tier, 1) && t === MAGE ? 1 + SK.focusArea : 1),
      arc: meleeArc(t, base.arc, area),
    };
  }

  /** 용병 한 명을 다음 단계로 강화한다. 금화를 내고, 늘어난 체력만큼 바로 회복한다. */
  upgrade(playerId: number, mercId: unknown): BuyResult {
    const s = this.slots.get(playerId);
    const m = typeof mercId === "number" ? this.mercs.get(mercId) : undefined;
    if (!s || s.state.down) return { ok: false, reason: "지금은 강화할 수 없습니다" };
    if (!m || m.owner !== playerId) return { ok: false, reason: "그 용병을 찾을 수 없습니다" };
    if (m.tier >= MAX_TIER) return { ok: false, reason: "이미 최고 단계입니다" };
    const need = mercXpNeed(m.tier);
    if (TUNE.LV_MODE) {
      if (mercLevel(m.xp) < promoLevel(m.tier)) return { ok: false, reason: `레벨이 부족합니다 (${mercLevel(m.xp)}/${promoLevel(m.tier)})` };
    } else if (m.xp < need) return { ok: false, reason: `경험치가 부족합니다 (${Math.floor(m.xp)}/${need})` };
    if (this.leadershipUsed(playerId) + 1 > s.state.leadership) return { ok: false, reason: "통솔력이 부족합니다 (강화하면 통솔력 +1 필요)" };
    const cost = upgradeCost(m.type, m.tier)!;
    if (s.state.gold < cost) return { ok: false, reason: `금화가 부족합니다 (${cost}G 필요)` };
    const before = this.mercStats(m);
    s.state.gold -= cost;
    m.paid += cost;
    if (!TUNE.LV_MODE) m.xp = Math.max(0, m.xp - need);
    m.tier++;
    const after = this.mercStats(m);
    if (m.respawn <= 0) {
      m.hp += after.hp - before.hp;
      m.shield += after.shield - before.shield;
    }
    return { ok: true };
  }

  /** 적 AI가 보는 아군(주인공·용병): 병종·방향·방패와 이동 속도(예측에 쓴다) */
  private buildFoes(friendlies: Friendly[], dt: number): Foe[] {
    const out: Foe[] = [];
    const seen = new Set<string>();
    for (const f of friendlies) {
      if (f.merc && (f.merc.stealthT ?? 0) > 0) continue; // 은신 중인 용병은 적이 노리지 못한다
      const key = f.merc ? `m${f.merc.id}` : `h${f.ownerId}`;
      seen.add(key);
      const prev = this.foePos.get(key);
      let vx = prev ? (f.x - prev[0]) / dt : 0;
      let vy = prev ? (f.y - prev[1]) / dt : 0;
      const sp = Math.hypot(vx, vy);
      if (sp > 320) {
        vx = (vx / sp) * 320; // 순간이동(부활·경기 시작) 같은 큰 변화는 속도로 보지 않는다
        vy = (vy / sp) * 320;
      }
      this.foePos.set(key, [f.x, f.y]);
      if (f.merc) {
        out.push({ x: f.x, y: f.y, r: f.radius, type: f.merc.type, face: f.merc.face, shield: f.merc.shield, ranged: MERC_STATS[f.merc.type]!.ranged, vx, vy, f });
      } else {
        const sl = this.slots.get(f.ownerId)!;
        out.push({ x: f.x, y: f.y, r: f.radius, type: NO_TYPE, face: sl.state.aim, shield: 0, ranged: WEAPONS[sl.state.weapon]!.ranged, vx, vy, f });
      }
    }
    for (const k of [...this.foePos.keys()]) if (!seen.has(k)) this.foePos.delete(k);
    return out;
  }

  /** 적이 노릴 가치(병종별 성향). 값이 클수록 먼저 노린다 */
  private enemyTargetWeight(e: Enemy, t: Foe, d: number): number {
    switch (e.type) {
      case CAVALRY:
        if (t.type === SPEAR && d > CAV_SELF_DEFENSE) return 0.05; // 창병은 돌격이 반사되므로 피한다
        return t.type === NO_TYPE ? 1.2 : (CAV_TARGET_WEIGHT[t.type] ?? 1);
      case SPEAR:
        return t.type === CAVALRY ? 2.2 : 1; // 기병을 주시한다
      case BLUNT:
        return t.type === SHIELD && t.shield > 0 ? BLUNT_SHIELD_PREF : 1; // 방패를 부순다
      case ARCHER:
        return this.frontalShield({ x: t.x, y: t.y, r: t.r, type: t.type, shield: t.shield, face: t.face } as Target, e) ? 0.33 : t.ranged ? 1.15 : 1; // 방패 정면은 피한다
      default:
        return 1;
    }
  }

  private stepEnemies(dt: number, friendlies: Friendly[]): void {
    // 은신(투명 50% 이하)한 주인공은 적의 어그로 대상에서 빠진다
    const foes = this.buildFoes(friendlies.filter((f) => f.merc || !ghostHidesAggro(this.slots.get(f.ownerId)?.ghost)), dt);
    const archers: Enemy[] = [];
    for (const o of this.enemies.values()) if (o.type === ARCHER) archers.push(o);
    const load = new Map<Foe, number>(); // 근접 적이 한 대상에게만 몰리지 않도록, 이미 붙은 적의 수만큼 그 대상을 덜 노린다
    const hardOf = new Map<number, number>(); // 플레이어별 난이도(받는 피해 감소가 적을수록 어렵다): 어려울수록 약한 원거리 아군을 노린다
    for (const sl of this.slots.values()) hardOf.set(sl.state.id, 1 - (DIFFICULTY_REDUCTION[sl.difficulty] ?? 0));
    const held: [Enemy, number, number][] = [];
    for (const e of [...this.enemies.values()]) {
      if (e.hold) held.push([e, e.x, e.y]);
      if (this.tickPoison(e, dt)) continue;
      if (e.buffT && e.buffT > 0) {
        // 돌격 함성: 끝나면 올려 둔 피해가 돌아온다
        e.buffT -= dt;
        if (e.buffT <= 0) {
          e.buffT = 0;
          e.dmgMult /= e.buffMult ?? BOSS_CAV.roarDmg;
          e.buffMult = undefined;
        }
      }
      if (e.slowT && e.slowT > 0) e.slowT -= dt;
      if (e.stunT && e.stunT > 0) {
        e.stunT -= dt;
        continue; // 경직: 움직이지도 공격하지도 못한다
      }
      if (e.supply) {
        this.stepSupply(e, dt, friendlies);
        continue;
      }
      const st = e.boss ? bossBasicStats(e.type) : e.post ? { ...ENEMY_STATS[e.type]!, reach: ENEMY_STATS[e.type]!.reach * BOSS_LORD.postReach } : ENEMY_STATS[e.type]!; // 성벽 위 수비병은 사거리가 훨씬 길다 // 장군의 기본 공격은 더 멀리·넓게·세게 나간다
      this.regenShield(e, e.shieldMax, dt);
      e.cd = Math.max(0, e.cd - dt);

      if (e.atkT > 0) {
        e.atkT -= dt;
        if (e.atkT <= 0) {
          e.atkT = 0;
          e.cd = st.cooldown;
          this.resolveEnemyAttack(e, st, friendlies);
        }
        continue; // 예비 동작 중에는 멈춰 선다
      }

      if (e.boss && this.boss.step(e, dt, foes)) continue; // 스킬을 쓰는 동안은 스킬이 움직임을 정한다

      const group = e.army ? this.army : e.squad ? (this.squads.get(e.squad)?.a ?? null) : null;
      const engaged = e.cmdKind === 2 && !!e.squad && !!this.squads.get(e.squad)?.engaged; // 포위가 충분히 좁혀졌다: 자리를 풀고 달려든다
      const home = group && !engaged ? this.armySlotPos(e.slotF, e.slotL, group) : null;
      const leashed = home !== null && Math.hypot(home[0] - e.x, home[1] - e.y) > ARMY_LEASH;
      const aggro = Math.max(ARMY_AGGRO, st.reach + 20);
      // 대상: 병종별 성향(기병은 궁병·둔기병, 둔기병은 방패 든 검방병, 창병은 기병, 궁병은 방패 정면이 아닌 쪽)을 거리에 반영해 고른다
      let target: Foe | null = null;
      let targetDist = Infinity;
      let best = Infinity;
      if (!leashed) {
        for (const f of foes) {
          const d = Math.hypot(f.x - e.x, f.y - e.y);
          if (home !== null && d > aggro) continue;
          let w = this.enemyTargetWeight(e, f, d);
          if (f.f.merc && (f.f.merc.tauntT ?? 0) > 0) w *= SK.tauntWeight; // 도발 결계
          if (e.post) {
            if (f.ranged && f.type !== NO_TYPE) w *= BOSS_LORD.postCounter; // 활·마법사에 대한 대응사격
            if (Math.hypot(f.x - GATE_X, f.y - GATE_Y) < BOSS_LORD.postGateRange) w *= BOSS_LORD.postGateFocus; // 성문을 부수려는 대상 방해
          }
          if (f.ranged && f.type !== NO_TYPE && !e.boss) w *= 1 + 0.5 * (hardOf.get(f.f.merc ? f.f.merc.owner : f.f.ownerId) ?? 0.5);
          const crowd = !st.ranged && !e.boss ? 1 + 0.3 * (load.get(f) ?? 0) : 1;
          const sc = (d / w) * crowd;
          if (sc < best) {
            best = sc;
            targetDist = d;
            target = f;
          }
        }
      }
      if (target && !st.ranged && !e.boss) load.set(target, (load.get(target) ?? 0) + 1);
      if (e.type === CAVALRY && !e.boss && !e.elite) {
        // 적 기병은 공격 대상을 새로 정할 때마다 약 ENEMY_CAV_RAM_FRAC의 확률로 충돌(몸으로 부딪히기)을, 아니면 창으로 찌르기를 택한다
        e.ramHold = Math.max(0, (e.ramHold ?? 0) - dt);
        const tk = target ? (target.f.merc ? target.f.merc.id : -target.f.ownerId) : undefined;
        if (tk !== undefined && tk !== e.ramKey && e.ramHold <= 0) {
          e.ramKey = tk;
          e.ramHold = 1.5;
          e.ram = this.rng() < TUNE.ENEMY_CAV_RAM_FRAC;
          e.ramT = 0;
          e.ramMin = Infinity;
        }
      }
      if (!target) {
        // 진형 소속은 자리를 지키며 대열과 함께 움직인다
        if (home) {
          this.moveToward(e, home[0], home[1], st.speed * (e.cmd ? (e.cmdKind === 3 ? BOSS_LORD.cmdHurryRally : e.cmdKind === 2 ? BOSS_LORD.cmdHurry : BOSS_LORD.cmdHurryMarch) : 1.2), dt, 4);
          e.face = group!.heading;
        }
        continue;
      }
      // 이동 속도가 곧 위협이다: 적은 조금 더 빠르고, 움직이는 대상을 앞질러 막아선다
      const speed =
        st.speed * (e.boss ? BOSS_SPEED_MULT : 1) * TUNE.ENEMY_SPEED_MULT * (1 + TUNE.BOSS_RAGE_SPEED * (e.rage ?? 0)) * (e.buffT && e.buffT > 0 ? BOSS_CAV.roarSpeed : 1) * (e.boss ? this.boss.speedMult(e) : 1);

      if (e.type === MAGE) {
        // 적 마법사: 쿨다운이 끝나면 사거리 안에서 아군이 가장 많이 모인 곳에 운석을 겨눈다(외우는 동안 멈춰 선다). 그 외에는 궁병처럼 거리를 유지한다.
        if (e.cd <= 0) {
          const spot = this.meteorSpot(e, st.reach, st.splash, foes.map((f) => ({ x: f.x + Math.max(-150, Math.min(150, f.vx * 1.5)), y: f.y + Math.max(-150, Math.min(150, f.vy * 1.5)), w: f.type === NO_TYPE ? 3 : 1 })));
          if (spot) {
            e.atkT = st.windup;
            e.atkAng = Math.atan2(spot[1] - e.y, spot[0] - e.x);
            e.face = e.atkAng;
            this.casts.set(e.id, { x: spot[0], y: spot[1], total: st.windup, radius: st.splash });
            continue;
          }
        }
        this.enemyArcherMove(e, st, dt, foes, target, targetDist, speed);
        continue;
      }
      if (st.ranged && !this.arrowClear(e, target) && targetDist <= st.reach * 1.2) {
        this.moveToward(e, target.x, target.y, speed, dt, st.reach * 0.4); // 화살이 지형에 막히면 사선이 트일 때까지 돌아 들어간다
        continue;
      }
      const attackRange = st.ranged ? st.reach : st.reach + target.r * 0.5;
      if (targetDist <= attackRange) {
        if (e.cd <= 0 && !(e.type === CAVALRY && e.evadeT > 0) && !e.ram && (e.boss || this.inStrikeArc(e as Enemy & { faceSet?: number }, Math.atan2(target.y - e.y, target.x - e.x)))) {
          e.atkT = st.windup;
          e.atkAng = Math.atan2(target.y - e.y, target.x - e.x);
          e.face = e.atkAng;
          e.chargeSnap = e.type === CAVALRY ? chargeBonus(speed, e.momentum) : 0;
          continue;
        }
        // 근접은 쿨다운 중에도 붙어서 압박하고(기병은 빠졌다 돌아온다), 원거리는 거리를 유지한다
        if (st.ranged) {
          this.enemyArcherMove(e, st, dt, foes, target, targetDist, speed);
          continue;
        }
      }
      const ex0 = e.x;
      const ey0 = e.y;
      this.enemyMove(e, st, dt, foes, archers, target, targetDist, speed);
      if (e.ram && e.type === CAVALRY) this.enemyBump(e, friendlies, e.x - ex0, e.y - ey0);
    }
    for (const [e, hx, hy] of held) {
      e.x = hx; // 제자리 수비병은 이번 틱에 움직인 만큼을 되돌린다(공격은 그대로 한다)
      e.y = hy;
    }
  }

  /** 대상 둘레를 돌아 들어가는 접근: 처음에는 옆으로 크게 돌고(포위), 가까워질수록 곧장 붙는다. 대상의 움직임을 예측해 앞질러 간다. */
  private enemySurround(e: Enemy, dt: number, target: Foe, td: number, speed: number, stopR: number, spread: number): void {
    const lead = Math.min(1, td / Math.max(60, speed)) * 0.7;
    const px = target.x + target.vx * lead;
    const py = target.y + target.vy * lead;
    const dd = Math.hypot(px - e.x, py - e.y);
    const a0 = Math.atan2(e.y - py, e.x - px); // 대상에서 나를 본 방향
    // 개체마다 정해진 쪽(±약 110도)으로 비껴서 접근한다. 가까워질수록 비김이 줄어 곧장 붙는다.
    const side = ((e.id * 0.6180339887) % 1 - 0.5) * 2 * (Math.PI * 0.62) * spread;
    const k = Math.max(0, Math.min(1, (dd - stopR) / ENEMY_SURROUND_RANGE));
    const rr = Math.max(stopR, dd * 0.85);
    const ang = a0 + side * k;
    const gx = px + Math.cos(ang) * rr;
    const gy = py + Math.sin(ang) * rr;
    this.moveToward(e, gx, gy, speed, dt, 3);
    e.face = Math.atan2(target.y - e.y, target.x - e.x);
  }

  private enemyMove(e: Enemy, st: UnitStats, dt: number, foes: Foe[], archers: Enemy[], target: Foe, td: number, speed: number): void {
    // 접근을 멈추는 거리: 사거리의 절반. 적 창병은 사거리가 길어서 이 거리를 유지하며 찌르는(카이팅) 습성이 있다.
    const stopR = st.reach * 0.5 + target.r;
    e.face = Math.atan2(target.y - e.y, target.x - e.x);
    switch (e.type) {
      case CAVALRY:
        this.enemyCavalryMove(e, st, dt, foes, target, td, speed);
        return;
      case ARCHER:
        this.enemyArcherMove(e, st, dt, foes, target, td, speed);
        return;
      case SHIELD: {
        // 검방병: 가까운 궁병(취약한 아군)에 붙어, 그 궁병과 위협 사이에 서서 방패로 막는다. 지킬 아군이 없으면 앞장서 밀고 들어간다.
        const ward = this.nearestEnemy(archers, e, 520);
        if (ward) {
          let threat: Foe | null = null;
          let tdw = GUARD_THREAT_RADIUS;
          for (const f of foes) {
            const d = Math.hypot(f.x - ward.x, f.y - ward.y);
            if (d < tdw) {
              tdw = d;
              threat = f;
            }
          }
          if (threat) {
            const [gx, gy] = this.guardPoint(ward, threat.x, threat.y, TUNE.GUARD_DIST); // 궁병과 위협 사이의 중간에서 포위망을 좁혀 온다
            this.moveToward(e, gx, gy, speed, dt, 6);
            e.face = Math.atan2(threat.y - e.y, threat.x - e.x); // 방패 정면을 위협 쪽으로
            return;
          }
        }
        this.enemySurround(e, dt, target, td, speed, stopR, 0.25);
        return;
      }
      case SPEAR: {
        // 창병: 아군 기병을 주시한다. 기병이 오면 지킬 궁병 앞에 서서 창끝을 기병 쪽으로 겨눈다.
        // 가까운 궁병이 있으면 그 궁병과 위협(내 기병을 먼저) 사이의 중간에서 막는다. 궁병 옆으로 가지 않는다.
        const ward = this.nearestEnemy(archers, e, 520);
        if (ward) {
          let threat: Foe | null = null;
          let ts = Infinity;
          for (const f of foes) {
            const d = Math.hypot(f.x - ward.x, f.y - ward.y);
            if (d > GUARD_THREAT_RADIUS && !(f.type === CAVALRY && d <= SPEAR_WATCH_RANGE)) continue;
            const sc = d / (f.type === CAVALRY ? 2 : 1);
            if (sc < ts) {
              ts = sc;
              threat = f;
            }
          }
          if (threat) {
            const [gx, gy] = this.guardPoint(ward, threat.x, threat.y, TUNE.SPEAR_COVER_DIST);
            this.moveToward(e, gx, gy, speed, dt, 8);
            e.face = Math.atan2(threat.y - e.y, threat.x - e.x);
            return;
          }
        }
        this.enemySurround(e, dt, target, td, speed, stopR, 0.5);
        return;
      }
      default:
        // 둔기병: 느리지만 크게 돌아 포위에 가담한다
        this.enemySurround(e, dt, target, td, speed, stopR, 1);
    }
  }

  private nearestEnemy(list: Enemy[], from: Enemy, limit: number): Enemy | null {
    let best: Enemy | null = null;
    let bd = limit;
    for (const o of list) {
      if (o === from) continue;
      const d = Math.hypot(o.x - from.x, o.y - from.y);
      if (d < bd) {
        bd = d;
        best = o;
      }
    }
    return best;
  }

  /** 궁병: 사거리 끝 근처에서 둘레를 돌아 에워싸며 쏘고, 근접한 상대가 오면 물러난다. 방패 정면이면 옆으로 돈다. */
  private enemyArcherMove(e: Enemy, st: UnitStats, dt: number, foes: Foe[], target: Foe, td: number, speed: number): void {
    const desired = st.reach * TUNE.ARCHER_REACH_FRAC;
    let threat: Foe | null = null;
    let gapBest = Infinity;
    for (const f of foes) {
      if (f.ranged) continue;
      const d = Math.hypot(f.x - e.x, f.y - e.y);
      const danger = (f.type === NO_TYPE ? 50 : MERC_STATS[f.type]!.reach) + f.r + st.radius + TUNE.ARCHER_KITE_MARGIN;
      if (d < danger && d - danger < gapBest) {
        threat = f;
        gapBest = d - danger;
      }
    }
    if (threat) {
      const away = Math.atan2(e.y - threat.y, e.x - threat.x);
      e.x += Math.cos(away) * speed * 1.1 * dt;
      e.y += Math.sin(away) * speed * 1.1 * dt;
      e.face = Math.atan2(threat.y - e.y, threat.x - e.x);
      return;
    }
    e.face = Math.atan2(target.y - e.y, target.x - e.x);
    if (td > st.reach) {
      this.enemySurround(e, dt, target, td, speed, desired, 0.8);
      return;
    }
    if (this.frontalShield({ x: target.x, y: target.y, r: target.r, type: target.type, shield: target.shield, face: target.face } as Target, e)) {
      // 방패 정면: 대상 둘레를 돌며 사거리 끝 거리를 유지해 옆으로 빠진다
      const away = Math.atan2(e.y - target.y, e.x - target.x);
      const side = (e.id & 1 ? 1 : -1) * (angleDiff(away, target.face) >= 0 ? 1 : -1);
      const tan = away + side * (Math.PI / 2);
      const radial = Math.max(-1, Math.min(1, (desired - td) / 80));
      let vx = Math.cos(tan) + Math.cos(away) * radial * 0.8;
      let vy = Math.sin(tan) + Math.sin(away) * radial * 0.8;
      const vl = Math.hypot(vx, vy) || 1;
      vx /= vl;
      vy /= vl;
      e.x += vx * speed * 0.9 * dt;
      e.y += vy * speed * 0.9 * dt;
    } else if (td < desired * 0.7) {
      const away = Math.atan2(e.y - target.y, e.x - target.x);
      e.x += Math.cos(away) * speed * 0.8 * dt;
      e.y += Math.sin(away) * speed * 0.8 * dt;
    }
  }

  /** 기병: 대상의 옆·뒤로 돌아 배후를 치고, 공격 뒤에는 빠졌다가 다시 달려든다. 창병은 피해 돈다. */
  private enemyCavalryMove(e: Enemy, st: UnitStats, dt: number, foes: Foe[], target: Foe, td: number, speed: number): void {
    const spears: { x: number; y: number }[] = [];
    for (const f of foes) if (f.type === SPEAR) spears.push(f);
    if (e.evadeT > 0) {
      e.evadeT = Math.max(0, e.evadeT - dt);
      const back = Math.atan2(e.y - target.y, e.x - target.x);
      e.x += Math.cos(back) * speed * CAV_EVADE_SPEED_FRAC * dt;
      e.y += Math.sin(back) * speed * CAV_EVADE_SPEED_FRAC * dt;
      this.updateMomentum(e, false, dt);
      return;
    }
    const lead = Math.min(0.8, td / Math.max(80, speed));
    let gx = target.x + target.vx * lead;
    let gy = target.y + target.vy * lead;
    const reachNow = st.reach + target.r;
    const theta = angleDiff(Math.atan2(e.y - target.y, e.x - target.x), target.face);
    if (td > 70 && Math.abs(theta) < (Math.PI * 100) / 180 && e.flankT < CAV_FLANK_MAX_SEC) {
      // 정면에서는 곧장 들어가지 않고 둘레를 돌아 옆·뒤로 접근한다
      e.flankT += dt;
      const phi = target.face + (theta >= 0 ? 1 : -1) * Math.min(Math.PI, Math.abs(theta) + 1.1);
      const radius = Math.min(260, Math.max(reachNow + 40, td * 0.9));
      gx = target.x + Math.cos(phi) * radius;
      gy = target.y + Math.sin(phi) * radius;
    } else if (td <= 70) e.flankT = 0;
    if (e.ram) {
      // 충돌형: 찌르지 않고 대상을 뚫고 지나가는 지점으로 달린다. 지나치거나 부딪히면 잠시 빠져나가 속도를 다시 붙인 뒤 또 달려든다.
      e.ramMin = Math.min(e.ramMin ?? Infinity, td);
      if ((e.ramT ?? 0) > 0) {
        e.ramT = Math.max(0, e.ramT! - dt);
        const a = Math.atan2(e.y - target.y, e.x - target.x) + (e.id % 2 ? 0.7 : -0.7);
        gx = target.x + Math.cos(a) * 320;
        gy = target.y + Math.sin(a) * 320;
        if (e.ramT === 0) e.ramMin = Infinity;
      } else if (td > (e.ramMin ?? Infinity) + 130) {
        e.ramT = TUNE.CAV_RUNUP_SEC * 0.55; // 지나쳤다: 돌아 나가며 다시 속도를 붙인다
        e.ramMin = Infinity;
      } else {
        const ux = (target.x - e.x) / Math.max(1, td);
        const uy = (target.y - e.y) / Math.max(1, td);
        gx = target.x + target.vx * lead + ux * 240; // 대상 너머까지 달려 뚫고 지나간다
        gy = target.y + target.vy * lead + uy * 240;
      }
    }
    const cavSpd = cavSpeed(speed, e.momentum);
    // 창병 가까이로는 들어가지 않고 비껴 돌아간다
    let dx = gx - e.x;
    let dy = gy - e.y;
    const dist = Math.hypot(dx, dy);
    if (dist <= 4) return;
    dx /= dist;
    dy /= dist;
    for (const sp of spears) {
      if (Math.hypot(sp.x - target.x, sp.y - target.y) < 1) continue; // 노리는 대상이 창병이면(근접 방어) 그대로 들어간다
      const sd = Math.hypot(e.x - sp.x, e.y - sp.y);
      if (sd >= SPEAR_AVOID_RADIUS || sd < 0.001) continue;
      const w = (1 - sd / SPEAR_AVOID_RADIUS) * 1.5;
      dx += ((e.x - sp.x) / sd) * w;
      dy += ((e.y - sp.y) / sd) * w;
    }
    const len = Math.hypot(dx, dy) || 1;
    const step = Math.min(cavSpd * dt, dist);
    let [ax, ay] = [dx / len, dy / len];
    const [wx, wy] = this.navGoal(e, gx, gy);
    if (wx !== gx || wy !== gy) {
      const wl = Math.hypot(wx - e.x, wy - e.y) || 1;
      [ax, ay] = [(wx - e.x) / wl, (wy - e.y) / wl];
    }
    const [ux, uy] = this.detour(e, ax, ay, step, dt);
    this.dbgGoal(e, gx, gy);
    e.x += ux * step;
    e.y += uy * step;
    this.updateMomentum(e, true, dt);
  }

  /** 기마 주인공이 달리다 적(토너먼트에서는 상대 선수의 용병·주인공)과 몸으로 부딪힌다: 속도를 일부 잃고, 잃은 속도만큼 피해를 준다. */
  private heroBump(s: Slot, dx: number, dy: number): void {
    const p = s.state;
    if (s.mom < TUNE.CAV_COLLIDE_MIN_MOM || TUNE.CAV_COLLIDE_MULT <= 0) return;
    const dl = Math.hypot(dx, dy);
    if (dl < 0.5) return;
    const fx = dx / dl;
    const fy = dy / dl;
    const duel = this.phase === "tournament";
    const victims: { x: number; y: number; r: number; key: string; hit: (h: Hit) => number }[] = [];
    if (duel) {
      for (const f of this.duelFoes(p.id)) victims.push({ x: f.x, y: f.y, r: f.radius, key: `h${p.id}:${f.merc ? f.merc.id : -f.ownerId}`, hit: (h) => f.hit(h) });
    } else {
      for (const e of this.enemies.values()) if (e.hp > 0) victims.push({ x: e.x, y: e.y, r: radiusOf(e), key: `h${p.id}:${e.id}`, hit: (h) => this.damageEnemy(e, h, p.id) });
    }
    for (const v of victims) {
      const d = Math.hypot(v.x - p.x, v.y - p.y);
      if (d > PLAYER_RADIUS + v.r + 6 || ((v.x - p.x) * fx + (v.y - p.y) * fy) / (d || 1) < 0.2) continue;
      if ((this.rams.get(v.key) ?? 0) > this.tick || s.mom < TUNE.CAV_COLLIDE_MIN_MOM) continue;
      this.rams.set(v.key, this.tick + Math.ceil(TUNE.CAV_COLLIDE_CD * TICK_RATE));
      const before = this.heroSpeedNow(s);
      const mom0 = s.mom;
      s.mom = mom0 * (1 - TUNE.CAV_COLLIDE_LOSS);
      const lost = before - this.heroSpeedNow(s); // 피해는 카드로 줄이기 전의 기본 손실 기준(충돌 피해는 그대로)
      s.mom = mom0 * (1 - TUNE.CAV_COLLIDE_LOSS * s.mods.cavLossMult * (s.boostT > 0 ? TUNE.CAV_BOOST_LOSS_MULT : 1)); // 실제로 잃는 속도는 충돌 감속 카드로 줄고, 가속 중에는 절반만 잃는다(피해는 그대로)
      const crit = this.rollCrit(s.mods.heroCrit);
      const dmg = TUNE.CAV_DAMAGE_PER_SPEED * lost * TUNE.CAV_COLLIDE_MULT * s.mods.heroDmg * (crit ? critDamageMult(s.mods.heroCrit, s.mods.heroCritMult) : 1);
      this.pushEvent(EVT_KNOCK, v.x, v.y, Math.atan2(v.y - p.y, v.x - p.x));
      const back = v.hit({ damage: dmg, charge: 0, srcType: CAVALRY, fromAngle: Math.atan2(p.y - v.y, p.x - v.x), crit });
      if (back > 0) this.hurtHeroReflect(s, back);
    }
    if (this.rams.size > 600) for (const [k, until] of this.rams) if (until <= this.tick) this.rams.delete(k);
  }

  /** 충돌형 적 기병이 달리다 아군(용병·주인공)과 부딪힌다: 속도를 일부 잃고 잃은 속도만큼 피해를 준 뒤, 빠져나가 다시 달려든다. */
  private enemyBump(e: Enemy, friendlies: Friendly[], dx: number, dy: number): void {
    if (e.hp <= 0 || e.momentum < TUNE.CAV_COLLIDE_MIN_MOM || TUNE.CAV_COLLIDE_MULT <= 0) return;
    const st = ENEMY_STATS[CAVALRY]!;
    const dl = Math.hypot(dx, dy);
    if (dl < 0.5) return;
    const fx = dx / dl;
    const fy = dy / dl;
    const maxSpeed = this.enemySpeed(e);
    for (const f of friendlies) {
      const d = Math.hypot(f.x - e.x, f.y - e.y);
      if (d > st.radius + f.radius || ((f.x - e.x) * fx + (f.y - e.y) * fy) / (d || 1) < 0.4) continue; // 몸이 실제로 닿았을 때만(예전엔 +8px 여유가 있어 "왜 맞았지?" 싶었다)
      const key = `e${e.id}:${f.merc ? f.merc.id : -f.ownerId}`;
      if ((this.rams.get(key) ?? 0) > this.tick) continue;
      this.rams.set(key, this.tick + Math.ceil(TUNE.CAV_COLLIDE_CD * TICK_RATE));
      const before = cavSpeed(maxSpeed, e.momentum);
      const mom0 = e.momentum;
      const lost = before - cavSpeed(maxSpeed, mom0 * (1 - TUNE.CAV_COLLIDE_LOSS)); // 피해는 예전처럼 기본 손실 기준
      e.momentum = mom0 * (1 - TUNE.CAV_COLLIDE_LOSS * ENEMY_RAM_LOSS_FRAC); // 충돌형 적 기병은 부딪혀도 속도를 조금만 잃고 뚫고 지나간다
      const dmg = TUNE.CAV_DAMAGE_PER_SPEED * lost * TUNE.CAV_COLLIDE_MULT * e.dmgMult;
      this.pushEvent(EVT_KNOCK, f.x, f.y, Math.atan2(f.y - e.y, f.x - e.x));
      const back = f.hit({ damage: dmg, charge: 0, srcType: CAVALRY, fromAngle: Math.atan2(e.y - f.y, e.x - f.x), src: e });
      if (back > 0) this.reflectToEnemy(e, back, f.ownerId, f.merc);
      // 부딪혀도 돌아서 빠지지 않고 그대로 달려 지나간다(지나친 뒤에야 돌아 나가 다시 속도를 붙인다: moveCavalry의 "지나쳤다" 판정)
      if (e.hp <= 0 || e.momentum < TUNE.CAV_COLLIDE_MIN_MOM) break;
    }
  }

  private resolveEnemyAttack(e: Enemy, st: UnitStats, friendlies: Friendly[]): void {
    if (e.type === MAGE) {
      const cast = this.casts.get(e.id);
      this.casts.delete(e.id);
      if (!cast) return;
      this.pushEvent(EVT_METEOR, cast.x, cast.y, e.boss ? 1 : 0, cast.radius, 0); // owner 0 = 적, ang 1 = 보스의 마법
      for (const f of friendlies) {
        const d = Math.hypot(f.x - cast.x, f.y - cast.y);
        if (d > cast.radius + f.radius) continue;
        const dmg = st.damage * e.dmgMult * (1 - TUNE.MAGE_FALLOFF * Math.min(1, d / cast.radius));
        f.hit({ damage: dmg, charge: 0, srcType: MAGE, fromAngle: Math.atan2(cast.y - f.y, cast.x - f.x), pierceGuard: true, src: e });
      }
      return;
    }
    if (st.ranged) {
      this.bullets.push({
        id: this.nextEntityId++,
        x: e.x,
        y: e.y,
        vx: Math.cos(e.atkAng) * ENEMY_ARROW_SPEED * (e.boss ? BOSS_BASIC.arrowSpeed : 1),
        vy: Math.sin(e.atkAng) * ENEMY_ARROW_SPEED * (e.boss ? BOSS_BASIC.arrowSpeed : 1),
        left: st.reach * ENEMY_ARROW_RANGE_FACTOR,
        hostile: true,
        damage: st.damage * e.dmgMult,
        srcType: e.type,
        owner: 0,
        radius: 4,
        pierce: 0,
        crit: false,
        poison: e.venom ? TUNE.VENOM_POISON : undefined,
        hitIds: new Set(),
      });
      return;
    }
    const charge = e.type === CAVALRY ? e.chargeSnap : 0;
    this.meleeFx(e.x, e.y, e.atkAng, st.reach, e.type, e.boss ? MELEE_TEAM_BOSS : MELEE_TEAM_ENEMY);
    if (e.type === CAVALRY) {
      e.momentum *= CAV_MOMENTUM_AFTER_HIT;
      e.evadeT = CAV_EVADE_SEC; // 치고 빠지기
    }
    e.chargeSnap = 0;
    // 예비 동작이 끝난 시점에 부채꼴 안에 있는 아군만 맞는다. 그 사이 피하면 맞지 않는다.
    const struck: Friendly[] = [];
    for (const f of friendlies) {
      if (e.type === CAVALRY || e.type === SPEAR) {
        // 적 기병은 좁은 직사각형(폭 절반), 적 창병은 창병 용병과 같은 직사각형으로 찌른다. 사거리는 그대로.
        if (!inBox(e.type, e.x, e.y, e.atkAng, f.x, f.y, f.radius, st.reach, ENEMY_BOX_WIDTH_MULT[e.type])) continue;
      } else {
        if (Math.hypot(f.x - e.x, f.y - e.y) > st.reach + f.radius) continue;
        if (Math.abs(angleDiff(Math.atan2(f.y - e.y, f.x - e.x), e.atkAng)) > st.arc) continue;
      }
      struck.push(f);
    }
    for (const f of struck) {
      const back = f.hit({ damage: st.damage * e.dmgMult, charge: charge * e.dmgMult, srcType: e.type, fromAngle: Math.atan2(e.y - f.y, e.x - f.x), src: e });
      if (back > 0) this.reflectToEnemy(e, back, f.ownerId, f.merc); // 창병이 돌격을 되돌려준다
    }
    if (st.splash > 0) {
      for (const f of friendlies) {
        if (struck.includes(f)) continue;
        if (!struck.some((s) => Math.hypot(s.x - f.x, s.y - f.y) <= st.splash)) continue;
        f.hit({ damage: st.damage * e.dmgMult * TUNE.SPLASH_FACTOR, charge: 0, srcType: e.type, fromAngle: Math.atan2(e.y - f.y, e.x - f.x), src: e });
      }
    }
  }

  /** 적끼리 한 점에 뭉치지 않도록 겹친 쌍을 서로 밀어낸다(격자로 이웃만 검사). */
  /**
   * 아군 용병이 한곳에 뭉치지 않도록 서로 조금씩 밀어낸다. 진형 자리·추격이 같은 곳을 가리켜도 겹쳐서 쌓이지 않는다.
   * 준비 동작 중(마법사 시전 등)인 용병은 제자리를 지키고, 대신 상대가 더 많이 밀려난다. 속도 제한이 있어 갑자기 튀지 않는다.
   */
  private separateMercs(dt: number): void {
    const CELL = 96;
    const grid = new Map<number, Merc[]>();
    const key = (cx: number, cy: number) => cx * 100003 + cy;
    const list: Merc[] = [];
    for (const m of this.mercs.values()) {
      if (m.respawn > 0) continue;
      list.push(m);
      const k = key(Math.floor(m.x / CELL), Math.floor(m.y / CELL));
      const cell = grid.get(k);
      if (cell) cell.push(m);
      else grid.set(k, [m]);
    }
    const dx = new Map<Merc, number>();
    const dy = new Map<Merc, number>();
    const add = (m: Merc, x: number, y: number) => {
      dx.set(m, (dx.get(m) ?? 0) + x);
      dy.set(m, (dy.get(m) ?? 0) + y);
    };
    const maxStep = TUNE.MERC_SEPARATION_SPEED * dt;
    for (const m of list) {
      const cx = Math.floor(m.x / CELL);
      const cy = Math.floor(m.y / CELL);
      const rm = MERC_STATS[m.type]!.radius;
      for (let ox = -1; ox <= 1; ox++) {
        for (let oy = -1; oy <= 1; oy++) {
          for (const o of grid.get(key(cx + ox, cy + oy)) ?? []) {
            if (o.id <= m.id) continue;
            const min = (rm + MERC_STATS[o.type]!.radius) * spacingBetween(m.type, true, o.type, true);
            const ex = o.x - m.x;
            const ey = o.y - m.y;
            const d = Math.hypot(ex, ey);
            if (d >= min) continue;
            const push = Math.min(maxStep, (min - d) * 0.5);
            const nx = d > 0.001 ? ex / d : Math.cos(m.id * 2.4);
            const ny = d > 0.001 ? ey / d : Math.sin(m.id * 2.4);
            const mFixed = m.atkT > 0;
            const oFixed = o.atkT > 0;
            const wm = mFixed ? 0 : oFixed ? 2 : 1;
            const wo = oFixed ? 0 : mFixed ? 2 : 1;
            // 마주 보고 서로 지나가려는 둘이 막혀 서 있지 않도록, 밀어내는 힘에 옆으로 비껴 가는 성분을 조금 섞는다(둘이 서로 반대쪽으로 돈다)
            const tx = -ny * 0.8;
            const ty = nx * 0.8;
            add(m, (-nx + tx) * push * wm, (-ny + ty) * push * wm);
            add(o, (nx - tx) * push * wo, (ny - ty) * push * wo);
          }
        }
      }
    }
    for (const m of list) {
      const x = dx.get(m);
      if (x === undefined) continue;
      const y = dy.get(m)!;
      const l = Math.hypot(x, y);
      const k = l > maxStep ? maxStep / l : 1; // 여럿에게 둘러싸여도 한 틱에 maxStep 이상은 밀리지 않는다
      const r = MERC_STATS[m.type]!.radius;
      m.x = clampToWorld(m.x + x * k, r);
      m.y = clampToWorld(m.y + y * k, r);
    }
  }

  /**
   * 적·아군 용병·주인공이 서로 포개지지 않게 약하게 밀어낸다. 주인공은 밀리지 않고 상대만 비켜 준다.
   * 돌격 중인 기병(속도가 붙은 아군·적 기병)은 다른 유닛을 통과한다. 공격 준비 중인 쪽은 제자리를 지키고 상대가 더 밀린다.
   */
  private separateCross(dt: number): void {
    const CELL = 64;
    const key = (cx: number, cy: number) => cx * 100003 + cy;
    const charging = (f: Fighter) => f.type === CAVALRY && f.momentum >= TUNE.CROSS_CHARGE_MOMENTUM;
    const grid = new Map<number, Enemy[]>();
    for (const e of this.enemies.values()) {
      if (charging(e)) continue;
      const k = key(Math.floor(e.x / CELL), Math.floor(e.y / CELL));
      const cell = grid.get(k);
      if (cell) cell.push(e);
      else grid.set(k, [e]);
    }
    if (grid.size === 0) return;
    const maxStep = TUNE.CROSS_SEPARATION_SPEED * dt;
    const move = new Map<Fighter, [number, number]>();
    const shove = (o: Fighter, x: number, y: number) => {
      const v = move.get(o);
      if (v) {
        v[0] += x;
        v[1] += y;
      } else move.set(o, [x, y]);
    };
    // pusher: 밀리지 않는 쪽(주인공) 또는 둘 다 밀리는 용병
    const around = (x: number, y: number, r: number, atk: boolean, hero: boolean, self: Merc | null) => {
      const cx = Math.floor(x / CELL);
      const cy = Math.floor(y / CELL);
      for (let ox = -1; ox <= 1; ox++) {
        for (let oy = -1; oy <= 1; oy++) {
          for (const e of grid.get(key(cx + ox, cy + oy)) ?? []) {
            const min = r + radiusOf(e);
            const dx = e.x - x;
            const dy = e.y - y;
            const d = Math.hypot(dx, dy);
            if (d >= min) continue;
            const push = Math.min(maxStep, (min - d) * 0.5);
            const nx = d > 0.001 ? dx / d : Math.cos(e.id);
            const ny = d > 0.001 ? dy / d : Math.sin(e.id);
            const eFixed = e.atkT > 0;
            const wo = hero ? (eFixed ? 0.5 : 1) : eFixed ? 0 : atk ? 2 : 1;
            shove(e, nx * push * wo, ny * push * wo);
            if (self && !hero) shove(self, -nx * push * (atk ? 0 : eFixed ? 2 : 1), -ny * push * (atk ? 0 : eFixed ? 2 : 1));
          }
        }
      }
    };
    for (const m of this.mercs.values()) {
      if (m.respawn > 0 || charging(m)) continue;
      around(m.x, m.y, MERC_STATS[m.type]!.radius, m.atkT > 0, false, m);
    }
    for (const s of this.slots.values()) if (!s.state.down) around(s.state.x, s.state.y, PLAYER_RADIUS, false, true, null);
    for (const [f, [x, y]] of move) {
      const l = Math.hypot(x, y);
      const k = l > maxStep ? maxStep / l : 1;
      f.x = clampToWorld(f.x + x * k, 14);
      f.y = clampToWorld(f.y + y * k, 14);
    }
  }

  private separateEnemies(dt: number): void {
    const grid = new Map<number, Enemy[]>();
    const key = (cx: number, cy: number) => cx * 100003 + cy;
    const list: Enemy[] = [];
    for (const e of this.enemies.values()) {
      list.push(e);
      const k = key(Math.floor(e.x / SEPARATION_CELL), Math.floor(e.y / SEPARATION_CELL));
      const cell = grid.get(k);
      if (cell) cell.push(e);
      else grid.set(k, [e]);
    }
    const mx = new Map<Enemy, number>();
    const my = new Map<Enemy, number>();
    const add = (e: Enemy, x: number, y: number) => {
      mx.set(e, (mx.get(e) ?? 0) + x);
      my.set(e, (my.get(e) ?? 0) + y);
    };
    const maxStep = TUNE.ENEMY_SEPARATION_SPEED * dt;
    const charging = (e: Enemy) => e.type === CAVALRY && e.momentum >= TUNE.CROSS_CHARGE_MOMENTUM;
    const fixed = (e: Enemy) => !!(e.post || e.hold); // 성벽 위·제자리를 지키는 수비병은 밀려나지 않는다(다른 쪽이 비켜 준다)
    let maxR = 12;
    for (const e of list) if (!e.boss) maxR = Math.max(maxR, radiusOf(e));
    const reach = Math.max(1, Math.ceil((2 * maxR * Math.max(1, Math.max(...SPACING_BY_TYPE) * TUNE.SPACING_SIDE_ENEMY)) / SEPARATION_CELL)); // 간격을 두는 거리까지 이웃 칸을 본다(장군은 제외: 아주 크다)
    for (const e of list) {
      const cx = Math.floor(e.x / SEPARATION_CELL);
      const cy = Math.floor(e.y / SEPARATION_CELL);
      const er = radiusOf(e);
      for (let ox = -reach; ox <= reach; ox++) {
        for (let oy = -reach; oy <= reach; oy++) {
          for (const o of grid.get(key(cx + ox, cy + oy)) ?? []) {
            if (o.id <= e.id) continue; // 쌍마다 한 번만
            // 돌진하는 기병은 간격을 두지 않고 몸이 닿는 거리까지만 비킨다
            const orr = radiusOf(o);
            let spacing = charging(e) || charging(o) ? 1 : spacingBetween(e.type, false, o.type, false);
            if ((e.army || e.squad > 0) && (o.army || o.squad > 0)) spacing = Math.min(spacing, Math.max(1, ARMY_LATERAL_SPACING / (er + orr))); // 진형 칸 간격을 넘으면 칸을 지키려는 힘과 부딪혀 떨리므로 넘지 않게
            const min = (er + orr) * spacing;
            const dx = o.x - e.x;
            const dy = o.y - e.y;
            const d = Math.hypot(dx, dy);
            if (d >= min) continue;
            const push = Math.min(maxStep, (min - d) / 2);
            // 완전히 겹친 경우에도 갈라지도록 id로 방향을 정한다
            const nx = d > 0.001 ? dx / d : Math.cos(e.id);
            const ny = d > 0.001 ? dy / d : Math.sin(e.id);
            const we = fixed(e) ? 0 : fixed(o) ? 2 : 1;
            const wo = fixed(o) ? 0 : fixed(e) ? 2 : 1;
            add(e, -nx * push * we, -ny * push * we);
            add(o, nx * push * wo, ny * push * wo);
          }
        }
      }
    }
    for (const e of list) {
      const x = mx.get(e);
      if (x === undefined) continue;
      const y = my.get(e)!;
      const l = Math.hypot(x, y);
      const k = l > maxStep ? maxStep / l : 1; // 여럿에게 둘러싸여도 한 틱에 maxStep 이상은 밀리지 않는다
      e.x += x * k;
      e.y += y * k;
    }
  }

  private stepBullets(dt: number, friendlies: Friendly[]): void {
    const remaining: Bullet[] = [];
    const half = WORLD_SIZE / 2;
    for (const b of this.bullets) {
      if (b.hi === undefined) b.hi = this.terrain?.elevated(b.x, b.y) ?? false;
      const mx = b.vx * dt;
      const my = b.vy * dt;
      if (b.vis) {
        // 그림만 날아가는 탄(던진 창·거대 철퇴): 피해는 서버가 시간에 맞춰 따로 준다
        b.x += mx;
        b.y += my;
        b.left -= Math.hypot(mx, my);
        if (b.left > 0) remaining.push(b);
        continue;
      }
      // 빠른 투사체가 대상을 건너뛰지 않도록 이동 구간을 쪼개 검사한다
      const steps = Math.max(1, Math.ceil(Math.hypot(mx, my) / 10));
      let hit = false;
      let contact = false; // 던진 철퇴가 적에게 닿았다
      for (let i = 1; i <= steps && !hit; i++) {
        const px = b.x + (mx * i) / steps;
        const py = b.y + (my * i) / steps;
        if (this.terrain?.hitsSolid(px, py, 2, true)) {
          hit = true; // 바위·폐허에 막힌다
          break;
        }
        // 마법사 방벽: 주인 쪽이 아닌 투사체를 막는다(부서지지 않는다)
        if (this.walls.length > 0) {
          const wall = this.walls.find((q) => q.owner !== b.owner && this.wallLocal(q, px, py, b.radius) !== null);
          if (wall) {
            hit = true;
            b.x = px;
            b.y = py;
            this.pushEvent(EVT_WALL_HIT, px, py, 0);
            break;
          }
        }
        // 장군의 거대 방패·얼음벽: 아군 투사체를 막는다(거대 방패는 적 투사체를 통과시킨다)
        if (this.boss.hazards.length > 0 && this.boss.blockBullet(b, px, py)) {
          hit = true;
          if (b.kind === 1) contact = true;
          b.x = px;
          b.y = py;
          this.pushEvent(EVT_WALL_HIT, px, py, 0);
          break;
        }
        if (b.kind === 1) {
          // 던진 철퇴: 맞히려는 대상에 닿으면 멈춰서 터진다(피해는 터질 때 한 번에)
          const touch = this.phase === "tournament"
            ? this.collectFriendlies().some((f) => f.ownerId === this.opponentOf(b.owner) && Math.hypot(f.x - px, f.y - py) <= b.radius + f.radius)
            : [...this.enemies.values()].some((e) => Math.hypot(e.x - px, e.y - py) <= b.radius + radiusOf(e));
          if (touch) {
            hit = true;
            contact = true;
            b.x = px;
            b.y = py;
            break;
          }
          continue;
        }
        if (b.hostile) {
          for (const f of friendlies) {
            const key = f.merc ? f.merc.id : -f.ownerId;
            if (b.hitIds.has(key) || Math.hypot(f.x - px, f.y - py) > b.radius + f.radius) continue;
            b.hitIds.add(key);
            f.lastBody = 0;
            f.hit({ damage: b.damage * this.arrowTerrainMult(b, f.x, f.y), charge: 0, srcType: b.srcType, fromAngle: Math.atan2(-b.vy, -b.vx), poison: b.poison ? b.damage * b.poison : 0 }); // 날아온 쪽이 정면인지 본다. 독 궁병의 화살은 독을 건다
            if (b.steal && b.srcId && (f.lastBody ?? 0) > 0) this.boss.healFromBullet(b.srcId, (f.lastBody ?? 0) * b.steal); // 영혼 구슬: 몸에 들어간 피해만큼 회복(막히면 회복 없음)
            if (b.fx && (f.lastBody ?? 0) > 0) f.status(b.fx, b.fxSec ?? 1, b.fxMult); // 방패에 막히지 않고 몸에 맞았을 때만 상태이상
            this.pushEvent(EVT_ENEMY_ARROW_HIT, px, py, Math.atan2(b.vy, b.vx));
            if (b.pierce > 0) {
              b.pierce--;
              continue;
            }
            hit = true;
            break;
          }
        } else if (this.phase === "tournament") {
          // 토너먼트: 상대 선수의 주인공·용병을 맞힌다
          const opp = this.opponentOf(b.owner);
          for (const f of friendlies) {
            if (f.ownerId !== opp) continue;
            const key = f.merc ? f.merc.id : -f.ownerId;
            if (b.hitIds.has(key) || Math.hypot(f.x - px, f.y - py) > b.radius + f.radius) continue;
            b.hitIds.add(key);
            f.hit({ damage: b.damage, charge: 0, srcType: b.srcType, fromAngle: Math.atan2(-b.vy, -b.vx), crit: b.crit, poison: b.poison ? b.damage * b.poison : 0 });
            this.pushEvent(EVT_ARROW_HIT, px, py, Math.atan2(b.vy, b.vx));
            if (b.pierce > 0) {
              b.pierce--;
              continue;
            }
            hit = true;
            break;
          }
        } else {
          for (const e of [...this.enemies.values()]) {
            if (b.hitIds.has(e.id) || Math.hypot(e.x - px, e.y - py) > b.radius + radiusOf(e)) continue;
            b.hitIds.add(e.id);
            this.damageEnemy(e, { damage: b.damage * this.arrowTerrainMult(b, e.x, e.y), charge: 0, srcType: b.srcType, fromAngle: Math.atan2(-b.vy, -b.vx), crit: b.crit, poison: b.poison ? b.damage * b.poison : 0 }, b.owner, b.merc);
            this.pushEvent(EVT_ARROW_HIT, px, py, Math.atan2(b.vy, b.vx));
            if (b.pierce > 0) {
              b.pierce--; // 뚫고 지나가 다음 적을 노린다
              const ow = this.slots.get(b.owner);
              if (ow && hasLegend(ow.mods, "pierceRamp", b.merc ? b.merc.type : "hero")) b.damage *= LEGEND_CONST.pierceRamp;
              continue;
            }
            hit = true;
            break;
          }
        }
      }
      b.x += mx;
      b.y += my;
      b.left -= Math.hypot(mx, my);
      if (!hit && b.left > 0 && Math.abs(b.x) < half && Math.abs(b.y) < half) remaining.push(b);
    }
    this.bullets = remaining;
  }
}

function radiusOf(e: Enemy): number {
  return ENEMY_STATS[e.type]!.radius * (e.boss ? BOSS_SIZE : 1);
}

function round(v: number, scale = 10): number {
  return Math.round(v * scale) / scale;
}

/** 공격 예비 동작 진행도: 0=공격 중 아님, (0..1]=진행 중 */
function progress(f: Fighter, stats: readonly UnitStats[]): number {
  if (f.atkT <= 0) return 0;
  return Math.max(0.01, round(1 - f.atkT / stats[f.type]!.windup, 100));
}
