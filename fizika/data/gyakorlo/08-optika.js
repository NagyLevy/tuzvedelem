/* Elmélet gyakorló — 10 Optika. Forrás: 10-Optika.pdf (Horváth A., SZE) látható frame-jei, puska, PróbaZH Optika (tanári megoldás), MINTA vizsga 10., Optika GYF, roadmap (optika). Az optika a ZH-n csak elméleti kérdésként szerepel. */
window.FIZ_GYAK = (window.FIZ_GYAK || []).concat([

  /* ===================== FELELETVÁLASZTÓS ===================== */

  { id: '10-mc01', t: '10', tip: 'mc', q: 'Mi hullámzik a fényben?',
    o: ['Az elektromos és a mágneses tér', 'A közeg részecskéi, a terjedés irányában', 'A levegő nyomása', 'Csak a mágneses tér, az elektromos tér állandó'], a: [0],
    x: 'A fényben az elektromos és a mágneses tér hullámzik, ezért a fény elektromágneses hullám. Közeg nem kell hozzá, tehát nem a részecskék rezegnek.', forras: '10-Optika, 3. frame' },

  { id: '10-mc02', t: '10', tip: 'mc', q: 'Mit jelent, hogy a fény <b>transzverzális</b> hullám?',
    o: ['Az elektromos tér merőleges a terjedési irányra', 'Az elektromos tér a terjedési iránnyal párhuzamosan rezeg', 'Csak átlátszó közegben tud terjedni', 'A hullámhossza nagyobb, mint $10^{-6}$ m'], a: [0],
    x: 'A fény transzverzális elektromágneses hullám, ezért benne az elektromos tér merőleges a terjedési irányra. A párhuzamos rezgés a longitudinális hullám jellemzője.', forras: '10-Optika, 10. frame' },

  { id: '10-mc03', t: '10', tip: 'mc', q: 'Mekkora a látható fény hullámhossz-tartománya?',
    o: ['380–760 nm', '38–76 nm', '3,8–7,6 µm', '380–760 µm'], a: [0],
    x: 'Látható tartomány: $3{,}8\\cdot10^{-7}$ – $7{,}6\\cdot10^{-7}$ m, azaz 380–760 nm. A csapda a rossz prefixum (µm) vagy a tizedes hely.', forras: '10-Optika, 4. frame' },

  { id: '10-mc04', t: '10', tip: 'mc', q: 'A felsorolt színek közül melyiknek a legrövidebb a hullámhossza?',
    o: ['Ibolya', 'Vörös', 'Sárga', 'Zöld'], a: [0],
    x: 'A táblázat szerint ibolya 430–380 nm, zöld 565–520 nm, sárga 590–565 nm, vörös 760–625 nm. A legrövidebb az ibolya, a leghosszabb a vörös.', forras: '10-Optika, 5. frame; Puska' },

  { id: '10-mc05', t: '10', tip: 'mc', q: 'Hogyan állnak elő a nem tiszta színek (pl. lila, barna)?',
    o: ['Több hullámhossz keverékéből', 'Egyetlen, 760 nm-nél hosszabb hullámhosszból', 'A fény polarizációjának változásából', 'Egyetlen, 380 nm-nél rövidebb hullámhosszból'], a: [0],
    x: 'A tiszta színek egy-egy hullámhossznak felelnek meg. A nem tiszta színek (pl. lila, barna) több hullámhossz keverékéből állnak elő. 380 nm alatt és 760 nm felett már nem is látunk.', forras: '10-Optika, 5. frame' },

  { id: '10-mc06', t: '10', tip: 'mc', q: 'Fény esetén mire szokás vonatkoztatni a törésmutatót?',
    o: ['A vákuumra', 'A levegőre', 'A vízre', 'Az üvegre'], a: [0],
    x: 'A törésmutatót fény esetén a vákuumra szokás vonatkoztatni: $c_{közeg}=c/n$. (A levegőé 1,0002926, ezért a kettő alig tér el.)', forras: '10-Optika, 7. frame' },

  { id: '10-mc07', t: '10', tip: 'mc', q: 'A víz törésmutatója 1,333. Mekkora benne a fény sebessége?',
    o: ['$2{,}25\\cdot10^8$ m/s', '$4{,}0\\cdot10^8$ m/s', '$3{,}0\\cdot10^8$ m/s', '$1{,}33\\cdot10^8$ m/s'], a: [0],
    x: '$c_{víz}=c/n=3\\cdot10^8/1{,}333=2{,}25\\cdot10^8$ m/s. Közegben a fény lassabb, ezért osztani kell, nem szorozni. Gyorsabb a vákuumbelinél nem lehet.', forras: '10-Optika, 7. frame' },

  { id: '10-mc08', t: '10', tip: 'mc', q: 'Mi a <b>diszperzió</b>?',
    o: ['A törésmutató (így az anyagbeli fénysebesség) kissé függ a hullámhossztól', 'A fény a rés szélén eltér az eredeti iránytól', 'A visszavert fény polarizálttá válik', 'A fény sebessége vákuumban függ a színtől'], a: [0],
    x: 'Diszperzió: a törésmutató, és így az anyagbeli fénysebesség is, kissé függ a hullámhossztól. A rés szélén való irányeltérés a fényelhajlás. Vákuumban minden szín $c$ sebességgel halad.', forras: '10-Optika, 7. frame' },

  { id: '10-mc09', t: '10', tip: 'mc', q: 'Üvegek esetén hogyan viszonyul az ibolya és a mélyvörös szín törésmutatója?',
    o: ['Az ibolyáé általában 1–3%-kal nagyobb', 'A mélyvörösé általában 1–3%-kal nagyobb', 'Pontosan egyenlők', 'Az ibolyáé kétszer akkora'], a: [0],
    x: 'A dia szerint üvegeknél az ibolya színre vonatkozó törésmutató általában 1–3%-kal nagyobb, mint a mélyvörösre. Ezért az ibolya (kék) fény lassabban halad az üvegben. A GYF-ben is: vörösre 1,578, ibolyára 1,614.', forras: '10-Optika, 7. frame; Optika GYF, Lencse fókusztávolsága 4.' },

  { id: '10-mc10', t: '10', tip: 'mc', q: 'Mi a <b>koherenciahossz</b>?',
    o: ['Az a távolság, amin belül egy fényforrás fénye egyetlen harmonikus hullámmal jellemezhető', 'A fény egy periódus alatt megtett útja', 'A két rés távolsága a kétréses kísérletben', 'A fókuszpont és a lencse távolsága'], a: [0],
    x: 'Koherenciahossz ($l_k$): az a távolság, amin belül egy adott fényforrás fénye egyetlen harmonikus hullámmal jellemezhető. Az egy periódus alatti út a hullámhossz, a rések távolsága $a$, a lencse–fókusz távolság $f$.', forras: '10-Optika, 8. frame' },

  { id: '10-mc11', t: '10', tip: 'mc', q: 'Mekkora a hagyományos fényforrások koherenciahossza?',
    o: ['Kisebb, mint 0,1 mm', 'Akár 10 m is lehet', 'Kb. 1 km', 'Pontosan egy hullámhossz, kb. 550 nm'], a: [0],
    x: 'Hagyományos fényforrásra $l_k\\lt 0{,}1$ mm. Az akár 10 m-es érték a <b>lézer</b>é. Ezért a hétköznapokban nem találkozunk fény-interferenciával.', forras: '10-Optika, 9. frame' },

  { id: '10-mc12', t: '10', tip: 'mc', q: 'Miért nem találkozunk a hétköznapokban a fény interferenciájával?',
    o: ['Mert a hagyományos fényforrások koherenciahossza nagyon kicsi, a véletlen fázisugrások elrontják az interferenciát', 'Mert a fény túl gyorsan terjed', 'Mert a fény transzverzális hullám', 'Mert a fény hullámhossza nagyobb a tárgyak méreténél'], a: [0],
    x: 'A fényt sok atom egymástól függetlenül bocsátja ki, véletlen fázisugrásokkal. Hagyományos forrásnál $l_k\\lt 0{,}1$ mm, és ennél nagyobb útkülönbség esetén nem jön létre tartós interferenciakép.', forras: '10-Optika, 8–9. frame; PróbaZH Optika 2. (tanári megoldás)' },

  { id: '10-mc13', t: '10', tip: 'mc', q: 'Két fényforrás fénye találkozik. Mi az erősítés <b>teljes</b> feltétele?',
    o: ['$s_1-s_2=n\\lambda$ és $|s_1-s_2|\\lt l_k$', 'Csak $s_1-s_2=n\\lambda$', '$s_1-s_2=(n+\\frac12)\\lambda$ és $|s_1-s_2|\\lt l_k$', '$s_1+s_2=n\\lambda$'], a: [0],
    x: 'Az erősítés feltétele $s_1-s_2=n\\lambda$, de fénynél ezt ki kell egészíteni: $|s_1-s_2|\\lt l_k$. A $(n+\\frac12)\\lambda$ a kioltás feltétele. Útkülönbség kell, nem összeg.', forras: '10-Optika, 9. frame' },

  { id: '10-mc14', t: '10', tip: 'mc', q: 'Mi okozza, hogy a fényhullámok nem jellemezhetők egyetlen hullámvonulattal?',
    o: ['A fénykibocsátás különálló atomokból, molekulákból, egymástól függetlenül történik', 'A fény vákuumban is terjed', 'A fény polarizációja állandó', 'A törésmutató függ a hullámhossztól'], a: [0],
    x: 'A fény koherens szakaszokból áll, köztük fázisváltásokkal. Ennek oka, hogy a fénykibocsátás különálló atomokból, molekulákból egymástól függetlenül történik.', forras: '10-Optika, 8. frame' },

  { id: '10-mc15', t: '10', tip: 'mc', q: 'Mit csinál a polarizációs szűrő?',
    o: ['Csak az egyik polarizációs irányt engedi át', 'Csak az egyik hullámhosszt (színt) engedi át', 'Megnöveli a koherenciahosszt', 'Megfordítja a fény terjedési irányát'], a: [0],
    x: 'Polarizációs szűrő: speciális anyag, amely csak az egyik polarizációs irányt engedi át. A színszűrés a hullámhosszról szól, nem a polarizációról.', forras: '10-Optika, 11. frame' },

  { id: '10-mc16', t: '10', tip: 'mc', q: 'Átlátszó felületről visszaverődő fényben melyik komponens van több?',
    o: ['Amelyben a polarizáció párhuzamos a felülettel', 'Amelyben a polarizáció merőleges a felületre', 'A két komponens mindig egyenlő', 'A visszavert fény mindig teljesen polarizált'], a: [0],
    x: 'A visszavert fényben több az a komponens, amelyben a polarizáció párhuzamos a felülettel. Teljesen polarizált csak a Brewster-szögnél lesz, nem mindig.', forras: '10-Optika, 11. frame' },

  { id: '10-mc17', t: '10', tip: 'mc', q: 'Mikor lesz a visszavert fény <b>teljesen</b> polarizált?',
    o: ['Ha a visszavert és a megtört sugár derékszöget zár be', 'Ha a beesési szög 90°', 'Ha a beesési szög egyenlő a törési szöggel', 'Ha teljes visszaverődés lép fel'], a: [0],
    x: 'Brewster-szögnél a visszavert és a megtört sugár épp derékszöget zár be: $\\alpha_B+\\beta=90°$. Ekkor a visszavert fény teljesen polarizált.', forras: '10-Optika, 12. frame' },

  { id: '10-mc18', t: '10', tip: 'mc', q: 'Melyik összefüggés adja a Brewster-szöget?',
    o: ['$\\operatorname{tg}\\alpha_B=n$', '$\\sin\\alpha_B=n$', '$\\operatorname{tg}\\alpha_B=1/n$', '$\\cos\\alpha_B=n$'], a: [0],
    x: 'Snellius–Descartes: $\\sin\\alpha_B/\\sin\\beta=n$, és $\\beta=90°-\\alpha_B$, így $\\sin\\beta=\\cos\\alpha_B$. Ebből $\\operatorname{tg}\\alpha_B=n$.', forras: '10-Optika, 12. frame' },

  { id: '10-mc19', t: '10', tip: 'mc', q: 'Miért nincs sokszor szerepe a polarizációnak?',
    o: ['Mert a legtöbb fényforrás a másodperc törtrésze alatt össze-vissza változtatja a polarizációját', 'Mert a fény longitudinális hullám', 'Mert a polarizáció nem hat az interferenciára', 'Mert csak lézerek bocsátanak ki fényt'], a: [0],
    x: 'A polarizáció befolyásolja az interferenciát is, de a legtöbb fényforrás a másodperc törtrésze alatt össze-vissza változtatja a polarizációját, ezért sokszor nincs szerepe.', forras: '10-Optika, 10. frame' },

  { id: '10-mc20', t: '10', tip: 'mc', q: 'Egy ernyőn a hullámhossznál kisebb lyuk van, és a fény merőlegesen esik rá. Mi megy tovább az ernyő után?',
    o: ['Egyetlen gömbhullám', 'Változatlan síkhullám', 'Két gömbhullám, interferenciaképpel', 'Semmi, a lyuk teljesen elnyeli a fényt'], a: [0],
    x: 'A Huygens–Fresnel-elv miatt a $\\lambda$-nál kisebb lyuk után egyetlen gömbhullám megy tovább. Két kis lyuknál lesz két gömbhullám és interferencia.', forras: '10-Optika, 15–16. frame' },

  { id: '10-mc21', t: '10', tip: 'mc', q: 'Miért alkalmaznak a kísérletekben gyakran lyuk helyett rést?',
    o: ['Mert a kis lyukon átjutó intenzitás gyenge', 'Mert a rés polarizálja a fényt', 'Mert a résen nincs elhajlás', 'Mert a lyuk után síkhullám terjed'], a: [0],
    x: 'A kis lyuk esete a gyakorlatban nehezen figyelhető meg a kis lyukon átjutó gyenge intenzitás miatt, ezért gyakran lyuk helyett rést alkalmaznak.', forras: '10-Optika, 15. frame' },

  { id: '10-mc22', t: '10', tip: 'mc', q: 'Kétréses kísérletben ($a$ a rések távolsága) melyik irányokban van <b>kioltás</b>?',
    o: ['$\\sin\\beta_n=\\left(n+\\frac12\\right)\\frac{\\lambda}{a}$', '$\\sin\\beta_n=n\\frac{\\lambda}{a}$', '$\\sin\\beta_n=1{,}22\\frac{\\lambda}{a}$', '$\\sin\\beta_n=\\left(n+\\frac12\\right)\\frac{a}{\\lambda}$'], a: [0],
    x: 'Kioltás: $\\sin\\beta_n=(n+\\frac12)\\lambda/a$. Az $n\\lambda/a$ az erősítés iránya. A $\\lambda/a$ arány nem fordítható meg.', forras: '10-Optika, 18. frame' },

  { id: '10-mc23', t: '10', tip: 'mc', q: 'Kétréses kísérletben mekkora a két résből érkező sugarak útkülönbsége az $\\alpha$ irányban ($a$ a rések távolsága)?',
    o: ['$\\Delta s\\approx a\\sin\\alpha$', '$\\Delta s\\approx a\\cos\\alpha$', '$\\Delta s\\approx a/\\sin\\alpha$', '$\\Delta s\\approx \\lambda\\sin\\alpha$'], a: [0],
    x: 'Az ábra szerint $\\Delta s=s_1-s_2\\approx a\\sin\\alpha$. Ebből az erősítés: $a\\sin\\alpha_n=n\\lambda$.', forras: '10-Optika, 18. frame' },

  { id: '10-mc24', t: '10', tip: 'mc', q: 'Mi történik a kétréses kísérletben, ha a rések távolsága sokkal nagyobb, mint a hullámhossz ($a\\gg\\lambda$)?',
    o: ['Az erősítési irányok összefolynak', 'Az erősítési irányok nagyon messze kerülnek egymástól', 'Minden irányban kioltás lesz', 'A középvonalban kioltás lesz'], a: [0],
    x: '$\\alpha_1=\\sin^{-1}(\\lambda/a)$, így $a\\gg\\lambda$ esetén $\\alpha_1\\ll1$: távoli réseknél az erősítési irányok összefolynak.', forras: '10-Optika, 19. frame' },

  { id: '10-mc25', t: '10', tip: 'mc', q: 'Miért használnak két rés helyett optikai rácsot (több száz vagy ezer rést)?',
    o: ['A nagyobb intenzitás végett', 'Hogy más irányokba kerüljenek az erősítési irányok', 'Hogy ne legyen sehol kioltás', 'Hogy a fény polarizált legyen'], a: [0],
    x: 'Optikai rács: a nagyobb intenzitás végett sok, egyenletes távolságú rés. Az erősítési irányok ugyanazok, mint 2 résnél ($\\sin\\alpha_n=n\\lambda/a$), minden más irányban kioltás van.', forras: '10-Optika, 21. frame' },

  { id: '10-mc26', t: '10', tip: 'mc', q: 'Egy optikai rácson centiméterenként 2000 rés van. Mekkora a rácsállandó ($a$)?',
    o: ['$5\\cdot10^{-6}$ m', '$2\\cdot10^{-3}$ m', '$5\\cdot10^{-4}$ m', '$2\\cdot10^{5}$ m'], a: [0],
    x: '$a$ két szomszédos rés távolsága: $a=0{,}01\\ \\text{m}/2000=5\\cdot10^{-6}$ m. A csapda, ha a rések számát vesszük $a$-nak, vagy cm-ben számolunk m helyett.', forras: '10-Optika, 22. frame' },

  { id: '10-mc27', t: '10', tip: 'mc', q: 'Széles résen ($d$ a rés szélessége) mekkora az első sötét csík szögtávolsága a középvonaltól?',
    o: ['$\\sin\\varphi=\\frac{\\lambda}{d}$', '$\\sin\\varphi=\\frac{d}{\\lambda}$', '$\\sin\\varphi=1{,}22\\frac{\\lambda}{d}$', '$\\sin\\varphi=\\left(n+\\frac12\\right)\\frac{\\lambda}{d}$'], a: [0],
    x: 'Széles résnél az első sötét csík: $\\sin\\varphi=\\lambda/d$. Az 1,22-es szorzó a kör alakú lencse (felbontóképesség) képletében van, nem a résnél.', forras: '10-Optika, 24. frame; Puska' },

  { id: '10-mc28', t: '10', tip: 'mc', q: 'Mikor nem látható a fényelhajlás egy résen?',
    o: ['Ha a rés sokkal szélesebb, mint a hullámhossz', 'Ha a rés keskenyebb, mint a hullámhossz', 'Ha a fény monokromatikus', 'Ha a fény polarizált'], a: [0],
    x: '$\\sin\\varphi=\\lambda/d$: ha $d\\gg\\lambda$, akkor $\\varphi\\ll1$, a jelenség nem látható. Diás példa: 2 cm-es résen $\\varphi=6{,}2^{\\prime\\prime}$, elhanyagolható.', forras: '10-Optika, 24–25. frame' },

  { id: '10-mc29', t: '10', tip: 'mc', q: 'Mikor használható a geometriai optika (a fénysugarak) közelítése?',
    o: ['Ha a tárgyak mérete sokkal nagyobb a fény hullámhosszánál', 'Ha a tárgyak mérete kisebb a fény hullámhosszánál', 'Csak vákuumban', 'Csak lézerfényre'], a: [0],
    x: 'Ha a tárgyak mérete sokkal nagyobb a hullámhossznál, az elhajlás elhanyagolható, és vehetjük úgy, mintha a fény fénysugarakból állna. Ez csak közelítés, de jól működik lencséknél, tükröknél, távcsöveknél.', forras: '10-Optika, 27. frame' },

  { id: '10-mc30', t: '10', tip: 'mc', q: 'Mit jelent valójában a geometriai optika „fénysugara”?',
    o: ['Síkhullám formájában terjedő fényt', 'Egyetlen fotont', 'Gömbhullámot egy kis lyuk mögött', 'A fény polarizációs irányát'], a: [0],
    x: 'A fénysugár valójában síkhullám formájában terjedő fényt jelent. Homogén közegben egyenesen terjed, közeghatáron részben megtörik, részben visszaverődik.', forras: '10-Optika, 27. frame' },

  { id: '10-mc31', t: '10', tip: 'mc', q: 'Mi a <b>valódi</b> kép jellemzője?',
    o: ['A fénysugarak valóban találkoznak, a kép vászonra vetíthető', 'A fénysugarak csak egy pontból látszanak jönni, vászonra nem vetíthető', 'Mindig egyenes állású', 'Csak síktükörrel hozható létre'], a: [0],
    x: 'Valódi képnél a fénysugarak valóban találkoznak, ezért kivetíthető vászonra. Látszólagos képnél nem találkoznak, csak egy pontból látszanak jönni, ezért nem vetíthető ki.', forras: '10-Optika, 29. frame' },

  { id: '10-mc32', t: '10', tip: 'mc', q: 'Mi történik, ha a lyukkamera lyukát nagyobbra fúrjuk?',
    o: ['Több a fény, de életlenebb a kép', 'Kevesebb a fény, de élesebb a kép', 'Valódi képalkotás jön létre', 'A kép fordított helyett egyenes állású lesz'], a: [0],
    x: 'Lyukkamera: ha kicsi a lyuk, kevés a fény; ha nagy, akkor életlen a kép. Nem is igazi képalkotás, inkább árnyékvetés: az egy pontból induló sugarak nem találkoznak, csak kis foltot adnak.', forras: '10-Optika, 31. frame' },

  { id: '10-mc33', t: '10', tip: 'mc', q: 'Milyen képet ad a síktükör?',
    o: ['Látszólagosat, a tükör mögött', 'Valódit, a tükör előtt', 'Valódit, ernyőre vetíthetőt', 'Nem ad képet, csak árnyékot vet'], a: [0],
    x: 'A visszaverődési törvény alapján egy pontból induló sugarak a síktükörről visszaverődve egy pontból <b>látszanak</b> jönni: látszólagos kép, a tükör mögött (az ábrán a tárggyal azonos $d$ távolságra).', forras: '10-Optika, 32. frame' },

  { id: '10-mc34', t: '10', tip: 'mc', q: 'A lencse fókusztávolságának képlete $\\frac1f=(n-1)\\left(\\frac1{r_1}+\\frac1{r_2}\\right)$. Mi itt az $n$?',
    o: ['A lencse anyagának a környezetre vonatkozó törésmutatója', 'A lencse anyagának a vákuumra vonatkozó törésmutatója, mindig', 'Egész szám, az erősítés rendje', 'A lencsék száma'], a: [0],
    x: '$n$ a lencse anyagának a <b>környezetre</b> vonatkozó törésmutatója, $r_1$, $r_2$ a két oldal görbületi sugara. Az egész szám $n$ a rácsképletben szerepel.', forras: '10-Optika, 34. frame; Puska' },

  { id: '10-mc35', t: '10', tip: 'mc', q: 'Mit írunk a lencseképletbe, ha a lencse egyik oldala sík?',
    o: ['Annak az oldalnak $1/r\\approx0$', 'Annak az oldalnak $r=0$', 'Annak az oldalnak $1/r=1$', 'Sík oldalú lencsére a képlet nem használható'], a: [0],
    x: 'Sík oldalnál a görbületi sugarat olyan nagynak vehetjük, hogy $1/r$ közel 0. Az $r=0$ végtelen görbületet jelentene.', forras: '10-Optika, 34. frame' },

  { id: '10-mc36', t: '10', tip: 'mc', q: 'Gyűjtőlencse: merre halad a lencse után az a sugár, amely a fókuszponton át (annak irányából) érkezik?',
    o: ['A tengellyel párhuzamosan', 'A túloldali fókuszponton át', 'Irányváltozás nélkül', 'Visszafelé, a fókuszpontba'], a: [0],
    x: 'Nevezetes sugármenetek: (1) tengellyel párhuzamos → fókuszponton át; (2) fókuszponton át érkező → tengellyel párhuzamos; (3) középponton át → eredeti irányban.', forras: '10-Optika, 35. frame' },

  { id: '10-mc37', t: '10', tip: 'mc', q: 'Gyűjtőlencse: merre halad a lencse után az a sugár, amely a lencse középpontján halad át?',
    o: ['Az eredeti irányban tovább', 'A tengellyel párhuzamosan', 'A fókuszponton át', 'A tengelyre tükrözve'], a: [0],
    x: 'A lencse középpontján áthaladó fénysugár az eredeti irányban halad tovább (vékony lencse). Ez a szórólencsére is igaz.', forras: '10-Optika, 35., 40. frame' },

  { id: '10-mc38', t: '10', tip: 'mc', q: 'Gyűjtőlencse valódi képet ad. Mi történik, ha a tárgytávolságot ($t$) növeljük?',
    o: ['A képtávolság ($k$) és a képméret ($K$) is csökken', 'A képtávolság és a képméret is nő', 'A képtávolság nő, a képméret csökken', 'A kép látszólagossá válik'], a: [0],
    x: 'A dia szerint ha $t$ nő, akkor $k$ és $K$ is csökken. Ez $\\frac1f=\\frac1k+\\frac1t$-ből és $N=\\frac{K}{T}=\\frac{k}{t}$-ből is látszik.', forras: '10-Optika, 37. frame' },

  { id: '10-mc39', t: '10', tip: 'mc', q: 'Gyűjtőlencse esetén mikor keletkezik látszólagos kép?',
    o: ['Ha $t\\lt f$; ekkor $k\\lt 0$', 'Ha $t\\gt f$; ekkor $k\\gt 0$', 'Ha $t\\lt f$; ekkor $k\\gt 0$', 'Soha, gyűjtőlencse csak valódi képet ad'], a: [0],
    x: '$t\\gt f$: $k\\gt 0$, valódi kép. $t\\lt f$: $k\\lt 0$, látszólagos kép. Ugyanazok az egyenletek mindkét esetet tartalmazzák; az előjelet nem szabad eldobni.', forras: '10-Optika, 38. frame' },

  { id: '10-mc40', t: '10', tip: 'mc', q: 'Hogyan definiáljuk a lencse nagyítását ($N$)?',
    o: ['$N=\\frac{K}{T}=\\frac{k}{t}$', '$N=\\frac{T}{K}=\\frac{t}{k}$', '$N=\\frac{K}{T}=\\frac{t}{k}$', '$N=\\frac{k}{f}$'], a: [0],
    x: 'A nagyítás a képméret és a tárgyméret aránya, ami egyenlő a kép- és a tárgytávolság arányával: $N=K/T=k/t$. Itt $T$ a tárgy mérete, nem periódusidő.', forras: '10-Optika, 37. frame; Puska' },

  { id: '10-mc41', t: '10', tip: 'mc', q: 'Szórólencse: merre halad a lencse után a tengellyel párhuzamosan érkező sugár?',
    o: ['Úgy, mintha a beérkezési oldalon lévő fókuszpontból indult volna', 'A túloldali fókuszponton át', 'A tengellyel párhuzamosan tovább', 'Visszaverődik a beérkezési oldalra'], a: [0],
    x: 'Szórólencsénél a két fókuszpont szerepe felcserélődik: a párhuzamos sugár úgy megy tovább, mintha a beérkezési oldali fókuszpontból indult volna. A túloldali fókuszpont irányába érkező sugár lesz párhuzamos.', forras: '10-Optika, 40. frame' },

  { id: '10-mc42', t: '10', tip: 'mc', q: 'Mikor lesz a lencse fókusztávolsága negatív (szórólencse)?',
    o: ['Ha $n\\lt 1$, vagy ha $r_1\\lt 0$ és $r_2\\lt 0$', 'Ha $n\\gt 1$ és mindkét oldal domború', 'Ha a lencse egyik oldala sík', 'Soha, $f$ mindig pozitív'], a: [0],
    x: 'A dia szerint $n\\lt 1$ vagy $r_1\\lt 0$ és $r_2\\lt 0$ esetén $f\\lt 0$, ami szórólencsét jelent. Sík oldalnál csak $1/r\\approx0$ lesz.', forras: '10-Optika, 34., 40. frame' },

  { id: '10-mc43', t: '10', tip: 'mc', q: 'Mekkora a gömbtükör fókusztávolsága ($R$ a görbületi sugár)?',
    o: ['$f=\\frac{R}{2}$', '$f=2R$', '$f=R$', '$f=\\frac{1}{R}$'], a: [0],
    x: 'Gömbtükörre $f=R/2$. Domború tükörnél a tanári megoldás szerint $f=-r/2$, negatív.', forras: '10-Optika, 42. frame; PróbaZH Optika 7. (tanári megoldás)' },

  { id: '10-mc44', t: '10', tip: 'mc', q: 'Miben különbözik a gömbtükör képalkotása a lencséétől?',
    o: ['A tükörnél a fókuszpontok azonos helyen vannak, a leképezési egyenletek viszont ugyanazok', 'A tükörre más leképezési egyenlet érvényes', 'A tükör nem tud látszólagos képet adni', 'A tükörnek nincs fókuszpontja'], a: [0],
    x: 'A gömbtükrök nagyon hasonlóan viselkednek, mint a lencsék. Különbség: a fókuszpontok azonos helyen vannak. Az egyenletek is azonosak: $\\frac1f=\\frac1k+\\frac1t$, $K/T=k/t$.', forras: '10-Optika, 42. frame' },

  { id: '10-mc45', t: '10', tip: 'mc', q: 'Mivel lehet védekezni a diszperzió okozta képhiba ellen?',
    o: ['Tükör vagy összetett lencserendszer (ragasztott lencse) használatával', 'Kisebb lencseátmérővel', 'Nagyobb nagyítással', 'Polarizációs szűrővel'], a: [0],
    x: 'Diszperzió miatt a fókusztávolság függ $\\lambda$-tól, ezért nem lehet minden színben éles a kép. Védekezés: tükör vagy összetett lencserendszer (ragasztott lencse).', forras: '10-Optika, 43. frame' },

  { id: '10-mc46', t: '10', tip: 'mc', q: 'Mit ad meg a $\\sin\\varphi=1{,}22\\frac{\\lambda}{D}$ összefüggés?',
    o: ['A felbontóképességet: a képpont és az első kioltási kör szögtávolságát ($D$ a lencse átmérője)', 'A széles rés első sötét csíkjának irányát ($D$ a rés szélessége)', 'A rács erősítési irányait ($D$ a rácsállandó)', 'A Brewster-szöget'], a: [0],
    x: 'A fényelhajlás miatt a képpont körül halványuló koncentrikus körök jelennek meg. A középpont és az első kioltási kör szögtávolsága $\\sin\\varphi=1{,}22\\lambda/D$, $D$ a lencse átmérője. $\\varphi$ neve: felbontóképesség.', forras: '10-Optika, 44. frame' },

  { id: '10-mc47', t: '10', tip: 'mc', q: 'Hogyan lehet csökkenteni a fényelhajlás miatti $\\varphi$ szöget (javítani a felbontást)?',
    o: ['Nagyobb átmérőjű lencsével', 'Kisebb átmérőjű lencsével', 'Hosszabb hullámhosszú fénnyel', 'Nagyobb nagyítással'], a: [0],
    x: '$\\sin\\varphi=1{,}22\\lambda/D$: nagyobb $D$ vagy kisebb $\\lambda$ ad kisebb $\\varphi$-t. Az elhajlás jelentős, ha kicsi a lencseméret vagy a képet felnagyítjuk.', forras: '10-Optika, 43–44., 58. frame' },

  { id: '10-mc48', t: '10', tip: 'mc', q: 'Hogyan fókuszál (állít élesre) az emberi szem?',
    o: ['A szemlencse fókusztávolságának változtatásával', 'A lencse és a retina távolságának változtatásával', 'A pupilla átmérőjének változtatásával', 'Szórólencse betolásával'], a: [0],
    x: 'Szem: a szemlencse valódi képet alkot a retinán; fókuszálás a szemlencse fókusztávolságának változtatásával. A pupilla (írisz, 2–8 mm) a fényerőt szabályozza. A lencse–film távolság a fényképezőgépnél változik.', forras: '10-Optika, 46. frame' },

  { id: '10-mc49', t: '10', tip: 'mc', q: 'Hogyan fókuszál a fényképezőgép?',
    o: ['A lencsék és a film távolságának változtatásával', 'A lencse fókusztávolságának változtatásával, mint a szem', 'Az objektív átmérőjének változtatásával', 'A film elforgatásával'], a: [0],
    x: 'Fényképezőgép: a gyűjtőlencse valódi képet állít elő a filmen; fókuszálás a lencsék és a film távolságának változtatásával. A blende (átmérő) a mélységélességet befolyásolja.', forras: '10-Optika, 51. frame' },

  { id: '10-mc50', t: '10', tip: 'mc', q: 'Mekkora az emberi szem felbontóképessége nappali fényben?',
    o: ['Kb. 1 ívperc', 'Kb. 1 fok', 'Kb. 1 ívmásodperc', 'Kb. 10 fok'], a: [0],
    x: '2 mm-es pupillával, 550 nm-en $\\sin\\varphi=1{,}22\\cdot5{,}5\\cdot10^{-7}/0{,}002$, $\\varphi\\approx1{,}15^{\\prime}$, azaz kb. 1 ívperc. Az érzékelő idegsejtek sűrűsége is ennek felel meg.', forras: '10-Optika, 47. frame' },

  { id: '10-mc51', t: '10', tip: 'mc', q: 'Mi a tisztánlátás távolsága ($d_0$) átlagos felnőttre?',
    o: ['0,25 m', '2,5 m', '25 mm', '8 mm'], a: [0],
    x: 'A tisztánlátás távolsága $d_0=0{,}25$ m: ilyen közelről látjuk a tárgyat a legnagyobb szög alatt úgy, hogy a szem még élesre tud állni. (A diás nagyítópélda 0,15 m-rel számol.) A 8 mm a pupilla legnagyobb átmérője.', forras: '10-Optika, 49. frame' },

  { id: '10-mc52', t: '10', tip: 'mc', q: 'Mekkora az egyszerű nagyító maximális (szög)nagyítása?',
    o: ['$N_{l,m}=1+\\frac{d_0}{f}$', '$N_{l,m}=\\frac{f}{d_0}$', '$N_{l,m}=1-\\frac{d_0}{f}$', '$N_{l,m}=\\frac{f}{t-f}$'], a: [0],
    x: '$N_l=\\alpha/\\alpha_0\\approx d_0/t$, és mivel éles képhez $k\\gt d_0$ kell, a maximum $N_{l,m}=1+d_0/f$. Az $f/(t-f)$ a képméret-arány, ami nagyítónál nem jó mérték.', forras: '10-Optika, 48–49. frame; Puska' },

  { id: '10-mc53', t: '10', tip: 'mc', q: 'Miért nem a $K/T$ arányt használjuk az egyszerű nagyító nagyítására?',
    o: ['Mert hiába nő $K$, ha $k$ is nő, nem látjuk nagyobb szög alatt a képet', 'Mert nagyítónál a kép mindig kisebb a tárgynál', 'Mert nagyítónál $K$ mindig nulla', 'Mert a nagyító valódi képet ad'], a: [0],
    x: 'Ha $t\\to f$, akkor $N=f/(t-f)\\to-\\infty$, de mivel $k$ is nő, nem látjuk nagyobb szög alatt. A „nagyító képesség” a kép látószögével kapcsolatos: szögnagyítás kell.', forras: '10-Optika, 48. frame' },

  { id: '10-mc54', t: '10', tip: 'mc', q: 'Távcsőnél a tárgy nagyon messze van ($t\\gg f$). Hol keletkezik az objektív képe?',
    o: ['Közel a fókuszsíkban ($k\\approx f$)', 'A kétszeres fókusztávolságban ($k\\approx2f$)', 'A végtelenben', 'Az objektív előtt, látszólagos képként'], a: [0],
    x: '$t\\gg f$ miatt $\\frac1f=\\frac1k+\\frac1t$-ből $k\\approx f$: a kép (közel) a fókuszsíkban keletkezik. Mérete $K=f\\operatorname{tg}\\alpha$.', forras: '10-Optika, 60–61. frame' },

  { id: '10-mc55', t: '10', tip: 'mc', q: 'Mekkora a Kepler-távcső nagyítása ($f_1$ az objektív, $f_2$ az ókulár fókusztávolsága)?',
    o: ['$N=\\frac{f_1}{f_2}$', '$N=\\frac{f_2}{f_1}$', '$N=f_1f_2$', '$N=1+\\frac{d_0}{f_1}$'], a: [0],
    x: 'A távcső nagyítása szögnagyítás: $N=\\beta/\\alpha$, kis szögekre $N=f_1/f_2$. Nagy nagyításhoz hosszú objektív és rövid ókulár kell. Ez csak elvi nagyítás.', forras: '10-Optika, 64. frame; Puska' },

  { id: '10-mc56', t: '10', tip: 'mc', q: 'Melyik igaz a Galilei-távcsőre?',
    o: ['Ókulárja szórólencse, egyenes állású képet ad, nagy nagyításra alkalmatlan', 'Ókulárja gyűjtőlencse, ez a legelterjedtebb távcsőtípus', 'Objektívje homorú tükör, segédtükörrel', 'Nagy csillagászati távcsövek így működnek'], a: [0],
    x: 'Galilei-távcső: történetileg az első; az ókulár szórólencse; nagy nagyításra alkalmatlan, de egyenes állású képet ad (pl. színházi látcső). A gyűjtő ókulár a Kepler, a tükör objektív a Newton jellemzője.', forras: '10-Optika, 64–66. frame' },

  { id: '10-mc57', t: '10', tip: 'mc', q: 'Miért alkalmaznak nagy távcsöveknél gyakran tükröt objektívként?',
    o: ['Mert nagy objektívet nehéz lencséből készíteni (diszperzió, több felületet kell megmunkálni)', 'Mert a tükör egyenes állású képet ad', 'Mert a tükörnek nincs fókuszpontja', 'Mert a tükörnél nincs fényelhajlás'], a: [0],
    x: 'Newton-rendszerű tükrös távcső: nagyméretű objektívet nehéz lencséből készíteni (lencse: diszperzió, több felületet kell megmunkálni). A segédtükör azért kell, hogy az ókulár és a fej ne takarja ki a fényt.', forras: '10-Optika, 66. frame' },

  { id: '10-mc58', t: '10', tip: 'mc', q: 'Mi határozza meg a távcső maximális (értelmes) nagyítását, $N_{max}\\approx430D$?',
    o: ['A felnagyított elhajlási szög ne haladja meg a szem 60″-es felbontóképességét', 'A kilépő nyaláb ne legyen szélesebb a 8 mm-es pupillánál', 'Az objektív és az ókulár fókusztávolságának aránya', 'A távcső hossza'], a: [0],
    x: '$N_{max}\\varphi=\\varphi_0=60^{\\prime\\prime}$, ebből $N_{max}\\approx430D$ ($D$ méterben). A 8 mm-es pupilla a <b>minimális</b> célszerű nagyítást ($D/8$ mm) adja.', forras: '10-Optika, 68–69. frame' },

  { id: '10-mc59', t: '10', tip: 'mc', q: 'Miért nem célszerű egy távcsövet $N_{min}=\\frac{D}{8\\,\\text{mm}}$-nél kisebb nagyítással használni?',
    o: ['Mert a kilépő nyaláb szélesebb lenne a pupilla 8 mm-es maximális átmérőjénél, és fényt veszítünk', 'Mert a kép pacákból állna', 'Mert a kép fordított állásúvá válna', 'Mert ilyen nagyítás fizikailag nem állítható elő'], a: [0],
    x: 'A kilépő nyaláb átmérője $d=D/N$. Ha ez nagyobb a 8 mm-es pupillánál, fényt veszítünk. Lehet kisebb nagyítást használni, de nem célszerű. A „pacás” kép a túl nagy nagyítás jele.', forras: '10-Optika, 68–69. frame' },

  { id: '10-mc60', t: '10', tip: 'mc', q: 'Mi kell a mikroszkóp nagy nagyításához?',
    o: ['Kicsi fókusztávolságú objektív és ókulár', 'Nagy fókusztávolságú objektív és ókulár', 'Szóró ókulár', 'Minél kisebb lencsetávolság ($l$)'], a: [0],
    x: '$N\\approx\\frac{d_0(l-f_2)}{f_1f_2}$: nagy nagyításhoz kicsi fókusztávolságok kellenek. Korlátok: lencsehibák felerősödnek, a fényerő kicsi, diszperzió, fényelhajlás.', forras: '10-Optika, 74. frame' },

  { id: '10-mc61', t: '10', tip: 'mc', q: 'Nagyságrendileg mekkora a legkisebb részlet, amit mikroszkóppal még fel lehet bontani?',
    o: ['Kb. a fény hullámhossza', 'Kb. 1 mm', 'Kb. a hullámhossz ezredrésze', 'Bármilyen kicsi, csak elég nagy nagyítás kell'], a: [0],
    x: '$d_{min}=0{,}61\\frac{\\lambda}{\\sin\\alpha}$, és a gyakorlatban $\\sin\\alpha$ 0,5–0,8 körüli, így $d_{min}\\approx\\lambda$. A fényelhajlás kikerülhetetlen, ezt nagyítással nem lehet legyőzni.', forras: '10-Optika, 74–75. frame' },

  { id: '10-mc62', t: '10', tip: 'mc', q: 'Az optikai háttértárolóknál (CD) mi ellen véd, hogy monokromatikus fényt (lézert) használnak?',
    o: ['A diszperzió ellen', 'A fényelhajlás ellen', 'A polarizáció ellen', 'A visszaverődés ellen'], a: [0],
    x: 'A dia szerint: diszperzió ellen monokromatikus fény (lézer); fényelhajlás ellen a lehető legkisebb fókusztávolság és legnagyobb lencseátmérő, valamint kisebb hullámhossz.', forras: '10-Optika, 58. frame' },

  /* ===================== IGAZ / HAMIS ===================== */

  { id: '10-ih01', t: '10', tip: 'ih', q: 'A fény terjedéséhez közeg szükséges.', a: false,
    x: 'Hamis. A fény elektromágneses hullám; a dia szerint a terjedéshez nincs szükség közegre.', forras: '10-Optika, 3. frame' },

  { id: '10-ih02', t: '10', tip: 'ih', q: 'A fény vákuumban terjed a leggyorsabban, és ez jelen tudásunk szerint az elérhető legnagyobb sebesség.', a: true,
    x: 'Igaz. $c=299\\,792\\,458$ m/s. Közegekben a fény lassabban terjed.', forras: '10-Optika, 6. frame' },

  { id: '10-ih03', t: '10', tip: 'ih', q: 'Vízben a fény gyorsabban terjed, mint vákuumban, mert a víz törésmutatója 1-nél nagyobb.', a: false,
    x: 'Hamis. $c_{közeg}=c/n$, és $n\\gt 1$ miatt közegben lassabb: vízben $2{,}25\\cdot10^8$ m/s.', forras: '10-Optika, 6–7. frame' },

  { id: '10-ih04', t: '10', tip: 'ih', q: 'Üvegben a vörös és a kék fény terjedési sebessége pontosan megegyezik.', a: false,
    x: 'Hamis. Van eltérés (diszperzió): a törésmutató függ a hullámhossztól. A tanári válasz: igen, van eltérés, mindössze 3–4%.', forras: 'PróbaZH Optika 1. (tanári megoldás); 10-Optika, 7. frame' },

  { id: '10-ih05', t: '10', tip: 'ih', q: 'Üvegben a vörös fény gyorsabban halad, mint az ibolya.', a: true,
    x: 'Igaz. Az ibolya törésmutatója 1–3%-kal nagyobb, és $c_{közeg}=c/n$, ezért az ibolya lassabb, a vörös gyorsabb.', forras: '10-Optika, 7. frame' },

  { id: '10-ih06', t: '10', tip: 'ih', q: 'A diszperzió miatt a lencse fókusztávolsága is függ a hullámhossztól, ezért nem lehet minden színben éles a kép.', a: true,
    x: 'Igaz. A törésmutató függ $\\lambda$-tól, ezért a fókusztávolság is. Védekezés: tükör vagy ragasztott lencse.', forras: '10-Optika, 43. frame' },

  { id: '10-ih07', t: '10', tip: 'ih', q: 'A hagyományos fényforrások koherenciahossza néhány méter, ezért velük könnyű interferenciát létrehozni.', a: false,
    x: 'Hamis. Hagyományos forrásnál $l_k\\lt 0{,}1$ mm, ezért nehéz. A néhány (akár 10) méteres koherenciahossz a lézeré.', forras: '10-Optika, 9. frame; PróbaZH Optika 2.' },

  { id: '10-ih08', t: '10', tip: 'ih', q: 'Ha a két fénysugár útkülönbsége nagyobb a koherenciahossznál, a véletlen fázisugrások elrontják az interferenciát.', a: true,
    x: 'Igaz. Az erősítés feltételét ($s_1-s_2=n\\lambda$) ki kell egészíteni: $|s_1-s_2|\\lt l_k$.', forras: '10-Optika, 9. frame' },

  { id: '10-ih09', t: '10', tip: 'ih', q: 'A fénykibocsátás a különálló atomokból, molekulákból egymástól függetlenül történik.', a: true,
    x: 'Igaz. Ezért a fény nem jellemezhető egyetlen hullámvonulattal: koherens szakaszokból áll, fázisváltásokkal.', forras: '10-Optika, 8. frame' },

  { id: '10-ih10', t: '10', tip: 'ih', q: 'A polarizáció nem befolyásolja a fény interferenciáját.', a: false,
    x: 'Hamis. A dia szerint az interferenciát is befolyásolja az elektromos tér iránya, azaz a polarizáció. Csak azért nincs sokszor szerepe, mert a források gyorsan, össze-vissza változtatják.', forras: '10-Optika, 10. frame' },

  { id: '10-ih11', t: '10', tip: 'ih', q: 'Brewster-szögű beesésnél a visszavert fény teljesen polarizált.', a: true,
    x: 'Igaz. Ekkor a visszavert és a megtört sugár derékszöget zár be, és $\\operatorname{tg}\\alpha_B=n$.', forras: '10-Optika, 12. frame' },

  { id: '10-ih12', t: '10', tip: 'ih', q: 'Brewster-szögnél a beesési és a törési szög összege 180°.', a: false,
    x: 'Hamis. $\\alpha_B+90°+\\beta=180°$, ezért $\\alpha_B+\\beta=90°$.', forras: '10-Optika, 12. frame' },

  { id: '10-ih13', t: '10', tip: 'ih', q: 'Az égbolt kékje kapcsolatban van a polarizációval: a napfény szóródása polarizációfüggő.', a: true,
    x: 'Igaz. Ez a polarizált fény előállításának egyik módja a dián. A többi: polarizációs szűrő, visszaverődés, bizonyos lézerek.', forras: '10-Optika, 11. frame' },

  { id: '10-ih14', t: '10', tip: 'ih', q: 'Kétréses kísérletben minél távolabb vannak egymástól a rések ($a\\gg\\lambda$), annál jobban elkülönülnek az erősítési irányok.', a: false,
    x: 'Hamis. $\\alpha_1=\\sin^{-1}(\\lambda/a)$, így $a\\gg\\lambda$ esetén $\\alpha_1\\ll1$: az erősítési irányok összefolynak.', forras: '10-Optika, 19. frame' },

  { id: '10-ih15', t: '10', tip: 'ih', q: 'Optikai rácsnál az erősítési irányok ugyanazok, mint két résnél, és minden más irányban kioltás van.', a: true,
    x: 'Igaz. $\\sin\\alpha_n=n\\lambda/a$, ahol $a$ a rácsállandó. A sok rés a nagyobb intenzitást szolgálja.', forras: '10-Optika, 21. frame' },

  { id: '10-ih16', t: '10', tip: 'ih', q: 'A fényelhajlás nagyon széles résen ($d\\gg\\lambda$) is jól látható.', a: false,
    x: 'Hamis. $\\sin\\varphi=\\lambda/d$, így $d\\gg\\lambda$ esetén $\\varphi\\ll1$, a jelenség nem látható. 2 cm-es résen pl. csak $6{,}2^{\\prime\\prime}$.', forras: '10-Optika, 24–25. frame' },

  { id: '10-ih17', t: '10', tip: 'ih', q: 'A geometriai optika pontos elmélet, nem közelítés.', a: false,
    x: 'Hamis. A dia szerint a geometriai optika csak közelítés (az elhajlást elhanyagolja), de jól működik lencsék, tükrök, távcsövek vizsgálatakor.', forras: '10-Optika, 27. frame' },

  { id: '10-ih18', t: '10', tip: 'ih', q: 'A látszólagos kép vászonra kivetíthető.', a: false,
    x: 'Hamis. Látszólagos képnél a sugarak nem találkoznak, csak egy pontból látszanak jönni, ezért nem vetíthető ki. Kivetíteni csak a valódi képet lehet.', forras: '10-Optika, 29. frame' },

  { id: '10-ih19', t: '10', tip: 'ih', q: 'A lyukkamera az egy tárgypontból induló sugarakat pontosan egy képpontba gyűjti.', a: false,
    x: 'Hamis. Az egy pontból induló sugarak nem találkoznak, csak kis foltot képeznek az ernyőn. Ez nem is igazi képalkotás, inkább árnyékvetés.', forras: '10-Optika, 31. frame' },

  { id: '10-ih20', t: '10', tip: 'ih', q: 'A síktükör látszólagos képet ad.', a: true,
    x: 'Igaz. A visszavert sugarak csak egy pontból látszanak jönni (a tükör mögül). Kiterjedt tárgy képe pontonként szerkeszthető.', forras: '10-Optika, 32. frame' },

  { id: '10-ih21', t: '10', tip: 'ih', q: 'Ha egy lencse fókusztávolsága negatív, akkor az szórólencse.', a: true,
    x: 'Igaz. $f\\lt 0$ szórólencsét jelent, ami valódi tárgyról mindig látszólagos képet ad.', forras: 'PróbaZH Optika 5. (tanári megoldás); 10-Optika, 34. frame' },

  { id: '10-ih22', t: '10', tip: 'ih', q: 'Gyűjtőlencse fókuszponton belül ($t\\lt f$) elhelyezett tárgyról valódi képet ad.', a: false,
    x: 'Hamis. $t\\lt f$ esetén $k\\lt 0$: látszólagos, egyenes állású, nagyított kép keletkezik a tárgy oldalán.', forras: '10-Optika, 38. frame; PróbaZH Optika 4.' },

  { id: '10-ih23', t: '10', tip: 'ih', q: 'Szórólencse valódi tárgyról valódi képet is alkothat, ha a tárgy elég messze van.', a: false,
    x: 'Hamis. A dia szerint szórólencse valódi tárgyról <b>csak</b> látszólagos képet alkot.', forras: '10-Optika, 41. frame' },

  { id: '10-ih24', t: '10', tip: 'ih', q: 'A gömbtükör fókusztávolsága a görbületi sugár kétszerese.', a: false,
    x: 'Hamis. $f=R/2$: a fókusztávolság a görbületi sugár <b>fele</b>.', forras: '10-Optika, 42. frame' },

  { id: '10-ih25', t: '10', tip: 'ih', q: 'A domború gömbtükör mindig látszólagos képet állít elő.', a: true,
    x: 'Igaz. A tanári megoldás szerint domború tükörnél $f=-r/2$, a képtávolság negatív, és a domború gömbtükör mindig látszólagos képet ad.', forras: 'PróbaZH Optika 7. (tanári megoldás); 10-Optika, 42. frame' },

  { id: '10-ih26', t: '10', tip: 'ih', q: 'A fényelhajlás gondos gyártással teljesen kiküszöbölhető.', a: false,
    x: 'Hamis. A fényelhajlás a fény hullámtulajdonsága miatt elkerülhetetlen. A gyártási pontatlanság egy másik (geometriai) hiba.', forras: '10-Optika, 43. frame' },

  { id: '10-ih27', t: '10', tip: 'ih', q: 'A fényelhajlás miatt egy tárgypont képe nem pont, hanem egy kiterjedt fényfolt (korong halványuló gyűrűkkel).', a: true,
    x: 'Igaz. Ezért rontja a fényelhajlás a felbontóképességet: a kép elmosódott lesz.', forras: 'PróbaZH Optika 3. (tanári megoldás); 10-Optika, 44., 67. frame' },

  { id: '10-ih28', t: '10', tip: 'ih', q: 'Az emberi szem a retinán valódi képet hoz létre.', a: true,
    x: 'Igaz. A szemlencse valódi képet alkot az ideghártyán (retina).', forras: '10-Optika, 46. frame' },

  { id: '10-ih29', t: '10', tip: 'ih', q: 'A fényképezőgép a lencse fókusztávolságának változtatásával állít élesre.', a: false,
    x: 'Hamis. A fényképezőgép a lencsék és a film távolságának változtatásával fókuszál. A fókusztávolságot a <b>szem</b> változtatja.', forras: '10-Optika, 46., 51. frame' },

  { id: '10-ih30', t: '10', tip: 'ih', q: 'A távcső nagyításán szögnagyítást értünk: hányszor nagyobb szög alatt látszanak a tárgyak, mint szabad szemmel.', a: true,
    x: 'Igaz. $N=\\beta/\\alpha$, kis szögekre $N=f_1/f_2$.', forras: '10-Optika, 64. frame' },

  { id: '10-ih31', t: '10', tip: 'ih', q: 'A Kepler-távcső ókulárja szórólencse.', a: false,
    x: 'Hamis. A Kepler-távcső ókulárja gyűjtőlencse (vagy lencserendszer), amellyel mint egyszerű nagyítóval nézzük a képet. A szóró ókulár a Galilei-távcsőé.', forras: '10-Optika, 63., 65. frame' },

  { id: '10-ih32', t: '10', tip: 'ih', q: 'A Galilei-távcső nagy nagyításra is alkalmas, és fordított állású képet ad.', a: false,
    x: 'Hamis. A Galilei-távcső nagy nagyításra alkalmatlan, és egyenes állású képet ad (színházi látcső).', forras: '10-Optika, 65. frame' },

  { id: '10-ih33', t: '10', tip: 'ih', q: 'A távcsövet $N_{min}=D/8$ mm-nél kisebb nagyítással nem lehet használni.', a: false,
    x: 'Hamis. A dia szerint lehet ennél kisebb nagyítást használni, csak nem célszerű, mert fényt veszítünk.', forras: '10-Optika, 69. frame' },

  { id: '10-ih34', t: '10', tip: 'ih', q: 'A mikroszkóppal felbontható legkisebb részlet nagyságrendileg a fény hullámhossza.', a: true,
    x: 'Igaz. $d_{min}=0{,}61\\lambda/\\sin\\alpha$, és $\\sin\\alpha\\approx0{,}5$–0,8 mellett $d_{min}\\approx\\lambda$.', forras: '10-Optika, 75. frame' },

  { id: '10-ih35', t: '10', tip: 'ih', q: 'A $\\varphi\\approx0{,}138^{\\prime\\prime}/D$ és az $N_{max}\\approx430D$ képletben $D$-t milliméterben kell beírni.', a: false,
    x: 'Hamis. Ezekben $D$ méterben van (diás példa: $D=0{,}05$ m → $N_{max}=21{,}5$). Csak az $N_{min}=D/8$ mm képletben szerepel milliméter.', forras: '10-Optika, 67–70. frame' },

  /* ===================== KIFEJTŐS (ZH-stílus) ===================== */

  { id: '10-ny01', t: '10', tip: 'ny', q: 'Van-e eltérés a vörös és a kék színű fény terjedési sebessége között üvegben? Ha igen, milyen mértékű az eltérés?',
    v: '<b>Igen, van. Mindössze azonban csak 3–4%.</b> (tanári válasz)<br>Oka a <b>diszperzió</b>: a törésmutató, és így az anyagbeli fénysebesség ($c_{közeg}=c/n$) kissé függ a hullámhossztól. A kék (ibolya) fény törésmutatója nagyobb, ezért lassabban halad. (A dia az ibolya és a mélyvörös törésmutatójára 1–3%-os különbséget ír; a ZH-ban a tanári választ, a 3–4%-ot add meg.)',
    kulcs: ['igen, van eltérés', 'mértéke 3–4% (kicsi)', 'oka: diszperzió, $n$ függ $\\lambda$-tól'],
    zh: 'PróbaZH Optika 1.', forras: 'PróbaZH Optika 1. (tanári megoldás); 10-Optika, 7. frame' },

  { id: '10-ny02', t: '10', tip: 'ny', q: 'Miért nehéz közönséges fényforrással interferenciát létrehozni? Miért könnyű egy He-Ne lézerrel?',
    v: 'A közönséges fényforrásokból származó fénynek kicsi a <b>koherenciahossza</b>, mindössze 0,1 mm nagyságrendű. Ha a két fénysugár által a forrástól az interferencia helyéig megtett utak különbsége ennél nagyobb, már nem kapunk tartós interferenciaképet (a véletlen fázisugrások elrontják). A lézer fényének koherenciahossza nagy (a dia szerint akár 10 m), ezért vele az interferencia könnyen megfigyelhető.',
    kulcs: ['koherenciahossz', 'közönséges forrás: kb. 0,1 mm, kicsi', 'útkülönbség ennél nagyobb → nincs tartós interferencia', 'lézer: nagy koherenciahossz (akár 10 m)'],
    zh: 'PróbaZH Optika 2.', forras: 'PróbaZH Optika 2. (tanári megoldás); 10-Optika, 8–9. frame' },

  { id: '10-ny03', t: '10', tip: 'ny', q: 'Miért rontja a fényelhajlás az optikai eszközök felbontóképességét?',
    v: 'Az egyes tárgypontokból induló fénysugarak képe nem egy pont lesz, hanem egy nagyobb kiterjedésű <b>fényfolt</b>, ami a kép <b>elmosódottságát</b> eredményezi. (A dia szerint a képpont körül halványuló koncentrikus körök jelennek meg; az első kioltási kör szögtávolsága $\\sin\\varphi=1{,}22\\frac{\\lambda}{D}$, $D$ a lencse átmérője.)',
    kulcs: ['tárgypont képe nem pont', 'hanem kiterjedt fényfolt', 'emiatt elmosódott kép'],
    zh: 'PróbaZH Optika 3.', forras: 'PróbaZH Optika 3. (tanári megoldás); 10-Optika, 44. frame' },

  { id: '10-ny04', t: '10', tip: 'ny', q: 'A nevezetes sugármenetek felhasználásával szerkessze meg egy gyűjtőlencse által létrehozott képet egy fókuszponton belül elhelyezett tárgyról!',
    v: 'Rajz kell. Optikai tengely, gyűjtőlencse, mindkét oldalon $F$. A tárgy a lencse és a tárgyoldali $F$ <b>között</b> áll ($t\\lt f$).<ol><li>A tárgy csúcsából a tengellyel <b>párhuzamos</b> sugár a lencse után a túloldali fókuszponton megy át.</li><li>A tárgy csúcsából a lencse <b>középpontján</b> átmenő sugár irányváltozás nélkül halad tovább.</li><li>(Harmadik, ha kell: a tárgyoldali fókuszpont irányából, a tárgy csúcsán át érkező sugár a lencse után a tengellyel párhuzamos.)</li></ol>A lencse után a sugarak <b>széttartanak</b>, nem találkoznak. Visszafelé (szaggatottan) meghosszabbítva a meghosszabbítások a tárgy oldalán metszik egymást: ez a kép csúcsa.<br>A kép <b>látszólagos</b>, egyenes állású, nagyított, a tárggyal azonos oldalon van; $k\\lt 0$.',
    kulcs: ['tárgy $F$ és lencse között', 'párhuzamos sugár → túloldali $F$; középponti sugár egyenesen', 'meghosszabbítások metszéspontja a kép (szaggatott)', 'látszólagos, egyenes állású, nagyított'],
    zh: 'PróbaZH Optika 4.', forras: 'PróbaZH Optika 4. (a tanári megoldólapon az ábra helye üres); 10-Optika, 35., 38. frame; roadmap Optika' },

  { id: '10-ny05', t: '10', tip: 'ny', q: 'Mire következtethetünk abból, ha egy lencse fókusztávolsága negatív?',
    v: 'A lencse egy <b>szórólencse</b>, ami <b>mindig látszólagos</b> képet ad (valódi tárgyról). A dia szerint $f\\lt 0$ akkor lesz a $\\frac1f=(n-1)\\left(\\frac1{r_1}+\\frac1{r_2}\\right)$ képletből, ha $n\\lt 1$, vagy ha $r_1\\lt 0$ és $r_2\\lt 0$.',
    kulcs: ['szórólencse', 'mindig látszólagos képet ad'],
    zh: 'PróbaZH Optika 5.', forras: 'PróbaZH Optika 5. (tanári megoldás); 10-Optika, 34., 40–41. frame' },

  { id: '10-ny06', t: '10', tip: 'ny', q: 'A nevezetes sugármenetek felhasználásával szerkesszen meg egy olyan képalkotást, amikor egy homorú tükör látszólagos képet állít elő!',
    v: 'Rajz kell (a tanár ábrája szerint). Optikai tengely, homorú tükör ($O$ a tükör és a tengely metszéspontja), előtte a fókuszpont $F$. A tárgy ($AB$) az $F$ és a tükör <b>között</b> áll.<ol><li>$A$-ból a tengellyel <b>párhuzamos</b> sugár a tükörről visszaverődve az $F$ ponton megy át.</li><li>$A$-ból az $O$ pontba érkező sugár a tengelyre <b>szimmetrikusan</b> verődik vissza (beesési szög = visszaverődési szög).</li></ol>A két visszavert sugár a tükör előtt <b>széttart</b>, nem találkozik. Szaggatottan a tükör <b>mögé</b> meghosszabbítva az $A^{\\prime}$ pontban metszik egymást; innen merőleges a tengelyre: $A^{\\prime}B^{\\prime}$ a kép.<br>A kép <b>látszólagos</b>, a tükör mögött van, egyenes állású és nagyobb a tárgynál.',
    kulcs: ['tárgy az $F$ és a tükör között', 'párhuzamos sugár → $F$-en át; $O$-ba érkező → szimmetrikusan vissza', 'meghosszabbítások a tükör mögött metszenek (szaggatott)', 'látszólagos, egyenes állású, nagyított'],
    zh: 'MINTA vizsga 10.', forras: 'MINTA vizsga 10. (tanári ábra, roadmap Optika); 10-Optika, 42. frame' },

  { id: '10-ny07', t: '10', tip: 'ny', q: 'Mi a koherenciahossz, és hogyan módosítja a fény interferenciájának feltételét?',
    v: 'A fényt az atomok egymástól függetlenül bocsátják ki, ezért a fény koherens szakaszokból áll, közöttük véletlen fázisugrásokkal. <b>Koherenciahossz</b> ($l_k$): az a távolság, amin belül egy fényforrás fénye egyetlen harmonikus hullámmal jellemezhető. Az erősítés feltétele $s_1-s_2=n\\lambda$, de ezt ki kell egészíteni: $|s_1-s_2|\\lt l_k$. Hagyományos forrásnál $l_k\\lt 0{,}1$ mm, lézernél akár 10 m.',
    kulcs: ['definíció: egyetlen harmonikus hullámmal jellemezhető szakasz', '$s_1-s_2=n\\lambda$', 'kiegészítés: $|s_1-s_2|\\lt l_k$', 'hagyományos $\\lt 0{,}1$ mm, lézer akár 10 m'],
    forras: '10-Optika, 8–9. frame' },

  { id: '10-ny08', t: '10', tip: 'ny', q: 'Mi a diszperzió, és milyen hatása van a lencsés képalkotásra? Hogyan védekezhetünk ellene?',
    v: '<b>Diszperzió</b>: a törésmutató (így az anyagbeli fénysebesség) kissé függ a hullámhossztól; üvegben az ibolya törésmutatója 1–3%-kal nagyobb, mint a mélyvörösé. Emiatt a lencse fókusztávolsága is függ $\\lambda$-tól, ezért nem lehet minden színben éles a kép. Védekezés: <b>tükör</b> vagy összetett lencserendszer (<b>ragasztott lencse</b>) használata; CD-olvasónál monokromatikus fény (lézer).',
    kulcs: ['$n$ függ $\\lambda$-tól', '$f$ is függ $\\lambda$-tól → nem éles minden színben', 'védekezés: tükör vagy ragasztott lencse'],
    forras: '10-Optika, 7., 43., 58. frame' },

  { id: '10-ny09', t: '10', tip: 'ny', q: 'Hogyan lehet polarizált fényt előállítani?',
    v: '<ul><li><b>Polarizációs szűrő</b>: speciális anyag, amely csak az egyik polarizációs irányt engedi át.</li><li><b>Visszaverődés</b> átlátszó felületről: a visszavert fényben több a felülettel párhuzamos polarizációjú komponens; Brewster-szögnél teljesen polarizált.</li><li>Az <b>égbolt kékje</b>: a napfény szóródása polarizációfüggő.</li><li><b>Speciális fényforrások</b>: bizonyos lézerek polarizált fényt bocsátanak ki.</li></ul>',
    kulcs: ['polarizációs szűrő', 'visszaverődés (Brewster-szög)', 'szórt égboltfény', 'bizonyos lézerek'],
    forras: '10-Optika, 11–12. frame' },

  { id: '10-ny10', t: '10', tip: 'ny', q: 'Mi a Brewster-szög? Vezesse le a $\\operatorname{tg}\\alpha_B=n$ összefüggést!',
    v: 'Ha a visszavert és a megtört sugár épp <b>derékszöget</b> zár be, a visszavert fény <b>teljesen polarizált</b>; ekkor a beesési szög a Brewster-szög ($\\alpha_B$). Az ábra szerint $\\alpha_B+90°+\\beta=180°$, így $\\beta=90°-\\alpha_B$. A Snellius–Descartes-törvény: $\\frac{\\sin\\alpha_B}{\\sin\\beta}=n$, és $\\sin(90°-\\alpha_B)=\\cos\\alpha_B$, ezért $\\frac{\\sin\\alpha_B}{\\cos\\alpha_B}=\\operatorname{tg}\\alpha_B=n$.',
    kulcs: ['visszavert és megtört sugár merőleges', 'visszavert fény teljesen polarizált', '$\\alpha_B+\\beta=90°$ + Snellius', '$\\operatorname{tg}\\alpha_B=n$'],
    forras: '10-Optika, 12. frame; Optika GYF, A fény polarizációja' },

  { id: '10-ny11', t: '10', tip: 'ny', q: 'Mi a különbség a valódi és a látszólagos képalkotás között?',
    v: 'Képet akkor látunk, ha a leképező rendszer után a fénysugarak valóban egy pontból jönnek, vagy egy pontból látszanak jönni. <b>Valódi kép</b>: a fénysugarak valóban találkoznak; vászonra kivetíthető (vetítő, fényképezőgép, szem). <b>Látszólagos kép</b>: a fénysugarak nem találkoznak, csak a meghosszabbításuk; vászonra nem vetíthető (síktükör, nagyító, szórólencse). A leképezési törvényben látszólagos képnél $k\\lt 0$.',
    kulcs: ['valódi: sugarak ténylegesen találkoznak', 'látszólagos: csak egy pontból látszanak jönni', 'valódi kivetíthető, látszólagos nem', 'látszólagosnál $k\\lt 0$'],
    forras: '10-Optika, 28–29., 38. frame' },

  { id: '10-ny12', t: '10', tip: 'ny', q: 'Ismertesse a gyűjtőlencse nevezetes sugármeneteit!',
    v: 'Vékony lencséknél három esetben egyszerűen követhetők a sugarak:<ol><li>A tengellyel <b>párhuzamosan</b> érkező sugarak a lencse után a <b>fókuszponton</b> haladnak át.</li><li>A <b>fókuszponton át</b> (annak irányából) érkező sugarak a lencse után a tengellyel <b>párhuzamosan</b> haladnak.</li><li>A lencse <b>középpontján</b> áthaladó sugarak az <b>eredeti irányban</b> haladnak tovább.</li></ol>Ha a nevezetes sugármenetek egy pontban találkoznak, akkor a többi, lencsén átmenő sugár is; ezért a szerkesztéshez kettő elég.',
    kulcs: ['párhuzamos → fókuszponton át', 'fókuszponton át → párhuzamos', 'középponton át → irányváltozás nélkül', 'vékony lencsére érvényes'],
    forras: '10-Optika, 35. frame' },

  { id: '10-ny13', t: '10', tip: 'ny', q: 'Mikor lesz egy lencse szórólencse, és melyek a szórólencse nevezetes sugármenetei?',
    v: 'A $\\frac1f=(n-1)\\left(\\frac1{r_1}+\\frac1{r_2}\\right)$ képlet szerint $n\\lt 1$, vagy $r_1\\lt 0$ és $r_2\\lt 0$ esetén $f\\lt 0$: szórólencse. A két fókuszpont szerepe felcserélődik:<ol><li>A tengellyel párhuzamos sugár úgy megy tovább, mintha a <b>beérkezési oldali</b> fókuszpontból indult volna.</li><li>A <b>túloldali</b> fókuszpont irányába érkező sugár a lencse után a tengellyel párhuzamos.</li><li>A középponton áthaladó sugár az eredeti irányban halad tovább.</li></ol>Valódi tárgyról csak látszólagos képet ad.',
    kulcs: ['$f\\lt 0$ ($n\\lt 1$ vagy $r_1, r_2\\lt 0$)', 'párhuzamos → mintha a beérkezési oldali $F$-ből jönne', 'túloldali $F$ felé tartó → párhuzamos; középponti egyenesen', 'csak látszólagos kép'],
    forras: '10-Optika, 34., 40–41. frame' },

  { id: '10-ny14', t: '10', tip: 'ny', q: 'Írja fel a leképezési törvényt és a nagyítást! Mit jelentenek a betűk, és mit mutat a képtávolság előjele?',
    v: '$\\frac1f=\\frac1k+\\frac1t$, $N=\\frac{K}{T}=\\frac{k}{t}$. $f$ a fókusztávolság, $k$ a képtávolság, $t$ a tárgytávolság, $K$ a képméret, $T$ a tárgyméret, $N$ a nagyítás. Gyűjtőlencsénél $t\\gt f$ esetén $k\\gt 0$ (valódi kép), $t\\lt f$ esetén $k\\lt 0$ (látszólagos kép). Ha $t$ nő, $k$ és $K$ is csökken. Ugyanezek az egyenletek érvényesek a gömbtükrökre is ($f=R/2$).',
    kulcs: ['$\\frac1f=\\frac1k+\\frac1t$', '$N=K/T=k/t$', '$k\\gt 0$ valódi, $k\\lt 0$ látszólagos', 'tükörre is érvényes'],
    forras: '10-Optika, 36–38., 42. frame; Puska' },

  { id: '10-ny15', t: '10', tip: 'ny', q: 'Írja le a kétréses interferenciakísérletet! Hol lesz erősítés és hol kioltás?',
    v: 'Két kicsi ($\\lt\\lambda$) résre merőlegesen eső fény mögött a Huygens–Fresnel-elv miatt két gömbhullám interferál, az ernyőn erősítési és kioltási helyek (fényes és sötét csíkok) lesznek. Fényes csík ott van, ahol a résektől mért távolságok különbsége $\\lambda$ egész számú többszöröse. Az útkülönbség $\\Delta s\\approx a\\sin\\alpha$ ($a$ a rések távolsága), így erősítés: $\\sin\\alpha_n=n\\frac{\\lambda}{a}$, kioltás: $\\sin\\beta_n=\\left(n+\\frac12\\right)\\frac{\\lambda}{a}$. A középvonalban ($n=0$) erősítés van.',
    kulcs: ['két gömbhullám interferenciája', '$\\Delta s\\approx a\\sin\\alpha$', 'erősítés $\\sin\\alpha_n=n\\lambda/a$', 'kioltás $\\sin\\beta_n=(n+\\frac12)\\lambda/a$'],
    forras: '10-Optika, 16–20. frame' },

  { id: '10-ny16', t: '10', tip: 'ny', q: 'Mi az optikai rács, és miért használják? Mik az erősítési irányai?',
    v: 'Az optikai rács sok (több száz vagy ezer), egymástól egyenletes távolságra lévő rés. A két rés helyett a <b>nagyobb intenzitás</b> végett használják. Az erősítési irányok azonosak a két rés esetével: $\\sin\\alpha_n=n\\frac{\\lambda}{a}$, ahol $a$ a rácsállandó (két szomszédos rés távolsága), $n$ egész. Minden más irányban kioltás van, ezért éles fényfoltok keletkeznek. Pl. 2000 rés/cm → $a=5\\cdot10^{-6}$ m.',
    kulcs: ['sok egyenletes távolságú rés', 'nagyobb intenzitás', '$\\sin\\alpha_n=n\\lambda/a$, $a$ a rácsállandó', 'más irányokban kioltás'],
    forras: '10-Optika, 21–22. frame; Puska' },

  { id: '10-ny17', t: '10', tip: 'ny', q: 'Mi a fényelhajlás? Mikor észrevehető egy résen?',
    v: 'Ha a résméret nagyobb, mint $\\lambda$, a Huygens–Fresnel-elv szerint sok elemi gömbhullámot kell összegezni. A nyaláb közepe síkhullámként halad tovább, a széle kicsit eltér az eredeti iránytól: ez a <b>fényelhajlás</b>. Az első sötét csík szögtávolsága a középvonaltól $\\sin\\varphi=\\frac{\\lambda}{d}$ ($d$ a rés szélessége). Ha $d\\gg\\lambda$, akkor $\\varphi\\ll1$: nagyon széles résnél a jelenség nem látható (2 cm-es résnél csak $6{,}2^{\\prime\\prime}$).',
    kulcs: ['a nyaláb széle eltér az eredeti iránytól', '$\\sin\\varphi=\\lambda/d$', '$d\\gg\\lambda$ esetén nem látható'],
    forras: '10-Optika, 23–25. frame' },

  { id: '10-ny18', t: '10', tip: 'ny', q: 'Mikor és miért alkalmazható a geometriai optika?',
    v: 'A fény hullámtulajdonsága a kis hullámhossz miatt csak kis méretű tárgyakkal való kölcsönhatáskor nyilvánul meg. Ha a tárgyak mérete <b>sokkal nagyobb a hullámhossznál</b>, az elhajlás elhanyagolható. Ekkor úgy vehetjük, mintha a fény fénysugarakból állna, amelyek homogén közegben egyenesen terjednek, közeghatáron részben megtörnek, részben visszaverődnek. A fénysugár valójában síkhullámként terjedő fény. A geometriai optika csak <b>közelítés</b>, de jól működik lencséknél, tükröknél, távcsöveknél.',
    kulcs: ['tárgyméret ≫ hullámhossz', 'elhajlás elhanyagolható', 'egyenes terjedés, törés, visszaverődés', 'csak közelítés'],
    forras: '10-Optika, 14., 27. frame' },

  { id: '10-ny19', t: '10', tip: 'ny', q: 'Milyen tényezők korlátozzák a képalkotó eszközök képének minőségét?',
    v: '<ul><li><b>Geometriai hibák</b>: gyártási pontatlanság ($\\lambda/10$ hiba már észrevehető) és tervezési hibák (az ideális alak nem pontosan gömbfelület, de nincs teljesen torzításmentes alak).</li><li><b>Diszperzió</b>: a fókusztávolság függ $\\lambda$-tól, ezért nem lehet minden színben éles a kép. Védekezés: tükör vagy ragasztott lencse.</li><li><b>Fényelhajlás</b>: a hullámtulajdonság miatt elkerülhetetlen; jelentős, ha kicsi a lencse, vagy a képet felnagyítjuk. Jellemzője $\\sin\\varphi=1{,}22\\lambda/D$.</li></ul>',
    kulcs: ['geometriai hibák (gyártás, tervezés)', 'diszperzió → színhiba', 'fényelhajlás, elkerülhetetlen', '$\\sin\\varphi=1{,}22\\lambda/D$'],
    forras: '10-Optika, 43–44. frame' },

  { id: '10-ny20', t: '10', tip: 'ny', q: 'Hogyan működik az egyszerű nagyító, és mekkora a nagyítása?',
    v: 'A gyűjtőlencsét <b>látszólagos</b> képalkotásra használjuk ($t\\lt f$). A $K/T$ arány itt nem jó mérték: ha $t\\to f$, $K$ nő, de $k$ is nő, így nem látjuk nagyobb szög alatt. Ezért <b>szögnagyítást</b> használunk: $N_l=\\frac{\\alpha}{\\alpha_0}$, ahol $\\alpha_0$ a tárgy látószöge szabad szemmel a tisztánlátás távolságából ($d_0=0{,}25$ m). Ebből $N_l\\approx\\frac{d_0}{t}$; mivel éles képhez $k\\gt d_0$ kell, a maximális nagyítás $N_{l,m}=1+\\frac{d_0}{f}$.',
    kulcs: ['látszólagos kép, $t\\lt f$', 'szögnagyítás $N_l=\\alpha/\\alpha_0$', '$d_0=0{,}25$ m tisztánlátás távolsága', '$N_{l,m}=1+d_0/f$'],
    forras: '10-Optika, 48–49. frame; Puska' },

  { id: '10-ny21', t: '10', tip: 'ny', q: 'Írja le az emberi szem képalkotását! Mekkora a felbontóképessége?',
    v: 'A szemlencse <b>valódi képet</b> alkot az ideghártyán (retina). <b>Fókuszálás</b>: a szemlencse fókusztávolságának változtatásával. <b>Fényerő-szabályozás</b>: a szivárványhártya (írisz) 2–8 mm között állítja a belépő nyalábot, és az érzékelők érzékenysége is változik. Érzékenysége 550 nm körül maximális. Elvi felbontóképessége 2 mm-es pupillánál $\\sin\\varphi=1{,}22\\lambda/D$ alapján kb. <b>1 ívperc</b>; az érzékelő idegsejtek is ennek megfelelő sűrűséggel helyezkednek el.',
    kulcs: ['valódi kép a retinán', 'fókuszálás a szemlencse $f$-jével', 'írisz 2–8 mm, max. érzékenység 550 nm', 'felbontás kb. 1 ívperc'],
    forras: '10-Optika, 46–47. frame' },

  { id: '10-ny22', t: '10', tip: 'ny', q: 'Hogyan működik a Kepler-távcső, és mekkora a nagyítása?',
    v: 'Az <b>objektív</b> (gyűjtőlencse vagy homorú tükör) valódi képet alkot. Mivel $t\\gg f$, a leképezési törvényből $k\\approx f$: a kép (közel) a fókuszsíkban keletkezik, mérete $K=f\\operatorname{tg}\\alpha$. Ezt a képet az <b>ókulárral</b> (gyűjtőlencse vagy lencserendszer) mint egyszerű nagyítóval nézzük. A nagyítás <b>szögnagyítás</b>: $N=\\frac{\\beta}{\\alpha}=\\frac{f_1}{f_2}$ ($f_1$ objektív, $f_2$ ókulár). Ez csak elvi nagyítás. A legtöbb távcső Kepler-rendszerű.',
    kulcs: ['objektív: valódi kép a fókuszsíkban ($k\\approx f$)', 'ókulár gyűjtőlencse, egyszerű nagyítóként', '$N=\\beta/\\alpha=f_1/f_2$ szögnagyítás'],
    forras: '10-Optika, 60–64. frame; Puska' },

  { id: '10-ny23', t: '10', tip: 'ny', q: 'Mi határozza meg egy távcső maximális és minimális célszerű nagyítását?',
    v: 'A fényelhajlás miatt egy pontszerű forrás képe $\\varphi\\approx\\frac{0{,}138^{\\prime\\prime}}{D}$ szögméretű korong ($D$ az objektív átmérője méterben). <b>Maximum</b>: a felnagyított $N\\varphi$ ne haladja meg a szem felbontóképességét, $\\varphi_0=60^{\\prime\\prime}$-et: $N_{max}\\approx430D$ (néha ennek kétszeresét is használják; többszörösénél pacás a kép). <b>Minimum</b>: a kilépő nyaláb ($d=D/N$) ne legyen szélesebb a pupilla 8 mm-es maximális átmérőjénél, különben fényt veszítünk: $N_{min}=\\frac{D}{8\\,\\text{mm}}$. Kisebb nagyítás is lehet, de nem célszerű.',
    kulcs: ['fényelhajlás: $\\varphi\\approx0{,}138^{\\prime\\prime}/D$', '$N_{max}\\approx430D$: szem 60″-es felbontása', '$N_{min}=D/8$ mm: pupilla, fényveszteség'],
    forras: '10-Optika, 67–70. frame; Puska' },

  { id: '10-ny24', t: '10', tip: 'ny', q: 'Hogyan működik a mikroszkóp? Mi korlátozza a nagyítását és a felbontását?',
    v: 'Az <b>objektív</b> a tárgyról nagyított <b>valódi képet</b> állít elő, ezt az <b>ókulárral</b>, mint egyszerű nagyítóval nagyítjuk tovább. Itt is szögnagyításnak van értelme: $N=N_1N_2\\approx\\frac{d_0(l-f_2)}{f_1f_2}$, tehát nagy nagyításhoz <b>kicsi fókusztávolságok</b> kellenek. Korlátok: a lencsehibák hatása felerősödik, nagy nagyításnál kicsi a fényerő, diszperzió, és a kikerülhetetlen fényelhajlás. Felbontási határ: $d_{min}=0{,}61\\frac{\\lambda}{\\sin\\alpha}\\approx\\lambda$.',
    kulcs: ['objektív: nagyított valódi kép; ókulár: nagyító', '$N=N_1N_2$, kicsi fókusztávolságok', 'korlátok: lencsehibák, fényerő, diszperzió, elhajlás', '$d_{min}\\approx\\lambda$'],
    forras: '10-Optika, 73–75. frame; Puska' },

  { id: '10-ny25', t: '10', tip: 'ny', q: 'A nevezetes sugármenetek felhasználásával szerkessze meg egy gyűjtőlencse képét, ha a tárgy a fókuszponton kívül van! Milyen a kép?',
    v: 'Rajz kell. Tengely, lencse, két oldalon $F$; a tárgy távolabb van a lencsétől, mint a fókuszpont ($t\\gt f$).<ol><li>A tárgy csúcsából a tengellyel párhuzamos sugár a lencse után a túloldali $F$-en megy át.</li><li>A tárgyoldali $F$-en átmenő sugár a lencse után a tengellyel párhuzamos.</li><li>A középponton átmenő sugár egyenesen halad.</li></ol>A sugarak a lencse túloldalán <b>valóban találkoznak</b>: ott van a kép csúcsa. A kép <b>valódi</b> (ernyőre vetíthető), <b>fordított</b> állású, a lencse túloldalán van; $k\\gt 0$. A nagysága $N=k/t$; ha $t$ nő, $k$ és $K$ csökken.',
    kulcs: ['tárgy $F$-en kívül', 'két nevezetes sugár a túloldalon metszi egymást', 'valódi, fordított állású kép a túloldalon', '$k\\gt 0$, $N=k/t$'],
    forras: '10-Optika, 35–37. frame' },

  { id: '10-ny26', t: '10', tip: 'ny', q: 'A nevezetes sugármenetek felhasználásával szerkessze meg a szórólencse képét egy valódi tárgyról! Milyen a kép?',
    v: 'Rajz kell. Tengely, szórólencse, két oldalon $F$.<ol><li>A tárgy csúcsából a tengellyel párhuzamos sugár a lencse után úgy halad, mintha a <b>tárgyoldali</b> $F$-ből indult volna: ezt a meghosszabbítást szaggatottan húzd vissza ehhez az $F$-hez.</li><li>A középponton átmenő sugár egyenesen halad.</li><li>(A túloldali $F$ felé tartó sugár a lencse után a tengellyel párhuzamos.)</li></ol>A sugarak széttartanak; a meghosszabbítások a tárgy oldalán, a lencse és a fókuszpont között metszik egymást. A kép <b>látszólagos</b>, egyenes állású és kisebb a tárgynál (a dia ábrája szerint). Szórólencse valódi tárgyról csak látszólagos képet ad.',
    kulcs: ['párhuzamos sugár → mintha a tárgyoldali $F$-ből jönne', 'középponti sugár egyenesen', 'meghosszabbítások metszéspontja a kép', 'látszólagos, egyenes állású, kicsinyített'],
    forras: '10-Optika, 40–41. frame' },

  { id: '10-ny27', t: '10', tip: 'ny', q: 'Hasonlítsa össze a gömbtükrök és a lencsék képalkotását! Milyen képet ad a domború tükör?',
    v: 'A gömbtükrök nagyon hasonlóan viselkednek, mint a lencsék, a leképezési egyenletek is azonosak: $\\frac1f=\\frac1k+\\frac1t$, $\\frac{K}{T}=\\frac{k}{t}$. Különbség: a fókuszpontok azonos helyen vannak (a tükör előtt). Fókusztávolság: $f=\\frac{R}{2}$. Homorú tükörrel valódi és (tárgy $F$-en belül) látszólagos kép is létrejöhet. Domború tükörnél $f=-\\frac{r}{2}$, a képtávolság negatív: a domború gömbtükör <b>mindig látszólagos</b> képet ad (a dia ábráján egyenes állású, kisebb, a tükör mögött).',
    kulcs: ['ugyanazok az egyenletek', 'fókuszpontok azonos helyen', '$f=R/2$ (domborúnál $-r/2$)', 'domború tükör: mindig látszólagos kép'],
    forras: '10-Optika, 42. frame; PróbaZH Optika 7. (tanári megoldás)' },

  { id: '10-ny28', t: '10', tip: 'ny', q: 'Hogyan működik a lyukkamera, és miért nem igazi képalkotás?',
    v: 'A lyukkamera egy doboz, amelynek egyik oldala áttetsző, matt fedő (pl. zsírpapír), a vele szemközti átlátszatlan falán kis lyuk van. Ez nem igazi képalkotás, inkább speciális <b>árnyékvetés</b>: az egy pontból induló sugarak <b>nem találkoznak</b>, csak egy kis foltot képeznek az ernyőn. Ha kicsi a lyuk, kevés a fény; ha nagy, életlen a kép. Alkalmazása korlátozott, inkább történeti érdekesség.',
    kulcs: ['doboz kis lyukkal, áttetsző ernyő', 'árnyékvetés, sugarak nem találkoznak', 'kis lyuk: kevés fény; nagy lyuk: életlen'],
    forras: '10-Optika, 31. frame' },

  /* ===================== PÁRBAJ ===================== */

  { id: '10-pb01', t: '10', tip: 'pb', a: ['Valódi kép', 'A fénysugarak valóban találkoznak.'], b: ['Látszólagos kép', 'A fénysugarak csak egy pontból látszanak jönni.'],
    s: [
      ['Vászonra kivetíthető', 'a'],
      ['A síktükör képe', 'b', 'A visszavert sugarak csak a tükör mögül látszanak jönni.'],
      ['Gyűjtőlencse, $t\\gt f$', 'a', '$k\\gt 0$.'],
      ['Gyűjtőlencse, $t\\lt f$', 'b', '$k\\lt 0$ (PróbaZH 4.).'],
      ['A leképezési törvényben $k\\lt 0$', 'b'],
      ['Szórólencse képe valódi tárgyról', 'b', 'Szórólencse csak látszólagos képet ad.'],
      ['Egyszerű nagyító', 'b', 'A nagyítónál a gyűjtőlencsét látszólagos képalkotásra használjuk.'],
      ['Kép a szem retináján és a fényképezőgép filmjén', 'a'],
      ['Domború gömbtükör képe', 'b', 'Tanári megoldás: mindig látszólagos.']
    ], forras: '10-Optika, 29., 32., 38., 41., 46., 48., 51. frame; PróbaZH Optika 7.' },

  { id: '10-pb02', t: '10', tip: 'pb', a: ['Gyűjtőlencse', 'A párhuzamos sugarakat a fókuszpontban egyesíti.'], b: ['Szórólencse', 'Fókusztávolsága negatív.'],
    s: [
      ['$f\\lt 0$', 'b'],
      ['A tengellyel párhuzamos sugár a lencse után a túloldali fókuszponton megy át', 'a'],
      ['A tengellyel párhuzamos sugár úgy megy tovább, mintha a beérkezési oldali fókuszpontból indult volna', 'b'],
      ['A túloldali fókuszpont irányába érkező sugár lesz utána párhuzamos', 'b', 'A két fókuszpont szerepe felcserélődik.'],
      ['Valódi tárgyról csak látszólagos képet ad', 'b'],
      ['Egyszerű nagyítóként használható', 'a'],
      ['A Galilei-távcső ókulárja', 'b'],
      ['A Kepler-távcső ókulárja', 'a'],
      ['Ha $n\\gt 1$ és a lencse domború, ilyen lesz', 'a', 'A törési törvény miatt gyűjti a fénysugarakat.']
    ], forras: '10-Optika, 33–35., 40–41., 63–65. frame' },

  { id: '10-pb03', t: '10', tip: 'pb', a: ['Kepler-távcső', 'Gyűjtő ókulár.'], b: ['Galilei-távcső', 'Szóró ókulár.'],
    s: [
      ['Az ókulár szórólencse', 'b'],
      ['Az ókulárral, mint egyszerű nagyítóval nézzük az objektív képét', 'a'],
      ['Egyenes állású képet ad', 'b'],
      ['Színházi látcsőként használják', 'b'],
      ['A legtöbb távcső ilyen rendszerű', 'a'],
      ['Történetileg az első távcsőtípus', 'b'],
      ['Nagy nagyításokra alkalmatlan', 'b'],
      ['A fényutat néha tükrökkel „összehajtogatják” (vadásztávcső)', 'a']
    ], forras: '10-Optika, 63–65. frame' },

  { id: '10-pb04', t: '10', tip: 'pb', a: ['Interferencia két résen / rácson', 'Erősítés, ha az útkülönbség $n\\lambda$.'], b: ['Fényelhajlás széles résen', 'A nyaláb széle eltér az eredeti iránytól.'],
    s: [
      ['$\\sin\\alpha_n=n\\frac{\\lambda}{a}$', 'a'],
      ['$\\sin\\varphi=\\frac{\\lambda}{d}$', 'b'],
      ['A képletben a betű a rések távolsága', 'a'],
      ['A képletben a betű a rés szélessége', 'b'],
      ['A résméret nagyobb, mint $\\lambda$; a nyaláb közepe síkhullámként halad tovább', 'b'],
      ['A nagyobb intenzitás végett több száz vagy ezer rést használnak', 'a', 'Optikai rács.'],
      ['Az első sötét csík szögtávolsága a középvonaltól', 'b'],
      ['Ha a rések túl messze vannak ($a\\gg\\lambda$), az erősítési irányok összefolynak', 'a'],
      ['Ha a rés túl széles ($d\\gg\\lambda$), a jelenség nem látható', 'b']
    ], forras: '10-Optika, 16–24. frame; Puska' },

  { id: '10-pb05', t: '10', tip: 'pb', a: ['Távcső', 'Távoli tárgy, objektív képe a fókuszsíkban.'], b: ['Mikroszkóp', 'Közeli tárgy, objektív nagyított valódi képe.'],
    s: [
      ['Mivel $t\\gg f$, az objektív képe (közel) a fókuszsíkban keletkezik', 'a'],
      ['Az objektív a tárgyról nagyított valódi képet állít elő', 'b'],
      ['Nagyítás: $N=\\frac{f_1}{f_2}$', 'a'],
      ['Nagy nagyításhoz mindkét lencsének kicsi fókusztávolság kell', 'b'],
      ['$N_{max}\\approx430D$', 'a'],
      ['Felbontási határ: $d_{min}=0{,}61\\frac{\\lambda}{\\sin\\alpha}\\approx\\lambda$', 'b'],
      ['Objektívje lehet homorú tükör is (Newton)', 'a'],
      ['$N=N_1N_2$, a két lencse távolsága ($l$) is szerepel', 'b']
    ], forras: '10-Optika, 60–75. frame; Puska' }
]);
