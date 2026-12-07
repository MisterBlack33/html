# AE II Game Store

Ein eigenständiges, responsives HTML-Projekt im Steam-inspirierten Store-Look. Es verwendet keine Java-, Maven- oder Build-Tool-Abhängigkeiten und lädt keine externen Bibliotheken. Das Projekt ist ein internes Fanprojekt und nicht mit Steam verbunden.

Die vertraute dunkle Kopfzeile, blau getönte Flächen, Seitenleiste und das Featured-Games-Karussell stehen im Vordergrund. Tastaturfokus, semantische Bereiche, Kontrast, responsive Darstellung und reduzierte Bewegung ergänzen den Look. Ein Barrierefreiheitsstandard wurde noch nicht verbindlich abgestimmt; dies ist keine WCAG-Konformitätserklärung.

## Start und Anpassung

`index.html` in einem aktuellen Browser öffnen. Inhalte und Bildpfade stehen in `js/data.js`; Interaktionen sind in `js/app.js`, Layout und Farbvariablen in `css/styles.css`. Englisch bleibt dort erhalten, wo es zur Store-Oberfläche passt; Gruppen- und Profilinhalte sind auf Deutsch.

## Bilder wie im Original einfügen

Die HTML-Datei verwendet dieselbe relative `assets/img/...`-Ordnerlogik wie das Original. Die beigefügten Bilder sind bereits in diese Pfade kopiert:

| Bereich | Bereits enthaltene Dateien |
|---|---|
| Header | `assets/img/header/steam-logo.svg`, `steamgiftcards.png`, `domideck.png` |
| Special Offers | `assets/img/store/specialoffers/rdr.png`, `terraria.png`, `expedition.png` |
| New & Trending | `assets/img/store/trending/pokemon.png` |
| Auszubildende | `assets/img/library/group/finn-wilden.jpg`, `jan-moritz.jpg`, `luan-mueller.jpg`, `luca-velten.jpg`, `mark-mohr.jpg`, `mick-lumme.jpg`, `sebastian-kleber.jpg`, `elias-novak.jpg`, `emirkan-polat.jpg` |
| Transparentes Platzhalterbild | `assets/img/blank.gif` |

Noch fehlende Bilder kannst du direkt unter ihren Originalpfaden ablegen:

| Bereich | Noch fehlende Dateien |
|---|---|
| God of Domi II | In `assets/img/store/recommended/godofdomi/`: `main.jpg`, `screenshot-1.jpeg`, `screenshot-2.png`, `screenshot-3.jpeg`, `screenshot-4.webp` |
| Dead by Domi | In `assets/img/store/recommended/deadbydomi/`: `main.png`, `screenshot-1.png`, `screenshot-2.jpeg`, `screenshot-3.jpeg`, `screenshot-4.jpeg` |
| Minecraft | In `assets/img/store/recommended/minecraft/`: `main.png`, `screenshot-1.jfif`, `screenshot-2.jfif`, `screenshot-3.jfif`, `screenshot-4.jfif` |
| New & Trending | `assets/img/store/trending/genshin.jfif` |
| Auszubildende | `assets/img/library/group/luca-hasieber.jpg` |
| Ausbilder | `assets/img/library/executive/dominik-schumacher.jpg`, `ube.png`, `agnes.png`, `tim-hess.png` |
| Vorstand | `assets/img/library/executive/andrea-nahles.jpg`, `daniel-terzenbach.jpg`, `vanessa-ahuja.jpg`, `katrin-kroemer.jpg` |

Die Spiele-Cover und Screenshot-Pfade stehen in `js/data.js` unter `image` und `screenshots`. Personenbilder sind dort jeweils unter `image` eingetragen. Beim Ergänzen die Dateinamen exakt wie oben verwenden. Das Karussell zeigt das Cover zuerst; die Screenshot-Buttons tauschen das große Bild aus.

## Projektstruktur

```text
index.html
css/styles.css
js/app.js
js/data.js
assets/img/
```
