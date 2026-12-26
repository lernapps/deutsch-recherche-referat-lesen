---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: {}
---

# Increment: ueberarbeitung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-26. Explore, Plan, Code, Commit.*

## Goal

Die 14 Lernseiten sagen, wozu sie da sind, leiten aus einem Fund eine Erklärung her und enden mit einer konkreten offenen Aufgabe (Nachtrag 7 der Regeln lernapps/apps#488).

## Key decisions

- Beitrags-Check: „Wer“ und „Wie lange“ stehen als Sätze am Beitrag statt als Etiketten (Auftrag nach PR #5).
- Branch `ueberarbeitung` statt `increment/02-…`: so verlangt es der Auftrag.
- Fakten, Lesetexte, Komponenten und Generatoren bleiben; geändert werden Seitenaufbau, feste Fragen und offene Aufgaben.
- `scope` bleibt, wegen der offenen Aufgaben.
- Material der offenen Aufgaben ist ausgedacht; Grafiken darin als eigene Tabelle oder Zeichnung (guess).

## Notes

**Bestand** (20 Seiten): 14 Lernseiten werden umgebaut, 6 Wiederholungen bekommen nur Anschluss und Wozu.
Überall: kein Anschluss und Wozu im ersten Absatz; Einstieg ist eine Frage vor der Erklärung ohne Fund zum Weiterdenken; Definitionskarten, Tabellen und Merke/Fehler sagen dasselbe; offene Aufgaben ohne Adressat oder Material, Checklisten nennen oft nur die Form.
- zurechtfinden: Liste „Teile“ mischt Ebenen (Impressum und Startseite sind selbst Seiten). pruefen: Regel dreimal (Text, Tabelle, Beispiel).
- zwischen-den-zeilen, vergleichen: Regel als Tabelle plus Beispiel; offene Aufgabe ohne Adressat.
- ablesen: Teile dreimal (Karten, Tabelle, Zuordnung); offene Aufgabe verrät den Rechenweg. aussage: offene Aufgabe wie die Aufgaben davor.
- mindmap: Ebenen dreimal. skizze: Mindmap steht neben „Strukturskizze“, ohne dass klar ist, dass sie eine ist.
- fragen: „Suggestivfrage“ steht neben offen/geschlossen, liegt aber quer dazu. fuehren, auswerten: Tabellen und Merke doppeln sich; offene Aufgaben ohne Material.
- sammeln, gliedern, vortragen: offene Aufgaben mit formalen Checklisten („drei Fragen“, „drei Teile“).
- oeffentlich: Fächer „nicht öffentlich“ und „nur mit Erlaubnis“ überlappen; die Überlappung wird Thema. beitraege: Urteilsregel schwer lesbar.

**Didaktik je Seite:** Anschluss und Wozu, Fund, eine Erklärung im Fließtext, höchstens ein Merksatz, Definition nur für neue Wörter, Üben als Begründen, offene Aufgabe mit Lage, Adressat, Material, Inhaltscheckliste und Musterlösung.

**Prüfungen (2026-12-26):** Fach- und Lerner-Durchgang (je ein Sub-Agent) fanden widersprüchliche Musterlösungen und Checklisten, fehlende Erklärung für „gut“ beim Website-Urteil, Namen mit wechselndem Beruf und unklare Wörter; behoben. Bewusst so: Zuordnungen und Generatoren wie bisher; BeitragsCheck fragt „Wer“ und „Wie lange“ an den Angaben des Beitrags (Kopie aus der Vorlage).

**Fable-Prüfung (2026-12-26):** behoben: widersprüchliche Checklisten und Musterlösungen (Interviewfragen, Sammeln, Beitrag, Pegel), Herkunftsaussage im Interview ohne Fund, Zwei-Quellen-Vergleich von „Vergleichen“ nach „Website prüfen“ verschoben, Sprachfehler. Offen und bewusst so: „Oberbegriff“ in der Mindmap (Wortwahl der Seiten und der Übung), Altersgrenze 16 mit Elternfrage (Quelle BLM-Merkblatt), Wiederholungsseiten im Vorlagenwortlaut.

**Umfang:** keine neuen Bausteine, Seiten, Komponenten oder Fakten. **Quellen:** wie im ersten Plan; keine neuen.

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: keine neue Art von Inhalt: Seitenmuster nach Nachtrag 7, vorhandene Blockarten und Komponenten) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Ja zu Recherche und Plan. Die Klärungen der Kategorien sind gut. Eine Änderung: Fehler über verschiedene Namen verteilen. Weiter bis Fertig ohne Zwischenstopp. (Orchestrator, 2026-12-26)

### Answers

<!-- The creator's answers, in their words, one bullet each. -->

- „Ich verstehe den Aufbau vieler Kapitel nicht, es wird wenig hergeleitet, warum man etwas lernt. Dafür werden viele Boxen aneinandergereiht, deren Zusammenhang sich mir nicht immer erschließt.“ Und zu den offenen Aufgaben: „sie sind wiederum zu unkonkret.“ (Creator, Nachtrag 7)
- Umfang und Zielgruppe wie in der ersten Version; der Orchestrator antwortet an Stelle des Creators.

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: keine neue Komponente oder interaktive Übung) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Ja zu Recherche und Plan. Weiter bis Fertig ohne Zwischenstopp. (Orchestrator, 2026-12-26)

### Content method

<!-- One line each: the guide's patterns, figures and components used, and where; anything new, what it does and
cannot. Something new goes into the guide in the slice that adds it. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

- Seitenmuster: `text` (Anschluss und Wozu), Abschnitt `fund` (Material und eine Entdeckungsfrage), Abschnitt `regel` (Fließtext, höchstens ein Merksatz, `definition` nur für neue Wörter), Abschnitt `uebung` (begründen, leicht nach schwer), offene Aufgabe mit Lage, Material, Inhaltscheckliste, Musterlösung.
- Komponenten und Daten bleiben; keine neuen.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] (skipped: Tooling ist auf main bereits aktualisiert (Updater); offene Updates bleiben beim Updater) Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] websites: Wiederholung Anschluss, zurechtfinden und pruefen nach Nachtrag 7
- [x] tiefer-lesen: Wiederholung, zwischen-den-zeilen und vergleichen
- [x] infografiken: Wiederholung, ablesen und aussage
- [x] visualisieren: mindmap und skizze
- [x] interview: Wiederholung, fragen, fuehren, auswerten
- [x] referat: Wiederholung, sammeln, gliedern, vortragen
- [x] privatsphaere: Wiederholung, oeffentlich und beitraege
<!-- tasks: slices (7 added): one per competency, as written in Plan -->
- [x] A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Weiter bis „Fertig“ ohne Zwischenstopp. (Orchestrator, vorab, 2026-12-26)
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] (skipped: Übungen und ihre ids bleiben; die Selbsteinschätzungen fragen dieselben Übungen) If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: guck Dir die PRs an und merge, wenn es für Dich schlüssig ist (Creator, weitergegeben von der Orchestrator-Session, 2026-12-26)
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: Katalogeintrag unverändert) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: Kein Push auf main: der Plan kommt mit Folge-PR #6) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: Katalogeintrag unverändert) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit; Recherche, Plan und Veröffentlichen bestätigt. PR #5 gemergt und live geprüft (Seite „Angaben auf Websites finden“). Folge-PR: der Beitrags-Check verrät „Wer“ und „Wie lange“ nicht mehr durch Etiketten.

### Creator turns after the plan

Eine, weitergegeben von der Orchestrator-Session: Freigabe zum Mergen.

### Where I had to guess

Branch `ueberarbeitung` statt `increment/02-…`; kein Zwischenstopp an der Musterseite; Material der offenen Aufgaben ausgedacht, Grafiken als Tabelle; die Mindmap-Wortwahl „Oberbegriff“ bleibt; im Beitrags-Check erscheinen die Etiketten nach „Prüfen“ nur zu richtig beantworteten Fragen, damit die Rückmeldung nichts vorsagt. Der Plan kommt über den Folge-PR auf `main`, nicht durch Push.
