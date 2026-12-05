/*
 * Nastavení webu O'GYM.
 *
 * OTEVÍRACÍ DOBA (openingHours)
 *   Klíč = den v týdnu (0 = neděle, 1 = pondělí … 6 = sobota),
 *   hodnota = [otevření, zavření] ve formátu "HH:MM", nebo null = zavřeno.
 *   Počítadlo podle ní mimo otevírací dobu ukazuje „Zavřeno“.
 *   Při změně upravte i otevírací dobu v HTML (sekce Kontakt a patička) a v ld+json.
 *
 * POČÍTADLO LIDÍ VE FITKU (occupancy) – napojení na ClubSpire
 *   endpoint  – URL, která vrací JSON s počtem lidí, např. { "count": 23, "capacity": 80 }.
 *               Přístupové údaje ke ClubSpire NESMÍ být tady (soubor je veřejný).
 *               Správně: malý proxy skript (např. Netlify Function) se zeptá ClubSpire
 *               a webu vrátí jen číslo. Dokud je null, ukazuje se „brzy spustíme“.
 *   capacity  – kapacita fitka (pro ukazatel naplněnosti), pokud ji nevrací endpoint.
 *   refreshSeconds – jak často se počet obnovuje.
 *
 *   Náhled vzhledu bez napojení: přidejte za adresu ?demo=23 (např. index.html?demo=23).
 */
window.OGYM_CONFIG = {
  timeZone: 'Europe/Prague',
  openingHours: {
    1: ['06:00', '22:00'], // pondělí
    2: ['06:00', '22:00'], // úterý
    3: ['06:00', '22:00'], // středa
    4: ['06:00', '22:00'], // čtvrtek
    5: ['06:00', '22:00'], // pátek
    6: ['06:00', '22:00'], // sobota
    0: ['07:00', '21:00']  // neděle
  },
  occupancy: {
    endpoint: null,
    capacity: null,   // DOPLNIT skutečnou kapacitu fitka
    refreshSeconds: 60
  }
};
