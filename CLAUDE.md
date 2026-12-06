# O'GYM Liberec – kontext pro Clauda

Web rodinného fitka **O'GYM** (Liberec, Dr. M. Horákové 11/76). Pracuje se na **novém webu ve složce `novy-web/`**.
Uživatel (majitel repa `mike-kriz/ogym`) web dělá pro kamaráda, který fitko provozuje. **Komunikuj česky.**

- Živá verze: **https://mike-kriz.github.io/ogym/** (GitHub Pages, repo je veřejné).
- Každý push do `main`, který mění `novy-web/**`, web sám nasadí (`.github/workflows/pages.yml`, ~1 min).
- Statický web: čisté HTML/CSS/JS, **žádný build, žádný npm**. Všechny cesty jsou relativní (web běží v podsložce `/ogym/`).

## Jak uživatel pracuje

- Zadává krátce česky, často bez diakritiky; chce rovnou hotovou věc, ne otázky. Na konci obvykle „a pushni“.
- Po každé změně: **ověř v prohlížeči** (desktop 1440, mobil 375, ideálně i CZ/EN/DE), pak commit a push na GitHub, pak ověř na GitHub Pages.
- Commity podepisuj účtem z historie repa: `git -c user.name=mike-kriz -c user.email=<e-mail z git log> commit …` (na původním PC nebyla nastavená globální identita).
- Repo je veřejné → nic citlivého do něj (přístupy ke ClubSpire, brand manuál PDF, starý web – viz `.gitignore`).

## Zadání a pravidla designu

- Přísně podle **brand manuálu O'GYM** (PDF není v repu – je jen u majitele). Tmavý/černý design, bílé a červené neony jako ve fitku.
  - Barvy: červená `#cd152b` (světlý odstín `--neon-red: #ff8a97` pro text na tmavém), šedá `#555557`, písková `#e0be94`, zelená `#246c4d`, modrá `#405677`.
  - Písmo: **All Round Gothic** (Adobe Fonts) + doplňkové Aptos. Majitel zatím nemá Adobe CC → dočasně běží **Quicksand** (`assets/fonts/`, OFL). Až pošle odkaz na Adobe Fonts kit, vložit `<link>` do `<head>` všech stránek (místo je označené komentářem `typekit`) a dočasné písmo smazat (`@font-face` na začátku `style.css` + `assets/fonts/`).
- Používat **jen nové fotky** (z iCloudu od majitele, v `assets/img/foto/`). Když si nejsi jistý fotkou/textem, zeptej se.
- Tři jazyky: `index.html` (CZ), `en/index.html`, `de/index.html`. **Každou změnu HTML udělej ve všech třech** (EN/DE mají cesty s `../`).

## Struktura `novy-web/`

```
index.html, en/, de/            – one-page web (sekce: úvod, o-nas, zony, prohlidka, cenik, galerie, kontakt, finale)
navstevni-rad.html, ochrana-osobnich-udaju.html – právní stránky (jen CZ)
3d/index.html + 3d/lib/         – 3D model fitka (Three.js r128 lokálně), na webu v iframe po kliknutí
assets/css/style.css            – všechny styly (CSS proměnné nahoře)
assets/js/cenik.js              – CENÍK, jeden soubor pro všechny jazyky (komentář nahoře vysvětluje úpravy)
assets/js/config.js             – otevírací doba + napojení počítadla lidí (ClubSpire)
assets/js/occupancy.js          – počítadlo lidí (texty CZ/EN/DE v objektu STRINGS)
assets/js/main.js               – menu, odhalování, ceník, galerie+lightbox, videa, 3D, pravá lišta, neony, aktivní sekce
assets/img/foto/<název>-800|1600|2400.jpg – fotky ve 3 velikostech (srcset)
assets/video/reel-N.mp4 + reel-N.jpg – videa z Instagramu (smyčky) + náhledové obrázky
```

`model/` = vývojová verze 3D modelu (`fitko-3d.html`, podrobnosti v `model/PROJEKT-INFO.md`).
**Pozor:** `novy-web/3d/index.html` už NENÍ prostá kopie `model/fitko-3d.html` – navíc má načítací animaci (kotouč → logo),
tlačítko „Zpět na web“ a stavbu scény zabalenou do `function buildFitko(){…}`. Při přenosu změn z modelu je nepřepisuj, ale přenes jen změněnou část scény.

## Klíčové části a jak fungují

- **Pravá lišta (pravítko jako getartcraft.com)** – `main.js` `buildRail/layoutRail/frame`. Délka = výška stránky, jezdec jede shora dolů, sekce = `main [data-rail]`, popisky klikací, klik/tažení po liště posouvá stránku. Na mobilu skrytá.
- **Skoky z menu** – `.section[id] { scroll-margin-top: … }` v CSS: obsah sekce dopadne 32 px pod hlavičku (`--hdr` 76 px, na mobilu 66 px). Mezery sekcí: `--sec-pad: clamp(56px, 7.5vw, 104px)`.
- **Neony po stranách** – pole `NEONY` v `main.js` (sekce, tvar kruhy/lomena/oval, strana, výška, rychlost paralaxy, barva).
- **Galerie** – `.g-stage` > šipky `.g-arrow` po stranách + `.g-track` (vodorovný pás). Šipky se na krajích schovají, na mobilu nejsou. Nová fotka = zkopírovat jeden `<button class="g-item">`.
- **Ceník** – vykresluje se z `cenik.js`; u položky s `mesicu` web dopočítá „≈ X Kč měsíčně“.
- **Počítadlo lidí** – zatím `endpoint: null` → ukazuje „Otevřeno do 22:00 · živé počítadlo brzy“ / „Zavřeno“. Napojení: proxy (např. serverless funkce) vracející `{ "count": 23, "capacity": 80 }`. Náhled: `?demo=23`.
- **3D na webu** – `[data-tour]` vloží iframe až po kliknutí. Ve iframe se tlačítko Zpět skryje (`#back[hidden]{display:none}` – atribut `hidden` jinak přebije `display`).

## Verze souborů (cache-busting) – DŮLEŽITÉ

Odkazy mají `?v=N`. **Po změně CSS/JS zvyš číslo ve VŠECH HTML** (3 jazyky + 2 právní stránky), jinak se na telefonech drží stará verze.
Aktuálně: `style.css?v=14`, `main.js?v=5`, `occupancy.js?v=2`, `cenik.js?v=3`, `config.js?v=1`, videa `reel-N.mp4?v=3`, odkazy na 3D model `3d/index.html?v=2` (zvýšit po změně modelu).

## Nástrahy, na které jsme narazili

- **Videa musí být H.264 s „faststart“** (index `moov` na začátku). Původní videa byla VP9 v MP4 → iPhone je nepřehrál; s `moov` na konci se načítala pomalu.
  Nová videa: 540×960, ~0,9 Mb/s, smyčka 20 s, bez zvuku, + `poster` obrázek. Na Windows bez ffmpeg šlo převést přes WinRT `MediaTranscoder` v PowerShellu;
  `moov` se přesouvá malým Python skriptem (stco/co64 posun). S ffmpeg: `ffmpeg -i in.mp4 -t 20 -vf scale=540:960 -c:v libx264 -b:v 900k -an -movflags +faststart out.mp4`.
- **GitHub Pages rozlišuje velikost písmen** v názvech souborů (Windows ne).
- **Hromadné úpravy přes perl/regex**: `$1` v uvozovkách se dosadí PŘED hledáním a smaže obsah; vnořený regex přepíše zachycené skupiny. Po hromadné úpravě vždy zkontroluj výsledek (diff).
- Hlavička: blur je na `.site-header::before` – `backdrop-filter` přímo na hlavičce by z ní udělal containing block pro fixní mobilní menu (menu bylo průhledné).
- Lazy fotky v galerii mimo obrazovku vodorovně jsou „nenačtené“, dokud se galerie neposune – to je v pořádku.

## Lokální náhled

- Windows: `powershell -ExecutionPolicy Bypass -File .claude/serve.ps1 -Port 8082 -Dir novy-web` → http://localhost:8082 (v Claude Code konfigurace `ogym-novy-web` v `.claude/launch.json`).
- Mac/Linux: `cd novy-web && python3 -m http.server 8082`.
- Otevírat přes server, ne dvojklikem (fetch a iframe by nefungovaly).

## Co ještě chybí (čeká na majitele)

- Telefon a e-mail do kontaktu.
- Čím se prokazuje student/senior (ISIC apod.).
- Parkování a vstup do budovy.
- (vyřešeno) Nadpis zóny je ve všech jazycích „Recharge zone“; v českých větách se skloňuje („Recharge zónou“).
- Odkaz na Adobe Fonts kit (písmo All Round Gothic).
- Kapacita fitka a napojení počítadla na ClubSpire.
- Právní stránky jsou šablony s místy `[DOPLNIT …]` (hranaté závorky) – `navstevni-rad.html`: datum platnosti, poslední vstup, věk dětí `[15]`, kamera;
  `ochrana-osobnich-udaju.html`: datum, e-mail správce, doby uchování, kamera. Musí doplnit a schválit provozovatel (ideálně s právníkem).
- Zvážit: dokud web neběží na vlastní doméně, přidat `<meta name="robots" content="noindex">` (teď je indexovatelný).
- Další nápady majitele jsou v `to_do.txt`.
