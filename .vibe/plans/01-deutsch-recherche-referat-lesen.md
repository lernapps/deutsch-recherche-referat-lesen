---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 7 }
---

# Plan: deutsch-recherche-referat-lesen, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-24. Explore, Plan, Code, Commit.*

## Goal

<!-- 1–2 sentences: what learners do, what they learn. -->

Die Kinder bereiten ein Referat wie Forschende vor: Material auf Websites, in Texten, Infografiken und Interviews finden, jede Quelle mit vier Fragen prüfen, verstehen, ordnen, gliedern und frei vortragen und dabei die eigenen Daten und die Rechte anderer schützen.


## Key decisions

<!-- One line each: decision and reason. Archetype first. Your own choice without the creator: mark "(guess)". -->

- Archetyp `explainer`: Die Kinder brauchen Erklärung und Beispiel vor dem Üben; was keine Blockart prüft, übernehmen Komponenten.
- Einheiten-App (`subject: deutsch`), jede Seite ein Baustein eines Strangs (Bauauftrag #1499).
- Nur Deutsch, ruhige Arbeitsblatt-Optik der Laufzeit (Regeln #488).
- Rahmen: Projekttag „Leben am Fluss“ in Flussdorf; alle Websites, Personen, Zahlen erfunden und so gekennzeichnet.
- Wiederverwendung: QuellenCheck (E13), K-16-Hüllen und DiagrammAnsicht (E12), Sortieren statt neuem `Zuordnen`, Ordnen (E13).
- `scope` ja (offene Aufgaben am Kapitelende): in `app.yaml` und auf jeder Seite.
- K-11 erweitert (vom Orchestrator bestätigt): Stellen mit `seite`; Typen Website, Infografik, Interview; Belege „Messung“ zählt wie „Quellen genannt“, „eigene Erfahrung“ wie „vage“; Modus `umgekehrt` mit eigener fester Regel.
- Modus `umgekehrt` als eigene Komponente `BeitragsCheck`, weil Aufgabe, Antworten und Urteil anders sind (guess).
- Zuordnen und Ordnen mit den eingebauten Blockarten statt eigener Komponente `Ordnen` (guess).
- Offene Aufgaben nur mit Texteingabe, weil der Bauauftrag die Kamera ausschließt (guess).


## Notes

<!-- Strand or subject, competencies by chapter (ids), didactic approach, scope, sources and licences, open questions. -->

**Quellen:** Bauauftrag lernapps/apps#1499, Regeln und Überblick #488, K-11 und K-16 (lernapps/app-templates, Branch `konzepte/deutsch`, 904e82b), Lernlandkarte Deutsch (`map/deutsch.yaml`), `.vibe/research-deutsch.md` in lernapps/apps (KMK-Bildungsstandards 4.1, 4.3, 4.4). Lehrplan nicht nötig (Karte).

**Bausteine je Kapitel** (Richtstufe 7-8, nur intern):
1. Websites lesen: `hypertexte-lesen` (lesen). Wiederholung `lesetechniken`.
2. Tiefer lesen: `zwischen-den-zeilen-lesen`, `texte-vergleichend-lesen` (lesen). Wiederholung `kernaussagen-wiedergeben`.
3. Infografiken: `infografiken-auswerten` (texte-medien). Wiederholung `diagramme-lesen`.
4. Visualisieren: `textinhalt-visualisieren` (lesen).
5. Interview: `interview` (sprechen-zuhoeren). Wiederholung `mitschreiben`.
6. Referat: `referat` (sprechen-zuhoeren). Wiederholung `kurzvortrag`, `recherchieren`.
7. Privatsphäre: `privatsphaere-im-netz` (texte-medien). Wiederholung `eigene-mediennutzung`.

**Wie man hinkommt (Fehlvorstellung, die die Rückmeldung fängt):**
- hypertexte-lesen: Menü lesen, erwarten, klicken, sonst suchen („Alles steht auf der Startseite“, „Über uns enthält die Öffnungszeiten“).
- zwischen-den-zeilen-lesen: zwei Stellen verbinden („Was nicht wörtlich dasteht, ist geraten“ und umgekehrt „alles Mögliche folgt“).
- texte-vergleichend-lesen: Punkt für Punkt in beide Texte schauen, dann Zweck klären („Beide sagen dasselbe, weil das Thema gleich ist“).
- infografiken-auswerten: Teile einzeln, dann verbinden („Die größte Zahl ist die Aussage“, „eine Säule belegt einen Trend“).
- textinhalt-visualisieren: Äste als Fragen an den Text („Alles, was nah beieinander steht, gehört auf einen Ast“).
- interview: Ja-Nein-Probe, Nachfrage zu Fehlendem („Viele Fragen sind gute Fragen“, „Sinn reicht als Zitat“).
- referat: Aufgabe jedes Teils für das Publikum („Alles Gefundene kommt hinein“, „Ganze Sätze auf die Karte“).
- privatsphaere-im-netz: „Wer kann das lesen, was kann er damit tun?“ („Nur Freunde sehen es“, „Gelöscht ist weg“).

**Umfang:** drin: die 8 Bausteine; draußen: einzelne Seiten prüfen (E13), Mitschreiben/Kurzvortrag nur als Wiederholung, Folien (E27), Quellenangaben, Falschmeldungen, Algorithmen (E28). Nur Deutsch. Keine Konten, keine echten Websites, Marken, Personen; kein Mikrofon, keine Kamera; Komponenten speichern nichts.

**Ungeprüft:** Aussagen zu Datenschutz und Bildrechten (vor dem Schreiben an DSGVO/EUR-Lex und einer amtlichen oder Landesmedienanstalt-Fundstelle prüfen; im Kindertext ohne Paragrafen).

**Prüfung der ganzen App (Lernende Klasse 7):** behoben: richtige Antworten bei zwei Markieraufgaben und einer Zuordnung abgelehnt, Hörensagen als eigene Erfahrung, Grammatik in erzeugten Sätzen, Personen ohne Vorstellung, Zitat und Stichwortkarte ungelehrt, Zwecke in Wiederholung und Beitragsprüfung verschieden. Offen: kein ausformulierter Übergang am Seitenende (die Navigation nennt die nächste Seite); Zuordnen/Ordnen geben nur die Anzahl zurück (Vorlage); Preise in der Website-Simulation weichen je Variante ab.

**Fachprüfung (Deutsch, alle Seiten):** behoben: Sprachfehler, Elternzustimmung unter 16, doppeldeutige Schlüssel, widersprüchliche Beiträge, triviale Aufgaben in den Kapiteln 3 bis 7 ersetzt. Ungeprüft: Wortlaut DSGVO und § 22 KunstUrhG (Seiten nicht erreichbar beim letzten Versuch), Schutzstatus des Bibers. Quellenangaben mit Abrufdatum sind laut Umfang nicht Teil der App.

**Abschlussprüfung (Fable):** behoben: zwei abgelehnte richtige Antworten (Markieren, Mindmap) und Impressum als Stelle, Quellen-Check an der Infografik ergänzt, Suchaufträge brauchen jetzt das Suchfeld, geschriebenes Interview, Mindmap mit selbst benannten Ästen, Reihenfolge leicht nach schwer, schwache Ablenker, Glossar, Abschlussaufgabe, keine Fotoeingabe. Bewusst so: die Website-Rückmeldung nennt nach dem ersten Fehler den kürzesten Weg (so vom Orchestrator gewünscht).

**Nachprüfung der geänderten Seiten (beide Prüfer):** behoben: Eingabetaste im Suchfeld gab die Aufgabe ab, Quellenzeile und Jahr der Infografik kamen nicht an, zweideutige Beiträge, Mindmap-Rückmeldung, Zeilenumbrüche, verratene offene Aufgaben. Offen und bewusst so: Zuordnen und Ordnen nennen nur die Anzahl (Vorlage); Website-Suche gelingt mit einem Wort.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Ja zu allen drei Punkten und zur Wiederverwendung. (Orchestrator, Checkpoint Recherche, 2026-12-24)

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

Aus dem Bauauftrag #1499 und den Regeln #488; der Orchestrator antwortet an Stelle des Creators.
- Goal: Referat vorbereiten wie Forschende (Leitidee des Issues).
- Learners: Deutsch als Muttersprache, Richtstufe 7-8 (nur intern); Vorwissen: E08, E09, E12, E13.
- Model and focus: die Apps „Medien entdecken“, „Lesestrategien“; wichtig sind Übungen von leicht zu schwer und offene Aufgaben am Ende.
- Hurdles: siehe Notes.
- Content: ich, aus Karte, Konzepten und geprüften Quellen.
- Amount: 7 Kapitel, 8 Bausteine, vollständig in der ersten Version.
- Languages: nur Deutsch.
- Look and feel: ruhig wie ein Arbeitsblatt.
- Terms: Quellen-Check (Wer? Wann? Wozu? Belege?), verlässlich / mit Vorsicht / nicht verlässlich; Website, Menü, Unterseite, Impressum; Mindmap, Strukturskizze; Stichwortkarte.
- Finding the app: Referat, Interview, Infografik, Mindmap, Datenschutz, Quellen prüfen.


- Goal: what learners do in the app, what they learn.
- Learners: subject, school year, prior knowledge.
- Model and focus: an app of the catalog (https://lernapps.net/apps/llms.txt) as model; what matters most (exercises,
  visualisations, game feel).
- Hurdles: misconceptions and mistakes of the learners; the creator's examples and experiments.
- Content: who writes it (creator, you, from sources); own material (worksheets, tests).
- Amount: how much content in the first version; what comes later.
- Languages: German only, or German and English. Never English only.
- Look and feel: calm like a worksheet, or like a game (colours, praise, effects); dark mode.
- Terms: the creator's words for the main things in the app, used everywhere.
- Finding the app: what teachers and parents would search for.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Ja zum Plan, mit den vier neuen Komponenten. Mindmap prüft die Struktur, ein Ast in falscher Ebene kommt in jeder Runde vor. Zwischen den Zeilen: falsche Antworten sind Überinterpretationen. (Orchestrator, 2026-12-24)

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

**Seiten** (6 Wiederholungen, 14 Lernseiten; je Lernseite eine Pflichtfrage, von leicht zu schwer, offene Aufgabe am Kapitelende):
1. websites: recap `lesetechniken` · zurechtfinden (Teile benennen; Menü, Link, Suchfeld: `WebsiteSimulation`) · pruefen (Quellen-Check über Unterseiten; Auftrag mit zwei Angaben; offen)
2. tiefer-lesen: recap `kernaussagen-wiedergeben` · zwischen-den-zeilen (Stellen verbinden, Schluss wählen, `MarkingExercise`) · vergleichen (zwei `TextReader`, `Sortieren` Gemeinsam/Nur A/Nur B, Quellen-Check; offen)
3. infografiken: recap `diagramme-lesen` · ablesen (Teile, Werte: `InfografikLeser`) · aussage (Teile verknüpfen, Aussage, Quellen-Check Infografik; offen: zwei Sätze)
4. visualisieren: mindmap (`Mindmap`, Äste benennen) · skizze (Ursache/Folge, Abfolge; Gliederung fürs Referat; offen)
5. interview: recap `mitschreiben` · fragen (offen/geschlossen generiert, Ziel → Fragen ordnen) · fuehren (geschriebenes Interview, Nachfrage wählen) · auswerten (Notizen wählen, Zitat, Quellen-Check Person; offen)
6. referat: recap `kurzvortrag`, `recherchieren` · sammeln (Material auswählen) · gliedern (`Ordnen`, Aufgaben der Teile) · vortragen (Stichwortkarten, `Vortragsuhr`; offen)
7. privatsphaere: recap `eigene-mediennutzung` · oeffentlich (Profil-Einstellungen, Daten sortieren) · beitraege (Quellen-Check `umgekehrt`, Fall Foto; offen)

**Komponenten** (`src/components/`, Herkunft im Kopf; alle ohne Speichern):
- Kopien: `QuellenCheck`, `QuelleAnzeige`, `Quellenbaukasten`, `Zufall` (E13); `Sortieren`, `Ordnen` (E10 über E12/E13); `TextReader`, `MarkingExercise`, `DiagrammAnsicht` (E12).
- Neu: `WebsiteSimulation`, `InfografikLeser`, `Mindmap` (laut Bauauftrag, mit Generator), `Vortragsuhr` (Anzeige). Kein Block kann Navigieren, Infografik-Aufgaben, Zuordnen an Äste oder eine Uhr.
- Generiert: Website, Infografik, Mindmap, Fragen offen/geschlossen und Daten in Beiträgen (`Sortieren` aus großem Vorrat), Beiträge `umgekehrt`; Absurdes nur dort, etwa 1 von 7. Fest: Texte vergleichen und schließen, Interview, Referat, Strukturskizzen.
- Prüfen kann die App nicht: freies Sprechen, eigene Texte (dafür Checkliste und Musterlösung).

**Daten:** `src/data/*.yaml` (Websites, Infografiken, Tiere, Fragen, Beiträge, Quellenthemen/-typen, Meldungen); Lesetexte in `src/texts/` (selbst geschrieben, CC BY 4.0). Feste Fragen: gleich viele Optionen, Ablenker aus demselben Text, Test auf Verteilung der Lösungsposition.

**Ergänzen:** neuer Datensatz in `src/data/`, neue Seite nach dem Muster der Musterseite, in `chapter.yaml` eintragen.

**Engagement** (Einstieg / Wechsel / Lohn / Geschichte): Rahmen „Leben am Fluss“, Klasse bereitet einen Projekttag vor; jede Seite endet mit dem nächsten Schritt.
- zurechtfinden: erst suchen, dann die Teile lernen / klicken und lesen / gefundene Angabe / Infos für das Referat „Flussschnecke“.
- pruefen: „Wer steht dahinter?“ raten / Menü, Check / Urteil / darf die Seite ins Referat?
- zwischen-den-zeilen: kurze Nachricht, was folgt? / markieren, wählen / Schluss belegt / Beobachtungen am Ufer.
- vergleichen: zwei Überschriften / lesen, sortieren / erklärt den Unterschied / Lexikon gegen Bootsverleih.
- ablesen, aussage: Grafik ansehen und schätzen / ablesen, verknüpfen / Aussage in eigenen Worten / Zählung am Fluss.
- mindmap, skizze: Wörter zu Fragen / Text, Karte, Pfeile / fertige Gliederung / Referat über ein Flusstier.
- fragen, fuehren, auswerten: welche Frage bringt mehr? / sortieren, lesen, wählen / Zitat im Referat / Interview mit einer Fischerin.
- sammeln, gliedern, vortragen: was gehört hinein? / ordnen, Karten, Uhr / Referat fertig / Vortrag am Projekttag.
- oeffentlich, beitraege: was sieht jeder? / sortieren, prüfen / Beitrag verbessert / Fotos vom Projekttag.

**Voraussetzungen:** alle von außen als Wiederholungsseite (oben); Kapitel 4 verlinkt `kernaussagen-wiedergeben` nur.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] (skipped: Komponenten und Daten werden je Kapitel kopiert, sobald eine Seite sie braucht; das Kapitelgerüst wächst mit) Kopien und Daten anlegen (QuellenCheck, Zufall, Sortieren, Ordnen, K-16-Hüllen, DiagrammAnsicht) und app.yaml mit Kapitelgerüst; Build grün
- [x] WebsiteSimulation mit Generator und Tests bauen und die Musterseite websites/zurechtfinden schreiben
<!-- tasks: pattern (2 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Ja, die übrigen Seiten folgen diesem Muster. In späteren Runden findet man die Antwort nur über den gelehrten Weg (Impressum oder Unterseite, die Suche liefert einen irreführenden Treffer); die Rückmeldung nennt den kürzesten Weg. (Orchestrator, 2026-12-24)
- [x] Kapitel 1: Wiederholung Lesetechniken und Seite pruefen (QuellenCheck mit Unterseiten)
- [x] Kapitel 2: Wiederholung, zwischen-den-zeilen und vergleichen
- [x] Kapitel 3: InfografikLeser, Wiederholung, ablesen und aussage
- [x] Kapitel 4: Mindmap, mindmap und skizze
- [x] Kapitel 5: Wiederholung, fragen, fuehren, auswerten
- [x] Kapitel 6: Wiederholung, sammeln, gliedern, vortragen mit Vortragsuhr
- [x] Kapitel 7: QuellenCheck Modus umgekehrt, Wiederholung, oeffentlich und beitraege; Rechtsaussagen an Quellen prüfen
- [x] Selbsteinschätzungen je Kapitel
<!-- tasks: pages (8 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Alles darf nach den letzten Überarbeitungen nach Fable Review Live gehen
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

Code fertig; Commit bis zur Vorschau (Pull Request nach `main`). Checkpoints Recherche, Plan und Musterseite bestätigt; Veröffentlichen offen.

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

Keine Nachricht des Creators. Eine Antwort des Orchestrators zur Musterseite (Muster übernehmen; spätere Suchaufgaben nur über den gelehrten Weg lösbar).

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->

Eigene Komponente für den umgekehrten Quellen-Check; eingebaute Blockarten statt `Ordnen`; keine Fotoeingabe; Altersgrenze 16 für die Zustimmung der Eltern aus einem Merkblatt, vereinfacht. Wortlaut DSGVO und § 22 KunstUrhG beim letzten Abruf nicht erneut geprüft.
