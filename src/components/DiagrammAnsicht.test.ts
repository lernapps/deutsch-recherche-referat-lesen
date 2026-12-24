// Kopie aus lernapps/deutsch-lesestrategien (main); der Test dort prüft DiagrammLeser, hier nur die Vorlage.
import { expect, test } from "vite-plus/test";
import quelle from "./DiagrammAnsicht.vue?raw";

test("die Werte stehen auch für Vorleseprogramme in einer Tabelle", () => {
  expect(quelle).toContain("dg-vorlesen");
});
