# O'GYM Liberec – web

Web rodinného fitka O'GYM v Liberci. Čisté HTML, CSS a JS bez build kroku, ve třech jazycích (CZ, EN, DE).

**Živá verze:** https://mike-kriz.github.io/ogym/

```
novy-web/   – web (to, co běží na GitHub Pages) – podrobnosti v novy-web/README.md
model/      – vývojová verze 3D modelu fitka (model/PROJEKT-INFO.md)
CLAUDE.md   – kompletní kontext projektu pro Claude Code (pravidla, struktura, nástrahy, co chybí)
to_do.txt   – nápady a úkoly
```

## Pokračování na jiném zařízení

1. Naklonovat repo: `git clone https://github.com/mike-kriz/ogym.git`
2. Otevřít složku v Claude Code – `CLAUDE.md` se načte automaticky, takže Claude ví, kde se skončilo.
3. Lokální náhled:
   - Windows: `powershell -ExecutionPolicy Bypass -File .claude/serve.ps1 -Port 8082 -Dir novy-web`
   - Mac/Linux: `cd novy-web && python3 -m http.server 8082`
   - pak otevřít http://localhost:8082
4. Po úpravě commit a push do `main` – web se na GitHub Pages aktualizuje sám asi za minutu (záložka Actions).

Brand manuál (PDF) a starý web nejsou v repozitáři záměrně (repo je veřejné) – jsou jen u majitele.

## Nasazení

`.github/workflows/pages.yml` nasadí složku `novy-web/` na GitHub Pages při každém pushi do `main`, který ji mění
(nebo ručně: Actions → Deploy to GitHub Pages → Run workflow). V nastavení repa je Pages → Source: „GitHub Actions“.

`netlify.toml` patří ke starému webu na Netlify a už se nepoužívá.
