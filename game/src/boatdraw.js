// Perahu, pemancing, lentera, joran dan senar Lentera Rawa.
import { BOAT_X, BOAT_Y, LANTERN_POS, ROD_TIP, FISHER_POS, INK, tensionColor } from "./palette.js";

export function drawBoatSceneRawa(ctxRawa, worldRawa) {
  const bobRawa = Math.sin(worldRawa.time * 1.5) * 3;
  drawBoatReflectionRawa(ctxRawa, bobRawa);
  ctxRawa.save();
  ctxRawa.translate(0, bobRawa);
  drawLanternPoleRawa(ctxRawa, worldRawa);
  drawHullRawa(ctxRawa);
  drawFisherRawa(ctxRawa, worldRawa);
  drawRodAndLineRawa(ctxRawa, worldRawa);
  drawLanternRawa(ctxRawa, worldRawa);
  ctxRawa.restore();
}

function drawBoatReflectionRawa(ctxRawa, bobRawa) {
  ctxRawa.fillStyle = "rgba(3,10,17,0.5)";
  ctxRawa.beginPath();
  ctxRawa.ellipse(BOAT_X + 130, BOAT_Y + 92 + bobRawa * 0.4, 172, 20, 0, 0, Math.PI * 2);
  ctxRawa.fill();
  ctxRawa.strokeStyle = "rgba(255,220,140,0.45)";
  ctxRawa.lineWidth = 3.2;
  for (let iRawa = 0; iRawa < 4; iRawa += 1) {
    ctxRawa.beginPath();
    ctxRawa.moveTo(BOAT_X + 40 + iRawa * 18, BOAT_Y + 104 + iRawa * 11);
    ctxRawa.lineTo(BOAT_X + 196 - iRawa * 12, BOAT_Y + 104 + iRawa * 11);
    ctxRawa.stroke();
  }
}

function drawHullRawa(ctxRawa) {
  const hullGradRawa = ctxRawa.createLinearGradient(0, BOAT_Y, 0, BOAT_Y + 84);
  hullGradRawa.addColorStop(0, INK.boatWood);
  hullGradRawa.addColorStop(1, INK.boatWoodDark);
  ctxRawa.fillStyle = hullGradRawa;
  ctxRawa.beginPath();
  ctxRawa.moveTo(BOAT_X, BOAT_Y + 26);
  ctxRawa.lineTo(BOAT_X + 236, BOAT_Y + 18);
  ctxRawa.quadraticCurveTo(BOAT_X + 268, BOAT_Y + 20, BOAT_X + 252, BOAT_Y + 52);
  ctxRawa.quadraticCurveTo(BOAT_X + 210, BOAT_Y + 86, BOAT_X + 120, BOAT_Y + 86);
  ctxRawa.quadraticCurveTo(BOAT_X + 34, BOAT_Y + 84, BOAT_X + 12, BOAT_Y + 50);
  ctxRawa.quadraticCurveTo(BOAT_X - 4, BOAT_Y + 30, BOAT_X, BOAT_Y + 26);
  ctxRawa.closePath();
  ctxRawa.fill();
  ctxRawa.strokeStyle = INK.boatRim;
  ctxRawa.lineWidth = 3.2;
  ctxRawa.stroke();
  ctxRawa.strokeStyle = "rgba(60,34,10,0.65)";
  ctxRawa.lineWidth = 3;
  for (let plankRawa = 0; plankRawa < 3; plankRawa += 1) {
    ctxRawa.beginPath();
    ctxRawa.moveTo(BOAT_X + 18, BOAT_Y + 42 + plankRawa * 14);
    ctxRawa.quadraticCurveTo(BOAT_X + 130, BOAT_Y + 54 + plankRawa * 13, BOAT_X + 240, BOAT_Y + 38 + plankRawa * 13);
    ctxRawa.stroke();
  }
  ctxRawa.fillStyle = "#7d4e20";
  ctxRawa.fillRect(BOAT_X + 52, BOAT_Y + 12, 150, 14);
  ctxRawa.strokeStyle = INK.boatRim;
  ctxRawa.lineWidth = 2;
  ctxRawa.strokeRect(BOAT_X + 52, BOAT_Y + 12, 150, 14);
  drawCatchBasketRawa(ctxRawa);
}

function drawCatchBasketRawa(ctxRawa) {
  const basketXRawa = BOAT_X + 34;
  const basketYRawa = BOAT_Y - 6;
  ctxRawa.fillStyle = "#b9823a";
  ctxRawa.beginPath();
  ctxRawa.moveTo(basketXRawa, basketYRawa);
  ctxRawa.lineTo(basketXRawa + 58, basketYRawa);
  ctxRawa.lineTo(basketXRawa + 50, basketYRawa + 34);
  ctxRawa.lineTo(basketXRawa + 8, basketYRawa + 34);
  ctxRawa.closePath();
  ctxRawa.fill();
  ctxRawa.strokeStyle = "#5f3714";
  ctxRawa.lineWidth = 2.5;
  ctxRawa.stroke();
  ctxRawa.fillStyle = INK.coinGold;
  ctxRawa.beginPath();
  ctxRawa.ellipse(basketXRawa + 20, basketYRawa - 2, 15, 7, -0.4, 0, Math.PI * 2);
  ctxRawa.fill();
  ctxRawa.fillStyle = INK.silverFish;
  ctxRawa.beginPath();
  ctxRawa.ellipse(basketXRawa + 40, basketYRawa - 3, 13, 6, 0.35, 0, Math.PI * 2);
  ctxRawa.fill();
}

function drawFisherRawa(ctxRawa, worldRawa) {
  const leanRawa = worldRawa.mode === "reel" && worldRawa.holding ? 7 : 0;
  const xRawa = FISHER_POS.x + leanRawa;
  const yRawa = FISHER_POS.y;
  ctxRawa.fillStyle = "#24425c";
  ctxRawa.beginPath();
  ctxRawa.ellipse(xRawa - 6, yRawa + 26, 34, 13, 0, 0, Math.PI * 2);
  ctxRawa.fill();
  ctxRawa.fillStyle = INK.fisherCoat;
  ctxRawa.beginPath();
  ctxRawa.moveTo(xRawa - 24, yRawa + 30);
  ctxRawa.quadraticCurveTo(xRawa - 26, yRawa - 34, xRawa + 2, yRawa - 44);
  ctxRawa.quadraticCurveTo(xRawa + 30, yRawa - 36, xRawa + 28, yRawa + 30);
  ctxRawa.closePath();
  ctxRawa.fill();
  ctxRawa.strokeStyle = INK.boatRim;
  ctxRawa.lineWidth = 2.6;
  ctxRawa.stroke();
  ctxRawa.fillStyle = INK.fisherSkin;
  ctxRawa.beginPath();
  ctxRawa.arc(xRawa + 8, yRawa - 60, 17, 0, Math.PI * 2);
  ctxRawa.fill();
  ctxRawa.fillStyle = INK.fisherHat;
  ctxRawa.beginPath();
  ctxRawa.ellipse(xRawa + 8, yRawa - 72, 34, 9, -0.08, 0, Math.PI * 2);
  ctxRawa.fill();
  ctxRawa.beginPath();
  ctxRawa.ellipse(xRawa + 8, yRawa - 80, 19, 12, 0, Math.PI, Math.PI * 2);
  ctxRawa.fill();
  ctxRawa.strokeStyle = INK.fisherSkin;
  ctxRawa.lineWidth = 11;
  ctxRawa.lineCap = "round";
  ctxRawa.beginPath();
  ctxRawa.moveTo(xRawa + 20, yRawa - 28);
  ctxRawa.lineTo(xRawa + 74, yRawa - 44);
  ctxRawa.stroke();
  ctxRawa.beginPath();
  ctxRawa.moveTo(xRawa + 16, yRawa - 12);
  ctxRawa.lineTo(xRawa + 62, yRawa - 26);
  ctxRawa.stroke();
}

function drawLanternPoleRawa(ctxRawa, worldRawa) {
  ctxRawa.strokeStyle = "#4a2c10";
  ctxRawa.lineWidth = 7;
  ctxRawa.lineCap = "round";
  ctxRawa.beginPath();
  ctxRawa.moveTo(BOAT_X + 218, BOAT_Y + 22);
  ctxRawa.quadraticCurveTo(BOAT_X + 238, BOAT_Y - 42, LANTERN_POS.x, LANTERN_POS.y - 26);
  ctxRawa.stroke();
  const swayRawa = Math.sin(worldRawa.time * 1.8) * 4;
  ctxRawa.strokeStyle = "#2c1c0c";
  ctxRawa.lineWidth = 3;
  ctxRawa.beginPath();
  ctxRawa.moveTo(LANTERN_POS.x, LANTERN_POS.y - 26);
  ctxRawa.lineTo(LANTERN_POS.x + swayRawa, LANTERN_POS.y - 12);
  ctxRawa.stroke();
}

function drawLanternRawa(ctxRawa, worldRawa) {
  const swayRawa = Math.sin(worldRawa.time * 1.8) * 4;
  const xRawa = LANTERN_POS.x + swayRawa;
  const yRawa = LANTERN_POS.y;
  const haloGradRawa = ctxRawa.createRadialGradient(xRawa, yRawa, 4, xRawa, yRawa, 110);
  haloGradRawa.addColorStop(0, "rgba(255,220,140,0.92)");
  haloGradRawa.addColorStop(0.4, "rgba(255,183,3,0.42)");
  haloGradRawa.addColorStop(1, "rgba(255,183,3,0)");
  ctxRawa.fillStyle = haloGradRawa;
  ctxRawa.beginPath();
  ctxRawa.arc(xRawa, yRawa, 110, 0, Math.PI * 2);
  ctxRawa.fill();
  ctxRawa.fillStyle = "#3a2410";
  ctxRawa.fillRect(xRawa - 17, yRawa - 24, 34, 8);
  ctxRawa.fillRect(xRawa - 17, yRawa + 16, 34, 8);
  const glassGradRawa = ctxRawa.createRadialGradient(xRawa, yRawa, 2, xRawa, yRawa, 20);
  glassGradRawa.addColorStop(0, "#fff8dc");
  glassGradRawa.addColorStop(0.55, INK.lightCore);
  glassGradRawa.addColorStop(1, "#e08a1e");
  ctxRawa.fillStyle = glassGradRawa;
  ctxRawa.beginPath();
  ctxRawa.ellipse(xRawa, yRawa, 15, 20, 0, 0, Math.PI * 2);
  ctxRawa.fill();
  ctxRawa.strokeStyle = "#3a2410";
  ctxRawa.lineWidth = 3;
  ctxRawa.stroke();
  const flameRawa = 1 + Math.sin(worldRawa.time * 11) * 0.14;
  ctxRawa.fillStyle = "#fffdf2";
  ctxRawa.beginPath();
  ctxRawa.ellipse(xRawa, yRawa + 2, 5, 10 * flameRawa, 0, 0, Math.PI * 2);
  ctxRawa.fill();
}

function drawRodAndLineRawa(ctxRawa, worldRawa) {
  const bendRawa = worldRawa.mode === "reel" ? worldRawa.tension * 0.22 : 4;
  ctxRawa.strokeStyle = "#7d4e20";
  ctxRawa.lineWidth = 6;
  ctxRawa.lineCap = "round";
  ctxRawa.beginPath();
  ctxRawa.moveTo(FISHER_POS.x + 58, FISHER_POS.y - 30);
  ctxRawa.quadraticCurveTo(392, 118 + bendRawa, ROD_TIP.x, ROD_TIP.y + bendRawa);
  ctxRawa.stroke();
  ctxRawa.strokeStyle = "#c08a44";
  ctxRawa.lineWidth = 2.4;
  ctxRawa.beginPath();
  ctxRawa.moveTo(FISHER_POS.x + 58, FISHER_POS.y - 32);
  ctxRawa.quadraticCurveTo(392, 116 + bendRawa, ROD_TIP.x, ROD_TIP.y + bendRawa - 2);
  ctxRawa.stroke();
  if (worldRawa.mode === "aim") {
    drawAimMarkerRawa(ctxRawa, worldRawa);
    return;
  }
  if (worldRawa.mode === "over") return;
  const tipXRawa = ROD_TIP.x;
  const tipYRawa = ROD_TIP.y + bendRawa;
  const hookXRawa = worldRawa.hook.x;
  const hookYRawa = worldRawa.hook.y;
  const sagRawa = worldRawa.mode === "reel" ? Math.max(2, 26 - worldRawa.tension * 0.24) : 34;
  const lineColRawa = tensionColor(worldRawa.tension);
  ctxRawa.strokeStyle = "rgba(6,13,22,0.55)";
  ctxRawa.lineWidth = 7.5;
  ctxRawa.beginPath();
  ctxRawa.moveTo(tipXRawa, tipYRawa + 2);
  ctxRawa.quadraticCurveTo((tipXRawa + hookXRawa) / 2, Math.max(tipYRawa, hookYRawa) + sagRawa, hookXRawa, hookYRawa + 2);
  ctxRawa.stroke();
  ctxRawa.strokeStyle = lineColRawa;
  ctxRawa.lineWidth = 4.8;
  ctxRawa.beginPath();
  ctxRawa.moveTo(tipXRawa, tipYRawa);
  ctxRawa.quadraticCurveTo((tipXRawa + hookXRawa) / 2, Math.max(tipYRawa, hookYRawa) + sagRawa, hookXRawa, hookYRawa);
  ctxRawa.stroke();
  drawBobberRawa(ctxRawa, worldRawa, hookXRawa, hookYRawa);
  if (worldRawa.mode === "reel") drawPullTargetRawa(ctxRawa, worldRawa, hookXRawa, hookYRawa);
}

function drawBobberRawa(ctxRawa, worldRawa, xRawa, yRawa) {
  if (worldRawa.mode === "reel" || worldRawa.mode === "landed") return;
  ctxRawa.fillStyle = "#ef233c";
  ctxRawa.beginPath();
  ctxRawa.arc(xRawa, yRawa, 9.5, Math.PI, Math.PI * 2);
  ctxRawa.fill();
  ctxRawa.fillStyle = "#ffffff";
  ctxRawa.beginPath();
  ctxRawa.arc(xRawa, yRawa, 9.5, 0, Math.PI);
  ctxRawa.fill();
  ctxRawa.strokeStyle = "#10222f";
  ctxRawa.lineWidth = 2;
  ctxRawa.beginPath();
  ctxRawa.arc(xRawa, yRawa, 9.5, 0, Math.PI * 2);
  ctxRawa.stroke();
}

function drawPullTargetRawa(ctxRawa, worldRawa, xRawa, yRawa) {
  const pulseRawa = 1 + Math.sin(worldRawa.time * 8) * 0.12;
  ctxRawa.strokeStyle = tensionColor(worldRawa.tension);
  ctxRawa.lineWidth = 4.2;
  ctxRawa.beginPath();
  ctxRawa.arc(xRawa, yRawa, 25 * pulseRawa, 0, Math.PI * 2);
  ctxRawa.stroke();
  ctxRawa.beginPath();
  ctxRawa.moveTo(xRawa - 35, yRawa);
  ctxRawa.lineTo(xRawa - 15, yRawa);
  ctxRawa.moveTo(xRawa + 15, yRawa);
  ctxRawa.lineTo(xRawa + 35, yRawa);
  ctxRawa.moveTo(xRawa, yRawa - 35);
  ctxRawa.lineTo(xRawa, yRawa - 15);
  ctxRawa.moveTo(xRawa, yRawa + 15);
  ctxRawa.lineTo(xRawa, yRawa + 35);
  ctxRawa.stroke();
}

function drawAimMarkerRawa(ctxRawa, worldRawa) {
  const pulseRawa = 1 + Math.sin(worldRawa.time * 5) * 0.1;
  ctxRawa.strokeStyle = INK.lightCore;
  ctxRawa.lineWidth = 4.2;
  ctxRawa.setLineDash([10, 8]);
  ctxRawa.beginPath();
  ctxRawa.ellipse(worldRawa.aim.x, worldRawa.aim.y, 46 * pulseRawa, 19 * pulseRawa, 0, 0, Math.PI * 2);
  ctxRawa.stroke();
  ctxRawa.setLineDash([]);
  ctxRawa.fillStyle = INK.lightCore;
  ctxRawa.beginPath();
  ctxRawa.arc(worldRawa.aim.x, worldRawa.aim.y, 5.5, 0, Math.PI * 2);
  ctxRawa.fill();
}
