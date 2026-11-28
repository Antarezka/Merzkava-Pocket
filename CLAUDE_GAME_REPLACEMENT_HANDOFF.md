# Claude Handoff — Replace the Legacy Game Inside Merzkava Pocket

**Priority: mandatory before integrating the new game being built in Claude.**  
**RPG implementation target branch: `rpg/wip-v15`**  
**Scope: the Game screen and its legacy gameplay implementation only.**

## Branch routing and handoff authority — read first

This file is retained on `claude-today2` as a historical cleanup/handoff document. **Its location does not make `claude-today2` the RPG implementation branch.**

- **Use `rpg/wip-v15` for current RPG implementation and integration work.**
- **Use `claude-today2` only as the historical cleanup/documentation branch** unless the user explicitly assigns a different task to it.
- Do not continue RPG implementation on `claude-today2` merely because this Handoff file exists there.
- Before editing, inspect the actual current tree and commit on `rpg/wip-v15`; do not assume cleanup changes recorded on `claude-today2` are already present on `rpg/wip-v15`.
- The cleanup checkpoint later in this document records what was completed on `claude-today2` at that time. It is historical evidence, not proof of the current state of `rpg/wip-v15`.

The canonical, current copy of this Handoff is also maintained on `rpg/wip-v15`. If copies differ, use the latest Handoff on `rpg/wip-v15` for current integration instructions, while preserving the V19/V20 authority rules below.

## Exact Pocket baseline — verified latest published APK

Use the latest published Pocket release as the app-shell baseline unless a newer approved release is published before integration:

- Release: **Merzkava Pocket Build #429**
- Version: **v.0.01.007-4aa649d**
- Release tag: `pocket-build-429`
- Release/source commit: `4aa649d`
- APK: [Merzkava-Pocket-Build-429-4aa649d.apk](https://github.com/Antarezka/Merzkava-Pocket/releases/download/pocket-build-429/Merzkava-Pocket-Build-429-4aa649d.apk)
- Published: **2026-11-12 09:41:46 UTC**

This is the latest published release verified when this handoff was updated. Start by checking out the release source commit/tag (or the corresponding current `main` history) and inspect its actual tree before editing. The `claude-today2` branch contains this handoff/documentation; do **not** assume it is itself the Build #429 app source baseline. If a newer release exists by the time work begins, verify it on GitHub and update this baseline before proceeding. Do not build or publish an APK without the user's explicit approval.

## Required outcome

The current Pocket app must not ship the old game as a placeholder or alongside the replacement. Before the new Claude-built game is integrated into the **Game** screen, remove the legacy Game implementation from the app runtime.

Treat the old **map/world scene, character/player implementation, character selection/customization, wardrobe/outfit/shop UI, and their old gameplay flows** as legacy content to be removed from the active Game experience. Remove their obsolete runtime wiring, routes, menu entries, scene registrations, and game-only assets/code when they are no longer referenced. Do not merely hide the old screens behind disabled buttons.

## User-supplied latest HTML reference — authoritative for the new game

The user has supplied the latest HTML reference directly in the Claude session. **Use that HTML as the primary and authoritative reference for the new RPG being created**—including its intended game interface, structure, screens, and navigation/interaction flow. The HTML is provided inside Claude's session and is intentionally **not stored in this GitHub repository**; do not search the repository for it or assume it is missing. Follow the HTML received in the active Claude session rather than reconstructing the new game from legacy `docs/game/` material or old Pocket game assets. This repository/branch is the Pocket app-shell and integration target, not the source of that latest HTML reference.

## RPG design and development source-of-truth — mandatory

The RPG's approved design and its development tracking are separate sources. Use both, for different purposes:

### V19 — Master Design Reference

`V19_Merzkava_Master_Design_Reference_V20_Synced_2026-11-28.html`

- This is the authority for approved RPG design: mechanics, rules, systems, progression, narrative/design decisions, and visual/interface specifications.
- Implement the RPG according to V19.
- Do not treat this Handoff or a development task description as permission to silently change V19-approved design.

### V20 — Development Tracker

`13_V20_DEV_TRACKER.zip` (containing `13_V20_DEV_TRACKER.md`)

- This is the separate authority for development task IDs, implementation status, progress, next tasks, and testing evidence.
- Use V20 to determine what is planned, in progress, completed, blocked, or awaiting verification.
- Keep status and implementation evidence in V20; do not copy transient progress into V19.

### Required workflow

1. Before starting a task, identify its V20 task ID (or record a properly scoped task in V20), read the relevant V19 requirement, and inspect the actual implementation on `rpg/wip-v15`.
2. Implement against V19. Use V20 to track the work and its verification.
3. After implementation, update V20 truthfully with status, remaining work, and test evidence. Do not mark work complete without evidence.
4. If V19 and V20 appear inconsistent, preserve V19 as the design authority and V20 as the progress authority. Flag the exact discrepancy for resolution; do not guess or silently rewrite either source.
5. Keep Pocket app-shell integration instructions in this Handoff separate from RPG design decisions in V19 and implementation tracking in V20.

This Handoff only defines branch routing and Pocket integration boundaries. It does not replace V19 or V20, and naming these sources here does not mean every individual V19 requirement has already been audited against the implementation.

## Replacement integration gate

1. Do not embed or expose the new game until its files, entry point, assets, dependencies, and launch/return flow have been reviewed.
2. Once the new game is ready, integrate it as the sole gameplay experience opened by the **Game** menu.
3. Verify that no old map, old character screen, or old wardrobe screen can still be reached through navigation, deep links, fallback routes, or stale cached assets.
4. Test a clean install and an update install. Confirm that saved app settings and unrelated user data are not accidentally erased.

## Preserve these independent Pocket app features

Do **not** remove or merge these while cleaning up the legacy Game:

- Home menu entries: **Game**, **Daily Login**, and **Settings**. Daily Login remains a separate top-level destination, never a subsection of Game.
- Floating Control and its approved interaction/visual behavior.
- Audio system, CRI/ADX playback, vinyl player, notification controls, and user audio files.
- APK updater, download/recovery behavior, and old-build cleanup.
- Access/login flow, loading transition, app shell, theme/settings, and other non-game infrastructure.

## Reference material versus active implementation

Legacy game-specific map, character, sprite, wardrobe, gameplay, and economy reference files have now been removed from the active branch, including the old `docs/game/` documentation/catalogs and the old character pixel-base specification. Do not restore these from Git history. Keep only shared Pocket app-shell assets and resources that are unrelated to gameplay.

## Completion report required

Before declaring the replacement integrated, report:
- Which legacy Game files, routes, scenes, and assets were removed or archived.
- Which app-shell and independent features were preserved.
- The new game's entry point and integration boundary.
- Clean-install and update-install test results, including anything not tested.

**Do not build or publish an APK as part of this handoff note.**

## Current cleanup checkpoint — completed on `claude-today2`

The Game destination has been reduced to a deliberate integration placeholder:

- **Put Entire RPG Game Here**
- **Start from Main Menu.**

The old Home Base, Economy, City, and World Map routes are no longer accepted by Pocket navigation. The Game screen no longer links to any legacy gameplay destination.

The following legacy Game runtime files were deleted from the active branch:
- `review-apk/web/src/economy.js` and `economy.css`
- `review-apk/web/src/home-base.js` and `home-base.css`
- `review-apk/web/src/wardrobe-shop.js`
- `review-apk/test/wardrobe-shop.test.js`
- `review-apk/art/world-archive.px.js`
- `review-apk/art/human-character-base.px.js`
- `review-apk/art/human-appearance-layers.px.js`
- `review-apk/scripts/build-world-assets.mjs`

The app entry file no longer imports or mounts the deleted gameplay modules. **Daily Login remains separate and intact.** Home, Settings, Floating Control, audio infrastructure, access flow, and the Pocket shell are outside this cleanup and must remain intact.

The files under `docs/game/` are retained as documentation/reference only; they are not active Game runtime or assets. Do not restore the removed implementation from Git history. Claude should build the new RPG independently and integrate it into the Game destination, beginning at the new game's own main menu.

No APK was built or published as part of this cleanup.


## Legacy game reference cleanup — completed

The remaining old game design/catalog references were removed from this branch, including the complete `docs/game/` tree and `docs/design/CHARACTER_PIXEL_BASE_EIGHT_DIRECTIONS.md`. These are not to be restored or used as a basis for the replacement. The new game must follow the latest HTML supplied directly in the active Claude session, which is intentionally not stored in this repository.
