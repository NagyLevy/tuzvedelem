/* Elmélet gyakorló — 9 Hangtan. Forrás: 9-Hangtan.ppt látható diái (a diaszámok az eredeti számozás szerint; a 14., 15., 18., 19., 20. és 40. dia rejtett, kimaradt),
   puska (Doppler, Mach-kúp, hangintenzitás), PróbaZH Hangtan (tanári megoldással), Hangtan GYF + tanári megoldások, MINTA vizsga 8., 9., 14.,
   8-Hullámtan 31. dia (longitudinális hullám gázban). A Mach-kúp csak a puskán szerepel. */
window.FIZ_GYAK = (window.FIZ_GYAK || []).concat([

  /* ───────────── Feleletválasztós ───────────── */

  { id: '9-mc01', t: '9', tip: 'mc', q: 'Mi a hangmagasság objektív mértéke?',
    o: ['A frekvencia', 'Az amplitúdó', 'A hangintenzitás', 'A felhangok száma'], a: [0],
    x: 'A dia szerint „a hangmagasság objektív mértékéül a frekvencia szolgál”: a magasabb hangnak nagyobb rezgési frekvencia felel meg. Az amplitúdó és az intenzitás a hangerőhöz, a felhangok a hangszínhez tartoznak.',
    forras: '9-Hangtan, 6. dia' },

  { id: '9-mc02', t: '9', tip: 'mc', q: 'Mi szabja meg egy zenei hang hangszínét?',
    o: ['Az alaphanghoz csatlakozó felhangok frekvenciája és viszonylagos erőssége, vagyis a rezgési spektrum',
      'Egyedül az alaphang frekvenciája',
      'Egyedül a hang intenzitása',
      'A hang terjedési sebessége a levegőben'], a: [0],
    x: 'A hangszínt a felhangok frekvenciája és viszonylagos erőssége (a spektrum) adja. Az alaphang a hangmagasságot határozza meg, az intenzitás a hangerőt.',
    forras: '9-Hangtan, 9. dia; PróbaZH Hangtan 3. (tanári megoldás)' },

  { id: '9-mc03', t: '9', tip: 'mc', q: 'Mekkora az ember számára hallható hang frekvenciatartománya?',
    o: ['20 Hz – 20 000 Hz', '20 Hz – 2000 Hz', '200 Hz – 20 000 Hz', '2 Hz – 200 000 Hz'], a: [0],
    x: 'A hallható hang 20 és 20 000 Hz közé esik. Alatta infrahang (IH), felette ultrahang (UH) van.',
    forras: '9-Hangtan, 2. dia' },

  { id: '9-mc04', t: '9', tip: 'mc', q: 'Hogy nevezzük a 20 Hz-nél kisebb frekvenciájú hangot?',
    o: ['Infrahang', 'Ultrahang', 'Zörej', 'Hanglökés'], a: [0],
    x: 'A 20 Hz alatti tartomány az infrahang (IH), a 20 000 Hz feletti az ultrahang (UH). A zörej és a hanglökés hangérzet-fajták, nem frekvenciatartományok.',
    forras: '9-Hangtan, 2. dia' },

  { id: '9-mc05', t: '9', tip: 'mc', q: 'A dián a hangnak három oldala van: fizikai, élettani, lélektani. Mi jellemzi a <b>fizikai</b> hangot?',
    o: ['Az észlelő tudatától független', 'Ez a hangérzet', 'Ez a hangélmény', 'Csak a 20 – 20 000 Hz tartományban létezik'], a: [0],
    x: 'A fizikai hang az észlelő tudatától független folyamat (forrás → közeg → érzékszerv). Az élettani oldal a hangérzet, a lélektani a hangélmény. Fizikai hang a hallható tartományon kívül is van (infra- és ultrahang).',
    forras: '9-Hangtan, 2. dia' },

  { id: '9-mc06', t: '9', tip: 'mc', q: 'Milyen hangérzeteket (szubjektív hangbenyomásokat) különböztet meg a dia?',
    o: ['Zenei hangok, zörejek, dörej vagy hanglökés', 'Hangmagasság, hangszín, hangerő', 'Infrahang, hallható hang, ultrahang', 'Alaphang, felhang, oktáv'], a: [0],
    x: 'A hangérzetek: zenei hangok, zörejek, dörej (hanglökés). A hangmagasság, hangszín, hangerő a zenei hangok jellemzői, nem a hangérzetek fajtái.',
    forras: '9-Hangtan, 4–5. dia' },

  { id: '9-mc07', t: '9', tip: 'mc', q: 'Melyik <b>nem</b> tartozik a zenei hangok dián felsorolt három jellemzője közé?',
    o: ['A terjedési sebesség', 'A hangmagasság', 'A hangszín', 'A hangerő'], a: [0],
    x: 'A zenei hangok három jellemzője: hangmagasság, hangszín, hangerő. A terjedési sebesség a közegtől függ, nem a hang jellemzője.',
    forras: '9-Hangtan, 5. dia' },

  { id: '9-mc08', t: '9', tip: 'mc', q: 'Milyen arányú hangköz az oktáv?',
    o: ['$\\frac{f_2}{f_1} = \\frac{2}{1}$', '$\\frac{f_2}{f_1} = \\frac{3}{2}$', '$f_2 - f_1 = 2\\,\\mathrm{Hz}$', '$\\frac{f_2}{f_1} = \\frac{10}{1}$'], a: [0],
    x: 'A hangköz két frekvencia <b>aránya</b> ($f_2/f_1$), nem különbsége. Az oktáv a 2:1 arányú hangköz. Az oktávnyira lévő hangok között nagyfokú hasonlóságot érzékelünk.',
    forras: '9-Hangtan, 7. dia' },

  { id: '9-mc09', t: '9', tip: 'mc', q: 'Hány oktávot fog át a teljes hallástartomány (20 – 20 000 Hz)?',
    o: ['10 oktávot', '7 oktávot', '1 oktávot', '1000 oktávot'], a: [0],
    x: 'A dia szerint a hallástartomány 10 oktáv ($2^{10} \\approx 1000$, és $20\\,000/20 = 1000$). A zenei tartomány (30 – 5000 Hz) 7 oktáv, a beszéd (100 – 200 Hz) 1 oktáv. Az 1000 a frekvenciák aránya, nem az oktávok száma.',
    forras: '9-Hangtan, 7. dia' },

  { id: '9-mc10', t: '9', tip: 'mc', q: 'Mi a kifeszített húr alaphangjának frekvenciája?',
    o: ['$f_1 = \\frac{1}{2l}\\sqrt{\\frac{F}{q\\rho}}$', '$f_1 = \\frac{1}{4l}\\sqrt{\\frac{F}{q\\rho}}$', '$f_1 = \\frac{1}{2l}\\cdot\\frac{F}{q\\rho}$', '$f_1 = 2l\\sqrt{\\frac{F}{q\\rho}}$'], a: [0],
    x: 'A húron $\\lambda_n = \\frac{2l}{n}$ hullámhosszú állóhullámok alakulnak ki, így $f_n = \\frac{n}{2l}\\sqrt{\\frac{F}{q\\rho}}$, az alaphang $n=1$. A $\\frac{1}{4l}$ a zárt síp tényezője, és a gyök nem hagyható el.',
    forras: '9-Hangtan, 12. dia' },

  { id: '9-mc11', t: '9', tip: 'mc', q: 'Hányszorosára kell növelni a húr feszítőerejét, hogy az alaphangja egy oktávval magasabb legyen (a többi adat változatlan)?',
    o: ['A négyszeresére', 'A kétszeresére', 'A $\\sqrt{2}$-szeresére', 'A nyolcszorosára'], a: [0],
    x: 'Oktáv = kétszeres frekvencia. Mivel $f_1 \\sim \\sqrt{F}$, a kétszeres frekvenciához négyszeres erő kell. A „kétszeres” válasz a gyököt felejti el.',
    forras: '9-Hangtan, 7. és 12. dia' },

  { id: '9-mc12', t: '9', tip: 'mc', q: 'Egy húr 400 Hz alapfrekvenciával rezeg. Hogyan kapunk belőle 800 Hz-es alaphangot leszorítással?',
    o: ['A rezgő hosszat a felére kell csökkenteni', 'A rezgő hosszat a negyedére kell csökkenteni', 'A rezgő hosszat a kétszeresére kell növelni', 'A feszítőerőt kell a felére csökkenteni'], a: [0],
    x: 'Az alaphang fordítva arányos a húr hosszával: $f_1 = \\frac{1}{2l}\\sqrt{\\frac{F}{q\\rho}}$. Fele hossz → kétszeres frekvencia. Leszorítással a húr csak rövidülhet, így a frekvencia csak nőhet. (Saját levezetés a GYF 5. feladathoz.)',
    forras: '9-Hangtan, 12. dia; Hangtan GYF 5.' },

  { id: '9-mc13', t: '9', tip: 'mc', q: 'Mi határozza meg a transzverzális hullám terjedési sebességét egy rugalmas fonálban?',
    o: ['A feszítőerő, a keresztmetszet és az anyag sűrűsége: $c_{tr} = \\sqrt{\\frac{F}{q\\rho}}$',
      'Csak a fonal hossza',
      'A hullám frekvenciája és amplitúdója',
      'A feszítőerő és a fonal hossza: $c = \\sqrt{F\\cdot l}$'], a: [0],
    x: 'A dia szerint a sebességet a feszítő erő, a fonal keresztmetszete és az anyag sűrűsége határozza meg: $c_{tr} = \\sqrt{F/(q\\rho)}$. A hossz a sajátfrekvenciát befolyásolja, a sebességet nem.',
    forras: '9-Hangtan, 13. dia' },

  { id: '9-mc14', t: '9', tip: 'mc', q: 'Mekkora erővel kell feszíteni a 0,75 m hosszú, 0,1 mm² keresztmetszetű acélhúrt ($\\rho = 7{,}5\\,\\mathrm{kg/dm^3}$), hogy alaphangja 400 Hz legyen?',
    o: ['≈ 270 N', '≈ 67,5 N', '≈ 0,27 N', '≈ 1080 N'], a: [0],
    x: 'Saját számolás a diás képlettel: $F = (2lf_1)^2 q\\rho = 600^2\\cdot 10^{-7}\\cdot 7500 = 270\\,\\mathrm{N}$. A 67,5 N a 2-es szorzót hagyja el, a 0,27 N a sűrűséget nem váltja át ($7{,}5\\,\\mathrm{kg/dm^3} = 7500\\,\\mathrm{kg/m^3}$), az 1080 N $4l$-lel számol.',
    forras: '9-Hangtan, 12–13. dia' },

  { id: '9-mc15', t: '9', tip: 'mc', q: 'Milyen rezgéseket végezhetnek a pálcák (rudak) a dia szerint?',
    o: ['Hosszanti (nyújtási), torziós és hajlítási rezgéseket', 'Csak hosszanti rezgéseket', 'Csak torziós rezgéseket', 'Csak hajlítási rezgéseket'], a: [0],
    x: 'A pálcák rezgései: hosszanti (nyújtási), torziós és hajlítási rezgések, mindhárom.',
    forras: '9-Hangtan, 16. dia' },

  { id: '9-mc16', t: '9', tip: 'mc', q: 'Miért állítják a hangvillát rezonátor dobozra?',
    o: ['Mert a hangvilla igen rossz hangsugárzó, a hangforrásnak pedig jó hangsugárzónak kell lennie',
      'Mert a doboz megnöveli a hangvilla sajátfrekvenciáját',
      'Mert doboz nélkül a hangvilla egyáltalán nem rezegne',
      'Mert a doboz egy oktávval mélyebbre hangolja a hangvillát'], a: [0],
    x: 'A dia szerint „a hangvilla igen rossz hangsugárzó”, a hangforrásoknak pedig jó hangsugárzóknak kell lenniük. A doboz a hang kisugárzását segíti, a hangvilla frekvenciáját nem változtatja meg.',
    forras: '9-Hangtan, 11. és 16. dia' },

  { id: '9-mc17', t: '9', tip: 'mc', q: 'Hogyan alakulnak ki egy hangforrás (rugalmas test) sajátrezgései?',
    o: ['A zavarás helyéről kiinduló és a test határáról visszaverődő hullámok interferenciájából állóhullámok lesznek',
      'A testben haladó hullámok terjednek, visszaverődés nélkül',
      'A test egyenletesen elmozdul az egyensúlyi helyzetéből',
      'A közeg (levegő) rezgései kényszerítik a testre a frekvenciát'], a: [0],
    x: 'Ha a rugalmas test egy helyén megzavarjuk az egyensúlyt, az innen kiinduló és a határról visszaverődő hullámok interferenciájából állóhullámok alakulnak ki. Ezek a sajátrezgések, frekvenciáik a sajátfrekvenciák.',
    forras: '9-Hangtan, 11. dia' },

  { id: '9-mc18', t: '9', tip: 'mc', q: 'Melyik a <b>mindkét végén nyitott</b> síp sajátfrekvenciáinak képlete?',
    o: ['$f_n = n\\cdot\\frac{c}{2l}$', '$f_n = (2n-1)\\cdot\\frac{c}{4l}$', '$f_n = n\\cdot\\frac{c}{4l}$', '$f_n = (2n-1)\\cdot\\frac{c}{2l}$'], a: [0],
    x: 'Nyitott síp: $f_n = n\\cdot\\frac{c}{2l} = n\\cdot f_1$, $n = 1, 2, 3, \\dots$ A $(2n-1)\\cdot\\frac{c}{4l}$ a zárt síp képlete.',
    forras: '9-Hangtan, 21. dia' },

  { id: '9-mc19', t: '9', tip: 'mc', q: 'Milyen felhangok szólalnak meg egy zárt sípban?',
    o: ['Csak az alaphang páratlan számú többszörösei: $3f_1, 5f_1, \\dots$',
      'Az alaphang minden egész számú többszöröse: $2f_1, 3f_1, \\dots$',
      'Csak az alaphang páros számú többszörösei: $2f_1, 4f_1, \\dots$',
      'Semmilyen felhang, csak az alaphang'], a: [0],
    x: 'Zárt sípnál $f_n = (2n-1)\\cdot f_1$: csak páratlan felhangok vannak. Az összes egész többszörös a nyitott sípra (és a húrra) igaz.',
    forras: '9-Hangtan, 21. dia' },

  { id: '9-mc20', t: '9', tip: 'mc', q: 'Mekkora a 30 cm hosszú <b>zárt</b> síp alaphangja, ha $c = 340\\,\\mathrm{m/s}$?',
    o: ['≈ 283 Hz', '≈ 567 Hz', '≈ 1133 Hz', '≈ 142 Hz'], a: [0],
    x: 'Saját számolás: $f_1 = \\frac{c}{4l} = \\frac{340}{1{,}2} \\approx 283\\,\\mathrm{Hz}$. A 567 Hz az azonos hosszú nyitott síp alaphangja ($\\frac{c}{2l}$), ez éppen egy oktávval magasabb.',
    forras: '9-Hangtan, 21–22. dia' },

  { id: '9-mc21', t: '9', tip: 'mc', q: 'Mekkora a 30 cm hosszú <b>zárt</b> síp első felhangja, ha $c = 340\\,\\mathrm{m/s}$?',
    o: ['≈ 850 Hz', '≈ 567 Hz', '≈ 1133 Hz', '≈ 283 Hz'], a: [0],
    x: 'Saját számolás: zárt sípnál az első felhang $n=2$: $f_2 = 3f_1 = 3\\cdot 283 \\approx 850\\,\\mathrm{Hz}$. A 567 Hz a $2f_1$, ami zárt sípban nem szólal meg. Az 1133 Hz a nyitott síp első felhangja.',
    forras: '9-Hangtan, 21–22. dia' },

  { id: '9-mc22', t: '9', tip: 'mc', q: 'Milyen határok közé esik a hallható hang hullámhossza?',
    o: ['17 m és 1,7 cm közé', '17 cm és 1,7 mm közé', '340 m és 34 cm közé', '1,7 m és 1,7 mm közé'], a: [0],
    x: 'A dia szerint 17 m és 1,7 cm közé. Ellenőrzés: $\\frac{340}{20} = 17\\,\\mathrm{m}$ és $\\frac{340}{20\\,000} = 0{,}017\\,\\mathrm{m}$.',
    forras: '9-Hangtan, 24. dia' },

  { id: '9-mc23', t: '9', tip: 'mc', q: 'Milyen hullámokat kelt egy pontszerű hangforrás homogén közegben?',
    o: ['Gömbhullámokat', 'Síkhullámokat', 'Állóhullámokat', 'Transzverzális hullámokat'], a: [0],
    x: 'Pontszerű forrás + homogén közeg → gömbhullámok. Ezért pontforrásnál a hangintenzitáshoz a gömbfelülettel ($4\\pi r^2$) osztunk.',
    forras: '9-Hangtan, 24. dia' },

  { id: '9-mc24', t: '9', tip: 'mc', q: 'Mikor halljuk a visszhangot az eredeti hangtól különválasztva?',
    o: ['Ha legalább 0,1 s telik el köztük; ehhez a visszaverő felület legalább 17 m-re legyen',
      'Ha legalább 1 s telik el köztük; ehhez a felület legalább 340 m-re legyen',
      'Ha legalább 0,1 s telik el köztük; ehhez a felület legalább 34 m-re legyen',
      'Ha legalább 0,01 s telik el köztük; ehhez a felület legalább 1,7 m-re legyen'], a: [0],
    x: 'A dia: legalább 0,1 s, min. 17 m. A hang oda-vissza megy: $2\\cdot 17\\,\\mathrm{m} = 34\\,\\mathrm{m}$, ezt 340 m/s-mal 0,1 s alatt teszi meg. A 34 m a teljes út, nem a távolság.',
    forras: '9-Hangtan, 25. dia' },

  { id: '9-mc25', t: '9', tip: 'mc', q: 'Miért törik meg a hang a szén-dioxiddal töltött „lencsén”?',
    o: ['Mert a hang terjedési sebessége a szén-dioxidban (260 m/s) más, mint a levegőben (340 m/s)',
      'Mert a szén-dioxidban megváltozik a hang frekvenciája',
      'Mert a szén-dioxidban a hang transzverzális hullám lesz',
      'Mert a szén-dioxid teljesen visszaveri a hangot'], a: [0],
    x: 'A törés oka a terjedési sebességek különbsége: $\\frac{\\sin\\alpha}{\\sin\\beta} = \\frac{c_1}{c_2}$. A dián $c_l = 340\\,\\mathrm{m/s}$, $c_s = 260\\,\\mathrm{m/s}$. A frekvencia a közeghatáron nem változik.',
    forras: '9-Hangtan, 27. dia; Puska (törési törvény)' },

  { id: '9-mc26', t: '9', tip: 'mc', q: 'Mit jelent a hang elhajlása?',
    o: ['A hang behatol a geometriai árnyék terébe',
      'A hang a határfelületen teljesen visszaverődik',
      'A hang frekvenciája megváltozik az akadály mögött',
      'A hang a közeghatáron irányt változtat a sebességkülönbség miatt'], a: [0],
    x: 'Elhajláskor a hang behatol a geometriai árnyék terébe. Résnél, rácsnál néhány cm-es hanghullámokkal jól vizsgálható. A közeghatáron sebességkülönbség miatti irányváltozás a törés, nem az elhajlás.',
    forras: '9-Hangtan, 28. dia' },

  { id: '9-mc27', t: '9', tip: 'mc', q: 'A forrás nyugszik, a megfigyelő mozog. Mekkora az észlelt frekvencia?',
    o: ['$f\' = f\\left(1 \\pm \\frac{v_m}{c}\\right)$', '$f\' = \\frac{f}{1 \\mp \\frac{v_m}{c}}$', '$f\' = f\\left(1 \\pm \\frac{c}{v_m}\\right)$', '$f\' = f\\cdot\\frac{v_m}{c}$'], a: [0],
    x: 'Mozgó megfigyelő: $f\' = f(1 \\pm v_m/c)$, közeledéskor $+$. A törtes alak ($f/(1 \\mp v/c)$) a mozgó forrásé.',
    forras: '9-Hangtan, 29. dia' },

  { id: '9-mc28', t: '9', tip: 'mc', q: 'A hangforrás közeledik a nyugvó megfigyelőhöz. Mi változik meg a közegben?',
    o: ['Az azonos fázisban rezgő pontok távolsága (a hullámhossz) lecsökken: $\\lambda\' = \\lambda - v_fT$',
      'A hang terjedési sebessége $c + v_f$-re nő',
      'A hullámhossz megnő: $\\lambda\' = \\lambda + v_fT$',
      'Csak az amplitúdó nő, a hullámhossz nem változik'], a: [0],
    x: 'Közeledő forrásnál a hullámhossz lecsökken: $\\lambda\' = \\lambda - v_fT$, ezért $f\' = \\frac{f}{1 - v_f/c}$ nagyobb. A hang közeghez viszonyított sebessége a forrás sebességétől független (340 m/s).',
    forras: '9-Hangtan, 31–32. dia' },

  { id: '9-mc29', t: '9', tip: 'mc', q: 'Milyen frekvenciát észlel az a megfigyelő, aki 72 km/h sebességgel közeledik egy 400 Hz-es álló hangforráshoz ($c = 340\\,\\mathrm{m/s}$)?',
    o: ['≈ 423,5 Hz', '425 Hz', '≈ 376,5 Hz', '≈ 484,7 Hz'], a: [0],
    x: 'Saját számolás: $72\\,\\mathrm{km/h} = 20\\,\\mathrm{m/s}$, $f\' = 400\\left(1 + \\frac{20}{340}\\right) \\approx 423{,}5\\,\\mathrm{Hz}$. A 425 Hz a mozgó forrás képletéből jön, a 376,5 Hz rossz előjel, a 484,7 Hz átváltás nélkül (72-vel) számol.',
    forras: '9-Hangtan, 29–30. dia' },

  { id: '9-mc30', t: '9', tip: 'mc', q: 'Egy 400 Hz-es hangforrás 72 km/h sebességgel közeledik a nyugvó megfigyelőhöz ($c = 340\\,\\mathrm{m/s}$). Mekkora hullámhosszt észlel a megfigyelő?',
    o: ['0,80 m', '0,85 m', '0,90 m', '0,05 m'], a: [0],
    x: 'Saját számolás: $\\lambda = \\frac{340}{400} = 0{,}85\\,\\mathrm{m}$, $v_fT = \\frac{20}{400} = 0{,}05\\,\\mathrm{m}$, így $\\lambda\' = 0{,}85 - 0{,}05 = 0{,}80\\,\\mathrm{m}$ (és $f\' = 425\\,\\mathrm{Hz}$). A 0,90 m a távolodó forrásé.',
    forras: '9-Hangtan, 31–32. dia' },

  { id: '9-mc31', t: '9', tip: 'mc', q: 'Egyszer a 400 Hz-es forrás közeledik 20 m/s-mal az álló megfigyelőhöz, máskor a megfigyelő közeledik 20 m/s-mal az álló forráshoz. Melyik esetben hall magasabb hangot ($c = 340\\,\\mathrm{m/s}$)?',
    o: ['Ha a forrás mozog: 425 Hz, a másik esetben csak ≈ 423,5 Hz',
      'Ha a megfigyelő mozog: ≈ 423,5 Hz, a másik esetben csak 425 Hz',
      'A két eset pontosan ugyanazt adja, csak a relatív sebesség számít',
      'Egyik esetben sem változik a frekvencia, csak a hangerő'], a: [0],
    x: 'Saját számolás a két diás képlettel: $\\frac{400}{1 - 20/340} = 425\\,\\mathrm{Hz}$, illetve $400(1 + 20/340) \\approx 423{,}5\\,\\mathrm{Hz}$. A két Doppler-képlet nem ugyanaz, ezért nem mindegy, ki mozog.',
    forras: '9-Hangtan, 29–32. dia' },

  { id: '9-mc32', t: '9', tip: 'mc', q: 'Az álló megfigyelő a közeledő vonat füttyét 219 Hz-esnek, a távolodóét 184 Hz-esnek hallja ($c = 340\\,\\mathrm{m/s}$). Mekkora a fütty eredeti frekvenciája?',
    o: ['200 Hz', '219 Hz', '184 Hz', '403 Hz'], a: [0],
    x: 'A tanári megoldás: $v_f = \\frac{219 - 184}{219 + 184}\\cdot 340 = 29{,}5\\,\\mathrm{m/s}$, és $f = 219\\left(1 - \\frac{29{,}5}{340}\\right) = 200\\,\\mathrm{Hz}$. Az eredeti frekvencia mindig a két mért érték közé esik.',
    forras: 'PróbaZH Hangtan 8. (tanári megoldás)' },

  { id: '9-mc33', t: '9', tip: 'mc', q: 'Mi a hangintenzitás definíciója és mértékegysége?',
    o: ['$I = \\frac{P}{q}$, mértékegysége $\\mathrm{W/m^2}$', '$I = P\\cdot q$, mértékegysége $\\mathrm{W\\cdot m^2}$', '$I = \\frac{P}{q}$, mértékegysége $\\mathrm{W}$', '$I = 10\\lg\\frac{P}{P_0}$, mértékegysége dB'], a: [0],
    x: 'A hangintenzitás az egységnyi felületen átáramló teljesítmény: $I = P/q$, egysége $\\mathrm{W/m^2}$. A decibel a hangintenzitás-<b>szint</b> egysége, nem az intenzitásé.',
    forras: '9-Hangtan, 8. és 36. dia' },

  { id: '9-mc34', t: '9', tip: 'mc', q: 'Mekkora a hallásküszöb intenzitása és hangintenzitás-szintje?',
    o: ['$10^{-12}\\,\\mathrm{W/m^2}$ és 0 dB', '$10\\,\\mathrm{W/m^2}$ és 0 dB', '$10^{-12}\\,\\mathrm{W/m^2}$ és 130 dB', '$0\\,\\mathrm{W/m^2}$ és 0 dB'], a: [0],
    x: 'Hallásküszöb: $I_0 = 10^{-12}\\,\\mathrm{W/m^2}$, $n_0 = 0\\,\\mathrm{dB}$. A 0 dB nem nulla intenzitás, hanem $I = I_0$. A $10\\,\\mathrm{W/m^2}$ és a 130 dB a fájdalomküszöb.',
    forras: '9-Hangtan, 36. dia' },

  { id: '9-mc35', t: '9', tip: 'mc', q: 'Mekkora a fájdalomküszöb intenzitása és hangintenzitás-szintje?',
    o: ['$10\\,\\mathrm{W/m^2}$ és 130 dB', '$10^{-12}\\,\\mathrm{W/m^2}$ és 130 dB', '$130\\,\\mathrm{W/m^2}$ és 10 dB', '$10^{12}\\,\\mathrm{W/m^2}$ és 120 dB'], a: [0],
    x: 'Fájdalomküszöb: $I = 10\\,\\mathrm{W/m^2}$, $n_f = 130\\,\\mathrm{dB}$. Ellenőrzés: $10\\lg\\frac{10}{10^{-12}} = 10\\cdot 13 = 130$.',
    forras: '9-Hangtan, 36. dia' },

  { id: '9-mc36', t: '9', tip: 'mc', q: 'Hányszorosára nő a hangintenzitás, ha a hangintenzitás-szint 10 dB-lel nő?',
    o: ['A tízszeresére', 'A kétszeresére', 'A százszorosára', 'Nem nő, hanem $10\\,\\mathrm{W/m^2}$-rel több lesz'], a: [0],
    x: '$n = 10\\lg\\frac{I}{I_0}$: +10 dB azt jelenti, hogy a $\\lg$ értéke 1-gyel nő, vagyis az intenzitás tízszeres. A +20 dB lenne százszoros.',
    forras: '9-Hangtan, 36. dia' },

  { id: '9-mc37', t: '9', tip: 'mc', q: 'Egy hangforrást önmagában 60 dB-esnek, egy másikat 50 dB-esnek hallunk (nincs interferencia). Hány dB-es a kettő együtt?',
    o: ['≈ 60,4 dB', '110 dB', '55 dB', '70 dB'], a: [0],
    x: 'A decibelek nem adódnak össze, az intenzitások igen: $10^{-6} + 10^{-7} = 1{,}1\\cdot 10^{-6}\\,\\mathrm{W/m^2}$, ebből $n = 10\\lg(1{,}1\\cdot 10^{6}) \\approx 60{,}4\\,\\mathrm{dB}$.',
    forras: 'MINTA vizsga 14. (tanári megoldás); 9-Hangtan, 36. dia' },

  { id: '9-mc38', t: '9', tip: 'mc', q: 'Azonos frekvencián kétszeresére nő a levegőrészecskék rezgésének amplitúdója. Mi történik a hangintenzitással?',
    o: ['A négyszeresére nő', 'A kétszeresére nő', 'Nem változik', 'A $\\sqrt{2}$-szeresére nő'], a: [0],
    x: '$I = \\frac{1}{2}\\rho_0 c\\,\\omega^2 A^2$, az intenzitás az amplitúdó <b>négyzetével</b> arányos. Kétszeres $A$ → négyszeres $I$.',
    forras: '9-Hangtan, 8. és 35. dia' },

  { id: '9-mc39', t: '9', tip: 'mc', q: 'Egy hangforrás minden irányban egyenletesen sugároz. Hányadára csökken az intenzitás, ha kétszer olyan messzire megyünk tőle?',
    o: ['A negyedére', 'A felére', 'Nem változik', 'A nyolcadára'], a: [0],
    x: 'Pontforrás gömbhullámokat kelt, a teljesítmény a gömbfelületen oszlik el: $I = \\frac{P}{4\\pi r^2}$. Kétszeres $r$ → négyszeres felület → negyed intenzitás.',
    forras: '9-Hangtan, 24., 36–37. dia' },

  { id: '9-mc40', t: '9', tip: 'mc', q: 'Mit jelent az, hogy egy hang hangossága 50 phon?',
    o: ['A hallás alapján ugyanolyan hangosnak ítéljük, mint az 50 dB-es 1000 Hz-es tisztahangot',
      'A hang intenzitása $50\\,\\mathrm{W/m^2}$',
      'A hang hangintenzitás-szintje bármely frekvencián pontosan 50 dB',
      'A hang frekvenciája 50-szerese a hallásküszöbnek'], a: [0],
    x: 'A phon a szubjektív hangerősség (hangosság): annyi phon, ahány dB-es az az 1000 Hz-es tisztahang, amely a hallás szerint ugyanolyan hangos: $H = 10\\lg\\frac{I}{I_0}$, ahol $I$ ennek az 1000 Hz-es hangnak az intenzitása. Más frekvencián a dB-érték és a phon eltérhet.',
    forras: '9-Hangtan, 38. dia' },

  { id: '9-mc41', t: '9', tip: 'mc', q: 'Mekkora a normális beszélgetés hangossága a dia táblázata szerint?',
    o: ['50 phon', '20 phon', '70 phon', '120 phon'], a: [0],
    x: 'A táblázat: hallásküszöb 0, suttogás 20, normális beszélgetés 50, nagyvárosi utca zaja 70, repülőmotor (3 m-ről) 120 phon.',
    forras: '9-Hangtan, 39. dia' },

  { id: '9-mc42', t: '9', tip: 'mc', q: 'Milyen frekvencián a legérzékenyebb a hallásunk?',
    o: ['1000 Hz-en', '20 Hz-en', '20 000 Hz-en', '100 Hz-en'], a: [0],
    x: 'A dia szerint $f = 1000\\,\\mathrm{Hz}$-en a legérzékenyebb a hallás. Ezért ehhez a frekvenciához viszonyítjuk a phon-skálát is.',
    forras: '9-Hangtan, 35. és 38. dia' },

  { id: '9-mc43', t: '9', tip: 'mc', q: 'Mekkora a hangtérben rezgő részecskék sebességének maximuma?',
    o: ['$v_{max} = \\omega A$', '$v_{max} = c$', '$v_{max} = \\omega^2 A$', '$v_{max} = \\frac{A}{\\omega}$'], a: [0],
    x: 'A kitérés $Z(x,t) = A\\sin\\omega\\left(t - \\frac{x}{c}\\right)$, a sebesség $v = v_{max}\\cos\\omega\\left(t - \\frac{x}{c}\\right)$, $v_{max} = \\omega A$. A részecskék sebessége nem azonos a hang terjedési sebességével ($c$): a hallásküszöbön $v_{max}$ csak kb. $7\\cdot 10^{-8}\\,\\mathrm{m/s}$.',
    forras: '9-Hangtan, 34–35. dia' },

  { id: '9-mc44', t: '9', tip: 'mc', q: 'Mi a Mach-kúp fél nyílásszögére vonatkozó összefüggés (puska)?',
    o: ['$\\sin\\Theta = \\frac{c}{v_f}$', '$\\sin\\Theta = \\frac{v_f}{c}$', '$\\cos\\Theta = \\frac{c}{v_f}$', '$\\tan\\Theta = \\frac{c}{v_f}$'], a: [0],
    x: 'A puska szerint $\\sin\\Theta = \\frac{c}{v_f}$, ahol $v_f$ a forrás sebessége. Mivel a szinusz legfeljebb 1, ez csak hangsebesség fölötti forrásnál ($v_f \\gt c$) értelmes. Itt $\\Theta$ szög, nem tehetetlenségi nyomaték. (A látható diákon nem szerepel.)',
    forras: 'Puska (Mach-kúp; a látható diákon nincs)' },

  /* ───────────── Igaz / hamis ───────────── */

  { id: '9-ih01', t: '9', tip: 'ih', q: 'Levegőben a hang transzverzális hullámként is terjedhet.', a: false,
    x: 'Hamis: gázokban és folyadékokban nyíróerők hiányában csak longitudinális hullámok terjednek. Ezért nincs olyan hangforrás, amely (levegőben) transzverzális hanghullámot kelt.',
    forras: '8-Hullámtan, 31. dia; PróbaZH Hangtan 1. (tanári megoldás)' },

  { id: '9-ih02', t: '9', tip: 'ih', q: 'A magasabb hangnak nagyobb rezgési frekvencia felel meg.', a: true,
    x: 'Igaz: a hangmagasság objektív mértéke a frekvencia.',
    forras: '9-Hangtan, 6. dia' },

  { id: '9-ih03', t: '9', tip: 'ih', q: 'A hang hangszínét egyedül az alaphang frekvenciája határozza meg.', a: false,
    x: 'Hamis: az alaphang a hangmagasságot adja. A hangszínt a felhangok frekvenciája és viszonylagos erőssége (a spektrum) szabja meg.',
    forras: '9-Hangtan, 9. dia' },

  { id: '9-ih04', t: '9', tip: 'ih', q: 'Zárt sípban csak az alaphang páratlan számú többszörösei szólalnak meg.', a: true,
    x: 'Igaz: $f_n = (2n-1)\\cdot\\frac{c}{4l} = (2n-1)\\cdot f_1$, tehát $f_1, 3f_1, 5f_1, \\dots$',
    forras: '9-Hangtan, 21. dia' },

  { id: '9-ih05', t: '9', tip: 'ih', q: 'Azonos hossz esetén a zárt síp alaphangja egy oktávval magasabb, mint a nyitott sípé.', a: false,
    x: 'Hamis: a zárt sípok alaphangja egy oktávval <b>mélyebb</b>. Zárt: $\\frac{c}{4l}$, nyitott: $\\frac{c}{2l}$, a zárté a fele.',
    forras: '9-Hangtan, 21. dia' },

  { id: '9-ih06', t: '9', tip: 'ih', q: 'A hangvilla igen jó hangsugárzó, ezért önmagában is hangosan szól.', a: false,
    x: 'Hamis: a dia szerint a hangvilla igen <b>rossz</b> hangsugárzó. Ezért áll rezonátor dobozon.',
    forras: '9-Hangtan, 16. dia' },

  { id: '9-ih07', t: '9', tip: 'ih', q: 'Ha egy húr feszítőerejét kétszeresére növeljük, az alaphang frekvenciája is kétszeresére nő.', a: false,
    x: 'Hamis: $f_1 = \\frac{1}{2l}\\sqrt{\\frac{F}{q\\rho}}$, a frekvencia a feszítőerő <b>gyökével</b> arányos. Kétszeres erő → $\\sqrt{2}$-szeres frekvencia.',
    forras: '9-Hangtan, 12. dia' },

  { id: '9-ih08', t: '9', tip: 'ih', q: 'A hallható hang hullámhossza 17 m és 1,7 cm közé esik.', a: true,
    x: 'Igaz, ez szerepel a dián ($340/20 = 17\\,\\mathrm{m}$, $340/20\\,000 = 1{,}7\\,\\mathrm{cm}$).',
    forras: '9-Hangtan, 24. dia' },

  { id: '9-ih09', t: '9', tip: 'ih', q: 'A visszhangot akkor halljuk az eredeti hangtól különválasztva, ha közöttük legalább 0,1 s telik el.', a: true,
    x: 'Igaz. Ehhez a visszaverő felület legalább 17 m-re kell legyen.',
    forras: '9-Hangtan, 25. dia' },

  { id: '9-ih10', t: '9', tip: 'ih', q: 'A hang nem tud behatolni a geometriai árnyék terébe.', a: false,
    x: 'Hamis: a hang elhajlik, vagyis éppen hogy behatol a geometriai árnyék terébe.',
    forras: '9-Hangtan, 28. dia' },

  { id: '9-ih11', t: '9', tip: 'ih', q: 'Vízfelületen a hang teljes visszaverődése is megfigyelhető.', a: true,
    x: 'Igaz, a dia szerint. A hang a vízben sokkal gyorsabb ($c_{\\text{víz}} = 1440\\,\\mathrm{m/s}$), mint a levegőben (340 m/s).',
    forras: '9-Hangtan, 27. dia' },

  { id: '9-ih12', t: '9', tip: 'ih', q: 'Ha a megfigyelő közeledik az álló hangforráshoz, az észlelt frekvencia kisebb lesz.', a: false,
    x: 'Hamis: közeledéskor nő: $f\' = f\\left(1 + \\frac{v_m}{c}\\right)$. A megfigyelő egységnyi idő alatt több rezgést fog fel.',
    forras: '9-Hangtan, 29. dia' },

  { id: '9-ih13', t: '9', tip: 'ih', q: 'A hanghullámok közeghez viszonyított sebessége független a hangforrás sebességétől.', a: true,
    x: 'Igaz, a dia szerint ez tapasztalati tény (340 m/s). Mozgó forrásnál a hullámhossz változik meg, nem a terjedési sebesség.',
    forras: '9-Hangtan, 32. dia' },

  { id: '9-ih14', t: '9', tip: 'ih', q: 'Ha a hangforrás közeledik a megfigyelőhöz, az azonos fázisban rezgő pontok távolsága megnő.', a: false,
    x: 'Hamis: lecsökken, $\\lambda\' = \\lambda - v_fT$. Ezért nő az észlelt frekvencia.',
    forras: '9-Hangtan, 31. dia' },

  { id: '9-ih15', t: '9', tip: 'ih', q: 'A fájdalomküszöb intenzitása $10\\,\\mathrm{W/m^2}$, hangintenzitás-szintje 130 dB.', a: true,
    x: 'Igaz: $10\\lg\\frac{10}{10^{-12}} = 130\\,\\mathrm{dB}$.',
    forras: '9-Hangtan, 36. dia' },

  { id: '9-ih16', t: '9', tip: 'ih', q: 'Két egyformán 60 dB-es hangforrás együtt (interferencia nélkül) 120 dB-es hangot ad.', a: false,
    x: 'Hamis: az intenzitások adódnak össze, nem a decibelek. $2\\cdot 10^{-6}\\,\\mathrm{W/m^2}$ → $n = 10\\lg(2\\cdot 10^{6}) \\approx 63\\,\\mathrm{dB}$ (saját számolás a MINTA vizsga 14. módszerével).',
    forras: 'MINTA vizsga 14. (módszer); 9-Hangtan, 36. dia' },

  { id: '9-ih17', t: '9', tip: 'ih', q: 'A hangintenzitás-szint képletében ($n = 10\\cdot\\log\\frac{I}{I_0}$) természetes alapú logaritmus szerepel.', a: false,
    x: 'Hamis: tízes alapú logaritmus ($\\lg$). A számológépen a <b>log</b> gomb kell, nem az <b>ln</b>.',
    forras: '9-Hangtan, 36. dia; Puska ($\\log_{10}$)' },

  { id: '9-ih18', t: '9', tip: 'ih', q: 'A hangintenzitás a részecskék rezgési amplitúdójának négyzetével arányos.', a: true,
    x: 'Igaz: $I = \\frac{1}{2}\\rho_0 c\\,\\omega^2 A^2 = 2\\pi^2\\rho f^2 A^2 c$.',
    forras: '9-Hangtan, 8. és 35. dia' },

  { id: '9-ih19', t: '9', tip: 'ih', q: 'Egy 1000 Hz-es tisztahang phon-ban mért hangossága megegyezik a dB-ben mért hangintenzitás-szintjével.', a: true,
    x: 'Igaz, ez a phon definíciójából következik: a phon-érték annak az 1000 Hz-es tisztahangnak a dB-értéke, amelyet ugyanolyan hangosnak hallunk. Más frekvencián a kettő eltérhet.',
    forras: '9-Hangtan, 38. dia' },

  { id: '9-ih20', t: '9', tip: 'ih', q: 'A hallásunk a 20 Hz körüli mély hangokra a legérzékenyebb.', a: false,
    x: 'Hamis: az $f = 1000\\,\\mathrm{Hz}$-es hangokra a legérzékenyebb.',
    forras: '9-Hangtan, 35. dia' },

  { id: '9-ih21', t: '9', tip: 'ih', q: 'A hangtérben a levegőrészecskék maximális sebessége megegyezik a hang terjedési sebességével.', a: false,
    x: 'Hamis: a részecskék sebessége $v_{max} = \\omega A$, ez egészen más, mint $c$. A hallásküszöbön (1000 Hz) $v_{max} \\approx 7\\cdot 10^{-8}\\,\\mathrm{m/s}$, az amplitúdó $A \\approx 1{,}1\\cdot 10^{-11}\\,\\mathrm{m}$.',
    forras: '9-Hangtan, 34–35. dia' },

  { id: '9-ih22', t: '9', tip: 'ih', q: 'Egy rúd hajlítási rezgéseinek felhangjai az alaphang egész számú többszörösei.', a: false,
    x: 'Hamis: a dia ábráján a hajlítási felhangok $\\nu_2 = 6{,}27\\,\\nu_1$ és $\\nu_3 = 17{,}57\\,\\nu_1$, ezek nem egész számú többszörösek. Az egész számú (harmonikus) felhangok a húrra és a sípokra jellemzők.',
    forras: '9-Hangtan, 16. dia (ábra)' },

  { id: '9-ih23', t: '9', tip: 'ih', q: 'A dia szerint a hangerősség a hangintenzitással azonos fogalom.', a: true,
    x: 'Igaz: „Hangerősség = Hangintenzitás”, $I = \\frac{P}{q}$. A szubjektív hangerősség (hangosság, phon) ettől különbözik.',
    forras: '9-Hangtan, 8. dia' },

  { id: '9-ih24', t: '9', tip: 'ih', q: 'A beszéd frekvenciatartománya (100 – 200 Hz) egy oktávot fog át.', a: true,
    x: 'Igaz: $200/100 = 2$, ez egy oktáv. A zenei tartomány 7, a teljes hallástartomány 10 oktáv.',
    forras: '9-Hangtan, 7. dia' },

  { id: '9-ih25', t: '9', tip: 'ih', q: 'Mach-kúp akkor is kialakul, ha a hangforrás lassabb a hangnál.', a: false,
    x: 'Hamis: $\\sin\\Theta = \\frac{c}{v_f}$ csak $v_f \\gt c$ esetén ad szöget (a szinusz legfeljebb 1). A puska is hangsebesség fölötti forrásról beszél. (A látható diákon nem szerepel.)',
    forras: 'Puska (Mach-kúp; a látható diákon nincs)' },

  { id: '9-ih26', t: '9', tip: 'ih', q: 'A dia táblázata szerint a kutyák felső hallási határa (46 000 Hz) magasabb, mint az emberé.', a: true,
    x: 'Igaz: emberek 20 – 20 000 Hz, kutyák 40 – 46 000 Hz, denevérek 1000 – 150 000 Hz.',
    forras: '9-Hangtan, 3. dia' },

  { id: '9-ih27', t: '9', tip: 'ih', q: 'A húr leszorításával (a rezgő hossz rövidítésével) a húr alaphangja mélyebbé tehető.', a: false,
    x: 'Hamis: $f_1 \\sim \\frac{1}{l}$, rövidebb húr → magasabb hang. Leszorítással a frekvencia csak nőhet. (Saját levezetés a GYF 5. feladathoz.)',
    forras: '9-Hangtan, 12. dia; Hangtan GYF 5.' },

  /* ───────────── Kifejtős ───────────── */

  { id: '9-ny01', t: '9', tip: 'ny', q: 'Mondjon olyan hangforrást, amely transzverzális hanghullámokat állít elő!',
    v: 'Beugratós kérdés: <b>nincs olyan hangforrás</b>, amely transzverzális hanghullámot kelt. A hang a levegőben longitudinális hullám, mert gázokban (és folyadékokban) nyíróerők hiányában csak longitudinális hullámok terjednek.',
    kulcs: ['Nincs ilyen hangforrás', 'A hang (levegőben) longitudinális hullám', 'Gázban nincs nyíróerő'],
    zh: 'PróbaZH Hangtan 1.', forras: 'PróbaZH Hangtan 1. (tanári megoldás); 8-Hullámtan, 31. dia' },

  { id: '9-ny02', t: '9', tip: 'ny', q: 'Egy síp egyik végén zárt, a másik végén nyitott. Mit értünk ez alatt?',
    v: 'Hangtanilag azt, hogy a sípban kialakuló <b>állóhullámnak</b> az egyik végén <b>csomópontja</b>, a másik végén <b>duzzadóhelye</b> van. Ezért zárt sípban csak páratlan felhangok szólalnak meg: $f_n = (2n-1)\\cdot\\frac{c}{4l}$.',
    kulcs: ['A sípban állóhullám alakul ki', 'Az egyik végén csomópont', 'A másik végén duzzadóhely'],
    zh: 'PróbaZH Hangtan 2.', forras: 'PróbaZH Hangtan 2. (tanári megoldás); 9-Hangtan, 21. dia' },

  { id: '9-ny03', t: '9', tip: 'ny', q: 'Mi határozza meg egy hangszeren megszólaló hang hangszínét?',
    v: 'Az alaphang mellett kialakuló <b>felhangok frekvencia- és intenzitáseloszlása</b>, vagyis a hang rezgési spektruma. A zenei hang egy $f$ frekvenciájú alaphangból és a $2f, 3f, \\dots$ harmonikus felhangokból áll.',
    kulcs: ['A felhangok', 'Azok frekvencia- és intenzitáseloszlása (spektrum)', 'Az alaphang mellett'],
    zh: 'PróbaZH Hangtan 3.', forras: 'PróbaZH Hangtan 3. (tanári megoldás); 9-Hangtan, 9. dia' },

  { id: '9-ny04', t: '9', tip: 'ny', q: 'Mit tekintünk hallásküszöbnek és fájdalomküszöbnek?',
    v: 'A hallható hangok <b>intenzitástartományának alsó és felső határát</b>. Hallásküszöb: $I_0 = 10^{-12}\\,\\mathrm{W/m^2}$, ez 0 dB. Fájdalomküszöb: $I = 10\\,\\mathrm{W/m^2}$, ez 130 dB.',
    kulcs: ['Hallásküszöb: az intenzitástartomány alsó határa', 'Fájdalomküszöb: a felső határa', '(Értékek: $10^{-12}\\,\\mathrm{W/m^2}$ = 0 dB, $10\\,\\mathrm{W/m^2}$ = 130 dB)'],
    zh: 'PróbaZH Hangtan 4.', forras: 'PróbaZH Hangtan 4. (tanári megoldás); 9-Hangtan, 36. dia' },

  { id: '9-ny05', t: '9', tip: 'ny', q: 'Mikor növekszik meg a hang frekvenciája: ha a hangforrás közeledik a megfigyelőhöz, vagy fordítva, a megfigyelő közeledik a forráshoz?',
    v: '<b>Mindkét esetben</b> növekszik. Közeledő megfigyelő: $f\' = f\\left(1 + \\frac{v_m}{c}\\right)$. Közeledő forrás: $f\' = \\frac{f}{1 - \\frac{v_f}{c}}$. Mindkettő nagyobb $f$-nél.',
    kulcs: ['Mindkét esetben nő', 'Közeledéskor az észlelt frekvencia mindig nagyobb'],
    zh: 'PróbaZH Hangtan 5.', forras: 'PróbaZH Hangtan 5. (tanári megoldás); 9-Hangtan, 29. és 31. dia' },

  { id: '9-ny06', t: '9', tip: 'ny', q: 'Mit tapasztalunk Doppler-effektus esetén?',
    v: 'Az <b>észlelt</b> hang frekvenciája magasabb vagy alacsonyabb lesz attól függően, hogy a hangforrás és az észlelő <b>közeledik</b> vagy <b>távolodik</b> egymástól. Közeledéskor magasabb, távolodáskor alacsonyabb. Puska: $f\' = f\\,\\frac{c + v_m}{c - v_f}$.',
    kulcs: ['Megváltozik az észlelt frekvencia', 'Közeledés: magasabb', 'Távolodás: alacsonyabb'],
    zh: 'MINTA vizsga 8.', forras: 'MINTA vizsga 8. (tanári megoldás); 9-Hangtan, 29–31. dia; Puska' },

  { id: '9-ny07', t: '9', tip: 'ny', q: 'Mi lehet a fizikai magyarázata annak, hogy azonos hangmagasságú hangok eltérő hangérzetet keltenek attól függően, hogy milyen hangszeren (pl. orgonán vagy harsonán) szólalnak meg, noha mindkettő sípos hangszer?',
    v: 'A hangszereken a hang magasságát meghatározó <b>alaphang</b> mellett a <b>felhangok</b> is megszólalnak. A hangérzetet (a hangszínt) a felhangok <b>relatív intenzitáseloszlása</b> határozza meg, és ez hangszerenként más.',
    kulcs: ['Az alaphang adja a hangmagasságot (ez azonos)', 'A felhangok is megszólalnak', 'A felhangok relatív intenzitáseloszlása más'],
    zh: 'MINTA vizsga 9.', forras: 'MINTA vizsga 9. (tanári megoldás); 9-Hangtan, 9. dia' },

  { id: '9-ny08', t: '9', tip: 'ny', q: 'Mi határozza meg egy kifeszített húr sajátfrekvenciáit?',
    v: 'A húron $\\lambda_n = \\frac{2l}{n}$ hullámhosszú állóhullámok alakulnak ki. A sajátfrekvenciák: $f_n = \\frac{n}{2l}\\sqrt{\\frac{F}{q\\rho}} = n\\cdot f_1$. Tehát a húr hossza ($l$), a feszítőerő ($F$), a keresztmetszet ($q$) és az anyag sűrűsége ($\\rho$) határozza meg. A felhangok az alaphang egész számú többszörösei.',
    kulcs: ['$f_n = \\frac{n}{2l}\\sqrt{\\frac{F}{q\\rho}}$', 'Hossz, feszítőerő, keresztmetszet, sűrűség', 'Felhangok: $f_n = n\\cdot f_1$'],
    forras: '9-Hangtan, 12–13. dia' },

  { id: '9-ny09', t: '9', tip: 'ny', q: 'Hogyan jönnek létre a hangforrások sajátrezgései? Mi a feltétele, hogy egy hangforrás jól szóljon?',
    v: 'Ha a rugalmas test egy helyén megzavarjuk az egyensúlyt, az innen kiinduló és a test határáról <b>visszaverődő hullámok interferenciájából állóhullámok</b> alakulnak ki. Ezek a sajátrezgések, frekvenciáik a <b>sajátfrekvenciák</b>. A hangforrásnak jó <b>hangsugárzónak</b> is kell lennie (a hangvilla például igen rossz hangsugárzó).',
    kulcs: ['Visszaverődő hullámok interferenciája', 'Állóhullámok → sajátfrekvenciák', 'Jó hangsugárzó kell'],
    forras: '9-Hangtan, 11. és 16. dia' },

  { id: '9-ny10', t: '9', tip: 'ny', q: 'Írja fel a nyitott és a zárt síp sajátfrekvenciáit! Miért mélyebb a zárt síp alaphangja?',
    v: 'Nyitott síp: $f_n = n\\cdot\\frac{c}{2l}$, minden egész felhang megszólal. Zárt síp: $f_n = (2n-1)\\cdot\\frac{c}{4l}$, csak páratlan felhangok. Azonos hossznál a zárt síp alaphangja $\\frac{c}{4l}$, a nyitotté $\\frac{c}{2l}$: a zárté fele akkora frekvencia, vagyis <b>egy oktávval mélyebb</b>.',
    kulcs: ['Nyitott: $f_n = n\\cdot\\frac{c}{2l}$', 'Zárt: $f_n = (2n-1)\\cdot\\frac{c}{4l}$', 'Zárt alaphang fele → egy oktávval mélyebb'],
    forras: '9-Hangtan, 21. dia' },

  { id: '9-ny11', t: '9', tip: 'ny', q: 'Mi a hangköz? Mi az oktáv?',
    v: 'A hangköz két hang frekvenciájának <b>aránya</b>: $\\frac{f_2}{f_1}$. Az oktáv a $\\frac{f_2}{f_1} = \\frac{2}{1}$ arányú hangköz. Az oktávnyira lévő hangok között nagyfokú hasonlóságot érzékelünk. A hallástartomány 10, a zenei tartomány 7, a beszéd 1 oktáv.',
    kulcs: ['Hangköz: $f_2/f_1$ (arány)', 'Oktáv: 2:1', 'Oktávnyi hangok hasonlónak hallatszanak'],
    forras: '9-Hangtan, 7. dia' },

  { id: '9-ny12', t: '9', tip: 'ny', q: 'Mitől függ a hangintenzitás? Írja fel az összefüggéseket!',
    v: 'A hangintenzitás az egységnyi felületen átáramló teljesítmény: $I = \\frac{P}{q}$ ($\\mathrm{W/m^2}$). A hangtér adataival: $I = \\bar\\varepsilon\\cdot c = \\frac{1}{2}\\rho_0 c\\,\\omega^2 A^2 = \\frac{1}{2}\\rho_0 c\\,v_{max}^2$. Tehát az amplitúdó és a frekvencia <b>négyzetével</b> arányos, és függ a közeg sűrűségétől és a hangsebességtől.',
    kulcs: ['$I = P/q$, $\\mathrm{W/m^2}$', '$I = \\frac{1}{2}\\rho_0 c\\,\\omega^2 A^2$', '$A^2$-tel és $f^2$-tel arányos'],
    forras: '9-Hangtan, 8., 35–36. dia' },

  { id: '9-ny13', t: '9', tip: 'ny', q: 'Mi a hangintenzitás-szint? Mekkora a hallásküszöbön és a fájdalomküszöbön?',
    v: '$n = 10\\cdot\\lg\\frac{I}{I_0}$, mértékegysége a decibel (dB), $I_0 = 10^{-12}\\,\\mathrm{W/m^2}$ a hallásküszöb. Hallásküszöbön $n_0 = 0\\,\\mathrm{dB}$, fájdalomküszöbön ($10\\,\\mathrm{W/m^2}$) $n_f = 130\\,\\mathrm{dB}$. Logaritmikus skála: +10 dB tízszeres intenzitás.',
    kulcs: ['$n = 10\\lg(I/I_0)$, dB', '$I_0 = 10^{-12}\\,\\mathrm{W/m^2}$', '0 dB és 130 dB'],
    forras: '9-Hangtan, 36. dia' },

  { id: '9-ny14', t: '9', tip: 'ny', q: 'Mi a phon? Hogyan definiáljuk a hangosságot (szubjektív hangerősséget)?',
    v: 'Ha egy tetszőleges frekvenciájú vagy összetételű hallható hang a hallás alapján éppolyan hangos, mint egy $I$ intenzitású <b>1000 Hz-es tisztahang</b>, akkor a hang phon-hangossága $H = 10\\cdot\\lg\\frac{I}{I_0}$, $I_0 = 10^{-12}\\,\\mathrm{W/m^2}$. Példák: hallásküszöb 0, suttogás 20, beszélgetés 50, utcazaj 70, repülőmotor 120 phon.',
    kulcs: ['Összehasonlítás 1000 Hz-es tisztahanggal', 'A hallás alapján azonos hangosság', '$H = 10\\lg(I/I_0)$, ahol $I$ az 1000 Hz-es hang intenzitása'],
    forras: '9-Hangtan, 38–39. dia' },

  { id: '9-ny15', t: '9', tip: 'ny', q: 'Magyarázza meg a Doppler-hatást külön arra az esetre, amikor a megfigyelő mozog, és arra, amikor a forrás mozog!',
    v: '<b>Megfigyelő mozog:</b> a forráshoz közeledő megfigyelő az időegység alatt nemcsak a forrás által kibocsátott rezgéseket fogja fel, hanem még annyit, amennyi a $v$ hosszú szakaszon van: $f\' = f\\left(1 \\pm \\frac{v_m}{c}\\right)$. <b>Forrás mozog:</b> a közeledő forrás előtt az azonos fázisban rezgő pontok távolsága (a hullámhossz) lecsökken, $\\lambda\' = \\lambda - v_fT$, így $f\' = \\frac{f}{1 \\mp \\frac{v_f}{c}}$.',
    kulcs: ['Megfigyelő: több rezgést fog fel, $f(1 \\pm v_m/c)$', 'Forrás: a hullámhossz változik, $\\lambda - v_fT$', 'Forrás: $f/(1 \\mp v_f/c)$'],
    forras: '9-Hangtan, 29. és 31. dia' },

  { id: '9-ny16', t: '9', tip: 'ny', q: 'Mikor halljuk a visszhangot az eredeti hangtól különválasztva? Miért éppen 17 m a legkisebb távolság?',
    v: 'Ha a visszhang és az eredeti hang között <b>legalább 0,1 s</b> telik el. A hang a falig és vissza megy, ez $2\\cdot 17\\,\\mathrm{m} = 34\\,\\mathrm{m}$, ezt $340\\,\\mathrm{m/s}$-mal éppen 0,1 s alatt teszi meg. Ezért legalább <b>17 m</b> kell a visszaverő felületig.',
    kulcs: ['Legalább 0,1 s késés', 'Legalább 17 m távolság', 'Oda-vissza út: 34 m'],
    forras: '9-Hangtan, 25. dia' },

  { id: '9-ny17', t: '9', tip: 'ny', q: 'Hogyan terjed a hang egy pontszerű forrásból, és mi történik vele határfelületeken?',
    v: 'Pontszerű forrásból homogén közegben <b>gömbhullámok</b> indulnak. Határfelületeken <b>visszaverődés</b> (visszhang, utózengés), <b>törés</b> (a terjedési sebesség megváltozása miatt, pl. CO₂-ben 260 m/s) és <b>elhajlás</b> (behatolás a geometriai árnyékba) lép fel. A hallható hang hullámhossza 17 m és 1,7 cm közé esik.',
    kulcs: ['Gömbhullámok', 'Visszaverődés, törés, elhajlás', 'Hullámhossz: 17 m – 1,7 cm'],
    forras: '9-Hangtan, 24–28. dia' },

  /* ───────────── Párbaj ───────────── */

  { id: '9-pb01', t: '9', tip: 'pb',
    a: ['Nyitott síp', 'Mindkét vége nyitott: két végén duzzadóhely.'],
    b: ['Zárt síp', 'Egyik vége zárt: ott csomópont, a nyitott végén duzzadóhely.'],
    s: [
      ['$f_n = n\\cdot\\frac{c}{2l}$', 'a'],
      ['$f_n = (2n-1)\\cdot\\frac{c}{4l}$', 'b'],
      ['Minden egész számú felhang megszólal: $2f_1, 3f_1, \\dots$', 'a'],
      ['Csak páratlan felhangok szólalnak meg: $3f_1, 5f_1, \\dots$', 'b', 'Az $(2n-1)$ szorzó mindig páratlan.'],
      ['Azonos hossznál ennek az alaphangja egy oktávval mélyebb', 'b', '$\\frac{c}{4l}$ fele a $\\frac{c}{2l}$-nek.'],
      ['Alaphangnál a hossza fél hullámhossz: $\\lambda_1 = 2l$', 'a'],
      ['Az állóhullám egyik végén csomópont, a másikon duzzadóhely', 'b', 'PróbaZH 2. tanári válasza.'],
      ['A 31 cm-es PróbaZH-síp: alaphang 548 Hz, első felhang 1096 Hz', 'a', 'Mindkét végén nyitott orgonasíp, $f_2 = 2f_1$.'],
      ['A fal előtti hangszóró esete hasonló: a falnál csomópont, a hangszórónál duzzadóhely', 'b', 'GYF 2–3. tanári ábrája.']
    ],
    forras: '9-Hangtan, 21. dia; PróbaZH Hangtan 2. és 6. (tanári megoldás); Hangtan GYF 2–3. (tanári megoldás)' },

  { id: '9-pb02', t: '9', tip: 'pb',
    a: ['Mozgó megfigyelő', 'A forrás nyugszik, a megfigyelő mozog.'],
    b: ['Mozgó forrás', 'A forrás mozog, a megfigyelő nyugszik.'],
    s: [
      ['$f\' = f\\left(1 \\pm \\frac{v_m}{c}\\right)$', 'a'],
      ['$f\' = \\frac{f}{1 \\mp \\frac{v_f}{c}}$', 'b'],
      ['Időegység alatt több (vagy kevesebb) rezgést fog fel, a hullámhossz a közegben nem változik', 'a'],
      ['Az azonos fázisban rezgő pontok távolsága változik: $\\lambda\' = \\lambda - v_fT$', 'b'],
      ['Diás feladat: 400 Hz, 20 m/s közeledés → ≈ 423,5 Hz', 'a', 'Saját számolás: $400(1 + 20/340)$.'],
      ['Diás feladat: 400 Hz, 20 m/s közeledés → 425 Hz és 0,8 m hullámhossz', 'b', 'Saját számolás: $400/(1 - 20/340)$.'],
      ['A puska általános képletében a számlálóban szerepel: $c + v_m$', 'a'],
      ['A puska általános képletében a nevezőben szerepel: $c - v_f$', 'b'],
      ['A PróbaZH sípoló vonata a kereszteződésben álló megfigyelő mellett', 'b', 'A vonat (forrás) mozog, a megfigyelő áll.']
    ],
    forras: '9-Hangtan, 29–32. dia; Puska; PróbaZH Hangtan 8. (tanári megoldás)' },

  { id: '9-pb03', t: '9', tip: 'pb',
    a: ['Hangintenzitás-szint (dB)', 'Objektív: $n = 10\\lg\\frac{I}{I_0}$ a mért intenzitásból.'],
    b: ['Hangosság (phon)', 'Szubjektív hangerősség: összehasonlítás egy 1000 Hz-es tisztahanggal.'],
    s: [
      ['Logaritmikus skála, mértékegysége a decibel', 'a'],
      ['Suttogás: 20, normális beszélgetés: 50', 'b'],
      ['Közvetlenül a hang saját intenzitásából számoljuk, a hallás megítélése nélkül', 'a'],
      ['A hallás alapján ítéljük meg, melyik 1000 Hz-es tisztahanggal egyforma hangos', 'b'],
      ['Repülőmotor 3 m-ről: 120', 'b'],
      ['Nagyvárosi utca zaja: 70', 'b'],
      ['Diás feladat: 10 m-re 90 ilyen egység, ebből a forrás teljesítménye számolható', 'a', 'A 37. dia „hangintenzitás szintet” ad meg.'],
      ['Két hang együttes értékéhez az intenzitásokat adjuk össze, majd visszaváltunk', 'a', 'MINTA vizsga 14.: 60 dB és 50 dB → 60,4 dB.']
    ],
    forras: '9-Hangtan, 36–39. dia; MINTA vizsga 14. (tanári megoldás)' },

  { id: '9-pb04', t: '9', tip: 'pb',
    a: ['Hangmagasság', 'Objektív mértéke a frekvencia (az alaphangé).'],
    b: ['Hangszín', 'A felhangok frekvenciája és viszonylagos erőssége (a spektrum) szabja meg.'],
    s: [
      ['A magasabb hangnak nagyobb rezgési frekvencia felel meg', 'a'],
      ['Ebben különbözik az orgonán és a harsonán megszólaló, azonos magasságú hang', 'b', 'MINTA vizsga 9.'],
      ['Az alaphang határozza meg', 'a'],
      ['A hang rezgési spektruma szabja meg', 'b'],
      ['Két hang viszonyát a hangköz, $f_2/f_1$ adja meg', 'a'],
      ['A $2f, 3f, \\dots$ harmonikus felhangok relatív intenzitása', 'b'],
      ['Az oktávnyira lévő (2:1 arányú) hangok nagyon hasonlónak hallatszanak', 'a', '7. dia: a zenei hangok viszonylagos magassága.'],
      ['PróbaZH 3.: „Mi határozza meg egy hangszeren megszólaló hang …?”', 'b']
    ],
    forras: '9-Hangtan, 6., 7., 9. dia; PróbaZH Hangtan 3.; MINTA vizsga 9. (tanári megoldás)' }
]);
