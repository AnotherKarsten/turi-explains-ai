# turi-explains-ai

Interaktive Lernseiten, die erklären, wie ein Sprachmodell funktioniert. Veröffentlicht mit GitHub Pages aus `main`:
https://anotherkarsten.github.io/turi-explains-ai/

| Datei | Inhalt | Zielgruppe |
|---|---|---|
| `turi-explains-ai.html` | „Turi erklärt KI“, 11 Stationen mit dem Maskottchen Turi (nach Alan Turing) | Kinder ab etwa 9 Jahren |
| `ai-under-the-hood.html` | „KI unter der Haube“ (kurz: Haube), 24 Stationen in vier Teilen, ohne Maskottchen | Jugendliche ab etwa 14 Jahren und Erwachsene |
| `ai-engine-room.html` | „Im Maschinenraum“, 7 Stationen zum Aufbau eines Sprachmodells; noch nicht verlinkt und `noindex` | alle, die es genau wissen wollen |
| `index.html` | Startseite, stellt beide Lernseiten vor | alle |
| `teachers.html` | Stundenverläufe und Arbeitsblätter | Lehrkräfte |

## Grundregeln

- **Eigenständige Dateien:** Kein Build, keine Abhängigkeiten. CSS, JavaScript und Schriften (Base64) stehen inline.
- **Keine externen Ressourcen:** Die Seiten laden nichts aus dem Internet (keine CDNs, Webfonts, Bilder, kein Tracking).
- **Sechs Sprachen:** Jede Text- oder Inhaltsänderung erfolgt in de, en, fr, it, es und nl.
- **Deutsch** ist die Sprache der Commits, Pull Requests und dieser Dokumentation. Die Seiten sprechen die Lernenden mit Du an.
- **Stabile Adressen:** Dateinamen, Stations-ids und `?lang=`-Adressen bleiben unverändert, damit Links funktionieren.
- **Keine Altstände:** Im Repository liegt nur, was aktuell gebraucht wird. Die Historie steht in Git.
- **GitHub Pages:** `.nojekyll` schaltet die Umwandlung durch Jekyll ab und muss bleiben.

## Dokumentation

Vor einer Änderung den passenden Teil lesen:

| Aufgabe | Dokument |
|---|---|
| Texte, Übungen, Bedienelemente oder Übersetzungen ändern | [docs/gestaltung.md](docs/gestaltung.md) |
| „Turi erklärt KI“ ändern | [docs/turi.md](docs/turi.md) |
| „KI unter der Haube“ ändern | [docs/haube.md](docs/haube.md) |
| „Im Maschinenraum“ ändern oder weiterbauen | [docs/maschinenraum.md](docs/maschinenraum.md), Plan in [docs/konzept-llm-aufbau.md](docs/konzept-llm-aufbau.md) |
| Startseite, Lehrkräfte-Seite, Suchmaschinen-Angaben, neue Seiten | [docs/startseite.md](docs/startseite.md) |

`README.md` richtet sich an Nutzerinnen und Nutzer: Zielgruppe, Inhalte, Benutzung, keine Versionshistorie. Ändern sich
Stationen, die Beschreibung dort anpassen. Ändert sich eine Regel, das passende Dokument im selben Pull Request anpassen.

## Arbeitsablauf

1. **Stand holen:** `git log --oneline -15` und die letzten Pull Requests lesen; offene Punkte stehen in deren Beschreibung.
   `git log vX.Y.Z..main --merges` (neuester Tag) zeigt, was noch in keinem Release steckt.
2. **Entwerfen:** Vor dem Umbau einer Station ein Mockup zur Freigabe zeigen. Kleine Korrekturen brauchen keins.
3. **Ändern:** Die HTML-Dateien sind bis zu 1,4 MB groß. Mit `grep -n` nach Funktionsnamen oder Textschlüsseln suchen,
   nicht ganz ausgeben. Nützt die Änderung auch der anderen Lernseite, sie dort ebenfalls vorschlagen.
4. **Prüfen:** siehe unten. Ein Commit umfasst eine zusammengehörige Änderung, ein Pull Request einen Arbeitsschritt.
5. **Pull Request:** Nach dem Push einen Pull Request in `main` erstellen, Checks und Kommentare bearbeiten. Ist „Seite
   prüfen“ grün und nichts offen, mit Merge-Commit mergen (kein Squash). Diese Schritte sind dauerhaft freigegeben.
6. **Nach dem Merge:** Den Branch löschen (GitHub erledigt das auch selbst) und die Artefakte aktualisieren.

Rulesets auf GitHub: `main` ist nur per Pull Request mit Merge-Commit änderbar, Release-Tags `v*` sind unveränderlich.
Keine Force-Pushes, keine umgeschriebene Historie.

### Claude-Artefakte

Private Kopien im Claude-Konto des Maintainers. Beim Aktualisieren die Adresse angeben, damit der Link gleich bleibt.
Fehlt der Zugriff, im Ergebnis nennen, was noch zu aktualisieren ist.

- „Turi erklärt KI“: https://claude.ai/artifact/1guaZGeT4azJK99MLM2iwU (aus `turi-explains-ai.html`)
- „KI unter der Haube“: https://claude.ai/artifact/WZK9aGHNrd51eBWr6Qpdki (aus `ai-under-the-hood.html`)
- „Im Maschinenraum“: https://claude.ai/artifact/Cp6ZrHHMxTw8ts3bVkeuA9 (aus `ai-engine-room.html`)
- Konzeptseite „Beobachtungsaufträge in allen Stationen“: https://claude.ai/artifact/AEYZYowsD4PTqFmZaeQ1ZP (Claude Doc, Stand eintragen)

Kommt umgekehrt eine Fassung aus einem Artefakt, die ergänzte Hülle entfernen (`<!doctype html><html><head>…<body>` am
Anfang, `</body></html>` am Ende). Die Datei beginnt mit `<meta charset="utf-8">` und endet mit `</script>`.

## Prüfen

```sh
node .github/pruefung/pruefen.js                                        # alles, Pflicht vor jedem Push
TURI_SEITEN=turi TURI_SPRACHEN=de,fr node .github/pruefung/pruefen.js   # schnelle Probe
```

- `TURI_SEITEN`: `turi`, `haube`, `maschinenraum` oder `start` (Startseite und Lehrkräfte). `TURI_PARALLEL=1` prüft nacheinander statt in
  einem Browser-Fenster je Prozessorkern. Exit-Code 1 bei Problemen.
- Voraussetzung ist Playwright. In der Claude-Cloud ist es vorinstalliert, sonst wie in `.github/workflows/pruefung.yml`
  installieren (`node_modules` nicht einchecken).
- Geprüft werden alle Seiten, Stationen und Sprachen auf Computer, iPad (hoch und quer) und Handy: keine JavaScript-Fehler,
  keine Anfragen ins Internet, kein horizontaler Überlauf, Tippflächen mindestens 44 px, keine deutschen Textreste,
  gleich aufgebaute Sprachpakete, ohne JavaScript nur der Hinweis `#nojs`. Dazu kommen Regeln einzelner Stationen.
- Auf GitHub läuft dasselbe Skript bei jedem Pull Request als Check „Seite prüfen“.
- Neue Stationen und Regeln in das Skript aufnehmen.
- Aussehen, Verständlichkeit und Ablauf der Aufgaben sieht das Skript nicht: mit Bildschirmfotos prüfen, neue Übungstexte
  mit einem Teach-back (siehe [docs/gestaltung.md](docs/gestaltung.md#teach-back)).

## Releases

Einen Release gibt es nur auf ausdrücklichen Wunsch. Er enthält immer beide Lernseiten.

1. `.github/release-notes.md` für die neue Version schreiben (Deutsch und Englisch).
2. `VERSION` und `STAND` in `turi-explains-ai.html`, `ai-under-the-hood.html` und `index.html` setzen (Fußzeile; die Prüfung
   meldet Abweichungen) und per Pull Request mergen.
3. Den Ablauf „Release erstellen“ (`.github/workflows/release.yml`) starten und das Ergebnis prüfen. Er setzt den Tag `vX.Y.Z`
   und hängt beide Dateien an:
   `gh api -X POST repos/AnotherKarsten/turi-explains-ai/actions/workflows/release.yml/dispatches -f ref=main -f 'inputs[version]=X.Y.Z'`

Versionsnummern: neue Stationen oder größere Inhalte erhöhen die mittlere Stelle (1.1.0), Korrekturen die letzte (1.0.1).

## Lizenz

© 2026 Karsten Leick. Programmcode: MIT (`LICENSE`), Inhalte: CC BY-SA 4.0 (`LICENSES/CC-BY-SA-4.0.txt`), Schriften:
SIL OFL 1.1 (`LICENSES/OFL-1.1.txt`).

- Der Lizenzkommentar steht in jeder Seite direkt nach `<meta charset>`, die Credits-Zeile (`ui.credits`) in allen Sprachen.
- Neue Schriften, Bilder oder Bibliotheken nur mit verträglicher Lizenz einbetten und in `README.md` und `LICENSES/` nennen.
- Bei neuen oder umbenannten Seiten den Kopf der Lizenzdateien und den Release-Titel in `release.yml` anpassen.
