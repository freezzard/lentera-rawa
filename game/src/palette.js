// Palet Lentera Rawa: air biru-hitam, satu lingkaran cahaya emas,
// perahu kayu hangat, senar putih ke amber ke merah.
export const RAWA_W = 1280;
export const RAWA_H = 720;
export const WATERLINE_Y = 252;
export const LIGHT_CENTER = { x: 680, y: 462 };
export const LIGHT_RADIUS_MAX = 260;
export const LIGHT_RADIUS_MIN = 92;
export const BOAT_X = 118;
export const BOAT_Y = 196;
export const LANTERN_POS = { x: 352, y: 158 };
export const ROD_TIP = { x: 478, y: 142 };
export const FISHER_POS = { x: 238, y: 196 };

export const INK = {
  waterTop: "#16324a",
  waterMid: "#0d1b2a",
  waterDeep: "#081422",
  skyTop: "#0a1826",
  skyLow: "#12283d",
  reedDark: "#07111c",
  reedRim: "#2c4a63",
  lightCore: "#ffd166",
  lightMid: "#e8a94e",
  lightEdge: "#1b3a4b",
  boatWood: "#8d5524",
  boatWoodDark: "#5f3714",
  boatRim: "#ffe8a3",
  fisherCoat: "#274b63",
  fisherSkin: "#e8b07d",
  fisherHat: "#c98f3d",
  lineCalm: "#ffffff",
  lineWarm: "#ffb703",
  lineDanger: "#ef233c",
  hudPlate: "rgba(8,16,26,0.88)",
  hudEdge: "#ffd166",
  hudText: "#fff6e0",
  hudDim: "#b9c9d6",
  coinGold: "#ffca3a",
  silverFish: "#d7e6ee",
  eelGreen: "#7fd069",
  dangerRed: "#ef233c",
  goodGreen: "#8be26a",
};

export function lightRadiusForOil(oilRawa) {
  const oilFracRawa = Math.max(0, Math.min(100, oilRawa)) / 100;
  return LIGHT_RADIUS_MIN + (LIGHT_RADIUS_MAX - LIGHT_RADIUS_MIN) * oilFracRawa;
}

export function tensionColor(tensionRawa) {
  if (tensionRawa < 45) return INK.lineCalm;
  if (tensionRawa < 72) return INK.lineWarm;
  return INK.lineDanger;
}

export function mixHexRawa(hexA, hexB, fracRawa) {
  const aRawa = parseInt(hexA.slice(1), 16);
  const bRawa = parseInt(hexB.slice(1), 16);
  const mixChan = (shiftRawa) => {
    const avRawa = (aRawa >> shiftRawa) & 255;
    const bvRawa = (bRawa >> shiftRawa) & 255;
    return Math.round(avRawa + (bvRawa - avRawa) * fracRawa);
  };
  return `rgb(${mixChan(16)},${mixChan(8)},${mixChan(0)})`;
}
