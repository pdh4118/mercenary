// 시험 전체의 난수를 고정한다: 게임이 난수를 따로 받지 않는 시험(`new Game()`)도 매번 같은 결과가 나오게 한다.
// 시드는 환경 변수 TEST_SEED로 바꿀 수 있다(여러 시드로 돌려 보면 난수에 기대는 약한 시험을 찾을 수 있다).
const seed = Number(process.env.TEST_SEED ?? 20260101) >>> 0;
let a = seed || 1;
Math.random = (): number => {
  // mulberry32
  a = (a + 0x6d2b79f5) >>> 0;
  let t = a;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// 용병 성격(능력치 보정·지시 무시)은 시험에서 끈다: 기존 시험은 용병이 지시를 항상 따르고 능력치가 기본값이라고 가정한다. 성격 시험은 game.personality = true로 켠다.
process.env.MERC_NO_PERSONALITY = "1";

// 충돌형 적 기병(대상을 정할 때마다 일정 확률로 찌르지 않고 몸으로 부딪힌다)은 시험에서 끈다: 기존 시험은 적 기병이 항상 창으로 찌른다고 가정한다. 충돌형 시험은 TUNE.ENEMY_CAV_RAM_FRAC를 직접 켠다.
import { TUNE } from "@mercenary/shared";
TUNE.ENEMY_CAV_RAM_FRAC = 0;

// 쓰러진 용병이 금화를 내야 부활하는 규칙(TUNE.REVIVE_PAY)은 시험에서 끈다: 기존 시험은 용병이 시간이 지나면 저절로 부활한다고 가정한다. 금화 부활 시험은 직접 켠다.
TUNE.REVIVE_PAY = 0;

// 적 기본 피해 배율(TUNE.ENEMY_DMG_BASE 0.85)은 시험에서 1로 둔다: 기존 시험은 적의 피해가 병종 기본 피해 그대로라고 가정한다. 이 배율 시험은 직접 켠다.
TUNE.ENEMY_DMG_BASE = 1;
