# Dedicated RPG CRI ADX bank

This directory is reserved for **RPG-only** ADX assets. The Pocket vinyl/library bank
remains separate under `assets/cri-audio/`; do not copy Pocket official themes into
this directory or map them as RPG tracks.

## Required BGM filenames

| Game track key | Required ADX asset | Intended use |
|---|---|---|
| `menu` | `menu.adx` | RPG Main Menu |
| `beatmap1` | `beatmap1.adx` | Rhythm event track 1 |
| `beatmap2` | `beatmap2.adx` | Rhythm event track 2 |
| `beatmap3` | `beatmap3.adx` | Rhythm event track 3 |
| `beatmap4` | `beatmap4.adx` | Rhythm event track 4 |
| `beatmap5` | `beatmap5.adx` | Rhythm event track 5 |
| `day` | `day.adx` | Day / in-game exploration BGM |

The approved day track is the owner-supplied **The_Unfortunate_Sleeping_God.mp3**
from decision D-021, which replaces the earlier day BGM. Convert that source to
CRI-compatible ADX and name the resulting file `day.adx` before packaging.

## RPG cue assets

The native RPG SFX adapter looks for one-shot files named after their cue IDs,
for example `tap.adx`, `ok.adx`, `no.adx`, `tick.adx`, `thud.adx`,
`coin.adx`, `sound_pressure.adx`, and `guanghuang_show_start_up.adx`.
Footsteps use IDs beginning with `footstep-` or `footstep_`.

## Source and packaging status (30 Nov 2026)

The V20 inventory records a seven-track BGM ZIP, the day MP3, and the two WAV
cues as owner-supplied assets. Those source archives/audio files are not present
in this branch's working tree at the time this bank contract was added, and no
conversion is claimed here. Add only the actual owner-supplied/approved converted
assets. The runtime warns when the bank is absent and reports a missing asset for
a requested track or cue; it does not substitute Pocket vinyl music.

The shared CRI native player allocation is 18 total channels: Pocket uses 0–5;
RPG has twelve dedicated player channels 6–17 (music, UI, combat, world,
footsteps, ambience, skill, weapon, creature, voice, environment, cinematic).
The two audio domains do not share a CRI player slot.
