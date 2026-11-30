import { prefetch, warmAssets } from "./assets.js";
import { createMurmur } from "./murmur.js";
import { createWheel, WHEEL_CENTER, type WheelItem } from "./wheel.js";
import { Application, Assets, ColorMatrixFilter, Container, Graphics, Rectangle, Sprite, Text, Texture, TilingSprite, type TextStyleOptions } from "pixi.js";
import { CAV8_RULE, UNIT_RULES, recolored, silhouette } from "./recolor.js";
import { createLobby } from "./lobby.js";
import { createFormationUi } from "./formation.js";
import { createBossFx } from "./bossfx.js";
import { createCastle, type Castle } from "./castle.js";
import { createHall, HALL_OUTER, HALL_TEXTURES, type Hall } from "./hall.js";
import { bindAudioUi, createAudio } from "./audio.js";
import { createMercPanel, isReady } from "./mercpanel.js";
import {
  CARDS,
  CARD_CATEGORY_NAMES,
  BFX_MSMASH,
  RARITY_NAMES,
  CAMP_USE_RADIUS,
  SHIELD,
  SHIELD_FRONT_ARC,
  ARCHER as ARCHER_TYPE,
  MAGE as MAGE_TYPE,
  EVT_METEOR,
  EVT_SKILL,
  SKILLS,
  BLUNT as BLUNT_TYPE,
  SPEAR as SPEAR_TYPE,
  LEVELUP_PUSH_RADIUS,
  SWING_VISUAL_SEC,
  WEAPONS,
  ENEMY_STATS,
  BOSS_SIZE,
  BOSS_SIZE_BASE,
  bossBasicStats,
  EVT_ARROW_HIT,
  EVT_ENEMY_ARROW_HIT,
  EVT_REVIVE,
  EVT_CRIT,
  EVT_DODGE,
  EVT_INVULN,
  EVT_QUIT,
  EVT_MERC_SKILL,
  angleDiff,
  MERC_SKILLS,
  EVT_PAY,
  EVT_WALL_HIT,
  EVT_HEAL,
  EVT_BACKSTAB,
  EVT_DMG_ALLY,
  EVT_DMG_ENEMY,
  EVT_DMG_ENEMY_CRIT,
  EVT_DMG_SHIELD,
  EVT_KNOCK,
  EVT_BOSSFX,
  EF_STEALTH,
  EF_MAD,
  BSK_RAMPAGE,
  EF_SKEL,
  EF_ELITE,
  EF_POST,
  EF_CMD,
  EF_FLAG,
  EF_SUPPLY,
  EVT_RICE,
  EVT_TENT,
  CHAT_BUBBLE_SEC,
  ST_BIT_REST,
  TENT,
  type TentWire,
  ST_BIT_STUN,
  ST_BIT_BLIND,
  EVT_REFLECT,
  EVT_COUNTER,
  EVT_BOSS_HIT,
  EVT_DMG_POISON,
  EVT_DMG_POISON_ALLY,
  EVT_SHIELD_BREAK,
  EVT_SHIELD_BLOCK,
  REVIVE_RADIUS,
  STAGE_COUNT,
  applyTuning,
  TOURNAMENT_ARENA_RADIUS,
  meleeArc,
  TerrainMap,
  inCastleZone,
  inHall,
  HALL,
  SIEGE,
  RING,
  SOUTH_TOP,
  GATE_Y,
  GATE_X,
  SPRITE_BY_ID,
  anchorOf,
  TK_PLATEAU,
  TK_DECOR,
  type TerrainWire,
  CHEST_OPEN_RADIUS,
  MERC_STATS,
  mercName,
  PLAYER_RADIUS,
  TICK_RATE,
  spearHalfWidth,
  ENEMY_BOX_WIDTH_MULT,
  boxWidthMult,
  usesBox,
  unitCost,
  decodeOffer,
  TIER_BUY_MULT,
  tierName,
  UNIT_NAMES,
  INTENT,
  INTENT_NAMES,
  bossLabel,
  TOUR_MODE_NAMES,
  TOUR_POINTS,
  TOUR_DUEL,
  TOUR_MERCS,
  summarizePicks,
  SUMMARY_COLUMNS,
  personalityOf,
  intentLine,
  UNIT_TYPES,
  WORLD_SIZE,
  mercPrice,
  type BulletWire,
  type CampWire,
  type ClientMsg,
  type EnemyWire,
  type MercWire,
  type PlayerState,
  type GameInfo,
  type ServerMsg,
  TUNE,
  SK,
} from "@mercenary/shared";

const params = new URLSearchParams(location.search);
// 기본은 접속한 주소와 같은 곳의 /ws. HTTPS 페이지에서는 자동으로 wss가 된다. 개발 서버도 /ws를 게임 서버로 넘겨 준다.
const serverUrl = params.get("server") ?? `${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/ws`;
const statusEl = document.getElementById("status")!;
const tourBannerEl = document.getElementById("tourBanner")!;
const tourBracketEl = document.getElementById("tourBracket")!;
const tourBigEl = document.getElementById("tourBig")!;
const esc = (t: string) => t.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** 아군 색은 적(붉은 계열)과 헷갈리지 않도록 빨강·주황을 뺀 밝은 색만 쓴다 */
const PLAYER_COLORS = [0x5da6e0, 0x6fd16f, 0xf2d24a, 0xb07be0, 0x5de0d0, 0xf0f0ff, 0xf08fd8, 0xb8e84f];
/** 토너먼트에서 선수 팀 색: 관전할 때는 빨강 대 파랑, 참전할 때는 나는 파랑·상대는 빨강 */
const TEAM_RED = 0xe84848;
const TEAM_BLUE = 0x3d8ff5;
const TEAM_CSS = { red: "#ff6b6b", blue: "#6db3ff" } as const;
/** 병종 색: 기병 주황, 창병 초록, 궁병 노랑, 검방병 파랑, 둔기병 보라, 마법사 청록 */
const TYPE_COLORS = [0xe8883a, 0x6fc46f, 0xe6d45d, 0x5da6e0, 0xb07be0, 0x4fd1d9];
/** 스프라이트 파일 이름(병종 번호 순서) */
const UNIT_FILES = ["cavalry", "spear", "archer", "sword", "mace", "mage"] as const;
/** 이미지는 화면 표시 크기의 약 2배로 만들어 두었다 */
const SPRITE_SCALE = 0.5;
/** 독에 중독된 유닛은 몸 전체가 옅은 보라색으로 덮인다 */
const POISON_TINT = 0xd2a8ff;
const poisonOverlay = new WeakMap<Sprite, Sprite>();
/** 중독 표시: 같은 모양의 흰 실루엣을 옅은 보라색으로 위에 씌운다. 끄면 숨긴다. */
const setPoison = (sprite: Sprite, on: boolean) => {
  let o = poisonOverlay.get(sprite);
  if (!on) {
    if (o) o.visible = false;
    return;
  }
  if (!o) {
    o = new Sprite();
    o.tint = POISON_TINT;
    o.alpha = 0.38;
    sprite.addChild(o);
    poisonOverlay.set(sprite, o);
  }
  o.visible = true;
  o.anchor.copyFrom(sprite.anchor);
  o.texture = silhouette(sprite.texture);
};
/** 스프라이트 기준점: 가로 중앙, 세로는 몸통 쪽(발은 그 아래). 서버의 유닛 좌표가 몸통 중심이 된다. */
const SPRITE_ANCHOR_Y = 0.65;
/** 주인공 스프라이트 파일 이름(무기 순서: 활, 창, 검, 철퇴, 지팡이, 기마) */
const HERO_FILES = ["archer", "spear", "sword", "mace", "mage", "cavalry"] as const;
/** 주인공은 일반 병사보다 한눈에 띄게 조금 크게 그린다 */
const HERO_SCALE = 0.62;
const SMOOTH_MS = 60; // 서버 스냅샷(20Hz)을 따라가는 보간 시간 상수
const SNAP_DISTANCE = 200; // 이보다 멀리 떨어지면(부활·순간이동) 미끄러지지 않고 바로 이동

interface Tracked {
  node: Container;
  x: number; // 화면에 그려지는(보간된) 위치
  y: number;
}

/** id로 객체를 추적하며 서버 위치로 부드럽게 따라가게 하는 풀. 사라진 id의 노드는 제거한다. */
class Pool<T extends Tracked, W> {
  readonly views = new Map<number, T>();
  constructor(
    private make: (w: W) => T,
    private pos: (w: W) => [id: number, x: number, y: number],
    private smooth: boolean,
    private onRemove?: (v: T) => void,
  ) {}

  update(items: W[], k: number, onEach?: (v: T, w: W) => void): void {
    const seen = new Set<number>();
    for (const w of items) {
      const [id, x, y] = this.pos(w);
      seen.add(id);
      let v = this.views.get(id);
      if (!v) {
        v = this.make(w);
        v.x = x;
        v.y = y;
        this.views.set(id, v);
      }
      if (this.smooth && Math.abs(x - v.x) + Math.abs(y - v.y) < SNAP_DISTANCE) {
        v.x += (x - v.x) * k;
        v.y += (y - v.y) * k;
      } else {
        v.x = x;
        v.y = y;
      }
      v.node.position.set(v.x, v.y);
      onEach?.(v, w);
    }
    for (const [id, v] of this.views) {
      if (!seen.has(id)) {
        this.onRemove?.(v);
        v.node.destroy({ children: true });
        this.views.delete(id);
      }
    }
  }
}

function darken(color: number, f: number): number {
  const r = Math.round(((color >> 16) & 255) * f);
  const g = Math.round(((color >> 8) & 255) * f);
  const b = Math.round((color & 255) * f);
  return (r << 16) | (g << 8) | b;
}

async function main() {
  const app = new Application();
  await app.init({ resizeTo: window, background: 0x14161c, antialias: true, resolution: Math.min(2, window.devicePixelRatio || 1), autoDensity: true }); // 고해상도 화면에서도 선명하게(최대 2배)
  document.body.appendChild(app.canvas);
  // 장군에게 맞았을 때 화면 가장자리가 붉게 번쩍이는 덮개(클릭은 통과)
  const hurtFlash = document.createElement("div");
  hurtFlash.style.cssText = "position:fixed;inset:0;pointer-events:none;opacity:0;z-index:5;background:radial-gradient(ellipse at center,rgba(255,0,0,0) 45%,rgba(255,20,20,.35) 75%,rgba(200,0,0,.8) 100%)";
  hurtFlash.id = "hurtFlash";
  document.body.appendChild(hurtFlash);
  const bossHurtFlash = (strength: number): void => {
    hurtFlash.style.transition = "none";
    hurtFlash.style.opacity = String(Math.min(1, 0.7 + strength * 0.3));
    void hurtFlash.offsetWidth;
    hurtFlash.style.transition = "opacity 0.5s ease-out 0.12s";
    hurtFlash.style.opacity = "0";
  };
  await warmAssets((done, total) => {
    const el = document.getElementById("loadingMsg");
    if (el) el.textContent = `그림을 불러오는 중... ${Math.round((100 * done) / total)}%`;
  }); // 핵심 그림을 한꺼번에 받아 둔다(뒤의 하나씩 기다리는 코드가 바로 지나간다)

  const world = new Container();
  app.stage.addChild(world);

  // 소리: 파일이 없으면 조용히 건너뛴다. 브라우저 정책상 첫 클릭·키 입력 뒤부터 난다.
  const audio = createAudio();
  bindAudioUi(audio);
  Object.defineProperty(window, "__audio", { get: () => audio.stats() });
  document.addEventListener("click", (e) => {
    if ((e.target as HTMLElement | null)?.closest("button")) audio.play("ui_click");
  });

  const half = WORLD_SIZE / 2;
  // 병종 스프라이트(기병, 창병, 궁병, 검방병, 둔기병 순). 적은 수백 마리가 되므로 텍스처 하나를 모두가 공유한다.
  const loadUnits = (side: "ally" | "enemy") => Promise.all(UNIT_FILES.map((f) => Assets.load<Texture>(`assets/units/${side}_${f}.png`)));
  const [allyTex, enemyTex] = await Promise.all([loadUnits("ally"), loadUnits("enemy")]);
  // 창병 걷기 12컷·공격(준비·찌르기 x 5방향) 그림. 그림마다 텍스처가 따로면 적이 많을 때 그리기 호출이 크게 늘어 렉이 나므로 한 장의 아틀라스로 묶어 쓴다
  // (tools/pack_spear_atlas.py). 아군은 아틀라스 전체를 팀 색으로 한 번 칠한 뒤 조각을 잘라 쓴다. 없으면 옛 그림 하나로 그린다.
  interface AtlasFrame { x: number; y: number; w: number; h: number; ax: number }
  const loadSpearAtlas = async (side: "ally" | "enemy") => {
    try {
      const tex = await Assets.load<Texture>(`assets/units/${side}_spear_atlas.png`);
      const json = (await (await fetch(`assets/units/${side}_spear_atlas.json`)).json()) as Record<string, AtlasFrame>;
      return { tex, json };
    } catch {
      return null;
    }
  };
  const spearAtlas = { ally: await loadSpearAtlas("ally"), enemy: await loadSpearAtlas("enemy") };
  const atlasCache = new Map<string, Record<string, { tex: Texture; w: number; h: number; ax: number }>>();
  /** 아틀라스 조각 하나: col이 null이면 적 창병(색을 입히지 않음), 숫자면 그 팀 색으로 칠한 아군 아틀라스 */
  const atlasFrame = (col: number | null, name: string) => {
    const side = col === null ? "enemy" : "ally";
    const at = spearAtlas[side];
    if (!at) return null;
    const key = `${side}/${col}`;
    let set = atlasCache.get(key);
    if (!set) {
      const src = col === null ? at.tex : recolored("satlas", at.tex, UNIT_RULES[1]!, col);
      set = {};
      for (const [n, f] of Object.entries(at.json)) set[n] = { tex: new Texture({ source: src.source, frame: new Rectangle(f.x, f.y, f.w, f.h) }), w: f.w, h: f.h, ax: f.ax };
      atlasCache.set(key, set);
    }
    return set[name] ?? null;
  };
  const WALK_N = 12; // 걷기 그림 컷 수(생성한 걷기 시트 36컷에서 3컷 간격으로 골랐다. 시간 순서대로 한 바퀴)
  const WALK_STRIDE = 7; // 이 거리(px)만큼 움직일 때마다 걷기 그림이 한 컷 넘어간다(12컷 한 바퀴 = 84px)
  const ATK_SCALE = (SPRITE_SCALE * 88) / 187; // 이 그림들은 원본 시트 크기 그대로라서, 기존 창병(높이 88)과 같은 키가 되게 줄여 그린다
  const SECTOR_DIR: readonly (readonly [number, boolean])[] = [[2, false], [3, false], [4, false], [3, true], [2, true], [1, true], [0, false], [1, false]]; // 동·남동·남·남서·서·북서·북·북동
  /** 조각 하나를 그린다. 발이 기존 그림의 발과 같은 높이·같은 가로 위치가 되게 앵커를 맞춘다. */
  const putFrame = (sprite: Sprite, col: number | null, name: string, flip: boolean, grow: number): boolean => {
    const f = atlasFrame(col, name);
    if (!f) return false;
    sprite.texture = f.tex;
    const sc = ATK_SCALE * grow;
    sprite.anchor.set(f.ax / f.w, (f.h - (SPRITE_SCALE * 88 * (1 - SPRITE_ANCHOR_Y)) / sc) / f.h);
    sprite.scale.set(flip ? -sc : sc, sc);
    return true;
  };
  /** 창병 모션: 공격(준비 → 찌르기, 맞은 뒤 0.3초 유지) > 걷기(움직인 거리에 맞춰 12컷) > 기본 자세. 그림을 바꿨으면 true. */
  const spearMotion = (v: { sprite: Sprite; x: number; y: number; face: 1 | -1 }, ang: number, prog: number, col: number | null, grow: number, dtMs: number): boolean => {
    const sv = v as unknown as { sAng?: number; sHold?: number; wx?: number; wy?: number; wph?: number };
    const moved = Math.hypot(v.x - (sv.wx ?? v.x), v.y - (sv.wy ?? v.y));
    sv.wx = v.x;
    sv.wy = v.y;
    let a = prog > 0 ? ang : null;
    let pose = prog < 0.85 ? 0 : 1;
    if (prog > 0) {
      sv.sAng = ang;
      sv.sHold = 0.3;
    } else if ((sv.sHold ?? 0) > 0) {
      sv.sHold = (sv.sHold ?? 0) - dtMs / 1000;
      a = sv.sAng ?? 0;
      pose = 1;
    }
    if (a !== null) {
      const sec = ((Math.round(a / (Math.PI / 4)) % 8) + 8) % 8;
      const [d, flip] = SECTOR_DIR[sec]!;
      return putFrame(v.sprite, col, `atk_${pose === 0 ? "windup" : "strike"}_${d}`, flip, grow);
    }
    if (moved > 0.25) {
      sv.wph = ((sv.wph ?? 0) + moved / WALK_STRIDE) % WALK_N;
      return putFrame(v.sprite, col, `walk_${Math.floor(sv.wph)}`, v.face < 0, grow);
    }
    sv.wph = 0;
    return false;
  };
  // 군주의 명령(진군령·포위령·집결령): 깃발병 그림(검방병형·창병형), 깃발 천 3프레임, 대열 발밑 고리 2프레임
  const orNull = (p: string) => Assets.load<Texture>(p).catch(() => null);
  const flagTex: Record<number, Texture | null> = { 3: await orNull("assets/units/enemy_flag_sword.png"), 1: await orNull("assets/units/enemy_flag_spear.png") };
  const clothTex = await Promise.all([0, 1, 2].map((i) => orNull(`assets/fx/cmd_flag_${i}.png`)));
  const ringTex = await Promise.all([0, 1].map((i) => orNull(`assets/fx/cmd_ring_${i}.png`)));
  /** 깃발병 그림의 기준점: ax·ay는 앵커(발이 일반 졸개와 같은 높이가 되게), bx·by는 가로대 가운데(깃발 천을 거는 자리). 모두 그림 픽셀 */
  const FLAG_GEO: Record<number, { w: number; h: number; bodyX: number; feetY: number; barX: number; barY: number }> = {
    3: { w: 103, h: 109, bodyX: 40.3, feetY: 107.8, barX: 80.1, barY: 15.7 },
    1: { w: 114, h: 110, bodyX: 56.9, feetY: 109.3, barX: 80.4, barY: 16.0 },
  };
  const CLOTH_BAR = { x: 38.7, y: 6.3 }; // 깃발 천 그림에서 가로대 가운데
  // 기병은 8방위(0=북,1=북동,2=동,…) 기본 자세·찌르기 자세 그림을 쓴다. 아군은 주인 색, 적은 어두운 붉은색으로 칠한다.
  const cavRaw = await Promise.all((["idle", "thrust"] as const).map((pose) => Promise.all([0, 1, 2, 3, 4, 5, 6, 7].map((d) => Assets.load<Texture>(`assets/units/cav_${pose}_${d}.png`)))));
  // 달리기 4프레임(방향 × 프레임). 기본 자세를 변형해서 만든 그림이다.
  const cavRunRaw = await Promise.all([0, 1, 2, 3, 4, 5, 6, 7].map((d) => Promise.all([0, 1, 2, 3].map((k) => Assets.load<Texture>(`assets/units/cav_run_${d}_${k}.png`)))));
  /** pose: 0 기본, 1 찌르기, 2 달리기(frame 0~3) */
  const cavTex = (key: string, pose: number, dir: number, color: number, frame = 0) =>
    recolored(`cav/${key}/${pose}/${dir}/${frame}`, pose === 2 ? cavRunRaw[dir]![frame]! : cavRaw[pose]![dir]!, CAV8_RULE, color);
  const ENEMY_CAV_COLOR = 0x45101a;
  const enemyCav = [0, 1].map((pose) => cavRaw[pose]!.map((_t, d) => cavTex("e", pose, d, ENEMY_CAV_COLOR)));
  const enemyCavRun = [0, 1, 2, 3, 4, 5, 6, 7].map((d) => [0, 1, 2, 3].map((k) => cavTex("e", 2, d, ENEMY_CAV_COLOR, k)));
  /** 8방위 그림은 크기가 달라 별도 배율·기준점을 쓴다 */
  const CAV_SCALE = 0.72 * SPRITE_SCALE * 2 * 0.5 * 1.4; // 말 탄 병사가 다른 병종과 비슷한 크기로 보이도록 1.4배
  const CAV_ANCHOR: [number, number] = [0.483, 0.72];
  // 주인공(무기별), 캠프, 바닥, 화살(기본·속도선 3단계·명중 순)
  // 여성 주인공 그림(없으면 기본 그림으로 대신한다)
  const heroTexF = await Promise.all(HERO_FILES.map((f) => Assets.load<Texture>(`assets/hero/hero_f_${f}.png`).catch(() => null)));
  const tentTex = await Promise.all([0, 1].map((i) => Assets.load<Texture>(`assets/camp/tent_${i}.png`).catch(() => null)));
  // 철퇴 충격파 자세: 힘 모으는 동안 철퇴를 머리 위로 쳐든 모습(raised), 찍는 순간(slam). 그림은 2배 해상도라 절반 크기로 그린다.
  // 값은 그림을 기존 주인공과 같은 몸 크기로 맞출 때 계산한 기준점(ax, ay). 없으면 기존 그림을 그대로 쓴다.
  const HERO_POSE_META = {"hero_f_mace_slam": {"ax": 0.4502, "ay": 0.58}, "hero_f_mace_raised": {"ax": 0.5514, "ay": 0.6329}, "hero_mace_slam": {"ax": 0.7171, "ay": 0.6236}, "hero_mace_raised": {"ax": 0.5482, "ay": 0.7037}} as const;
  const heroPoseTex = Object.fromEntries(
    await Promise.all(Object.keys(HERO_POSE_META).map(async (n) => [n, await Assets.load<Texture>(`assets/hero/${n}.png`).catch(() => null)] as const)),
  ) as Record<keyof typeof HERO_POSE_META, Texture | null>;
  const slamFace = new Map<number, number>(); // 충격파를 모으던 마지막 방향(1 오른쪽 / -1 왼쪽). 찍는 자세는 이 방향을 그대로 이어 간다
  const slamPoseUntil = new Map<number, number>(); // 충격파를 찍은 직후 찍는 자세를 보여 줄 때까지(ms)
  const [heroTex, campTex, groundTex, allyArrow, enemyArrow] = await Promise.all([
    Promise.all(HERO_FILES.map((f) => Assets.load<Texture>(`assets/hero/hero_${f}.png`))),
    Assets.load<Texture>("assets/camp/camp.png"),
    Assets.load<Texture>("assets/tiles/ground_b.png"),
    Promise.all([0, 1, 2, 3, 4].map((i) => Assets.load<Texture>(`assets/fx/arrow_ally_${i}.png`))),
    Promise.all([0, 1, 2, 3, 4].map((i) => Assets.load<Texture>(`assets/fx/arrow_enemy_${i}.png`))),
  ]);

  // 스페이스 스킬 아이콘(무기 순서: 활, 창, 검, 철퇴, 지팡이, 기마). 파일이 없으면 아이콘 없이 글자만 보인다.
  // 철퇴 투척: 날아가는 철퇴, 궤적 3컷, 적중 충격 4컷(없으면 도형·고리로 대신한다)
  const maceThrownTex = await Assets.load<Texture>("assets/fx/skill_mace_thrown.png").catch(() => null);
  const maceTrailTex = await Promise.all([0, 1, 2].map((i) => Assets.load<Texture>(`assets/fx/skill_mace_trail_${i}.png`).catch(() => null)));
  // 철퇴 충격파: 땅을 찍는 충격파 6컷, 갈라진 땅 자국, 급여 금화 아이콘. 없으면 도형으로 대신한다.
  const slamWaveTex = await Promise.all([0, 1, 2, 3, 4, 5].map((i) => Assets.load<Texture>(`assets/fx/skill_slam_wave_${i}.png`).catch(() => null)));
  const sparkTex = await Promise.all([0, 1, 2, 3, 4, 5].map((i) => Assets.load<Texture>(`assets/fx/fx_hit_spark_${i}.png`).catch(() => null)));
  const sparkCritTex = await Promise.all([0, 1, 2, 3, 4, 5].map((i) => Assets.load<Texture>(`assets/fx/fx_hit_spark_crit_${i}.png`).catch(() => null)));
  const slamCrackTex = await Assets.load<Texture>("assets/fx/skill_slam_crack.png").catch(() => null);
  const coinTex = await Assets.load<Texture>("assets/fx/icon_gold_coin.png").catch(() => null);
  const maceHitTex = await Promise.all([0, 1, 2, 3].map((i) => Assets.load<Texture>(`assets/fx/skill_mace_hit_${i}.png`).catch(() => null)));
  // 기마 가속 속도 이펙트(바람 궤적 6컷 반복). 없으면 이펙트 없이 달린다.
  const boostTex = await Promise.all([0, 1, 2, 3, 4, 5].map((i) => Assets.load<Texture>(`assets/fx/skill_boost_${i}.png`).catch(() => null)));
  // 기마 가속 시작 폭발(6컷, 달리기 시작하는 순간 한 번). 없으면 생략.
  const boostStartTex = await Promise.all([0, 1, 2, 3, 4, 5].map((i) => Assets.load<Texture>(`assets/fx/skill_boost_start_${i}.png`).catch(() => null)));
  // 활 후퇴 시작의 흙먼지(4컷). 없으면 생략.
  const backDustTex = await Promise.all([0, 1, 2, 3].map((i) => Assets.load<Texture>(`assets/fx/skill_back_dust_${i}.png`).catch(() => null)));
  // 활 후퇴 바람선(3컷). 없으면 생략.
  const backWindTex = await Promise.all([0, 1, 2].map((i) => Assets.load<Texture>(`assets/fx/skill_back_wind_${i}.png`).catch(() => null)));
  // 검 무적(수호 막): 켜질 때 4컷, 유지 6컷 반복, 끝날 때 4컷. 하나라도 없으면 도형 고리로 대신한다.
  const guardTex = await Promise.all(
    (["start", "loop", "end"] as const).map((k) => Promise.all(Array.from({ length: k === "loop" ? 6 : 4 }, (_, i) => Assets.load<Texture>(`assets/fx/skill_guard_${k}_${i}.png`).catch(() => null)))),
  );
  const guardReady = guardTex.every((set) => set.every((t) => t !== null));
  // 기마 가속이 풀리는 순간의 이펙트(6컷). 없으면 생략.
  const boostEndTex = await Promise.all([0, 1, 2, 3, 4, 5].map((i) => Assets.load<Texture>(`assets/fx/skill_boost_end_${i}.png`).catch(() => null)));
  // 방벽 조각이 솟는 5컷과 사라지는 4컷. 없으면 애니메이션 없이 바로 서고 바로 사라진다.
  const wallRiseTex = await Promise.all([0, 1, 2, 3, 4].map((i) => Assets.load<Texture>(`assets/fx/skill_wall_rise_${i}.png`).catch(() => null)));
  const wallFadeTex = await Promise.all([0, 1, 2, 3].map((i) => Assets.load<Texture>(`assets/fx/skill_wall_fade_${i}.png`).catch(() => null)));
  // 마법사 방벽 그림 3상태(온전함·금이 감·거의 부서짐). 하나라도 없으면 도형으로 그린다.
  const wallTex = await Promise.all([0, 1, 2].map((i) => Assets.load<Texture>(`assets/fx/skill_wall_${i}.png`).catch(() => null)));
  // 수정 조각 3종(상태별 하나씩): 방벽 선을 따라 쌓아 가로·세로·대각선 벽을 만든다. 번갈아 좌우를 뒤집어 반복감을 줄인다.
  const wallSeg3Tex = await Promise.all([0, 1, 2].map((i) => Assets.load<Texture>(`assets/fx/skill_wall_seg_${i}.png`).catch(() => null)));
  // 수정 군락 조각(상태 3단계 x 모양 3개): 방벽 선을 따라 일렬로 세운다. 위로 솟은 그림이라 회전하지 않는다.
  const wallSegTex = await Promise.all([0, 1, 2].map((s) => Promise.all(["a", "b", "c"].map((v) => Assets.load<Texture>(`assets/fx/skill_wall_${s}_${v}.png`).catch(() => null)))));
  const skillIconTex = await Promise.all(["bow", "spear", "sword", "mace", "staff", "mount"].map((n) => Assets.load<Texture>(`assets/ui/skill_icon_${n}.png`).catch(() => null)));

  // 운석 이펙트: 낙하(작은 것부터 큰 것 6컷), 폭발 5컷, 바닥에 남는 그을음 5컷
  const [meteorTex, boomTex, scorchTex] = await Promise.all([
    Promise.all([0, 1, 2, 3, 4, 5].map((i) => Assets.load<Texture>(`assets/fx/meteor_${i}.png`))),
    Promise.all([0, 1, 2, 3, 4].map((i) => Assets.load<Texture>(`assets/fx/boom_${i}.png`))),
    Promise.all([0, 1, 2, 3, 4].map((i) => Assets.load<Texture>(`assets/fx/scorch_${i}.png`))),
  ]);

  // 바닥은 타일을 반복해서 깔고, 월드 경계를 선으로 표시한다
  // 월드 가장자리에서 화면이 검게 비지 않도록 바닥을 경계 밖으로 넓게 깔고, 경계 밖은 어둡게 눌러 경계를 알아보게 한다
  const GROUND_MARGIN = 1800;
  const ground = new TilingSprite({ texture: groundTex, width: WORLD_SIZE + GROUND_MARGIN * 2, height: WORLD_SIZE + GROUND_MARGIN * 2 });
  ground.position.set(-half - GROUND_MARGIN, -half - GROUND_MARGIN);
  ground.tileScale.set(1);
  ground.tint = 0xe0e0e0; // 새 바닥은 원래 밝아서 거의 그대로 두되 살짝만 눌러 전투가 잘 보이게 한다
  const border = new Graphics().rect(-half, -half, WORLD_SIZE, WORLD_SIZE).stroke({ width: 4, color: 0x5a3b3b });
  const terrainFlat = new Container(); // 고지대·장식: 모든 유닛 아래
  const terrainLow = new Container(); // 바위·나무·폐허: 유닛 뒤에 있을 때
  terrainLow.sortableChildren = true;
  const outside = new Graphics()
    .rect(-half - GROUND_MARGIN, -half - GROUND_MARGIN, WORLD_SIZE + GROUND_MARGIN * 2, WORLD_SIZE + GROUND_MARGIN * 2)
    .fill({ color: 0x000000, alpha: 0.5 })
    .rect(-half, -half, WORLD_SIZE, WORLD_SIZE)
    .cut();
  world.addChild(ground, outside, border, terrainFlat, terrainLow);

  /** 유닛에 가려질 때의 투명 전환: 투명해질 때는 거의 바로(0.05초), 돌아올 때만 서서히(0.2초) */
  const seeThru = (cur: number, behind: boolean): number => {
    const target = behind ? 0.5 : 1;
    return cur + (target - cur) * (behind ? 0.7 : 0.12);
  };
  const campLayer = new Container();
  const enemyLayer = new Container();
  const cmdSprites = new Map<number, { ring: Sprite; cloth: Sprite | null }>(); // 군주의 명령: 명령받은 졸개의 발밑 고리와 깃발병의 깃발 천
  const fxLayer = new Graphics(); // 공격 예고 부채꼴
  const bulletLayer = new Container();
  const mercLayer = new Container();
  const playerLayer = new Container();
  const groundFx = new Container(); // 바닥에 남는 그을음(유닛 아래)
  const skyLayer = new Container(); // 떨어지는 운석과 폭발(유닛 위)
  enemyLayer.sortableChildren = true; // 아래쪽에 있는 유닛이 위에 그려지게(깊이 정렬)
  mercLayer.sortableChildren = true;
  const chargeMark = new Graphics();
  const chargeLabel = new Text({ text: "돌격", style: { fill: 0xffc27a, fontSize: 13 } });
  chargeLabel.anchor.set(0.5, 1);
  chargeMark.visible = chargeLabel.visible = false;
  const ammoLabel = new Text({ text: "", style: { fill: 0xe6e9f0, fontSize: 13, fontWeight: "bold", stroke: { color: 0x000000, width: 3 } } });
  ammoLabel.anchor.set(0.5, 0);
  ammoLabel.visible = false;
  const recoverLabel = new Text({ text: "", style: { fill: 0xffc27a, fontSize: 15, fontWeight: "bold", stroke: { color: 0x000000, width: 4 } } });
  recoverLabel.anchor.set(0.5, 1);
  recoverLabel.visible = false;
  const dbgG = new Graphics(); // 개발용 AI 표시(F9)
  let dbgOn = false;
  const dmgLayer = new Container(); // 피해 숫자는 모든 그림 위에
  const terrainHigh = new Container(); // 유닛이 뒤에 서 있는 바위·나무: 유닛을 가린다
  terrainHigh.sortableChildren = true;
  world.addChild(campLayer, groundFx, enemyLayer, fxLayer, bulletLayer, mercLayer, playerLayer, terrainHigh, skyLayer, chargeMark, chargeLabel, recoverLabel, ammoLabel, dbgG, dmgLayer);
  // 장군 스킬 표현(예고·장판·상태 표시·효과 컷). 서 있는 물건은 적과 함께 깊이 정렬된다.
  const bossFx = await createBossFx({
    groundFx,
    standLayer: enemyLayer,
    fxLayer,
    skyLayer,
    highLayer: terrainHigh,
    spawnFloat: (text, x, y, style, life, pop) => spawnFloat(text, x, y, style as TextStyleOptions, life, pop),
    sound: (name, x, y, vol) => audio.play(name as never, { x, y, vol }),
    gateHit: (owner) => {
      castle?.hit();
      if (owner === myId) shake(2.6, 0.09);
    },
    meleeKick: (x, y, ang, kind, reach, team) => {
      const views = team === 1 || team === 2 ? enemies.views : mercs.views;
      const hit = nearestSprite(views, x, y, 30) ?? (team === 0 ? nearestSprite(players.views, x, y, 30) : null);
      const smash = kind === BFX_MSMASH;
      if (hit) lunges.set(hit.sprite, { ang, amp: smash ? 13 : 10, age: 0, dur: smash ? 0.26 : 0.18 });
      const me = players.views.get(myId);
      if (smash && me && team === 0 && Math.hypot(me.x - x, me.y - y) < 260) shake(1.8 + Math.min(1, reach / 80), 0.1); // 내 근처에서 내려찍으면 화면이 울린다
    },
    maceBoom: (x, y, r) => {
      if (!maceHitTex.every((t) => t !== null)) return false;
      const sp = new Sprite(maceHitTex[0]!);
      sp.anchor.set(0.5);
      sp.position.set(x, y);
      groundFx.addChild(sp);
      maceHits.push({ sp, age: 0, r });
      return true;
    },
  });
  const BOSS_ART_STAGES = bossFx.art.length;

  // --- 지형: 서버가 판마다 보내 준다 ---
  const terrainTex = new Map<number, Texture>();
  const terrainFile = (id: number) => `assets/terrain/t${String(id).padStart(2, "0")}.png`;
  // 지형 그림은 판이 시작될 때 서버가 보낸 지형에 쓰이는 것만 받는다(setTerrain). 전부 미리 받으면 시작이 느려진다.
  interface TView {
    sp: Sprite;
    obj: number;
    solid: boolean;
    x: number;
    footY: number;
    halfW: number;
    top: number;
    minX: number; // 그림이 실제로 차지하는 범위(고지대는 기준점이 윗면이라 그림이 아래로 길게 뻗는다)
    maxX: number;
    maxY: number;
    high: boolean;
    plat?: boolean; // 고지대(윗면이 있는 산): 평소엔 유닛 아래에 깔리고, 저지대 유닛이 뒤에 서 있을 때만 위로 올라온다
  }
  /** 로딩 화면: 처음 그림을 불러오는 동안과 판이 시작될 때 지형이 준비될 때까지 */
  const loadingEl = document.getElementById("loading")!;
  const loadingMsgEl = document.getElementById("loadingMsg")!;
  const setLoading = (text: string | null) => {
    if (text !== null) loadingMsgEl.textContent = text;
    loadingEl.classList.toggle("open", text !== null);
  };
  let castle: Castle | null = null; // 공성전의 성(스테이지 10)
  let hallLoaded = false;
  let hallFlash = 0; // 성 안으로 돌입하는 순간 화면이 번쩍였다가 걷힌다(1→0)
  const hallFlashG = new Graphics();
  hallFlashG.eventMode = "none";
  let hall: Hall | null = null; // 성내 전장(성문이 부서진 뒤 전투가 옮겨 가는 넓은 홀)
  let siegeSeen = 0; // 0 아직, 1 드러나는 중, 2 완성, 3 성문 붕괴(알림을 한 번씩만 띄우려고)
  let terrain: TerrainMap | null = null;
  let tviews: TView[] = [];
  let terrainSeq = 0;
  const setTerrain = async (items: TerrainWire[]) => {
    const seq = ++terrainSeq;
    const ids = [...new Set(items.map((i) => i[0]))].filter((id) => !terrainTex.has(id));
    await Promise.all(ids.map(async (id) => terrainTex.set(id, await Assets.load<Texture>(terrainFile(id)))));
    if (seq !== terrainSeq) return; // 더 새 지형이 왔다
    for (const v of tviews) v.sp.destroy();
    tviews = [];
    terrain = items.length > 0 ? new TerrainMap(items, TOURNAMENT_ARENA_RADIUS + 60) : null;
    items.forEach((it, n) => {
      const s = SPRITE_BY_ID.get(it[0]);
      const tex = terrainTex.get(it[0]);
      if (!s || !tex) return;
      const [ax, ay] = anchorOf(s);
      const sp = new Sprite(tex);
      sp.anchor.set(ax / s.w, ay / s.h);
      sp.position.set(it[1], it[2]);
      sp.scale.set(it[4] ? -it[3] : it[3], it[3]);
      const solid = s.kind !== TK_PLATEAU && s.kind !== TK_DECOR;
      sp.zIndex = it[2];
      (solid ? terrainLow : terrainFlat).addChild(sp);
      tviews.push({ sp, obj: n, solid, plat: s.kind === TK_PLATEAU, x: it[1], footY: it[2], halfW: (s.w / 2) * it[3], top: it[2] - ay * it[3], minX: Math.min(it[1] - ax * it[3] * (it[4] ? -1 : 1), it[1] + (s.w - ax) * it[3] * (it[4] ? -1 : 1)), maxX: Math.max(it[1] - ax * it[3] * (it[4] ? -1 : 1), it[1] + (s.w - ax) * it[3] * (it[4] ? -1 : 1)), maxY: it[2] + (s.h - ay) * it[3], high: false });
    });
  };

  /** 스프라이트는 오른쪽을 보고 그려져 있어, 왼쪽으로 움직이거나 공격할 때는 좌우 반전한다 */
  interface Facing {
    lastX: number;
    lastY: number;
    dir: number; // 8방위 그림용 방향(0=북, 시계 방향)
    spd: number; // 부드럽게 만든 이동 속도(px/초) - 기병 달리기 모션용
    phase: number; // 달리기 박자(라디안)
    runT: number; // 달리기 프레임 시계
    face: 1 | -1;
  }
  const faceFrom = (v: Facing, x: number, attackAng: number | null) => {
    if (attackAng !== null) v.face = Math.cos(attackAng) >= 0 ? 1 : -1;
    else if (Math.abs(x - v.lastX) > 0.15) v.face = x > v.lastX ? 1 : -1;
    v.lastX = x;
  };
  /** 기병 달리기 모션: 속도에 비례해 말이 위아래로 출렁이고 몸이 앞뒤로 기운다. 찌르는 동안과 멈춰 있을 때는 가만히. */
  const cavGait = (v: Facing & { x: number; y: number; sprite: Sprite }, dtMs: number, thrusting: boolean, scale: number): number => {
    const dt = Math.max(dtMs, 1) / 1000;
    const inst = Math.hypot(v.x - v.lastX, v.y - v.lastY) / dt;
    v.spd += (Math.min(inst, 400) - v.spd) * Math.min(1, dt * 8);
    const run = thrusting ? 0 : Math.min(1, Math.max(0, (v.spd - 25) / 130));
    v.phase += dt * (8 + v.spd * 0.022);
    const s = Math.sin(v.phase);
    v.sprite.pivot.y = (Math.abs(s) * 2 * run) / scale; // 화면에서 최대 약 2px 튀어 오른다(다리 모양은 달리기 프레임이 맡는다)
    v.sprite.rotation = s * 0.03 * run;
    v.runT += dt * (5 + v.spd * 0.022);
    return run > 0.25 ? Math.floor(v.runT) % 4 : -1; // 달리는 중이면 달리기 프레임 번호, 아니면 -1
  };
  /** 8방위 방향: 공격 중이면 공격 방향, 아니면 움직인 방향. 경계 근처에서 깜빡이지 않게 충분히 넘어갔을 때만 바꾼다. */
  const cavDir = (v: Facing, x: number, y: number, attackAng: number | null) => {
    let ang: number | null = null;
    if (attackAng !== null) ang = attackAng;
    else if (Math.hypot(x - v.lastX, y - v.lastY) > 0.3) ang = Math.atan2(y - v.lastY, x - v.lastX);
    if (ang !== null) {
      const f = ((Math.atan2(Math.sin(ang), Math.cos(ang)) / (Math.PI / 4) + 2 + 8) % 8); // 0=북이 되도록 동(0°)을 2로 옮긴다
      let diff = Math.abs(f - v.dir);
      diff = Math.min(diff, 8 - diff);
      if (diff > 0.65 || attackAng !== null) v.dir = Math.round(f) % 8;
    }
  };

  const enemies = new Pool<Tracked & Facing & { sprite: Sprite; art: (typeof bossFx.art)[number] | null }, EnemyWire>(
    (w) => {
      // 1~8스테이지 보스는 전용 그림을 쓴다(그림이 없으면 병종 그림 그대로)
      const art = w[11] === 1 && (latest?.g?.stage ?? 99) <= BOSS_ART_STAGES ? bossFx.art[(latest?.g?.stage ?? 1) - 1] ?? null : null;
      const sprite = new Sprite(art?.idle ?? (w[4] === 0 ? enemyCav[0]![2]! : enemyTex[w[4]]!));
      if (art?.idle) sprite.anchor.set(0.5, 0.88);
      else if (w[4] === 0) sprite.anchor.set(...CAV_ANCHOR);
      else sprite.anchor.set(0.5, SPRITE_ANCHOR_Y);
      enemyLayer.addChild(sprite);
      return { node: sprite, sprite, art: art?.idle ? art : null, x: 0, y: 0, lastX: w[1], lastY: w[2], dir: 2, spd: 0, phase: 0, runT: 0, face: 1 };
    },
    (w) => [w[0], w[1], w[2]],
    true,
    (v) => {
      // 사라졌다 = 쓰러졌다. 갑옷 소리는 늘 깔고, 비명은 가끔만 섞는다(많이 죽을 때 시끄럽지 않게).
      audio.play("armor_fall", { x: v.x, y: v.y });
      if (Math.random() < 0.4) audio.play("enemy_die", { x: v.x, y: v.y });
    },
  );
  /** 화살은 날아가는 방향으로 돌려 그린다. 서버가 방향을 보내지 않으므로 이전 위치와의 차이로 구한다. */
  interface BulletView extends Tracked {
    hostile: boolean;
    angle: number;
    ready: boolean;
    x0: number; // 이전 프레임 위치(방향 계산용)
    y0: number;
    mace?: boolean; // 던진 철퇴(빙글빙글 돈다)
    trail?: Sprite; // 철퇴 뒤에 깔리는 궤적(그림이 있을 때)
    maceSpr?: Sprite; // 도는 철퇴 그림
    spin?: number;
    bossKind?: number; // 장군 투사체 그림 종류(BUL_*)
    sx?: number; // 서버 위치가 마지막으로 바뀐 때의 값과 시각(20Hz 스냅샷 사이를 매끄럽게 이어 그리려고)
    sy?: number;
    st?: number;
    vx?: number; // 마지막 두 스냅샷으로 구한 초당 속도
    vy?: number;
  }
  // 같은 순간에 나간 화살이 많으면 하나씩 소리 내는 대신 '화살 연사' 소리 하나로 낸다
  const shotBuf: { x: number; y: number; hostile: boolean }[] = [];
  let shotWindowStart = 0;
  const hitFx: { node: Container; age: number; grow?: number; life?: number }[] = [];
  // 운석 폭발(폭발 컷 → 바닥 그을음 컷)과 떨어지는 운석 스프라이트
  const blasts: { x: number; y: number; r: number; age: number; boom: Sprite | null; scorch: Sprite | null; friendly: boolean; hero: boolean; boss: boolean }[] = [];
  // --- 타격감: 맞은 대상의 하얀 번쩍임, 근접 타격 히트스톱, 화면 흔들림(서버 판정은 건드리지 않는다) ---
  // 브라우저 저장소에 feel=off 를 넣으면 히트스톱과 흔들림을 끈다(번쩍임만 남는다).
  const feelOn = (() => {
    try {
      return localStorage.getItem("feel") !== "off";
    } catch {
      return true;
    }
  })();
  const flashes = new Map<Sprite, { o: Sprite; t: number; dur: number }>();
  const flashSprite = (sp: Sprite, dur: number): void => {
    let f = flashes.get(sp);
    if (!f) {
      const o = new Sprite();
      o.visible = false;
      sp.addChild(o);
      f = { o, t: 0, dur };
      flashes.set(sp, f);
    }
    f.t = dur;
    f.dur = dur;
  };
  const stepFlashes = (dt: number): void => {
    for (const [sp, f] of flashes) {
      if (sp.destroyed) {
        flashes.delete(sp);
        continue;
      }
      if (f.t <= 0) {
        f.o.visible = false;
        continue;
      }
      f.t -= dt;
      f.o.visible = f.t > 0;
      if (!f.o.visible) continue;
      f.o.anchor.copyFrom(sp.anchor);
      f.o.texture = silhouette(sp.texture);
      f.o.alpha = 0.85 * Math.min(1, 0.25 + f.t / f.dur);
    }
  };
  const nearestSprite = (views: Map<number, { x: number; y: number; sprite: Sprite }>, x: number, y: number, r: number): { x: number; y: number; sprite: Sprite } | null => {
    let best: { x: number; y: number; sprite: Sprite } | null = null;
    let bd = r;
    for (const v of views.values()) {
      const d = Math.hypot(v.x - x, v.y - y);
      if (d < bd) {
        bd = d;
        best = v;
      }
    }
    return best;
  };
  let hitStopT = 0;
  let lastHitStop = -1;
  let shakeT = 0;
  let shakeDur = 0.12;
  let shakeAmp = 0;
  const shake = (amp: number, dur = 0.12): void => {
    if (!feelOn) return;
    if (amp >= shakeAmp * Math.max(0, shakeT / shakeDur)) {
      shakeAmp = amp;
      shakeDur = dur;
      shakeT = dur;
    }
  };
  /** 내 주인공의 근접 타격이 들어간 순간: 피해가 클수록·치명타일수록 잠깐 더 멈추고 더 흔들린다(활·지팡이는 제외) */
  const heroHitFeel = (x: number, y: number, val: number, crit: boolean): void => {
    if (!feelOn || !latest) return;
    const me = latest.players.find((q) => q.id === myId);
    if (!me || me.down || me.swing <= 0) return;
    const w = WEAPONS[me.weapon]!;
    if (w.ranged || w.type === MAGE_TYPE) return;
    if (Math.hypot(x - me.x, y - me.y) > (me.hs?.[2] || w.reach) + 70) return; // 용병이 멀리서 친 것은 제외
    const now = performance.now() / 1000;
    if (now - lastHitStop > 0.12) {
      lastHitStop = now;
      hitStopT = Math.max(hitStopT, Math.min(0.075, 0.025 + val / 600 + (crit ? 0.02 : 0)));
    }
    shake(Math.min(6, 1.8 + val / 25 + (crit ? 1.5 : 0)));
  };
  const falling = new Map<number, Sprite>();
  const BOOM_SEC = 0.6;
  const SCORCH_SEC = 2.8;
  const METEOR_DIR = { x: 0.5, y: -0.87 }; // 꼬리 쪽(오른쪽 위)에서 날아온다
  const HIT_FX_SEC = 0.22;
  const ARROW_SCALE = 0.5;
  const bullets = new Pool<BulletView, BulletWire>(
    (w) => {
      const hostile = w[3] === 1;
      if (w[4] === 1 && maceThrownTex) {
        // 던진 철퇴: 그림 + 뒤에 깔리는 바람 궤적
        const holder = new Container();
        let trail: Sprite | undefined;
        if (maceTrailTex.every((t) => t !== null)) {
          trail = new Sprite(maceTrailTex[0]!);
          trail.anchor.set(0.5);
          trail.width = trail.height = 120;
          trail.alpha = 0.85;
          holder.addChild(trail); // 철퇴 뒤에 깔린다(홀더는 돌지 않고 철퇴 그림만 돈다)
        }
        const mace = new Sprite(maceThrownTex);
        mace.anchor.set(0.5);
        mace.width = mace.height = 64;
        holder.addChild(mace);
        bulletLayer.addChild(holder);
        return { node: holder, x: 0, y: 0, hostile: false, angle: 0, ready: true, x0: w[1], y0: w[2], mace: true, trail, maceSpr: mace, spin: 0 };
      }
      if (w[4] === 1) {
        // 던진 철퇴(스페이스 스킬): 에셋이 들어오기 전까지는 도형으로 그린다
        const m = new Graphics().rect(-3, -4, 6, 30).fill({ color: 0x6b4a2b }).circle(0, -8, 12).fill({ color: 0x9096a3 }).stroke({ width: 2, color: 0x2a2d36 });
        for (let i = 0; i < 6; i++) m.moveTo(Math.cos((i * Math.PI) / 3) * 12, -8 + Math.sin((i * Math.PI) / 3) * 12).lineTo(Math.cos((i * Math.PI) / 3) * 18, -8 + Math.sin((i * Math.PI) / 3) * 18).stroke({ width: 3, color: 0xcfd3dc });
        bulletLayer.addChild(m);
        return { node: m, x: 0, y: 0, hostile: false, angle: 0, ready: true, x0: w[1], y0: w[2], mace: true };
      }
      if (w[4] >= 2) {
        // 장군 투사체(얼음 화살·저격 볼트·던진 창·철퇴·올가미·파편)
        const look = bossFx.bulletLook(w[4]);
        if (look?.tex) {
          const bs = new Sprite(look.tex);
          bs.anchor.set(look.anchorX, 0.5);
          bs.scale.set(look.scale);
          if (look.tint !== undefined) bs.tint = look.tint;
          bulletLayer.addChild(bs);
          return { node: bs, x: 0, y: 0, hostile, angle: 0, ready: true, x0: w[1], y0: w[2], bossKind: w[4] };
        }
      }
      const sprite = new Sprite((hostile ? enemyArrow : allyArrow)[2]!); // 속도선이 중간 정도인 컷
      sprite.anchor.set(0.82, 0.5); // 화살촉이 위치에 오도록
      sprite.scale.set(ARROW_SCALE);
      sprite.visible = false; // 첫 프레임에는 방향을 모른다
      bulletLayer.addChild(sprite);
      // 첫 발은 바로 소리 내(반응이 늦지 않게), 같은 순간에 이어서 나간 화살만 모아서 처리한다
      if (shotWindowStart === 0) {
        shotWindowStart = performance.now();
        audio.play("bow_shot", { x: w[1], y: w[2], vol: hostile ? 0.6 : 1 });
      } else {
        shotBuf.push({ x: w[1], y: w[2], hostile });
      }
      return { node: sprite, x: 0, y: 0, hostile, angle: 0, ready: false, x0: w[1], y0: w[2] };
    },
    (w) => [w[0], w[1], w[2]],
    false, // 빠르게 움직이는 투사체는 서버 위치를 그대로 그린다
  );

  const drawBar = (g: Graphics, hp: number, max: number, width: number, y: number) => {
    g.clear()
      .rect(-width / 2, y, width, 4)
      .fill(0x2a2d36)
      .rect(-width / 2, y, (width * Math.max(0, hp)) / max, 4)
      .fill(hp / max > 0.3 ? 0x6fd16f : 0xe05d5d);
  };

  /** 토너먼트 팀: 내가 선수면 나는 파랑·상대는 빨강, 관전이면 먼저 호명된 선수가 빨강·다른 선수가 파랑. 선수가 아니면 null. */
  function teamSide(owner: number): "red" | "blue" | null {
    const gi = latest?.g;
    const tour = gi?.phase === "tournament" ? gi.tour : null;
    if (!tour || !tour.a || !tour.b || (owner !== tour.a && owner !== tour.b)) return null;
    if (myId === tour.a || myId === tour.b) return owner === myId ? "blue" : "red";
    return owner === tour.a ? "red" : "blue";
  }
  function ownerColor(owner: number): number {
    const t = teamSide(owner);
    return t === "red" ? TEAM_RED : t === "blue" ? TEAM_BLUE : PLAYER_COLORS[(owner - 1) % PLAYER_COLORS.length]!;
  }

  interface MercView extends Tracked, Facing {
    bar: Graphics;
    sprite: Sprite;
    lastKey: string;
    label: Text;
    wasDown: boolean;
    ring: Graphics;
    ringColor: number;
    ringTeam: boolean;
    ringShape: [number, number, number, number]; // 중심 x, 중심 y, 가로 반지름, 세로 반지름
  }
  const INTENT_COLOR: Record<number, number> = { 1: 0xb8c0d0, 2: 0x9fd2ff, 3: 0xff9a7a, 4: 0xff6a5a, 5: 0xff5a5a, 6: 0x8fe0a0, 7: 0xffc27a, 8: 0xd9b3ff, 9: 0xffa043, 10: 0x7fe0e0, 11: 0xe6d27a, 12: 0xffe14a, 13: 0xff9ac0, 14: 0x9fe0c0 };
  const murmur = createMurmur();
  let murmurOn = true;
  const mercs = new Pool<MercView, MercWire>(
    (w) => {
      const node = new Container();
      const st = MERC_STATS[w[4]]!;
      const t = allyTex[w[4]]!;
      // 어느 플레이어의 용병인지 발밑 고리 색으로 구분한다
      const footY = t.height * SPRITE_SCALE * (1 - SPRITE_ANCHOR_Y) * 0.85;
      const ring = new Graphics();
      const sprite = new Sprite(t);
      if (w[4] === 0) sprite.anchor.set(...CAV_ANCHOR);
      else sprite.anchor.set(0.5, SPRITE_ANCHOR_Y);
      const bar = new Graphics();
      const label = new Text({ text: mercName(w[16]), style: { fill: 0xffffff, fontSize: 15, fontWeight: "bold", stroke: { color: 0x000000, width: 4 } } });
      label.anchor.set(0.5, 1);
      label.y = -t.height * SPRITE_SCALE * SPRITE_ANCHOR_Y - 28;
      label.visible = false;
      node.addChild(ring, sprite, bar, label);
      mercLayer.addChild(node);
      return { node, bar, sprite, label, ring, ringColor: -1, ringTeam: false, ringShape: [0, footY, st.radius * 1.25, st.radius * 0.6], x: 0, y: 0, lastKey: "", lastX: w[1], lastY: w[2], dir: 2, spd: 0, phase: 0, runT: 0, face: 1, wasDown: w[8] > 0 };
    },
    (w) => [w[0], w[1], w[2]],
    true,
  );

  interface PlayerView extends Tracked {
    bar: Graphics;
    aimMark: Graphics;
    sprite: Sprite;
    lastSwing: number;
    wasDown: boolean;
    ring: Graphics;
    ringColor: number;
    ringTeam: boolean;
    ringShape: [number, number, number, number];
    label: Text;
  }
  /** 발밑 고리를 주인 색(토너먼트에서는 팀 색)으로 그린다. 색이 바뀌었을 때만 다시 그린다. */
  const paintRing = (v: { ring: Graphics; ringColor: number; ringTeam: boolean; ringShape: [number, number, number, number] }, color: number, team: boolean) => {
    if (v.ringColor === color && v.ringTeam === team) return;
    v.ringColor = color;
    v.ringTeam = team;
    const [cx, cy, rx, ry] = v.ringShape;
    v.ring
      .clear()
      .ellipse(cx, cy, rx * (team ? 1.25 : 1), ry * (team ? 1.25 : 1))
      .fill({ color, alpha: team ? 0.5 : 0.28 })
      .stroke({ width: team ? 4.5 : 3, color });
  };
  const HERO_TOP = -Math.max(...heroTex.map((t) => t.height)) * HERO_SCALE * SPRITE_ANCHOR_Y; // 가장 큰 포즈의 머리 위쪽
  const players = new Pool<PlayerView, PlayerState>(
    (p) => {
      const node = new Container();
      // 어느 플레이어인지 발밑 고리 색으로 구분한다(용병과 같은 방식)
      const footY = Math.max(...heroTex.map((t) => t.height)) * HERO_SCALE * (1 - SPRITE_ANCHOR_Y) * 0.85;
      const ring = new Graphics();
      const sprite = new Sprite(heroTex[0]!);
      sprite.anchor.set(0.5, SPRITE_ANCHOR_Y);
      const aimMark = new Graphics(); // 조준 방향 표시(몸 바깥에)
      const bar = new Graphics();
      const label = new Text({ text: p.name, style: { fill: 0xffffff, fontSize: 13, stroke: { color: 0x000000, width: 3 } } });
      label.anchor.set(0.5, 1);
      label.y = HERO_TOP - 12;
      node.addChild(ring, sprite, aimMark, bar, label);
      playerLayer.addChild(node);
      return { node, aimMark, bar, sprite, label, ring, ringColor: -1, ringTeam: false, ringShape: [0, footY, PLAYER_RADIUS * 1.5, PLAYER_RADIUS * 0.7], x: 0, y: 0, lastSwing: 0, wasDown: false };
    },
    (p) => [p.id, p.x, p.y],
    true,
  );

  interface CampView extends Tracked {
    label: Text;
  }
  const camps = new Pool<CampView, CampWire>(
    () => {
      const node = new Container();
      const ring = new Graphics().circle(0, 0, CAMP_USE_RADIUS).fill({ color: 0xe0c05d, alpha: 0.06 }).stroke({ width: 2, color: 0xe0c05d, alpha: 0.5 });
      const tent = new Sprite(campTex);
      tent.anchor.set(0.5, 0.6); // 모닥불 쪽이 원 가운데에 오도록
      tent.scale.set(0.5);
      const label = new Text({ text: "", style: { fill: 0xf2dfa0, fontSize: 13, stroke: { color: 0x000000, width: 3 } } });
      label.anchor.set(0.5, 0);
      label.y = campTex.height * 0.5 * 0.4 + 4;
      node.addChild(ring, tent, label);
      campLayer.addChild(node);
      return { node, label, x: 0, y: 0 };
    },
    (w) => [w[0], w[1], w[2]],
    false,
  );

  // 휴식 텐트: 가까이에서 스페이스로 들어가 쉰다. 누가 쉬고 있으면 Zzz가 떠오른다.
  interface TentView extends Tracked {
    label: Text;
    sprite: Sprite;
    zT: number;
  }
  const tents = new Pool<TentView, TentWire>(
    (w) => {
      const node = new Container();
      const ring = new Graphics().circle(0, 0, TENT.useRadius).fill({ color: 0x7fb4ff, alpha: 0.05 }).stroke({ width: 2, color: 0x7fb4ff, alpha: 0.4 });
      const sprite = new Sprite(tentTex[w[4] % 2] ?? tentTex[0] ?? undefined);
      sprite.anchor.set(0.5, 0.62);
      sprite.scale.set(0.8);
      const label = new Text({ text: "", style: { fill: 0xbfd9ff, fontSize: 13, stroke: { color: 0x000000, width: 3 } } });
      label.anchor.set(0.5, 0);
      label.y = 74;
      node.addChild(ring, sprite, label);
      campLayer.addChild(node);
      return { node, label, sprite, zT: 0, x: 0, y: 0 };
    },
    (w) => [w[0], w[1], w[2]],
    false,
  );

  // --- HUD (화면 고정) -----------------------------------------------------
  // 실명: 월드 위, HUD 아래에 어두운 막을 깔고 주인공 둘레만 뚫어 시야를 좁힌다
  const blindG = new Graphics();
  blindG.visible = false;
  app.stage.addChild(blindG);
  let blindAmt = 0;
  let wasBlind = false;
  const hud = new Container();
  app.stage.addChild(hud);
  // 왼쪽 위 상태 상자: 레벨·경험치·체력 막대와 금화·통솔력 등을 한 상자에 모아 큼직하게 보여 준다
  const HUD_W = 320;
  const hudPanel = new Container();
  hudPanel.position.set(10, 30);
  const hudBg = new Graphics();
  const hudBars = new Graphics();
  const hudTxt = (size: number, fill = 0xe6e9f0, bold = false) => new Text({ text: "", style: { fill, fontSize: size, fontWeight: bold ? "bold" : "normal" } });
  const hudLv = hudTxt(24, 0xffe08a, true);
  hudLv.position.set(14, 8);
  const hudTime = hudTxt(20, 0xcfd3dc, true);
  hudTime.anchor.set(1, 0);
  hudTime.position.set(HUD_W - 14, 12);
  const hudHp = hudTxt(15, 0xffffff, true);
  hudHp.anchor.set(0.5);
  hudHp.position.set(HUD_W / 2, 62);
  const hudGold = hudTxt(19, 0xffd45d, true);
  hudGold.position.set(14, 86);
  const hudPay = hudTxt(17, 0xff7a6a, true); // 금화 옆: 다음에 빠져나갈 급여 (-금액)
  hudPay.position.set(110, 88);
  const hudKills = hudTxt(19, 0xe6e9f0, true);
  hudKills.anchor.set(1, 0);
  hudKills.position.set(HUD_W - 14, 86);
  const hudLead = hudTxt(19, 0x9fd0ff, true);
  hudLead.position.set(14, 114);
  const hudMercs = hudTxt(19, 0xe6e9f0, true);
  hudMercs.anchor.set(1, 0);
  hudMercs.position.set(HUD_W - 14, 114);
  const hudExtra = hudTxt(16, 0xffb4a8, true);
  hudExtra.position.set(14, 144);
  hudPanel.addChild(hudBg, hudBars, hudLv, hudTime, hudHp, hudGold, hudPay, hudKills, hudLead, hudMercs, hudExtra);
  let hudH = 0;
  const drawHudBg = (h: number) => {
    if (h === hudH) return;
    hudH = h;
    hudBg
      .clear()
      .roundRect(0, 0, HUD_W, h, 12)
      .fill({ color: 0x0b0d12, alpha: 0.78 })
      .stroke({ width: 2, color: 0x59627a })
      .roundRect(3, 3, HUD_W - 6, h - 6, 10)
      .stroke({ width: 1, color: 0xe0c05d, alpha: 0.35 });
  };
  drawHudBg(142);
  const deadText = new Text({ text: "", style: { fill: 0xffffff, fontSize: 28, stroke: { color: 0x000000, width: 4 } } });
  deadText.anchor.set(0.5);
  // 캠프 고용 창: 한 줄에 용병 하나(그림·이름·가격·통솔력)를 크게 보여 준다
  const CAMP_W = 520;
  const CAMP_ROW_H = 64;
  const campPanel = new Container();
  const campPanelBg = new Graphics();
  const campTitle = new Text({ text: "캠프 - 용병 고용", style: { fill: 0xffe08a, fontSize: 22, fontWeight: "bold" } });
  campTitle.position.set(20, 14);
  const campHint = new Text({ text: "", style: { fill: 0xb8bdc9, fontSize: 15 } });
  campHint.anchor.set(1, 0);
  campHint.position.set(CAMP_W - 20, 20);
  campPanel.addChild(campPanelBg, campTitle, campHint);
  const campRows = [0, 1, 2].map((i) => {
    const node = new Container();
    node.position.set(14, 52 + i * (CAMP_ROW_H + 8));
    const bg = new Graphics();
    const icon = new Sprite();
    icon.anchor.set(0.5);
    icon.position.set(34, CAMP_ROW_H / 2);
    const key = new Text({ text: String(i + 1), style: { fill: 0xffffff, fontSize: 18, fontWeight: "bold" } });
    key.anchor.set(0.5);
    key.position.set(26, 14);
    key.style.fontSize = 14;
    const name = new Text({ text: "", style: { fill: 0xffffff, fontSize: 22, fontWeight: "bold" } });
    name.position.set(68, 8);
    const sub = new Text({ text: "", style: { fill: 0xb8bdc9, fontSize: 14 } });
    sub.position.set(68, 39);
    const price = new Text({ text: "", style: { fill: 0xffd45d, fontSize: 24, fontWeight: "bold" } });
    price.anchor.set(1, 0);
    price.position.set(CAMP_W - 28 - 20, 6);
    const lead = new Text({ text: "", style: { fill: 0x9fd0ff, fontSize: 16 } });
    lead.anchor.set(1, 0);
    lead.position.set(CAMP_W - 28 - 20, 38);
    const keyBg = new Graphics().roundRect(17, 5, 18, 18, 4).fill({ color: 0x000000, alpha: 0.6 }).stroke({ width: 1.5, color: 0xcfd3dc }); // 번호는 네모 안에
    node.addChild(bg, icon, keyBg, key, name, sub, price, lead);
    campPanel.addChild(node);
    return { bg, icon, key, name, sub, price, lead };
  });
  const campDismiss = new Text({ text: "", style: { fill: 0xe6e9f0, fontSize: 16, lineHeight: 22 } });
  campPanel.addChild(campDismiss);
  campPanel.visible = false;
  const toast = new Text({ text: "", style: { fill: 0xffb4a8, fontSize: 16, stroke: { color: 0x000000, width: 3 } } });
  toast.anchor.set(0.5, 0);

  // 도움말: 병종 모양·색과 상성
  const legend = new Container();
  const legendBg = new Graphics();
  legend.addChild(legendBg);
  let lx = 12;
  // 병종 선택 키: ` = 모든 병종, 1~6 = 병종마다 고정(캠프에서 고용 키이기도 하다). 선택한 것은 노랗게 표시한다.
  const legendLabels: { label: Text; mask: number }[] = [];
  {
    const badge = (n: string, x: number) => {
      const g = new Graphics().roundRect(x, 5, 16, 16, 4).fill({ color: 0x000000, alpha: 0.55 }).stroke({ width: 1.5, color: 0xcfd3dc });
      const t = new Text({ text: n, style: { fill: 0xffffff, fontSize: 11, fontWeight: "bold" } });
      t.anchor.set(0.5);
      t.position.set(x + 8, 13);
      legend.addChild(g, t);
    };
    badge("`", lx);
    const all = new Text({ text: "전체", style: { fill: 0xcfd3dc, fontSize: 12 } });
    all.position.set(lx + 22, 6);
    legend.addChild(all);
    legendLabels.push({ label: all, mask: (1 << UNIT_TYPES.length) - 1 });
    lx += 22 + all.width + 14;
  }
  for (const t of UNIT_TYPES) {
    const icon = new Sprite(allyTex[t]!);
    icon.anchor.set(0.5);
    icon.scale.set(22 / icon.texture.height);
    icon.position.set(lx + 14, 14);
    const bg = new Graphics().roundRect(lx + 28, 5, 16, 16, 4).fill({ color: 0x000000, alpha: 0.55 }).stroke({ width: 1.5, color: 0xcfd3dc });
    const bn = new Text({ text: String(t + 1), style: { fill: 0xffffff, fontSize: 11, fontWeight: "bold" } });
    bn.anchor.set(0.5);
    bn.position.set(lx + 36, 13);
    const label = new Text({ text: UNIT_NAMES[t]!, style: { fill: 0xcfd3dc, fontSize: 12 } });
    label.position.set(lx + 50, 6);
    legend.addChild(icon, bg, bn, label);
    legendLabels.push({ label, mask: 1 << t });
    lx += 50 + label.width + 12;
  }
  const legendText = new Text({
    text: "검방병: 정면만 방패 방어(화살 25%·창 60%) · 둔기병: 방패 파괴 · 기병: 속도 비례 돌격, 창에 먼저 맞으면 속도를 잃고 카운터 · 마법사: 3초 주문 후 운석(방패 무시)",
    style: { fill: 0x9aa1b0, fontSize: 12 },
  });
  legendText.position.set(12, 26);
  legend.addChild(legendText);
  const helpText = new Text({
    text: "WASD 이동 · 좌클릭 사격 · 스페이스 무기 스킬 · ` 전체·1~6 병종 선택(캠프 곁에서는 그 병종 고용, Shift+번호 해고) · 우클릭 이동 · 우클릭을 끌면 명령 휠(가운데 이동, 위 공격·오른쪽 돌파·아래 수비·왼쪽 포위) · Alt를 누른 채 명령하면 연속 명령 · E 이동 · Y 공격 · H 수비(마우스 위치) · F1 기본 · F2 수비 · F3 돌격 · F4 호위 · F5 산개(선택한 병종에) · U 용병 강화 · V 명령 순환 · T 마우스 위치 지키기 · G 미니맵 · N 이름 · R 카드 새로고침 · Tab 누르고 있으면 고른 카드 표 · O 혼잣말 끄고 켜기 · 캠프 곁에서 F를 누른 채 방향을 골라 떼면 고용",
    style: { fill: 0x9aa1b0, fontSize: 12 },
  });
  helpText.position.set(12, 44);
  legend.addChild(helpText);
  const LEGEND_H = 64;
  legendBg.rect(0, 0, Math.max(lx, legendText.width + 24, helpText.width + 24), LEGEND_H).fill({ color: 0x000000, alpha: 0.35 });
  // 미니맵: 월드 전체를 작게 보여 준다. 아군(주인공·용병)은 주인 색 점, 쓰러진 아군은 X(부활 대기), 방금 쓰러진 곳은 잠깐 붉은 고리로 깜빡인다.
  const MINI_W = 320; // 왼쪽 위 상태 상자와 같은 폭
  const STATS_H = 172; // 왼쪽 아래 주인공 능력치 상자 높이
  const mini = new Container();
  const miniG = new Graphics();
  const miniLabel = new Text({ text: "미니맵 (G)", style: { fill: 0x9aa1b0, fontSize: 11 } });
  miniLabel.position.set(8, 4);
  const miniNames = Array.from({ length: 8 }, () => {
    const t = new Text({ text: "", style: { fill: 0xffd0c8, fontSize: 11, fontWeight: "bold", stroke: { color: 0x000000, width: 3 } } });
    t.anchor.set(0.5, 1);
    t.visible = false;
    return t;
  });
  mini.addChild(miniG, miniLabel, ...miniNames);
  let miniOn = (() => {
    try {
      return localStorage.getItem("mercenary.minimap") !== "0";
    } catch {
      return true;
    }
  })();
  /** 쓰러진 곳 표시: 5초 동안 퍼지는 붉은 고리 */
  const deathFlashes: { x: number; y: number; age: number; hero: boolean }[] = [];
  const wasDown = new Map<string, boolean>();
  const MINI_FLASH_SEC = 5;
  // 주인공 능력치 상자(왼쪽 아래): 지금 든 무기와 카드가 반영된 실제 값
  const statsPanel = new Container();
  const statsBg = new Graphics()
    .roundRect(0, 0, MINI_W, STATS_H, 12)
    .fill({ color: 0x0b0d12, alpha: 0.78 })
    .stroke({ width: 2, color: 0x59627a })
    .roundRect(3, 3, MINI_W - 6, STATS_H - 6, 10)
    .stroke({ width: 1, color: 0xe0c05d, alpha: 0.35 });
  const statsTitle = new Text({ text: "주인공 능력치", style: { fill: 0xffe08a, fontSize: 15, fontWeight: "bold" } });
  statsTitle.position.set(14, 7);
  const statsWeapon = new Text({ text: "", style: { fill: 0x9aa1b0, fontSize: 13 } });
  statsWeapon.anchor.set(1, 0);
  statsWeapon.position.set(MINI_W - 14, 9);
  statsPanel.addChild(statsBg, statsTitle, statsWeapon);
  const statLabels: Text[] = [];
  const statValues: Text[] = [];
  for (let i = 0; i < 14; i++) {
    const col = Math.floor(i / 7);
    const row = i % 7;
    const lx = 14 + col * (MINI_W / 2);
    const y = 32 + row * 20;
    const label = new Text({ text: "", style: { fill: 0xb8bdc9, fontSize: 13 } });
    label.position.set(lx, y + 1);
    const value = new Text({ text: "", style: { fill: 0xffffff, fontSize: 15, fontWeight: "bold" } });
    value.anchor.set(1, 0);
    value.position.set(lx + MINI_W / 2 - 24, y - 1);
    statLabels.push(label);
    statValues.push(value);
    statsPanel.addChild(label, value);
  }
  const stageText = new Text({ text: "", style: { fill: 0xffffff, fontSize: 18, fontWeight: "bold", stroke: { color: 0x000000, width: 4 } } });
  stageText.anchor.set(0.5, 0);
  const edictText = new Text({ text: "", style: { fill: 0xffe08a, fontSize: 26, fontWeight: "900", stroke: { color: 0x000000, width: 6 }, align: "center" } });
  edictText.anchor.set(0.5, 0);
  edictText.visible = false;
  const execG = new Graphics(); // 처형령: 어두워지는 화면과 번쩍임
  const execText = new Text({ text: "", style: { fill: 0xff5a4a, fontSize: 64, fontWeight: "900", stroke: { color: 0x000000, width: 8 }, align: "center" } });
  execText.anchor.set(0.5, 0.5);
  execText.visible = false;
  const bossBar = new Graphics();
  const levelToast = new Text({ text: "", style: { fill: 0xffe08a, fontSize: 20, stroke: { color: 0x000000, width: 3 } } });
  levelToast.anchor.set(0.5, 0);

  // 레벨업 카드: 게임을 멈추지 않는 작은 카드. Z/X/C 한 번으로 고른다. 시안(강철 테두리·일러스트 창·별)을 따라 그린다.
  const CARD_W = 350;
  const CARD_H = 142;
  const CARD_GAP = 10;
  const ART = 94;
  const CATEGORY_COLORS = [0xe0c05d, 0x6fd16f, 0x5da6e0, 0xff7a2e];
  const RARITY_COLORS = [0x8d96a8, 0x4d9dff, 0xc27bff, 0xff7a2e];
  const cardArt = await Promise.all(UNIT_FILES.map((f) => Assets.load<Texture>(`assets/cards/art_${f}.png`)));
  /** 카드 일러스트: 병종 단련은 그 병종, 그 밖은 비슷한 성격의 그림을 빌려 쓴다. 없으면 글자 아이콘(-1). */
  const artOf = (c: (typeof CARDS)[number]): number => {
    const e = c.effect;
    if (e.k === "mercStat") {
      if (e.type !== undefined) return e.type; // 병종 전용 카드는 그 병종 그림
      switch (e.stat) {
        case "hp":
        case "defense": return SHIELD;
        case "dmg":
        case "area":
        case "knock": return BLUNT_TYPE;
        case "atkSpeed":
        case "range": return SPEAR_TYPE;
        case "speed":
        case "dodge": return 0;
        default: return -1;
      }
    }
    if (e.k === "legend") return e.scope === "hero" ? -1 : e.scope;
    switch (e.k) {
      case "heroDefense":
      case "heroShield":
      case "heroShieldRegen":
      case "heroThorns":
      case "heroArmor": return SHIELD;
      case "heroDodge": return 0;
      case "heroArea":
      case "heroKnock": return BLUNT_TYPE;
      case "heroDmg":
      case "heroFireRate":
      case "heroRange":
      case "heroPierce":
      case "heroMulti":
      case "heroQuiver":
      case "heroPoison": return ARCHER_TYPE;
      default: return -1;
    }
  };
  const GLYPHS: Record<string, string> = { leadership: "+", leadershipPct: "L%", priceMult: "%", goldMult: "G", xpMult: "XP", luck: "LUCK", bounty: "G+", heroMaxHp: "HP", heroSpeed: "»", heroRegen: "♥", heroCrit: "CRIT", heroCritMult: "x1.5+" };
  /** 뽑힐 확률이 낮을수록 별이 많다 */
  const starsOf = (weight: number) => (weight >= 8 ? 1 : weight >= 5 ? 2 : 3);
  const cardPanel = new Container();
  const cardHeader = new Text({ text: "", style: { fill: 0xffe08a, fontSize: 18, fontWeight: "bold", stroke: { color: 0x000000, width: 3 } } });
  cardPanel.addChild(cardHeader);
  const ROW_SCALE = 0.92; // 두 줄 선택(카드 6장)일 때의 크기(카드 배경을 옅게 해서 화면을 가리는 것을 줄였다)
  const SINGLE_SCALE = 1.12; // 한 줄 선택(카드 3장)일 때의 크기
  const COL_GAP = 14;
  let cardPanelW = CARD_W; // 패널이 차지하는 가로(화면 배치용)
  let cardPanelH = 3 * (CARD_H + CARD_GAP); // 세로
  let lastCardPickAt = -1e9; // 마지막으로 카드를 고른 시각(ms)
  const rowLabels = [0, 1].map((c) => {
    const t = new Text({ text: "", style: { fill: 0xffe08a, fontSize: 16, fontWeight: "bold", stroke: { color: 0x000000, width: 3 } } });
    t.position.set(c * (CARD_W + COL_GAP), 30);
    cardPanel.addChild(t);
    return t;
  });
  const cardViews = [0, 1, 2, 3, 4, 5].map((i) => {
    const node = new Container();
    node.position.set(0, 32 + i * (CARD_H + CARD_GAP));
    const bg = new Graphics();
    const artSprite = new Sprite();
    artSprite.position.set(12, 12);
    const artMask = new Graphics().roundRect(12, 12, ART, ART, 8).fill(0xffffff);
    artSprite.mask = artMask;
    const artFrame = new Graphics();
    const glyph = new Text({ text: "", style: { fill: 0xffffff, fontSize: 34, fontWeight: "bold", stroke: { color: 0x000000, width: 4 } } });
    glyph.anchor.set(0.5);
    glyph.position.set(12 + ART / 2, 12 + ART / 2);
    const keyBg = new Graphics().circle(0, 0, 14).fill(0x11141b).stroke({ width: 2, color: 0xffd45d });
    keyBg.position.set(12, 12 + ART);
    const key = new Text({ text: "ZXC"[i % 3]!, style: { fill: 0xffffff, fontSize: 17, fontWeight: "bold" } });
    key.anchor.set(0.5);
    key.position.set(12, 12 + ART);
    const tag = new Text({ text: "", style: { fill: 0xffffff, fontSize: 14, fontWeight: "bold" } });
    tag.position.set(ART + 26, 8);
    const rar = new Text({ text: "", style: { fill: 0xffffff, fontSize: 14, fontWeight: "bold" } });
    rar.position.set(ART + 26, 8);
    const title = new Text({ text: "", style: { fill: 0xffffff, fontSize: 20, fontWeight: "bold", lineHeight: 22, wordWrap: true, wordWrapWidth: CARD_W - ART - 38 } });
    title.position.set(ART + 26, 28);
    const desc = new Text({ text: "", style: { fill: 0xd2d6e0, fontSize: 14, lineHeight: 18, wordWrap: true, wordWrapWidth: CARD_W - ART - 38 } });
    desc.position.set(ART + 26, 58);
    const starOn = new Text({ text: "", style: { fill: 0xffd45d, fontSize: 17 } });
    const starOff = new Text({ text: "", style: { fill: 0x3b4152, fontSize: 17 } });
    starOn.position.set(CARD_W - 78, 6);
    starOff.position.set(CARD_W - 78, 6);
    node.addChild(bg, artSprite, artMask, artFrame, glyph, keyBg, key, tag, rar, title, desc, starOff, starOn);
    cardPanel.addChild(node);
    return { node, bg, artSprite, artFrame, glyph, tag, rar, title, desc, starOn, starOff };
  });
  cardPanel.visible = false;
  let shownOffer = "";
  const showOffer = (offer: number[], pending: number, rerolls: number, box: number) => {
    const key = `${offer.join(",")}|${pending}|${rerolls}|${box}`;
    if (key === shownOffer) return;
    shownOffer = key;
    cardPanel.visible = offer.length > 0;
    const rowMode = offer.length === 6;
    cardPanel.scale.set(rowMode ? ROW_SCALE : SINGLE_SCALE);
    cardPanelW = rowMode ? (2 * CARD_W + COL_GAP) * ROW_SCALE : CARD_W * SINGLE_SCALE;
    cardPanelH = rowMode ? (54 + 3 * (CARD_H + CARD_GAP)) * ROW_SCALE : (32 + 3 * (CARD_H + CARD_GAP)) * SINGLE_SCALE;
    cardHeader.text = offer.length > 0 ? `${box > 0 ? "보상 상자 카드!" : "LEVEL UP!"}${pending > 1 ? ` x${pending}` : ""}  ·  [R] 새로고침 ${rerolls}${rowMode ? "  ·  Z/X/C: 주인공 줄 먼저, 그다음 용병 줄" : ""}` : "";
    const rowName = ["주인공·운영", "용병"];
    rowLabels.forEach((t, c) => {
      t.visible = rowMode;
      t.text = rowMode ? (offer.slice(c * 3, c * 3 + 3).every((v) => v < 0) ? `${rowName[c]}  ✓ 선택 완료` : rowName[c]!) : "";
    });
    cardViews.forEach((v, i) => {
      const card = offer[i] !== undefined && offer[i]! >= 0 ? CARDS[offer[i]!] : undefined;
      v.node.visible = !!card;
      const heroLeft = offer.slice(0, 3).some((v) => v >= 0); // 주인공 줄을 먼저 고르고, 그다음 용병 줄(Z/X/C 그대로)
      v.node.alpha = rowMode && i >= 3 && heroLeft ? 0.5 : 1; // 아직 차례가 아닌 용병 줄은 흐리게
      v.node.position.set(rowMode ? Math.floor(i / 3) * (CARD_W + COL_GAP) : 0, (rowMode ? 54 : 32) + (i % 3) * (CARD_H + CARD_GAP));
      if (!card) return;
      const color = CATEGORY_COLORS[card.category]!;
      const art = artOf(card);
      v.artSprite.visible = art >= 0;
      if (art >= 0) {
        const tex = cardArt[art]!;
        v.artSprite.texture = tex;
        v.artSprite.scale.set(ART / tex.width, ART / tex.height);
      }
      v.glyph.visible = art < 0;
      v.glyph.style.fontSize = 26;
      const ef = card.effect;
      v.glyph.text =
        ef.k === "leadership" ? `+${ef.v}` : ef.k === "mercStat" ? ({ crit: "CRIT", critMult: "x+", regen: "♥", respawn: "↺", pierce: "»", multi: "⇶", poison: "☠", armor: "▣", thorns: "↩", xp: "XP" } as Record<string, string>)[ef.stat] ?? "★" : (GLYPHS[ef.k] ?? "★");
      v.tag.text = CARD_CATEGORY_NAMES[card.category];
      v.tag.style.fill = color;
      v.rar.text = card.rarity < 3 ? `· ${RARITY_NAMES[card.rarity]}` : ""; // 전설은 분류 이름이 곧 등급
      v.rar.style.fill = RARITY_COLORS[card.rarity]!;
      v.rar.x = ART + 26 + v.tag.width + 6;
      v.starOn.style.fill = RARITY_COLORS[card.rarity]!;
      v.title.text = card.name;
      v.title.style.fontSize = 20;
      v.title.style.wordWrapWidth = CARD_W - ART - 38;
      v.desc.text = card.desc;
      // 이름이 두 줄이 되면 설명을 그만큼 아래로 민다(긴 이름은 글자를 한 단계 줄여 두 줄 안에 넣는다)
      while (v.title.height > 46 && (v.title.style.fontSize as number) > 15) v.title.style.fontSize = (v.title.style.fontSize as number) - 1;
      v.desc.y = 30 + v.title.height + 4;
      const n = card.stars ?? starsOf(card.weight);
      v.starOn.text = "★".repeat(n);
      v.starOff.text = "★".repeat(3);
      v.bg
        .clear()
        .roundRect(0, 0, CARD_W, CARD_H, 10)
        .fill({ color: 0x1b1f2a, alpha: rowMode && i >= 3 && heroLeft ? 0.6 : 0.78 }) // 지금 골라야 하는 카드는 덜 투명하게, 아직 차례가 아닌 줄은 더 투명하게
        .stroke({ width: 3, color: 0x050608, alpha: 0.85 })
        .roundRect(2.5, 2.5, CARD_W - 5, CARD_H - 5, 8)
        .stroke({ width: card.rarity > 0 ? 2.5 : 1.5, color: card.rarity > 0 ? RARITY_COLORS[card.rarity]! : 0x59627a })
        .roundRect(8, 8, ART + 8, ART + 8, 10) // 일러스트 창 바탕
        .fill({ color: darken(color, 0.35) })
        .poly([CARD_W - 12, 3, CARD_W - 5, 10, CARD_W - 12, 17, CARD_W - 19, 10]) // 모서리 보석
        .fill(0x6fb8ff);
      v.artFrame
        .clear()
        .roundRect(12, 12, ART, ART, 8)
        .stroke({ width: 2, color: 0x0a0c11 })
        .roundRect(12, 12, ART, ART, 8)
        .stroke({ width: 1, color, alpha: 0.7 });
    });
  };
  // 무기 바: 현재 무기와 그 특징(방패·돌격 규칙 등)을 보여 준다
  const SLOT_W = 76;
  const weaponBar = new Container();
  const weaponSlots = WEAPONS.map((w, i) => {
    const node = new Container();
    node.position.set(i * (SLOT_W + 4), 16);
    const bg = new Graphics();
    const label = new Text({ text: w.name, style: { fill: 0xffffff, fontSize: 15, fontWeight: "bold" } });
    label.anchor.set(0.5, 0);
    label.position.set(SLOT_W / 2, 8);
    const sub = new Text({ text: `${UNIT_NAMES[w.type]}계`, style: { fill: 0xb8bdc9, fontSize: 11 } });
    sub.anchor.set(0.5, 0);
    sub.position.set(SLOT_W / 2, 30);
    node.addChild(bg, label, sub);
    weaponBar.addChild(node);
    return { bg };
  });
  const weaponHint = new Text({ text: "", style: { fill: 0xcfd3dc, fontSize: 12 } });
  weaponHint.position.set(0, 70);
  const weaponTitle = new Text({ text: "무기 전환: Q / 마우스 휠", style: { fill: 0x9aa1b0, fontSize: 11 } });
  const skillText = new Text({ text: "", style: { fill: 0xffe08a, fontSize: 12, fontWeight: "bold", stroke: { color: 0x000000, width: 3 } } });
  const SKILL_ICON = 34;
  const SKILL_TEXT_X = SKILL_ICON + 6;
  skillText.position.set(SKILL_TEXT_X, -41); // 무기 칸 위에 둔다(아래쪽은 도움말 줄과 겹친다)
  const skillBarG = new Graphics();
  skillBarG.position.set(SKILL_TEXT_X, -12);
  const skillIcon = new Sprite();
  skillIcon.width = skillIcon.height = SKILL_ICON;
  skillIcon.position.set(0, -SKILL_ICON - 4);
  const SKILL_BAR_W = WEAPONS.length * (SLOT_W + 4) - 4 - SKILL_TEXT_X;
  weaponBar.addChild(weaponTitle, weaponHint, skillIcon, skillText, skillBarG);
  /** 스페이스 스킬: 이름·설명과 쿨타임 막대(쿨타임은 모든 무기가 공유한다) */
  const drawSkill = (weapon: number, cd: number, cdMax: number) => {
    const def = SKILLS[weapon]!;
    const ready = cd <= 0;
    skillText.text = ready ? `[스페이스] ${def.name} - ${def.note}` : `[스페이스] ${def.name} - 재사용까지 ${cd.toFixed(1)}초 (무기를 바꿔도 공유)`;
    skillText.style.fill = ready ? 0xffe08a : 0x9aa1b0;
    const tex = skillIconTex[weapon];
    skillIcon.visible = !!tex;
    if (tex) {
      skillIcon.texture = tex;
      skillIcon.width = skillIcon.height = SKILL_ICON;
      skillIcon.alpha = ready ? 1 : 0.4; // 쿨타임 중에는 어둡게
    }
    skillBarG
      .clear()
      .roundRect(0, 0, SKILL_BAR_W, 6, 3)
      .fill({ color: 0x000000, alpha: 0.55 })
      .roundRect(0, 0, Math.max(6, SKILL_BAR_W * (ready ? 1 : 1 - cd / Math.max(0.1, cdMax))), 6, 3)
      .fill({ color: ready ? 0x7be08f : 0x6a7388 });
  };
  let shownWeapon = -1;
  const drawWeaponBar = (active: number) => {
    if (active === shownWeapon) return;
    shownWeapon = active;
    weaponSlots.forEach((slot, i) => {
      const color = TYPE_COLORS[WEAPONS[i]!.type]!;
      slot.bg
        .clear()
        .roundRect(0, 0, SLOT_W, 50, 6)
        .fill({ color: i === active ? darken(color, 0.55) : 0x000000, alpha: i === active ? 0.9 : 0.5 })
        .stroke({ width: i === active ? 3 : 1, color });
    });
    weaponHint.text = WEAPONS[active]!.note;
  };
  weaponBar.visible = false;
  hud.addChild(execG, hallFlashG, hudPanel, mini, statsPanel, stageText, edictText, execText, bossBar, weaponBar, deadText, toast, levelToast, cardPanel, legend);

  const aimShown = new Map<number, number>(); // 주인공 조준 화살표의 화면에 그리는 방향(서버 값을 부드럽게 따라간다)
  const levelOf = new Map<number, number>();
  const rings: { x: number; y: number; age: number }[] = [];
  const wallSprites = new Map<number, Sprite>(); // 방벽 번호 -> 그림(평면 띠 시안)
  let skillPrev = 0; // 직전 프레임의 내 스킬 남은 쿨타임(끝나는 순간에 준비 소리를 내려고)
  const guardFx = new Map<number, { sp: Sprite; phase: 0 | 1 | 2; t0: number }>(); // 무적 막(주인공별): 0 켜짐, 1 유지, 2 끝남
  const dashFx = new Map<number, { t0: number; lx: number; ly: number }>(); // 돌진 중인 주인공(마지막 잔상을 남긴 자리)
  const backWinds: { sp: Sprite; t0: number }[] = []; // 활 후퇴 바람선
  const backDusts: { sp: Sprite; t0: number }[] = []; // 활 후퇴를 시작한 자리의 흙먼지
  const dashGhosts: { sp: Sprite; age: number }[] = []; // 돌진 길에 남은 잔상
  const DASH_TINT = 0x14162a; // 잔상 색(주인공 그림에 곱해 어둡게)
  const DASH_GHOST_GAP = 36; // 잔상 사이 간격(px)
  const DASH_GHOST_LIFE = 0.32; // 잔상이 사라지기까지(초)
  /** 주인공의 지금 모습(무기·좌우 방향)을 그대로 복사한 어두운 잔상 하나를 그 자리에 남긴다 */
  const spawnDashGhost = (id: number, x: number, y: number) => {
    const v = players.views.get(id);
    if (!v) return;
    const sp = new Sprite(v.sprite.texture);
    sp.anchor.set(0.5, SPRITE_ANCHOR_Y);
    sp.scale.set(v.sprite.scale.x, v.sprite.scale.y);
    sp.tint = DASH_TINT;
    sp.alpha = 0.55;
    sp.position.set(x, y);
    groundFx.addChild(sp);
    dashGhosts.push({ sp, age: 0 });
  };
  const boostEnds = new Map<number, { sp: Sprite; t0: number; ang: number }>(); // 가속이 풀린 자리의 마무리 이펙트
  const boostFx = new Map<number, { sp: Sprite; px: number; py: number; ang: number; burst?: Sprite; burstT?: number; burstDone?: boolean }>(); // 기마 가속 중인 주인공 뒤의 바람 궤적
  // 용병 승급 스킬 이펙트(assets/fx/mskill_*): 컷을 life초 동안 한 번(또는 반복) 재생한다
  const MSK_FRAMES: Record<string, number> = { swing: 4, thrust: 3, sweep: 3, jump: 4, blink: 4, stealth: 3, dash: 3, phantom: 3, spear_hit: 3, lunge: 3, bash: 3, thorn: 3, taunt: 4, leap: 4, quake: 4, ember: 4, ice: 3, poison: 3 };
    const mskTex: Record<string, (Texture | null)[]> = {};
  for (const [nm, cnt] of Object.entries(MSK_FRAMES)) mskTex[nm] = await Promise.all(Array.from({ length: cnt }, (_, i) => orNull(`assets/fx/mskill_${nm}_${i}.png`)));
  /** 스킬 번호(병종*10 + 스킬 번호) → 이펙트. w = 화면에 그리는 가로(월드 px), ax = 가로 기준점(0 앞쪽 끝에서 뻗음, 0.5 가운데), ground = 유닛 아래 층 */
  const MSK_DEF: Record<number, { fx: string; w: number; life: number; ax?: number; ground?: boolean; rot?: boolean; loop?: boolean; push?: number; tint?: number }> = {
    22: { fx: "jump", w: 90, life: 0.45 },
    52: { fx: "blink", w: 90, life: 0.4 },
    24: { fx: "stealth", w: 110, life: 0.7 },
    2: { fx: "dash", w: 140, life: 0.5, rot: true },
    12: { fx: "sweep", w: 170, life: 0.4, rot: true, ax: 0.15, push: 18 }, // 수비 태세 시작: 화살을 쳐내는 쓸기
    16: { fx: "thrust", w: 300, life: 0.2, rot: true, ax: 0, push: 14 }, // 수비 태세 중 정면 찌르기
    13: { fx: "swing", w: 270, life: 0.4, rot: true, ax: 0.12, push: 12 }, // 휩쓸기: 창을 크게 휘두르는 호
    14: { fx: "lunge", w: 240, life: 0.3, rot: true, ax: 0 },
    32: { fx: "bash", w: 130, life: 0.36, rot: true, ax: 0, push: 24 },
    34: { fx: "taunt", w: 660, life: 1.1, ground: true },
    42: { fx: "leap", w: 320, life: 0.6, ground: true },
    44: { fx: "quake", w: 680, life: 0.85, ground: true },
    31: { fx: "thorn", w: 80, life: 0.3 },
    21: { fx: "poison", w: 70, life: 0.35 },
    23: { fx: "ice", w: 70, life: 0.35 },
  };
  const mercSkillFx: { sp: Sprite; frames: (Texture | null)[]; age: number; life: number; loop: boolean; vx: number; vy: number }[] = [];
  const playMsk = (fx: string, x: number, y: number, o: { w: number; life: number; ax?: number; ground?: boolean; rot?: number; loop?: boolean; vx?: number; vy?: number; tint?: number }) => {
    const frames = mskTex[fx];
    const t0 = frames?.[0];
    if (!frames || !t0) return;
    const sp = new Sprite(t0);
    sp.anchor.set(o.ax ?? 0.5, 0.5);
    sp.position.set(x, y);
    sp.rotation = o.rot ?? 0;
    sp.scale.set(o.w / t0.width);
    if (o.tint !== undefined) sp.tint = o.tint;
    (o.ground ? groundFx : skyLayer).addChild(sp);
    mercSkillFx.push({ sp, frames, age: 0, life: o.life, loop: !!o.loop, vx: o.vx ?? 0, vy: o.vy ?? 0 });
  };
  // 환영 기병대: 반투명한 흑백 기마(찌르는 자세)가 앞으로 달려 나간다. 한 줄에 말 하나와 뒤따르는 옅은 잔상 몇 장.
  const ghostFilter = new ColorMatrixFilter();
  ghostFilter.desaturate();
  const ghostCavs: { root: Container; age: number; life: number; vx: number; vy: number }[] = [];
  const GHOST_CAV_LIFE = 0.6;
  const spawnGhostCavalry = (x: number, y: number, ang: number) => {
    const dir = Math.round((Math.atan2(Math.sin(ang), Math.cos(ang)) / (Math.PI / 4) + 2 + 8) % 8) % 8; // cavDir와 같은 방위 번호(0=북)
    const tex = cavRaw[1]![dir]!;
    const root = new Container();
    root.filters = [ghostFilter];
    for (const off of [-45, 0, 45]) {
      const bx = x - Math.sin(ang) * off;
      const by = y + Math.cos(ang) * off;
      for (let k = 3; k >= 0; k--) {
        const sp = new Sprite(tex);
        sp.anchor.set(...CAV_ANCHOR);
        sp.scale.set(CAV_SCALE * 1.05);
        sp.position.set(bx - Math.cos(ang) * k * 34, by - Math.sin(ang) * k * 34); // 뒤에 남는 옅은 잔상
        sp.alpha = k === 0 ? 0.62 : 0.3 - k * 0.07;
        root.addChild(sp);
      }
    }
    skyLayer.addChild(root);
    ghostCavs.push({ root, age: 0, life: GHOST_CAV_LIFE, vx: Math.cos(ang) * 1000, vy: Math.sin(ang) * 1000 });
  };
  const slamFx: { sp: Sprite; age: number; r: number; kind: 0 | 1 }[] = []; // 충격파(0)·갈라진 자국(1)
  const maceHits: { sp: Sprite; age: number; r: number }[] = []; // 던진 철퇴 적중 충격
  const wallPieces = new Map<number, { sp: Sprite; high: boolean; t0: number }[]>(); // 방벽 번호 -> 수정 조각들
  const WALL_PIECE_W = 96; // 조각 하나의 화면 너비(px)
  const WALL_RISE_STEP_MS = 45; // 조각이 차례로 솟는 간격
  const WALL_RISE_FRAME_MS = 70;
  const WALL_FADE_FRAME_MS = 90;
  const WALL_ANIM_GROUND = 257 / 290; // 솟음·사라짐 그림에서 바닥선의 세로 위치(비율)
  const wallFades: { sp: Sprite; t0: number }[] = []; // 사라지는 중인 조각
  const WALL_SEG3_STEP = 38; // 새 조각(상태별 1종)의 간격
  const WALL_SEG3_SCALE = 0.55; // 새 조각 그림(188px 캔버스)을 화면에서 줄이는 비율
  const WALL_PIECE_STEP = 34; // 조각 사이 간격(px). 너비보다 좁아 서로 겹쳐 이어진다
  /** 떠오르는 피해 숫자. 내가 준 피해(흰색, 치명타는 굵은 금색), 방패가 막은 피해(하늘색), 내가 입은 피해(빨강)를 구분한다. */
  interface FloatText {
    node: Text;
    x: number;
    y: number;
    vx: number;
    age: number;
    life: number;
    pop: number; // 처음에 커졌다가 줄어드는 정도
  }
  const floats: FloatText[] = [];
  const FLOAT_MAX = 90;
  const spawnFloat = (text: string, x: number, y: number, style: TextStyleOptions, life: number, pop: number) => {
    if (floats.length >= FLOAT_MAX) floats.shift()!.node.destroy();
    const node = new Text({ text, style });
    node.anchor.set(0.5, 1);
    dmgLayer.addChild(node);
    floats.push({ node, x: x + (Math.random() - 0.5) * 16, y: y - 18, vx: (Math.random() - 0.5) * 18, age: 0, life, pop });
    return node;
  };
  const numFmt = (v: number) => (v >= 10 ? String(Math.round(v)) : String(Math.max(0.1, Math.round(v * 10) / 10)));
  const bursts: { kind: number; x: number; y: number; ang: number; age: number }[] = [];
  // 근접 타격감: 때리는 쪽이 앞으로 쏠리는 동작(lunge)과 맞는 자리의 불꽃(sparks)
  const lunges = new Map<Sprite, { ang: number; amp: number; age: number; dur: number }>();
  const sparks: { x: number; y: number; ang: number; age: number; big: boolean; sp?: Sprite }[] = [];
  const BURST_SEC = 0.35;
  const RING_SEC = 0.5;
  let latest: Extract<ServerMsg, { t: "state" }> | null = null;
  let myId = -1;
  let toastLeft = 0;
  let lastTourIn = 0;
  /** 맞는 소리는 피격이 많아질수록 드문드문 낸다: 최근 1초 동안의 피격 수에 비례해 소리 사이 간격을 늘린다(최대 0.9초) */
  const hitLog = new Map<string, { times: number[]; last: number }>();
  const hitSound = (name: "melee_hit" | "ally_hurt" | "arrow_hit_enemy" | "shield_block", x: number, y: number) => {
    const now = performance.now();
    let h = hitLog.get(name);
    if (!h) hitLog.set(name, (h = { times: [], last: 0 }));
    h.times.push(now);
    while (h.times.length > 0 && now - h.times[0]! > 1000) h.times.shift();
    const gap = Math.min(900, 70 + 70 * Math.max(0, h.times.length - 1));
    if (now - h.last < gap) return;
    h.last = now;
    if (name === "arrow_hit_enemy") audio.play("arrow_hit", { x, y, vol: 0.7 });
    else audio.play(name, { x, y });
  };
  let lastSquads = 0;
  // 소리용: 이전 프레임 값을 기억해 변화 순간에 소리를 낸다
  const snd = { gold: -1, down: false, shaken: 0, rage: 0, near: -1, phase: "", status: "playing", mercTier: new Map<number, number>(), mercSeen: false, downPlayers: new Set<number>() };
  let levelToastLeft = 0;
  let lastLevel = 0;
  let nearCampId = -1;
  let nearCampOffers: number[] = []; // 가까운 캠프가 파는 용병(병종·단계 코드)
  let nearCampPrices: number[] = []; // 위 용병들의 가격
  let nearCampOk: boolean[] = []; // 지금 살 수 있는가(금화·통솔력)
  let nearCampWhy: string[] = []; // 못 사는 이유(휠에 표시)
  let nearCampNote: string[] = []; // 용병 성격 이름(휠에 표시)
  // 병종 선택: ` = 모든 병종, 1~6 = 기병·창병·궁병·검방병·둔기병·마법사. 우클릭 지시와 F1~F3 진형이 선택한 병종에 적용된다.
  const ALL_MASK = (1 << UNIT_TYPES.length) - 1;
  let selMask = ALL_MASK;
  const typesField = () => (selMask === ALL_MASK ? undefined : selMask);
  /** 선택한 병종들의 진형이 모두 같으면 그 값, 다르면 -1 */
  const selectedStance = (p: PlayerState | undefined): number => {
    const st = p?.stances;
    if (!st) return p?.stance ?? 0;
    let v = -2;
    for (const t of UNIT_TYPES) {
      if (!(selMask & (1 << t))) continue;
      if (v === -2) v = st[t] ?? 0;
      else if (v !== (st[t] ?? 0)) return -1;
    }
    return v === -2 ? 0 : v;
  };
  /** 지점 방어 지점들(같은 지점은 한 번만) */
  const holdPoints = (p: PlayerState): [number, number][] => {
    const out: [number, number][] = [];
    const st = p.stances;
    if (!st) return p.stance === 2 ? [[p.holdX, p.holdY]] : out;
    for (const t of UNIT_TYPES) {
      if (st[t] !== 2) continue;
      const x = p.holds[t * 2]!;
      const y = p.holds[t * 2 + 1]!;
      if (!out.some((q) => q[0] === x && q[1] === y)) out.push([x, y]);
    }
    return out;
  };
  // 자동 화면 검증용: 최신 서버 상태를 읽을 수 있게 노출한다
  Object.defineProperty(window, "__game", { get: () => ({ latest, myId }) });

  // --- 접속: 로비(방 목록·만들기·참가)를 거쳐 방에 들어가고, 끊기면 같은 캐릭터로 이어서 접속한다 ---
  let ws!: WebSocket;
  const send = (m: ClientMsg) => ws?.readyState === WebSocket.OPEN && ws.send(JSON.stringify(m));
  const formations = createFormationUi({
    send,
    colors: TYPE_COLORS,
    notify: (text) => {
      toast.text = text;
      toastLeft = 2;
    },
  });
  let showNames = false;
  const mercPanel = createMercPanel({
    send,
    colors: TYPE_COLORS,
    notify: (text) => {
      toast.text = text;
      toastLeft = 2.5;
      audio.play("upgrade_ready");
    },
  });
  const lobby = createLobby({
    send,
    onEnter: (id) => {
      myId = id;
      formations.show(true);
      mercPanel.show(true);
      formations.resend();
    },
    onLeave: () => {
      myId = -1;
      formations.show(false);
      mercPanel.show(false);
      formations.close();
      latest = null;
      levelOf.clear();
      lastLevel = 0;
      statusEl.textContent = "";
    },
  });
  let retries = 0;
  let idleKicked = false;
  let kickMsg = "오래 아무 조작이 없어 연결이 끊겼습니다. 다시 하려면 페이지를 새로 고쳐 주세요";
  let autoStarted = false;
  const connect = () => {
    ws = new WebSocket(serverUrl);
    ws.onopen = () => {
      retries = 0;
      const token = lobby.token();
      if (token) {
        statusEl.textContent = "이어서 접속하는 중...";
        send({ t: "rejoin", token });
        return;
      }
      statusEl.textContent = "";
      // ?name=이름 으로 열면 로비를 건너뛰고 바로 시작한다(테스트·링크 공유용). ?room=코드 를 같이 주면 그 방에 참가한다.
      const autoName = params.get("name");
      if (!autoStarted && autoName) {
        autoStarted = true;
        const room = params.get("room");
        send(room ? { t: "join", name: autoName, code: room } : { t: "quick", name: autoName });
      }
    };
    ws.onclose = () => {
      lobby.markDisconnected();
      if (idleKicked) {
        // 자리를 비워 서버가 끊었다: 자동으로 다시 접속하지 않는다(그래야 서버가 업데이트될 수 있다)
        lobby.clearToken();
        statusEl.textContent = "";
        lobby.showLobby(kickMsg);
        return;
      }
      if (lobby.token() && retries < 15) {
        retries++;
        statusEl.textContent = `연결이 끊겼습니다. 다시 접속하는 중... (${retries}/15)`;
        setTimeout(connect, 2000);
        return;
      }
      lobby.clearToken();
      statusEl.textContent = "";
      lobby.showLobby("서버와 연결이 끊겼습니다. 서버가 켜져 있는지 확인하고 페이지를 새로 고쳐 주세요");
    };
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data) as ServerMsg;
      if (msg.t === "ver") {
        // 서버가 새 버전으로 바뀌었는데 열어 둔 화면이 옛 것이면(예: 카드 두 줄 선택을 못 그린다) 새로 고친다. 1분 안에 이미 새로 고쳤다면 반복하지 않고 안내만 한다
        if (msg.ver && __BUILD_VER__ && msg.ver !== __BUILD_VER__) {
          const last = Number(sessionStorage.getItem("merc_reload_at") ?? 0);
          const again = Date.now() - last > 60_000;
          const bar = document.createElement("div");
          bar.style.cssText = "position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:99;background:#7a2a2a;color:#fff;padding:10px 18px;border-radius:8px;font-size:15px;font-weight:700;box-shadow:0 2px 10px #000a";
          bar.textContent = again ? `새 버전(${msg.ver})이 나왔습니다. 화면을 새로 고칩니다...` : `새 버전(${msg.ver})이 나왔습니다. Ctrl+F5로 새로 고쳐 주세요.`;
          document.body.append(bar);
          if (again) {
            sessionStorage.setItem("merc_reload_at", String(Date.now()));
            setTimeout(() => location.reload(), 1200);
          }
        }
        return;
      }
      if (msg.t === "tuning") {
        applyTuning(msg.values, true); // 서버에서 조정한 수치를 같이 쓴다(화면의 사거리·범위 표시 등)
        return;
      }
      if (msg.t === "terrain") {
        // 지형 그림이 다 올라올 때까지 로딩 화면을 덮는다
        setLoading("지형을 불러오는 중...");
        const p = setTerrain(msg.items);
        const mine = terrainSeq;
        void p.finally(() => {
          if (mine === terrainSeq) requestAnimationFrame(() => requestAnimationFrame(() => setLoading(null))); // 두 프레임 그려진 뒤에 걷는다
        });
        return;
      }
      if (msg.t === "left" && (msg.reason.includes("아무 조작이 없어") || msg.reason.includes("관리자"))) {
        idleKicked = true;
        kickMsg = msg.reason.includes("관리자") ? "관리자가 접속을 종료했습니다. 다시 하려면 페이지를 새로 고쳐 주세요" : kickMsg;
      }
      if (lobby.handle(msg)) return;
      if (msg.t === "cards") {
        renderCards(msg.picks);
        return;
      }
      if (msg.t === "chat") {
        addChat(msg.id, msg.name, msg.text);
      } else if (msg.t === "notice") {
        toast.text = msg.text;
        toastLeft = 2.5;
      } else if (msg.t === "state") {
        latest = msg;
        const duelNow = (msg.g ?? latest.g)?.phase === "tournament"; // 토너먼트: 상대 선수가 맞는 피해도 적처럼 흰 숫자로 보인다(구경꾼도)
        const arrowSpots = (msg.ev ?? []).filter((q) => q[0] === EVT_ARROW_HIT || q[0] === EVT_ENEMY_ARROW_HIT);
        for (const [kind, x, y, ang, val, owner] of msg.ev ?? []) {
          // 서버가 알려 준 순간에 맞춰 소리를 낸다
          if (kind === EVT_SKILL && val === 0) {
            // 주인공 스킬 발동음: 활 후퇴 / 창 돌진 / 철퇴 던지기 / 기마 가속(검 무적은 막이 켜질 때, 방벽은 서는 순간에 따로 낸다)
            const wt = WEAPONS[Math.round(ang)]?.type;
            if (wt === ARCHER_TYPE) audio.play("skill_backstep", { x, y });
            else if (wt === SPEAR_TYPE) audio.play("skill_dash", { x, y });
            else if (wt === BLUNT_TYPE) audio.play("skill_slam_charge", { x, y }); // 철퇴 충격파를 모으기 시작
            else if (wt === 0) audio.play("skill_boost", { x, y });
          }
          if (kind === EVT_ARROW_HIT) audio.play("arrow_hit", { x, y });
          else if (kind === EVT_ENEMY_ARROW_HIT) hitSound("arrow_hit_enemy", x, y);
          else if (kind === EVT_SHIELD_BLOCK) hitSound("shield_block", x, y);
          else if (kind === EVT_SHIELD_BREAK) audio.play("shield_break", { x, y });
          else if (kind === EVT_CRIT) audio.play("crit_hit", { x, y });
          else if (kind === EVT_BACKSTAB) audio.play("backstab", { x, y });
          else if (kind === EVT_KNOCK) audio.play("knockback", { x, y });
          else if (kind === EVT_WALL_HIT) audio.play("skill_wall_hit", { x, y });
          else if (kind === EVT_METEOR) {
            blasts.push({ x, y, r: val || 140, age: 0, boom: null, scorch: null, friendly: owner > 0, hero: owner > 0 && ang === 2, boss: owner === 0 && ang === 1 });
          }
          else if (kind === EVT_SKILL && val >= 10 && slamWaveTex.every((t) => t !== null) && slamCrackTex) {
            // 철퇴 충격파: 갈라진 땅 자국(오래 남음) 위로 충격파 고리 6컷이 퍼진다
            audio.play("skill_slam_hit", { x, y });
            if (owner === myId) shake(5, 0.2);
            slamPoseUntil.set(owner, performance.now() + 350);
            const crack = new Sprite(slamCrackTex);
            crack.anchor.set(0.5);
            crack.position.set(x, y);
            crack.width = (val * 2) / 0.9;
            crack.height = (crack.width * slamCrackTex.height) / slamCrackTex.width;
            groundFx.addChild(crack);
            slamFx.push({ sp: crack, age: 0, r: val, kind: 1 });
            const wave = new Sprite(slamWaveTex[0]!);
            wave.anchor.set(0.5);
            wave.position.set(x, y);
            groundFx.addChild(wave);
            slamFx.push({ sp: wave, age: 0, r: val, kind: 0 });
          }
          else if (kind === EVT_SKILL && val >= 10 && maceHitTex.every((t) => t !== null)) {
            // 던진 철퇴가 적에게 닿음: 갈라진 땅과 흙먼지 4컷(지름 약 반경 x 2.3)
            audio.play("skill_mace_hit", { x, y });
            if (owner === myId) shake(5, 0.2); // 내 충격파: 화면이 크게 흔들린다
            const sp = new Sprite(maceHitTex[0]!);
            sp.anchor.set(0.5);
            sp.position.set(x, y);
            groundFx.addChild(sp);
            maceHits.push({ sp, age: 0, r: val });
          }
          else if (kind === EVT_SKILL && val === 0 && (WEAPONS[Math.round(ang)]?.type === SPEAR_TYPE) && latest.players.some((q) => q.id === owner)) {
            // 창 돌진·활 후퇴: 움직이는 동안 주인공 그림을 어둡게 복사한 잔상이 지나온 길에 남는다(창은 무적이라 링은 그리지 않는다)
            if (WEAPONS[Math.round(ang)]!.type === ARCHER_TYPE && backDustTex.every((t) => t !== null)) {
              // 후퇴 시작 자리의 흙먼지: 그림은 왼쪽 위로 튀는 모양이라 후퇴 방향에 맞춰 돌린다
              const q = latest.players.find((r) => r.id === owner)!;
              const sp = new Sprite(backDustTex[0]!);
              sp.anchor.set(0.9, 0.9); // 터지는 중심(그림 오른쪽 아래)이 출발한 자리
              sp.position.set(x, y);
              sp.rotation = q.aim + Math.PI + 2.3;
              groundFx.addChild(sp);
              backDusts.push({ sp, t0: performance.now() });
            }
            if (WEAPONS[Math.round(ang)]!.type === ARCHER_TYPE && backWindTex.every((t) => t !== null)) {
              // 바람선: 그림의 오른쪽 끝이 출발한 자리, 왼쪽(후퇴 방향)으로 길게 늘어진다
              const q = latest.players.find((r) => r.id === owner)!;
              const sp = new Sprite(backWindTex[0]!);
              sp.anchor.set(1, 0.5);
              sp.position.set(x, y + 4);
              sp.rotation = q.aim;
              groundFx.addChild(sp);
              backWinds.push({ sp, t0: performance.now() });
            }
            dashFx.set(owner, { t0: performance.now(), lx: x, ly: y });
            spawnDashGhost(owner, x, y);
          }
          else if (kind === EVT_TENT) audio.play(val === 0 ? "camp_open" : "card_pick", { x, y });
          else if (kind === EVT_RICE) bossFx.riceEvent(val, x, y);
          else if (kind === EVT_BOSSFX) bossFx.playFx(val, x, y, ang, owner); // 장군 스킬 효과 컷
          else if (kind === EVT_SKILL) {
            // 주인공 스킬: 무기 색의 고리. 던진 철퇴가 터지면 폭발 반경만큼 크게, 벽이 부서지면 작게
            const col = TYPE_COLORS[WEAPONS[Math.round(ang)]?.type ?? 0]!;
            const rad = val >= 10 ? val : val === 2 ? 30 : 18;
            const fx = new Graphics().circle(0, 0, rad).stroke({ width: val >= 10 ? 5 : 3, color: col, alpha: 0.95 });
            if (val >= 10) fx.circle(0, 0, rad).fill({ color: col, alpha: 0.25 });
            fx.position.set(x, y);
            bulletLayer.addChild(fx);
            hitFx.push({ node: fx, age: 0, grow: val === 0 ? 2.4 : 0.6, life: val >= 10 ? 0.4 : 0.5 });
          }
          else if ((kind === EVT_REFLECT || kind === EVT_COUNTER) && kind === EVT_REFLECT && latest.g?.stage === 4 && latest.enemies.some((q) => q[11] === 1 && Math.hypot(q[1] - x, q[2] - y) < 70 && ((q[14] ?? 0) & 4) !== 0)) {
            bossFx.reflectFlash(x, y); // 검방병 장군이 반사했다: 등딱지 섬광
            audio.play("shield_block", { x, y });
          } else if (kind === EVT_REFLECT || kind === EVT_COUNTER) {
            // 가시 갑옷의 반사(주황)와 창병의 카운터(붉은 주황, 더 크게): 맞은 자리에 충격 고리와 금속음. 내 유닛과 관련되면 피해 숫자도 띄운다.
            const counter = kind === EVT_COUNTER;
            audio.play("shield_block", { x, y });
            const ring = new Graphics().circle(0, 0, 14).stroke({ width: counter ? 4 : 3, color: counter ? 0xff6a3a : 0xffa23a }).circle(0, 0, 7).fill({ color: 0xfff0b0, alpha: 0.7 });
            ring.position.set(x, y);
            bulletLayer.addChild(ring);
            hitFx.push({ node: ring, age: 0, grow: 2.2, life: 0.45 });
            if (owner === myId) spawnFloat(`${counter ? "카운터!" : "반사"} ${numFmt(val)}`, x, y - 16, { fill: counter ? 0xff7a3a : 0xffa23a, fontSize: counter ? 24 : 20, fontWeight: "900", stroke: { color: 0x3a1000, width: 5 } }, counter ? 1.4 : 1.2, 0.5);
          }
          else if (kind === EVT_BOSS_HIT) {
            // 장군의 기본 공격에 맞음: 큰 충격 고리·붉은 별 모양 파편·묵직한 소리. 내 주인공이면 화면이 크게 흔들리고 붉게 번쩍이며, 내 용병이면 작게 표현한다.
            const mine = owner === myId;
            const me = latest.players.find((q) => q.id === myId);
            const hero = mine && me !== undefined && Math.hypot(me.x - x, me.y - y) < 40;
            const big = hero ? 1 : 0.65;
            audio.play(hero ? "crit_hit" : "melee_hit", { x, y });
            const fx = new Graphics();
            const spikes = 10;
            for (let k = 0; k < spikes; k++) {
              const a = ang + (k / spikes) * Math.PI * 2;
              const r1 = (k % 2 ? 26 : 44) * big;
              fx.moveTo(Math.cos(a - 0.12) * 8, Math.sin(a - 0.12) * 8).lineTo(Math.cos(a) * r1, Math.sin(a) * r1).lineTo(Math.cos(a + 0.12) * 8, Math.sin(a + 0.12) * 8).closePath();
            }
            fx.fill({ color: 0xff3a2a, alpha: 0.9 });
            fx.circle(0, 0, 14 * big).fill({ color: 0xfff0d0, alpha: 0.85 });
            fx.position.set(x, y);
            bulletLayer.addChild(fx);
            hitFx.push({ node: fx, age: 0, grow: 1.3, life: 0.32 });
            const ring = new Graphics().circle(0, 0, 18 * big).stroke({ width: 6 * big, color: 0xff2a1a, alpha: 0.95 });
            ring.position.set(x, y);
            bulletLayer.addChild(ring);
            hitFx.push({ node: ring, age: 0, grow: 3.2, life: 0.5 });
            if (mine) {
              spawnFloat(`-${numFmt(val)}`, x, y - 6, { fill: 0xff3a3a, fontSize: hero ? 34 : 22, fontWeight: "900", stroke: { color: 0x2a0000, width: 6 } }, hero ? 1.3 : 1, 0.7);
              if (hero) {
                shake(11, 0.3);
                bossHurtFlash(Math.min(1, val / 150));
                if (feelOn) hitStopT = Math.max(hitStopT, 0.06);
              } else shake(3.5, 0.15);
            }
          }
          else if (kind === EVT_DODGE) audio.play("dodge", { x, y });
          else if (kind === EVT_REVIVE) audio.play("revive_done", { x, y });
          else if ((kind === EVT_DMG_ENEMY || kind === EVT_DMG_ENEMY_CRIT) && !arrowSpots.some((q) => Math.abs(q[1] - x) < 14 && Math.abs(q[2] - y) < 14)) hitSound("melee_hit", x, y); // 화살이 아닌 근접 타격
          else if (kind === EVT_DMG_ALLY && owner === myId) hitSound("ally_hurt", x, y);
          // 피해 숫자는 내 유닛(주인공·용병)이 관련된 것만 띄운다
          if (owner === myId && kind === EVT_DMG_ENEMY) spawnFloat(numFmt(val), x, y, { fill: 0xffffff, fontSize: 15, fontWeight: "600", stroke: { color: 0x000000, width: 3 } }, 0.8, 0);
          else if (owner === myId && kind === EVT_DMG_ENEMY_CRIT) spawnFloat(`${numFmt(val)}!`, x, y, { fill: 0xffd45d, fontSize: 25, fontWeight: "900", stroke: { color: 0x7a2e00, width: 5 } }, 1.1, 0.5);
          else if (owner === myId && kind === EVT_DMG_POISON) spawnFloat(numFmt(val), x, y, { fill: 0xc77dff, fontSize: 14, fontWeight: "700", stroke: { color: 0x2a0a40, width: 3 } }, 0.8, 0);
          else if (owner === myId && kind === EVT_DMG_POISON_ALLY) spawnFloat(`-${numFmt(val)}`, x, y, { fill: 0xc77dff, fontSize: 16, fontWeight: "700", stroke: { color: 0x2a0a40, width: 4 } }, 0.9, 0.15);
          else if (owner === myId && kind === EVT_DMG_SHIELD) spawnFloat(numFmt(val), x, y, { fill: 0x9fdcff, fontSize: 13, fontWeight: "600", stroke: { color: 0x0a1a2a, width: 3 } }, 0.6, 0);
          else if (owner === myId && kind === EVT_HEAL) spawnFloat(`+${numFmt(val)}`, x, y, { fill: 0x7dff8a, fontSize: 15, fontWeight: "700", stroke: { color: 0x0a3a14, width: 3 } }, 0.9, 0.1); // 체력 재생·흡혈: 밝은 초록
          else if (duelNow && owner !== myId && kind === EVT_DMG_ALLY) spawnFloat(numFmt(val), x, y, { fill: 0xffffff, fontSize: 15, fontWeight: "600", stroke: { color: 0x000000, width: 3 } }, 0.8, 0);
          else if (duelNow && owner !== myId && kind === EVT_DMG_POISON_ALLY) spawnFloat(numFmt(val), x, y, { fill: 0xc77dff, fontSize: 14, fontWeight: "700", stroke: { color: 0x2a0a40, width: 3 } }, 0.8, 0);
          else if (owner === myId && kind === EVT_DMG_ALLY) spawnFloat(`-${numFmt(val)}`, x, y, { fill: 0xff5a5a, fontSize: 17, fontWeight: "700", stroke: { color: 0x2a0000, width: 4 } }, 0.9, 0.15);
          else if (owner === myId && kind === EVT_DODGE) spawnFloat("회피!", x, y, { fill: 0xd8e0ee, fontSize: 18, fontWeight: "800", fontStyle: "italic", stroke: { color: 0x000000, width: 4 } }, 0.9, 0.15);
          else if (kind === EVT_PAY) {
            // 급여가 빠져나감: 주인공 머리 위에 금화 아이콘과 -금액(못 줬으면 붉은 글자로 '급여 부족')
            const paid = ang === 0;
            const label = paid ? `-${val}` : `-${val} 부족!`;
            const node = spawnFloat(label, x, y - 52, { fill: paid ? 0xffd45d : 0xff6a5a, fontSize: owner === myId ? 22 : 17, fontWeight: "900", stroke: { color: 0x3a2a00, width: 5 } }, 1.5, 0.3);
            if (node) {
              const r = owner === myId ? 11 : 9;
              let coin: Container;
              if (coinTex) {
                const cs = new Sprite(coinTex);
                cs.anchor.set(0.5);
                cs.width = r * 2.2;
                cs.height = (cs.width * coinTex.height) / coinTex.width;
                coin = cs;
              } else coin = new Graphics().circle(0, 0, r).fill(0xffd45d).stroke({ width: 2, color: 0xa87400 }).circle(0, 0, r * 0.55).stroke({ width: 1.5, color: 0xe0a020 });
              coin.position.set(-node.width / 2 - r - 3, -node.height / 2);
              node.addChild(coin);
            }
          }
          else if (kind === EVT_MERC_SKILL) {
            const type = Math.floor(val / 10);
            const n = val % 10;
            const info = MERC_SKILLS[type]?.[n - 1];
            if (info && info.kind === "active" && owner === myId) spawnFloat(info.name, x, y - 24, { fill: 0xffe27a, fontSize: 15, fontWeight: "800", stroke: { color: 0x3a2a00, width: 4 } }, 1.1, 0.4);
            const msSound = val === 22 ? "mskill_jump" : val === 24 ? "mskill_stealth" : val === 2 ? "mskill_gallop" : val === 4 ? "mskill_phantom" : val === 12 ? "spear_thrust" : val === 42 ? "mskill_leap" : val === 32 ? "mskill_bash" : val === 31 ? "mskill_thorn" : val === 52 ? "mskill_blink" : val === 44 ? "mskill_quake" : val === 25 ? "mskill_stealth_end" : val === 14 ? "mskill_lunge" : val === 34 ? "mskill_taunt" : val === 21 ? "mskill_poison" : val === 23 ? "mskill_ice" : null; // 소리는 받은 것부터 연결(나머지는 받는 대로)
            if (msSound) audio.play(msSound, { x, y });
            if (val === 53) for (const delay of [0, 1000, 2000]) setTimeout(() => audio.play("mskill_ember", { x, y }), delay); // 불씨 소리는 1초짜리라 불이 타는 3초 동안 세 번 이어 붙인다
            if (val === 4) {
              // 환영 기병대: 푸른 잔상 3줄이 앞으로 달려간다(월드 폭 140 안의 세 줄, 길이 600을 0.5초에)
              spawnGhostCavalry(x, y, ang);
            } else if (val === 53) {
              playMsk("ember", x, y, { w: Math.max(80, ang * 2.3), life: SK.emberSec, ground: true, loop: true }); // 불씨: ang = 반경(서버), 3초 동안 불꽃이 탄다
            } else {
              const d = MSK_DEF[val];
              if (d) playMsk(d.fx, x + (d.push ? Math.cos(ang) * d.push : 0), y + (d.push ? Math.sin(ang) * d.push : 0), { w: d.w, life: d.life, ax: d.ax, ground: d.ground, rot: d.rot ? ang : 0, loop: d.loop, tint: d.tint });
            }
          }
          else if (kind === EVT_QUIT) {
            const nm = UNIT_NAMES[val] ?? "용병";
            spawnFloat(`${nm} 이탈!`, x, y - 20, { fill: 0xff8f6a, fontSize: 20, fontWeight: "900", stroke: { color: 0x3a1000, width: 5 } }, 1.8, 0.4);
            spawnFloat("급여 미지급", x, y + 2, { fill: 0xffd0b8, fontSize: 13, fontWeight: "700", stroke: { color: 0x3a1000, width: 3 } }, 1.8, 0.2);
            audio.play("morale_break");
            if (owner === myId) shake(3, 0.2);
          }
          else if (owner === myId && kind === EVT_INVULN) spawnFloat("무적!", x, y, { fill: 0x9be8ff, fontSize: 18, fontWeight: "800", stroke: { color: 0x0a2a3a, width: 4 } }, 0.9, 0.15);
          if (kind === EVT_DMG_ENEMY || kind === EVT_DMG_ENEMY_CRIT) {
            const hit = nearestSprite(enemies.views, x, y, 60);
            if (hit) flashSprite(hit.sprite, kind === EVT_DMG_ENEMY_CRIT ? 0.18 : 0.12);
            if (!arrowSpots.some((q) => Math.abs(q[1] - x) < 14 && Math.abs(q[2] - y) < 14) && sparks.length < 90) {
              const big = kind === EVT_DMG_ENEMY_CRIT || val >= 40;
              const texs = big ? sparkCritTex : sparkTex;
              let spr: Sprite | undefined;
              if (texs.every((t) => t !== null)) {
                spr = new Sprite(texs[0]!);
                spr.anchor.set(0.5);
                spr.position.set(x, y - 10);
                spr.rotation = Math.random() * Math.PI * 2;
                bulletLayer.addChild(spr);
              }
              sparks.push({ x, y: y - 10, ang: Math.random() * Math.PI * 2, age: 0, big, sp: spr });
            } // 근접 타격 불꽃
            if (owner === myId) heroHitFeel(x, y, val, kind === EVT_DMG_ENEMY_CRIT);
          } else if (kind === EVT_DMG_ALLY) {
            const hit = nearestSprite(mercs.views, x, y, 45) ?? nearestSprite(players.views, x, y, 45);
            if (hit) flashSprite(hit.sprite, 0.08);
            if (owner === myId && players.views.get(myId) && Math.hypot(players.views.get(myId)!.x - x, players.views.get(myId)!.y - y) < 40) shake(Math.min(5, 2 + val / 20), 0.14); // 내 주인공이 맞음
          }
          if (kind === EVT_ARROW_HIT || kind === EVT_ENEMY_ARROW_HIT) {
            const fx = new Sprite((kind === EVT_ENEMY_ARROW_HIT ? enemyArrow : allyArrow)[4]!);
            fx.anchor.set(0.85, 0.5);
            fx.scale.set(ARROW_SCALE);
            fx.position.set(x, y);
            fx.rotation = ang;
            bulletLayer.addChild(fx);
            hitFx.push({ node: fx, age: 0 });
          } else if (bursts.length < 60 && kind < EVT_DMG_ENEMY) {
            bursts.push({ kind, x, y, ang, age: 0 });
          }
        }
        statusEl.textContent = `방 ${lobby.roomCode()} · 접속 ${msg.players.length}명 · Esc: 방 메뉴`;
      }
    };
  };
  // 키·마우스·터치 입력이 있으면 가끔 서버에 알린다(로비·대기실에서 자리를 비웠는지 판단하는 데 쓴다)
  let lastActive = 0;
  const reportActive = () => {
    const now = performance.now();
    if (now - lastActive < 20000) return;
    lastActive = now;
    if (ws && ws.readyState === WebSocket.OPEN) send({ t: "active" });
  };
  for (const ev of ["keydown", "mousedown", "mousemove", "touchstart", "wheel"]) window.addEventListener(ev, reportActive, { passive: true });
  setLoading(null); // 처음 그림을 모두 불러왔다
  connect();

  // 입력: WASD/방향키 이동, 마우스 조준, 마우스 버튼을 누르고 있으면 발사, 스페이스는 무기별 스킬, 캠프 근처에서 1~3 키로 고용
  const cycleWeapon = (dir: number) => {
    const cur = latest?.players.find((p) => p.id === myId)?.weapon;
    if (cur === undefined) return;
    send({ t: "weapon", index: (cur + dir + WEAPONS.length) % WEAPONS.length });
  };
  // --- 채팅: Enter로 열어 보내면 같은 방 모두에게 보이고, 보낸 사람 머리 위에 말풍선이 뜬다 ---
  const chatInput = document.getElementById("chatInput") as HTMLInputElement;
  const chatLog = document.getElementById("chatLog") as HTMLDivElement;
  const bubbleOf = new Map<number, { text: string; until: number }>();
  const addChat = (id: number, name: string, text: string) => {
    bubbleOf.set(id, { text, until: performance.now() + CHAT_BUBBLE_SEC * 1000 });
    const line = document.createElement("div");
    line.className = "line";
    const b = document.createElement("b");
    b.textContent = name;
    line.append(b, document.createTextNode(text)); // textContent로만 넣는다(HTML을 해석하지 않는다)
    chatLog.append(line);
    while (chatLog.childElementCount > 6) chatLog.firstElementChild?.remove();
    setTimeout(() => (line.style.opacity = "0"), 8000);
    setTimeout(() => line.remove(), 8700);
  };
  const closeChat = () => {
    chatInput.classList.remove("open");
    chatInput.blur();
    chatInput.value = "";
  };
  chatInput.addEventListener("keydown", (e) => {
    e.stopPropagation(); // 채팅 중 입력은 게임 키로 쓰지 않는다
    if (e.key === "Enter") {
      const text = chatInput.value.trim();
      if (text) send({ t: "chat", text });
      closeChat();
    } else if (e.key === "Escape") closeChat();
  });
  chatInput.addEventListener("keyup", (e) => e.stopPropagation());
  const keys = new Set<string>();
  let firing = false;
  let mouseX = app.screen.width / 2 + 1;
  let mouseY = app.screen.height / 2;
  let last = "";
  const readAim = () => Math.atan2(mouseY - app.screen.height / 2, mouseX - app.screen.width / 2);
  const pushInput = (force = false) => {
    const dx = (keys.has("d") || keys.has("arrowright") ? 1 : 0) - (keys.has("a") || keys.has("arrowleft") ? 1 : 0);
    const dy = (keys.has("s") || keys.has("arrowdown") ? 1 : 0) - (keys.has("w") || keys.has("arrowup") ? 1 : 0);
    const fire = firing; // 스페이스는 스킬이다(마우스 버튼으로만 공격한다)
    const aim = Math.round(readAim() * 100) / 100;
    const revive = keys.has("e");
    const dist = Math.round(Math.hypot(mouseX - app.screen.width / 2, mouseY - app.screen.height / 2) / 8) * 8; // 마법사 지팡이가 운석을 떨어뜨릴 거리
    const key = `${dx},${dy},${aim},${fire},${revive},${dist}`;
    if (force || key !== last) {
      last = key;
      send({ t: "input", dx, dy, aim, fire, revive, dist });
    }
  };
  // 용병 진형 모드: 기본 진형(주인공 주변을 지킨다) / 돌격 진형(대열이 앞으로 나가 더 멀리 쫓는다). V 키로 바꾼다.
  const stanceBtns = [document.getElementById("stance0")!, document.getElementById("stance1")!, document.getElementById("stance2")!, document.getElementById("stance3")!, document.getElementById("stance4")!];
  const setStance = (v: number) => send({ t: "stance", v, types: typesField() });
  // 지점 방어: 버튼을 누르면 지점 지정 모드(다음 클릭한 곳을 지킨다), T 키는 마우스 위치를 바로 지킨다
  let pickingHold = false;
  const endPickHold = () => {
    pickingHold = false;
    app.canvas.style.cursor = "";
  };
  const holdAtMouse = () => {
    const me = latest?.players.find((p) => p.id === myId);
    if (me) send({ t: "hold", x: me.x + mouseX - app.screen.width / 2, y: me.y + mouseY - app.screen.height / 2, types: typesField() });
  };
  stanceBtns.forEach(
    (b, i) =>
      (b.onclick = () => {
        if (i !== 2) return setStance(i);
        pickingHold = true;
        app.canvas.style.cursor = "crosshair";
        toast.text = "지킬 지점을 클릭하세요 (Esc 취소)";
        toastLeft = 4;
      }),
  );
  let spectating = false; // 쓰러진 동안 동료를 따라가며 구경한다
  let freeCamX = 0; // 용병전 자유 시야의 화면 중심
  let freeCamY = 0;
  let freeCamWas = false;
  let specIndex = 0;
  let specCount = 0; // 지금 구경할 수 있는 살아 있는 동료 수(관전 중에 매 프레임 갱신)
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (cmdWheel.isOpen() || buyHeld || rmb) {
        cancelRmb();
        buyHeld = false;
      } else if (orderMarks.length > 0 && !pickingHold && !formations.isOpen()) clearMarks();
      else if (pickingHold) endPickHold();
      else if (formations.isOpen()) formations.close();
      else lobby.toggleRoomPanel();
      return;
    }
    if (lobby.blocksGameInput()) return;
    if (e.key === "Enter" && !e.repeat && lobby.inRoom() && (e.target as HTMLElement | null)?.tagName !== "INPUT") {
      e.preventDefault();
      keys.clear();
      pushInput();
      chatInput.classList.add("open");
      chatInput.focus();
      return;
    }
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === "INPUT" || tag === "SELECT") return; // 이름·간격 입력 중에는 게임 키로 쓰지 않는다
    const k = e.key.toLowerCase();
    if (e.key === "F9" && !e.repeat) {
      // 개발용: AI가 노리는 목표(초록 = 용병, 빨강 = 적), 돌아가는 길(하늘색), 막혀 헤매는 곳(노란 점), 위험 구역(주황 원)을 그린다
      e.preventDefault();
      dbgOn = !dbgOn;
      send({ t: "debug", on: dbgOn });
      if (!dbgOn) dbgG.clear();
      return;
    }
    // F1 기본 · F2 수비(지금 주인공이 서 있는 곳에 깃발을 꽂는다) · F3 돌격 · F4 호위 · F5 산개
    if (/^F[1-5]$/.test(e.key) && !e.repeat) {
      e.preventDefault();
      const me = latest?.players.find((p) => p.id === myId);
      if (e.key === "F1") setStance(0);
      else if (e.key === "F2") {
        if (me) send({ t: "hold", x: me.x, y: me.y, types: typesField() });
      } else if (e.key === "F3") setStance(1);
      else if (e.key === "F4") setStance(3);
      else if (e.key === "F5") setStance(4); // 산개(F5는 브라우저 새로고침 키라 preventDefault로 막는다)
      return;
    }
    // 스페이스: 살아 있으면 지금 든 무기의 스킬(쿨타임은 무기를 바꿔도 공유). 쓰러져 있으면 아래의 관전 전환.
    const duelSpectator = (): boolean => {
      const t = latest?.g?.phase === "tournament" ? latest.g.tour : null;
      return !!t && myId !== t.a && myId !== t.b; // 토너먼트에서 선수가 아니면 구경만 한다(쓰러졌을 때와 같은 방식)
    };
    if (e.key === " " && !latest?.players.find((p) => p.id === myId)?.down && !duelSpectator()) {
      e.preventDefault();
      if (!e.repeat) send({ t: "skill" });
      return;
    }
    // 쓰러져 있을 때 스페이스: 관전 시작/끝, 관전 중 Tab(또는 ←/→): 다음 동료 보기
    if (!e.repeat && (latest?.players.find((p) => p.id === myId)?.down || duelSpectator())) {
      if (e.key === " ") {
        // 첫 스페이스는 관전 시작, 이어서 누를 때마다 다음 동료, 마지막 동료 다음에는 관전이 끝난다
        if (!spectating) {
          spectating = true;
          specIndex = 0;
        } else specIndex++;
        e.preventDefault();
      } else if (spectating && (e.key === "Tab" || e.key === "ArrowRight" || e.key === "ArrowLeft")) {
        specIndex = specCount > 0 ? (specIndex + (e.key === "ArrowLeft" ? -1 : 1) + specCount) % specCount : 0;
        e.preventDefault();
      }
    }
    if (k === "n" && !e.repeat) {
      showNames = !showNames;
      return;
    }
    if (k === "u" && !e.repeat) {
      mercPanel.toggle();
      return;
    }
    if (k === "g" && !e.repeat) {
      miniOn = !miniOn;
      try {
        localStorage.setItem("mercenary.minimap", miniOn ? "1" : "0");
      } catch {
        /* 저장소를 못 써도 켜고 끌 수는 있다 */
      }
      return;
    }
    if (k === "v" && !e.repeat) {
      const cur = selectedStance(latest?.players.find((p) => p.id === myId));
      setStance(cur === 0 ? 2 : cur === 2 ? 1 : cur === 1 ? 3 : cur === 3 ? 4 : 0); // 기본 → 수비(마지막으로 정한 지점) → 돌격 → 호위 → 산개 → 기본
      return;
    }
    if (k === "t" && !e.repeat) {
      holdAtMouse(); // 마우스가 가리키는 지점을 지키게 한다
      return;
    }
    if (k === "r" && !e.repeat) {
      const mine = latest?.players.find((p) => p.id === myId);
      if (mine && mine.offer.length === 0) {
        send({ t: "reload" }); // 카드 선택이 없으면 R은 활의 전통 채우기
        return;
      }
      if (mine && mine.offer.length > 0 && mine.rerolls > 0) audio.play("card_reroll");
      send({ t: "reroll" });
      return;
    }
    if (k === "b" && !e.repeat) {
      formations.toggle();
      return;
    }
    if (formations.isOpen()) return; // 편성 화면에서는 게임 조작을 받지 않는다
    if (!e.repeat && k === "q") cycleWeapon(1);
    if (!e.repeat && (k === "z" || k === "x" || k === "c")) {
      if (performance.now() - lastCardPickAt < 300) return; // 카드를 연달아 누르면 두 번째가 다른 줄을 고르지 않게 0.3초 간격을 둔다
      lastCardPickAt = performance.now();
      const mineP = latest?.players.find((p) => p.id === myId);
      const offerNow = mineP?.offer ?? [];
      const heroLeft = offerNow.length === 6 && offerNow.slice(0, 3).some((v) => v >= 0);
      const idx = "zxc".indexOf(k) + (offerNow.length === 6 && !heroLeft ? 3 : 0); // 두 줄 선택: Z/X/C는 주인공 줄부터, 그 줄을 고르면 용병 줄에 쓰인다
      const offered = mineP?.offer[idx];
      if (offered !== undefined && offered >= 0) audio.play(CARDS[offered]?.category === 3 ? "legend_card" : "card_pick");
      send({ t: "pick", index: idx });
    }
    if (k === "m" && !e.repeat) audio.toggleMute();
    // 숫자 키: 병종마다 고정 번호(1 기병·2 창병·3 궁병·4 검방병·5 둔기병·6 마법사). 캠프 곁에서는 그 병종을 고용하고, 아니면 그 병종을 선택한다. `은 모든 병종.
    // (고정 번호는 고용 휠의 번호와 같다: 1 기병 · 2 창병 · 3 궁병 · 4 검방병 · 5 둔기병 · 6 마법사, ` = 모든 병종)
    const dig = /^Digit([1-6])$/.exec(e.code);
    const allKey = e.code === "Backquote";
    if ((dig || allKey) && !e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey) {
      const ty = dig ? Number(dig[1]) - 1 : -1; // 병종 번호(전체는 -1)
      if (e.shiftKey) {
        if (nearCampId >= 0 && ty >= 0) send({ t: "dismiss", type: ty });
      } else {
        const slot = nearCampId >= 0 && ty >= 0 ? nearCampOffers.findIndex((code) => decodeOffer(code).type === ty) : -1;
        if (slot >= 0) send({ t: "buy", camp: nearCampId, slot });
        else {
          selMask = ty < 0 ? ALL_MASK : 1 << ty;
          toast.text = `선택: ${ty < 0 ? "모든 병종" : UNIT_NAMES[ty]} (우클릭 지시 · F1~F5 진형)`;
          toastLeft = 1.6;
        }
      }
    }
    keys.add(k);
    pushInput();
  });
  // 명령: 우클릭 = 이동. 우클릭을 끌면 명령 휠(가운데 이동 · 위 공격 · 오른쪽 돌파 · 아래 수비 · 왼쪽 포위)이 뜨고, 떼면 고른 명령이 내려간다.
  // Alt를 누른 채 내리면 연속 명령(진행 중인 지시가 끝난 뒤 이어서 실행). 선택한 병종(1~7)에게만 내린다.
  type CmdKind = "move" | "attack" | "hold" | "break" | "encircle";
  const CMD_COLOR: Record<CmdKind, number> = { move: 0xffe08a, attack: 0xff6a5a, hold: 0x7ec8ff, break: 0xff9a3c, encircle: 0xc99aff };
  const CMD_NAME: Record<CmdKind, string> = { move: "이동", attack: "공격", hold: "수비", break: "돌파", encircle: "포위" };
  let markerTourSeen = false; // 지난 프레임에 토너먼트 중이었다
  const cmdWheel = createWheel(125);
  const buyWheel = createWheel(150);
  let orderMarks: { x: number; y: number; kind: CmdKind; t0: number }[] = []; // 내가 내린 명령 지점(연속 명령이면 순서대로 이어서 그린다)
  const markG = new Graphics();
  const MARK_MAX = 8;
  const markLabels = Array.from({ length: MARK_MAX }, () => {
    const t = new Text({ text: "", style: { fill: 0xffffff, fontSize: 13, fontWeight: "bold", stroke: { color: 0x000000, width: 3 } } });
    t.anchor.set(0.5, 1);
    t.visible = false;
    return t;
  });
  world.addChild(markG, ...markLabels);
  const clearMarks = () => {
    orderMarks = [];
    markG.clear();
    for (const t of markLabels) t.visible = false;
  };
  /** 지금 화면에서 가리킨 월드 좌표(카메라가 어디를 보든 관전 중에도) */
  const worldAt = (): { x: number; y: number } => ({ x: mouseX - world.x, y: mouseY - world.y });
  const issueCmd = (kind: CmdKind, wx: number, wy: number, queue: boolean) => {
    if (!latest?.players.some((p) => p.id === myId)) return;
    const tf = typesField();
    const mask = selMask;
    const q = queue || undefined;
    if (kind === "move" || kind === "attack") {
      if ((mask & 1) !== 0) audio.play("cavalry_charge");
      send({ t: "order", x: wx, y: wy, types: tf, kind, queue: q });
    } else if (kind === "hold") send({ t: "hold", x: wx, y: wy, types: tf, queue: q });
    else {
      // 돌파(기병: 진형 파괴) · 포위(기병: 후방 공격). 기병이 아닌 병종은 그 지점 둘레의 적을 공격한다
      if ((mask & 1) !== 0) {
        audio.play("cavalry_charge");
        send({ t: "cavOrder", mode: kind === "break" ? "sweep" : "rear", x: wx, y: wy, queue: q });
      }
      const rest = mask & ~1;
      if (rest) send({ t: "order", x: wx, y: wy, types: rest, kind: "attack", queue: q });
    }
    if (!queue) orderMarks = [];
    if (orderMarks.length >= MARK_MAX) orderMarks.shift();
    orderMarks.push({ x: wx, y: wy, kind, t0: performance.now() });
    toast.text = `${queue ? "연속 " : ""}${CMD_NAME[kind]}${queue ? ` (${orderMarks.length}번째)` : ""}`;
    toastLeft = 1.4;
  };
  const issueAtMouse = (kind: CmdKind, queue = false) => {
    const w = worldAt();
    issueCmd(kind, w.x, w.y, queue);
  };
  // 용병 고용 휠: 캠프 곁에 가면 주인공 둘레에 옅고 작게 떠 있다(번호 키 1~6으로 바로 고용할 수 있다). F를 누르고 있는 동안에는 선명해지고,
  // 마우스를 주인공에서 본 방향으로 두었다가 F를 떼면 그 조각의 병종을 고용한다(가운데에서 떼면 취소). 기병·창병·궁병·검방병·둔기병·마법사가 위에서 시계 방향.
  // 캠프가 파는 3종은 켜지고 나머지 3종은 꺼진다.
  const BUY_IDLE_ALPHA = 0.3; // 평소(고르지 않을 때) 투명도: 화면을 가리지 않게 옅고 작게 보여 준다
  const BUY_IDLE_SCALE = 0.62;
  let buyHeld = false; // F를 누르고 있다
  let buySig = "";
  const buyItems = (): WheelItem[] =>
    UNIT_TYPES.map((t, i) => {
      const slot = nearCampOffers.findIndex((code) => decodeOffer(code).type === t);
      const on = slot >= 0;
      const ok = on && !!nearCampOk[slot];
      const tier = on ? decodeOffer(nearCampOffers[slot]!).tier : 0;
      return {
        key: on ? String(slot) : `off${t}`,
        label: UNIT_NAMES[t]!,
        badge: String(t + 1),
        sub: on ? `${tier > 0 ? "★".repeat(tier) + " " : ""}${nearCampPrices[slot]}G${ok ? "" : ` ${nearCampWhy[slot] ?? "부족"}`}` : "없음",
        angle: i * 60,
        enabled: on,
        color: on ? (ok ? "#e0c05d" : "#c0645a") : undefined,
        note: on ? nearCampNote[slot] : undefined,
      };
    });
  /** 주인공이 화면에서 있는 자리(휠의 중심) */
  const heroScreen = (): { x: number; y: number } => {
    const r = app.canvas.getBoundingClientRect();
    const me = latest?.players.find((p) => p.id === myId);
    return { x: r.left + (me ? me.x + world.x : r.width / 2), y: r.top + (me ? me.y + world.y : r.height / 2) };
  };
  /** 매 프레임: 캠프 곁이면 휠을 주인공 둘레에 띄우고(내용이 바뀔 때만 다시 그린다), 멀어지면 닫는다 */
  const syncBuyWheel = () => {
    if (nearCampId < 0 || nearCampOffers.length === 0) {
      if (buyWheel.isOpen()) buyWheel.hide();
      buyHeld = false;
      buySig = "";
      return;
    }
    const items = buyItems();
    const sig = items.map((i) => `${i.key}|${i.sub}|${i.enabled}`).join(",");
    const pos = heroScreen();
    if (!buyWheel.isOpen() || sig !== buySig) {
      buyWheel.show(pos.x, pos.y, items, { label: "취소", sub: "가운데에서 떼기" });
      buySig = sig;
    } else buyWheel.moveTo(pos.x, pos.y);
    buyWheel.setLook(buyHeld ? 1 : BUY_IDLE_ALPHA, buyHeld ? 1 : BUY_IDLE_SCALE);
    if (!buyHeld) buyWheel.clear();
  };
  const openBuyWheel = () => {
    if (buyHeld) return;
    if (nearCampId < 0) {
      toast.text = "캠프 곁에서만 고용할 수 있습니다";
      toastLeft = 1.6;
      return;
    }
    buyHeld = true;
    buyWheel.point(clientX, clientY);
  };
  const closeBuyWheel = () => {
    if (!buyHeld) return;
    const k = buyWheel.current();
    buyHeld = false;
    buyWheel.clear();
    if (k !== null && /^\d+$/.test(k) && nearCampId >= 0) send({ t: "buy", camp: nearCampId, slot: Number(k) });
  };
  window.addEventListener("keyup", (e) => {
    if (e.key.toLowerCase() === "f" || e.code === "KeyF") closeBuyWheel(); // 한글 입력 상태에서는 e.key가 ㄹ로 와서 물리 키(KeyF)도 본다
  });
  window.addEventListener("blur", () => {
    buyHeld = false;
    cancelRmb();
  });
  const CMD_WHEEL: WheelItem[] = [
    { key: "attack", label: "공격", sub: "적 무리", angle: 0, enabled: true, color: "#ff6a5a" },
    { key: "break", label: "돌파", sub: "진형 파괴", angle: 90, enabled: true, color: "#ff9a3c" },
    { key: "hold", label: "수비", sub: "지점 방어", angle: 180, enabled: true, color: "#7ec8ff" },
    { key: "encircle", label: "포위", sub: "후방 공격", angle: 270, enabled: true, color: "#c99aff" },
  ];
  let rmb: { cx: number; cy: number; wx: number; wy: number } | null = null; // 우클릭을 누른 자리(화면 CSS 좌표, 월드 좌표)
  let clientX = 0;
  let clientY = 0;
  const RMB_DRAG_PX = 16;
  const cancelRmb = () => {
    rmb = null;
    if (cmdWheel.isOpen()) cmdWheel.hide();
  };
  window.addEventListener("keydown", (e) => {
    const tag = (document.activeElement as HTMLElement | null)?.tagName;
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || myId < 0 || lobby.blocksGameInput() || formations.isOpen()) return;
    const k = e.key.toLowerCase();
    if (k === "o") {
      murmurOn = !murmurOn;
      toast.text = murmurOn ? "용병 혼잣말 켬 (O)" : "용병 혼잣말 끔 (O)";
      toastLeft = 1.8;
    } else if (k === "f" || e.code === "KeyF") openBuyWheel();
    else if (k === "e") issueAtMouse("move");
    else if (k === "y") issueAtMouse("attack");
    else if (k === "h") issueAtMouse("hold");
  });
  // Tab: 누르고 있는 동안 지금까지 고른 카드를 영웅 · 병종별 표로 보여 준다
  const cardTable = document.getElementById("cardTable")!;
  let cardTabOpen = false;
  let cardTabTimer = 0;
  const renderCards = (picks: number[]) => {
    if (!cardTabOpen) return;
    const sum = summarizePicks(picks);
    cardTable.replaceChildren();
    const h = document.createElement("h2");
    h.textContent = "고른 카드";
    const hs = document.createElement("span");
    hs.textContent = `${sum.count}장 · Tab을 누르는 동안 표시`;
    h.append(hs);
    cardTable.append(h);
    if (sum.count === 0) {
      const e = document.createElement("div");
      e.className = "empty";
      e.textContent = "아직 고른 카드가 없습니다. 레벨업하면 카드를 고를 수 있습니다.";
      cardTable.append(e);
      return;
    }
    const table = document.createElement("table");
    const head = document.createElement("tr");
    for (const c of ["", ...SUMMARY_COLUMNS]) {
      const th = document.createElement("th");
      th.textContent = c;
      head.append(th);
    }
    table.append(head);
    for (const r of sum.rows) {
      const tr = document.createElement("tr");
      const label = document.createElement("td");
      label.textContent = r.label;
      tr.append(label);
      for (const cell of r.cells) {
        const td = document.createElement("td");
        td.textContent = cell || "·";
        td.className = cell ? "has" : "dim";
        tr.append(td);
      }
      table.append(tr);
    }
    if (sum.legends.some((l) => l.length > 0)) {
      const tr = document.createElement("tr");
      tr.className = "legend";
      const label = document.createElement("td");
      label.textContent = "전설";
      tr.append(label);
      for (const l of sum.legends) {
        const td = document.createElement("td");
        td.textContent = l.join(", ") || "·";
        if (l.length === 0) td.className = "dim";
        tr.append(td);
      }
      table.append(tr);
    }
    cardTable.append(table);
    if (sum.extras.length > 0) {
      const ex = document.createElement("div");
      ex.className = "extras";
      for (const x of sum.extras) {
        const s = document.createElement("span");
        const b = document.createElement("b");
        b.textContent = x.label;
        s.append(b, x.text);
        ex.append(s);
      }
      cardTable.append(ex);
    }
  };
  const closeCardTab = () => {
    cardTabOpen = false;
    cardTable.classList.remove("open");
    clearInterval(cardTabTimer);
  };
  window.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const tag = (document.activeElement as HTMLElement | null)?.tagName;
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || myId < 0 || spectating || lobby.blocksGameInput()) return; // 쓰러져 관전 중에는 Tab이 다음 동료 보기다
    e.preventDefault();
    if (cardTabOpen) return;
    cardTabOpen = true;
    cardTable.classList.add("open");
    send({ t: "cards" });
    cardTabTimer = window.setInterval(() => send({ t: "cards" }), 1000);
  });
  window.addEventListener("keyup", (e) => {
    if (e.key === "Tab") closeCardTab();
  });
  window.addEventListener("blur", closeCardTab);
  const say = (text: string, sec = 2.5) => {
    toast.text = text;
    toastLeft = sec;
  };
  window.addEventListener("keyup", (e) => (keys.delete(e.key.toLowerCase()), pushInput()));
  window.addEventListener("blur", () => ((keys.clear(), (firing = false)), pushInput()));
  app.canvas.addEventListener("pointermove", (e) => ((mouseX = e.offsetX), (mouseY = e.offsetY), pushInput()));
  window.addEventListener("pointermove", (e) => {
    clientX = e.clientX;
    clientY = e.clientY;
    if (rmb && !cmdWheel.isOpen() && Math.hypot(clientX - rmb.cx, clientY - rmb.cy) > RMB_DRAG_PX) cmdWheel.show(rmb.cx, rmb.cy, CMD_WHEEL, { label: "이동", sub: "우클릭" }); // 조금이라도 끌면 명령 휠이 뜬다
    if (cmdWheel.isOpen()) cmdWheel.point(clientX, clientY);
    if (buyHeld) buyWheel.point(clientX, clientY);
  });
  app.canvas.addEventListener("pointerdown", (e) => {
    mouseX = e.offsetX;
    mouseY = e.offsetY;
    if (e.button === 2) {
      // 우클릭: 그냥 떼면 그 지점으로 이동. 끌면 명령 휠이 뜨고 떼는 방향의 명령(가운데 이동 · 위 공격 · 오른쪽 돌파 · 아래 수비 · 왼쪽 포위)을 내린다.
      if (latest?.players.some((p) => p.id === myId)) rmb = { cx: e.clientX, cy: e.clientY, wx: mouseX - world.x, wy: mouseY - world.y };
      return;
    }
    if (pickingHold) {
      holdAtMouse();
      endPickHold();
      return;
    }
    firing = true;
    pushInput();
  });
  window.addEventListener("pointerup", (e) => {
    if (e.button === 2 && rmb) {
      const pick = cmdWheel.isOpen() ? cmdWheel.hide() : WHEEL_CENTER; // 끌지 않았으면 이동
      const r = rmb;
      rmb = null;
      if (pick && pick !== "") issueCmd(pick === WHEEL_CENTER ? "move" : (pick as CmdKind), r.wx, r.wy, e.altKey);
      return;
    }
    firing = false;
    pushInput();
  });
  // Alt를 눌렀다 떼면 브라우저 메뉴가 잡히는 일이 있어, 게임 중에는 Alt 단독 입력을 막는다
  window.addEventListener("keyup", (e) => {
    if (e.key === "Alt" && myId >= 0 && !lobby.blocksGameInput()) e.preventDefault();
  });
  app.canvas.addEventListener("contextmenu", (e) => e.preventDefault());
  app.canvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      if (e.deltaY !== 0) cycleWeapon(e.deltaY > 0 ? 1 : -1);
    },
    { passive: false },
  );
  setInterval(() => pushInput(true), 1000 / TICK_RATE);

  /** 공격 예고(부채꼴 또는 직선). 진행될수록 진해지고, 끝나는 순간 판정이 일어난다. */
  /** 창 찌르기 범위(앞으로 뻗은 직사각형. 폭 상수가 다르면 사다리꼴) */
  const drawSpearBox = (x: number, y: number, ang: number, reach: number, widthMult: number, color: number, alpha: number, cav = false) => {
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const nearW = cav ? TUNE.CAV_HALF_WIDTH * widthMult : spearHalfWidth(0, reach, widthMult);
    const farW = cav ? nearW : spearHalfWidth(reach, reach, widthMult);
    fxLayer
      .poly([x - s * nearW, y + c * nearW, x + c * reach - s * farW, y + s * reach + c * farW, x + c * reach + s * farW, y + s * reach - c * farW, x + s * nearW, y - c * nearW])
      .fill({ color, alpha });
  };
  const drawTelegraph = (x: number, y: number, ang: number, reach: number, arc: number, ranged: boolean, prog: number, color: number, boxType = -1, boxMult?: number) => {
    if (boxType >= 0) {
      drawSpearBox(x, y, ang, reach, boxMult ?? boxWidthMult(boxType, arc), color, 0.1 + 0.35 * prog, boxType === 0);
      return;
    }
    if (ranged) {
      fxLayer
        .moveTo(x, y)
        .lineTo(x + Math.cos(ang) * 110, y + Math.sin(ang) * 110)
        .stroke({ width: 2 + prog * 2, color, alpha: 0.25 + 0.45 * prog });
      return;
    }
    fxLayer
      .moveTo(x, y)
      .arc(x, y, reach, ang - arc, ang + arc)
      .closePath()
      .fill({ color, alpha: 0.1 + 0.35 * prog });
  };

  /** 토너먼트 화면(HTML): 위쪽 대진 배너, 오른쪽 대진표, 가운데 큰 안내 */
  const renderTournament = (gi: GameInfo | undefined, me: number) => {
    const tour = gi?.phase === "tournament" ? gi.tour : null;
    if (!tour) {
      tourBannerEl.style.display = tourBracketEl.style.display = tourBigEl.style.display = "none";
      return;
    }
    const fighter = me === tour.a || me === tour.b;
    const sa = teamSide(tour.a) ?? "red";
    const sb = teamSide(tour.b) ?? "blue";
    const tag = (side: "red" | "blue", id: number) => (id === me ? `${side === "blue" ? "파랑" : "빨강"} · 나` : side === "red" ? "빨강" : "파랑");
    const nm = (name: string, side: "red" | "blue", id: number) => `<span style="color:${TEAM_CSS[side]}">${esc(name)}</span> <small style="color:${TEAM_CSS[side]}">(${tag(side, id)})</small>`;
    tourBannerEl.style.display = tourBracketEl.style.display = "block";
    const modeName = TOUR_MODE_NAMES[tour.mode] ?? "";
    const multi = tour.games > 1;
    const pointsNow = TOUR_POINTS[tour.mode] ?? 0;
    // 한 판의 이름: 3스테이지 일기토 · 6스테이지 용병전 · 9스테이지 단체전 · 10스테이지는 세 판(점수 3:3:4)
    const gameLabel = `${esc(modeName)}${multi ? ` (${tour.game + 1}/${tour.games}판 · ${pointsNow}점)` : ""}`;
    const rule = tour.mode === TOUR_DUEL ? "주인공이 쓰러지면 패배(용병은 구경)" : tour.mode === TOUR_MERCS ? "용병이 모두 쓰러지면 패배(주인공은 구경)" : "주인공이 쓰러지면 패배";
    tourBannerEl.innerHTML =
      `<div class="tt">토너먼트 · ${esc(tour.title)} · ${gameLabel}${multi ? ` · 점수 ${tour.pts[0]} : ${tour.pts[1]}` : ""}</div>` +
      `<div class="vs"><div class="side"><div class="nm">${nm(tour.an, sa, tour.a)}</div><div class="pct">${tour.ha}%</div><div class="bar"><div style="width:${tour.ha}%;background:${TEAM_CSS[sa]}"></div></div></div>` +
      `<span>VS</span><div class="side"><div class="nm">${nm(tour.bn, sb, tour.b)}</div><div class="pct">${tour.hb}%</div><div class="bar b"><div style="width:${tour.hb}%;background:${TEAM_CSS[sb]}"></div></div></div></div>` +
      `<div class="tm">${tour.step === "fight" ? `남은 시간 ${tour.t}초 · ${rule} · 시간 초과 판정(평균 전력) ${tour.sa} : ${tour.sb}` : tour.step === "outro" ? "경기 종료" : tour.step === "end" ? "토너먼트 종료" : fighter ? "선수 입장" : "관전 중"}</div>`;
    let html = "<h3>대진표</h3>";
    tour.rounds.forEach((r, ri) => {
      html += `<div class="rt">${esc(r.title)}</div>`;
      r.matches.forEach((m, mi) => {
        const now = tour.now[0] === ri && tour.now[1] === mi && tour.step !== "end";
        const cls = (side: 1 | 2) => (m.w === 0 ? "" : m.w === side ? "w" : "l");
        html += `<div class="mt${now ? " now" : ""}"><span class="${cls(1)}">${esc(m.a || "-")}</span><span class="${cls(2)}">${esc(m.b || (m.a ? "부전승" : "-"))}</span></div>`;
      });
    });
    tourBracketEl.innerHTML = html;
    let big = "";
    if (tour.step === "intro") {
      big = `<div class="a">${esc(tour.title)} · ${gameLabel}</div><div class="b"><span style="color:${TEAM_CSS[sa]}">${esc(tour.an)}</span> vs <span style="color:${TEAM_CSS[sb]}">${esc(tour.bn)}</span></div><div class="c">${fighter ? "준비하세요! 당신은 파랑, 상대는 빨강입니다" : "관전 중입니다 · 빨강 대 파랑"} ${tour.t}</div>`;
    } else if (tour.step === "fight" && tour.t >= TUNE.TOURNAMENT_MATCH_SEC - 1.5) {
      big = `<div class="b">시작!</div>`;
    } else if (tour.step === "outro") {
      const mv = tour.mvp;
      const mvLine = mv
        ? `<div class="c" style="color:#ffd45d">★ MVP: <span style="color:${TEAM_CSS[mv.owner === tour.a ? sa : sb]}">${esc(mv.owner === tour.a ? tour.an : tour.bn)}</span>의 ${mv.num}번 ${esc(mercName(mv.nameId))} (${esc(tierName(mv.type, mv.tier))}) · 기여 ${mv.score}</div><div class="c" style="font-size:15px;color:#e6e9f0">준 피해 ${mv.dealt}${mv.blocked > 0 ? ` · 막은 피해 ${mv.blocked}` : ""}${mv.special > 0 ? ` · 특기 ${mv.special}` : ""} · 처치 ${mv.kills}${mv.assists > 0 ? ` · 어시스트 ${mv.assists}` : ""}</div>`
        : "";
      big = `<div class="a">${esc(tour.title)} · ${esc(modeName)}</div><div class="b">승자: ${esc(tour.winner)}</div>${mvLine}${multi ? `<div class="c">점수 ${tour.pts[0]} : ${tour.pts[1]}${tour.game + 1 < tour.games ? " · 다음 판 준비" : ""}</div>` : ""}`;
    } else if (tour.step === "end") {
      big = `<div class="a">토너먼트 우승</div><div class="b">${esc(tour.champion)}</div><div class="c">상금과 경험치를 받았습니다</div>`;
    }
    tourBigEl.innerHTML = big;
    tourBigEl.style.display = big ? "block" : "none";
  };

  const pct = (v: number) => `${Math.round(v * 100)}%`;
  const updateStats = (p: { hs?: number[]; weapon: number; luck: number }) => {
    const h = p.hs ?? [];
    if (h.length < 12) return;
    statsWeapon.text = `${WEAPONS[p.weapon]?.name ?? ""} 기준`;
    const items: [string, string][] = [
      ["공격력", String(h[0])],
      ["공격 속도", `${h[1]}/초`],
      ["사거리", String(h[2])],
      ["치명타", `${pct(h[3]!)} ×${h[4]}`],
      ["관통", String(h[5])],
      ["발사 수", String(h[12] ?? 1)],
      ["범위", `+${pct((h[6] ?? 1) - 1)}`],
      ["방어력", pct(h[8]!)],
      ["회피", pct(h[9]!)],
      ["재생", `${h[10]}%/초`],
      ["이동 속도", String(h[11])],
      ["넉백", String(h[7])],
      ["행운", `+${pct(p.luck)}`],
      ["흡혈", pct(h[13] ?? 0)],
    ];
    items.forEach(([label, value], i) => {
      statLabels[i]!.text = label;
      statValues[i]!.text = value;
    });
  };
  const miniColor = (owner: number) => ownerColor(owner);
  const drawMinimap = (dt: number) => {
    const st = latest;
    mini.visible = miniOn && !!st;
    if (!st) return;
    const ox = 10;
    const oy = 30 + hudH + 8; // 왼쪽 위 상태 상자 바로 아래, 폭은 같게
    // 아래쪽 능력치 상자와 조작 막대를 뺀 남은 높이만큼(최대 폭과 같은 정사각형)
    const avail = app.screen.height - oy - 8 - STATS_H - 112;
    const S = Math.min(MINI_W, avail);
    mini.visible = miniOn && !!st && S >= 110;
    if (!mini.visible) return;
    const offX = (MINI_W - S) / 2;
    mini.position.set(ox, oy);
    const sx = (x: number) => offX + ((x + WORLD_SIZE / 2) / WORLD_SIZE) * S;
    const sy = (y: number) => ((y + WORLD_SIZE / 2) / WORLD_SIZE) * S;
    // 방금 쓰러진 아군을 찾아 깜빡임을 만든다(토너먼트에서는 쓰러지는 것이 정상이라 제외)
    const duel = st.g?.phase === "tournament";
    const seen = new Set<string>();
    for (const p of st.players) {
      const key = `p${p.id}`;
      seen.add(key);
      if (p.down && wasDown.get(key) === false && !duel) deathFlashes.push({ x: p.x, y: p.y, age: 0, hero: true });
      wasDown.set(key, p.down);
    }
    for (const w of st.mercs) {
      const key = `m${w[0]}`;
      seen.add(key);
      const down = w[8] > 0;
      if (down && wasDown.get(key) === false && !duel) deathFlashes.push({ x: w[1], y: w[2], age: 0, hero: false });
      wasDown.set(key, down);
    }
    for (const k of [...wasDown.keys()]) if (!seen.has(k)) wasDown.delete(k);
    for (let i = deathFlashes.length - 1; i >= 0; i--) {
      deathFlashes[i]!.age += dt;
      if (deathFlashes[i]!.age > MINI_FLASH_SEC) deathFlashes.splice(i, 1);
    }

    const g = miniG;
    g.clear();
    g.roundRect(0, 0, MINI_W, S, 12).fill({ color: 0x0b0d12, alpha: 0.78 }).stroke({ width: 2, color: 0x59627a });
    g.rect(offX, 1, S, S - 2).stroke({ width: 1, color: 0xffffff, alpha: 0.1 });
    // 격자(위치 감각용)
    for (let i = 1; i < 4; i++) {
      g.moveTo(offX + (S * i) / 4, 2).lineTo(offX + (S * i) / 4, S - 2).stroke({ width: 1, color: 0xffffff, alpha: 0.06 });
      g.moveTo(offX + 2, (S * i) / 4).lineTo(offX + S - 2, (S * i) / 4).stroke({ width: 1, color: 0xffffff, alpha: 0.06 });
    }
    if (duel) g.circle(sx(0), sy(0), (TOURNAMENT_ARENA_RADIUS / WORLD_SIZE) * S).stroke({ width: 1.5, color: 0xe0c05d, alpha: 0.8 });
    // 지형: 고지대는 갈색 타원, 바위·폐허는 회색 점
    if (terrain) {
      for (const p of terrain.plateaus) if (terrain.liveObj(p.obj)) for (const t of p.tops) g.ellipse(sx(t.x), sy(t.y), Math.max(1.5, (t.rx / WORLD_SIZE) * S), Math.max(1, (t.ry / WORLD_SIZE) * S)).fill({ color: 0x8a6b3a, alpha: 0.55 });
      for (const c of terrain.solids) if (terrain.liveObj(c.obj)) g.circle(sx(c.x), sy(c.y), Math.max(0.8, (c.r / WORLD_SIZE) * S)).fill({ color: c.arrow ? 0x9aa0a8 : 0x3f6b38, alpha: 0.8 });
    }
    // 공성전: 성(성벽 테두리·성문·모서리 탑). 드러난 정도만큼 서서히 나타난다
    const sgm = st.g?.siege;
    if (sgm?.hall) {
      g.rect(sx(HALL.cx - HALL.hw), sy(HALL.cy - HALL.hh), (HALL.hw * 2 / WORLD_SIZE) * S, (HALL.hh * 2 / WORLD_SIZE) * S).fill({ color: 0x6b6477, alpha: 0.3 }).stroke({ width: 2.2, color: 0xd5d9e6, alpha: 0.95 });
    } else if (sgm && sgm.reveal > 0) {
      const rv = sgm.reveal / 100;
      const cx0 = sx(SIEGE.cx - RING.ex);
      const cx1 = sx(SIEGE.cx + RING.ex);
      const cy0 = sy(RING.north);
      const cy1 = sy(RING.south);
      g.rect(cx0, cy0, cx1 - cx0, cy1 - cy0).fill({ color: 0x8b8f9f, alpha: 0.22 * rv }).stroke({ width: 2.2, color: 0xd5d9e6, alpha: 0.95 * rv });
      for (const [tx, ty] of [[cx0, cy0], [cx1, cy0], [cx0, cy1], [cx1, cy1]] as const) g.circle(tx, ty, 3).fill({ color: 0xb85a4a, alpha: rv }).stroke({ width: 1, color: 0x1a0c08, alpha: rv });
      const gx0 = sx(GATE_X - SIEGE.gateHalf);
      const gx1 = sx(GATE_X + SIEGE.gateHalf);
      g.rect(gx0, cy1 - 1.8, gx1 - gx0, 3.6).fill(sgm.open ? 0x6fe08a : sgm.sortie ? 0xff6a4a : 0xd8b24a); // 성문(열리면 초록, 개방 돌격 중 붉은색)
    }
    // 지점 방어 깃발
    for (const hp of st.players) {
      for (const [px, py] of holdPoints(hp)) {
      const hx = sx(px);
      const hy = sy(py);
      g.moveTo(hx, hy + 3).lineTo(hx, hy - 6).stroke({ width: 1.2, color: 0xffffff }).poly([hx, hy - 6, hx + 6, hy - 4, hx, hy - 2]).fill(miniColor(hp.id));
      }
    }
    // 캠프와 상자
    for (const c of st.camps) g.rect(sx(c[1]) - 3, sy(c[2]) - 3, 6, 6).fill(0xe0c05d);
    for (const t of st.tents ?? []) g.poly([sx(t[1]), sy(t[2]) - 4, sx(t[1]) - 4, sy(t[2]) + 3, sx(t[1]) + 4, sy(t[2]) + 3]).fill(0x7fb4ff);
    for (const c of st.chests ?? []) {
      const mine = c[3] === myId;
      g.rect(sx(c[1]) - 3, sy(c[2]) - 2.5, 6, 5).fill(mine ? 0xffd45d : 0x7a6a4a).stroke({ width: 1, color: 0x1a1208 });
    }
    // 적(작은 붉은 점, 보스는 크게)
    for (const w of st.enemies) {
      if (w[11] === 1) {
        if (((w[14] ?? 0) & EF_STEALTH) === 0) g.circle(sx(w[1]), sy(w[2]), 4.2).fill(0xff8a2a).stroke({ width: 1, color: 0xffffff }); // 은신 중에는 미니맵에서 숨는다
      }
      else if (((w[14] ?? 0) & EF_SUPPLY) !== 0) g.circle(sx(w[1]), sy(w[2]), 2.4).fill(0xffd45d); // 군량병
      else g.rect(sx(w[1]) - 0.9, sy(w[2]) - 0.9, 1.8, 1.8).fill({ color: 0xe0504a, alpha: 0.9 });
    }
    // 아군 용병: 주인 색 점. 쓰러진 용병은 X
    for (const w of st.mercs) {
      const color = miniColor(w[5]);
      const x = sx(w[1]);
      const y = sy(w[2]);
      const mine = w[5] === myId;
      if (w[8] > 0) {
        const r = mine ? 3.8 : 3;
        g.moveTo(x - r, y - r).lineTo(x + r, y + r).moveTo(x + r, y - r).lineTo(x - r, y + r).stroke({ width: 1.6, color: 0xff6a5a });
      } else g.circle(x, y, mine ? 2.8 : 2.2).fill(color);
    }
    // 방금 쓰러진 곳
    for (const f of deathFlashes) {
      const k = f.age / MINI_FLASH_SEC;
      g.circle(sx(f.x), sy(f.y), 3 + 11 * ((f.age * 1.6) % 1) + (f.hero ? 2 : 0)).stroke({ width: 1.5, color: 0xff4a3a, alpha: 0.9 * (1 - k) });
    }
    // 시야(카메라가 보는 범위)
    const me = st.players.find((p) => p.id === myId);
    if (me) {
      const vw = (app.screen.width / WORLD_SIZE) * S;
      const vh = (app.screen.height / WORLD_SIZE) * S;
      g.rect(sx(me.x) - vw / 2, sy(me.y) - vh / 2, vw, vh).stroke({ width: 1, color: 0xffffff, alpha: 0.4 });
    }
    // 주인공들: 큰 점(나는 흰 테두리 삼각형). 쓰러진 주인공은 큰 X와 이름, 부활 진행률
    let nameIdx = 0;
    for (const p of st.players) {
      const color = miniColor(p.id);
      const x = sx(p.x);
      const y = sy(p.y);
      if (p.down) {
        const pulse = 0.6 + 0.4 * Math.sin(performance.now() / 180);
        g.circle(x, y, 7).stroke({ width: 1.5, color: 0xff4a3a, alpha: pulse });
        g.moveTo(x - 4.5, y - 4.5).lineTo(x + 4.5, y + 4.5).moveTo(x + 4.5, y - 4.5).lineTo(x - 4.5, y + 4.5).stroke({ width: 2.4, color: 0xff6a5a });
        if (p.revive > 0) g.arc(x, y, 9, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p.revive).stroke({ width: 2, color: 0x7be08f });
        const t = miniNames[nameIdx++];
        if (t) {
          t.visible = true;
          t.text = p.name;
          t.position.set(Math.max(offX + 24, Math.min(offX + S - 24, x)), Math.max(14, y - 8));
        }
      } else if (p.id === myId) {
        const a = aimShown.get(p.id) ?? p.aim;
        g.poly([x + Math.cos(a) * 6, y + Math.sin(a) * 6, x + Math.cos(a + 2.5) * 4.5, y + Math.sin(a + 2.5) * 4.5, x + Math.cos(a - 2.5) * 4.5, y + Math.sin(a - 2.5) * 4.5])
          .fill(color)
          .stroke({ width: 1.5, color: 0xffffff });
      } else {
        g.circle(x, y, 3.6).fill(color).stroke({ width: 1, color: 0xffffff, alpha: 0.8 });
      }
    }
    for (let i = nameIdx; i < miniNames.length; i++) miniNames[i]!.visible = false;
  };

  app.ticker.add((ticker) => {
    // 배경 음악: 로비/대기실, 성장 단계, 보스 단계(끝난 뒤에는 멈춘다)
    audio.music(!latest ? "bgm_lobby" : latest.g && latest.g.status !== "playing" ? null : latest.g?.phase === "boss" || latest.g?.phase === "tournament" ? "bgm_boss" : "bgm_grow");
    if (!latest) return;
    if (hitStopT > 0) {
      hitStopT -= ticker.deltaMS / 1000; // 히트스톱: 화면을 잠깐 멈춘다(서버는 계속 돌아간다)
      return;
    }
    const k = 1 - Math.exp(-ticker.deltaMS / SMOOTH_MS);

    const cmdSeen = new Set<number>();
    enemies.update(latest.enemies, k, (v, w) => {
      let heatTint = 0;
      const size = w[11] === 1 ? BOSS_SIZE : 1;
      if (!v.art && w[11] === 1 && (latest?.g?.stage ?? 99) <= BOSS_ART_STAGES) {
        // 장군 그림이 뒤늦게 도착했으면 이제 장군 그림으로 바꾼다(장군 그림은 시작을 늦추지 않으려고 뒤에서 받는다)
        const late = bossFx.art[(latest?.g?.stage ?? 1) - 1] ?? null;
        if (late?.idle) {
          v.art = late;
          v.sprite.anchor.set(0.5, 0.88);
        }
      }
      if (v.art) {
        faceFrom(v, v.x, w[5] > 0 ? w[6] : null);
        // 스킬을 쓰는 중에는 장군이 바라보는 쪽(서버 방향)으로 그림을 돌린다: 방패·창이 엉뚱한 쪽에 보이지 않게
        if ((w[13] ?? 0) > 0 || ((w[14] ?? 0) & 4) !== 0 || w[4] === SHIELD) v.face = Math.cos(w[8] ?? 0) >= 0 ? 1 : -1; // 방패 장군은 늘 방패 호(서버 방향)와 같은 쪽을 본다
        v.sprite.texture = v.art.pose(w[13] ?? 0, w[14] ?? 0, w[5] > 0) ?? v.art.idle!;
        const runFr = v.art.run?.(w[13] ?? 0, w[14] ?? 0, w[5] > 0);
        if (runFr) {
          // 달리는 보스(기마궁수): 움직인 거리에 맞춰 말 다리 4컷을 돌린다(멈추면 첫 컷)
          const bv = v as unknown as { bx?: number; by?: number; bph?: number };
          const moved = Math.hypot(v.x - (bv.bx ?? v.x), v.y - (bv.by ?? v.y));
          bv.bx = v.x;
          bv.by = v.y;
          bv.bph = ((bv.bph ?? 0) + moved / 14) % 4;
          v.sprite.texture = runFr[moved > 0.15 ? Math.floor(bv.bph) % 4 : 0]!;
        }
        const as = v.art.scale * (BOSS_SIZE / BOSS_SIZE_BASE); // 장군 크기 배율이 바뀐 만큼 그림도 키운다
        v.sprite.scale.set(as * v.face, as);
        if (latest?.g?.stage === 8 && ((((w[14] ?? 0) & EF_MAD) !== 0) || (w[13] ?? 0) === BSK_RAMPAGE)) heatTint = bossFx.wheelHeat(w[0]!, v.x, v.y, as * v.face, performance.now()); // 전차 장군 폭주: 달아오른 바퀴
      } else if (((w[14] ?? 0) & EF_SUPPLY) !== 0 && bossFx.supply.idle) {
        // 군량병: 도망칠 때는 달리는 그림, 멈추면 서 있는 그림, 맞은 직후에는 놀란 그림
        const sv = v as unknown as { px?: number; py?: number; hp?: number; hurtT?: number; runT?: number };
        const moved = Math.hypot(v.x - (sv.px ?? v.x), v.y - (sv.py ?? v.y)) > 0.25;
        sv.px = v.x;
        sv.py = v.y;
        if (sv.hp !== undefined && w[3] < sv.hp) sv.hurtT = 0.3;
        sv.hp = w[3];
        sv.hurtT = Math.max(0, (sv.hurtT ?? 0) - ticker.deltaMS / 1000);
        sv.runT = moved ? (sv.runT ?? 0) + ticker.deltaMS / 1000 : 0;
        faceFrom(v, v.x, null);
        v.sprite.texture = ((sv.hurtT ?? 0) > 0 && bossFx.supply.hurt) || (moved ? bossFx.supply.run[Math.floor((sv.runT ?? 0) * 12) % bossFx.supply.run.length] : null) || bossFx.supply.idle;
        v.sprite.anchor.set(0.5, 0.88);
        v.sprite.scale.set(SPRITE_SCALE * 1.4 * v.face, SPRITE_SCALE * 1.4);
        v.lastX = v.x;
      } else if (((w[14] ?? 0) & EF_SKEL) !== 0 && bossFx.skelTex[w[4]]) {
        // 안개 속 시체에서 되살아난 스켈레톤: 병종별 스켈레톤 그림(방향은 좌우만)
        faceFrom(v, v.x, w[5] > 0 ? w[6] : null);
        v.sprite.texture = bossFx.skelTex[w[4]]!;
        v.sprite.anchor.set(0.5, 0.8);
        v.sprite.scale.set(SPRITE_SCALE * 1.25 * v.face, SPRITE_SCALE * 1.25);
        v.lastX = v.x;
      } else if (((w[14] ?? 0) & EF_ELITE) !== 0 && (bossFx.eliteTex[w[4]] || (w[4] === 4 && bossFx.postTex.blunt![0]))) {
        // 군주의 정예(근위대·성문 개방 돌격 기병): 전용 그림(방향은 좌우만)
        faceFrom(v, v.x, w[5] > 0 ? w[6] : null);
        const pt = ((w[14] ?? 0) & EF_POST) !== 0 ? (bossFx.postTex[w[4] === 5 ? "mage" : w[4] === 3 ? "sword" : w[4] === 1 ? "spear" : w[4] === 2 ? "archer" : w[4] === 4 ? "blunt" : "none"] ?? [])[w[5] > 0 ? 1 : 0] ?? null : null;
        v.sprite.texture = (pt ?? bossFx.eliteTex[w[4]])!;
        v.sprite.anchor.set(0.5, pt ? 0.95 : 0.88);
        const es = (pt ? (w[4] === 4 ? 0.22 : 0.26) : w[4] === 0 ? 0.4 : 0.46) * size; // 성벽 수비병은 새 치비 그림이 예전보다 넓고 커 보여서 배율을 줄였다(0.36 -> 0.26)
        v.sprite.scale.set(es * v.face, es);
        v.lastX = v.x;
        v.lastY = v.y;
      } else if (w[4] === 0) {
        cavDir(v, v.x, v.y, w[5] > 0 ? w[6] : null);
        const fr = cavGait(v, ticker.deltaMS, w[5] > 0, CAV_SCALE * size);
        v.sprite.texture = w[5] > 0 ? enemyCav[1]![v.dir]! : fr >= 0 ? enemyCavRun[v.dir]![fr]! : enemyCav[0]![v.dir]!;
        v.sprite.scale.set(CAV_SCALE * size);
        v.lastX = v.x;
        v.lastY = v.y;
      } else {
        faceFrom(v, v.x, w[5] > 0 ? w[6] : null);
        // 진군령 대열의 깃발병은 전용 그림(깃대를 멘 모습)으로 바꿔 그린다. 깃발병이 아니게 되면 원래 그림으로 돌린다.
        const ft = ((w[14] ?? 0) & EF_FLAG) !== 0 ? flagTex[w[4]] ?? null : null;
        const want = ft ?? enemyTex[w[4]]!;
        // 창병(장군·깃발병 제외)이 공격·걷기 그림으로 그려지면 기본 그림 지정은 건너뛴다(같은 프레임에 텍스처를 두 번 바꾸지 않게)
        if (!(w[4] === 1 && w[11] !== 1 && ft === null && spearMotion(v, w[6], w[5], null, size, ticker.deltaMS))) {
          if (v.sprite.texture !== want) {
            v.sprite.texture = want;
            const g = FLAG_GEO[w[4]];
            if (ft && g) v.sprite.anchor.set(g.bodyX / g.w, (g.feetY - 0.35 * 90) / g.h); // 발이 일반 졸개와 같은 높이에 오게(일반 그림은 높이 90에 앵커 0.65)
            else v.sprite.anchor.set(0.5, SPRITE_ANCHOR_Y);
          }
          v.sprite.scale.set(SPRITE_SCALE * size * v.face, SPRITE_SCALE * size);
        }
      }
      v.sprite.zIndex = v.y;
      v.sprite.alpha = 0.7 + 0.3 * Math.min(1, w[3] / 100);
      if ((w[14] ?? 0) !== 0 || v.sprite.tint !== 0xffffff) {
        // 장군 상태 표시: 은신(거의 투명)·무적(황금빛)·기절·쉴드·궁지 등
        const mk = bossFx.enemyMarks(w[0], v.x, v.y, w[14] ?? 0, w[11] === 1, latest?.g?.stage ?? 1, size, performance.now(), w[8] ?? 0, w[15] ?? 100);
        v.sprite.alpha *= mk.alpha;
        v.sprite.tint = heatTint || mk.tint;
      }
      const cf = w[14] ?? 0;
      if (cf & (EF_CMD | EF_FLAG)) {
        // 군주의 명령을 받은 졸개: 발밑에 붉은 고리, 깃발병은 가로대에 깃발 천이 걸려 펄럭인다
        const now = performance.now();
        let cs = cmdSprites.get(w[0]);
        if (!cs) {
          cs = { ring: new Sprite(ringTex[0] ?? undefined), cloth: null };
          cs.ring.anchor.set(0.5, 0.5);
          cs.ring.scale.set(0.55);
          enemyLayer.addChild(cs.ring);
          cmdSprites.set(w[0], cs);
        }
        cmdSeen.add(w[0]);
        const rt = ringTex[Math.floor(now / 380 + w[0]) % 2];
        if (rt && cs.ring.texture !== rt) cs.ring.texture = rt;
        cs.ring.visible = !!rt;
        cs.ring.position.set(v.x, v.y + 14);
        cs.ring.zIndex = v.y - 1;
        const flagged = (cf & EF_FLAG) !== 0 && !!flagTex[w[4]] && !!clothTex[0];
        if (flagged && !cs.cloth) {
          cs.cloth = new Sprite(clothTex[0]!);
          cs.cloth.anchor.set(CLOTH_BAR.x / clothTex[0]!.width, CLOTH_BAR.y / clothTex[0]!.height);
          enemyLayer.addChild(cs.cloth);
        } else if (!flagged && cs.cloth) {
          cs.cloth.destroy();
          cs.cloth = null;
        }
        if (cs.cloth) {
          const g = FLAG_GEO[w[4]]!;
          const ay = (g.feetY - 0.35 * 90) / g.h;
          const k2 = SPRITE_SCALE * size;
          const ct = clothTex[[0, 1, 2, 1][Math.floor(now / 170 + w[0] * 0.37) % 4]!];
          if (ct && cs.cloth.texture !== ct) cs.cloth.texture = ct;
          cs.cloth.scale.set(k2);
          cs.cloth.position.set(v.x + (g.barX - (g.bodyX)) * k2 * v.face, v.y + (g.barY - ay * g.h) * k2);
          cs.cloth.zIndex = v.y + 1;
        }
      }
      setPoison(v.sprite, w[12] === 1);
    });
    for (const [id, cs] of cmdSprites) {
      if (cmdSeen.has(id)) continue;
      cs.ring.destroy();
      cs.cloth?.destroy();
      cmdSprites.delete(id);
    }
    // 장군 스킬 예고·장판·효과 컷
    {
      const up: { x: number; y: number }[] = [];
      for (const v of players.views.values()) up.push(v);
      for (const v of mercs.views.values()) up.push(v);
      for (const v of enemies.views.values()) up.push(v);
      bossFx.setUnits(up);
    }
    bossFx.frame(latest.bt ?? [], latest.hz ?? [], latest.g?.stage ?? 1, ticker.deltaMS, performance.now());
    {
      // 처형령(공성전): 화면이 점점 어두워지고 카운트다운, 벼락이 치는 순간 번쩍인다
      const ex = bossFx.execute();
      execG.clear();
      execText.visible = !!ex && ex.grace;
      if (ex) {
        const W = app.screen.width;
        const H = app.screen.height;
        if (ex.grace) {
          const pr = 1 - ex.left / Math.max(0.1, ex.total);
          execG.rect(0, 0, W, H).fill({ color: 0x14081f, alpha: 0.12 + 0.4 * pr });
          execText.text = `처형령\n${Math.ceil(ex.left)}\n결계 안으로!`;
          execText.position.set(W / 2, H * 0.36);
          execText.scale.set(0.8 + 0.12 * Math.abs(Math.sin(performance.now() / 120)));
        } else execG.rect(0, 0, W, H).fill({ color: 0xffffff, alpha: Math.min(0.85, ex.left / 0.4) });
      }
    }
    {
      // 칙령(공성전): 걸려 있는 동안 화면 위에 규칙 문구를 크게 보여 준다
      const ed = bossFx.edict();
      edictText.visible = !!ed;
      if (ed) {
        const name = ed.rule === 2 ? "포위령" : ed.rule === 3 ? "집결령" : "진군령";
        const what = ed.rule === 2 ? "졸개가 퇴로를 막고 조여 온다" : ed.rule === 3 ? "졸개가 성문 쪽으로 집결한다" : "군주가 졸개에게 진군을 명한다";
        const doing = ed.rule === 2 ? "졸개가 퇴로를 막고 조여 오는 중" : ed.rule === 3 ? "졸개가 성문 쪽 방어선을 지키는 중" : "졸개가 대열을 갖춰 전진 중";
        edictText.text = ed.grace ? `${name}!  ${what}\n곧 졸개가 대열을 갖춥니다` : `${doing}  ${Math.ceil(ed.left)}초\n깃발병을 쓰러뜨리면 그 대열이 무너진다`;
        edictText.style.fill = ed.grace ? 0xffe08a : 0xff6a5a;
        edictText.scale.set(1 + (ed.grace ? 0.04 * Math.sin(performance.now() / 90) : 0));
        edictText.position.set(app.screen.width / 2, 120);
      }
    }
    {
      // 공성전: 성이 서서히 드러나고(성벽이 솟고 그 자리의 바위·나무가 사라진다), 성문 체력이 보인다
      const sg = latest.g?.siege ?? null;
      if (sg?.hall) {
        if (castle) {
          castle.destroy();
          castle = null;
        }
        if (!hall) {
          terrainFlat.sortableChildren = true;
          hall = createHall(terrainFlat, terrainLow, terrainHigh);
          say("성 안으로 돌입했습니다! 옥좌의 군주를 쓰러뜨리세요", 5);
          siegeSeen = 4;
          hallFlash = 1;
        }
        const hu: { x: number; y: number }[] = [];
        for (const v of players.views.values()) hu.push({ x: v.x, y: v.y });
        for (const v of mercs.views.values()) hu.push({ x: v.x, y: v.y });
        for (const v of enemies.views.values()) hu.push({ x: v.x, y: v.y });
        hall.update(performance.now(), hu);
      } else if (hall) {
        hall.destroy();
        hall = null;
      }
      hallFlashG.clear();
      if (hallFlash > 0) {
        hallFlashG.rect(0, 0, app.screen.width, app.screen.height).fill({ color: 0xfff2d0, alpha: Math.min(0.9, hallFlash) });
        hallFlash = Math.max(0, hallFlash - ticker.deltaMS / 700);
      }
      if (sg && !hallLoaded) {
        hallLoaded = true;
        void prefetch(HALL_TEXTURES); // 성내 전장 그림을 미리 받아 둔다
      }
      if (sg && !sg.hall && !castle) castle = createCastle(enemyLayer, terrainHigh);
      if (sg && castle) {
        const inBehind = (x: number, y: number): boolean => Math.abs(x) < 650 && y > SOUTH_TOP - 8 && y < GATE_Y; // 남쪽 성벽 앞 층 뒤(안쪽)에 선 유닛
        let behindCastle = false;
        for (const v of players.views.values()) if (!behindCastle && inBehind(v.x, v.y)) behindCastle = true;
        if (!behindCastle) for (const v of mercs.views.values()) if (inBehind(v.x, v.y)) behindCastle = true;
        if (!behindCastle) {
          const flags = new Map<number, number>(); // 적 번호 -> 상태 비트(매번 배열을 훑지 않게)
          for (const q of latest?.enemies ?? []) flags.set(q[0], q[14] ?? 0);
          for (const [id, v] of enemies.views) if (inBehind(v.x, v.y) && ((flags.get(id) ?? 0) & EF_POST) === 0) behindCastle = true;
        }
        castle.update(sg.reveal / 100, sg.gate, sg.open, performance.now(), sg.sortie, behindCastle);
        for (const tv of tviews) {
          if (!inCastleZone(tv.x, tv.footY)) continue;
          tv.sp.alpha = Math.max(0, 1 - sg.reveal / 35);
          tv.sp.visible = tv.sp.alpha > 0.01;
        }
        if (siegeSeen === 0) say("땅이 갈라지며 성이 모습을 드러냅니다!", 4);
        siegeSeen = 1;
        if (sg.reveal >= 100 && siegeSeen === 1) {
          siegeSeen = 2;
          say("성이 완성되었습니다. 군주가 성을 지키고 있습니다", 4);
        }
        if (sg.open && siegeSeen < 3) {
          siegeSeen = 3;
          say("성문이 무너졌습니다! 곧 성 안으로 돌입합니다", 5);
        }
      } else if (!sg && (castle || hall)) {
        castle?.destroy();
        castle = null;
        hall?.destroy();
        hall = null;
        siegeSeen = 0;
        for (const tv of tviews) {
          tv.sp.alpha = 1;
          tv.sp.visible = true;
        }
      }
    }
    bossFx.riceFrame(latest.rice ?? [], performance.now());
    bossFx.endEnemies();
    bullets.update(latest.bullets, k, (v, w) => {
      if (v.bossKind) {
        // 빠른 투사체(던진 창 등)는 스냅샷 사이에 한참 날아가므로, 바뀐 시점부터 속도대로 이어서 그려 끊기지 않게 한다
        const nowMs = performance.now();
        if (v.sx !== w[1] || v.sy !== w[2]) {
          if (v.sx !== undefined && v.sy !== undefined) {
            v.vx = (w[1] - v.sx) * TICK_RATE;
            v.vy = (w[2] - v.sy) * TICK_RATE;
          }
          v.sx = w[1];
          v.sy = w[2];
          v.st = nowMs;
        }
        const ahead = Math.min(0.07, Math.max(0, (nowMs - (v.st ?? nowMs)) / 1000));
        v.node.position.set(w[1] + (v.vx ?? 0) * ahead, w[2] + (v.vy ?? 0) * ahead);
        v.node.rotation = v.bossKind === 5 || v.bossKind === 7 ? (v.spin = (v.spin ?? 0) + 0.35) : (w[5] ?? 0); // 철퇴·파편은 돈다, 나머지는 날아가는 방향
        v.node.visible = true;
        return;
      }
      if (v.mace) {
        if (v.maceSpr) v.maceSpr.rotation += 0.4;
        else v.node.rotation += 0.4; // 빙글빙글 돈다(도형일 때는 통째로)
        v.node.visible = true;
        if (v.trail) {
          // 궤적: 날아가는 방향의 반대쪽에 두고, 열린 쪽이 앞(진행 방향)을 향하게 한다
          const dx = w[1] - v.x0;
          const dy = w[2] - v.y0;
          if (Math.abs(dx) + Math.abs(dy) > 0.5) v.angle = Math.atan2(dy, dx);
          v.trail.rotation = v.angle;
          v.spin = (v.spin ?? 0) + 1;
          v.trail.texture = maceTrailTex[Math.floor(v.spin / 4) % 3]!;
          v.trail.position.set(-Math.cos(v.angle) * 26, -Math.sin(v.angle) * 26);
        }
        v.x0 = w[1];
        v.y0 = w[2];
        return;
      }
      // 이동한 방향으로 화살을 돌린다
      const dx = w[1] - v.x0;
      const dy = w[2] - v.y0;
      if (Math.abs(dx) + Math.abs(dy) > 0.5) {
        v.angle = Math.atan2(dy, dx);
        v.node.rotation = v.angle;
        v.node.visible = true;
        v.ready = true;
      }
      v.x0 = w[1];
      v.y0 = w[2];
    });
    if (shotWindowStart !== 0 && performance.now() - shotWindowStart >= 120) {
      const n = shotBuf.length + 1; // 첫 발 포함
      if (shotBuf.length > 0) {
        const hostileShare = shotBuf.filter((q) => q.hostile).length / shotBuf.length;
        if (n >= 4) {
          audio.play("arrow_volley", { x: shotBuf.reduce((a, q) => a + q.x, 0) / shotBuf.length, y: shotBuf.reduce((a, q) => a + q.y, 0) / shotBuf.length, vol: hostileShare > 0.5 ? 0.7 : 1 });
        } else {
          for (const q of shotBuf) audio.play("bow_shot", { x: q.x, y: q.y, vol: q.hostile ? 0.6 : 1 });
        }
      }
      shotBuf.length = 0;
      shotWindowStart = 0;
    }
    // 피해 숫자: 위로 떠오르며 사라진다(치명타는 처음에 크게 튀어 오른다)
    for (let i = floats.length - 1; i >= 0; i--) {
      const f = floats[i]!;
      f.age += ticker.deltaMS / 1000;
      if (f.age >= f.life) {
        f.node.destroy();
        floats.splice(i, 1);
        continue;
      }
      const t = f.age / f.life;
      f.x += f.vx * (ticker.deltaMS / 1000);
      f.node.position.set(f.x, f.y - 46 * t);
      f.node.alpha = t < 0.55 ? 1 : 1 - (t - 0.55) / 0.45;
      f.node.scale.set(1 + f.pop * Math.max(0, 1 - t * 4));
    }
    // 명중 이펙트: 잠깐 보였다가 사라진다
    for (let i = hitFx.length - 1; i >= 0; i--) {
      const fx = hitFx[i]!;
      fx.age += ticker.deltaMS / 1000;
      const life = fx.life ?? HIT_FX_SEC;
      fx.node.alpha = Math.max(0, 1 - fx.age / life);
      if (fx.grow) fx.node.scale.set(1 + (fx.grow - 1) * Math.min(1, fx.age / life));
      if (fx.age >= life) {
        fx.node.destroy();
        hitFx.splice(i, 1);
      }
    }
    // 혼잣말: 내 용병이 상황에 따라 가끔 한마디(O 키로 끄고 켠다)
    const talk = murmurOn
      ? murmur.update(
          latest.g?.phase === "tournament" ? [] : latest.mercs.filter((w) => w[5] === myId).map((w) => ({ id: w[0], type: w[4], nameId: w[16], x: w[1], y: w[2], hp: w[3], maxHp: w[9], down: w[8] > 0, intent: w[20] ?? 0, arg: w[21] ?? -1, ready: isReady(w) })),
          performance.now(),
          { x: -world.x + app.screen.width / 2, y: -world.y + app.screen.height / 2, r: Math.max(app.screen.width, app.screen.height) * 0.7 },
        )
      : new Map<number, { text: string; alpha: number }>();
    // 토너먼트에서 이번 판에 싸우지 않는 쪽(일기토의 용병, 용병전의 주인공)은 반투명하게 구경한다
    const tourView = latest.g?.phase === "tournament" ? latest.g.tour : null;
    const SPECTATOR_ALPHA = 0.35;
    const sitsOut = (owner: number, hero: boolean): boolean => !!tourView && (owner === tourView.a || owner === tourView.b) && (hero ? tourView.mode === TOUR_MERCS : tourView.mode === TOUR_DUEL);
    const topMerit = tourView ? Math.max(0, ...latest.mercs.filter((q) => q[5] === tourView.a || q[5] === tourView.b).map((q) => q[23] ?? 0)) : 0; // 이번 판에서 가장 많이 기여한 용병(별 표시)
    mercs.update(latest.mercs, k, (v, w) => {
      v.node.alpha = sitsOut(w[5], false) ? SPECTATOR_ALPHA : 1;
      v.node.visible = w[8] <= 0 && ((w[19] ?? 0) & ST_BIT_REST) === 0; // 쓰러진 용병은 부활할 때까지, 텐트에서 쉬는 용병은 나올 때까지 숨긴다
      paintRing(v, ownerColor(w[5]), teamSide(w[5]) !== null);
      if (v.wasDown && w[8] <= 0 && w[5] === myId) audio.play("merc_respawn", { x: v.x, y: v.y });
      v.wasDown = w[8] > 0;
      if (w[8] <= 0 && ((w[19] ?? 0) & ST_BIT_STUN) !== 0) bossFx.stunMark(`m${w[0]}`, v.x, v.y - 66, 0.5, performance.now()); // 기절한 용병: 머리 위에 별
      const grow = 1 + 0.05 * w[15]; // 강화할수록 조금 커진다
      const col = ownerColor(w[5]);
      if (w[4] === 0) {
        cavDir(v, v.x, v.y, w[6] > 0 ? w[7] : null);
        const fr = cavGait(v, ticker.deltaMS, w[6] > 0, CAV_SCALE * grow);
        v.sprite.texture = w[6] > 0 ? cavTex(`a${col}`, 1, v.dir, col) : fr >= 0 ? cavTex(`a${col}`, 2, v.dir, col, fr) : cavTex(`a${col}`, 0, v.dir, col);
        v.sprite.scale.set(CAV_SCALE * grow);
        v.lastX = v.x;
        v.lastY = v.y;
      } else {
        faceFrom(v, v.x, w[6] > 0 ? w[7] : null);
        if (!(w[4] === 1 && spearMotion(v, w[7], w[6], col, grow, ticker.deltaMS))) {
          // 창병이 공격·걷기 그림으로 그려지지 않을 때(또는 다른 병종)만 기본 그림을 지정한다
          v.sprite.texture = recolored(`u${w[4]}`, allyTex[w[4]]!, UNIT_RULES[w[4]]!, col);
          v.sprite.scale.set(SPRITE_SCALE * grow * v.face, SPRITE_SCALE * grow);
          v.sprite.anchor.set(0.5, SPRITE_ANCHOR_Y);
        }
      }
      v.node.zIndex = v.y;
      setPoison(v.sprite, w[18] === 1);
      const mine = w[5] === myId;
      if (mine) {
        const text = `${w[22] ?? 0}번 ${mercName(w[16])}`; // 번호: 음성으로 \"3번 기병 마크해\"처럼 부른다
        if (v.label.text !== text) v.label.text = text;
      }
      v.label.visible = mine || showNames || mercPanel.hovered() === w[0]; // 내 용병은 이름을 항상 보여 준다(음성 지시로 이름을 부를 수 있다)
      const baseY = -allyTex[w[4]]!.height * SPRITE_SCALE * SPRITE_ANCHOR_Y;
      const lift = isReady(w) ? 10 : 0; // 강화 가능 화살표가 있으면 그 위로(강화 점·방패 막대·화살표와 겹치지 않게 막대에서 충분히 띄운다)
      v.label.y = baseY - 22 - lift; // 이름이 막대 바로 위, 그 위에 병종 + 의도
      // 성격 상황 효과가 켜졌을 때 머리 위에 짧게 보여 준다(내 용병과 토너먼트 선수의 용병만): 이로우면 초록, 불리하면 붉은 글자
      {
        const sv = v as unknown as { sitText?: Text };
        const code = w[24] ?? 0;
        const rule = code !== 0 && w[8] <= 0 && (w[5] === myId || (tourView && (w[5] === tourView.a || w[5] === tourView.b))) ? personalityOf(w[16]).sit?.[Math.abs(code) - 1] : undefined;
        if (rule) {
          if (!sv.sitText) {
            sv.sitText = new Text({ text: "", style: { fill: 0xffffff, fontSize: 12, fontWeight: "bold", stroke: { color: 0x000000, width: 3 } } });
            sv.sitText.anchor.set(0.5, 1);
            v.node.addChild(sv.sitText);
          }
          sv.sitText.visible = true;
          sv.sitText.text = rule.label;
          sv.sitText.style.fill = code > 0 ? 0x8ff0a4 : 0xff9a8a;
          sv.sitText.y = baseY - (tourView ? 20 : 6);
        } else if (sv.sitText) sv.sitText.visible = false;
      }
      // 토너먼트: 용병 머리 위에 이번 판 기여도(체력 단위: 준 피해 + 막은 피해 + 처치 보너스...)를 보여 준다. 가장 많이 한 용병에는 별
      {
        const mv = v as unknown as { merit?: Text };
        if (tourView && (w[5] === tourView.a || w[5] === tourView.b)) {
          if (!mv.merit) {
            mv.merit = new Text({ text: "", style: { fill: 0xdfe6f2, fontSize: 12, fontWeight: "bold", stroke: { color: 0x000000, width: 3 } } });
            mv.merit.anchor.set(0.5, 1);
            v.node.addChild(mv.merit);
          }
          const val = w[23] ?? 0;
          const top = val > 0 && val === topMerit;
          mv.merit.visible = w[8] <= 0;
          mv.merit.y = baseY - 2;
          mv.merit.text = `${top ? "★ " : ""}기여 ${val}`;
          mv.merit.style.fill = top ? 0xffd45d : 0xdfe6f2;
        } else if (mv.merit) mv.merit.visible = false;
      }
      // 말풍선: 내 용병이 지금 하려는 일(병종 + 행동 → 대상)을 항상 담고, 혼잣말이 나오면 그 위 줄에 함께 보여 준다(토너먼트에서도)
      {
        type Bub = { box: Container; bg: Graphics; tIntent: Text; tTalk: Text; sig: string; h: number };
        const bv = v as unknown as { bub?: Bub };
        // 의도 문구는 잠깐씩 바뀌는 값에 흔들리지 않게 거른다: 새 의도가 2.5초 이상 이어지고 지금 문구를 4초 이상 보여 준 뒤에만 바꾼다(위급·명령은 조금 더 빨리)
        const rawCode = w[5] === myId ? w[20] ?? 0 : 0;
        const nowMs = performance.now();
        const sh = ((bv as unknown as { sh?: { code: number; cand: number; candAt: number; shownAt: number } }).sh ??= { code: rawCode, cand: rawCode, candAt: nowMs, shownAt: nowMs });
        if (rawCode !== sh.cand) {
          sh.cand = rawCode;
          sh.candAt = nowMs;
        }
        if (sh.cand !== sh.code) {
          const urgent = sh.cand === INTENT.DANGER || sh.cand === INTENT.FEAR || sh.cand === INTENT.ORDER_MOVE || sh.cand === INTENT.ORDER_ATTACK || sh.cand === INTENT.MARK || sh.cand === 0;
          if (nowMs - sh.candAt >= (urgent ? 800 : 2500) && nowMs - sh.shownAt >= (urgent ? 2000 : 4000)) {
            sh.code = sh.cand;
            sh.shownAt = nowMs;
          }
        }
        const code = sh.code;
        const say = code > 0 && v.node.visible ? talk.get(w[0]) : undefined;
        if (code > 0 && !bv.bub) {
          const box = new Container();
          const bg = new Graphics();
          const tIntent = new Text({ text: "", style: { fill: 0xffffff, fontSize: 14, fontWeight: "bold", stroke: { color: 0x000000, width: 3 } } });
          const tTalk = new Text({ text: "", style: { fill: 0xfff3cf, fontSize: 15, fontWeight: "700", wordWrap: true, wordWrapWidth: 200, align: "center", stroke: { color: 0x000000, width: 3 } } });
          tIntent.anchor.set(0.5, 1);
          tTalk.anchor.set(0.5, 1);
          box.addChild(bg, tIntent, tTalk);
          v.node.addChild(box);
          bv.bub = { box, bg, tIntent, tTalk, sig: "", h: 0 };
        }
        if (bv.bub) {
          const b = bv.bub;
          b.box.visible = code > 0;
          if (code > 0) {
            const arg = w[21] ?? -1;
            const intentText = intentLine(code, arg >= 0 ? UNIT_NAMES[arg] : undefined, w[0] + code); // 예) 기병을 공격한다!
            const sig = `${intentText}|${code}|${say?.text ?? ""}`;
            if (b.sig !== sig) {
              b.sig = sig;
              b.tIntent.text = intentText;
              b.tIntent.style.fill = INTENT_COLOR[code] ?? 0xffffff;
              b.tTalk.text = say?.text ?? "";
              const hasTalk = !!say;
              const bw = Math.max(b.tIntent.width, hasTalk ? b.tTalk.width : 0) + 12;
              const th = hasTalk ? b.tTalk.height + 3 : 0;
              const bh = b.tIntent.height + th + 6;
              b.h = bh;
              b.bg
                .clear()
                .roundRect(-bw / 2, -bh - 4, bw, bh, 6)
                .fill({ color: 0x151822, alpha: 0.88 })
                .stroke({ width: 1.5, color: INTENT_COLOR[code] ?? 0xffffff, alpha: 0.9 })
                .poly([-4, -4, 4, -4, 0, 2])
                .fill({ color: 0x151822, alpha: 0.88 });
              b.tIntent.position.set(0, -4 - 3);
              b.tTalk.position.set(0, -4 - 3 - b.tIntent.height - 1);
              b.tTalk.visible = hasTalk;
            }
            b.tTalk.alpha = say?.alpha ?? 1;
            b.box.y = baseY - 22 - lift; // 막대 바로 위에 말풍선, 이름은 그 위(아래 label.y)
            v.label.y = b.box.y - b.h - 8;
          }
        }
      }
      const key = `${w[3]}/${w[9]}/${w[10]}/${w[11]}/${w[15]}/${isReady(w) ? 1 : 0}`;
      if (v.lastKey !== key) {
        v.lastKey = key;
        const top = -allyTex[w[4]]!.height * SPRITE_SCALE * SPRITE_ANCHOR_Y - 6;
        drawBar(v.bar, w[3], w[9], 26, top);
        if (isReady(w)) v.bar.poly([0, top - 20, -5, top - 13, 5, top - 13]).fill(0xffd45d).stroke({ width: 1, color: 0x000000 }); // 강화 가능 표시
        for (let i = 0; i < w[15]; i++) v.bar.circle(-10 + i * 6, top - (w[11] > 0 ? 12 : 7), 2.2).fill(0xffd45d); // 강화 단계 점
        if (w[11] > 0) {
          // 방패 체력: 몸 체력 막대 위에 파란색으로. 깨졌으면 비어 보인다.
          v.bar
            .rect(-13, top - 5, 26, 3)
            .fill(0x2a2d36)
            .rect(-13, top - 5, (26 * Math.max(0, w[10])) / w[11], 3)
            .fill(0x6fb8ff);
        }
      }
    });
    players.update(latest.players, k, (v, p) => {
      const dead = p.down;
      v.node.visible = !p.rest; // 텐트에서 쉬는 동안은 보이지 않는다
      // 채팅 말풍선: 이름표 위에 잠깐 떠 있다가 사라진다
      const bb = bubbleOf.get(p.id);
      const bv = v as unknown as { bubble?: Container; bubbleText?: string };
      if (bb && bb.until > performance.now()) {
        if (!bv.bubble || bv.bubbleText !== bb.text) {
          bv.bubble?.destroy({ children: true });
          const box = new Container();
          const t = new Text({ text: bb.text, style: { fill: 0x1a1d26, fontSize: 14, fontWeight: "600", wordWrap: true, wordWrapWidth: 170, align: "center" } });
          t.anchor.set(0.5, 1);
          const w = t.width + 16;
          const h = t.height + 10;
          const bg = new Graphics().roundRect(-w / 2, -h - 3, w, h, 8).fill({ color: 0xffffff, alpha: 0.95 }).stroke({ width: 2, color: 0x2a2f3d }).poly([-6, -3, 6, -3, 0, 5]).fill(0xffffff);
          t.position.set(0, -8);
          box.addChild(bg, t);
          box.y = HERO_TOP - 34;
          v.node.addChild(box);
          bv.bubble = box;
          bv.bubbleText = bb.text;
        }
        bv.bubble.alpha = Math.min(1, (bb.until - performance.now()) / 500);
      } else if (bv.bubble) {
        bv.bubble.destroy({ children: true });
        bv.bubble = undefined;
        bv.bubbleText = undefined;
      }
      if (!dead && ((p.status ?? 0) & ST_BIT_STUN) !== 0) bossFx.stunMark(`p${p.id}`, v.x, v.y - 84, 0.6, performance.now()); // 기절한 주인공: 머리 위에 별
      paintRing(v, ownerColor(p.id), teamSide(p.id) !== null);
      const side = teamSide(p.id);
      v.label.style.fill = side === "red" ? TEAM_RED : side === "blue" ? 0x8fc3ff : 0xffffff; // 토너먼트 선수는 이름도 팀 색
      // 근접 무기를 휘두르는 순간과 쓰러지는 순간의 소리(위치는 그 주인공 자리)
      if (p.swing > 0 && v.lastSwing <= 0 && !WEAPONS[p.weapon]!.ranged) audio.play((["", "spear_thrust", "sword_swing", "mace_smash"] as const)[p.weapon] || "sword_swing", { x: v.x, y: v.y });
      v.lastSwing = p.swing;
      if (dead && !v.wasDown && p.id !== myId) audio.play("hero_down", { x: v.x, y: v.y });
      v.wasDown = dead;
      // 쓰러지면 흐리게, 부활 직후 무적일 때는 깜빡인다
      // 은신: 서버가 알려 준 투명도(5%까지). 내 주인공은 내가 찾을 수 있게 최소 30%로만 흐려진다.
      const ghostA = Math.max(p.id === myId ? 0.3 : 0.05, (p.alpha ?? 100) / 100);
      v.node.alpha = dead ? 0.4 : sitsOut(p.id, true) ? SPECTATOR_ALPHA : ghostA < 1 ? ghostA : p.invuln > 0 ? 0.55 + 0.45 * Math.abs(Math.sin(performance.now() / 90)) : 1;
      // 들고 있는 무기에 맞는 모습으로 바꾸고, 조준한 쪽을 바라보게 좌우 반전한다
      let tex = (p.lk === 1 ? heroTexF[p.weapon] : null) ?? heroTex[p.weapon] ?? heroTex[0]!;
      let poseScale = 1;
      let anchorX = 0.5;
      let anchorY = SPRITE_ANCHOR_Y;
      // 서버 조준(초당 20번)을 매 프레임 부드럽게 따라간 방향: 몸 좌우 반전·조준 화살표·창 범위 표시가 모두 이 값을 쓴다
      let aimS = aimShown.get(p.id) ?? p.aim;
      aimS += angleDiff(p.aim, aimS) * (1 - Math.exp(-ticker.deltaMS / 30));
      aimShown.set(p.id, aimS);
      let faceSign = Math.cos(aimS) >= 0 ? 1 : -1;
      if (WEAPONS[p.weapon]?.type === BLUNT_TYPE && !dead) {
        // 철퇴 충격파: 모으는 동안 머리 위로 쳐들고, 찍은 직후 잠깐 내려찍는 자세
        const pose = (p.sm ?? 0) > 0 ? "raised" : (slamPoseUntil.get(p.id) ?? 0) > performance.now() ? "slam" : null;
        if (pose === "raised") slamFace.set(p.id, faceSign); // 쳐든 동안의 방향을 기억해 둔다
        else if (pose === "slam") faceSign = slamFace.get(p.id) ?? faceSign; // 찍을 때 마우스가 반대로 넘어가 있어도 모으던 방향으로 찍는다
        if (pose) {
          const key = `hero_${p.lk === 1 ? "f_" : ""}mace_${pose}` as keyof typeof HERO_POSE_META;
          if (key === "hero_mace_slam") faceSign = -faceSign; // 이 그림만 원래 왼쪽을 보고 찍는다(나머지는 오른쪽)
          const pt = heroPoseTex[key];
          if (pt) {
            tex = pt;
            poseScale = 0.5;
            anchorX = HERO_POSE_META[key].ax;
            anchorY = HERO_POSE_META[key].ay;
          }
        }
      }
      if (v.sprite.texture !== tex) v.sprite.texture = tex;
      v.sprite.anchor.set(anchorX, anchorY);
      v.sprite.scale.set(HERO_SCALE * poseScale * faceSign, HERO_SCALE * poseScale);
      setPoison(v.sprite, !!p.poisoned);
      drawBar(v.bar, p.hp, p.maxHp, 36, HERO_TOP - 6);
      if (dead) {
        // 부활 진행도
        v.bar
          .rect(-22, HERO_TOP - 14, 44, 6)
          .fill(0x2a2d36)
          .rect(-22, HERO_TOP - 14, 44 * p.revive, 6)
          .fill(0x7be08f);
      }
      v.aimMark.clear();
      if (!dead) {
        // 조준 방향 표시: 몸 바깥의 작은 화살촉(무기 색). 서버 값(20Hz)을 매 프레임 부드럽게 따라가 끊기지 않게 한다
        const ca = Math.cos(aimS);
        const sa = Math.sin(aimS);
        const tip = 50;
        const base = 40;
        v.aimMark
          .poly([ca * tip, sa * tip, ca * base - sa * 6, sa * base + ca * 6, ca * base + sa * 6, sa * base - ca * 6])
          .fill({ color: TYPE_COLORS[WEAPONS[p.weapon]!.type]!, alpha: 0.95 })
          .stroke({ width: 1.5, color: 0x000000, alpha: 0.7 });
      }
      // 레벨업을 감지해 밀어내기 고리를 띄운다(처음 접속 시에는 제외)
      const seenLevel = levelOf.get(p.id);
      if (seenLevel !== undefined && p.level > seenLevel) rings.push({ x: v.x, y: v.y, age: 0 });
      levelOf.set(p.id, p.level);
    });
    camps.update(latest.camps, k, (v, w) => {
      v.label.text = `캠프 ${Math.ceil(w[3])}초`;
    });

    tents.update(latest.tents ?? [], k, (v, w) => {
      v.label.text = w[5] > 0 ? `쉬는 중 ${w[5]}명 · ${Math.ceil(w[3])}초` : `휴식 텐트 ${Math.ceil(w[3])}초`;
      v.sprite.alpha = w[5] > 0 ? 0.92 : 1;
      if (w[5] > 0) {
        v.zT -= ticker.deltaMS;
        if (v.zT <= 0) {
          v.zT = 900;
          spawnFloat("Z", v.x + 10, v.y - 70, { fill: 0xbfd9ff, fontSize: 20, fontWeight: "800", stroke: { color: 0x10203a, width: 4 } }, 1.2, 0.2);
        }
      }
    });

    // 공격 예고
    fxLayer.clear();
    // 토너먼트 경기장
    if (latest.g?.phase === "tournament") {
      fxLayer
        .circle(0, 0, TOURNAMENT_ARENA_RADIUS)
        .fill({ color: 0xe0c05d, alpha: 0.05 })
        .circle(0, 0, TOURNAMENT_ARENA_RADIUS)
        .stroke({ width: 6, color: 0xe0c05d, alpha: 0.75 })
        .circle(0, 0, TOURNAMENT_ARENA_RADIUS - 10)
        .stroke({ width: 2, color: 0xffffff, alpha: 0.25 });
    }
    // 보스 보상 상자: 주인이 다가가면 열린다. 내 상자는 반짝이고 반경이 보인다.
    for (const c of latest.chests ?? []) {
      const mine = c[3] === myId;
      const pulse = 0.5 + 0.5 * Math.sin(performance.now() / 260);
      if (mine) {
        fxLayer.circle(c[1], c[2], CHEST_OPEN_RADIUS).stroke({ width: 2, color: 0xffd45d, alpha: 0.25 + 0.35 * pulse });
        fxLayer.circle(c[1], c[2], 34).fill({ color: 0xffd45d, alpha: 0.12 + 0.12 * pulse });
      }
      const body = mine ? 0x9a6a2b : 0x4a3a28;
      const band = mine ? 0xffd45d : 0x7a6a4a;
      fxLayer
        .roundRect(c[1] - 17, c[2] - 12, 34, 24, 4)
        .fill(body)
        .stroke({ width: 2, color: 0x1a1208 })
        .rect(c[1] - 17, c[2] - 4, 34, 6)
        .fill(band)
        .rect(c[1] - 3, c[2] - 6, 6, 10)
        .fill(mine ? 0xfff0b0 : 0xb8a888);
    }
    for (const w of latest.enemies) {
      if (w[5] <= 0) continue;
      const v = enemies.views.get(w[0]);
      const st = ENEMY_STATS[w[4]]!;
      const bst = w[11] === 1 ? bossBasicStats(w[4]!) : st; // 장군은 기본 공격 사거리·각도가 더 크다
      if (v && w[4] !== MAGE_TYPE) drawTelegraph(v.x, v.y, w[6], bst.reach, bst.arc, bst.ranged, w[5], 0xff3b3b, w[4] === 0 || w[4] === SPEAR_TYPE ? w[4] : -1, ENEMY_BOX_WIDTH_MULT[w[4]!]); // 적 마법사의 예고는 낙하 지점 표시가 대신한다
    }
    for (const w of latest.mercs) {
      if (w[5] === undefined || w[6] <= 0) continue;
      const v = mercs.views.get(w[0]);
      const st = MERC_STATS[w[4]]!;
      if (v && w[4] !== MAGE_TYPE) drawTelegraph(v.x, v.y, w[7], st.reach, st.arc, st.ranged, w[6], ownerColor(w[5]), usesBox(w[4]) ? w[4] : -1); // 마법사의 예고는 낙하 지점 표시가 대신한다
    }

    // 방패(검방병): 정면을 막는 호. 깨지면 회색으로 비고, 재생되면 다시 파랗게 돌아온다.
    const shieldArc = (x: number, y: number, face: number, ratio: number, regen: number, radius: number, color: number) => {
      if (ratio <= 0 && regen <= 0) return;
      const a0 = face - SHIELD_FRONT_ARC;
      fxLayer
        .moveTo(x + Math.cos(a0) * radius, y + Math.sin(a0) * radius)
        .arc(x, y, radius, a0, face + SHIELD_FRONT_ARC)
        .stroke(ratio > 0 ? { width: 3 + 3 * ratio, color, alpha: 0.45 + 0.4 * ratio } : { width: 2, color: 0x7a8294, alpha: 0.45 });
    };
    for (const w of latest.enemies) {
      if (w[4] !== SHIELD) continue;
      const v = enemies.views.get(w[0]);
      if (v) shieldArc(v.x, v.y, w[8], w[7] / 100, w[10], (ENEMY_STATS[SHIELD]!.radius + 12) * (w[11] === 1 ? BOSS_SIZE : 1), 0xffa89a);
    }
    for (const w of latest.mercs) {
      if (w[4] !== SHIELD || w[8] > 0) continue;
      const v = mercs.views.get(w[0]);
      if (v) shieldArc(v.x, v.y, w[12], w[11] > 0 ? w[10] / w[11] : 0, w[14], MERC_STATS[SHIELD]!.radius + 12, 0x8fd0ff);
    }
    // 공포에 질려 도망치는 용병: 머리 위에 느낌표
    const scared = new Set(latest.players.filter((q) => q.shaken > 0).map((q) => q.id));
    if (scared.size > 0) {
      for (const w of latest.mercs) {
        if (w[8] > 0 || !scared.has(w[5])) continue;
        const v = mercs.views.get(w[0]);
        if (!v) continue;
        const ty = v.y - allyTex[w[4]]!.height * SPRITE_SCALE * SPRITE_ANCHOR_Y - 22;
        fxLayer
          .roundRect(v.x - 3, ty, 6, 11, 2)
          .fill(0xffd45d)
          .stroke({ width: 1.2, color: 0x6a1a00 })
          .circle(v.x, ty + 16, 3)
          .fill(0xffd45d)
          .stroke({ width: 1.2, color: 0x6a1a00 });
      }
    }
    // 장군: 발밑에 금빛 고리
    for (const w of latest.enemies) {
      if (w[11] !== 1 || ((w[14] ?? 0) & EF_STEALTH) !== 0) continue; // 은신 중에는 발밑 고리도 숨겨 위치를 알 수 없게 한다
      const v = enemies.views.get(w[0]);
      if (v) fxLayer.ellipse(v.x, v.y + 22, 34, 15).stroke({ width: 3, color: 0xffd45d, alpha: 0.85 });
    }
    // 서버가 알려 준 순간 효과(명중·방패·부활)
    // 근접 타격 불꽃: 맞은 자리에서 짧은 선이 사방으로 튄다
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i]!;
      sp.age += ticker.deltaMS / 1000;
      const t = sp.age / (sp.sp ? 0.26 : 0.18);
      if (t >= 1) {
        sp.sp?.destroy();
        sparks.splice(i, 1);
        continue;
      }
      if (sp.sp) {
        // 그림 6컷: 맞은 자리에서 터졌다가 흩어진다
        const texs = sp.big ? sparkCritTex : sparkTex;
        const tex = texs[Math.min(5, Math.floor(t * 6))]!;
        sp.sp.texture = tex;
        sp.sp.width = sp.big ? 120 : 72;
        sp.sp.height = (sp.sp.width * tex.height) / tex.width;
        continue;
      }
      const n = sp.big ? 7 : 5;
      for (let j = 0; j < n; j++) {
        const a = sp.ang + (j * Math.PI * 2) / n;
        const r0 = (sp.big ? 8 : 5) + (sp.big ? 20 : 13) * t;
        const r1 = r0 + (sp.big ? 11 : 7) * (1 - t);
        fxLayer
          .moveTo(sp.x + Math.cos(a) * r0, sp.y + Math.sin(a) * r0)
          .lineTo(sp.x + Math.cos(a) * r1, sp.y + Math.sin(a) * r1)
          .stroke({ width: sp.big ? 3 : 2, color: sp.big ? 0xffd45d : 0xfff2c8, alpha: 0.95 * (1 - t) });
      }
    }
    // 앞으로 쏠리는 동작: 때린 유닛 그림이 휘두른 쪽으로 빠르게 밀렸다 돌아온다
    for (const [spr, lg] of lunges) {
      lg.age += ticker.deltaMS / 1000;
      if (lg.age >= lg.dur || spr.destroyed) {
        if (!spr.destroyed) spr.position.set(0, 0);
        lunges.delete(spr);
        continue;
      }
      const k = Math.sin((lg.age / lg.dur) * Math.PI);
      spr.position.set(Math.cos(lg.ang) * lg.amp * k, Math.sin(lg.ang) * lg.amp * k * 0.7);
    }
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i]!;
      b.age += ticker.deltaMS / 1000;
      const t = b.age / BURST_SEC;
      if (t >= 1) {
        bursts.splice(i, 1);
        continue;
      }
      if (b.kind === EVT_SHIELD_BLOCK) {
        const r = 22 + 8 * t;
        fxLayer
          .moveTo(b.x + Math.cos(b.ang - 0.7) * r, b.y + Math.sin(b.ang - 0.7) * r)
          .arc(b.x, b.y, r, b.ang - 0.7, b.ang + 0.7)
          .stroke({ width: 4 * (1 - t) + 1, color: 0xbfe6ff, alpha: 0.9 * (1 - t) });
      } else if (b.kind === EVT_SHIELD_BREAK) {
        fxLayer.circle(b.x, b.y, 14 + 34 * t).stroke({ width: 5 * (1 - t) + 1, color: 0x8fd0ff, alpha: 0.9 * (1 - t) });
      } else if (b.kind === EVT_BACKSTAB) {
        // 등 뒤에서 베는 주황 사선
        const dx = Math.cos(b.ang);
        const dy = Math.sin(b.ang);
        fxLayer
          .moveTo(b.x - dx * 4 - dy * 16, b.y - dy * 4 + dx * 16)
          .lineTo(b.x + dx * 4 + dy * 16, b.y + dy * 4 - dx * 16)
          .stroke({ width: 4 * (1 - t) + 1, color: 0xff8a3b, alpha: 0.95 * (1 - t) });
      } else if (b.kind === EVT_DODGE) {
        fxLayer.circle(b.x, b.y, 10 + 22 * t).stroke({ width: 2, color: 0xffffff, alpha: 0.8 * (1 - t) });
      } else if (b.kind === EVT_CRIT) {
        fxLayer.star(b.x, b.y - 10 * t, 5, 12 + 10 * t, 5).fill({ color: 0xffd45d, alpha: 0.95 * (1 - t) }).stroke({ width: 1.5, color: 0xff8a3b, alpha: 1 - t });
      } else if (b.kind === EVT_REVIVE) {
        fxLayer.circle(b.x, b.y, 10 + 60 * t).stroke({ width: 6 * (1 - t) + 1, color: 0x7be08f, alpha: 0.9 * (1 - t) });
      }
    }

    // 병종 선택 표시: 범례를 노랗게, 일부만 선택했을 때는 그 병종 용병 발밑에 고리를 그린다
    for (const it of legendLabels) it.label.style.fill = it.mask === selMask ? 0xffe08a : 0xcfd3dc;
    if (selMask !== ALL_MASK) {
      for (const w of latest.mercs) {
        if (w[5] !== myId || w[8] > 0 || !(selMask & (1 << w[4]))) continue;
        fxLayer.circle(w[1], w[2], 20).stroke({ width: 2, color: 0xffe08a, alpha: 0.75 });
      }
    }
    // 지점 방어: 지키는 지점에 깃발과 구역을 표시한다
    for (const hp of latest.players) {
      for (const [hpx, hpy] of holdPoints(hp)) {
      const hc = ownerColor(hp.id);
      const own = hp.id === myId;
      fxLayer
        .circle(hpx, hpy, 130)
        .fill({ color: hc, alpha: own ? 0.06 : 0.03 })
        .stroke({ width: own ? 2 : 1, color: hc, alpha: own ? 0.55 : 0.3 })
        .moveTo(hpx, hpy + 8)
        .lineTo(hpx, hpy - 36)
        .stroke({ width: 3, color: 0xe8e8e8, alpha: own ? 0.95 : 0.6 })
        .poly([hpx, hpy - 36, hpx + 24, hpy - 28, hpx, hpy - 20])
        .fill({ color: hc, alpha: own ? 0.95 : 0.6 });
      }
    }

    // 마법사 운석: 낙하 지점 예고(진해지는 원과 줄어드는 고리), 마지막에 하늘에서 떨어지는 운석, 폭발과 그을음
    const now = performance.now();
    const liveKeys = new Set<number>();
    for (const [key, mx, my, prog, radius, owner, total] of latest.meteors ?? []) {
      const fallFrom = Math.max(0.3, Math.min(0.95, 1 - 0.6 / Math.max(0.6, (total ?? 30) / 10))); // 폭발 약 0.6초 전부터 낙하(소리의 충돌 시점과 맞춘다)
      const p = prog / 100;
      const pulse = 0.5 + 0.5 * Math.sin(now / 130);
      // 토너먼트의 상대편 운석은 적처럼 진하게: 상대 주인공은 빨강, 상대 용병은 주황(내 편은 파랑·초록 그대로)
      const foeSide = owner > 0 && teamSide(owner) === "red";
      const friendly = owner > 0 && !foeSide; // 아군의 운석: 용병 마법사는 옅은 초록, 주인공(시전자 번호가 음수)은 파랑
      const heroMeteor = friendly && key < 0;
      const foeHero = foeSide && key < 0;
      const bossMeteor = owner === 0 && (latest.enemies.find((q) => q[0] === key)?.[11] ?? 0) === 1; // 보스의 마법: 붉은 주황
      // 운석 그림(낙하·폭발·그을음)은 누가 쏘든 같은 원본 색이고, 낙하 지점 위험 표시만 적(주황)·보스(붉은 주황)·아군(옅은 초록·파랑)으로 나눈다. 적의 마법은 피하라고 진하게 표시한다.
      const cFill = heroMeteor ? 0x8ec8ff : friendly ? 0xa8e8b4 : foeHero ? 0xff2a2a : bossMeteor ? 0xff4a1a : 0xff9a2a;
      const cEdge = heroMeteor ? 0x9fd2ff : friendly ? 0xb4f0bf : foeHero ? 0xff4a4a : bossMeteor ? 0xff5a2a : 0xff8a3a;
      const cSweep = heroMeteor ? 0x6aaaf0 : friendly ? 0x8fdca0 : foeHero ? 0xe01818 : bossMeteor ? 0xe03a10 : 0xff8a1a;
      const strong = !friendly;
      // 낙하 예고: 원 안의 음영이 시계처럼(위에서 시계 방향) 차올라, 한 바퀴를 다 돌면 운석이 떨어진다
      const a0 = -Math.PI / 2;
      const a1 = a0 + Math.PI * 2 * p;
      fxLayer
        .circle(mx, my, radius)
        .fill({ color: cFill, alpha: strong ? 0.1 : 0.05 })
        .stroke({ width: (strong ? 3 : 2) + 2 * p + (bossMeteor ? 1 : 0), color: cEdge, alpha: (friendly ? 0.3 : 0.4) + 0.3 * p + 0.15 * pulse });
      if (p > 0.005) {
        fxLayer
          .moveTo(mx, my)
          .arc(mx, my, radius, a0, a1)
          .closePath()
          .fill({ color: cSweep, alpha: (friendly ? 0.2 : bossMeteor ? 0.36 : 0.3) + 0.1 * pulse * p })
          .moveTo(mx, my)
          .lineTo(mx + Math.cos(a1) * radius, my + Math.sin(a1) * radius)
          .stroke({ width: 3, color: heroMeteor ? 0xe0f0ff : friendly ? 0xe0ffe6 : 0xffe0a0, alpha: friendly ? 0.6 : 0.8 });
      }
      if (p >= fallFrom) {
        liveKeys.add(key);
        let sp = falling.get(key);
        if (!sp) {
          sp = new Sprite(meteorTex[0]!);
          audio.play("meteor_fall", { x: mx, y: my }); // 떨어지기 시작할 때 한 덩어리(낙하음 → 폭발음)로 낸다
          sp.anchor.set(0.2, 0.8);
          skyLayer.addChild(sp);
          falling.set(key, sp);
        }
        const t = Math.min(1, (p - fallFrom) / (1 - fallFrom));
        const dist = 680 * (1 - t) ** 1.5;
        sp.texture = meteorTex[Math.min(5, Math.floor(t * 6))]!;
        sp.scale.set(radius / 130);
        sp.position.set(mx + METEOR_DIR.x * dist, my + METEOR_DIR.y * dist);
      }
    }
    for (const [key, sp] of falling) {
      if (liveKeys.has(key)) continue;
      sp.destroy();
      falling.delete(key);
    }
    for (let i = blasts.length - 1; i >= 0; i--) {
      const b = blasts[i]!;
      b.age += ticker.deltaMS / 1000;
      if (b.age >= SCORCH_SEC) {
        b.boom?.destroy();
        b.scorch?.destroy();
        blasts.splice(i, 1);
        continue;
      }
      if (!b.scorch) {
        b.scorch = new Sprite(scorchTex[0]!);
        b.scorch.anchor.set(0.5, 0.5);
        b.scorch.position.set(b.x, b.y);
        b.scorch.scale.set(b.r / 62);
        groundFx.addChild(b.scorch);
      }
      if (!b.boom) {
        b.boom = new Sprite(boomTex[0]!);
        b.boom.anchor.set(0.5, 0.82);
        b.boom.position.set(b.x, b.y);
        b.boom.scale.set(b.r / 70);
        skyLayer.addChild(b.boom);
      }
      const st = b.age / SCORCH_SEC;
      b.scorch.texture = scorchTex[Math.min(4, Math.floor(st * 5))]!;
      b.scorch.alpha = st < 0.7 ? 0.95 : 0.95 * (1 - (st - 0.7) / 0.3);
      if (b.age < BOOM_SEC) {
        const bt = b.age / BOOM_SEC;
        b.boom.visible = true;
        b.boom.texture = boomTex[Math.min(4, Math.floor(bt * 5))]!;
        b.boom.alpha = bt < 0.8 ? 1 : 1 - (bt - 0.8) / 0.2;
      } else b.boom.visible = false;
    }

    // 후퇴 흙먼지: 4컷을 0.3초 동안 재생
    for (let i = backDusts.length - 1; i >= 0; i--) {
      const bd = backDusts[i]!;
      const f = Math.floor((performance.now() - bd.t0) / 75);
      if (f >= 4) {
        bd.sp.destroy();
        backDusts.splice(i, 1);
      } else {
        const t = backDustTex[f]!;
        bd.sp.texture = t;
        bd.sp.width = 120;
        bd.sp.height = (120 * t.height) / t.width;
      }
    }
    // 후퇴 바람선: 3컷을 0.21초 동안 재생
    for (let i = backWinds.length - 1; i >= 0; i--) {
      const bw = backWinds[i]!;
      const f = Math.floor((performance.now() - bw.t0) / 70);
      if (f >= 3) {
        bw.sp.destroy();
        backWinds.splice(i, 1);
      } else {
        const t = backWindTex[f]!;
        bw.sp.texture = t;
        bw.sp.width = 150;
        bw.sp.height = (150 * t.height) / t.width;
      }
    }
    // 돌진 잔상: 시간이 갈수록 옅어지며 사라진다
    for (let i = dashGhosts.length - 1; i >= 0; i--) {
      const g = dashGhosts[i]!;
      g.age += ticker.deltaMS / 1000;
      g.sp.alpha = 0.55 * Math.max(0, 1 - g.age / DASH_GHOST_LIFE);
      if (g.age >= DASH_GHOST_LIFE) {
        g.sp.destroy();
        dashGhosts.splice(i, 1);
      }
    }
    for (let i = ghostCavs.length - 1; i >= 0; i--) {
      const g = ghostCavs[i]!;
      const dt = ticker.deltaMS / 1000;
      g.age += dt;
      g.root.x += g.vx * dt;
      g.root.y += g.vy * dt;
      const u = g.age / g.life;
      g.root.alpha = u < 0.15 ? u / 0.15 : Math.max(0, 1 - (u - 0.15) / 0.85); // 서서히 나타났다가 흩어진다
      if (g.age >= g.life) {
        g.root.destroy({ children: true });
        ghostCavs.splice(i, 1);
      }
    }
    for (let i = mercSkillFx.length - 1; i >= 0; i--) {
      const f = mercSkillFx[i]!;
      const dt = ticker.deltaMS / 1000;
      f.age += dt;
      f.sp.x += f.vx * dt;
      f.sp.y += f.vy * dt;
      const n = f.frames.length;
      const idx = f.loop ? Math.floor(f.age * (n / 0.36)) % n : Math.min(n - 1, Math.floor((f.age / f.life) * n));
      const t = f.frames[idx];
      if (t) f.sp.texture = t;
      const rest = f.life - f.age;
      f.sp.alpha = rest < 0.25 ? Math.max(0, rest / 0.25) : 1;
      if (f.age >= f.life) {
        f.sp.destroy();
        mercSkillFx.splice(i, 1);
      }
    }
    // 철퇴 충격파: 고리 6컷(0.5초)과 갈라진 자국(1.6초 동안 서서히 사라짐)
    for (let i = slamFx.length - 1; i >= 0; i--) {
      const f = slamFx[i]!;
      f.age += ticker.deltaMS / 1000;
      if (f.kind === 0) {
        const t = slamWaveTex[Math.min(5, Math.floor(f.age / 0.085))]!;
        f.sp.texture = t;
        f.sp.width = f.r * 2.5;
        f.sp.height = (f.sp.width * t.height) / t.width;
        f.sp.alpha = 1;
        if (f.age >= 0.52) {
          f.sp.destroy();
          slamFx.splice(i, 1);
        }
      } else {
        f.sp.alpha = f.age < 0.5 ? 1 : Math.max(0, 1 - (f.age - 0.5) / 1.1);
        if (f.age >= 1.6) {
          f.sp.destroy();
          slamFx.splice(i, 1);
        }
      }
    }
    // 던진 철퇴 충격: 4컷을 0.4초 동안 재생하고 마지막에 서서히 사라진다
    for (let i = maceHits.length - 1; i >= 0; i--) {
      const mh = maceHits[i]!;
      mh.age += ticker.deltaMS / 1000;
      const k = Math.min(3, Math.floor(mh.age / 0.1));
      const tex = maceHitTex[k]!;
      mh.sp.texture = tex;
      mh.sp.width = mh.r * 2.3; // 폭발 반경(스킬 효과 카드 반영)에 맞춘다
      mh.sp.height = (mh.sp.width * tex.height) / tex.width;
      mh.sp.alpha = mh.age < 0.3 ? 1 : Math.max(0, 1 - (mh.age - 0.3) / 0.2);
      if (mh.age >= 0.5) {
        mh.sp.destroy();
        maceHits.splice(i, 1);
      }
    }
    // 마법사 방벽(스페이스 스킬): 얇은 벽. 내구도가 줄면 투명해지고 금이 간다
    const wallSeen = new Set<number>();
    for (const wl of latest.walls ?? []) {
      const [wid, wx, wy, wa, hl, ht, hpPct, wowner] = wl;
      const seg3 = wallSeg3Tex.every((t) => t !== null);
      if (seg3 || wallSegTex.every((row) => row.every((t) => t !== null))) {
        // 수정 조각을 방벽 선을 따라 세운다(회전 없음). 내구도에 따라 온전함 / 금이 감 / 거의 부서짐 조각으로 바뀐다.
        wallSeen.add(wid);
        const state = wallRiseTex.every((t) => t !== null) && wallFadeTex.every((t) => t !== null) ? 0 : hpPct > 60 ? 0 : hpPct > 25 ? 1 : 2; // 생성·소멸 그림이 있으면 금 간 모습 없이 온전한 조각만 쓴다
        const step = seg3 ? WALL_SEG3_STEP : WALL_PIECE_STEP;
        const n = Math.max(2, Math.ceil((2 * hl) / step) + 1);
        let pcs = wallPieces.get(wid);
        if (!pcs) {
          pcs = [];
          wallPieces.set(wid, pcs);
          audio.play("skill_wall_up", { x: wx, y: wy });
        }
        const cs = Math.cos(wa);
        const sn = Math.sin(wa);
        for (let k = 0; k < n; k++) {
          const u = -hl + ((2 * hl) / (n - 1)) * k;
          const px = wx + u * cs;
          const py = wy + u * sn;
          let pc = pcs[k];
          if (!pc) {
            pc = { sp: new Sprite(wallSegTex[0]![0]!), high: false, t0: performance.now() + k * WALL_RISE_STEP_MS };
            pc.sp.anchor.set(0.5, 0.94); // 바닥선이 판정 위치
            terrainLow.addChild(pc.sp);
            pcs[k] = pc;
          }
          const rel = performance.now() - pc.t0;
          const riseF = Math.floor(rel / WALL_RISE_FRAME_MS);
          pc.sp.visible = rel >= 0 || !wallRiseTex.every((t) => t !== null); // 아직 솟을 차례가 아니면 숨긴다
          if (seg3 && wallRiseTex.every((t) => t !== null) && riseF < 5) {
            // 땅에서 솟는 5컷(그림 너비 중 수정이 약 200px라 조각 너비 약 104px에 맞게 줄인다)
            const rt = wallRiseTex[Math.max(0, riseF)]!;
            pc.sp.texture = rt;
            pc.sp.anchor.set(0.5, WALL_ANIM_GROUND);
            pc.sp.scale.set(0.52);
          } else {
            const tex = seg3 ? wallSeg3Tex[state]! : wallSegTex[state]![(k + wid) % 3]!;
            pc.sp.texture = tex;
            pc.sp.anchor.set(0.5, 0.94);
            const pw = seg3 ? tex.width * WALL_SEG3_SCALE : WALL_PIECE_W;
            pc.sp.width = pw;
            pc.sp.height = (pw * tex.height) / tex.width;
            if (seg3 && (k + wid) % 2 === 1) pc.sp.scale.x = -Math.abs(pc.sp.scale.x); // 좌우를 번갈아 뒤집는다(매 프레임 부호를 새로 정함)
            else pc.sp.scale.x = Math.abs(pc.sp.scale.x);
          }
          pc.sp.position.set(px, py);
          pc.sp.zIndex = py;
          // 유닛이 조각 뒤에 서 있으면 조각을 유닛 위에 그린다(바위·나무와 같은 규칙)
          let behind = false;
          const half = (seg3 ? 64 : WALL_PIECE_W) / 2;
          const top = py - pc.sp.height;
          const check = (v: { x: number; y: number }) => {
            if (!behind && Math.abs(v.x - px) < half && v.y < py && v.y > top) behind = true;
          };
          for (const v of players.views.values()) check(v);
          if (!behind) for (const v of mercs.views.values()) check(v);
          if (!behind) for (const v of enemies.views.values()) check(v);
          if (behind !== pc.high) {
            pc.high = behind;
            (behind ? terrainHigh : terrainLow).addChild(pc.sp);
          }
          pc.sp.alpha = seeThru(pc.sp.alpha, behind); // 유닛을 가리면 반투명
        }
        for (let k = n; k < pcs.length; k++) pcs[k]!.sp.destroy();
        pcs.length = n;
        if (wowner === myId) fxLayer.circle(wx, wy, 4).fill({ color: 0xffe08a, alpha: 0.9 }); // 내 방벽 표시
        continue;
      }
      if (wallTex.every((t) => t !== null)) {
        // 조각 그림이 없으면 평면 띠 그림(이전 시안)
        wallSeen.add(wid);
        let sp = wallSprites.get(wid);
        if (!sp) {
          sp = new Sprite(wallTex[0]!);
          sp.anchor.set(0.5);
          groundFx.addChild(sp);
          wallSprites.set(wid, sp);
        }
        sp.texture = wallTex[hpPct > 60 ? 0 : hpPct > 25 ? 1 : 2]!;
        sp.position.set(wx, wy);
        sp.rotation = wa;
        sp.width = 2 * hl + 16;
        sp.height = (sp.width * 85) / 660;
        if (wowner === myId) fxLayer.circle(wx, wy, 4).fill({ color: 0xffe08a, alpha: 0.9 });
        continue;
      }
      const cs = Math.cos(wa);
      const sn = Math.sin(wa);
      const pts = ([[-hl, -ht], [hl, -ht], [hl, ht], [-hl, ht]] as const).flatMap(([u, vv]) => [wx + u * cs - vv * sn, wy + u * sn + vv * cs]);
      const frac = hpPct / 100;
      fxLayer.poly(pts).fill({ color: 0xa9c7ff, alpha: 0.25 + 0.4 * frac }).stroke({ width: 3, color: wowner === myId ? 0xffe08a : 0xe8f0ff, alpha: 0.9 });
      if (frac < 0.6) fxLayer.moveTo(wx - sn * 0 - cs * hl * 0.4, wy - sn * hl * 0.4).lineTo(wx + cs * hl * 0.1 - sn * ht, wy + sn * hl * 0.1 + cs * ht).stroke({ width: 2, color: 0x1a2336, alpha: 0.8 });
    }
    for (const [id, sp] of wallSprites) {
      if (!wallSeen.has(id)) {
        sp.destroy();
        wallSprites.delete(id); // 사라진 방벽
      }
    }
    for (const [id, pcs] of wallPieces) {
      if (!wallSeen.has(id)) {
        const gone = pcs[Math.floor(pcs.length / 2)];
        if (gone) audio.play("skill_wall_break", { x: gone.sp.x, y: gone.sp.y });
        // 시간이 다 된 방벽: 조각마다 그 자리에서 조용히 사라지는 4컷을 재생한다(그림이 없으면 바로 지운다)
        const fadeOk = wallFadeTex.every((t) => t !== null);
        const now = performance.now();
        pcs.forEach((pc, k) => {
          if (fadeOk && pc.sp.visible) {
            const sp = new Sprite(wallFadeTex[0]!);
            sp.anchor.set(0.5, WALL_ANIM_GROUND);
            sp.scale.set(0.42);
            sp.position.copyFrom(pc.sp.position);
            sp.zIndex = pc.sp.zIndex;
            terrainLow.addChild(sp);
            wallFades.push({ sp, t0: now + k * 40 });
          }
          pc.sp.destroy();
        });
        wallPieces.delete(id);
      }
    }
    for (let i = wallFades.length - 1; i >= 0; i--) {
      const wf = wallFades[i]!;
      const el = performance.now() - wf.t0;
      const f = Math.floor(el / WALL_FADE_FRAME_MS);
      if (f >= 4) {
        wf.sp.destroy();
        wallFades.splice(i, 1);
      } else {
        wf.sp.visible = el >= 0;
        wf.sp.texture = wallFadeTex[Math.max(0, f)]!;
      }
    }
    // 근접 무기 휘두르기 이펙트와 레벨업 밀어내기 고리
    for (const p of latest.players) {
      const w = WEAPONS[p.weapon]!;
      const v = players.views.get(p.id);
      const aimS = aimShown.get(p.id) ?? p.aim; // 부드럽게 따라간 조준 방향(위 플레이어 그리기에서 갱신)
      // 기마 가속: 달리는 동안 몸 뒤로 바람 궤적이 흐른다. 오른쪽 끝의 빛 덩어리는 주인공 몸 아래에 가려지도록 깐다(groundFx는 유닛 아래).
      if (boostTex.every((t) => t !== null)) {
        let bf = boostFx.get(p.id);
        const active = !!v && (p.bst ?? 0) > 0 && !p.down && w.type === 0; // 기마 무기일 때만
        if (v && active) {
          if (!bf) {
            const sp = new Sprite(boostTex[0]!);
            sp.anchor.set(0.97, 0.5); // 오른쪽 끝(빛 덩어리)이 주인공 위치
            groundFx.addChild(sp);
            bf = { sp, px: v.x, py: v.y, ang: 0 };
            boostFx.set(p.id, bf);
          }
          const dx = v.x - bf.px;
          const dy = v.y - bf.py;
          const moving = Math.hypot(dx, dy) > 0.6;
          if (moving) bf.ang = Math.atan2(dy, dx);
          bf.px = v.x;
          bf.py = v.y;
          bf.sp.visible = moving;
          bf.sp.position.set(v.x, v.y + 4);
          bf.sp.rotation = bf.ang;
          bf.sp.texture = boostTex[Math.floor(performance.now() / 50) % 6]!;
          bf.sp.width = 150;
          bf.sp.height = (150 * bf.sp.texture.height) / bf.sp.texture.width;
          // 시작 폭발: 달리기 시작한 첫 순간 그 자리에서 한 번 터지고, 달리는 방향 기준으로 돌려 놓는다
          if (moving && !bf.burstDone && boostStartTex.every((t) => t !== null)) {
            bf.burstDone = true;
            bf.burstT = performance.now();
            const b = new Sprite(boostStartTex[0]!);
            b.anchor.set(0.5, 0.5);
            b.position.set(v.x, v.y);
            b.rotation = bf.ang;
            groundFx.addChild(b);
            bf.burst = b;
          }
        } else if (bf) {
          // 달리다가 가속이 끝난 경우에만 마무리 이펙트(죽거나 무기를 바꾼 경우도 포함해 몸 위치에서 터진다)
          if (v && bf.burstDone && boostEndTex.every((t) => t !== null) && !boostEnds.has(p.id)) {
            const e = new Sprite(boostEndTex[0]!);
            e.anchor.set(0.5, 0.5);
            e.rotation = bf.ang;
            e.position.set(v.x, v.y);
            groundFx.addChild(e);
            boostEnds.set(p.id, { sp: e, t0: performance.now(), ang: bf.ang });
            audio.play("skill_boost_end", { x: v.x, y: v.y });
          }
          bf.sp.destroy();
          bf.burst?.destroy();
          boostFx.delete(p.id);
        }
      }
      const df = dashFx.get(p.id);
      if (df) {
        if (!v || performance.now() - df.t0 > 260) dashFx.delete(p.id); // 돌진(0.18초)이 끝나면 더 남기지 않는다
        else {
          // 돌진은 한두 프레임에 끝나므로, 지나온 선을 따라 일정 간격으로 잔상을 채운다
          let d = Math.hypot(v.x - df.lx, v.y - df.ly);
          while (d >= DASH_GHOST_GAP) {
            const k = DASH_GHOST_GAP / d;
            df.lx += (v.x - df.lx) * k;
            df.ly += (v.y - df.ly) * k;
            spawnDashGhost(p.id, df.lx, df.ly);
            d = Math.hypot(v.x - df.lx, v.y - df.ly);
          }
        }
      }
      if (guardReady) {
        // 무적 막: 몸을 따라다니며 켜짐 → 반복 → (무적이 끝나면) 흩어짐 순서로 재생한다. 막은 주인공 아래에 깔려 몸이 보인다.
        const inv = !!v && p.invuln > 0 && !p.down;
        let gf = guardFx.get(p.id);
        if (inv && !gf) {
          const sp = new Sprite(guardTex[0]![0]!);
          sp.anchor.set(0.5, 0.5);
          groundFx.addChild(sp);
          gf = { sp, phase: 0, t0: performance.now() };
          if (v) audio.play("skill_guard", { x: v.x, y: v.y });
          guardFx.set(p.id, gf);
        }
        if (gf) {
          if (!inv && gf.phase !== 2) {
            gf.phase = 2;
            if (v) audio.play("skill_guard_end", { x: v.x, y: v.y });
            gf.t0 = performance.now();
          }
          const el = performance.now() - gf.t0;
          let tex: Texture;
          let wpx = 126;
          if (gf.phase === 0) {
            const f = Math.floor(el / 50);
            if (f >= 4) {
              gf.phase = 1;
              gf.t0 = performance.now();
              tex = guardTex[1]![0]!;
            } else tex = guardTex[0]![f]!;
          } else if (gf.phase === 1) tex = guardTex[1]![Math.floor(el / 60) % 6]!;
          else {
            const f = Math.floor(el / 60);
            tex = guardTex[2]![Math.min(3, f)]!;
            wpx = 140;
            if (f >= 4) {
              gf.sp.destroy();
              guardFx.delete(p.id);
              tex = null as unknown as Texture;
            }
          }
          if (tex && v) {
            gf.sp.texture = tex;
            gf.sp.width = wpx;
            gf.sp.height = (wpx * tex.height) / tex.width;
            gf.sp.position.set(v.x, v.y - 6);
          }
        }
      }
      const be = boostEnds.get(p.id);
      if (be) {
        const f = Math.floor((performance.now() - be.t0) / 70);
        if (f >= 6 || !v) {
          be.sp.destroy();
          boostEnds.delete(p.id);
        } else {
          const t = boostEndTex[f]!;
          be.sp.texture = t;
          be.sp.width = 150;
          be.sp.height = (150 * t.height) / t.width;
          be.sp.position.set(v.x, v.y);
        }
      }
      const bfx = boostFx.get(p.id);
      if (bfx?.burst) {
        const f = Math.floor((performance.now() - bfx.burstT!) / 70);
        if (f >= 6) {
          bfx.burst.destroy();
          bfx.burst = undefined;
        } else {
          const t = boostStartTex[f]!;
          if (v) bfx.burst.position.set(v.x, v.y); // 달리는 몸을 따라다니며 터진다
          bfx.burst.texture = t;
          bfx.burst.width = 150;
          bfx.burst.height = (150 * t.height) / t.width;
        }
      }
      if (!guardReady && v && p.invuln > 0 && !p.down) fxLayer.circle(v.x, v.y, 27 + 2 * Math.sin(performance.now() / 90)).stroke({ width: 3, color: 0x9be8ff, alpha: 0.85 }).circle(v.x, v.y, 24).fill({ color: 0x9be8ff, alpha: 0.12 }); // 무적
      const reachNow = p.hs?.[2] || w.reach; // 사거리·범위 카드가 반영된 값(철퇴는 범위가 사거리로 간다)
      const arcNow = meleeArc(w.type, w.arc, p.hs?.[6] || 1);
      if (v && (p.sm ?? 0) > 0 && !p.down) {
        // 철퇴 충격파 모으기: 찍을 범위(바깥 고리)와 룬 원이 점점 밝아지고, 다 모이면 터진다
        const R = p.smR ?? 190;
        const prog = Math.max(0, Math.min(1, 1 - (p.sm ?? 0) / (p.smMax || 1)));
        const pulse = 0.5 + 0.5 * Math.sin(performance.now() / 60);
        fxLayer.circle(v.x, v.y, R).stroke({ width: 3, color: 0xffc27a, alpha: 0.5 + 0.25 * pulse });
        fxLayer
          .circle(v.x, v.y, R * (0.25 + 0.75 * prog))
          .fill({ color: 0xff9a3c, alpha: 0.1 + 0.28 * prog })
          .circle(v.x, v.y, R * (0.25 + 0.75 * prog))
          .stroke({ width: 2, color: 0xffe6b0, alpha: 0.7 });
      }
      if (v && p.wind > 0 && !w.ranged && w.type !== MAGE_TYPE) {
        // 철퇴 준비 동작: 범위가 점점 진하게 차오른다(맞기 직전까지 피하라는 신호가 아니라 휘두르는 타이밍 표시)
        const prog = Math.max(0, Math.min(1, 1 - p.wind / w.windup));
        if (usesBox(w.type)) {
          // 창·기마는 부채꼴이 아니라 앞으로 뻗은 직사각형만 보인다
          drawSpearBox(v.x, v.y, aimS, reachNow * (0.4 + 0.6 * prog), p.hs?.[6] || 1, 0xffc27a, 0.12 + 0.3 * prog, w.type === 0);
        } else {
          fxLayer
            .moveTo(v.x, v.y)
            .arc(v.x, v.y, reachNow * (0.4 + 0.6 * prog), aimS - arcNow, aimS + arcNow)
            .closePath()
            .fill({ color: 0xffc27a, alpha: 0.12 + 0.3 * prog });
        }
      }
      if (!v || p.swing <= 0 || w.ranged || w.type === MAGE_TYPE) continue;
      if (usesBox(w.type)) {
        drawSpearBox(v.x, v.y, aimS, reachNow, p.hs?.[6] || 1, TYPE_COLORS[w.type]!, 0.55 * Math.min(1, p.swing / SWING_VISUAL_SEC), w.type === 0);
        continue;
      }
      fxLayer
        .moveTo(v.x, v.y)
        .arc(v.x, v.y, reachNow, aimS - arcNow, aimS + arcNow)
        .closePath()
        .fill({ color: TYPE_COLORS[w.type]!, alpha: 0.55 * Math.min(1, p.swing / SWING_VISUAL_SEC) });
    }
    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i]!;
      r.age += ticker.deltaMS / 1000;
      if (r.age >= RING_SEC) {
        rings.splice(i, 1);
        continue;
      }
      const k2 = r.age / RING_SEC;
      fxLayer.circle(r.x, r.y, LEVELUP_PUSH_RADIUS * (0.25 + 0.75 * k2)).stroke({ width: 5 * (1 - k2) + 1, color: 0xffe08a, alpha: 0.8 * (1 - k2) });
    }

    {
      // 내가 내린 명령 지점: 종류별 색의 고리와 깃발. 연속 명령이면 지점을 선으로 이어 번호를 붙인다. 오래되면 사라진다
      const nowMs = performance.now();
      orderMarks = orderMarks.filter((m) => nowMs - m.t0 < 40000);
      markG.clear();
      const pulse = 0.5 + 0.5 * Math.sin(nowMs / 260);
      const meP = latest.players.find((p) => p.id === myId);
      let px = meP?.x ?? 0;
      let py = meP?.y ?? 0;
      orderMarks.forEach((m, i) => {
        const col = CMD_COLOR[m.kind];
        if (orderMarks.length > 1 || i > 0) markG.moveTo(px, py).lineTo(m.x, m.y).stroke({ width: 2, color: col, alpha: 0.4 });
        px = m.x;
        py = m.y;
        markG
          .circle(m.x, m.y, 20 + 3 * pulse)
          .stroke({ width: 3, color: col, alpha: 0.5 + 0.35 * pulse })
          .circle(m.x, m.y, 4)
          .fill({ color: col, alpha: 0.95 })
          .moveTo(m.x, m.y - 12)
          .lineTo(m.x, m.y - 40)
          .stroke({ width: 3, color: 0xe8e8e8, alpha: 0.95 })
          .poly([m.x, m.y - 40, m.x + 20, m.y - 33, m.x, m.y - 26])
          .fill({ color: col, alpha: 0.95 });
        const lab = markLabels[i]!;
        lab.visible = true;
        lab.text = orderMarks.length > 1 ? `${i + 1} ${CMD_NAME[m.kind]}` : CMD_NAME[m.kind];
        lab.position.set(m.x, m.y - 42);
      });
      for (let i = orderMarks.length; i < MARK_MAX; i++) markLabels[i]!.visible = false;
    }
    if (dbgOn) {
      dbgG.clear();
      for (const [k, x1, y1, x2, y2] of latest.dbg ?? []) {
        if (k === 0 || k === 1) dbgG.moveTo(x1!, y1!).lineTo(x2!, y2!).stroke({ width: 1.5, color: k === 0 ? 0x66ff88 : 0xff6666, alpha: 0.55 });
        else if (k === 2) dbgG.moveTo(x1!, y1!).lineTo(x2!, y2!).stroke({ width: 2.5, color: 0x66e0ff, alpha: 0.9 }).circle(x2!, y2!, 5).fill({ color: 0x66e0ff, alpha: 0.9 });
        else if (k === 3) dbgG.circle(x1!, y1!, x2!).stroke({ width: 2, color: 0xffa043, alpha: 0.8 });
        else if (k === 4) dbgG.circle(x1!, y1!, 7).stroke({ width: 2, color: 0xffa043, alpha: 0.95 });
        else if (k === 5) dbgG.circle(x1!, y1!, 6).fill({ color: 0xffe14a, alpha: 0.95 });
      }
    }
    // 지형: 유닛이 바위·나무 뒤에 서 있으면 그것을 유닛 위에 그린다
    if (terrain) {
      terrain.setDuel(latest.g?.phase === "tournament");
      const cx = -world.x + app.screen.width / 2;
      const cy = -world.y + app.screen.height / 2;
      for (const tv of tviews) {
        const hw = app.screen.width / 2 + 80;
        const hh = app.screen.height / 2 + 80;
        const vis = tv.maxX > cx - hw && tv.minX < cx + hw && tv.maxY > cy - hh && tv.top < cy + hh && terrain.liveObj(tv.obj) && !(hall && inHall(tv.x, tv.footY, HALL_OUTER));
        tv.sp.visible = vis;
        if (vis && tv.plat) {
          // 고지대: 저지대 유닛이 산 뒤(북쪽)에 서 있을 때만 유닛 위로 올라와 반투명해진다.
          // 고지대 윗면·비탈길·비탈에 유닛이 하나라도 있으면 가림을 끄고 지금처럼 아래에 깐다(올라선 유닛이 가려지지 않게).
          const pl = terrain.plateaus.find((p) => p.obj === tv.obj);
          let behind = false;
          if (pl) {
            const sl = pl.slope;
            const inSlope = (x: number, y: number) => ((x - sl.x) / sl.rx) ** 2 + ((y - sl.y) / sl.ry) ** 2 <= 1.15;
            let occupied = false;
            let back = false;
            const scan = (v: { x: number; y: number }) => {
              if (v.x < tv.minX || v.x > tv.maxX || v.y > tv.maxY || v.y < tv.top) return;
              if (terrain!.elevated(v.x, v.y) || terrain!.onRamp(v.x, v.y) || inSlope(v.x, v.y)) occupied = true;
              else if (Math.abs(v.x - sl.x) < sl.rx && v.y < sl.y - sl.ry * 0.6) back = true; // 산 뒤쪽(북쪽) 저지대
            };
            for (const v of players.views.values()) scan(v);
            for (const v of mercs.views.values()) scan(v);
            for (const v of enemies.views.values()) scan(v);
            behind = back && !occupied;
          }
          if (behind !== tv.high) {
            tv.high = behind;
            (behind ? terrainHigh : terrainFlat).addChild(tv.sp);
          }
          tv.sp.alpha = seeThru(tv.sp.alpha, behind);
          continue;
        }
        if (!vis || !tv.solid) continue;
        let behind = false;
        const check = (v: { x: number; y: number }) => {
          if (!behind && Math.abs(v.x - tv.x) < tv.halfW && v.y < tv.footY && v.y > tv.top) behind = true;
        };
        for (const v of players.views.values()) check(v);
        if (!behind) for (const v of mercs.views.values()) check(v);
        if (!behind) for (const v of enemies.views.values()) check(v);
        if (behind !== tv.high) {
          tv.high = behind;
          (behind ? terrainHigh : terrainLow).addChild(tv.sp);
        }
        if (!(latest?.g?.siege && (inCastleZone(tv.x, tv.footY) || inHall(tv.x, tv.footY, HALL_OUTER)))) tv.sp.alpha = seeThru(tv.sp.alpha, behind); // 유닛을 가리면 반투명해져 위치가 보인다
      }
    }
    // 카메라와 HUD
    const me = players.views.get(myId);
    const meState = latest.players.find((p) => p.id === myId);
    if (meState) audio.setListener(meState.x, meState.y);
    // 쿨타임: 주문·공격이 끝난 뒤 다시 쏠 수 있을 때까지. 왜 발사가 안 되는지 머리 위에 알려 준다.
    const recovering = !!meState && !meState.down && WEAPONS[meState.weapon]?.type === MAGE_TYPE && meState.wind <= 0 && meState.fcd >= 0.4; // 마법사 주인공만
    const archerNow = !!meState && !meState.down && WEAPONS[meState.weapon]?.type === ARCHER_TYPE && WEAPONS[meState.weapon]?.ranged === true && meState.ammo !== undefined;
    ammoLabel.visible = archerNow;
    if (archerNow && meState) {
      const reloading = (meState.rl ?? 0) > 0;
      ammoLabel.text = reloading ? `장전 중 ${(meState.rl ?? 0).toFixed(1)}초` : `화살 ${meState.ammo}/${meState.ammoMax}${meState.ammo === 0 ? " (R: 장전)" : ""}`;
      ammoLabel.style.fill = reloading ? 0xffc27a : meState.ammo! <= 5 ? 0xff6a5a : 0xe6e9f0;
      ammoLabel.position.set(Math.round(me?.x ?? meState.x), Math.round((me?.y ?? meState.y) + 40)); // 주인공 그림과 같은 보간된 위치를 쓴다(서버 좌표는 1초에 20번만 바뀌어 움직이면 떨린다)
    }
    const dryNow = !!meState && !meState.down && !!meState.dry && archerNow;
    recoverLabel.visible = recovering || dryNow;
    if (dryNow && meState) {
      recoverLabel.text = (meState.rl ?? 0) > 0 ? "장전 중에는 쏠 수 없습니다" : "화살이 없습니다! R로 장전하세요";
      recoverLabel.position.set(Math.round(me?.x ?? meState.x), Math.round((me?.y ?? meState.y) - 78));
    } else if (recovering && meState) {
      recoverLabel.text = `쿨타임 ${meState.fcd.toFixed(1)}초`;
      recoverLabel.position.set(Math.round(me?.x ?? meState.x), Math.round((me?.y ?? meState.y) - 78));
    }
    {
      const blindNow = !!meState && ((meState.status ?? 0) & ST_BIT_BLIND) !== 0;
      if (blindNow && !wasBlind) say("실명! 시야가 크게 좁아졌습니다", 2);
      wasBlind = blindNow;
      const dtS = Math.min(0.1, ticker.deltaMS / 1000);
      blindAmt = blindNow ? Math.min(1, blindAmt + dtS * 6) : Math.max(0, blindAmt - dtS * 1.4); // 맞는 순간 확 좁아지고, 풀리면 서서히 돌아온다
      if (blindAmt > 0.01 && meState) {
        const W = app.screen.width;
        const H = app.screen.height;
        const cx = meState.x + world.x;
        const cy = meState.y + world.y;
        const R = Math.max(W, H) * 0.85 * (1 - blindAmt) + 90 * blindAmt; // 가장 좁을 때 반지름 90px
        blindG.clear().rect(0, 0, W, H).fill({ color: 0x000000, alpha: 0.97 * blindAmt }).circle(cx, cy, R).cut();
        for (let i = 0; i < 6; i++) blindG.circle(cx, cy, R - i * 9).stroke({ width: 9, color: 0x000000, alpha: 0.9 * blindAmt * (1 - i / 6) }); // 가장자리를 부드럽게
        blindG.visible = true;
      } else blindG.visible = false;
    }
    const charging = !!meState && meState.chargeLeft > 0;
    chargeMark.visible = chargeLabel.visible = charging;
    if (charging && meState) {
      const pulse = 1 + 0.12 * Math.sin(performance.now() / 120);
      const attack = (meState.chargeKind ?? 0) === 0;
      const col = attack ? 0xffa043 : 0x6fc4ff; // 공격 지시는 주황, 이동 지시는 하늘색
      chargeLabel.text = attack ? "공격" : "이동";
      chargeLabel.style.fill = attack ? 0xffc27a : 0xa8dcff;
      chargeMark
        .clear()
        .circle(0, 0, 26 * pulse)
        .stroke({ width: 3, color: col, alpha: 0.4 + 0.5 * Math.min(1, meState.chargeLeft / 2) })
        .circle(0, 0, 4)
        .fill(col);
      chargeMark.position.set(meState.chargeX, meState.chargeY);
      chargeLabel.position.set(meState.chargeX, meState.chargeY - 32);
    }
    const tourNow = latest.g?.phase === "tournament" ? latest.g.tour : null;
    if (!tourNow && markerTourSeen) clearMarks(); // 토너먼트가 끝나면 내려 둔 명령 표시도 지운다
    markerTourSeen = !!tourNow;
    const duelSpec = !!tourNow && myId !== tourNow.a && myId !== tourNow.b; // 토너먼트 구경꾼
    if (!meState?.down && !duelSpec) spectating = false; // 일어나면(또는 토너먼트가 끝나면) 관전 끝
    let camTarget = me;
    let specName = "";
    if (spectating) {
      // 쓰러졌을 때는 살아 있는 동료를, 토너먼트 구경꾼은 두 선수를 돌아가며 본다
      const alive = duelSpec ? latest.players.filter((q) => q.id === tourNow!.a || q.id === tourNow!.b) : latest.players.filter((q) => q.id !== myId && !q.down);
      specCount = alive.length;
      if (alive.length === 0 || specIndex >= alive.length) {
        spectating = false; // 볼 동료가 없거나 마지막 동료까지 다 봤다
        specIndex = 0;
      } else {
        specIndex = ((specIndex % alive.length) + alive.length) % alive.length;
        const t = alive[specIndex]!;
        camTarget = players.views.get(t.id) ?? me;
        specName = t.name;
      }
    }
    // 용병전(주인공은 구경): 자유 시야. WASD·방향키로 화면을 움직여 용병들의 싸움을 보고, Home이나 스페이스를 누르면 경기장 가운데로 돌아온다.
    const freeCam = !!tourNow && tourNow.mode === TOUR_MERCS && !spectating;
    if (freeCam) {
      if (!freeCamWas) {
        freeCamX = 0;
        freeCamY = 0;
        say("자유 시야: WASD·방향키로 화면을 움직입니다 (Home: 경기장 가운데)", 5);
      }
      const sp = (1100 * ticker.deltaMS) / 1000;
      const fdx = (keys.has("d") || keys.has("arrowright") ? 1 : 0) - (keys.has("a") || keys.has("arrowleft") ? 1 : 0);
      const fdy = (keys.has("s") || keys.has("arrowdown") ? 1 : 0) - (keys.has("w") || keys.has("arrowup") ? 1 : 0);
      if (keys.has("home") || keys.has(" ")) {
        freeCamX = 0;
        freeCamY = 0;
      }
      const lim = TOURNAMENT_ARENA_RADIUS + 250;
      freeCamX = Math.max(-lim, Math.min(lim, freeCamX + fdx * sp));
      freeCamY = Math.max(-lim, Math.min(lim, freeCamY + fdy * sp));
      camTarget = { x: freeCamX, y: freeCamY } as typeof camTarget;
    }
    freeCamWas = freeCam;
    stepFlashes(ticker.deltaMS / 1000);
    if (camTarget) world.position.set(app.screen.width / 2 - camTarget.x, app.screen.height / 2 - camTarget.y);
    if (shakeT > 0) {
      shakeT -= ticker.deltaMS / 1000;
      const a = shakeAmp * Math.max(0, shakeT / shakeDur);
      world.position.x += (Math.random() * 2 - 1) * a;
      world.position.y += (Math.random() * 2 - 1) * a;
    }
    nearCampId = -1;
    if (meState) {
      const m = Math.floor(latest.time / 60);
      const s = Math.floor(latest.time % 60).toString().padStart(2, "0");
      const mine = latest.mercs.filter((w) => w[5] === myId);
      const down = mine.filter((w) => w[8] > 0).length;
      const used = mine.reduce((sum, w) => sum + unitCost(w[4], w[15]), 0);
      const curSt = selectedStance(meState);
      stanceBtns.forEach((b, i) => b.classList.toggle("active", curSt === i));
      updateStats(meState);
      if (skillPrev > 0 && (meState.sk ?? 0) === 0 && !meState.down) audio.play("skill_ready"); // 스킬 쿨타임이 끝났다
      skillPrev = meState.sk ?? 0;
      hudLv.text = `Lv ${meState.level}`;
      hudTime.text = `${m}:${s}`;
      hudHp.text = `HP ${Math.ceil(meState.hp)} / ${meState.maxHp}`;
      hudHp.text += (WEAPONS[meState.weapon]?.type ?? -1) === SHIELD && meState.shieldMax > 0 ? `  ·  방패 ${Math.ceil(meState.shield)}` : "";
      hudGold.text = `금화 ${meState.gold}`;
      if (meState.salary > 0 && meState.payT > 0) {
        // 다음 급여: 금화 옆에 (-금액). 금화가 모자라면 더 진한 빨강으로 깜빡인다
        const short = meState.gold < meState.salary;
        hudPay.text = `(-${meState.salary})`;
        hudPay.style.fill = short ? 0xff3a3a : 0xff9a8a;
        hudPay.alpha = short ? 0.65 + 0.35 * Math.abs(Math.sin(performance.now() / 260)) : 1;
        hudPay.position.set(hudGold.x + hudGold.width + 8, hudGold.y + 2);
      } else hudPay.text = "";
      hudKills.text = `처치 ${meState.kills}`;
      hudLead.text = `통솔력 ${used}/${meState.leadership}`;
      hudMercs.text = `용병 ${mine.length}명`;
      const extra: string[] = [];
      if (meState.salary > 0 && meState.payT > 0) extra.push(`급여 ${Math.ceil(meState.payT)}초 후 -${meState.salary}G${meState.gold < meState.salary ? " (금화 부족!)" : ""}`);
      if (meState.unpaid > 0) {
        extra.push(`급여 미지급 ${meState.unpaid}회: 용병 공격력 -${Math.round(Math.min(meState.unpaid, 3) * 15)}%`);
        if (meState.unpaid > 3) extra.push("용병이 떠나는 중!");
      }
      if (meState.shaken > 0) extra.push(`공포! 용병이 도망칩니다 (${Math.ceil(meState.shaken)}초)`);
      else if (meState.swarm > 0) extra.push(`군세: 공격력 +${Math.round(meState.swarm * 100)}%`);
      if (meState.luck > 0) extra.push(`행운 +${Math.round(meState.luck * 100)}%`);
      if (terrain) {
        if (terrain.elevated(meState.x, meState.y)) extra.push(`고지대: 화살 피해 +${Math.round((TUNE.HIGH_GROUND_ARROW_MULT - 1) * 100)}%`);
        else if (terrain.onRamp(meState.x, meState.y)) extra.push("올라가는 길: 비탈보다 덜 느립니다");
        else if (terrain.speedMult(meState.x, meState.y) < 1) extra.push("비탈: 이동 속도가 크게 느려집니다");
      }
      if (down > 0) extra.push(`용병 ${down}명 쓰러짐 (부활 대기)`);
      hudExtra.text = extra.join("\n");
      hudExtra.style.fill = meState.shaken > 0 || meState.unpaid > 0 ? 0xff9b8f : 0xffe08a;
      drawHudBg(hudExtra.text ? 148 + hudExtra.height + 10 : 148);
      const hpFrac = Math.max(0, Math.min(1, meState.hp / meState.maxHp));
      hudBars
        .clear()
        .roundRect(14, 42, HUD_W - 28, 9, 4) // 경험치
        .fill(0x2a2d36)
        .roundRect(14, 42, (HUD_W - 28) * Math.min(1, meState.xp / meState.xpNeed), 9, 4)
        .fill(0xffe08a)
        .roundRect(14, 53, HUD_W - 28, 20, 6) // 체력
        .fill(0x3a1a1a)
        .roundRect(14, 53, (HUD_W - 28) * hpFrac, 20, 6)
        .fill(hpFrac > 0.5 ? 0x4caf50 : hpFrac > 0.25 ? 0xe0a43a : 0xd9453b);
      // 검을 들면 체력 막대 아래에 방패 체력(파랑)을 보여 준다
      if ((WEAPONS[meState.weapon]?.type ?? -1) === SHIELD && meState.shieldMax > 0) {
        const sf = Math.max(0, Math.min(1, meState.shield / meState.shieldMax));
        hudBars
          .roundRect(14, 75, HUD_W - 28, 7, 3)
          .fill(0x1b2433)
          .roundRect(14, 75, (HUD_W - 28) * sf, 7, 3)
          .fill(sf > 0 ? 0x5aa9ff : 0x1b2433);
      }
      mercPanel.update(latest.mercs, myId, meState.gold, meState.leadership - used, nearCampId >= 0);
      const hv = mercs.views.get(mercPanel.hovered());
      if (hv) fxLayer.circle(hv.x, hv.y, 26).stroke({ width: 3, color: 0xffe08a, alpha: 0.9 });
      showOffer(meState.offer, meState.pending, meState.rerolls, meState.box ?? 0);
      weaponBar.visible = true;
      drawWeaponBar(meState.weapon);
      drawSkill(meState.weapon, meState.sk ?? 0, meState.skMax ?? 0);
      if (lastLevel > 0 && meState.level > lastLevel) {
        levelToast.text = `레벨 ${meState.level}!`;
        levelToastLeft = 2;
        audio.play("level_up");
      }
      // 소리: 값이 바뀐 순간(금화 획득, 쓰러짐, 사기 저하, 용병 고용·강화)
      if (snd.gold >= 0 && meState.gold > snd.gold) audio.play("coin_gain");
      snd.gold = meState.gold;
      if (meState.down && !snd.down) audio.play("hero_down");
      snd.down = meState.down;
      if (meState.shaken > 0 && snd.shaken <= 0) audio.play("morale_break");
      const rageNow = latest.g?.rage ?? 0;
      if (rageNow > snd.rage) {
        audio.play("boss_warning");
        toast.text = `보스군이 격노했다! 증원이 합류하고 모두 강해진다 (Lv.${rageNow})`;
        toastLeft = 3;
      }
      snd.rage = rageNow;
      snd.shaken = meState.shaken;
      const nowTiers = new Map(mine.map((w) => [w[0], w[15]] as const));
      if (snd.mercSeen) {
        for (const [id, tier] of nowTiers) {
          const before = snd.mercTier.get(id);
          if (before === undefined) audio.play("hire");
          else if (tier > before) audio.play("upgrade_done");
        }
      }
      snd.mercTier = nowTiers;
      snd.mercSeen = true;
      // 다른 플레이어가 쓰러지면 멀리서도 알린다(가까우면 위의 위치 소리가 난다)
      // 동료를 일으키는 동안 이어지는 소리와 기병이 달릴 때의 말발굽 소리
      audio.loop("revive_loop", keys.has("e") && latest.players.some((q) => q.id !== myId && q.down && Math.hypot(q.x - meState.x, q.y - meState.y) <= REVIVE_RADIUS * 1.5));
      audio.loop("hoof_gallop", mine.some((w) => w[4] === 0 && w[13] > 0.6 && w[8] <= 0));
      lastLevel = meState.level;
      const fallen = latest.players.find((q) => q.id !== myId && q.down && Math.hypot(q.x - meState.x, q.y - meState.y) <= REVIVE_RADIUS * 1.5);
      deadText.text = latest.g?.phase === "tournament"
        ? duelSpec
          ? spectating
            ? `${specName} 관전 중 · 스페이스 다음 선수(마지막 다음엔 끝) · Tab/←→ 이동`
            : "스페이스: 선수 관전"
          : "" // 선수 안내는 위쪽 배너가 한다
        : meState.down
        ? meState.revive > 0
          ? `동료가 일으켜 세우는 중... ${Math.round(meState.revive * 100)}%`
          : spectating
            ? `${specName} 관전 중 · 스페이스 다음 동료(마지막 다음엔 끝) · Tab/←→ 이동`
            : "쓰러졌습니다 - 동료가 일으켜 주기를 기다리는 중 (스페이스: 관전)"
        : fallen
          ? `${fallen.name} 부활: E 누르고 있기${fallen.revive > 0 ? ` (${Math.round(fallen.revive * 100)}%)` : ""}`
          : (latest.chests ?? []).some((c) => c[3] === myId)
            ? "보상 상자가 떨어졌습니다! 반짝이는 내 상자 곁으로 가세요"
            : "";

      // 휴식 텐트 안내
      {
        const nearTent = (latest.tents ?? []).some((t) => Math.hypot(t[1] - meState.x, t[2] - meState.y) <= TENT.useRadius);
        if (meState.rest) deadText.text = "텐트에서 쉬는 중 — 체력이 찹니다 · 스페이스: 나가기";
        else if (nearTent && !meState.down && latest.g?.phase !== "tournament") deadText.text = "스페이스: 텐트에서 쉬기 (적이 물러납니다)";
      }

      // 가까운 캠프의 고용 목록
      let best: CampWire | null = null;
      let bestD = CAMP_USE_RADIUS;
      for (const c of latest.camps) {
        const d = Math.hypot(c[1] - meState.x, c[2] - meState.y);
        if (d <= bestD) {
          bestD = d;
          best = c;
        }
      }
      if (best && !meState.down) {
        if (snd.near < 0) {
          audio.play("camp_open"); // 방금 범위에 들어왔다
          toast.text = "캠프: 번호 1~6 고용 · F를 누른 채 방향으로 고르기 · Shift+번호 해고";
          toastLeft = 3.5;
        }
        nearCampId = best[0];
        nearCampOffers = [best[4], best[5], best[6]];
        const campNames = [best[7] ?? 0, best[8] ?? 0, best[9] ?? 0];
        const owned = mine.length;
        campHint.text = `보유 금화 ${meState.gold}G · 통솔력 ${used}/${meState.leadership}`;
        [best[4], best[5], best[6]].forEach((code, i) => {
          const { type: t, tier } = decodeOffer(code);
          const persona = personalityOf(campNames[i]!);
          const price = Math.round(mercPrice(t, owned) * TIER_BUY_MULT[tier]! * meState.priceMult * (1 + (persona.price ?? 0)));
          const need = unitCost(t, tier);
          const noLeader = used + need > meState.leadership;
          const noGold = meState.gold < price;
          const ok = !noLeader && !noGold;
          nearCampPrices[i] = price;
          nearCampOk[i] = ok;
          nearCampWhy[i] = noLeader ? "통솔 부족" : noGold ? "금화 부족" : "";
          nearCampNote[i] = persona.name;
          const row = campRows[i]!;
          row.icon.texture = allyTex[t]!;
          row.icon.scale.set(44 / row.icon.texture.height);
          row.icon.alpha = ok ? 1 : 0.45;
          row.key.text = String(t + 1); // 병종마다 고정 번호(고용 휠·선택 키와 같다)
          row.name.text = `${tierName(t, tier)}${tier > 0 ? " " + "★".repeat(tier) : ""}`;
          row.name.style.fill = ok ? 0xffffff : 0x8d96a8;
          row.sub.text = `${persona.name} · ${persona.short}`; // 성격은 고용하기 전에 보인다(고용: 병종 번호 키)
          row.sub.style.fill = ok ? 0xc9b8ff : 0x9a90b8;
          row.price.text = `${price}G`;
          row.price.style.fill = noGold ? 0xff9b8f : 0xffd45d;
          row.lead.text = noLeader ? `통솔력 부족 (${need})` : noGold ? `${price - meState.gold}G 부족` : `통솔 ${need}`;
          row.lead.style.fill = noLeader || noGold ? 0xff9b8f : 0x9fd0ff;
          row.bg
            .clear()
            .roundRect(0, 0, CAMP_W - 28, CAMP_ROW_H, 10)
            .fill({ color: ok ? 0x2a2517 : 0x1a1d26, alpha: 0.95 })
            .stroke({ width: ok ? 2 : 1, color: ok ? 0xe0c05d : 0x3a4052 });
        });
        const counts = UNIT_TYPES.map((t) => mine.filter((w) => w[4] === t).length);
        const dismiss = counts.some((c) => c > 0)
          ? ["해고 (Shift+숫자, 낸 금화의 절반 환급)", ...UNIT_TYPES.filter((t) => counts[t]! > 0).map((t) => `[Shift+${t + 1}] ${UNIT_NAMES[t]} x${counts[t]}`)]
          : [];
        campDismiss.text = dismiss.join("   ").replace("   [", "\n[");
        const rowsEnd = 52 + 3 * (CAMP_ROW_H + 8);
        campDismiss.position.set(20, rowsEnd + 2);
        const campH = rowsEnd + (dismiss.length > 0 ? campDismiss.height + 16 : 8);
        campPanelBg.clear().roundRect(0, 0, CAMP_W, campH, 14).fill({ color: 0x0b0d12, alpha: 0.88 }).stroke({ width: 2, color: 0xe0c05d });
        campPanel.visible = true;
      } else {
        campPanel.visible = false;
        nearCampOffers = [];
      }
    }
    syncBuyWheel();
    const gi = latest.g;
    if (gi && gi.status !== "playing") deadText.text = ""; // 결과 화면이 뜨면 안내 문구는 숨긴다
    if (gi) {
      const mmss = (t: number) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
      if (snd.phase) {
        if (gi.phase === "boss" && snd.phase !== "boss") audio.play("boss_warning");
        if (gi.phase === "break" && snd.phase === "boss") audio.play(gi.status === "victory" ? "victory" : "stage_clear");
        if (gi.status === "defeat" && snd.status !== "defeat") audio.play("defeat");
      }
      snd.phase = gi.phase;
      snd.status = gi.status;
      if (gi.squads > lastSquads) audio.play("squad_warning");
      const squadText = gi.squads > 0 ? ` · 적 소대 ${gi.squads}` : "";
      if (gi.squads > lastSquads) {
        toast.text = "적 소대가 진형을 갖추고 다가옵니다!";
        toastLeft = 2.5;
      }
      lastSquads = gi.squads;
      // 토너먼트 예고: 처음 한 번 크게 알리고, 마지막 5초는 매 초 알린다
      const tin = gi.tourIn ?? 0;
      if (tin > 0 && lastTourIn === 0) {
        toast.text = `토너먼트가 ${tin}초 뒤 시작됩니다! 남은 적과 캠프가 사라지니 미리 준비하세요`;
        toastLeft = 4;
        audio.play("boss_warning");
      } else if (tin > 0 && tin <= 5 && tin !== lastTourIn) {
        toast.text = `토너먼트 시작까지 ${tin}...`;
        toastLeft = 1.2;
      }
      lastTourIn = tin;
      if (gi.phase === "grow") stageText.text = `스테이지 ${gi.stage}/${STAGE_COUNT} · ${gi.siege ? "군주의 성 공성전까지" : "보스군 도착까지"} ${mmss(gi.timer)}${squadText}`;
      else if (gi.phase === "boss" && gi.siege) stageText.text = `스테이지 ${gi.stage}/${STAGE_COUNT} · ${bossLabel(gi.stage)}의 성 · ${gi.siege.open ? (gi.siege.enter ?? 0) > 0 ? `성문 붕괴! ${gi.siege.enter}초 뒤 성 안으로 돌입` : gi.siege.hall && (gi.siege.guards ?? 0) <= 0 ? "성내 전장 — 군주를 쓰러뜨리세요" : (gi.siege.guards ?? 0) > 0 ? `성문 붕괴! 근위대 ${gi.siege.guards}명 남음(군주 피해 -${Math.min(100, (gi.siege.guards ?? 0) * 20)}%)` : "성문 붕괴! 군주를 쓰러뜨리세요" : `성문 ${gi.siege.gate}%`}${gi.rage > 0 ? ` · 격노 Lv.${gi.rage}` : ""}`;
      else if (gi.phase === "boss") stageText.text = `스테이지 ${gi.stage}/${STAGE_COUNT} · ${bossLabel(gi.stage)}의 군대 ${gi.armyLeft}/${gi.armyTotal}${gi.rage > 0 ? ` · 격노 Lv.${gi.rage}${gi.timer > 0 ? ` (다음 ${gi.timer}초)` : " (최대)"}` : gi.timer > 0 ? ` · 격노까지 ${gi.timer}초` : ""}`;
      else if (gi.phase === "tournament") stageText.text = ""; // 위쪽 대진 배너가 대신한다
      else if ((gi.tourIn ?? 0) > 0) stageText.text = `스테이지 ${gi.stage} 클리어! 토너먼트가 ${gi.tourIn}초 뒤에 시작됩니다`;
      else stageText.text = `스테이지 ${gi.stage} 클리어! 다음 스테이지까지 ${gi.timer}초`;
      stageText.position.set(app.screen.width / 2, 8);
      bossBar.clear();
      if (gi.phase === "boss" && gi.bossHp > 0) {
        const bw = 320;
        const bx = app.screen.width / 2 - bw / 2;
        bossBar.roundRect(bx, 36, bw, 10, 4).fill({ color: 0x000000, alpha: 0.6 }).roundRect(bx, 36, (bw * gi.bossHp) / 100, 10, 4).fill(0xe8883a);
        // 방패가 있는 장군(검방병): 체력 막대 아래에 방패 체력 막대가 따로 보인다. 깨지면 회색 빈 막대.
        const bossW = latest.enemies.find((q) => q[11] === 1);
        if (bossW && ENEMY_STATS[bossW[4]]!.shield > 0) {
          const ratio = bossW[7] / 100;
          bossBar.roundRect(bx, 49, bw, 7, 3).fill({ color: 0x000000, alpha: 0.6 });
          if (ratio > 0) bossBar.roundRect(bx, 49, bw * ratio, 7, 3).fill(0x6ec6ff).roundRect(bx, 49, bw * ratio, 3, 2).fill({ color: 0xffffff, alpha: 0.35 });
          else bossBar.roundRect(bx, 49, bw, 7, 3).stroke({ width: 1, color: 0x7a8294, alpha: 0.8 });
        }
      }
    }
    statsPanel.position.set(10, app.screen.height - 112 - STATS_H);
    statsPanel.visible = !!meState;
    {
      // 왼쪽 미니맵 아래 ~ 주인공 능력치 상자 위의 빈 공간에 용병 목록을 항상 띄운다(자리가 모자라면 접어 둔다: U로 여는 큰 창을 쓴다)
      const oy = 30 + hudH + 8;
      const S = Math.min(MINI_W, app.screen.height - oy - 8 - STATS_H - 112);
      const top = oy + (miniOn && S >= 110 ? S + 8 : 0);
      const bottom = app.screen.height - 112 - STATS_H - 8;
      mercPanel.setDock(meState && bottom - top >= 120 ? { top, height: bottom - top } : null);
    }
    drawMinimap(ticker.deltaMS / 1000);
    renderTournament(gi, myId);
    snd.near = nearCampId;
    levelToastLeft = Math.max(0, levelToastLeft - ticker.deltaMS / 1000);
    levelToast.visible = levelToastLeft > 0;
    levelToast.position.set(app.screen.width / 2, 100);
    weaponBar.position.set(app.screen.width - (WEAPONS.length * (SLOT_W + 4) - 4) - 12, app.screen.height - 118);
    // 캠프 고용창은 오른쪽 위에 뜨고, 레벨업 카드가 함께 떠 있으면 카드를 그 아래로 내린다
    const campBottom = 0; // 옛 캠프 고용 목록은 없앴다(고용 휠이 대신한다)
    cardPanel.position.set(app.screen.width - cardPanelW - 12, Math.max(80, campBottom, Math.min(app.screen.height / 2 - cardPanelH / 2, app.screen.height - cardPanelH - 150)));
    toastLeft = Math.max(0, toastLeft - ticker.deltaMS / 1000);
    toast.visible = toastLeft > 0;
    deadText.position.set(app.screen.width / 2, app.screen.height / 2 - 120);
    campPanel.position.set(app.screen.width - CAMP_W - 12, 52); // 오른쪽 위(소리 버튼 아래)
    toast.position.set(app.screen.width / 2, tourNow ? 142 : 74); // 토너먼트 배너 아래로
    legend.position.set(0, app.screen.height - LEGEND_H);
  });
}

main();
