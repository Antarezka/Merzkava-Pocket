// Combat v1.4 wiring: statsOf (progression.js) -> heroStrike / mobStrike (mobs.js) -> Meridian Web stat map.
import test from "node:test";
import assert from "node:assert/strict";
import { statsOf, SOURCES, ATTRS, MODS, NODES, NODE, PER, BASE_STAT } from "../web/src/game/data/progression.js";
import { PATHS } from "../web/src/game/data/meridian.js";
import { heroStrike, mobStrike, mobProfile, mobHp, mobDmg, ROSTER } from "../web/src/game/data/mobs.js";
import * as C from "../web/src/game/data/combat14.js";

const eco = (hero) => ({ state: { flags: hero ? { hero } : {}, profile: { name: "t" } }, changed() {}, wallet: () => 0 });
const seeded = (n = 1) => () => { n = (n * 1664525 + 1013904223) >>> 0; return n / 4294967296; };

test("Meridian Web: 17 stats, each Path gives every stat exactly once, 133 nodes per path, node ids unchanged", () => {
  const all = [...ATTRS, ...MODS]; assert.equal(all.length, 17); assert.equal(new Set(all).size, 17); assert.deepEqual(ATTRS, ["str", "nei", "agi", "dex", "vit", "end", "lck"]);
  for (const p of PATHS) { assert.deepEqual(p.runs.map((r) => r[0]).sort(), [...all].sort(), p.id); assert.equal(p.runs.reduce((a, r) => a + r[1], 0), 133); }
  assert.equal(NODES.length, 1 + 6 * 133); assert.ok(NODE["canglong-1"] && NODE["guixu-133"]);
  assert.equal(NODE["canglong-1"].stat, "str"); assert.equal(NODE["beiming-25"].stat, "nei");            // Beiming's second Core run (old qir) is now NEI
  for (const n of NODES) if (n.stat) assert.ok(all.includes(n.stat), n.id);
  for (const m of MODS) assert.ok(PER[m] > 0, m);
});

test("level-1 hero: every stat 9, values come straight from the v1.4 formulas", () => {
  const st = statsOf(eco()); assert.equal(BASE_STAT, 9);
  for (const a of ATTRS) assert.equal(st.attrs[a], 9);
  assert.equal(st.maxHp, 100 + 18 * 9 + 6 * 9 + 2); assert.equal(st.qiCap, 100 + 12 * 9 + 4 * 9 + 1);
  assert.ok(Math.abs(st.physAtk - (1.2 * 9 + 0.35 * 9 + 0.35)) < 1e-9); assert.ok(Math.abs(st.mantraAtk - (1.2 * 9 + 0.35)) < 1e-9);
  assert.ok(Math.abs(st.physDef - (9 + 0.25 * 9 + 0.15)) < 1e-9); assert.ok(Math.abs(st.critRate - (5 + 0.025 * 9 + 0.005 * 9)) < 1e-9); assert.equal(st.critChain, 1);
  assert.ok(Math.abs(st.speed - 0.95 * (1 - 9 * 0.01 / 100)) < 1e-9);
});

test("Web points and direct bonuses reach the right v1.4 value; caps hold", () => {
  const h = { lv: 100, exp: 0, hp: null, nodes: [] }, st0 = statsOf(eco(h));
  const withNodes = (ids) => statsOf(eco({ ...h, nodes: ids })), taixu = NODES.filter((n) => n.path === "taixu");
  const lckNodes = taixu.filter((n) => n.stat === "lck").map((n) => n.id), s1 = withNodes(lckNodes);
  assert.ok(s1.attrs.lck > st0.attrs.lck && s1.critRate > st0.critRate);                                   // LCK feeds Critical Rate (0.025 per point)
  const cdr = withNodes(taixu.filter((n) => n.stat === "cdr").map((n) => n.id)); assert.ok(cdr.cdr > st0.cdr && cdr.cdr <= 40);
  // direct bonuses via a source: d_critRate over Capacity becomes attributes, live and reversible with level
  SOURCES.testGear = (e) => e.state.flags.testGear || { flat: {}, pct: {} };                                  // a stand-in for equipment (not built yet)
  const over = (lv) => statsOf({ state: { flags: { hero: { lv, exp: 0, hp: null, nodes: [] }, testGear: { flat: { d_critRate: 495 }, pct: {} } }, profile: { name: "t" } }, changed() {}, wallet: () => 0 });
  const a = over(100), b = over(101), c = over(116);
  assert.ok(Math.abs(a.crit.raw - (5 + 0.025 * a.pre.lck + 0.005 * a.pre.dex + 495)) < 1e-9);   // Raw Critical Rate uses the PRE-overflow LCK / DEX only (no recursion)
  assert.ok(Math.abs(a.crit.overflow - (a.crit.raw - 400)) < 1e-9); assert.ok(a.attrs.str > 9 && a.attrs.str === a.attrs.nei && a.attrs.nei === a.attrs.lck);
  assert.ok(b.crit.overflow < a.crit.overflow && b.critRate > a.critRate); assert.equal(c.crit.overflow, 0); assert.ok(Math.abs(c.attrs.str - c.pre.str) < 1e-12);   // nothing allocated once the Capacity covers the raw rate
  assert.ok(Math.abs(c.crit.raw - c.critRate) < 1e-9);                                                      // below Capacity everything is usable
  delete SOURCES.testGear;
});

test("monster profiles: tier -> rank, channel by kind, scaled HP / damage; strikes resolve", () => {
  const sp = ROSTER.find((s) => s.tier === "mob" && s.z === "z1"), sub = ROSTER.find((s) => s.tier === "sub"), boss = ROSTER.find((s) => s.tier === "boss");
  assert.equal(mobProfile(sp, 3).rank, "mob"); assert.equal(mobProfile(sub, 3).rank, "elite"); assert.equal(mobProfile(boss, 3).rank, "boss");
  const st = statsOf(eco()), m = { sp, lv: 1, hp: mobHp(1, sp.tier), max: mobHp(1, sp.tier) }, rnd = seeded(7); let hits = 0, dealt = 0, N = 2000;
  for (let i = 0; i < N; i++) { const r = heroStrike(st, m, {}, rnd); if (r.hit) { hits++; dealt += r.total; assert.ok(r.normal >= 1); } }
  assert.ok(hits / N > 0.9 && hits / N < 1, `hero hit rate ${hits / N}`);                               // base 95% clamp 70-100
  assert.ok(dealt / hits > 11 && dealt / hits < 16, `avg ${dealt / hits}`);                                // ~14.3 ATK x mitigation x crit mix
  let taken = 0, mh = 0; for (let i = 0; i < N; i++) { const r = mobStrike(m, st, {}, rnd); if (r.hit) { mh++; taken += r.total; } }
  assert.ok(mh / N > 0.9 && taken / mh > 15 && taken / mh < 25, `mob avg ${taken / mh}`);                // old fight pace kept: ~16 hits to kill a 318 HP hero
  assert.ok(Math.ceil(m.max / (dealt / hits)) <= 5 && Math.ceil(m.max / (dealt / hits)) >= 3);          // 3-5 swings to kill a Lv-1 monster
  assert.ok(mobDmg(50, "boss") > mobDmg(50, "mob") && mobHp(50, "boss") > mobHp(50, "sub"));
});

test("path resolution on skills: matchup raises / lowers damage, Pathless is neutral", () => {
  const st = statsOf(eco()), sp = ROSTER.find((s) => s.tier === "mob"), mk = (path) => ({ sp: { ...sp, path }, lv: 5, max: 1e6, hp: 1e6 });
  const dmg = (m, hit) => { const r = heroStrike(st, m, { ...hit, coef: 1000, canCrit: false, noVariance: true, guaranteed: true }, () => 0.5); return r.normal; };
  const neutral = dmg(mk(null), { path: "canglong" }), adv = dmg(mk("canglang"), { path: "canglong" }), dis = dmg(mk("guixu"), { path: "canglong" }), none = dmg(mk("canglang"), {});
  assert.ok(adv > neutral && dis < neutral); assert.equal(none, neutral);
  assert.ok(Math.abs(adv / neutral - 1.2) < 0.001 && Math.abs(dis / neutral - 0.85) < 0.001);
});
