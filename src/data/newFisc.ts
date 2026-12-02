import type { Question } from './types'

/**
 * Új kérdések: Államadósság alapú válságok + Fizetési mérleg alapú válságok.
 * Források: Király Júlia – Ikerdeficit és adósságválságok (2026 ősz), László Csaba –
 * Fiskális rendszer alapjai (2024), Blanchard (2021) Thoughts about fiscal policy,
 * Blanchard (2022) Debt sustainability (4. fejezet).
 */
export const NEW_FISC: Question[] = [
  // ───────────── Államadósság alapú válságok ─────────────
  {
    id: 'new-fisc-01',
    source: 'new',
    category: 'Államadósság alapú válságok',
    question: 'Melyik igaz?',
    options: [
      'Az elsődleges egyenleg a kamatkiadásokat is tartalmazó költségvetési egyenleg.',
      'A költségvetési egyenleg az elsődleges egyenleg és a kamatkiadás különbsége.',
      'Az ESA-egyenleg pénzforgalmi (cash flow) szemléletben méri a költségvetés egyenlegét.',
      'Pozitív elsődleges egyenleg (többlet) ceteris paribus növeli az államadósságot.',
    ],
    correct: 1,
    explanation:
      'Az elsődleges egyenleg a kamatfizetés NÉLKÜLI egyenleg; a teljes költségvetési egyenleg = elsődleges egyenleg − kamatkiadás. Az ESA-egyenleg egységes európai módszertan szerinti, jövedelem- (és nem cash flow) szemléletű, az elsődleges többlet pedig csökkenti az adósságot. (Király: Ikerdeficit dia – Költségvetés bevétel, kiadás, egyenleg)',
  },
  {
    id: 'new-fisc-02',
    source: 'new',
    category: 'Államadósság alapú válságok',
    question: 'Melyik hamis?',
    options: [
      'Ha r < g, a GDP-arányos adósság negatív elsődleges egyenleg mellett is stabil maradhat.',
      'Ha r > g, az adósságráta stabilizálásához pozitív elsődleges egyenleg szükséges.',
      'Mivel csak az (r − g) különbség számít, az adósságdinamika reál- és nominális rátákkal is vizsgálható.',
      'Ha r < g, minél nagyobb az adósságráta, annál nagyobb elsődleges többlet kell a stabilizálásához.',
    ],
    correct: 3,
    explanation:
      'A stabilizáló elsődleges egyenleg s = ((r − g)/(1 + g))·b. Ha r < g, ez negatív, és minél nagyobb az adósságráta, annál NAGYOBB elsődleges HIÁNY engedhető meg stabil ráta mellett – nem többlet kell. Ha r > g, pozitív az elsődleges egyenleg „követelménye”. (Király: „r − g” dia; Blanchard 2022, 4.1)',
  },
  {
    id: 'new-fisc-03',
    source: 'new',
    category: 'Államadósság alapú válságok',
    question: 'Mi nem tartozik az államadósság változását meghatározó tételek közé a tananyag szerint?',
    options: [
      'Az elsődleges egyenleg',
      'A kamatfizetés',
      'A működőtőke-beáramlás (FDI)',
      'A deviza-adósság átértékelődése',
    ],
    correct: 2,
    explanation:
      'Államadósság = előző évi adósság + átértékelődés (külföldi adósság) − elsődleges egyenleg + kamatfizetés + a költségvetés vagyonváltozása. Az FDI a KÜLSŐ adósság egyenletében szerepel (a finanszírozási igény FDI által nem fedezett része növeli a külső adósságot), az államadósságéban nem. (Király: A költségvetés és az államadósság dia)',
  },
  {
    id: 'new-fisc-04',
    source: 'new',
    category: 'Államadósság alapú válságok',
    question: 'Melyik igaz?',
    options: [
      'Blanchard szerint az adósság akkor fenntartható, ha kicsi a valószínűsége, hogy n év múlva robbanó pályán van.',
      'Blanchard szerint az adósság akkor fenntartható, ha az adósságráta nem haladja meg a 60%-ot.',
      'A sztochasztikus adósság-fenntarthatósági elemzés (SDSA) csak r, g és s várható értékével számol.',
      'Az SDSA minden országra és évre egységesen alkalmazható adósságküszöböt ad.',
    ],
    correct: 0,
    explanation:
      'Blanchard szerint a fenntarthatóság valószínűségi fogalom: az adósság fenntartható, ha kicsi a valószínűsége, hogy n év múlva robbanó pályán van. Az SDSA az (r − g) és s feltételezett ELOSZLÁSÁBÓL számolja az adósság eloszlását, és országonként, évenként („in situ”) végzendő; univerzális küszöb (pl. 60%) nincs. (Blanchard 2022, 4.2; Király: Bizonytalanság dia)',
  },
  {
    id: 'new-fisc-05',
    source: 'new',
    category: 'Államadósság alapú válságok',
    question: 'Melyik hamis?',
    options: [
      'Ha az r bizonytalansága a döntő, a hosszabb futamidejű adósság védettebb a kamat hirtelen megugrásától.',
      'Az idegen devizában denominált adósság kockázata nagyobb, mert az árfolyammozgások szélesítik az adósság eloszlását.',
      'Koalíciós kormány esetén a szükséges fiskális kiigazítás jellemzően könnyebben végrehajtható.',
      'A korrekciós lépések megvalósíthatósága függ a kiinduló adószinttől.',
    ],
    correct: 2,
    explanation:
      'A tananyag szerint koalíciós kormánnyal a kiigazítás mindig NEHEZEBB (a kormány jellege, sőt a politikusok személyisége – pl. Draghi Olaszországban – is számít). A hosszabb futamidő véd az r hirtelen megugrásától, a devizaadósság („original sin”) kockázatosabb, magas kiinduló adószintnél pedig kisebb az adóemelés mozgástere. (Király: Bizonytalanság dia; Blanchard 2022, 4.2)',
  },
  {
    id: 'new-fisc-06',
    source: 'new',
    category: 'Államadósság alapú válságok',
    question: 'Melyik igaz?',
    options: [
      'Ha r < g, az adósságállomány soha nem nőhet.',
      'A tartós nagy deficitek növelhetik a semleges kamatlábat (r*), és ezzel ronthatják az adósságdinamikát.',
      'Minél magasabb az adósság, annál alacsonyabb várhatóan a kamatláb.',
      'Blanchard szerint r < g esetén a fiskális mozgástér a gyakorlatban is korlátlan, mert a kamatláb független a fiskális politikától.',
    ],
    correct: 1,
    explanation:
      'Endogenitás: a kamatláb részben a fiskális politikától függ – a tartós deficitek emelik r*-ot és így r-t, ami rontja a dinamikát; minél magasabb az adósság, annál MAGASABB várhatóan a kamat. r < g esetén az adósság nőhet, csak nem robban fel, ezért Blanchard szerint a „végtelen mozgástér” túl erős következtetés. (Király: r < g jelentősége dia; Blanchard 2022, 4.1)',
  },
  {
    id: 'new-fisc-07',
    source: 'new',
    category: 'Államadósság alapú válságok',
    question: 'Melyik hamis?',
    options: [
      'Saját valutában való eladósodás esetén az államnak nincs csődkockázata, mert a jegybank kockázat nélkül monetizálhat.',
      'Az MMT szerint a jegybank bármikor monetizálhatja az adósságot, ezért a deficit csak „mítosz”.',
      'Devizában való eladósodás („original sin”) esetén nő a fizetési mérleg válság és az adósságspirál kockázata.',
      'Az adósság jegybanki monetizálása eszközárbuborékhoz vagy sokk esetén elszabaduló inflációhoz vezethet.',
    ],
    correct: 0,
    explanation:
      'A tananyag tanulsága: AZ ÁLLAMNAK IS VAN CSŐDKOCKÁZATA. Saját valutában is felrobbanhat az adósság (Blanchard-modell), a monetizálás pedig buborékot vagy inflációt okozhat. Az MMT „deficitmítosz” álláspontját és az original sin kockázatát a dia helyesen írja le. (Király: Van-e az államnak csődkockázata? dia)',
  },
  {
    id: 'new-fisc-08',
    source: 'new',
    category: 'Államadósság alapú válságok',
    question: 'Melyik igaz?',
    options: [
      'Blanchard szerint a fiskális szabályt az adósságrátára, nem pedig az adósságszolgálatra kellene építeni.',
      'Blanchard szerint a 60%-os uniós adósságcél univerzális fenntarthatósági küszöb.',
      'Blanchard szerint egy hosszú megszorítási időszak hatékonyabban javítja a fenntarthatóságot, mint egy feltételes (contingent) terv.',
      'Blanchard szerint, ha mégis szabály kell, az elsődleges egyenleg az adósságszolgálathoz, ((r − g)/(1 + g))·b(−1)-hez igazodjon.',
    ],
    correct: 3,
    explanation:
      'Blanchard szkeptikus a mechanikus szabályokkal szemben, de ha szabály kell, az elsődleges egyenleget az adósságSZOLGÁLATHOZ, nem magához az adósságrátához kötné. Univerzális küszöb nincs (a 60% önkényes), és egy hihető feltételes terv (pl. ÁFA-emelés, ha r − g nő) sokkal többet ér, mint a reális adósságcsökkentés hosszú megszorítással. (Blanchard 2022, 4.2–4.3)',
  },
  {
    id: 'new-fisc-09',
    source: 'new',
    category: 'Államadósság alapú válságok',
    question: 'Melyik hamis?',
    options: [
      'Blanchard szerint a jegybank által tartott állampapírok leírása nem javítja a kormány költségvetési korlátját, mert a jegybanki profit is ugyanannyival csökken.',
      'A jegybanki kötvényvásárlás csökkenti a konszolidált államháztartás teljes kötelezettségállományát.',
      'A jegybank nagy, stabil befektetőként kiküszöbölheti a pusztán „sunspot” jellegű felárakat.',
      'Blanchard szerint a kamatozó jegybanki tartalékkal finanszírozott QE nem azonos a pénzteremtéssel történő monetizálással.',
    ],
    correct: 1,
    explanation:
      'A jegybank a konszolidált állam része: beavatkozása a kötelezettségek ÖSSZETÉTELÉT változtatja meg, a teljes állományt és a kockázatot nem. Ezért a bondleírás is „nulla nettó hatású”, a kamatozó tartalékkal végzett QE nem klasszikus monetizálás – a sunspot-felárakat viszont a jegybank képes letörni. (Blanchard 2022, 4.5–4.6; Király: „monetizálás és leírás – egyértelmű NEM”)',
  },
  {
    id: 'new-fisc-10',
    source: 'new',
    category: 'Államadósság alapú válságok',
    question: 'Melyik igaz?',
    options: [
      'A „rossz” (magas kamatú) egyensúly csak a fundamentumok jelentős romlása esetén alakulhat ki.',
      'Blanchard szerint az adósság reális mértékű csökkentése megszünteti a többszörös egyensúly lehetőségét.',
      'Azonos fundamentumok mellett is kialakulhat egy magasabb és egy alacsonyabb kamatlábú egyensúly.',
      'A következő évi csőd valószínűsége az adósság növekedésével fokozatosan, lineárisan emelkedik.',
    ],
    correct: 2,
    explanation:
      'Ugyanolyan fundamentumok mellett létezhet „jó” (alacsony kamat) és „rossz” (magas kamat, önbeteljesítő csődfélelem, „sunspot”) egyensúly – ez a sudden stop logikája. Blanchard szerint a váltás nemlineáris, hirtelen, és csak nagyon alacsony adósságszint szüntetné meg a rossz egyensúlyt, a reális adósságcsökkentés nem. (Király: További megfontolások dia; Blanchard 2021, 2022 4.5)',
  },
  {
    id: 'new-fisc-11',
    source: 'new',
    category: 'Államadósság alapú válságok',
    question: 'Mi nem tartozik a költségvetés fő bevételi tételei közé?',
    options: [
      'Termelési és importadók (ÁFA stb.)',
      'Társadalombiztosítási hozzájárulás',
      'Jövedelem- és vagyonadók',
      'Pénzbeli társadalmi juttatások',
    ],
    correct: 3,
    explanation:
      'A pénzbeli társadalmi juttatások KIADÁSI tétel (G), a munkabérekkel, működési és tőkekiadásokkal, kamatkiadással együtt. A bevételi oldal (T): termelési és importadók, TB-hozzájárulás, jövedelem- és vagyonadók, egyéb (pl. EU-források). (Király: A költségvetés kiadásai és bevételei dia)',
  },
  {
    id: 'new-fisc-12',
    source: 'new',
    category: 'Államadósság alapú válságok',
    question: 'Melyik hamis?',
    options: [
      'Az igazi finanszírozási kockázat legtöbbször a hiány finanszírozása, nem a lejáró adósság megújítása.',
      'A modern államok bevételeinek többsége (80–90%) adóból származik.',
      'Az adó kötelező és – például a társadalombiztosítást kivéve – viszonzatlan befizetés.',
      'Az adók funkciói közé tartozik a bevétel biztosítása, az ösztönzés és a gazdaságpolitika.',
    ],
    correct: 0,
    explanation:
      'László Csaba szerint az igazi kockázat legtöbbször NEM a hiány finanszírozása, hanem a lejáró adósság megújítása (rollover). A többi állítás az adózás tananyagbeli jellemzése. (László Csaba: Fiskális rendszer alapjai – Finanszírozás, Adózás)',
  },
  {
    id: 'new-fisc-13',
    source: 'new',
    category: 'Államadósság alapú válságok',
    question: 'Melyik igaz?',
    options: [
      'A bázisszemléletű tervezés minden évben nulláról indítja az előirányzatokat.',
      'A zárszámadás a költségvetési folyamat előzetes tervezési szakasza.',
      'Kornai nyomán az igénylő szereplőt puha költségvetési korlát és „előirányzati éhség” jellemzi.',
      'A Költségvetési Tanács a kormányhoz, az ágazati minisztériumok mellé tartozó szereplő.',
    ],
    correct: 2,
    explanation:
      'Kornai (A hiány) nyomán az igénylőt puha költségvetési korlát, „nincs telítődés”, az előirányzat-növelés belső kényszere jellemzi. A nulláról induló tervezés a null bázisú költségvetés (nem a bázisszemlélet); a zárszámadás utólagos elszámolás; a Költségvetési Tanács az Országgyűléshez kapcsolódó szereplő. (László Csaba: Fiskális rendszer alapjai)',
  },
  {
    id: 'new-fisc-14',
    source: 'new',
    category: 'Államadósság alapú válságok',
    question: 'Mi nem tartozik az államháztartás alrendszerei közé?',
    options: [
      'Központi költségvetés',
      'Társadalombiztosítási alapok',
      'Helyi önkormányzatok',
      'A Magyar Nemzeti Bank',
    ],
    correct: 3,
    explanation:
      'Az államháztartás alrendszerei: központi költségvetés, alapok, TB, helyi önkormányzatok. Az MNB (az állami vállalatokkal, alapítványokkal együtt) csak „érdekes kapcsolat”, nem alrendszer. (László Csaba: Államháztartás felépítése)',
  },
  {
    id: 'new-fisc-15',
    source: 'new',
    category: 'Államadósság alapú válságok',
    question: 'Melyik igaz?',
    options: [
      'Ha r < g, egy egyszeri adócsökkentés után az adósságráta idővel visszatér a kiinduló szintre, így az adót később sem kell emelni.',
      'Ha r < g, a kiszorítás (crowding out) teljesen megszűnik, ha a kibocsátás a potenciális szinten van.',
      'Ha r > g, az adósság jóléti költsége elhanyagolható, mert nem szorítja ki a tőkefelhalmozást.',
      'Ha r < g, az adósság terhét végül mindig a jövőbeli adófizetők viselik.',
    ],
    correct: 0,
    explanation:
      'Blanchard „meglepő” eredménye: r < g mellett az egyszeri többlethiány miatti adósságráta-növekedés idővel eltűnik, az állam adóemelés nélkül is kibocsáthat adósságot – a terhet a jelenlegi és jövőbeli befektetők viselik. A kiszorítás r < g esetén is fennáll, csak kisebb a jóléti költsége; r > g esetén pedig az adósság kiszorítja a tőkét, ami jóléti költség. (Blanchard 2021; 2022, 4.1)',
  },
  {
    id: 'new-fisc-16',
    source: 'new',
    category: 'Államadósság alapú válságok',
    question: 'Melyik hamis?',
    options: [
      'A pénzügyi hozamot nem termelő közberuházás a fenntarthatóság szempontjából ugyanúgy hat, mint a kormányzati fogyasztás.',
      'A közberuházás automatikusan finanszírozható hitelből, mert növeli a jövőbeli növekedést és adóbevételt.',
      'A költségvetés folyó és tőkeszámlájának szétválasztása (capital budgeting) az átláthatóságot szolgálja.',
      'A közberuházást addig érdemes folytatni, amíg kockázattal korrigált társadalmi hozama eléri az állam reál hitelkamatát.',
    ],
    correct: 1,
    explanation:
      'Blanchard szerint az az állítás, hogy a közberuházás automatikusan hitelből finanszírozható, HIBÁS: a legtöbb közberuházás nem termel pénzügyi hozamot az államnak, így a fenntarthatóságra ugyanúgy hat, mint pl. a közalkalmazotti bérek, és részben adóból kell finanszírozni. A szétválasztási elv és a capital budgeting átláthatósági érve viszont erős. (Blanchard 2022, 4.4; Király: További megfontolások dia)',
  },
  {
    id: 'new-fisc-17',
    source: 'new',
    category: 'Államadósság alapú válságok',
    question: 'Mi indította el a görög szuverén válságot 2009 októberében?',
    options: [
      'Az EKB váratlan kamatemelése',
      'Görögország kilépése az eurózónából',
      'Az új kormány feltárta, hogy a költségvetési hiány a korábban közöltnél jóval magasabb (12% fölötti) lesz',
      'A görög háztartások devizahitel-válsága',
    ],
    correct: 2,
    explanation:
      'A választást megnyerő Pasok-kormány (Papakonsztantinu: „Houston, we have a problem”) feltárta, hogy a hiány 12% fölött lesz (később 15,4%-ra, majd 19%-ra módosították); Görögország eleve hamisított fiskális számokkal lépett be az eurózónába. 2010 áprilisában junk-besorolás, majd 2010–2022 trojka-program következett. (Király: A görög szuverén válság dia)',
  },

  // ───────────── Fizetési mérleg alapú válságok ─────────────
  {
    id: 'new-fisc-18',
    source: 'new',
    category: 'Fizetési mérleg alapú válságok',
    question: 'Melyik igaz?',
    options: [
      'A kohéziós alapokból beruházási célra kapott EU-forrás a folyó fizetési mérleg része.',
      'Az RRF keretében felvett hitel tőketranszferként jelenik meg.',
      'Az agrártámogatás jellegű EU-forrás tőketranszfernek számít.',
      'A folyó fizetési mérleg része az elsődleges jövedelmek egyenlege (munkabér, kamat, osztalék).',
    ],
    correct: 3,
    explanation:
      'A folyó fizetési mérleg: áru- és szolgáltatásmérleg + elsődleges jövedelmek (munkabér, kamat, osztalék) + másodlagos jövedelmek. A folyó EU-támogatás (pl. agrár) a folyó mérlegben, a beruházási célú (kohéziós) forrás tőketranszferként jelenik meg; az RRF-hitel egyikben sem, mert visszterhes finanszírozás. (Király: Folyó fizetési mérleg és külső finanszírozási képesség dia)',
  },
  {
    id: 'new-fisc-19',
    source: 'new',
    category: 'Fizetési mérleg alapú válságok',
    question: 'Mi a külső finanszírozási képesség?',
    options: [
      'Folyó fizetési mérleg + tőketranszferek',
      'Árumérleg + szolgáltatásmérleg',
      'Folyó fizetési mérleg + nettó FDI',
      'Költségvetési egyenleg + tőketranszferek',
    ],
    correct: 0,
    explanation:
      'Külső finanszírozási képesség = folyó fizetési mérleg + tőketranszfer (beruházási célú EU-források). Az áru- és szolgáltatásmérleg csak a folyó mérleg része; az FDI nem a képesség része, hanem annak FINANSZÍROZÁSI forrása. (Király: Ikerdeficit dia)',
  },
  {
    id: 'new-fisc-20',
    source: 'new',
    category: 'Fizetési mérleg alapú válságok',
    question: 'Melyik igaz?',
    options: [
      'A külső finanszírozási képesség a beruházás és a megtakarítás különbsége (I − S).',
      'A külső finanszírozási képesség a nemzetgazdasági megtakarítás és beruházás különbsége (S − I).',
      'Az állam nettó megtakarítói pozíciója a kiadások és a bevételek különbsége (G − T).',
      'A GNDI a GDP és a nettó export összege.',
    ],
    correct: 1,
    explanation:
      'Y (GNDI) = GDP + nettó külföldi jövedelem és transzferek = (C + I) + külső finanszírozási képesség, ezért a képesség = (Y − C) − I = S − I. Az állam nettó megtakarítása SG − IG = T − G (nem G − T). (Király: Külső finanszírozási képesség makrogazdasági összefüggésben dia)',
  },
  {
    id: 'new-fisc-21',
    source: 'new',
    category: 'Fizetési mérleg alapú válságok',
    question: 'Melyik hamis?',
    options: [
      'A külső finanszírozási képesség a lakosság nettó megtakarításának, a vállalatok finanszírozási igényének és a költségvetési egyenlegnek az összege.',
      'Az ikerdeficit jelentős folyó fizetési mérleg hiány és jelentős költségvetési hiány együttes fennállása.',
      'A tananyag szerint folyó fizetési mérleg válságot csak az állami túlköltekezés okozhat.',
      'Költségvetési hiány mellett is lehet egyensúlyban a külső pozíció, ha a magánszektor nettó megtakarítása ellensúlyozza.',
    ],
    correct: 2,
    explanation:
      'A 2008-as magyar tapasztalat tanulsága: nem csak az állami túlköltekezés, hanem a MAGÁNSZEKTOR túladósodása (pl. devizahitelezés, lakossági megtakarítások hanyatlása) is okozhat folyó fizetési mérleg válságot. Az (S − I) = (SH − IH) + (SC − IC) + (T − G) azonosság miatt a szektorok egyenlegei ellensúlyozhatják egymást. (Király: Magyar történetek dia)',
  },
  {
    id: 'new-fisc-22',
    source: 'new',
    category: 'Fizetési mérleg alapú válságok',
    question: 'Melyik igaz?',
    options: [
      'A külső adósság a finanszírozási igénynek csak azzal a részével nő, amelyet nem fedez a működőtőke-beáramlás (FDI).',
      'A nettó finanszírozási képesség a nettó adósságváltozás és a nettó FDI különbsége.',
      'A működőtőke-beáramlás (FDI) egy az egyben növeli a külső adósságállományt.',
      'A külső adósság alakulását az árfolyam-átértékelődés nem befolyásolja.',
    ],
    correct: 0,
    explanation:
      'A külső pozíciót hitelfelvétellel (adósság) vagy FDI-vel lehet finanszírozni: nettó finanszírozási képesség = nettó adósságváltozás + nettó FDI. Külső adósság(t) = külső adósság(t−1) + az FDI által nem fedezett finanszírozási igény + átértékelődés. (Király: Folyó fizetési mérleg finanszírozása, Külső adósság diák)',
  },
  {
    id: 'new-fisc-23',
    source: 'new',
    category: 'Fizetési mérleg alapú válságok',
    question: 'Mi nem tartozik a fizetési mérleg válság előzményei közé a tananyag szerint?',
    options: [
      'Ikerdeficit kialakulása',
      'Tartós folyó fizetési mérleg hiány',
      'Túlzott eladósodás nem saját valutában',
      'Jelentős devizatartalék-felhalmozás',
    ],
    correct: 3,
    explanation:
      'Az előzmények: ikerdeficit (jelentős folyó fizetési mérleg és költségvetési hiány), tartós folyó fizetési mérleg hiány, túlzott eladósodás nem saját valutában. A devizatartalék felhalmozása véd a válság ellen; a CSÖKKENŐ tartalék már a válság jelzése. (Király: Fizetési mérleg válság dia)',
  },
  {
    id: 'new-fisc-24',
    source: 'new',
    category: 'Fizetési mérleg alapú válságok',
    question: 'Mi nem tartozik a fizetési mérleg válság azonnali jelzései közé?',
    options: [
      'Az országkockázati felár megugrása',
      'Gyorsuló működőtőke-beáramlás',
      'Leértékelődő (zuhanó) árfolyam',
      'Csökkenő devizatartalék',
    ],
    correct: 1,
    explanation:
      'Azonnali jelzések: az országkockázati felár megugrása, zuhanó árfolyam, csökkenő devizatartalék, adósság-átütemezés / csőd, IMF bevonása. A válságban a tőkebeáramlás épp leáll vagy megfordul (sudden stop), nem gyorsul. (Király: Fizetési mérleg válság dia)',
  },
  {
    id: 'new-fisc-25',
    source: 'new',
    category: 'Fizetési mérleg alapú válságok',
    question: 'Melyik igaz?',
    options: [
      'A sudden stop a tőkebeáramlás hirtelen felgyorsulását jelenti.',
      'Az IMF-et eredetileg bankválságok kezelésére hozták létre.',
      'Sudden stop esetén a tőkebeáramlás leáll, sőt megfordulhat (tőkemenekülés).',
      'A „It is not speed that kills, it is the sudden stop” mondás szerint a válságot maga a gyors tőkebeáramlás okozza.',
    ],
    correct: 2,
    explanation:
      'Sudden stop („hirtelen halál”): a tőkebeáramlás hirtelen lelassul, leáll, sőt megfordul (capital flight). A mondás lényege, hogy nem a „sebesség” (a beáramlás), hanem a hirtelen megállás okozza a bajt. Az IMF-et folyó fizetési mérleg válságok megoldására hozták létre. (Király: Fizetési mérleg válság diák; Tornádó)',
  },
  {
    id: 'new-fisc-26',
    source: 'new',
    category: 'Fizetési mérleg alapú válságok',
    question: 'Melyik hamis?',
    options: [
      '2020–2022-ben az energiaár-robbanás nyomán Magyarországon sudden stop és adósságválság alakult ki.',
      '1982-ben Magyarországon adósságválság alakult ki, amely az IMF-belépéshez vezetett.',
      '1995-ben a folyó fizetési mérleg és államadósság-válságból (ikerdeficit) a Surányi–Bokros konszolidáció vezetett ki.',
      '2008-ban a magyar folyó fizetési mérleg válság a globális pénzügyi válság részeként, sudden stoppal jelentkezett.',
    ],
    correct: 0,
    explanation:
      '2020–2022-ben az energiaár-robbanás miatt csak MAJDNEM alakult ki folyó fizetési mérleg válság: nem volt adósságválság és sudden stop. A többi állítás a magyar történetek diáinak tényeit adja vissza. (Király: Magyar történetek diák)',
  },
  {
    id: 'new-fisc-27',
    source: 'new',
    category: 'Fizetési mérleg alapú válságok',
    question: 'Mi volt a tananyag szerint az 1995-ös magyar válság (Surányi–Bokros konszolidáció) tanulsága?',
    options: [
      'Csak a magánszektor túladósodása okozhat folyó fizetési mérleg válságot',
      'Ikerdeficit esetén a sudden stop elkerülhetetlen',
      'Az államnak saját valutában nincs csődkockázata',
      'A folyó fizetési mérleg válságot és a sudden stopot meg lehet előzni',
    ],
    correct: 3,
    explanation:
      'A fenyegető sudden stopot a Surányi–Bokros konszolidáció elhárította, az ország fenntartható pályára állt – tanulság: a folyó fizetési mérleg válság és a sudden stop megelőzhető. A magánszektor szerepe a 2008-as, az állami csődkockázat a Blanchard-modellhez kapcsolódó tanulság (és ott épp fordítva szól). (Király: Magyar történetek – kilencvenes és kétezres évek dia)',
  },
  {
    id: 'new-fisc-28',
    source: 'new',
    category: 'Fizetési mérleg alapú válságok',
    question: 'Melyik igaz?',
    options: [
      'Az „original sin” a saját valutában való túlzott eladósodást jelenti.',
      'A nem saját valutában való túlzott eladósodás a fizetési mérleg válság egyik előzménye.',
      'Az idegen devizában denominált adósság hazai valutában mérve csökken, ha a hazai valuta leértékelődik.',
      'A jegybank a devizában fennálló adósságot is korlátlanul monetizálhatja.',
    ],
    correct: 1,
    explanation:
      'Az „original sin” a DEVIZÁBAN való eladósodás; ez növeli a fizetési mérleg válság, az adósságspirál kockázatát, mert leértékeléskor a devizaadósság hazai valutában mérve NŐ (átértékelődés), és a jegybank devizát nem tud nyomtatni. (Király: Fizetési mérleg válság és Van-e az államnak csődkockázata? diák)',
  },
  {
    id: 'new-fisc-29',
    source: 'new',
    category: 'Fizetési mérleg alapú válságok',
    question: 'Melyik hamis?',
    options: [
      '1994-ben Mexikóban a tőkebeáramlás hirtelen leállása a peso nagymértékű leértékeléséhez vezetett.',
      '2001-ben Argentínában a dollárhoz rögzített árfolyam fenntarthatatlanná vált, ami csődhöz vezetett.',
      '2008-ban Magyarország a sudden stopot IMF-program nélkül, kizárólag piaci finanszírozással kezelte.',
      '1997-ben Thaiföld, Indonézia és Dél-Korea tőkemenekülés és devizaspekuláció miatti fizetési mérleg válságot élt át.',
    ],
    correct: 2,
    explanation:
      '2008-ban Izland, Magyarország, Ukrajna, Románia, Lettország és Szerbia a globális pénzügyi válság miatti sudden stop nyomán IMF-programra szorult. A mexikói (1994), ázsiai (1997) és argentin (2001) példák a dia szerinti leírások. (Király: Examples of BoP crises dia)',
  },
  {
    id: 'new-fisc-30',
    source: 'new',
    category: 'Fizetési mérleg alapú válságok',
    question: 'Melyik igaz?',
    options: [
      'Negatív folyó fizetési mérleg mellett is pozitív lehet a külső finanszírozási képesség, ha az EU-tőketranszferek nettó egyenlege elég nagy.',
      'A külső finanszírozási képesség mindig megegyezik a folyó fizetési mérleg egyenlegével.',
      'Az EU-tőketranszferek nem befolyásolják a gazdaság külső finanszírozási képességét.',
      'A folyó EU-transzferek (pl. agrártámogatás) a tőketranszferek között jelennek meg.',
    ],
    correct: 0,
    explanation:
      'A dia példájában a folyó fizetési mérleg −5 milliárd euró, de +6 milliárd nettó EU-tőketranszferrel a külső finanszírozási képesség +1: az EU-források jelentősen módosíthatják a képet. A folyó EU-transzfer a folyó mérlegben van, nem a tőketranszferek között. (Király: Külső finanszírozási képesség és folyó fizetési mérleg dia)',
  },
]
