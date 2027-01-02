# Gestaltung: Texte, Übungen, Bedienung, Sprachen

Gilt für alle Lernseiten, sofern nicht anders angegeben. Besonderheiten stehen in [turi.md](turi.md), [haube.md](haube.md) und
[maschinenraum.md](maschinenraum.md).

## Erklärtexte

- Ein Gedanke pro Satz, mit Beispielen aus dem, was gerade zu sehen ist.
- Jeden Fachbegriff beim ersten Auftreten erklären, bevor er benutzt wird, und an etwas Sichtbarem zeigen (Regler, Balken, markierter Satz).
- **Erklärkette zuerst:** Vor dem Neubau oder größeren Umschreiben einer Station die kleinen Schritte aufschreiben: Was wissen
  die Lernenden vorher, was danach? Pro Schritt höchstens ein neuer Gedanke, keine Sprünge wie „Zählen → Gewicht“.
- **Neue Werkzeuge zuerst ohne KI:** Auch scheinbar Einfaches (Strichliste, Regler, Linie) zuerst an einem eigenen
  Alltagsbeispiel einführen, erst danach auf das Modell anwenden. Nie Unbekanntes mit Unbekanntem erklären.
- **Nur ankündigen, was man sieht:** „Sieh zu, wie …“ nur, wenn genau das sichtbar passiert. Mit Bildschirmfoto prüfen.
- **Kürzen heißt weniger auf einmal, nicht dichtere Sätze.** Wiederholungen und erklärende Zusatzwörter bleiben, wenn sie den Zusammenhang
  herstellen. Freiwilliges kommt in eine Klappe; ihr Titel sagt, was darin steht.
- **Bezüge auflösen:** Ein Satz, der auf etwas Früheres zurückgreift, sagt kurz, was es war, wo es vorkam und was es hier bedeutet.
- **Hilfsbegriffe** wie Regler, Adresse oder Landkarte: den Vergleich behalten, sagen, was er im Modell bedeutet und wo er hinkt, und ihn in späteren
  Stationen kurz auffrischen.
- **Grafik und Text gehören zusammen:** Dieselben Zahlen, Namen und Farben in beiden. Der Text sagt, wo in der Grafik etwas zu sehen ist, und eine Rechnung
  ist auch in der Grafik nachvollziehbar.
- **Feste Zahlen erklären:** Eine Zahl wie 2,72 nicht nur nennen, sondern sagen, woher sie kommt und warum sie gerade hier steht, gern in einer Klappe.
- An Erlebtes aus früheren Stationen anknüpfen. Beispielzahlen müssen hergeleitet sein und sich nachrechnen lassen.

## Übungen

Jede Übung hat drei Teile: **Auftrag** (was tun), **Beobachtung** (worauf achten) und **Auflösung** (was das bedeutet).

Die Beobachtung

- steht direkt über den Knöpfen oder dem Regler,
- hat höchstens 15 Wörter (andere Sprachen 20),
- nennt etwas, das auf dem Bildschirm zu sehen ist,
- sagt, wo das Ergebnis steht („oben“, „ganz unten“), wenn es nicht direkt darunter liegt.

In der Haube ist sie eine Zeile „Achte auf:“, bei Turi eine Sprechblase „👀 Schau mal:“. `pruefen.js` zählt sie je Station
(`LOOK`, `TURI_LOOK`) und prüft Platz, Sichtbarkeit und Länge; neue dort mitzählen.

Was „Test“ oder „Versuch“ heißt, braucht Frage, Vermutung, Durchführung und ein deutlich gezeigtes Ergebnis. Sonst ist es eine Information und heißt auch so.

Übungen mit Ablauf lassen sich Schritt für Schritt durchgehen. Läuft etwas von allein, dann langsam genug zum Mitlesen und mit Knopf zum Anhalten. Gehört vor die
Auflösung eine eigene Auswahl, ist sie ein nummerierter Schritt, und der Knopf zum Auflösen wird erst danach aktiv.

## Teach-back

Neue oder umgebaute Stationen, Übungen und längere Erklärtexte werden vor dem Pull Request auf Verständlichkeit geprüft.
Eine eigene KI-Instanz übernimmt die Rolle der Zielgruppe: für die Haube eine erwachsene Person ohne technisches Vorwissen,
für Turi ein Kind von etwa 9 Jahren.

1. Sie bekommt nur, was auf der Seite steht: Text der Station auf dem Handy, Bildschirmfotos, Meldungen nach den Klicks.
2. Sie erklärt die Kette in eigenen Worten, bewertet jeden Schritt (verstanden, teilweise, nicht verstanden) und nennt
   Stolpersteine, unklare Wörter und Bedienprobleme.
3. Stolpersteine beheben und bei Bedarf mit einer frischen Instanz wiederholen, die die alte Fassung nicht kennt.

Aufhören, sobald die Kernschritte verstanden sind und die Zahlen nachgerechnet werden, spätestens nach drei bis vier Runden.
Bleibt ein Schritt mehrfach nur teilweise verstanden, fehlt meist etwas zum Ausprobieren, kein besserer Text. Ergebnis und
offene Punkte stehen im Pull Request, mit dem Hinweis, dass eine KI die Testperson gespielt hat.

## Bedienelemente

| Art | Haube | Turi | Aussehen |
|---|---|---|---|
| Aktion | `.btn`, `.primary` (mit ▶), `.ghost.undo` (mit ↺) | `.btn`, `.primary` | Taste mit Schatten nach unten |
| Auswahl, auch Antworten im Quiz | `seg()` mit `.opt` | `.preset`, `aria-pressed` | Pille mit Kreis, gewählt gefüllt |
| Schalter an/aus | `tgl()` | – | Schalter |

- Auswahlen sind in der Haube flach und gewählt dunkel, bei Turi gewählt gelb. Nur Antippbares hat bei Turi einen Schatten
  nach unten (auch antippbare Schnipsel und Landkarten-Wörter). Anzeigen und Ergebnisse sind auf beiden Seiten flach.
- Ergebnisse einer Auswahl stehen in einer beschrifteten Fläche (Haube `.outbox`, Turi `.result`), Hinweise und Warnungen der Haube
  in Kästen (`callout()`).
- Die Beschriftung einer Auswahl (`.seglbl`) steht in der Haube in eigener Zeile.
- Hover-Effekte nur in `@media (hover:hover)`, Touch-Anpassungen in `@media (pointer:coarse)`.

### Auf dem Handy

- Gleichrangige Knöpfe einer Gruppe sind gleich breit, damit keiner wichtiger wirkt: bis 600 px je Knopf eine eigene Zeile in voller
  Breite. Ganz kurze Optionen (`data-short`) stehen gleich breit in einer Zeile, die Sprachwahl in zwei Spalten. Das gilt auch für
  `.row>button` und `.parts` (Haube) sowie `.row`, `.presets`, `.probes` und `.amp` (Turi). Auf Tablet und PC behalten Knöpfe ihre Breite.
  Keine Gruppen in diesem Sinn sind Wort-Chips auf Karten, Tokens eines Satzes und die Stationsleiste. `pruefen.js` prüft das
  (`gleichBreit`, `GRUPPEN`).
- Bedienelement und Ergebnis passen zusammen auf den Bildschirm (`NAH`, `TURI_NAH` in `pruefen.js`). Auf GitHub fallen die Schriften
  breiter aus (bis zu 80 px mehr Höhe). Knappe Paare deshalb lokal mit `*{font-family:"DejaVu Sans" !important}` nachmessen und Luft lassen.
- Nichts springt: Das angetippte Element bleibt an seiner Stelle (Haube `hold()`), Ergebnisflächen haben reservierten Platz.

## Aus- und Einblenden

Beim Scrollen ist die Übung in der Bildschirmmitte kräftig, die anderen sind blass (`fxTick()`, `.fx-dim`). Das trennt Übungen
sichtbar und ersetzt Erklärtext. Der Wechsel bleibt ruhig:

- Abschnitte unter 60 % der Bildschirmhöhe kommen zum niedrigeren Nachbarn (`fxMerge()`, `FX_MIN`). Bei nur einer Gruppe wird nichts blass.
- Gewechselt wird erst, wenn die Leselinie 10 % der Höhe in der nächsten Gruppe liegt (`FX_RAND`) und dort 150 ms bleibt (`FX_RUHE`).
- Überfahren mit der Maus wirkt nach 0,4 Sekunden, Antippen macht eine blasse Übung wieder kräftig.
- Die Gruppen bleiben gleich, solange die Station offen ist. `pruefen.js` prüft, dass jede genau einmal kräftig wird.

## Sprachen

- Alle Texte und sprachabhängigen Daten (Beispielsätze, Wortkarte, Lernstapel, Tokenizer-Regeln, Wahrscheinlichkeiten) stehen in
  `TURI_LANG.de` usw. bzw. `HAUBE_LANG.de` usw. Der Programmcode im letzten `<script>` enthält keine Texte.
- Alle Pakete haben dieselben Schlüssel und gleich lange Listen. Der Fortschritt wird über Listenpositionen gespeichert und bleibt
  so beim Sprachwechsel erhalten.
- Gewichte in `attw` und `bank[].w` beziehen sich auf die Tokens, die der Tokenizer der Sprache wirklich erzeugt. Das mehrdeutige
  Wort (`amb`) ist das letzte Token der `bank`-Sätze.
- Notrufnummern in `ui.help` sind länderspezifisch; bei Änderungen die Nummer prüfen.
- Französisch: geschütztes Leerzeichen (U+00A0) vor ? ! : ; und innerhalb von « ».
- Ausnahme: Der Hinweis für Vorschaufenster ohne JavaScript (`#nojs`, am Anfang der Seite) steht in allen sechs Sprachen fest im HTML
  und wird beim Programmstart entfernt.
