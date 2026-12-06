# O'GYM – nový web

Tmavý web s neonovými prvky podle brand manuálu (barvy #555557, #cd152b, #e0be94, #246c4d, #405677, písmo All Round Gothic / Aptos).
Čisté HTML, CSS a JS bez build kroku. Běží na https://mike-kriz.github.io/ogym/.

```
index.html, en/index.html, de/index.html   – stránka v CZ / EN / DE
navstevni-rad.html, ochrana-osobnich-udaju.html – právní stránky (CZ)
3d/                     – 3D model (upravená verze ../model/fitko-3d.html + lib/)
assets/js/cenik.js      – CENÍK (jeden soubor pro všechny jazyky)
assets/js/config.js     – otevírací doba + napojení počítadla (ClubSpire)
assets/js/occupancy.js  – počítadlo lidí ve fitku
assets/js/main.js       – menu, galerie, videa, 3D, pravá lišta, neony
assets/img/foto/        – fotky (název-800.jpg, -1600.jpg, -2400.jpg)
assets/video/           – videa z Instagramu (H.264, faststart) + náhledy reel-N.jpg
```

## Časté úpravy

- **Ceny:** jen `assets/js/cenik.js`, projeví se ve všech jazycích.
- **Texty:** vždy ve všech třech HTML (`index.html`, `en/index.html`, `de/index.html`).
- **Otevírací doba:** `assets/js/config.js` a texty v sekci Kontakt a v patičce všech tří HTML (i `ld+json` v `<head>`).
- **Fotka do galerie:** připravit `název-800.jpg`, `-1600.jpg`, `-2400.jpg` do `assets/img/foto/` a zkopírovat jeden `<button class="g-item">` ve všech třech HTML.
- **Video:** H.264, 540×960, ~0,9 Mb/s, bez zvuku, s `moov` na začátku (`ffmpeg … -movflags +faststart`) + náhled `reel-N.jpg`. VP9 iPhone nepřehraje.
- **Po změně CSS/JS** zvýšit `?v=N` u odkazu ve všech HTML (3 jazyky + 2 právní stránky), jinak se drží stará verze v mezipaměti.
- **Počítadlo:** v `config.js` vyplnit `endpoint` (URL vracející `{ "count": 23, "capacity": 80 }`) a `capacity`.
  Přístupy ke ClubSpire nepatří do webu (repo je veřejné) – endpoint má být malý proxy skript. Vzhled bez napojení: `index.html?demo=23`.
- **3D model:** vyvíjí se v `../model/`. `3d/index.html` má navíc načítací animaci a tlačítko Zpět na web – při přenosu změn
  z modelu soubor nepřepisovat celý, přenést jen změněnou část scény (uvnitř `function buildFitko(){…}`).
- **Písmo:** zatím dočasné Quicksand (OFL, `assets/fonts/`). Po vytvoření Adobe Fonts kitu vložit jeho `<link>` do `<head>`
  všech stránek (místo je označené komentářem) a smazat blok `@font-face` na začátku `style.css` + složku `assets/fonts/`.

## Náhled

```
powershell -ExecutionPolicy Bypass -File .claude/serve.ps1 -Port 8082 -Dir novy-web
```
(Mac/Linux: `cd novy-web && python3 -m http.server 8082`) a otevřít http://localhost:8082.
