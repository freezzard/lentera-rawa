// Satu aksi tarik-tahan-lepas: tahan menggulung, lepas meredakan senar.
import { ROD_TIP, LIGHT_CENTER } from "./palette.js";
import { clampRawa, distRawa, easeOutRawa } from "./rng.js";
import { speciesByIdRawa } from "./species.js";
import { addRippleRawa, addSplashRawa, showBannerRawa, OIL_DRAIN_PER_SEC } from "./state.js";
import { nearestBiterRawa } from "./fishai.js";

export function updateWorldRawa(worldRawa, dtRawa) {
  worldRawa.time += dtRawa;
  if (worldRawa.bannerT > 0) worldRawa.bannerT -= dtRawa;
  if (!worldRawa.over) worldRawa.oil = clampRawa(worldRawa.oil - OIL_DRAIN_PER_SEC * dtRawa, 0, 100);
  if (worldRawa.oil <= 0 && !worldRawa.over) {
    worldRawa.over = true;
    worldRawa.mode = "over";
    showBannerRawa(worldRawa, "Minyak habis. Malam selesai.");
  }
  updateRipplesRawa(worldRawa, dtRawa);
  if (worldRawa.mode === "cast") updateCastRawa(worldRawa, dtRawa);
  if (worldRawa.mode === "wait") updateWaitRawa(worldRawa, dtRawa);
  if (worldRawa.mode === "bite") updateBiteRawa(worldRawa, dtRawa);
  if (worldRawa.mode === "reel") updateReelRawa(worldRawa, dtRawa);
  if (worldRawa.mode === "landed") updateLandedRawa(worldRawa, dtRawa);
  if (worldRawa.mode === "snapped") updateSnappedRawa(worldRawa, dtRawa);
  worldRawa.pressEdge = false;
  worldRawa.releaseEdge = false;
}

function updateRipplesRawa(worldRawa, dtRawa) {
  for (const rippleRawa of worldRawa.ripples) {
    rippleRawa.r += dtRawa * (rippleRawa.big ? 66 : 42);
    rippleRawa.alpha -= dtRawa * 0.75;
  }
  worldRawa.ripples = worldRawa.ripples.filter((rippleRawa) => rippleRawa.alpha > 0.02);
  for (const dropRawa of worldRawa.splashes) {
    dropRawa.x += dropRawa.vx * dtRawa;
    dropRawa.y += dropRawa.vy * dtRawa;
    dropRawa.vy += 520 * dtRawa;
    dropRawa.life -= dtRawa;
  }
  worldRawa.splashes = worldRawa.splashes.filter((dropRawa) => dropRawa.life > 0);
}

export function startCastRawa(worldRawa) {
  worldRawa.mode = "cast";
  worldRawa.castT = 0;
  worldRawa.castFrom = { x: ROD_TIP.x, y: ROD_TIP.y };
  worldRawa.castTo = { x: worldRawa.aim.x, y: worldRawa.aim.y };
  worldRawa.tension = 0;
}

function updateCastRawa(worldRawa, dtRawa) {
  worldRawa.castT += dtRawa / 0.72;
  const fracRawa = clampRawa(worldRawa.castT, 0, 1);
  const arcRawa = Math.sin(fracRawa * Math.PI) * 150;
  worldRawa.hook.x = worldRawa.castFrom.x + (worldRawa.castTo.x - worldRawa.castFrom.x) * fracRawa;
  worldRawa.hook.y = worldRawa.castFrom.y + (worldRawa.castTo.y - worldRawa.castFrom.y) * fracRawa - arcRawa;
  if (fracRawa >= 1) {
    worldRawa.mode = "wait";
    worldRawa.waitTimer = 0;
    addRippleRawa(worldRawa, worldRawa.hook.x, worldRawa.hook.y, true);
    addSplashRawa(worldRawa, worldRawa.hook.x, worldRawa.hook.y, 10);
  }
}

function updateWaitRawa(worldRawa, dtRawa) {
  worldRawa.waitTimer += dtRawa;
  worldRawa.hook.y += Math.sin(worldRawa.time * 2.4) * dtRawa * 5;
  if (worldRawa.rng.chance(dtRawa * 1.6)) addRippleRawa(worldRawa, worldRawa.hook.x, worldRawa.hook.y, false);
  const candidateRawa = nearestBiterRawa(worldRawa);
  if (candidateRawa && worldRawa.waitTimer > 1.1 && candidateRawa.interest > 0.45) {
    worldRawa.biter = candidateRawa;
    worldRawa.mode = "bite";
    worldRawa.biteTimer = 0.95;
    addRippleRawa(worldRawa, worldRawa.hook.x, worldRawa.hook.y, true);
    addSplashRawa(worldRawa, worldRawa.hook.x, worldRawa.hook.y, 14);
  }
  if (worldRawa.pressEdge) {
    worldRawa.mode = "aim";
    worldRawa.hook = { x: ROD_TIP.x, y: ROD_TIP.y, vx: 0, vy: 0 };
  }
}

function updateBiteRawa(worldRawa, dtRawa) {
  worldRawa.biteTimer -= dtRawa;
  const biterRawa = worldRawa.biter;
  if (biterRawa) {
    biterRawa.x += (worldRawa.hook.x - biterRawa.x) * clampRawa(dtRawa * 7, 0, 1);
    biterRawa.y += (worldRawa.hook.y + 16 - biterRawa.y) * clampRawa(dtRawa * 7, 0, 1);
    biterRawa.angle = Math.atan2(worldRawa.hook.y - biterRawa.y, worldRawa.hook.x - biterRawa.x);
  }
  if (worldRawa.pressEdge && biterRawa) {
    worldRawa.hooked = biterRawa;
    worldRawa.biter = null;
    worldRawa.mode = "reel";
    worldRawa.tension = 26;
    worldRawa.reelDist = distRawa(biterRawa.x, biterRawa.y, ROD_TIP.x, ROD_TIP.y);
    worldRawa.surgeNext = worldRawa.rng.range(1.2, 2.2);
    worldRawa.surgeWarn = 0;
    worldRawa.surgeActive = 0;
    addSplashRawa(worldRawa, biterRawa.x, biterRawa.y, 18);
    showBannerRawa(worldRawa, `Kena! ${speciesByIdRawa(biterRawa.speciesId).name}`);
    return;
  }
  if (worldRawa.biteTimer <= 0) {
    if (biterRawa) biterRawa.fleeT = 1.6;
    worldRawa.biter = null;
    worldRawa.mode = "wait";
    worldRawa.waitTimer = 0;
    showBannerRawa(worldRawa, "Lepas! Ikan kabur.");
  }
}

function updateReelRawa(worldRawa, dtRawa) {
  const fishRawa = worldRawa.hooked;
  if (!fishRawa) {
    worldRawa.mode = "aim";
    return;
  }
  const speciesRawa = speciesByIdRawa(fishRawa.speciesId);
  worldRawa.surgeNext -= dtRawa;
  if (worldRawa.surgeNext <= 0.55 && worldRawa.surgeWarn <= 0 && worldRawa.surgeActive <= 0) {
    worldRawa.surgeWarn = 0.55;
  }
  if (worldRawa.surgeWarn > 0) {
    worldRawa.surgeWarn -= dtRawa;
    if (worldRawa.surgeWarn <= 0) worldRawa.surgeActive = worldRawa.rng.range(0.7, 1.1);
  }
  if (worldRawa.surgeActive > 0) {
    worldRawa.surgeActive -= dtRawa;
    if (worldRawa.surgeActive <= 0) {
      const spanRawa = speciesRawa.surgeEvery;
      worldRawa.surgeNext = worldRawa.rng.range(spanRawa[0], spanRawa[1]);
    }
  }
  const surgingRawa = worldRawa.surgeActive > 0;
  if (worldRawa.holding) {
    worldRawa.reelDist -= dtRawa * (surgingRawa ? 26 : 118);
    const rateRawa = speciesRawa.tensionRate * (surgingRawa ? 3.1 : 1);
    worldRawa.tension = clampRawa(worldRawa.tension + rateRawa * dtRawa, 0, 112);
  }
  if (!worldRawa.holding) {
    worldRawa.reelDist += dtRawa * speciesRawa.pull * (surgingRawa ? 74 : 30);
    worldRawa.tension = clampRawa(worldRawa.tension - dtRawa * 46, 4, 112);
  }
  const boatPointRawa = { x: 392, y: 300 };
  const awayAngleRawa = Math.atan2(fishRawa.y - boatPointRawa.y, fishRawa.x - boatPointRawa.x);
  const swayRawa = Math.sin(worldRawa.time * (surgingRawa ? 11 : 5)) * (surgingRawa ? 30 : 14);
  fishRawa.x = boatPointRawa.x + Math.cos(awayAngleRawa) * worldRawa.reelDist;
  fishRawa.y = boatPointRawa.y + Math.sin(awayAngleRawa) * worldRawa.reelDist + swayRawa * dtRawa * 8;
  fishRawa.y = clampRawa(fishRawa.y, 292, 676);
  fishRawa.angle = awayAngleRawa + Math.PI + Math.sin(worldRawa.time * 9) * 0.24;
  worldRawa.hook.x = fishRawa.x - Math.cos(fishRawa.angle) * speciesRawa.length * 0.42;
  worldRawa.hook.y = fishRawa.y - 8;
  if (worldRawa.rng.chance(dtRawa * 7)) addRippleRawa(worldRawa, fishRawa.x, fishRawa.y + 12, surgingRawa);
  if (worldRawa.tension >= 100) {
    worldRawa.mode = "snapped";
    worldRawa.landedT = 0;
    fishRawa.fleeT = 2.4;
    worldRawa.hooked = null;
    addSplashRawa(worldRawa, fishRawa.x, fishRawa.y, 22);
    showBannerRawa(worldRawa, "Senar putus! Terlalu tegang.");
    return;
  }
  if (worldRawa.reelDist <= 92) {
    landFishRawa(worldRawa, fishRawa);
  }
}

function landFishRawa(worldRawa, fishRawa) {
  const speciesRawa = speciesByIdRawa(fishRawa.speciesId);
  worldRawa.mode = "landed";
  worldRawa.landedFish = fishRawa;
  worldRawa.landedT = 0;
  worldRawa.hooked = null;
  worldRawa.catches += 1;
  worldRawa.log[speciesRawa.id] += 1;
  worldRawa.logValue += speciesRawa.value;
  worldRawa.score = worldRawa.logValue;
  worldRawa.bestCatch = Math.max(worldRawa.bestCatch, speciesRawa.value);
  if (speciesRawa.oilBonus > 0) {
    worldRawa.oil = clampRawa(worldRawa.oil + speciesRawa.oilBonus, 0, 100);
    showBannerRawa(worldRawa, `+${speciesRawa.value} koin ${speciesRawa.name} — minyak +15%`);
  }
  if (speciesRawa.oilBonus <= 0) {
    showBannerRawa(worldRawa, `+${speciesRawa.value} koin — ${speciesRawa.name} masuk perahu!`);
  }
  addSplashRawa(worldRawa, fishRawa.x, fishRawa.y, 20);
}

function updateLandedRawa(worldRawa, dtRawa) {
  worldRawa.landedT += dtRawa / 0.85;
  const fishRawa = worldRawa.landedFish;
  if (fishRawa) {
    const fracRawa = easeOutRawa(worldRawa.landedT);
    fishRawa.x = fishRawa.x + (268 - fishRawa.x) * clampRawa(dtRawa * 5.2, 0, 1);
    fishRawa.y = fishRawa.y + (238 - Math.sin(fracRawa * Math.PI) * 130 - fishRawa.y) * clampRawa(dtRawa * 5.2, 0, 1);
    fishRawa.angle += dtRawa * 7;
    worldRawa.hook.x = fishRawa.x;
    worldRawa.hook.y = fishRawa.y - 14;
  }
  worldRawa.tension = clampRawa(worldRawa.tension - dtRawa * 90, 0, 100);
  if (worldRawa.landedT >= 1) {
    worldRawa.fish = worldRawa.fish.filter((fRawa) => fRawa !== fishRawa);
    worldRawa.landedFish = null;
    worldRawa.mode = "aim";
    worldRawa.hook = { x: ROD_TIP.x, y: ROD_TIP.y, vx: 0, vy: 0 };
  }
}

function updateSnappedRawa(worldRawa, dtRawa) {
  worldRawa.landedT += dtRawa;
  worldRawa.tension = 0;
  if (worldRawa.landedT > 1.1) {
    worldRawa.mode = "aim";
    worldRawa.hook = { x: ROD_TIP.x, y: ROD_TIP.y, vx: 0, vy: 0 };
  }
}

export function promptForModeRawa(worldRawa) {
  if (worldRawa.mode === "aim") return "Arahkan ke cahaya — KLIK / SPASI untuk melempar kail";
  if (worldRawa.mode === "cast") return "Kail meluncur ke lingkaran cahaya...";
  if (worldRawa.mode === "wait") return "Ikan hanya datang ke cahaya. Tunggu gigitan...";
  if (worldRawa.mode === "bite") return "GIGIT! Tekan TAHAN sekarang!";
  if (worldRawa.mode === "reel" && worldRawa.surgeWarn > 0) return "Ikan mau melawan — siap LEPAS!";
  if (worldRawa.mode === "reel" && worldRawa.surgeActive > 0) return "LEPAS! Ikan melawan, senar mau putus!";
  if (worldRawa.mode === "reel") return "TAHAN untuk menggulung — LEPAS saat ikan melawan";
  if (worldRawa.mode === "landed") return "Tangkapan masuk perahu!";
  if (worldRawa.mode === "snapped") return "Senar putus. Lempar lagi.";
  if (worldRawa.mode === "over") return "Tekan R untuk malam baru";
  return "";
}

export function lightCenterForReelRawa() {
  return LIGHT_CENTER;
}
