import type { Question } from './types'

/**
 * Új gyakorló kérdések a HitKock_2026 diasor 1–31. diája alapján
 * (bankszabályozás, tőke, Bázel, kockázati mértékek, hitelezési folyamat,
 * kovenánsok, biztosítékok). A régi ZH stílusát követik.
 */
export const NEW_BANK: Question[] = [
  // ---------------- Bankszabályozás, kockázat és tőke ----------------
  {
    id: 'new-bank-01',
    source: 'new',
    category: 'Bankszabályozás, kockázat és tőke',
    question: 'Melyik nem a bankszabályozás indoka a tananyag szerint?',
    options: [
      'A bankcsőd visszalöki az ügyfeleket az aszimmetrikus informáltság állapotába',
      'A bankok törékenysége miatt nagy a pénzügyi fertőzés esélye',
      'A részvényesek hozamának védelme',
      'A kis betétesek számára a bankcsőd költsége túl magas',
    ],
    correct: 2,
    explanation:
      'A tananyag három indoka: az aszimmetrikus informáltság visszatérése, a törékenység miatti fertőzésveszély és a kis betétesek (egyben hitelezők) túl magas csődköltsége. A szabályozás a betéteseket és a rendszert védi, nem a részvényesek hozamát. (HitKock dia: Miért kell a bank működését szabályozni?)',
  },
  {
    id: 'new-bank-02',
    source: 'new',
    category: 'Bankszabályozás, kockázat és tőke',
    question: 'Melyik nem bankszabályozási eszköz a tananyag szerint?',
    options: [
      'Betétbiztosítás',
      'A bank részvényeinek kötelező tőzsdei bevezetése',
      'Belépési, felvásárlási korlátozások',
      'Kamat(plafon) szabályozás',
    ],
    correct: 1,
    explanation:
      'A szabályozási eszközök: kamat(plafon) szabályozás, belépési/felvásárlási korlátozások, portfólió-korlátozások és tartalékolás, betétbiztosítás, tőkekövetelmény, felügyeleti ellenőrzés. Kötelező tőzsdei bevezetés nincs köztük. (HitKock dia: Bankok szabályozása)',
  },
  {
    id: 'new-bank-03',
    source: 'new',
    category: 'Bankszabályozás, kockázat és tőke',
    question: 'Melyik igaz?',
    options: [
      'A tőke a veszteségek elleni elsődleges pénzügyi párna.',
      'A számviteli (IFRS) tőke és a szabályozói (Bázeli) tőke megegyezik.',
      'A visszatartott nyereség nem része a tőkének.',
      'A tőke a bank betéteiből és visszatartott nyereségéből áll.',
    ],
    correct: 0,
    explanation:
      'A tőke a részvényesektől és más befektetőktől kapott pénz plusz a visszatartott nyereség, és ez az elsődleges veszteségelnyelő párna (nemteljesítés, valós érték csökkenése stb. esetén). Az IFRS- és a Bázeli tőke nem egyezik meg teljesen, a betét pedig kötelezettség, nem tőke. (HitKock dia: What is capital?)',
  },
  {
    id: 'new-bank-04',
    source: 'new',
    category: 'Bankszabályozás, kockázat és tőke',
    question: 'Melyik igaz?',
    options: [
      'A CET1 tőke része az alárendelt kölcsöntőke.',
      'Az elsőbbségi részvény a CET1 tőke része.',
      'A CoCo kötvény a Tier 2 tőke része.',
      'A CET1 tőke a törzsrészvény-tőkéből és a visszatartott nyereségből áll.',
    ],
    correct: 3,
    explanation:
      'CET1 = törzsrészvény-tőke (common equity) + visszatartott nyereség. A CoCo kötvény és az elsőbbségi részvény AT1-elem, az alárendelt kölcsöntőke T2-elem. (HitKock dia: Banking Balance Sheet, Capital components)',
  },
  {
    id: 'new-bank-05',
    source: 'new',
    category: 'Bankszabályozás, kockázat és tőke',
    question: 'Melyik igaz?',
    options: [
      'A CoCo kötvények a CET1-ráta emelkedésekor alakulnak részvénnyé.',
      'A CoCo kötvények legkésőbb 5,25%-os CET1-rátánál részvénnyé alakulnak.',
      'Az alárendelt kölcsöntőke az AT1 tőke része.',
      'A CoCo kötvények a Tier 2 tőke részét képezik.',
    ],
    correct: 1,
    explanation:
      'A tananyag szerint AT1: Contingent Convertible kötvények (legkésőbb 5,25%-os CET1-rátánál részvénnyé alakulnak) és elsőbbségi részvény; T2: alárendelt kölcsöntőke. Az átváltás a tőkeráta CSÖKKENÉSEKOR történik, hogy a kötvény veszteséget nyeljen el. (HitKock dia: Capital components)',
  },
  {
    id: 'new-bank-06',
    source: 'new',
    category: 'Bankszabályozás, kockázat és tőke',
    question: 'Melyik hamis?',
    options: [
      'Az évközi nyereség csak hitelesítés után, a veszteség azonnal figyelembe veendő a tőkében.',
      'A goodwill-t le kell vonni a szabályozói tőkéből.',
      'A bank saját hitelképességének romlásából eredő nyereség növeli a szabályozói tőkét.',
      'Ha az IRB szerinti várható veszteség meghaladja az értékvesztést, a hiányt le kell vonni a tőkéből.',
    ],
    correct: 2,
    explanation:
      'A saját hitelkockázatra / DVA-ra vonatkozó korrekció lényege, hogy a saját hitelképesség romlásából származó nyereség NEM vehető figyelembe. A többi igaz: nyereség csak hitelesítve, veszteség azonnal; goodwill-levonás; az IRB-EL hiánya levonandó (a többlet a T2 0,6%-áig beszámítható). (HitKock dia: Capital components)',
  },
  {
    id: 'new-bank-07',
    source: 'new',
    category: 'Bankszabályozás, kockázat és tőke',
    question: 'Melyik igaz?',
    options: [
      'A Herstatt-kockázat a likviditási kockázat egyik formája.',
      'A Herstatt-kockázat elszámolási kockázat: az egyik fél kifizeti az eladott devizát, de nem kapja meg a megvásároltat.',
      'A Herstatt-csődnél a partnerbankok megkapták a dollárt, de a márkát nem kapta meg a Herstatt.',
      'A Herstatt-kockázat abból fakad, hogy a devizaügylet két lába egy időben teljesül.',
    ],
    correct: 1,
    explanation:
      'A partnerbankok Frankfurtban már kifizették a márkát a Herstattnak, de az időzóna-különbség miatt a New Yorkban esedékes dollárt nem kapták meg, mert a bankot közben (1974. június 26.) likvidálták. Ez az elszámolási (settlement) kockázat; épp a két láb időbeli eltérése okozza. (HitKock dia: Herstatt → BCBS)',
  },
  {
    id: 'new-bank-08',
    source: 'new',
    category: 'Bankszabályozás, kockázat és tőke',
    question: 'Melyik igaz?',
    options: [
      'A Bázeli Bankfelügyeleti Bizottságot (BCBS) a G-10 hozta létre a BIS égisze alatt.',
      'A BCBS-t a 2008-as válság után hozták létre.',
      'A BCBS tagjai a nemzetközileg aktív kereskedelmi bankok.',
      'A BCBS az IMF égisze alatt működik.',
    ],
    correct: 0,
    explanation:
      'A Herstatt-csőd (1974) határokon átnyúló következményeire reagálva a G-10 állandó bizottságot hozott létre a Nemzetközi Fizetések Bankja (BIS) égisze alatt; tagjai jegybankok és szabályozó hatóságok képviselői, nem kereskedelmi bankok. (HitKock dia: Herstatt → BCBS)',
  },
  {
    id: 'new-bank-09',
    source: 'new',
    category: 'Bankszabályozás, kockázat és tőke',
    question: 'Melyik nem a Bázel I hiányossága?',
    options: [
      'Korlátozott kockázati differenciálás',
      'A portfólió diverzifikációs hatásainak figyelmen kívül hagyása',
      'Túlzott támaszkodás a belső modellekre',
      'Az értékpapírosítás nem megfelelő kezelése',
    ],
    correct: 2,
    explanation:
      'A Bázel I hiányosságai: korlátozott kockázati differenciálás, a kockázat lejárati szerkezetének és a diverzifikációnak/koncentrációnak a figyelmen kívül hagyása, az értékpapírosítás nem megfelelő kezelése. Belső hitelkockázati modelleket csak a Bázel II vezetett be; a belső modellekre való kisebb támaszkodás a Bázel III célja. (HitKock dia: Basel I → II → III)',
  },
  {
    id: 'new-bank-10',
    source: 'new',
    category: 'Bankszabályozás, kockázat és tőke',
    question: 'Melyik igaz?',
    options: [
      'A Bázel II vezette be a tőkeáttételi mutatót (leverage ratio).',
      'A Bázel II vezette be a hitelkockázat belső modelleken alapuló mérését.',
      'A Bázel II tőkekövetelményei anticiklikusak voltak.',
      'A Bázel II vezette be az explicit likviditási standardokat.',
    ],
    correct: 1,
    explanation:
      'A Bázel II hozta a jobb kockázatérzékenységet, a belső hitelkockázati módszereket, a működési kockázat explicit tőkekövetelményét és a 2–3. pillért. A leverage ratio és a likviditási standardok a Bázel III újításai, a Bázel II egyik hiányossága pedig épp a prociklikusság. (HitKock dia: Basel I → II → III)',
  },
  {
    id: 'new-bank-11',
    source: 'new',
    category: 'Bankszabályozás, kockázat és tőke',
    question: 'Melyik hamis?',
    options: [
      'A Bázel III a Bázel II lecserélése, nem a kiterjesztése.',
      'A Bázel III tőkeáttételi mutatója nem kockázatérzékeny.',
      'A Bázel III csökkentette a belső modellekre való támaszkodást.',
      'A Bázel III a tőke mennyiségét és minőségét is erősítette.',
    ],
    correct: 0,
    explanation:
      'A tananyag kifejezetten kiemeli: a Bázel III a Bázel II kiterjesztése, nem a lecserélése. A többi állítás a Bázel III tananyagbeli hozzájárulásai közé tartozik (nem kockázatérzékeny leverage ratio, kisebb modellfüggés, több és jobb minőségű tőke). (HitKock dia: Basel III is an extension…)',
  },
  {
    id: 'new-bank-12',
    source: 'new',
    category: 'Bankszabályozás, kockázat és tőke',
    question: 'Melyik igaz?',
    options: [
      'A 2. pillér a nyilvánosságra hozatal.',
      'A 3. pillér a felügyeleti felülvizsgálat.',
      'A 2. és a 3. pillért a Bázel III vezette be.',
      'A SREP a 2. pillér, a felügyeleti felülvizsgálat része.',
    ],
    correct: 3,
    explanation:
      'A Bázel II vezette be a felügyeleti felülvizsgálatot (2. pillér), amelynek eredménye a SREP, és a nyilvánosságra hozatalt (3. pillér). A rossz válaszok a két pillért, illetve a Bázel II-t és III-at cserélik fel. (HitKock dia: Basel I → II → III, Result of SREP)',
  },
  {
    id: 'new-bank-13',
    source: 'new',
    category: 'Bankszabályozás, kockázat és tőke',
    question: 'Melyik igaz?',
    options: [
      'A likviditási kockázat a hitelezési kockázat része.',
      'A kamatkockázat a piaci kockázat része.',
      'A hitelezési kockázat forrása a piacon kereskedett eszközök árának mozgása.',
      'A működési kockázat forrása az ügyfelek adósságszolgálati képessége.',
    ],
    correct: 1,
    explanation:
      'A hagyományos felosztásban a piaci kockázat (kamat-, likviditási, árfolyamkockázat) forrása a piacon kereskedett eszközök mozgása, a hitelezési kockázaté az ügyfelek adósságszolgálati képessége, a működési kockázat pedig „minden más”. (HitKock dia: A kockázatok hagyományos felosztása)',
  },
  {
    id: 'new-bank-14',
    source: 'new',
    category: 'Bankszabályozás, kockázat és tőke',
    question: 'Melyik igaz?',
    options: [
      'Az LGD-t elsősorban az ügyfél csődvalószínűsége határozza meg.',
      'A PD-t elsősorban az ügylet fedezeti struktúrája határozza meg.',
      'Az LGD-t elsősorban az ügylet fedezeti struktúrája határozza meg.',
      'A PD csak modell alapon becsülhető.',
    ],
    correct: 2,
    explanation:
      'A Loss = PD × LGD × EAD felbontásban az LGD a fedezeti struktúrától függ, a PD az ügyfél csődvalószínűsége, amely modell alapon vagy egyedi becsléssel is meghatározható. (HitKock dia: Hogyan határozzuk meg a veszteség-eloszlás függvényt?)',
  },

  // ---------------- Hitelezési folyamat és finanszírozási formák ----------------
  {
    id: 'new-bank-15',
    source: 'new',
    category: 'Hitelezési folyamat és finanszírozási formák',
    question: 'Melyik a hitelezési folyamat helyes sorrendje?',
    options: [
      'Felmérés → Értékesítés → Folyósítás → Jóváhagyás → Szerződés → Monitoring',
      'Értékesítés → Jóváhagyás → Felmérés → Folyósítás → Szerződés → Work-out',
      'Értékesítés → Felmérés → Folyósítás → Szerződés → Jóváhagyás → Monitoring',
      'Értékesítés → Felmérés → Jóváhagyás → Szerződés → Folyósítás → Monitoring',
    ],
    correct: 3,
    explanation:
      'A folyamat: értékesítés (targeting) → felmérés (assessment) → jóváhagyás (approval) → szerződéskötés (contracting) → folyósítás (disbursement) → monitoring, szükség esetén work-out; mindezt az ellenőrzés (credit control) kíséri. Folyósítani csak jóváhagyás és szerződés után lehet. (HitKock dia: A hitelezési folyamat)',
  },
  {
    id: 'new-bank-16',
    source: 'new',
    category: 'Hitelezési folyamat és finanszírozási formák',
    question: 'Melyik igaz?',
    options: [
      'Az ügyfélkockázat a PD-hez, az ügyleti kockázat az LGD-hez kapcsolódik.',
      'Az ügyfélkockázat az LGD-hez, az ügyleti kockázat a PD-hez kapcsolódik.',
      'Az ügyleti kockázat azt méri, mekkora eséllyel nem teljesít az ügyfél.',
      'A fedezet az ügyfélkockázat része.',
    ],
    correct: 0,
    explanation:
      'Ügyfélkockázat: mekkora az esélye, hogy az ügyfél nem teljesíti szerződéses kötelezettségét → PD. Ügyleti kockázat: milyen eszközök (pl. fedezet) állnak a bank rendelkezésére az ügyfél ellenőrzésére és nemfizetés esetén → LGD. (HitKock dia: Assesment)',
  },
  {
    id: 'new-bank-17',
    source: 'new',
    category: 'Hitelezési folyamat és finanszírozási formák',
    question: 'Melyik igaz?',
    options: [
      'A viselkedési scoring inkább a felméréshez kapcsolódik.',
      'A scoring-rating módszerek a szakértői becslés legegyedibb formái.',
      'Az 5C elemzés a szabály alapú felmérés eszköze.',
      'Az applikációs scoring inkább a felméréshez, a viselkedési inkább a monitoringhoz kapcsolódik.',
    ],
    correct: 3,
    explanation:
      'A szabványosítás fokozatai: egyedi, szakértői felmérés (5C, able/willing to pay, hitelbizottság) → szabály alapú felmérés-jóváhagyás → scoring-rating, ahol az applikációs scoring inkább a felmérést, a viselkedési inkább a monitoringot szolgálja. A scoring a legszabványosítottabb, az 5C a szakértői szinthez tartozik. (HitKock dia: A szabványosítás fokozatai)',
  },
  {
    id: 'new-bank-18',
    source: 'new',
    category: 'Hitelezési folyamat és finanszírozási formák',
    question: 'Melyik nem eleme a tananyagban szereplő 5C-nek?',
    options: ['Competition', 'Character', 'Capacity', 'Cycle'],
    correct: 0,
    explanation:
      'A tananyag 5C-je: Character, Capacity, Capital, Collateral, Cycle – azaz az ügyfél fizetni tud-e (able to pay) és fizetni akar-e (willing to pay). A versenyhelyzet (competition) nem szerepel. (HitKock dia: A szabványosítás fokozatai)',
  },
  {
    id: 'new-bank-19',
    source: 'new',
    category: 'Hitelezési folyamat és finanszírozási formák',
    question: 'Melyik igaz?',
    options: [
      'A vállalati monitoring szabály alapú eljárás.',
      'A lakossági monitoringban hozott döntés általában nem strukturált.',
      'A lakossági monitoring szorosan összefügg a CRM rendszerrel.',
      'A vállalati monitoringban problémás ügyfél esetén csak a kivonulás jöhet szóba.',
    ],
    correct: 2,
    explanation:
      'A lakossági monitoring szabály alapú és szorosan összefügg a CRM rendszerrel; a vállalati monitoring döntése általában nem strukturált. Problémás cégnél a finanszírozás a szerződési/fedezeti helyzet megerősítésével folytatható is, nem csak kivonulás lehetséges. (HitKock dia: Monitoring)',
  },
  {
    id: 'new-bank-20',
    source: 'new',
    category: 'Hitelezési folyamat és finanszírozási formák',
    question: 'Mi nem tartozik a retail hitelezés ügyletalapú jóváhagyásának szabályai közé?',
    options: [
      'Jövedelemarányos törlesztési mutató (JTM)',
      'Loan to Value (LTV)',
      'Pénzügyi kovenánsok (pl. DSCR)',
      'A felelős hitelezésről szóló 361/2009. kormányrendelet',
    ],
    correct: 2,
    explanation:
      'A retail jóváhagyás szabványosított: a 361/2009. kormányrendelet (felelős hitelezés), a JTM (32/2014. MNB rendelet) és az LTV határozza meg. Az egyedileg kikötött pénzügyi kovenánsok a vállalati hitelezés eszközei. (HitKock dia: Retail hitelezés, Kovenánsok)',
  },
  {
    id: 'new-bank-21',
    source: 'new',
    category: 'Hitelezési folyamat és finanszírozási formák',
    question: 'Melyik igaz?',
    options: [
      'A Home Equity hitel lakáscélú ingatlanfedezetes hitel.',
      'A Széchenyi kártya lakossági hitelkártya.',
      'A Home Equity hitel szabad felhasználású ingatlanfedezetes hitel.',
      'A Babaváró hitel mikrovállalkozásoknak szóló konstrukció.',
    ],
    correct: 2,
    explanation:
      'Az ingatlanfedezetes hitelek közül a Housing a lakáscélú, a Home Equity a szabad felhasználású. A Babaváró állam által refinanszírozott lakossági termék, a Széchenyi kártya (és a Patika hitel) mikrovállalkozásoknak szóló speciális konstrukció. (HitKock dia: Retail hitelezés)',
  },
  {
    id: 'new-bank-22',
    source: 'new',
    category: 'Hitelezési folyamat és finanszírozási formák',
    question: 'Melyik igaz?',
    options: [
      'A projektfinanszírozás a vállalati hitelezés speciális technikája.',
      'A JTM a vállalati hitelezés jóváhagyási korlátja.',
      'A vállalati hitelezésben nincs limitrendszer.',
      'A retail hitelezés ügyfélköre a lakosság és a nagyvállalatok.',
    ],
    correct: 0,
    explanation:
      'A vállalati hitelezés elemei: limitrendszer, minősítési rendszerek, tipikus termékek (forgóeszköz- és beruházási hitel, okmányos ügyletek) és speciális technikák (projektfinanszírozás, faktoring). A JTM lakossági mutató, a retail ügyfélkör pedig a lakosság és a MIKROvállalkozások. (HitKock dia: Retail és Vállalati hitelezés)',
  },
  {
    id: 'new-bank-23',
    source: 'new',
    category: 'Hitelezési folyamat és finanszírozási formák',
    question: 'Melyik igaz?',
    options: [
      'A BISZ (hitelinformációs rendszer) belső információforrás.',
      'Az adós számlaforgalma a banknál belső információforrás.',
      'Az adós banknál felhalmozott hiteltörténete külső információforrás.',
      'Az adós mérlege és eredménykimutatása belső információforrás.',
    ],
    correct: 1,
    explanation:
      'Belső forrás a személyes (on-site) találkozó és a bank saját kimutatásai az adósról: hiteltörténet, számlaforgalom, betétállomány, treasury műveletek. Külső forrás a mérleg és eredménykimutatás, a BISZ/D&B, a bankinformációk, az iparági, ágazati és tőzsdei információk. (HitKock dia: Belső források)',
  },
  {
    id: 'new-bank-24',
    source: 'new',
    category: 'Hitelezési folyamat és finanszírozási formák',
    question: 'Melyik pozitív kovenáns?',
    options: [
      'Negative pledge',
      'Pari passu sorrend fenntartása',
      'Osztalékfizetés korlátozása',
      'Tulajdonosváltás tiltása',
    ],
    correct: 1,
    explanation:
      'Pozitív kovenánsok: jogszabályi megfelelés, adófizetés, licencek megtartása, pari passu sorrend fenntartása, eszközök megőrzése, kapcsolt ügyletek megfelelősége. A negative pledge, az osztalékfizetés és a tulajdonosváltás korlátozása negatív kovenáns. (HitKock dia: Kovenánsok)',
  },
  {
    id: 'new-bank-25',
    source: 'new',
    category: 'Hitelezési folyamat és finanszírozási formák',
    question: 'Melyik nem negatív kovenáns?',
    options: [
      'Cross default',
      'Eszközértékesítések tiltása',
      'Alaptevékenység megváltoztatásának tiltása',
      'Adófizetési kötelezettségek teljesítése',
    ],
    correct: 3,
    explanation:
      'Az adófizetési kötelezettségek teljesítése pozitív kovenáns. Negatív kovenáns a tananyag szerint többek között a negative pledge, a további eladósodás, az M&A, az eszközértékesítés és az alaptevékenység-váltás tiltása, valamint a cross default. (HitKock dia: Kovenánsok)',
  },
  {
    id: 'new-bank-26',
    source: 'new',
    category: 'Hitelezési folyamat és finanszírozási formák',
    question: 'Melyik igaz?',
    options: [
      'A DSRA adósságszolgálat-fedezeti mutató.',
      'A DSCR adósságszolgálati tartalékszámla.',
      'Az Eladósodás / EBITDA mutató negatív kovenáns.',
      'A DSCR pénzügyi kovenáns.',
    ],
    correct: 3,
    explanation:
      'Pénzügyi kovenánsok: Eladósodás/EBITDA, DSCR (debt service coverage ratio – adósságszolgálat-fedezeti mutató) és DSRA (debt service reserve account – adósságszolgálati tartalékszámla). A rossz válaszok a DSCR és a DSRA jelentését, illetve a pénzügyi és negatív kovenáns kategóriát cserélik fel. (HitKock dia: Kovenánsok)',
  },
  {
    id: 'new-bank-27',
    source: 'new',
    category: 'Hitelezési folyamat és finanszírozási formák',
    question: 'Melyik személyi biztosíték?',
    options: ['Óvadék', 'Jelzálog', 'Közraktárjegy', 'Készfizető kezesség'],
    correct: 3,
    explanation:
      'Személyi biztosíték a sortartó és készfizető kezesség, a bankgarancia, a garancia intézmény által kibocsátott és az állami garancia. Az óvadék és a jelzálog dologi, a közraktárjegy (és az akkreditív) okmányos biztosíték. (HitKock dia: Fedezetek, biztosítékok)',
  },
]
