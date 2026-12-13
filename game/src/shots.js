// Empat adegan tangkapan dari simulasi asli Lentera Rawa.
import { addRippleRawa, showBannerRawa } from "./state.js";

function placeFishRawa(worldRawa, idxRawa, speciesIdRawa, xRawa, yRawa, angleRawa, litRawa, scaleRawa) {
  const fishRawa = worldRawa.fish[idxRawa];
  fishRawa.speciesId = speciesIdRawa;
  fishRawa.x = xRawa;
  fishRawa.y = yRawa;
  fishRawa.angle = angleRawa;
  fishRawa.lit = litRawa;
  fishRawa.scale = scaleRawa || 1.1;
  fishRawa.wiggle = idxRawa * 1.37 + 0.6;
  return fishRawa;
}

function baseLogRawa(worldRawa) {
  worldRawa.log = { kecil: 6, emas: 2, belut: 1 };
  worldRawa.logValue = 6 * 12 + 2 * 90 + 40;
  worldRawa.score = worldRawa.logValue;
  worldRawa.catches = 9;
  worldRawa.bestCatch = 90;
}

function scatterRawa(worldRawa) {
  placeFishRawa(worldRawa, 1, "kecil", 552, 566, -0.4, 0.78);
  placeFishRawa(worldRawa, 2, "kecil", 838, 556, 2.7, 0.58);
  placeFishRawa(worldRawa, 3, "kecil", 424, 596, 0.25, 0.05);
  placeFishRawa(worldRawa, 4, "emas", 972, 366, 2.9, 0.03);
  placeFishRawa(worldRawa, 5, "kecil", 1052, 544, 3.0, 0.02);
  placeFishRawa(worldRawa, 6, "kecil", 348, 448, 0.1, 0.04);
}

export function stageShotRawa(worldRawa, shotNameRawa) {
  worldRawa.shotFreeze = true;
  worldRawa.time = 12.4;
  baseLogRawa(worldRawa);
  scatterRawa(worldRawa);
  if (shotNameRawa === "cover" || shotNameRawa === "1") stageCoverRawa(worldRawa);
  if (shotNameRawa === "reel" || shotNameRawa === "2") stageReelRawa(worldRawa);
  if (shotNameRawa === "eel" || shotNameRawa === "3") stageEelRawa(worldRawa);
  if (shotNameRawa === "landed" || shotNameRawa === "4") stageLandedRawa(worldRawa);
}

function stageCoverRawa(worldRawa) {
  worldRawa.oil = 82;
  worldRawa.mode = "reel";
  worldRawa.tension = 64;
  worldRawa.holding = true;
  const goldRawa = placeFishRawa(worldRawa, 0, "emas", 716, 478, 2.82, 0.96, 1.32);
  worldRawa.hooked = goldRawa;
  worldRawa.hook.x = 716 + Math.cos(2.82) * 50;
  worldRawa.hook.y = 478 + Math.sin(2.82) * 22 - 6;
  worldRawa.reelDist = 340;
  addRippleRawa(worldRawa, 716, 496, true);
  addRippleRawa(worldRawa, 680, 504, false);
  showBannerRawa(worldRawa, "Kena! Ikan Rawa Emas");
}

function stageReelRawa(worldRawa) {
  worldRawa.oil = 71;
  worldRawa.mode = "reel";
  worldRawa.tension = 80;
  worldRawa.holding = true;
  worldRawa.surgeWarn = 0.4;
  const goldRawa = placeFishRawa(worldRawa, 0, "emas", 598, 428, 2.95, 0.97, 1.42);
  worldRawa.hooked = goldRawa;
  worldRawa.hook.x = 598 + Math.cos(2.95) * 54;
  worldRawa.hook.y = 428 + Math.sin(2.95) * 24 - 6;
  worldRawa.reelDist = 220;
  addRippleRawa(worldRawa, 598, 446, true);
  addRippleRawa(worldRawa, 560, 454, true);
  showBannerRawa(worldRawa, "Senar 80% — siap LEPAS!");
}

function stageEelRawa(worldRawa) {
  worldRawa.oil = 32;
  worldRawa.mode = "bite";
  worldRawa.tension = 0;
  worldRawa.hook.x = 668;
  worldRawa.hook.y = 452;
  const eelRawa = placeFishRawa(worldRawa, 0, "belut", 730, 490, 3.55, 0.92, 1.3);
  worldRawa.biter = eelRawa;
  worldRawa.biteTimer = 0.8;
  placeFishRawa(worldRawa, 4, "emas", 924, 524, 2.8, 0.03);
  addRippleRawa(worldRawa, 668, 458, true);
  showBannerRawa(worldRawa, "Belut Minyak di cahaya!");
}

function stageLandedRawa(worldRawa) {
  worldRawa.oil = 66;
  worldRawa.mode = "landed";
  worldRawa.tension = 18;
  worldRawa.log.emas = 3;
  worldRawa.logValue = 6 * 12 + 3 * 90 + 40;
  worldRawa.score = worldRawa.logValue;
  worldRawa.catches = 10;
  const goldRawa = placeFishRawa(worldRawa, 0, "emas", 428, 252, 2.4, 0.96, 1.4);
  worldRawa.landedFish = goldRawa;
  worldRawa.landedT = 0.45;
  worldRawa.hook.x = 428;
  worldRawa.hook.y = 232;
  addRippleRawa(worldRawa, 470, 330, true);
  showBannerRawa(worldRawa, "+90 koin — Ikan Rawa Emas masuk perahu!");
}
