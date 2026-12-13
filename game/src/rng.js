// RNG deterministik Lentera Rawa: seed sama, malam rawa yang sama.
export function makeRngRawa(seedRawa) {
  let stateRawa = (seedRawa >>> 0) || 987654321;
  const nextRawa = () => {
    stateRawa ^= stateRawa << 13;
    stateRawa ^= stateRawa >>> 17;
    stateRawa ^= stateRawa << 5;
    stateRawa >>>= 0;
    return stateRawa / 4294967296;
  };
  return {
    next: nextRawa,
    range: (loRawa, hiRawa) => loRawa + nextRawa() * (hiRawa - loRawa),
    int: (loRawa, hiRawa) => Math.floor(loRawa + nextRawa() * (hiRawa - loRawa + 1)),
    pick: (listRawa) => listRawa[Math.floor(nextRawa() * listRawa.length)],
    chance: (probRawa) => nextRawa() < probRawa,
  };
}

export function clampRawa(valueRawa, loRawa, hiRawa) {
  return Math.max(loRawa, Math.min(hiRawa, valueRawa));
}

export function lerpRawa(aRawa, bRawa, fracRawa) {
  return aRawa + (bRawa - aRawa) * fracRawa;
}

export function distRawa(x1Rawa, y1Rawa, x2Rawa, y2Rawa) {
  const dxRawa = x2Rawa - x1Rawa;
  const dyRawa = y2Rawa - y1Rawa;
  return Math.sqrt(dxRawa * dxRawa + dyRawa * dyRawa);
}

export function angleLerpRawa(aRawa, bRawa, fracRawa) {
  let diffRawa = (bRawa - aRawa) % (Math.PI * 2);
  if (diffRawa > Math.PI) diffRawa -= Math.PI * 2;
  if (diffRawa < -Math.PI) diffRawa += Math.PI * 2;
  return aRawa + diffRawa * fracRawa;
}

export function easeOutRawa(fracRawa) {
  const invRawa = 1 - clampRawa(fracRawa, 0, 1);
  return 1 - invRawa * invRawa * invRawa;
}
