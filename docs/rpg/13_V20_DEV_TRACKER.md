# MERZKAVA V20 — DEVELOPMENT TASK & REQUIREMENTS TRACKER

**Document type:** Living development tracker / implementation status register  
**Baseline:** Merzkava V19 — `V19_Merzkava_Origin_Guanghuan.html`  
**Tracker version:** V20  
**Created:** 25 November 2026  
**Last updated:** 28 November 2026 (12:32 addendum integrated: smooth follow camera, post-movement camera phase, occlusion fade, minimap Fog of War, UI consistency rule, overhead cast ring, enemy-Pressure intensity scaling and vibration, engine compatibility — specification only, all △, no code) — EXP-cap rule and flat-ground Pressure rings added on top of the 27 Nov refresh (Dash x3, Pressure, mob red hit area, consumption, Class Change, HUD viewports; all headless Chromium, no device test); NPC Broker & Paid Market Analysis addendum (MKT-17 / MKT-18) stays integrated and at △. Statuses only reflect what was actually done and tested.  
**Purpose:** Track every feature and function in V19 against its real development state, context, evidence, and completion criteria.

> **Important:** V19 is a design/architecture specification, not proof that the described game systems are implemented. This V20 tracker separates design existence from implementation progress. A feature mentioned in V19 is not automatically implemented.

## 1. Status symbols

| Symbol | Status | Meaning | Rule |
|---|---|---|---|
| ✓ | DONE — VERIFIED | Implemented and accepted | Use only after the feature meets its acceptance criteria and the result has been tested. Record evidence and test scope. |
| ● | IN PROGRESS | Work has actually started | Must state exactly what is currently being worked on, the latest known condition, what remains, and the next action. |
| △ | NOT STARTED | No active implementation evidence | Includes features that are only described, planned, mocked up, or discussed. |

### Status discipline

- Never assign ✓ because a feature is described in V19, discussed in chat, visually mocked up, or code has merely been generated.
- Use ● only when there is a concrete, current work context. If work stops, update the context and either retain ● with a truthful pause/blocker note or return it to △ if it is no longer active.
- Every ● entry must answer: **What is being worked on? What exists now? What remains? What is the next action?**
- When a feature is completed during a session, immediately rewrite its row to reflect the newest state. Move it to ✓ only after validation; otherwise use ● and state that implementation is awaiting testing/review.
- A parent feature cannot be ✓ while any required child task is unfinished or unverified.
- If evidence is unavailable, use △ or ● as appropriate and write `NEEDS STATUS VERIFICATION`; never guess.

## 2. Definition of Done (DoD)

A feature may receive ✓ only when all applicable conditions below are satisfied:

- [ ] The behavior matches the current approved V19 requirement and later explicit owner decisions.
- [ ] The implementation exists in the current project build, not only in a mock-up or design document.
- [ ] Normal flow and relevant edge/failure/loading/empty states behave correctly.
- [ ] Related menus, controls, navigation, and connected systems still work.
- [ ] Runtime/browser checks have been performed in the available environment; device testing is claimed only if actually performed on a device.
- [ ] No known blocking regression remains.
- [ ] Evidence is recorded: build/file/version, test performed, result, and date/session.
- [ ] The owner has had the opportunity to review/accept the result where acceptance is required.

If some checks cannot be performed, record `DONE — NOT FULLY VERIFIED` in the notes but retain ● rather than ✓.

## 3. Task record format

Each task must retain these fields, either in its table row or in a linked task detail:

| Field | Required information |
|---|---|
| Task ID | Stable ID, e.g. `V20-S08-01` |
| Feature / function | Small, understandable unit of work |
| Current context | What is being worked on now; for △, state that no active implementation is recorded |
| Latest condition | What currently exists and what does not |
| Remaining work / next action | Concrete next step, not a vague phrase |
| Acceptance criteria | Observable conditions required for completion |
| Evidence | Build/file, screenshot, test note, or session reference |
| Status | ✓ / ● / △ |

## 4. Current project status — known from accessible records

**Audit limitation:** This initial V20 pass reviewed the complete V19 section outline and the accessible project-development framework and reconstruction brief. The implementation notes below come from prior session reports; the current playable source/build was not freshly audited in this pass. Treat these as reported status, not independently verified implementation.

| Task ID | Feature / function | Current context and latest condition | Remaining work / next action | Status |
|---|---|---|---|---|
| V20-UI-01 | HUD / player-facing interface integration | **27 Nov (evening).** Owner HUD art installed from the master zip (24/11), the revision zip (24/11 17:35-21:37, replaces what it contains) and the clean-plate zip (25/11 13:40) in `hud.js` + `hud.css`; layer stack follows the owner priority (hero: avatar canvas → plate art → text/bars; minimap: map canvas → art → zone/XY text; consumption: base → toggle/dim/glow → item icon → label plates). **Tests (headless Chromium, top + full screenshots, no JS errors):** 390×844, 360×640, 412×915 PASS for placement and layer order; avatar and minimap render under their art. A regression I introduced while shortening the XY text (a comment swallowed `drawAvatar(); minimap(e);`, leaving avatar/map blank) was caught by the screenshot and fixed. **Known / open:** quest titles longer than about 14 characters are ellipsized ("Gather Thistle …", "Steward's Requ…"; full title is in the tooltip) because the owner plate is narrow; the AWAKEN tag is clipped ("AWAK…") at 360 px width. NOT TESTED: 360×740 after the last change, real device, touch. Committed locally in `482cded` (no push, no APK). | Owner decision on quest title policy (short HUD title or two-line wrap); tag fit at narrow widths; device test. | ● |
| V20-UI-02 | Nameplate and minimap integration | **27 Nov (evening).** Clean name plate + clean minimap (transparent holes) installed; portrait canvas and map canvas sit BELOW their art. The coordinate plate now shows only `X:14 Y:23` (readable at 8 px, fits at 360 / 390 / 412 px wide); the zone plate shows the area name; the level range / "Safe area" is in the plate tooltip and in the area banner. **Tests (headless):** values change while moving; no clipping at 360×640, 390×844, 412×915. NOT TESTED: visibility rules, real device. | Device check; confirm the coordinate-only text is what the owner wants on the plate. **Cross-ref (28 Nov addendum):** minimap Fog of War / exploration reveal is tracked in V20-MAP-01; new panels follow V20-UI-09. | ● |
| V20-UI-03 | Consumption UI integration | **27 Nov (evening).** Art in the owner layer order (1 base, 2 item icon, 3 label plates). Upper circle + connector + plate = master Auto Consumption switch (`api.autoMaster`, `flags.auto.on`); "ITEM CONSUMPTION" plate cycles HP → Qi → Meal; lower circle tap = use, hold 550 ms = open AUTOMATION. **Tests PASS (headless 390×844):** empty slot tap → refusal toast; with 3 Healing Salves tap uses one (HP 15→29, ×3→×2, icon and ×qty shown); hold 550 ms opens AUTOMATION and uses nothing; Auto hunting with master OFF → no item used; master ON → item used by itself ("Auto · Healing Salve (+13 HP)"); dim / glow states switch (ON glow 0.92 / dim 0; OFF dim 1 / glow 0). **Bug found by this test and fixed:** the fallback mob rig used an undefined tint, throwing inside the render loop while portraits loaded, so the hunting tick never ran. **Behavior to confirm:** automatic use only runs while AUTO is hunting (same wording as the AUTOMATION menu). NOT TESTED: Qi and Meal kinds end to end, real device. **Gap:** dedicated potion/meal icon art not supplied (existing `uiIcon`). | Owner to confirm "only while hunting"; test Qi/Meal kinds; device check. | ● |
| V20-CB-01 | Basic combat input wiring — ATK, Dash, Pressure | **27 Nov (evening).** **ATK** → `g.attackNow()`; refuses with a message when there is no target. **Dash** (three inputs, ONE shared validation `grind.dash(kind, dest)`): Approach button, Retreat button, manual double-tap "+" on the world (2nd tap within 330 ms / 36 px). Checks: busy/chant/dashing, cooldown 3 s, HP > 8 %, range ≤ 360, walkability, Qi 6, min move; `hitR` = hit-area hook (0 until a hit area exists); no AGI/END/CDR effect invented. **Tests PASS (headless 390×844):** the three inputs share the same refusals and cooldown; a single tap never dashes. **Pressure — reworked per the owner paste (23/11):** the word is now "Pressure" (old "Origin Surge" strings removed). It is a screen-space atmospheric effect (`pressure.js`: cold/dark tone, closing vignette, slow pressure waves, sinking streaks) drawn on the WORLD canvas only. Player-emitted → no HUD change at all. Foe-emitted → class `.prs-foe` on the HUD: only the HP/Qi plate and the skill cluster (4 skill discs + ATK disc) darken and tremble; quest tab/panels, minimap, dock, AUTO, consumption, Dash and Pressure buttons stay untouched. Field: every monster within 340 px; weaker monsters get an automatic Defense debuff (+15 % damage taken, 6 s + level gap/2) and may be cowed; same level may flee or be provoked; higher level / sub boss / boss unaffected. Village/town: ONE selected NPC (tap the NPC first) with requirements level ≥ theirs, Origin power ≥ theirs, control = 20 % Qi. Foe → player: a monster ≥ 4 levels above (sub boss: same level or higher; boss: from 2 below) bears down at the start of a fight (50 %, 24 s apart, 4.2 s, your Defense −20 %, shortened by Origin power). One Pressure effect at a time. All numbers are tunable defaults in `PRS` (owner D-096). **Tests PASS (headless):** town — no NPC / unrated NPC / NPC beyond level refuse without cost, valid NPC spends Qi and sets the cooldown, cooldown refusal; field — monsters get the debuff (damage 115 vs 100 per 100), HUD filters all `none`; foe — HUD filters applied only to plate + cluster, all other elements `none`, effect ends and the class is removed; 3 repeat runs stable; no JS errors. **28 Nov (owner 07:31):** the pressure circles now also lie flat on the ground — squashed ellipse rings and a dark floor patch spreading from the emitter's feet, drawn in the world layer under the sprites (so a player-emitted Pressure still never touches the HUD); **07:34 revision:** the round on-screen rings are REMOVED (replaced, not added) for both player- and foe-emitted Pressure — the flat ground rings are now the only wave (stronger: alpha 0.8, 4-18 px; red for a foe); the screen pass keeps only the dark tone, vignette and sinking streaks; headless screenshot + HUD filter checks PASS. **NOT TESTED / open:** real-device performance of the screen and ground passes; no NPC has a `pressure: { lv, power }` record yet (no content invented) so NPCs do not react; the `ui.onPressureNpc` hook for hidden quests / sparring is not connected to any quest; cues `sound_pressure.wav` and `guanghuang_show_start_up.wav` are wired as `pressure` / `guanghuan` names in `game-audio.js` but the files are not in the repo, so they are silent until added to the ADX bank; footstep dispatcher not done; Pressure still needs an absorbed Origin and monsters on the field (they exist only while AUTO is hunting). | Add NPC pressure ratings and quest hooks when the owner supplies them; add the audio files to the ADX bank; device check. **Cross-ref (28 Nov addendum):** enemy Pressure intensity scaling and camera vibration are tracked in V20-CB-06; the overhead cast ring is V20-CB-05. | ● |
| V20-UI-04 | Inner-menu interaction wiring | **27 Nov (evening).** `menu.css` re-skins the existing menu windows (teal ink window, washi grain, cream cards, gold scrollbar, smooth scroll + open animation). **Tests:** verified on the Class Change screen only (390×844, 360×640, 412×915). NOT TESTED across the other 34 menu screens (contrast of old light-on-dark text, toggles, bars, overflow). **Still open:** per-screen function map, shared two-tap pointer for all menu layers, list vs grid/table views, known text bugs (Bag "null", "NaNs chant", Merchant "[object HTMLDivElement]", clipped tabs). **28 Nov (afternoon) menu audit, headless 390×844 and 360×640, 35 screens, no JS errors, automatic overflow/ellipsis check clean except the intended horizontal scrollers:** fixed "NaNs chant" (the skill rows read `st.cdr`, the real stats are `cdRed` / `chantRed`; the cooldown now shows the reduced value like combat does); contrast of right-hand tags on cream rows (Hunting, Travel Map, Ledger amounts); class-tree requirement chips; Travel Map rows now full width with two-line text; Character tabs wrap instead of hiding "Class" and "Achievements"; toggle knob no longer squeezed; Automation quick-slot cards styled (title and sub line were running together); developer-tool chips skinned and wrapped. **Owner 28/11 12:42:** the area behind every panel is now the owner's ink-wash painting (gold clouds, pagoda silhouettes) with no flowers (`m_paint.webp`, `--i-paint`), same for all panels. **Still open:** shared two-tap pointer for all menus, list/grid views for Bag/Skills/Meridian, per-screen function map doc, device test. | Run the 34-screen capture, fix contrast/overflow, write the function map, add the shared two-tap pointer, then verify each flow. **Cross-ref (28 Nov addendum):** the component-reuse rule for new and modified panels is V20-UI-09. | ● |

No feature is marked ✓ in this initial tracker because no current-build acceptance evidence was available in this audit. This is intentional; it avoids overstating completion.

### 4.1 Session update log

| Date | What changed | What is now present | What remains | Tests | Evidence | Next action |
|---|---|---|---|---|---|---|
| 26-27 Nov 2026 | Addendum NPC Broker & Paid Market Analysis added to this tracker (28.2-I, MKT-17, MKT-18, BLD-03 cross-link, section 8 TBDs). | Specification only; both rows stay △. No code written for Broker/Analysis. | Everything in 28.2-I. | n/a (document change) | This file | Implement only after the PJ Market base (MKT-08..16) exists. |
| 28 Nov 2026 (18:00) | Owner requirement for the Meridian Web visual layout added (wider node and connector spacing, colour coding from the V19 composition, lotus-petal silhouette); documentation only. | New row V20-UI-10 (section 6.4); cross-reference notes on V20-STAT-05 and V20-S05-01; one bullet in section 8. | Nothing implemented; the colour meaning needs the owner's confirmation (Q-23). | None (document change). | `docs/rpg/13_V20_DEV_TRACKER.md`; ledger D-110, Q-23. | Confirm Q-23, then re-author the layout generator. |
| 28 Nov 2026 (12:32 addendum) | Nine development requirements integrated into this tracker (documentation only, no game code): smooth follow camera, post-movement camera update phase, camera occlusion fade, minimap Fog of War (non-safe areas only), UI design consistency and component reuse, overhead cast ring, enemy Pressure intensity scaling and camera vibration, engine compatibility, documentation verification. | New rows V20-CAM-01, V20-CAM-02, V20-CAM-03, V20-MAP-01, V20-UI-09, V20-CB-05, V20-CB-06 (section 6.4) and V20-INT-08 (section 7), all △; short cross-reference notes appended to V20-UI-02, V20-UI-04, V20-CB-01, V20-CB-03, V20-S24-02, COM-01 and UI-01; one bullet added to section 8. | Every new row is specification only; nothing was implemented or tested; open questions Q-21 and Q-22. | None (documentation change); existing rows were diffed against the previous copy. | `docs/rpg/13_V20_DEV_TRACKER.md`; ledger D-108, Q-21, Q-22. | Implement in the order CAM-02, CAM-01, CAM-03, CB-05, CB-06, MAP-01 after the menu audit, or as the owner prioritises. |
| 28 Nov 2026 | EXP-cap rule (level cap + EXP MAX) for Awakening, Slot 1 and breakthroughs; Pressure circles moved flat onto the ground, replacing the on-screen rings, for player and foe Pressure (owner 07:31 / 07:34). | See V20-GH-07, V20-CB-01. | Menu texts, save/load, device, Q-15 confirmation. | Headless Chromium (Playwright) 390×844. | Committed locally on `rpg/base-cleanup` (no push, no APK). | Verify the 34 menu screens. |
| 27 Nov 2026 (evening) | Consumption verified; Pressure reworked (screen effect, layering by emitter, town target, Defense debuff, foe → player); mob red hit area with wave timer; HUD re-shot at three widths; XY text shortened; fallback-mob render crash fixed; work committed locally. | See V20-UI-01..03, V20-CB-01, V20-CB-04, V20-CLASS-01, COM-01, COM-02, CON-01. | NPC pressure ratings and quest hooks, audio files, quest-title policy, AWAKEN tag at 360 px, other 34 menus, device test, EXP-cap rule (D-091), docs/ledger sync. | Headless Chromium only (Playwright): 390×844, 360×640, 412×915; no device. | Local commit `482cded` on `rpg/base-cleanup` (no push, no APK). | Menu skin verification across the 34 screens; owner decisions listed in the report. |
| 25-27 Nov 2026 | HUD re-layering and consumption cluster; Dash "to" kind + double-tap; ninth class Saviour Scriptor; `menu.css` skin. | See V20-UI-01..04, V20-CB-01, V20-CLASS-01. | See each row. | Headless Chromium only (Playwright); screenshots at 390×844. No device test. | Worktree `/home/claude/pocket-base`, branch `rpg/base-cleanup`, base release #429 `4aa649d`, HEAD `8a79282`; changes are uncommitted. | Re-shoot viewports, test Dash/consumption, rebuild Class Change UI in the new style. |


## 5. V19 system-by-system task register

The following register covers all 27 numbered V19 sections. Each subsection from V19 is represented as an independently trackable work item. The initial implementation status is △ unless an active task is explicitly recorded above.

### Section 1 — 1. Overall Character Base Stat Architecture

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S01-01 | Primary Attributes | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S01-02 | Combat, Skill, and Resource Modifiers | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |

### Section 2 — 2. Stats Node Tree — Network Mockup

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S02-01 | Implement Section 2 system | V19 documents this system, but no active implementation for this specific feature is confirmed in the available records. | Inspect current build, implement to V19, test expected behavior and edge cases, and record evidence. | △ |

### Section 3 — 3. Stat Point Sources & Technical Progression

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S03-01 | Extra Stat Point budget — working target | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |

### Section 4 — 4. Base Stat Calculation & Contributors

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S04-01 | Implement Section 4 system | V19 documents this system, but no active implementation for this specific feature is confirmed in the available records. | Inspect current build, implement to V19, test expected behavior and edge cases, and record evidence. | △ |

### Section 5 — 5. Meridian Web — Shared Stat Networking System

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S05-01 | Meridian Web Topology Rules UPDATED IN v10 | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. **Cross-ref (28 Nov):** visual layout, colour coding and the lotus-petal silhouette → V20-UI-10 (topology rules unchanged). | △ |

### Section 6 — 6. Six Cultivation Paths — Stat Specialization & Node Register

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S06-01 | Path names and working interpretations | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S06-02 | Node count and point cost per path | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |

### Section 7 — 7. Important Architectural Distinction

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S07-01 | Implement Section 7 system | V19 documents this system, but no active implementation for this specific feature is confirmed in the available records. | Inspect current build, implement to V19, test expected behavior and edge cases, and record evidence. | △ |

### Section 8 — 8. Class System — Eastern Cultivation Setting

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S08-01 | Implement Section 8 system | V19 documents this system, but no active implementation for this specific feature is confirmed in the available records. | Inspect current build, implement to V19, test expected behavior and edge cases, and record evidence. | △ |

### Section 9 — 9. Class Acquisition & Active Class

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S09-01 | Implement Section 9 system | V19 documents this system, but no active implementation for this specific feature is confirmed in the available records. | Inspect current build, implement to V19, test expected behavior and edge cases, and record evidence. | △ |

### Section 10 — 10. Class-Specific Skill Trees

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S10-01 | Implement Section 10 system | V19 documents this system, but no active implementation for this specific feature is confirmed in the available records. | Inspect current build, implement to V19, test expected behavior and edge cases, and record evidence. | △ |

### Section 11 — 11. Class Signature Ultimate Skills

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S11-01 | Implement Section 11 system | V19 documents this system, but no active implementation for this specific feature is confirmed in the available records. | Inspect current build, implement to V19, test expected behavior and edge cases, and record evidence. | △ |

### Section 12 — 12. Systems That Must Remain Separate

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S12-01 | Implement Section 12 system | V19 documents this system, but no active implementation for this specific feature is confirmed in the available records. | Inspect current build, implement to V19, test expected behavior and edge cases, and record evidence. | △ |

### Section 13 — 13. Class Skill Tree — Menu Interface Mockup

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S13-01 | REAPER | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S13-02 | Reaper Class Skill Tree — progression map | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S13-03 | Example skill node details | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S13-04 | Separate menus and saved progress | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |

### Section 14 — 14. Advanced Classes — Hidden Discovery System

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S14-01 | Known Advanced Class names | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S14-02 | Heavenly Demon | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S14-03 | Heavenly Sovereign | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S14-04 | Discovery happens in the world, not through menus | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S14-05 | Player-facing UI behaviour | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |

### Section 15 — 15. Achievement Clues, Silhouette Unlock & Class Change NPC Discovery

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S15-01 | Achievement menu — large general record | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S15-02 | Clue relevance is specific to each Advanced Class | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S15-03 | Achievement icon outline distinction | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S15-04 | A clue requires both accomplishment and knowledge | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S15-05 | Silhouette reveal — and nothing more | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S15-06 | Normal Class Change NPC — hidden side-quest availability | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S15-07 | No hints connecting the silhouette to the NPC | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |

### Section 16 — 16. Meridian Web Node Budget — Level 1 to 666

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S16-01 | Level-up-only node milestones | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S16-02 | Guanghuan Realm extra-point distribution | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |

### Section 17 — 17. Guanghuan Progression — Nine Guanghuan Realms REMASTERED

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S17-01 | Hard level-cap behaviour | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |

### Section 18 — 18. Origin Awakening — RPG Gacha & Mutation REMASTERED

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S18-01 | 18.1 Primary Origin Persona manifestation categories | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S18-02 | 18.2 Origin Persona identity, natural affinity, and cultivation path | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S18-03 | 18.3 Origin Persona Name Catalogue — companion MD registry | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S18-04 | 18.4 Recommended catalogue record structure and validation | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S18-05 | Initial rarity roll | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |

### Section 19 — 19. Guanghuan Acquisition, Absorption & Survival — RPG Adaptation REMASTERED

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S19-01 | Origin Devourer — Origin Heart acquisition technique | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S19-02 | Initial gate — Guanghuan Slot 1 | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S19-03 | Repeating gate — Guanghuan Slots 2 to 9 | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S19-04 | Nine-realm level gates and Guanghuan Slots | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S19-05 | Origin Beast classification reference | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S19-06 | Origin Parts & Existential Age Grade | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S19-07 | Origin Parts — structural order and functions | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S19-08 | Existential Cycle information | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S19-09 | Absorption success rewards | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S19-10 | Absorption failure consequences | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S19-11 | Satiety: normal survival and absorption upkeep | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S19-12 | External interruption event — Aura Repulsion | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S19-13 | Aura Repulsion input and judgment rules | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S19-14 | Realm-based mini-game difficulty | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |

### Section 20 — 20. Guanghuan Slot Unlock & Realm Breakthrough Gates REMASTERED

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S20-01 | Repeating breakthrough example — Guanghuan Initiate to Guanghuan Adept | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |

### Section 21 — 21. RPG UI & Service Structure Integration REMASTERED

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S21-01 | A. Character menus | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S21-02 | B. World facilities and NPC services | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S21-03 | C. Skill Book item acquisition flow | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S21-04 | D. Character overview panel | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |

### Section 22 — 22. Initial Awakening Gate & Service Flow REMASTERED

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S22-01 | Service routes and reference costs | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S22-02 | NPC and facility responsibilities | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |

### Section 23 — 23. Environmental Visual Effects System

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S23-01 | 23.1 Ambient environment movement | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S23-02 | 23.2 Location-aware presentation | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S23-03 | 23.3 Water Visual System — three visual layers | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S23-04 | 23.4 Supported water environments | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S23-05 | 23.5 Water interactions | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |

### Section 24 — 24. Combat Feedback System

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S24-01 | 24.1 Damage popup identities | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S24-02 | 24.2 Camera feedback | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. **Cross-ref (28 Nov addendum):** see V20-CB-03 and V20-CB-06. | △ |
| V20-S24-03 | 24.3 Readability and restraint | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |

### Section 25 — 25. Performance Priorities & Lightweight Implementation

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S25-01 | 25.1 Core performance principles | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S25-02 | 25.2 Effect-specific lightweight techniques | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S25-03 | 25.3 Quality and scalability | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S25-04 | 25.4 Scope status | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |

### Section 26 — 26. Equipment System — Regular Equipment & Specialist EQP Set with its Weapon

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S26-01 | 26.1 Equipment slots | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S26-02 | 26.2 Equipment menu and character appearance | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S26-03 | 26.3 Acquisition sources and progression introduction | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S26-04 | 26.4 Regular EQP Sets below Level 80 | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S26-05 | 26.5 Specialist EQP Set with its Weapon — two acquisition routes | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S26-06 | 26.6 Specialist set bonuses and Stat Point contribution | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S26-07 | 26.7 Regular Equipment vs Specialist EQP Set quality | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S26-08 | 26.8 Equipment Potential | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S26-09 | 26.9 Formula ownership and balancing boundary | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |

### Section 27 — 27. Monster & PvE Ecosystem Progression — Level 80+

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|
| V20-S27-01 | 27.1 The Level 80 boundary is an ecosystem transition | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S27-02 | 27.2 Monster identity, hierarchy, and territorial control | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S27-03 | 27.3 Encounter difficulty and expected player expertise | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S27-04 | 27.4 Party play and recruitable NPCs | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S27-05 | 27.5 High-value loot and difficult grinding | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S27-06 | 27.6 Relationship to the Specialist EQP Set gate | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |
| V20-S27-07 | 27.7 Instructions for monster design and balancing | V19 contains the design/specification for this area. No active implementation for this specific feature is confirmed in the available records. | Inspect the current build; define the smallest implementation task; implement to the approved specification; test normal and relevant edge cases; attach evidence. | △ |

## 6. Required feature-level breakdowns

These rows prevent large sections from hiding multiple independent requirements. They supplement—not replace—the section register above.

### 6.1 Character progression and stat architecture

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|---|
| V20-STAT-01 | Base Stats and primary attributes | V19 defines the stat architecture and attribute roles; no verified runtime implementation recorded. | Implement attribute data and derived values; validate calculations. | △ |
| V20-STAT-02 | Combat, skill, and resource modifiers | Defined in V19 as derived modifiers. | Wire modifiers into combat/skills/resources; test each modifier source. | △ |
| V20-STAT-03 | Stat Point sources and budget | V19 specifies level-up and conditional sources, including Specialist EQP contribution. | Implement source accounting and prevent double counting; test level and equipment transitions. | △ |
| V20-STAT-04 | Base stat calculation and contributors | V19 separates Base Stats from Stat Points and their contributors. | Implement calculation order and display; verify every contributor and boundary. | △ |
| V20-STAT-05 | Meridian Web shared network | V19 defines six paths, 798 nodes, and 6 SP per node. | Implement graph connectivity, unlock conditions, activation, refunds/state persistence if specified, and UI feedback. **Cross-ref (28 Nov):** visual layout, colour coding and the lotus-petal silhouette → V20-UI-10. | △ |
| V20-STAT-06 | Six Cultivation Path node registers | V19 includes six path registers and per-node records; some node magnitudes/titles remain TBD. | Verify each path's node count, identity, topology, values, and unresolved TBDs; do not invent missing values. | △ |
| V20-STAT-07 | Level 1–666 node budget | V19 specifies 1,995 level-up SP and realm-related distribution. | Implement level/realm point grants and cap behavior; test milestone totals against the document. | △ |

### 6.2 Class, skills, and hidden discovery

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|---|
| V20-CLASS-01 | Nine-class roster and weapon identity | V19 roster includes nine classes. Saviour Scriptor = Grimoire / Mantra / Divine and Cursed Ancient Scripts; Reaper = straight double-edged sword only. **27 Nov (evening).** `data/skills.js` `CLASSES` has nine entries (`scriptor` = Saviour Scriptor, Grimoire, Lv 9). **Class Change rebuilt in the NEW UI** (teal/washi window, one plate per class with an illustration cropped from the owner plates, scrollable list, ACTIVE / OWNED / Lv 9 badge, SWITCH 2 xc / BEGIN 8 xc strip, two-touch pointer: first touch points at a plate, second confirms). **Tests PASS (headless 390×844, 360×640, 412×915):** nine rows incl. Saviour Scriptor, list scrolls, gating by level and funds, switching, two-touch behavior. **Not done:** the Saviour Scriptor skill book is EMPTY (no skills invented; empty-book guard in place); weapon-restriction code not verified; the V19 HTML in the project zip does not mention Saviour Scriptor although this tracker states V19 lists nine classes — needs owner confirmation of the V19 source. NOT TESTED on a device. | Get the Scriptor skill list; verify no Grimoire is assigned to Reaper; device check. | ● |
| V20-CLASS-02 | Class acquisition and active class | Rules are specified in V19; runtime behavior not confirmed. | Implement acquisition, one-active-class rule, switching cost, and persistence of progress. | △ |
| V20-CLASS-03 | Class-specific Skill Trees | V19 separates class skill trees from Meridian Web and Skill Book items. | Implement separate class progression and visibility rules; verify inactive/unowned trees remain hidden as specified. | △ |
| V20-CLASS-04 | Four signature Ultimates per class | V19 specifies four Ultimate milestones per class. | Implement milestone eligibility and unlock flow; validate each class independently. | △ |
| V20-CLASS-05 | Advanced Class hidden discovery | Heavenly Demon and Heavenly Sovereign are named; detailed unlock conditions remain undecided. | Preserve hidden-discovery behavior; resolve TBD design before implementation. | △ |
| V20-CLASS-06 | Achievement clues and silhouette reveal | V19 defines clues within the general Achievement system and controlled silhouette reveal. | Implement achievement records, clue relevance, reveal state, and ensure clues do not become an explicit quest checklist. | △ |
| V20-CLASS-07 | Class Change NPC discovery | V19 defines hidden side-quest availability for the normal Class Change NPC. | Implement discovery conditions and NPC/quest flow after requirements are finalized. | △ |

### 6.3 Origin, Guanghuan, absorption, and awakening

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|---|
| V20-ORIGIN-01 | Origin Awakening and Origin Persona | V19 defines unique Origin Persona manifestation, categories, affinity, and rarity roll. | Implement awakening flow, result generation, data persistence, and catalogue validation. | △ |
| V20-ORIGIN-02 | Origin Persona name catalogue | V19 references a companion MD registry and recommended record structure. | Create/maintain the companion registry and validate records against the agreed schema. | △ |
| V20-GH-01 | Nine Guanghuan Realms and four stages | V19 defines realm/level boundaries and slot relationships. | Implement realm progression, hard level gates, stage transitions, and cap behavior. | △ |
| V20-GH-02 | Origin Heart acquisition / Origin Devourer | V19 defines Origin Beast extraction and Origin Heart identity. | Implement eligibility, acquisition, inventory/state, and clear separation from Origin Persona. | △ |
| V20-GH-03 | Guanghuan slot unlocking and absorption | V19 defines first-slot and repeating-slot gates. | Implement prerequisites and slot state; test every realm boundary and failure branch. | △ |
| V20-GH-04 | Absorption success and failure consequences | V19 v19 changelog: failed absorption destroys only the candidate Guanghuan being processed and permanently loses its bound Origin Heart; previously completed slots remain intact. | Implement and test candidate-only destruction, Origin Heart loss, and preservation of prior slots. | △ |
| V20-GH-05 | Satiety and absorption upkeep | V19 defines survival/upkeep behavior and automatic-check logic. | Implement thresholds, checks, and state transitions exactly as specified; test boundary conditions. | △ |
| V20-GH-06 | Aura Repulsion event and input judgment | V19 defines interruption event, input judgment, and realm-based difficulty. | Implement event timing/input evaluation and test each difficulty tier. | △ |
| V20-GH-07 | Realm breakthrough gates | **28 Nov.** EXP-cap rule (owner 24/11, ledger D-091 / Q-15) implemented in `data/realms.js`: a gate opens only at the level cap AND EXP MAX (`gateReady`, `expMax`); applies to Awakening, Slot 1 and every realm breakthrough; one flag `REQUIRE_MAX_EXP_AWAKEN` reverses the Awakening / Slot 1 part (V19 changelog v18 limits MAX EXP to the next breakthroughs). Enforced in `awaken()`, `canAbsorb()` (reason `exp`), the Awakening Hall NPC dialogue; HUD EXP bar fills with EXP and the AWAKEN / ABSORB / BREAK tag + gate glow show only at EXP MAX; Character menu shows `EXP x / y — … needs EXP MAX`. **Tests PASS (headless):** Lv 1 exp 0 / 27 refuses awakening, 28 passes; HUD tag MORTAL at 14/28 and AWAKEN at 28/28; Slot 1 absorb refused at exp 5, proceeds at MAX; realm cap with short EXP refused (`exp`), at MAX proceeds to the next requirement (food). **NOT TESTED / open:** failure wording per V19 in every menu, save/load, device; Origin Heart cannot substitute for either gate (not separately verified). | Verify texts across menus; confirm Q-15 with the owner; device check. | ● |
| V20-GH-08 | Initial Awakening service flow | V19 defines Level 1 starting state and one-time service; Realm progression opens only after Slot 1 absorption. | Implement NPC/facility flow, status feedback, and correct separation of Awakening from Realm unlock. | △ |

### 6.4 UI, world presentation, combat feedback, and performance

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|---|
| V20-UI-05 | Character menus and player-owned progression destinations | V19 defines menu/service boundaries. **27 Nov (evening):** Class Change is rebuilt in the new class UI (headless PASS, see V20-CLASS-01); other menus are only re-skinned by `menu.css` and NOT TESTED. | Wire the remaining menus to their correct systems without duplicate destinations; verify navigation and state. | ● |
| V20-UI-06 | World facilities and NPC services | V19 separates player menus from in-world services. | Implement service NPCs/facilities and validate service ownership and interaction. | △ |
| V20-UI-07 | Skill Book acquisition flow | V19 distinguishes Skill Book inventory items from Skill Tree tabs. | Implement item drops/rewards and material-based unlock flow; verify the distinction in UI and data. | △ |
| V20-UI-08 | Character overview panel | V19 specifies an overview panel. | Implement live values and progression summaries; verify values against underlying systems. | △ |
| V20-VFX-01 | Ambient environment movement | V19 specifies lightweight shadows, wind, foliage, weather, and seasonal presentation. | Implement reusable lightweight effects and test visibility/performance. | △ |
| V20-VFX-02 | Location-aware presentation | V19 specifies environment-specific visual treatment. | Implement location state hooks and validate transitions. | △ |
| V20-VFX-03 | Water visual layers and supported environments | V19 specifies three visual layers and multiple water environments. | Implement layers and environment variants; test visual stacking and mobile performance. | △ |
| V20-VFX-04 | Water interactions | V19 defines player/world interaction with water visuals. | Implement interaction triggers and feedback; test edge cases. | △ |
| V20-CB-02 | Damage popup identities | V19 specifies normal, critical, and strongest/special damage identities. | Implement category mapping, readable typography, timing, and layering. | △ |
| V20-CB-03 | Camera feedback | V19 specifies restrained camera response. | Implement impact feedback with intensity limits; test readability and comfort. **Cross-ref (28 Nov addendum):** smooth follow V20-CAM-01, post-movement update phase V20-CAM-02, occlusion fade V20-CAM-03; enemy-Pressure vibration is V20-CB-06. | △ |
| V20-CB-04 | Mob red hit area with wave timer (owner 27/11 12:59) | **27 Nov (evening).** Every monster telegraphs its next blow: a red zone on the ground (under the sprites) with a dashed rim and a wave that fills the zone from the middle to the rim as the timer runs; the blow only hurts if the player is still inside when the wave reaches the rim, otherwise "Dodged". Shape variants by species rig kind (`telegraph.js`): slime = circle around itself, critter = small circle in front, beast = ~110° fan toward the player, spirit = slam circle where the player stood, golem = large circle; sub boss ×1.15 and boss ×1.35 bigger and slower; wind-up 0.75 / 0.95 / 1.15 s and the swing timer is shortened by the same amount (DPS unchanged); a wind-up already under way still resolves if the player steps out of reach. Zones are never smaller than reach + 16 px so a player standing still is hit. **Tests PASS (headless):** geometry table 5 kinds × 3 tiers; standing still → hit (HP lost); moving away → "Dodged", HP unchanged; wind-up visible in screenshot (circle, fan, front circle seen). **NOT TESTED / open:** slam and big shapes in a screenshot, balance / feel, real device; the body hit area `hitR` used by Dash is still the future hook (not set); the variant-per-kind mapping and the three wind-up times are my defaults — owner to confirm. | Owner confirms variants and timings; per-species overrides when art/design is supplied; device check. | ● |
| V20-CAM-01 | Smooth follow camera (SmoothDamp-style) — owner addendum 28/11 12:32 | **Spec only, no implementation of this requirement.** Today `Engine.update()` follows the player with an exponential ease (`cam += (target − cam) × min(1, dt × 7)`, target = player x, y − 40, clamped to the world); there is no velocity state and no configurable smooth time. **Requirement (kept in full):** Unity-like SmoothDamp behaviour. The camera smoothly follows the player's target position, gradually accelerating toward it and naturally decelerating as it approaches. When the player stops moving, the camera smoothly brakes and settles into its final position. No snapping, abrupt stops, or unwanted overshooting. Use velocity tracking and a configurable smooth time. Movement must be frame-rate independent. Acceleration, deceleration, sudden direction changes and idle states must all be handled smoothly. **Engine note:** the engine is a custom Canvas 2D / JavaScript engine, not Unity; SmoothDamp is the algorithm (critically damped smoothing with a velocity state), implemented in JS. | Add per-axis camera velocity and one tunable `smoothTime` (single place, documented default per owner D-096); keep the world clamp without leaving wound-up velocity at the edges; keep the instant placement on area change (`_applyWorld`) and the render-time shake offset (`kick`) working unchanged. **Acceptance:** no snap, abrupt stop or overshoot when the hero stops; sudden reversals and idle are smooth; the same feel at the 30 and 60 fps limits and after a long frame (dt spike); a headless camera-path trace plus a device feel check. | △ |
| V20-CAM-02 | Camera update timing and jitter prevention (post-movement phase) — owner addendum 28/11 12:32 | **Spec only.** There is no `LateUpdate()` in this engine. Reading `Engine.update(dt)`: combat/Dash (`grind.update`) runs first, then the player's path movement, then the camera follow, then `_draw` (the shake offset is applied only around `_draw`), so the camera already follows after the player moved in the same frame, but this order is implicit and not guarded. **Requirement (kept in full):** camera positioning MUST happen in `LateUpdate()` if the engine supports it; the camera must read the player's final position after character movement has been processed for the current frame; avoid outdated position reads, execution-order issues and camera jitter; do not use an earlier update phase when a suitable post-movement phase is available; if the project uses another framework, implement the equivalent post-character-update camera lifecycle. | Make the equivalent explicit: one `lateUpdate(dt)` step called after every system that writes the hero's position (path walk, Dash tween, knockback, any scripted move) and before `_draw`; camera follow (V20-CAM-01), occlusion pass (V20-CAM-03) and minimap reveal (V20-MAP-01) read the position there. **Acceptance:** a frame trace proves the camera target equals the hero's final position of the same frame (no one-frame lag during walking, Dash or area entry); no jitter when walking diagonally or stopping. | △ |
| V20-CAM-03 | Camera occlusion fade — owner addendum 28/11 12:32 | **Spec only; nothing exists.** The world is an oblique Canvas 2D view: props, buildings and NPCs are drawn in one y-sorted list (`Engine._draw`) and there is no ray or depth axis between a camera and the hero. The 2D equivalent of an object between the camera and the player is a prop drawn after the hero whose sprite overlaps the hero's sprite rectangle. **Requirement (kept in full):** automatic environmental obstruction detection. Detect objects between the camera and the player character. Only fade objects that actually obstruct the player's visibility. Gradually reduce their opacity instead of making them disappear instantly. Restore their original opacity smoothly when they no longer obstruct the player. Preserve original materials, textures and visual appearance as much as possible. Handle multiple overlapping obstructions without flickering. Avoid permanently overwriting original material properties. | Define the 2D occluder test (drawn after the hero, overlaps the hero's sprite rectangle, near the hero only); keep a per-prop fade value that eases toward a target (tunable fade time and minimum opacity, with a short hold so overlapping props do not flicker); draw with `globalAlpha` on the cached prop sprite so shared sprites and textures are never rewritten; leave depleted/hidden prop logic (`isHidden`) and collision untouched. **Acceptance:** only obstructing props fade; fade-out and fade-in are gradual; several overlapping props do not flicker; original look returns fully; no per-frame allocation; mobile frame time checked (V20-PERF-01/02). | △ |
| V20-MAP-01 | Minimap Fog of War / exploration reveal (non-safe areas only) — owner addendum 28/11 12:32 | **Spec only.** Today `hud.js minimap(e)` draws a 21 × 21-tile window from a per-world cached tile-colour canvas (`mmBase`); every tile is visible and no exploration data is stored. Areas are `home`, `village`, `palace` plus the hunting `ZONES` (`data/areas.js`). **Requirement (kept in full) — Initial state:** unexplored areas initially appear dark or obscured on the minimap; the player gradually reveals the surrounding map while exploring; the revealed area expands dynamically with the player's exploration position; smooth opacity transitions when revealing previously unexplored areas. **Exploration persistence:** previously explored areas stay revealed after the player moves away; unexplored areas stay obscured until discovered; the minimap accurately represents exploration progress. **Area restrictions:** the feature MUST ONLY apply to non-safe exploration environments — forests, dungeons, deserts (sand, snow and other variations), wilderness and other non-safe exploration areas. **Safe area exclusions:** cities, villages and other designated safe areas display their minimap normally, without Fog of War or exploration restrictions. | Add a per-area `safe` designation (the decision of which areas count as safe is recorded in section 8) and a per-area explored mask at tile resolution, stored in the character save (versioned, so old saves load fully unexplored) and cached per world; reveal a disc around the hero (tunable radius) with a per-tile fade-in, drawn as a dark overlay on the minimap canvas only (dirty-flag redraw, not a full rebuild every frame); safe areas skip the overlay completely. Keep exit markers, the player dot and the HUD layer order of V20-UI-02 unchanged. **Acceptance:** a fresh zone starts dark; walking reveals smoothly; leaving and returning (and save/load) keeps the revealed tiles; home, village and palace show the full minimap; no fog on any safe area. | △ |
| V20-UI-09 | UI design consistency and component reuse (standing rule for every new panel) — owner addendum 28/11 12:32 | **Standing rule; applies to all new or modified panels.** Today the reusable internal-panel components are in `menu.css`: header `.gp-head` with the diamond close `.gp-x`, pill tabs `.gp-tabs .gm-chip`, section divider `.gs-sec`, cream washi cards, the scrolling body `.gp-body` (gold thin scrollbar, smooth scroll), buttons `.gm-btn`, open animation; Class Change adds `.cl-*`. No footer or sidebar component is defined in `menu.css`. **Requirement (kept in full):** inspect all existing internal UI panels provided as design references before creating or modifying UI panels; use them as the primary design standard and make new panels follow their visual language and structural conventions. *Elements to inspect:* header (layout, title position, decorative elements, spacing); footer / sidebar (structure, side navigation, scrolling controls, other bottom or side elements where applicable); dividers (placement, thickness, styling, spacing); scroll system (scrollbar appearance, indicators, navigation behaviour, overflow handling); panel structure (padding, margins, section hierarchy, alignment, organisation); visual identity (typography, colours, borders, backgrounds, opacity, decorative details); interactive elements (button styles, hover and selection states, feedback). *Guidelines:* inspect the actual reference files and implementations, not only screenshots or assumptions; identify reusable components, layouts, styling rules and interaction patterns; reuse existing components and conventions wherever possible; apply the same design language while letting layouts adapt to the panel's function; do not blindly copy every element into every panel (headers, footers, sidebars and scrolling systems apply according to each panel's purpose); avoid inconsistent styles, unnecessary new UI patterns or duplicate components; preserve existing UI functionality and established design decisions. *Goal:* new panels feel like native extensions of Merzkava's interface. Guiding principle: consistency, not duplication. | For every new panel (PJ Market, NPC Broker and Analysis, Bank, Auction House, Build and any later menu) write in its task row which components were reused and why any header, footer, sidebar or scroll element was left out or adapted; decide from the owner's reference panels (not from memory) whether a footer or sidebar is needed. Fold this into the running menu audit (V20-UI-04, UI-03). **Acceptance:** each new panel names its reused components; no new visual pattern without a recorded reason; side-by-side screenshots against the reference panels; existing behaviour unchanged. | △ |
| V20-UI-10 | Meridian Web visual layout — wider node spacing, colour coding from the V19 composition, lotus-petal silhouette (owner 28/11 18:00) | **Spec only; nothing changed yet.** Today the web is generated in `data/progression.js` (`build()`): six fan-shaped wedges, 60° apart, of 133 nodes each around the Origin; spacing constants `S = 46`, ring step `DR = 40`, first ring `R0 = 84`; connectors are straight lines to the neighbours in the same row and the row below, so the silhouette reads as a dense hexagonal rosette. In `skillui.js` every inactive node is the same dark purple disc, so the six paths and the four tiers cannot be told apart until nodes are activated (only an active or adjacent node takes its path colour; Seal keystones are octagons). V19 (sections 5 and 6) states that the Meridian Web is one overall six-petal flower composition, each Path forming one petal with its own internal network, that its diagrams are rough references only, and that Core, Support, Low and Weak nodes are distributed through every path (3 Core, 5 Support, 5 Low and 4 Weak stats per path); V19 defines no colour values. **Requirement (owner 28/11 18:00, kept as stated):** (a) more distance between the nodes, with the connectors between nodes also longer and more spaced; (b) the nodes are differentiated by colour according to the composition already set in V19; (c) the web as a whole is shaped like the petals of a lotus flower. | Re-author the layout generator only (positions and spacing); the node count, numbering, per-path stat assignments, tier counts, effects and links stay exactly as in V19. Wider spacing constants; a petal-shaped outline for each of the six paths around the Origin (the exact petal geometry, and whether there is an inner and outer layer, is a design step to confirm); check that connectors do not cross between petals except through the V19 transition nodes; colour coding as decided in Q-23 (needs the owner to confirm what the "composition" colours encode); keep Origin, active / adjacent / can-activate states, selection, zoom and drag readable; check frame time with 798 nodes on a phone and that one node can be tapped with a finger. **Acceptance:** the silhouette reads as a lotus at first view; the six paths and the node tiers are distinguishable before any node is activated; spacing leaves room to tap a single node; no V19 node or connector is added or removed; headless screenshots at three widths and a device check. | △ |
| V20-CB-05 | Overhead circular casting indicator — owner addendum 28/11 12:32 | **Spec only; no cast ring exists yet.** Casting exists in `combat.js`: `Grinder.chant = { id, t, dur }`, `dur = skill.chant × (1 − chantRed / 100)`, instant when under 0.15 s; it is cleared on completion and on fainting; a small ground ring VFX is pushed when a cast starts and the HUD slot shows the chanting skill. The engine already draws a thin gold progress ring above the hero's head for gather actions (`player.action`, `Engine._draw`). **Requirement (kept in full) — Visual design:** a small, minimalist circular progress ring directly above the character's head; it progressively fills according to the skill's casting duration; subtle and unobtrusive; prefer a thin ring over a solid or oversized circle; clear without distracting from the character or gameplay. **Behaviour:** only shown when a skill with casting time is used; follows the head position dynamically, including while moving; updates smoothly and accurately with casting progress; disappears when casting completes; disappears when casting is cancelled or interrupted; not shown for instant-cast skills or skills without casting time. **Technical:** inspect the existing skill execution, casting, animation and character positioning systems first; integrate with the existing skill lifecycle (no disconnected cast system); keep it correctly above the head; avoid UI overhead and performance issues; follow the Merzkava UI visual language. It is a compact gameplay feedback element, not a large screen-space cast bar. | Draw the ring from `grind.chant` (progress = `t / dur`), reusing the existing action-ring pattern and palette (thin stroke, anchored to the hero's head every frame); no ring when there is no chant or the cast is instant. Audit every path that should cancel a chant — today only completion and fainting clear it, and `chant.t` advances only inside the target branch of `Grinder.update`, so losing the target, switching AUTO off or an area change mid-cast must be checked and cleared so the ring cannot stay stuck. **Acceptance:** ring fills in step with the cast, follows a moving hero, vanishes on completion and on every cancel, never shows for instant skills; no per-frame allocation; screenshot at game scale. | △ |
| V20-CB-06 | Enemy / mob Pressure on the player — intensity scaling of the existing screen effect and camera vibration — owner addendum 28/11 12:32 | **Spec only for the new behaviour; builds on the existing Pressure (V20-CB-01).** Scope: Enemy / Mob → Player Pressure only. Today (`pressure.js`, `combat.js`): the screen pass draws a multiply tone, a closing vignette and 26 fixed thin sinking streaks (the existing screen lines, `STREAKS`); a foe-emitted Pressure already carries a strength `k` from `foeStrength` (level gap, 0.35 to 1) that scales the effect's alpha, but the streak count is fixed. The camera gets one brief jolt at the start (`engine.kick(2 + 2k)`, capped at 7 px, decays in roughly a tenth of a second), not a vibration over the effect's duration. On 28/11 07:34 the owner moved the round pulse rings from the screen to the ground (D-107), so this requirement is read as: the existing streak lines, tone and vignette stay as they are. **Requirement (kept in full) — A. screen effect intensity scaling:** preserve the existing visual implementation (appearance, colours, line characteristics, visual identity); do not redesign or replace it; adjust only the intensity of the existing screen-line effect; as incoming enemy Pressure increases, increase the density or quantity of the existing lines; scale visibility and density proportionally to the incoming intensity; stronger Pressure gives a denser, more pronounced version of the same effect; lower Pressure gives a less intense version. **B. camera shaking / vibration:** trigger it when enemy Pressure successfully affects the player; scale it with the incoming strength (subtle when low, more pronounced when strong); keep it controlled and temporary; the camera smoothly returns to normal after the effect ends; no abrupt, excessive or uncontrolled movement. **C. integration and restrictions:** inspect the existing Pressure implementation and combat feedback specifications first; reuse the existing intensity calculations; integrate vibration with the existing camera controller (no separate, conflicting camera system); it must not interfere with smooth follow, camera positioning or other camera functions; preserve all established Pressure mechanics and feedback outside this scope; no additional screen effects; do not redesign or modify the established effect beyond the requested intensity scaling; do not alter unrelated Pressure interactions or feedback. | (A) Make the number of visible streaks a function of the existing `k` (same streak style, colour, width and speed), using one shared strength value rather than a second formula. (B) Extend the existing shake path in `Engine` so a foe Pressure holds a low, `k`-scaled vibration for its duration and eases to zero at the end (use the Pressure envelope `prsEnv`); it stays a render-time offset, respects `shakeOff` and reduced motion, and is capped. (C) Leave player-emitted Pressure, the ground rings, the HUD dimming and the Defense debuff untouched. **Acceptance:** at low, medium and high `k` the streak density and vibration visibly step up while the look stays the same; the camera returns to rest after the effect; smooth follow (V20-CAM-01) and shake settings are unaffected; headless screenshots at three strengths and a device feel check. | △ |
| V20-PERF-01 | Lightweight asset/effect reuse | V19 prioritizes sprite/texture/particle reuse and avoiding repeated creation/destruction. | Implement pooling/reuse and verify no unnecessary per-effect allocations. | △ |
| V20-PERF-02 | Off-screen culling and update control | V19 specifies avoiding updates for irrelevant off-screen effects. | Implement visibility-aware updates and test transitions at screen edges. | △ |
| V20-PERF-03 | Quality scalability | V19 defines quality/scalability principles. | Implement supported quality levels and validate visual/performance trade-offs. | △ |

### 6.5 Equipment and Level 80+ PvE

| Task ID | Feature / function | Current context and latest condition | Remaining work / acceptance focus | Status |
|---|---|---|---|---|
| V20-EQP-01 | Seven equipment slots | V19 defines Weap, Top, Bottom, Headgear, Earrings, Accessories, Shoes. | Implement slots, equip/unequip state, and validation. | △ |
| V20-EQP-02 | Equipment menu vs Skin System separation | V19 and prior owner decisions separate equipment data from in-world appearance. | Ensure equipment visuals do not silently replace Skin System appearance; test both systems independently. | △ |
| V20-EQP-03 | Equipment acquisition and regular sets below Lv.80 | V19 defines progression introduction and specialized Regular EQP Sets. | Implement drops/rewards and set behavior; verify mixed-build viability. | △ |
| V20-EQP-04 | Specialist EQP set with matching weapon | V19 defines seven matching pieces, Level 80+, and two acquisition routes. | Implement set validation, drop/crafting routes, and level gate. | △ |
| V20-EQP-05 | Conditional 216 SP and set passives | V19 defines 216 SP (36 nodes) only while all seven matching pieces including the weapon are equipped. | Implement activation/deactivation and dependent Meridian Web node handling; test removing/restoring each piece. | △ |
| V20-EQP-06 | Equipment Potential and Extra Stats | V19 defines Potential 0–100% and modifier families; numerical formulas remain delegated/TBD. | Implement only after exact approved formulas and data rules are supplied; do not invent balance values. | △ |
| V20-PVE-01 | Level 80+ ecosystem transition | V19 defines a qualitative threat/ecology shift rather than simple HP/damage inflation. | Implement region/monster progression and validate encounter identity. | △ |
| V20-PVE-02 | Monster hierarchy and Territorial Leaders | V19 defines optional territorial leaders and ecosystem relationships. | Implement roles, territories, subordinate/competing populations, and lore-grounded behavior. | △ |
| V20-PVE-03 | Encounter difficulty and player expertise | V19 emphasizes combat patterns, abilities, defenses, and tactical context. | Implement differentiated encounters; test against multiple builds and party states. | △ |
| V20-PVE-04 | Party formation and recruitable NPCs | V19 supports party play and NPC recruitment without trivializing encounters. | Implement recruitment, party composition, role behavior, and encounter scaling. | △ |
| V20-PVE-05 | High-value loot and difficult grinding | V19 defines valuable drops and sustained risk/reward loops. | Implement loot tables and validate rarity/farming efficiency only after formulas are approved. | △ |
| V20-PVE-06 | Specialist set relationship to PvE | V19 aligns Specialist equipment with Level 80+ without making it a universal hard gate. | Test progression routes before and during set completion; avoid circular acquisition requirements. | △ |

## 7. Cross-system integration tasks

| Task ID | Integration | Current context and latest condition | Acceptance focus | Status |
|---|---|---|---|---|
| V20-INT-01 | Character stats ↔ combat and skills | V19 establishes stat influence across combat and skills; runtime integration not confirmed. | Changes to stats produce correct downstream effects without duplicate application. | △ |
| V20-INT-02 | Class ↔ dedicated weapon ↔ skill tree | V19 defines class-specific weapon and skill identity. | Active class, weapon eligibility, skill tree, and class progress remain synchronized. | △ |
| V20-INT-03 | Origin ↔ Guanghuan ↔ realm progression | V19 defines sequential dependencies. | Awakening, Origin Heart absorption, slot state, and realm gates transition in the correct order. | △ |
| V20-INT-04 | Equipment ↔ Stat Points ↔ Meridian Web | V19 defines conditional Specialist SP. | Equip changes correctly enable/disable conditional points and affected nodes. | △ |
| V20-INT-05 | NPC services ↔ quests ↔ inventory rewards | V19 defines distinct services and Skill Book acquisition. | Quest/service rewards update inventory and unlocks exactly once as intended. | △ |
| V20-INT-06 | Party composition ↔ PvE encounter behavior | V19 defines recruitable NPC support. | Party roles affect encounters meaningfully without guaranteeing victory. | △ |
| V20-INT-07 | UI ↔ underlying live game state | V19 specifies multiple player-facing panels and service destinations. | UI values always reflect the authoritative runtime state and handle empty/loading/error states. | △ |
| V20-INT-08 | Engine and architecture compatibility gate for the camera, minimap, UI, casting and Pressure feedback tasks — owner addendum 28/11 12:32 | The project's real technology: a custom Canvas 2D engine in plain JavaScript (ES modules) running in a WebView of the Android app (`review-apk/web/src/game/`), DOM HUD layers over the world canvas, loop timing from `performance.now` with a 30/60 fps limit. There is no Unity, no `LateUpdate`, no ray casting, no materials or shaders; the equivalents are the post-movement step in `Engine.update`, 2D rectangle tests, `globalAlpha` on cached sprites and DOM/CSS for the HUD. | Before implementing V20-CAM-01..03, V20-MAP-01, V20-UI-09, V20-CB-05 or V20-CB-06 the implementer inspects the actual engine, language, rendering pipeline and existing systems and writes down which existing system is reused and which equivalent replaces each Unity-style concept; no Unity-specific API is assumed; no new dependency and no unrelated file change. | △ |

## 8. Open design decisions and TBD register

These are not implementation tasks to guess through. Resolve the source-level TBDs before coding the affected behavior:

- Exact node titles/magnitudes and any remaining incomplete values in the six Cultivation Path registers.
- Advanced Class unlock conditions, full class skill trees, and detailed mechanics for Heavenly Demon and Heavenly Sovereign.
- Origin Persona catalogue completeness and any unresolved schema/validation rules.
- Numerical formulas delegated to Claude in V19: equipment Potential/modifier distributions, monster scaling, drop rates, party scaling, NPC contribution, and related balance values.
- Any V19 item explicitly marked TBD or described as a working target rather than an approved final value.
- Broker/Analysis (28.2-I, MKT-17/18): the final XC rental fee (single configurable balancing value, not hard-coded); Broker location (Bank vs a dedicated counter/office in the Imperial City); the lookback windows for High/Low, Average and Percentile; the Low/Moderate/High volatility thresholds; the Rising/Falling/Relatively Stable threshold; the similarity method and minimum history for Historical Pattern Comparison. Propose conservative defaults for approval; do not invent final numbers.
- Camera, minimap and feedback addendum (28 Nov, V20-CAM-01..03, V20-MAP-01, V20-CB-05, V20-CB-06): documented tunable defaults still to be chosen at implementation time (owner D-096) — the SmoothDamp smooth time; the occlusion fade time, minimum opacity and flicker hold; the fog reveal radius, fade-in time and explored-mask storage in the save; the cast ring size and thickness; the mapping from incoming Pressure strength to streak count and to vibration amplitude. Owner decisions: (1) safe areas — home, village and palace are safe, every hunting zone is non-safe, any future city, dungeon, desert or wilderness map must be labelled — CONFIRMED by the owner 28/11 12:42 (Q-22); (2) "existing screen-line effect" = the sinking streaks plus tone and vignette — CONFIRMED 28/11 12:42 (Q-21).
- Meridian Web colour coding (28 Nov, V20-UI-10): V19 fixes the tier composition (Core / Support / Low / Weak counts and stat assignments per path) and the six-petal flower idea but gives no colour values, so what the colours encode and the palette need the owner's confirmation (Q-23). Working proposal for approval, not a decision: petal hue = the path's identity colour (six hues), ring or brightness = tier, small mark = stat family, and inactive nodes keep a dimmed version of their colour instead of the uniform dark purple.

For each decision, record: question, competing options, affected sections, gameplay impact, owner decision, and date/version.

## 9. Session update protocol

At the start of each development session:
1. Read V19 and this V20 tracker.
2. Inspect the latest project build/source before changing a status.
3. Continue from the exact next action recorded in the active task.
4. Do not reopen verified work without a reason; if a regression appears, record a new task or reopen the affected item with evidence.

At the end of each session, update every touched row:
- **What changed:** exact feature/function and files/build affected.
- **What is now present:** current behavior, not intention.
- **What remains:** unfinished requirements and known defects.
- **Tests:** PASS / FAIL / NOT TESTED / BLOCKED, with test scope.
- **Evidence:** file/build/version and session/date.
- **Next action:** one concrete continuation step.
- **Status symbol:** update to the newest truthful condition.

Never leave an IN PROGRESS row with an empty context. Never mark a parent task complete while child tasks remain unfinished.

## 10. References and method

- Primary feature baseline: `V19_Merzkava_Origin_Guanghuan.html` (27 numbered sections plus historical change logs).
- Process rules: `Merzkava_Project_Development_Framework.md` — phased workflow, test/verification gates, owner acceptance, and session handoff.
- Reconstruction rules: `Merzkava_Master_Documentation_Reconstruction_Brief.md` — source authority, evidence labels, and strict separation of design from implementation.
- Task tracking practice reviewed: use concise task units, current execution state, explicit context, and testable acceptance criteria. A feature is not Done merely because its implementation appears complete.

### External practice references

- Atlassian Community — [Acceptance criteria in Jira: how to write, store, and validate them](https://community.atlassian.com/forums/discussion/3165137/acceptance-criteria-in-jira-how-to-write-store-and-validate-them): checklist/Given-When-Then acceptance criteria and Definition of Done.
- Modern Analyst — [Tracking Project Status with Requirements](https://www.modernanalyst.com/Resources/Articles/tabid/115/ID/2933/categoryId/66/Tracking-Project-Status-with-Requirements.aspx): track individual requirements and distinguish implemented from verified.
- DHIS2 Developer Portal — [JIRA Workflow](https://developers.dhis2.org/docs/conceptual/jira-workflow/): separates To Do, In Progress, In Review, Testing, and Done.

### V20 initial audit note

This tracker is a first-pass inventory based on the complete V19 section structure and the project process documents available in this session. The reported HUD/control work is carried forward as ● with explicit caveats. The current game source/build still needs a direct audit before any item can be upgraded to ✓ or before unrecorded work can be promoted to ●.

---

# 28. Additional Progress Checklist — Inventory, Game Systems, World & App Integration

**Status rule:** Every item below must retain its own status. The initial status is △ unless the current project files or a verified implementation session provide evidence to change it. A pasted reference, design description, or asset list alone is not proof of implementation. When work begins, change the item to ● and write the exact current work context. Change it to ✓ only after the acceptance criteria are checked.

| ID | Feature / required progress | Status | Current context / acceptance notes |
|---|---|:---:|---|
| INV-01 | Inventory tracker and inventory-related progress coverage | △ | Track inventory features and their implementation state individually; reconcile with the existing Inventory UI and item systems. |
| COM-01 | Three Dash inputs and Pressure input | ● | Dash x3 + ATK tested headless (V20-CB-01); Pressure reworked and tested headless (screen effect, UI layering by emitter, field vs one-target town, Defense debuff, foe → player). Still ● until a real-device check and the open items in V20-CB-01 (NPC ratings, audio files, quest hooks). **Cross-ref (28 Nov addendum):** enemy Pressure scaling and vibration → V20-CB-06; overhead cast ring → V20-CB-05. |
| COM-02 | Mob red hit area and wave timer | ● | New owner requirement 27/11 12:59. Implemented and tested headless (see V20-CB-04); ● until the owner confirms variants/timings and a device check. |
| UI-01 | New UI implementation | ● | HUD (V20-UI-01..03) installed and checked headless at 390×844, 360×640, 412×915; Class Change rebuilt in the new style; inner-menu skin verified on that screen only. Open: quest title policy, AWAKEN tag at 360 px, other menus, device. **Cross-ref (28 Nov addendum):** component reuse for new panels → V20-UI-09; minimap Fog of War → V20-MAP-01. |
| UI-02 | UI priority-layer arrangement | ● | Owner priority applied to HUD hero / minimap / consumption (later sibling = higher) and verified by screenshots; Pressure layering by emitter verified (computed styles on plate, cluster, quest, minimap, dock, AUTO, consumption, Dash). Not yet audited for popups and menu layers. |
| UI-03 | New internal UI interactions | ● | Class Change: scroll, two-touch pointer, confirm and gating verified headless. `menu.css` adds smooth scroll and open/close animation (visual). The shared two-tap pointer for the other menus is NOT started; click/scroll/gesture on the other screens NOT TESTED. |
| CON-01 | Auto-consumption function | ● | Tested headless (see V20-UI-03): manual use, hold-to-open, master OFF / ON while hunting, dim/glow. Open: Qi and Meal kinds end to end, owner confirmation that automatic use runs only while AUTO hunts, device check. |
| ENV-01 | Replace home/base environment assets | △ | Use the home/base assets previously supplied by the user. Check placement, fit, and consistency in the scene. |
| ANIM-01 | Walking animation based on each character's own base | △ | Create walking animation from each respective base character, preserving that base's design and proportions. |
| ANIM-02 | Eight-perspective mirrored walking-step coverage | △ | Provide mirrored step coverage across the eight perspectives. Check directional consistency and transitions. |
| ANIM-03 | Alternative gating for walking animation | △ | Determine and implement a suitable alternative-gating approach for animation selection/transitions; Claude should refine the technical method. |
| CHAR-01 | Fix remaining base-character cutout/fragments | △ | Inspect remaining detached or incorrectly oriented pieces, including hair and any other body parts. |
| CHAR-02 | Fix reversed character-part orientation | △ | Correct any parts facing the wrong direction, including feet pointing opposite to the body's direction. |
| CHAR-03 | Alternative gating for character-part orientation | △ | Add a suitable alternative-gating solution for directional/orientation cases; refine implementation details during development. |
| AUD-01 | Terrain/context-sensitive sound effects | △ | Install and verify SFX appropriate to the terrain or environment being traversed. |
| AUD-02 | Context/use-sensitive background music | △ | Assign and verify BGM according to the relevant activity, area, or use context. |
| RHY-01 | Rhythm minigame beatmap system | △ | Build the minigame around authored/music-derived rhythm patterns, taking inspiration from rhythm-game systems such as osu! and Guitar Hero. |
| RHY-02 | Music-driven input timing and beatmap authoring | △ | Notes/buttons must follow the audible structure and timing of the music, not appear as random circles. Verify synchronization between the music and required inputs. |
| SKL-01 | Class-specific Skill Books | △ | Each class must have its own appropriate Skill Book; do not distribute arbitrary or unrelated skills across classes. **27 Nov note:** existing books are placeholders (3 tiered skills at Lv 9/20/60 + 4 ultimates per class); Saviour Scriptor has none. Owner-approved skill lists still needed. |
| SKL-02 | Minimum skill-tree content per class | △ | Each class must have at least 44 skills in its own Skill Book/tree. Track the count and class assignment individually. **27 Nov count:** 7 per class (placeholders) for eight classes, 0 for Saviour Scriptor; required ≥ 44 each. |
| SKL-03 | Class Ultimate count and placement | △ | Ultimate skills must follow the previously determined counts. Cross-check each class against the established design before marking complete. |
| MOB-01 | Zone mob-area category variation | △ | Each mob-area category must have at least two distinct locations/areas to provide variation. |
| MOB-02 | Mob respawn timing | △ | Define and implement spawn timing after a mob's death for each relevant area. |
| MOB-03 | Maximum mob population per area | △ | Define and implement the maximum simultaneous spawn count per area. Verify that respawn timing and population caps work together. |
| PVE-01 | Increase difficulty requirements above Lv.80 | △ | Apply the previously discussed higher-difficulty requirements for content above Lv.80. Reconcile with the established Lv.80+ PvE direction; do not invent replacement rules. |
| CITY-01 | Large Imperial City region | △ | Build a sufficiently expansive Imperial City region. |
| CITY-02 | Imperial City landmark/building coverage | △ | Include Imperial buildings, pavilions, garden areas, markets, and other appropriate city spaces. |
| CITY-03 | Missing Imperial City asset request list | △ | If suitable assets are unavailable or cannot be found, prepare a clear list of required buildings/assets for the user to create and supply. |
| NPC-01 | Install supplied NPC variations by role | △ | Place the NPC variations previously supplied by the user and assign them according to their intended roles. |
| NPC-02 | Missing NPC-role building/structure request list | △ | Where an NPC role lacks a suitable building asset, list the specific required structures for the user to create and provide. |
| QST-01 | NPC interaction system | △ | Implement the required NPC interaction flow and verify the relevant interaction conditions. |
| QST-02 | Main Quest interaction and progression | △ | Main Quest progression must use the relevant NPC interactions and required quest conditions. |
| QST-03 | Side Quest interaction and progression | △ | Side Quest progression must use the relevant NPC interactions and required quest conditions. |
| QST-04 | Quest completion validation | △ | Quest completion must require meeting/interacting with the relevant NPC or satisfying the appropriate completion mechanism, regardless of quest type. Track the applicable completion condition per quest. |
| BLD-01 | Cultivation Academy area | △ | Build and integrate the Cultivation Academy area. |
| BLD-02 | Dojo area | △ | Build and integrate the Dojo area. |
| BLD-03 | Bank area | △ | Build and integrate the Bank area. Cross-link: MKT-17 (NPC Broker) is preferably located at the Bank. |
| BLD-04 | Auction house area | △ | Build and integrate the Auction House area. |
| FIN-01 | Loan system | △ | Implement a money-lending/loan function and track its full transaction flow. |
| FIN-02 | Loan interest and tax variants | △ | Interest and tax must vary depending on the lending party/source, or on the source selected through the intended random-selection mechanism. Record the rules and verify the resulting calculations. |
| MKT-01 | Second-currency market: Platinum Jade (PJ) | △ | Create an offline in-game market whose only traded commodity is Platinum Jade (PJ). The player can buy and sell PJ using XC. PJ is the market asset/commodity; XC is the transaction currency. |
| MKT-02 | PJ simulated market valuation | △ | PJ has a simulated market price that behaves like a stock-market quote. This is a fictional offline simulation, not a connection to real exchanges, live financial feeds, or actual-world market data. |
| MKT-03 | 1,000-year pre-generated market history | △ | Prepare a natural-looking 1,000-year in-game price history in advance. Use a coherent pre-generated sequence rather than rerolling random prices whenever the market is opened. The history should contain varied rises, falls, volatility, calmer periods, and longer trends—not a simple repeating wave. |
| MKT-04 | Market chart data and visualization | △ | Store and display the prepared price history as a readable financial-style chart. Its timeline and current quote must follow the game's own Day/time progression, not real-world time. |
| MKT-05 | Market loop after the final simulated year | △ | After the 1,000-year sequence ends, loop into the next cycle without an obvious price jump or a visibly identical short pattern. Preserve continuity at the cycle boundary and keep the progression deterministic. |
| MKT-06 | PJ specialist-material economy | △ | PJ may be used in the material economy for exceptionally difficult-to-obtain materials, including Specialist EQP materials. Keep this material exchange/economy function distinct from the PJ-versus-XC market trading screen. |
| MKT-07 | PJ resale through the market | △ | Preserve the intended ability to resell eligible materials through their appropriate trading/economy mechanism. Do not interpret this as adding other traded commodities to the PJ market: the market chart described here trades PJ only, against XC. |
| APP-01 | Main-menu developer/tester session labels | △ | Replace static labels with values derived from the actual app login/session method. |
| APP-02 | Developer login identification | △ | When the app session uses Developer login, the Developer area/label on the game main menu must reflect that session. |
| APP-03 | Player/testee name identification | △ | The Testee/player-name area must display the name of the player associated with the active session. |
| APP-04 | Game main-menu placement inside the app | △ | The game main menu currently being developed must be placed inside the app section/menu named **Game**. Preserve and use the existing placeholder there as the placement marker so it is not installed in the wrong location. |
| APP-05 | Normal app launch compatibility | △ | Verify that the game can be used through the app's normal opening mode. |
| APP-06 | Mini-window compatibility | △ | Verify that the game remains functional in mini-window mode. |
| APP-07 | Resizable mini-window support | △ | Verify that the mini-window can be resized and that the game UI/layout remains usable as its dimensions change. |
| APP-08 | Floating-bubble mode compatibility | △ | Verify that the game remains functional in bubble/floating mode. |
| APP-09 | Floating-menu behavior audit | △ | Inspect the app's existing Floating Menu behavior to understand the intended floating-mode interaction model, then align the game integration with it. |
| APP-10 | Adaptive game functionality across app modes | △ | Ensure core game functionality remains usable across normal, mini-window, and floating-bubble modes, within the app's actual capabilities and constraints. |

## 28.1 Required status maintenance for this checklist

- Do not leave a task as △ once active implementation has genuinely begun; change it to ● and record the exact file/system/scene/component currently being worked on.
- Do not change ● to ✓ merely because an asset was supplied, code was drafted, or a visual mock-up exists. Verify the relevant in-app behavior and acceptance criteria first.
- If a task is blocked by missing assets, record the exact missing asset(s), the intended role/location, and the request needed from the user. Keep the task ● only if active work is continuing around that blocker; otherwise use △ and state the dependency.
- Related tasks remain separate. For example, rhythm-game beatmap creation is not complete merely because the audio plays; NPC placement is not complete merely because NPC assets exist; and UI visuals are not complete until their required gestures work.
- When a task is completed, update its row with the verified result and evidence/context. When later changes invalidate the result, reopen the task and change its status accordingly.


### 28.2 Platinum Jade (PJ) Market — clarified feature specification

**Core intent:** This is an offline, self-running, stock-market-style interface for exactly one traded asset: **Platinum Jade (PJ)**. The player buys PJ with **XC** and sells PJ for **XC**. It is not a multi-commodity exchange, not a real-world stock market, and not a live online service.

#### A. Access point and UI placement
- Add a small, recognizable **Market chart shortcut/icon** to the in-game HUD.
- Its placement may be beside the minimap or another suitable HUD location. Claude should inspect the existing HUD composition and choose a location that does not obstruct navigation, combat feedback, or other essential UI. Do not force a fixed position if the current layout suggests a better one.
- Activating the shortcut opens the Market panel/window. The panel must also have a clear close/back interaction and work with the project's supported input and window modes.
- The Market panel should look like a compact financial market screen: clear hierarchy, restrained decoration, attractive chart colors, readable labels, and a simple information table. Match the established Merzkava UI visual language rather than introducing an unrelated design.

#### B. Market information table
Show a simple table or summary area for PJ, including the useful values supported by the implementation, such as:
- Asset/commodity name: Platinum Jade (PJ).
- Current PJ quote in XC (the amount of XC required to buy one PJ, or the clearly defined quote unit).
- Recent price change and percentage change for the selected comparison period.
- High, low, and opening/previous reference values for the selected period where available.
- Player's available XC and PJ balance.
- Buy and Sell actions, with transaction amount and resulting XC/PJ totals previewed before confirmation.

Keep the interface focused: PJ is the only market-listed asset. Do not add unrelated stocks, currencies, or commodities to this market screen.

#### C. Candlestick chart
- Use a proper **candlestick (OHLC) chart**, not merely a decorative up/down line. Each candle represents a time bucket and contains open, high, low, and close values.
- Use visually appealing, clearly distinguishable rising and falling candle colors, with readable wicks, gridlines, axes, and time labels. Choose colors that fit the game's UI palette and remain legible against the panel background.
- Add a simple volume-like display only if the offline simulation has a meaningful pre-generated quantity/market-activity value; do not fabricate player-driven volume.
- The chart must be based on the pre-generated PJ price sequence. Changing chart timeframe changes the aggregation/view of the same underlying history; it must not generate a new unrelated price history.

#### D. Chart timeframe controls
Provide selectable chart views for:
- **Hour**
- **Day**
- **Week**
- **Year**

These controls change the displayed time range and candle aggregation/resolution. They do not change the actual market price or advance game time by themselves. The chart should clearly indicate the currently selected timeframe and show appropriate date/time labels based on the in-game calendar.

#### E. Autonomous offline market behavior
- Generate or prepare the 1,000-year PJ market sequence independently of the player's quest progress, choices, trades, or actions.
- Market progression is driven by the in-game clock. When game time advances, the market advances according to the corresponding pre-generated timeline. Opening the Market panel is read-only and must not reroll, accelerate, pause, or otherwise manipulate the market.
- Buying or selling PJ changes only the player's PJ/XC balances and transaction history. **Player orders must not move the reference PJ market price**, alter the pre-generated sequence, or create supply/demand effects. This is a deliberate anti-manipulation rule for the offline game.
- The same game-time position must resolve to the same PJ quote after closing/reopening the panel and after saving/loading. Persist the market timeline position and player balances/transactions as required so the market cannot reset or reroll on reload.
- Do not tie market movements to unfinished Main Quest/Side Quest story events, NPC behavior, wars, faction situations, or player-triggered world events. The 1,000-year market is an autonomous background simulation and must remain coherent even before the Quest Tree and full storyline are finalized.
- The sequence should feel natural over long periods: varied volatility, gradual trends, quiet intervals, recoveries, and occasional pronounced movements. Avoid obvious repeating blocks, perfectly periodic oscillation, arbitrary per-open randomness, and exploitable deterministic short loops.
- The cycle after year 1,000 must continue smoothly. The loop should avoid a visible discontinuity at the boundary and avoid making the same short-term candle pattern trivially predictable every cycle. The implementation should preserve deterministic behavior for a given in-game timeline while designing the cycle transition carefully.

#### F. Buying and selling
- **Buy PJ:** player spends XC at the current displayed PJ quote and receives the corresponding PJ amount.
- **Sell PJ:** player spends PJ and receives XC at the current displayed PJ quote.
- Validate sufficient balances, accepted transaction amounts, rounding/precision, and transaction confirmation. Show the expected result before committing.
- The displayed reference quote is determined by the autonomous timeline, not by the player's order size or transaction frequency.
- Keep any optional transaction fee/tax separate from the reference PJ price and do not invent fee rules unless they are specified elsewhere in the project.
- Record a simple transaction history if supported by the inventory/economy architecture, including in-game date/time, buy/sell direction, amount, applied quote, and XC/PJ balance change.

#### G. Acceptance checks
Do not mark this feature complete until all applicable checks pass:
1. Market shortcut is visible in the intended HUD location and opens the panel.
2. Panel closes correctly and does not break the minimap or other HUD interactions.
3. Only PJ is listed as the market asset; XC is used to buy and sell it.
4. Candlesticks correctly represent the underlying OHLC data.
5. Hour, Day, Week, and Year controls show different aggregations of the same history.
6. Advancing in-game time moves the market to the corresponding pre-generated point.
7. Opening/closing the panel does not alter price or time.
8. Buying and selling update player balances correctly but do not alter the market quote/history.
9. Save/load preserves the same market position, quote, and player balances.
10. The 1,000-year cycle boundary does not produce an obvious price discontinuity or an easily exploitable short repeated pattern.
11. The panel remains usable in the app's supported normal, mini-window, and floating-bubble modes, within their actual layout constraints.

#### H. Separate task rows to track
| ID | Feature / required progress | Status | Current context / acceptance notes |
|---|---|:---:|---|
| MKT-08 | HUD Market shortcut | △ | Add an accessible chart/market shortcut, preferably near the minimap if the existing HUD layout allows it. |
| MKT-09 | Market panel and simple PJ table | △ | Open a compact market panel with PJ quote, change summary, player XC/PJ balances, and buy/sell controls. |
| MKT-10 | PJ candlestick chart | △ | Render OHLC candles with clear rising/falling colors, wicks, axes, and readable labels. |
| MKT-11 | Hour/Day/Week/Year chart filters | △ | Add all four timeframe controls; aggregate the same pre-generated history at each resolution. |
| MKT-12 | PJ buy transaction | △ | Buy PJ using XC at the current autonomous reference quote, with balance validation and transaction preview/confirmation. |
| MKT-13 | PJ sell transaction | △ | Sell PJ for XC at the current autonomous reference quote, with balance validation and transaction preview/confirmation. |
| MKT-14 | Market/player-price isolation | △ | Verify player trades cannot alter the pre-generated reference price, market history, or future market sequence. |
| MKT-15 | Market save/load continuity | △ | Verify the in-game market timeline position, quote, and player balances persist consistently across save/load. |
| MKT-16 | Market panel HUD/app-mode compatibility | △ | Verify the shortcut and panel remain functional in normal, mini-window, and floating-bubble app modes. |
| MKT-17 | NPC Broker rental service, preferably located at the Bank | △ | Dedicated NPC Broker (inside the Bank, or a Broker counter/office in the Imperial City; see BLD-03). Rents Market Analysis access for 7 in-game days, paid in XC, fee from a single configurable balancing value, in-game calendar only, no stacking of overlapping rentals. Specification: 28.2-I. No implementation. |
| MKT-18 | Paid Analysis button, daily quota, statistical report, and persistence | △ | Analysis button only while a rental is active; 3 successful reports per in-game day; one consolidated historical-statistics report per use; strictly independent of the PJ simulation; save/load persistence of rental and quota. Specification: 28.2-I. No implementation. |

#### I. NPC Broker and paid Market Analysis (V20 addendum)

*Added 26 Nov 2026 from the owner's addendum. Specification only: MKT-17 and MKT-18 stay △ until implementation and the acceptance conditions below are actually verified. This addendum preserves every PJ Market requirement above (A-H, MKT-01..16).*

**1. Design intent**
- Add an optional **paid Market Analysis** service to the existing PJ Market.
- Basic Market functions remain freely accessible to every player: viewing the PJ chart; viewing price tables and historical movements; switching Hour / Day / Week / Year timeframes; buying PJ with XC; selling PJ for XC.
- Advanced Analysis requires renting a service from a dedicated **NPC Broker**.
- The Broker provides statistical information about the simulated market, **not guaranteed predictions**.

**2. NPC Broker and rental**
- A dedicated NPC Broker, preferably inside the Bank or at a Broker counter/office in the Imperial City (cross-link BLD-03).
- The player must interact with this NPC to rent Market Analysis access.
- Initial rental duration: **7 in-game days**. Payment currency: **XC**.
- The rental fee must come from a **single configurable balancing value**; do not hard-code a final price before the wider XC economy is balanced.
- Duration follows the in-game calendar and clock only; real-world time outside the game must not consume it.
- Overlapping rentals must not stack or multiply the remaining duration and quota.

**3. Daily Analysis quota**
- Initial quota: **3 successful Analysis uses per in-game day**.
- Resets at the beginning of each new in-game day; unused quota does not accumulate or roll over.
- Each successfully generated report consumes exactly one use.
- Opening the Market, changing timeframes, viewing tables and interacting with the Broker do not consume quota.
- Failed requests, UI errors or unsuccessful report generation must not consume quota.
- At zero, Analysis is unavailable until the next in-game day; it refreshes automatically at the next day boundary while the rental remains active.
- Display the remaining quota clearly (example: "Analysis Uses: 2/3 Remaining") and display the rental expiration date/time.

**4. Analysis button visibility**
- Hidden or disabled when the player has no active Broker rental; available after a successful rental; unavailable again when the rental expires.
- If the player tries to access Analysis without an active rental, show a short message directing them to the NPC Broker.
- Basic Market functions never become locked because a rental expired.

**5. Analysis report contents** (each successful request generates one consolidated statistical report)
1. Market Direction: historical movement classified as Rising, Falling or Relatively Stable.
2. Recent Price Change: numerical and percentage change over the selected timeframe.
3. Historical High/Low within the selected lookback period.
4. Average Price: current price compared with historical averages.
5. Volatility: Low, Moderate or High, from observed price fluctuations.
6. Historical Percentile: where the current price stands within a defined lookback window.
7. Historical Pattern Comparison: earlier periods with statistically similar movement patterns, when enough history exists.
8. Neutral Summary: a concise explanation of what the historical indicators currently show.

Analysis describes historical and current simulated data. It must not claim to know the future.

**6. Strict market independence**
- Renting or using Analysis must not change PJ prices; Broker service fees must not enter the PJ price-generation system.
- Analysis must not modify OHLC data, candlestick history, market volatility, the market timeline or future price sequences.
- Do not connect Analysis results to Main Quests, Side Quests, wars, faction events, material scarcity, NPC demand or other storyline situations; do not invent economic explanations for price movements.
- No guaranteed Buy/Sell instructions and no deterministic future-price predictions.
- The same historical market data and the same selected analysis parameters must produce the same numerical results, including after saving and loading.

**7. Save/load persistence** — persist: whether a Broker rental is active; the rental expiration timestamp in the in-game calendar; the in-game day associated with the quota; the number of uses already consumed that day. Reloading must not restore consumed quota or extend the rental; real-world offline time must not advance the rental or the daily quota.

**8. Acceptance checklist**

| ID | Requirement | Initial status |
|---|---|:---:|
| MKT-17 | NPC Broker rental service, preferably located at the Bank | △ |
| MKT-18 | Paid Analysis button, daily quota, statistical report, and persistence | △ |

- [ ] Basic Market remains accessible without renting Broker services.
- [ ] Broker offers a 7-in-game-day rental paid in XC.
- [ ] Rental fee is configurable.
- [ ] Analysis button appears only during an active rental.
- [ ] Three successful Analysis reports are available per in-game day.
- [ ] Daily quota resets at the in-game day boundary.
- [ ] Unused quota does not accumulate.
- [ ] Failed Analysis requests do not consume quota.
- [ ] Rental duration and quota persist correctly after save/load.
- [ ] Real-world offline time does not consume rental duration.
- [ ] Expired rental removes Analysis access until renewed.
- [ ] Analysis provides historical statistical information, not guaranteed forecasts.
- [ ] Broker and Analysis never modify PJ prices or market simulation data.

**9. Implementation instruction (from the owner, kept as an instruction note)** — integrate this addendum under the existing PJ Market specification; preserve all existing PJ Market requirements, task IDs, status conventions and development notes; do not mark these tasks complete merely because the specification was added; keep MKT-17 and MKT-18 at △ until implementation and acceptance have been verified.

**Dependencies noted (not decisions):** the rental and quota need an in-game day/clock counter (the same timeline as MKT-04) and a Bank/Broker location (BLD-03); neither is confirmed implemented. Open parameters are listed in section 8.


**Implementation note for Claude:** The user wants the market's purpose and behavior clarified, not a premature dependency on unfinished quest/storyline logic. Implement the PJ market as an autonomous, pre-generated, time-driven offline simulation. Keep the UI simple and stock-market-like, with one asset (PJ), XC as the buy/sell currency, candlestick charting, and Hour/Day/Week/Year views. If technical choices such as exact candle resolution, price precision, or storage format are not yet established, propose them for approval or choose conservative implementation details without changing the core behavior above.
