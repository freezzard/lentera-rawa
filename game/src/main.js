// Lentera Rawa: lempar kail ke cahaya, tahan-lepas melawan ikan.
import { createWorldRawa } from "./state.js";
import { updateFishRawa } from "./fishai.js";
import { updateWorldRawa } from "./reeling.js";
import { drawBackdropRawa, drawRipplesRawa } from "./water.js";
import { drawAllFishRawa } from "./fishdraw.js";
import { drawBoatSceneRawa } from "./boatdraw.js";
import { drawHudRawa } from "./hud.js";
import { attachInputRawa } from "./input.js";
import { stageShotRawa } from "./shots.js";

const canvasRawa = document.getElementById("rawaCanvas");
const ctxRawa = canvasRawa.getContext("2d");
const paramsRawa = new URLSearchParams(window.location.search);
const seedRawa = Number(paramsRawa.get("seed") || 20261213);
const shotRawa = paramsRawa.get("shot");
const worldRefRawa = { current: createWorldRawa(seedRawa) };
if (shotRawa) stageShotRawa(worldRefRawa.current, shotRawa);
if (paramsRawa.get("help") === "1") worldRefRawa.current.showHelp = true;

function restartRawa() {
  worldRefRawa.current = createWorldRawa(seedRawa + Math.floor(Math.random() * 100000));
}
attachInputRawa(canvasRawa, worldRefRawa, restartRawa);

document.addEventListener("visibilitychange", () => {
  if (document.hidden && !worldRefRawa.current.shotFreeze) {
    worldRefRawa.current.paused = true;
  }
});

function renderRawa() {
  const worldRawa = worldRefRawa.current;
  drawBackdropRawa(ctxRawa, worldRawa);
  drawRipplesRawa(ctxRawa, worldRawa);
  drawAllFishRawa(ctxRawa, worldRawa);
  drawBoatSceneRawa(ctxRawa, worldRawa);
  drawHudRawa(ctxRawa, worldRawa);
}

let lastStampRawa = performance.now();
function frameRawa(stampRawa) {
  const worldRawa = worldRefRawa.current;
  const dtRawa = Math.min(0.05, Math.max(0, (stampRawa - lastStampRawa) / 1000));
  lastStampRawa = stampRawa;
  if (!worldRawa.shotFreeze && !worldRawa.paused) {
    updateWorldRawa(worldRawa, dtRawa);
    updateFishRawa(worldRawa, dtRawa);
  }
  renderRawa();
  requestAnimationFrame(frameRawa);
}
requestAnimationFrame(frameRawa);

window.__lenteraRawa = {
  get world() { return worldRefRawa.current; },
  restart: restartRawa,
  render: renderRawa,
};
