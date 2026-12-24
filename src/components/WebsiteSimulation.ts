// Die Logik von WebsiteSimulation.vue: eine erfundene Website mit Menü, Unterseiten, Links, Suchfeld und Impressum.
// Neu in lernapps/deutsch-recherche-referat-lesen (E24, lernapps/apps#1499).
//
// Ein Bauplan (src/data/websites.yaml) nennt die Seiten einer Website, ihre Angaben und die Aufträge. Platzhalter wie
// {zeitA} zieht `generate` aus den Auswahllisten der Website, ohne zwei gleiche Werte: So ist in jeder Aufgabe genau eine
// Angabe die gesuchte, und die anderen sehen ihr ähnlich. Der Bauplan weiß, auf welcher Seite die Antwort steht.

import { fuellen, mischen, zufall } from "./Zufall.ts";

export interface Angabe {
  /** @verbatim */
  id: string;
  text: string;
}

export interface Verweis {
  /** @verbatim */
  zu: string;
  text: string;
}

export interface Seite {
  /** @verbatim */
  id: string;
  titel: string;
  /** `menue`: im Menü; `unter`: nur über einen Link oder die Suche; `suche`: nur über die Suche; `fuss`: in der Fußzeile. @verbatim */
  wo: string;
  text: string;
  angaben?: Angabe[] | undefined;
  links?: Verweis[] | undefined;
}

export interface Frage {
  text: string;
  /** Die gesuchte Angabe als `seite.angabe`. @verbatim */
  angabe: string;
  /** Die Frage, die hilft, wenn das Kind auf der falschen Seite sucht, ohne die Seite zu nennen. */
  hinweis: string;
  /** Der kürzeste Weg zur Angabe, für die Rückmeldung nach einem Fehler. */
  weg: string;
}

export interface Auftrag {
  /** @verbatim */
  id: string;
  /** `menue`, `link`, `suche` oder `zwei`. @verbatim */
  art: string;
  fragen: Frage[];
}

export interface Werteliste {
  /** @verbatim */
  id: string;
  auswahl: string[];
}

export interface Website {
  /** @verbatim */
  id: string;
  name: string;
  /** @verbatim */
  adresse: string;
  werte: Werteliste[];
  seiten: Seite[];
  auftraege: Auftrag[];
}

export interface Texte {
  auftrag: string;
  antwort: string;
  offen: string;
  nutze: string;
  menue: string;
  suche: string;
  suchfeld: string;
  nichtsGefunden: string;
  gefunden: string;
  startseite: string;
  weg: string;
  links: string;
  /** Rückmeldungen mit {n}, {angabe}, {seite}, {hinweis}, {kurz} (kürzester Weg). */
  falscheSeite: string;
  falscheAngabe: string;
  unbeantwortet: string;
}

export interface Props {
  websites: Website[];
  /** Die Auftragsarten dieser Übung, durch Komma getrennt; leer: alle. @verbatim */
  art?: string | undefined;
  texte: Texte;
}

export interface Task {
  website: string;
  auftrag: string;
  art: string;
  seiten: Seite[];
  fragen: Frage[];
}

/** Je Frage die gewählte Angabe (`seite.angabe`), dazu der Klickweg. */
export interface Answer {
  funde: string[];
  weg: string[];
}

export const startseite = (seiten: readonly Seite[]) => seiten[0] as Seite;

export function angabeText(seiten: readonly Seite[], ref: string): string {
  const [s, a] = ref.split(".");
  return seiten.find((x) => x.id === s)?.angaben?.find((x) => x.id === a)?.text ?? ref;
}

export const seitenTitel = (seiten: readonly Seite[], ref: string) =>
  seiten.find((x) => x.id === ref.split(".")[0])?.titel ?? ref;

/** Die Seiten, die zu einem Suchwort passen: Titel, Text oder Angaben enthalten es. */
export function suchen(seiten: readonly Seite[], wort: string): Seite[] {
  // Jedes Wort ab vier Buchstaben muss vorkommen; „ins“ oder „am“ zählen nicht mit.
  const alle = wort.trim().toLocaleLowerCase("de").split(/\s+/);
  const lang = alle.filter((w) => w.length >= 4);
  const woerter = lang.length ? lang : alle.filter((w) => w.length >= 3);
  if (woerter.length === 0) return [];
  return seiten.filter((s) => {
    const inhalt = [s.titel, s.text, ...(s.angaben ?? []).map((a) => a.text)].join(" ").toLocaleLowerCase("de");
    return woerter.every((w) => inhalt.includes(w));
  });
}

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const arten = (props.art ?? "")
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);
  const kandidaten = props.websites.flatMap((w) =>
    w.auftraege.filter((a) => arten.length === 0 || arten.includes(a.art)).map((a) => ({ w, a })),
  );
  // Aufgabe für Aufgabe reihum, damit zwei Nummern nacheinander nicht denselben Auftrag zeigen.
  const start = Math.abs(seed) % kandidaten.length;
  const { w, a } = kandidaten[start] as (typeof kandidaten)[number];
  const werte: Record<string, string> = {};
  for (const liste of w.werte) {
    mischen(liste.auswahl, next).forEach((wert, i) => {
      werte[`${liste.id}${"ABCDEF"[i] ?? i}`] = wert;
    });
  }
  const fuell = (t: string) => fuellen(t, werte);
  return {
    website: w.id,
    auftrag: a.id,
    art: a.art,
    seiten: w.seiten.map((s) => ({
      ...s,
      text: fuell(s.text),
      ...(s.angaben ? { angaben: s.angaben.map((x) => ({ ...x, text: fuell(x.text) })) } : {}),
    })),
    fragen: a.fragen.map((f) => ({ ...f, text: fuell(f.text) })),
  };
}

export function check(task: Task, answer: Answer | undefined): boolean {
  if (!answer || !Array.isArray(answer.funde)) return false;
  return answer.funde.length === task.fragen.length && task.fragen.every((f, i) => answer.funde[i] === f.angabe);
}

export function solution(task: Task): Answer {
  const weg = [startseite(task.seiten).id, ...task.fragen.map((f) => f.angabe.split(".")[0] as string)];
  return { funde: task.fragen.map((f) => f.angabe), weg };
}

/** Die typische falsche Antwort: die erste Angabe, die die Frage nicht beantwortet. */
export function wrong(task: Task): Answer {
  const alle = task.seiten.flatMap((s) => (s.angaben ?? []).map((a) => `${s.id}.${a.id}`));
  return {
    funde: task.fragen.map((f) => alle.find((x) => x !== f.angabe) ?? ""),
    weg: [startseite(task.seiten).id],
  };
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (!answer || !Array.isArray(answer.funde)) return undefined;
  const n = task.fragen.findIndex((f, i) => answer.funde[i] !== f.angabe);
  if (n < 0 || !answer.funde[n]) return undefined;
  const f = task.fragen[n] as Frage;
  const gewaehlt = answer.funde[n] as string;
  const richtigeSeite = f.angabe.split(".")[0] === gewaehlt.split(".")[0];
  return fuellen(richtigeSeite ? props.texte.falscheAngabe : props.texte.falscheSeite, {
    n: n + 1,
    angabe: angabeText(task.seiten, gewaehlt).replace(/\.$/, ""),
    seite: seitenTitel(task.seiten, gewaehlt),
    hinweis: f.hinweis,
    kurz: f.weg,
  });
}

export function unanswered(props: Props, _lang?: string): string {
  return props.texte.unbeantwortet;
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const w = props.websites.find((x) => x.id === task.website);
  return {
    task: [
      `${props.texte.auftrag} ${task.fragen.map((f) => f.text).join(" ")}`,
      "",
      `${w?.name ?? ""} (${w?.adresse ?? ""})`,
      "",
      ...task.seiten.flatMap((s) => [`**${s.titel}:** ${s.text}`, ...(s.angaben ?? []).map((a) => `- ${a.text}`), ""]),
    ].join("\n"),
    solution: task.fragen.map((f) => `- ${f.text} ${angabeText(task.seiten, f.angabe)} (${f.weg})`).join("\n"),
  };
}

export const about = {
  task: "Eine erfundene Website mit Menü, Links, Suchfeld und Impressum und ein Suchauftrag. Das Kind klickt sich durch und tippt die Angabe an, die die Frage beantwortet. Dann drückt es „Prüfen“.",
  answer: "Je Frage die angetippte Angabe.",
  correct: "Richtig, wenn jede Angabe die Frage beantwortet; der Weg dorthin ist frei (Menü, Link oder Suchfeld).",
  mistakes: [
    "Eine ähnliche Angabe auf einer anderen Seite genommen, ohne die Menüpunkte zu lesen.",
    "Auf der richtigen Seite den falschen Tag oder das falsche Angebot genommen.",
  ],
};
