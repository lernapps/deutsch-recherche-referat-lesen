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

- Jede Lernseite: `einstieg` (Ziel in Ich-Form, erste Aufgabe), `regel` (Prinzip, Beispiel, Gegenbeispiel, typischer Fehler), `uebung` (leicht → schwer, mindestens vier Übungen, mindestens zwei Arten, mindestens eine eingebaute Frage). Schlusssatz mit dem nächsten Schritt.
- Jedes Kapitel endet mit `open-task` (Checkliste, Musterlösung); deshalb `scope` in `app.yaml` und auf jeder Seite.
- Rahmen: Projekttag „Leben am Fluss“ in Flussdorf; jedes Kind hält ein Referat und führt ein Interview. Alle Websites, Personen, Zahlen, Einrichtungen sind erfunden und so gekennzeichnet; Adressen enden auf `.example`.
- Höchstens 350 Wörter Lesetext je Seite. Kein Werkzeug vor der Seite, die es einführt.

## Terminology

„du“, kurze Sätze. Überall gleich: Quellen-Check (Wer? Wann? Wozu? Belege?), verlässlich / mit Vorsicht / nicht verlässlich; Website, Startseite, Unterseite, Menü, Link, Suchfeld, Impressum; Infografik, Quellenzeile; Mindmap, Ast, Unterast, Strukturskizze; offene / geschlossene Frage, Nachfrage, Zitat; Gliederung (Einleitung, Hauptteil, Schluss), Stichwortkarte. Fachwörter beim ersten Auftreten als `definition` ins Glossar.

## Exercise patterns

Komponenten in `src/components/`, Herkunft im Dateikopf; Daten in `src/data/`, alle Texte für Kinder als Props; keine Komponente speichert etwas.

- Website-Suche: `WebsiteSimulation` (neu hier), generiert aus `websites.yaml`; Klickweg und gefundene Angabe.
- Quellen-Check: `QuellenCheck` (K-11, Kopie aus E13), erweitert um Stellen mit `seite`, Typen Website/Infografik/Interview, Belege „Messung“ (zählt wie genannt) und „eigene Erfahrung“ (wie vage, höchstens „mit Vorsicht“), Modus `umgekehrt` (so teilen / ändern / nicht teilen).
- Infografik: `InfografikLeser` mit `DiagrammAnsicht` (neu / Kopie E12), generiert.
- Mindmap: `Mindmap` (neu hier), prüft die Struktur (Oberbegriff, Äste, Unteräste); in jeder Aufgabe steht ein Begriff, den man leicht auf die falsche Ebene setzt.
- Zuordnen: `Sortieren`; Reihenfolge: `Ordnen`; Texte: `TextReader`, Stellen: `MarkingExercise` (K-16); Uhr: `Vortragsuhr` (Anzeige).
- Zwischen den Zeilen: jede richtige Folgerung hat einen Beleg im Text; falsche Optionen sind Überinterpretationen, die zu weit gehen, nie offensichtlich falsche Sätze.
- Feste Fragen: gleich viele Optionen, Ablenker aus demselben Text, etwa gleich lang; ein Test prüft, dass die richtige Option an allen Plätzen vorkommt.
- Rückmeldung sagt warum (Probe, Signal) und verrät die Lösung nicht.

## Figures

Website, Infografik, Mindmap als Komponenten (nur Farbvariablen der Laufzeit, nie nur Farbe, 360 px). Keine Fotos, keine fremden Bilder.

## Sources

Lernlandkarte, Bauauftrag #1499, Regeln #488, K-11 und K-16 (lernapps/app-templates, Branch `konzepte/deutsch`). Texte selbst geschrieben, CC BY 4.0. Aussagen zu Datenschutz und Recht am eigenen Bild an Primärquellen geprüft (DSGVO auf EUR-Lex, § 22 KunstUrhG bei einer amtlichen Stelle oder Landesmedienanstalt); im Kindertext ohne Paragrafen. Sachtatsachen an genannter Quelle geprüft, sonst erfunden gekennzeichnet.

## Adding a chapter or round

1. Baustein und Strang auf der Karte; Karte nicht ändern. 2. Fakten prüfen. 3. Daten in `src/data/`, Texte in `src/texts/`. 4. Seite nach Muster `src/websites/zurechtfinden.yaml`, in `chapter.yaml` und `app.yaml` eintragen. 5. Übungen in `selfAssessment` (Skill `lernapps-explainer-self-assessment`). 6. `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

- None yet.
