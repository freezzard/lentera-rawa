// Empat adegan tangkapan dari simulasi asli Lentera Rawa.
import { addRippleRawa, showBannerRawa } from "./state.js";

function placeFishRawa(worldRawa, idxRawa, speciesIdRawa, xRawa, yRawa, angleRawa, litRawa) {
  const fishRawa = worldRawa.fish[idxRawa];
  fishRawa.speciesId = speciesIdRawa;
  fishRawa.x = xRawa;
  fishRawa.y = yRawa;
  fishRawa.angle = angleRawa;
  fishRawa.lit = litRawa;
  fishRawa.scale = 1.08;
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
  placeFishRawa(worldRawa, 1, "kecil", 560, 560, -0.4, 0.75);
  placeFishRawa(worldRawa, 2, "kecil", 830, 560, 2.7, 0.55);
  placeFishRawa(worldRawa, 3, "kecil", 430, 592, 0.25, 0.06);
  placeFishRawa(worldRawa, 4, "emas", 968, 372, 2.9, 0.04);
  placeFishRawa(worldRawa, 5, "kecil", 1046, 540, 3.0, 0.02);
  placeFishRawa(worldRawa, 6, "kecil", 352, 452, 0.1, 0.05);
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
  const goldRawa = placeFishRawa(worldRawa, 0, "emas", 716, 478, 2.82, 0.95);
  worldRawa.hooked = goldRawa;
  worldRawa.hook.x = 716 - Math.cos(2.82) * 38;
  worldRawa.hook.y = 468;
  worldRawa.reelDist = 340;
  addRippleRawa(worldRawa, 716, 492, true);
  addRippleRawa(worldRawa, 680, 500, false);
  showBannerRawa(worldRawa, "Kena! Ikan Rawa Emas");
}

function stageReelRawa(worldRawa) {
  worldRawa.oil = 71;
  worldRawa.mode = "reel";
  worldRawa.tension = 80;
  worldRawa.holding = true;
  worldRawa.surgeWarn = 0.4;
  const goldRawa = placeFishRawa(worldRawa, 0, "emas", 598, 428, 2.95, 0.97);
  worldRawa.hooked = goldRawa;
  worldRawa.hook.x = 598 - Math.cos(2.95) * 38;
  worldRawa.hook.y = 418;
  worldRawa.reelDist = 220;
  addRippleRawa(worldRawa, 598, 444, true);
  addRippleRawa(worldRawa, 560, 452, true);
}

function stageEelRawa(worldRawa) {
  worldRawa.oil = 32;
  worldRawa.mode = "bite";
  worldRawa.tension = 0;
  worldRawa.hook.x = 668;
  worldRawa.hook.y = 452;
  const eelRawa = placeFishRawa(worldRawa, 0, "belut", 724, 486, 3.55, 0.9);
  worldRawa.biter = eelRawa;
  worldRawa.biteTimer = 0.8;
  placeFishRawa(worldRawa, 4, "emas", 920, 520, 2.8, 0.03);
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
  const goldRawa = placeFishRawa(worldRawa, 0, "emas", 428, 252, 2.4, 0.95);
  worldRawa.landedFish = goldRawa;
  worldRawa.landedT = 0.45;
  worldRawa.hook.x = 428;
  worldRawa.hook.y = 232;
  addRippleRawa(worldRawa, 470, 330, true);
  showBannerRawa(worldRawa, "+90 koin — Ikan Rawa Emas masuk perahu!");
}
