// Die Logik von InfografikLeser.vue. Neu in lernapps/deutsch-recherche-referat-lesen (E24, lernapps/apps#1499).
//
// Eine Infografik zeigt vier Jahreswerte als Säulen, einen Satz im Text, eine Piktogrammreihe und eine Quellenzeile.
// `art` wählt, was das Kind tut: ablesen (ein Teil), verknuepfen (zwei Teile) oder aussage (die ganze Grafik).
import { fuellen, mischen, zufall } from "./Zufall.ts";

export interface Thema {
  /** @verbatim */
  id: string;
  titel: string;
  /** Mehrzahl, z. B. „Gummienten“. */
  dinge: string;
  /** Wie `dinge` nach „der“, z. B. „ausgeliehenen Kanus“. */
  derDinge: string;
  /** Satz im Text mit {jahr}. */
  halbSatz: string;
  /** Frage dazu mit {jahr}. */
  halbFrage: string;
  herausgeber: string;
}

export interface Texte {
  /** @verbatim */
  id?: string | undefined;
  achse: string;
  jahr: string;
  zeichen: string;
  quelle: string;
  reihe: string;
  reiheOffen: string;
  frageWert: string;
  frageMeiste: string;
  frageWenigste: string;
  frageUnterschied: string;
  fragePikto: string;
  frageAussage: string;
  steigt: string;
  faellt: string;
  erstSteigt: string;
  erstFaellt: string;
  dazuMeiste: string;
  dazuPrognose: string;
  dazuGrund: string;
  dazuPrognose2: string;
  dazuGrund2: string;
  rWert: string;
  rMeiste: string;
  rUnterschied: string;
  rHalb: string;
  rPikto: string;
  rTrend: string;
  rPrognose: string;
  rGrund: string;
  rMax: string;
  hierher: string;
  unbeantwortet: string;
  eingabe: string;
}

const einer = <T>(xs: readonly T[], next: () => number): T => xs[Math.floor(next() * xs.length)] as T;
const einerText = einer<string>;

export interface Props {
  themen: Thema[];
  /** @verbatim */
  art?: string | undefined;
  /** Ein Eintrag mit allen Texten (Datendateien sind Listen). */
  texte: Texte[];
}

export const JAHRE = [2022, 2023, 2024, 2025];
export type Trend = "steigt" | "faellt" | "erstSteigt" | "erstFaellt";
export type Teil = "diagramm" | "text" | "pikto";
export type Kind = "wert" | "meiste" | "wenigste" | "halb" | "pikto" | "unterschied" | "aussage";

const ARTEN: Record<string, Kind[]> = {
  ablesen: ["wert", "meiste", "wert", "wenigste"],
  verknuepfen: ["halb", "pikto", "unterschied"],
  aussage: ["aussage"],
};

export interface Option {
  key: string;
  text: string;
}

export interface Task {
  thema: Thema;
  werte: number[];
  trend: Trend;
  kind: Kind;
  /** Jahr im Satz des Textes. */
  textJahr: number;
  /** Jahr der Piktogrammreihe. */
  piktoJahr: number;
  /** Jahre der Frage. */
  jahre: number[];
  frage: string;
  /** Auswahl; leer bei einer Zahlenfrage. */
  optionen: Option[];
  richtig: string;
}

export type Answer = string;

const wert = (werte: number[], jahr: number) => werte[JAHRE.indexOf(jahr)] as number;

function reihe(trend: Trend, next: () => number): number[] {
  // Vier verschiedene gerade Werte von 4 bis 24.
  const alle = [4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24];
  const s = mischen(alle, next)
    .slice(0, 4)
    .sort((a, b) => a - b) as [number, number, number, number];
  if (trend === "steigt") return s;
  if (trend === "faellt") return [...s].reverse();
  if (trend === "erstSteigt") return [s[0], s[2], s[3], s[1]];
  return [s[3], s[1], s[0], s[2]];
}

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  next();
  const thema = props.themen[Math.floor(next() * props.themen.length)] as Thema;
  const trends: Trend[] = ["steigt", "faellt", "erstSteigt", "erstFaellt"];
  const trend = trends[Math.floor(next() * trends.length)] as Trend;
  const werte = reihe(trend, next);
  const kinds = ARTEN[props.art ?? "ablesen"] ?? (ARTEN["ablesen"] as Kind[]);
  const kind = kinds[seed % kinds.length] as Kind;
  const jahre = mischen(JAHRE, next);
  const [j1, j2] = [jahre[0] as number, jahre[1] as number];
  const textJahr = j1;
  const piktoJahr = j2;
  const t = props.texte[0] as Texte;
  const meiste = JAHRE[werte.indexOf(Math.max(...werte))] as number;
  const wenigste = JAHRE[werte.indexOf(Math.min(...werte))] as number;
  const jahrOptionen = JAHRE.map((j) => ({ key: String(j), text: String(j) }));

  let frage = "";
  let richtig = "";
  let optionen: Option[] = [];
  if (kind === "wert") {
    frage = fuellen(t.frageWert, { jahr: j1, dinge: thema.dinge });
    richtig = String(wert(werte, j1));
  } else if (kind === "meiste" || kind === "wenigste") {
    frage = fuellen(kind === "meiste" ? t.frageMeiste : t.frageWenigste, {
      dinge: thema.dinge,
      derDinge: thema.derDinge,
    });
    richtig = String(kind === "meiste" ? meiste : wenigste);
    optionen = jahrOptionen;
  } else if (kind === "halb") {
    frage = fuellen(thema.halbFrage, { jahr: textJahr });
    richtig = String(wert(werte, textJahr) / 2);
  } else if (kind === "pikto") {
    frage = t.fragePikto;
    richtig = String(piktoJahr);
    optionen = jahrOptionen;
  } else if (kind === "unterschied") {
    frage = fuellen(t.frageUnterschied, { a: j1, b: j2, dinge: thema.dinge });
    richtig = String(Math.abs(wert(werte, j1) - wert(werte, j2)));
  } else {
    frage = t.frageAussage;
    const satz = (tr: Trend) => fuellen(t[tr], { derDinge: thema.derDinge });
    const meisteSatz = fuellen(t.dazuMeiste, { jahr: meiste });
    const anders: Record<Trend, Trend> = {
      steigt: "erstSteigt",
      faellt: "erstFaellt",
      erstSteigt: "steigt",
      erstFaellt: "faellt",
    };
    richtig = "richtig";
    const falschesJahr = JAHRE.filter((j) => j !== meiste)[Math.floor(next() * 3)] as number;
    const hoch = fuellen(t.dazuMeiste, { jahr: meiste });
    const hochFalsch = fuellen(t.dazuMeiste, { jahr: falschesJahr });
    // Zwei Verläufe, je zweimal: So verrät der erste Satz nicht, welche Aussage richtig ist.
    const zweiter = einer(
      [
        { key: "max", text: hochFalsch },
        { key: "prognose", text: einerText([t.dazuPrognose, t.dazuPrognose2], next) },
        { key: "grund", text: einerText([t.dazuGrund, t.dazuGrund2], next) },
      ],
      next,
    );
    optionen = mischen(
      [
        { key: "richtig", text: `${satz(trend)} ${meisteSatz}` },
        { key: zweiter.key, text: `${satz(trend)} ${zweiter.text}` },
        { key: "trend", text: `${satz(anders[trend])} ${hoch}` },
        { key: "trend2", text: `${satz(anders[trend])} ${zweiter.text}` },
      ],
      next,
    );
  }
  return { thema, werte, trend, kind, textJahr, piktoJahr, jahre: [j1, j2], frage, optionen, richtig };
}

// „12 Enten“ zählt wie „12“.
const norm = (s: string) => /-?\d+(?:[.,]\d+)?/.exec(s)?.[0]?.replace(",", ".") ?? "";

export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined || answer === null) return false;
  if (task.optionen.length > 0) return answer === task.richtig;
  return norm(String(answer)) !== "" && Number(norm(String(answer))) === Number(task.richtig);
}

export const solution = (task: Task): Answer => task.richtig;

export function wrong(task: Task): Answer {
  if (task.optionen.length > 0) return (task.optionen.find((o) => o.key !== task.richtig) as Option).key;
  return String(Number(task.richtig) + 2);
}

/** Der Teil der Grafik, auf den es bei dieser Frage ankommt. */
export function teil(task: Task): Teil {
  if (task.kind === "halb") return "text";
  if (task.kind === "pikto") return "pikto";
  return "diagramm";
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === null || check(task, answer)) return undefined;
  const t = props.texte[0] as Texte;
  const [a, b] = task.jahre as [number, number];
  if (task.kind === "wert") return fuellen(t.rWert, { jahr: a });
  if (task.kind === "meiste" || task.kind === "wenigste") return t.rMeiste;
  if (task.kind === "halb") return fuellen(t.rHalb, { jahr: task.textJahr });
  if (task.kind === "pikto") return t.rPikto;
  if (task.kind === "unterschied") return fuellen(t.rUnterschied, { a, b });
  if (answer === "prognose") return t.rPrognose;
  if (answer === "grund") return t.rGrund;
  if (answer === "max") return t.rMax;
  return t.rTrend;
}

export function unanswered(props: Props, _lang?: string): string {
  return (props.texte[0] as Texte).unbeantwortet;
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const t = props.texte[0] as Texte;
  const zeilen = JAHRE.map((j, i) => `- ${j}: ${task.werte[i]} ${task.thema.dinge}`);
  const quelle = fuellen(t.quelle, { herausgeber: task.thema.herausgeber });
  const symbole = wert(task.werte, task.piktoJahr) / 2;
  const reiheText = `${task.kind === "pikto" ? t.reiheOffen : fuellen(t.reihe, { jahr: task.piktoJahr })} ${symbole} × ${t.zeichen}`;
  return {
    task: [
      `**${task.thema.titel}**`,
      ...zeilen,
      fuellen(task.thema.halbSatz, { jahr: task.textJahr }),
      reiheText,
      quelle,
      "",
      task.frage,
      ...task.optionen.map((o) => `- ${o.text}`),
    ].join("\n"),
    solution: task.optionen.find((o) => o.key === task.richtig)?.text ?? task.richtig,
  };
}

export const about = {
  task: "Eine erfundene Infografik mit Säulen, einem Satz, einer Piktogrammreihe und Quellenzeile. Das Kind liest einen Wert ab, verbindet zwei Teile oder wählt die Aussage der ganzen Grafik.",
  answer: "Eine Zahl oder eine Auswahl, dann „Prüfen“.",
  correct:
    "Die Antwort passt zu den Zahlen der Grafik; bei der Aussage ist es die, die nicht weiter geht als die Grafik.",
  mistakes: [
    "Eine Vorhersage als Aussage der Grafik genommen.",
    "Einen Grund erfunden, den die Grafik nicht nennt.",
    "Die falsche Säule abgelesen.",
  ],
};
