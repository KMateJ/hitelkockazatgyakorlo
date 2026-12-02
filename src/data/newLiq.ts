import type { Question } from './types'

export const NEW_LIQ: Question[] = [
  {
    id: 'new-liq-01',
    source: 'new',
    category: 'Likviditási és kamatkockázat (SVB)',
    question: 'Melyik igaz?',
    options: [
      'A Bázeli likviditási standardok a finanszírozási, a Bázeli piaci kockázati standardok a piaci (trading) likviditási kockázatra fókuszálnak;',
      'A piaci (trading) likviditási kockázat annak a kockázata, hogy a bank nem tudja teljesíteni várt és nem várt pénzáramlási és fedezeti igényeit;',
      'A finanszírozási likviditási kockázat annak a kockázata, hogy egy pozíció a piac elégtelen mélysége miatt csak jelentős árhatással zárható le;',
      'A Bázeli likviditási standardok elsősorban a piaci (trading) likviditási kockázatra fókuszálnak;',
    ],
    correct: 0,
    explanation:
      'A tananyag két fogalmat különít el: a finanszírozási likviditási kockázat (a pénzáramlási és fedezeti igények teljesítése) a likviditási standardok, a piaci likviditási kockázat (pozíció lezárása árhatás nélkül) a piaci kockázati standardok fókusza. A két rossz definíciós állítás a két fogalmat felcseréli. (HitKock dia: What is liquidity risk?)',
  },
  {
    id: 'new-liq-02',
    source: 'new',
    category: 'Likviditási és kamatkockázat (SVB)',
    question: 'Melyik NEM endogén (bankspecifikus) oka a finanszírozási likviditási kockázatnak?',
    options: [
      'Leminősítés miatti piaci bizalomvesztés',
      'A partnerek többletfedezet-igénye váratlan piaci események miatt',
      'Az ügyfelek elektronikus pénzmozgatási lehetősége (internetbank)',
      'Beágyazott opciót tartalmazó szerződésekből eredő váratlan kiáramlás',
    ],
    correct: 2,
    explanation:
      'Az ügyfélviselkedés (internetbank, betétek gyors elektronikus átcsoportosítása) és a volatilisebb forrásokra való átállás exogén, piaci eredetű ok. A leminősítés (eseményvezérelt), a többletfedezet-igény és a beágyazott opciós kiáramlás (ügylet- és termékvezérelt) endogén okok. (HitKock dia: causes of funding liquidity risk)',
  },
  {
    id: 'new-liq-03',
    source: 'new',
    category: 'Likviditási és kamatkockázat (SVB)',
    question: 'Melyik hamis?',
    options: [
      'Az LCR célja, hogy a bank 30 napos, súlyos likviditási stresszben is fedezni tudja likviditási igényét;',
      'Az LCR számlálójában a meg nem terhelt, magas minőségű likvid eszközök (HQLA) állnak;',
      'Az LCR nevezője a 30 napos készpénz-kiáramlás és -beáramlás különbsége;',
      'Az LCR egyéves horizonton a rendelkezésre álló és az előírt stabil forrás arányát méri;',
    ],
    correct: 3,
    explanation:
      'Az egyéves horizont és az ASF/RSF arány az NSFR jellemzője, nem az LCR-é. Az LCR = HQLA / (30 napos kiáramlás − beáramlás), célja a 30 napos súlyos stresszhelyzet átvészelése. (HitKock dia: LCR, NSFR)',
  },
  {
    id: 'new-liq-04',
    source: 'new',
    category: 'Likviditási és kamatkockázat (SVB)',
    question: 'Melyik NEM a HQLA fundamentális jellemzője a tananyag szerint?',
    options: [
      'Alacsony hitel- és piaci kockázat',
      'Elkötelezett árjegyzők (market makerek) jelenléte',
      'Könnyű és biztos értékelhetőség',
      'Alacsony korreláció a kockázatos eszközökkel',
    ],
    correct: 1,
    explanation:
      'Az elkötelezett árjegyzők jelenléte piaci (market-related) jellemző, akárcsak az aktív, nagy piac, az alacsony piaci koncentráció és a „flight to quality”. Fundamentális jellemző az alacsony hitel- és piaci kockázat, a könnyű értékelhetőség, az alacsony korreláció a kockázatos eszközökkel és a jegyzett tőzsdei piac. (HitKock dia: LCR – HQLA jellemzői)',
  },
  {
    id: 'new-liq-05',
    source: 'new',
    category: 'Likviditási és kamatkockázat (SVB)',
    question: 'Melyik igaz?',
    options: [
      'Az NSFR arra ösztönöz, hogy a bank a HQLA-állományt a 30 napos horizonton épp túl lejáró forrásokból finanszírozza;',
      'Az NSFR 30 napos stresszforgatókönyv alapján határozza meg a minimális stabil forrást;',
      'Az NSFR célja a rövid lejáratú nagybani (wholesale) finanszírozásra való túlzott támaszkodás korlátozása;',
      'Az NSFR-ben a saját tőke nem számít rendelkezésre álló stabil forrásnak;',
    ],
    correct: 2,
    explanation:
      'Az NSFR a rövid távú wholesale forrásokra való túlzott támaszkodást korlátozza, egyéves horizonton. Épp arra ösztönöz, hogy a HQLA-t NE a 30 napon épp túl lejáró forrásokból finanszírozza a bank, és a saját tőke 100%-ban ASF. (HitKock dia: NSFR)',
  },
  {
    id: 'new-liq-06',
    source: 'new',
    category: 'Likviditási és kamatkockázat (SVB)',
    question: 'Melyik igaz?',
    options: [
      'A források az LCR-t javítják, az NSFR-t rontják;',
      'Az eszközök az LCR-t és az NSFR-t egyaránt javítják;',
      'A források az NSFR-t rontják, mert növelik az előírt stabil forrást (RSF);',
      'Az eszközök az LCR-t javítják, az NSFR-t rontják;',
    ],
    correct: 3,
    explanation:
      'A tananyag szerint az eszközök pozitívan hatnak az LCR-re (likvid eszköz, beáramlás), de negatívan az NSFR-re (RSF-et igényelnek); a források fordítva: rontják az LCR-t (kiáramlás), javítják az NSFR-t (ASF). (HitKock dia: Bringing LCR and NSFR together)',
  },
  {
    id: 'new-liq-07',
    source: 'new',
    category: 'Likviditási és kamatkockázat (SVB)',
    question: 'Melyik igaz?',
    options: [
      'Az LCR-ben a stabil lakossági betétekre alacsonyabb kiáramlási faktor vonatkozik, mint a kevésbé stabil lakossági betétekre;',
      'A pénzügyi intézményektől származó, 30 napon belül lejáró betétekre alacsony, 5%-os kiáramlási faktor vonatkozik;',
      'A fedezett kötvények (covered bond) levonás nélkül, 100%-on számítanak be a HQLA-ba;',
      'A jegybanknál elfogadható eszközök jellemzően nem minősülnek HQLA-nak;',
    ],
    correct: 0,
    explanation:
      'A tananyag LCR-példájában a stabil lakossági betét 5%-os, a kevésbé stabil 10%-os kiáramlási faktort kap. A pénzügyi intézményi 30 napos betét 100%-ban kiáramlik, az AA- fedezett kötvény csak 85%-on számít, a HQLA pedig jellemzően épp jegybanknál elfogadható eszköz. (HitKock dia: LCR calculation)',
  },
  {
    id: 'new-liq-08',
    source: 'new',
    category: 'Likviditási és kamatkockázat (SVB)',
    question: 'Melyik igaz?',
    options: [
      'Az igénybe nem vett hitelkeretek az NSFR-ben rendelkezésre álló stabil forrásként (ASF) jelennek meg;',
      'Az igénybe nem vett hitelkeretek az LCR-ben kiáramlásként, az NSFR-ben előírt stabil forrásként (RSF) jelennek meg;',
      'Az igénybe nem vett hitelkeretek az LCR-ben beáramlásként javítják a mutatót;',
      'A mérlegen kívüli tételek a likviditási mutatók számításánál figyelmen kívül maradnak;',
    ],
    correct: 1,
    explanation:
      'A mérlegen kívüli (Off B/S) igénybe nem vett hitelkeretek mindkét mutatót rontják: az LCR-ben kiáramlásként, az NSFR-ben stabilforrás-igényként (RSF) szerepelnek (a példában mindkettőnél 5%-os faktorral). (HitKock dia: LCR és NSFR calculation)',
  },
  {
    id: 'new-liq-09',
    source: 'new',
    category: 'Likviditási és kamatkockázat (SVB)',
    question: 'Melyik igaz?',
    options: [
      'A Bázel III előtt nem létezett nemzetközileg harmonizált likviditási standard;',
      'A Bázeli Bizottság likviditáskezelési alapelveit jóval a Lehman-csőd előtt publikálta;',
      'Az erős tőkekövetelmény önmagában elégséges feltétele a bankszektor stabilitásának;',
      'Az LCR és az NSFR már a Bázel II első pillérének része volt;',
    ],
    correct: 0,
    explanation:
      'Harmonizált likviditási standardot csak a Bázel III vezetett be (LCR, NSFR). A tananyag szerint az erős tőke szükséges, de nem elégséges feltétel, a likviditás egyformán fontos; az alapelveket ironikus módon csak napokkal a Lehman-csőd UTÁN publikálták. (HitKock dia: Basel III liquidity standards)',
  },
  {
    id: 'new-liq-10',
    source: 'new',
    category: 'Likviditási és kamatkockázat (SVB)',
    question: 'Mi NEM tartozik a finanszírozási likviditás (funding liquidity) tananyagbeli jelentései közé?',
    options: [
      'A pénzbeáramlások és -kiáramlások egyensúlyának fenntartása időben',
      'Források bevonása a nagybani pénzpiacon, amikor szükség van rájuk',
      'Eszköz gyors pénzzé tétele tőkeveszteség és kamatbüntetés nélkül',
      'A nem várt veszteségek fedezése szavatoló tőkével',
    ],
    correct: 3,
    explanation:
      'A nem várt veszteség tőkével való fedezése a tőkemegfelelés (szolvencia) kérdése, nem a likviditásé. A finanszírozási likviditás három jelentése: a ki- és beáramlások egyensúlya, forrásbevonás a wholesale piacon, illetve eszköz gyors, veszteség nélküli pénzzé tétele. (HitKock dia: What does funding liquidity mean)',
  },
  {
    id: 'new-liq-11',
    source: 'new',
    category: 'Likviditási és kamatkockázat (SVB)',
    question: 'Mi indította el az SVB elleni bankrohamot 2023. március 8-án?',
    options: [
      'A kötvényportfólión elszenvedett 1,8 mrd USD veszteség és a 2,25 mrd USD-s tőkeemelési terv bejelentése',
      'A Fed váratlan kamatcsökkentése',
      'A hitelportfólió tömeges bedőlése',
      'A First Citizens Bank felvásárlási ajánlata',
    ],
    correct: 0,
    explanation:
      'Március 8-án az SVB bejelentette 1,8 mrd USD-s kötvényveszteségét és részvénykibocsátási tervét, ezt követte a Moody\'s-leminősítés, majd március 9-én 42 mrd USD kivonási kísérlet. A First Citizens csak március 26-án vásárolta meg az áthidaló bankot. (SVB eset: timeline)',
  },
  {
    id: 'new-liq-12',
    source: 'new',
    category: 'Likviditási és kamatkockázat (SVB)',
    question: 'Melyik igaz?',
    options: [
      'Március 12-én a hatóságok bejelentették, hogy csak a biztosított betétek térülnek meg;',
      'Az SVB-t a bankroham előtt teljes egészében megvásárolta a First Citizens Bank;',
      'Március 10-én a felügyelet átvette a bankot, a betéteket az FDIC által létrehozott áthidaló bankba (bridge bank) helyezték;',
      'Az SVB anyavállalata, az SVB Financial Group a bank bezárása után is fizetőképes maradt;',
    ],
    correct: 2,
    explanation:
      'Március 10-én a kaliforniai felügyelet átvette a bankot, vevő híján a betétek az FDIC áthidaló bankjába kerültek. Március 12-én a nem biztosított betétek visszafizetését is garantálták, az anyavállalat március 17-én csődöt jelentett, a First Citizens pedig csak március 26-án vette meg a bridge bankot (90 mrd USD értékpapír nélkül). (SVB eset: timeline)',
  },
  {
    id: 'new-liq-13',
    source: 'new',
    category: 'Likviditási és kamatkockázat (SVB)',
    question: 'Melyik hamis? (SVB a nagy amerikai bankokhoz képest, 2022 Q4)',
    options: [
      'Az SVB-nél a nem biztosított betétek aránya messze meghaladta a nagy bankokét;',
      'Az SVB CET1-mutatója jóval elmaradt a nagy bankokétól, ez okozta a bizalomvesztést;',
      'Az SVB eszközeinek nagyobb részét értékpapírok, nem hitelek tették ki;',
      'Az SVB értékpapír-portfóliójának nagyobb része lejáratig tartott (HTM) értékpapír volt;',
    ],
    correct: 1,
    explanation:
      'Az SVB CET1/RWA mutatója (12%) magasabb volt a nagy bankok átlagánál (10%) – a gond a nem realizált veszteségek miatti valós tőkehelyzet volt, amelyet a szabályozói mutató nem mutatott. Igaz: 94% vs. 41% nem biztosított betét, 55% értékpapír vs. 35% hitel, az értékpapírok 78%-a HTM. (SVB eset: Peer comparison)',
  },
  {
    id: 'new-liq-14',
    source: 'new',
    category: 'Likviditási és kamatkockázat (SVB)',
    question: 'Melyik igaz?',
    options: [
      'A lejáratig tartott (HTM) értékpapírok valós értéken szerepelnek, így a kamatemelés okozta veszteség azonnal csökkenti a tőkét;',
      'Az értékesíthető (AFS) értékpapírok amortizált bekerülési értéken szerepelnek a mérlegben;',
      'A 2022-es kamatemelés növelte az SVB fix kamatozású kötvényeinek piaci értékét;',
      'A HTM értékpapírok amortizált bekerülési értéken szerepelnek, így nem realizált veszteségük nem látszik a szabályozói tőkemutatóban;',
    ],
    correct: 3,
    explanation:
      'Az SVB mérlegében a HTM állomány amortizált bekerülési értéken (kb. 91 mrd USD) szerepelt, miközben valós értéke kb. 76 mrd USD volt; a CET1/RWA nem tükrözte a nem realizált veszteségeket. Az AFS valós értéken szerepel, a kamatemelés pedig a fix kamatozású kötvények árát csökkenti. (SVB eset: Balance sheet, AFS/HTM revaluation)',
  },
  {
    id: 'new-liq-15',
    source: 'new',
    category: 'Likviditási és kamatkockázat (SVB)',
    question: 'Melyik hamis? (az SVB-eset tanulságai)',
    options: [
      'A gyors, váratlan makrogazdasági fordulat előre nem látott kockázatot teremthet a pénzügyi intézményeknél;',
      'A számviteli és a kockázatkezelési értékelési technikák nincsenek összhangban;',
      'A szabályozói mutatók optimalizálása megfelelő kockázatkezelési kultúra nélkül is biztosítja a stabilitást;',
      'A betétesek szerkezete és kapcsolati hálója fontos kockázati tényező;',
    ],
    correct: 2,
    explanation:
      'A tananyag szerint épp fordítva: a szabályozói mutatók optimalizálása megfelelő kockázatkezelési kultúra nélkül „robbanásveszélyes” helyzetet teremthet. A többi a tananyag tanulságlistájának eleme. (SVB eset: Lessons learned)',
  },
  {
    id: 'new-liq-16',
    source: 'new',
    category: 'Likviditási és kamatkockázat (SVB)',
    question: 'Melyik igaz? (Andrea Enria, EKB, 2023)',
    options: [
      'A tőke nem tudja orvosolni a hibás üzleti modellt és a hiányos belső irányítást;',
      'A magas tőke és likviditási puffer minden esetben megakadályozza a betétesek tömeges kivonulását;',
      'Bizonytalan helyzetben a befektetők és betétesek kizárólag a szabályozói prudenciális mutatókra figyelnek;',
      'A 2023. márciusi bankválságok fő oka a túl alacsony szabályozói tőkekövetelmény volt;',
    ],
    correct: 0,
    explanation:
      'Enria szerint a tőke nem javítja meg a hibás üzleti modellt és irányítást; bizonytalanságban a piac a gazdasági (nem szabályozói) értékelésekre és az üzleti modell fenntarthatóságára figyel, így még magas tőke és likviditási puffer mellett is kialakulhat bankroham. (SVB eset: Lessons learned)',
  },
  {
    id: 'new-liq-17',
    source: 'new',
    category: 'Likviditási és kamatkockázat (SVB)',
    question: 'Melyik igaz?',
    options: [
      'A nettó kamatbevétel (NII) érzékenysége a hosszú távú jövedelmezőség változását méri;',
      'A saját tőke gazdasági értékének (EVE) érzékenysége az eszközök és betétek különböző hozamgörbe-forgatókönyvek melletti újraértékelésén alapul;',
      'Az EVE-érzékenység csak a nettó kamatbevétel rövid távú változását ragadja meg;',
      'A kamatkockázat mérésére az LCR mutató szolgál;',
    ],
    correct: 1,
    explanation:
      'A kamatkockázat két mérőszáma: az NII-érzékenység a rövid távú kamatbevétel- és derivatívaérték-változást, az EVE-érzékenység a hosszú távú jövedelmezőséget méri az eszközök és betétek hozamgörbe-szcenáriók melletti újraértékelésével. Az LCR likviditási mutató. (SVB eset: Interest-rate risk management)',
  },
  {
    id: 'new-liq-18',
    source: 'new',
    category: 'Likviditási és kamatkockázat (SVB)',
    question: 'Mit mutattak az SVB LCR-jének utólagos (2023. márciusi) újraszámításai?',
    options: [
      'Mindkét számítás 100% alatti, egymáshoz közeli értéket adott',
      'Mindkét számítás 300% feletti értéket adott',
      'Jelentősen eltérő eredményt (kb. 75% és 150%), azaz a mutató erősen függ a feltevésektől',
      'Negatív LCR-t, mert a nettó kiáramlás meghaladta a HQLA-t',
    ],
    correct: 2,
    explanation:
      'A Yale Program on Financial Stability kb. 75%-ot, a Bank Policy Institute kb. 150%-ot számolt – ugyanarra a bankra az egyik a minimum alatti, a másik bőven feletti értéket kapott. Az LCR egyébként definíció szerint nem lehet negatív, hiszen hányados nem negatív számlálóval. (SVB eset: Liquidity risk management)',
  },
  {
    id: 'new-liq-19',
    source: 'new',
    category: 'Likviditási és kamatkockázat (SVB)',
    question: 'Melyik hamis?',
    options: [
      'A 2020–2022-es mennyiségi lazítás idején az M4 pénzmennyiség kb. 30%-kal nőtt;',
      'Az SVB a gyorsan növekvő betéteit nagyrészt hosszú lejáratú értékpapírokba fektette;',
      'A 2022-es kamatemelések nyomán a bankok értékpapír-portfólióin jelentős nem realizált veszteség halmozódott fel;',
      'A kockázatitőke-piac 2020–2021-es fellendülése csökkentette az SVB betétállományát;',
    ],
    correct: 3,
    explanation:
      'A VC-fellendülés és a laza monetáris politika idején az SVB betétei gyorsan NŐTTEK, amit főként (HTM) értékpapírokba fektetett; a 2022-es kamatemelés után ezeken nagy nem realizált veszteség keletkezett, és a VC-aktivitás visszaesésével a betétek csökkenni kezdtek. (SVB eset: macro background, deposits)',
  },
  {
    id: 'new-liq-20',
    source: 'new',
    category: 'Bankszabályozás, kockázat és tőke',
    question: 'Melyik bázeli pillérhez tartozik az ICAAP és az ILAAP?',
    options: [
      'Első pillér – minimális tőkekövetelmény',
      'Második pillér – önértékelés és felügyeleti felülvizsgálat',
      'Harmadik pillér – piaci fegyelem',
      'A Bázel III likviditási standardjaihoz (LCR, NSFR)',
    ],
    correct: 1,
    explanation:
      'A tőke- és likviditásmegfelelés belső értékelési folyamata (ICAAP, ILAAP) a második pillér (MANAGE) része: az első pilléren túli kockázatok átfogó értékelése és a felügyelet általi felülvizsgálat. Az első pillér a minimális tőkekövetelmény és a likviditási standardok, a harmadik a közzététel. (HitKock dia: core structure of Basel II and III)',
  },
  {
    id: 'new-liq-21',
    source: 'new',
    category: 'Bankszabályozás, kockázat és tőke',
    question: 'Melyik hamis?',
    options: [
      'Az első pillér a hitel-, piaci és működési kockázat tőkekövetelményét, Bázel III-ban a likviditási standardokat is tartalmazza;',
      'A második pillér az első pilléren túli kockázatok átfogó értékelését jelenti;',
      'A harmadik pillér kötelező kockázati közzétételekkel erősíti a piaci fegyelmet;',
      'A harmadik pillér keretében a bank felügyeleti jóváhagyás nélkül választhatja meg tőkeszámítási módszerét;',
    ],
    correct: 3,
    explanation:
      'A tőkeszámítási módszer megválasztása az első pillérhez tartozik, és felügyeleti jóváhagyáshoz kötött. A harmadik pillér a piaci fegyelmet szolgáló kockázati közzététel, amelyet a piac értékel. (HitKock dia: core structure of Basel II and III)',
  },
  {
    id: 'new-liq-22',
    source: 'new',
    category: 'Bankszabályozás, kockázat és tőke',
    question: 'Melyik igaz?',
    options: [
      'A tőkepuffereket elsődleges alapvető tőkével (CET1) kell fedezni;',
      'A tőkepufferek teljes egészében járulékos (Tier 2) tőkével is fedezhetők;',
      'A teljes tőkekövetelménynek meg kell haladnia a rendelkezésre álló teljes tőkét;',
      'A bázeli tőkekövetelmény csak a hitelkockázatot fedezi, pufferek nélkül;',
    ],
    correct: 0,
    explanation:
      'A tananyag szerint a puffereket CET1 tőkével kell fedezni. A teljes tőkeigény (hitel-, piaci, működési kockázat + pufferek) legfeljebb akkora lehet, mint a rendelkezésre álló tőke (CET1 + AT1 + Tier 2), nem fordítva. (HitKock dia: Basel capital standards)',
  },
]
