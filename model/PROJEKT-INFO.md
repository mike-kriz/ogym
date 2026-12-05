# Fitko 3D – předávací info pro Claude

Tenhle soubor je kontext pro Claude (nebo kohokoli), kdo bude na modelu pokračovat. Nahraj do nového chatu `fitko-3d.html`, tenhle soubor a fotky ze složek a napiš, co se má změnit.

## O co jde

Interaktivní 3D model kamarádova fitka (O'GYM) pro jeho web. Tvoří ho soubor **`fitko-3d.html`** a složka **`lib/`** s lokální kopií Three.js r128 (`three.min.js`, `OrbitControls.js`, `Reflector.js`, `BufferGeometryUtils.js`). Na cizích CDN tak nezávisí. Na web se nahrávají oba (soubor i složka `lib/` vedle něj), stránka se dá vložit přes iframe. Otevře se i dvojklikem v prohlížeči.

Stav: rozpracovaný nástřel. Rozměry jsou odhadnuté z fotek a z ručních nákresů, nic není zaměřené.

## Ovládání v modelu

- Po otevření se ukáže **Celé fitko**: všechny místnosti šikmo shora, bez stropů, s popisky. Kliknutím na popisek nebo přímo na místnost kamera přeletí dovnitř. Na počítači se místnost pod myší zvýrazní. Pohled se sám přizpůsobí obrazovce, aby fitko vyplnilo i telefon na výšku.
- Nahoře jsou záložky: **Celé fitko**, **Silová zóna**, **Kardio zóna**, **Recepce**. Kardio a Recepce jsou jedna souvislá scéna (skupina `Z2`), silová zóna je skupina `Z1`.
- Dole jsou tlačítka s předvolenými pohledy kamery (objekt `ZONES` v kódu).
- Při pohledu shora (Přehled, Půdorys) se strop a stropní rozvody automaticky schovají (pole `CEIL`).
- Přepnout zónu jde i přes hash v URL: `#prehled`, `#silova`, `#kardio`, `#recepce`. Tlačítko Zpět v prohlížeči vrací na předchozí pohled.
- Kvalita se volí automaticky: telefony a tablety dostanou lehký režim. Ručně se dá přepnout parametrem `?kvalita=nizka` nebo `?kvalita=vysoka`.

## Souřadnice (metry)

- Osa x = západ (−) → východ (+), osa z = sever (−) → jih (+), osa y = výška. Strop je 3,0 m (silová zóna 3,3 m).
- **Kardio zóna (Sweat Zone):** 14 × 9 m, x −7…7, z −4,5…4,5. Delší strana je u vstupu do zóny.
  - Západ: pódium (x −7…−3,8) s 5 běžeckými pásy (3× T5 Pro u oken, 2× R5000/BH AC u lamel s TV). Na severní zdi v rohu je vysoké okno-dveře a okno na ulici.
  - Sloup u pásů (x −3,45; z −0,2): severně od něj ski erg (na nákresu „HYROX“) s vysokou věží u sloupu a plošinou na sever, jižně air bike. Druhý sloup (x 1,9; z −0,2) je ve stejné linii, rozestup sloupů je 5,35 m. Jediný veslovací trenažér je mezi sloupy ve stejné linii (z −0,2), asi 2 m od sloupu u pásů, setrvačníkem ke druhému sloupu.
  - Sever: vnitřní okna, drátěné mříže s břečťanem, LED trubice, dlouhá perforovaná lavice.
  - Východ: černá zeď BODY WEIGHT POWER (od severního rohu do z ≈ 0,1) s lavicí a kettlebelly. V SV rohu podložky a stepy. Na konci zdi je police kolmo ke zdi, otevřená na sever, a vedle ní skříňka s ubrousky. Jižně od police je otevřený průchod do silové části.
  - Jih: zrcadlová zeď s kulatými zrcadly, vstupní portál SWEAT ZONE / KEEP MOVING (x −2,6…0,35) s LED šipkami. Za stairmasterem a recumbentem jsou hranatá zrcadla přes celou zeď.
- **Recepce (lobby):** jižně od kardio zóny (z 4,5…17), tvar L podle nákresu (`lobby/IMG_7513.jpg`, na papíře otočený o 90°: pravá strana papíru = zeď se Sweat Zone).
  - Vstupní chodba podél Sweat Zone je široká 4 m. Vstupní dveře jsou na západním konci (x ≈ −11), **bez loga** (zadavatel ho chtěl odstranit). Od dveří vede 7 m rovná zeď s kruhovým logem a pak začíná kulatá stěna s nápisem O'GYM. Stěna je **pravidelný čtvrtkruh o poloměru 2,4 m** (konstanta `AR`) a dál pokračuje rovná boční stěna bloku směrem k WC.
  - Kruhové logo na rovné zdi je piktogram přesně podle brand manuálu (str. 3–4): silný vnější kruh, tenčí vnitřní kruh, plný střed, v proporcích z ochranné zóny. Má vlastní pohled „Logo na zdi“.
  - Nápis O'GYM na kulaté stěně a kruhové logo na rovné zdi jsou **jednobarevně modré** (konstanta `LOGO_BLUE`, teď `#2f7dff`, zkušební odstín). Doplňková modrá z brand manuálu je `#405677`.
  - Blok s WC (dvoje dveře muž/žena) je za kulatou stěnou.
  - Bar: pult z luxferů s modrým podsvícením jde kolmo od zdi Sweat Zone (x ≈ 1,56). Je **rovný, bez zalomení, stejně dlouhý jako linka u východní zdi** (oba končí na `BZ1`). Počítač stojí na jeho konci a monitor nepřesahuje hranu desky. U pultu je 5 drátěných barovek. Podél východní zdi (x 3,4) vede prázdná nerezová linka, na konci lednice a nad ní nápis O'GYM. Na zdi jsou police s proteiny.
  - Ve východní zdi je druhý průchod s šipkami (směr silová zóna), zatím vede do tmy.
  - Na jižním konci je lounge: křesla, stolky, taburety, mříž s břečťanem, černá zeď RECHARGE se symbolem WC pro vozíčkáře.
- **Silová zóna:** první nástřel z jedné fotky (`silova-zona-IMG.jpg`), 9 × 7 m. Kvůli přehledu je **provizorně** umístěná východně od kardio zóny (x 7…14, z −4,5…4,5). Otevřenou stranou navazuje na průchod v jižní půlce východní zdi kardia, zrcadlová stěna je na východě. Není zaměřená. Kód zóny je v lokálních souřadnicích a umístění určuje jediný řádek `Z1.position.set(10.5,0,0);Z1.rotation.y=-Math.PI/2`. Pohledy kamery se přepočítají samy. Při posunu je potřeba upravit i obdélník `silova` v objektu `ROOMS` (plocha pro kliknutí a popisek).
- **Šatny:** podle dvou videí od zadavatele (`IMG_2467.MP4` modrá, `IMG_2469.MP4` růžová; ve složce nejsou). Jsou v bloku za zdí s kruhovým logem. Hned za zdí je **technická místnost** (od vstupu k oblouku, ~2,4 m), ta je jen zazděná a nemodeluje se. Za ní jsou dvě šatny 9 m dlouhé (západ = okna, východ = dveře z recepce): **růžová** (ženy, šířka `PINK_W` 3,85 m) na severu a **modrá** (muži, `BLUE_W` 3,45 m) na jihu. Kvůli zadaným šířkám je blok **prodloužený za jižní zeď recepce** až na `LSB` (≈ z 18,5). Obsah obou šaten staví funkce `lockerRoom()`. Polohy podél šatny se měří od východní stěny se vstupem (`u`, `x = SX1 − u`).
  - Rozvržení je podle **ručního nákresu pánských šaten** (papír, vstup nahoře, okno dole); růžová je stejná, **zrcadlově podle příčky**, jen místo pisoárů a samostatné kabinky má dvě WC kabinky u příčky. Vzhled (barvy, skleněné příčky, lavice, obklad) je podle fotek a videí. Napříč šatnou se měří `d` od příčky (`z = Wz − s·d`), hloubka mokré části je `dw` (modrá 1,75 m, růžová 1,9 m).
  - **Obvodová stěna:** u vstupu umyvadla se zrcadlem, krátká příčka a pak skříňky s lavicí na podsvícených luxferech až k oknu.
  - **Příčka:** u vstupu neon (naproti zrcadlu: FOCUS, POWER). Pak WC prostor ohraničený **velkým obloukem** (poloměr = `dw`) až do chodby. Za obloukem je rovný kousek s **jedinými dveřmi** (do WC). Uvnitř jsou pisoáry s černou zástěnou, samostatná WC kabinka a umyvadlo s černou deskou. Dál malé WC (dveře z předsíně WC), plný kus (na nákresu vyšrafovaný), zeď a **sprchy u příčky** (3 otevřené kabiny s matnými skleněnými příčkami na nerezové tyči, tmavě modrý/růžový obklad `shTile`).
  - **Do chodby stojí řada skříněk zády ke sprchám** (na zádech háčky). Končí ~1 m před okenní stěnou (`lockEnd`), tudy se jde do sprch. Mezi skříňkami vede chodba (v modré ~0,7 m, rozměry z nákresu a z fotek si úplně neodpovídají).
  - **Vstup z recepce** je u příčky (růžová z ≈ 14,0, modrá z ≈ 15,65). Šatny **nemají vlastní záložku ani pohledy a nejde na ně kliknout**: jsou vidět jen v přehledu celého fitka (jsou v rámování přehledu v `ovFit`, ale ne v `ROOMS`; neviditelná zarážka nad nimi brání, aby kliknutí prošlo na plochu recepce).

## Struktura kódu (fitko-3d.html)

- `<style>`: tmavé UI, písmo All Round Gothic podle brand manuálu (`../O GYM_Brand_Manual_Basic.pdf`). Načítá se z Adobe Fonts kitu, jehož `<link>` je v `<head>` zakomentovaný a čeká na ID kitu. Do té doby se zobrazuje záloha Aptos, případně systémové písmo. Nápisy ve 3D scéně (canvas textury) používají konstantu `SIGN_FONT` a po načtení webfontu se překreslí (`REDRAW`).
- Na začátku skriptu: renderer, kamera, OrbitControls, textury kreslené do canvasu (podlaha, stěrka, lamely, perforace, mřížky, ulice) a objekt materiálů `M`.
- Pomocné funkce: `box()`, `cyl()`, `plane()`, `mirror()` (kulaté zrcadlo s LED), `mirrorMesh()` (zrcadlová plocha: živý odraz + levná náhrada), `radiator()`, `spots()`, `ceil()` (označí objekt jako strop).
- Bloky `ZONE 1: SILOVÁ` a `ZONE 2: KARDIO / SWEAT ZONE`. V zóně 2 jsou buildery strojů: `treadmill`, `airBike`, `skiErg`, `rower`, `stairClimber`, `bike`, `column`, `kettlebell`. Uvnitř je blok `LOBBY / RECEPCE`.
- `mergeStatic()`: po postavení scény spojí statické objekty se stejným materiálem do jedné geometrie. Původně šlo o ~960 vykreslovacích volání na snímek, teď je to 35–120. **Nové objekty se sloučí automaticky.** Objekt, který se má za běhu měnit (viditelnost, pohyb), musí mít `userData.keep=true`, jinak ho sloučení „zapeče“. Průhledné objekty a `InstancedMesh` (břečťan, kytky) se neslučují. Pozor: v Three.js r128 má `InstancedMesh` `type` stejný jako `Mesh`, proto se kontroluje `o.isInstancedMesh`.
- Na konci: `ZONES` (názvy, pohledy kamery, mlha; přehled `prehled` počítá pohled funkcí `ovView`), `ROOMS` (půdorysy místností pro kliknutí, zvýraznění a popisky), `setZone`, `go` (animace kamery), render smyčka.

## Výkon (mobil)

- **Kreslí se jen při změně** (`invalidate()`, proměnná `dirty`): když se nikdo modelu nedotýká, GPU nic nedělá a telefon nevybíjí baterii. Na počítači se kamera v přehledu pomalu natáčí, na mobilu ne.
- **Stíny se počítají jednou** při startu (`R.shadowMap.autoUpdate=false`), scéna je statická. Při přidání pohyblivého objektu nastavit `R.shadowMap.needsUpdate=true`.
- **Zrcadla:** živý odraz (Reflector) jen ve vysoké kvalitě a jen uvnitř místnosti. V přehledu a na mobilu je místo něj lesklá plocha s odrazem prostředí nasnímaným jednou při startu (`CubeCamera`).
- **Lehký režim** (`LOW`, telefony a tablety): rozlišení max. 1,5×, stínové mapy 512 px s jednodušším filtrem, bez živých zrcadel, bez bodových světel u kulatých zrcadel.
- Měřeno na počítači: 75 fps (strop monitoru) v přehledu i ve všech místnostech. Na skutečném telefonu zatím netestováno.

## Rozhodnutí od zadavatele (dodržet)

- Nepřidávat stroje, které tam reálně nejsou. Veslo je jen jedno.
- Velikosti strojů a věcí nechat, polohy brát podle nákresů.
- Na baru a lince nemají být žádné věci kromě proteinů (na policích na zdi) a počítače (na kraji pultu).

## Co zbývá / nápady

- Zaměřit skutečné rozměry: šířku portálu do Sweat Zone, polohy sloupů, recepci.
- Udělat silovou zónu podle fotek a nákresu, zaměřit její skutečnou polohu (teď je provizorně východně od kardia) a napojit ji na východní průchody z kardia a z recepce.
- Před nasazením na web odstranit poznámku „Nástřel podle fotek“ a otestovat na skutečném telefonu.

## Soubory v balíčku

- `fitko-3d.html`: aktuální model.
- `lib/`: Three.js r128 a doplňky (musí ležet vedle `fitko-3d.html`).
- `kardio zona/`: fotky kardio zóny (JPG převedené z HEIC), `IMG_7496.jpg` je nákres kardio zóny.
- `lobby/`: fotky recepce, `IMG_7513.jpg` je nákres recepce.
- `silova-zona-IMG.jpg`: jediná fotka silové zóny.
- Video průchodu kardio zónou (`IMG_7495.MOV`, 200 MB) se do mailu nevešlo. Zůstalo u Tomáše ve složce „fitko 3D“ na ploše.
