# Konzept: „Im Maschinenraum“ – wie ein Sprachmodell gebaut ist

**Stand 2. Januar 2027: Alle sieben Stationen sind gebaut** ([ai-engine-room.html](../ai-engine-room.html), Regeln in [maschinenraum.md](maschinenraum.md)), aber
noch nirgends verlinkt. Dieses Dokument hält die Überlegungen dahinter fest. Wo die Seite davon abweicht, gilt `maschinenraum.md`. Offen sind das
Verlinken und die Umzüge aus Abschnitt 7.

1. [Idee in Kürze](#idea)
2. [Der Turm als Mittelpunkt](#tower)
3. [Detailwissen, das mitwächst](#levels)
4. [Die Stationen](#stations)
5. [Erklärketten](#chains)
6. [Aufbau der neuen Seite](#page)
7. [Was aus „KI unter der Haube“ umziehen könnte](#move)
8. [Reihenfolge der Umsetzung](#steps)
9. [Entscheidungen](#decisions)
10. [Quellen](#sources)

<a id="idea"></a>
## 1. Idee in Kürze

Eine eigene, kurze Lernseite zeigt, was in einem Sprachmodell vorgeht, während es eine Antwort erzeugt. Im Mittelpunkt steht ein
räumlich gezeichnetes Modell, durch das ein Satz wandert. Wer mehr wissen will, öffnet einen Block und rechnet auf Wunsch nach.

| Seite | Für wen | Frage |
|---|---|---|
| Turi erklärt KI | Kinder ab etwa 9 Jahren | Was macht eine KI? |
| KI unter der Haube | Jugendliche und Erwachsene | Wie nutze ich KI klug, und warum irrt sie sich? |
| **Im Maschinenraum** (neu) | alle, die es genau wissen wollen | Was passiert im Modell, bis die Antwort dasteht? |

- **Lernziel:** „Ich kann an einem Bild erklären, wie aus meinem Satz das nächste Wort wird und wie daraus eine Antwort entsteht.“
- **Ohne Vorwissen in Mathematik:** Malnehmen und Zusammenzählen genügen, und auch das nur in der tiefsten Stufe.
- **Kurz:** sieben Stationen, im Überblick zusammen etwa 30 Minuten (geschätzt).

<a id="tower"></a>
## 2. Der Turm als Mittelpunkt

![Station 1: Der Satz „Die Hauptstadt von Frankreich heißt“ steht im Block „Umhören“, Bögen führen von „heißt“ zu „Hauptstadt“ und „Frankreich“](konzept-llm-aufbau.png)

Anklickbar in [ai-engine-room.html](../ai-engine-room.html) (herunterladen und im Browser öffnen).

### Überblick zuerst: Was passiert, bis die Antwort dasteht?

Der Einstieg erklärt nicht die Bauteile, sondern was jeder Block **zur Antwort beiträgt**. Unter jedem Schritt steht, was das Modell jetzt hat.

| Block | Frage | Danach hat das Modell |
|---|---|---|
| Übersetzen | Was bedeuten die Wörter? | jedes Wort als Zahlenliste, aber jedes nur für sich |
| Umhören | Worum geht es? | bei „heißt“ die Notizen „Hauptstadt“ und „Frankreich“ |
| Verarbeiten | Was folgt daraus? | eine Richtung: „Paris“ |
| Auswählen | Was kommt hin? | „Paris“ mit 97 % |
| Anhängen | Und dann? | ein Wort der Antwort; der längere Satz läuft wieder durch alle Blöcke, bis ein Ende-Zeichen gewinnt |

Umhören und Verarbeiten bilden zusammen **eine Schicht**. Station 1 zeigt genau eine; die Station `schicht` stapelt mehrere.

### Vorbild und Detailgrad

Vorbild für die Form ist „LLM Visualization“ von Brendan Bycroft, ein 3D-Rundgang durch ein kleines Modell. **Rückmeldung von Karsten (2. Januar
2027):** Die Darstellung ist sehr ansprechend, für Einsteiger aber noch sehr schwer zu verstehen. Besonders interessiert, was im Modell auf einer höheren
Ebene vorgeht, um eine Antwort zu erzeugen. Daraus folgt: räumliche Form ja, Detailgrad nein.

| | Vorbild | Hier |
|---|---|---|
| Erster Blick | das ganze Modell mit allen Rechenfeldern | vier große Blöcke, durch die der Satz wandert |
| Beispiel | drei Buchstaben sortieren | ein Satz, dessen nächstes Wort man selbst errät |
| Ein Schritt | eine Rechenoperation | ein Gedanke in Alltagssprache |
| Zahlen | an jeder Stelle | nur auf Wunsch, an einem kleinen Beispiel |
| Ansicht | frei beweglich | fester Blickwinkel, die Seite führt zur richtigen Stelle |

Übernommen wird nur die Idee, kein Code und kein Bild.

### Teach-back

Zwei Runden am Mockup mit je einer neuen Testperson (eine KI in der Rolle einer erwachsenen Person ohne Vorwissen). Beide konnten aus dem Überblick allein richtig erklären,
wie „Paris“ entsteht und wie es weitergeht. „Hineinschauen“ war verstanden, „Nachrechnen“ bei drei Blöcken nur teilweise: Es fehlte, woher Suchzettel, 2,72 und
die Werte 10 und 5 kommen. Das steht jetzt dabei.

Dritte Runde an der fertigen Station: Ablauf, Schicht und Notiz richtig erklärt, 49 %, 4,8 und 97 % richtig hergeleitet. Danach ergänzt und nicht erneut
geprüft: dass jedes Wort auch auf sich selbst schaut, warum „heißt“ nach Land und Stadt sucht und was beim Wegnehmen eines Hinweises vereinfacht ist.

### Was sich bewegt, bedeutet etwas

- Dicke eines Bogens: wie viel ein Wort vom anderen mitnimmt.
- Klötzchen auf einem Wort: gelb die Zahlenliste, grün die Notiz vom Umhören, blau das Ergebnis vom Verarbeiten. Nichts wird gelöscht.
- Säulen ganz oben: Wahrscheinlichkeit der Wörter.

### Technik

SVG ohne Bibliothek, schräg gezeichnete Körper, Bewegung per `requestAnimationFrame`. Bei „Bewegung reduzieren“ springt das Bild direkt zum Ergebnis. Alle
Schritte sind über Tasten erreichbar, das Antippen der Blöcke ist nur ein Zusatz. Auf dem Handy folgt die Ansicht dem Satz, statt den ganzen
Turm winzig zu zeigen.

<a id="levels"></a>
## 3. Detailwissen, das mitwächst

Ein Umschalter mit drei Stufen gilt auf der ganzen Seite und bleibt beim Weitergehen eingestellt:

| Stufe | Inhalt | Beispiel Umhören |
|---|---|---|
| **Überblick** | ein Gedanke, kein Fachwort | „heißt“ findet „Hauptstadt“ und „Frankreich“ |
| **Hineinschauen** | Fachbegriff und eine kleine Übung | Aufmerksamkeit: je knapp 49 % |
| **Nachrechnen** | Zahlen, die man im Kopf prüfen kann | 2 · 2 + 2 · 0 = 4 Punkte |

- Der Überblick allein ergibt eine vollständige Geschichte.
- Eine Stufe **ersetzt** den Text der vorigen, statt ihn zu verlängern. So bleibt die Seite in jeder Stufe kurz.
- Nichts ist gesperrt. Formeln und Größen echter Modelle stehen in „Nachrechnen“.

### Zum Nachlesen: Bekanntes wieder aufgreifen

Idee von Karsten (2. Januar 2027): Auf Themen, die es schon als Station gibt, wird hingewiesen, damit man sie wieder nachlesen kann. In Station 1 steht dafür unter dem
Text ein Kasten „Zum Nachlesen“ mit zwei Teilen:

1. **Eine kurze Erinnerung**, die für sich allein verständlich ist. Wer die Station nicht kennt oder nicht wechseln möchte, kann ohne sie weitermachen.
2. **Ein Link zur Station** in „KI unter der Haube“. Er öffnet einen neuen Tab, damit der Platz im Maschinenraum erhalten bleibt.

| Schritt | Station | Zusammenhang |
|---|---|---|
| Übersetzen | `wortkarte` | Die Zahlenliste ist die Adresse auf der Karte |
| Umhören | `aufmerksamkeit` | Wörter selbst antippen und sehen, wohin sie schauen |
| Verarbeiten | `training` | Woher das Modell weiß, dass „Paris“ passt |
| Auswählen | `zufall` | Wie mutig gelost wird |
| Anhängen | `kontext` | Warum der ganze bisherige Text wieder gebraucht wird |

- Höchstens ein Verweis je Schritt und immer am Ende, damit er nicht vom Gedanken ablenkt.
- Der Link übernimmt die Sprache (`?lang=`). `pruefen.js` prüft, dass es die Station gibt.
- **Auch innerhalb von „KI unter der Haube“ sinnvoll:** Dort greifen viele Stationen auf frühere zurück. Derselbe Kasten würde helfen, und aus den Stationen führt ein Link zurück in den Maschinenraum.

<a id="stations"></a>
## 4. Die Stationen

Die ids sind nach der Veröffentlichung fest.

| Nr. | id | Titel | Kernfrage |
|---|---|---|---|
| 1 | `antwort` | Wie eine Antwort entsteht | Was passiert zwischen Satz und nächstem Wort? |
| 2 | `neuron` | Ein Neuron lernt | Was rechnet der kleinste Baustein, und wie wird er besser? |
| 3 | `suchen` | Suchen und gefunden werden | Woher weiß ein Wort, welche anderen wichtig sind? |
| 4 | `schicht` | Viele Schichten | Warum reicht eine Schicht nicht? |
| 5 | `assistent` | Vom Weiterschreiber zum Assistenten | Warum antwortet das Modell, statt nur weiterzuschreiben? |
| 6 | `besser` | Wie werden Modelle besser? | Was bringen neue Modelle mit, und woran merkt man das? |
| 7 | `minimodell` | Dein eigenes Mini-Modell | Abschlussprojekt |

**Regeln gegen die Länge**

- Je Station höchstens eine Übung im Überblick und eine in „Hineinschauen“.
- Überblick je Schritt höchstens rund 80 Wörter (ohne „Achte auf“ und den Kasten „Das hat das Modell jetzt“).
- Was „KI unter der Haube“ schon erklärt (Tokens, Wortkarte, Temperatur, Kontext), wird verlinkt und nicht wiederholt.
- Neue Themen ersetzen etwas oder kommen in eine tiefere Stufe. Eine achte Station gibt es nicht.

**Kurz heißt: weniger Inhalt auf einmal, nicht dichtere Sätze**

Karsten hat dazu angemerkt, dass knappe Sätze oft Wissen voraussetzen, das nicht alle haben. Deshalb gilt für alle Texte:

- Ganze, ausformulierte Sätze. Wiederholungen sind erwünscht, wenn sie den Zusammenhang herstellen.
- Greift ein Satz auf etwas Früheres zurück, sagt er kurz, **was das war**, **wo es vorkam** und **was es hier bedeutet**. Das ist wichtig, weil man auf der
  Seite springen kann.
- **Hilfsbegriffe** wie Regler, Notiz oder Suchzettel bleiben, weil Vergleiche helfen. Menschen verbinden damit aber stark den Gegenstand aus dem Alltag. Beim ersten
  Auftreten steht deshalb dabei, was der Begriff im Modell bedeutet und wo der Vergleich hinkt. Später wird er ab und zu mit einem halben Satz aufgefrischt.
- Jede Zahl ist hergeleitet, oder es steht dabei, dass sie für das Beispiel festgelegt wurde.

| Zu knapp | Besser |
|---|---|
| „Jeder Hinweis bringt 4,9.“ | „Beim Umhören hat ‚heißt‘ eine Notiz bekommen. Sie besteht zu knapp 49 % aus ‚Hauptstadt‘. Zum Rechnen nehmen wir an, dass die ganze Notiz 10 wert ist. Dann ist dieser Hinweis gerundet 4,9 wert.“ |

Die Erklärketten unten sind Notizen für die Umsetzung und noch keine fertigen Texte für die Seite.

<a id="chains"></a>
## 5. Erklärketten

Je Schritt höchstens ein neuer Gedanke.

### 5.1 `antwort`

**Danach:** Ich kann den Weg vom Satz zum nächsten Wort am Bild erzählen.

Die Kette steht in [Abschnitt 2](#tower). Die Zahlen dazu:

- Jedes Wort hat zwei Zahlen (Land | Stadt): „Hauptstadt“ (0 | 2), „Frankreich“ (2 | 0), die übrigen (0 | 0). „heißt“ sucht (2 | 2).
- Punkte: 4 und 4, sonst 0. Daraus werden zweimal knapp 49 % und dreimal knapp 1 %.
- Jede der beiden Notizen zählt 4,9 (gerundet, 49 % von 10). Das Neuron rechnet 4,9 + 4,9 − 5 = 4,8. Mit nur einer Notiz wären es −0,1, also 0.
- Paris 4,8 Punkte, Lyon 0,8, Berlin 0,3. Das ergibt 97 %, 2 % und 1 %, passend zum Ablauf „Der Weg deiner Frage“ in „KI unter der Haube“.

Vereinfacht: „Hauptstadt“ gilt als ein Stück, obwohl der Tokenizer der Haube „Haupt · stadt“ schneidet. Bei sechs Sprachen müssen die
Anteile berechnet werden und dürfen nicht im Text stehen, weil die Zahl der Wörter abweicht.

### 5.2 `neuron`

**Danach:** Ein Neuron gewichtet und zählt zusammen, und ein Fehler stellt die Gewichte nach.

1. Ohne KI: „Gehe ich spazieren?“ Sonne spricht dafür (+2), Freunde noch mehr (+3), Regen stark dagegen (−4).
2. Sonne und Freunde ergeben 5. Kommt Regen dazu, bleibt 1. Nur Sonne und Regen ergeben −2; unter null gilt 0.
3. Genau das ist ein Neuron. Im Modell sind die Eingaben Zahlen aus dem Satz.
4. Niemand stellt die Gewichte ein. Das Modell rät, vergleicht und rückt sie ein Stück (bekannt aus `training`).
5. Bei mehreren Gewichten hintereinander rückt das weiter, das mehr bewirkt.

- **Hineinschauen:** Der Fehler läuft sichtbar rückwärts durch zwei Gewichte (Backpropagation).
- **Nachrechnen:** 1 · 2 · 3 = 6, richtig wäre 10, es fehlen 4. Mit Schrittweite 0,05 rückt das erste Gewicht um 0,05 · 4 · 3 = 0,6 auf 2,6 und das
  zweite um 0,05 · 4 · 2 = 0,4 auf 3,4. Neues Ergebnis: 8,84. Es fehlen nur noch 1,16.

### 5.3 `suchen`

**Danach:** Ich weiß, woher die Dicke der Bögen kommt.

1. Ohne KI: ein Flohmarkt. Du hast einen Suchzettel, jeder Stand ein Schild und dahinter seine Ware.
2. Je besser Zettel und Schild zusammenpassen, desto mehr nimmst du mit.
3. Jedes Wort hat alle drei: Suchzettel, Schild, Ware. Wie sie aussehen, lernt das Training.
4. „heißt“ vergleicht seinen Zettel mit allen Schildern davor und mischt die Waren entsprechend.

- **Übung:** den Suchzettel von „heißt“ verändern und die Bögen beobachten.
- **Hineinschauen:** Query, Key, Value; mehrere Köpfe suchen gleichzeitig nach Verschiedenem; der Platz im Satz („Hund beißt Mann“).
- **Nachrechnen:** Punkte und Anteile wie in `antwort`. Echte Modelle teilen die Punkte vorher durch die Wurzel aus der Listenlänge.

### 5.4 `schicht`

**Danach:** Ich weiß, warum Modelle Dutzende Schichten stapeln.

1. Treppenhaus mit zwei Schaltern: Das Licht brennt, wenn genau einer oben ist.
2. Ein einzelnes Neuron schafft das nicht, egal wie man es einstellt. (Selbst ausprobieren.)
3. Zwei Neuronen davor lösen es: N1 zählt die Schalter oben (0, 1, 2), N2 meldet sich erst bei zweien (0, 0, 1). Dahinter: N1 − 2 · N2 ergibt 0, 1, 0.
4. Genauso baut im Modell jede Schicht auf den Notizen der vorigen auf.
5. Im Bild wächst der Turm von einer auf drei Schichten. Ein Satz, der mit einer misslingt, gelingt mit dreien.

- **Hineinschauen:** Nichts wird gelöscht, jede Schicht schreibt dazu (Residualverbindung). Was Forschende im Inneren schon erkennen und was nicht.
- **Nachrechnen:** GPT-2 in der kleinsten Fassung: 12 Schichten, 768 Zahlen pro Token, rund 124 Millionen Gewichte. Davon etwa 32 % in der Wortkarte, 23 % beim
  Umhören, 46 % beim Verarbeiten (eigene Rechnung, gerundet).
- **Vorsicht:** Im Verarbeiten steckt vermutlich viel Gelerntes. „Hier liegt der Fakt Paris“ wäre zu viel behauptet.

### 5.5 `assistent`

**Danach:** Ich weiß, warum ein Weiterschreiber Fragen beantwortet.

1. Nach dem Vortraining setzt ein Modell „Wie heißt die Hauptstadt von Frankreich?“ vielleicht so fort: „Wie heißt die Hauptstadt von Italien?“ So geht ein Quizbogen weiter.
2. Ein Chat ist für das Modell auch nur Text, mit Markierungen für „Mensch“ und „Assistent“. Es schreibt den Teil des Assistenten weiter.
3. Aus Musterantworten lernt es, wie dieser Teil aussieht, aus Bewertungen, welche Antwort besser ist.
4. Es bleibt derselbe Turm. Nur die Gewichte sind ein Stück gerückt.

- **Übung:** dieselbe Frage vor und nach dem Feinschliff. **Hineinschauen:** der Chat als reiner Text. Verweis auf „Bewerte selbst“ in `zustimmung`.

### 5.6 `besser`

**Danach:** Ich kann einordnen, was ein neues Modell wirklich Neues bringt.

Geordnet nach dauerhaften Stellschrauben, nicht nach Modellnamen. So veraltet die Station langsam.

1. Ein neues Modell ist selten ein neuer Bauplan. Meist wird an bekannten Stellen gedreht.
2. Jede Stellschraube hat ihren Platz im Turm oder im Training und ihren Preis:

| Stellschraube | Was sie bringt | Preis oder Grenze |
|---|---|---|
| Mehr und besser ausgewählte Texte | mehr Wissen, weniger Unsinn | gute Texte sind knapp, Auswahl prägt das Modell |
| Mehr Gewichte | feinere Muster | teurer und langsamer |
| Feinschliff mit Bewertungen | hilfreichere, vorsichtigere Antworten | kann zum Schmeicheln verleiten |
| Üben an Aufgaben mit prüfbarer Lösung | besser in Mathe und beim Programmieren | hilft vor allem dort, wo sich „richtig“ prüfen lässt |
| Länger nachdenken vor der Antwort | weniger Denkfehler bei schweren Fragen | mehr Zeit und Kosten |
| Werkzeuge | aktuelle Fakten, exaktes Rechnen | nur so gut wie die Quelle |
| Kleiner und sparsamer machen | günstig, läuft teils auf dem eigenen Gerät | etwas Genauigkeit geht verloren |

3. Gemessen wird Fortschritt mit Vergleichstests. Sie täuschen, wenn Aufgaben schon in den Trainingstexten standen oder gezielt auf den Test geübt wurde.
4. Für dich zählt deshalb: eigene Aufgaben nehmen und vergleichen.

- **Übung:** vier Ankündigungen („schreibt jetzt fehlerfreieren Programmcode“, „kostet nur noch die Hälfte“ …) der passenden Stellschraube zuordnen.
- **Hineinschauen:** Ein Modell hat die Testaufgaben vorher gesehen. Wie ändert sich sein Ergebnis bei neuen Aufgaben?
- **Nachrechnen:** Runden der Gewichte: Wie viel Speicher spart man mit 4 statt 16 Bit? (Ein Viertel bleibt.)
- **Aktualität:** keine Modellnamen und Ranglisten im Text. Stand an der Station nennen und jährlich prüfen.

### 5.7 `minimodell`

1. Zehn bis zwanzig kurze Sätze wählen oder schreiben.
2. Zusehen, wie der Fehler sinkt.
3. Weiterschreiben lassen und vergleichen: vor, nach kurzem und nach langem Training.
4. Forschen: Was passiert bei einem Satzanfang, den es nie gelesen hat?

Die Sätze bleiben im Browser. **Vorher ist ein technischer Versuch nötig:** Lernt das Modell auch auf einem älteren Handy in wenigen Sekunden? Ist es ein
einfacheres Netz als im Turm, sagt die Seite das.

**Test statt Quizseite:** Nach Station 4 und 6 je drei kurze Fragen mit Erklärung. Die wichtigste: den Weg vom Satz zum nächsten Wort in die richtige Reihenfolge bringen.

<a id="page"></a>
## 6. Aufbau der neuen Seite

- **Datei:** `ai-engine-room.html`, wie die anderen eigenständig und ohne Nachladen.
- **Kein Inhaltsverzeichnis mit Karten:** Der Turm ist die Startansicht. Darunter eine schmale Leiste mit sieben Stationen.
- **Eine Station füllt ungefähr einen Bildschirm:** Bild, Knöpfe, kurzer Text. Man klickt weiter, statt zu scrollen.
- **Aussehen und Bausteine** aus „KI unter der Haube“: Farben, Schriften, Tasten, Sprachwahl. Regeln aus [gestaltung.md](gestaltung.md) gelten.
- **Verweise:** vom Ablauf „Der Weg deiner Frage“ und den Stationen `training`, `aufmerksamkeit`, `zufall` in den Maschinenraum und zurück.
- **Mit anpassen** (siehe [startseite.md](startseite.md)): Startseite mit Empfehlung, `sitemap.xml`, Vorschaubild, `README.md`, `CLAUDE.md`, Lizenzdateien, `release.yml`,
  `pruefen.js`, `teachers.html`.
- **Preis der eigenen Seite:** Sprachen, Navigation und Prüfung gibt es ein drittes Mal. Deshalb bleibt der Umfang klein.

<a id="move"></a>
## 7. Was aus „KI unter der Haube“ umziehen könnte

Karsten findet die Seite teilweise schon zu groß und lang. Diese Inhalte passen besser in den Maschinenraum. **Erst entscheiden, wenn die neue Seite steht; hier ist nichts geändert.**

| Heute in „KI unter der Haube“ | Künftig |
|---|---|
| `training`: Vertiefung „Fehler-Landschaft“; Klappen Backpropagation, Mini-Batches/Momentum/Adam, lokales und globales Minimum | `neuron` |
| `aufmerksamkeit`: Übung „Schicht für Schicht“; Klappen Köpfe, Rechenaufwand | `schicht`, `suchen` |
| `zufall`: Klappen Logits und Softmax | `antwort`, Stufe „Nachrechnen“ |
| `ki`: Klappe Feed-Forward-Netz (steht dort ohne Zusammenhang) | `antwort` oder `schicht` |

Die Klappe „Bild-Tokens“ steht ebenfalls in `ki` und gehört eher zu `tokens`.

**Für „Turi erklärt KI“:** kein neuer Teil. Der Turm könnte in Station 8 kurz zeigen, dass der Satz für jedes neue Wort wieder von vorn durchläuft.

<a id="steps"></a>
## 8. Reihenfolge der Umsetzung

Jeder Schritt ist ein eigener Pull Request in allen sechs Sprachen, mit Teach-back.

1. **Mockup** der ersten Station (erledigt, durch die Station ersetzt).
2. **Seite mit Station `antwort`:** Gerüst, Sprachen, Prüfung (gebaut). Von der Startseite aus noch nicht verlinkt.
3. **Stationen `neuron` bis `minimodell`** mit zwei Kurztests (gebaut, auf Karstens Wunsch in einem Schritt).
4. **Verlinken** auf der Startseite, siehe [maschinenraum.md](maschinenraum.md).
5. **Umzug** aus Abschnitt 7, damit „KI unter der Haube“ kürzer wird.

<a id="decisions"></a>
## 9. Entscheidungen

| Frage | Stand |
|---|---|
| Neuer Teil oder eigene Seite? | **Eigene Seite** (2. Januar 2027; Karsten hat die Wahl der besseren Lösung überlassen) |
| Detailgrad | wie in Station 1, Rückmeldung offen |
| Name und Dateiname | „Im Maschinenraum“, `ai-engine-room.html` |
| Mini-Modell in der ersten Fassung? | Ja, der technische Versuch ist gelungen: 300 Runden dauern weit unter einer Sekunde |

<a id="sources"></a>
## 10. Quellen

- Aufbau des Transformers: Vaswani u. a. 2017, [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- Verarbeiten als Speicher für Muster: Geva u. a. 2021, [Transformer Feed-Forward Layers Are Key-Value Memories](https://arxiv.org/abs/2012.14913)
- Feinschliff mit Bewertungen: Ouyang u. a. 2022, [Training language models to follow instructions](https://arxiv.org/abs/2203.02155)
- Üben an prüfbaren Aufgaben: DeepSeek-AI 2025, [DeepSeek-R1](https://arxiv.org/abs/2501.12948)
- Größe und Datenmenge: Hoffmann u. a. 2022, [Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556)
- Wo Vergleichstests täuschen: [BenchChecker](https://arxiv.org/pdf/2610.19447) (2026)
- Größen von GPT-2: [Counting Number of Parameters in GPT2](https://haadkhan.github.io/posts/transformer-params/index.html); die Anteile sind daraus selbst berechnet
- Darstellungen: [LLM Visualization](https://bbycroft.net/llm), [Transformer Explainer](https://github.com/poloclub/transformer-explainer)

Die Quellen wurden für diesen Entwurf höchstens über Suchergebnisse geprüft, nicht vollständig gelesen. Vor dem Bau der jeweiligen Station nachlesen.
