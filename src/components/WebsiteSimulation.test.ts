import { describe, expect, test } from "vite-plus/test";
import { parse } from "yaml";
import raw from "../data/websites.yaml?raw";
import { angabeText, check, generate, reason, solution, suchen, wrong, type Props } from "./WebsiteSimulation.ts";

const websites = parse(raw) as Props["websites"];
const props: Props = {
  websites,
  texte: {
    auftrag: "",
    antwort: "",
    offen: "",
    nutze: "",
    menue: "",
    suche: "",
    suchfeld: "",
    nichtsGefunden: "",
    gefunden: "",
    startseite: "",
    weg: "",
    links: "",
    falscheSeite: "F{n} {seite}: {angabe}. {hinweis} {kurz}",
    falscheAngabe: "A{n} {seite}: {angabe}. {hinweis}",
    unbeantwortet: "",
  },
};

describe("Websites", () => {
  test("jede Frage zeigt auf eine vorhandene Angabe, jeder Link auf eine vorhandene Seite", () => {
    for (const w of websites) {
      const refs = new Set(w.seiten.flatMap((s) => (s.angaben ?? []).map((a) => `${s.id}.${a.id}`)));
      for (const a of w.auftraege) for (const f of a.fragen) expect(refs, `${a.id}`).toContain(f.angabe);
      const ids = new Set(w.seiten.map((s) => s.id));
      for (const s of w.seiten) for (const l of s.links ?? []) expect(ids, l.zu).toContain(l.zu);
    }
  });

  test("jede Seite ist über Menü, Fußzeile oder Links erreichbar", () => {
    for (const w of websites) {
      const erreicht = new Set(w.seiten.filter((s) => s.wo !== "unter" && s.wo !== "suche").map((s) => s.id));
      for (let i = 0; i < 3; i++)
        for (const s of w.seiten) if (erreicht.has(s.id)) for (const l of s.links ?? []) erreicht.add(l.zu);
      expect([...erreicht].sort(), w.id).toEqual(
        w.seiten
          .filter((s) => s.wo !== "suche")
          .map((s) => s.id)
          .sort(),
      );
    }
  });

  test("über alle Aufgaben: Lösung stimmt, falsch ist falsch, die gesuchte Angabe ist eindeutig", () => {
    for (let seed = 1; seed <= 200; seed++) {
      const t = generate(seed, props);
      expect(generate(seed, props)).toEqual(t);
      expect(check(t, solution(t)), t.auftrag).toBe(true);
      expect(check(t, wrong(t))).toBe(false);
      const texte = t.seiten.flatMap((s) => (s.angaben ?? []).map((a) => a.text));
      expect(new Set(texte).size, `${t.auftrag}: doppelte Angabe`).toBe(texte.length);
      for (const text of [...texte, ...t.fragen.map((f) => f.text)]) expect(text).not.toMatch(/\{/);
      expect(reason(t, wrong(t), props)).toBeTruthy();
      expect(reason(t, solution(t), props)).toBeUndefined();
    }
  });

  test("die Auftragsart filtert", () => {
    for (let seed = 1; seed <= 30; seed++) expect(generate(seed, { ...props, art: "suche" }).art).toBe("suche");
  });

  test("die Suche findet Wörter in Titel, Text und Angaben", () => {
    const t = generate(1, props);
    const museum = websites.find((w) => w.id === "museum")!;
    expect(suchen(museum.seiten, "Klassen").map((s) => s.id)).toContain("fuehrungen");
    expect(suchen(museum.seiten, "xx")).toEqual([]);
    expect(angabeText(t.seiten, t.fragen[0]!.angabe).length).toBeGreaterThan(5);
  });

  test("die Meldung nennt die gewählte Seite und den kürzesten Weg, nie den gesuchten Satz", () => {
    const t = generate(1, { ...props, art: "menue" });
    const richtig = t.fragen[0]!.angabe.split(".")[0]!;
    const andere = t.seiten.find((s) => s.id !== richtig && s.angaben?.length)!;
    const meldung = reason(t, { funde: [`${andere.id}.${andere.angaben![0]!.id}`], weg: [] }, props)!;
    expect(meldung).toContain(andere.titel);
    expect(meldung).toContain(t.fragen[0]!.weg);
    expect(meldung).not.toContain(angabeText(t.seiten, t.fragen[0]!.angabe));
  });
});
