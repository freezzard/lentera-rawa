// Air rawa malam: langit, alang-alang, lingkaran cahaya lentera.
import { RAWA_W, RAWA_H, WATERLINE_Y, LIGHT_CENTER, INK } from "./palette.js";
import { lightRadiusRawa } from "./state.js";

export function drawBackdropRawa(ctxRawa, worldRawa) {
  const skyGradRawa = ctxRawa.createLinearGradient(0, 0, 0, WATERLINE_Y);
  skyGradRawa.addColorStop(0, INK.skyTop);
  skyGradRawa.addColorStop(1, INK.skyLow);
  ctxRawa.fillStyle = skyGradRawa;
  ctxRawa.fillRect(0, 0, RAWA_W, WATERLINE_Y);
  drawStarsRawa(ctxRawa, worldRawa);
  drawMoonRawa(ctxRawa);
  drawTreeLineRawa(ctxRawa);
  drawReedBankRawa(ctxRawa, worldRawa, 0.45, WATERLINE_Y + 4);
  const waterGradRawa = ctxRawa.createLinearGradient(0, WATERLINE_Y, 0, RAWA_H);
  waterGradRawa.addColorStop(0, INK.waterTop);
  waterGradRawa.addColorStop(0.35, INK.waterMid);
  waterGradRawa.addColorStop(1, INK.waterDeep);
  ctxRawa.fillStyle = waterGradRawa;
  ctxRawa.fillRect(0, WATERLINE_Y, RAWA_W, RAWA_H - WATERLINE_Y);
  drawWaterStreaksRawa(ctxRawa, worldRawa);
  drawLightPoolRawa(ctxRawa, worldRawa);
  drawReedBankRawa(ctxRawa, worldRawa, 0.92, RAWA_H - 4);
  drawFirefliesRawa(ctxRawa, worldRawa);
}

function drawStarsRawa(ctxRawa, worldRawa) {
  ctxRawa.fillStyle = "rgba(255,246,224,0.85)";
  for (let iRawa = 0; iRawa < 80; iRawa += 1) {
    const xRawa = (iRawa * 173 + 41) % RAWA_W;
    const yRawa = (iRawa * 67 + 18) % 190;
    const twinkleRawa = 0.45 + 0.55 * Math.abs(Math.sin(worldRawa.time * 0.9 + iRawa));
    ctxRawa.globalAlpha = twinkleRawa * 0.85;
    ctxRawa.fillRect(xRawa, yRawa, iRawa % 5 === 0 ? 3 : 2, 2);
  }
  ctxRawa.globalAlpha = 1;
}

function drawMoonRawa(ctxRawa) {
  const haloRawa = ctxRawa.createRadialGradient(884, 66, 6, 884, 66, 86);
  haloRawa.addColorStop(0, "rgba(233,226,200,0.5)");
  haloRawa.addColorStop(1, "rgba(233,226,200,0)");
  ctxRawa.fillStyle = haloRawa;
  ctxRawa.beginPath();
  ctxRawa.arc(884, 66, 86, 0, Math.PI * 2);
  ctxRawa.fill();
  ctxRawa.fillStyle = "#f2ead0";
  ctxRawa.beginPath();
  ctxRawa.arc(884, 66, 29, 0, Math.PI * 2);
  ctxRawa.fill();
  ctxRawa.fillStyle = INK.skyTop;
  ctxRawa.beginPath();
  ctxRawa.arc(900, 56, 25, 0, Math.PI * 2);
  ctxRawa.fill();
}

function drawTreeLineRawa(ctxRawa) {
  ctxRawa.fillStyle = "#10293d";
  ctxRawa.beginPath();
  ctxRawa.moveTo(0, WATERLINE_Y);
  for (let xRawa = 0; xRawa <= RAWA_W; xRawa += 64) {
    const peakRawa = WATERLINE_Y - 26 - ((xRawa * 37) % 44);
    ctxRawa.lineTo(xRawa + 32, peakRawa);
    ctxRawa.lineTo(xRawa + 64, WATERLINE_Y - 12);
  }
  ctxRawa.lineTo(RAWA_W, WATERLINE_Y);
  ctxRawa.closePath();
  ctxRawa.fill();
}

function drawReedBankRawa(ctxRawa, worldRawa, layerMaxRawa, baseYRawa) {
  for (const reedRawa of worldRawa.reeds) {
    if (reedRawa.layer <= layerMaxRawa) drawReedRawa(ctxRawa, worldRawa, reedRawa, baseYRawa);
  }
}

function drawReedRawa(ctxRawa, worldRawa, reedRawa, baseYRawa) {
  const swayRawa = Math.sin(worldRawa.time * 0.8 + reedRawa.x * 0.02) * 4;
  ctxRawa.strokeStyle = INK.reedDark;
  ctxRawa.lineWidth = 5;
  ctxRawa.beginPath();
  ctxRawa.moveTo(reedRawa.x, baseYRawa);
  ctxRawa.quadraticCurveTo(
    reedRawa.x + reedRawa.lean * 0.4,
    baseYRawa - reedRawa.h * 0.6,
    reedRawa.x + reedRawa.lean + swayRawa,
    baseYRawa - reedRawa.h,
  );
  ctxRawa.stroke();
  ctxRawa.strokeStyle = INK.reedRim;
  ctxRawa.lineWidth = 1.8;
  ctxRawa.beginPath();
  ctxRawa.moveTo(reedRawa.x + 2, baseYRawa);
  ctxRawa.quadraticCurveTo(
    reedRawa.x + reedRawa.lean * 0.4 + 2,
    baseYRawa - reedRawa.h * 0.6,
    reedRawa.x + reedRawa.lean + swayRawa + 2,
    baseYRawa - reedRawa.h,
  );
  ctxRawa.stroke();
  ctxRawa.fillStyle = INK.cattail;
  ctxRawa.beginPath();
  ctxRawa.ellipse(reedRawa.x + reedRawa.lean + swayRawa, baseYRawa - reedRawa.h - 8, 5, 13, 0.2, 0, Math.PI * 2);
  ctxRawa.fill();
}

function drawWaterStreaksRawa(ctxRawa, worldRawa) {
  ctxRawa.lineWidth = 2.4;
  for (let iRawa = 0; iRawa < 48; iRawa += 1) {
    const yRawa = WATERLINE_Y + 18 + ((iRawa * 53) % 430);
    const xRawa = (iRawa * 211 + Math.sin(worldRawa.time * 0.5 + iRawa) * 16 + RAWA_W) % RAWA_W;
    const lenRawa = 38 + (iRawa % 5) * 20;
    ctxRawa.strokeStyle = iRawa % 3 === 0 ? "rgba(150,200,230,0.3)" : "rgba(115,170,210,0.2)";
    ctxRawa.beginPath();
    ctxRawa.moveTo(xRawa, yRawa);
    ctxRawa.lineTo(xRawa + lenRawa, yRawa);
    ctxRawa.stroke();
  }
}

export function drawLightPoolRawa(ctxRawa, worldRawa) {
  const radiusRawa = lightRadiusRawa(worldRawa);
  const flickerRawa = 1 + Math.sin(worldRawa.time * 7.3) * 0.012 + Math.sin(worldRawa.time * 13.7) * 0.008;
  const rNowRawa = radiusRawa * flickerRawa;
  ctxRawa.save();
  ctxRawa.translate(LIGHT_CENTER.x, LIGHT_CENTER.y);
  ctxRawa.scale(1, 0.78);
  const poolGradRawa = ctxRawa.createRadialGradient(0, 0, 8, 0, 0, rNowRawa);
  poolGradRawa.addColorStop(0, "rgba(255,220,140,0.92)");
  poolGradRawa.addColorStop(0.38, "rgba(240,180,84,0.66)");
  poolGradRawa.addColorStop(0.72, "rgba(150,130,80,0.36)");
  poolGradRawa.addColorStop(1, "rgba(27,58,75,0)");
  ctxRawa.fillStyle = poolGradRawa;
  ctxRawa.beginPath();
  ctxRawa.arc(0, 0, rNowRawa, 0, Math.PI * 2);
  ctxRawa.fill();
  ctxRawa.strokeStyle = "rgba(255,220,140,0.75)";
  ctxRawa.lineWidth = 3.5;
  ctxRawa.setLineDash([16, 12]);
  ctxRawa.beginPath();
  ctxRawa.arc(0, 0, rNowRawa * 0.985, 0, Math.PI * 2);
  ctxRawa.stroke();
  ctxRawa.setLineDash([]);
  ctxRawa.restore();
  drawLightStreaksRawa(ctxRawa, worldRawa, rNowRawa);
}

function drawLightStreaksRawa(ctxRawa, worldRawa, radiusRawa) {
  ctxRawa.save();
  ctxRawa.strokeStyle = "rgba(255,240,190,0.65)";
  ctxRawa.lineWidth = 3.4;
  for (let iRawa = 0; iRawa < 16; iRawa += 1) {
    const yOffRawa = -radiusRawa * 0.62 + iRawa * radiusRawa * 0.082;
    const halfRawa = Math.sqrt(Math.max(0, radiusRawa * radiusRawa - (yOffRawa / 0.78) * (yOffRawa / 0.78))) * 0.72;
    const wobbleRawa = Math.sin(worldRawa.time * 2.2 + iRawa * 1.7) * 22;
    ctxRawa.globalAlpha = 0.3 + (iRawa % 4) * 0.1;
    ctxRawa.beginPath();
    ctxRawa.moveTo(LIGHT_CENTER.x - halfRawa + wobbleRawa, LIGHT_CENTER.y + yOffRawa);
    ctxRawa.lineTo(LIGHT_CENTER.x + halfRawa * 0.55 + wobbleRawa, LIGHT_CENTER.y + yOffRawa);
    ctxRawa.stroke();
  }
  ctxRawa.restore();
}

function drawFirefliesRawa(ctxRawa, worldRawa) {
  for (const flyRawa of worldRawa.fireflies) {
    const xRawa = flyRawa.x + Math.sin(worldRawa.time * 0.6 + flyRawa.phase) * flyRawa.drift * 3;
    const yRawa = flyRawa.y + Math.cos(worldRawa.time * 0.8 + flyRawa.phase) * 12;
    const glowRawa = 0.35 + 0.65 * Math.abs(Math.sin(worldRawa.time * 1.6 + flyRawa.phase));
    ctxRawa.globalAlpha = glowRawa;
    ctxRawa.fillStyle = "#ffe8a3";
    ctxRawa.beginPath();
    ctxRawa.arc(xRawa, yRawa, 3.2, 0, Math.PI * 2);
    ctxRawa.fill();
  }
  ctxRawa.globalAlpha = 1;
}

export function drawRipplesRawa(ctxRawa, worldRawa) {
  for (const rippleRawa of worldRawa.ripples) {
    ctxRawa.strokeStyle = `rgba(255,246,224,${rippleRawa.alpha.toFixed(3)})`;
    ctxRawa.lineWidth = rippleRawa.big ? 4 : 2.5;
    ctxRawa.beginPath();
    ctxRawa.ellipse(rippleRawa.x, rippleRawa.y, rippleRawa.r, rippleRawa.r * 0.36, 0, 0, Math.PI * 2);
    ctxRawa.stroke();
  }
  ctxRawa.fillStyle = "rgba(255,246,224,0.95)";
  for (const dropRawa of worldRawa.splashes) {
    ctxRawa.beginPath();
    ctxRawa.arc(dropRawa.x, dropRawa.y, 3, 0, Math.PI * 2);
    ctxRawa.fill();
  }
}
