// Kopie aus lernapps/deutsch-medien-entdecken (main), Typen der App E24 angepasst.
// K-11 Quellen-Check: Regel, Generator mit vielen Seeds, Rückmeldungen und Verteilung der Lösungen.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import typenRaw from "../data/quellentypen.yaml?raw";
import themenRaw from "../data/quellenthemen.yaml?raw";
import meldungenRaw from "../data/meldungen.yaml?raw";
import { check, describe, generate, reason, solution, wrong, type Props } from "./QuellenCheck.ts";
import { FRAGEN, WERTE, urteilAus, wannWert, type Quellentyp, type Text, type Thema } from "./Quellenbaukasten.ts";

const basis = {
  themen: parse(themenRaw) as Thema[],
  quellentypen: parse(typenRaw) as Quellentyp[],
  meldungen: parse(meldungenRaw) as Text[],
};
const alle: Props = { ...basis, aktiv: "wer,wann,wozu,belege", typen: "website", urteil: true };

test("Regel: verlässlich nur mit allen vier, ohne Datum nie", () => {
  expect(urteilAus({ wer: "fach", wann: "passt", wozu: "informieren", belege: "genannt" })).toBe("verlaesslich");
  expect(urteilAus({ wer: "fach", wann: "kein", wozu: "informieren", belege: "genannt" })).toBe("vorsicht");
  expect(urteilAus({ wer: "unbekannt", wann: "passt", wozu: "informieren", belege: "keine" })).toBe("nicht");
  expect(urteilAus({ wer: "fach", wann: "passt", wozu: "verkaufen", belege: "keine" })).toBe("nicht");
  expect(urteilAus({ wer: "unbekannt", wann: "passt", wozu: "informieren", belege: "vage" })).toBe("nicht");
  expect(wannWert("alt", false)).toBe("passt");
  expect(wannWert("alt", true)).toBe("alt");
});

test("pruefen: Lösung richtig, falsche falsch, jede Stelle des Plans zählt, Urteile etwa gleich häufig", () => {
  const zahl: Record<string, number> = {};
  for (let seed = 1; seed <= 600; seed++) {
    const task = generate(seed, alle);
    const q = task.quellen[0]!;
    zahl[q.urteil] = (zahl[q.urteil] ?? 0) + 1;
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), alle)).toContain("Wozu?");
    for (const f of FRAGEN) {
      for (const w of WERTE[f]) {
        if (w === q.werte[f]) continue;
        const a = solution(task);
        a[f] = { wert: w, stelle: q.orte[f][0]! };
        expect(reason(task, a, alle)).not.toMatch(/[{}]|^r\./);
      }
    }
    for (const f of FRAGEN) {
      for (const ort of q.orte[f]) {
        const a = solution(task);
        a[f] = { wert: q.werte[f], stelle: ort };
        expect(check(task, a)).toBe(true);
      }
    }
    const falscheStelle = solution(task);
    falscheStelle.wer = { wert: q.werte.wer, stelle: "kopf" };
    expect(reason(task, falscheStelle, alle)).toContain("Stelle");
    expect(describe(task, alle).task).toContain(q.frage);
  }
  for (const u of ["verlaesslich", "vorsicht", "nicht"]) expect(zahl[u]).toBeGreaterThan(130);
});

test("Rückmeldung zum Urteil verrät die Lösung nicht", () => {
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, alle);
    for (const u of ["verlaesslich", "vorsicht", "nicht"] as const) {
      if (u === task.quellen[0]!.urteil) continue;
      const a = { ...solution(task), urteil: u };
      expect(check(task, a)).toBe(false);
      expect(reason(task, a, alle)!.length).toBeGreaterThan(20);
    }
  }
});

test("eine Frage: jeder Wert kommt oft vor", () => {
  const props: Props = { ...basis, aktiv: "wer", typen: "website" };
  const zahl: Record<string, number> = {};
  for (let seed = 1; seed <= 300; seed++) {
    const w = generate(seed, props).quellen[0]!.werte.wer;
    zahl[w] = (zahl[w] ?? 0) + 1;
  }
  for (const w of ["fach", "ohne", "unbekannt"]) expect(zahl[w]).toBeGreaterThan(60);
});

for (const stufe of ["eine", "mehrere"] as const) {
  test(`vergleichen (${stufe}): Urteile verschieden, beide Antworten kommen vor`, () => {
    const props: Props = { ...basis, aktiv: "wer,wann,wozu,belege", typen: "website", modus: "vergleichen", stufe };
    const zahl: Record<string, number> = {};
    for (let seed = 1; seed <= 400; seed++) {
      const task = generate(seed, props);
      const [a, b] = task.quellen;
      expect(a!.urteil).not.toBe(b!.urteil);
      const unterschiede = FRAGEN.filter((f) => a!.werte[f] !== b!.werte[f]).length;
      expect(stufe === "eine" ? unterschiede === 1 : unterschiede >= 2).toBe(true);
      const l = solution(task);
      zahl[l.wahl!] = (zahl[l.wahl!] ?? 0) + 1;
      expect(check(task, l)).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), props)).toBeTruthy();
    }
    expect(zahl["A"]).toBeGreaterThan(150);
    expect(zahl["B"]).toBeGreaterThan(150);
  });
}

test("die Website: Wer und Wann stehen auf Unterseiten, Belege-Werte eigener Typen zählen wie die Kernwerte", () => {
  for (let seed = 1; seed <= 100; seed++) {
    const q = generate(seed, alle).quellen[0]!;
    const seite = (rolle: string) => q.stellen.find((s) => s.rolle === rolle)!.seite;
    expect(seite("autor")).toBe("Über uns");
    expect(seite("datum")).toBe("Aktuelles");
    expect(q.orte.wer).toEqual(["autor", "fuss"]);
    expect(q.grund.length).toBeGreaterThan(10);
  }
  expect(urteilAus({ wer: "fach", wann: "passt", wozu: "informieren", belege: "messung" })).toBe("verlaesslich");
  expect(urteilAus({ wer: "fach", wann: "passt", wozu: "informieren", belege: "erfahrung" })).toBe("vorsicht");
});

test("„neu“ ist höchstens wenige Tage alt: auch bei einer Frage nach heute gilt das Datum", () => {
  for (const id of ["datum.neu", "datum.neu.1", "datum.neu.2"]) {
    expect(basis.meldungen.find((m) => m.id === id)!.text).toMatch(/^(heute|gestern|vor [23] Tagen)$/);
  }
});

test("Rollen passen zu jedem gezogenen Vornamen: kein Berufswort mit grammatischem Geschlecht", () => {
  for (const t of basis.themen) {
    for (const rolle of [t.fachRolle, t.ohneRolle]) expect(rolle).toMatch(/^(Fachkraft|leitet|führt|sammelt|hat) /);
  }
});
