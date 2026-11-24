// Portrait in-game HUD built on the owner's ink-brush / washi / sakura image set (public/game-art/hud/*.webp, wired through --i-* CSS vars set by index.js).
// Layout box 941x1671 (--u = width/941). hero plate (portrait, level hex, flexible name, HP/Qi/Satiety bars, day, wallet / AWAKEN tag) · minimap ring + flexible area plate · translucent washi quest panel (Quest / Stats / Log)
// · red mob plates · skill cluster (4 skill discs, Origin Surge disc, AUTO tag + rotating light) · two diamond shortcuts · baked-icon dock · thin EXP bar. Text is always live DOM text, never baked into art. Styles: hud.css
import { minuteOfDay, dayIndex } from "./data/clock.js";
import { getHero, expToNext, MAX_LEVEL, speciesById } from "./data/mobs.js";
import { statsOf, pointsOf, powerOf, NODE_COST } from "./data/progression.js";
import { SKILLS, SKILL, skillRec, canUnlock, setAuto, SLOT_COUNT } from "./data/skills.js";
import { uiIcon, skillIcon } from "./art/icons.js";
import { zoneById, AREA_NAMES } from "./data/areas.js";
import { gateOf, cult, SAT, title as realmTitle } from "./data/realms.js";

const ICON = { bag: uiIcon("bag"), build: uiIcon("build"), home: uiIcon("home"), quest: uiIcon("quest"), menu: uiIcon("menu"), sword: uiIcon("hunt"), map: uiIcon("map"), book: uiIcon("skills"), tree: uiIcon("meridian"), plus: uiIcon("plus") };
const short = (n) => (n >= 1e6 ? (n / 1e6).toFixed(1) + "M" : n >= 1e4 ? (n / 1e3).toFixed(1) + "K" : String(Math.floor(n)));
const fmt = (n) => (Math.round(n * 100) / 100).toString();
const rgbOf = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

export function buildHud({ h, hud, eco, audio, api, getEngine }) {
  const log = []; let tab = "quest", open = true, avatarKey = "";
  const mk = (tag, cls, ...kids) => h(tag, { class: cls }, ...kids);
  // ---- top-left hero plate: portrait in the disc, level hex, flexible name, day, HP / Qi / Satiety bars (sprites clipped by %), wallet or AWAKEN tag (the EXP bar lives along the bottom edge)
  const av = h("canvas", { class: "hd-av", width: 128, height: 128 }), lvB = mk("b", "hd-lvb", "1"), nm = mk("b", "hd-nm", eco.state.profile.name), dayT = mk("span", "hd-day", ""), walT = mk("span", "hd-wal", "");
  const bar = (cls, label, img) => { const i = h("i"), t = mk("em", ""); return { i, t, el: mk("div", "hd-bar " + cls, mk("b", "", label), mk("s", "", i, t)) }; };
  const hpB = bar("hp", "HP"), qiB = bar("qi", "Qi"), satB = bar("sat", "Sat"), gateT = mk("span", "hd-gate gm-hidden", "");
  const hero = mk("div", "hd-hero hd-keep", mk("div", "hd-avw", av), mk("div", "hd-lvd", lvB), mk("div", "hd-nmrow", nm), hpB.el, qiB.el, satB.el, dayT, walT, gateT);
  hero.addEventListener("click", () => { audio.tap(); api.openCharacter(); });
  // text must always fit: shrink the font step by step down to a floor, then ellipsis (full text stays in the title). Re-fits when the HUD box resizes.
  const shrink = (el, min = 8, step = 0.5) => { el.title = el.textContent; el.style.fontSize = ""; let px = parseFloat(getComputedStyle(el).fontSize) || 12, g = 0; while (el.scrollWidth > el.clientWidth && px > min && g++ < 40) { px -= step; el.style.fontSize = px + "px"; } };
  const fits = [];
  const mkFit = (el, min = 8, step = 0.6) => { let last = null; const run = (txt) => { last = txt; el.textContent = txt; el.title = txt; el.style.fontSize = ""; let px = parseFloat(getComputedStyle(el).fontSize) || 12, g = 0; while (el.scrollWidth > el.clientWidth && px > min && g++ < 40) { px -= step; el.style.fontSize = px + "px"; } }; const f = (txt) => { if (txt !== last) run(txt); }; f.refit = () => { if (last != null) run(last); }; fits.push(f); return f; };
  const fitName = mkFit(nm, 8, 0.75), fitDay = mkFit(dayT, 6.5, 0.4);
  // ---- bottom edge: thin EXP bar
  const xpI = h("i"), exp = mk("div", "hd-exp hd-keep", mk("s", "", xpI, mk("u", ""))), xpT = { set textContent(v) { exp.setAttribute("aria-label", "EXP " + v); exp.title = v; } };
  // ---- top-right minimap ring + flexible area plate
  const mm = h("canvas", { class: "hd-mm", width: 168, height: 168 }), zName = mk("b", "", ""), zLv = mk("small", "", "");
  const zPlate = mk("div", "hd-zone", zName), zXY = mk("div", "hd-xy", zLv);
  const mini = mk("div", "hd-mini hd-keep", mk("div", "hd-mmf", mm), mk("i", "hd-ring"), zPlate, zXY); mini.addEventListener("click", () => { audio.tap(); api.openMap(); });
  const fitZone = mkFit(zName, 7.5, 0.6); { const ro = typeof ResizeObserver === "function" ? new ResizeObserver(() => fits.forEach((f) => f.refit())) : null; ro?.observe(hud); }
  // ---- quest panel: washi plate + yellow brush tab under the active tab, claim badge, fold chevron
  const tabsEl = mk("div", "hd-tabs"), bodyEl = mk("div", "hd-qbody"), toggle = h("button", { type: "button", class: "hd-fold", "aria-label": "Fold tracker", onclick: () => { open = !open; renderTabs(); } }, h("i")), badge = h("button", { type: "button", class: "hd-qbadge", "aria-label": "Quests", title: "Quests", onclick: () => { audio.tap(); api.openQuests(); } }, "!"), tabBg = mk("i", "hd-tabbg");
  const quest = mk("div", "hd-quest hd-keep", tabBg, tabsEl, badge, toggle, mk("div", "hd-qpan", bodyEl));
  const TABS = [["quest", "Quest"], ["hero", "Stats"], ["log", "Log"]];
  function renderTabs() {
    tabsEl.replaceChildren(...TABS.map(([id, label]) => h("button", { type: "button", class: "hd-tab" + (id === tab ? " on" : ""), onclick: () => { audio.tap(); tab = id; open = true; renderTabs(); } }, label)));
    quest.classList.toggle("folded", !open); quest.dataset.tab = String(TABS.findIndex(([id]) => id === tab)); toggle.classList.toggle("shut", !open); renderBody();
  }
  function renderBody() {
    if (!open) { bodyEl.replaceChildren(); return; }
    if (tab === "quest") {
      const list = eco.questList().filter((q) => !q.claimed).slice(0, 12);
      bodyEl.replaceChildren(...(list.length ? list.map((q) => h("div", { class: "hd-q" + (q.done ? " done" : "") + (q.tutorial ? " tut" : ""), onclick: () => { audio.tap(); api.openQuests(); } }, mk("span", "hd-qt", (q.tutorial ? "★ " : "") + q.title), mk("em", "", q.done ? "READY" : `${fmt(Math.min(q.progress, q.target))}/${q.target}`))) : [mk("p", "hd-none", "All quests claimed.")]));
      for (const t of bodyEl.querySelectorAll(".hd-qt")) shrink(t, 8);
    } else if (tab === "hero") {
      const hr = getHero(eco), st = statsOf(eco), pt = pointsOf(eco), g = getEngine()?.grind;
      bodyEl.replaceChildren(...[["Realm", realmTitle(hr.lv)], ["Power", powerOf(st)], ["Wallet", fmt(eco.wallet()) + " xc"], ["Satiety", Math.round(cult(eco).sat) + "%"], ["Stat points", `${pt.free} free`], ["ATK / DEF", `${Math.round(st.atk)} / ${Math.round(st.def)}`], ["Max HP", st.maxHp], ["Qi", `${Math.floor(hr.qi ?? st.qiCap)} / ${st.qiCap}`], ["Crit", `${st.crit.toFixed(1)}% ×${(st.critDmg / 100).toFixed(2)}`], ["Deadly", `${st.deadly.toFixed(1)}%`], ["Chant −", `${st.chantRed.toFixed(1)}%`], ["Recovery −", `${st.recovRed.toFixed(1)}%`], ["Cooldown −", `${st.cdRed.toFixed(1)}%`], ["Evade", `${st.evade.toFixed(1)}%`], ["This run", g?.on ? `${g.session.kills} kills · +${g.session.exp} exp` : `${hr.kills || 0} kills total`]].map(([k, v]) => mk("div", "hd-stat", mk("span", "", k), mk("b", "", String(v)))));
    } else bodyEl.replaceChildren(...(log.length ? log.slice(-5).reverse().map((l) => mk("p", "hd-ll", l.t)) : [mk("p", "hd-none", "Nothing yet.")]));
  }
  // ---- target list (right edge, red plates)
  const targets = mk("div", "hd-targets"); targets.addEventListener("click", () => { audio.tap(); api.openHunt(); });
  // ---- activity log (the AUTO tag in the skill cluster is the only Auto control: tap = hunt on/off, hold = skills Auto/Manual)
  const logEl = mk("div", "hd-log");
  // ---- skill cluster: 4 skill discs (the equipped skill's pictogram), Origin Surge disc, AUTO tag (+ rotating light) (tap = Auto-grind on/off, hold = Automation menu); two diamond shortcuts (Skill Library, Node System)
  const slotEls = [], slotIds = [];
  const slotBtn = (i) => { const ic = mk("span", "hd-ic"), t = mk("em", "", "");
    const b = h("button", { type: "button", class: "hd-sk s" + i + " empty", "aria-label": "Skill slot " + (i + 1), onclick: () => { audio.tap(); const g = getEngine()?.grind, id = skillRec(eco).slots[i]; if (!id) { api.openSkills(); return; } if (g && !g.cast(id) && g.why) api.toast(g.why); } }, ic, t);
    slotEls[i] = { b, ic, t }; return b; };
  const auraT = mk("em", ""), auraB = h("button", { type: "button", class: "hd-big off", "aria-label": "Origin Surge", onclick: () => { audio.tap(); const g = getEngine()?.grind; if (!g) return; if ((g.originPower?.() || 0) <= 0) { api.toast("Absorb an Origin into your Guanghuan to use Origin Surge."); return; } g.pressure(true); } }, h("span", { class: "hd-bigic", html: uiIcon("aura") }), mk("small", "", "SURGE"), auraT);
  let autoTimer = 0, autoLong = false;
  const autoB = h("button", { type: "button", class: "hd-auto", "aria-label": "Auto (hold: Automation menu)" }, mk("b", "", "AUTO"));
  autoB.addEventListener("pointerdown", () => { autoLong = false; clearTimeout(autoTimer); autoTimer = setTimeout(() => { autoLong = true; audio.tap(); api.openAuto?.(); }, 550); });
  for (const ev of ["pointerup", "pointerleave", "pointercancel"]) autoB.addEventListener(ev, () => clearTimeout(autoTimer));
  autoB.addEventListener("click", () => { if (autoLong) { autoLong = false; return; } audio.tap(); getEngine()?.grind.toggle(); });
  const bookDot = h("i", { class: "dot gm-hidden" }), treeDot = h("i", { class: "dot gm-hidden" });
  const bookB = h("button", { type: "button", class: "hd-dia d0", "aria-label": "Skill Library", onclick: () => { audio.tap(); api.openSkills(); } }, h("span", { html: ICON.book }), mk("small", "", "Skills"), bookDot);
  const treeB = h("button", { type: "button", class: "hd-dia d1", "aria-label": "Node System", onclick: () => { audio.tap(); api.openTree(); } }, h("span", { html: ICON.tree }), mk("small", "", "Nodes"), treeDot);
  const pan = mk("div", "hd-pan", mk("i", "hd-spin"), autoB, ...[0, 1, 2, 3].map(slotBtn), auraB);
  api.side = mk("div", "hd-skills hd-keep", pan);
  const dias = mk("div", "hd-dias hd-keep", bookB, treeB);
  // ---- dock: baked icons + labels (owner art), five transparent hit areas
  const dot = h("i", { class: "dot gm-hidden" });
  api.bar = mk("div", "hd-dock hd-keep", ...[["BAG", () => api.openBag()], ["BUILD", () => api.openBuild()], ["HOME", () => api.openHome()], ["QUESTS", () => api.openQuests(), dot], ["MENU", () => api.openPause()]]
    .map(([label, fn, extra]) => h("button", { type: "button", "aria-label": label, onclick: () => { audio.tap(); fn(); } }, extra)));
  api.placeBox = mk("div", "gh-place gm-hidden");
  hud.append(hero, mini, quest, targets, logEl, dias, api.side, api.bar, exp, api.placeBox);
  renderTabs();

  // ---- helpers
  function drawAvatar() {
    const e = getEngine(), app = e?.appSpec; if (!e?.kit || !app) return; const key = JSON.stringify(app); if (key === avatarKey) return; avatarKey = key;
    const spr = e.kit.render(app, "S"), c = av.getContext("2d"), S = av.width; c.clearRect(0, 0, S, S); c.save(); c.beginPath(); c.arc(S / 2, S / 2, S / 2 - 3, 0, 6.2832); c.clip();
    const g = c.createLinearGradient(0, 0, 0, S); g.addColorStop(0, "#5a4a6c"); g.addColorStop(1, "#3a2c48"); c.fillStyle = g; c.fillRect(0, 0, S, S); c.imageSmoothingQuality = "high"; c.drawImage(spr, 82, 52, 124, 124, 0, 6, S, S); c.restore();
  }
  const mmBase = new WeakMap(), tcol = (w) => (w.pal || ["#8d9a55", "#b3a65c", "#b98f63", "#7d5c47", "#3f7f8f", "#7fb0a4", "#a39663", "#4c8c8c", "#bda27a", "#c4a67c", "#66713f"]).map(rgbOf);
  function minimap(e) {
    const w = e.world, c = mm.getContext("2d"), S = mm.width; if (!mmBase.has(w)) { const b = document.createElement("canvas"); b.width = w.cols; b.height = w.rows; const x = b.getContext("2d"), im = x.createImageData(w.cols, w.rows), col = tcol(w);
      for (let i = 0; i < w.cols * w.rows; i++) { const t = w.tiles[i], k = col[t] || col[0], dark = w.blocked[i] && t !== 4 && t !== 7 ? 0.82 : 1; im.data[i * 4] = k[0] * dark; im.data[i * 4 + 1] = k[1] * dark; im.data[i * 4 + 2] = k[2] * dark; im.data[i * 4 + 3] = 255; } x.putImageData(im, 0, 0); mmBase.set(w, b); }
    const T = w.tile, V = 21, pc = e.player.x / T, pr = e.player.y / T, sx = Math.max(0, Math.min(w.cols - V, pc - V / 2)), sy = Math.max(0, Math.min(w.rows - V, pr - V / 2));
    c.imageSmoothingEnabled = false; c.clearRect(0, 0, S, S); c.drawImage(mmBase.get(w), sx, sy, V, V, 0, 0, S, S); const k = S / V;
    for (const ex of w.exits || []) { if (!ex.to) continue; c.fillStyle = "rgba(255,244,207,.9)"; c.fillRect((ex.c0 - sx) * k, (ex.r0 - sy) * k, (ex.c1 - ex.c0 + 1) * k, (ex.r1 - ex.r0 + 1) * k); }
    if (e.grind.on) for (const m of e.grind.mobs) { c.fillStyle = m.sp.tier === "boss" ? "#ff5a4a" : m.sp.tier === "sub" ? "#ffb04a" : "#e8584a"; c.beginPath(); c.arc((m.x / T - sx) * k, (m.y / T - sy) * k, m.sp.tier === "mob" ? 3 : 5, 0, 6.3); c.fill(); }
    c.fillStyle = "#fff"; c.strokeStyle = "#1d1722"; c.lineWidth = 2; c.beginPath(); c.arc((pc - sx) * k, (pr - sy) * k, 5, 0, 6.3); c.fill(); c.stroke();
  }
  api.logLine = (t, kind) => { log.push({ t, kind }); if (log.length > 40) log.shift(); const d = mk("p", "hd-ll " + (kind || ""), t); logEl.append(d); while (logEl.children.length > 4) logEl.firstChild.remove(); setTimeout(() => d.classList.add("old"), 5000); setTimeout(() => d.remove(), 9000); if (tab === "log" && open) renderBody(); };
  // area banner
  const banner = mk("div", "hd-area gm-hidden"); hud.append(banner); let bt = 0;
  api.areaTitle = (id, w) => { const z = zoneById(id); banner.replaceChildren(mk("small", "", z ? `Lv ${z.lv[0]}–${z.lv[1]}` : "Safe area"), mk("b", "", AREA_NAMES[id] || id), mk("small", "", w?.mood || "")); banner.classList.remove("gm-hidden"); banner.classList.remove("show"); void banner.offsetWidth; banner.classList.add("show"); clearTimeout(bt); bt = setTimeout(() => banner.classList.add("gm-hidden"), 3200); api.logLine(`Entered ${AREA_NAMES[id] || id}.`, "sys"); };

  let slow = 0, lastKey = {};
  const setT = (el, key, v) => { if (lastKey[key] !== v) { lastKey[key] = v; el.textContent = v; } };           // touch the DOM only when a value changed (cheap on low-end GPUs)
  const setW = (el, key, pct) => { const v = Math.max(0, Math.min(100, pct)).toFixed(1) + "%"; if (lastKey[key] !== v) { lastKey[key] = v; el.style.width = v; } };
  api.frame = () => {
    const e = getEngine(), sim = eco.now(), m = minuteOfDay(sim), hr = getHero(eco), st = statsOf(eco), g = e?.grind, need = expToNext(hr.lv), cu = cult(eco);
    setT(lvB, "lv", hr.lv); fitName(eco.state.profile.name); setT(walT, "wal", "◈ " + short(eco.wallet()));
    const gate = gateOf(eco); setW(xpI, "xp", hr.lv >= MAX_LEVEL || gate ? 100 : hr.exp / need * 100); xpI.classList.toggle("gate", !!gate);
    setT(xpT, "xpt", hr.lv >= MAX_LEVEL ? "MAX" : gate ? (gate === "awaken" ? "AWAKEN" : "BREAKTHROUGH") : (hr.exp / need * 100).toFixed(1) + "%");
    hero.classList.toggle("gated", !!gate); gateT.classList.toggle("gm-hidden", !gate); if (gate) setT(gateT, "gt", gate === "awaken" ? "AWAKEN" : "BREAK");
    setW(hpB.i, "hp", hr.hp / st.maxHp * 100); setT(hpB.t, "hpt", `${Math.ceil(hr.hp / st.maxHp * 100)}%`);
    { const q = hr.qi ?? st.qiCap; setW(qiB.i, "qi", q / st.qiCap * 100); setT(qiB.t, "qit", `${Math.floor(q / st.qiCap * 100)}%`); }
    { const sat = Math.max(0, Math.min(100, cu.sat ?? 100)); setW(satB.i, "sat", sat); setT(satB.t, "satt", `${Math.round(sat)}%`); satB.el.classList.toggle("low", sat <= SAT.low && sat > 0); satB.el.classList.toggle("empty", sat <= 0); }
    fitDay(`Day ${dayIndex(sim) + 1} · ${String(Math.floor(m / 60)).padStart(2, "0")}:${String(Math.floor(m % 60)).padStart(2, "0")}`);
    const q = eco.questList(), claim = q.some((x) => x.done && !x.claimed); dot.classList.toggle("gm-hidden", !claim); badge.classList.toggle("hot", claim);
    if (e) {
      const w = e.world, z = zoneById(e.areaId); fitZone(AREA_NAMES[e.areaId] || "Area"); setT(zLv, "zl", `${z ? `Lv ${z.lv[0]}–${z.lv[1]}` : "Safe"} · X:${Math.floor(e.player.x / w.tile)} Y:${Math.floor(e.player.y / w.tile)}`); drawAvatar(); minimap(e);
      const on = !!g?.on, rec = skillRec(eco);
      autoB.classList.toggle("on", on); autoB.classList.toggle("rest", on && g.status === "rest"); autoB.classList.toggle("manual", !rec.auto); pan.classList.toggle("auto", on);
      { const P = g?.originPower?.() || 0, c2 = g?.cd?._aura || 0; auraB.classList.toggle("off", P <= 0); auraB.classList.toggle("cd", c2 > 0); auraB.classList.toggle("ready", P > 0 && c2 <= 0 && on); auraB.style.setProperty("--k", c2 > 0 ? (c2 / (g.cdMax._aura || c2)).toFixed(3) : "0"); setT(auraT, "aura", c2 > 0 ? String(Math.ceil(c2)) : ""); }
      for (let i = 0; i < SLOT_COUNT; i++) { const id = rec.slots[i], sk = SKILL[id], el = slotEls[i], cd = (id && g?.cd[id]) || 0, ch = g?.chant && g.chant.id === id;
        if (slotIds[i] !== (id || "")) { slotIds[i] = id || ""; el.ic.innerHTML = sk ? skillIcon(sk, 64, { bare: true }) : ""; el.b.classList.toggle("empty", !sk); el.b.style.setProperty("--tc", sk ? `rgb(${sk.col})` : "#fff"); }
        setT(el.t, "sk" + i, ch ? "…" : cd > 0 ? String(Math.ceil(cd)) : ""); el.b.classList.toggle("cd", cd > 0); el.b.classList.toggle("chant", !!ch); el.b.style.setProperty("--k", cd > 0 ? (cd / (g.cdMax[id] || cd)).toFixed(3) : "0"); el.b.classList.toggle("ready", !!sk && cd <= 0 && !ch && on); }
      // targets: only while Auto is hunting (mob HP stays hidden when nothing is fighting)
      const list = on ? [...g.mobs].sort((a, b) => Math.hypot(a.x - e.player.x, a.y - e.player.y) - Math.hypot(b.x - e.player.x, b.y - e.player.y)).slice(0, 4) : [];
      const tkey = list.map((t) => `${t.sp.id}${t.lv}${(t.hp / t.max * 50) | 0}${t === g.target ? "*" : ""}`).join("|");
      if (lastKey.tg !== tkey) { lastKey.tg = tkey; targets.replaceChildren(...list.map((t) => mk("div", "hd-t" + (t === g.target ? " cur" : "") + " " + t.sp.tier, h("i", { class: "hd-td", style: `background-image:url("${new URL(`${hud.dataset.mbase || ""}${t.sp.art}.png`, document.baseURI).href}")` }), mk("b", "", `Lv ${t.lv}`), mk("span", "", t.sp.name), mk("div", "hd-tb", h("i", { style: `width:${Math.max(0, t.hp / t.max * 100).toFixed(0)}%` }))))); for (const n of targets.querySelectorAll(".hd-t span")) shrink(n, 8); }
      hud.classList.toggle("boss-on", !!(g?.on && g.target && g.target.sp.tier !== "mob" && g.mobs.includes(g.target)));
    }
    if (++slow % 4 === 0) { treeDot.classList.toggle("gm-hidden", pointsOf(eco).free < NODE_COST); bookDot.classList.toggle("gm-hidden", !SKILLS.some((k) => k.cls !== "basic" && canUnlock(eco, k.id, eco.catalog, hr.lv).ok)); hud.classList.toggle("hd-compact", hud.clientHeight > 0 && hud.clientHeight < 650); }
    if (slow % 4 === 0 && open && (tab === "quest" || tab === "hero")) renderBody();
  };
  return { frame: api.frame };
}
