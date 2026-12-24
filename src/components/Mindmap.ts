// Die Logik von Mindmap.vue. Neu in lernapps/deutsch-recherche-referat-lesen (E24, lernapps/apps#1499).
//
// Ein erfundenes Tier als Sachtext; das Kind hängt jedes Stichwort an seinen Oberbegriff (Mitte, Ast oder Unterast).
// Geprüft wird die Struktur, nicht die Wörter.
import { fuellen, mischen, zufall } from "./Zufall.ts";

export interface Knoten {
  /** @verbatim */
  id: string;
  wort: string;
  /** @verbatim */
  eltern: string;
  frage?: string | undefined;
  satz?: string | undefined;
}

export interface Tier {
  /** @verbatim */
  id: string;
  tier: string;
  knoten: Knoten[];
}

export interface Texte {
  /** @verbatim */
  id?: string | undefined;
  auftrag: string;
  haengt: string;
  waehle: string;
  mindmap: string;
  offen: string;
  zuHoch: string;
  zuTief: string;
  falsch: string;
  keinOber: string;
  imText: string;
  anzahl: string;
  unbeantwortet: string;
  loesung: string;
}

export interface Props {
  tiere: Tier[];
  /** Ein Eintrag mit allen Texten. */
  texte: Texte[];
}

export const MITTE = "mitte";

export interface Task {
  tier: string;
  /** Die Karten in gemischter Reihenfolge. */
  karten: Knoten[];
  /** Die Sätze des Textes. */
  text: string;
}

export type Answer = Record<string, string>;

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  next();
  const t = props.tiere[seed % props.tiere.length] as Tier;
  const saetze = t.knoten.filter((k) => k.satz).map((k) => k.satz as string);
  return {
    tier: t.tier,
    karten: mischen(t.knoten, next),
    text: `Das Tier in diesem Text heißt ${t.tier}. ${mischen(saetze, next).join(" ")}`,
  };
}

/** Ebene eines Knotens: Mitte 0, Ast 1, Unterast oder Blatt tiefer. */
export function ebene(karten: Knoten[], id: string, eltern: Answer | undefined): number {
  let n = 0;
  let hier = id;
  while (hier !== MITTE && n <= karten.length) {
    hier = eltern ? (eltern[hier] ?? MITTE) : (karten.find((k) => k.id === hier)?.eltern ?? MITTE);
    n++;
  }
  return n;
}

const falsche = (task: Task, answer: Answer) => task.karten.filter((k) => answer[k.id] !== k.eltern);

export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined || answer === null) return false;
  return falsche(task, answer).length === 0;
}

export function solution(task: Task): Answer {
  return Object.fromEntries(task.karten.map((k) => [k.id, k.eltern]));
}

/** Die typische falsche Antwort: ein Blatt hängt eine Ebene zu hoch. */
export function wrong(task: Task): Answer {
  const a = solution(task);
  const tief = task.karten.find((k) => k.satz !== undefined && ebene(task.karten, k.id, undefined) > 1) as Knoten;
  a[tief.id] = MITTE;
  return a;
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === null) return undefined;
  const offen = falsche(task, answer);
  const k = offen[0];
  if (k === undefined) return undefined;
  const t = props.texte[0] as Texte;
  const wahl = answer[k.id] ?? MITTE;
  const gewaehlt = wahl === MITTE ? task.tier : (task.karten.find((x) => x.id === wahl)?.wort ?? wahl);
  const soll = ebene(task.karten, k.id, undefined);
  const ist = wahl === MITTE ? 1 : ebene(task.karten, wahl, undefined) + 1;
  const teile: string[] = [];
  if (ist < soll) teile.push(fuellen(t.zuHoch, { wort: k.wort }));
  else if (ist > soll) teile.push(fuellen(t.zuTief, { wort: k.wort, gewaehlt }));
  else {
    const frage = task.karten.find((x) => x.id === wahl)?.frage;
    // Ein Stichwort ohne Leitfrage ist kein Oberbegriff.
    teile.push(frage ? fuellen(t.falsch, { wort: k.wort, frage }) : fuellen(t.keinOber, { wort: k.wort, gewaehlt }));
  }
  if (k.satz) teile.push(fuellen(t.imText, { satz: k.satz }));
  if (offen.length > 1) teile.push(fuellen(t.anzahl, { n: offen.length }));
  return teile.join(" ");
}

export function unanswered(props: Props, _lang?: string): string {
  return (props.texte[0] as Texte).unbeantwortet;
}

/** Die Mindmap als eingerückte Liste. */
export function baum(task: Task, eltern: Answer, id = MITTE, tiefe = 0): string[] {
  return task.karten
    .filter((k) => eltern[k.id] === id)
    .flatMap((k) => [`${"  ".repeat(tiefe)}- ${k.wort}`, ...baum(task, eltern, k.id, tiefe + 1)]);
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const t = props.texte[0] as Texte;
  return {
    task: [t.auftrag, "", task.text, "", task.karten.map((k) => k.wort).join(" · ")].join("\n"),
    solution: [`**${task.tier}**`, ...baum(task, solution(task))].join("\n"),
  };
}

export const about = {
  task: "Ein kurzer Text über ein erfundenes Tier und Stichwörter. Das Kind hängt jedes Stichwort an Mitte, Ast oder Unterast.",
  answer: "Je Stichwort eine Auswahl, dann „Prüfen“.",
  correct: "Jedes Stichwort hängt an seinem Oberbegriff.",
  mistakes: ["Ein Beispiel direkt an die Mitte gehängt.", "Ein Oberbegriff unter einen anderen Ast gehängt."],
};
