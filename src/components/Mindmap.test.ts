import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import rawTiere from "../data/mindmap.yaml?raw";
import rawTexte from "../data/mindmap-texte.yaml?raw";
import { MITTE, baum, check, ebene, generate, reason, solution, wrong, type Props } from "./Mindmap.ts";

const tiere = parse(rawTiere) as Props["tiere"];
const texte = parse(rawTexte) as Props["texte"];
const props: Props = { tiere, texte };

test("Daten: jeder Knoten hängt am Baum, Äste haben Fragen, Blätter Sätze, jedes Tier hat Unteräste", () => {
  for (const t of tiere) {
    const ids = t.knoten.map((k) => k.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const k of t.knoten) {
      expect([MITTE, ...ids]).toContain(k.eltern);
      const kinder = t.knoten.some((x) => x.eltern === k.id);
      expect(kinder ? k.frage : k.satz, `${t.id} ${k.id}`).toBeTruthy();
    }
    expect(Math.max(...t.knoten.map((k) => ebene(t.knoten, k.id, undefined)))).toBe(3);
  }
});

test("viele Startwerte: Lösung richtig, Ebenenfehler falsch und erklärt, der ganze Baum steht in der Lösung", () => {
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, props);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), props)).toContain("zu weit oben");
    expect(baum(task, solution(task))).toHaveLength(task.karten.length);
  }
});

test("ein Kreis in der Antwort hängt das Programm nicht auf", () => {
  const task = generate(4, props);
  const a = solution(task);
  const ast = task.karten.filter((k) => k.eltern === MITTE);
  a[ast[0]!.id] = ast[1]!.id;
  a[ast[1]!.id] = ast[0]!.id;
  expect(check(task, a)).toBe(false);
  expect(reason(task, a, props)).toBeTruthy();
});
