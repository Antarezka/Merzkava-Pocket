# Skill icon source catalogue
Source: six icon sheets supplied by the project owner (AI-generated art, owner-provided; 23 Nov 2026).
Each icon was circle-cropped (art radius inside the sheet's own ring) and resized to 96x96 RGBA; files here are lossless WebP, one per icon, named `<sheet>_<index>.webp` (row-major).
`catalogue.json` lists every extracted icon and which ones are used in the game (`used_in_game`, skill id -> sheet,index).
Only the used icons ship, packed in `public/game-art/skills/atlas.webp` with `src/game/art/skill_atlas.js` (index by skill id).
Class icons (`class.*`) are PLACEHOLDERS: the owner will replace them with their own class art.
Regenerate the atlas by editing the mapping and re-running the build script kept with the session notes.
