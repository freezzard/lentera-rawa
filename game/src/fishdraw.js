// Gambar ikan: siluet gelap di luar cahaya, menyala di dalam cahaya.
import { INK, mixHexRawa } from "./palette.js";
import { speciesByIdRawa } from "./species.js";

export function drawAllFishRawa(ctxRawa, worldRawa) {
  const sortedRawa = [...worldRawa.fish].sort((aRawa, bRawa) => aRawa.y - bRawa.y);
  for (const fishRawa of sortedRawa) {
    if (fishRawa !== worldRawa.landedFish) drawFishRawa(ctxRawa, worldRawa, fishRawa);
  }
  if (worldRawa.landedFish) drawFishRawa(ctxRawa, worldRawa, worldRawa.landedFish);
}

export function drawFishRawa(ctxRawa, worldRawa, fishRawa) {
  const speciesRawa = speciesByIdRawa(fishRawa.speciesId);
  const litRawa = Math.max(fishRawa.lit, fishRawa === worldRawa.hooked ? 0.88 : 0);
  const lenRawa = speciesRawa.length * fishRawa.scale;
  const hgtRawa = speciesRawa.height * fishRawa.scale;
  const wagRawa = Math.sin(fishRawa.wiggle) * 0.16;
  ctxRawa.save();
  ctxRawa.translate(fishRawa.x, fishRawa.y);
  if (litRawa >= 0.22) drawFishShadowRawa(ctxRawa, lenRawa, hgtRawa, litRawa);
  ctxRawa.rotate(fishRawa.angle + wagRawa * 0.35);
  if (litRawa > 0.25) drawFishGlowRawa(ctxRawa, lenRawa, speciesRawa, litRawa);
  const bodyColRawa = mixHexRawa(INK.silhouette, speciesRawa.body, 0.06 + litRawa * 0.94);
  const bellyColRawa = mixHexRawa("#10293d", speciesRawa.belly, 0.06 + litRawa * 0.94);
  const finColRawa = mixHexRawa("#0c2233", speciesRawa.fin, 0.06 + litRawa * 0.94);
  if (speciesRawa.id === "belut") {
    drawEelBodyRawa(ctxRawa, fishRawa, lenRawa, hgtRawa, bodyColRawa, bellyColRawa, litRawa);
  }
  if (speciesRawa.id !== "belut") {
    drawRoundFishRawa(ctxRawa, fishRawa, lenRawa, hgtRawa, bodyColRawa, bellyColRawa, finColRawa, speciesRawa, litRawa);
  }
  ctxRawa.restore();
  if (litRawa < 0.22) drawDarkRippleRawa(ctxRawa, worldRawa, fishRawa, lenRawa);
}

function drawFishShadowRawa(ctxRawa, lenRawa, hgtRawa, litRawa) {
  ctxRawa.fillStyle = `rgba(2,8,14,${0.36 + litRawa * 0.2})`;
  ctxRawa.beginPath();
  ctxRawa.ellipse(4, hgtRawa * 0.55, lenRawa * 0.52, hgtRawa * 0.34, 0, 0, Math.PI * 2);
  ctxRawa.fill();
}

function drawFishGlowRawa(ctxRawa, lenRawa, speciesRawa, litRawa) {
  const glowGradRawa = ctxRawa.createRadialGradient(0, 0, 4, 0, 0, lenRawa * 0.9);
  glowGradRawa.addColorStop(0, speciesRawa.id === "emas" ? "rgba(255,202,58,0.55)" : "rgba(255,232,163,0.38)");
  glowGradRawa.addColorStop(1, "rgba(255,209,102,0)");
  ctxRawa.globalAlpha = litRawa;
  ctxRawa.fillStyle = glowGradRawa;
  ctxRawa.beginPath();
  ctxRawa.arc(0, 0, lenRawa * 0.9, 0, Math.PI * 2);
  ctxRawa.fill();
  ctxRawa.globalAlpha = 1;
}

function drawRoundFishRawa(ctxRawa, fishRawa, lenRawa, hgtRawa, bodyColRawa, bellyColRawa, finColRawa, speciesRawa, litRawa) {
  const wagRawa = Math.sin(fishRawa.wiggle) * hgtRawa * 0.34;
  ctxRawa.fillStyle = finColRawa;
  ctxRawa.beginPath();
  ctxRawa.moveTo(-lenRawa * 0.34, 0);
  ctxRawa.lineTo(-lenRawa * 0.62, -hgtRawa * 0.62 + wagRawa);
  ctxRawa.lineTo(-lenRawa * 0.55, wagRawa * 0.4);
  ctxRawa.lineTo(-lenRawa * 0.62, hgtRawa * 0.62 + wagRawa);
  ctxRawa.closePath();
  ctxRawa.fill();
  ctxRawa.beginPath();
  ctxRawa.moveTo(-lenRawa * 0.08, -hgtRawa * 0.42);
  ctxRawa.quadraticCurveTo(lenRawa * 0.08, -hgtRawa * 0.95, lenRawa * 0.24, -hgtRawa * 0.4);
  ctxRawa.closePath();
  ctxRawa.fill();
  const bodyGradRawa = ctxRawa.createLinearGradient(0, -hgtRawa / 2, 0, hgtRawa / 2);
  bodyGradRawa.addColorStop(0, bodyColRawa);
  bodyGradRawa.addColorStop(0.62, bodyColRawa);
  bodyGradRawa.addColorStop(1, bellyColRawa);
  ctxRawa.fillStyle = bodyGradRawa;
  ctxRawa.beginPath();
  ctxRawa.ellipse(0, 0, lenRawa / 2, hgtRawa / 2, 0, 0, Math.PI * 2);
  ctxRawa.fill();
  ctxRawa.strokeStyle = litRawa > 0.3 ? "rgba(255,246,224,0.9)" : INK.silhouetteRim;
  ctxRawa.lineWidth = 3;
  ctxRawa.stroke();
  if (litRawa >= 0.22) drawFishDetailRawa(ctxRawa, lenRawa, hgtRawa, finColRawa, speciesRawa, litRawa);
}

function drawFishDetailRawa(ctxRawa, lenRawa, hgtRawa, finColRawa, speciesRawa, litRawa) {
  ctxRawa.strokeStyle = mixHexRawa(INK.silhouette, speciesRawa.stripe, 0.18 + litRawa * 0.82);
  ctxRawa.lineWidth = 4.4;
  for (let iRawa = 0; iRawa < 3; iRawa += 1) {
    const xStripeRawa = -lenRawa * 0.16 + iRawa * lenRawa * 0.17;
    ctxRawa.beginPath();
    ctxRawa.moveTo(xStripeRawa, -hgtRawa * 0.4);
    ctxRawa.quadraticCurveTo(xStripeRawa + 6, 0, xStripeRawa, hgtRawa * 0.4);
    ctxRawa.stroke();
  }
  ctxRawa.fillStyle = finColRawa;
  ctxRawa.beginPath();
  ctxRawa.ellipse(lenRawa * 0.12, hgtRawa * 0.22, lenRawa * 0.13, hgtRawa * 0.2, 0.7, 0, Math.PI * 2);
  ctxRawa.fill();
  ctxRawa.fillStyle = "#10222f";
  ctxRawa.beginPath();
  ctxRawa.arc(lenRawa * 0.34, -hgtRawa * 0.14, Math.max(3.2, hgtRawa * 0.11), 0, Math.PI * 2);
  ctxRawa.fill();
  ctxRawa.fillStyle = "#ffffff";
  ctxRawa.beginPath();
  ctxRawa.arc(lenRawa * 0.36, -hgtRawa * 0.18, 1.9, 0, Math.PI * 2);
  ctxRawa.fill();
  ctxRawa.strokeStyle = "#10222f";
  ctxRawa.lineWidth = 2.6;
  ctxRawa.beginPath();
  ctxRawa.arc(lenRawa * 0.44, hgtRawa * 0.08, hgtRawa * 0.14, 0.4, 2.2);
  ctxRawa.stroke();
}

function drawEelBodyRawa(ctxRawa, fishRawa, lenRawa, hgtRawa, bodyColRawa, bellyColRawa, litRawa) {
  ctxRawa.lineCap = "round";
  for (let passRawa = 0; passRawa < 2; passRawa += 1) {
    ctxRawa.strokeStyle = passRawa === 0 ? bodyColRawa : bellyColRawa;
    ctxRawa.lineWidth = passRawa === 0 ? hgtRawa : hgtRawa * 0.45;
    ctxRawa.beginPath();
    for (let segRawa = 0; segRawa <= 12; segRawa += 1) {
      const fracRawa = segRawa / 12;
      const xSegRawa = -lenRawa / 2 + fracRawa * lenRawa;
      const ySegRawa = Math.sin(fishRawa.wiggle + fracRawa * 5.2) * hgtRawa * 0.55;
      if (segRawa === 0) ctxRawa.moveTo(xSegRawa, ySegRawa);
      if (segRawa > 0) ctxRawa.lineTo(xSegRawa, ySegRawa);
    }
    ctxRawa.stroke();
  }
  ctxRawa.fillStyle = bodyColRawa;
  ctxRawa.beginPath();
  ctxRawa.ellipse(lenRawa / 2, Math.sin(fishRawa.wiggle + 5.2) * hgtRawa * 0.55, 14, 10, 0, 0, Math.PI * 2);
  ctxRawa.fill();
  ctxRawa.fillStyle = litRawa > 0.3 ? INK.coinGold : "#2c5468";
  ctxRawa.beginPath();
  ctxRawa.arc(lenRawa / 2 + 5, Math.sin(fishRawa.wiggle + 5.2) * hgtRawa * 0.55 - 3, 3.6, 0, Math.PI * 2);
  ctxRawa.fill();
}

function drawDarkRippleRawa(ctxRawa, worldRawa, fishRawa, lenRawa) {
  const pulseRawa = 0.5 + 0.5 * Math.sin(worldRawa.time * 2.6 + fishRawa.wiggle);
  ctxRawa.strokeStyle = `rgba(160,210,235,${0.22 + pulseRawa * 0.22})`;
  ctxRawa.lineWidth = 2.8;
  ctxRawa.beginPath();
  ctxRawa.ellipse(fishRawa.x, fishRawa.y + 8, lenRawa * 0.62, lenRawa * 0.2, 0, 0, Math.PI * 2);
  ctxRawa.stroke();
}
