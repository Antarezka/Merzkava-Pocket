# CLAUDE CURRENT TASK

## V20 Owner Decisions Integration & FPS Performance Optimization — 60+ FPS Headroom

**Baseline:** Latest uploaded V20 — 1 December 2026  
**Primary outcome:** Reduce unnecessary CPU, JavaScript, Canvas, raster/compositor, memory and UI work until the existing game has sustained capacity for more than 60 FPS in representative workloads; use the intended 60/30 FPS switch as the limiter that locks the final game rate.  
**Scope:** First build and make accessible a dedicated Forest Performance Test Map and its 40–60-mob timed survival workload; then continue Q-32 through Q-40, Large-Scale Enemy Crowd & Simulation Efficiency, performance research, implementation and verification using that map as a repeatable benchmark  
**Working mode:** Single-session, single-worker, one active task at a time (WIP = 1)  
**Status:** CURRENT TASK — continue this exact task until its Definition of Done is met.

---

# 0. Critical working rule — Priority-Driven Sequential Task Queue Loop

This document defines the **current task pointer and execution flow**. The V20 Development Tracker remains the canonical backlog and priority source. Do not create a second, competing backlog.

## 0.1 Identify and use the correct workflow

The closest technical description of the owner's requested workflow is:

**Priority-Driven Sequential Task Queue Loop (single worker, WIP = 1)**

It combines these established ideas:

- **Priority queue / work queue:** select the highest-priority task that is eligible and whose dependencies are satisfied.
- **Pull-based task claiming:** take one task when the current task has actually finished; do not start several tasks at once.
- **Sequential task execution / WIP limit 1:** one active task only; complete it before switching.
- **Task-drain loop / continuous execution loop:** repeat the completion → update record → select next task cycle until the eligible V20 queue is empty or a genuine blocker requires owner input.

The closest named coding-agent pattern is the **Ralph Wiggum Loop**: its task-oriented variants select one prioritized task, implement and verify it, update task state, and then advance. Common implementations use a shell loop and fresh agent contexts. **Do not install or run Ralph, do not create a loop script, and do not use its fresh-agent or multi-agent setup.** Borrow only the clear task ledger, one-task focus, verification gate, and automatic next-task selection principles.

A related Claude Code community request describes queued work being held while the active task finishes and then processed one at a time. This supports the queue concept, but it is a community feature request/workaround discussion, not a guarantee that the Claude interface enforces a queue. This document therefore makes the flow explicit in the project files and session instructions.

Reference terminology and discussions:

- Claude's official engineering article, **“Loop engineering: Getting started with loops”** — defines loops as repeated work cycles with stop conditions: https://claude.com/resources/articles/getting-started-with-loops
- Claude Code GitHub issue **#50246, “Message queue mode — queue messages instead of interrupting active tasks”** — describes finishing the active task before taking queued work in order: https://github.com/anthropics/claude-code/issues/50246
- Ralph Wiggum Loop overview — one task per iteration, prioritized plan, verification and advancement; its common fresh-context execution model is explicitly NOT adopted here: https://ralph-wiggum.ai/
- Task-oriented Ralph implementation example — prioritized task ledger and automatic progression: https://github.com/stavarengo/ralph-wiggum-loop

## 0.2 Mandatory continuation algorithm

At the start of this session, and whenever context is resumed:

1. Read this `CLAUDE_CURRENT_TASK.md` first.
2. Read the latest authoritative V19, V20, Decision Change Ledger, and Class Identity Assessment in the project. Use the exact latest uploaded files listed in Section 1 below as the baseline for this task. Do not silently substitute older V20 copies or old ZIPs.
3. Inspect the actual current repository state: branch, latest commit, working tree, relevant source files, and the exact current task row/status/evidence.
4. **If this current task is not fully complete, continue it from its recorded next action.** Do not abandon it, replace it with a different idea, restart already completed work, or ask the owner whether to continue.
5. Record only work that is genuinely active or actually completed. Do not mark future V20 tasks as active merely because they are listed or planned. There must be only one current task at a time.
6. Work through the current task's remaining requirements and acceptance criteria. Keep this file and the relevant V20 rows accurate as work progresses.
7. When, and only when, the current task meets its Definition of Done:
   - Record the actual result, evidence, tests, limitations and commit/hash where applicable in the relevant V20 task rows and the Decision Change Ledger.
   - Mark the current task complete only to the level supported by evidence. Documentation/research completion does not imply implementation completion.
   - Inspect the **current** V20 priority list and the newest owner instructions again. Do not rely on a stale priority snapshot.
   - Select exactly **one** highest-priority eligible V20 task, checking dependencies and blockers.
   - Replace the `ACTIVE TASK` section in this file with that one selected task, including its V20 IDs, scope, next action, and Definition of Done. Keep the remainder of this workflow rule intact. V20 remains the backlog; do not copy all future tasks into this file.
   - Start the selected task in the same Claude session without asking “what should I do next?” or asking for routine approval.
8. Repeat this same cycle. Do not stop after finishing one V20 task while another eligible task remains in the priority order.
9. Stop only when (a) no eligible task remains in the V20 priority order, (b) a genuine owner-only decision or unavailable permission blocks all safe progress, or (c) the owner explicitly tells you to stop. If one item is blocked, document it and move to the next eligible independent task rather than stopping the whole queue.

## 0.3 Priority selection rules

Use this precedence when deciding what to do next:

**Current explicit owner-priority override:** the dedicated Forest Performance Test Map in Section 2 is the first implementation deliverable of this active task. Complete and make it accessible before beginning the broad technical/forum research phase, so the finished area is available when performance testing and optimization begin. Only focused local code/asset inspection needed to build that area comes first. Once the map and its repeatable stress-test scenario are functional, resume the remaining audit → research → engineering workflow.

1. The current active task in this file, until its Definition of Done is met.
2. The newest explicit owner instruction or priority override recorded in the current session / ledger.
3. The latest V20 task priority order, especially V20 §12.2, while checking the latest session log and each task's current status and dependencies.
4. Within the same priority tier: dependency first, then lowest risk, then owner-visible value, as required by V20 §12.1.

V20 §12.2 labels its tiers as a **proposal** that the owner may reorder. Do not follow an old tier blindly when a newer owner priority overrides it. In particular, V20 records the owner's instruction that performance came first, followed by P0 items, and that the Wuxia map task follows performance and P0 unless the owner changes that order. Reconcile this with the latest current session and the open performance measurements before selecting the next task.

Do not skip a partially completed task simply because its row is still `●`. Inspect it and continue its recorded next action. Do not reopen verified work without a regression or explicit reason.

## 0.4 No unnecessary questions or interruptions

- Do not ask the owner to repeat decisions already present in the conversation, V19, V20, or the ledger.
- Do not ask whether to continue after each completed task.
- Do not ask the owner to choose the next task when V20 priority and dependencies determine the next eligible task.
- Make reasonable engineering decisions within delegated scope, document assumptions and evidence, and keep proposed values separate from approved canon.
- Ask only when progress truly depends on a non-inferable owner decision, unavailable asset/permission, or an irreversible action. First complete every independent part that can safely proceed. Record any genuine owner-only blocker concisely in the task report; do not pause independently executable work while waiting.
- Never fabricate an owner response to avoid asking.

## 0.5 Execution limits and repository rules

- **No agents, sub-agents, agent teams, parallel agents, background agents, or multi-agent workflows.** Use one standard Claude session and sequential work only. Do not install orchestration tools or create autonomous shell loops.
- No unrelated task mixing. Keep each V20 task ID or owner-approved task group in its own change set, following V20 §12.
- Work only on **`rpg/wip-v15`** for RPG implementation. **`claude-today2` is reference/cleanup only**, not an implementation branch.
- Never force-push, rewrite remote history, or blindly merge `claude-today2`.
- Routine pushes to `rpg/wip-v15` are already authorized by the owner (D-126 / Q-26); verify each push afterward. Do not ask for routine push approval again.
- Record the task ID in commit subjects when applicable. Record commit hashes and push verification.
- Do not claim device testing unless the owner/device actually ran the build. Do not claim build success from source inspection or headless checks alone.
- Do not promise background work. Continue while actively executing this session.
- Before a task handoff or any operation that changes the working tree, inspect `git status`, staged/unstaged diffs, and untracked files. Never discard or overwrite in-progress work to obtain a clean tree. Preserve unrelated WIP as a recoverable patch/change set and map it to its V20 task; do not silently lose it.

---

# 1. Authoritative source baseline checked for this task

The latest files attached in the current conversation are:

1. `13_V20_DEV_TRACKER.md` — latest V20, updated 1 December 2026; 1,089 lines.
2. `02_DECISION_CHANGE_LEDGER.md` — includes D-130 through D-139 and Q-32 through Q-40.
3. `14_CLASS_IDENTITY_ASSESSMENT.md` — latest class identity assessment.

Use these exact latest uploads as the starting point. Older same-name library copies and older V20 ZIPs are not a substitute.

The current conversation does not include the complete current project V19 file as an attachment. Read the **current V19 Master Design Reference already present in the project/repository** and confirm its path/version. Do not assume an older library copy is the current project copy. V19 is the design authority; V20 is the implementation/status and task-priority authority.

## 1.1 Existing V20 facts that must be retained and re-verified

The latest V20 records the following (treat as the last documented state, not proof that the current repository has not changed since):

- The current RPG implementation branch is `rpg/wip-v15`; `claude-today2` is reference only.
- Build 434 performance work and the follow-up commits are recorded in V20 §4.1 and §6.9.
- `1e2f503`: ground blit smoothing change, adaptive render resolution, HUD panel signature guard, and Show FPS readout.
- `e37f2fe`: monsters exist with Auto off, per-area population, radius dormancy, view culling, and bounded area cache.
- `65ac8e6`: gameplay HUD is hidden behind screens/sheets.
- `bc65feb`: Hidden Class terminology/roster code change.
- Reported monster behavior after `e37f2fe`: only the visited zone is populated; monsters outside the activation radius become dormant; off-screen monsters are not drawn; leaving an area clears its active monsters; the area cache is bounded (home plus two recently visited areas in the previous audit).
- The previous headless test reported about 1.05 ms average combat update with 10 monsters. This is a narrow headless measurement, not proof of crowd scalability or A51 performance.
- V20 §6.9.8 records an owner-supplied A51 screen recording with canvas scale x1.75, average frame time roughly 35.8–44.6 ms (median around 40 ms), p95 about 50 ms, and gameplay frame observations around 17.5–21.3 unique FPS. The recording includes capture/readout overhead and different scenes; treat it as important real-device evidence with those caveats, not as a controlled before/after benchmark.
- V20-PERF-04 still requires better separation of JavaScript update/draw time from raster/compositor time.
- V20-PERF-05 records that the world continues updating/drawing behind Pause and Options. Its previously proposed blanket freeze behavior must be reconsidered under Q-40 below.
- V20 §6.8 already has `art/animate.js`, `art/water.js`, and a shared wind field. Reuse them; do not create duplicate wind/water/effect systems.
- V20 §12.2 currently lists Tier 0 as already placed, Tier 1 as small owner-requested tasks, Tier 2 as world/area/market foundations, Tier 3 as camera/effect addenda, and Tier 4 as remaining V19 system rows. Re-read the latest table before each task handoff.

---

# 2. CURRENT ACTIVE TASK — do not replace until complete

## Task title

**V20 Owner Decisions Integration & FPS Performance Optimization (60+ FPS Headroom) — Q-32 to Q-40 + Large-Scale Enemy Crowd Efficiency**

## Purpose

## First owner-priority deliverable — Dedicated Forest Performance Test Map

**This is the first implementation work in the current task. Build the area before starting the broad performance research.** The reason for this order is practical: when the research and optimization phase reaches measurement and stress testing, the dedicated benchmark area must already exist and be directly accessible in the build.

Begin with only the focused local reconnaissance needed to understand the current area/map pipeline, existing environment assets, terrain representation, spawn system, weather/environment hooks, rendering order and test-area access. Then implement the map and its test scenario. Keep broad forum research and the long-form architecture comparison for the phase after the map is functional. Once the area is accessible and its workload can be started repeatably, continue the audit and source-backed research in the later sections and use this map throughout the optimization/verification work.

### A. Map identity and landscape

- Create **one new, dedicated forest test area/map** using the project's real area pipeline. It is a development/performance benchmark area, not a replacement for a production territory map and not a reinterpretation of V20-MAP-02 or the World Geography package.
- Make the forest visually rich, varied and natural. Organize the environment into several distinguishable vegetation/terrain groups or biomes/micro-biomes. Claude chooses the appropriate number, composition, density and distribution based on the available assets and visual result.
- Give each group a coherent colour-family identity with several related shades and hue variations rather than one flat colour. Example: an orange family may include deep orange, light orange, warm orange, reddish orange, dark red and pinkish-red variations. Apply equivalent depth and variation across the forest's other palettes. The overall palette should be rich and harmonious while retaining clear visual separation between groups.
- Use natural environmental forms and non-repetitive distribution: varied tree silhouettes and canopy sizes, bushes, grasses, ground cover, flowers, rocks, fallen wood, roots and other suitable forest details. Make the groups blend naturally instead of looking like uniform asset grids or random scatter.
- Shape the ground as a coherent, traversable natural landscape with both lower and elevated areas, slopes, terraces, ridges, banks, depressions and other readable height variation. Ground/walkable surfaces must remain coherent; decorative elevation must not create accidental collision or navigation errors.
- Include a flowing river. Follow the water-surface and current standards already described by the owner and existing V19/V20 water specification; build on the existing `art/water.js` and `art/animate.js` systems where applicable, rather than inventing a duplicate water implementation.

### B. Wind, weather, time-of-day and environmental animation

- Use the existing shared wind model and environmental animation architecture where applicable. Wind must influence vegetation and environmental motion coherently; during stronger wind, tree crowns, branches, bushes and foliage should visibly respond with stronger movement than during calm conditions.
- Include fog during dawn/early morning conditions and occasionally during rain, with natural density and movement appropriate to the weather/time state.
- Include rain and the previously owner-described **“blitch” effect** in the appropriate rainy conditions. Recover the intended appearance/meaning from the existing project notes and conversation context rather than guessing a different effect.
- Make environmental states and transitions suitable for repeatable testing. The area should expose enough variation to evaluate calm wind, strong wind, fog, rain, river flow and concurrent environmental animations while the combat workload is active.
- Claude determines the most suitable combinations, timing, variation and rendering/animation approach. Existing environmental animation systems are part of the active work and may be optimized or extended wherever engineering judgment supports it.

### C. Player visibility behind environmental objects — existing V20 requirement

Use and implement/verify the existing **V20-CAM-03 — Camera Occlusion Fade** requirement. Do not treat this as a new system to duplicate. V20 already specifies automatic obstruction detection for world props that are drawn over the player, gradual opacity reduction and restoration, preservation of original appearance, handling of multiple blockers without flicker, and avoidance of permanent sprite/material mutation.

The test map must include trees, large canopies, bushes and other foreground/environmental props that can overlap the player from different positions. When the player is behind or beneath one of these objects, the player character must remain clearly visible. Only the objects that actually obstruct the player should gradually become partially transparent enough to reveal the character. **The obstructing object must remain visible as an object; it must not disappear completely or be hidden wholesale.** Keep a non-zero visible opacity, preserve the object's colours, texture, silhouette and detail as much as practical, and smoothly restore its normal appearance when the player is no longer obstructed. Multiple overlapping objects must not flicker or all fade unnecessarily. Preserve collision and the existing `isHidden`/depleted-object logic. Follow V20-CAM-03's 2D overlap/draw-order approach and its existing fade/restore and performance requirements.

Include explicit visual and functional checks for: player behind a tree trunk; player under/behind a canopy; player partly obscured by a bush; multiple overlapping foreground props; moving into and out of obstruction; and different movement/camera positions. Confirm that the player remains readable while the foreground objects remain visibly present.

### D. 40–60 mob combat stress scenario and timed survival test

- Populate the dedicated test area with **40–60 mobs** using a repeatable test spawn/scenario. Claude determines appropriate spawn groups, spacing, mix, density and behavior based on the map and the test goals.
- This must exercise real active gameplay, not a field of stationary decorative mobs. The scenario must include mobs moving, acquiring/engaging the player, attacking with their attack animations and effects, and reacting to hits; the player must be able to actively attack multiple mobs with normal combat/skill effects and feedback. Multiple mob attacks and player attacks should overlap in time while the environment continues to animate.
- Create a repeatable timed **survival / time-trial** test mode or entry point for this scenario. Make it straightforward to enter the map, start the test, survive against the active mob group, and repeat the same workload for before/after comparisons. Use the existing game/test architecture and record the exact duration, spawn count and scenario settings used for each benchmark.
- **Survival benchmark pass target: maintain at least 60 FPS for the entire timed run; the measured rate must not drop below 60 FPS during the defined 40–60-mob active-combat workload.** Treat any measured drop below 60 as a failed run that requires bottleneck analysis and further optimization, not something to conceal with a favourable average. Record frame-time distribution and spikes in addition to FPS. Verify engine headroom separately from the selected 60-FPS cap, so setting the limiter to 60 is not by itself evidence of a pass.
- Keep the 40–60 target as the real simultaneous combat workload during the test. If current population or AI systems cannot sustain that count, record the precise limitation and the engineering work needed; do not quietly substitute a smaller or stationary crowd and call the requirement met.

### E. First-deliverable acceptance and handoff to research

The first work package is ready to hand off to the remaining performance research only after:

1. The new forest test map is registered in the real area pipeline and can be entered reliably through an appropriate test/development access path without replacing or damaging normal game flow.
2. The map contains the varied forest groups, rich colour families, natural lower/elevated terrain and a flowing river.
3. Wind-responsive vegetation, dawn/early-morning fog, occasional rain fog, rain and the owner-described “blitch” effect are implemented or their exact missing asset/system dependency is recorded.
4. Player occlusion follows V20-CAM-03: the player stays visible and only actual blockers fade partially; the blockers never vanish completely.
5. The repeatable timed survival scenario can spawn 40–60 active mobs and exercise simultaneous mob attacks, player attacks, animations and effects while environmental systems remain active.
6. The area loads, runs, exits and can be entered again without duplicate entities, stale listeners/timers, broken area state or unrelated gameplay regressions.

At this first milestone, record the baseline measurements honestly. The map being built does **not** itself count as passing the 60-FPS target. Once this milestone is functional, proceed with the remaining audit and broad developer/forum research, use the new area as the primary combined-load benchmark, optimize the measured bottlenecks and verify the target there.

---

Perform a documentation audit, actual-code architecture audit, source-backed technical research, and owner-decision reconciliation. The owner wants methods that have already been used or documented by experienced developers, not speculative architectures invented from generic explanations.

This is one integrated engineering task: **audit → research and compare proven approaches → select the best-fit solution → implement → test/verify → record → advance the V20 queue**. Research is the decision-making phase of the task, not a separate deliverable that replaces implementation. Claude is expected to make engineering choices within the scope delegated by the owner, using the project's performance targets, existing architecture, V19 canon, V20 requirements, developer evidence, and measured device constraints.

Do not implement an unresearched guess, but do not stop after writing a report either. Once the relevant subsystem has been audited and its options compared sufficiently, choose the best-fit approach and implement it as part of this same active task. The consolidated report is a record of the work and findings; it is **not a pre-implementation approval gate**. Keep one active task at a time and work through its dependent parts in a safe sequence.

### Ultimate objective — performance headroom

The owner's overarching goal for this task is **performance optimization first**. Reduce the game's per-frame workload and unnecessary background work, then establish enough measured headroom to support **more than 60 FPS worth of frame-production capacity** in representative gameplay workloads. The goal is not merely to make the FPS counter touch 60 for a moment or to hide missed frames behind a limiter.

- **Frame budgets:** 60 FPS = 16.67 ms per frame; 30 FPS = 33.33 ms per frame (V20 §6.9.3). Genuine capacity above 60 requires the measured workload to fit inside the 16.67 ms budget with additional margin under representative load. Report median, p95/p99 and spikes, not only a favourable average. Do not invent an arbitrary higher numeric target such as 90 FPS unless the owner later specifies one.
- **FPS switch is a limiter, not a substitute for optimization.** Audit the actual 60/30 selection path and verify that it really paces/locks the game at the selected rate. The 60 mode should sustain 60 when the workload permits; the 30 mode should cap at 30 for lower-power/less-capable situations. Measure available engine headroom separately from the capped presentation rate. If a display refresh limit prevents showing more than 60 distinct frames, prove extra headroom with frame-time measurements or an appropriate uncapped/offscreen benchmark; never claim the display visibly presents more frames than its refresh allows.
- **Reference baseline:** use V20 §6.9 as the starting evidence, especially §6.9.8 (owner A51 recording: roughly 35.8–44.6 ms average frame time, median around 40 ms, p95 around 50 ms at canvas scale x1.75). These historical observations include recording/scene caveats and are not proof of the present checkout. Re-measure the actual current build. Use the Galaxy A51 as the primary real-device reference where available; clearly separate headless/browser comparisons from device verification.
- **Representative workload tests:** compare representative gameplay scenes, canvas scale/quality, device conditions and test duration before/after changes. Include the village/forest and active-mob cases, plus controlled stress tests for crowd/simulation scaling. Use suitable test fixtures where they provide clearer measurements, and document what each workload represents.
- **Preserve visual and gameplay quality:** do not reach the target by silently degrading pixel-art quality, deleting required effects, reducing gameplay fidelity, or changing canon. Test adaptive resolution and every quality trade-off against owner requirements and visual comparisons. Optimize measured bottlenecks first.
- Q-32..Q-40 remain in scope. Implement their already-approved requirements and delegated engineering decisions where needed, selecting the work that best serves the performance objective and the project’s overall goals.

Latest owner clarifications to preserve while reconciling the ledger: Auto remains OFF for ordinary manual combat; sub-bosses and bosses standby/passive in their areas until attacked, with population/count delegated to Claude; Q-34 means inspect the owner-created World Geography document that already exists—do not ask the owner to recreate or resend the geography, and reconcile it with the relevant V20 map/world tasks; Q-37 must recover the already-described group-based HUD editor requirements rather than asking the owner to repeat them; Q-39 activation behavior is skill-specific and engineering choices are delegated to Claude using actual code plus JP/KR/CN research; Q-40 rejects a blanket global freeze of the world on every UI sheet and requires consideration of future online compatibility. Runtime visibility/area activation/environment batching remain separate performance/runtime concerns in their own V20 rows, not the meaning of Q-34. Q-36 remains subject to checking the full current history and ledger; do not invent an answer.

---

# 3. Phase 1 (after the forest test map) — Audit and reconcile the latest documents and repository

Read the current project V19, the latest attached V20, Decision Change Ledger, and Class Identity Assessment. Inspect the actual implementation before recommending replacement or redesign.

Audit at least these existing V20 sections/task IDs:

- V20-RT-01 through RT-06: area activation, streaming, persistent state and runtime lifecycle.
- V20-PERF-01 through PERF-05: reuse, culling, quality scalability, device profiling, and Pause/Options behavior.
- V20-VFX-01 through VFX-04 and V20 §6.8: Environmental Flow & Advanced Water Surface Effects.
- V20 §6.9: Mobile performance investigation and A51 measurements.
- V20-CB-01 through CB-07: combat feedback and skill activation.
- V20-CTRL-01: movement input.
- V20-UI-13 through UI-15: HUD and menu requirements.
- V20-MAP-01 and MAP-02: minimap exploration and Wuxia map production.
- V20 §10.1: previous control and skill research.
- Decision ledger D-130 through D-139 and Q-32 through Q-40.
- V20 §12: one-task-at-a-time placement and priority order.

Inspect actual relevant implementation files, at minimum where present:

- `combat.js` and actual mob creation, targeting, movement, combat, aggro, spawn and update functions.
- `engine.js` and the main update/draw loop, timing, camera, visible bounds and pause/suspend behavior.
- `loader.js` and area loading, cache, activation, deactivation and cleanup.
- `art/animate.js`, `art/water.js`, and all callers of the current wind/water/environment effect systems.
- `hud.js`, `hud.css`, `ui.js`, and the actual DOM/UI hierarchy, sheet state and save/settings pathways.
- Pointer/touch input handlers and path movement/collision code.
- Current persistence/save files and per-area world-state storage.
- Current `data/` definitions for mob species, populations, spawns, NPCs and world areas.

Do not infer source behavior from task descriptions alone. Confirm the current branch and latest commit before using the V20 recorded commits as current truth.

## Authority and preservation rules

1. V19 is the design authority.
2. V20 is the development, implementation-status, evidence and priority authority.
3. The latest explicit owner decisions in the current conversation supersede conflicting older proposals and unresolved questions.
4. Existing implemented systems must be audited before replacement or redesign.
5. Preserve existing mechanics, assets, map data, visual identity and working code.
6. Keep implemented, specified, proposed, unverified and blocked states distinct.
7. Do not mark anything DONE merely because the design exists, code was generated, or a headless test passed.
8. Correct V20 and ledger descriptions when a newer owner decision supersedes an older one.

## Important separation: Q-34 World Geography versus runtime performance work

The owner clarified that **Q-34 is to inspect the existing owner-created World Geography document** (known filename: `Merzkava_World_Geography_V1.md`; V20 previously records it under `claude/`). Find the authoritative current copy in the repository/project, read it, reconcile it with the current V19/V20, and use it to resolve the applicable geographic/world/map requirements. Do not assume an older duplicate is authoritative. Do not ask the owner to recreate, resend, or repeat the geography, and do not invent missing map/territory facts. If the source contains explicit unknowns or unresolved items, preserve those as such.

Runtime concerns such as rendering visibility, area activation, environmental animation batching, and avoiding unnecessary work outside relevant areas remain in this task's performance/runtime research scope and their existing V20 rows. They are **not the meaning of Q-34** and must not be used to override or replace the owner's geography document.

---

# 4. Phase 2 (after the forest test map is functional) — Mandatory technical research

Research how experienced developers actually solve these problems in shipped games, production case studies, technical talks, and credible development communities. Prioritize MMORPGs and mobile RPGs, while using other proven high-entity-count games as comparative evidence where relevant.

## Source priority

1. Official engine and middleware documentation.
2. Technical documentation from established game-development companies.
3. Engineering articles and technical presentations.
4. GDC talks, production postmortems and developer case studies.
5. Credible game-development forum discussions with technical detail.
6. Korean, Chinese and Japanese developer communities, where accessible.
7. General community suggestions only as lower-confidence evidence.

Investigate Cocos Creator, Unity, Unreal, Godot, Web game/JavaScript/Canvas 2D, and relevant KR/CN/JP mobile MMORPG sources. Use original technical search terms where useful, for example:

- Korean: `대규모 몬스터 AI 최적화`, `몬스터 업데이트 주기`, `분할 업데이트`, `군중 시뮬레이션 최적화`, `지연 평가 게임 AI`.
- Chinese: `大规模怪物 AI 优化`, `怪物分帧更新`, `分批更新`, `懒更新`, `区域激活`, `空间分区`.
- Japanese: `大量 敵 AI 最適化`, `敵 更新頻度`, `分散更新`, `遅延評価 ゲーム AI`, `群衆シミュレーション 最適化`.

For every major recommendation, state:

- Source name and direct URL.
- Provenance: company/developer/engine/community.
- Whether it is official documentation, a developer-confirmed production case, a postmortem, or a forum suggestion.
- Actual technique described (not an inference presented as fact).
- Problem it solves.
- Advantages, trade-offs and failure modes.
- Relevance to this project.
- Required adaptation for custom Canvas 2D + JavaScript ES modules + DOM HUD + Android WebView.

A player wiki is not proof of internal engine implementation. If a source is inaccessible, state that. Do not invent its contents. Do not claim all MMORPG developers use the same method based on one example.

## 4.1 Initial evidence already found — verify, expand, and qualify

These are starting points for research, not permission to stop searching:

### A. GameDev.net — 2D top-down MMORPG developer discussion (forum, 2008)

**Thread:** “Handling large amounts of enemies”  
https://gamedev.net/forums/topic/488950-handling-large-amounts-of-enemies/

The original developer describes a C++ / SDL / OpenGL top-down scrolling MMORPG and asks how to manage very large enemy counts across many rooms. Replies explicitly use the terms **lazy evaluation**, **time-dependent attributes**, and **schedule-based updates**. They explain that simple values such as regeneration can be derived from elapsed time when the entity is next queried, and that complex behavior can be scheduled for its next required processing time rather than iterated every frame. Other replies discuss spatial partitioning and processing only a fraction of entities each turn.

Evidence classification: credible developer forum discussion, not an official engine specification and not a verified modern production benchmark. Preserve the difference between the advice offered by participants and techniques independently verified in a shipped title.

### B. KinematicSoup — 5,000–6,000 server-simulated enemy case study (24 June 2026)

**Article:** “How We Synced 5,000 Enemies in a Multiplayer Survivors Game”  
https://www.kinematicsoup.com/blog/multiplayer-survivors-5000-enemies/

The KinematicSoup team describes a multiplayer survivors-like with 5,000–6,000 server-simulated enemies. The post says the boids simulation was scheduled rather than run every tick: distant enemies updated once every eight frames (about 3.75 times per second), while nearby enemies updated 15 times per second. It describes this as **simulation level of detail applied to compute**. Replacement enemy spawns were batched once per second. The client-side entity/rendering work used their DOTS extension; the server simulation and client rendering are separate costs.

Evidence classification: developer/company engineering case study. It is not an MMORPG and its DOTS/React​​or architecture is not directly portable to this project. Treat its measured rates as an example, not as values to copy into the A51 build.

### C. 8monkey Labs — Darkest of Days postmortem (26 November 2009)

**Article:** “Postmortem: 8Monkey's Darkest of Days”  
https://www.gamedeveloper.com/audio/postmortem-8monkey-s-i-darkest-of-days-i-

The developer describes the need to simulate and display hundreds of NPCs on screen, with AI, rendering and animation systems able to handle large groups, small groups, or individuals. The final design allowed the player to engage 20–100 enemies at a time. The postmortem also describes performance problems with earlier AI middleware and rewriting lower-level vision/pathfinding algorithms to be more efficient and tunable. It notes the trade-off between optimizing crowd-scale behavior and preserving the believability of individual NPCs.

Evidence classification: production postmortem. It proves a shipped title addressed hundreds of visible NPCs, but it does not publish a full per-frame update schedule or a device-equivalent performance benchmark for this project.

### D. Task queue / coding-agent workflow sources

- Claude engineering article on loops: https://claude.com/resources/articles/getting-started-with-loops
- Claude Code issue #50246 on queueing messages until the active task finishes: https://github.com/anthropics/claude-code/issues/50246
- Ralph Wiggum Loop overview: https://ralph-wiggum.ai/

Use these to identify terminology and workflow principles, not to install agents, add plugins, or create automation. The owner's required workflow is a single Claude session with WIP=1.

---

# 5. Phase 3 — Research and review the technical systems

## A. Area Streaming, Cache & Memory Management

**V20-RT-01..06, V20-PERF-01..02**

Research and compare:

- Spatial partitioning: grids, cells, chunks, regions, sectors and area-based organization.
- Scene/area streaming and asynchronous loading.
- Neighbor-area preloading and loading/unloading thresholds.
- Active-area lifecycle and cleanup.
- Asset/resource cache versus area/chunk cache versus runtime entity state versus persistent world state.
- Object pooling, cache eviction, memory budgets, resource ownership/disposal, browser and Android WebView memory behavior.

The current V20 records one fully simulated active area, per-area mob population, mob dormancy by distance, off-screen mob rendering culling, area cleanup on departure, persistent state/respawn requirements, a seven-stage transition lifecycle, asynchronous loading and a bounded area cache. A prior audit recorded home plus two recently visited areas and an estimate of 15–18 MB per area.

Audit actual memory cost, reuse, lifecycle, cache eviction, leaks and performance before changing any policy. Do not assume home + two is optimal or wrong. Do not treat asset cache, area cache, object pooling and persistent saving as interchangeable.

Preserve V20-RT-04 duplicate-mob prevention and population rules, V19 §28.9 respawn authority, V20-RT-05 transition lifecycle, V20-RT-06 bounded cache/cleanup, and persistent state when visual/runtime objects are unloaded. Do not invent fixed respawn times, population caps or cache sizes. Recommend measurable policies and tests.

## B. Rendering, Simulation LOD & Visibility

**V20-PERF-01..04, V20-RT-01..02**

Owner's intended behavior:

- The current visible screen receives full visual detail.
- Visible mobs remain present and receive the gameplay processing they require.
- Objects outside the screen do not need to be drawn.
- Connected neighboring areas are prepared only as needed.
- Distant areas do not receive unnecessary full-detail processing.
- Leaving an area leaves no unnecessary background workload running.

Research and distinguish:

1. Visible rendering.
2. Nearby off-screen simulation.
3. Distant low-frequency simulation.
4. Dormant entity state.
5. Unloaded area state.

Do not assume that culling rendering destroys gameplay state. Preserve active combat, aggro, encounters, status effects and persistent-state requirements. Derive levels from actual gameplay needs, existing V20 rules, device profiling and source evidence.

## C. Large-Scale Enemy Crowd & Simulation Efficiency — added priority research

**Related records:** V20-RT-01..06, V20-RT-04, V20-PERF-01..04, V20-PERF-02, mob/spawn task rows, V20-WORLD-04, V19 §27 and §28.9.

The owner wants the experience of **hundreds or more visible enemies without paying the full cost of hundreds of individually complex AI agents every frame**. The intended performance feel is that only a small number of enemies near the player or involved in relevant interactions need full-detail processing at any moment. Do not turn “4–5 mobs” into a fixed cap or destroy the visible crowd. It is a description of the desired cost profile, not a population limit.

Research the exact names, production uses, and trade-offs of these related techniques:

1. **Lazy evaluation / lazy updates:** do not compute an entity's state until some relevant system needs it; do not load/process distant entities merely because they exist in world data.
2. **Time-dependent state / time-based evaluation:** represent simple time-evolving values (such as regeneration, cooldown expiry, decay, elapsed travel or timed effects) as a value plus a timestamp/rate, and calculate the current value at query/activation time rather than ticking it every frame. Preserve exact behavior and edge cases.
3. **Scheduled updates / next-due-time scheduling:** maintain the next time an entity or subsystem actually needs work; skip intermediate frames/ticks; use a scheduler, deadline queue, timing wheel, or equivalent only if supported by evidence and suited to the project.
4. **Staggered / time-sliced updates:** spread non-urgent work over different frames so all distant enemies do not update on the same frame. Avoid creating a repeating visible stutter or synchronized spikes.
5. **Simulation LOD / AI LOD / entity LOD:** update rate and AI detail are based on relevance, distance, visibility, active combat, aggro, threat, and event needs. Full detail for combat-critical enemies; simplified or lower-frequency logic for less relevant entities; dormant/time-derived state when safe.
6. **Spatial partitioning / area of interest (AOI) / broadphase:** limit candidate searches (targeting, collision, aggro, perception, nearby entity checks) to relevant cells/regions rather than scanning every mob globally.
7. **Group-level / aggregate simulation:** use formations, group intent, boids/flocking, aggregate population/state, or other shared calculations where individual identity is not currently needed; materialize or promote individual behavior when the player approaches or a gameplay event requires it. Do not lose named/boss/quest/persistent identities.
8. **Batch spawn/despawn and state transitions:** group replenishment and large state changes to avoid expensive object churn and repeated setup work. Preserve V19 population and respawn rules.
9. **Animation/rendering separation:** distinguish number of rendered sprites from number of AI agents updated; shared animation clocks, sprite atlases, reusable animation state, compatible Canvas draw batching and render culling may reduce different costs. Prove which costs each technique reduces.
10. **Interpolation / visual smoothing:** where simulation is less frequent than rendering, evaluate safe interpolation or equivalent smoothing so movement remains visually coherent. Do not let interpolation invent combat positions, collisions, hit timing or target positions.

For each technique, report whether it is documented, a developer's production account, a community suggestion, or your inference. Compare the 2D MMORPG forum discussion, the KinematicSoup 5,000–6,000 enemy case, and the Darkest of Days hundreds-of-NPC postmortem. Search further across KR/CN/JP and established engine documentation.

### Crowd system requirements and constraints

- Audit current `combat.js`, `engine.js`, `loader.js`, world data, spatial queries, mob state, timers, updates, collision, targeting, animation and rendering before designing anything.
- Keep simulation, rendering, animation, collision, spawn scheduling and persistence as separate cost categories.
- Determine which state can be derived lazily, which requires scheduled events, and which must remain live for combat correctness.
- Preserve on-screen enemy responsiveness, skill hit detection, aggro, boss mechanics, red hit areas, status effects, drops, player damage, and deterministic save/load behavior.
- Do not update every enemy every frame just to maintain a timestamp-driven value that can be calculated later.
- Do not use one fixed interval for every enemy. Derive update cadence from measured cost and gameplay relevance; use no arbitrary update frequency as final canon.
- Do not use a visual-only crowd that cannot participate in required combat. Clearly separate decorative crowd agents, simplified ambient agents and full gameplay enemies if the actual design supports those roles.
- Do not invent a global maximum of four or five mobs. That phrase describes the cost desired, not an approved population cap.
- Do not simply delete distant enemies if their state matters. Preserve state according to V20-RT-04 and V19 §28.9.
- Do not assume object pooling is automatically beneficial. V20 notes the existing profile showed roughly 3 ms GC per second and did not make pooling the top priority; profile before choosing it.
- Do not assume Unity DOTS, GPU instancing or server networking can be transplanted into Canvas 2D. Translate only the underlying principles that fit the present engine.

### Expected crowd research output

Provide a comparison table with columns:

- Technique / terminology.
- What is updated and when.
- Whether the technique affects simulation, rendering, spawning, memory, or more than one.
- Production/forum evidence and direct URL.
- What player-visible fidelity it preserves or loses.
- How it maps to the existing implementation.
- A measurable experiment suitable for the Galaxy A51.

Then select and implement a **minimal-complexity combination** for this project, not a new engine architecture. State what remains full-detail, what can be lazy/time-derived, what is scheduled or staggered, and what can be represented at group level. Explain how it interacts with existing per-area population, radius dormancy and area cache. Research and compare this subsystem first; once the evidence supports a best-fit choice, implement it within this same active task. Do not wait for an unrelated subsystem's research or for a formal report sign-off.

## D. Environmental Animation Batching

**V20-VFX-01..04, V20 §6.8, V20-PERF-01..02**

The owner does not want hundreds or thousands of independent environmental animations all being updated every frame.

Desired organization:

- Group compatible wind and vegetation effects.
- Group compatible water-current effects.
- Group water-surface ripple effects.
- Group other compatible environmental animations.
- Use secondary batches for different patterns when suitable.
- Activate only groups relevant to the current area and its actual objects.
- Schedule or alternate compatible patterns where doing so reduces real work without harming visual continuity.

Example: an area with river, trees and grass may need wind/vegetation, river-current and water-ripple groups. An area with no water must not run water animation groups; an area with no vegetation must not run vegetation groups. The owner's estimate of about 3–6 groups is an example of the desired order of organization, **not a mandatory fixed count**.

Research and keep distinct:

- Animation update batching.
- Draw batching / compatible Canvas operations.
- Sprite and texture reuse / atlas organization.
- Shared animation clocks/controllers.
- Staggered updates / reduced-frequency animation.
- Offscreen canvas caching.
- Visibility-based activation and animation LOD.
- Rendering culling and simulation culling.

Combining many effects into one animation does not automatically improve performance. Measure what reduces JS update work versus Canvas draw/raster work.

Preserve V19 and V20 §6.8:

- No fluid simulation.
- No second wind or water system.
- Reuse `art/animate.js` and `art/water.js` and the existing shared wind field.
- Keep Water Surface, Volume/Interior and Waterbed distinct.
- Preserve visual appearance and independent configuration.
- No fixed particle counts, update intervals or memory budgets before device profiling.
- No per-streak DOM elements.
- Environmental culling must not interrupt gameplay, persistent world state, or resume behavior.

Do not redesign the owner's environmental art to make optimization easier.

## E. Mob Population & Spawn Systems

**V20-RT-04, MOB-01..03, V20-WORLD-04, V19 §27 and §28.9**

Research established MMORPG patterns for:

- Spawn regions and spawn points.
- Population caps and per-area limits.
- Spawn distribution and density.
- Respawn scheduling and dynamic respawn.
- Boss/sub-boss spawn conditions and respawn.
- Player activity and area occupancy.
- Mob AI activation and dormancy.
- DPS / expected player kill throughput as one balancing input among others.

Use multiple MMORPG examples, especially credible KR/CN/JP mobile RPG sources. Do not blindly copy another game's numerical values. V19 §28.9 remains authoritative. Claude is delegated to choose and implement suitable per-area ambient population/count and density values based on area needs, performance evidence, and the existing architecture; record the rationale and validation rather than asking the owner to select routine counts. Keep those implementation parameters configurable where appropriate. Do not invent fixed respawn durations or a universal global population cap without evidence.

## F. Manual Combat When Auto Is OFF

**V20-CB-07, Q-32**

Manual combat must not depend on Auto. Research and inspect the actual `combat.js` and attack functions. Compare proven mobile MMORPG approaches to:

- Basic-attack tap/hold behavior.
- Manual target selection and target lock.
- Target switching.
- Manual skill activation.
- Auto-targeting and Auto-approach.
- Manual movement/combat interaction.
- Differences between manual and Auto combat.

The owner has confirmed that manual skill use must work with Auto OFF. Present the recommended manual model in relation to the real code; do not silently change mechanics or invent owner requirements.

## G. Skill Activation, Chant & Combat Timing

**V20-CB-05, CB-07, Q-39**

These are explicit owner decisions:

### Manual targeting

- Clicking a skill slot searches for a valid target within that skill's defined radius.
- If no valid target is within the required radius, the player must approach manually.
- Manual skill activation does **not** automatically chase an out-of-range target.
- Automatic target approach is separate and belongs to Auto combat.

### Single-target HP bars

- Mobs currently attacking the player or currently being attacked by the player display HP bars above their heads.
- Uninvolved nearby mobs display names only.
- Do not clutter the screen with HP bars for all nearby mobs.

### Chant behavior

- Chant is optional and only belongs to skills explicitly configured to have Chant time.
- Clicking the skill immediately starts its activation/Chant process.
- The attack is released when Chant completes.
- Ordinary movement does not cancel Chant.
- Dash is an allowed manual cancellation method.
- Valid interruptions such as Stun or Petrify cancel Chant.
- Track Chant progress continuously.

### Progressive Qi consumption

Qi cost is proportional to Chant progress:

- 40% progress consumes 40% of the total Qi cost.
- 75% progress consumes 75% of the total Qi cost.
- 100% completion consumes the full cost.
- Dash or a valid interruption consumes only the proportional cost already reached. Do not charge the full amount for an incomplete Chant.

### Separate timing systems

Keep these independent:

1. Individual skill cooldown.
2. Chant duration.
3. Skill-to-skill transition interval / action recovery.
4. Animation recovery.
5. Input buffering.

The owner explicitly wants a gap between skill activations even when two different skills have very short cooldowns (example: 0.2 seconds). Research proven action/combat timing models and recommend a responsive transition/recovery model. Do not invent a universal fixed duration without evidence or test results.

Explain cooldown start, Chant/cooldown interaction, interrupted-Chant cooldown behavior, Dash cancellation and transition lock interaction, input buffering, and how the interval prevents spam without making controls unresponsive. The owner delegated suitable activation/timing choices to Claude: choose and implement behavior appropriate to each skill type based on the research and actual code. Do not apply Chant, charge, targeting, recovery, or buffering behavior universally to skills that do not use those mechanics. Record the rationale and keep tunable balance values distinct from immutable V19 canon.

## H. Touch-Follow Movement with Pointer Capture

**V20-CTRL-01, Q-38**

Final owner decision: **Touch-Follow Movement with Pointer Capture**. Do not implement a floating joystick.

Required behavior:

1. Initial touch begins in an unobstructed gameplay area.
2. While the finger remains pressed, the character follows the finger's current movement destination/direction.
3. The finger may cross HUD/UI regions without losing the movement input.
4. Releasing the finger stops movement.
5. A touch beginning directly on a UI element remains a UI interaction and must not initiate movement.
6. Multi-touch allows movement and a separate skill-button interaction simultaneously.

Inspect actual path movement, collision, Canvas/DOM layers and pointer architecture. Research Pointer Events, pointer capture, `touch-action`, cancellation/lost-capture behavior and multi-pointer identity. Do not change this into a virtual stick.

## I. HUD Group Layout Editor

**V20-UI-13, Q-37**

Owner decision: a player-configurable **group-based HUD layout editor**, not merely selecting S/M/L/XL scale.

When a player selects a HUD group in Settings:

- Show a dashed bounding box around the selected group.
- Dragging the interior moves the entire group.
- Dotted edge handles resize the whole group proportionally.
- Persist the manual layout configuration.
- Provide a restore-original-layout action.

Inspect the actual HUD hierarchy and options/save architecture. Research proven mobile MMORPG HUD customization patterns. Determine suitable touch handles, min/max bounds, safe-area constraints, overlap/collision handling, reset and persistence. Preserve the existing HUD visual identity. Keep this group editor separate from the existing adaptive HUD scaling proposal; reconcile both requirements instead of dropping either.

## J. UI Sheets & Future Online Compatibility

**V20-PERF-05, Q-40**

Owner direction:

- The game is currently offline, but its architecture must not preclude a future online mode.
- Do not assume every UI sheet should globally freeze the world.
- Research how MMORPGs/online RPGs handle inventory, character, options, map, skills, pause-like interfaces, local UI presentation and shared world simulation.
- Distinguish local presentation pause from stopping shared world simulation.
- Reconsider V20-PERF-05's earlier proposal to freeze the world behind Pause/Options. The finding that the world currently runs behind those screens remains valid; the fix must follow the latest owner direction and the research.
- Use the research comparison to choose and implement the best-fit offline behavior while preserving a future-online-compatible separation between local presentation and shared-world simulation.
- Do not introduce networking or server code now.

## K. V19 Terminology Patch

**Q-35**

The owner approved the terminology update. Prepare and apply a documented patch to the current project V19 so approved terminology is consistent:

- `Advanced Class` → `Hidden Class`.
- `Heavenly Sovereign` → `Sacred Mantra Archiver`, according to the latest roster decision.

Check all occurrences, titles, headings, cross-references and explanatory text. Preserve historical changelog context where a historical statement is intentionally describing an older term; do not blindly replace every word inside unrelated history. Keep all other V19 canon intact. Record exact changed locations and verify no unrelated content changed.

---

# 6. Phase 4 — Engineering decisions, implementation sequence & final technical report

The audit and research in earlier phases must inform actual engineering decisions. For each subsystem, compare credible approaches, select the best fit against the project's goals and measured constraints, and implement it in this same active task in dependency-safe order. Do not wait for a single giant report or a blanket approval gate before beginning implementation of an independently researched and sufficiently specified subsystem.

Maintain the following technical report as a concise, evidence-backed record. It may be updated as work proceeds and finalized after implementation; **it documents and verifies the work, it does not replace the work or delay it**. The report must contain:

## 6.1 Existing specification map

For Q-32 through Q-40:

- V19 references.
- V20 task IDs and current status.
- Existing explicit owner decisions.
- What appears implemented in current code and what evidence supports that.
- What remains incomplete or unverified.
- What is genuinely unresolved.

## 6.2 Existing architecture audit

Identify actual source files, functions and data structures for:

- Area streaming, cache, activation/deactivation and cleanup.
- Runtime entities, mob lifecycle, state, spawn and respawn.
- Simulation/update cadence, dormancy, scheduling and spatial queries.
- Rendering and culling.
- Animation, wind, water and environmental groups.
- Save/persistent world state.
- Combat, target selection, skill activation, Chant and timing.
- Pointer/touch movement and collision.
- HUD hierarchy, group layout and option persistence.
- UI sheet state and engine pause/suspend handling.

Name actual limitations and measured bottlenecks. Do not claim a replacement is necessary without showing why the existing approach fails.

## 6.3 Proven-method research comparison

For each major system, include sources, provenance, method, trade-offs, compatibility, recommended adaptation and direct URLs. Label facts versus inference.

## 6.4 Recommended architecture

Provide concise, connected designs for:

- Area lifecycle and streaming.
- Cache and memory management.
- Entity simulation LOD and lazy/time-dependent/scheduled updates.
- Large visible enemy crowds and group-level simulation.
- Environmental animation batching.
- Mob spawning/population.
- Manual combat.
- Skill timing and Chant.
- Touch-follow movement.
- HUD group editing.
- UI/world simulation separation.

Explain how these reuse existing systems without duplicating them.

## 6.4.1 FPS performance measurement and acceptance

Keep these quantities distinct in every benchmark:

1. JavaScript update time.
2. JavaScript draw-command/build time.
3. Canvas/raster/compositor/presentation cost where measurable.
4. Total frame interval and effective presented FPS.
5. Memory/GC pressure, long tasks and frame-time spikes.

Use the Show FPS readout and extend instrumentation only as needed to expose the actual bottleneck (V20-PERF-04). Do not assume the FPS counter alone identifies the expensive subsystem. Run repeatable before/after comparisons with interleaved runs where practical, fixed scene/workload, fixed quality and documented device conditions. Use headless Chromium for relative comparisons and regression checks, never as a substitute for A51 GPU/WebView proof.

The acceptance target is **sustained >60-FPS frame-production capacity** in representative existing gameplay workloads, evidenced by repeatable frame-time data with meaningful margin below 16.67 ms and no unacceptable visual/gameplay regression. Derive the safe margin from measurements rather than inventing it. Verify the 60/30 limiter separately: 60 mode locks/paces at 60 when the device can sustain it; 30 mode locks/paces at 30. If the device/panel cannot display >60 presented FPS, report internal frame-time/headroom evidence separately from the physical display ceiling.

## 6.5 Implementation sequence and execution

List and then execute the implementation sequence:

1. **First:** complete the dedicated Forest Performance Test Map and its 40–60-mob timed survival scenario in Section 2; make it accessible and repeatable before broad research starts.
2. **Then:** complete the remaining document/code audit, developer/forum research, engineering comparisons and performance optimization. Use the dedicated map as the primary repeatable environment-plus-combat stress benchmark.

- Existing V20 IDs to update.
- Dependencies and blockers.
- Safe implementation order; implement one coherent change set at a time.
- Tests and acceptance criteria; run the available automated/headless/build checks after each meaningful implementation group.
- Device profiling needed on the Galaxy A51; clearly distinguish tests Claude can run from checks that require the owner's device.
- Any genuinely owner-only decisions.

Do not leave this as a proposal for a later task. Implement the approved/delegated, technically supported work here. If a subsystem is already compliant, prove that with source inspection and tests rather than changing it unnecessarily.

## 6.6 Owner-only blockers (not a blanket approval gate)

Only ask questions that cannot be answered from existing owner decisions, V19/V20, actual code, or reliable technical evidence. Do not ask about requirements already recorded above or repeat questions the owner has already answered. Claude has discretion to choose the best engineering implementation where the owner has delegated the decision. Do not ask the owner to approve routine engineering choices or every subsystem before proceeding.

Do not block independent work because one genuinely owner-only decision remains open. Isolate that exact decision, document why it cannot be inferred, continue all safe independent implementation, and carry only the blocked item forward accurately in V20/ledger.

**Q-36 needs explicit verification:** the current V20/ledger lists area-cache size, adaptive-resolution default, and lowest test device as Q-36. Check the complete current conversation and latest ledger before treating any part as unanswered. Do not invent an owner answer. If the value is not required for the current implementation, record the options and defer only that choice; continue the rest of the task.

---

# 7. Required V20 and ledger updates

After the audit, research, implementation, and verification, update the existing V20 task rows and the decision ledger rather than creating duplicate task systems. Record research recommendations separately from owner-approved requirements and from behavior actually implemented.

At minimum reconcile:

- Q-32: manual combat with Auto OFF and targeting behavior.
- Q-33: ordinary ambient population and respawn handling must respect V19 §28.9 and existing code. Owner clarification: sub-bosses and bosses standby in their designated areas and remain passive unless attacked first; Claude chooses suitable counts/population based on area needs and performance. Do not invent fixed respawn times or caps.
- Q-34: inspect the existing owner-created World Geography document and reconcile its established geography, world hierarchy, territory/map information, and explicit unknowns with the current V19/V20 map/world tasks. Do not ask the owner to resend or repeat it, and do not invent geography. Runtime visibility, area activation, and environmental animation batching are separate performance/runtime work items, not Q-34.
- Q-35: approved V19 terminology patch.
- Q-36: leave open unless an explicit owner answer is found.
- Q-37: group-based HUD layout editor and its relationship to adaptive scaling. Recover all previously supplied owner rules from the existing conversation/docs; do not ask the owner to repeat them or invent missing details.
- Q-38: touch-follow pointer-capture behavior, not floating joystick.
- Q-39: skill activation is skill-specific. Claude is delegated to choose the appropriate activation/targeting/timing behavior for each skill type after inspecting V19 and actual code and comparing Japanese, Korean, and Chinese developer practices. Preserve any explicit owner rules already recorded for manual target search, no manual auto-chase, HP-bar visibility, optional Chant, progressive Qi consumption, and distinct recovery/cooldown layers; do not force one universal behavior on every skill.
- Q-40: owner has already decided against a blanket global world freeze whenever a UI sheet opens. Preserve future-online compatibility by distinguishing local presentation/UI state from shared-world simulation. Research the appropriate sheet behavior and implement the best-fit offline behavior; do not reopen this as a routine owner question.
- Large-scale enemy crowd research: add the findings to the appropriate V20 performance/runtime/mob sections without creating a duplicate mob architecture or silently changing V19 rules.

Do not claim any code task completed because it has only been researched or specified. Update statuses based on actual source implementation and acceptance evidence. Preserve existing V20 task IDs where the work belongs to existing rows. Add a new task ID only if V20's task structure genuinely lacks a suitable place, and explain why.

---

# 8. Implementation boundary for this current task

This task authorizes research-informed implementation of the Q-32 to Q-40 and large-scale crowd/performance scope described above. It is **not** authorization for an unrelated engine rewrite, speculative features, or changes that violate V19 canon.

The governing priority is to reduce measured frame cost and establish sustained >60-FPS frame-production headroom while fulfilling the Q-32..Q-40 requirements. After researching the actual bottlenecks and comparing proven approaches, use engineering judgment to determine which runtime systems, existing content, animation sets, or additional game content should be optimized, refined, or implemented to achieve the best overall result. Measure the performance impact of the selected work and verify it against representative gameplay workloads.

Mandatory working sequence for each coherent subsystem (or dependency-linked group):

1. Audit the existing implementation and its actual bottleneck or unmet requirement.
2. Research and compare proven approaches, including relevant JP/KR/CN practices where specified.
3. Select the best-fit solution based on performance, player-visible behavior, compatibility with the current Canvas 2D / JavaScript / DOM / Android WebView architecture, maintainability, and the owner's previously stated goals. Claude owns this engineering selection where the owner delegated it.
4. Implement the selected solution in the current task, reusing existing systems and avoiding unnecessary rewrites/duplicates.
5. Run appropriate tests, inspect regressions, and record what could not be tested on the actual A51.
6. Update the related V20 rows and decision ledger with the real implementation status, findings, tests, limitations, and commit/hash. Update V19 only when a canon-level design change is explicitly approved or the approved Q-35 terminology patch applies.

Do not stop at a research report, recommendation, mockup, or implementation plan when the requirements and engineering decision are sufficiently clear to code. Do not defer authorized implementation to a later V20 task merely because this task has a research component. Conversely, do not code speculative options that the evidence rejects or that conflict with canon.

If an actual owner-only decision blocks one narrow part, isolate and document that blocker, continue all independent work, and do not hold the entire queue hostage. Preserve existing working code and any in-progress patch: inspect `git status` and diffs before changing tasks; never use reset/clean/revert or discard uncommitted work just to make the tree look clean. If work must be set aside, save it safely as a recoverable patch/change set and record its originating V20 task.

---

# 9. Definition of Done for the current task

This task is complete only when all applicable items below are satisfied:

- [ ] The dedicated Forest Performance Test Map is implemented in the real area pipeline, registered and accessible as a separate development/test area; normal production map flow remains intact.
- [ ] The forest map has varied natural environmental groups and colour families, coherent lower/elevated traversable terrain, and a river using the established water standards.
- [ ] Wind-responsive foliage, dawn/early-morning and occasional rain fog, rain and the owner-described “blitch” effect are represented in the test area; existing animation/environment systems are reused or improved where appropriate.
- [ ] V20-CAM-03 occlusion behavior is verified in the test area: the player remains visible behind/under trees and other blockers; only actual blockers fade gradually to a non-zero partial opacity; no blocking object disappears completely; overlapping blockers do not flicker; original appearance is restored.
- [ ] A repeatable timed survival/time-trial scenario runs 40–60 active mobs with simultaneous enemy movement/attacks and player attacks, including related animations/effects while environmental systems remain active.
- [ ] The complete timed survival benchmark sustains at least 60 FPS throughout its defined 40–60-mob active-combat workload; every below-60 measurement is treated as a failed run and investigated, with frame-time/headroom evidence recorded separately from the configured limiter.
- [ ] The forest benchmark area and its repeatable workload are completed before broad developer/forum research and are used for subsequent combined-load profiling and optimization.

- [ ] Latest authoritative V19/V20/ledger/class assessment are inspected; actual repository branch and latest commit are confirmed.
- [ ] Relevant source files and actual implementation paths are audited, or any unavailable repository/source limitation is explicitly documented.
- [ ] Q-32 through Q-40 are reconciled with actual owner decisions; no known answer is re-asked; genuinely unresolved items remain explicitly open.
- [ ] The large-scale enemy crowd research explains lazy evaluation, time-dependent state, scheduled updates, staggered/time-sliced updates, simulation/AI LOD, spatial partitioning/AOI, group-level simulation, spawn batching, and render/simulation separation, with evidence classification and direct URLs.
- [ ] MMORPG/mobile RPG research covers relevant sources and at least attempts KR/CN/JP technical searches; inaccessible or weak sources are labeled honestly.
- [ ] Area/cache, environmental batching, mob population, manual combat, Chant/timing, touch-follow, HUD editor, and UI/world behavior are compared against existing code and authoritative V19/V20 rules.
- [ ] The technical research and comparison are complete enough to justify the chosen solution for each implemented subsystem; facts, inferences, options and trade-offs are distinguished.
- [ ] All owner-authorized and technically supported implementation work in this task is completed, or the exact remaining owner-only blocker is isolated and recorded. Do not count research/specification alone as implementation completion.
- [ ] Existing systems are reused where appropriate; no unnecessary duplicate architecture or unrelated redesign was introduced.
- [ ] Appropriate automated/headless/build checks and regression checks are run for the actual code changes; A51/device-only checks are explicitly marked pending when Claude cannot perform them.
- [ ] Performance is re-measured against the current-build baseline in representative existing scenes and controlled crowd stress workloads; update/draw/raster-compositor/frame-interval costs and median/p95/p99 or equivalent tail metrics are distinguished.
- [ ] The >60-FPS frame-production headroom target is supported by repeatable frame-time evidence under representative workloads, not merely by a 60-FPS cap or a one-off average. The 60/30 limiter is independently verified to lock/present the selected rate when the device can sustain it. Any physical display refresh limitation is documented separately from engine headroom.
- [ ] Approved V19 terminology changes are applied carefully, exact locations are recorded, and unrelated content is checked as unchanged.
- [ ] V20 and the ledger are updated accurately to distinguish researched/proposed, implemented, tested, device-verified, blocked and incomplete states; no speculative DONE status and no duplicate source of truth.
- [ ] Test evidence, limitations, affected files, branch, commit hash and push status are reported truthfully.
- [ ] The next eligible V20 task is selected using Section 0.3 and written as the **single** new ACTIVE TASK in this file. Only after the current task's applicable implementation and completion record are accurate does the pointer advance; then continue the loop in the same Claude session.

---

# 10. Final report format for each completed task

For this integrated research-and-implementation task, report:

1. What was inspected (files, branch, starting commit and final commit).
2. What the actual implementation contained and the performance/functional gaps found.
3. What research sources were compared, their provenance/evidence class, and why the selected approach was the best fit.
4. Which owner decisions were integrated, which engineering choices Claude made under delegation, and any genuinely unresolved owner-only decisions.
5. What code was implemented, which existing systems were reused, and any affected files.
6. What V19/V20/ledger files and sections changed, with exact scope.
7. What tests/builds/inspections ran and their exact scope/results.
8. What was not tested or could not be verified on the actual device.
9. Commit hash and push verification, if committed/pushed.
10. The one next task selected from the current V20 priority list, with reason and dependencies.

Do not end with “What should I do next?” when V20 contains an eligible next task. State the selected task, update this file's ACTIVE TASK pointer, and proceed.

---

# 11. ACTIVE TASK POINTER — replace only after current task is genuinely complete

**Active task:** V20 Owner Decisions Integration & FPS Performance Optimization (60+ FPS Headroom) — Q-32 to Q-40 + Large-Scale Enemy Crowd Efficiency.  
**Current state:** Continue from the latest actual repository/V20 evidence; this task is not complete until Section 9 is satisfied, including the performance-headroom acceptance criteria.  
**Next action:** First perform focused local inspection of the existing area pipeline/assets and implement the dedicated Forest Performance Test Map, including V20-CAM-03 player-visibility/partial-occlusion behavior and the repeatable 40–60-active-mob timed survival scenario. Make the area accessible and verify that the full workload can be started repeatedly. Only after that first milestone is functional, continue the V19/V20/ledger and Q-32..Q-40/crowd audit, conduct the broad developer/forum research, and use the forest area for repeatable combined-load profiling; then implement the best-fit optimizations, verify the 60/30 limiter and >60-FPS headroom target, and record all results.

When complete, replace this ACTIVE TASK POINTER with exactly one eligible V20 task chosen under Section 0.3. Keep Sections 0–10 as the standing workflow rules unless a newer owner instruction changes them.
