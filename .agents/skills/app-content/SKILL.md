---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Gymnasium, Deutsch als Muttersprache, Richtstufe 7-8 (nur intern; Texte der App nennen keine Klassenstufe, Regeln lernapps/apps#488, Nachtrag 1). Orientierung: Lernlandkarte Deutsch (`https://lernapps.net/apps/map/deutsch.json`), KMK-Bildungsstandards Deutsch 4.1, 4.3, 4.4. Vorgabe: Bauauftrag lernapps/apps#1499. Kein Material des Creators.

## Competencies

Einheiten-App `subject: deutsch`; jede Seite ein Strang. Wiederholungsseiten in Klammern.

1. `websites` (lesen): (`lesetechniken`) · `zurechtfinden`, `pruefen` → `hypertexte-lesen`.
2. `tiefer-lesen` (lesen): (`kernaussagen-wiedergeben`) · `zwischen-den-zeilen` → `zwischen-den-zeilen-lesen` · `vergleichen` → `texte-vergleichend-lesen`.
3. `infografiken` (texte-medien): (`diagramme-lesen`) · `ablesen`, `aussage` → `infografiken-auswerten`.
4. `visualisieren` (lesen): `mindmap`, `skizze` → `textinhalt-visualisieren`.
5. `interview` (sprechen-zuhoeren): (`mitschreiben`) · `fragen`, `fuehren`, `auswerten` → `interview`.
6. `referat` (sprechen-zuhoeren): (`kurzvortrag`, `recherchieren`) · `sammeln`, `gliedern`, `vortragen` → `referat`.
7. `privatsphaere` (texte-medien): (`eigene-mediennutzung`) · `oeffentlich`, `beitraege` → `privatsphaere-im-netz`.

## Content structure

Aufbau jeder Lernseite (Nachtrag 7 der Regeln lernapps/apps#488), Muster `src/websites/zurechtfinden.yaml`:

1. `text` ohne Überschrift: knüpft an die vorige Seite an und sagt an einer Lage aus dem Leben, wozu man das lernt (nicht „Hier lernst du …“).
2. Abschnitt `fund`: Material und eine Frage, an der das Kind selbst etwas bemerkt, noch ohne Definition.
3. Abschnitt `regel`: eine zusammenhängende Erklärung im Fließtext, die diesen Fund erklärt, höchstens ein `**Merke: …**`. `definition` nur für ein neues Fachwort, `table` nur, wenn sie eine Regel trägt, die nirgends sonst steht (Urteil-Tabelle beim Quellen-Check). Keine zweite Box mit demselben Inhalt.
4. Abschnitt `uebung`: begründen und anwenden, leicht → schwer, am Ende `open-task`.

Offene Aufgabe: eine Nachricht an das Kind (Absender, Lage) mit abgedrucktem, ausgedachtem Material (`material`, meist eine `table`); sie verlangt mehr als die Aufgaben davor (Fehler finden, urteilen, reparieren). `points` nennen den Inhalt, der an diesem Material drinstehen muss (2–4), die `solution` erfüllt genau diese Punkte.

- Wiederholungsseiten: erster Satz sagt, wozu man die Wiederholung im Kapitel braucht.
- Jedes Kapitel endet mit `open-task`; deshalb `scope` in `app.yaml` und auf jeder Seite.
- Rahmen: Projekttag „Leben am Fluss“ in Flussdorf; jedes Kind hält ein Referat und führt ein Interview. Alle Websites, Personen, Zahlen, Einrichtungen sind erfunden und so gekennzeichnet; Adressen enden auf `.example`.
- Namen in offenen Aufgaben wechseln; wer einen Fehler macht und wer es richtig weiß, ist gemischt, kein Name einer bestimmten Herkunft steht gehäuft für Fehler.
- Höchstens 350 Wörter Lesetext je Seite. Kein Werkzeug vor der Seite, die es einführt.

## Terminology

„du“, kurze Sätze. Überall gleich: Quellen-Check (Wer? Wann? Wozu? Belege?), verlässlich / mit Vorsicht / nicht verlässlich; Website, Startseite, Unterseite, Menü, Link, Suchfeld, Impressum; Infografik, Quellenzeile; Mindmap, Ast, Unterast, Strukturskizze; offene / geschlossene Frage, Nachfrage, Zitat; Gliederung (Einleitung, Hauptteil, Schluss), Stichwortkarte. Fachwörter beim ersten Auftreten als `definition` ins Glossar.

## Exercise patterns

Komponenten in `src/components/`, Herkunft im Dateikopf; Daten in `src/data/`, alle Texte für Kinder als Props; keine Komponente speichert etwas.

- Website-Suche: `WebsiteSimulation` (neu hier), generiert aus `websites.yaml`; Klickweg und gefundene Angabe. Seiten mit `wo: suche` sind nur über das Suchfeld erreichbar; Aufträge `art: suche` zeigen dorthin, `art: zwei` stellt zwei zusammenhängende Fragen.
- Quellen-Check: `QuellenCheck` (K-11, Kopie aus E13), erweitert um Stellen mit `seite`, Typen Website/Infografik/Interview, Belege „Messung“ (zählt wie genannt) und „eigene Erfahrung“ (wie vage, höchstens „mit Vorsicht“), Zwei-Quellen-Vergleich aus E13.
- Infografik: `InfografikLeser` mit `DiagrammAnsicht` (neu / Kopie E12), generiert.
- Mindmap: `Mindmap` (neu hier), prüft die Struktur (Oberbegriff, Äste, Unteräste); in jeder Aufgabe steht ein Begriff, den man leicht auf die falsche Ebene setzt.
- Zuordnen in Fächer: `Sortieren` (Kopie aus E13, Runden in `sortieren.yaml`); Reihenfolge und Paare: eingebaute Typen `ordering` und `matching`; Texte: `TextReader`, Stellen: `MarkingExercise` (K-16); Uhr: `Vortragsuhr` (Anzeige).
- Eigene Beiträge: `BeitragsCheck` (neu hier) ist der Modus „umgekehrt“ aus K-11, als eigene Komponente, weil Aufgabe und Antworten anders sind. Urteilsregel dort im Dateikopf; Daten `beitraege-daten.yaml`, `beitraege-texte.yaml`. „Wer“ und „Wie lange“ erschließt das Kind aus Sätzen (`umstand` in den Daten, keine Antwortwörter darin); die Etiketten erscheinen nach „Prüfen“, nur zu richtigen Antworten.
- Zwischen den Zeilen: jede richtige Folgerung hat einen Beleg im Text; falsche Optionen sind Überinterpretationen, die zu weit gehen, nie offensichtlich falsche Sätze.
- Geschriebenes Interview (Seite `fuehren`): Text mit nummerierten Stellen, je Stelle eine Frage nach der Nachfrage.
- Offene Aufgaben: `answer: [text]`, denn die App nutzt laut Bauauftrag keine Kamera. Die letzte Seite hat eine Abschlussaufgabe zum ganzen Projekt.
- Kategorien auf einer Ebene; überlappen sie (offen/geschlossen und Suggestivfrage; eigener Ort und Erlaubnis anderer), ist die Überlappung selbst Thema.
- Feste Fragen: gleich viele Optionen, Ablenker aus demselben Text, etwa gleich lang; ein Test prüft, dass die richtige Option an allen Plätzen vorkommt.
- Rückmeldung sagt warum (Probe, Signal) und verrät die Lösung nicht.

## Figures

Website, Infografik, Mindmap als Komponenten (nur Farbvariablen der Laufzeit, nie nur Farbe, 360 px). Keine Fotos, keine fremden Bilder.

## Sources

Lernlandkarte, Bauauftrag #1499, Regeln #488, K-11 und K-16 (lernapps/app-templates, Branch `konzepte/deutsch`). Texte selbst geschrieben, CC BY 4.0. Recht am eigenen Bild: § 22 KunstUrhG (https://www.gesetze-im-internet.de/kunsturhg/__22.html, gelesen 24.12.2026) und Merkblatt der BLM „Recht am eigenen Bild“ (https://www.blm.de/files/pdf2/blm_recht-am-eigenen-bild.pdf: ohne Einwilligung nicht veröffentlichen, auch im Gruppenchat). Personenbezogene Daten: DSGVO Art. 4 Nr. 1, VO (EU) 2016/679 (https://eur-lex.europa.eu/eli/reg/2016/679/oj; beim letzten Abruf nicht erreichbar, Wortlaut noch nachprüfen). Im Kindertext nur das Prinzip („Frag erst, dann poste“), ohne Paragrafen. Eine Altersangabe aus dem BLM-Merkblatt: unter 16 werden auch die Eltern gefragt. Sachtatsachen an genannter Quelle geprüft, sonst erfunden gekennzeichnet.

## Adding a chapter or round

1. Baustein und Strang auf der Karte; Karte nicht ändern. 2. Fakten prüfen. 3. Daten in `src/data/`, lange Texte in `src/texts/*.md` mit Quelle und Lizenz. Eine neue Website, ein neues Tier oder Infografik-Thema ist nur ein Dateneintrag (`websites.yaml`, `mindmap.yaml`, `infografik-themen.yaml`). 4. Seite nach dem Aufbau oben (Muster `src/websites/zurechtfinden.yaml`), in `chapter.yaml` und `app.yaml` eintragen. 5. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt. 6. `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

- Richtige Antwort nicht als längste Option: `Zufall.test.ts` prüft Länge und Platz.
- Neue Komponente aus einer anderen App: Testdatei mitkopieren; der Build verlangt je `.vue` eine `.test.ts`.
- Textschlüssel einer Komponente einzeln typisieren, Datendateien sind Listen (ein Eintrag mit `id`).
- Seed-1-Beispiele (`examples`) hängen an den Daten: nach Datenänderung neu berechnen.
- Source check (`quellenthemen`, `meldungen`): a "new" date is at most a few days old ("heute" to "vor 3 Tagen"), so it
  also holds for a question about today. Roles carry no grammatical gender ("führt …", "Fachkraft …"), because the first
  name is drawn at random. Tests in `QuellenCheck.test.ts` check both.
