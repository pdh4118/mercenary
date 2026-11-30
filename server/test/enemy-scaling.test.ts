/* eslint-disable @typescript-eslint/no-explicit-any */
import { test } from "node:test";
import assert from "node:assert/strict";
import { ENEMY_STATS, SPEAR, TUNE } from "@mercenary/shared";
import { Game } from "../src/game.js";

const dmgAt = (stage: number, lv: number, boss = false) => {
  const g = new Game();
  g.autoSpawn = false;
  g.addPlayer("a");
  g.jumpToStage(stage);
  (g as any).averageLevel = () => lv + 1;
  (g as any).stageTime = 0;
  const e = (g as any).makeEnemy(0, 0, SPEAR, boss ? { boss: true } : {});
  return { dmg: ENEMY_STATS[SPEAR]!.damage * e.dmgMult, hp: e.maxHp };
};

test("적 피해: 기본을 조금 낮추고 스테이지·레벨 성장을 크게 올려 후반이 훨씬 아프다", () => {
  const keep = TUNE.ENEMY_DMG_BASE;
  TUNE.ENEMY_DMG_BASE = 0.85;
  try {
    const s1 = dmgAt(1, 4).dmg;
    const s5 = dmgAt(5, 32).dmg;
    const s10 = dmgAt(10, 67).dmg;
    assert.ok(Math.abs(s1 - ENEMY_STATS[SPEAR]!.damage * 0.85 * (1 + TUNE.ENEMY_LEVEL_DMG_GROWTH * 4)) < 1e-6, "첫 스테이지는 기본 x0.85 x 레벨 성장");
    assert.ok(s5 > s1 * 3 && s10 > s5 * 1.8, `뒤로 갈수록 훨씬 세진다(${s1.toFixed(1)} → ${s5.toFixed(1)} → ${s10.toFixed(1)})`);
    assert.ok(s10 > 45 && s10 < 60, `스테이지 10(주인공 67레벨) 졸개 한 번 피해 약 52(${s10.toFixed(1)})`);
  } finally {
    TUNE.ENEMY_DMG_BASE = keep;
  }
});

test("보스는 일반 적보다 체력·피해가 훨씬 크다(체력 기본 15 + 스테이지당 7.5, 피해 x3)", () => {
  const n = dmgAt(3, 10);
  const b = dmgAt(3, 10, true);
  assert.ok(b.hp / n.hp > 15 && b.dmg / n.dmg > 2.9, `보스/졸개 체력 ${(b.hp / n.hp).toFixed(1)}배, 피해 ${(b.dmg / n.dmg).toFixed(1)}배`);
});
