# Im Maschinenraum

Datei: `ai-engine-room.html`. Allgemeine Regeln stehen in [gestaltung.md](gestaltung.md), der Plan für alle sieben Stationen in
[konzept-llm-aufbau.md](konzept-llm-aufbau.md).

**Noch nicht verlinkt:** Die Seite ist vollständig, steht aber auf `noindex`. Vor der Aufnahme: `noindex` entfernen, `sitemap.xml`, Startseite, `README.md`,
Lehrkräfte-Seite, `release.yml` sowie `VERSION` und `STAND` ergänzen (siehe [startseite.md](startseite.md)).

## Stationen

| Nr. | id | Titel | Schritte | Zu tun |
|---|---|---|---|---|
| 1 | `antwort` | Wie eine Antwort entsteht | 8 | Einem Satz durch die vier Blöcke folgen |
| 2 | `neuron` | Ein Neuron lernt | 5 | Gewichte verstellen, Lernschritte ausführen |
| 3 | `suchen` | Suchen und gefunden werden | 4 | Suchzettel verstellen, Anteile vergleichen |
| 4 | `schicht` | Viele Schichten | 5 | Lichtschalter mit einem und mit drei Neuronen lösen, drei Fragen |
| 5 | `assistent` | Vom Weiterschreiber zum Assistenten | 4 | Vermuten und testen, Musterantworten lesen, Antworten bewerten |
| 6 | `besser` | Wie werden Modelle besser? | 5 | Ankündigungen zuordnen, Gewichte runden, zwei Modelle testen, drei Fragen |
| 7 | `minimodell` | Dein eigenes Mini-Modell | 4 | Ein kleines Netz im Browser trainieren und ausprobieren |

`#<id>` öffnet eine Station direkt, die Leiste oben (`.sts`) wechselt zwischen ihnen. „Zurück“ und „Weiter“ gehen über die Stationsgrenzen hinweg.
Station 1 hat eigenen Code für das räumliche Bild (`show()`, `draw()`), die Stationen 2 bis 7 teilen sich ein Gerüst (siehe [unten](#stationen-2-bis-7)).

## Texte der Station 1

- Sprachpakete `ENGINE_LANG.<Sprache>`, überall gleich aufgebaut. Der Code enthält keine sichtbaren Texte.
- Zahlen, die das Modell ausrechnet, stehen in „Nachrechnen“ als Platzhalter (`{n}`, `{p}`, `{v}` …) und nicht als Ziffern.
- `steps[]` hat acht Schritte:

| Schlüssel | Bedeutung |
|---|---|
| `h`, `p` | Überschrift und Überblick |
| `look`, `look2`, `look3` | „Achte auf:“ im Überblick, in „Hineinschauen“ und in „Nachrechnen“, immer direkt über den Knöpfen |
| `have`, `have2` | „Das hat das Modell jetzt“; `have2`, wenn beim Verarbeiten ein Hinweis fehlt |
| `more`, `calc` | „Hineinschauen“ und „Nachrechnen“ (Schritte 2 bis 5). Sie ersetzen den Überblick, statt ihn zu verlängern |
| `pic`, `pts`, `cut` | Beschriftungen der Zahlen im Bild: Suchzettel, Punkte, Gewicht, Anteil; Punkte und Abzug am Neuron |

- `eul`: Klappe „Woher kommt die 2,72?“ in beiden Rechnungen mit Gewichten. `tips`: Erklärungen zu den Elementen im Bild. `rounds`: Runde 2 und 3, je Block
  ein Text.
- `read[]`: „Zum Nachlesen“ zu den Schritten 2 bis 6: Stations-id in „KI unter der Haube“, Stationsname, Erinnerung, die allein verständlich ist.

## Beispielsatz und Modell

- Der Satz hat in jeder Sprache **fünf Kacheln**: 1 = Hauptstadt, 3 = Land, 4 = letztes Wort (gezählt ab 0). Im Französischen ist „la France“ eine Kachel.
  So gelten `SIGN`, die Anteile und alle Rechnungen für jede Sprache.
- Das Mini-Modell ist von Hand gebaut: `SIGN` (Land, Stadt), `SEEK` (Suchzettel), `LIMIT` (Abzug im Neuron), `SCORE` (Punkte der Kandidaten). Die Werte für Runde 2
  und 3 (`ATTS`, `PROB`) sind festgelegt und erscheinen nur im Bild.
- Was festgelegt oder vereinfacht ist, sagt der Text an Ort und Stelle.

## Bild

- SVG ohne Bibliothek. `P()` rechnet Raumpunkte in Bildpunkte um, `box()` zeichnet Körper, `draw()` das ganze Bild, `target()` beschreibt den Zielzustand je Schritt
  und Stufe, `to()` bewegt dorthin.
- Kachelbreiten werden gemessen (`measure()`), sobald die Schriften geladen sind. `text-rendering: geometricPrecision` sorgt dafür, dass der Browser den Text auch bei starkem Font-Hinting so breit zeichnet wie gemessen.
- **„Nachrechnen“ zeigt jede Zahl der Rechnung auch im Bild** (`s.nums`, `cell()`, Klasse `num`), mit denselben Namen wie im Text: Zahlenliste in Klammern
  unter dem Wort, z. B. (0, 2); beim Umhören der Suchzettel und je Wort Punkte, Gewicht und Anteil; beim Verarbeiten die Werte am Neuron und als Balken mit
  Abzug; beim Auswählen Punkte und Gewicht über den Säulen. Das gewählte Wort ist hervorgehoben. Der Text sagt, wo im Bild die Zahl steht. `pruefen.js`
  meldet fehlende und abgeschnittene Zahlen.
- **Erklärung am Element:** Was im Bild `data-t` trägt, zeigt beim Zeigen oder Antippen, was es ist und wie es berechnet wird (`tipText()`, `tip()`). Die Blase ist ein
  Zusatz, alles Nötige steht auch im Text. Neue Elemente bekommen einen Schlüssel und einen Text in `tips`.
- **Runde 2 und 3** gehen Block für Block weiter (`sub`, `roundStep()`); „Ablaufen lassen“ wartet 5 Sekunden je Block und lässt sich anhalten. Das Ergebnis steht
  erst nach dem letzten Block da, „Weiter“ überspringt die Runde.
- Klötzchen auf einem Wort: gelb = Zahlenliste, grün = Notiz vom Umhören, blau = Ergebnis vom Verarbeiten.
- Ist das Bild klein, stehen die Blocknamen daneben. Auf dem Handy folgt die Ansicht dem Satz.
- Bei „Bewegung reduzieren“ springt das Bild zum Ergebnis. Das Antippen der Blöcke ist ein Zusatz, alles ist auch über die Knöpfe erreichbar.
- Das Bild bleibt beim Blättern stehen, „Zurück“ und „Weiter“ bleiben unten sichtbar; auf sehr niedrigen Bildschirmen scrollt das Bild mit.

## Stationen 2 bis 7

- **Texte:** `ENGINE_LANG.<Sprache>.st`. `ui` gilt für alle Stationen, je Station `t` (Titel), `steps[]` und `read{Schritt: [id, Stationsname, Erinnerung]}`. In
  einem Schritt: `h`, `p`, `look` (`look1`, `look2` für die Stufen), `more`, `calc`, `take` („Das nimmst du mit“), `qs` (Fragen), dazu Beschriftungen.
- **Code:** `X.<Station>[Schritt]` mit `init` (Startwerte), `pic` (Bild), `ctl` (Knöpfe), `ans` (Ergebnis), `on` (Reaktion), bei Bedarf `post`, `calc`, `vals`, `sel`.
  `paint()` zeichnet den Schritt neu. Fragen und Zuordnungen baut `ASK(Lösungen)`.
- **Bild:** Zeichenfläche 420 × 290 mit den Hilfen `tx`, `tw`, `rc`, `li`, `ci`, `cube`, `tag`. `max` verkleinert zu lange Texte; kleiner als 9,5 meldet `pruefen.js`, ebenso
  abgeschnittene und überlappende Texte. `tp(Text, Element)` gibt einem Element eine Erklärblase.
- **Farben:** gelb = Übersetzen, grün = Umhören, blau = Verarbeiten, rot = Auswählen, wie in Station 1. Notizen und Wörter stehen in den hellen Farben `t0` bis `t5`.
- **Versuch:** Frage, Vermutung, Durchführung, Ergebnis. Der Startknopf ist gesperrt, bis eine Vermutung gewählt ist. Das Ergebnis sagt, ob sie stimmte.
- **Abläufe** gehen auf Knopfdruck Schritt für Schritt weiter. Was von selbst läuft (Training in Station 7), lässt sich anhalten.
- **Festgelegte Werte** (Prozente in Station 5, Testergebnisse in Station 6) nennt der Text als solche. `besser` trägt den Stand im Text (`note`), jährlich prüfen.

### Mini-Modell

- Ein echtes Netz: zwei Wörter, je 6 Zahlen, 12 Neuronen, Auswahl über alle Wörter. 300 Runden mit Backpropagation (`setup()`, `forward()`, `train()`) dauern weit
  unter einer Sekunde. Der Startwert des Zufalls ist fest, dieselben Sätze ergeben dasselbe Training.
- Die Beispielsätze teilen in jeder Sprache viele Wörter, haben mindestens zwei Satzanfänge und mindestens vier Wörter je Satz.
- `unseen()` schlägt ein Wortpaar vor, das in den Sätzen nie vorkommt.
- Eigene Sätze sind fremder Text: vor dem Einsetzen in HTML immer `esc()`. Sie werden nicht gespeichert und verlassen den Browser nicht.

## Im Browser gespeichert

Nur die Sprache (`engine-lang`).
