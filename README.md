# O'GYM Liberec – web

Statický web rodinného fitka O'GYM v Liberci. Čisté HTML, CSS a JS bez build kroku.

```
web/
  index.html            – celá stránka (one-page), česky
  en/index.html         – anglická verze
  de/index.html         – německá verze
  assets/css/style.css  – styly (barvy a písmo dle brand manuálu)
  assets/js/config.js   – nastavení (live obsazenost)
  assets/js/occupancy.js– live počítadlo lidí ve fitku
  assets/js/main.js     – menu, animace
  assets/img/           – logo (SVG převzaté z brand manuálu), fotky z Instagramu
O GYM_Brand_Manual_Basic.pdf – brand manuál
```

## Lokální náhled

Otevřete `web/index.html` přes libovolný statický server, např.:

```
powershell -ExecutionPolicy Bypass -File .claude/serve.ps1
```

a pak http://localhost:8080.

## Co je potřeba doplnit

Veřejně zatím nejsou k dispozici tyto údaje – v `web/index.html` jsou označené komentářem:

- **Telefon, e-mail** – sekce `#kontakt`, komentář `KONTAKT`.
- Při změně adresy nebo otevírací doby upravte i strukturovaná data (`application/ld+json`) v `<head>`.
- **Písmo All Round Gothic** – brand manuál předepisuje All Round Gothic (Adobe Fonts). Po vytvoření web kitu v Adobe Fonts vložte jeho `<link>` do `<head>` všech tří jazykových verzí (místo je označené). Do té doby se zobrazuje doplňkové písmo Aptos, příp. systémové písmo.
- **Jazykové verze** – každá změna textu, ceníku nebo otevírací doby se musí udělat ve všech třech souborech (`index.html`, `en/index.html`, `de/index.html`). Texty živé obsazenosti jsou ve `web/assets/js/occupancy.js` (objekt `STRINGS`).

## Live obsazenost (počítadlo lidí ve fitku)

Widget je připravený v hero sekci a v hlavičce. Napojení:

1. V `web/assets/js/config.js` nastavte `endpoint` na URL, která vrací JSON, např. `{ "count": 23, "capacity": 80 }`.
2. Endpoint musí povolit CORS pro doménu webu (nebo běžet na stejné doméně – typicky malý proxy skript, který se ptá recepčního systému a vrací jen číslo, aby se neodhalovaly přístupové údaje).
3. Volitelně nastavte `capacity` (kapacita fitka) – zobrazí se ukazatel naplněnosti.

Dokud je `endpoint: null`, widget ukazuje „Živou obsazenost spustíme s otevřením“.

## Nasazení

**Netlify (doporučeno, zdarma i pro privátní repo):** Add new site → Import an existing project → GitHub → `mike-kriz/ogym`. Nastavení se načte z `netlify.toml` (publish directory `web`, bez buildu). Každý push do `main` web automaticky aktualizuje.
Náhledová verze má hlavičku `X-Robots-Tag: noindex` – před spuštěním na ostré doméně ji v `netlify.toml` smažte.


Workflow `.github/workflows/pages.yml` nasadí složku `web/` na GitHub Pages (spouští se ručně v záložce Actions).
U privátního repozitáře vyžadují GitHub Pages placený plán (Pro/Team). Alternativně lze složku `web/` nasadit na Netlify, Vercel nebo Cloudflare Pages (build command žádný, publish directory `web`).
