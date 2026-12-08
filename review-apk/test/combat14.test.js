// Combat System Architecture v1.4 - checks against the numbers printed in the spec (docs/rpg/15_COMBAT_ARCHITECTURE_V1_4.md, sections 3.2, 5, 12).
import test from "node:test";
import assert from "node:assert/strict";
import * as C from "../web/src/game/data/combat14.js";

const near = (a, b, eps = 0.01, msg) => assert.ok(Math.abs(a - b) <= eps, `${msg || ""} ${a} vs ${b}`);

test("Critical Rate Capacity table (3.2)", () => {
  near(C.critCapacity(1), 100.03); near(C.critCapacity(100), 400); near(C.critCapacity(300), 2800); near(C.critCapacity(666), 13406.68);
});

test("Critical Overflow Allocation: 500% raw, levels 100 / 101 / 115 / 116 (12)", () => {
  const pre = { lck: 0, dex: 0 }, bonus = 495;   // raw = 5 + 495
  const at = (L) => C.critState(L, pre, bonus);
  near(at(100).overflow, 100); near(at(100).perAttr, 14.2857, 0.0001); near(at(100).effective, 400);
  near(at(101).overflow, 93.97); near(at(101).perAttr, 13.4243, 0.0001); near(at(101).effective, 406.03);
  near(at(115).overflow, 3.25); near(at(115).perAttr, 0.4643, 0.0001); near(at(115).effective, 496.75);
  near(at(116).overflow, 0); near(at(116).perAttr, 0); near(at(116).effective, 500);
  // level 100 -> 101: exactly 6.03 attribute points revoked (0.8614 each) and 6.03 pp of Critical Rate restored
  const a = at(100), b = at(101); near((a.overflow - b.overflow), 6.03); near((a.perAttr - b.perAttr), 0.8614, 0.0001); near(b.effective - a.effective, 6.03);
  // the allocation never feeds Raw Critical Rate (no recursion): raw only depends on PRE-overflow LCK / DEX
  assert.equal(at(100).raw, 500);
});

test("Critical Chain and Final Critical Multiplier at 200% Critical Damage (3.2 / 12)", () => {
  const exp = [[100, 3], [200, 5], [400, 7], [800, 9], [1600, 11], [3200, 13], [6400, 15], [12800, 17]];
  for (const [rate, m] of exp) near(C.critMultiplier(rate, 200), m, 1e-9, `rate ${rate}`);
  near(C.critMultiplier(100, 100), 1.5, 1e-9);                              // 100% rate, 100% damage
  near(C.critChain(C.critCapacity(666)), 8.0668, 0.0001); near(C.critMultiplier(C.critCapacity(666), 200), 17.13, 0.01);
  assert.equal(C.critChain(50), 1); assert.equal(C.critChance(250), 100); assert.equal(C.critDamageOf(999), 200); assert.equal(C.critDamageOf(-5), 100);
});

test("Deadly Damage ranges by target rank (3.2 / 12)", () => {
  const r = (rank) => C.deadlyRange(1_000_000, rank);
  assert.deepEqual(r("mob").map(Math.round), [30000, 50000]); assert.deepEqual(r("elite").map(Math.round), [15000, 25000]); assert.deepEqual(r("boss").map(Math.round), [6000, 10000]); assert.deepEqual(r("raid").map(Math.round), [3000, 5000]);
  assert.equal(C.deadlyRoll(1_000_000, "mob", () => 0), 30000); assert.equal(C.deadlyRoll(1_000_000, "boss", () => 0.999999), 9999);
});

test("Deadly only after an eligible successful Critical; never on non-crit, immune, or Can Deadly=false", () => {
  const atk = { accuracy: 1e9, channelAtk: { physical: 100, mantra: 0 }, critEff: 100, critDamage: 100, damagePotMult: 1 };
  const tgt = { maxHp: 10000, evasion: 0, def: { physical: 0 }, rank: "mob" }, always = () => 0;   // rnd = 0: hit, crit, and (0 < 0.05) deadly roll succeeds
  assert.ok(C.resolveHit(atk, { channel: "physical", canDeadly: true }, tgt, always).deadly > 0);
  assert.equal(C.resolveHit(atk, { channel: "physical", canDeadly: false }, tgt, always).deadly, 0);
  assert.equal(C.resolveHit(atk, { channel: "physical", canDeadly: true }, { ...tgt, deadlyImmune: true }, always).deadly, 0);
  assert.equal(C.resolveHit({ ...atk, critEff: 0 }, { channel: "physical", canDeadly: true }, tgt, always).deadly, 0);
  assert.equal(C.resolveHit(atk, { channel: "physical", canDeadly: true, canCrit: false }, tgt, always).deadly, 0);
});

test("worked example (12): Physical ATK 430, 2 hits of 0.75, Path advantage, Piercing 10%", () => {
  const a = { str: 200, nei: 0, agi: 0, dex: 100, vit: 0, end: 0, lck: 0 }, d = C.derive(a, 100, { physWeapon: 120 });
  near(d.physAtk, 430, 1e-9);
  const atk = { accuracy: 1e9, channelAtk: { physical: C.finalAtk(d.physAtk, 0, 0), mantra: 0 }, outgoing: { global: 5 }, damagePotMult: 1, critEff: 0, critDamage: 100, piercing: 10, power: {} };
  const tgt = { maxHp: 1e6, evasion: 0, def: { physical: 500 }, defPotMult: 1, path: "canglang", res: {} };
  const hit = { channel: "physical", coef: 1.5 * 0.5, path: "canglong", noVariance: true }, r = C.resolveHit(atk, hit, tgt, () => 0);
  near(C.pathMultiplier("canglong", "canglang"), 1.2, 1e-12); near(C.trueDefense(500, 10), 450, 1e-9); near(C.mitigation(450), 0.689655, 1e-6);
  assert.equal(r.hit, true); assert.equal(r.crit, false); assert.equal(r.normal, 280);        // 280.24 -> floor
  near(406.35 * C.mitigation(450), 280.24, 0.01);
});

test("Path cycle (5.2) and clamps", () => {
  const P = C.PATH_IDS;
  for (let i = 0; i < 6; i++) { assert.equal(C.pathMatchup(P[i], P[(i + 1) % 6]), 0.20); assert.equal(C.pathMatchup(P[i], P[(i + 5) % 6]), -0.15); for (const k of [0, 2, 3, 4]) if (k) assert.equal(C.pathMatchup(P[i], P[(i + k) % 6]), 0); }
  assert.equal(C.pathMatchup("canglong", "guixu"), -0.15); assert.equal(C.pathMatchup("guixu", "canglong"), 0.20);
  assert.equal(C.pathMultiplier(null, "canglong", 50, 0), 1); assert.equal(C.pathMatchup("canglong", null), 0);
  assert.equal(C.pathMultiplier("canglong", "canglang", 50, 0), 1.5);          // 1 + .2 + .5 = 1.7 -> clamped to 1.5
  assert.equal(C.pathMultiplier("canglong", "guixu", 0, 50), 0.5);             // 1 - .15 - .5 = .35 -> clamped to .5
  near(C.pathMultiplier("beiming", "beiming", 20, 5), 1.15, 1e-9);             // neutral + (20 - 5) / 100
});

test("derived values, resources, timing, cost (1-3)", () => {
  const a = { str: 10, nei: 20, agi: 30, dex: 40, vit: 50, end: 60, lck: 70 }, d = C.derive(a, 10);
  near(d.physAtk, 12 + 14 + 3.5); near(d.mantraAtk, 24 + 3.5); near(d.physDef, 50 + 2.5 + 1.5); near(d.mantraDef, 20 + 1.5);
  near(d.accuracy, 40 + 17.5 + 10); near(d.evasion, 24 + 17.5 + 2); near(d.maxHp, 100 + 900 + 360 + 20); near(d.maxQi, 100 + 720 + 160 + 10);
  near(d.hpRegen, 0.5 + 1 + 0.6); near(d.qiRegen, 1 + 1.2 + 0.4); near(d.healingPower, 100 + 2.5 + 3); near(d.statusAcc, 5 + 14 + 45.5); near(d.statusRes, 5 + 39 + 24.5);
  assert.equal(C.derive(a, 10, { ctr: 999, sdr: 999, cdr: 999, qiEff: 999, piercing: 999, regenPotential: 999 }).ctr, 50);
  const g = C.derive(a, 10, { ctr: 999, sdr: 999, cdr: 999, qiEff: 999, piercing: 999, regenPotential: 999 }); assert.deepEqual([g.sdr, g.cdr, g.qiEff, g.piercing], [40, 40, 50, 60]); near(g.hpRegen, (0.5 + 1 + 0.6) * 3);
  const p = C.derive(a, 10, { potential: 20, damagePotential: -10, defensePotential: 500 }); near(p.damagePotMult, 1.2 * 0.9); near(p.defensePotMult, 1.2 * 1.5);
  assert.equal(C.derive(a, 10, { potential: -999 }).potential, 50);
  near(C.finalCast(1, 50), 0.5); assert.equal(C.finalCast(0, 50), 0); near(C.finalCast(0.15, 50), 0.10); near(C.finalCooldown(0.6, 40), 0.5); near(C.finalDelay(0.55, 40), 0.33);
  assert.equal(C.finalQiCost(10, 10), 9); assert.equal(C.finalQiCost(1, 50), 1); assert.equal(C.finalQiCost(0, 50), 0); assert.equal(C.finalQiCost(7, 50), 4);
});

test("accuracy, defence, mitigation (4.3, 6.2, 6.3)", () => {
  near(C.hitChance(100, 100), 95 + 50 * 0 / 1201); assert.equal(C.hitChance(1e6, 0), 100); assert.equal(C.hitChance(0, 1e6), 70);
  near(C.mitigation(0), 1); near(C.mitigation(1000), 0.5); assert.equal(C.mitigation(1e9), 0.25);
  near(C.modifiedDefense(100, 20, -100, 1.5), 0); near(C.modifiedDefense(100, 0, 50, 1.2), 180); near(C.trueDefense(100, 60, 50), 0); near(C.trueDefense(100, 0, 20), 80);
});

test("True Damage bypasses DEF, still uses Path / crit / taken mods (6.5); every landed hit >= 1 (6.6)", () => {
  const atk = { accuracy: 1e9, channelAtk: { physical: 200, mantra: 0 }, outgoing: {}, damagePotMult: 1, critEff: 0, critDamage: 100 };
  const tgt = { maxHp: 1e6, evasion: 0, def: { physical: 99999 }, defPotMult: 1, takenMod: 0 };
  const r = C.resolveHit(atk, { channel: "true", src: "physical", coef: 1, noVariance: true }, tgt, () => 0); assert.equal(r.normal, 200);
  const none = C.resolveHit(atk, { channel: "true", src: "none", coef: 5, flat: 7, noVariance: true }, tgt, () => 0); assert.equal(none.normal, 7);
  const tiny = C.resolveHit({ ...atk, channelAtk: { physical: 0.2, mantra: 0 } }, { channel: "physical", coef: 1, noVariance: true }, tgt, () => 0); assert.equal(tiny.normal, 1);
  const miss = C.resolveHit({ ...atk, accuracy: 0 }, { channel: "physical" }, { ...tgt, evasion: 1e6 }, () => 0.99); assert.equal(miss.hit, false); assert.equal(miss.total, 0);
  assert.equal(C.resolveHit({ ...atk, accuracy: 0 }, { channel: "physical", guaranteed: true, coef: 1, noVariance: true }, { ...tgt, evasion: 1e6 }, () => 0.99).hit, true);   // guaranteed hit
  assert.equal(C.resolveHit(atk, { channel: "true", coef: 1, noVariance: true }, { ...tgt, takenMod: -100 }, () => 0).normal, 20);                                       // taken multiplier floor 0.10
});

test("healing, lifesteal, shields, recovery cap (7)", () => {
  assert.equal(C.healingReceived(0, 500), 25); near(C.finalHealing({ base: 100, srcAtk: 50, coef: 2, healingPower: 110, received: 50 }), 200 * 1.1 * 0.5);
  near(C.lifestealHeal(1000, 40), 150); near(C.capEventRecovery(900, 1000), 50);
  const s = C.applyShields([{ value: 50, until: 20 }, { value: 30, until: 10 }], 60); assert.equal(s.hpLoss, 0); assert.deepEqual(s.shields.map((x) => x.value), [20]);   // the one expiring first is consumed first
  assert.equal(C.applyShields([{ value: 10, until: 1 }], 25).hpLoss, 15);
  const r = C.reapplyShield({ value: 80 }, { value: 50, until: 9 }, 1000); assert.equal(r.value, 80); assert.equal(C.reapplyShield({ value: 10 }, { value: 900 }, 1000).value, 500);
});

test("status chance / duration and crowd-control diminishing returns (8.2-8.4)", () => {
  assert.equal(C.statusChance(50, 3000, 0), 95); assert.equal(C.statusChance(50, 0, 3000), 5); near(C.statusChance(50, 1000, 0), 70); near(C.statusChance(50, 60, 10), 51);
  assert.equal(C.statusDurationMult(0), 1); assert.equal(C.statusDurationMult(1e6), 0.5); near(C.statusDurationMult(1000), 0.8);
  const st = {}; assert.deepEqual([0, 1, 2, 3, 4].map((i) => C.ccApply(st, i, 1)), [1, 0.6, 0.3, 0, 0]);   // 4th and later: immune
  const later = C.ccApply(st, 1000, 1); assert.equal(later, 1);                                              // window (12 s after the last effect ends) has passed
});
