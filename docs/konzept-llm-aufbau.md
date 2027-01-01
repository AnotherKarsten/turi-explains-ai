# Konzept: „Wie ein Sprachmodell gebaut ist“

Erweiterung für „KI unter der Haube“. **Stand 2. Januar 2027: Entwurf, noch nichts davon ist gebaut.** Er liegt nur in diesem Branch und
ist zum Weiterbearbeiten gedacht. Alle Texte und Zahlen sind Vorschläge; die Beispielzahlen sind nachgerechnet.

1. [Idee in Kürze](#1-idea)
2. [Was heute fehlt](#2-gap)
3. [Detailwissen, das mitwächst](#3-levels)
4. [Der rote Faden: ein Satz](#4-thread)
5. [Die Stationen mit Erklärketten](#5-stations)
6. [Der Durchlauf als Bild](#6-visual)
7. [Tests und Abschlussprojekt](#7-tests)
8. [Einbau in die Seite](#8-integration)
9. [Reihenfolge der Umsetzung](#9-steps)
10. [Offene Entscheidungen](#10-decisions)
11. [Quellen](#11-sources)

<a id="1-idea"></a>
## 1. Idee in Kürze

Ein freiwilliger fünfter Teil mit dem Arbeitstitel **„Im Maschinenraum“** zeigt, wie ein Sprachmodell aufgebaut ist. Ein einziger Satz läuft
durch alle Stationen. Die Lernenden bauen dabei Stück für Stück den Bauplan des Modells zusammen und lassen den Satz am Ende
durch das fertige Modell laufen.

- **Für wen:** Erwachsene und Jugendliche, die Teil 2 („So funktioniert ein Sprachmodell“) kennen und mehr wissen wollen.
- **Ohne Vorwissen in Mathematik:** Malnehmen und Zusammenzählen genügen. Formeln stehen nur in der tiefsten Stufe.
- **Der Einstieg bleibt leicht:** Die heutigen 24 Stationen ändern sich nicht, und niemand muss den neuen Teil machen.
- **Lernziel:** „Ich kann an einem Bild erklären, was zwischen meinem Satz und dem nächsten Wort passiert.“

<a id="2-gap"></a>
## 2. Was heute fehlt

| Thema | Heute in „KI unter der Haube“ | Lücke |
|---|---|---|
| Neuron, Netz | nur als Begriff in der Klappe (Station `ki`) | was ein Neuron rechnet, warum es Schichten braucht |
| Lernen | Regler, Lernrate, Fehler-Landschaft (`training`); Backpropagation nur in der Klappe | wie ein Fehler mehrere Regler hintereinander korrigiert |
| Wortreihenfolge | fehlt | woher das Modell weiß, was zuerst kam |
| Aufmerksamkeit | Wer schaut auf wen, mit fertigen Prozentwerten (`aufmerksamkeit`) | woher die Prozentwerte kommen |
| Schichten | Übung „Schicht für Schicht zur Bedeutung“ mit dem Wort „Bank“ | was in einer Schicht steckt: Aufmerksamkeit, zweites Netz, Mitschrift |
| Ausgabe | Temperatur (`zufall`); Softmax nur in der Klappe | wie aus einer Zahlenliste Wörter werden |
| Feinschliff | Antworten bewerten (`zustimmung`, Übung `rate`) | wie das Modell vorher klang und was ein Chat technisch ist |
| Das Ganze | sechs Schritte als Ablauf (`flow`) | ein Bild, in dem alle Teile an ihrem Platz sitzen |

Die neuen Stationen wiederholen das Vorhandene nicht, sondern verweisen darauf.

<a id="3-levels"></a>
## 3. Detailwissen, das mitwächst

Wer mehr weiß, soll mehr sehen können. Dafür gibt es zwei Mittel.

### Drei Stufen in jeder Station

| Stufe | Inhalt | Beispiel Aufmerksamkeit | Darstellung |
|---|---|---|---|
| 1 **Die Idee** | Alltagsbild und eine Übung, kein Fachwort nötig | „heißt“ sucht im Satz nach einem Land | offen |
| 2 **So funktioniert es** | dieselbe Übung mit sichtbaren Teilen und Fachbegriffen | Suche, Schild, Inhalt (Query, Key, Value) | zum Aufklappen |
| 3 **Nachgerechnet** | kleine Zahlen, die man im Kopf prüfen kann, dann die Formel und echte Größen | 2 · 2 + 1 · 0 = 4, daraus werden 83 % | zum Aufklappen |

- Jede Stufe ist für sich vollständig. Wer nach Stufe 1 weitergeht, versteht trotzdem die nächste Station.
- Stufe 2 und 3 zeigen **dieselbe Übung mit mehr Einzelheiten**, kein neues Beispiel.
- Nichts ist gesperrt. Am Ende von Stufe 1 steht nur ein Angebot: „Willst du sehen, wie das gerechnet wird?“
- Ein Schalter „Details: Idee · Funktion · Rechnung“ am Anfang des Teils legt fest, welche Stufen schon offen sind.

### Ein Bauplan, der sich füllt

Oben in jeder Station steht ein kleiner Bauplan des Modells. Am Anfang sind alle Teile blass. Jede besuchte Station macht ihr Teil farbig
und beschriftet es. Antippen führt zur passenden Station, auch zu den vorhandenen (`tokens`, `wortkarte`, `zufall`). So ist der
Bauplan zugleich Fortschrittsanzeige, Inhaltsverzeichnis und Nachschlagewerk.

Technisch genügt dafür die vorhandene Liste besuchter Stationen (`haube-seen`).

<a id="4-thread"></a>
## 4. Der rote Faden: ein Satz

**„Die Hauptstadt von Frankreich heißt …“ → „Paris“**

- Das Beispiel ist aus dem Ablauf „Der Weg deiner Frage“ bekannt (Paris 97 %, Lyon 2 %).
- Es braucht jedes Bauteil: die Reihenfolge, die Aufmerksamkeit (das letzte Wort muss „Frankreich“ finden) und gelerntes
  Wissen („Frankreich“ und „Hauptstadt“ führen zu „Paris“).
- Es funktioniert in allen sechs Sprachen und endet überall mit dem Verb:

| Sprache | Satz | Stücke laut heutigem Tokenizer der Seite |
|---|---|---|
| de | Die Hauptstadt von Frankreich heißt | Die · Haupt · stadt · von · Frank · reich · heißt |
| en | The capital of France is | The · capital · of · France · is |
| fr | La capitale de la France est | La · capi · tale · de · la · France · est |
| it | La capitale della Francia è | La · capi · tale · della · Francia · è |
| es | La capital de Francia es | La · capital · de · Francia · es |
| nl | De hoofdstad van Frankrijk is | De · hoofd · stad · van · Frank · rijk · is |

**Vorschlag:** „Frankreich“ und „Frankrijk“ in den Tokenizer-Regeln als ganzes Stück eintragen. Sonst müsste man zusätzlich erklären, wie zwei
Wortteile zueinanderfinden. Dann hat der deutsche Satz sechs Stücke. Die Rechnungen unten gehen davon aus. Weil die Anzahl je
Sprache abweicht, müssen Prozentwerte im Programm berechnet und dürfen nicht in die Texte geschrieben werden.

<a id="5-stations"></a>
## 5. Die Stationen mit Erklärketten

Neun Stationen. Die ids sind Vorschläge und nach der Veröffentlichung fest. Jede Kette nennt pro Schritt höchstens einen neuen Gedanken.

| Nr. | id | Titel | Bauteil |
|---|---|---|---|
| 1 | `bauplan` | Der Bauplan | Überblick |
| 2 | `neuron` | Ein Neuron rechnet | kleinster Baustein |
| 3 | `netz` | Viele Neuronen lernen gemeinsam | Netz und Korrektur |
| 4 | `reihenfolge` | Wer steht wo? | Platz im Satz |
| 5 | `suchen` | Suchen und gefunden werden | Aufmerksamkeit von innen |
| 6 | `schicht` | Eine Schicht von innen | Aufmerksamkeit, zweites Netz, Mitschrift |
| 7 | `durchlauf` | Ein Satz läuft durch | das ganze Modell |
| 8 | `assistent` | Vom Weiterschreiber zum Assistenten | Feinschliff |
| 9 | `minimodell` | Dein eigenes Mini-Modell | Abschlussprojekt |

### 5.1 `bauplan`: Der Bauplan

**Vorher:** Ich kenne die Schritte Zerlegen, Zahlen, Aufmerksamkeit, Würfeln. **Danach:** Ich weiß, wo sie im Modell sitzen und dass die Mitte sich wiederholt.

1. Ein Haus mit Stockwerken: Unten kommt etwas herein, jedes Stockwerk arbeitet daran, oben kommt das Ergebnis heraus.
2. Unten kommen die Stücke deines Satzes herein, nebeneinander, jedes als Zahlenliste.
3. Jedes Stockwerk heißt Schicht. Alle sind gleich gebaut, haben aber eigene Gewichte.
4. Oben wird nur die Liste des letzten Stücks abgelesen. Daraus entsteht das nächste Wort.
5. Das neue Wort wird angehängt, und alles beginnt von vorn.

- **Übung:** Den Satz Stockwerk für Stockwerk nach oben schicken. Danach die Zahl der Schichten ansehen: 3 im Bild, 12 in einem kleinen echten Modell.
- **Achte auf:** die Spalte ganz rechts. Nur sie führt am Ende zum nächsten Wort.
- **Stufe 2:** Begriffe Embedding, Schicht, Ausgabe; Verweise auf die vorhandenen Stationen.
- **Stufe 3:** GPT-2 in der kleinsten Fassung: 50.257 Tokens im Vorrat, 768 Zahlen pro Token, 12 Schichten, rund 124 Millionen Gewichte. Davon
  stecken etwa 32 % in der Wortkarte, 23 % in der Aufmerksamkeit und 46 % in den zweiten Netzen (eigene Rechnung, gerundet).

### 5.2 `neuron`: Ein Neuron rechnet

**Vorher:** Ein Gewicht ist ein Regler. **Danach:** Ein Neuron gewichtet, zählt zusammen und gibt nur etwas weiter, wenn genug zusammenkommt.

1. Ohne KI: „Gehe ich spazieren?“ Sonne spricht dafür (+2), Freunde kommen mit noch mehr (+3), Regen stark dagegen (−4).
2. Was zutrifft, zusammenzählen: Sonne und Freunde ergeben 5.
3. Kommt Regen dazu, bleibt 1. Die Lust ist klein, aber noch da.
4. Nur Sonne und Regen ergeben −2. Unter null heißt: bleib zu Hause. Wie weit unter null, ist egal, also gilt 0.
5. Genau das ist ein Neuron: Eingaben mal Gewichte, zusammenzählen, unter null wird 0.
6. Im Sprachmodell sind die Eingaben keine Wetterfragen, sondern die Zahlen eines Wortes, und die Gewichte hat das Training eingestellt.

- **Übung:** Drei Schalter für das, was zutrifft, und drei Regler für die Gewichte. Ein Balken zeigt das Ergebnis.
- **Achte auf:** den Balken, wenn du den Regen einschaltest. Wann fällt er auf 0?
- **Stufe 2:** Startwert (Bias) und Aktivierungsfunktion.
- **Stufe 3:** Formel `max(0, 2·Sonne + 3·Freunde − 4·Regen)`. Echte Modelle nutzen meist weichere Kurven als diese.

### 5.3 `netz`: Viele Neuronen lernen gemeinsam

**Vorher:** Ich weiß, was ein Neuron rechnet. **Danach:** Ich weiß, warum man sie hintereinanderschaltet und wie ein Fehler alle Gewichte korrigiert.

**Teil A, warum mehrere Schichten**

1. Treppenhaus mit zwei Schaltern: Das Licht brennt, wenn genau einer oben ist.
2. Ein einzelnes Neuron schafft das nicht, egal wie man die Regler stellt. (Selbst ausprobieren.)
3. Zwei Neuronen davor lösen es: Eines zählt, wie viele Schalter oben sind, das andere meldet sich erst bei zweien.
4. Das Neuron dahinter rechnet: erstes minus zweimal das zweite.

| Schalter | Neuron 1: a + b | Neuron 2: a + b − 1, mindestens 0 | Ergebnis: N1 − 2 · N2 |
|---|---|---|---|
| beide unten | 0 | 0 | 0 (aus) |
| einer oben | 1 | 0 | 1 (an) |
| beide oben | 2 | 1 | 0 (aus) |

**Teil B, wie ein Fehler rückwärts läuft**

1. Zwei Regler hintereinander: Eingabe 1, mal 2, mal 3 ergibt 6. Richtig wäre 10, es fehlen 4.
2. Welcher Regler ist schuld? Beide. Wer mehr bewirkt, rückt weiter.
3. Den Einfluss findet man durch Ausprobieren: Den ersten Regler um 0,1 höher, und das Ergebnis steigt um 0,3. Beim zweiten steigt es um 0,2.
4. Mit Schrittweite 0,05 rückt der erste um 0,05 · 4 · 3 = 0,6 auf 2,6 und der zweite um 0,05 · 4 · 2 = 0,4 auf 3,4.
5. Neues Ergebnis: 2,6 · 3,4 = 8,84. Es fehlen nur noch 1,16.
6. In echten Netzen rechnet man vom Ergebnis aus Schicht für Schicht zurück, damit man nicht jeden Regler einzeln ausprobieren muss.

- **Übung:** Schritt für Schritt; zuerst läuft die Rechnung nach vorn, dann der Fehler sichtbar zurück.
- **Achte auf:** beide Regler. Welcher rückt weiter, und warum?
- **Stufe 2:** Backpropagation und Gradient. **Stufe 3:** Ableitung als „Wirkung pro kleinem Schubs“, Verkettung als Malnehmen.
- **Anschluss:** Schrittweite und Fehler-Landschaft aus `training`.

### 5.4 `reihenfolge`: Wer steht wo?

**Vorher:** Jedes Wort ist eine Zahlenliste. **Danach:** Auch der Platz im Satz steckt in den Zahlen.

1. „Hund beißt Mann.“ und „Mann beißt Hund.“ bestehen aus denselben Stücken.
2. Die Aufmerksamkeit mischt, was sie findet. Wie in einer Schüssel sieht man danach nicht, was zuerst hineinkam.
3. Abhilfe im Alltag: Seitenzahlen auf losen Blättern.
4. Das Modell macht es ähnlich: Es rechnet den Platz in die Zahlen hinein.
5. Danach sind „Hund“ an Platz 1 und „Hund“ an Platz 3 leicht verschieden, und die beiden Sätze lassen sich unterscheiden.

- **Übung:** Schalter „Platz mitrechnen“. Zwei Sätze nebeneinander, darunter die Mischung am Satzpunkt als Zahlenliste.
- **Achte auf:** die beiden Zahlenlisten. Sind sie ohne Platz gleich?
- **Stufe 2:** Positions-Embedding. **Stufe 3:** Viele neuere Modelle drehen die Listen je nach Platz (RoPE), statt etwas zu addieren.
- **Vereinfachung, die im Text stehen muss:** Das gilt so für eine einzelne Schicht. Weil jedes Wort nur nach links schaut, steckt in
  mehreren Schichten schon etwas Reihenfolge.

### 5.5 `suchen`: Suchen und gefunden werden

**Vorher:** Wörter schauen verschieden stark aufeinander. **Danach:** Ich weiß, woher diese Prozentwerte kommen.

1. Ohne KI: ein Flohmarkt. Du hast einen Suchzettel, jeder Stand ein Schild und dahinter seine Ware.
2. Du vergleichst deinen Zettel mit jedem Schild. Je besser es passt, desto mehr nimmst du von dort mit.
3. Jedes Stück im Satz hat alle drei: Suchzettel, Schild, Ware. Alle drei sind Zahlenlisten, und wie sie entstehen, lernt das Training.
4. „heißt“ sucht vor allem ein Land und ein wenig das Thema: Suchzettel (2 | 1).
5. Schild von „Frankreich“: (2 | 0). Vergleich: 2 · 2 + 1 · 0 = **4**. Schild von „stadt“: (0 | 2), also 2 · 0 + 1 · 2 = **2**. Alle anderen: 0.
6. Aus den Punkten werden Anteile, die zusammen 100 % ergeben: „Frankreich“ rund 83 %, „stadt“ rund 11 %, die übrigen vier je rund 1,5 %.
7. Zu diesen Anteilen mischt „heißt“ die Waren in seine eigene Liste. Jetzt „weiß“ es, um welches Land es geht.

- **Übung:** Den Suchzettel mit zwei Reglern verändern; Punkte und Anteile laufen mit.
- **Achte auf:** die Anteile. Was ändert sich, wenn „heißt“ kein Land mehr sucht?
- **Stufe 2:** Query, Key, Value; warum nur nach links geschaut wird.
- **Stufe 3:** Skalarprodukt und Softmax. Echte Modelle teilen die Punkte vorher durch die Wurzel aus der Listenlänge. Hier wären es
  dann rund 68, 16 und viermal 4 %.
- **Vereinfachung, die im Text stehen muss:** Dass eine Zahl für „Land“ steht, haben wir festgelegt. Gelernte Listen tragen keine Namen.

### 5.6 `schicht`: Eine Schicht von innen

**Vorher:** Ich kenne Neuron und Aufmerksamkeit. **Danach:** Ich weiß, was in einer Schicht passiert und warum man viele davon stapelt.

1. Eine Schicht hat zwei Arbeitsschritte. Erst **umhören** (Aufmerksamkeit): Die Wörter tauschen sich aus.
2. Dann **verarbeiten** (zweites Netz): Jedes Wort rechnet für sich weiter, mit Neuronen wie in `neuron`.
3. Beide Schritte ersetzen die Liste nicht, sie schreiben etwas dazu, wie Randnotizen: (2 | 1) plus (1 | 3) ergibt (3 | 4).
4. Mehrere Köpfe hören sich gleichzeitig um, jeder nach etwas anderem.
5. Die nächste Schicht bekommt die Liste mit allen Notizen und kann darauf aufbauen.

- **Übung:** Je einen Arbeitsschritt ausschalten und sehen, welche Notiz dann fehlt.
- **Achte auf:** die Liste rechts. Was kommt beim Umhören dazu, was beim Verarbeiten?
- **Stufe 2:** Köpfe, Feed-Forward-Netz, Residualverbindung. **Stufe 3:** Normalisierung; das zweite Netz ist innen meist breiter (bei GPT-2 viermal).
- **Vorsicht bei der Aussage zum Wissen:** Forschung deutet darauf hin, dass im zweiten Netz viel Gelerntes steckt. „Hier liegt der Fakt Paris“ wäre zu viel behauptet.

### 5.7 `durchlauf`: Ein Satz läuft durch

**Vorher:** Ich kenne alle Teile einzeln. **Danach:** Ich kann den Weg vom Satz zum nächsten Wort am Bild erzählen.

1. Der Satz kommt unten an: Stücke, Zahlenlisten, Platz.
2. Schicht 1 bis 3: umhören, verarbeiten, dazuschreiben.
3. Oben bekommt jedes Wort im Vorrat Punkte dafür, wie gut es zur letzten Liste passt: Paris 5, Lyon 1, Marseille 0,5.
4. Daraus werden Wahrscheinlichkeiten: unter diesen drei Wörtern 97 %, 2 % und 1 %.
5. „Paris“ wird gewählt und angehängt. Der nächste Durchlauf beginnt.

- **Übung:** das große Bild aus [Abschnitt 6](#6-visual), zum Weiterklicken oder Ablaufenlassen.
- **Achte auf:** die Spalte „heißt“. In welcher Schicht führt zum ersten Mal „Paris“?
- **Stufe 2:** In jede Schicht hineinschauen. **Stufe 3:** Zahlen an jeder Stelle, dazu der Zwischenspeicher (KV-Cache), der wiederholte Arbeit spart.
- **Ehrlichkeit:** Das Modell im Bild ist von Hand gebaut, und die Seite sagt das.

### 5.8 `assistent`: Vom Weiterschreiber zum Assistenten

**Vorher:** Das Modell schreibt Text weiter. **Danach:** Ich weiß, warum es trotzdem antwortet.

1. Frage an ein Modell direkt nach dem Vortraining: „Wie heißt die Hauptstadt von Frankreich?“
2. Mögliche Fortsetzung: „Wie heißt die Hauptstadt von Italien? Wie heißt …“ Das ist kein Fehler: So geht ein Quizbogen weiter.
3. Ein Chat ist für das Modell ebenfalls nur Text, mit Markierungen für „Mensch“ und „Assistent“. Es schreibt den Teil des Assistenten weiter.
4. Zuerst lernt es aus vielen Musterantworten, wie dieser Teil aussieht.
5. Dann aus Bewertungen, welche von zwei Antworten besser ist (Verweis auf die Übung in `zustimmung`).
6. Es ist dasselbe Modell mit denselben Bauteilen. Nur die Gewichte sind ein Stück gerückt.

- **Übung:** dieselbe Frage in drei Fassungen: nach dem Vortraining, nach Musterantworten, nach Bewertungen. Dazu ein Schalter „Chat als reinen Text zeigen“.
- **Achte auf:** die erste Fassung. Warum kommt keine Antwort?
- **Stufe 2:** Basismodell, Instruction Tuning, RLHF. **Stufe 3:** Belohnung für prüfbar richtige Lösungen.

### 5.9 `minimodell`: Dein eigenes Mini-Modell

Siehe [Abschnitt 7](#7-tests).

### Spätere Ausbaustufe

Diese Themen bauen auf dem Bauplan auf und kommen erst, wenn die neun Stationen stehen.

| id | Thema | Kernfrage |
|---|---|---|
| `denkzeit` | Modelle, die erst nachdenken | Warum helfen Zwischenschritte, und was kosten sie? Führt „Nachdenken“ aus `nachschlagen` weiter |
| `groesse` | Groß, klein, gerundet | Was bringen mehr Daten und Gewichte, und wie passt ein Modell durch Runden der Gewichte auf den eigenen Rechner? |
| `messen` | Wie gut ist ein Modell? | Was messen Vergleichstests, und was verschweigen sie? |
| `innenleben` | Blick ins Innere | Was erkennt die Forschung schon, und was nicht? Rasch veraltend, daher mit Stand versehen |

<a id="6-visual"></a>
## 6. Der Durchlauf als Bild

![Skizze: Links ein Turm aus drei Schichten, durch den ein Satz von unten nach oben läuft, rechts eine Schicht vergrößert, darunter die Rechnung](konzept-llm-aufbau.svg)

*Ideenskizze, kein fertiger Entwurf. Vor dem Bau kommt ein Mockup zur Freigabe.*

**Grundidee:** Das Modell ist ein Turm. Jedes Stück des Satzes ist eine Spalte, jede Schicht ein Stockwerk. Die Anfrage steigt von unten nach oben.

**Hineinzoomen statt umblättern.** Die drei Stufen aus Abschnitt 3 sind hier drei Entfernungen:

1. **Turm:** Der Satz steigt auf, das aktive Stockwerk leuchtet.
2. **Schicht:** Ein Stockwerk antippen öffnet es. Bögen zeigen, wer auf wen schaut, danach arbeitet das zweite Netz an jeder Spalte.
3. **Rechnung:** Einen Bogen antippen zeigt die Punkte und Anteile aus `suchen`.

**Was sich bewegt, bedeutet etwas:**

| Bewegung | Bedeutung |
|---|---|
| Stärke eines Bogens | Anteil der Aufmerksamkeit |
| neue farbige Felder in einer Spalte | dazugeschriebene Notizen |
| Spalte rechts mit Zwischenstand | welches Wort nach dieser Schicht vorn läge |
| neues Stück unten rechts | das gewählte Wort wird angehängt |

**Bedienung:** „Weiter“, „Ablaufen lassen“ und „Von vorn“ wie in der vorhandenen Übung „Schicht für Schicht“. Vor jedem Schritt steht, was gleich passiert.

**Technik:**

- SVG oder Canvas ohne Bibliothek, weil die Seite nichts nachladen darf. Der räumliche Eindruck entsteht durch schräg gezeichnete Ebenen.
  Frei drehbares 3D wie auf der Wortkarte wäre möglich, macht auf dem Handy aber das Antippen und Lesen schwerer.
- Handy: Turm in voller Breite, die geöffnete Schicht darunter statt daneben. Sechs Spalten zu 44 px brauchen 264 px. Der
  französische Satz hat sieben (308 px) und wird bei 320 px Breite knapp; dort zählt die Tippfläche je Stockwerk, nicht je Spalte.
- Bei „Bewegung reduzieren“ springt das Bild von Zustand zu Zustand. Alles ist mit der Tastatur erreichbar, und jeder Schritt steht auch als Text da.

### Vorbild und Detailgrad

Vorbild für die Darstellungsform ist „LLM Visualization“ von Brendan Bycroft, ein 3D-Rundgang durch ein kleines Modell.

**Rückmeldung von Karsten (2. Januar 2027):** Die räumliche Darstellung ist sehr ansprechend. Für Einsteiger ist sie so aber noch sehr
schwer zu verstehen. Ob der dort gezeigte Detailgrad übernommen werden soll, ist offen.

**Vorschlag, noch nicht freigegeben:** die räumliche Form übernehmen, den Detailgrad nicht.

| | Vorbild | Vorschlag für die Haube |
|---|---|---|
| Erster Blick | das ganze Modell mit allen Rechenfeldern | wenige große Blöcke, durch die der Satz wandert |
| Beispiel | drei Buchstaben sortieren | ein Satz, dessen nächstes Wort man selbst errät |
| Ein Schritt | eine Rechenoperation | ein Gedanke in Alltagssprache |
| Zahlen | an jeder Stelle | nur auf Wunsch und nur an einem kleinen Ausschnitt |
| Ansicht | frei beweglich | fester Blickwinkel, die Seite führt zur richtigen Stelle |

- Zahlen erscheinen nur, wo eine frühere Station sie schon erklärt hat. Auch in Stufe 3 sind es nie alle auf einmal, sondern etwa die Rechnung zu
  einem Bogen. Das gilt auch für „Zahlen an jeder Stelle“ in Station `durchlauf`: Jede Stelle lässt sich öffnen, aber immer nur eine.
- **Prüffrage für das Mockup:** Kann jemand ohne Vorwissen nach einem Durchlauf in zwei Sätzen sagen, was passiert ist? Wenn nicht, kommt etwas weg.

Ein zweites Beispiel ist „Transformer Explainer“ (echtes GPT-2 im Browser), das ebenfalls mehr Vorwissen voraussetzt. Übernommen werden nur
Ideen, kein Code und kein Bild.

<a id="7-tests"></a>
## 7. Tests und Abschlussprojekt

**Kurze Tests** nach drei Abschnitten, je drei Fragen mit Erklärung, beliebig oft wiederholbar:

| Nach Station | Abschnitt | Beispielfrage |
|---|---|---|
| `netz` | Bausteine | Zwei Regler hintereinander: Welcher rückt beim Lernen weiter? |
| `schicht` | Im Inneren einer Schicht | Was würde fehlen, wenn es nur das zweite Netz gäbe? |
| `assistent` | Das Ganze | Bring die Schritte vom Satz zum nächsten Wort in die richtige Reihenfolge. |

**Abschlussprojekt `minimodell`:** ein winziges Modell im eigenen Browser trainieren.

1. Zehn bis zwanzig kurze Sätze wählen oder selbst schreiben.
2. Zusehen, wie der Fehler sinkt und ähnliche Wörter auf der Karte zusammenrücken.
3. Das Modell weiterschreiben lassen und vergleichen: vor dem Training, nach kurzem Training, nach langem Training.
4. Zwei Forschungsfragen: Was passiert bei einem Satzanfang, den es nie gelesen hat? Was, wenn ein Satz zehnmal vorkommt?

Die Sätze bleiben im Browser und werden nicht gespeichert. **Vor der Zusage ist ein technischer Versuch nötig:** Lernt das Modell in wenigen Sekunden
auch auf einem älteren Handy? Ist es ein einfaches Netz und kein Transformer, muss die Seite das sagen.

<a id="8-integration"></a>
## 8. Einbau in die Seite

- **Ort:** in `ai-under-the-hood.html` als neuer Teil nach dem Ausblick. Bestehende Nummern, ids und Links bleiben gleich.
- **Zählung:** Die neuen Stationen zählen eigen („Maschinenraum 3 von 9“). „24 Stationen“, die Bescheinigung und das Quiz bleiben, wie sie sind. So
  wirkt niemand unfertig, der den freiwilligen Teil auslässt.
- **Lernpfad:** ein fünfter Pfad „Wie ein LLM gebaut ist“ (`?path=4`). Vorn steht, welche Stationen man kennen sollte: `training`, `tokens`, `wortkarte`,
  `aufmerksamkeit`, `zufall`.
- **Dateigröße:** heute 1,4 MB. Die Texte einer Station brauchen im Schnitt rund 35 KB in allen sechs Sprachen, neun also etwa 300 KB, dazu Programmcode.
- **Mit anpassen:** `pruefen.js`, `docs/haube.md`, `README.md`, `index.html` (Empfehlung) und später `teachers.html`. Viele Stellen gehen heute davon aus,
  dass jede Station zur gemeinsamen Zählung gehört.
- **Nebenbei aufgefallen:** „Feed-Forward-Netz“ und „Bild-Tokens“ stehen in der Klappe der Station `ki`, wo sie noch niemand einordnen kann.
  Sie passen besser zu `aufmerksamkeit` und `tokens`.
- **Für „Turi erklärt KI“:** Kein neuer Teil, aber das Haus mit Stockwerken könnte in Station 5 oder 8 kurz zeigen, dass Turi den Satz mehrmals durchgeht.

<a id="9-steps"></a>
## 9. Reihenfolge der Umsetzung

Jeder Schritt ist ein eigener Pull Request in allen sechs Sprachen, mit Teach-back. Jeder lässt sich veröffentlichen, ohne dass der nächste fertig ist.

1. **Mockup** von Bauplan und Durchlauf zur Freigabe, am Handy und am Computer.
2. **Gerüst und `bauplan`:** Teil, eigene Zählung, Lernpfad, Stufen, mitwachsender Bauplan.
3. **`neuron` und `netz`**, danach der erste Kurztest.
4. **`reihenfolge` und `suchen`.**
5. **`schicht`**, danach der zweite Kurztest.
6. **`durchlauf`** mit dem großen Bild.
7. **`assistent`**, danach der dritte Kurztest.
8. **Technischer Versuch**, dann `minimodell`.
9. **Spätere Ausbaustufe** nach Bedarf.

Noch nicht freigegebene Bauteile bleiben im Bauplan blass und ohne Link.

<a id="10-decisions"></a>
## 10. Offene Entscheidungen

| Frage | Vorschlag |
|---|---|
| Neuer Teil oder eigene Seite? | Neuer Teil. Eine eigene Seite hätte mehr Platz, bräuchte aber alles doppelt: Navigation, Schriften, Sprachen, Pflege |
| Name des Teils? | „Im Maschinenraum“, Lernpfad „Wie ein LLM gebaut ist“ |
| Zählen die neuen Stationen mit? | Nein, eigene Zählung |
| Wie viel Detail zeigt der Durchlauf? | Wenige große Blöcke; Rechnungen nur auf Wunsch und am kleinen Ausschnitt ([Abschnitt 6](#6-visual)) |
| Fester Blickwinkel oder drehbares 3D? | Räumlicher Turm mit festem Blickwinkel; Drehen höchstens als Zusatz. Im Mockup vergleichen |
| Gehört das Mini-Modell zur ersten Fassung? | Ja, wenn der technische Versuch gelingt |

<a id="11-sources"></a>
## 11. Quellen

- Aufbau des Transformers: Vaswani u. a. 2017, [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- Drehung nach Platz (RoPE): Su u. a. 2021, [RoFormer](https://arxiv.org/abs/2104.09864)
- Das zweite Netz als Speicher für Muster: Geva u. a. 2021, [Transformer Feed-Forward Layers Are Key-Value Memories](https://arxiv.org/abs/2012.14913)
- Feinschliff mit Bewertungen: Ouyang u. a. 2022, [Training language models to follow instructions](https://arxiv.org/abs/2203.02155)
- Größen von GPT-2: [Counting Number of Parameters in GPT2](https://haadkhan.github.io/posts/transformer-params/index.html); die Anteile sind daraus selbst berechnet
- Darstellungen: [LLM Visualization](https://bbycroft.net/llm), [Transformer Explainer](https://github.com/poloclub/transformer-explainer)

Vor dem Bau der jeweiligen Station die Aussagen noch einmal an den Quellen prüfen. Für diesen Entwurf
wurden nur die Angaben zu GPT-2, zum zweiten Netz und zu den Darstellungen nachgeschlagen.
