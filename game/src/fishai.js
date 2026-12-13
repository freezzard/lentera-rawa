// Perilaku ikan rawa: di gelap hanya siluet, di cahaya mendekati umpan.
import { LIGHT_CENTER } from "./palette.js";
import { clampRawa, distRawa, angleLerpRawa } from "./rng.js";
import { speciesByIdRawa } from "./species.js";
import { litFactorRawa, spawnFishRawa, FISH_TARGET_COUNT } from "./state.js";

export function updateFishRawa(worldRawa, dtRawa) {
  const rngRawa = worldRawa.rng;
  for (const fishRawa of worldRawa.fish) {
    fishRawa.wiggle += dtRawa * (6 + fishRawa.speed * 0.03);
    fishRawa.lit = litFactorRawa(worldRawa, fishRawa.x, fishRawa.y);
    if (fishRawa === worldRawa.hooked) continue;
    if (fishRawa === worldRawa.landedFish) continue;
    let targetAngleRawa = fishRawa.angle;
    let speedNowRawa = fishRawa.speed;
    if (fishRawa.fleeT > 0) {
      fishRawa.fleeT -= dtRawa;
      speedNowRawa = fishRawa.speed * 2.6;
      targetAngleRawa = Math.atan2(fishRawa.y - worldRawa.hook.y, fishRawa.x - worldRawa.hook.x);
    }
    const hookInLightRawa = litFactorRawa(worldRawa, worldRawa.hook.x, worldRawa.hook.y) > 0.08;
    const waitingRawa = worldRawa.mode === "wait" || worldRawa.mode === "bite";
    if (waitingRawa && hookInLightRawa && fishRawa.lit > 0.05 && fishRawa.fleeT <= 0) {
      const distHookRawa = distRawa(fishRawa.x, fishRawa.y, worldRawa.hook.x, worldRawa.hook.y);
      if (distHookRawa < 340) {
        fishRawa.interest = Math.min(1, fishRawa.interest + dtRawa * 0.55);
        targetAngleRawa = Math.atan2(worldRawa.hook.y - fishRawa.y, worldRawa.hook.x - fishRawa.x);
        speedNowRawa = fishRawa.speed * (0.55 + fishRawa.interest * 0.5);
        if (distHookRawa < 64) speedNowRawa = fishRawa.speed * 0.32;
      }
    }
    if (!waitingRawa) fishRawa.interest = Math.max(0, fishRawa.interest - dtRawa * 0.4);
    if (fishRawa.x < 70) targetAngleRawa = rngRawa.range(-0.5, 0.5);
    if (fishRawa.x > 1210) targetAngleRawa = Math.PI + rngRawa.range(-0.5, 0.5);
    if (fishRawa.y < 320) targetAngleRawa = Math.PI / 2 + rngRawa.range(-0.6, 0.6);
    if (fishRawa.y > 662) targetAngleRawa = -Math.PI / 2 + rngRawa.range(-0.6, 0.6);
    fishRawa.angle = angleLerpRawa(fishRawa.angle, targetAngleRawa, clampRawa(dtRawa * 2.2, 0, 1));
    fishRawa.x += Math.cos(fishRawa.angle) * speedNowRawa * dtRawa;
    fishRawa.y += Math.sin(fishRawa.angle) * speedNowRawa * dtRawa * 0.62;
    fishRawa.y = clampRawa(fishRawa.y, 308, 678);
    fishRawa.x = clampRawa(fishRawa.x, -90, 1370);
  }
  worldRawa.fish = worldRawa.fish.filter((fishRawa) => fishRawa.x > -120 && fishRawa.x < 1400);
  while (worldRawa.fish.length < FISH_TARGET_COUNT) {
    worldRawa.fish.push(spawnFishRawa(worldRawa, false));
  }
}

export function nearestBiterRawa(worldRawa) {
  let bestRawa = null;
  let bestScoreRawa = -1;
  for (const fishRawa of worldRawa.fish) {
    if (fishRawa.fleeT > 0) continue;
    const distHookRawa = distRawa(fishRawa.x, fishRawa.y, worldRawa.hook.x, worldRawa.hook.y);
    const scoreRawa = fishRawa.interest * 2 + fishRawa.lit - distHookRawa / 420;
    if (distHookRawa < 120 && scoreRawa > bestScoreRawa) {
      bestScoreRawa = scoreRawa;
      bestRawa = fishRawa;
    }
  }
  return bestRawa;
}

export function fishValueRawa(fishRawa) {
  return speciesByIdRawa(fishRawa.speciesId).value;
}

export function hookLitRawa(worldRawa) {
  return litFactorRawa(worldRawa, worldRawa.hook.x, worldRawa.hook.y);
}

export function lightCenterRawa() {
  return LIGHT_CENTER;
}
