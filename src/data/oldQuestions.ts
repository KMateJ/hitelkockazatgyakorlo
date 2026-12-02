import type { Question } from './types'

/**
 * A régi ZH digitalizált kérdései (zh_3.jpg → 1–6., regi_zh1.jpg → 7–12., regi_zh2.jpg → 13–20. kérdés).
 * A `correct` mező alapesetben a lapon bekarikázott válasz; ahol szakmailag
 * vitatható volt, ott `note` jelzi.
 */
export const OLD_QUESTIONS: Question[] = [
  {
    id: 'old-01',
    source: 'old',
    category: 'Tőkeszámítás, veszteségeloszlás és IFRS 9',
    question: 'Melyik igaz?',
    options: [
      'Az LGD megmutatja, hogy csőd esetén mekkora lesz a hitelhez kapcsolódó veszteség.',
      'Az aggregálási probléma azt jelenti, hogy különböző veszteségeloszlások hányadosaként határozzuk meg egy portfólió veszteségeloszlását.',
      'A csődvalószínűség megmutatja, hogy mekkora a valószínűsége annak, hogy egy portfólión a veszteség pontosan a kockázati értékkel lesz egyenlő.',
      'Az EAD megmutatja, hogy egy hitelnek mekkora a fedezetekkel csökkentett része.',
    ],
    correct: 0,
    explanation:
      'Az LGD (loss given default) a csőd esetén bekövetkező veszteség (aránya); Veszteség = PD × LGD × EAD. Az EAD a csődkori kitettség, nem a fedezettel csökkentett rész – a fedezet az LGD-t csökkenti. A PD egy adós csődjének valószínűsége, nem a VaR-ral egyező veszteségé. Az aggregálási probléma az egyedi kockázatok portfólió-szintű összegzésének (korrelációk) nehézsége, nem eloszlások hányadosa.',
  },
  {
    id: 'old-02',
    source: 'old',
    category: 'Klasszifikációs és scoring módszerek',
    question: 'A naiv Bayes-i eljárásban',
    options: [
      'Feltesszük, hogy a magyarázó változók együttes eloszlása kisebb, mint az ezek peremeloszlásainak szorzata.',
      'Lineáris regressziót alkalmazunk.',
      'Feltesszük, hogy az egyes magyarázó változók egymástól függetlenek.',
      'Logisztikus regressziót alkalmazunk.',
    ],
    correct: 2,
    explanation:
      'A naiv Bayes lényege a (csoporton belüli) függetlenségi feltevés: az együttes eloszlás a peremeloszlások SZORZATA (nem kisebb annál). Így a log-odds a változónkénti „weight of evidence”-szerű tagok összegére bomlik. Nem regressziós eljárás; a logisztikus regresszió a „SAS módszer” általánosításában jelenik meg.',
  },
  {
    id: 'old-03',
    source: 'old',
    category: 'Klasszifikációs és scoring módszerek',
    question: 'Melyik igaz?',
    options: [
      'A lineáris regresszió alapfeltevései megegyeznek az LDA alapfeltevéseivel.',
      'Mind az LDA, mind a lineáris regresszió szerint az egyes magyarázó változók súlyai arányosak a kovariancia mátrix inverzének és a várható érték vektorok különbségének a szorzatával.',
      'Az LDA Fisher-féle közelítése felteszi, hogy a magyarázó változók normális eloszlásúak.',
      'A Fisher-féle eljárás minimalizálja a csoportok közti távolságot.',
    ],
    correct: 1,
    explanation:
      'Mindkét módszer súlyvektora ∝ Σ⁻¹(μ₁ − μ₀), ezért az eredményük lényegében megegyezik – a feltevéseik viszont eltérnek. A Fisher-féle megközelítés nem igényel normalitást: a csoportok KÖZTI szórást maximalizálja a csoportokon belülihez képest (nem minimalizálja a távolságot).',
  },
  {
    id: 'old-04',
    source: 'old',
    category: 'Klasszifikációs és scoring módszerek',
    question: 'Mi a weight of evidence?',
    options: [
      'A log-odds ratio inverze.',
      'A magyarázó változók becsült együtthatói a logisztikus regresszióban.',
      'A hibatag súlya az LDA-ban.',
      'A magyarázó változók csődösök és nem csődösök közötti előfordulási valószínűségének a hányadosa.',
    ],
    correct: 3,
    explanation:
      'A WoE egy kategória előfordulási valószínűségének aránya a nem csődösök és a csődösök között (pontosabban ennek logaritmusa). A naiv Bayes log-oddsa ezek összegeként áll elő, a „SAS módszerben” pedig a kategóriák woe-értéke lesz a logisztikus regresszió magyarázó változója – tehát nem maga az együttható.',
  },
  {
    id: 'old-05',
    source: 'old',
    category: 'Klasszifikációs és scoring módszerek',
    question: 'Melyik igaz?',
    options: [
      'A hozamgörbe emelkedése általában csökkenti az NII-t.',
      'A distance to default fordítottan arányos az eszközérték és a hitelek nominális értékének különbségével.',
      'Khi-négyzet statisztika alkalmatlan folytonos változók diszkretizálására.',
      'Az opciós alapú módszernél az eszközök eloszlása normális.',
    ],
    correct: 3,
    explanation:
      'Az opciós (Merton/KMV) módszer az eszközérték normális eloszlására (pontosabban normális hozamaira) építve számol: a DD azt mutatja, hány szórásnyira van az eszközérték a csődküszöbtől, vagyis EGYENESEN arányos az eszközérték és a nominális adósság különbségével. A khi-négyzet statisztika épp a diszkretizálás (kategóriák összevonása) egyik eszköze.',
    note:
      'A régi ZH-n ez volt bekarikázva. Szigorúan véve a Merton-modellben az eszközérték lognormális (a hozam normális); az NII hozamgörbe-érzékenysége pedig a bank átárazási pozíciójától függ – a tananyag ezt nem rögzíti.',
  },
  {
    id: 'old-06',
    source: 'old',
    category: 'Klasszifikációs és scoring módszerek',
    question: 'Statisztikai döntéselméletben',
    options: [
      'Megpróbáljuk megbecsülni, mekkora a csőd feltételes valószínűsége.',
      'A cut-off-ot úgy választjuk meg, hogy a csőd és nem csőd feltételes valószínűsége megegyezzen.',
      'Megbecsüljük az egyes magyarázó változók előfordulási valószínűségét.',
      'Outlier-ek használatának nincs értelme.',
    ],
    correct: 0,
    explanation:
      'A statisztikai döntéselméleti keretben a csőd magyarázó változókra vett feltételes valószínűségét becsüljük, erre épül a döntés. A cut-off-nál nem a valószínűségeket, hanem a statisztikai hibák várható (költséggel súlyozott) értékét tesszük egyenlővé.',
  },
  {
    id: 'old-07',
    source: 'old',
    category: 'Klasszifikációs és scoring módszerek',
    question: 'Melyik hamis?',
    options: [
      'A lineáris regresszió szerint becsült feltételes valószínűség nagyobb lehet, mint egy.',
      'A négyzetes diszkriminancia függvényt akkor használjuk az LDA-ban, ha a magyarázó változók kovariancia mátrixa megegyezik a csődösök és a nem csődösök esetében.',
      'A 0 cut-off általában nem optimális az LDA-ban.',
      'Az LDA és a lineáris regresszió eredménye lényegében megegyezik.',
    ],
    correct: 1,
    explanation:
      'Ha a két csoport kovariancia mátrixa MEGEGYEZIK, a diszkriminancia függvény lineáris (LDA); négyzetes (kvadratikus) függvény akkor kell, ha a kovariancia mátrixok ELTÉRNEK. A többi állítás igaz: a lineáris valószínűségi modell becslése kilóghat a [0,1] intervallumból, a 0 cut-off csak egyenlő prior és költségek mellett optimális, az LDA és az OLS együtthatói pedig arányosak.',
  },
  {
    id: 'old-08',
    source: 'old',
    category: 'Klasszifikációs és scoring módszerek',
    question: 'Melyik nem „tisztátalansági” index?',
    options: ['Elemi', 'Gini', 'Entrópia', 'Weight of evidence'],
    correct: 3,
    explanation:
      'A döntési fák csomópontjainak szétválasztásánál tisztátalansági (impurity) mértékeket használunk: elemi (téves besorolási arány), Gini-index, entrópia. A Weight of Evidence (WoE) a változók kategóriáinak kódolására / diszkretizálására szolgáló mérőszám, nem tisztátalansági index.',
  },
  {
    id: 'old-09',
    source: 'old',
    category: 'Klasszifikációs és scoring módszerek',
    question: 'Melyik igaz?',
    options: [
      'A magyarázó változók diszkretizálása növeli a becslés pontosságát.',
      'A cut-off megválasztásának a helyes módja, ha az első és másodfajú hiba költségének a várható értéke megegyezik.',
      'A magyarázó változókat azért kell diszkretizálni, mert a csődvalószínűség és a magyarázó változó közti kapcsolat lineáris.',
      'A cut-off megválasztásának helyes módja, ha az első és másodfajú hiba előfordulásának a valószínűsége megegyezik.',
    ],
    correct: 1,
    explanation:
      'A cut-off-nál a hibák költségét kell figyelembe venni: a határon az első- és másodfajú hiba várható költsége (valószínűség × költség) legyen egyenlő. Pusztán a valószínűségek egyenlősége figyelmen kívül hagyja, hogy egy elfogadott rossz ügyfél sokkal drágább, mint egy elutasított jó. A diszkretizálás információvesztéssel jár (nem növeli a pontosságot), és épp a NEM lineáris kapcsolat miatt alkalmazzuk.',
  },
  {
    id: 'old-10',
    source: 'old',
    category: 'Klasszifikációs és scoring módszerek',
    question: 'Melyik igaz?',
    options: [
      'A prior correction a becsült együtthatók közül csak a konstanst befolyásolja.',
      'A prior correction célja, hogy a visszautasított ügyfelek várható viselkedését is figyelembe vegye a becslésben.',
      'Reject inference-re akkor van szükség, ha a populációban és a mintában nem egyezik meg a csődösök aránya.',
      'A reject inference-nek a gyakorlatban nincs jelentősége, ha a felülbírálati döntések aránya magas.',
    ],
    correct: 0,
    explanation:
      'A prior correction a mintában túlreprezentált (pl. túlmintavételezett) csődösök miatti torzítást korrigálja: logisztikus regressziónál ez csak a konstanst tolja el, a meredekségi együtthatók konzisztensek maradnak. A visszautasított ügyfelek viselkedésének becslése a reject inference feladata, nem a prior correctioné – a két fogalom a b) és c) válaszban fel van cserélve.',
    note:
      'A régi ZH-n a b) volt bekarikázva, de az a reject inference definíciója. A szakirodalom (King–Zeng) alapján az a) a helyes. Ha a tananyag mást mond, jelezd és javítom.',
  },
  {
    id: 'old-11',
    source: 'old',
    category: 'Modellvalidáció',
    question: 'Melyik hamis?',
    options: [
      'A ROC görbe megmutatja, hogy a jó ügyfelek hány százalékát kell kizárni a rossz ügyfelek meghatározott százalékának a kizárásához.',
      'A CAP görbe megmutatja, hogy a teljes portfólió hány százalékát kell kizárni a rossz ügyfelek meghatározott százalékának a kizárásához.',
      'A LIFT görbe megmutatja, hogy a scoring egyes percentiliseiben mekkora a jó ügyfelek aránya.',
      'A Kolmogorov–Szmirnov statisztika két eloszlás maximális távolsága.',
    ],
    correct: 2,
    explanation:
      'A tananyag szerint a LIFT görbe azt mutatja, hogy a scoring egyes percentiliseiben mekkora a ROSSZ ügyfelek aránya – nem a jóké. A ROC a rosszak arányát a jók arányának függvényében, a CAP a teljes portfólió függvényében ábrázolja; a KS a jó és rossz ügyfelek kumulált score-eloszlásának maximális távolsága.',
  },
  {
    id: 'old-12',
    source: 'old',
    category: 'Likviditási és kamatkockázat (SVB)',
    question: 'Melyik igaz?',
    options: [
      'Az NSFR a rövid távú likviditást méri.',
      'Az LCR mutató nevezőjében szerepel a HQLA.',
      'Az LCR mutató értéke javul, ha növekszik a jegybanki tartalék.',
      'Az NSFR számlálójában súlyozott eszközelemek vannak.',
    ],
    correct: 2,
    explanation:
      'LCR = HQLA / 30 napos nettó készpénzkiáramlás. A jegybanki tartalék a legjobb minőségű (Level 1) likvid eszköz, így a SZÁMLÁLÓT növeli → az LCR javul. Az NSFR a hosszabb távú (1 éves) strukturális likviditást méri; számlálójában a rendelkezésre álló stabil forrás (súlyozott források), nevezőjében az előírt stabil forrás (súlyozott eszközök) áll.',
  },
  {
    id: 'old-13',
    source: 'old',
    category: 'Tőkeszámítás, veszteségeloszlás és IFRS 9',
    question: 'Melyik hamis?',
    options: [
      'A hitelportfólió veszteségeloszlásának várható értéke a bank eredményét közvetlenül nem befolyásolja.',
      'A tőkeigény a veszteségeloszlásból számított kockáztatott érték és a várható veszteség különbsége.',
      'A veszteségeloszlás módusza kisebb, mint az átlagos veszteség.',
      'A tőkeigény és a várható veszteség különbségére a bank céltartalékot képez.',
    ],
    correct: 0,
    explanation:
      'A várható veszteség (EL) „üzleti költség”: a bank beárazza a kamatba és céltartalékot képez rá, ami közvetlenül az eredményt terheli – így az állítás hamis. A nem várt veszteséget (UL = VaR − EL) tőkével fedezi. A veszteségeloszlás jobbra ferde, ezért a módusz az átlag alatt van.',
    note:
      'A d) állítás is pontatlan: céltartalékot a VÁRHATÓ veszteségre képez a bank, nem a tőkeigény és az EL különbségére. A régi ZH-n az a) volt bekarikázva.',
  },
  {
    id: 'old-14',
    source: 'old',
    category: 'Tőkeszámítás, veszteségeloszlás és IFRS 9',
    question: 'Melyik igaz?',
    options: [
      'A BIS modell inputja a hosszú távú (TTC) PD.',
      'A BIS modell inputja a rövid távú (PIT) PD.',
      'A BIS modell outputja a hosszú távú PD.',
      'A BIS modell outputja a hosszú távú LGD.',
    ],
    correct: 0,
    explanation:
      'A Bázel II/III IRB (BIS) tőkeformula inputja a hosszú távú, ciklusközömbös (through-the-cycle) PD; ebből a Vasicek-féle egyfaktoros modell egy stresszelt (feltételes) PD-t és végső soron tőkeigényt számol. A PD és LGD tehát input, nem output.',
  },
  {
    id: 'old-15',
    source: 'old',
    category: 'Tőkeszámítás, veszteségeloszlás és IFRS 9',
    question: 'Mikor kell első kosárból (Stage 1) második kosárba (Stage 2) sorolni egy ügyletet?',
    options: [
      'Amikor a szerződés szerinti pénzáramlások megérkezésére már nem lehet alátámasztottan számítani.',
      'Amikor jelentős növekedés történik az ügylet hitelkockázatában a befogadáskori szinthez képest.',
      'Amikor megszűnnek a nemteljesítési feltételek (nem elnyelő default állapot).',
      'Amikor a hitelező hitelezési veszteséget szenved el.',
    ],
    correct: 1,
    explanation:
      'IFRS 9 szerint a Stage 2-be sorolás feltétele a hitelkockázat jelentős növekedése (SICR) a kezdeti megjelenítéshez képest; ekkor 12 havi helyett teljes élettartamra vetített várható veszteséget kell elszámolni. A pénzáramlások elmaradása / nemteljesítés már Stage 3, a default megszűnése pedig visszasorolás.',
  },
  {
    id: 'old-16',
    source: 'old',
    category: 'Hitelezési folyamat és finanszírozási formák',
    question: 'Mi nem tartozik a projekthitelek kivitelezési kockázatába?',
    options: [
      'Létrejön-e a projekt célja.',
      'A projekt megvalósításának költségei az előzetes terveknek megfelelően alakulnak.',
      'A projekt tulajdonosai megszüntetik a projektcéget.',
      'A megvalósult projekt bevételei az előzetes terveknek megfelelően alakulnak-e.',
    ],
    correct: 2,
    explanation:
      'A kivitelezési (completion) kockázat arra vonatkozik, hogy a projekt megvalósul-e, a tervezett költségkereten és időben, és a tervezett teljesítménnyel / bevételtermelő képességgel. A projektcég tulajdonosi döntéssel történő megszüntetése nem kivitelezési, hanem szponzori / jogi kockázat.',
    note: 'A bevételek alakulását sok tankönyv inkább piaci kockázatnak tekinti – ellenőrizd a tananyag definícióját.',
  },
  {
    id: 'old-17',
    source: 'old',
    category: 'Hitelezési folyamat és finanszírozási formák',
    question: 'Melyik nem eszközalapú finanszírozás?',
    options: ['Faktoring', 'Lízing', 'Közraktárjegyes finanszírozás', 'Projekthitel'],
    correct: 3,
    explanation:
      'Az eszközalapú finanszírozásnál a hitel egy konkrét, elkülöníthető eszközhöz kötődik (követelés – faktoring, tárgyi eszköz – lízing, áru – közraktárjegy). A projekthitel a projekt jövőbeli pénzáramlásán (cash-flow) alapul, nem egy eszköz értékén.',
  },
  {
    id: 'old-18',
    source: 'old',
    category: 'Fizetési mérleg alapú válságok',
    question: 'Melyek a fizetési mérleg összetevői?',
    options: [
      'Folyó fizetési mérleg, tőkemérleg (tőketranszferek)',
      'Árumérleg, szolgáltatásmérleg, nettó pénzügyi megtakarítások',
      'Nettó pénzügyi megtakarítások, folyó kamatfizetés',
      'Áru- és szolgáltatásmérleg, tőkemérleg (tőketranszferek)',
    ],
    correct: 0,
    explanation:
      'A tananyag szerint a folyó fizetési mérleg = áru- és szolgáltatásmérleg + elsődleges jövedelmek + másodlagos jövedelmek egyenlege; ehhez jön a tőkemérleg (tőketranszferek, pl. beruházási célú EU-források), a kettő összege a külső finanszírozási képesség. Az „áru- és szolgáltatásmérleg + tőkemérleg” kihagyja a jövedelemegyenlegeket. (Ikerdeficit és adósságválságok előadás)',
  },
  {
    id: 'old-19',
    source: 'old',
    category: 'Fizetési mérleg alapú válságok',
    question: 'A beáramló működő tőke (FDI) rendszerint ellensúlyozza az államadósság növekedését.',
    options: [
      'Az állítás nem igaz.',
      'Az állítás csak leértékelődő árfolyam mellett igaz.',
      'Az állítás csak alacsony kamatlábak mellett igaz.',
      'Az állítás csak magas növekedési ráta esetén igaz.',
    ],
    correct: 0,
    explanation:
      'Az FDI a KÜLSŐ (ország)adósság oldalán jelenik meg: a külső finanszírozási igény FDI-vel nem fedezett része növeli a külső adósságot. Az államadósság változását viszont az elsődleges egyenleg, a kamatkiadás, az átértékelődés és a költségvetés eszközváltozásai határozzák meg – ebben az FDI nem szerepel. Kamatszinthez kötött feltételt a tananyag nem említ. (Ikerdeficit és adósságválságok előadás)',
    note: 'A régi ZH-n a „csak alacsony kamatlábak mellett igaz” volt bekarikázva, de a tananyag ezt nem támasztja alá, ezért itt „Az állítás nem igaz” a helyes válasz.',
  },
  {
    id: 'old-20',
    source: 'old',
    category: 'Buborék alapú válságok',
    question: 'Mi volt a globális pénzügyi válságot elindító pénzügyi innováció?',
    options: [
      'Subprime hitelezés és a CDO-k piaca',
      'Globális értéklánc finanszírozás és az LBO-k piaca',
      'Subprime hitelezés és az LBO-k piaca',
      'Globális értéklánc finanszírozás és a CDO-k piaca',
    ],
    correct: 0,
    explanation:
      'A 2007–2008-as válságot az amerikai másodrendű (subprime) jelzáloghitelezés és az ezekből értékpapírosított, tranche-okra bontott CDO-k (collateralized debt obligation) piaca indította el: a kockázat átláthatatlanul szóródott szét a pénzügyi rendszerben.',
  },
]
