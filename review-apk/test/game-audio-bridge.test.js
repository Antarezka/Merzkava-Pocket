import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const gameAudioSource = readFileSync(new URL("../web/src/game/game-audio.js", import.meta.url), "utf8");
const mainSource = readFileSync(new URL("../web/src/main.js", import.meta.url), "utf8");
const bridgeSource = readFileSync(new URL("../app/src/main/java/com/merzkava/pocket/review/PocketNativeBridge.java", import.meta.url), "utf8");
const runtimeSource = readFileSync(new URL("../app/src/main/java/com/merzkava/pocket/review/PocketCriAudioRuntime.java", import.meta.url), "utf8");
const buildWorkflowSource = readFileSync(new URL("../../.github/workflows/pocket-design-review-apk.yml", import.meta.url), "utf8");

test("RPG BGM uses the seven packaged native CRI theme IDs", async () => {
  const { GAME_BGM_TRACKS, gameAudioNative } = await import("../web/src/game/game-audio.js?track-map-test");
  assert.deepEqual(GAME_BGM_TRACKS, {
    menu: "officialtheme1",
    beatmap1: "officialtheme2",
    beatmap2: "officialtheme3",
    beatmap3: "officialtheme4",
    beatmap4: "officialtheme5",
    beatmap5: "officialtheme6",
    day: "officialtheme7"
  });
  assert.match(runtimeSource, /BUILT_IN\.put\("officialtheme1", "merzkava-official-theme-1\.adx"\)/);
  assert.match(runtimeSource, /BUILT_IN\.put\("officialtheme7", "merzkava-official-theme-7\.adx"\)/);
  assert.match(buildWorkflowSource, /copy_official_theme \"\$number\"/);
  assert.match(buildWorkflowSource, /for number in 1 2 3 4 5 6 7/);
  assert.equal(typeof gameAudioNative, "function");
});

test("RPG adapter calls the exact Pocket bridge API, not nonexistent criGame methods", () => {
  for (const method of ["criPlayTrack", "criPlayTrackFrom", "criPlayTrackPaused", "criPlayTrackPausedFrom", "criGetMusicPositionMs",
    "criPauseMusic", "criStopMusic", "criSetVolume", "criPlayEffect"]) {
    assert.ok(bridgeSource.includes(method), `PocketNativeBridge must expose ${method}`);
  }
  assert.doesNotMatch(gameAudioSource, /criGame(?:Play|Sfx|TimeMs|Pause|Stop|Enter|Exit|Volume)/);
  assert.match(gameAudioSource, /call\("criPlayTrack", trackId\)/);
  assert.match(gameAudioSource, /call\("criGetMusicPositionMs"\)/);
  assert.match(runtimeSource, /public boolean playTrackFrom\(String trackId, long startTimeMs\)/);
  assert.match(runtimeSource, /public boolean playTrackPaused\(String trackId\)/);
  assert.match(runtimeSource, /public long getMusicPositionMs\(\)/);
});

test("RPG owns the shared CRI channel while active and Pocket vinyl is restored on exit", () => {
  assert.match(mainSource, /window\.addEventListener\("merzkava:game-audio"/);
  assert.match(mainSource, /audioDirector\.stop\(\);\s*audioDirector\.updateNativeState\("music", "idle"\)/);
  assert.match(mainSource, /if \(!rpgAudioActive\)\s*\{\s*audioDirector\.updateNativeState/);
  assert.match(mainSource, /if \(previous\.wasPlaying\)\s*\{\s*audioDirector\.startPlayback\(\)/);
  assert.match(mainSource, /native\.criPlayTrackPaused\(previous\.track\)/);
  assert.match(gameAudioSource, /call\("criSetVolume", "music", pocketMusicVolume\)/);
  assert.match(gameAudioSource, /announce\(false\)/);
});

test("Game audio adapter dispatches to CRI and tracks native playback time", async () => {
  const originalWindow = globalThis.window;
  const originalCustomEvent = globalThis.CustomEvent;
  const originalLocalStorage = globalThis.localStorage;
  const listeners = new Map();
  const calls = [];
  const native = {
    criPlayTrack(id) { calls.push(["play", id]); return true; },
    criPlayTrackFrom(id, startMs) { calls.push(["playFrom", id, startMs]); return true; },
    criPlayTrackPaused(id) { calls.push(["playPaused", id]); return true; },
    criGetMusicPositionMs() { return 12345; },
    criPauseMusic(paused) { calls.push(["pause", paused]); return true; },
    criStopMusic() { calls.push(["stop"]); return true; },
    criSetVolume(channel, value) { calls.push(["volume", channel, value]); },
    criPlayEffect(id) { calls.push(["effect", id]); return true; }
  };
  globalThis.CustomEvent = class CustomEvent {
    constructor(type, options = {}) { this.type = type; this.detail = options.detail; }
  };
  globalThis.localStorage = { getItem() { return null; } };
  globalThis.window = {
    PocketNative: native,
    addEventListener(type, callback) {
      const set = listeners.get(type) || new Set();
      set.add(callback);
      listeners.set(type, set);
    },
    removeEventListener(type, callback) {
      listeners.get(type)?.delete(callback);
    },
    dispatchEvent(event) {
      for (const callback of listeners.get(event.type) || []) callback(event);
      return true;
    }
  };

  try {
    const { createAudio, createMusic, gameAudioNative } =
      await import("../web/src/game/game-audio.js?adapter-runtime-test");
    assert.equal(gameAudioNative(), true);

    const music = createMusic({ base: "/", getOpts: () => ({ music: 50 }) });
    assert.ok(calls.some(call => call[0] === "volume" && call[1] === "music"));
    const menuHandle = music.play("menu");
    assert.ok(menuHandle);
    assert.ok(calls.some(call => call[0] === "play" && call[1] === "officialtheme1"));
    assert.equal(menuHandle.currentTime, 12.345);

    music.play("day");
    assert.ok(calls.some(call => call[0] === "play" && call[1] === "officialtheme7"));
    music.play("beatmap3", { from: 4.5 });
    assert.ok(calls.some(call => call[0] === "playFrom" && call[1] === "officialtheme4" && call[2] === 4500));

    window.dispatchEvent(new CustomEvent("pocket:render-mode", { detail: { mode: "bubble" } }));
    assert.ok(calls.some(call => call[0] === "pause" && call[1] === true));
    music.mood(0.65);
    assert.ok(calls.some(call => call[0] === "volume" && call[1] === "music" && call[2] < 50));

    const audio = createAudio(() => ({ sfx: 60 }));
    audio.tap();
    assert.ok(calls.some(call => call[0] === "effect" && call[1] === "tap"));
    assert.ok(calls.some(call => call[0] === "volume" && call[1] === "effects" && call[2] === 60));
    audio.destroy();
    music.destroy();
    assert.ok(calls.some(call => call[0] === "stop"));
    assert.ok(calls.some(call => call[0] === "volume" && call[1] === "music" && call[2] === 68));
    assert.equal(listeners.get("pocket:render-mode")?.size || 0, 0);
  } finally {
    if (originalWindow === undefined) delete globalThis.window;
    else globalThis.window = originalWindow;
    if (originalCustomEvent === undefined) delete globalThis.CustomEvent;
    else globalThis.CustomEvent = originalCustomEvent;
    if (originalLocalStorage === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = originalLocalStorage;
  }
});
