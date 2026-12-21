# turi-explains-ai

Zwei eigenständige HTML-Lernseiten, die erklären, wie ein Sprachmodell funktioniert:
„Turi erklärt KI“ (`turi-explains-ai.html`, für Kinder ab etwa 9) und „KI unter der Haube“ (`ai-under-the-hood.html`, für
Jugendliche und Erwachsene, Du-Form), dazu die Startseite `index.html`, die beide vorstellt, und
`teachers.html` (Seite für Lehrkräfte mit Stundenverläufen und Arbeitsblättern). Veröffentlicht wird mit
GitHub Pages aus `main` (https://anotherkarsten.github.io/turi-explains-ai/). Das Maskottchen heißt Turi (nach Alan
Turing). Die Regeln unten gelten für alle Seiten, sofern nicht anders angegeben.
Kein Build, keine Abhängigkeiten. CSS, JavaScript und die Schriften (Base64, SIL OFL 1.1) stehen inline in der Datei.
Die Seiten laden nichts aus dem Internet; keine externen Ressourcen (CDNs, Webfonts, Bilder, Tracking) hinzufügen.
Sprache der Seite, der Commits und der Pull Requests: Deutsch.

## Aufbau

- Im Repository liegen nur die aktuell nötigen Dateien: `turi-explains-ai.html` (Turi), `ai-under-the-hood.html` (KI unter der Haube),
  `index.html` (Startseite für GitHub Pages), `teachers.html` (für Lehrkräfte), `sitemap.xml` und die Vorschaubilder `share-turi.png`, `share-haube.png`, `share-start.png` (Auffindbarkeit), `.nojekyll`, `README.md`, `CLAUDE.md`, `LICENSE`, `LICENSES/` und `.github/` (Prüf- und Release-Ablauf). Keine Kopien alter
  Versionen ablegen; die Historie steht in Git.
- Auffindbarkeit: Jede Seite hat im Kopf eine Beschreibung, Sprachfassungen (`hreflang` für die sechs `?lang=`-Adressen und `x-default`), Vorschau-Angaben für geteilte Links (Open Graph mit einem Bild 1200 × 630) und Angaben als Lernmaterial (JSON-LD, `LearningResource` bzw. `WebSite`). Titel und Beschreibung wechseln mit der Sprache: Das Programm setzt `document.title` und die Beschreibung aus dem Sprachpaket (Turi `L.seo`/`L.desc`, Haube `ui.seo`/`ui.desc`, Startseite `seo`/`desc`, Lehrkräfte `TEACH_META[..].desc`). `sitemap.xml` führt alle Seiten mit ihren Sprachfassungen; bei Änderungen `lastmod` anpassen. Eine `robots.txt` hilft hier nicht, weil sie im Wurzelverzeichnis der Domain liegen müsste; die Sitemap wird in der Google Search Console eingereicht. `pruefen.js` prüft das alles. Neue Seiten bekommen dieselben Angaben und einen Eintrag in der Sitemap.
- „KI unter der Haube“: 24 Stationen in vier Teilen (`parts`: z „Das große Bild“, a „So funktioniert ein Sprachmodell“
  mit `flow` „Der Weg deiner Frage“, der als Rückblick auf der Abschlussseite steht, b „Klug damit arbeiten“, o „Ausblick“, Stand 2026, bei Bedarf aktualisieren), je Station Text, ein Labor (`lab.type`: check, compare, layers, team, sort,
  diffusion, train, tokens, map, attention, window, temperature, confidence, lookup, prompt, bias, cost, ampel, recht, agent, detect;
  manche Labore haben einen Zusatzteil im selben Paket: `deep` „Schicht für Schicht“ (Weiterklicken, Ablaufen mit 3 Sekunden je Schicht) und `off` „Ohne Aufmerksamkeit“ bei attention, `mem` „Gedächtnis“ und `long` „Wenn der Chat zu lang wird“ bei
  window, `save` „Warum lange Chats teurer werden“ mit Spar-Liste bei cost, `axes` „Jede KI mit zwei Fragen einordnen“, `levels` „Drei Stufen“ und `here` (Markierung im Kreis) bei sort, `img` „Bildkacheln“ bei tokens, `rate` „Bewerten wie im Feinschliff“ und `how` Hinweiskasten bei compare), die Klappe „Unter der
  Haube“ (`hood`, Fachbegriffe) und „Im Alltag heißt das“ (`everyday`), dazu Merksatz (`take`), Transferfrage (`ask`) und bei manchen Stationen „Erst schätzen“ (`guess`, Auflösung unter dem Labor). Der erste Satz von `text` steht vor dem Labor, der Rest danach unter „Was dahintersteckt“ (`leadOf()`); den ersten Satz deshalb so schreiben, dass er für sich steht. Jede Station hat ein Lernziel (`goal`, „Danach weißt du …“) und eine Profi-Aufgabe (`pro`: `q`, `a`, Lösung zum Aufklappen), acht Stationen eine Karte „Mit echter KI ausprobieren“ (`try`: `prompt`, `task`), etwa jede zweite ab Station 3 eine Rückfrage zu einer früheren Station (`recall`: `from` = Stations-id, `q`, `opts`, `a`, `why`). Der Mythos-Check (`myth`, sechs Aussagen, `a` 0 = Mythos, 1 = Fakt, `st` = Station zur Aussage) steht vorher als Vorstation `#vorab` (`prePage()`, „0“ in der Nummernleiste, `ui.preKick`) und nachher auf der Abschlussseite. Die Übersicht hat keinen Mythos-Check; ihr Startknopf führt ohne Lernpfad zur Vorstation (`ui.startBtn`), mit Lernpfad zu dessen erster Station (`ui.pathGo`). Station 1 führt mit „Zurück“ zur Vorstation. Die Startseite schickt den vollen Lernpfad nach `#vorab`, kürzere Lernpfade direkt zu ihrer ersten Station. Der rote Faden „Der Fall“ (`story`: `parts` je Teil-id ein Absatz, auf der Übersicht im Teilkopf und oben in der ersten Station des Teils; `cases` sechs Situationen mit `s`, `opts`, `a`, `st` = Station, `why`) wird auf der Abschlussseite entschieden (`caseHtml()`, `#fall`). Die KI-Werkstatt steckt im Labor der Station `einsatz` (`lab.werk`: `tasks` mit `btn`, `ask`, `src`, `out` als Sätze, `bad` = Index des zu prüfenden Satzes, `why`, `check`, optional `outLbl`). Die Teilnahmebescheinigung (`makeCert()`, `#bescheinigung`) nutzt dieselbe PDF-Technik wie der Spickzettel (`pdfBytes()`, `savePdf()`); der Name wird nicht gespeichert. Besuchte Stationen (`haube-seen`), den gewählten Lernpfad (`haube-path`, Stationen je Pfad in `PATHS`; vier Pfade, der vierte „Junge Forschende“ ab 12 Jahren; `?path=0…3` oder `?path=all` in der Adresse wählt ihn, etwa von der Startseite) und die Antworten im Mythos-Check (`haube-myth`) merkt sich der Browser. `QUIZ_ST` ordnet jeder Quizfrage eine Station zu. Wortkarte (`map`, Wörter als `[w,x,y,z]`) und Fehler-Landschaft
  (`train.land`) lassen sich in 3D drehen (Ziehen, Pfeiltasten). Die Station Training folgt einer Erklärkette in drei Stufen (`land.rg`, Code in `landHtml()`/`reglerBind()`): 1. Zählen mit einer Strichliste, in zwei Schritten: a) erst ohne KI an einem Alltagsbeispiel (`lab.gT`/`gP`, Begrüßungen „Guten …“, Reihenfolge `GSEQ`, `greetHtml()`/`greetBind()`, `#training-g1`/`-gt`/`-gm`); b) dieselbe Darstellung beim Mini-Modell mit Sätzen (`lab.introT`, `lab.intro`). Beide zeichnen echte Striche mit Fünferbündel (`strokes()`, `tallyRows()`, Rechnung `lab.rowOf` „n von gesamt = Anteil“); Anteile sind reines Zählen, ohne Striche steht „–“. Je Sprache ein Alltagsbeispiel, bei dem das gezählte Wort ein eigenes Wort ist (nl „Tot …“, es „Hasta …“, fr „Bonne …“). Beispielsatz zum gewählten Anfang über `onlyEx()`. Der Begriff „Strichliste“ wird hier eingeführt, Teil 2 und 3 beziehen sich darauf; 2. das Mini-Modell wird umgebaut: nur noch zwei Wörter, ein Regler (= Gewicht) statt Strichliste, weil diese bei neuen Satzanfängen leer ist. Der Regler steht für den Anteil von Wort A in ganzen Prozent, gehört zum Wort „Himmel“ (`rg.p`), startet bei 50 % und ist von Hand verschiebbar (`#training-rw`). Dann liest das Modell fünf Sätze (`RSENT`, Satzanfänge in `land.s1.ctx`) mit „Nächsten Satz lesen“, „40 Sätze lesen“/„Anhalten“, „Zurück auf Anfang“. Jeder Satz rückt den Regler um ein Fünftel dessen, was bis 100 % fehlte; die Meldung (`rg.step`) nennt vorher, was fehlte, das Fünftel und den Stand danach, damit man nachrechnen kann. Lernkurve als SVG mit der Strichliste als Ziellinie, am Ende `rg.aha` mit der Rechnung 4 × 4 = 1 × 16. Der Test „Der Himmel war …“ (`rg.tq`, `rg.test`, `#training-rt`/`-ro`) zeigt: Strichliste leer, Regler weiß trotzdem etwas; 3. Wörter mit eigenem Regler (`land.wk`, Code in `wortHtml()`/`wortBind()`): Himmel, Meer, Kaffee, Tee haben je einen Platz auf einer Linie (fester, gemischter Start `WF0`; blasse Kopien unter der Linie zeigen die Startplätze, sobald sich etwas bewegt hat), dazu Antwort-Regler je hinterem Wort. Die Platz-Schritte werden mit der Zeit kleiner, damit Himmel und Meer in Schritt 2 beieinanderbleiben. Schritt 1 liest vier Sätze 10-mal (`WA`), Himmel/Meer und Kaffee/Tee rücken von allein zusammen; Schritt 2 (erst danach aktiv) nimmt „Der Himmel ist blau“ dazu (`WB`). Die Tabelle zeigt, was das Modell nach Himmel/Meer/Tee erwartet (`WQ`); unter dem Meldungskasten zählt eine Strichliste sichtbar mit (`wk.tallyT`, `#training-wz`); über den Knöpfen steht die Beobachtungsfrage zur Zeile „Das Meer ist …“ (`wk.look`); am Ende vergleicht `wk.cmp` Strichliste (0 % „blau“ beim Meer) und Regler (rund 54 %) und sagt offen, dass das Mini-Modell Himmel und Meer danach kaum unterscheidet. Spanisch nutzt „está tranquilo/azul/caliente“, damit alle Sätze dasselbe Verb haben. Durchgehend ein Wort für die Änderung („Stück“, en step, fr/it/es pas/passo/paso, nl stuk). Die 3D-Landschaft für zwei Regler (`s3`) steht eingeklappt in der Vertiefung (`details.vert`, `land.deepT`/`deepP`). Ihre Trainingstexte sind umschaltbar (`DS`): Dann tauschen die Täler ihre Tiefe, und `swapW()` tauscht in den Hinweisen die beiden Wörter aus `land.words`; diese Wörter dort deshalb unflektiert schreiben. Am Ende Quiz (zwölf Fragen) und Spickzettel; das PDF erzeugt die
  Seite selbst (A4, Helvetica, WinAnsi-Zeichensatz: nur Zeichen verwenden, die es dort gibt). Gleiche Farben, Schriften
  und Tasten wie Turi, aber ohne Maskottchen.
- KI unter der Haube ist in Ansichten derselben Datei aufgeteilt (Hash-Adressen): `#uebersicht` (Startseite, nur Lernpfade, Teile und Karten, keine Inhalte),
  `#<Stations-id>` (eine Station je Ansicht, mit Nummernleiste und Zurück/Weiter) und `#abschluss` (Mythos-Check, Fall, Quiz,
  Spickzettel und Bescheinigung; `#quiz`, `#spickzettel`, `#fall` und `#bescheinigung` führen dorthin). Stations-ids sind sprachunabhängig und bleiben stabil, damit
  Links funktionieren. `pruefen.js` geht alle Ansichten durch und misst auf dem Handy, ob Knopf und Ergebnis gemeinsam auf den Bildschirm passen (`NAH`). Auf GitHub fallen die Schriften breiter aus als lokal (dort bis zu 80 px mehr Höhe); neue oder knappe Paare deshalb lokal mit erzwungener Schrift `*{font-family:"DejaVu Sans" !important}` nachmessen (obere Grenze) und Luft lassen.
- Karten „Mit echter KI ausprobieren“ (`try`) haben Knöpfe zu ChatGPT (`chatgpt.com/?q=`) und zur Google-Suche, die den Prompt zusätzlich kopieren; `try.inChat:true` blendet sie aus (Übergabe-Notiz im Kontextfenster). Turi hat keine solchen Knöpfe (ChatGPT erst ab 13).
- Erklärtexte: Ein Gedanke pro Satz, Beispiele aus dem, was gerade zu sehen ist, und jeder Fachbegriff wird beim ersten Auftreten erklärt (siehe Konzept Phase 4).
- „Jede KI mit zwei Fragen einordnen“ (Station `ki`, `lab.axes`): Die Fragen stehen nummeriert über der Tabelle (`axes.q1`, `axes.q2`); Zeilenköpfe tragen die Farbe von Frage 1, Spaltenköpfe die von Frage 2 (`.qa`/`.qb`). So zeigt die Farbe, welche Frage wo beantwortet wird.
- Navigation: Oben steht immer die Zeile `.crumb` mit „⌂ Startseite“ (`startUrl()`, die Online-Startseite mit `?lang=`, damit der Link auch im Artefakt und in der heruntergeladenen Datei funktioniert) und „☰ Übersicht“; sie haftet beim Scrollen am oberen Rand. Darunter steht, wo man gerade ist: ohne Lernpfad „Station 3 von 24 · Training“ (`ui.station`), im Lernpfad „Training · Schritt 1 von 5“ (`ui.pathStep`). Turi hat „⌂ Startseite“ in der Sprachleiste (`ui.navStart`).
- Mehrere Übungen in einer Station: Jede weitere Übung (`.extra`, in der Station Training die Teile 2 und 3 und die Vertiefung) steht in einem eigenen „Ausprobieren“-Kasten (`fxSplit()` nach dem Binden der Station). Beim Scrollen bleibt der Kasten in der Bildschirmmitte kräftig, die anderen werden blass (`fxTick`, `.fx-dim`); Antippen macht einen blassen Kasten wieder kräftig. Die Trennung zeigt man so, nicht mit Erklärtext wie „hängt nicht von oben ab“. Neue Zusatzübungen deshalb als `.extra` anlegen.
- Neue Werkzeuge zuerst ohne KI: Jedes Werkzeug, das eine Erklärung benutzt (auch ein scheinbar einfaches wie eine Strichliste, ein Regler, eine Linie), wird zuerst an einem eigenen Beispiel ohne KI eingeführt und erst danach auf das Modell angewandt. Nie Unbekanntes mit Unbekanntem erklären.
- Nur ankündigen, was man sieht: Ein Text darf nur sagen „sieh zu, wie …“, wenn genau das sichtbar passiert. Vor dem Pull Request mit Bildschirmfoto prüfen.
- Erklärketten zuerst: Bevor eine Station neu gebaut oder deutlich umgeschrieben wird, die Kette aus kleinen Schritten aufschreiben (was die Lernenden vorher wissen, was danach). Pro Schritt höchstens ein neuer Gedanke; jeder Begriff hat etwas Sichtbares auf der Seite, an dem man ihn sieht (ein Regler, ein Balken, ein markierter Satz); Begriffe werden erklärt, bevor sie benutzt werden; keine Sprünge wie „Zählen → Gewicht“ ohne den Schritt dazwischen.
- Teach-back-Prüfung: Neue oder umgebaute Stationen, Labore und längere Erklärtexte prüft vor dem Pull Request ein eigener Agent in der Rolle einer Person mit wenig technischem Vorwissen (z. B. Verkäuferin, 48, Mathe war nie ihr Ding). Er bekommt nur, was auf der Seite steht (Text der Station auf dem Handy, Bildschirmfotos, Meldungen nach den Klicks), erklärt die Kette in eigenen Worten, bewertet jeden Schritt (verstanden/teilweise/nicht verstanden) und nennt Stolpersteine, unklare Wörter und Bedienprobleme. Stolpersteine beheben und erneut prüfen, bis jeder Schritt verstanden ist; jede Runde mit einem frischen Agenten, damit er die alte Fassung nicht kennt. Bleibt derselbe Schritt über mehrere Runden nur „teilweise“ verstanden, fehlt meist etwas zum Ausprobieren, kein besserer Text: dann das Experiment bauen (oder vorschlagen) statt weiter umzuformulieren. Zahlen in Meldungen müssen sich nachrechnen lassen. Das Ergebnis im Pull Request kurz nennen. Bei Turi spielt der Agent ein Kind im passenden Alter.
- Beobachtungsauftrag: Jede Übung hat drei Teile: Auftrag (was tun), Beobachtung (worauf achten) und Auflösung (was das bedeutet). Die Beobachtung steht als eigene Zeile direkt über den Knöpfen oder dem Regler, beginnt fett mit „Achte auf:“ (`look(text,id)`, Text `ui.lookKick`, Inhalt im Sprachpaket als `look`), hat höchstens 15 Wörter, keine Farbe und keinen Kasten und nennt etwas, das man auf dem Bildschirm sieht (eine Zeile, einen Balken, einen Regler, eine Zahl). Vor dem Einbau per Bildschirmfoto prüfen, dass die angekündigte Änderung zu sehen ist. Die Zeile steht im Sprachpaket am Objekt der Übung (`lab.look`, bei Zusatzteilen `land.look`, `img.look`, `deep.look`, `rate.look`, `save.look`, `wk.look`; in „Nachschlagen“ je Frage `items[].look`; `deep.look` und `rate.look` sind Funktionen, die das Wort bzw. den Punktnamen einsetzen) und wird im Template nur gezeigt, wenn es sie gibt. `pruefen.js` zählt die Zeilen je Station (`LOOK`) und prüft, dass jede direkt über einem Bedienelement steht, sichtbar ist und kurz bleibt (Deutsch höchstens 15 Wörter, andere Sprachen 20); neue Zeilen dort mitzählen. Konzept und Bestandsaufnahme: Konzeptseite „Beobachtungsaufträge in allen Stationen“. Turi bekommt die Beobachtung später als kleine Turi-Sprechblase direkt über dem Bedienelement („👀 Schau mal: …“).
- KI unter der Haube, offene Übungen: Verlässt man eine Station, in der nicht alle Übungen bedient wurden (`labUnits()`: jedes `.lab` mit Bedienelementen außerhalb einer Vertiefung; bedient = Klick oder Eingabe darin, `TRIED`), erscheint unten kurz ein Hinweis mit „↩ Zurück“ (`toast()`, `ui.skipNote`). Er blockiert nichts, verschwindet nach 7 Sekunden, kommt je Station nur einmal und nicht direkt nach „Zurück“. „Bilder aus Rauschen“ startet mit der Motivwahl; es gibt nur noch „Neu mit anderem Rauschen“.
- Rückmeldungen trennen, was sinnvoll war, von dem, was stimmt: „Antworten prüfen“ (`type:'check'`) zählt Warnzeichen (`bad` oder `warn`: richtige, aber genaue Zahl) und erfundene Aussagen getrennt (`result(w,W,f,b,x)`). Prozentzahlen, die keine Wahrheit messen, bekommen den Hinweis direkt daneben: In „Erfundene Antworten“ erklärt `barsNote` am höchsten Balken, dass die Zahl sagt, wie oft das Modell diese Antwort wählt, nicht wie wahr sie ist.
- KI unter der Haube unterscheidet drei Arten von Bedienelementen: Aktionen (`.btn`, Taste mit Schatten; `.primary` mit ▶
  für die Hauptaktion, `.ghost.undo` mit ↺ zum Zurücksetzen), Auswahlen (`seg()` mit `.opt`, flache Pillen mit Kreis,
  gewählt dunkel mit gefülltem Kreis, mit Beschriftung wie „Frage:“; auch Antworten in Spielen und im Quiz), und Schalter für an/aus (`tgl()`). Hinweise und Warnungen
  stehen in Kästen (`callout()`). Gruppen sind sauber ausgerichtet: Die Beschriftung einer Auswahl (`.seglbl`) steht in eigener Zeile;
  auf dem Handy (bis 600 px) steht jede Option und jeder Knopf einer `.row` in eigener Zeile in voller Breite, Auswahlen aus ganz kurzen
  Optionen (höchstens 3 Zeichen, `data-short`, z. B. Nummern) gleich breit in einer Zeile; auf Tablet und PC behalten Knöpfe ihre Breite.
  Gleichrangige Knöpfe einer Gruppe sind auf dem Handy immer gleich breit, keiner darf wichtiger wirken: das gilt auch für Antwortknöpfe im Quiz
  (`.row>button`), Prompt-Bausteine (`.parts`) und die Sprachwahl (zwei gleich breite Spalten). Turi macht es genauso (`.row`, `.presets`,
  `.probes`, `.amp`; kurze Wörter mit `data-short` und die Sprachwahl in zwei Spalten). Keine Gruppen in diesem Sinn: Wort-Chips auf Karten,
  Tokens eines Satzes, Stationsleiste. `pruefen.js` prüft auf dem Handy, dass alle Knöpfe einer Gruppe gleich breit sind (`gleichBreit`, Gruppen in `GRUPPEN`). Beim Tippen bleibt das angetippte Element an seiner Stelle (`hold()`), Ergebnisflächen
  haben reservierten Platz, damit nichts springt. Anzeigen (Schnipsel, Chips, Schichten) sind flach, ohne Kreis und
  ohne Schatten; Ergebnisse zu einer Auswahl stehen in einer beschrifteten Fläche (`.outbox`).
- Turi: In der Sprechblase steht zuerst das Lernziel (`ui.goals`, eins je Station außer der letzten). Station 1 beginnt mit „Was glaubst du?“ (`ui.myth`, vier Sätze als `[Text, wahr?, Erklärung]`), die letzte Station fragt dieselben Sätze noch einmal ab (Aufgabe) und vergleicht. Ab Station 3 steht oben „Weißt du noch?“ (`ui.recall`, je Station ein Eintrag oder `null`), unten eine Profi-Frage (`ui.pro`, `[Frage, Antwort]` oder `null`). Unter dem Lernziel steht die Schulfest-Mission (`ui.story`, ein Satz je Station, `ui.storyKick` mit Doppelpunkt). Die letzte Station verweist Kinder ab 12 auf den Lernpfad „Junge Forschende“ (`ui.bridge`). Die Antworten bleiben nur im Speicher der Seite.
- Turi zeigt keine Prozente (Kinder ab 9 kennen sie noch nicht): Der Test in Station 1 zählt („3× gelesen“, sonst `ui.trNever`), und der Satz darunter nennt das seltene Wort der gewählten Anfrage (`ui.trNoteN(n,w)`). Rate-Verteilungen stehen als Anzahl unter der Zeile `ui.of100` („Wenn man Turi 100-mal fragt …“, nicht „rät“, weil das Würfeln erst in Station 7 kommt; Zahl mit `ui.times`), Aufmerksamkeit als Punkte von 100 (`ui.attPts`). Auf dem Handy stehen Wort und Zahl über dem Balken, der Balken nutzt die volle Breite.
- Turi, Beispielsätze (`PRESETS`; für Kinder heißen sie „Satz“, nicht „Anfrage“): Sie stehen nicht im Seitenkopf, sondern als kleine Zeile „Dein Satz … · wechseln“ (`#anf`, `renderPresets()`) nur in den Stationen, deren Inhalt von ihr abhängt (`ANF_ST`). Nach dem Wechsel bestätigt eine Zeile direkt an der Stelle (`ui.anfDone`), oben in der Zeile oder unter „Probier auch die anderen Sätze“.
- Turi, Beobachtungsauftrag: `turiLook(text)` setzt einen kleinen Turi mit Sprechblase „👀 Schau mal:“ (`ui.lookKick`) direkt über das Bedienelement, zuerst an der Landkarte (`ui.mapLook`). Das Bild in „Wort für Wort“ startet mit der Motivwahl, dazu gibt es nur „Nochmal mit neuem Rauschen“.
- Turi unterscheidet ebenso streng: Aktionen sind `.btn` (Taste mit Schatten nach unten, `.primary` für die Hauptaktion),
  Auswahlen (eine von mehreren Möglichkeiten, auch Antworten in Spielen und im Quiz) sind `.preset` (runde Pille mit
  Kreis, gewählt gelb mit gefülltem Kreis, `aria-pressed`). Nur was man antippen kann, hat einen Schatten nach unten
  (auch antippbare Schnipsel und Landkarten-Wörter); Anzeigen und Ergebnisse (Schnipsel zum Ansehen, Steckbriefe,
  Regelkarten) sind flach. Ergebnisse, die zu einer Auswahl gehören, stehen in einer beschrifteten Fläche (`.result`).
- Startseite `index.html`: Im `<head>` steht der Meta-Tag `google-site-verification` (Bestätigung für die Google Search Console);
  er muss dauerhaft und unverändert bleiben.
- Startseite `index.html`: deutscher Text steht fest im HTML (funktioniert ohne JavaScript), die anderen Sprachen in
  `INDEX_LANG` (gleiche Schlüssel wie `.de`; Elemente mit `data-k` werden ersetzt). Die Knöpfe führen mit `?lang=` zur
  gewählten Sprache. „Welche Seite passt zu dir?“ (`#wiz`, nur mit JavaScript, Texte `wiz…`) empfiehlt nach Alter und Zeit eine Seite und einen Lernpfad. Neue oder umbenannte Seiten dort mit aufnehmen. Von dort führt ein Link zu `teachers.html`;
  deren Texte stehen je Sprache in `TEACH_LANG`, die Arbeitsblätter lassen sich einzeln drucken (`data-print`). Die Seiten verlinken sich gegenseitig über die
  Pages-Adresse.
- `README.md` beschreibt Zielgruppe, Inhalte und Benutzung beider Seiten, keine Versionshistorie. Bei neuen oder
  geänderten Stationen die Beschreibung dort anpassen.

## Lizenz

- © 2026 Karsten Leick. Programmcode: MIT (`LICENSE`), Inhalte: CC BY-SA 4.0 (`LICENSES/CC-BY-SA-4.0.txt`),
  Schriften: SIL OFL 1.1 (`LICENSES/OFL-1.1.txt`). Die Lizenzdateien nennen im Kopf beide Seiten; bei neuen oder
  umbenannten Seiten dort und im Release-Titel (`release.yml`) anpassen. Dateinamen der Seiten sind englisch. Der Lizenzkommentar steht direkt nach `<meta charset>` in der Seite.
- Die Credits-Zeile im Fußbereich (`ui.credits`) gibt es in allen sechs Sprachen; bei Änderungen alle anpassen.
- Neue Schriften, Bilder oder Bibliotheken nur mit verträglicher Lizenz einbetten und in `README.md` und `LICENSES/` nennen.

## Sprachen

- Beide Seiten gibt es auf Deutsch, Englisch, Französisch, Italienisch, Spanisch und Niederländisch. Alle Texte und alle
  sprachabhängigen Daten (Beispielsätze, Wortkarte, Lernstapel, Tokenizer-Regeln, Wahrscheinlichkeiten) stehen in
  den Blöcken `TURI_LANG.de`, `.en`, `.fr`, `.it`, `.es`, `.nl` (Turi) bzw. `HAUBE_LANG.de` usw. (KI unter der Haube).
  Der Programmcode im letzten `<script>` enthält keine Texte.
- KI unter der Haube, Zusatzteil `deep`: Das mehrdeutige Wort (`word`) ist das letzte Token jedes Satzes, `cue` zeigt auf
  Wörter davor, ein Satz zieht nach links (`side:-1`), einer nach rechts (`side:1`); das prüft `pruefen.js`.
- KI unter der Haube: Wortkarten-Koordinaten so wählen, dass sich die Wörter auch auf dem iPhone SE nicht überlappen
  (prüft `pruefen.js`), und jedes Rätsel in `riddles` (`calc`: A − B + C) muss genau auf ein Wort der Karte führen, auch
  mit der dritten Koordinate z. Wahrscheinlichkeiten in den Laboren
  `confidence` und `bias` ergeben je 100 %. Im Labor `tokens` vergleicht jede Sprache mit einer anderen (`other`).
- Jede Text- oder Inhaltsänderung in allen sechs Sprachen machen. Alle Pakete haben dieselben Schlüssel und gleich
  lange Listen (Fortschritt wird über Listenpositionen gespeichert und bleibt beim Sprachwechsel erhalten).
- Gewichte in `attw` und `bank[].w` beziehen sich auf die Tokens, die der Tokenizer der Sprache wirklich erzeugt.
  Das Doppelbedeutungs-Wort (`amb`) muss das letzte Token der `bank`-Sätze sein.
- Notrufnummern in `ui.help` sind länderspezifisch; bei Änderungen die Nummer prüfen.
- Französisch: vor ? ! : ; und innerhalb von « » ein geschütztes Leerzeichen (U+00A0) verwenden.
- Ausnahme: Der Hinweis für Vorschaufenster ohne JavaScript (`#nojs`, direkt am Anfang der Seite) steht fest im HTML,
  in allen sechs Sprachen untereinander. Er wird beim Programmstart entfernt. Ohne JavaScript ist nur er sichtbar.

## Änderungen einpflegen

- Änderungen direkt in `turi-explains-ai.html` bzw. `ai-under-the-hood.html` vornehmen; ein Commit pro zusammengehöriger Änderung mit aussagekräftiger
  Beschreibung auf Deutsch.
- Kommt eine Fassung aus einem Claude-Artefakt, die beim Veröffentlichen ergänzte Hülle entfernen (erste Zeile
  `<!doctype html><html><head>…<body>` und das abschließende `</body></html>`). Die Datei beginnt dann mit
  `<meta charset="utf-8">` und endet mit `</script>`.

## Prüfen

Vor jedem Push alle geänderten Seiten mit Playwright (vorinstalliert, `require('playwright')`) öffnen, durch alle
Stationen klicken und auf JavaScript-Fehler (`pageerror`) prüfen. Dabei prüfen, dass keine Anfrage ins Internet geht.
Die Seite muss auf dem iPad gut bedienbar sein: zusätzlich mit iPad-Emulation (`devices['iPad (gen 7)']` hoch,
`devices['iPad Pro 11 landscape']` quer) prüfen, dass nichts horizontal überläuft und Tippflächen mindestens 44 px hoch sind.
Hover-Effekte nur in `@media (hover:hover)`, Touch-Anpassungen in `@media (pointer:coarse)`.
Alle Sprachen prüfen: die Seite mit `?lang=de`, `?lang=en`, `?lang=fr`, `?lang=it`, `?lang=es`, `?lang=nl` öffnen und auf
Fehler, Überlauf und deutsche Textreste prüfen. Außerdem einmal mit `javaScriptEnabled:false` öffnen: Dann muss der
Hinweis `#nojs` sichtbar und die eigentliche Seite ausgeblendet sein.

Diese Prüfungen macht das Skript `.github/pruefung/pruefen.js` für alle Seiten einschließlich der Startseite und der Seite für Lehrkräfte (`node .github/pruefung/pruefen.js`,
Exit-Code 1 bei Problemen; `TURI_SPRACHEN=de,fr` und `TURI_SEITEN=turi`, `haube` oder `start` (Startseite und Lehrkräfte) für schnelle Proben). Bei KI unter
der Haube prüft es zusätzlich den PDF-Spickzettel und die Wortkarte. Die Prüfungen laufen gleichzeitig in so vielen Browser-Fenstern,
wie der Rechner Prozessorkerne hat (`TURI_PARALLEL=1` prüft nacheinander). Es prüft außerdem die Sprachpakete gegeneinander (Schlüssel,
Listenlängen, Gewichte, `amb`). Vor jedem Push ausführen; auf GitHub läuft es bei jedem Pull Request als Check
„Seite prüfen“ (`.github/workflows/pruefung.yml`). Neue Stationen oder Regeln dort mit aufnehmen. Was das Skript nicht
sieht (Aussehen, Verständlichkeit, Aufgaben-Ablauf), zusätzlich von Hand bzw. mit Screenshots prüfen.

## Releases

- Releases legt der Ablauf `.github/workflows/release.yml` an („Release erstellen“, `workflow_dispatch` mit dem Input
  `version` im Format `X.Y.Z`). Er setzt den Tag `vX.Y.Z` und hängt `turi-explains-ai.html` und
  `ai-under-the-hood.html` an; die Dateien heißen im Repository und im Release gleich. Ein Release enthält immer beide Seiten.
- Ablauf: `.github/release-notes.md` für die neue Version anpassen (Deutsch und Englisch, was ist neu) und die
  Versionsangabe `VERSION` und `STAND` in `turi-explains-ai.html`, `ai-under-the-hood.html` und `index.html` setzen
  (erscheint in der Fußzeile; die Prüfung meldet, wenn sie fehlt oder sich unterscheidet). Per Pull Request mergen, dann den
  Ablauf starten (`gh api -X POST repos/AnotherKarsten/turi-explains-ai/actions/workflows/release.yml/dispatches -f ref=main
  -f 'inputs[version]=X.Y.Z'`, oder Actions → „Release erstellen“ → Run workflow) und das Ergebnis prüfen.
- Versionsnummern: neue Stationen oder größere Inhalte → mittlere Stelle (1.1.0), Korrekturen → letzte Stelle (1.0.1).
- Nur auf ausdrücklichen Wunsch einen Release erstellen.

## Git-Ablauf

- Nach jedem Push automatisch einen Pull Request in `main` erstellen, ohne nachzufragen.
- Den Pull Request prüfen (Checks, Review-Kommentare, Mergebarkeit) und Fehler beheben. Gemergt wird nur, wenn der
  Check „Seite prüfen“ grün ist.
- Rulesets auf GitHub: `main` nur per Pull Request und nur mit Merge-Commit änderbar, kein Löschen, kein Force-Push
  („RulesetMain“); Release-Tags `v*` können nicht verschoben oder gelöscht werden („RulesetTag“).
- Ist alles in Ordnung, den Pull Request automatisch in `main` mergen (Merge-Commit, kein Squash).
- Keine Force-Pushes, keine umgeschriebene Historie auf GitHub.
- Nach dem Merge den Branch löschen (`git push origin --delete <branch>`), ohne nachzufragen. Lehnt die Sitzung das
  ab (HTTP 403), übernimmt das die GitHub-Einstellung „Automatically delete head branches“ des Repositorys.
- Nach dem Merge die veröffentlichten Claude-Artefakte auf den neuesten Stand bringen (Artifact-Tool, `url` angeben,
  damit der Link gleich bleibt): „Turi erklärt KI“ (https://claude.ai/artifact/1guaZGeT4azJK99MLM2iwU) mit `turi-explains-ai.html`,
  „KI unter der Haube“ (https://claude.ai/artifact/WZK9aGHNrd51eBWr6Qpdki) mit `ai-under-the-hood.html`.
