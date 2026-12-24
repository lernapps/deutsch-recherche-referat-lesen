import { expect, test } from "vite-plus/test";
import quelle from "./Vortragsuhr.vue?raw";

test("die Uhr speichert nichts, nimmt nichts auf und räumt ihren Takt ab", () => {
  expect(quelle).not.toMatch(/localStorage|indexedDB|MediaRecorder|getUserMedia|fetch\(/);
  expect(quelle).toContain("onUnmounted(halte)");
});
