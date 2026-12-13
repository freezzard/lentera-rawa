// Palet Lentera Rawa: air biru malam terbaca, satu lingkaran cahaya emas,
// perahu kayu hangat, senar putih ke amber ke merah.
export const RAWA_W = 1280;
export const RAWA_H = 720;
export const WATERLINE_Y = 252;
export const LIGHT_CENTER = { x: 680, y: 462 };
export const LIGHT_RADIUS_MAX = 262;
export const LIGHT_RADIUS_MIN = 96;
export const BOAT_X = 118;
export const BOAT_Y = 196;
export const LANTERN_POS = { x: 352, y: 158 };
export const ROD_TIP = { x: 478, y: 142 };
export const FISHER_POS = { x: 238, y: 196 };

export const INK = {
  waterTop: "#21506e",
  waterMid: "#173d57",
  waterDeep: "#102c42",
  skyTop: "#14324c",
  skyLow: "#214a66",
  reedDark: "#0c2233",
  reedRim: "#4d7d9c",
  cattail: "#6e4a26",
  lightCore: "#ffd166",
  lightMid: "#e8a94e",
  lightEdge: "#1b3a4b",
  boatWood: "#9c6228",
  boatWoodDark: "#6e421c",
  boatRim: "#ffe8a3",
  fisherCoat: "#2f5d7d",
  fisherSkin: "#eeb98a",
  fisherHat: "#d99e46",
  lineCalm: "#ffffff",
  lineWarm: "#ffb703",
  lineDanger: "#ef233c",
  hudPlate: "rgba(10,24,38,0.9)",
  hudEdge: "#ffd166",
  hudText: "#fff6e0",
  hudDim: "#c4d6e2",
  coinGold: "#ffca3a",
  silverFish: "#d7e6ee",
  eelGreen: "#7fd069",
  dangerRed: "#ef233c",
  goodGreen: "#8be26a",
  silhouette: "#0a1e2e",
  silhouetteRim: "#7fb2cc",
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

export function oilStateLabelRawa(oilRawa) {
  if (oilRawa > 55) return "cahaya luas";
  if (oilRawa > 28) return "cahaya menyusut";
  if (oilRawa > 0) return "minyak kritis";
  return "lentera padam";
}
