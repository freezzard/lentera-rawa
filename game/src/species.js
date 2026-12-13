// Tiga penghuni rawa: ikan kecil cepat, ikan rawa emas kuat,
// belut minyak langka yang mengisi ulang lentera.
export const SPECIES_RAWA = {
  kecil: {
    id: "kecil",
    name: "Ikan Kecil",
    note: "cepat, murah, jinak",
    flavor: "Perak kecil yang selalu penasaran pada cahaya.",
    length: 56,
    height: 25,
    value: 12,
    speed: 122,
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
    note: "tarikan kuat, 90 koin",
    flavor: "Raja rawa bersisik emas, melawan seperti badai kecil.",
    length: 88,
    height: 40,
    value: 90,
    speed: 74,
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
    note: "langka, minyak +15%",
    flavor: "Belut hijau pembawa minyak, penyelamat lentera.",
    length: 100,
    height: 21,
    value: 40,
    speed: 90,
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

export const SPECIES_ORDER_RAWA = ["kecil", "emas", "belut"];

export function pickSpeciesRawa(rngRawa, aliveRawa) {
  const rollRawa = rngRawa.next();
  let accRawa = 0;
  let pickedRawa = SPECIES_RAWA.kecil;
  for (const idRawa of SPECIES_ORDER_RAWA) {
    accRawa += SPECIES_RAWA[idRawa].weight;
    const underCapRawa = aliveRawa.filter((fRawa) => fRawa.speciesId === idRawa).length < SPECIES_RAWA[idRawa].cap;
    if (rollRawa <= accRawa && underCapRawa && pickedRawa === SPECIES_RAWA.kecil) {
      pickedRawa = SPECIES_RAWA[idRawa];
    }
  }
  return pickedRawa;
}

export function speciesByIdRawa(idRawa) {
  return SPECIES_RAWA[idRawa];
}

export function totalLogValueRawa(logRawa) {
  let totalRawa = 0;
  for (const idRawa of SPECIES_ORDER_RAWA) {
    totalRawa += logRawa[idRawa] * SPECIES_RAWA[idRawa].value;
  }
  return totalRawa;
}
