/*
 * ============================================================
 *  CENÍK O'GYM  –  tady se mění ceny
 * ============================================================
 *
 *  Jak změnit cenu:
 *    Přepište číslo u "zakladni" nebo "zvyhodnena" (jen číslo, bez Kč a bez mezer).
 *    Uloží se a na webu se změní ve všech jazycích (CZ, EN, DE).
 *
 *  Jak přidat položku:
 *    Zkopírujte jeden celý blok { ... }, včetně čárky za ním, a upravte texty a ceny.
 *
 *  Jak položku skrýt:
 *    Smažte celý její blok { ... },
 *
 *  Možnosti u položky:
 *    zakladni    – základní cena v Kč
 *    zvyhodnena  – cena pro studenty a seniory (napište null, pokud není)
 *    doporuceno  – true = položka se zvýrazní červeným neonem (stačí u jedné)
 *    mesicu      – u permanentky na více měsíců: kolik měsíců platí (web dopočítá cenu za měsíc)
 *    nazev, popis – texty v češtině (cs), angličtině (en) a němčině (de)
 */
window.OGYM_CENIK = {

  polozky: [
    {
      nazev: { cs: 'Jednorázový vstup', en: 'Single entry', de: 'Einzeleintritt' },
      popis: { cs: 'Jeden trénink bez závazků.', en: 'One workout, no commitment.', de: 'Ein Training ohne Verpflichtung.' },
      zakladni: 165,
      zvyhodnena: 135
    },
    {
      nazev: { cs: 'Měsíční permanentka', en: 'Monthly membership', de: 'Monatsmitgliedschaft' },
      popis: { cs: 'Neomezený vstup po celý měsíc.', en: 'Unlimited entry for a whole month.', de: 'Unbegrenzter Eintritt einen ganzen Monat lang.' },
      zakladni: 1349,
      zvyhodnena: 990,
      doporuceno: true
    },
    {
      nazev: { cs: 'Roční permanentka', en: 'Annual membership', de: 'Jahresmitgliedschaft' },
      popis: { cs: 'Celý rok tréninku za nejlepší cenu.', en: 'A full year of training at the best price.', de: 'Ein ganzes Jahr Training zum besten Preis.' },
      zakladni: 8999,
      zvyhodnena: 7999,
      mesicu: 12
    }
  ],

  // Popisky – měnit jen výjimečně
  texty: {
    cs: { mena: 'Kč', zvyhodnena: 'Student / senior', doporuceno: 'Doporučujeme', zaMesic: 'měsíčně',
          poznamka: 'Zvýhodněná cena platí pro studenty a seniory.' },
    en: { mena: 'CZK', zvyhodnena: 'Student / senior', doporuceno: 'Recommended', zaMesic: 'per month',
          poznamka: 'Reduced prices apply to students and seniors.' },
    de: { mena: 'CZK', zvyhodnena: 'Student / Senior', doporuceno: 'Empfohlen', zaMesic: 'pro Monat',
          poznamka: 'Ermäßigte Preise gelten für Studierende und Senioren.' }
  }
};
