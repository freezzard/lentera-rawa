// Keadaan malam Lentera Rawa: minyak, cahaya, ikan, senar, log.
import { LIGHT_CENTER, ROD_TIP, lightRadiusForOil } from "./palette.js";
import { makeRngRawa, clampRawa, distRawa } from "./rng.js";
import { pickSpeciesRawa } from "./species.js";

export const OIL_DRAIN_PER_SEC = 100 / 150;
export const FISH_TARGET_COUNT = 7;

export function createWorldRawa(seedRawa) {
  const rngRawa = makeRngRawa(seedRawa);
  const worldRawa = {
    seed: seedRawa,
    rng: rngRawa,
    time: 0,
    mode: "aim",
    oil: 100,
    score: 0,
    catches: 0,
    log: { kecil: 0, emas: 0, belut: 0 },
    logValue: 0,
    bestCatch: 0,
    aim: { x: 700, y: 470 },
    hook: { x: ROD_TIP.x, y: ROD_TIP.y, vx: 0, vy: 0 },
    castFrom: { x: ROD_TIP.x, y: ROD_TIP.y },
    castTo: { x: 700, y: 470 },
    castT: 0,
    tension: 0,
    reelDist: 0,
    hooked: null,
    biter: null,
    biteTimer: 0,
    waitTimer: 0,
    banner: "",
    bannerT: 0,
    landedFish: null,
    landedT: 0,
    ripples: [],
    splashes: [],
    fireflies: [],
    reeds: [],
    fish: [],
    holding: false,
    pressEdge: false,
    releaseEdge: false,
    surgeWarn: 0,
    surgeActive: 0,
    surgeNext: 2,
    shotFreeze: false,
    over: false,
    paused: false,
    showHelp: false,
  };
  for (let iRawa = 0; iRawa < 52; iRawa += 1) {
    worldRawa.reeds.push({
      x: rngRawa.range(-20, 1300),
      h: rngRawa.range(46, 132),
      lean: rngRawa.range(-14, 14),
      layer: rngRawa.next(),
    });
  }
  for (let iRawa = 0; iRawa < 30; iRawa += 1) {
    worldRawa.fireflies.push({
      x: rngRawa.range(40, 1240),
      y: rngRawa.range(60, 300),
      phase: rngRawa.range(0, 6.28),
      drift: rngRawa.range(4, 13),
    });
  }
  for (let iRawa = 0; iRawa < FISH_TARGET_COUNT; iRawa += 1) {
    worldRawa.fish.push(spawnFishRawa(worldRawa, true));
  }
  return worldRawa;
}

export function spawnFishRawa(worldRawa, anywhereRawa) {
  const rngRawa = worldRawa.rng;
  const speciesRawa = pickSpeciesRawa(rngRawa, worldRawa.fish);
  const fromLeftRawa = rngRawa.chance(0.5);
  const edgeXRawa = fromLeftRawa ? -70 : 1350;
  const startXRawa = anywhereRawa ? rngRawa.range(60, 1220) : edgeXRawa;
  return {
    speciesId: speciesRawa.id,
    x: startXRawa,
    y: rngRawa.range(330, 650),
    angle: fromLeftRawa ? 0 : Math.PI,
    speed: speciesRawa.speed * rngRawa.range(0.8, 1.2),
    wiggle: rngRawa.range(0, 6.28),
    state: "wander",
    fleeT: 0,
    interest: 0,
    lit: 0,
    scale: rngRawa.range(0.92, 1.14),
  };
}

export function lightRadiusRawa(worldRawa) {
  return lightRadiusForOil(worldRawa.oil);
}

export function litFactorRawa(worldRawa, xRawa, yRawa) {
  const radiusRawa = lightRadiusRawa(worldRawa);
  const distNowRawa = distRawa(xRawa, yRawa, LIGHT_CENTER.x, LIGHT_CENTER.y);
  return clampRawa(1 - distNowRawa / radiusRawa, 0, 1);
}

export function addRippleRawa(worldRawa, xRawa, yRawa, bigRawa) {
  worldRawa.ripples.push({ x: xRawa, y: yRawa, r: bigRawa ? 10 : 5, alpha: 0.9, big: bigRawa });
  if (worldRawa.ripples.length > 40) worldRawa.ripples.splice(0, worldRawa.ripples.length - 40);
}

export function addSplashRawa(worldRawa, xRawa, yRawa, countRawa) {
  for (let iRawa = 0; iRawa < countRawa; iRawa += 1) {
    worldRawa.splashes.push({
      x: xRawa + worldRawa.rng.range(-16, 16),
      y: yRawa + worldRawa.rng.range(-4, 4),
      vx: worldRawa.rng.range(-55, 55),
      vy: worldRawa.rng.range(-150, -60),
      life: worldRawa.rng.range(0.35, 0.7),
    });
  }
}

export function showBannerRawa(worldRawa, textRawa) {
  worldRawa.banner = textRawa;
  worldRawa.bannerT = 2.4;
}
