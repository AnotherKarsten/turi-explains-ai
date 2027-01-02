# Turi erklärt KI · KI unter der Haube

**Wie denkt eigentlich ein Sprachmodell?** Dieses Repository enthält zwei interaktive Lernseiten, die erklären, wie
KI-Chats wie ChatGPT oder Claude funktionieren und wie man sie klug und sicher benutzt. Beide sind jeweils eine
einzelne HTML-Datei. Sie laufen in jedem aktuellen Browser, auf Computer, Tablet und Handy, ganz ohne Installation,
Anmeldung oder Internetverbindung.

**Direkt ausprobieren:** https://anotherkarsten.github.io/turi-explains-ai/ (Startseite mit beiden Lernseiten)

## Welche Fassung passt?

| | **Turi erklärt KI** | **KI unter der Haube** |
|---|---|---|
| Für wen | Kinder ab etwa 9 Jahren, Schulklassen, Familien | Jugendliche ab etwa 14 Jahren und Erwachsene, Fortbildungen, Teams |
| Ton | Spielerisch, mit dem Roboter Turi als Begleiter | Spielerisch, aber sachlich und genauer, mit Fachbegriffen zum Aufklappen |
| Inhalt | 11 Stationen mit Aufgaben, Quiz und Urkunde | 24 Experimente in vier Teilen, Quiz, Spickzettel und Teilnahmebescheinigung als PDF |
| Datei | [`turi-explains-ai.html`](turi-explains-ai.html) | [`ai-under-the-hood.html`](ai-under-the-hood.html) |

Beide Fassungen gibt es auf Deutsch, Englisch, Französisch, Italienisch, Spanisch und Niederländisch. Sie haben das
gleiche Aussehen und verweisen im Fußbereich aufeinander (Link auf die veröffentlichte Seite), sind aber unabhängig
voneinander nutzbar. Die Startseite [`index.html`](index.html) stellt beide vor und führt in der gewählten Sprache
zur passenden Fassung. Für Lehrkräfte gibt es dazu [`teachers.html`](teachers.html) mit Stundenverläufen,
Gesprächsimpulsen und zwei Arbeitsblättern zum Ausdrucken.

---

## Turi erklärt KI (für Kinder)

Turi, ein kleiner Roboter, nimmt Kinder mit auf eine Reise ins Innere einer KI. Statt Fachbegriffen gibt es Schnipsel,
Knöpfe, eine Landkarte der Wörter und einen Würfel. Und am Ende die wichtigste Frage: Wie benutze ich KI klug und sicher?
Turi ist nach Alan Turing benannt, einem der Väter der Informatik und Vordenker der künstlichen Intelligenz.

### Für wen ist Turi?

- **Kinder ab etwa 9 Jahren**, die wissen wollen, was hinter KI-Chats steckt. Die Texte sind kurz, die Sprache ist
  einfach, und überall darf ausprobiert werden.
- **Lehrkräfte** für Medienbildung, Informatik oder Projekttage: Je nach Tempo dauert ein Durchgang etwa eine
  Schulstunde; mit allen Aufgaben und Gesprächen in der Klasse auch länger.
- **Eltern**, die mit ihren Kindern über KI sprechen möchten, und **neugierige Erwachsene**, die einen anschaulichen
  Einstieg suchen.

### Was Turi erklärt

Die Kinder begleiten einen Satz durch elf Stationen, so wie er auch durch ein echtes Sprachmodell läuft:

| Station | Worum es geht |
|---|---|
| 1. Training | Die Kinder drehen zuerst selbst an „Knöpfen“ und sehen, wie Balken wachsen und Turi sogar „Der Himmel ist Käse!“ sagt. Dann liest Turi Sätze, deckt Wörter ab, rät, und der Knopf des richtigen Wortes dreht auf. Zum Schluss fragen sie ihn ab. Danach geben Menschen den Feinschliff. |
| 2. Schnipsel | Die Kinder schneiden ihren Satz selbst mit der Schere in Tokens, in einer Werkstatt auch eigene Sätze. |
| 3. Zahlen | Jeder Schnipsel hat eine Nummer; für den Computer wird die Frage zur Zahlenreihe. |
| 4. Landkarte | Wörter liegen auf einer Bedeutungs-Landkarte. „Nur Nummern“ gegen „Mit Landkarte“ zeigt mit Punkten, wozu: Was Turi in Station 1 über Hunde gelesen hat, guckt er bei den Katzen ab. Koordinaten, Nachbarn und ein „Steckbrief“ zeigen, warum ein Modell Tausende Zahlen pro Wort braucht. |
| 5. Aufmerksamkeit | Tokens schauen, welche anderen Wörter wichtig sind, und warum die Reihenfolge zählt („Hund beißt Mann“). |
| 6. Kontext | Ein Wort mit zwei Bedeutungen, Vorhersagen, die sich mit einem Wort ändern, und das Kontextfenster als Kurzzeit-Gedächtnis. |
| 7. Raten | Das nächste Wort wird gewürfelt; ein Kreativitäts-Regler (Temperatur) macht die KI vorsichtig oder wild. |
| 8. Wort für Wort | Die Antwort entsteht Schritt für Schritt bis zum [ENDE]. Dazu: Wie malt eine KI Bilder? Ein Bild entsteht Schritt für Schritt aus Rauschen, mit neuem Rauschen jedes Mal etwas anders. |
| 9. Nachschlagen | Werkzeuge: Suchen statt raten, Taschenrechner statt Kopfrechnen, erst nachdenken, dann antworten. |
| 10. Clever mit KI | Wo überall KI drinsteckt (Sortierspiel: keine KI, KI, die erkennt, KI, die Neues macht), Stärken und Schwächen, Halluzinieren, Missbrauch wie Deepfakes, „Glauben oder nachprüfen?“ (Sätze einer KI-Antwort einschätzen), „Warum sagt die KI manchmal Nein?“ (Leitplanken, kindgerecht), ein Ampel-Spiel mit Alltagssituationen (auch: KI-Bilder kennzeichnen, Hausaufgaben, Fotos von anderen) und Turis Regeln. |
| 11. Geschafft! | Zusammenfassung, Quiz und eine Abschluss-Urkunde. |

Drei Beispielsätze („Der Himmel ist …“, „Was ist die Hauptstadt von Frankreich?“, „Hunde sind die besten …“)
zeigen jeweils andere Seiten des Modells. Alle Zahlen und Wahrscheinlichkeiten sind zur Veranschaulichung vereinfacht.

### So lernt man mit Turi

- **Ohne Prozentrechnung:** Turi zeigt, wie oft etwas vorkommt, als Zählen („3× gelesen“) oder als „59-mal“, wenn man Turi 100-mal fragt.
- **Mitmachen statt lesen:** An jeder Station gibt es Aufgaben, die mit Schildern („🎯 Aufgabe 1“) direkt an der
  passenden Stelle markiert sind. Ein Knopf in der unteren Leiste zeigt den Fortschritt und springt zur nächsten
  offenen Aufgabe; sie bleibt farbig markiert, bis sie erledigt ist.
- **Rückmeldung ohne Druck:** Wer weiterklickt, bevor alles erledigt ist, bekommt einen freundlichen Hinweis in der
  Bildmitte, darf aber trotzdem weiter.
- **Belohnung:** Sind alle Aufgaben aller Stationen geschafft, gibt es ein Abschluss-Fenster mit Auswertung.
- **Ziel vorweg:** In jeder Sprechblase steht zuerst, was man an der Station lernt („Hier lernst du …“).
- **Vorher und nachher:** Zu Beginn fragt Turi vier Sätze ab („Was glaubst du?“), am Ende dieselben noch einmal, mit Auflösung und Vergleich.
- **Weißt du noch?** Ab Station 3 steht oben eine kurze Frage zu einer früheren Station; Wiederholen hilft beim Behalten.
- **Profi-Frage:** Für Schnelle gibt es an jeder Station eine Zusatzfrage mit Lösung zum Aufdecken; am Ende zeigt Turi Kindern ab 12 den Weg zu „KI unter der Haube“.
- **Schulfest-Mission:** Eine kleine Geschichte zieht sich durch alle Stationen: Turi soll beim Schulfest die Fragen der Gäste beantworten.
- **Vorlesen:** Turis Sprechblase lässt sich mit der Stimme des Browsers vorlesen (wenn das Gerät Stimmen hat).
- **Tablet-tauglich:** große Tippflächen, eindeutige Knöpfe, auf dem iPad im Hoch- und Querformat getestet.

### Tipps für Lehrkräfte und Eltern

- Kinder zu zweit arbeiten lassen und an jeder Station kurz erzählen lassen, was sie entdeckt haben.
- Die Station „Clever mit KI“ eignet sich gut als Gesprächsanlass: Wann würdet ihr einer KI vertrauen, wann nicht?
- Mit allen drei Beispielsätzen arbeiten; sie zeigen unterschiedliche Effekte.
- In der Station „Clever mit KI“ steht ein Hilfetelefon für Kinder, passend zur Sprache: Nummer gegen Kummer 116 111 (Deutschland),
  Childline 0800 1111 (Vereinigtes Königreich) und 116 111 in vielen europäischen Ländern, 3018 und 119 (Frankreich),
  Telefono Azzurro 19696 (Italien), Fundación ANAR 900 20 20 10 (Spanien), De Kindertelefoon 0800-0432 (Niederlande).
  Stand der Prüfung: November 2026.

---

## KI unter der Haube (für Jugendliche und Erwachsene)

Die Fassung für Erwachsene zeigt in 24 Experimenten, was zwischen einer Frage und der Antwort passiert, und was das für
Alltag und Beruf bedeutet. Der Ton ist locker (Du-Form), die Inhalte gehen tiefer als bei Turi, und wer noch mehr wissen
will, klappt bei jeder Station „Unter der Haube“ auf.

### Für wen?

- **Jugendliche ab etwa 14 Jahren und Erwachsene**, die verstehen wollen, wie KI-Chats arbeiten, ohne Vorwissen.
- **Fortbildungen, Teams und Volkshochschulen:** Jede Station steht für sich und dauert etwa 3 bis 5 Minuten. Man kann
  die ganze Seite durcharbeiten (etwa 45 bis 60 Minuten) oder einzelne Stationen als Gesprächsanlass nehmen.
- **Lehrkräfte**, die sich selbst einarbeiten oder die Oberstufe unterrichten.

### Was erklärt wird

| Station | Leitfrage | Zum Ausprobieren |
|---|---|---|
| **Teil 1: Das große Bild** | | |
| 1. Was ist KI? | Was ist KI überhaupt, und wo gehört ein Chatbot hin? | Zehn Alltagsbeispiele in die Kreise KI, maschinelles Lernen, Deep Learning und generative KI (oder „keine KI“) sortieren; zu jeder Antwort steht der Weg durch die Kreise. Dazu drei Stufen (Spezialist, allgemeine KI, Bewusstsein) und zum Aufklappen weitere Einsatzgebiete und eine kurze Zeitleiste von 1956 bis heute. |
| 2. Bilder aus Rauschen | Wie malt eine KI ein Bild nach einer Beschreibung? | Zusehen, wie ein Bild Schritt für Schritt aus zufälligem Rauschen entsteht; mit anderem Startrauschen entsteht zur gleichen Beschreibung ein anderes Bild, das vorige bleibt zum Vergleich stehen. |
| **Teil 2: So funktioniert ein Sprachmodell** | | |
| 3. Training | Wie lernt ein Sprachmodell aus Text? | Eine Erklärkette in zwei Stufen: Erst wird die Strichliste ohne KI eingeführt (Begrüßungen „Guten …“ zählen, mit echten Strichen und Fünferbündeln), dann führt das Mini-Modell dieselbe Strichliste für Sätze (Rechnung „2 von 4 = 50 %“). Dann ersetzt ein Regler (ein Gewicht) die Strichliste, weil die Strichliste zu einem ganzen Satzanfang gehört und bei einem neuen Anfang leer ist, ein Regler aber zu einem einzelnen Wort. Den Regler zum Ausprobieren schiebt man selbst und sieht, dass die Balken genau seiner Stellung folgen. Den Regler im Training schieben die Sätze: Jeder rückt ihn um ein Fünftel dessen, was bis 100 % fehlte (im Bild gelb, das Fünftel als Pfeil, mit nachrechenbarer Meldung). Dann folgt ein Test mit dem nie gelesenen Anfang „Der Himmel war …“: Man liest die Sätze, vermutet und startet den Test. Die Strichliste hat keine Antwort, der Regler schon. Wer mehr wissen will, klappt die Vertiefung auf: In Durchgängen mit drei Schrittweiten (Zehntel, Fünftel, Hälfte) pendeln alle Kurven um 80 %, mit einer Probe-Stellung rechnet man nach, warum (bei 80 % schieben die vier „blau“-Sätze zusammen genauso weit nach rechts wie der „grau“-Satz nach links), und eine drehbare 3D-Landschaft zeigt zwei Regler zugleich. Am Ende steht, was das später beim Antworten bedeutet. Die Station wurde in fünf Teach-back-Runden geprüft, in denen eine KI eine Person ohne technisches Vorwissen spielte, und nachgebessert. |
| 4. Tokens | Warum zählt die KI in Tokens, und warum kostet Deutsch mehr? | Eigenen Text zerlegen; bei vier Satzpaaren schätzen, welche Sprache mehr Tokens braucht; dazu „Und Bilder?“: ein Bild in Kacheln zerlegen und sehen, wie viele Tokens es kostet. |
| 5. Wortkarte | Wie kann eine Maschine mit Bedeutung rechnen? | Himmel, Meer, Kaffee und Tee haben je einen eigenen Regler und liegen auf einer Linie. Beim Lesen rücken Himmel und Meer von allein zusammen, und nach „Der Himmel ist blau“ erwartet das Modell „blau“ auch beim Meer, beim Tee aber nicht; eine mitzählende Strichliste daneben hat beim Meer nie „blau“. Danach Nachbarn auf einer Bedeutungskarte, die sich auch in 3D drehen lässt, und zwei Analogie-Rätsel („Mann verhält sich zu Frau wie König zu …?“), gelöst mit Pfeilen auf der Karte. |
| 6. Aufmerksamkeit | Woher weiß das Modell, worauf sich ein Wort bezieht? | Sehen, worauf „sie“ oder „er“ im Satz schaut, und Schritt für Schritt nachrechnen, wie aus dem Vergleich der Wörter Anteile in Prozent werden; mit einem Schalter „Ohne Aufmerksamkeit“ zum Vergleich und einer kurzen Geschichte, warum das ein Durchbruch war; dazu „Schicht für Schicht“: Ein mehrdeutiges Wort („Bank“) findet über die Schichten eines Transformers seine Bedeutung, Schicht für Schicht zum Weiterklicken. |
| 7. Kontextfenster | Warum vergisst die KI, was am Anfang stand? | Das Fenster Schritt für Schritt verkleinern und zusehen, wie die Zusammenfassung des Chats immer mehr Erfundenes enthält; dazu „Lernt die KI aus unserem Gespräch?“: Mit und ohne Gedächtnisfunktion sehen, dass sich das Modell nicht ändert, sondern nur eine Notiz ins Kontextfenster kommt; dazu „Wenn der Chat zu lang wird“: drei Wege mit Vor- und Nachteilen und eine Übergabe-Notiz für einen neuen Chat oder eine andere KI. |
| 8. Zufall | Warum bekommt dieselbe Frage zwei Antworten? | Temperaturregler, zehn Fortsetzungen eines Betreffs würfeln, passende Einstellung wählen; dazu, wo du die Temperatur selbst beeinflussen kannst und wo nicht. |
| 9. Erfundene Antworten | Warum erfindet die KI Dinge und klingt dabei so sicher? | Bekannte, knifflige und Nischenfragen; die Wahrscheinlichkeiten im Inneren sind immer sichtbar. |
| 10. Nachschlagen | Wie wird eine KI verlässlicher? | Raten oder nachschlagen, rechnen, Schritt für Schritt denken. |
| **Teil 3: Klug damit arbeiten** | | |
| 11. Wofür KI taugt | Wofür ist ein Sprachmodell gut geeignet, und wofür nicht? | Sechs Aufgaben einordnen: gut geeignet, nur mit Prüfung, lieber nicht. |
| 12. Gut fragen | Wie fragt man so, dass etwas Brauchbares herauskommt? | Bausteine in beliebiger Reihenfolge ein- und ausschalten; dazu „Nachfragen statt neu fragen“: eine steife Einladung wird in drei Nachfragen gut. |
| 13. Antworten prüfen | Wie prüfst du, ob eine KI-Antwort stimmt? | In einer KI-Antwort die Aussagen markieren, die man nachprüfen würde, und auflösen, welche erfunden waren. |
| 14. Die KI gibt dir recht | Warum stimmt dir die KI so gern zu? | Dieselbe Idee suggestiv, neutral und kritisch erfragen und die Antworten vergleichen; dazu selbst wie im Feinschliff bewerten und sehen, wie Zustimmung das Modell zum Schmeicheln bringt. |
| 15. KI als Freund? | Kann eine KI ein Freund sein? | Dieselbe Nachricht an eine auf Bindung getrimmte und an eine ehrliche KI; dazu Warnzeichen, wann es zu viel wird, und wo es Hilfe gibt. |
| 16. Lernen mit KI | Hilft dir die KI beim Lernen, oder nimmt sie es dir ab? | Abnehmen lassen, abfragen lassen oder erklären lassen: drei Aufträge im Vergleich. |
| 17. KI-Texte erkennen? | Kann man erkennen, ob ein Text von einer KI stammt? | Bei fünf kurzen Texten schätzen, ob ein Mensch oder eine KI schrieb, und sehen, wo ein Detektor falsch liegt (einfache Sätze, bekannte Gesetzestexte, umgeschriebene KI-Texte). |
| 18. Vorurteile | Hat eine KI Vorurteile? | Welche Vornamen das Modell für einen Beruf erwartet, vor und nach dem Ausgleich, und warum Verzerrungen in der Praxis schaden. |
| 19. Energie | Wie viel Energie kostet eine Antwort? | Den eigenen KI-Alltag abschätzen: zuerst Wattstunden und Milliliter Wasser, danach Vergleiche mit Handy-Ladungen, LED-Lampe, Esslöffeln Wasser und Haushaltsstrom; dazu „Warum lange Chats teurer werden“ (ein langer Chat gegen einen Chat je Thema) und eine Spar-Liste nach Wirkung. |
| 20. Was in den Chat darf | Was darf in den Chat, und was nicht? | Ampel-Spiel mit sechs Situationen aus Beruf und Alltag. |
| 21. Urheberrecht | Darf ich KI-Texte und KI-Bilder einfach verwenden? | Ampel-Spiel mit sieben Situationen rund um Schutz, Kennzeichnung und fremde Werke; keine Rechtsberatung. |
| 22. Leitplanken | Wer passt auf, dass eine KI nichts Gefährliches tut, und wie gut klappt das? | Sieben Anfragen durch fünf Schutzschichten schicken (Eingangsfilter, Modell, Regeln des Anbieters, Werkzeug-Rechte, Ausgangsfilter): vorher schätzen, dann sehen, wo sie hängen bleiben, was zu streng gestoppt wird und was durchrutscht. |
| 23. KI-Agenten | Was ändert sich, wenn die KI handelt? | Entscheiden, welche Schritte ein Agent nur mit Freigabe tun darf; dazu Tipps und eine Prompt-Vorlage, damit die KI vorher fragt, und warum eine Anweisung im Prompt keine echte Sperre ist. |
| **Teil 4: Ausblick** | | |
| 24. Agenten im Team | Was passiert, wenn mehrere KI-Agenten zusammenarbeiten? | Fünf Agenten bereiten ein Kundenmeeting vor; pro Rolle einstellen, ob man freigibt, zuschaut oder nur das Ergebnis bekommt, und sehen, welche Fehler entdeckt werden. Dazu, was gilt, wenn ein Agent per Stimme an einem Meeting teilnimmt (Stand 2026). |

Zum Schluss zeigt „Der Weg deiner Frage“ alle Schritte vom Text zur Antwort noch einmal als Kette (jeder Schritt
führt zur passenden Station). Darunter stehen fünf Teile zum Aufklappen: die Auflösung des Mythos-Checks, der Fall aus deiner Woche, ein Quiz
mit zwölf Fragen, ein **Spickzettel als PDF** (eine A4-Seite mit den wichtigsten Regeln und einer Vorlage für gute Anfragen), den die Seite
selbst erzeugt, und eine **Teilnahmebescheinigung als PDF**. Sie listet die angesehenen Stationen, das Quiz-Ergebnis und den Mythos-Check auf;
der Name darauf ist freiwillig und wird nicht gespeichert.

### So lernt man mit der Seite

- **Mythos oder Fakt?** Vor der ersten Station entscheidet man bei sechs Aussagen; die Auflösung mit Vergleich steht auf der Abschlussseite.
- **Ziel vorweg:** Unter jeder Leitfrage steht, was man danach weiß.
- **Weitermachen:** Am Ende jeder Station steht eine Klappe mit allem Freiwilligen: eine Frage zum Weiterdenken, eine Profi-Aufgabe und an acht Stationen ein Versuch mit einer echten KI.
- **Profi-Aufgabe:** Jede Station bietet eine freiwillige Knobelaufgabe; eine Lösungsidee lässt sich aufklappen.
- **Mit echter KI ausprobieren:** An acht Stationen gibt es einen Prompt zum Kopieren und einen Beobachtungsauftrag für eine KI, die man nutzen darf; Knöpfe öffnen ihn direkt in ChatGPT oder in der Google-Suche (erst nach dem Klick geht der Text dorthin).
- **Der Fall:** Ein durchgehender Fall begleitet alle vier Teile: deine Woche im Team von Jana beim Projekt „Leuchtturm“. Auf der Abschlussseite entscheidet man sechs Situationen aus dieser Woche, jede mit Link zur passenden Station.
- **KI-Werkstatt:** In der Station „Wofür KI taugt“ liefert die KI zu fünf Alltagsaufgaben (Zusammenfassen, Übersetzen, Lernplan, Text überarbeiten, Rundbrief aus Stichpunkten) ein Ergebnis; man findet den Satz, der geprüft werden muss, und lernt den passenden Prüfschritt.
- **Weißt du noch?** Etwa jede zweite Station beginnt mit einer kurzen Frage zu einer früheren Station, mit Link dorthin bei falscher Antwort.
- **Zum Nachlesen:** Baut eine Station auf einer früheren auf, erinnert ein Kasten am Anfang kurz daran, worum es dort ging, mit Link dorthin.
- **Ausprobieren:** Jede Station hat ein Labor zum Anfassen, mit Rückmeldung zu jeder Entscheidung.
- **Erst ausprobieren, dann lesen:** Vor dem Labor steht nur ein kurzer Einstieg, die Erklärung folgt danach unter „Was dahintersteckt“.
- **Lernpfade:** Auf der Übersicht stehen vier Wege zur Wahl: „Das Wichtigste“ (etwa 25 Minuten), „Wie es funktioniert“ und „Klug damit arbeiten“ (je etwa 30 Minuten) und „Junge Forschende“ für 12- bis 13-Jährige (etwa 25 Minuten). Die Startseite empfiehlt nach zwei Fragen (Alter, Zeit) die passende Seite und den Lernpfad. Zurück und Weiter führen dann durch die Stationen des Pfads.
- **Tiefe nach Wahl:** „Unter der Haube“ erklärt die Fachbegriffe (zum Beispiel Embedding, Softmax, RAG,
  Prompt-Injection). Wer es eilig hat, lässt die Klappe zu.
- **Praxis:** Jede Station endet mit „Im Alltag heißt das“, zwei konkreten Regeln für Beruf und Privatleben.
  Danach folgt ein Merksatz („Das nimmst du mit“).
- **Erst schätzen:** Bei einigen Stationen gibt man vor dem Experiment eine Schätzung ab; die Auflösung steht darunter.
- **Quiz mit Wiederholung:** Bei einer falschen Antwort führt ein Link zur passenden Station, und falsche Fragen lassen sich noch einmal versuchen.
- **Übersicht und freie Reihenfolge:** Die Startseite zeigt alle Stationen als Karten. Jede Station hat eine eigene
  Seite mit Nummernleiste, Zurück und Weiter; besuchte Stationen sind markiert. Quiz und Spickzettel stehen auf der
  Abschlussseite. Einzelne Stationen lassen sich direkt verlinken, zum Beispiel `ai-under-the-hood.html#energie`.

---

## Für Lehrkräfte

Die Seite [`teachers.html`](teachers.html) (auch über die Startseite erreichbar) hilft beim Einsatz im Unterricht:
je ein Stundenverlauf für Turi (ab etwa 9 Jahren) und für KI unter der Haube (ab etwa 14 Jahren), Gesprächsimpulse,
Tipps zur Durchführung und zwei Arbeitsblätter, die sich einzeln auf je eine A4-Seite ausdrucken lassen: mit Feldern für
Name, Klasse und Datum, der passenden Station zu jeder Frage, einem Merkkasten sowie der Adresse und einem QR-Code der Lernseite. Sie gibt es
in denselben sechs Sprachen.

---

## Sprachen

Beide Seiten gibt es auf Deutsch, Englisch, Französisch, Italienisch, Spanisch und Niederländisch, jeweils mit eigenen
Beispielen. Die Sprache lässt sich oben auf der Seite umschalten, wird gemerkt und kann per Link vorgewählt werden,
zum Beispiel `turi-explains-ai.html?lang=fr` oder `ai-under-the-hood.html?lang=en`.

## Benutzen

- **Online:** https://anotherkarsten.github.io/turi-explains-ai/ im Browser öffnen (Safari, Chrome, Firefox, Edge) und die passende Fassung wählen. Der Link
  lässt sich einfach weitergeben, auch direkt auf eine Fassung, zum Beispiel `https://anotherkarsten.github.io/turi-explains-ai/ai-under-the-hood.html?lang=en`.
- **Offline:** Die neueste Fassung unter [Releases](https://github.com/AnotherKarsten/turi-explains-ai/releases/latest)
  herunterladen: `turi-explains-ai.html` für Kinder, `ai-under-the-hood.html` für Erwachsene, und die Datei mit einem
  Browser öffnen. Es wird nichts installiert und nichts nachgeladen.

Die Webseite wird mit GitHub Pages direkt aus dem Branch `main` veröffentlicht (`index.html` als Startseite,
`.nojekyll` schaltet die Umwandlung durch Jekyll ab).

Hinweis: In Vorschaufenstern, etwa aus einem Mailprogramm oder der Dateien-App auf dem iPad, läuft kein JavaScript.
Die Seiten zeigen dann eine Erklärung, wie man die Datei im richtigen Browser öffnet.

## Auffindbarkeit

Damit Suchmaschinen und Link-Vorschauen die Seiten gut darstellen, hat jede Seite:

- einen Titel und eine Beschreibung mit üblichen Suchbegriffen, je Sprache passend;
- Verweise auf alle sechs Sprachfassungen (`?lang=de` bis `?lang=nl`);
- ein Vorschaubild für geteilte Links (`share-turi.png`, `share-haube.png`, `share-start.png`);
- Angaben als Lernmaterial (Zielgruppe, Sprachen, kostenlos, Lizenz) im Format JSON-LD.

`sitemap.xml` führt alle Seiten mit ihren Sprachfassungen. Sie wird in der Google Search Console unter
https://anotherkarsten.github.io/turi-explains-ai/sitemap.xml eingereicht. Die Vorschau-Angaben laden nichts aus dem
Internet; sie werden nur gelesen, wenn jemand einen Link teilt.

## Datenschutz

Beide Seiten laden nichts aus dem Internet (auch keine Schriften), setzen keine Cookies und haben kein Tracking. Im
Browser (`localStorage`) werden nur die gewählte Sprache und bei „KI unter der Haube“ die besuchten Stationen, der gewählte Lernpfad und die Antworten im Mythos-Check gespeichert; diese Informationen verlassen das Gerät nicht. Das Vorlesen bei Turi nutzt nur Stimmen, die auf dem Gerät installiert sind. Der
Spickzettel und die Teilnahmebescheinigung werden im Browser erzeugt und nirgendwohin gesendet; der Name auf der Bescheinigung wird nicht gespeichert. Wer die Seiten auf einer eigenen Webseite veröffentlicht, braucht dort je nach Land trotzdem ein Impressum und eine Datenschutzerklärung
für den eigenen Webserver.

## Lizenz

© 2026 Karsten Leick

Die Lizenzen gelten für beide Seiten, `turi-explains-ai.html` und `ai-under-the-hood.html`, und für die Startseite `index.html`:

- **Programmcode** (HTML-Struktur, CSS, JavaScript): [MIT-Lizenz](LICENSE)
- **Inhalte** (Texte und Sprachpakete, Beispiele, Quizfragen, Spickzettel, die Figur Turi und die Grafiken):
  [CC BY-SA 4.0](LICENSES/CC-BY-SA-4.0.txt), https://creativecommons.org/licenses/by-sa/4.0/deed.de
- **Schriften** (eingebettet): SIL Open Font License 1.1, siehe [LICENSES/OFL-1.1.txt](LICENSES/OFL-1.1.txt)

Beide Seiten dürfen frei genutzt, weitergegeben und verändert werden, auch im Unterricht. Bitte „Karsten Leick“ als Urheber
nennen, auf dieses Repository verweisen und veränderte Inhalte unter CC BY-SA 4.0 weitergeben.

## Danksagung

- Schriften: [Fredoka](https://github.com/hafontia/Fredoka-One) (The Fredoka Project Authors),
  [Atkinson Hyperlegible](https://www.brailleinstitute.org/freefont/) (Braille Institute of America, besonders gut
  lesbar), [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) (The JetBrains Mono Project Authors).
- Beide Seiten wurden mit Unterstützung von KI (Claude von Anthropic) erstellt. Die Inhalte wurden nach bestem Wissen
  manuell geprüft. Fehler lassen sich trotzdem nicht ganz ausschließen: Hinweise und Vorschläge zur
  Verbesserung sind sehr willkommen, am einfachsten als [Issue auf GitHub](https://github.com/AnotherKarsten/turi-explains-ai/issues).
- „ChatGPT“ und „Claude“ werden nur als Beispiele genannt; die Namen sind Marken ihrer jeweiligen Inhaber.

## Mitmachen

Jede Seite besteht aus einer einzigen Datei ohne Build-Schritt. Alle Texte stehen in Sprachpaketen getrennt vom
Programmcode (`TURI_LANG.de` usw. in `turi-explains-ai.html`, `HAUBE_LANG.de` usw. in `ai-under-the-hood.html`). Hinweise für Änderungen, Übersetzungen und Tests stehen in [CLAUDE.md](CLAUDE.md) und im Ordner [docs](docs/gestaltung.md).
Neue Fassungen erscheinen als [Releases](https://github.com/AnotherKarsten/turi-explains-ai/releases)
mit Versionsnummer; der Ablauf dafür steht in `.github/workflows/release.yml`. Jeder Pull Request wird automatisch
geprüft (`.github/pruefung/pruefen.js`): beide Seiten, alle Sprachen und Stationen auf Computer, iPad und Handy, ohne
JavaScript-Fehler, ohne Anfragen ins Internet und ohne zu kleine Tippflächen.
