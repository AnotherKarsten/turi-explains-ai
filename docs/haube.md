# KI unter der Haube

Datei: `ai-under-the-hood.html`. Allgemeine Regeln stehen in [gestaltung.md](gestaltung.md). Farben, Schriften und Tasten wie bei Turi.

## Ansichten

| Adresse | Inhalt |
|---|---|
| `#uebersicht` | Lernpfade, Teile und Karten, keine Lerninhalte |
| `#vorab` | Mythos-Check als Vorstation (`prePage()`, „0“ in der Nummernleiste, `ui.preKick`) |
| `#<Stations-id>` | eine Station mit Nummernleiste und Zurück/Weiter; ids sind sprachunabhängig und stabil |
| `#abschluss` | Mythos-Check, Fall, Quiz, Spickzettel, Bescheinigung, je in einer Klappe (`finPart()`). Die Adresse eines Teils klappt ihn auf und springt hin (`finGo()`: `#quiz`, `#spickzettel`, `#fall`, `#bescheinigung`) |

- **Teile** (`parts`): z „Das große Bild“, a „So funktioniert ein Sprachmodell“ mit `flow` „Der Weg deiner Frage“ (Rückblick auf der
  Abschlussseite), b „Klug damit arbeiten“, o „Ausblick“ (Stand 2026, bei Bedarf aktualisieren).
- **Kopfzeile** `.crumb`, haftet oben: „⌂ Startseite“ (`startUrl()`, Online-Adresse mit `?lang=`, damit der Link auch im Artefakt und in der
  heruntergeladenen Datei funktioniert) und „☰ Übersicht“. Darunter steht der Ort: `ui.station` („Station 3 von 24 · Training“) oder im
  Lernpfad `ui.pathStep` („Training · Schritt 1 von 5“).
- **Lernpfade** (`PATHS`): vier, der vierte „Junge Forschende“ ab 12 Jahren. `?path=0…3` oder `?path=all` wählt einen Pfad. Der
  Startknopf führt ohne Pfad zur Vorstation (`ui.startBtn`), sonst zur ersten Station des Pfads (`ui.pathGo`). Ebenso die
  Startseite: voller Pfad nach `#vorab`, kürzere direkt zur ersten Station. Station 1 führt mit „Zurück“ zur Vorstation.
- **Im Browser gespeichert:** besuchte Stationen (`haube-seen`), Lernpfad (`haube-path`), Mythos-Check (`haube-myth`). Der Name auf der
  Bescheinigung wird nicht gespeichert.

## Aufbau einer Station

| Schlüssel | Bedeutung |
|---|---|
| `goal` | Lernziel („Danach weißt du …“) |
| `recall` | Rückfrage, etwa jede zweite Station ab 3: `from` (Stations-id), `q`, `opts`, `a`, `why` |
| `again` | Kasten „Zum Nachlesen“, wo eine frühere Station vorausgesetzt wird: `from` (Stations-id), `t` (Erinnerung, die allein verständlich ist) |
| `lead` | Einleitung vor dem Labor, muss für sich stehen |
| `text` | Absätze nach dem Labor unter „Was dahintersteckt“. Der erste nennt sein Thema beim Namen, statt mit „Das“ oder „Dieser“ an die Einleitung anzuknüpfen: Dazwischen liegt das Labor |
| `more` | Freiwilliger Zusatz nach `text` als Klappe: Titel `t`, Absätze `p` |
| `guess` | „Erst schätzen“, Auflösung unter dem Labor |
| `lab` | Labor, siehe unten |
| `hood` | Klappe „Unter der Haube“ mit Fachbegriffen |
| `everyday`, `take` | „Im Alltag heißt das“, Merksatz |
| `ask`, `pro`, `try` | Stehen zusammen in der Klappe „Weitermachen“ (`goOnHtml()`) am Ende der Station |
| `ask` | Transferfrage |
| `try` | „Mit echter KI ausprobieren“ (acht Stationen): `prompt`, `task`. Die Knöpfe zu ChatGPT (`chatgpt.com/?q=`) und zur Google-Suche kopieren den Prompt zusätzlich; `try.inChat:true` blendet sie aus |
| `pro` | Profi-Aufgabe `q` mit Lösung `a` zum Aufklappen |

**Übergreifend:**

- Mythos-Check (`myth`): sechs Aussagen, `a` 0 = Mythos, 1 = Fakt, `st` = Station. Vorher auf `#vorab`, nachher auf der Abschlussseite.
- „Der Fall“ (`story`): `parts` je Teil-id ein Absatz (im Teilkopf der Übersicht und in der ersten Station des Teils), `cases` sechs
  Situationen (`s`, `opts`, `a`, `st`, `why`), entschieden auf der Abschlussseite (`caseHtml()`, `#fall`).
- Quiz: zwölf Fragen, `QUIZ_ST` ordnet jeder eine Station zu.
- PDF: Spickzettel und Bescheinigung (`makeCert()`) erzeugt die Seite selbst (`pdfBytes()`, `savePdf()`): A4, Helvetica, nur Zeichen aus WinAnsi.

## Labore

Typen (`lab.type`): check, compare, layers, team, sort, diffusion, train, tokens, map, attention, window, temperature, confidence, lookup,
prompt, bias, cost, ampel, recht, agent, detect.

| Labor | Zusatzteile und Regeln |
|---|---|
| sort | `levels` „Drei Stufen“, `here` Markierung im Kreis; weitere Einsatzgebiete und Zeitleiste in der Klappe `moreT` |
| diffusion | startet mit der Motivwahl, dazu nur „Neu mit anderem Rauschen“ |
| tokens | `img` „Bildkacheln“ in einer Klappe; jede Sprache vergleicht sich mit einer anderen (`other`) |
| map | siehe „Wortkarte“ |
| attention | `deep` „Schicht für Schicht“ (Weiterklicken oder Ablaufen mit 3 Sekunden je Schicht), `off` „Ohne Aufmerksamkeit“, `calc` „Nachgerechnet“ (`attHtml()`, `attCalc()`): vergleicht die Wörter vor „sie“ oder „er“ einzeln mit zwei Fragen (`ask`), 2 Punkte je Treffer (`hits`), Anteil = e^Punkte durch Summe. Die Balken nutzen dieselben Zahlen; deshalb braucht jede Sprache zwei Personen mit verschiedenem Geschlecht. Die Anteile der anderen Wörter (`focus`) sind Beispielwerte. In `deep` ist das mehrdeutige Wort (`word`) das letzte Token jedes Satzes, `cue` zeigt auf Wörter davor, ein Satz zieht nach links (`side:-1`), einer nach rechts (`side:1`) |
| window | `live` Beschriftung unter dem Regler, deren erste Angabe mit dem Budget mitläuft; `mem` „Gedächtnis“; `long` „Wenn der Chat zu lang wird“ |
| temperature | `tempHow` „Kannst du die Temperatur selbst einstellen?“: kurze Antwort `open`, Einzelheiten in der Klappe `moreT` |
| confidence, bias | Wahrscheinlichkeiten ergeben je 100 %. `barsNote` sagt am höchsten Balken, dass die Zahl angibt, wie oft das Modell die Antwort wählt, nicht wie wahr sie ist |
| check | Auftrag in zwei Schritten (`steps`), Kästchen an jeder Aussage; „Auflösen“ wird mit der ersten Auswahl aktiv, `count` sagt das. Zählt Warnzeichen (`bad`, oder `warn`: richtige, aber genaue Zahl) und erfundene Aussagen getrennt (`result(w,W,f,b,x)`) |
| compare | `rate` „Bewerten wie im Feinschliff“, `how` Hinweiskasten |
| cost | `save` „Warum lange Chats teurer werden“ mit Spar-Liste |
| Station `einsatz` | `lab.werk` KI-Werkstatt: `tasks` mit `btn`, `ask`, `src`, `out` (Sätze), `bad` (Index des zu prüfenden Satzes), `why`, `check`, optional `outLbl` |

**Regeln für alle Labore:**

- Rückmeldungen trennen, was sinnvoll war, von dem, was stimmt.
- Weitere Übungen einer Station als `.extra` anlegen. Jede bekommt einen eigenen „Ausprobieren“-Kasten (`fxSplit()`).
- Verlässt man eine Station mit unbenutzten Übungen (`labUnits()`: jedes `.lab` mit Bedienelementen
  außerhalb einer Vertiefung; `TRIED` merkt sich bediente), erscheint ein Hinweis mit „↩ Zurück“ (`toast()`, `ui.skipNote`):
  7 Sekunden, einmal je Station, nicht direkt nach „Zurück“, ohne etwas zu blockieren.

**Beobachtung** (`look(text,id)`, Kopf `ui.lookKick`): beginnt fett mit „Achte auf:“, ohne Farbe und Kasten. Bei Vergleichen nennt sie
die Knöpfe beim Namen („Nische“, „Variante 2“). Die Einleitung wiederholt sie nicht. Der Text steht am Objekt der Übung (`lab.look`,
`land.look`, `img.look`, `deep.look`, `rate.look`, `save.look`, `wk.look`, `mem.look`, `items[].look`, für die Strichlisten `gLook` und
`tLook`). `deep.look` und `rate.look` sind Funktionen, die ein Wort einsetzen.

## Wortkarte

- Wörter stehen als `[w,x,y,z]` im Labor `map`; die Karte lässt sich in 3D drehen (Ziehen, Pfeiltasten).
- Wörter dürfen sich auch auf dem iPhone SE nicht überdecken (prüft `pruefen.js`).
- Jedes Rätsel in `riddles` (`calc`: A − B + C) führt genau auf ein Wort der Karte, auch mit der Koordinate z.
- Vor der Karte steht das Mini-Modell mit vier Wörtern auf einer Linie. Es zeigt, woher die Plätze kommen, und führt dann zur Karte
  (`lab.mapT`, `lab.adr`).

### Wörter mit eigenem Regler

Texte `lab.wk`, Code `wortHtml(W,id)`, `wortBind(W,id)`.

- Himmel, Meer, Kaffee und Tee haben je einen Platz auf einer Linie (fester, gemischter Start `WF0`, blasse Kopien zeigen die Startplätze), dazu
  Antwort-Regler je hinterem Wort. Die Platz-Schritte werden kleiner, damit Himmel und Meer in Schritt 2 beieinanderbleiben.
- Schritt 1 liest vier Sätze 10-mal (`WA`): Himmel/Meer und Kaffee/Tee rücken zusammen. Schritt 2 ergänzt danach
  „Der Himmel ist blau“ (`WB`).
- „Nächster Satz“ liest genau einen Satz und sagt, was erwartet wurde und wohin das Wort rückt (`wk.one`, `wk.move`, `wk.stay`); das Wort ist gelb, ein roter
  Strich zeigt den Weg. „Ablaufen lassen“ liest bis zum Ende des Schritts (erste Runde 0,9 s je Satz, danach 0,3 s) und lässt sich anhalten.
- Die Tabelle zeigt die Erwartung nach Himmel, Meer und Tee (`WQ`); die Beobachtungsfrage (`wk.look`) gilt der Zeile „Das Meer ist …“. Eine Strichliste
  zählt mit (`wk.tallyT`, `#wortkarte-wz`).
- `wk.cmp` vergleicht Strichliste (0 % „blau“ beim Meer) und Regler (rund 54 %) und nennt die Grenze: Das Mini-Modell unterscheidet Himmel
  und Meer danach kaum noch.
- Spanisch nutzt „está tranquilo/azul/caliente“, damit alle Sätze dasselbe Verb haben.

## Station Training

Zwei Stufen, die zweite baut auf der ersten auf, dazu eine Vertiefung. Wie Wörter eigene Regler bekommen, zeigt danach die Station
„Wortkarte“. Code: `landHtml()`, `reglerBind()`; Texte: `lab` und `land.rg`.

### 1. Zählen mit einer Strichliste

- a) Ohne KI: Begrüßungen „Guten …“ (`lab.gT`/`gP`, `GSEQ`, `greetHtml()`, `greetBind()`, `#training-g1`/`-gt`/`-gm`). Das gezählte Wort ist in
  jeder Sprache ein eigenes Wort (nl „Tot …“, es „Hasta …“, fr „Bonne …“).
- b) Dieselbe Darstellung beim Mini-Modell mit Sätzen (`lab.introT`, `lab.intro`, Beispielsatz über `onlyEx()`).
- Striche mit Fünferbündeln (`strokes()`, `tallyRows()`), Rechnung „n von gesamt = Anteil“ (`lab.rowOf`), ohne Striche „–“.

### 2. Ein Regler statt der Strichliste

Das Mini-Modell kennt nur noch zwei Wörter und hat einen Regler (= Gewicht), den Anteil von Wort A in ganzen Prozent. Begründung
(`rg.p`): Eine Strichliste gehört zu einem ganzen Satzanfang und ist bei einem neuen leer (`rg.tqH`), ein Regler gehört zu einem
einzelnen Wort.

> **Bekannte Vereinfachung:** Verglichen wird mit der Strichliste je Satzanfang aus Stufe 1. Eine Strichliste nur für das Wort „Himmel“
> käme beim Test zum selben Ergebnis; den Unterschied zeigt erst die Station „Wortkarte“. Die Texte dürfen deshalb nicht behaupten, der Test allein
> beweise, dass Zählen nicht reicht.

Vier Kästen (je `.land>.stair`), jeder Regler mit eigenem Namen; c) und d) stehen in der Vertiefung:

| Kasten | Elemente | Regeln |
|---|---|---|
| a) Regler zum Ausprobieren | `#training-rw` | Von Hand; die Balken zeigen genau seine Stellung. `rg.hand`: Beim Training schiebt niemand von Hand |
| b) Regler im Training | `#training-r1`/`-rn`, Bild `#training-rv` | Jeder Satz (`RSENT`, Anfänge in `land.s1.ctx`) rückt ihn um ein Fünftel der fehlenden Strecke zum Wort im Satz |
| c) Durchgänge | `#training-cr`/`-cn`, Kurven `#training-cv` | Je 40 Sätze ab 50 % mit Schrittweite Zehntel, Fünftel oder Hälfte (`data-rs`); der Regler im Training bleibt stehen |
| d) Probe-Stellung | `#training-dw` | 10 bis 95 in Fünferschritten; zwei Balken zeigen, wie weit die vier „blau“-Sätze und der „grau“-Satz schieben würden |

Farben: Balken für „blau“ blau (`.bar.wa`), für „grau“ grau (`.bar.wb`). Regler in `.rgl` haben eine neutrale Schiene, weil eine Füllung auf der
falschen Seite läge. Der Regler im Training ist ein eckiger Schieber, damit er nicht bedienbar wirkt.

**Zu b):**

- Im Bild: gelb, was bis zum Ziel fehlte (Ring am Ziel), Pfeil = das Fünftel, gestrichelter Kreis = Stand vorher.
- Ablauf: Ansage (`rg.pre`), nach 1,4 Sekunden die Bewegung, dann die Rechnung (`rg.step`, Platz reserviert). Pfeil und Gelb vom Satz davor sind
  bei der Ansage schon weg.
- Gezählt werden die fünf Sätze, nicht die Klicks: „Satz 3 von 5 (14-mal gelesen)“.
- Die Rechnung ist nachvollziehbar: Erwartung, fehlende Strecke auf der sichtbaren Skala (nie „100 % grau“), das Fünftel (mit Rundung) und der neue
  Stand. Bei „grau“ erklärt ein Zusatz, warum der Regler weiter rückt. Was nicht zu sehen ist, wird nicht angesagt.
- Auf dem Handy passen Bild, Knopf und Rechnung zusammen unter die Kopfzeile: Balken über dem Bild, „Zurück auf 50 %“ unter der
  kurzen Rechnung (`.mres.eng`).
- „Warum ein Fünftel?“ steht offen als Festlegung da (`rg.why`).
- Test „Der Himmel war …“ (`rg.test`, `#training-rt`/`-ro`) in drei Schritten: alle fünf Sätze lesen, Vermutung wählen (`data-tg`), Test starten. Erst danach
  ist der Knopf aktiv. Strichliste und Regler antworten nacheinander, jede mit einem eigenen Ergebnis, zuletzt steht da, ob die Vermutung stimmte. Danach
  gelesene Sätze machen den Test ungültig, das sagt `rg.tStale`.

**Zu c):** Jede Schrittweite ist eine Kurve, die neueste dick, Achse in 20er-Schritten. Die Meldung nennt Spanne und Durchschnitt der letzten zehn
Stände, ab zwei Kurven das Fazit (`rg.cAll`), dazu den Begriff Lernrate.

**Zu d):** Ein Gedankenspiel, und der Text nennt es so: Alle fünf Sätze schieben von derselben Stellung aus. Über den Balken steht, was sie zeigen
(`rg.dBar`). Die Meldung nennt nur den stärkeren Zug, keine Summe, weil sie vom Vergleich ablenkt. `rg.dNote` erklärt, warum der Regler im Training
nach fünf Sätzen erst bei 70 steht: Er rückt nach jedem Satz (Zahlen aus `sim`). Bei 80 % sind beide Züge gleich; `rg.dEq` rechnet das vor
(4 × 4 = 1 × 16, auch für Zehntel und Hälfte).

**Begriffe je Sprache:**

| de | en | fr | it | es | nl |
|---|---|---|---|---|---|
| Regler | slider | curseur | cursore | regulador | schuifje |
| Durchgang | run | série | giro | ronda | ronde |
| Probe-Stellung | trial position | position d’essai | posizione di prova | posición de prueba | proefstand |
| Stück | step | pas | passo | paso | stuk |

### Vertiefung

Durchgänge, Probe-Stellung und die drehbare 3D-Landschaft für zwei Regler (`train.land`, `s3`) stehen zusammen in einer Klappe
(`details.vert`, Titel `land.deepT`, Einleitung `land.deepI`, Landschaft ab `deepP`). Spätere Stationen setzen sie nicht voraus. Der Kasten
`use` steht davor.

Die Trainingstexte der Landschaft sind umschaltbar (`DS`): Die Täler tauschen ihre Tiefe, und `swapW()` tauscht in den Hinweisen die Wörter aus `land.words`. Diese Wörter dort
deshalb unflektiert schreiben.
