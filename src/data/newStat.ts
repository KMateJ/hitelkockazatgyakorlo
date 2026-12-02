import type { Question } from './types'

/**
 * Új gyakorlókérdések: a hitelkockázat mérésének statisztikai kérdései
 * (HitKock_2026, 32–67. dia: döntéselmélet, PD-becslési eljárások, score
 * teljesítménymérés, prior correction, reject inference, látens változós /
 * BIS modell, VaR alapú kockázatmérés).
 */
export const NEW_STAT: Question[] = [
  // ───────────── Klasszifikációs és scoring módszerek ─────────────
  {
    id: 'new-stat-01',
    source: 'new',
    category: 'Klasszifikációs és scoring módszerek',
    question: 'Melyik igaz?',
    options: [
      'Az egyszerű veszteségfüggvény a helyes besoroláshoz 1, a téves besoroláshoz 0 veszteséget rendel.',
      'A teljes kockázat (total risk) a csoportonkénti téves besorolási valószínűségek súlyozatlan összege.',
      'Egyszerű költségfüggvény esetén azt a csoportot választjuk, amelyre a p(k|x) feltételes valószínűség a legnagyobb.',
      'Egyszerű költségfüggvény esetén azt a csoportot választjuk, amelyre a p(k|x) feltételes valószínűség a legkisebb.',
    ],
    correct: 2,
    explanation:
      'A statisztikai döntéselméletben egyszerű (0–1) veszteségfüggvény mellett a legnagyobb feltételes valószínűségű csoportba sorolunk. A veszteség helyes besorolásnál 0, tévesnél 1, a teljes kockázat pedig a téves besorolási valószínűségek π_k priorokkal súlyozott összege. (HitKock dia: Statisztikai döntéselmélet)',
  },
  {
    id: 'new-stat-02',
    source: 'new',
    category: 'Klasszifikációs és scoring módszerek',
    question: 'Melyik igaz?',
    options: [
      'A naiv Bayes-i eljárás szerint adott csoporton belül a magyarázó változók függetlenek, így p(x|k) a peremeloszlások szorzata.',
      'A naiv Bayes-i eljárás feltételezi, hogy a magyarázó változók kovariancia mátrixa a jóknál és a rosszaknál megegyezik.',
      'A naiv Bayes-i eljárásban a log-odds konstans tagja nem függ a csődösök és nem csődösök prior arányától.',
      'A naiv Bayes-i eljárás a feltételes csődvalószínűséget közvetlenül, logisztikus függvénnyel becsli.',
    ],
    correct: 0,
    explanation:
      'A naiv Bayes a csoporton belüli feltételes függetlenségre épül: p(x|k) = Π p(x_j|k), a log-odds pedig log[p(1)/p(0)] + Σ „woe”-féle tag, vagyis a konstansban ott van a priorok aránya. Az azonos kovariancia mátrix az LDA feltevése, a PD közvetlen becslése pedig a logisztikus regresszióé. (HitKock dia: A naiv Bayes-i eljárás)',
  },
  {
    id: 'new-stat-03',
    source: 'new',
    category: 'Klasszifikációs és scoring módszerek',
    question: 'Melyik hamis?',
    options: [
      'A logisztikus regresszióban a log-odds a magyarázó változók lineáris függvénye.',
      'A logisztikus regresszió paramétereit maximum likelihood módszerrel becsüljük.',
      'Két ügyfél log-odds ratio-ja csak a magyarázó változóik különbségétől és a β együtthatóktól függ.',
      'A logisztikus regresszióban maga a csődvalószínűség a magyarázó változók lineáris függvénye.',
    ],
    correct: 3,
    explanation:
      'A logisztikus regresszióban nem a PD, hanem annak log-oddsa, log[p/(1−p)] lineáris x-ben; a PD-ben lineáris modell a lineáris regresszió (lineáris valószínűségi modell). A paramétereket ML-lel becsüljük, és a log-odds ratio = β·(x − x′). (HitKock dia: Logisztikus regresszió)',
  },
  {
    id: 'new-stat-04',
    source: 'new',
    category: 'Klasszifikációs és scoring módszerek',
    question: 'Melyik igaz?',
    options: [
      'A GLM keretében a Poisson-modellben a várható érték maga a magyarázó változók lineáris függvénye.',
      'A log y-ra futtatott regresszió nem azonos a log-linkes GLM-mel: előbbinél a hibatag szorzótényezőként, utóbbinál összeadandóként jelenik meg.',
      'A GLM keretében a logisztikus modell normális eloszlású eredményváltozót feltételez.',
      'A log y-ra futtatott regresszió és a log-linkes GLM ugyanazt a modellt adja.',
    ],
    correct: 1,
    explanation:
      'A tananyag hangsúlyozza: a változók transzformációja nem ugyanaz, mint a GLM. log y = xᵀβ + ε esetén y = exp(xᵀβ)·exp(ε), log m = xᵀβ esetén y = exp(xᵀβ) + ε. A Poisson-modellben a várható érték logaritmusa lineáris, a logisztikus modell pedig binomiális eloszlású. (HitKock dia: Generalised Linear Model)',
  },
  {
    id: 'new-stat-05',
    source: 'new',
    category: 'Klasszifikációs és scoring módszerek',
    question: 'Melyik igaz?',
    options: [
      'A Fisher-kritérium a csoportokon belüli és a csoportok közötti szóródás hányadosát maximalizálja.',
      'A Fisher-féle optimális vetítési irány a csoporton belüli szóródási mátrix inverzének és a csoportátlagok összegének szorzatával arányos.',
      'A Fisher-kritérium a csoportok közötti és a csoportokon belüli szóródás hányadosát maximalizálja.',
      'A Fisher-féle megközelítés úgy vetít egyenesre, hogy a csoportok közötti távolság csökkenjen.',
    ],
    correct: 2,
    explanation:
      'Fisher szerint olyan egyenesre vetítünk, amely mentén a csoportok közti távolság nő, a csoporton belüli pedig csökken: R = wᵀS_B w / wᵀS_W w → max. A megoldás w* ∝ S_W⁻¹·(μ₁ − μ₂), tehát az átlagok különbségével, nem az összegével arányos. (HitKock dia: Fischer kritérium)',
  },
  {
    id: 'new-stat-06',
    source: 'new',
    category: 'Klasszifikációs és scoring módszerek',
    question: 'Melyik hamis?',
    options: [
      'Az LDA közvetlenül a feltételes csődvalószínűséget becsli, ezért az elfogadott ügyfelek torzított mintája nem okoz problémát.',
      'Az LDA a magyarázó változók csoportonként normális eloszlását feltételezi.',
      'Az LDA log-odds függvényének konstans tagjában szerepel a priorok arányának logaritmusa.',
      'A tananyag szerint a négyzetes diszkriminancia függvény gyakran nem ad jobb eredményt a lineárisnál.',
    ],
    correct: 0,
    explanation:
      'Az LDA nem közvetlenül a PD-t, hanem az ismérvvektor csoportonkénti feltételes eloszlását becsli, és ez az elfogadott ügyfelek mintáján torzított; a logisztikus regressziónál ilyen probléma nincs. A többi állítás az LDA dián szerepel (normális eloszlás, log[p(1)/p(0)] a konstansban, a négyzetes változat „gyakran nem jobb”). (HitKock dia: LDA vs LR)',
  },
  {
    id: 'new-stat-07',
    source: 'new',
    category: 'Klasszifikációs és scoring módszerek',
    question: 'Melyik igaz?',
    options: [
      'A „SAS módszer” célja, hogy a diszkretizált változók minden kategóriája külön dummy változóként kerüljön a modellbe.',
      'A „SAS módszerben” az együttes eloszlás a peremeloszlások összege.',
      'A „SAS módszer” lineáris regresszió, amelyben a magyarázó változók a kategóriák dummy változói.',
      'A „SAS módszer” a naiv Bayes általánosítása: logisztikus regresszió, amelyben a kategóriákhoz tartozó „woe” a magyarázó változó.',
    ],
    correct: 3,
    explanation:
      'A diszkretizálás túl sok dummy változóhoz vezetne, ezért a „SAS módszer” a kategóriák woe-értékét használja magyarázó változóként egy logisztikus regresszióban. Az együttes eloszlás itt a peremeloszlások hatványainak szorzata (a naiv Bayes 1-es kitevőit b_j súlyok váltják fel). (HitKock dia: „SAS módszer”)',
  },
  {
    id: 'new-stat-08',
    source: 'new',
    category: 'Klasszifikációs és scoring módszerek',
    question: 'Melyik igaz?',
    options: [
      'Az opciós alapú modellben a saját tőke a vállalat eszközértékére szóló eladási opció.',
      'Az opciós alapú modellben a saját tőke a vállalat eszközértékére szóló vételi opció, amelynek kötési árfolyama az idegen források nominális értéke.',
      'Az opciós alapú modellben a csőd akkor következik be, ha a vállalat piaci értéke meghaladja az idegen források nominális értékét.',
      'Az opciós alapú modellben csőd esetén a hitelezők az idegen források nominális értékét kapják meg.',
    ],
    correct: 1,
    explanation:
      'A saját tőke kifizetése Max(V − X, 0), vagyis vételi opció a vállalat V értékére, X kötési árfolyammal. Csőd akkor van, ha V ≤ X, és ekkor a hitelezők csak V-t kapják meg (nem X-et), a részvényesek pedig 0-t. (HitKock dia: A vállalati minősítés opciós alapú módszere)',
  },
  {
    id: 'new-stat-09',
    source: 'new',
    category: 'Klasszifikációs és scoring módszerek',
    question: 'Mit mér a distance to default (DD) az opciós alapú vállalati minősítésben?',
    options: [
      'A saját tőke piaci értékének és az idegen források nominális értékének hányadosát.',
      'A vállalat eszközértékének volatilitását.',
      'Hány szórásnyira van a vállalat eszközeinek várható (log)értéke az idegen források nominális értékétől.',
      'A csődveszteség és az elmaradt profit arányát.',
    ],
    correct: 2,
    explanation:
      'DD = [ln(V_A/X) + (μ − σ_A²/2)·T] / (σ_A·√T): az eszközérték és a csődküszöb (az idegen források nominális értéke) távolsága, eszközvolatilitásban kifejezve. A PD ennek csökkenő függvénye; a csődveszteség/elmaradt profit arány a cut-off-hoz tartozik. (HitKock dia: Opciós alapú módszer, KMV)',
  },
  {
    id: 'new-stat-10',
    source: 'new',
    category: 'Klasszifikációs és scoring módszerek',
    question: 'A közeli szomszédok módszerénél (NNM) mikor határozunk meg egy megfigyelést jónak?',
    options: [
      'Ha a közelében lévő jók/rosszak aránya meghaladja a csődveszteség és az elveszett profit arányát.',
      'Ha a közelében lévő jók/rosszak aránya meghaladja az elveszett profit és a csődveszteség arányát.',
      'Ha a közelében lévő jók száma meghaladja a rosszak számát.',
      'Ha a distance to default értéke negatív.',
    ],
    correct: 0,
    explanation:
      'Az NNM-nél (mérték: a distance to default) megnézzük, mennyi jó és rossz van a megfigyelés közelében; jónak minősítjük, ha a jók/rosszak aránya meghaladja a csődveszteség/elveszett profit arányt – ez adja a cut-off-ot. Az egyszerű többségi szabály a költségeket figyelmen kívül hagyná. (HitKock dia: Példa: KMV és NNM)',
  },
  {
    id: 'new-stat-11',
    source: 'new',
    category: 'Klasszifikációs és scoring módszerek',
    question: 'Melyik hamis?',
    options: [
      'A score függvény és a cut-off alapján „köztes sáv” is kialakítható a jó és a rossz ügyfelek között.',
      'Klasszifikációhoz mindenképp kalibrált csődvalószínűségre van szükség, a score függvény önmagában nem elegendő.',
      'A cut-off kiválasztásánál a gyakorlatban azt is vizsgálják, hogyan változna a jóváhagyási arány.',
      'Score függvény regressziós technikákkal, diszkriminancia elemzéssel és Bayes-i módszerekkel is előállítható.',
    ],
    correct: 1,
    explanation:
      'A tananyag kifejezetten kiemeli: klasszifikációhoz „csak” score függvény kell, csődvalószínűség nem. A többi állítás a score függvény diáján szerepel (köztes sáv lehetséges, jóváhagyási arány mint gyakorlati szempont, regressziós/diszkriminancia/Bayes-i technikák). (HitKock dia: Klasszifikációs függvény – score függvény)',
  },
  {
    id: 'new-stat-12',
    source: 'new',
    category: 'Klasszifikációs és scoring módszerek',
    question: 'Melyik nem a (log)lineáris módszerek közé tartozik a feltételes valószínűség becslési eljárásainak felosztásában?',
    options: ['Lineáris diszkriminancia analízis (LDA)', 'Logisztikus regresszió', 'Naiv Bayes', 'Döntési fák'],
    correct: 3,
    explanation:
      'A tananyag felosztásában a (log)lineáris módszerek: lineáris regresszió, LDA, logisztikus regresszió, naiv Bayes. A döntési fák a nem-lineáris / machine learning módszerek közé tartoznak (neurális hálók, Bayes hálók, közeli szomszédok mellett). (HitKock dia: A feltételes valószínűség becslési eljárásai)',
  },
  {
    id: 'new-stat-13',
    source: 'new',
    category: 'Klasszifikációs és scoring módszerek',
    question: 'Melyik hamis?',
    options: [
      'A diszkretizálás során a kategóriák kialakításának jóságát χ²-statisztikával is mérhetjük.',
      'Az Information Value a kategóriánkénti jó- és rossz-arányok különbségeinek WOE-val súlyozott összege.',
      'A WOE egy kategóriában a jók és a rosszak számának különbsége.',
      'A kategóriákhoz rendelt WOE-érték magyarázó változóként használható logisztikus regresszióban.',
    ],
    correct: 2,
    explanation:
      'A WOE (weight of evidence) egy kategóriában a jók és a rosszak eloszlásbeli arányának (g_i/g és b_i/b) log-hányadosa, nem a darabszámok különbsége. A diszkretizálás dián a χ²-statisztika és az Information Value = Σ(g_i/g − b_i/b)·WOE_i szerepel, a WOE-t pedig a „SAS módszer” használja magyarázó változóként. (HitKock dia: Diszkretizálás)',
  },

  // ───────────── Modellvalidáció ─────────────
  {
    id: 'new-stat-14',
    source: 'new',
    category: 'Modellvalidáció',
    question: 'Melyik igaz?',
    options: [
      'A PSI a fejlesztési és az aktuális minta score-sávonkénti eloszlását hasonlítja össze; 0,2 feletti értéke jelentős változást jelez.',
      'A PSI a jó és a rossz ügyfelek score-eloszlását hasonlítja össze; 0,2 feletti értéke jó szeparációt jelez.',
      'A PSI a fejlesztési és az aktuális minta score-sávonkénti eloszlását hasonlítja össze; 0,2 alatti értéke jelentős változást jelez.',
      'A PSI a csődösök arányának változását méri a fejlesztési és az aktuális minta között.',
    ],
    correct: 0,
    explanation:
      'A populációs stabilitási index (Kullback–Leibler divergencia-szerű mérték) score-sávonként Σ(B − A)·ln(B/A), ahol A a fejlesztési, B az aktuális minta aránya; PSI > 0,2 jelentős változást jelez. A jók és rosszak eloszlásának távolságát a KS / Mahalanobis-különbség méri. (HitKock dia: Populációs stabilitás index)',
  },
  {
    id: 'new-stat-15',
    source: 'new',
    category: 'Modellvalidáció',
    question: 'Melyik igaz?',
    options: [
      'A másodfajú hiba: elutasítjuk az ügyfelet, pedig jó.',
      'A specificity a rossz ügyfelek közül helyesen rossznak besoroltak aránya.',
      'A precision a TP és az összes tényleges rossz (TP + FN) hányadosa.',
      'Az elsőfajú hiba: elutasítjuk az ügyfelet, pedig jó.',
    ],
    correct: 3,
    explanation:
      'A tananyag contingency táblája szerint az elsőfajú hiba: „elutasítom, pedig jó”, a másodfajú: „elfogadom, pedig rossz”. A specificity TN/(TN + FP) a jókra vonatkozik, a TP/(TP + FN) a recall, a precision pedig TP/(TP + FP). (HitKock dia: Contingency táblák)',
  },
  {
    id: 'new-stat-16',
    source: 'new',
    category: 'Modellvalidáció',
    question: 'Mi a recall (sensitivity) képlete a contingency táblában?',
    options: ['TP/(TP + FP)', 'TP/(TP + FN)', 'TN/(TN + FP)', 'FP/(FP + TN)'],
    correct: 1,
    explanation:
      'Recall = TP/D = TP/(TP + FN): mekkora valószínűséggel találunk meg egy rossz ügyfelet. TP/(TP + FP) a precision, TN/(TN + FP) a specificity, FP/(FP + TN) pedig a jók rossznak sorolásának aránya (false error rate). (HitKock dia: Contingency táblák)',
  },
  {
    id: 'new-stat-17',
    source: 'new',
    category: 'Modellvalidáció',
    question: 'Melyik hamis?',
    options: [
      'A KS-statisztikánál a rosszak kumulált score-eloszlása a TP/D, a jóké az FP/N aránynak felel meg.',
      'A ROC görbe a rosszak kumulált score-eloszlását ábrázolja a jókéban, így kapcsolatban áll a KS-sel.',
      'A KS-statisztika a fejlesztési és az aktuális minta score-eloszlásának eltérését méri, vagyis a populáció stabilitását vizsgálja.',
      'A Mahalanobis-különbség a jók és a rosszak score-eloszlásának távolságát méri.',
    ],
    correct: 2,
    explanation:
      'A KS a jók és a rosszak kumulált score-eloszlásának maximális abszolút eltérése, Max|P_g(s) − P_b(s)|, tehát a szeparációs erőt méri; a fejlesztési és aktuális minta összevetése a PSI feladata. A ROC P_b(s)-t ábrázolja P_g(s) függvényében, ezért rokona a KS-nek. (HitKock dia: Kolmogorov-Szmirnov statisztika, ROC)',
  },
  {
    id: 'new-stat-18',
    source: 'new',
    category: 'Modellvalidáció',
    question: 'Melyik igaz?',
    options: [
      'A ROC görbe a sensitivity (recall) értékét ábrázolja az 1 − specificity függvényében.',
      'A ROC görbe a precisiont ábrázolja a recall függvényében.',
      'A ROC görbe a kizárt rosszak arányát ábrázolja a teljes portfólió kizárt hányadának függvényében.',
      'A ROC görbe egy-egy pontja az adott score-sávban mért rossz-arányt mutatja.',
    ],
    correct: 0,
    explanation:
      'A ROC minden pontja egy cut-off-hoz tartozik: TP/(TP + FN) az FP/(FP + TN) függvényében, azaz mennyi rosszat zárunk ki a jók adott hányadának kizárásával. A precision–recall ábrázolás a PR görbe, a portfólió kizárt hányada szerinti a CAP, a sávonkénti rossz-arány a LIFT. (HitKock dia: ROC görbe)',
  },
  {
    id: 'new-stat-19',
    source: 'new',
    category: 'Modellvalidáció',
    question: 'Melyik hamis?',
    options: [
      'A precision–recall görbe „no skill” alapvonala a minta default rátája.',
      'A precision–recall görbe alkalmasabb kiegyensúlyozatlan (unbalanced) mintákon fejlesztett rendszerek értékelésére.',
      'A precision–recall görbe minimuma a mintabeli default ráta, maximuma nem meghatározott, de egyhez tart.',
      'A precision–recall görbe a ROC görbéhez hasonlóan függ a TN-től.',
    ],
    correct: 3,
    explanation:
      'A PR görbe TP/(TP + FP)-t ábrázol TP/(TP + FN) függvényében, egyik sem tartalmazza a TN-t – épp ezért, a ROC-cal szemben, alkalmasabb unbalanced mintákra. Alapvonala és minimuma a mintabeli default ráta. (HitKock dia: Precision – Recall görbe)',
  },
  {
    id: 'new-stat-20',
    source: 'new',
    category: 'Modellvalidáció',
    question: 'Mit ábrázol a CAP görbe a portfólió kizárt hányadának függvényében?',
    options: [
      'A kizárt jó ügyfelek arányát.',
      'A kizárt rossz ügyfelek arányát (recall).',
      'Az adott score-sávban a rosszak arányát (precision).',
      'A jók és a rosszak kumulált score-eloszlásának különbségét.',
    ],
    correct: 1,
    explanation:
      'A CAP: a portfólió meghatározott százalékának kizárásával a rosszak hány százalékát zárjuk ki, azaz TP/(TP + FN) a (TP + FP)/(D + N) függvényében. Ugyanezen a tengelyen a sávonkénti rossz-arány (TP/(TP + FP)) a LIFT görbe, a kumulált eloszlások különbsége a KS. (HitKock dia: CAP görbe, LIFT görbe)',
  },
  {
    id: 'new-stat-21',
    source: 'new',
    category: 'Modellvalidáció',
    question: 'Melyik igaz?',
    options: [
      'Override döntésnél az elfogadás kizárólag az ismérvvektortól függ, ezért nem okoz reject inference problémát.',
      'Az override a tapasztalatok szerint jellemzően javítja a portfólió minőségét.',
      'Ha a csődbe jutás feltételes valószínűsége független attól, hogy elfogadtuk-e a kérelmet, nincs reject inference probléma.',
      'A reject inference torzítás logisztikus regressziónál súlyosabb, mint LDA-nál, mert ott az ismérvvektor feltételes eloszlását becsüljük.',
    ],
    correct: 2,
    explanation:
      'Ez a tananyag (I.) feltétele, amely egyenértékű azzal, hogy az elfogadás feltételes valószínűsége a csődösöknél és a nem csődösöknél azonos. Override-nál az elfogadás nem csak az ismérvvektortól függ, és „furcsa módon” gyakran rontja a portfóliót; az LDA a torzított feltételes eloszlást becsli, a logisztikus regresszió közvetlenül a PD-t, így ott nincs ilyen probléma. (HitKock dia: Reject Inference, LDA vs LR)',
  },
  {
    id: 'new-stat-22',
    source: 'new',
    category: 'Modellvalidáció',
    question: 'Mit korrigál a prior correction?',
    options: [
      'Az elutasított kérelmezők hiányzó viselkedési adatait.',
      'A fejlesztési és az aktuális minta score-eloszlásának eltolódását.',
      'A magyarázó változók és a csődvalószínűség közötti nemlineáris kapcsolatot.',
      'A mintabeli és a populációbeli csődarány (prior) eltéréséből eredő torzítást.',
    ],
    correct: 3,
    explanation:
      'A prior correction a tesztmintabeli p_t(k) és a valódi p(k) arány eltérését korrigálja a becsült p(k|x)-ben (logisztikus regressziónál csak a konstans módosul). Az elutasítottak viselkedése a reject inference, a score-eloszlás eltolódása a PSI, a nemlineáris kapcsolat kezelése a diszkretizálás témája. (HitKock dia: Prior correction)',
  },

  // ───────────── Tőkeszámítás, veszteségeloszlás és IFRS 9 ─────────────
  {
    id: 'new-stat-23',
    source: 'new',
    category: 'Tőkeszámítás, veszteségeloszlás és IFRS 9',
    question: 'Melyik igaz?',
    options: [
      'A látens változós modellben csőd akkor következik be, ha a látens változó a küszöbérték fölé emelkedik.',
      'A látens változós modellben csőd akkor következik be, ha a látens változó a küszöbérték alá esik.',
      'A látens változós modellben az egyedi tényező egyenletes eloszlású.',
      'A látens változós modellben a feltételes PD nem függ a kockázati faktor értékétől.',
    ],
    correct: 1,
    explanation:
      'A látens változós modellben default: R_i < γ_i, azaz a látens változó a küszöb alá esik; az egyedi tényező normális eloszlású. A feltételes PD, p_i(x) = N((N⁻¹(p̄_i) + x·ω_i)/ξ_i), éppen a kockázati faktor értékétől függ, szemben a feltétel nélküli PD-vel. (HitKock dia: A látens változós hitelkockázati modell)',
  },
  {
    id: 'new-stat-24',
    source: 'new',
    category: 'Tőkeszámítás, veszteségeloszlás és IFRS 9',
    question: 'Melyik igaz?',
    options: [
      'Ha a portfólió elég sok részből áll és egyik sem dominálja a többit, a veszteségeloszlás a kockázati faktorok szerinti feltételes várható veszteség eloszlásához tart.',
      'Ha a portfólió kevés, domináns kitettségből áll, a veszteségeloszlás a kockázati faktorok szerinti feltételes várható veszteség eloszlásához tart.',
      'A veszteségeloszlás adott kvantilise a kockázati faktor várható értékénél vett feltételes várható veszteséggel egyenlő.',
      'A kvantilisekre vonatkozó tétel akkor érvényes, ha a veszteségfüggvény csökkenő a kockázati faktorban.',
    ],
    correct: 0,
    explanation:
      'Granulált (sok, egymást nem domináló részből álló) portfólióban L(x) a feltételes várható veszteséghez tart. Ha a veszteségfüggvény nem csökkenő a faktorban, a veszteségeloszlás q-kvantilise a faktor UGYANAZON q-kvantilisénél vett feltételes várható veszteség: PD(X_q)·LGD·EAD. (HitKock dia: Látens változós modellek – egy speciális eset)',
  },
  {
    id: 'new-stat-25',
    source: 'new',
    category: 'Tőkeszámítás, veszteségeloszlás és IFRS 9',
    question: 'Melyik hamis?',
    options: [
      'A BIS modellben az eszközérték egy közös (szisztematikus) faktor és egy egyedi tényező súlyozott összege.',
      'A BIS modellben a ρ paraméter a szisztematikus faktor súlyát határozza meg az eszközértékben.',
      'A BIS modellben a feltételes PD a kockázati faktor értékétől függetlenül megegyezik a hosszú távú PD-vel.',
      'A BIS modellben a kockázati faktor és az egyedi tényező standard normális eloszlású.',
    ],
    correct: 2,
    explanation:
      'A_i = √ρ·x + √(1 − ρ)·ε_i, standard normális x és ε_i mellett. A feltételes PD, N((N⁻¹(PD_i) − √ρ·x)/√(1 − ρ)), a faktor értékével változik; kedvezőtlen faktorértéknél (stresszben) nagyobb a hosszú távú PD-nél. (HitKock dia: A tőkeszámítás felügyeleti (BIS) modellje)',
  },
  {
    id: 'new-stat-26',
    source: 'new',
    category: 'Tőkeszámítás, veszteségeloszlás és IFRS 9',
    question: 'Melyik igaz?',
    options: [
      'A TTC PD a PIT PD-ből számítható a kockázati faktor aktuális értéke alapján, és ez az IFRS céltartalék inputja.',
      'A PIT PD a gazdasági ciklustól független, hosszú távú átlagos PD.',
      'A tananyag szerint a PIT PD a felügyeleti tőkeszámítás, a TTC PD az IFRS céltartalék alapja.',
      'A PIT PD a TTC PD-ből a kockázati faktor aktuális értékének figyelembevételével, a BIS modell feltételes PD-képletével számítható.',
    ],
    correct: 3,
    explanation:
      'A tananyag szerint N⁻¹(PD_PIT) = (N⁻¹(PD_TTC) − √ρ·x)/√(1 − ρ): a PIT PD a ciklusfüggő, feltételes PD. A TTC PD a tőkeszámítás, a PIT PD az IFRS céltartalék alapja – a többi állítás ezt fordítja meg. (HitKock dia: A tőkeszámítás felügyeleti (BIS) modellje)',
  },
  {
    id: 'new-stat-27',
    source: 'new',
    category: 'Tőkeszámítás, veszteségeloszlás és IFRS 9',
    question: 'A kockáztatott érték alapú hitelkockázat-mérésben mit fed a tőkeigény?',
    options: [
      'Az x%-os kvantilis és a várható veszteség közötti különbséget.',
      'A teljes, x%-os kvantilisnyi veszteséget.',
      'A nulla és a várható veszteség közötti részt.',
      'Az x%-os kvantilis feletti farokveszteséget.',
    ],
    correct: 0,
    explanation:
      'A tananyag ábráján a tőkeigény a várható veszteség és az x%-os kvantilis (CRR) közötti szakasz, a nem várt veszteség. A nulla és a várható veszteség közötti rész a P&L-t terheli (IFRS 9 céltartalék), a kvantilis feletti farokveszteséget a tőkeigény már nem fedi. (HitKock dia: A kockáztatott érték alapú kockázatmérés hitelkockázat esetén)',
  },
  {
    id: 'new-stat-28',
    source: 'new',
    category: 'Tőkeszámítás, veszteségeloszlás és IFRS 9',
    question: 'A látens változós (BIS) modellben mi határozza meg a csődküszöböt?',
    options: [
      'A feltételes PD és a ρ korreláció.',
      'A feltétel nélküli (hosszú távú) PD standard normális inverze.',
      'Az LGD és az EAD szorzata.',
      'A kockázati faktor aktuális értéke.',
    ],
    correct: 1,
    explanation:
      'PD_i = Pr(A_i < D_i) = N(D_i), így a küszöb D_i = N⁻¹(PD_i), a feltétel nélküli PD-ből. A kockázati faktor aktuális értéke és ρ csak a feltételes PD-be lép be, az LGD és EAD pedig a veszteség nagyságát adja. (HitKock dia: A tőkeszámítás felügyeleti (BIS) modellje)',
  },
  {
    id: 'new-stat-29',
    source: 'new',
    category: 'Tőkeszámítás, veszteségeloszlás és IFRS 9',
    question: 'Hogyan írható fel a tananyag szerint egy ügylet vesztesége?',
    options: ['PD · EAD / LGD', 'PD + LGD + EAD', '(1 − PD) · LGD · EAD', 'PD · LGD · EAD'],
    correct: 3,
    explanation:
      'Loss = PD · LGD · EAD: csődvalószínűség × csődkori veszteségráta × csődkori kitettség. A látens változós modellben ugyanez feltételesen: Loss(X) = PD(X) · LGD · EAD. (HitKock dia: Hogyan határozzuk meg a veszteség-eloszlás függvényt?, Látens változós modellek)',
  },
  {
    id: 'new-stat-30',
    source: 'new',
    category: 'Tőkeszámítás, veszteségeloszlás és IFRS 9',
    question: 'Melyik igaz?',
    options: [
      'A várható veszteség a CRR tőkekövetelményhez, az x%-os kvantilis az IFRS 9 céltartalékhoz kapcsolódik.',
      'Az IFRS 9 céltartalék a hosszú távú (TTC) PD-n alapul.',
      'A várható veszteség az IFRS 9 céltartalékhoz, az x%-os kvantilis a CRR tőkekövetelményhez kapcsolódik.',
      'A veszteségeloszlás jobbra ferde, ezért a várható veszteség kisebb, mint a módusz.',
    ],
    correct: 2,
    explanation:
      'A tananyag ábráján: „Várható veszteség – IFRS9”, „x% kvantilis – CRR”. Az IFRS céltartalék a PIT PD-re épül (TTC → tőkeszámítás), a jobbra ferde veszteségeloszlásnál pedig a módusz kisebb a várható értéknél, nem fordítva. (HitKock dia: VaR alapú kockázatmérés – megint, BIS modell)',
  },
]
