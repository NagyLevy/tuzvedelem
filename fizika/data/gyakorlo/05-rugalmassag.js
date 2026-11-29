/* Elmélet gyakorló — 7 Deformálható testek (szilárd testek rugalmassága).
   Forrás: 7-Deformálható testek.ppt látható diái (a diaszám az eredeti pptx-számozás; az 5., 10., 17. és 22. dia rejtett, kimaradt),
   puska, PróbaZH Rugalmasságtan (tanári megoldás), MINTA vizsga 7. (tanári megoldás), Deformálható testek GYF (tanári megoldások a roadmapban).
   A térfogati összenyomás (kompresszió) szándékosan kimaradt: csak rejtett dián van, és a PróbaZH megoldása szerint „ezt a témakört idén nem vettük”. */
window.FIZ_GYAK = (window.FIZ_GYAK || []).concat([

  // ───────────── Feleletválasztós ─────────────
  { id: '7-mc01', t: '7', tip: 'mc', q: 'Mikor nevezünk egy szilárd testet rugalmasnak?',
    o: ['Ha az alakját megváltoztató külső erők hatására a testben olyan erők lépnek fel, amelyek az eredeti alakot vissza igyekeznek állítani.',
      'Ha az alakváltoztató erő megszűnése után is megtartja az új alakját.',
      'Ha külső erők hatására sem az alakja, sem a térfogata nem változik.',
      'Ha a térfogata könnyen, az alakja viszont csak nehezen változtatható.'], a: [0],
    x: 'Ez a dia definíciója: a deformáló erőre <b>belső, visszaállító erők</b> lépnek fel. Az egyáltalán nem deformálódó test a merev test, ami csak idealizált határeset.', forras: '7-Deformálható testek, 4. dia' },

  { id: '7-mc02', t: '7', tip: 'mc', q: 'Mit jelent a deformálható testek fenomenológiai tárgyalásmódja?',
    o: ['A közvetlenül észlelhető dolgokat írjuk le: az anyag folytonosan tölti ki a térfogatot, a tulajdonságokat anyagállandókkal jellemezzük.',
      'Az anyagot részecskékből felépülőnek tekintjük, és a részecskék mozgásából számolunk.',
      'A testet merevnek tekintjük, az alakja nem változik.',
      'Csak a halmazállapot-változásokat vizsgáljuk.'], a: [0],
    x: 'Fenomenológia: közvetlenül észlelhető dolgok leírása. Két feltevése: folytonos anyag és anyagállandók. A részecskés leírás a korpuszkuláris tárgyalásmód (mikrofizika), ez technikai problémáknál nem célszerű.', forras: '7-Deformálható testek, 2–3. dia' },

  { id: '7-mc03', t: '7', tip: 'mc', q: 'Mit jelent, hogy egy test <b>izotrop</b>?',
    o: ['A fizikai tulajdonságai irányfüggetlenek.',
      'Minden részén egyforma szerkezetű és összetételű.',
      'Az alakja és a térfogata nem változtatható.',
      'Az alakváltozása arányos a deformáló erővel.'], a: [0],
    x: 'Izotrop: a tulajdonságok nem függnek az iránytól. A „minden részén egyforma szerkezetű, összetételű (pl. a sűrűség állandó)” a <b>homogén</b> test definíciója, ezt szokás összekeverni vele.', forras: '7-Deformálható testek, 3. dia' },

  { id: '7-mc04', t: '7', tip: 'mc', q: 'Mit mond ki a Hooke-törvény?',
    o: ['Elegendően kicsiny alakváltozásnál az alakváltozás arányos a deformáló erővel.',
      'Bármekkora erőnél az alakváltozás arányos a deformáló erővel.',
      'Kis alakváltozásnál az alakváltozás a deformáló erő négyzetével arányos.',
      'Kis alakváltozásnál az alakváltozás fordítottan arányos a deformáló erővel.'], a: [0],
    x: 'Hooke (1676): ha az alakváltozás vagy a deformáló erő elegendően kicsiny, az alakváltozás <b>arányos</b> a deformáló erővel. Van egy határ, ahol az arányosság megszűnik, ezért a „bármekkora erőnél” rossz.', forras: '7-Deformálható testek, 6. dia' },

  { id: '7-mc05', t: '7', tip: 'mc', q: 'Melyik a nyújtásra (és összenyomásra) vonatkozó Hooke-törvény?',
    o: ['$\\Delta l = \\frac{1}{E}\\frac{F}{A}\\,l_0$', '$\\Delta l = E\\,\\frac{F}{A}\\,l_0$', '$\\Delta l = \\frac{1}{E}\\,F A\\, l_0$', '$\\Delta l = \\frac{1}{E}\\frac{F}{A\\,l_0}$'], a: [0],
    x: 'A megnyúlás arányos az erővel és az eredeti hosszal, fordítottan arányos a Young-modulussal és a keresztmetszettel. Nagyobb $E$ (merevebb anyag) kisebb megnyúlást ad, ezért $E$ a nevezőben van.', forras: '7-Deformálható testek, 7. dia; Puska' },

  { id: '7-mc06', t: '7', tip: 'mc', q: 'Mi a Young-modulus ($E$) mértékegysége?',
    o: ['$\\mathrm{N/m^2}$', '$\\mathrm{N/m}$', 'Nincs mértékegysége.', '$\\mathrm{N\\cdot m}$'], a: [0],
    x: 'A dián: $E_{acél} = 2{,}14\\cdot10^{11}\\ \\mathrm{N/m^2}$. Mivel $\\varepsilon = \\frac{1}{E}\\sigma$ és $\\varepsilon$-nak nincs mértékegysége, $E$ mértékegysége a feszültségé. A N/m a rugóállandóé, mértékegység nélküli a relatív megnyúlás és a Poisson-szám.', forras: '7-Deformálható testek, 7–8. dia' },

  { id: '7-mc07', t: '7', tip: 'mc', q: 'Mekkora a dia szerint az acél Young-modulusa?',
    o: ['$2{,}14\\cdot10^{11}\\ \\mathrm{N/m^2}$', '$8{,}14\\cdot10^{10}\\ \\mathrm{N/m^2}$', '$2{,}14\\cdot10^{5}\\ \\mathrm{N/m^2}$', '$2{,}14\\cdot10^{11}\\ \\mathrm{N/mm^2}$'], a: [0],
    x: '$E_{acél} = 2{,}14\\cdot10^{11}\\ \\mathrm{N/m^2}$ (a példákban kerekítve $2\\cdot10^{5}\\ \\mathrm{N/mm^2}$). A $8{,}14\\cdot10^{10}$ az acél <b>nyírási</b> modulusa. A másik kettő mértékegység-csapda: $1\\ \\mathrm{N/mm^2} = 10^6\\ \\mathrm{N/m^2}$.', forras: '7-Deformálható testek, 7. és 16. dia' },

  { id: '7-mc08', t: '7', tip: 'mc', q: 'Hogyan definiálja a dia a Poisson-féle számot?',
    o: ['$\\mu = -\\frac{\\Delta d/d_0}{\\Delta l/l_0}$', '$\\mu = -\\frac{\\Delta l/l_0}{\\Delta d/d_0}$', '$\\mu = -\\frac{\\Delta d}{\\Delta l}$', '$\\mu = \\frac{1}{E}\\frac{F}{A}$'], a: [0],
    x: 'A harántösszehúzódás (relatív átmérőváltozás) osztva a relatív hosszváltozással. A mínusz jel miatt pozitív: nyújtáskor a drót elvékonyodik. Nem a puszta $\\Delta d/\\Delta l$, hanem a <b>relatív</b> változások aránya. Az $\\frac{1}{E}\\frac{F}{A}$ a relatív megnyúlás.', forras: '7-Deformálható testek, 7. dia' },

  { id: '7-mc09', t: '7', tip: 'mc', q: 'Milyen értékű lehet a Poisson-szám a dia szerint?',
    o: ['Legfeljebb $\\frac{1}{2}$; fémekre $0{,}3$–$0{,}4$.', 'Legalább 1; fémekre 2–3.', 'Bármekkora lehet; fémekre kb. $2\\cdot10^{11}$.', 'Legfeljebb 1; fémekre 0,7–0,8.'], a: [0],
    x: 'A dián: $\\mu \\le \\frac{1}{2}$ („nem lehet nagyobb”), fémekre $\\mu = 0{,}3$–$0{,}4$. A $2\\cdot10^{11}$ nagyságrend a Young-modulusé (N/m²-ben), nem a Poisson-számé.', forras: '7-Deformálható testek, 7. dia' },

  { id: '7-mc10', t: '7', tip: 'mc', q: 'Hogyan kapjuk meg nyújtáskor az átmérő relatív változását a relatív megnyúlásból?',
    o: ['$\\frac{\\Delta d}{d_0} = -\\mu\\,\\varepsilon$', '$\\frac{\\Delta d}{d_0} = \\mu\\,\\varepsilon$', '$\\frac{\\Delta d}{d_0} = -\\frac{\\varepsilon}{\\mu}$', '$\\frac{\\Delta d}{d_0} = -\\mu\\,\\sigma$'], a: [0],
    x: 'A Poisson-szám definíciójából átrendezve: $\\frac{\\Delta d}{d_0} = -\\mu\\varepsilon$. A mínusz azt jelenti, hogy nyújtáskor az átmérő <b>csökken</b>. A feszültséggel ($\\sigma$) szorozni mértékegység-hiba lenne.', forras: '7-Deformálható testek, 9. dia; Puska' },

  { id: '7-mc11', t: '7', tip: 'mc', q: 'Milyen kapcsolat van a húzófeszültség ($\\sigma$) és a relatív megnyúlás ($\\varepsilon$) között a Hooke-tartományban?',
    o: ['$\\sigma = E\\,\\varepsilon$', '$\\sigma = \\frac{\\varepsilon}{E}$', '$\\sigma = \\frac{E}{\\varepsilon}$', '$\\sigma = \\mu\\,\\varepsilon$'], a: [0],
    x: 'A dián $\\varepsilon = \\frac{1}{E}\\sigma$, tehát $\\sigma = E\\varepsilon$ (a puskán is így). A diás példában: $\\sigma = 2\\cdot10^5\\cdot5{,}3\\cdot10^{-4} = 106\\ \\mathrm{N/mm^2}$. A $\\mu\\varepsilon$ az átmérő relatív változása (előjellel).', forras: '7-Deformálható testek, 8–9. dia; Puska' },

  { id: '7-mc12', t: '7', tip: 'mc', q: 'Egy drót <b>átmérője</b> $d$. Mekkora a keresztmetszete, amit a Hooke-törvénybe írunk?',
    o: ['$A = \\frac{d^2\\pi}{4}$', '$A = d^2\\pi$', '$A = d\\,\\pi$', '$A = \\frac{d\\,\\pi}{2}$'], a: [0],
    x: 'A diás példában: $A = \\frac{d^2\\pi}{4} = \\frac{1{,}2^2\\pi}{4} = 1{,}13\\ \\mathrm{mm^2}$. A $d^2\\pi$ négyszeres hiba (az átmérő nem sugár), a $d\\pi$ a kerület.', forras: '7-Deformálható testek, 9. dia' },

  { id: '7-mc13', t: '7', tip: 'mc', q: 'A diás példában az acéldrót relatív megnyúlása $\\varepsilon = 5{,}3\\cdot10^{-4}$, a Poisson-szám $\\mu = 0{,}3$. Mennyi az átmérő relatív változása?',
    o: ['$-1{,}59\\cdot10^{-4}$', '$+1{,}59\\cdot10^{-4}$', '$-1{,}77\\cdot10^{-3}$', '$-5{,}3\\cdot10^{-4}$'], a: [0],
    x: '$\\frac{\\Delta d}{d_0} = -\\mu\\varepsilon = -0{,}3\\cdot5{,}3\\cdot10^{-4} = -1{,}59\\cdot10^{-4}$. Negatív, mert az átmérő csökken. A $-1{,}77\\cdot10^{-3}$ az $\\varepsilon/\\mu$ (fordított osztás).', forras: '7-Deformálható testek, 9. dia' },

  { id: '7-mc14', t: '7', tip: 'mc', q: 'Melyik képlet adja egy egyik végén befogott, téglalap keresztmetszetű (szélesség $a$, vastagság $b$) rúd végének lehajlását, ha a végén $F$ erő hat?',
    o: ['$s = \\frac{4}{E}\\frac{l^3}{ab^3}F$', '$s = \\frac{4}{E}\\frac{l^2}{ab^3}F$', '$s = \\frac{4}{E}\\frac{l^3}{a^3b}F$', '$s = 4E\\,\\frac{l^3}{ab^3}F$'], a: [0],
    x: 'A hajlítás diáján: $s = \\frac{4}{E}\\frac{l^3}{ab^3}F$. A hossz <b>köbön</b> van, és a hajlítás irányú vastagság ($b$) van köbön, nem a szélesség. Merevebb anyag kevésbé hajlik, ezért $E$ a nevezőben.', forras: '7-Deformálható testek, 11. dia' },

  { id: '7-mc15', t: '7', tip: 'mc', q: 'Egy egyik végén befogott rúd hosszát kétszeresére növeljük (minden más változatlan). Hogyan változik a lehajlása?',
    o: ['8-szorosára nő.', 'Kétszeresére nő.', '4-szeresére nő.', '16-szorosára nő.'], a: [0],
    x: 'A lehajlás a hossz köbével arányos ($s \\sim l^3$): $2^3 = 8$. A „kétszeres” a tipikus hiba: azt feltételezi, hogy a lehajlás egyenesen arányos a hosszal.', forras: '7-Deformálható testek, 11. és 13. dia' },

  { id: '7-mc16', t: '7', tip: 'mc', q: 'Egy befogott vonalzó <b>vastagságát</b> ($b$, a hajlítás irányában) kétszeresére növeljük. Hogyan változik a lehajlás?',
    o: ['A nyolcadára csökken.', 'A felére csökken.', 'A negyedére csökken.', '8-szorosára nő.'], a: [0],
    x: '$s = \\frac{4}{E}\\frac{l^3}{ab^3}F$: a vastagság köbe a nevezőben van, $2^3 = 8$, tehát a lehajlás a nyolcadára csökken. A szélesség ($a$) duplázása csak felezné.', forras: '7-Deformálható testek, 11. dia' },

  { id: '7-mc17', t: '7', tip: 'mc', q: 'Az ugródeszka a versenyző alatt 0,5 cm-t hajlik le. Hányszorosára nőne a lehajlás, ha a deszka 15%-kal hosszabb lenne?',
    o: ['Kb. 1,52-szeresére (0,76 cm).', '1,15-szörösére (0,575 cm).', 'Kb. 1,32-szeresére (0,66 cm).', 'Kb. 1,75-szörösére (0,87 cm).'], a: [0],
    x: 'A lehajlás a hossz köbével arányos: $1{,}15^3 \\approx 1{,}52$, így $1{,}52\\cdot0{,}5 = 0{,}76$ cm. Az 1,15 az egyenes arányosság, az 1,32 a négyzet, az 1,75 a negyedik hatvány hibája.', forras: 'PróbaZH Rugalmasságtan 4. (tanári megoldás)' },

  { id: '7-mc18', t: '7', tip: 'mc', q: 'Mi a <b>neutrális réteg</b> egy hajlított rúdban?',
    o: ['Az a réteg, amelynek a hossza nem változik: a felette lévő rétegek megnyúlnak, az alatta lévők összenyomódnak.',
      'A rúd legfelső rétege, ez nyúlik meg a legjobban.',
      'A befogásnál lévő rész, amely nem mozdul el.',
      'Az a réteg, amelyben a legnagyobb a húzófeszültség.'], a: [0],
    x: 'A tanári válasz szerint hajlításkor a neutrális réteg feletti rétegek megnyúlnak, az alattiak összenyomódnak. A kettő között van a neutrális réteg, ennek hossza nem változik, így benne nincs húzás.', forras: 'MINTA vizsga 7. (tanári megoldás); 7-Deformálható testek, 11. dia' },

  { id: '7-mc19', t: '7', tip: 'mc', q: 'Hogyan definiálja a dia a <b>felületi nyomatékot</b> ($T$)?',
    o: ['$T = \\int y^2\\,dq$', '$T = \\int y\\,dq$', '$T = \\int r^2\\,dm$', '$T = \\int y^2\\,dm$'], a: [0],
    x: 'A felületi nyomaték a keresztmetszet $dq$ felületelemeiből és a tengelytől mért $y$ távolság négyzetéből számolódik. Az $\\int r^2\\,dm$ a tehetetlenségi nyomaték ($\\Theta$): ott tömeg szerepel, nem felület. A puskán a felületi nyomaték jele $I$.', forras: '7-Deformálható testek, 13. dia; Puska' },

  { id: '7-mc20', t: '7', tip: 'mc', q: 'Mekkora egy $R$ sugarú, kör keresztmetszetű (henger alakú) rúd felületi nyomatéka?',
    o: ['$T = \\frac{\\pi}{4}R^4$', '$T = \\pi R^2$', '$T = \\frac{\\pi}{4}R^2$', '$T = \\frac{1}{12}ab^3$'], a: [0],
    x: 'A dián: $T_{henger} = \\frac{\\pi}{4}R^4$. A $\\pi R^2$ a keresztmetszet területe, az $\\frac{1}{12}ab^3$ a téglalap (téglatest) felületi nyomatéka.', forras: '7-Deformálható testek, 13. dia' },

  { id: '7-mc21', t: '7', tip: 'mc', q: 'Mekkora egy cső ($R_1$ belső, $R_2$ külső sugár) felületi nyomatéka?',
    o: ['$T = \\frac{\\pi}{4}\\left(R_2^4 - R_1^4\\right)$', '$T = \\frac{\\pi}{4}\\left(R_2 - R_1\\right)^4$', '$T = \\frac{\\pi}{4}\\left(R_2^2 - R_1^2\\right)$', '$T = \\frac{\\pi}{4}\\left(R_2^4 + R_1^4\\right)$'], a: [0],
    x: 'A tömör henger $\\frac{\\pi}{4}R_2^4$ értékéből levonjuk a hiányzó belső rész $\\frac{\\pi}{4}R_1^4$ értékét. A negyedik hatványokat kell kivonni, nem a sugarak különbségét emelni negyedikre.', forras: '7-Deformálható testek, 13. dia; Puska' },

  { id: '7-mc22', t: '7', tip: 'mc', q: 'A diás vonalzó ($a = 3{,}5$ cm, $b = 0{,}2$ cm, lapjára hajlítva) és egy ugyanolyan hosszú, <b>ugyanakkora keresztmetszetű</b> henger hasonló körülmények között hajlik le. Melyik hajlik le jobban?',
    o: ['A vonalzó: a henger lehajlása csak kb. 6%-a az övének (0,12 cm a 2 cm helyett).',
      'Egyformán, mert a keresztmetszetük területe azonos.',
      'A henger: kb. 16-szor jobban hajlik le.',
      'A henger, mert a felületi nyomatéka kisebb.'], a: [0],
    x: 'A lehajlás nem a területtől, hanem a felületi nyomatéktól függ: $\\frac{s_{henger}}{s_{téglatest}} = \\frac{T_{téglatest}}{T_{henger}} = \\frac{\\pi}{3}\\frac{b}{a} = 6\\cdot10^{-2}$. A lapjára hajlított vékony vonalzónál $b$ kicsi, és köbön van, ezért kicsi a $T$, nagy a lehajlás.', forras: '7-Deformálható testek, 14. dia' },

  { id: '7-mc23', t: '7', tip: 'mc', q: 'Mennyit hajlik be egy két végén alátámasztott rúd közepe, ha középen $F$ erővel terheljük (a dia képlete)?',
    o: ['$\\frac{1}{48E}\\frac{l^3}{T}F$', '$\\frac{1}{3E}\\frac{l^3}{T}F$', '$\\frac{48}{E}\\frac{l^3}{T}F$', '$\\frac{1}{48E}\\frac{l^2}{T}F$'], a: [0],
    x: 'Végeken alátámasztott rúdra $s^{\\prime} = \\frac{1}{48E}\\frac{l^3}{T}F$. Az $\\frac{1}{3E}$ az egyik végén befogott rúdé. A két képlet arányából ugyanazzal a rúddal és erővel az alátámasztott rúd 16-szor kevésbé hajlik be.', forras: '7-Deformálható testek, 15. dia' },

  { id: '7-mc24', t: '7', tip: 'mc', q: 'Melyik összefüggés írja le a nyírást (csúsztatást)? ($\\gamma$ a nyírási szög.)',
    o: ['$\\gamma = \\frac{1}{G}\\frac{F}{A}$', '$\\gamma = \\frac{1}{E}\\frac{F}{A}$', '$\\gamma = G\\,\\frac{F}{A}$', '$\\gamma = \\frac{1}{G}\\frac{F}{A}\\,l_0$'], a: [0],
    x: 'Nyírásnál a nyírási modulus ($G$, más néven torziómodulus) szerepel, nem a Young-modulus. Nincs benne hossz, mert az eredmény szög, nem hosszváltozás. Ez a puskán is rajta van.', forras: '7-Deformálható testek, 16. dia; Puska' },

  { id: '7-mc25', t: '7', tip: 'mc', q: 'Hogyan kapcsolódik a nyírófeszültség ($\\sigma_{ny} = F/A$) a nyírási szöghöz?',
    o: ['$\\sigma_{ny} = \\gamma\\,G$', '$\\sigma_{ny} = \\frac{\\gamma}{G}$', '$\\sigma_{ny} = \\gamma\\,E$', '$\\sigma_{ny} = \\frac{G}{\\gamma}$'], a: [0],
    x: 'A $\\gamma = \\frac{1}{G}\\frac{F}{A}$ képletből $\\sigma_{ny} = \\gamma G$ (a puskán így szerepel). Ez a $\\sigma = \\varepsilon E$ párja, csak nyírásra: $E$ helyett $G$.', forras: '7-Deformálható testek, 16. dia; Puska' },

  { id: '7-mc26', t: '7', tip: 'mc', q: 'Miért a nyírási modulus ($G$) szerepel a csavarás (torzió) képletében?',
    o: ['Mert csavaráskor is a párhuzamos kristálysíkok mozdulnak el: nyírásnál eltolódnak, csavarásnál elfordulnak egymáson.',
      'Mert csavaráskor a drót megnyúlik, és a megnyúlást $G$ írja le.',
      'Mert csavaráskor a drót térfogata megváltozik.',
      'Mert acélra a nyírási modulus ugyanakkora, mint a Young-modulus.'], a: [0],
    x: 'A tanári válasz: mindkét deformációnál a párhuzamos kristálysíkok mozdulnak el, nyírásnál transzlációsan, torziónál elfordulva. A megnyúlást $E$ írja le, nem $G$. Acélra $G = 8{,}14\\cdot10^{10}$, $E = 2{,}14\\cdot10^{11}\\ \\mathrm{N/m^2}$, nem egyenlők.', forras: 'PróbaZH Rugalmasságtan 1. (tanári megoldás); 7-Deformálható testek, 16. dia' },

  { id: '7-mc27', t: '7', tip: 'mc', q: 'Hogyan függ egy drót elcsavarodási szöge a drót sugarától (azonos $M$, $l$, $G$ mellett)?',
    o: ['A sugár negyedik hatványával fordítottan arányos.', 'A sugár négyzetével fordítottan arányos.', 'A sugár negyedik hatványával egyenesen arányos.', 'Nem függ a sugártól, csak a hossztól.'], a: [0],
    x: '$\\varphi = \\frac{2}{\\pi G}\\frac{l}{R^4}M$: az $R^4$ a nevezőben van. A „négyzetével” a keresztmetszet területére gondol, de a csavarásnál negyedik hatvány szerepel.', forras: '7-Deformálható testek, 18. dia' },

  { id: '7-mc28', t: '7', tip: 'mc', q: 'Egy drót sugarát a felére csökkentjük. Ugyanakkora forgatónyomatéknál hányszorosára változik az elcsavarodás szöge?',
    o: ['16-szorosára nő.', '4-szeresére nő.', 'Kétszeresére nő.', 'A tizenhatodára csökken.'], a: [0],
    x: '$\\varphi \\sim \\frac{1}{R^4}$, és $\\left(\\frac{1}{2}\\right)^4 = \\frac{1}{16}$ a nevezőben, tehát $\\varphi$ 16-szorosára nő. Ezért készíthető vékony dróttal nagyon érzékeny csavarási erőmérő.', forras: '7-Deformálható testek, 18. dia' },

  { id: '7-mc29', t: '7', tip: 'mc', q: 'Csavarási erőmérőnél a drót végén $L$ hosszú pálca lóg, a közepénél rögzítve. A pálca két végén egy-egy, ellentétes irányú $F$ érintőleges erő hat. Mekkora a drótot csavaró forgatónyomaték?',
    o: ['$M = F\\cdot L$', '$M = F\\cdot\\frac{L}{2}$', '$M = 2F\\cdot L$', '$M = \\frac{F}{L}$'], a: [0],
    x: 'Két erő hat, mindkettő karja $\\frac{L}{2}$: $M = 2\\cdot F\\frac{L}{2} = F\\cdot L$. A dián így jön ki $F = \\frac{M}{L} = 1{,}51\\cdot10^{-6}$ N.', forras: '7-Deformálható testek, 19. dia' },

  { id: '7-mc30', t: '7', tip: 'mc', q: 'A torziós ingánál $M = D^*\\varphi$. Mekkora a $D^*$ direkciós nyomaték?',
    o: ['$D^* = \\frac{\\pi G R^4}{2l}$', '$D^* = \\frac{2l}{\\pi G R^4}$', '$D^* = \\frac{\\pi E R^4}{2l}$', '$D^* = \\frac{\\pi G R^2}{2l}$'], a: [0],
    x: 'A csavarás képletét ($\\varphi = \\frac{2}{\\pi G}\\frac{l}{R^4}M$) $M$-re rendezve: $M = \\frac{\\pi G R^4}{2l}\\varphi$. A fordított tört $\\frac{1}{D^*}$ lenne. Csavarásnál $G$ szerepel, nem $E$, és $R^4$, nem $R^2$.', forras: '7-Deformálható testek, 20. dia' },

  { id: '7-mc31', t: '7', tip: 'mc', q: 'Mennyi a torziós inga lengésideje?',
    o: ['$T = 2\\pi\\sqrt{\\frac{\\Theta}{D^*}}$', '$T = 2\\pi\\sqrt{\\frac{D^*}{\\Theta}}$', '$T = \\frac{1}{2\\pi}\\sqrt{\\frac{\\Theta}{D^*}}$', '$T = 2\\pi\\,\\frac{\\Theta}{D^*}$'], a: [0],
    x: 'A mozgásegyenlet $\\Theta\\frac{d^2\\varphi}{dt^2} = -D^*\\varphi$, ebből $\\omega^2 = \\frac{D^*}{\\Theta}$ és $T = \\frac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\frac{\\Theta}{D^*}}$. A $\\sqrt{D^*/\\Theta}$ maga az $\\omega$, nem a $T$.', forras: '7-Deformálható testek, 20. dia' },

  { id: '7-mc32', t: '7', tip: 'mc', q: 'Mire ad lehetőséget a dia szerint a csavarási (torziós) inga?',
    o: ['A tehetetlenségi nyomaték mérésére.', 'A Poisson-szám mérésére.', 'A szakítószilárdság mérésére.', 'A folyási határ mérésére.'], a: [0],
    x: 'A dia: „Lehetőség a tehetetlenségi nyomaték mérésére”. A lengésidőben ($T = 2\\pi\\sqrt{\\Theta/D^*}$) a $\\Theta$ szerepel, így a mért $T$-ből és az ismert $D^*$-ból $\\Theta$ kiszámolható.', forras: '7-Deformálható testek, 20. dia' },

  { id: '7-mc33', t: '7', tip: 'mc', q: 'A feszültség–megnyúlás görbén meddig érvényes a Hooke-törvény (az arányosság)?',
    o: ['Az arányossági határig (A pont).', 'A rugalmassági határig (B pont).', 'A folyási határig (C pont).', 'A szakadásig (H pont).'], a: [0],
    x: 'Az arányosság az A pontig, az <b>arányossági határig</b> tart, a görbe addig egyenes. A B rugalmassági határ már ezen túl van, az arányosság ott már nem érvényes.', forras: '7-Deformálható testek, 23. dia' },

  { id: '7-mc34', t: '7', tip: 'mc', q: 'Milyen sorrendben következnek a nevezetes pontok a feszültség–megnyúlás görbén (növekvő megnyúlás szerint)?',
    o: ['arányossági határ → rugalmassági határ → folyási határ → max. feszültség → szakadás',
      'rugalmassági határ → arányossági határ → folyási határ → max. feszültség → szakadás',
      'arányossági határ → folyási határ → rugalmassági határ → szakadás → max. feszültség',
      'folyási határ → arányossági határ → rugalmassági határ → max. feszültség → szakadás'], a: [0],
    x: 'A dia betűi sorban: A arányossági határ, B rugalmassági határ, C folyási határ, D a fém ismét megszilárdul, E max. feszültség, H szakadás.', forras: '7-Deformálható testek, 23. dia' },

  { id: '7-mc35', t: '7', tip: 'mc', q: 'Mit nevezünk szakítószilárdságnak?',
    o: ['Az elszakításhoz szükséges erő és az eredeti (nyújtatlan) keresztmetszet hányadosát.',
      'Az elszakításhoz szükséges erő és a szakadáskori keresztmetszet hányadosát.',
      'Az elszakításhoz szükséges erő és a keresztmetszet szorzatát.',
      'Az elszakításhoz szükséges erő és a szakadásig bekövetkező megnyúlás hányadosát.'], a: [0],
    x: 'A dia és a tanári válasz is az <b>eredeti</b>, nyújtatlan állapotban mért keresztmetszettel oszt. Ezért feszültség jellegű (N/mm²), nem erő.', forras: '7-Deformálható testek, 23. dia; PróbaZH Rugalmasságtan 5. (tanári megoldás)' },

  { id: '7-mc36', t: '7', tip: 'mc', q: 'Hogyan függ a saját súlya alatt elszakadó kötél hossza a kötél keresztmetszetétől?',
    o: ['Nem függ tőle: $\\sigma_{max} = \\rho L g$, a keresztmetszet kiesik.', 'Egyenesen arányos a keresztmetszettel.', 'Fordítottan arányos a keresztmetszettel.', 'A keresztmetszet négyzetével arányos.'], a: [0],
    x: '$\\sigma_{max} = \\frac{mg}{A} = \\frac{\\rho L A g}{A} = \\rho L g$, így $L = \\frac{\\sigma_{max}}{\\rho g}$. Vastagabb kötél többet bír, de arányosan nehezebb is. A dián: 400 N/mm² és 8 kg/dm³ mellett 5000 m.', forras: '7-Deformálható testek, 24. dia' },

  { id: '7-mc37', t: '7', tip: 'mc', q: 'Egy acélrudat a végénél fogva $\\omega$ szögsebességgel megforgatunk. Mi történik a hosszával?',
    o: ['Megnyúlik: a térfogatelemei körmozgást végeznek, ehhez a tengely felé mutató centripetális erő kell, ennek ellenereje nyújtja a rudat.',
      'Megrövidül, mert a centripetális erő a tengely felé húzza a rúd anyagát.',
      'Nem változik, mert a rúdra nem hat húzóerő.',
      'Nem változik, mert az acélrúd merev test.'], a: [0],
    x: 'Tanári válasz: a rúd végén lévő $\\Delta m$-re a rúd fejti ki a centripetális erőt, Newton III. miatt $\\Delta m$ ugyanakkora, ellentétes erővel húzza a rudat: a rúd megnyúlik (kis $\\omega$-nál kicsit). A merev test csak idealizált határeset.', forras: 'PróbaZH Rugalmasságtan 3. (tanári megoldás)' },

  { id: '7-mc38', t: '7', tip: 'mc', q: 'Egy huzal kis terhelésnél úgy viselkedik, mint egy rugó: $F = D\\,\\Delta l$. Mekkora a „rugóállandója”?',
    o: ['$D = \\frac{E\\,A}{l_0}$', '$D = \\frac{E\\,l_0}{A}$', '$D = E\\,A\\,l_0$', '$D = \\frac{E}{A\\,l_0}$'], a: [0],
    x: 'A Hooke-törvényt erőre rendezve $F = \\frac{EA}{l_0}\\Delta l$ (a puskán is így van). Ezt az $F = D\\Delta l$ alakkal összevetve $D = \\frac{EA}{l_0}$. Vastagabb drót merevebb, hosszabb drót engedékenyebb.', forras: 'GYF Rugalmasság 6. (tanári megoldás); Puska' },

  { id: '7-mc39', t: '7', tip: 'mc', q: 'Egy felső végén rögzített huzal csak a saját súlya alatt nyúlik meg. Mekkora ez a megnyúlás ahhoz képest, mintha a teljes súlya a huzal végén lógna?',
    o: ['A fele.', 'Ugyanannyi.', 'A kétszerese.', 'A negyede.'], a: [0],
    x: 'A tanári megoldás: a huzalt $n$ szakaszra bontva, alulról a $k$-adikat $k$ darab $G/n$ súly húzza; $n \\to \\infty$ esetén $\\Delta l = \\frac{1}{2}\\frac{1}{E}\\frac{G}{A}l_0$. A súly el van osztva a hossz mentén, az alsó részeket alig húzza valami.', forras: 'GYF Rugalmasság 11–12. (tanári megoldás)' },

  // ───────────── Igaz / hamis ─────────────
  { id: '7-ih01', t: '7', tip: 'ih', q: 'A merev test a deformálható testek idealizált határesete.', a: true,
    x: 'Igaz: a dián „(A merev test idealizált határeset.)”. Valódi szilárd test alakja és térfogata nehezen, de változtatható.', forras: '7-Deformálható testek, 2. dia' },

  { id: '7-ih02', t: '7', tip: 'ih', q: 'A szilárd testek alakja és térfogata egyáltalán nem változtatható meg.', a: false,
    x: 'Hamis: a dia szerint a szilárd testek alakja és térfogata <b>csak nehezen, de változtatható</b>. Az egyáltalán nem deformálódó test a merev test, ami csak idealizáció.', forras: '7-Deformálható testek, 2. dia' },

  { id: '7-ih03', t: '7', tip: 'ih', q: 'Technikai jellegű problémáknál a korpuszkuláris (mikrofizikai) tárgyalásmód a célravezetőbb.', a: false,
    x: 'Hamis: a korpuszkuláris tárgyalásmód technikai problémáknál <b>nem célszerű</b>. A fenomenológiai tárgyalásmód a célravezetőbb (folytonos anyag, anyagállandók).', forras: '7-Deformálható testek, 2–3. dia' },

  { id: '7-ih04', t: '7', tip: 'ih', q: 'Homogén testnek azt nevezzük, amelynek a fizikai tulajdonságai irányfüggetlenek.', a: false,
    x: 'Hamis: ez az <b>izotrop</b> test. Homogén az a test, amely minden részén egyforma szerkezetű és összetételű (pl. a sűrűsége állandó).', forras: '7-Deformálható testek, 3. dia' },

  { id: '7-ih05', t: '7', tip: 'ih', q: 'A Hooke-törvény bármekkora deformáló erőre érvényes.', a: false,
    x: 'Hamis: csak elegendően kicsiny alakváltozásnál vagy erőnél. „Létezik egy határ, ahol az arányosság megszűnik”: ez az arányossági határ.', forras: '7-Deformálható testek, 6. és 23. dia' },

  { id: '7-ih06', t: '7', tip: 'ih', q: 'A Poisson-szám értéke nem lehet nagyobb $\\frac{1}{2}$-nél.', a: true,
    x: 'Igaz: a dián $\\mu \\le \\frac{1}{2}$ („nem lehet nagyobb”). Fémekre $\\mu = 0{,}3$–$0{,}4$.', forras: '7-Deformálható testek, 7. dia' },

  { id: '7-ih07', t: '7', tip: 'ih', q: 'A Young-modulus mértékegysége megegyezik a húzófeszültségével.', a: true,
    x: 'Igaz: $\\varepsilon = \\frac{1}{E}\\sigma$, és a relatív megnyúlásnak nincs mértékegysége, ezért $E$ és $\\sigma$ mértékegysége azonos (N/m², illetve N/mm²).', forras: '7-Deformálható testek, 7–8. dia' },

  { id: '7-ih08', t: '7', tip: 'ih', q: 'A relatív megnyúlás ($\\varepsilon$) mértékegysége a méter (vagy mm).', a: false,
    x: 'Hamis: $\\varepsilon = \\frac{\\Delta l}{l_0}$ két hossz hányadosa, nincs mértékegysége. A diás példában $\\varepsilon = 5{,}3\\cdot10^{-4}$. A méterben mért mennyiség a $\\Delta l$.', forras: '7-Deformálható testek, 8–9. dia' },

  { id: '7-ih09', t: '7', tip: 'ih', q: 'Nyújtáskor a drót átmérője megnő.', a: false,
    x: 'Hamis: harántösszehúzódás lép fel, az átmérő <b>csökken</b>: $\\frac{\\Delta d}{d_0} = -\\mu\\varepsilon$. A diás példában $-1{,}59\\cdot10^{-4}$.', forras: '7-Deformálható testek, 7. és 9. dia' },

  { id: '7-ih10', t: '7', tip: 'ih', q: 'Egy egyik végén befogott rúd lehajlása a rúd hosszának négyzetével arányos.', a: false,
    x: 'Hamis: a hossz <b>köbével</b> arányos: $s = \\frac{1}{3E}\\frac{l^3}{T}F$. Ezért 15%-kal hosszabb ugródeszka $1{,}15^3 \\approx 1{,}52$-szer jobban hajlik le.', forras: '7-Deformálható testek, 13. dia; PróbaZH Rugalmasságtan 4.' },

  { id: '7-ih11', t: '7', tip: 'ih', q: 'Téglalap keresztmetszetű befogott rúdnál a lehajlás a vastagság ($b$) köbével fordítottan arányos.', a: true,
    x: 'Igaz: $s = \\frac{4}{E}\\frac{l^3}{ab^3}F$. Ezért nagyon más, ha a vonalzót a lapjára vagy az élére hajlítjuk.', forras: '7-Deformálható testek, 11. dia' },

  { id: '7-ih12', t: '7', tip: 'ih', q: 'Ha egy befogott vonalzó szélessége ($a$) kétszeresére nő, a lehajlása a felére csökken (minden más változatlan).', a: true,
    x: 'Igaz: a szélesség az első hatványon van a nevezőben ($ab^3$). A vastagság duplázása viszont nyolcadára csökkentené.', forras: '7-Deformálható testek, 11. dia' },

  { id: '7-ih13', t: '7', tip: 'ih', q: 'A lehajlás képletében szereplő felületi nyomaték ($T$) ugyanaz, mint a tehetetlenségi nyomaték ($\\Theta$).', a: false,
    x: 'Hamis: $T = \\int y^2\\,dq$ a keresztmetszet alakjától függ (felületelemek), mértékegysége m⁴. A $\\Theta$ a tömegeloszlástól függ (pl. korongra $\\frac{1}{2}mR^2$). A puskán $T$ jele $I$.', forras: '7-Deformálható testek, 13. és 21. dia' },

  { id: '7-ih14', t: '7', tip: 'ih', q: 'Ugyanaz a rúd ugyanakkora $F$ erővel kevésbé hajlik be, ha két végén alátámasztjuk és középen terheljük, mint ha egyik végén befogjuk és a másik végén terheljük.', a: true,
    x: 'Igaz: alátámasztva $s^{\\prime} = \\frac{1}{48E}\\frac{l^3}{T}F$, befogva $s = \\frac{1}{3E}\\frac{l^3}{T}F$. A szorzó 1/48 az 1/3 helyett.', forras: '7-Deformálható testek, 13. és 15. dia' },

  { id: '7-ih15', t: '7', tip: 'ih', q: 'A nyírási modulus és a torziómodulus ugyanaz az anyagállandó ($G$).', a: true,
    x: 'Igaz: a dián a $G$ neve „nyírási modulus, torziómodulus”. Ezért szerepel $G$ a csavarás képletében is.', forras: '7-Deformálható testek, 16. dia' },

  { id: '7-ih16', t: '7', tip: 'ih', q: 'Csavarásnál az elcsavarodás szöge a drót sugarának négyzetével fordítottan arányos.', a: false,
    x: 'Hamis: a sugár <b>negyedik hatványával</b>: $\\varphi = \\frac{2}{\\pi G}\\frac{l}{R^4}M$. Átmérőből előbb sugarat kell számolni.', forras: '7-Deformálható testek, 18. dia' },

  { id: '7-ih17', t: '7', tip: 'ih', q: 'Acélra a nyírási modulus kisebb, mint a Young-modulus.', a: true,
    x: 'Igaz: a diák szerint $G_{acél} = 8{,}14\\cdot10^{10}\\ \\mathrm{N/m^2}$, $E_{acél} = 2{,}14\\cdot10^{11}\\ \\mathrm{N/m^2}$.', forras: '7-Deformálható testek, 7. és 16. dia' },

  { id: '7-ih18', t: '7', tip: 'ih', q: 'A torziós inga lehetőséget ad a tehetetlenségi nyomaték mérésére.', a: true,
    x: 'Igaz: ez szó szerint a dián van. $T = 2\\pi\\sqrt{\\Theta/D^*}$, így a lengésidőből $\\Theta$ kiszámolható.', forras: '7-Deformálható testek, 20. dia' },

  { id: '7-ih19', t: '7', tip: 'ih', q: 'A feszültség–megnyúlás görbén a rugalmassági határ kisebb megnyúlásnál van, mint az arányossági határ.', a: false,
    x: 'Hamis: a sorrend A arányossági határ, B rugalmassági határ, C folyási határ. Előbb szűnik meg az arányosság, csak utána a rugalmasság.', forras: '7-Deformálható testek, 23. dia' },

  { id: '7-ih20', t: '7', tip: 'ih', q: 'A szakítószilárdság számításakor az elszakításhoz szükséges erőt a szakadás pillanatában mért keresztmetszettel osztjuk.', a: false,
    x: 'Hamis: az <b>eredeti</b> (nyújtatlan állapotban mért) keresztmetszettel osztunk.', forras: '7-Deformálható testek, 23. dia; PróbaZH Rugalmasságtan 5. (tanári megoldás)' },

  { id: '7-ih21', t: '7', tip: 'ih', q: 'A saját súlya alatt elszakadó kötél hossza nem függ a kötél keresztmetszetétől.', a: true,
    x: 'Igaz: $\\sigma_{max} = \\rho L g$, az $A$ kiesik, így $L = \\frac{\\sigma_{max}}{\\rho g}$ (a dián 5000 m).', forras: '7-Deformálható testek, 24. dia' },

  { id: '7-ih22', t: '7', tip: 'ih', q: 'A végénél fogva megforgatott acélrúd megnyúlik.', a: true,
    x: 'Igaz: a térfogatelemek körmozgásához centripetális erő kell, ezt a rúd fejti ki, és Newton III. miatt az ellenerő nyújtja a rudat. Kis szögsebességnél a megnyúlás kicsi.', forras: 'PróbaZH Rugalmasságtan 3. (tanári megoldás)' },

  { id: '7-ih23', t: '7', tip: 'ih', q: 'Ha egy ugródeszka 15%-kal hosszabb, a lehajlása is 15%-kal nagyobb.', a: false,
    x: 'Hamis: a lehajlás a hossz köbével arányos, $1{,}15^3 \\approx 1{,}52$, tehát kb. 52%-kal nagyobb (0,5 cm helyett 0,76 cm).', forras: 'PróbaZH Rugalmasságtan 4. (tanári megoldás)' },

  { id: '7-ih24', t: '7', tip: 'ih', q: 'Két egymás végére kötött (soros) drótnál a megnyúlás közös, és az erők adódnak össze.', a: false,
    x: 'Hamis: ez a <b>párhuzamos</b> kötés. Sorosan mindkét drótot ugyanaz az erő húzza, és a megnyúlások adódnak össze.', forras: 'GYF Rugalmasság 7–8. (tanári megoldás)' },

  { id: '7-ih25', t: '7', tip: 'ih', q: 'A saját súlya alatt lógó huzal ugyanannyit nyúlik meg, mintha a teljes súlya a végére lenne akasztva.', a: false,
    x: 'Hamis: csak a felét: $\\Delta l = \\frac{1}{2}\\frac{1}{E}\\frac{G}{A}l_0$, mert a súly a hossz mentén oszlik el.', forras: 'GYF Rugalmasság 11–12. (tanári megoldás)' },

  // ───────────── Kifejtős (ZH-stílus) ─────────────
  { id: '7-ny01', t: '7', tip: 'ny', q: 'Miért használhatjuk a torzió mértékének meghatározásához is a nyírási modulust?',
    v: 'Mindkét deformáció esetében ugyanaz a fizikai jelenség játszódik le: az egymással <b>párhuzamos kristálysíkok mozdulnak el</b>. Nyírás esetében a kristálysíkok egy meghatározott irányba (transzlációsan) mozdulnak el, csavarás, azaz torzió esetében pedig <b>elfordulnak</b> egymáson. Ezért a csavarás képletében is $G$ áll: $\\varphi = \\frac{2}{\\pi G}\\frac{l}{R^4}M$.',
    kulcs: ['ugyanaz a jelenség: párhuzamos kristálysíkok elmozdulása', 'nyírás: eltolódnak (transzlációsan)', 'torzió: elfordulnak egymáson'],
    zh: 'PróbaZH Rugalmasságtan 1.', forras: 'PróbaZH Rugalmasságtan 1. (tanári megoldás); 7-Deformálható testek, 16. és 18. dia' },

  { id: '7-ny02', t: '7', tip: 'ny', q: 'Mit fejez ki a Poisson-szám és mi a mértékegysége?',
    v: 'Nyújtási deformáció esetén megadja a relatív keresztmetszet-változásnak (a dián: az átmérő relatív változásának) és a relatív hosszváltozásnak az arányát: $\\mu = -\\frac{\\Delta d/d_0}{\\Delta l/l_0}$. Mivel arányszám, <b>nincs mértékegysége</b>. (Értéke legfeljebb $\\frac{1}{2}$, fémekre 0,3–0,4.)',
    kulcs: ['relatív keresztirányú (átmérő-) változás / relatív hosszváltozás', '$\\mu = -\\frac{\\Delta d/d_0}{\\Delta l/l_0}$', 'arányszám, nincs mértékegysége'],
    zh: 'PróbaZH Rugalmasságtan 2.', forras: 'PróbaZH Rugalmasságtan 2. (tanári megoldás); 7-Deformálható testek, 7. dia' },

  { id: '7-ny03', t: '7', tip: 'ny', q: 'Egy acélrudat a végénél fogva $\\omega$ szögsebességgel megforgatunk. Kell-e számolni az acélrúd hosszváltozásával? Ha igen, hogyan változik? Válaszát indokolja!',
    v: '<b>Igen, a rúd megnyúlik</b>, bár kis szögsebességnél a megnyúlás is kicsi. Forgatáskor a rúd minden térfogateleme egyenletes körmozgást végez. A forgástengelytől távoli végén lévő $\\Delta m$ körmozgásának dinamikai feltétele, hogy hasson rá a tengely felé mutató <b>centripetális erő</b>. Ezt a rúdnak a $\\Delta m$-mel érintkező része fejti ki. <b>Newton III.</b> törvénye szerint a $\\Delta m$ ugyanakkora, ellentétes irányú erőt fejt ki a rúdra: ez az erő (illetve a térfogatelemekre ható erők összege) nyújtja a rudat.',
    kulcs: ['igen, megnyúlik', 'körmozgáshoz centripetális erő kell, ezt a rúd fejti ki', 'Newton III.: az ellenerő nyújtja a rudat'],
    zh: 'PróbaZH Rugalmasságtan 3.', forras: 'PróbaZH Rugalmasságtan 3. (tanári megoldás)' },

  { id: '7-ny04', t: '7', tip: 'ny', q: 'Toronyugráshoz készülődő versenyző kiáll a rugalmas ugródeszka végére. Az ugródeszka 0,5 cm-t hajlik meg. Mekkora lenne az ugródeszka lehajlása, ha 15%-kal hosszabb lenne?',
    v: 'Hajlítási deformációnál a lehajlás a hossz <b>köbével</b> arányos ($s = \\frac{1}{3E}\\frac{l^3}{T}F$). Ha a hossz $L$ helyett $1{,}15L$, a lehajlás $(1{,}15L)^3 \\approx 1{,}52L^3$-nel lesz arányos. A lehajlás tehát 0,5 cm helyett $1{,}52\\cdot0{,}5 = 0{,}76$ cm.',
    kulcs: ['a lehajlás a hossz köbével arányos', '$1{,}15^3 \\approx 1{,}52$', 'eredmény: 0,76 cm'],
    zh: 'PróbaZH Rugalmasságtan 4.', forras: 'PróbaZH Rugalmasságtan 4. (tanári megoldás); 7-Deformálható testek, 13. dia' },

  { id: '7-ny05', t: '7', tip: 'ny', q: 'Mit nevezünk szakítószilárdságnak?',
    v: 'A szakítószilárdság nyújtási deformáció esetén egy rúd elszakításához szükséges erőhatásnak és a rúd <b>nyújtatlan állapotban mért</b> (eredeti) keresztmetszetének a hányadosa: $\\sigma_{sz} = \\frac{F_{max}}{A}$.',
    kulcs: ['elszakításhoz szükséges erő', 'osztva a keresztmetszettel', 'az eredeti (nyújtatlan) keresztmetszettel'],
    zh: 'PróbaZH Rugalmasságtan 5.', forras: 'PróbaZH Rugalmasságtan 5. (tanári megoldás); 7-Deformálható testek, 23. dia' },

  { id: '7-ny06', t: '7', tip: 'ny', q: 'A rugalmas lehajlás mértékét meghatározó összefüggésben a Young-modulus szerepel. Mi lehet a magyarázata?',
    v: 'Egy rúd rugalmas lehajlásakor a <b>neutrális réteg</b> feletti anyagrétegek megnyúlnak, az alattiak pedig összenyomódnak. A Young-modulus pedig éppen az anyagok nyújtási rugalmassági modulusa. (Ezért áll a lehajlás képletében $E$: $s = \\frac{1}{3E}\\frac{l^3}{T}F$.)',
    kulcs: ['neutrális réteg', 'felette megnyúlás, alatta összenyomódás', 'a Young-modulus a nyújtási rugalmassági modulus'],
    zh: 'MINTA vizsga 7.', forras: 'MINTA vizsga 7. (tanári megoldás); 7-Deformálható testek, 11. dia' },

  { id: '7-ny07', t: '7', tip: 'ny', q: 'Mikor nevezünk egy szilárd testet rugalmasnak?',
    v: 'Rugalmasnak nevezünk egy szilárd testet, ha a test alakját megváltoztató <b>külső erők</b> hatására a testben olyan erők lépnek fel, amelyek a test <b>eredeti alakját vissza igyekeznek állítani</b>. (A merev test idealizált határeset.)',
    kulcs: ['alakváltoztató külső erők hatására', 'a testben belső erők lépnek fel', 'ezek az eredeti alakot igyekeznek visszaállítani'],
    forras: '7-Deformálható testek, 2. és 4. dia' },

  { id: '7-ny08', t: '7', tip: 'ny', q: 'Fogalmazza meg a Hooke-törvényt! Mi az érvényességének feltétele?',
    v: 'Ha az alakváltozás vagy a deformáló erő <b>elegendően kicsiny</b>, akkor az alakváltozás <b>arányos a deformáló erővel</b> (Hooke, 1676). Létezik egy határ, ahol az arányosság megszűnik: ez az arányossági határ. Nyújtásra: $\\Delta l = \\frac{1}{E}\\frac{F}{A}l_0$.',
    kulcs: ['kis alakváltozás / kis deformáló erő', 'az alakváltozás arányos a deformáló erővel', 'van határ: arányossági határ'],
    forras: '7-Deformálható testek, 6–7. és 23. dia' },

  { id: '7-ny09', t: '7', tip: 'ny', q: 'Mit jelent a relatív megnyúlás, a húzófeszültség és a Young-modulus? Milyen összefüggés van köztük?',
    v: 'Relatív megnyúlás: $\\varepsilon = \\frac{\\Delta l}{l_0}$, nincs mértékegysége. Húzófeszültség: $\\sigma = \\frac{F}{A}$, mértékegysége N/m² (N/mm²). A nyújtásra vonatkozó Hooke-törvény: $\\varepsilon = \\frac{1}{E}\\sigma$, azaz $\\sigma = E\\varepsilon$. A Young-modulus ($E$) anyagállandó, mértékegysége N/m²; acélra $2{,}14\\cdot10^{11}\\ \\mathrm{N/m^2}$.',
    kulcs: ['$\\varepsilon = \\Delta l/l_0$, mértékegység nélküli', '$\\sigma = F/A$', '$\\varepsilon = \\frac{1}{E}\\sigma$, $E$ anyagállandó (N/m²)'],
    forras: '7-Deformálható testek, 7–8. dia; Puska' },

  { id: '7-ny10', t: '7', tip: 'ny', q: 'Mitől függ egy egyik végén befogott, a másik végén $F$ erővel terhelt rúd lehajlása?',
    v: '$s = \\frac{1}{3E}\\frac{l^3}{T}F$: a lehajlás arányos az erővel és a hossz <b>köbével</b>, fordítottan arányos a Young-modulussal és a <b>felületi nyomatékkal</b> ($T = \\int y^2\\,dq$), amely a keresztmetszet alakjától függ. Téglalapra $T = \\frac{1}{12}ab^3$, így $s = \\frac{4}{E}\\frac{l^3}{ab^3}F$: a vastagság köbével fordítottan arányos. Hengerre $T = \\frac{\\pi}{4}R^4$.',
    kulcs: ['$s = \\frac{1}{3E}\\frac{l^3}{T}F$', 'hossz köbe, anyag ($E$), erő', 'keresztmetszet alakja: felületi nyomaték, téglalapnál $b^3$'],
    forras: '7-Deformálható testek, 11. és 13. dia; Puska' },

  { id: '7-ny11', t: '7', tip: 'ny', q: 'Mitől függ egy drót elcsavarodásának szöge? Miért készíthető vékony dróttal nagyon érzékeny csavarási erőmérő?',
    v: '$\\varphi = \\frac{2}{\\pi G}\\frac{l}{R^4}M$: az elcsavarodás szöge arányos a forgatónyomatékkal és a drót hosszával, fordítottan arányos a nyírási (torziós) modulussal és a sugár <b>negyedik hatványával</b>. Mivel $\\varphi \\sim \\frac{1}{R^4}$, nagyon vékony dróton már igen kis nyomaték is jól mérhető elcsavarodást okoz.',
    kulcs: ['$\\varphi = \\frac{2}{\\pi G}\\frac{l}{R^4}M$', 'nyírási (torziós) modulus $G$', '$R^4$-nel fordítottan arányos → vékony drót érzékeny'],
    forras: '7-Deformálható testek, 18–19. dia; Puska' },

  { id: '7-ny12', t: '7', tip: 'ny', q: 'Mi a csavarási (torziós) inga? Mekkora a lengésideje, és mire használható?',
    v: 'Felül rögzített huzal, alján pl. korong. Kissé elcsavarva a huzal $M = \\frac{\\pi G R^4}{2l}\\varphi = D^*\\varphi$ visszatérítő nyomatékot fejt ki. A mozgásegyenlet $\\Theta\\frac{d^2\\varphi}{dt^2} = -D^*\\varphi$, ez harmonikus forgó rezgés: $\\varphi(t) = \\varphi_0\\sin(\\omega t)$, $\\omega^2 = \\frac{D^*}{\\Theta}$, $T = 2\\pi\\sqrt{\\frac{\\Theta}{D^*}}$. Lehetőséget ad a <b>tehetetlenségi nyomaték mérésére</b>.',
    kulcs: ['$M = D^*\\varphi$, $D^* = \\frac{\\pi G R^4}{2l}$', '$T = 2\\pi\\sqrt{\\Theta/D^*}$', 'tehetetlenségi nyomaték mérése'],
    forras: '7-Deformálható testek, 20–21. dia' },

  { id: '7-ny13', t: '7', tip: 'ny', q: 'Ismertesse a rugalmasság határait a feszültség–megnyúlás görbe alapján!',
    v: 'A görbén ($\\sigma = F/q$ a megnyúlás $\\varepsilon = \\Delta l/l$ függvényében) sorban: A – arányossági határ (eddig érvényes a Hooke-törvény), B – rugalmassági határ, C – folyási határ, D – a fém ismét megszilárdul, E – maximális feszültség, H – szakadás. Szakítószilárdság: az elszakításhoz szükséges erő és az eredeti keresztmetszet hányadosa.',
    kulcs: ['A arányossági, B rugalmassági, C folyási határ', 'D ismét megszilárdul, E max. feszültség, H szakadás', 'szakítószilárdság: erő / eredeti keresztmetszet'],
    forras: '7-Deformálható testek, 23. dia' },

  { id: '7-ny14', t: '7', tip: 'ny', q: 'Mit jelent a fenomenológiai tárgyalásmód? Mit nevezünk homogén, illetve izotrop testnek?',
    v: 'Fenomenológia: a közvetlenül észlelhető dolgok leírása. Két feltevése: (1) a testek által elfoglalt térfogatot az anyag <b>folytonosan</b> tölti ki, (2) a testek tulajdonságait <b>anyagállandókkal</b> jellemezzük. Technikai problémáknál ez célravezetőbb, mint a korpuszkuláris (mikrofizikai) tárgyalás. <b>Homogén</b>: minden részén egyforma szerkezetű, összetételű (pl. a sűrűség állandó). <b>Izotrop</b>: a fizikai tulajdonságai irányfüggetlenek.',
    kulcs: ['folytonos anyag + anyagállandók', 'homogén: mindenütt egyforma szerkezet, összetétel', 'izotrop: irányfüggetlen tulajdonságok'],
    forras: '7-Deformálható testek, 2–3. dia' },

  { id: '7-ny15', t: '7', tip: 'ny', q: 'Mi a nyírás (csúsztatás), és milyen összefüggés írja le?',
    v: 'A test egyik lapjára a lappal párhuzamos $F$ erő hat, a test $\\gamma$ szöggel elnyíródik. $\\gamma = \\frac{1}{G}\\frac{F}{A}$, ahol $\\sigma_{ny} = \\frac{F}{A}$ a nyírófeszültség, $G$ a nyírási modulus (más néven torziómodulus); acélra $G = 8{,}14\\cdot10^{10}\\ \\mathrm{N/m^2}$. Átrendezve: $\\sigma_{ny} = \\gamma G$.',
    kulcs: ['a lappal párhuzamos erő, $\\gamma$ nyírási szög', '$\\gamma = \\frac{1}{G}\\frac{F}{A}$, $\\sigma_{ny} = F/A$', '$G$ nyírási = torziómodulus'],
    forras: '7-Deformálható testek, 16. dia; Puska' },

  { id: '7-ny16', t: '7', tip: 'ny', q: 'Milyen hosszú kötél szakad el a saját súlya alatt? Miért nem függ ez a kötél vastagságától?',
    v: 'A kötél felső keresztmetszetét a teljes súly húzza: $\\sigma_{max} = \\frac{mg}{A} = \\frac{\\rho V g}{A} = \\frac{\\rho L A g}{A} = \\rho L g$. Ebből $L = \\frac{\\sigma_{max}}{\\rho g}$. A keresztmetszet <b>kiesik</b>: vastagabb kötél többet bír, de arányosan nehezebb is. A dián: $\\sigma_{max} = 400\\ \\mathrm{N/mm^2}$, $\\rho = 8\\ \\mathrm{kg/dm^3}$ mellett $L = 5000$ m.',
    kulcs: ['$\\sigma_{max} = \\rho L g$', '$L = \\frac{\\sigma_{max}}{\\rho g}$', 'a keresztmetszet kiesik'],
    forras: '7-Deformálható testek, 24. dia' },

  // ───────────── Párbaj ─────────────
  { id: '7-pb01', t: '7', tip: 'pb', a: ['Young-modulus ($E$)', 'Nyújtás, összenyomás és hajlítás anyagállandója.'], b: ['Nyírási (torziós) modulus ($G$)', 'Nyírás és csavarás anyagállandója.'],
    s: [['Acélra $2{,}14\\cdot10^{11}\\ \\mathrm{N/m^2}$', 'a'],
      ['Acélra $8{,}14\\cdot10^{10}\\ \\mathrm{N/m^2}$', 'b'],
      ['A relatív megnyúlás és a húzófeszültség kapcsolatát adja meg', 'a'],
      ['Az erőből és a felületből a nyírási szöget adja meg', 'b'],
      ['A befogott rúd lehajlásának képletében szerepel', 'a', 'Hajlításkor a neutrális réteg felett nyúlás, alatta összenyomódás van.'],
      ['Az elcsavarodási szög képletében szerepel', 'b'],
      ['A torziós inga direkciós nyomatékában ($D^*$) szerepel', 'b', '$D^* = \\frac{\\pi G R^4}{2l}$'],
      ['A huzal mint rugó rugóállandójában szerepel', 'a', '$D = \\frac{EA}{l_0}$'],
      ['A párhuzamos kristálysíkok eltolódását, elfordulását jellemzi', 'b', 'PróbaZH 1.: nyírás és torzió ugyanaz a jelenség.']],
    forras: '7-Deformálható testek, 7., 11., 16., 18. és 20. dia; PróbaZH Rugalmasságtan 1.' },

  { id: '7-pb02', t: '7', tip: 'pb', a: ['Hajlítás', 'Befogott vagy alátámasztott rúd lehajlása.'], b: ['Csavarás (torzió)', 'Drót, tengely elcsavarodása forgatónyomaték hatására.'],
    s: [['A deformáció a hossz köbével arányos', 'a', '$s \\sim l^3$'],
      ['A deformáció a hossz első hatványával arányos', 'b', '$\\varphi \\sim l$'],
      ['A deformáció a sugár negyedik hatványával fordítottan arányos', 'b'],
      ['Neutrális réteg', 'a'],
      ['Felületi nyomaték: $T = \\int y^2\\,dq$', 'a'],
      ['Forgatónyomaték ($M$) okozza', 'b'],
      ['Fúrók, csavarok, gépek tengelyei', 'b'],
      ['Ugródeszka, vonalzó', 'a'],
      ['A képletben a Young-modulus szerepel', 'a', 'A rétegek nyúlnak, illetve összenyomódnak.']],
    forras: '7-Deformálható testek, 11–15. és 18. dia; PróbaZH Rugalmasságtan 4.' },

  { id: '7-pb03', t: '7', tip: 'pb', a: ['Relatív megnyúlás ($\\varepsilon$)', '$\\varepsilon = \\Delta l / l_0$'], b: ['Húzófeszültség ($\\sigma$)', '$\\sigma = F / A$'],
    s: [['Nincs mértékegysége', 'a'],
      ['Mértékegysége N/m² (gyakran N/mm²)', 'b'],
      ['A hosszváltozás és az eredeti hossz hányadosa', 'a'],
      ['Az erő és a keresztmetszet hányadosa', 'b'],
      ['A diás acéldrót-példában $5{,}3\\cdot10^{-4}$', 'a'],
      ['A diás acéldrót-példában $106\\ \\mathrm{N/mm^2}$', 'b'],
      ['A Poisson-számmal szorozva (mínusz előjellel) az átmérő relatív változását adja', 'a', '$\\frac{\\Delta d}{d_0} = -\\mu\\varepsilon$'],
      ['A szakítószilárdság is ilyen jellegű mennyiség', 'b', 'Erő osztva (eredeti) keresztmetszettel.'],
      ['A rugalmasság határai diagram vízszintes tengelyén ez van', 'a', 'A függőleges tengelyen $\\sigma = F/q$.']],
    forras: '7-Deformálható testek, 8–9. és 23. dia' },

  { id: '7-pb04', t: '7', tip: 'pb', a: ['Soros kötés', 'A két drót egymás végére kötve tartja a testet.'], b: ['Párhuzamos kötés', 'A két drót egymás mellett lógva tartja a testet.'],
    s: [['Mindkét drótot ugyanaz az $mg$ erő húzza', 'a'],
      ['A megnyúlások összeadódnak', 'a'],
      ['A megnyúlás közös', 'b'],
      ['Az erők összege adja a súlyt: $F_1 + F_2 = mg$', 'b'],
      ['$\\Delta l = \\left(\\frac{1}{E_1}+\\frac{1}{E_2}\\right)\\frac{F}{A}l_0$', 'a'],
      ['$\\Delta l = \\frac{1}{E_1+E_2}\\frac{F}{A}l_0$', 'b', 'Azonos hossz és keresztmetszet esetén.'],
      ['GYF 7.: acéldrót végéhez erősített rézdrót', 'a'],
      ['GYF 8.: egymás mellett lógó acél- és rézdrót', 'b']],
    forras: 'GYF Rugalmasság 7–8. (tanári megoldás, roadmap recept)' },
]);
