// RPG audio adapter — uses Pocket's one native CRI audio runtime.
// Game BGM uses the seven bundled official theme tracks. The web layer never creates
// an Audio element or a second playback engine.
const nb = () => (typeof window !== "undefined" ? window.PocketNative : null) || null;
const call = (name, ...args) => {
  try {
    const native = nb();
    const fn = native && native[name];
    return typeof fn === "function" ? fn.apply(native, args) : undefined;
  } catch {
    return undefined;
  }
};
const announce = (active) => {
  try {
    window.dispatchEvent(new CustomEvent("merzkava:game-audio", { detail: { active } }));
  } catch {}
};
const storedVolume = (key, fallback) => {
  try {
    const value = Number(globalThis.localStorage?.getItem(key));
    return Number.isFinite(value) ? Math.max(0, Math.min(100, Math.round(value))) : fallback;
  } catch {
    return fallback;
  }
};

export const GAME_BGM_TRACKS = Object.freeze({
  menu: "officialtheme1",
  beatmap1: "officialtheme2",
  beatmap2: "officialtheme3",
  beatmap3: "officialtheme4",
  beatmap4: "officialtheme5",
  beatmap5: "officialtheme6",
  day: "officialtheme7"
});

export const gameAudioNative = () => typeof nb()?.criPlayTrack === "function";

/**
 * Game cue requests use Pocket's existing CRI effect entry point.
 * The current Pocket bank does not yet contain the RPG-specific tap/coin/Pressure/
 * Guanghuan cue assets, so those IDs remain silent until their ADX assets are added.
 */
export function createAudio(getOpts) {
  let dead = false;
  const pocketEffectsVolume = storedVolume("mp-audio-effects-volume", 76);
  const vol = () => Math.max(0, Math.min(1, (getOpts().sfx ?? 80) / 100));
  const cue = (name) => () => {
    const volume = vol();
    if (dead || volume <= 0) return false;
    call("criSetVolume", "effects", Math.round(volume * 100));
    return call("criPlayEffect", name) === true;
  };

  return {
    tap: cue("tap"),
    ok: cue("ok"),
    no: cue("no"),
    tick: cue("tick"),
    thud: cue("thud"),
    coin: cue("coin"),
    pressure: cue("sound_pressure"),
    guanghuan: cue("guanghuang_show_start_up"),
    music() {},
    refresh() {},
    destroy() {
      if (dead) return;
      dead = true;
      call("criSetVolume", "effects", pocketEffectsVolume);
    }
  };
}

/**
 * RPG BGM runs through Pocket's shared CRI music channel.
 * The native runtime owns decoding, playback position, pause/resume and looping.
 */
export function createMusic({ base, getOpts }) {
  const asset = (file) => `${base}game-data/${file}`; // beat charts remain JSON assets
  const MAX = 0.9;
  const pocketMusicVolume = storedVolume("mp-audio-music-volume", 68);
  let name = null;
  let want = null;
  let wantFrom = 0;
  let dead = false;
  let duck = 1;
  let floor = 0;
  let from = 0;
  let t0 = 0;
  let playing = false;
  let hidden = false;

  const vol = () => Math.max(floor, Math.min(1, (getOpts().music ?? 55) / 100)) * MAX * duck;
  const applyVolume = () => call("criSetVolume", "music", Math.round(vol() * 100));
  const handle = {
    get paused() { return !playing || hidden; },
    get readyState() { return playing ? 4 : 0; },
    get currentTime() {
      const ms = call("criGetMusicPositionMs");
      if (typeof ms === "number" && Number.isFinite(ms) && ms >= 0) return ms / 1000;
      return from + (playing ? (performance.now() - t0) / 1000 : 0);
    }
  };
  const onMode = (event) => {
    const bubble = event.detail?.mode === "bubble";
    if (bubble === hidden) return;
    hidden = bubble;
    call("criPauseMusic", hidden);
  };

  window.addEventListener("pocket:render-mode", onMode);
  announce(true);

  const controller = {
    asset,
    play(trackName, options = {}) {
      if (dead) return null;
      const trackId = GAME_BGM_TRACKS[trackName];
      if (!trackId) return null;

      floor = Number.isFinite(Number(options.floor))
        ? Math.max(0, Math.min(1, Number(options.floor)))
        : 0;
      const requestedFrom = Math.max(0, Number(options.from) || 0);
      if (name === trackName && playing && options.loop !== false && options.restart !== true) {
        this.refresh();
        return handle;
      }

      name = trackName;
      want = trackName;
      wantFrom = requestedFrom;
      from = requestedFrom;
      t0 = performance.now();

      if (vol() <= 0) {
        playing = false;
        call("criStopMusic");
        return null;
      }

      // Clear a paused vinyl session before starting the RPG track.
      call("criPauseMusic", false);
      applyVolume();
      const accepted = requestedFrom > 0
        ? call("criPlayTrackFrom", trackId, Math.round(requestedFrom * 1000))
        : call("criPlayTrack", trackId);
      if (accepted !== true) {
        playing = false;
        return null;
      }

      want = null;
      wantFrom = 0;
      playing = true;
      return handle;
    },
    stop() {
      playing = false;
      want = null;
      wantFrom = 0;
      name = null;
      call("criStopMusic");
    },
    refresh() {
      if (dead) return;
      if (vol() <= 0) {
        if (playing) {
          want = name;
          wantFrom = handle.currentTime;
          playing = false;
          call("criStopMusic");
        }
        return;
      }
      applyVolume();
      if (!playing && want) {
        const nextName = want;
        const nextFrom = wantFrom;
        want = null;
        wantFrom = 0;
        this.play(nextName, { from: nextFrom, restart: true });
      }
    },
    mood(value) {
      const next = Number(value);
      duck = Number.isFinite(next) ? Math.max(0, Math.min(1, next)) : 1;
      if (playing) applyVolume();
    },
    destroy() {
      if (dead) return;
      dead = true;
      playing = false;
      want = null;
      window.removeEventListener("pocket:render-mode", onMode);
      call("criStopMusic");
      call("criSetVolume", "music", pocketMusicVolume);
      announce(false);
    }
  };

  return controller;
}
