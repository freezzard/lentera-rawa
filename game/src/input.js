// Masukan Lentera Rawa: mouse + keyboard, satu tombol tahan-lepas.
import { RAWA_W, RAWA_H } from "./palette.js";
import { clampRawa } from "./rng.js";
import { startCastRawa } from "./reeling.js";

export function attachInputRawa(canvasRawa, worldRefRawa, onRestartRawa) {
  const pressRawa = () => {
    const worldRawa = worldRefRawa.current;
    if (worldRawa.holding) return;
    worldRawa.holding = true;
    worldRawa.pressEdge = true;
    if (worldRawa.mode === "aim" && !worldRawa.paused) startCastRawa(worldRawa);
  };
  const releaseRawa = () => {
    const worldRawa = worldRefRawa.current;
    worldRawa.holding = false;
    worldRawa.releaseEdge = true;
  };
  const moveAimRawa = (clientXRawa, clientYRawa) => {
    const rectRawa = canvasRawa.getBoundingClientRect();
    const xRawa = ((clientXRawa - rectRawa.left) / rectRawa.width) * RAWA_W;
    const yRawa = ((clientYRawa - rectRawa.top) / rectRawa.height) * RAWA_H;
    const worldRawa = worldRefRawa.current;
    worldRawa.aim.x = clampRawa(xRawa, 380, 1180);
    worldRawa.aim.y = clampRawa(yRawa, 330, 650);
  };
  canvasRawa.addEventListener("pointermove", (eventRawa) => {
    moveAimRawa(eventRawa.clientX, eventRawa.clientY);
  });
  canvasRawa.addEventListener("pointerdown", (eventRawa) => {
    moveAimRawa(eventRawa.clientX, eventRawa.clientY);
    pressRawa();
  });
  window.addEventListener("pointerup", releaseRawa);
  window.addEventListener("keydown", (eventRawa) => {
    const worldRawa = worldRefRawa.current;
    if (eventRawa.code === "Space" || eventRawa.code === "Enter") {
      eventRawa.preventDefault();
      pressRawa();
    }
    if (eventRawa.code === "KeyR") onRestartRawa();
    if (eventRawa.code === "KeyP") worldRawa.paused = !worldRawa.paused;
    if (eventRawa.code === "KeyH") worldRawa.showHelp = !worldRawa.showHelp;
    const stepRawa = 26;
    if (eventRawa.code === "ArrowLeft" || eventRawa.code === "KeyA") worldRawa.aim.x = clampRawa(worldRawa.aim.x - stepRawa, 380, 1180);
    if (eventRawa.code === "ArrowRight" || eventRawa.code === "KeyD") worldRawa.aim.x = clampRawa(worldRawa.aim.x + stepRawa, 380, 1180);
    if (eventRawa.code === "ArrowUp" || eventRawa.code === "KeyW") worldRawa.aim.y = clampRawa(worldRawa.aim.y - stepRawa, 330, 650);
    if (eventRawa.code === "ArrowDown" || eventRawa.code === "KeyS") worldRawa.aim.y = clampRawa(worldRawa.aim.y + stepRawa, 330, 650);
  });
  window.addEventListener("keyup", (eventRawa) => {
    if (eventRawa.code === "Space" || eventRawa.code === "Enter") releaseRawa();
  });
  return { pressRawa, releaseRawa };
}
