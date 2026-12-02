import type { Question } from './types'

export const NEW_BUBBLE: Question[] = [
  // ───────────── Buborék alapú válságok ─────────────
  {
    id: 'new-bub-01',
    source: 'new',
    category: 'Buborék alapú válságok',
    question: 'Melyik igaz?',
    options: [
      'Minsky szerint a hitelkínálat prociklikus: fellendülésben bővül, visszaesésben szűkül.',
      'Minsky szerint a hitelkínálat anticiklikus: fellendülésben szűkül, visszaesésben bővül.',
      'Minsky szerint a hitelkínálat prociklikussága stabilizálja a pénzügyi rendszert.',
      'Minsky szerint fellendüléskor a hitelezők pesszimistábban ítélik meg a beruházások kockázatát.',
    ],
    correct: 0,
    explanation:
      'Minsky szerint a hitelkínálat prociklikus: fellendüléskor a vállalkozók és a hitelezők is optimistábbak, visszaeséskor óvatosabbak. Ez a prociklikusság törékennyé teszi a pénzügyi rendszert és növeli a válság valószínűségét, nem stabilizál. (Kindleberger)',
  },
  {
    id: 'new-bub-02',
    source: 'new',
    category: 'Buborék alapú válságok',
    question: 'Mi a Minsky–Kindleberger-modell szerint a válsághoz vezető események első fázisa?',
    options: [
      'Eufória',
      'Kizökkenés (displacement)',
      'Pénzügyi zavarok (distress)',
      'Visszahatás (revulsion)',
    ],
    correct: 1,
    explanation:
      'Az első fázis a „kizökkenés” vagy innováció: egy kellően erős külső sokk, amely legalább egy ágazatban javítja a profitkilátásokat. Ezt követi a hitelexpanzió és fellendülés, majd az eufória; a pénzügyi zavarok és a visszahatás már a fordulat utáni szakaszok. (Kindleberger)',
  },
  {
    id: 'new-bub-03',
    source: 'new',
    category: 'Buborék alapú válságok',
    question: 'Melyik hamis?',
    options: [
      'A „mánia” kifejezés irracionalitásra utal.',
      'Buborékról akkor beszélünk, ha az eszközár emelkedése nem indokolható a fundamentumokkal.',
      'A fundamentumokkal magyarázható érték körüli kisebb ingadozást buboréknak nevezzük.',
      'A spekuláció lényege, hogy a vásárlás célja a későbbi, magasabb áron történő eladás.',
    ],
    correct: 2,
    explanation:
      'A fundamentális érték körüli kisebb ingadozást Kindlebergerék „zajnak” nevezik, nem buboréknak. Buborék az, amikor az ár lényeges emelkedése a fundamentumokkal nem indokolható; a mánia irracionalitásra utal, a spekuláció pedig a későbbi drágább eladásra épít. (Kindleberger)',
  },
  {
    id: 'new-bub-04',
    source: 'new',
    category: 'Buborék alapú válságok',
    question: 'Melyik igaz?',
    options: [
      'Az eufória idején a hitelezők veszteségei nőnek, ezért szigorítják az önrész-elvárásaikat.',
      'Az eufória idején a hatóságok felismerik a mániát, és mindig időben közbelépnek.',
      'Az eufória idején az eszközárak emelkedése csökkenti az adósok vagyonát, így nő a tőkeáttételük.',
      'Az eufória idején a hitelezők veszteségei csökkennek, ezért mérséklik az önrész- és fedezetpótlási elvárásaikat.',
    ],
    correct: 3,
    explanation:
      'Emelkedő eszközárak mellett csökkennek a hitelezési veszteségek, a hitelezők optimistábbak, és lazítanak az önrész- és minimum fedezetpótlási elvárásokon. A hatóságok a „most másképp lesz” érveléssel megnyugtatják magukat; az eszközárak emelkedése a vagyont növeli, nem csökkenti. (Kindleberger)',
  },
  {
    id: 'new-bub-05',
    source: 'new',
    category: 'Buborék alapú válságok',
    question: 'Melyik igaz?',
    options: [
      'A „hitelszűke” (discredit) azt jelenti, hogy a bankok óvatosabbak az áru-, értékpapír- vagy ingatlanfedezetű új hiteleknél.',
      'A „túlkereskedés” (overtrading) a pánik idején történő tömeges eladásokat jelöli.',
      'A „visszahatás” (revulsion) a fellendülés kezdeti optimizmusát jelöli.',
      'A pánik addig erősíti önmagát, amíg a végső hitelező ki nem vonja a likviditást a piacról.',
    ],
    correct: 0,
    explanation:
      'A hitelszűke a fordulat utáni állapot, amikor a fedezetek értéke kiszámíthatatlanná válik, és a bankok óvatosabban hiteleznek. A túlkereskedés a fellendülés jelensége (spekuláció, túlbecsült hozamok, túlzott tőkeáttétel), a visszahatás a menekülésszerű eladás; a pánikot a végső hitelező likviditás-ígérete állíthatja meg, nem a likviditás kivonása. (Kindleberger)',
  },
  {
    id: 'new-bub-06',
    source: 'new',
    category: 'Buborék alapú válságok',
    question: 'Melyik nem az eufória nemzetközi terjedésének csatornája Kindleberger szerint?',
    options: [
      'Arbitrázs (a piaci árak összekapcsolódása)',
      'Az IMF mint nemzetközi végső hitelező likviditásnyújtása',
      'Tőkeáramlás (a külföldi befektetők megjelenése)',
      'A GDP-növekedés importon keresztüli átgyűrűzése',
    ],
    correct: 1,
    explanation:
      'Kindleberger terjedési csatornái: az arbitrázs, maga a gazdaság (a növekvő import a partnerek exportját és GDP-jét növeli), a tőkeáramlás és a lélektani kapcsolatok. Az IMF nem tudja betölteni a nemzetközi végső hitelező szerepét, és nem is terjedési csatorna. (Kindleberger)',
  },
  {
    id: 'new-bub-07',
    source: 'new',
    category: 'Buborék alapú válságok',
    question: 'Melyik igaz?',
    options: [
      'A Minsky–Kindleberger-ciklusban a „gear” a félelem, a „fear” a mohóság korszakát jelöli.',
      'A globális pénzügyi válságra alkalmazva a ciklus kizökkenése a Lehman Brothers összeomlása volt.',
      'A Minsky-momentum a csúcspont, ahol megáll az áremelkedés és megindul a tülekedés a likviditásért.',
      'Az összeomlás után a hitelezési ciklus gyors, hitelből finanszírozott kilábalást hoz.',
    ],
    correct: 2,
    explanation:
      'A Minsky-momentum a tetőpont: megáll az áremelkedés, mindenki pénzzé akarja tenni követeléseit. A „gear” a mohóság (eufória), a „fear” a félelem (összeomlás); a GFC-ben a kizökkenés a subprime hitelek és a strukturált termékek megjelenése volt, a Lehman-csőd már az összeomlás; utána hitel nélküli, lassú kilábalás jön. (Király 2026 dia)',
  },
  {
    id: 'new-bub-08',
    source: 'new',
    category: 'Buborék alapú válságok',
    question: 'Melyik hamis?',
    options: [
      'Pozsar és szerzőtársai szerint az árnyékbankok értékpapírosítással és fedezett finanszírozással (ABCP, ABS, CDO, repo) közvetítenek hitelt.',
      'Az árnyékbankok hitelezését hagyományos betétgyűjtés helyett piaci források finanszírozzák.',
      'Az állam által szponzorált jelzálog-refinanszírozók (Ginnie, Fannie, Freddie) mint árnyékbank-csoport csak az USA-ban léteznek.',
      'A bankholdingon belüli, értékpapírosítást végző árnyékbankok csak az USA-ban működtek, Európában nem.',
    ],
    correct: 3,
    explanation:
      'Pozsar et al. (2010) három csoportja: az államilag szponzorált intézmények (csak USA), a bankholdingon belüli árnyékbankok (USA ÉS Európa is), valamint a bankrendszeren kívüli nem bank közvetítők. Az árnyékbankok közös jellemzője, hogy betétgyűjtés helyett piaci forrásból finanszírozzák a hitelezést. (Király 2026 dia)',
  },
  {
    id: 'new-bub-09',
    source: 'new',
    category: 'Buborék alapú válságok',
    question: 'Melyik igaz?',
    options: [
      'A CDO vízesés-modelljében a befolyó törlesztések először az AAA, végül a C minősítésű kötvények tulajdonosaihoz kerülnek.',
      'A CDO vízesés-modelljében a befolyó törlesztések először a C minősítésű kötvények tulajdonosaihoz kerülnek.',
      'A CDO-kban az első- és másodrendű hiteleket gondosan elkülönítették, így a végtermék összetétele átlátható volt.',
      'Az AAA minősítésű CDO-k modelljei azért buktak el, mert feltételeik normál piaci körülmények között sem teljesültek.',
    ],
    correct: 0,
    explanation:
      'A vízesés-modellben (waterfall) a pénz előbb az AAA, majd a B, végül a C tranche-hoz folyik, ezért tűnt az AAA szinte kockázatmentesnek. A CDO-ban épp összekeverték az első- és másodrendű hiteleket (átláthatatlanság); a modell normál feltételek mellett működött, csak a hitelbuborék világában nem teljesültek a feltételei. (Tornádó II/7)',
  },
  {
    id: 'new-bub-10',
    source: 'new',
    category: 'Buborék alapú válságok',
    question: 'Melyik igaz?',
    options: [
      'A subprime hitelek 2007-ben már a teljes amerikai hitelállomány többségét tették ki, ezért önmagukban világválságot okoztak.',
      'A subprime válság az árnyékbankrendszeren és az átláthatatlan strukturált kötvényeken keresztül vált globális pénzügyi válsággá.',
      'A Fed 2004-ben kamatcsökkentési ciklusba kezdett, ami megemelte a változó kamatozású hitelek törlesztőrészletét.',
      'Az amerikai walk away szabály szerint a bank a fedezet értékét meghaladó hátralékot az adós egyéb vagyonából is behajthatja.',
    ],
    correct: 1,
    explanation:
      'A subprime hitelek aránya 2007-ben is csekély volt; világválság abból lett, hogy a jelzáloghitelekből gyúrt, átláthatatlan kockázatú strukturált kötvények az árnyékbankrendszeren át az egész világot „megmérgezték”. A Fed 2004-ben kamatEMELÉSI ciklust indított; walk away esetén az adós az ingatlan átadásával elsétálhat, a többletet a banknak le kell írnia. (Tornádó II/7)',
  },
  {
    id: 'new-bub-11',
    source: 'new',
    category: 'Buborék alapú válságok',
    question: 'Melyik hamis?',
    options: [
      'Likvid piacon szűk a bid-ask spread, és egy-egy tétel nem mozdítja meg jelentősen az árakat.',
      'A finanszírozási likviditás azt jelenti, hogy a szereplő képes-e tőkéből vagy hitelből fenntartani a pozícióját.',
      'A piaci és a finanszírozási likviditás zavarai egymást gyengítik, így a likviditási spirál magától megáll.',
      'A piaci likviditás végét, a piac „halálát” az árjegyzés megszűnése jelenti.',
    ],
    correct: 2,
    explanation:
      'A piaci és a finanszírozási likviditás zavarai egymást ERŐSÍTIK (negatív likviditási spirál): a csökkenő piaci likviditás nehezíti a pozíciók fenntartását, a kényszerű pozíciózárás tovább szárítja a piacot. A többi állítás a likvid piac, a funding liquidity és a „halott piac” tananyagbeli leírása. (Tornádó II/8)',
  },
  {
    id: 'new-bub-12',
    source: 'new',
    category: 'Buborék alapú válságok',
    question: 'Melyik igaz?',
    options: [
      'A Lehman Brothers bukását spekulánsok összehangolt támadása váltotta ki.',
      'Bernanke szerint a Glass–Steagall-törvény eltörlése volt a nagy pénzügyi válság fő oka.',
      'Az AIG-t a Fed azért nem mentette meg, mert nem rendelkezett fedezetként felajánlható egészséges üzletrészekkel.',
      'A Lehman megmentésére nem volt törvényes felhatalmazás, és – az AIG-vel szemben – nem tudott megfelelő fedezetet állítani a kölcsön mögé.',
    ],
    correct: 3,
    explanation:
      'A Lehmant állami pénz és törvényes felhatalmazás híján, megfelelő fedezet nélkül hagyták csődbe menni, míg az AIG egészséges üzletrészei fedezetet adtak a 85 milliárd dolláros Fed-hitelhez. A pánikot nem spekulánsok, hanem a piaci szereplők összehangolatlan menekülése okozta; Bernanke szerint tévednek, akik a Glass–Steagall eltörlését okolják. (Tornádó II/10)',
  },
  {
    id: 'new-bub-13',
    source: 'new',
    category: 'Buborék alapú válságok',
    question: 'Melyik igaz?',
    options: [
      'A private credit fund befektetési jegyeinek tulajdonosai (limited partners) befektetésük értékcsökkenésén keresztül viselik a hitelveszteséget.',
      'A private credit fund részesedést vásárol a cégekben, a private equity fund pedig hitelt nyújt.',
      'A private credit fund hitelvesztesége elsődlegesen a finanszírozó bank mérlegében jelenik meg.',
      'A private credit a banki szabályozás lazulásával indult növekedésnek.',
    ],
    correct: 0,
    explanation:
      'A hitelek jogi tulajdonosa az alap, a veszteség elsődlegesen az alap mérlegében jelenik meg, és a limited partnerek viselik befektetésük értékcsökkenésén keresztül (az alap hitelezői csak a saját tőkét meghaladó veszteségnél). A private credit fund a private equity-vel szemben nem részesedést vesz, hanem hitelt nyújt; a banki szabályozás SZIGORODÁSÁVAL nőtt meg. (Király 2026 dia)',
  },
  {
    id: 'new-bub-14',
    source: 'new',
    category: 'Buborék alapú válságok',
    question: 'Mi Király Júlia szerint az AI + private credit boom „kizökkenése” a Minsky–Kindleberger-ciklusban?',
    options: [
      'A subprime jelzáloghitelezés újraindulása és a CDO-piac felélénkülése',
      'Egy rendkívül beruházásigényes új technológia (AI) és egy új, nem banki finanszírozási forma (private credit) megjelenése',
      'A jegybanki kamatemelések és a technológiai részvények árfolyamesése',
      'A hyperscalerek beruházásaihoz nyújtott állami hitelgarancia bevezetése',
    ],
    correct: 1,
    explanation:
      'A kizökkenés az AI megjelenése: az adattárházak, hűtőtornyok stb. forrásigényét a cash flow már nem fedezi, ezért megjelenik a magánhitel (private credit) mint új, nem banki finanszírozás. A tőzsdei esés és a kamatemelés a ciklus későbbi (kérdéses) fordulópontjához tartozna. (Király 2026 dia)',
  },
  {
    id: 'new-bub-15',
    source: 'new',
    category: 'Buborék alapú válságok',
    question: 'Melyik NEM szerepelt Raghuram Rajan 2005-ös Jackson Hole-i figyelmeztetései között?',
    options: [
      'A bankon kívüli, nem szabályozott pénzügyi intézmények térnyerése',
      'A vezetőket egyre nagyobb kockázatvállalásra ösztönző ösztönzési rendszer',
      'Az, hogy a pénzügyi innovációk minden esetben szétterítik és csökkentik a kockázatokat',
      'A piaci és finanszírozási likviditás eltűnésének veszélye',
    ],
    correct: 2,
    explanation:
      'Rajan éppen azt hangsúlyozta, hogy az innovációk nem feltétlenül porlasztották a kockázatokat, sok esetben koncentrálták és megnövelték azokat. A nem bank intézmények térnyerése, a kockázatvállalásra ösztönző javadalmazás és a likviditás eltűnésének veszélye mind szerepelt a figyelmeztetésében. (Király 2026 dia)',
  },

  // ───────────── Devizahitelezés és a 2008-as válság ─────────────
  {
    id: 'new-bub-16',
    source: 'new',
    category: 'Devizahitelezés és a 2008-as válság',
    question: 'Melyik igaz?',
    options: [
      'A devizaalapú lakossági hitelhez a bankoknak nem volt szükségük devizaforrásra, mert az adós forintot kapott.',
      'A devizahitelezés felfutása gyengítette a forintot, mert a bankok folyósításkor devizát vásároltak.',
      'A devizahitelek törlesztésekor a bankok devizát adtak el a piacon, ami erősítette a forintot.',
      'Az adós forintban kapta és törlesztette a hitelt, de a banknak ténylegesen devizaforrásra volt szüksége.',
    ],
    correct: 3,
    explanation:
      'A devizahitel devizában denominált, forintban folyósított hitel volt, a bankoknak valóban kellett hozzá (olcsó) devizaforrás. A megszerzett devizát folyósításkor forintra váltották, ami ERŐSÍTETTE a forintot; törlesztéskor a kapott forintért devizát VETTEK, ami gyengítette. (Tornádó II/4)',
  },
  {
    id: 'new-bub-17',
    source: 'new',
    category: 'Devizahitelezés és a 2008-as válság',
    question: 'Melyik igaz?',
    options: [
      'A devizacsere-ügylet (FX swap) tartalmilag fedezett hitelfelvételnek felel meg.',
      'A devizacsere-ügylet (FX swap) tartalmilag fedezetlen bankközi hitelfelvételnek felel meg.',
      'A hazai tulajdonú bankok külföldi forrásai túlnyomórészt fedezetlen anyabanki hitelek voltak.',
      'A piaci feltételek romlásával devizaswaphoz egyre hosszabb lejáratra és olcsóbban lehetett hozzájutni.',
    ],
    correct: 0,
    explanation:
      'Minden csereügylet felfogható fedezett hitelként: a bank forintfedezet mellett jut devizához. A hazai tulajdonú bankok külföldi forrásainak 80–100%-a devizacsere volt (fedezetlen anyabanki hitelhez inkább a külföldi tulajdonúak jutottak), és romló piacon a swap egyre RÖVIDEBB és DRÁGÁBB lett. (Tornádó II/4)',
  },
  {
    id: 'new-bub-18',
    source: 'new',
    category: 'Devizahitelezés és a 2008-as válság',
    question: 'Melyik hamis?',
    options: [
      'Magyarországon a devizahitelek döntő része svájcifrank-alapú volt, míg a régióban inkább az euróhitelek terjedtek el.',
      'A svájcifrank-alapú hitel azért terjedt el, mert kamata több százalékponttal alacsonyabb volt az euróhitelekénél.',
      'A svájci frank választása az euró–forint árfolyamkockázatot egy euró–svájci frank árfolyamkockázattal tetézte.',
      'A bankok a forintért először eurót vagy dollárt kaptak, és ezt a szomszédos piacon cserélték tovább svájci frankra.',
    ],
    correct: 1,
    explanation:
      'A frankhitel kamata csak néhány tized százalékkal volt alacsonyabb az euróhitelénél, ezért a frank dominanciáját nehéz racionálisan megindokolni. A frank (95% körüli aránnyal) magyar sajátosság volt, és kettős árfolyamkockázatot jelentett; a bankok forintért eurót/dollárt szereztek, majd frankra cserélték. (Tornádó I/3.1, II/4)',
  },
  {
    id: 'new-bub-19',
    source: 'new',
    category: 'Devizahitelezés és a 2008-as válság',
    question: 'Mi tette vonzóvá a háztartások számára a devizahitelt 2004–2008 között?',
    options: [
      'Az, hogy az árfolyamkockázatot a bank viselte',
      'A devizahitelekhez nyújtott állami kamattámogatás',
      'Az alacsonyabb kamat és így az alacsonyabb induló törlesztőrészlet',
      'Az, hogy a forinthitelek kamata alacsonyabb volt, de nehezebben lehetett hozzájutni',
    ],
    correct: 2,
    explanation:
      'A forinthitel 10–15%-os, a devizahitel 5–7%-os kamata miatt a devizahitel induló részlete jóval kisebb volt (pl. 90 ezer helyett 58 ezer Ft). Az árfolyamkockázatot az adós viselte; állami kamattámogatás korábban a forint-jelzáloghiteleket érintette. (Tornádó I/3.1)',
  },
  {
    id: 'new-bub-20',
    source: 'new',
    category: 'Devizahitelezés és a 2008-as válság',
    question: 'Melyik igaz?',
    options: [
      'A forint- és a devizahitel kamatkülönbözete a forint várható éves felértékelődését jelzi.',
      'Ha a forint a kamatkülönbözetnél gyorsabban értékelődik le, a devizahiteles jár jobban.',
      'A devizahitelesek többsége a megspórolt törlesztőrészletet tartalékba tette.',
      'Ha a forint a fedezetlen kamatparitásnak megfelelően értékelődik le, a tartalékot képző racionális adós a futamidő végén egálban van a forinthitelessel.',
    ],
    correct: 3,
    explanation:
      'Király–Simonovits tétele: fedezetlen kamatparitás szerinti leértékelődésnél a megspórolt részletet félretevő racionális devizahiteles egálban lesz a forinthitelessel. A kamatkülönbözet a várható LEértékelődést jelzi; gyorsabb leértékelődésnél a devizahiteles jár rosszabbul; a valóságban a legtöbb adósnak nem volt tartaléka. (Tornádó I/3.1)',
  },
  {
    id: 'new-bub-21',
    source: 'new',
    category: 'Devizahitelezés és a 2008-as válság',
    question: 'Melyik igaz a devizaalapú hitel adósára?',
    options: [
      'A forint leértékelődésekor a törlesztőrészlet és a forintban kifejezett tartozás is nő.',
      'A forint leértékelődésekor csak a törlesztőrészlet nő, a forintban kifejezett tartozás nem.',
      'Az adós hosszú (long) devizapozícióban van, ezért a forint gyengülése neki kedvez.',
      'Az adós árfolyamkockázatát a bank a devizaswapjaival átvállalta.',
    ],
    correct: 0,
    explanation:
      'A devizahitel azért veszélyes, mert az árfolyam gyengülésekor nemcsak a részlet, hanem maga az adósság is nő: az adós gazdaságilag egy forinthitel mellé „beépített”, rövid (short) devizapozíciót visel (rejtett derivatíva). A bank swapjai a BANK saját devizapozícióját zárták, az adósét nem. (Tornádó I/3.1, II/4)',
  },
  {
    id: 'new-bub-22',
    source: 'new',
    category: 'Devizahitelezés és a 2008-as válság',
    question: 'Melyik igaz?',
    options: [
      'Folyósításkor a bank a devizaeladási, törlesztéskor a devizavételi árfolyamon számolt el.',
      'Folyósításkor a bank a devizavételi, törlesztéskor a devizaeladási árfolyamon számolt el, a különbözet a bank bevétele volt.',
      'A 2005-ös szabályozás óta az árfolyamrést nem kellett a THM-be beszámítani.',
      'Az árfolyamrést a bankok a futamidő alatt nem változtathatták meg.',
    ],
    correct: 1,
    explanation:
      'Folyósításkor a bank „megvette” a devizát az ügyféltől (alacsonyabb vételi árfolyam), törlesztéskor „eladta” neki (magasabb eladási árfolyam), az árfolyamrés a bankot gazdagította. 2005 óta a rést be kellett számítani a THM-be, de a bankok futamidő alatt is változtatták; a jogtalanul felszámított rést 2014-ben visszafizettették. (Tornádó II/4)',
  },
  {
    id: 'new-bub-23',
    source: 'new',
    category: 'Devizahitelezés és a 2008-as válság',
    question: 'Melyik NEM volt az MNB 2008. őszi likviditásbővítő lépése?',
    options: [
      'Kéthetes fix és hathónapos változó kamatozású forint-hiteltenderek',
      'A kötelező tartalékráta csökkentése 5-ről 2 százalékra',
      'A befektetési alapok visszaváltott befektetési jegyeinek befogadása fedezetként',
      'A kapcsolt vállalkozások jelzálogleveleinek befogadása fedezetként',
    ],
    correct: 2,
    explanation:
      'Az MNB új hiteltendereket vezetett be, csökkentette a tartalékrátát, és bővítette a fedezeti kört (kapcsolt jelzáloglevelek, BBB-kötvények, önkormányzati kötvények). A befektetési jegyek befogadását hosszas vita után elvetette, részben mert a BNP két befektetési alapjának 2007-es összeomlása megmutatta, hogy ez nem biztonságos fedezet. (Tornádó II/14)',
  },
  {
    id: 'new-bub-24',
    source: 'new',
    category: 'Devizahitelezés és a 2008-as válság',
    question: 'Melyik igaz?',
    options: [
      'A svájci jegybank 2008-ban forint ellenében adott svájci frankot az MNB-nek.',
      'A Fed 2007 decemberében elsőként az MNB-vel kötött devizacsere-megállapodást.',
      'Az EKB 2008 októberében euró–forint devizacsere-megállapodást kötött az MNB-vel.',
      'Az EKB 2008 októberében csak a devizatartalékot megterhelő repomegállapodást kötött az MNB-vel, swapot nem.',
    ],
    correct: 3,
    explanation:
      'Az EKB az euró–forint swapot elutasította, csak 5 milliárd eurós, a devizatartalékot terhelő repomegállapodást kötött (swapot csak 2010-től). A svájci jegybank csak euró ellenében adott frankot, a Fed pedig először az EKB-val és a svájci jegybankkal kötött swapmegállapodást. (Tornádó II/11, II/14)',
  },
  {
    id: 'new-bub-25',
    source: 'new',
    category: 'Devizahitelezés és a 2008-as válság',
    question: 'Melyik igaz a 2008. októberi IMF–EU-hitelcsomagra?',
    options: [
      'Összesen kb. 20 milliárd eurós keret volt (IMF 12,5, EU 6,5, Világbank 1 milliárd), és a kedvezményezett az állam volt.',
      'Az IMF kvótaszabálya miatt a csomag nem haladhatta meg a kb. 3,5 milliárd eurót.',
      'A hitel kamata magasabb volt az akkori magyar állampapírhozamoknál.',
      'A hitelt – a nyolcvanas évekhez hasonlóan – az MNB vette fel.',
    ],
    correct: 0,
    explanation:
      'A 20 milliárd eurós keret (a GDP közel 20%-a) jóval meghaladta a kvóta háromszorosát jelentő kb. 3,5 milliárd eurót, és most – a nyolcvanas évekkel ellentétben – az állam volt a kedvezményezett. A 2–3%-os kamat messze a 10–13%-os állampapírhozamok alatt volt. (Tornádó I/6.3)',
  },
  {
    id: 'new-bub-26',
    source: 'new',
    category: 'Devizahitelezés és a 2008-as válság',
    question: 'Melyik hamis?',
    options: [
      'Nem kulcsvalutájú országban a jegybanki pénzteremtés nem segít a devizában fennálló adósság kifizetésében.',
      'Az államcsődök kutatói a hiperinflációval történő adósságleépítést nem tekintik államcsődnek.',
      'Az EU-ban tilos a monetáris finanszírozás, a jegybank nem finanszírozhatja az államot.',
      'Az IMF alapesetben fizetésimérleg-problémát kezel, államadósságot nem finanszíroz.',
    ],
    correct: 1,
    explanation:
      'A kutatók a hiperinflációval történő adósságtól való megszabadulást UGYANÚGY államcsődnek tekintik, mint a fizetések hivatalos felfüggesztését. A devizaadósság pénznyomtatással nem fizethető vissza („eredendő bűn”), az EU tiltja a monetáris finanszírozást, az IMF pedig alapesetben fizetésimérleg-problémát kezel. (Tornádó II/13, I/6.3)',
  },
  {
    id: 'new-bub-27',
    source: 'new',
    category: 'Devizahitelezés és a 2008-as válság',
    question: 'Melyik igaz?',
    options: [
      'Az eurózóna „nincs államcsőd – nincs kimentés – nincs kilépés” elveiből végül a „nincs kimentés” elvét tartották meg.',
      'Az ír és a spanyol válság fő oka a válság előtti fegyelmezetlen költségvetési politika volt.',
      'Az eurózóna „nincs államcsőd – nincs kimentés – nincs kilépés” elveiből végül a „nincs kilépés” elvét tartották meg.',
      'Draghi 2012-es „bármibe kerül” beszéde után az EKB nagy volumenben vásárolt perifériás állampapírokat.',
    ],
    correct: 2,
    explanation:
      'A „nincs kilépés” maradt, a „nincs államcsőd” (adósság-átütemezés, leírás) és a „nincs kimentés” (EFSF, EFSM, ESM) elveit lazították. Írországban és Spanyolországban a költségvetés fegyelmezett volt, a bajt a hitel- és ingatlanbuborék okozta; Draghi bejelentése után az EKB egyetlen centet sem költött vásárlásra, a piac mégis megnyugodott. (Tornádó II/16)',
  },
  {
    id: 'new-bub-28',
    source: 'new',
    category: 'Devizahitelezés és a 2008-as válság',
    question: 'Melyik igaz?',
    options: [
      'Az árfolyamgát véglegesen elengedte a kedvezményes és a piaci árfolyam különbözetéből adódó tartozást.',
      'A Nemzeti Eszközkezelő Társaság megvásárolta a bedőlt hitelt, az adós pedig tulajdonosként maradhatott otthonában.',
      'A végtörlesztés csökkentette a bankok devizakeresletét, így erősítette a forintot.',
      'A végtörlesztés a piacinál kedvezőbb rögzített árfolyamon tette lehetővé a teljes tartozás egyösszegű visszafizetését, így főként a tehetősebb adósoknak segített.',
    ],
    correct: 3,
    explanation:
      'A végtörlesztés (2011) a piacinál 25%-kal (frank) kedvezőbb árfolyamon engedte a tartozás egyösszegű visszafizetését – ez a vagyonosabb réteg privilégiuma lett, megugrott a bankok devizakereslete, gyengült a forint. Az árfolyamgát különbözete gyűjtőszámlára került, a NET-nél pedig az adós lemond a tulajdonjogról és bérlőként marad. (Tornádó II/18, I/9.2)',
  },
  {
    id: 'new-bub-29',
    source: 'new',
    category: 'Devizahitelezés és a 2008-as válság',
    question: 'Melyik NEM szerepelt az MNB válság utáni szabályozási javaslatai között?',
    options: [
      'A devizahitelek teljes és azonnali betiltása',
      'A hitelfedezeti arány és a jövedelemarányos törlesztőrészlet szabályozása',
      'Pozitív adóslista (központi hitelinformációs rendszer)',
      'A bankok rövid lejáratú külföldi pénzpiaci forrásokra való ráutaltságának korlátozása',
    ],
    correct: 0,
    explanation:
      'Az MNB abból indult ki, hogy nem feltétlenül a devizahiteleket kell betiltani, hanem a lakossági hitelezés gyenge pontjait megerősíteni: LTV/PTI-szabályok, fair pricing, pozitív adóslista, ügynökszabályozás, magáncsőd és a rövid devizafinanszírozás korlátozása. (Tornádó II/17)',
  },
  {
    id: 'new-bub-30',
    source: 'new',
    category: 'Devizahitelezés és a 2008-as válság',
    question: 'Mely elemekből állt össze Király Júlia szerint Magyarország 2008-as sérülékenységének „puzzle”-ja?',
    options: [
      'Magas infláció, negatív reálkamatok, alacsony államadósság, magas devizatartalék',
      'Magasnak ítélt államadósság, a lakosság devizában történt túlzott eladósodása, magas külső adósság, alacsonynak ítélt devizatartalék',
      'Magas államadósság, a vállalatok forintban történt eladósodása, alacsony külső adósság, magas devizatartalék',
      'Az anyabanki források kivonása, a forint felértékelődése, alacsony államadósság, subprime-kitettség',
    ],
    correct: 1,
    explanation:
      'A „puzzle”: magasnak ítélt államadósság, a lakosság devizában történt túlzott eladósodása, magasnak ítélt külső eladósodás és alacsonynak ítélt devizatartalék. Az anyabankok 2008 végén nem kivonták, hanem közel 20%-kal növelték leánybankjaik finanszírozását. (Tornádó II/12)',
  },
]
