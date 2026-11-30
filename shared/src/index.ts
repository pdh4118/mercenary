// 서버와 클라이언트가 함께 쓰는 규칙·프로토콜. 전투 규칙은 여기에 두어 양쪽이 어긋나지 않게 한다.

export * from "./rules.js";
export * from "./stats.js";
export * from "./tuning.js";
export * from "./cards.js";
export * from "./formation.js";
export * from "./bossskill.js";
export * from "./tiers.js";
export * from "./mercskill.js";
export * from "./names.js";
export * from "./personality.js";
export * from "./audio.js";
export * from "./terrain.js";
export * from "./cardsummary.js";
export * from "./ghost.js";
export * from "./siege.js";
import type { SiegeInfo } from "./siege.js";
import { ARCHER, BLUNT, CAVALRY, MAGE, SHIELD, SPEAR } from "./rules.js";
import type { HazardWire, TeleWire } from "./bossskill.js";

export const TICK_RATE = 20; // 서버가 초당 계산·전송하는 횟수
export const MAX_PLAYERS = 8;
export const WORLD_SIZE = 4000;
export const NAME_MAX_LENGTH = 12;

// 방
export const ROOM_CODE_LENGTH = 4;
export const ROOM_NAME_MAX_LENGTH = 16;
export const MAX_ROOMS = 30;
export const JOIN_FAIL_LIMIT = 8; // 같은 주소에서 코드를 이만큼 연속으로 틀리면(무작위 대입 방지)
export const JOIN_FAIL_BLOCK_SEC = 60; // 이 시간 동안 참가 시도를 막는다
export const RECONNECT_GRACE_SEC = 30; // 접속이 끊겨도 이 시간 안에 돌아오면 같은 캐릭터로 이어서 한다

// 주인공
export const PLAYER_RADIUS = 16;

// 주인공 기본 공격(투사체). 병종이 없으므로 상성 배율은 적용되지 않는다.
export const FIRE_COOLDOWN_SEC = 0.5;
export const BULLET_SPEED = 600;
export const BULLET_RANGE = 400;
export const BULLET_RADIUS = 5;
export const BULLET_DAMAGE = 8; // 쿨타임을 0.3에서 0.5초로 늘리는 대신 피해를 6에서 8로 올렸다

/**
 * 주인공 무기. 무기마다 병종 속성이 있어 병종과 같은 규칙이 적용된다(방패에 주는 피해 배율, 창의 돌격 카운터, 철퇴의 범위 공격 등).
 * 활은 원거리 투사체, 나머지는 조준 방향으로 부채꼴을 휘두르는 근접 무기다.
 */
export interface WeaponDef {
  name: string;
  type: number; // 상성에 쓰는 병종
  ranged: boolean;
  reach: number; // 근접: 휘두르는 거리
  arc: number; // 근접: 부채꼴 반각(라디안)
  damage: number;
  cooldown: number;
  windup: number; // 공격 전 준비 동작(초). 0이면 즉시. 철퇴는 길다
  splash: number; // 범위 공격 반경(철퇴). 0이면 없음
  note: string; // 무기 바에 보여 줄 특징
}
const rad = (d: number) => (d * Math.PI) / 180;
export const WEAPONS: readonly WeaponDef[] = [
  { name: "활", type: ARCHER, ranged: true, reach: BULLET_RANGE, arc: 0, damage: BULLET_DAMAGE, cooldown: FIRE_COOLDOWN_SEC, windup: 0, splash: 0, note: "원거리 · 방패 정면에는 약함(25%)" },
  { name: "창", type: SPEAR, ranged: false, reach: 112, arc: rad(11), damage: 18, cooldown: 0.9, windup: 0, splash: 0, note: "기병 돌격 무효 · 달려오는 기병을 먼저 찌르면 속도를 잃고 카운터 · 아주 긴 사거리" },
  { name: "검", type: SHIELD, ranged: false, reach: 46, arc: rad(75), damage: 8, cooldown: 0.35, windup: 0, splash: 0, note: "방패 체력이 정면 공격을 먼저 받아 냄 · 빠른 공격" },
  { name: "철퇴", type: BLUNT, ranged: false, reach: 52, arc: rad(100), damage: 30, cooldown: 1.2, windup: 1, splash: 46, note: "방패 파괴(300%) · 범위 공격 · 꾹 누르면 1초간 힘을 모으고, 떼는 순간 모은 만큼 피해" },
  { name: "지팡이", type: MAGE, ranged: false, reach: 300, arc: 0, damage: 60, cooldown: 5, windup: 3, splash: 120, note: "마우스 위치에 운석 · 3초 주문(움직일 수 없음) · 매우 넓은 범위 · 방패 무시" },
  { name: "기마", type: CAVALRY, ranged: false, reach: 80, arc: rad(80), damage: 11, cooldown: 0.65, windup: 0, splash: 0, note: "달릴수록 빨라지고 속도만큼 돌격 피해 · 공격하면 속도를 잃음 · 창에 먼저 맞으면 속도를 잃고 카운터" },
];
/** 스페이스 스킬(WEAPONS와 같은 순서). 쿨타임은 모든 무기가 공유해서, 무기를 바꿔도 남은 시간이 이어진다. */
export interface SkillDef {
  name: string;
  note: string;
}
export const SKILLS: readonly SkillDef[] = [
  { name: "은신", note: "1초간 점점 투명해져(5%) 적의 시선에서 벗어나고, 3초 머문 뒤 1초에 걸쳐 돌아온다(투명 50% 이하에서 어그로 해제)" }, // 활
  { name: "돌진", note: "조준한 방향으로 돌진해 찌른다" }, // 창
  { name: "무적", note: "1.5초간 피해를 받지 않는다" }, // 검
  { name: "충격파", note: "1.2초 동안 힘을 모은 뒤(느리게만 움직이고 공격 불가) 땅을 찍어 주변 모든 적에게 공격력에 비례한 광역 피해와 넉백. 스킬 효과 카드로 범위가 넓어진다" }, // 철퇴
  { name: "방벽", note: "사거리 안 커서 위치에 얇은 벽을 세운다" }, // 지팡이
  { name: "가속", note: "2초간 최고 속도로 달린다(공격하면 속도를 잃는다)" }, // 기마
];
export const WEAPON_SWITCH_DELAY_SEC = 0.25; // 무기를 바꾼 직후 공격할 수 없는 시간
export const SWING_VISUAL_SEC = 0.18; // 근접 공격 이펙트가 보이는 시간

// 적 생성
export const ENEMY_SPAWN_DISTANCE = 650; // 플레이어로부터 이 거리(화면 밖)에서 생성
export const ENEMY_MAX = 400;

export interface PlayerState {
  id: number;
  name: string;
  x: number;
  y: number;
  hp: number;
  aim: number; // 조준 방향(라디안)
  kills: number;
  gold: number;
  maxHp: number;
  weapon: number; // WEAPONS 인덱스
  swing: number; // 근접 공격 이펙트가 남은 시간(초), 0이면 없음
  wind: number; // 공격 준비 동작이 남은 시간(초), 0이면 없음(철퇴)
  level: number;
  xp: number; // 현재 레벨에서 모은 경험치
  xpNeed: number; // 다음 레벨까지 필요한 경험치
  pending: number; // 아직 고르지 않은 카드 선택 횟수(레벨업 + 보상 상자)
  poisoned?: boolean; // 독에 중독된 상태(토너먼트)
  status?: number; // 상태 이상 비트(ST_BIT_*): 1 기절, 2 속박, 4 둔화
  hs: number[]; // 주인공 능력치(지금 무기 기준): [공격력, 초당 공격 횟수, 사거리, 치명타 확률, 치명타 배율, 관통, 범위 배율, 넉백, 방어력, 회피율, 재생(초당), 이동 속도, 발사 수, 흡혈]
  stance: number; // 용병 진형 모드(STANCE_DEFEND / STANCE_ASSAULT / STANCE_HOLD)
  holdX: number; // 지점 방어 모드에서 지키는 지점(stance가 STANCE_HOLD일 때만 의미가 있다)
  holdY: number;
  stances: number[]; // 병종별 진형 모드(UNIT_TYPES 순서)
  holds: number[]; // 병종별 지점 방어 지점 [x0, y0, x1, y1, ...]
  box: number; // 그중 보상 상자에서 나온 선택 횟수(상자가 먼저 나온다)
  rerolls: number; // 남은 카드 새로고침 횟수
  legends: string[]; // 고른 전설 능력(LegendId)
  luck: number; // 행운(높은 등급 카드 확률)
  swarm: number; // 군세 보너스(용병 공격력 +swarm)
  unpaid: number; // 연속으로 급여를 못 준 횟수(0이면 정상, 많을수록 용병 공격력이 줄고 떠난다)
  payT: number; // 다음 급여까지 남은 시간(초). 용병이 없거나 급여가 멈춘 단계면 0
  salary: number; // 다음 급여 총액(금화)
  shaken: number; // 사기 저하가 남은 시간(초), 0이면 정상
  offer: number[]; // 지금 고를 수 있는 카드(CARDS 인덱스). 없으면 빈 배열. 두 줄 선택이면 6칸(0~2 주인공·운영, 3~5 용병)이고 이미 고른 줄의 칸은 -1
  priceMult: number; // 고용 가격 배율(할인 카드)
  leadership: number; // 통솔력(보유할 수 있는 용병 비용 합의 최대치)
  chargeLeft: number; // 기병 지시(공격·이동)가 남은 시간(초), 지시 중이 아니면 0
  chargeKind: number; // 지시 종류: 0 공격(적 주변을 찍음), 1 이동(땅을 찍음)
  chargeX: number;
  chargeY: number;
  rest?: boolean; // 텐트에서 쉬는 중(주인공을 그리지 않는다)
  down: boolean; // 쓰러짐(스스로 일어나지 못하고, 동료가 부활시켜야 한다)
  revive: number; // 부활 진행도 0..1
  invuln: number; // 부활 직후·스킬 무적 남은 시간(초)
  dry?: boolean; // 활을 쏘려 했지만 화살이 없거나 장전 중이라 쏘지 못했다(잠깐 true)
  ammo?: number; // 남은 화살(주인공 궁수)
  ammoMax?: number; // 전통 크기
  rl?: number; // 전통을 채우는 데 남은 시간(초). 0이면 채우는 중이 아니다
  fcd: number; // 다음 공격까지 남은 후딜레이(초, 주문·휘두르기가 끝난 뒤). 0이면 바로 쏠 수 있다
  alpha: number; // 투명도 0..100(100이면 보통). 활 은신 스킬 중에 줄었다 돌아온다
  sm?: number; // 철퇴 충격파를 모으는 중 남은 시간(초). 모으는 중이 아니면 없다
  smMax?: number; // 그 전체 시간
  smR?: number; // 찍을 충격파 반경(px, 스킬 효과 카드 반영)
  sk: number; // 스페이스 스킬 쿨타임이 남은 시간(초, 무기를 바꿔도 공유)
  skMax: number; // 마지막으로 쓴 스킬의 전체 쿨타임(초)
  lk?: number; // 주인공 외형(0 = 기본, 1 = 여성). 처음 들어갈 때 고른다
  bst: number; // 기마 가속이 남은 시간(초). 0이면 가속 중이 아니다(속도 이펙트 표시용)
  shield: number; // 검을 들었을 때의 방패 체력(무기를 바꿔도 값은 유지, 검일 때만 막는다)
  shieldMax: number;
}

/**
 * 네트워크 용량을 줄이기 위해 적·용병·투사체·캠프는 배열로 보낸다.
 * atk: 공격 예비 동작 진행도(0=공격 중 아님, 0..1=진행), ang: 그 공격의 방향(라디안)
 */
export type EnemyWire = [
  id: number,
  x: number,
  y: number,
  hp: number, // 체력 비율 0..100(스테이지 강화·보스 배율과 무관하게 표시하기 위해)
  type: number,
  atk: number,
  ang: number,
  shield: number, // 방패 체력(검방병). 깨졌으면 0
  face: number, // 바라보는 방향(방패가 막는 방향)
  mom: number, // 기병의 속도 0..1
  regen: number, // 깨진 방패가 재생될 때까지 남은 초(0이면 해당 없음)
  boss: number, // 1이면 보스(장군)
  poison: number, // 1이면 독에 중독된 상태(몸이 보랏빛으로 보인다)
  skill: number, // 장군이 쓰고 있는 스킬 번호(BSK_*). 없으면 0
  flags: number, // 장군 상태 비트(EF_*: 질주·은신·무적·궁지 등)
  alpha: number, // 투명도 0..100(100이면 보통). 은신 스킬 중에 줄었다 돌아온다
];
/** 상태 이상 비트(주인공·용병 전송용) */
export const ST_BIT_STUN = 1;
export const ST_BIT_ROOT = 2;
export const ST_BIT_SLOW = 4;
export const ST_BIT_BLIND = 16; // 실명: 시야가 크게 좁아진다(주인공만)
export const ST_BIT_REST = 8; // 주인이 텐트에서 쉬는 중(용병을 그리지 않는다)

export type MercWire = [
  id: number,
  x: number,
  y: number,
  hp: number,
  type: number,
  ownerId: number,
  atk: number,
  ang: number,
  respawn: number, // 쓰러졌다면 부활까지 남은 초(0이면 생존)
  maxHp: number,
  shield: number,
  maxShield: number,
  face: number,
  mom: number,
  regen: number,
  tier: number, // 강화 단계 0~4
  nameId: number, // mercName()으로 이름을 얻는다
  xp: number, // 용병 경험치(다음 단계 필요량은 mercXpNeed)
  poison: number, // 1이면 독에 중독된 상태(토너먼트)
  status: number, // 상태 이상 비트(ST_BIT_*): 1 기절·속박(머리 위에 별), 4 둔화
  intent: number, // 지금 무엇을 하려는지(INTENT_NAMES 번호). 머리 위에 표시한다
  intentArg: number, // 의도의 대상 병종(추격·공격·마크 중인 적의 병종, 없으면 -1)
  num: number, // 내 용병 번호(1부터. 해고하면 비는 번호를 다음 용병이 쓴다). 음성으로 "3번"이라고 부른다
  merit: number, // 기여도(체력 단위). 토너먼트에서는 이번 경기에서 쌓은 만큼
  sit: number, // 지금 켜진 성격 상황 효과(0 없음, +n 이로운 n번째 규칙, -n 불리한 n번째 규칙)
  streak: number, // 연속 생존(싸운 시간, 초). 오래 버틸수록 경험치 배율이 오른다
];
/** 용병이 지금 하려는 일(머리 위 표시). 0은 표시 없음 */
export const INTENT_NAMES = ["", "대기", "복귀", "추격", "공격", "돌격", "이동 지시", "공격 지시", "물러남", "위험 회피", "사선 확보", "고지대", "공포", "치고 빠짐", "수비", "마크", "고집"] as const;
export const INTENT = { HOLD: 1, RETURN: 2, CHASE: 3, ATTACK: 4, CHARGE: 5, ORDER_MOVE: 6, ORDER_ATTACK: 7, KITE: 8, DANGER: 9, LOS: 10, HIGH: 11, FEAR: 12, EVADE: 13, GUARD: 14, MARK: 15, IGNORE: 16 } as const;
/** 끝 글자에 받침이 있으면 "을", 없으면 "를" */
export const eulReul = (word: string): string => {
  const c = word.charCodeAt(word.length - 1);
  return c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 !== 0 ? "을" : "를";
};
/**
 * 의도를 혼잣말 문장으로: 머리 위 말풍선에 보여 줄 "지금 하려는 일"(target은 대상 병종 이름, 없으면 생략).
 * variant가 0이면 "~해야 해", 1이면 "~해야겠어"처럼 말투가 달라진다(용병·의도마다 정해 두면 매 프레임 바뀌지 않는다).
 */
export function intentLine(code: number, target?: string, variant = 0): string {
  const t = target ? `${target}${eulReul(target)}` : "";
  const v = variant & 1;
  const pick = (a: string, b: string) => (v ? b : a);
  switch (code) {
    case INTENT.HOLD: return pick("여기서 대기해야 해", "여기서 좀 대기해야겠어");
    case INTENT.RETURN: return pick("대열로 돌아가야 해", "대열로 돌아가야겠어");
    case INTENT.CHASE: return pick(`${t || "적을"} 쫓아가야 해`, `${t || "적을"} 쫓아가야겠어`);
    case INTENT.ATTACK: return pick(`${t ? `${t} ` : ""}공격해야 해!`, `${t ? `${t} ` : ""}공격해야겠어!`);
    case INTENT.CHARGE: return pick("적에게 돌격해야 해!", "돌격해야겠어!");
    case INTENT.ORDER_MOVE: return pick("지정한 곳으로 가야 해", "지정한 곳으로 가야겠어");
    case INTENT.ORDER_ATTACK: return pick(t ? `명령대로 ${t} 공격해야 해` : "명령대로 공격해야 해", t ? `명령이니 ${t} 공격해야겠어` : "명령이니 공격해야겠어");
    case INTENT.KITE: return pick("거리를 벌려야 해", "거리를 좀 벌려야겠어");
    case INTENT.DANGER: return pick("위험해, 피해야 해!", "위험해, 피해야겠어!");
    case INTENT.LOS: return pick("시야가 막혔어, 옮겨야 해", "시야가 막혔네, 옮겨야겠어");
    case INTENT.HIGH: return pick("높은 곳으로 올라가야 해", "높은 곳으로 올라가야겠어");
    case INTENT.FEAR: return pick("이길 수 없어…!", "이건 못 이기겠어…!");
    case INTENT.EVADE: return pick("치고 빠져야 해", "치고 빠져야겠어");
    case INTENT.GUARD: return pick("이 자리를 지켜야 해", "이 자리를 지켜야겠어");
    case INTENT.IGNORE: return pick("내 방식대로 할 거야", "싫어, 내 맘대로 할래");
    case INTENT.MARK: return pick(t ? `${t} 계속 따라붙어야 해` : "마크할 적을 찾아야 해", t ? `${t} 계속 따라붙어야겠어` : "마크할 적을 찾아야겠어");
    default: return INTENT_NAMES[code] ?? "";
  }
}
/** 서버가 알려 주는 순간 효과(그 틱에 일어난 일): [종류, x, y, 방향] */
export const EVT_ARROW_HIT = 0; // 아군 화살 명중
export const EVT_ENEMY_ARROW_HIT = 1; // 적 화살 명중
export const EVT_SHIELD_BLOCK = 2; // 방패가 막음
export const EVT_SHIELD_BREAK = 3; // 방패가 깨짐
export const EVT_REVIVE = 4; // 부활
export const EVT_CRIT = 5; // 치명타
export const EVT_DODGE = 6; // 회피
export const EVT_BACKSTAB = 7; // 배후 공격
export const EVT_KNOCK = 12; // 넉백으로 밀려남(소리용)
export const EVT_REFLECT = 14; // 가시 갑옷이 피해를 되돌려줌(val = 반사된 피해, owner = 관련된 플레이어)
export const EVT_DMG_POISON = 16; // 독이 적에게 준 피해(보라색 숫자)
export const EVT_DMG_POISON_ALLY = 17; // 독이 아군(주인공·용병)에게 준 피해(보라색 숫자)
export const EVT_COUNTER = 15; // 달려오던 기병이 창에 먼저 맞아 속도를 잃고 카운터를 입음(val = 카운터 피해)
export const EVT_METEOR = 13; // 운석이 떨어져 폭발함(val = 반경, owner = 쏜 플레이어(0이면 적), ang = 1이면 보스의 마법, 2이면 주인공이 직접 쏜 마법)
export const EVT_BOSS_HIT = 28; // 장군(보스)의 기본 공격에 주인공·용병이 맞음(val = 받은 피해, ang = 맞은 쪽으로 밀려나는 방향, owner = 맞은 쪽 주인). 크게 흔들리고 붉게 번쩍이는 연출용
export const EVT_MERC_SKILL = 27; // 용병 액티브 스킬 발동(val = 병종*10 + 스킬 번호(2 또는 4), ang = 방향, owner = 주인)
export const EVT_PAY = 26; // 용병 급여가 빠져나감(val = 금액, ang 0 = 지급, 1 = 금화가 모자라 못 줌, owner = 주인. 주인공 머리 위에 금화 아이콘과 -금액을 띄운다)
export const EVT_QUIT = 25; // 급여를 못 받은 용병이 떠남(val = 병종, ang = 단계, owner = 주인)
export const EVT_TENT = 24; // 텐트에 들어가거나 나옴(val 0 = 들어감, 1 = 나옴)
export const EVT_RICE = 23; // 군량병(val 0 = 쓰러져 쌀 자루가 터짐 / 1 = 쌀을 먹어 회복함, owner = 먹은 쪽 주인공)
export const EVT_BOSSFX = 22; // 보스 스킬 효과(val = BFX_*, ang = 방향). 충돌 섬광·호·함성 오라를 그린다
export const EVT_HEAL = 21; // 체력 재생·흡혈로 회복함(val = 회복량, owner = 주인. 0.6초 모아서 한 번에 보낸다. 밝은 초록 숫자)
export const EVT_WALL_HIT = 20; // 방벽이 적 투사체를 막음(소리용)
export const EVT_INVULN = 19; // 무적 상태인 주인공이 공격을 받음(owner = 그 플레이어, "무적!" 표시)
export const EVT_SKILL = 18; // 주인공 스킬을 씀(ang = 무기 번호, val = 0 발동 / 10 이상이면 던진 철퇴가 적에게 닿음(val = 폭발 반경) / 2 벽이 부서짐)
// 피해 숫자: val은 피해량, owner는 때린 쪽(적에게 준 피해) 또는 맞은 쪽(받은 피해) 플레이어. 같은 대상에게 한 틱에 들어간 피해는 합쳐서 보낸다.
export const EVT_DMG_ENEMY = 8; // 아군이 적의 몸에 준 피해
export const EVT_DMG_ENEMY_CRIT = 9; // 같은데 치명타
export const EVT_DMG_SHIELD = 10; // 적의 방패가 흡수한 피해
export const EVT_DMG_ALLY = 11; // 아군(주인공·용병)이 입은 피해
export type EventWire = [kind: number, x: number, y: number, ang: number, val: number, owner: number];

export type StagePhase = "grow" | "boss" | "break" | "tournament";
export type GameStatus = "playing" | "victory" | "defeat";
/** 진행 상황: 스테이지, 단계(성장/보스/휴식), 남은 시간, 보스군 상태 */
export interface GameInfo {
  stage: number;
  phase: StagePhase;
  timer: number; // grow: 보스군 도착까지, break: 다음 스테이지까지 남은 초. boss: 0
  status: GameStatus;
  bossType: number; // 이번 스테이지 보스 병종
  bossHp: number; // 보스 체력 비율 0..100(보스 단계가 아니면 0)
  armyLeft: number; // 남은 보스군 병력(장군 포함)
  rage: number; // 보스를 오래 못 잡았을 때 오르는 보스군 격노 단계(0이면 아직 아님)
  armyTotal: number;
  squads: number; // 지금 다가오는 소대 수
  tourIn?: number; // 토너먼트가 시작되기까지 남은 초(예고 중일 때만, 아니면 0)
  tour?: TourInfo | null; // 토너먼트 단계에서만
  siege?: SiegeInfo | null; // 공성전(스테이지 10)에서만
}

/** 토너먼트 진행 상황(토너먼트 단계일 때만 있다) */
export interface TourMatchInfo {
  a: string; // 선수 이름(자리가 비면 "")
  b: string;
  w: 0 | 1 | 2; // 0=아직, 1=a 승, 2=b 승(부전승 포함)
}
export interface TourInfo {
  title: string; // 라운드 이름(결승, 준결승, 8강...)
  step: "intro" | "fight" | "outro" | "end";
  t: number; // 이 단계가 끝나기까지 남은 초
  a: number; // 지금 경기 선수 번호(없으면 0)
  b: number;
  an: string;
  bn: string;
  ha: number; // 선수의 남은 전력 비율 0..100(주인공+용병 체력 합)
  hb: number;
  sa: number; // 이번 경기 평균 남은 전력 0..100: 시간 초과 판정 점수
  sb: number;
  winner: string; // 방금 끝난 경기의 승자 이름(결과 표시 단계)
  champion: string; // 우승자(end 단계)
  rounds: { title: string; matches: TourMatchInfo[] }[];
  now: [round: number, match: number]; // 지금 진행 중인 경기 위치
  mode: number; // 지금 판의 방식(TOUR_MODE_NAMES 번호: 0 일기토, 1 용병전, 2 단체전)
  game: number; // 한 경기 안에서 지금 몇 번째 판인가(0부터)
  games: number; // 한 경기의 판 수(1 또는 3)
  pts: [a: number, b: number]; // 세 판 경기의 현재 점수(한 판 경기는 0)
  mvp?: TourMvp; // 방금 끝난 판의 MVP(결과 표시 단계)
}

/** 토너먼트 한 판에서 가장 많이 기여한 용병과 그 근거(왜 MVP인지 보이도록 수치를 함께 보낸다) */
export interface TourMvp {
  owner: number;
  num: number;
  nameId: number;
  type: number;
  tier: number;
  score: number; // 이번 판 기여도
  dealt: number; // 준 피해
  blocked: number; // 막은 피해
  kills: number; // 쓰러뜨린 용병 수
  assists: number;
  special: number; // 병종 특기(되받아친 피해 + 경직 횟수 기여)
}

import type { ResultMerc, ResultWeapon } from "./stats.js";
export interface ResultPlayer {
  name: string;
  level: number;
  kills: number;
  revives: number; // 동료를 일으켜 세운 횟수
  dealt: number; // 주인공·용병이 적에게 준 피해 합
  taken: number; // 주인공·용병이 입은 피해 합
  downs: number; // 주인공이 쓰러진 횟수
  mercDeaths: number; // 용병이 쓰러진 횟수
  mercs: number; // 끝났을 때 거느린 용병 수
  gold: number; // 번 금화 합(보상 포함)
  wins: number; // 토너먼트 경기 승리 수
  champion: number; // 토너먼트 우승 횟수
  mercList?: ResultMerc[]; // 용병별 전적(공헌 점수 순)
  weapons?: ResultWeapon[]; // 무기별 전적(든 시간이 있는 것만)
}

export type BulletWire = [id: number, x: number, y: number, team: 0 | 1, kind: number, ang: number]; // team 1 = 적 투사체, kind 0 = 화살, 1 = 던진 철퇴, 2 이상 = 장군 투사체(BUL_*), ang = 날아가는 방향
/** 마법사 방벽: id, x, y, 각도(라디안), 반길이, 반두께, 남은 시간 비율 0..100(벽은 부서지지 않고 시간이 되면 사라진다), 주인 번호 */
export type WallWire = [id: number, x: number, y: number, ang: number, hl: number, ht: number, left: number, owner: number];
/** 보스 보상 상자: id, x, y, 주인 번호, 남은 초 */
/** 마법사가 주문을 외우는 중인 운석: 시전자 키(용병 번호, 주인공은 -번호), x, y, 진행도(0~100), 반경, 주인 번호(0이면 적), 전체 주문 시간(0.1초 단위) */
export type MeteorWire = [key: number, x: number, y: number, progress: number, radius: number, owner: number, total: number];
export type TentWire = [id: number, x: number, y: number, left: number, variant: number, resting: number];
export type RiceWire = [id: number, x: number, y: number, left: number];
export type ChestWire = [id: number, x: number, y: number, owner: number, left: number];
export type CampWire = [id: number, x: number, y: number, left: number, offer0: number, offer1: number, offer2: number, name0: number, name1: number, name2: number]; // name0~2: 각 선택지 용병의 이름 번호(성격이 정해져 있어 고용 전에 보인다)

export interface PlayerInput {
  dx: number; // -1..1
  dy: number; // -1..1
  aim: number; // 라디안
  fire: boolean;
  revive: boolean; // 곁에 쓰러진 동료가 있을 때 누르고 있으면 일으켜 세운다
  dist?: number; // 마우스까지의 거리(px). 마법사 지팡이가 운석을 떨어뜨릴 위치를 정한다
}

/** 난이도: 플레이어(주인공·용병)가 적에게 받는 피해를 줄이는 비율. 인덱스로 고른다. */
export const DIFFICULTY_REDUCTION = [0.9, 0.6, 0.3, 0] as const;
export const DIFFICULTY_NAMES = ["쉬움", "보통", "어려움", "매우 어려움"] as const;
export const DEFAULT_DIFFICULTY = 3;
/** 랭크(ELO 등) 게임에서 강제되는 난이도: 피해 감소 없음. 랭크 방에서는 난이도를 바꿀 수 없다. */
export const RANKED_DIFFICULTY = 3;
export type RoomPhase = "waiting" | "playing" | "ended";

export interface RoomInfo {
  code: string;
  name: string;
  players: number;
  max: number;
  playing: boolean; // 이미 게임이 시작된 방(대기 중이 아님)
}

export interface RoomMember {
  id: number;
  name: string;
  online: boolean;
  ready: boolean; // 대기실에서 준비를 눌렀는가
  difficulty: number; // 이 사람의 난이도(DIFFICULTY_REDUCTION 인덱스)
}

export type ClientMsg =
  // 로비
  | { t: "chat"; text: string } // 방 채팅(엔터). 주인공 머리 위에 말풍선으로 뜬다
  | { t: "active" } // 키·마우스 입력이 있었다는 신호(자리 비움 판정용). 클라이언트가 가끔 보낸다
  | { t: "list" }
  | { t: "create"; name: string; room?: string; private?: boolean; rush?: number } // 비공개 방은 목록에 안 나오고 코드로만 입장
  | { t: "look"; look: number } // 주인공 외형 선택(0 기본 · 1 여성)
  | { t: "join"; name: string; code: string }
  | { t: "quick"; name: string }
  | { t: "rejoin"; token: string }
  | { t: "leave" }
  | { t: "kick"; id: number } // 방장만
  | { t: "ready"; ready: boolean } // 대기실에서 준비/준비 취소
  | { t: "start" } // 방장만. 모두 준비되면 게임 시작
  | { t: "difficulty"; v: number } // 내 난이도(개인별), 대기실에서만. DIFFICULTY_REDUCTION 인덱스. 랭크 방에서는 바꿀 수 없다
  | { t: "rematch" } // 방장만. 게임이 끝난 뒤 대기실로 돌아가 다시 시작
  // 게임 중
  | { t: "input"; dx: number; dy: number; aim: number; fire: boolean; revive?: boolean; dist?: number }
  | { t: "buy"; camp: number; slot: number }
  | { t: "weapon"; index: number } // 무기 변경(WEAPONS 인덱스)
  | { t: "skill" } // 스페이스: 지금 든 무기의 스킬
  | { t: "reload" } // R: 활의 전통을 채운다(카드 선택이 없을 때)
  | { t: "formation"; zones: number[]; spacing: number } // 진형 변경(병종별 구역 + 간격)
  | { t: "pick"; index: number } // 레벨업 카드 선택(0..2, 두 줄 선택이면 0..5: 0~2 주인공·운영 줄, 3~5 용병 줄)
  | { t: "reroll" } // 지금 제시된 카드를 새로 뽑는다(새로고침 1회 소모)
  | { t: "upgrade"; merc: number } // 용병 한 명을 다음 단계로 강화
  | { t: "revive"; merc: number } // 쓰러진 용병 한 명을 금화를 내고 부활시킨다(TUNE.REVIVE_PAY)
  | { t: "dismiss"; type: number; merc?: number } // 캠프 근처에서 해당 병종 용병 1명을 해고
  | { t: "charge"; x: number; y: number } // 기병 돌격 지시(월드 좌표)
  | { t: "stance"; v: number; types?: number } // 용병 진형 모드(0 기본, 1 돌격, 2 수비, 3 호위, 4 산개). types는 병종 비트마스크(생략하면 전체)
  | { t: "hold"; x: number; y: number; types?: number; queue?: boolean } // 이 지점을 지키도록 지시(지점 방어 모드로 바꾼다)
  | { t: "cavOrder"; mode: "sweep" | "rear"; x: number; y: number; queue?: boolean } // 기병 전술 지시: sweep = 진형 파괴(적 진형의 옆을 쓸고 지나가며 충돌 피해), rear = 후방 공격(진형 뒤로 돌아 들어가 등 뒤를 친다)
  | { t: "order"; x: number; y: number; types?: number; kind?: "move" | "attack"; queue?: boolean } // kind를 주면 그대로(이동: 적 근처여도 이동, 공격: 지점 둘레 적에게), 생략하면 적 근처 여부로 자동 // 병종 비트마스크(생략하면 전체)에 이동/공격 지시. 적 근처를 찍으면 공격, 빈 땅이면 이동
  | { t: "cards" } // 지금까지 고른 카드 목록 요청(Tab 표)
  | { t: "debug"; on: boolean } // 개발용: AI 표시(목표·길·위험 구역)를 상태에 실어 달라는 요청(F9)
  | { t: "mercCmd"; ids: number[]; kind: "mark" | "move" | "attack" | "clear"; type?: number; x?: number; y?: number } // 이름으로 고른 용병 개인에게 주는 명령(마크: 그 병종 적을 따라붙어 공격, 이동·공격: 지점, 해제)
  | { t: "record" }; // 지금까지의 기록 요청(중도 종료 전에 확인용)

export type ServerMsg =
  | { t: "ver"; ver: string } // 서버가 서비스 중인 클라이언트 버전(changelog 맨 위 버전). 접속하면 제일 먼저 온다. 열어 둔 화면이 옛 버전이면 새로 고친다
  | { t: "rooms"; rooms: RoomInfo[] } // 로비에 있는 동안 방 목록이 바뀔 때마다 온다
  | { t: "terrain"; items: [number, number, number, number, number][] } // 이번 판의 지형(스프라이트 번호, x, y, 배율, 뒤집기). 비면 평지
  | { t: "tuning"; values: Record<string, number> } // 수치 조정 값(기본값과 다른 것만). 받으면 기본값으로 되돌린 뒤 적용한다
  | { t: "welcome"; id: number; tick: number; code: string; token: string } // token은 재접속에 쓴다
  | { t: "room"; code: string; name: string; hostId: number; phase: RoomPhase; private: boolean; ranked: boolean; players: RoomMember[] } // 방 구성이 바뀔 때마다
  | { t: "left"; reason: string } // 방에서 나왔다(스스로, 내보내짐, 방 종료)
  | { t: "error"; text: string }
  | { t: "notice"; text: string }
  | { t: "cards"; picks: number[] } // 내가 지금까지 고른 카드(CARDS 번호, 고른 순서)
  | { t: "chat"; id: number; name: string; text: string } // 같은 방 사람의 채팅
  | { t: "result"; status: GameStatus; stage: number; time: number; players: ResultPlayer[]; partial?: boolean } // 게임이 끝났다. partial이면 진행 중에 요청한 중간 기록
  | {
      t: "state";
      tick: number;
      time: number; // 게임 경과 시간(초)
      players: PlayerState[];
      mercs: MercWire[];
      enemies: EnemyWire[];
      bullets: BulletWire[];
      g: GameInfo;
      ev: EventWire[];
      camps: CampWire[];
      chests: ChestWire[];
      tents?: TentWire[]; // 휴식 텐트(없으면 생략)
      rice?: RiceWire[]; // 군량병이 떨군 쌀(없으면 생략)
      meteors?: MeteorWire[];
      dbg?: number[][]; // 개발용 AI 표시: [종류, x1, y1, x2, y2] (0 용병 목표, 1 적 목표, 2 길 지점, 3 위험 원(x1,y1,반지름=x2), 4 위험 회피 중, 5 막혀 돌아가는 중)
      walls?: WallWire[];
      bt?: TeleWire[]; // 보스 스킬 예고(없으면 생략)
      hz?: HazardWire[]; // 장군이 만든 장판·장애물(없으면 생략)
    };

/** 클라이언트 입력은 신뢰하지 않는다: 범위를 자르고, 대각선 속도가 빨라지지 않게 정규화한다. */
export function sanitizeInput(raw: Partial<Record<keyof PlayerInput, unknown>>): PlayerInput {
  const num = (v: unknown, lo: number, hi: number) =>
    typeof v === "number" && Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : 0;
  let dx = num(raw.dx, -1, 1);
  let dy = num(raw.dy, -1, 1);
  const len = Math.hypot(dx, dy);
  if (len > 1) {
    dx /= len;
    dy /= len;
  }
  return { dx, dy, aim: num(raw.aim, -Math.PI * 2, Math.PI * 2), fire: raw.fire === true, revive: raw.revive === true, dist: num(raw.dist, 0, 3000) };
}

export function clampToWorld(v: number, radius: number): number {
  const half = WORLD_SIZE / 2 - radius;
  return Math.max(-half, Math.min(half, v));
}

export const CHAT_MAX_LEN = 60;
export const CHAT_BUBBLE_SEC = 5;
