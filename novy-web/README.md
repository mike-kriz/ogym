# O'GYM – nový web

Tmavý web s neonovými prvky podle brand manuálu (barvy #555557, #cd152b, #e0be94, #246c4d, #405677, písmo All Round Gothic / Aptos).
Čisté HTML, CSS a JS bez build kroku. Starý web zůstává beze změny ve složce `web/`.

```
novy-web/
  index.html, en/index.html, de/index.html   – stránka v CZ / EN / DE
  navstevni-rad.html, ochrana-osobnich-udaju.html – právní stránky (CZ)
  3d/                     – kopie 3D modelu z ../model (fitko-3d.html + lib/)
  assets/js/cenik.js      – CENÍK (jeden soubor pro všechny jazyky)
  assets/js/config.js     – otevírací doba + napojení počítadla (ClubSpire)
  assets/js/occupancy.js  – počítadlo lidí ve fitku
  assets/js/main.js       – menu, galerie, 3D, pravý scroller
  assets/img/foto/        – fotky (název-800.jpg a název-1600.jpg)
```

## Časté úpravy

- **Ceny:** jen `assets/js/cenik.js`, projeví se ve všech jazycích.
- **Otevírací doba:** `assets/js/config.js` a texty v sekci Kontakt a v patičce všech tří HTML (i `ld+json`).
- **Počítadlo:** v `config.js` vyplnit `endpoint` (URL vracející `{ "count": 23, "capacity": 80 }`) a `capacity`.
  Přístupy ke ClubSpire nepatří do webu – endpoint má být malý proxy skript (např. Netlify Function).
  Vzhled bez napojení: `index.html?demo=23`.
- **3D model:** vyvíjí se v `../model/`. Po změně zkopírovat `model/fitko-3d.html` → `novy-web/3d/index.html` (a `lib/`, pokud se změní).
- **Písmo:** zatím běží dočasné podobné písmo Quicksand (licence SIL OFL, `assets/fonts/`). Po vytvoření Adobe Fonts kitu vložit jeho `<link>` do `<head>` všech stránek (místo je označené komentářem) – All Round Gothic se pak použije automaticky a dočasné písmo lze smazat (blok `@font-face` na začátku `style.css` + složka `assets/fonts/`).

## Náhled

```
powershell -ExecutionPolicy Bypass -File .claude/serve.ps1 -Port 8082 -Dir novy-web
```
a otevřít http://localhost:8082.

## Nasazení

Až bude web schválený: v `netlify.toml` změnit `publish = "web"` na `publish = "novy-web"`.
