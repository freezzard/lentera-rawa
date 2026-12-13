// HUD tebal terbaca thumbnail: minyak, skor, ketegangan, log tangkapan.
import { RAWA_W, INK, tensionColor, oilStateLabelRawa } from "./palette.js";
import { SPECIES_RAWA, SPECIES_ORDER_RAWA } from "./species.js";
import { promptForModeRawa } from "./reeling.js";

function plateRawa(ctxRawa, xRawa, yRawa, wRawa, hRawa) {
  ctxRawa.fillStyle = INK.hudPlate;
  ctxRawa.beginPath();
  ctxRawa.roundRect(xRawa, yRawa, wRawa, hRawa, 12);
  ctxRawa.fill();
  ctxRawa.strokeStyle = "rgba(255,209,102,0.7)";
  ctxRawa.lineWidth = 2;
  ctxRawa.stroke();
}

export function drawHudRawa(ctxRawa, worldRawa) {
  drawTitleRawa(ctxRawa);
  drawOilMeterRawa(ctxRawa, worldRawa);
  drawScorePlateRawa(ctxRawa, worldRawa);
  drawTensionBarRawa(ctxRawa, worldRawa);
  drawCatchLogRawa(ctxRawa, worldRawa);
  drawPromptRawa(ctxRawa, worldRawa);
  if (worldRawa.bannerT > 0 && worldRawa.banner) drawBannerRawa(ctxRawa, worldRawa);
  if (worldRawa.mode === "bite") drawBiteMarkRawa(ctxRawa, worldRawa);
  if (worldRawa.mode === "over") drawOverPanelRawa(ctxRawa, worldRawa);
  if (worldRawa.showHelp) drawHelpPanelRawa(ctxRawa);
  if (worldRawa.paused) drawPausedRawa(ctxRawa);
}

function drawTitleRawa(ctxRawa) {
  ctxRawa.textAlign = "center";
  ctxRawa.font = "900 42px Georgia, serif";
  ctxRawa.fillStyle = "rgba(6,13,22,0.75)";
  ctxRawa.fillText("LENTERA RAWA", RAWA_W / 2 + 3, 53);
  ctxRawa.fillStyle = INK.lightCore;
  ctxRawa.fillText("LENTERA RAWA", RAWA_W / 2, 50);
  ctxRawa.font = "700 17px system-ui, sans-serif";
  ctxRawa.fillStyle = INK.hudText;
  ctxRawa.fillText("minyak = waktu + cahaya · ikan datang ke cahaya", RAWA_W / 2, 78);
}

function drawOilMeterRawa(ctxRawa, worldRawa) {
  const xRawa = 24;
  const yRawa = 22;
  plateRawa(ctxRawa, xRawa - 10, yRawa - 8, 330, 74);
  ctxRawa.textAlign = "left";
  ctxRawa.font = "900 19px system-ui, sans-serif";
  ctxRawa.fillStyle = INK.hudText;
  ctxRawa.fillText("MINYAK LENTERA", xRawa, yRawa + 14);
  ctxRawa.font = "700 15px system-ui, sans-serif";
  ctxRawa.fillStyle = INK.hudDim;
  ctxRawa.fillText(oilStateLabelRawa(worldRawa.oil), xRawa + 196, yRawa + 14);
  ctxRawa.fillStyle = "rgba(255,246,224,0.18)";
  ctxRawa.beginPath();
  ctxRawa.roundRect(xRawa, yRawa + 22, 220, 26, 8);
  ctxRawa.fill();
  const oilFracRawa = Math.max(0, Math.min(100, worldRawa.oil)) / 100;
  const oilGradRawa = ctxRawa.createLinearGradient(xRawa, 0, xRawa + 220, 0);
  oilGradRawa.addColorStop(0, "#e08a1e");
  oilGradRawa.addColorStop(1, INK.lightCore);
  ctxRawa.fillStyle = worldRawa.oil < 22 ? INK.dangerRed : oilGradRawa;
  ctxRawa.beginPath();
  ctxRawa.roundRect(xRawa, yRawa + 22, Math.max(10, 220 * oilFracRawa), 26, 8);
  ctxRawa.fill();
  ctxRawa.strokeStyle = INK.hudText;
  ctxRawa.lineWidth = 2;
  ctxRawa.beginPath();
  ctxRawa.roundRect(xRawa, yRawa + 22, 220, 26, 8);
  ctxRawa.stroke();
  ctxRawa.font = "900 26px system-ui, sans-serif";
  ctxRawa.fillStyle = INK.hudText;
  ctxRawa.fillText(`${Math.round(worldRawa.oil)}%`, xRawa + 232, yRawa + 46);
}

function drawScorePlateRawa(ctxRawa, worldRawa) {
  const xRawa = RAWA_W - 318;
  plateRawa(ctxRawa, xRawa, 14, 294, 74);
  ctxRawa.textAlign = "left";
  ctxRawa.font = "900 19px system-ui, sans-serif";
  ctxRawa.fillStyle = INK.hudDim;
  ctxRawa.fillText("SKOR MALAM INI", xRawa + 18, 40);
  ctxRawa.font = "900 34px system-ui, sans-serif";
  ctxRawa.fillStyle = INK.coinGold;
  ctxRawa.fillText(`${worldRawa.score} koin`, xRawa + 18, 76);
  ctxRawa.textAlign = "right";
  ctxRawa.font = "800 20px system-ui, sans-serif";
  ctxRawa.fillStyle = INK.hudText;
  ctxRawa.fillText(`${worldRawa.catches} ikan`, xRawa + 276, 76);
}

function drawTensionBarRawa(ctxRawa, worldRawa) {
  const xRawa = RAWA_W - 64;
  const yRawa = 238;
  const hRawa = 240;
  plateRawa(ctxRawa, xRawa - 16, yRawa - 44, 76, hRawa + 62);
  ctxRawa.textAlign = "center";
  ctxRawa.font = "900 17px system-ui, sans-serif";
  ctxRawa.fillStyle = INK.hudText;
  ctxRawa.fillText("SENAR", xRawa + 14, yRawa - 18);
  ctxRawa.fillStyle = "rgba(255,246,224,0.16)";
  ctxRawa.beginPath();
  ctxRawa.roundRect(xRawa, yRawa, 28, hRawa, 9);
  ctxRawa.fill();
  const fracRawa = Math.max(0, Math.min(100, worldRawa.tension)) / 100;
  const gradRawa = ctxRawa.createLinearGradient(0, yRawa + hRawa, 0, yRawa);
  gradRawa.addColorStop(0, INK.lineCalm);
  gradRawa.addColorStop(0.55, INK.lineWarm);
  gradRawa.addColorStop(1, INK.lineDanger);
  ctxRawa.fillStyle = gradRawa;
  ctxRawa.beginPath();
  ctxRawa.roundRect(xRawa, yRawa + hRawa * (1 - fracRawa), 28, Math.max(6, hRawa * fracRawa), 9);
  ctxRawa.fill();
  ctxRawa.strokeStyle = INK.hudText;
  ctxRawa.lineWidth = 2;
  ctxRawa.beginPath();
  ctxRawa.roundRect(xRawa, yRawa, 28, hRawa, 9);
  ctxRawa.stroke();
  ctxRawa.strokeStyle = INK.dangerRed;
  ctxRawa.lineWidth = 4;
  ctxRawa.beginPath();
  ctxRawa.moveTo(xRawa - 8, yRawa + 4);
  ctxRawa.lineTo(xRawa + 36, yRawa + 4);
  ctxRawa.stroke();
  ctxRawa.font = "900 21px system-ui, sans-serif";
  ctxRawa.fillStyle = tensionColor(worldRawa.tension);
  ctxRawa.fillText(`${Math.round(worldRawa.tension)}%`, xRawa + 14, yRawa + hRawa + 34);
}

function drawCatchLogRawa(ctxRawa, worldRawa) {
  const xRawa = 24;
  const yRawa = 512;
  const wRawa = 318;
  plateRawa(ctxRawa, xRawa, yRawa, wRawa, 168);
  ctxRawa.textAlign = "left";
  ctxRawa.font = "900 19px system-ui, sans-serif";
  ctxRawa.fillStyle = INK.lightCore;
  ctxRawa.fillText("LOG TANGKAPAN HARI INI", xRawa + 16, yRawa + 30);
  SPECIES_ORDER_RAWA.forEach((idRawa, idxRawa) => {
    const speciesRawa = SPECIES_RAWA[idRawa];
    const rowYRawa = yRawa + 62 + idxRawa * 32;
    ctxRawa.fillStyle = speciesRawa.body;
    ctxRawa.beginPath();
    ctxRawa.ellipse(xRawa + 30, rowYRawa - 7, 15, 8, 0, 0, Math.PI * 2);
    ctxRawa.fill();
    ctxRawa.beginPath();
    ctxRawa.moveTo(xRawa + 16, rowYRawa - 7);
    ctxRawa.lineTo(xRawa + 5, rowYRawa - 15);
    ctxRawa.lineTo(xRawa + 5, rowYRawa + 1);
    ctxRawa.closePath();
    ctxRawa.fill();
    ctxRawa.font = "800 19px system-ui, sans-serif";
    ctxRawa.fillStyle = INK.hudText;
    ctxRawa.fillText(speciesRawa.name, xRawa + 56, rowYRawa);
    ctxRawa.textAlign = "right";
    ctxRawa.fillText(`x${worldRawa.log[idRawa]}`, xRawa + 226, rowYRawa);
    ctxRawa.fillStyle = INK.coinGold;
    ctxRawa.fillText(`${worldRawa.log[idRawa] * speciesRawa.value}`, xRawa + wRawa - 16, rowYRawa);
    ctxRawa.textAlign = "left";
  });
  ctxRawa.strokeStyle = "rgba(255,209,102,0.5)";
  ctxRawa.lineWidth = 2;
  ctxRawa.beginPath();
  ctxRawa.moveTo(xRawa + 16, yRawa + 140);
  ctxRawa.lineTo(xRawa + wRawa - 16, yRawa + 140);
  ctxRawa.stroke();
  ctxRawa.font = "900 20px system-ui, sans-serif";
  ctxRawa.fillStyle = INK.hudText;
  ctxRawa.fillText("Nilai hari ini", xRawa + 16, yRawa + 162);
  ctxRawa.textAlign = "right";
  ctxRawa.fillStyle = INK.coinGold;
  ctxRawa.fillText(`${worldRawa.logValue} koin`, xRawa + wRawa - 16, yRawa + 162);
  ctxRawa.textAlign = "left";
}

function drawPromptRawa(ctxRawa, worldRawa) {
  const textRawa = promptForModeRawa(worldRawa);
  if (!textRawa) return;
  ctxRawa.font = "900 25px system-ui, sans-serif";
  const wRawa = ctxRawa.measureText(textRawa).width + 52;
  const xRawa = (RAWA_W - wRawa) / 2;
  plateRawa(ctxRawa, xRawa, 652, wRawa, 50);
  ctxRawa.textAlign = "center";
  ctxRawa.fillStyle = worldRawa.mode === "bite" || worldRawa.surgeActive > 0 ? "#ffb3ba" : INK.hudText;
  ctxRawa.fillText(textRawa, RAWA_W / 2, 686);
}

function drawBannerRawa(ctxRawa, worldRawa) {
  const alphaRawa = Math.min(1, worldRawa.bannerT / 0.5);
  ctxRawa.save();
  ctxRawa.globalAlpha = alphaRawa;
  ctxRawa.font = "900 34px system-ui, sans-serif";
  const wRawa = ctxRawa.measureText(worldRawa.banner).width + 64;
  plateRawa(ctxRawa, (RAWA_W - wRawa) / 2, 108, wRawa, 58);
  ctxRawa.textAlign = "center";
  ctxRawa.fillStyle = INK.coinGold;
  ctxRawa.fillText(worldRawa.banner, RAWA_W / 2, 147);
  ctxRawa.restore();
}

function drawBiteMarkRawa(ctxRawa, worldRawa) {
  const bounceRawa = Math.abs(Math.sin(worldRawa.time * 14)) * 12;
  ctxRawa.font = "900 64px system-ui, sans-serif";
  ctxRawa.textAlign = "center";
  ctxRawa.fillStyle = "rgba(6,13,22,0.8)";
  ctxRawa.fillText("!", worldRawa.hook.x + 3, worldRawa.hook.y - 44 - bounceRawa + 3);
  ctxRawa.fillStyle = INK.dangerRed;
  ctxRawa.fillText("!", worldRawa.hook.x, worldRawa.hook.y - 44 - bounceRawa);
}

function drawOverPanelRawa(ctxRawa, worldRawa) {
  plateRawa(ctxRawa, 390, 196, 500, 300);
  ctxRawa.textAlign = "center";
  ctxRawa.font = "900 42px Georgia, serif";
  ctxRawa.fillStyle = INK.lightCore;
  ctxRawa.fillText("MINYAK HABIS", 640, 258);
  ctxRawa.font = "800 24px system-ui, sans-serif";
  ctxRawa.fillStyle = INK.hudText;
  ctxRawa.fillText(`Tangkapan: ${worldRawa.catches} ikan`, 640, 308);
  ctxRawa.fillText(`Ikan terbaik: ${worldRawa.bestCatch} koin`, 640, 346);
  ctxRawa.font = "900 36px system-ui, sans-serif";
  ctxRawa.fillStyle = INK.coinGold;
  ctxRawa.fillText(`Nilai hari ini: ${worldRawa.logValue} koin`, 640, 404);
  ctxRawa.font = "800 22px system-ui, sans-serif";
  ctxRawa.fillStyle = INK.hudText;
  ctxRawa.fillText("Tekan R untuk malam baru", 640, 452);
}

function drawHelpPanelRawa(ctxRawa) {
  plateRawa(ctxRawa, 340, 150, 600, 330);
  ctxRawa.textAlign = "center";
  ctxRawa.font = "900 34px Georgia, serif";
  ctxRawa.fillStyle = INK.lightCore;
  ctxRawa.fillText("CARA MAIN", 640, 202);
  ctxRawa.font = "700 22px system-ui, sans-serif";
  ctxRawa.fillStyle = INK.hudText;
  const linesRawa = [
    "Mouse / panah: arahkan kail ke lingkaran cahaya",
    "Klik / Spasi: lempar kail, lalu tekan saat GIGIT",
    "TAHAN: menggulung ikan ke perahu",
    "LEPAS: redakan senar saat ikan melawan",
    "Senar 100% = putus. Belut minyak: minyak +15%",
    "H bantuan · P jeda · R malam baru",
  ];
  linesRawa.forEach((lineRawa, idxRawa) => {
    ctxRawa.fillText(lineRawa, 640, 252 + idxRawa * 38);
  });
}

function drawPausedRawa(ctxRawa) {
  ctxRawa.font = "900 40px system-ui, sans-serif";
  ctxRawa.textAlign = "center";
  ctxRawa.fillStyle = INK.hudText;
  ctxRawa.fillText("JEDA — tekan P untuk lanjut", 640, 360);
}
