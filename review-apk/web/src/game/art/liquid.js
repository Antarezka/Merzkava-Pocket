// V20-VFX-03 (owner 6 Dec 2026): the LEGACY water renderer (art/water.js bake + animate.drawWater: streaks, glints, ripple slots, foam, lily pads) is DELETED.
// This file is the single seam for the replacement. Until the new water frames exist it draws a flat, obviously-placeholder fill on the water mask
// (one batched path, no animation) so maps, collision, shorelines and the stress tests keep running.
//
// Replacement pipeline (owner order, nothing later starts before the earlier gate passes):
//   1. author the water frame sets with the PixelLab pixel / VFX tools (river current, pond, ripple rings, shoreline foam, glints, wake, waterfall) from the reference videos
//   2. render them in the game and compare against the reference until they match            (gate: match)
//   3. stress test the new water at 60 and 300 mobs; choose the batching / WebGL method      (gate: perf)
//   4. remap the areas to the size floors of World Geography section 19; apply the passed method
export const LIQUID = { status: "placeholder", source: "none" };

/** @param {CanvasRenderingContext2D} c world-space context  @param world area world (tiles, cols, rows, tile, waterTypes)  @param {number} time  @param view {x0,y0,x1,y1} */
export function drawLiquid(c, world, time, view) {
  const T = world.tile, cols = world.cols, rows = world.rows, tiles = world.tiles, W = world.waterTypes; if (!W || !tiles) return;
  const c0 = Math.max(0, Math.floor(view.x0 / T)), c1 = Math.min(cols - 1, Math.floor(view.x1 / T)), r0 = Math.max(0, Math.floor(view.y0 / T)), r1 = Math.min(rows - 1, Math.floor(view.y1 / T));
  c.fillStyle = "#2f7f8c"; c.beginPath();
  for (let r = r0; r <= r1; r++) for (let cc = c0; cc <= c1; cc++) if (W.includes(tiles[r * cols + cc])) c.rect(cc * T, r * T, T, T);
  c.fill();
}
