# Turi erklärt KI

Datei: `turi-explains-ai.html`. Allgemeine Regeln stehen in [gestaltung.md](gestaltung.md).

## Sprache für Kinder

- **Keine Prozente**, Kinder ab 9 kennen sie noch nicht. Anzahlen stehen unter der Zeile `ui.of100` („Wenn man Turi 100-mal
  fragt …“, nicht „rät“, weil das Würfeln erst in Station 7 kommt; Zahl mit `ui.times`), Aufmerksamkeit als Punkte von 100 (`ui.attPts`).
- **„Schnipsel“ statt „Token“** (en snippet, fr morceau, it pezzetto, es trocito, nl stukje). „Token“ steht in Station 5 nur einmal in
  Klammern als Wort der Profis.
- **„Satz“ statt „Anfrage“** für die Beispielsätze.
- Auf der Landkarte „liegen“ Wörter, sie „wohnen“ dort nicht. Es heißt „Nachbarn des Wortes“, damit niemand an echte Nachbarn denkt.
- Keine Knöpfe zu echten KI-Diensten (ChatGPT ist erst ab 13 erlaubt).

## Aufbau einer Station

| Element | Schlüssel | Regel |
|---|---|---|
| Lernziel | `ui.goals` | zuerst in der Sprechblase, je Station außer der letzten |
| Schulfest-Mission | `ui.story`, `ui.storyKick` | ein Satz je Station unter dem Lernziel |
| „Weißt du noch?“ | `ui.recall` | ab Station 3, sonst `null` |
| Beobachtung | `ui.look`, `ui.mapLook` | siehe unten |
| Profi-Frage | `ui.pro` | `[Frage, Antwort]` oder `null` |
| „Was glaubst du?“ | `ui.myth` | vier Sätze `[Text, wahr?, Erklärung]` in Station 1, in der letzten Station als Aufgabe wiederholt und verglichen |
| Brücke zur Haube | `ui.bridge` | letzte Station, verweist Kinder ab 12 auf den Lernpfad „Junge Forschende“ |

Antworten bleiben nur im Speicher der Seite. In der Sprachleiste steht „⌂ Startseite“ (`ui.navStart`).

**Beispielsätze** (`PRESETS`): Die Zeile „Dein Satz … · wechseln“ (`#anf`, `renderPresets()`) steht nur in Stationen, deren Inhalt davon
abhängt (`ANF_ST`). Nach dem Wechsel bestätigt das eine Zeile direkt an der Stelle (`ui.anfDone`).

**Beobachtung:** `turiLook(text)` setzt in den Stationen 1 bis 10 einen kleinen Turi mit Sprechblase (`ui.lookKick`) über das
Bedienelement: eine oder zwei kurze Fragen, die nicht mit „Schau“ beginnen. `bank` und `cheese` sind Funktionen, die das Wort
einsetzen. Das Schild „Aufgabe N“ steht darüber (`taskHost()`). Quiz- und Sortierspiele (Feinschliff, Ampel, „Glauben oder
nachprüfen?“) haben keine Blase, weil die Aufgabe dort schon die Frage ist.

**Aus- und Einblenden:** `fxGroups()` teilt die Station auf. Jeder Kasten (`.panel`, `.trgrid`) beginnt eine Übung, lose Zeilen danach
gehören dazu; nach „Weißt du noch?“ und „Was glaubst du?“ beginnt immer eine neue. Zeigt ein Kasten das Ergebnis der Übung davor,
bekommt er `data-mit` und bleibt mit ihr kräftig. Solange der Text darüber gelesen wird, ist nichts blass. Antippen und
„Hinspringen“ halten eine Übung kräftig, bis man weiterscrollt. Am Seitenende wandert die Leselinie nach unten, damit auch die
letzte Übung an die Reihe kommt.

## Handy

Bedienelement und Ergebnis müssen zwischen oberen Rand und Weiter-Leiste passen (`.navrow`, bis 159 px hoch). Bei 664 px Höhe bleiben
rund 505 px, auf GitHub nur etwa 483 px. Neue Paare mit „DejaVu Sans“ unter etwa 460 px halten und in `TURI_NAH` eintragen.

- Wort und Zahl stehen über dem Balken, der Balken nutzt die volle Breite. In den Stationen 7 und 8 stehen sie in einer Zeile (`.bars.eng`).
- Station 4: Die Punkte-Tabelle steht direkt unter den Knöpfen. Der Wörter-Vergleich zeigt bis 640 px einen gemeinsamen Steckbrief
  (`#pairDuo`), sonst zwei (`#pairCards`).
- Der Gedächtnis-Regler (`.winslider`) haftet beim Scrollen oben.
- Station 7: Die Balken stehen zwischen Kreativitäts-Regler und Würfelknöpfen. Über der Spalte mit den eigenen Würfen steht
  `ui.gMine`, sichtbar ab dem ersten Wurf.
- Station 8: Knöpfe, Satz und Balken folgen aufeinander, „Von vorn“ darunter. Das Bild startet mit der Motivwahl; direkt darunter steht
  als einziger weiterer Knopf „Nochmal mit neuem Rauschen“.

## Station 1: Training

Drei Kästen hintereinander. Knopf und Balken stehen immer nebeneinander (`knobRow()`).

1. **„Dreh selbst“** (`#own`, `T.own`): drei Knöpfe von Hand, eingeführt mit dem Lautstärke-Knopf am Radio. Das dritte Wort ist
   Quatsch („Käse“, `OWN_C`).
2. **„Jetzt dreht das Lesen“** (`#trOne`, `#trRead`): Satz, Rateversuch, richtiges Wort, dann der gelbe Hinweis, welcher Knopf aufdreht
   (`ui.trTurn`, nur das Wort fett), nach 1,4 Sekunden die Bewegung. Der Hinweis steht nicht direkt unter der Taste, sonst verrät er
   das Wort vor dem Rateversuch. Jeder der 16 Sätze dreht an sichtbaren Knöpfen; Sätze mit einmaligem Anfang teilen sich ihre
   letzten Wörter als Auswahl (`candOf()`).
3. **„Frag Turi“** (`#probes`, `#trAns`): zählt („3× gelesen“, sonst `ui.trNever`); der Satz darunter nennt das seltene Wort
   (`ui.trNoteN(n,w)`). Die Antwort gilt für den Stand beim Fragen (`T.asked`). Liest Turi weiter, verschwindet sie („Frag ihn noch
   einmal!“), damit sich nichts unbemerkt ändert.

`ui.trReal` sagt, dass in echten Modellen kein Knopf zu nur einem Wort gehört.

## Station 4: Landkarte

- **Bedeutungs-Landkarte** (`MAP_POS`, `REG_POS`, `regionOf()`): Die Plätze gelten für alle Sprachen und Geräte. Sechs Gegenden in zwei
  Spalten und drei Reihen, je Gegend drei Zeilen Wörter und dann eine Lücke. Zusammengehöriges (Hund/Hunde/Katze, Paris/Berlin,
  blau/grau) liegt nebeneinander. Auf dem Handy ist die Karte hochkant (`#map`, 8:13). `pruefen.js` prüft, dass sich in keiner
  Sprache Wörter überdecken, auf dem Handy auch bei 320 px Breite.
- **„Warum braucht Turi eine Landkarte?“** greift die Hunde-Sätze aus Station 1 auf. `whyRead()` liest Sätze, Wörter und Anzahl aus
  `CORPUS` und `PROBES[1]`; das letzte Wort dort („eckig“) ist das nie gelesene. Ein voller Punkt heißt „selbst gelesen“, ein leerer
  „vom Nachbarwort abgeguckt“. Ändern sich die Hunde-Sätze, `ui.whyNum` und `ui.whyMap` (nennen „treue“ und „eckig“) anpassen.
