# Startseite, Lehrkräfte-Seite und Auffindbarkeit

## Startseite (`index.html`)

- Der deutsche Text steht fest im HTML und funktioniert ohne JavaScript. Die anderen Sprachen stehen in `INDEX_LANG` (gleiche Schlüssel wie
  `.de`; Elemente mit `data-k` werden ersetzt). Die Knöpfe führen mit `?lang=` zur gewählten Sprache.
- „Welche Seite passt zu dir?“ (`#wiz`, Texte `wiz…`, nur mit JavaScript) empfiehlt nach Alter und Zeit eine Seite und einen Lernpfad.
- Der Meta-Tag `google-site-verification` bestätigt die Seite für die Google Search Console und bleibt unverändert.

## Lehrkräfte-Seite (`teachers.html`)

Texte je Sprache in `TEACH_LANG`. Die Arbeitsblätter lassen sich einzeln drucken (`data-print`). Erreichbar über die Startseite.

## Auffindbarkeit

Jede Seite hat im Kopf:

- Titel und Beschreibung, die mit der Sprache wechseln. Quelle: Turi `L.seo`/`L.desc`, Haube `ui.seo`/`ui.desc`, Startseite `seo`/`desc`,
  Lehrkräfte `TEACH_META[..].desc`.
- Sprachfassungen (`hreflang` für die sechs `?lang=`-Adressen und `x-default`).
- Vorschau-Angaben für geteilte Links (Open Graph, Bild 1200 × 630: `share-turi.png`, `share-haube.png`, `share-engine-room.png`, `share-start.png`).
- Angaben als Lernmaterial (JSON-LD, `LearningResource` bzw. `WebSite`).

`sitemap.xml` führt alle Seiten mit ihren Sprachfassungen und ist für die Google Search Console gedacht; bei Änderungen `lastmod` anpassen. Eine `robots.txt`
entfällt, weil sie im Wurzelverzeichnis der Domain liegen müsste. `pruefen.js` prüft diese Angaben.

## Neue oder umbenannte Seiten

1. Kopfangaben wie oben und Eintrag in `sitemap.xml`.
2. Auf der Startseite verlinken, auch in der Empfehlung (`#wiz`). Die Seiten verlinken sich über die Pages-Adresse.
3. `README.md`, Lizenzdateien, `release.yml` und `pruefen.js` anpassen.
