import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import rawDaten from "../data/beitraege-daten.yaml?raw";
import rawTexte from "../data/beitraege-texte.yaml?raw";
import {
  FRAGEN,
  check,
  describe,
  etiketten,
  generate,
  reason,
  schluessel,
  solution,
  urteilVon,
  wrong,
  type Props,
} from "./BeitragsCheck.ts";

const props: Props = { daten: parse(rawDaten) as Props["daten"], texte: parse(rawTexte) as Props["texte"] };
const texte = props.texte[0]!;

test("die Urteilsregel", () => {
  expect(urteilVon(true, "alle", "ich")).toBe("nicht");
  expect(urteilVon(true, "freunde", "ich")).toBe("aendern");
  expect(urteilVon(false, "freunde", "ungefragt")).toBe("aendern");
  expect(urteilVon(false, "alle", "gefragt")).toBe("aendern");
  expect(urteilVon(false, "freunde", "gefragt")).toBe("so");
  expect(urteilVon(false, "alle", "ich")).toBe("so");
  expect(urteilVon(false, "alle", "ich", true)).toBe("aendern");
});

test("viele Startwerte: Lösung richtig, falsch falsch, Texte gefüllt, alle Urteile kommen vor", () => {
  const gesehen = new Set<string>();
  for (let seed = 1; seed <= 300; seed++) {
    const task = generate(seed, props);
    gesehen.add(task.urteil);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), props)).toBeTruthy();
    const d = describe(task, props);
    expect(d.task + d.solution).not.toMatch(/\{|undefined/);
    for (const f of FRAGEN) expect(texte[schluessel(f, task.werte[f])]).toBeTruthy();
    for (const f of FRAGEN) expect(reason(task, { ...solution(task), [f]: "x" }, props)).toBeTruthy();
  }
  expect([...gesehen].sort()).toEqual(["aendern", "nicht", "so"]);
});

test("der Beitrag verrät Sichtbarkeit und Dauer nicht durch ein Etikett", () => {
  const wege = ["werFreunde", "werAlle", "dBleibt", "dKurz", "dWeg", "freunde", "alle"].map((k) => texte[k]!);
  for (let seed = 1; seed <= 300; seed++) {
    const task = generate(seed, props);
    const sichtbar = describe(task, props).task;
    expect(sichtbar).toContain(task.umstand);
    expect(sichtbar).not.toContain(texte["sichtbar"]);
    expect(sichtbar).not.toContain(texte["dauer"]);
    expect(sichtbar).not.toContain("24 Stunden");
    for (const w of wege) expect(task.umstand).not.toContain(w);
  }
});

test("Etiketten erscheinen nur zu richtig beantworteten Fragen", () => {
  const task = generate(1, props);
  expect(etiketten(task, texte, undefined)).toEqual([]);
  expect(etiketten(task, texte, solution(task))).toHaveLength(2);
  expect(etiketten(task, texte, { ...solution(task), wer: "x" }).map(([a]) => a)).toEqual([texte["dauer"]]);
});
