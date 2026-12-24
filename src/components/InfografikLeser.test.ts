import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import rawThemen from "../data/infografik-themen.yaml?raw";
import rawTexte from "../data/infografik-texte.yaml?raw";
import { check, describe, generate, reason, solution, wrong, type Props } from "./InfografikLeser.ts";

const themen = parse(rawThemen) as Props["themen"];
const texte = parse(rawTexte) as Props["texte"];

test("viele Startwerte: Lösung richtig, falsch falsch, Werte passen zum Trend und die Begründung verrät nichts", () => {
  for (const art of ["ablesen", "verknuepfen", "aussage"]) {
    const props: Props = { themen, art, texte };
    for (let seed = 1; seed <= 300; seed++) {
      const task = generate(seed, props);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(new Set(task.werte).size).toBe(4);
      expect(task.werte.every((w) => w >= 4 && w <= 24 && w % 2 === 0)).toBe(true);
      const grund = reason(task, wrong(task), props)!;
      expect(grund).toBeTruthy();
      expect(grund).not.toContain("{");
      expect(task.frage).not.toContain("{");
      if (task.optionen.length) expect(new Set(task.optionen.map((o) => o.text)).size).toBe(4);
      expect(describe(task, props).task).not.toContain("{");
    }
  }
});

test("Zahlen mit Komma oder Leerzeichen zählen, Unsinn nicht", () => {
  const props: Props = { themen, art: "ablesen", texte };
  const task = generate(2, props);
  expect(check(task, ` ${task.richtig} `)).toBe(true);
  expect(check(task, "viele")).toBe(false);
  expect(check(task, "")).toBe(false);
});
