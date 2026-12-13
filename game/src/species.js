// Tiga penghuni rawa: ikan kecil cepat, ikan rawa emas kuat,
// belut minyak langka yang mengisi ulang lentera.
export const SPECIES_RAWA = {
  kecil: {
    id: "kecil",
    name: "Ikan Kecil",
    length: 54,
    height: 24,
    value: 12,
    speed: 118,
    pull: 0.55,
    tensionRate: 16,
    surgeEvery: [2.6, 4.2],
    body: "#d7e6ee",
    belly: "#f4f9fb",
    fin: "#8fb6c9",
    stripe: "#5d87a0",
    weight: 0.66,
    cap: 6,
    oilBonus: 0,
  },
  emas: {
    id: "emas",
    name: "Ikan Rawa Emas",
    length: 84,
    height: 38,
    value: 90,
    speed: 72,
    pull: 1.35,
    tensionRate: 30,
    surgeEvery: [1.7, 2.9],
    body: "#ffca3a",
    belly: "#ffe8a3",
    fin: "#e08a1e",
    stripe: "#b96a12",
    weight: 0.21,
    cap: 2,
    oilBonus: 0,
  },
  belut: {
    id: "belut",
    name: "Belut Minyak",
    length: 96,
    height: 20,
    value: 40,
    speed: 88,
    pull: 0.9,
    tensionRate: 22,
    surgeEvery: [2.1, 3.4],
    body: "#7fd069",
    belly: "#d8f3b0",
    fin: "#3f7d3a",
    stripe: "#2c5c2e",
    weight: 0.13,
    cap: 1,
    oilBonus: 15,
  },
};

export function pickSpeciesRawa(rngRawa, aliveRawa) {
  const rollRawa = rngRawa.next();
  let accRawa = 0;
  const orderRawa = ["kecil", "emas", "belut"];
  for (const idRawa of orderRawa) {
    accRawa += SPECIES_RAWA[idRawa].weight;
    const underCapRawa = aliveRawa.filter((fRawa) => fRawa.speciesId === idRawa).length < SPECIES_RAWA[idRawa].cap;
    if (rollRawa <= accRawa && underCapRawa) return SPECIES_RAWA[idRawa];
  }
  return SPECIES_RAWA.kecil;
}

export function speciesByIdRawa(idRawa) {
  return SPECIES_RAWA[idRawa];
}
