// Die Logik von BeitragsCheck.vue: der Quellen-Check „umgekehrt“ (K-11), hier als eigene Komponente, weil Aufgabe,
// Antworten und Urteil anders sind als beim Prüfen fremder Quellen. Neu in lernapps/deutsch-recherche-referat-lesen
// (E24, lernapps/apps#1499).
//
// Urteil: „nicht teilen“, wenn Privates für alle sichtbar ist. „ändern“, wenn Andere nicht gefragt wurden, wenn
// Privates für die Freundesliste sichtbar ist, ein Bild mit Anderen an alle geht oder das eigene Gesicht an alle. Sonst „so
// teilen“.
//
// Wer und wie lange stehen nicht als Etikett am Beitrag: Das Kind erschließt sie aus den Sätzen darüber (`umstand`).
// Die Etiketten erscheinen erst nach „Prüfen“, und nur für richtig beantwortete Fragen, damit sie nichts vorsagen.
import { fuellen, zufall } from "./Zufall.ts";

export interface Anlass {
  /** @verbatim */
  id: string;
  /** @verbatim */
  wozu: string;
  text: string;
}
export interface Zusatz {
  /** @verbatim */
  id: string;
  text: string;
}
export interface Bild {
  /** @verbatim */
  id: string;
  /** @verbatim */
  wen: string;
  text: string;
}
export interface Daten {
  /** @verbatim */
  id?: string | undefined;
  figuren: string[];
  freunde: string[];
  anlaesse: Anlass[];
  privat: Zusatz[];
  bilder: Bild[];
  /** Sätze, aus denen man Sichtbarkeit und Dauer erschließt, je Wert mehrere. */
  umstand: { freunde: string[]; alle: string[]; bleibt: string[]; kurz: string[] };
}
export type Texte = Record<string, string>;

export interface Props {
  /** Erster Eintrag: Bausteine der Beiträge. */
  daten: Daten[];
  /** Ein Eintrag mit allen Texten. */
  texte: Texte[];
}

export type Urteil = "so" | "aendern" | "nicht";
export type Frage = "wer" | "dauer" | "wozu" | "wen";
export const FRAGEN: Frage[] = ["wer", "dauer", "wozu", "wen"];
export const WERTE: Record<Frage, string[]> = {
  wer: ["freunde", "alle"],
  dauer: ["bleibt", "kurz", "weg"],
  wozu: ["informieren", "unterhalten", "verkaufen", "ueberzeugen"],
  wen: ["ich", "gefragt", "ungefragt"],
};
export const URTEILE: Urteil[] = ["so", "aendern", "nicht"];

export interface Task {
  figur: string;
  anlass: Anlass;
  privat: Zusatz | null;
  bild: Bild;
  bildText: string;
  /** Wie der Beitrag verschickt wird: ein Satz zu „Wer“, einer zu „Wie lange“. */
  umstand: string;
  werte: Record<Frage, string>;
  urteil: Urteil;
}
export type Answer = Partial<Record<Frage | "urteil", string>>;

export function urteilVon(privat: boolean, wer: string, wen: string, gesicht = false): Urteil {
  if (privat && wer === "alle") return "nicht";
  if (wen === "ungefragt" || privat || ((wen === "gefragt" || gesicht) && wer === "alle")) return "aendern";
  return "so";
}

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  next();
  const d = props.daten[0] as Daten;
  const eins = <T>(xs: readonly T[]) => xs[Math.floor(next() * xs.length)] as T;
  // Erst das Urteil ziehen, damit jedes gleich oft vorkommt.
  const ziel = eins(URTEILE);
  const anlass = eins(d.anlaesse);
  const alle: { privat: Zusatz | null; wer: string; bild: Bild }[] = [];
  for (const privat of [null, null, null, null, ...d.privat])
    for (const wer of WERTE["wer"] as string[])
      for (const bild of d.bilder)
        // „ganz allein am Bootssteg“ passt nicht zu einem Bild mit Anderen.
        // Der Fotoverkauf wäre ein neuer Zweck, für den noch niemand Ja gesagt hat.
        // Ein Ja nur zur Freundesliste und ein Beitrag an alle wäre zweideutig („gefragt“ oder nicht).
        if (bild.wen === "gefragt" && (wer === "alle" || anlass.id === "rad")) continue;
        else if (privat?.id === "ort" && bild.wen !== "ich") continue;
        else if (urteilVon(privat !== null, wer, bild.wen, bild.id === "selbst") === ziel)
          alle.push({ privat, wer, bild });
  const wahl = eins(alle);
  const figur = eins(d.figuren);
  const freund = eins(d.freunde);
  const dauer = eins(["bleibt", "kurz"] as const);
  // Erst nach allen anderen Ziehungen, damit ein Startwert denselben Beitrag behält.
  const satz = (xs: readonly string[]) => fuellen(eins(xs), { figur });
  const umstand = `${satz(d.umstand[wahl.wer as "freunde" | "alle"])} ${satz(d.umstand[dauer])}`;
  return {
    umstand,
    figur,
    anlass,
    privat: wahl.privat,
    bild: wahl.bild,
    bildText: fuellen(wahl.bild.text, { figur, freund }),
    werte: { wer: wahl.wer, dauer, wozu: anlass.wozu, wen: wahl.bild.wen },
    urteil: ziel,
  };
}

export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined || answer === null) return false;
  return FRAGEN.every((f) => answer[f] === task.werte[f]) && answer.urteil === task.urteil;
}

export const solution = (task: Task): Answer => ({ ...task.werte, urteil: task.urteil });

export function wrong(task: Task): Answer {
  return { ...solution(task), urteil: task.urteil === "so" ? "aendern" : "so" };
}

const RANG: Record<string, number> = { so: 0, aendern: 1, nicht: 2 };

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === null || check(task, answer)) return undefined;
  const t = props.texte[0] as Texte;
  const r: Record<Frage, string> = { wer: "rWer", dauer: "rDauer", wozu: "rWozu", wen: "rWen" };
  for (const f of FRAGEN) if (answer[f] !== task.werte[f]) return fuellen(t[r[f]] as string, { figur: task.figur });
  return t[(RANG[answer.urteil ?? "so"] as number) < (RANG[task.urteil] as number) ? "rZuLocker" : "rZuStreng"];
}

export function unanswered(props: Props, _lang?: string): string {
  return (props.texte[0] as Texte)["unbeantwortet"] as string;
}

/** Der Schlüssel des Textes zu einem Wert, z. B. wer/alle → werAlle. */
export function schluessel(f: Frage | "urteil", wert: string): string {
  const vor = { wer: "wer", dauer: "d", wozu: "w", wen: "n", urteil: "" }[f];
  return vor === "" ? wert : vor + wert.charAt(0).toUpperCase() + wert.slice(1);
}

export function beitrag(task: Task, t: Texte): [string, string][] {
  const zusatz = task.privat ? ` ${task.privat.text}` : "";
  return [
    [t["text"] as string, task.anlass.text + zusatz],
    [t["bild"] as string, task.bildText],
  ];
}

/** Die Etiketten zu Sichtbarkeit und Dauer, nur zu den Fragen, die richtig beantwortet sind. */
export function etiketten(task: Task, t: Texte, answer: Answer | undefined): [string, string][] {
  const alle: [Frage, string, string][] = [
    ["wer", "sichtbar", task.werte.wer],
    ["dauer", "dauer", task.werte.dauer],
  ];
  return alle
    .filter(([f]) => answer?.[f] === task.werte[f])
    .map(([, titel, wert]) => [t[titel] as string, fuellen(t[wert] as string, { figur: task.figur })]);
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const t = props.texte[0] as Texte;
  const m = (k: string) => fuellen(t[k] as string, { figur: task.figur });
  const fragen: Record<Frage, string> = { wer: "fWer", dauer: "fDauer", wozu: "fWozu", wen: "fWen" };
  return {
    task: [
      m("frage"),
      "",
      `**${m("von")}**`,
      "",
      task.umstand,
      "",
      ...beitrag(task, t).map(([a, b]) => `- ${a} ${b}`),
    ].join("\n"),
    solution: [
      ...FRAGEN.map((f) => `- ${m(fragen[f])} ${m(schluessel(f, task.werte[f]))}`),
      `- ${m("urteil")}: ${m(task.urteil)}`,
    ].join("\n"),
  };
}

export const about = {
  task: "Der Entwurf eines Beitrags einer erfundenen Figur. Das Kind beantwortet Wer, Wie lange, Wozu, Wen und urteilt: so teilen, ändern oder nicht teilen.",
  answer: "Vier Antworten und ein Urteil, dann „Prüfen“.",
  correct: "Jede Antwort passt zum Beitrag, und das Urteil folgt aus Privatem, Sichtbarkeit und Erlaubnis.",
  mistakes: [
    "Die Freundesliste als sicher angesehen.",
    "Gemeint, Gelöschtes sei überall weg.",
    "Ungefragte auf Fotos übersehen.",
  ],
};
