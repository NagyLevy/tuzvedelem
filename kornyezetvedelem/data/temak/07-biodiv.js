/* 7. A biodiverzitás védelme — forrás: 06_A biodiverzitás védelme.pptx (39 dia, Füzi Tamás), jegyzet: _munka/jegyzet/06_A biodiverzitás védelme.md; tanár: a felvételen nem esett róla szó */
KV.add({
  tema: { id: 'biodiv', no: 7, title: 'A biodiverzitás védelme', short: 'Biodiverzitás', g: '🦋', c: '#bf5af2',
    lead: 'Mi a biodiverzitás és miért fontos, mi fenyegeti (5 fő csoport), és hogyan védjük: a természetvédelem története, az EU 2030-as stratégiája, a vállalatok és az oktatás szerepe.',
    w: 1,
    tanar: [
      { s: 'A felvételen erről nem esett szó — alapfogalmak elegendők.' }
    ] },

  lecke: { id: 'biodiv', perc: 7,
    egyMondat: 'A <b>biodiverzitás</b> az <b>ökoszisztémák, fajok és gének változatossága</b>; ingyen „szolgáltat” nekünk (beporzás, tiszta víz és levegő, klímaszabályozás), de az <b>5 fő veszély</b> (területhasználat, túlzott kiaknázás, szennyezés, éghajlatváltozás, idegenhonos fajok) miatt gyorsan fogy — ezért az EU 2030-ig <b>30% védett / 10% szigorúan védett</b> területet és <b>3 milliárd új fát</b> tűzött ki.',
    kartyak: [
      { k: 'történet', cim: 'Hogyan jutottunk el a természetvédelemig?',
        html: '<ul><li><b>Eredendő természetszemlélet</b> (törzsi közösségek, ősi vallások): csodálat, tisztelet.</li><li>Később a természet <b>kiaknázható nyersanyagforrás</b> lett: kizsákmányolás.</li><li><b>Ipari forradalom:</b> a <b>bioszféra helyett a technoszféra</b> került a középpontba, az ember eltávolodott a környezettől.</li><li>Első rezervátum: <b>Lengyelország, 1564</b>. Első nemzeti park a világon: <b>Yellowstone, 1872</b>. Első európai NP: <b>Abisko (Svédország), 1909</b>.</li><li><b>IUCN</b> (Nemzetközi Természetvédelmi Unió): <b>1948</b>.</li></ul>',
        hasonlat: 'Tisztelet → kizsákmányolás → gépek a középpontban: mint amikor egy kertet előbb csodálunk, aztán kifosztunk, végül le is betonozunk.' },
      { k: 'történet', cim: 'WWF és Római Klub',
        html: '<ul><li><b>WWF — Természetvédelmi Világalap (1961).</b> Célkitűzései: a <b>biodiverzitás megőrzése</b>, a <b>természeti erőforrások védelme</b>, a <b>környezetszennyezés megszüntetése</b>.</li><li>A <b>80-as évekre</b> világos lett: a környezetrombolás nem regionális, hanem <b>globális</b>; a károk sokszor csak hosszú idő alatt számolhatók fel; természeti, gazdasági és szociális elemei vannak; <b>komplex</b> megközelítés kell.</li><li><b>Néma tavasz</b> (Rachel Carson, <b>1962</b>): a modern környezetvédelem és a környezeti nevelés kezdete.</li><li><b>Római Klub (1968)</b>, Meadows-féle világmodellek. Célja: <b>globális szemléletű, holisztikus, politikai ciklusokon átívelő</b> gondolkodás. Első jelentése: <b>A növekedés határai (1972)</b>.</li></ul>' },
      { k: 'hazai', cim: 'A természetvédelem hazai története',
        html: '<ul><li><b>1565:</b> Garam menti erdőrendtartás (rézbányák környéke).</li><li><b>1879: Erdőtörvény</b> — a 19. század legfontosabb természetvédelmi rendelkezése.</li><li><b>1902:</b> Madarak és Fák Napja. <b>1935:</b> az első természetvédelmi törvény.</li><li><b>1939:</b> első védett terület (debreceni Nagyerdő, szegedi Fehér-tó, pécsi Istenkútja).</li><li>50-es évek: nagyüzemi mezőgazdaság → <b>kedvezőtlen</b> folyamatok (természetátalakítás, idegenhonos fajok telepítése).</li><li><b>1952:</b> első tájvédelmi körzet (Tihanyi-félsziget). <b>1973:</b> első nemzeti park (<b>Hortobágy</b>). <b>1987:</b> Környezetvédelmi és Vízügyi Minisztérium. <b>1996. évi LIII. törvény.</b></li></ul>',
        hasonlat: 'Sorrend-segítség: védett terület (1939) → tájvédelmi körzet (1952) → nemzeti park (1973): egyre nagyobb, egyre szigorúbb kategória jön létre először.' },
      { k: 'fogalom', cim: 'Mi a biodiverzitás?',
        html: '<ul><li><b>1. definíció:</b> az <b>ökoszisztémák</b> (természeti tőke), a <b>fajok</b> és a <b>gének</b> változatossága világszerte vagy egy bizonyos élőhelyen.</li><li>Vagyis <b>3 szintje</b>: ökoszisztéma — faj — gén.</li><li><b>2. definíció:</b> a Földön élő <b>több milliárd egyedi élő szervezet összessége</b> és a közöttük létrejövő <b>interakciók</b> együttese.</li><li>Kritikus az <b>ökoszisztéma-szolgáltatásokhoz</b> (amit a természet nyújt): beporzás, klímaszabályozás, árvízvédelem, a talaj termékenysége, élelmiszerek, üzemanyagok, rostok, gyógyszerek előállítása.</li></ul>',
        hasonlat: 'Mint egy könyvtár: a gének a betűk, a fajok a könyvek, az ökoszisztémák a polcok és termek. Ha betűk tűnnek el, a könyvek is olvashatatlanok lesznek.' },
      { k: 'miért', cim: 'Miért fontos?',
        html: '<ul><li>Tiszta levegő, friss víz, jó talaj, a haszonnövények <b>beporzása</b>; segít az éghajlatváltozás elleni küzdelemben és csökkenti a természeti veszélyeket.</li><li>Hanyatlása a <b>társadalomra, a gazdaságra és az egészségre</b> is kihat.</li><li>A Világgazdasági Fórum szerint a globális <b>GDP közel fele</b> a természettől függ.</li><li>A stratégia <b>3 oka</b>: <b>népegészségügyi</b> (ellenálló képesség), <b>gazdasági</b> (élelmiszer-, gyógyszer-, építőipar, biztosítás, munkahelyteremtés — Natura 2000: +500 000 munkahely), <b>élelmezésbiztonsági</b> (az élelmiszernövények <b>75%-a rovarporzású</b>, változatos étrend).</li></ul>' },
      { k: 'probléma', cim: 'Mi a probléma? (tények)',
        html: '<ul><li>A társadalom tudatossága a biodiverzitás fontosságáról <b>rendkívül alacsony</b>; a rövid távú gazdasági érdek dominál.</li><li>A fajok ma <b>1000–10 000-szer gyorsabban</b> halnak ki, mint a természetes háttérkihalás.</li><li>A mezőgazdaság kezdete óta <b>40%-kal</b> zsugorodott az erdők területe; a trópusi erdők felét megsemmisítettük.</li><li>A korallzátonyok fele elpusztult, a mangroveerdők közel 50%-át kiirtottuk, a tengeri halfajok kétharmadát túlhalásztuk.</li><li>Kb. <b>1 millió faj</b> van kitéve a kihalás veszélyének.</li><li>Európa magas fogyasztása (importja) miatt a hatásunk <b>túlnyúlik a kontinensen</b>.</li></ul>' },
      { k: 'okok', cim: 'A pusztulás okai és az 5 fő veszély',
        html: '<ul><li><b>Mezőgazdaság:</b> a FAO szerint a globális erdőirtás <b>legalább 50%-a</b> (olajpálma, szója); Európában 15–20%.</li><li><b>Urbanizáció:</b> globálisan a <b>3. ok</b> (kicsit több mint 6%), de <b>Európában a fő ok</b>.</li><li>Fakészletek túlzott kiaknázása (főleg energetikai célból), <b>klímaváltozás (egyszerre ok és következmény)</b>, megnövekedett fogyasztás, bányászat.</li><li><b>Az 5 fő csoport:</b> 1. szárazföldi és tengeri <b>területhasználat változása</b>, 2. a természet <b>túlzott kiaknázása</b>, 3. <b>szennyezés</b>, 4. <b>éghajlatváltozás</b>, 5. <b>idegenhonos fajok</b> elterjedése.</li></ul>',
        hasonlat: 'Az 5 fő veszély: „Terület, Kiaknázás, Szennyezés, Klíma, Idegen” — T-K-SZ-K-I.' },
      { k: 'EU 2030', cim: 'Az EU stratégiája: megoldás a veszélyekre',
        html: '<ul><li><b>Területhasználat:</b> 2030-ig a tagállamok területének <b>30%-a védett, 10%-a szigorúan védett</b> (megelőzés, tagállami feladat).</li><li><b>Túlzott kiaknázás:</b> talajvédelmi stratégia (pihentetés, több szerves anyag), <b>növényvédő szerek −50%</b>, <b>műtrágya −20%</b>, a biogazdaságok aránya <b>25%</b>.</li><li><b>Szennyezés és éghajlatváltozás:</b> <b>3 milliárd új fa</b>, városzöldítés, az erdők szénmegkötő képességének fokozása.</li><li><b>Idegenhonos fajok:</b> visszaszorításuk, az őshonos fajok megőrzése; <b>ökológiai folyosók</b> a genetikai izoláció ellen; halászatban <b>maximális fenntartható hozam</b>; édesvízi élőhelyek védelme.</li></ul>' },
      { k: 'EU 2030', cim: 'Őshonos fajok, gazdálkodók, globális szerep',
        html: '<ul><li>Az őshonos fajok védelme <b>nem csupán állatbaráti kötelesség</b>: genetikai sokféleségük az <b>egészséges étrend</b> alapja.</li><li>Tengeren: <b>zéró tolerancia</b> az illegális tevékenységgel szemben.</li><li><b>Gazdálkodók érdekei:</b> fenntartható vállalatirányítás, környezetbarát adóztatás, <b>felhasználó fizet, szennyező fizet</b>, kutatások támogatása.</li><li><b>Globális szerepvállalás:</b> EU-n kívüli tengerek és vadvilág védelme, kereskedelmi szabályok (<b>elefántcsont</b>), támogatás a fejlődő országoknak.</li><li>Pozitív példák: EU (stratégia), <b>Costa Rica</b> (területe több mint 25%-a védett), Ausztrália (Nagy-korallzátony), Norvégia.</li></ul>' },
      { k: 'megoldások', cim: 'Vállalatok és oktatás',
        html: '<ul><li><b>Vállalati megoldások (7):</b> fenntartható beszerzés, zöld infrastruktúra (zöld tetők, falak, parkok, méhlegelők), körforgásos gazdaság, helyi források, fenntartható termékek és csomagolások, energiahatékonyság (LED), partnerségek.</li><li>Példák: Unilever, IKEA (a WWF-fel), Nestlé, Google.</li><li><b>Az oktatás szerepe (5):</b> tudatosság növelése, felelősségtudat kialakítása, készségek fejlesztése, közösségi összefogás erősítése, hosszú távú gondolkodás.</li><li>Feltétele: <b>önbecsülés</b> és mások iránti <b>szeretet és törődés</b>.</li></ul>' }
    ],
    szamok: [
      { v: '1872', l: 'Yellowstone — a világ első nemzeti parkja' },
      { v: '1961', l: 'WWF (Természetvédelmi Világalap)' },
      { v: '1968', l: 'Római Klub; első jelentése <b>A növekedés határai</b> (1972)' },
      { v: '1973', l: 'Hortobágyi NP — az első hazai nemzeti park' },
      { v: '5', l: 'fő csoportba sorolják a biodiverzitást fenyegető tényezőket' },
      { v: '30% / 10%', l: 'védett / <b>szigorúan</b> védett terület 2030-ig (EU)' },
      { v: '3 milliárd', l: 'új fa 2030-ig (EU)' },
      { v: '−50% / −20%', l: 'növényvédő szer kockázata / műtrágya 2030-ig' },
      { v: '75%', l: 'az élelmiszernövények ennyi százalékát rovarok porozzák be' }
    ],
    csapdak: [
      '<b>30% védett, 10% szigorúan védett</b> — nem fordítva. Ugyanígy: <b>növényvédő szer −50%, műtrágya −20%</b>.',
      'Erdőirtás: globálisan a <b>mezőgazdaság</b> a fő ok (legalább 50%), az urbanizáció csak a 3. (~6%) — de <b>Európában az urbanizáció a fő ok</b>.',
      'A <b>klímaváltozás egyszerre ok és következmény</b> — a dia így írja.',
      'A <b>Néma tavasz</b> Rachel Carson könyve (1962); a Római Klub első jelentése <b>A növekedés határai</b> (1972). Ne cseréld fel.',
      'Az első <b>európai</b> nemzeti park Abisko (Svédország, 1909); Hortobágy (1973) az első <b>magyar</b>.',
      'Kihalási ütem: a dia 16 szerint <b>óránként 1 faj</b>, a dia 23 szerint <b>naponta közel 200 faj</b> — a kettő nem egyezik (1/óra ≈ 24/nap). Elég annyit tudni: a kihalás ma <b>sokszorosa</b> a természetes háttérkihalásnak.',
      'Erdővesztés: a dia 16 szerint 1990–2020 között <b>420 millió ha</b>, a dia 37 (FAO) szerint 1990 óta <b>178 millió ha</b>. Valószínűleg bruttó (csak irtás) és nettó (telepítéssel együtt) adat — ezt a diák nem magyarázzák.',
      'A Csendes-óceáni szemétsziget mérete itt (dia 38) 700 000–1,5 millió km², a hulladékos előadásban más szám szerepel — konkrét számot ne tanulj, csak hogy hatalmas.'
    ],
    mini: [ 'bi-ih01', 'bi-fel01', 'bi-kk01' ]
  },

  anim: [
    { cim: 'Az ember és a természet: négy szakasz', tipus: 'lanc',
      intro: 'A dia így írja le, hogyan jutott el az emberiség a természetvédelem gondolatáig.',
      lepesek: [
        { t: 'Eredendő szemlélet', s: 'csodálat, tisztelet', c: 'A törzsi közösségekben és az ősi vallásokban az ember <b>„természetből fakadó”</b> szemlélete figyelhető meg: <b>csodálat és tisztelet</b>.' },
        { t: 'Kizsákmányolás', s: 'nyersanyagforrás', c: 'Később a természetet egyre többen <b>kiaknázható nyersanyagforrásnak</b> tekintik.' },
        { t: 'Ipari forradalom', s: 'technoszféra a középpontban', c: 'A <b>bioszféra helyett a technoszféra</b> kerül a középpontba, az ember eltávolodik a környezettől. Jönnek a füstös városok és a légszennyezés.' },
        { t: 'Intézményes védelem', s: 'rezervátumok, nemzeti parkok', c: 'Megjelennek a védett területek: első rezervátum <b>1564</b> (Lengyelország), első nemzeti park <b>1872</b> (Yellowstone), majd <b>IUCN (1948)</b> és <b>WWF (1961)</b>.' },
        { t: 'Környezeti informálódás', s: 'a baj globális', c: '<b>Néma tavasz (1962)</b>, <b>Római Klub (1968)</b>; a <b>80-as évekre</b> világos: a környezetrombolás <b>globális</b>, hosszú távú és komplex probléma.' }
      ] },
    { cim: 'Az 5 fő veszély és az EU válasza', tipus: 'nyil',
      intro: 'A stratégia minden fő veszélyre ad egy megoldást (a szennyezést és a klímaváltozást együtt kezeli).',
      lepesek: [
        { from: 'Területhasználat változása', via: 'megelőzés, tagállami feladat', t: '30% védett, 10% szigorúan védett', s: '2030-ig', c: 'A szárazföldi és tengeri területek <b>30%-át védetté</b>, <b>10%-át szigorúan védetté</b> kell nyilvánítani.' },
        { from: 'Túlzott kiaknázás', via: 'talajvédelmi stratégia', t: 'Kevesebb vegyszer, több biogazdaság', s: 'szer −50%, műtrágya −20%, bio 25%', c: 'A megromlott talajokat <b>pihentetéssel, szerves anyaggal</b> állítják helyre; a növényvédő szerek kockázata <b>−50%</b>, a műtrágya <b>−20%</b>, a biogazdaságok aránya <b>25%</b> legyen.' },
        { from: 'Szennyezés + éghajlatváltozás', via: 'szénmegkötés', t: '3 milliárd új fa', s: 'városzöldítés, jobb erdők', c: '<b>3 milliárd új fa</b> 2030-ig, városzöldítés; nemcsak több, hanem <b>jobb minőségű</b> erdő kell, mert az több szenet köt meg.' },
        { from: 'Idegenhonos fajok', via: 'az őshonos fajok védelme', t: 'Ökológiai folyosók', s: 'a genetikai izoláció ellen', c: 'Az idegenhonos fajokat vissza kell szorítani, az őshonosakat megőrizni; a szárazföldön <b>ökológiai folyosók</b> kötik össze az élőhelyeket.' },
        { from: 'Tengeri ökoszisztéma', via: 'halászat', t: 'Maximális fenntartható hozam', s: 'zéró tolerancia az illegális halászatra', c: 'Annyit halásznak, hogy a <b>halászok is megéljenek</b>, és a <b>biodiverzitás is fennmaradjon</b>.' }
      ] }
  ],

  parbaj: [
    { id: 'bi-pb01', t: 'biodiv', a: ['WWF (Természetvédelmi Világalap)', '1961; biodiverzitás, természeti erőforrások, szennyezés megszüntetése'], b: ['Római Klub', '1968; globális, holisztikus gondolkodás; A növekedés határai (1972)'],
      s: [
        ['Célkitűzése a biodiverzitás megőrzése.', 'a', 'A WWF célkitűzései: biodiverzitás megőrzése, természeti erőforrások védelme, környezetszennyezés megszüntetése.'],
        ['Első jelentése A növekedés határai címmel jelent meg (1972).', 'b', 'Ez a Római Klub első jelentése.'],
        ['Politikai ciklusokon átívelő gondolkodás kialakítását tűzte ki célul.', 'b', 'A Római Klub célja globális, holisztikus, politikai ciklusokon átívelő gondolkodás.'],
        ['A környezetszennyezés megszüntetése is a célkitűzései között szerepel.', 'a', 'A dia a WWF céljai között sorolja fel.'],
        ['A Meadows-féle világmodellek kapcsolódnak hozzá.', 'b', 'A dia a Római Klub mellett említi a Meadows-féle világmodelleket.'],
        ['Az 1960-as években jött létre.', 'm', 'WWF: 1961, Római Klub: 1968.'],
        ['Az IKEA vele együttműködve dolgozik a fenntartható erdőgazdálkodásért.', 'a', 'A vállalati példák között az IKEA a WWF-fel dolgozik együtt.'],
        ['Ő adta ki a Néma tavasz című könyvet.', 'n', 'A Néma tavasz Rachel Carson könyve (1962).'],
        ['Ő alapította a világ első nemzeti parkját.', 'n', 'Yellowstone 1872-ben alakult, jóval mindkettő előtt.']
      ] },
    { id: 'bi-pb02', t: 'biodiv', a: ['Mezőgazdaság', 'az erdőirtás oka: globálisan legalább 50%, Európában 15–20%'], b: ['Urbanizáció', 'az erdőirtás oka: globálisan a 3. (kb. 6%), Európában a fő ok'],
      s: [
        ['A FAO szerint a globális erdőirtás legalább feléért felelős.', 'a', 'A mezőgazdaság, főleg az olajpálma- és szójatermesztés miatt.'],
        ['Európában ez az erdőirtás fő oka.', 'b', 'A dia szerint Európában az urbanizáció a fő ok.'],
        ['Ide tartoznak az építkezések és az utak bővítése.', 'b', 'Városi és infrastrukturális fejlesztések = urbanizáció.'],
        ['Ezen belül az állattartás közel 40%-ért felelős.', 'a', 'A dia a mezőgazdaságon belül említi az állattartást.'],
        ['Globálisan az erdőirtás harmadik legfőbb oka.', 'b', 'Az urbanizáció kicsit több mint 6%-kal a 3. ok.'],
        ['A dia az erdőpusztulás okai között sorolja fel.', 'm', 'Mindkettő szerepel a „Pusztulás okai” dián.'],
        ['Egyszerre ok és következmény.', 'n', 'Ezt a dia a klímaváltozásról írja.'],
        ['Főként energetikai célból történik.', 'n', 'Ez a fakészletek túlzott kiaknázása.']
      ] },
    { id: 'bi-pb03', t: 'biodiv', a: ['Őshonos fajok', 'az EU célja: megőrzésük'], b: ['Idegenhonos fajok', 'az EU célja: visszaszorításuk'],
      s: [
        ['Az EU stratégiája a megőrzésüket tűzi ki célul.', 'a', 'Az őshonos fajokat meg kell őrizni.'],
        ['Az EU stratégiája a visszaszorításukat tűzi ki célul.', 'b', 'Az idegenhonos fajokat vissza kell szorítani.'],
        ['Elterjedésük a biodiverzitást fenyegető 5 fő csoport egyike.', 'b', 'Az ötödik fő veszély az idegenhonos fajok elterjedése.'],
        ['Az ő védelmükre kell ökológiai folyosókat létrehozni a szárazföldön.', 'a', 'A folyosók a genetikai izolációt akadályozzák meg.'],
        ['Genetikai sokféleségük hozzájárul az egészséges étrendhez.', 'a', 'Az őshonosan tenyésztett és termesztett fajokról írja ezt a dia.'],
        ['Az 50-es években a nagyüzemi mezőgazdaság mellett telepítették őket Magyarországon.', 'b', 'A dia az 50-es évek kedvezőtlen folyamatai között említi az idegenhonos fajok telepítését.'],
        ['A stratégia szárazföldön, tengeren és édesvízen is foglalkozik velük.', 'm', 'Visszaszorítás és megőrzés: mindhárom közegben.'],
        ['Védelmük csupán állatbaráti kötelesség.', 'n', 'A dia szerint az őshonos fajok védelme NEM csupán állatbaráti kötelesség, az egészséges emberi élethez is kell; az idegenhonos fajokat pedig nem védeni, hanem visszaszorítani kell.']
      ] },
    { id: 'bi-pb04', t: 'biodiv', a: ['Vállalati megoldás', 'amit egy cég tehet (7 elem)'], b: ['Az oktatás szerepe', 'amit az oktatás ad (5 elem)'],
      s: [
        ['Zöld infrastruktúra (zöld tetők, méhlegelők).', 'a', 'A vállalati megoldások egyike.'],
        ['Felelősségtudat kialakítása.', 'b', 'Az oktatás szerepei közé tartozik.'],
        ['Helyi források használata a szállítási távolság csökkentésére.', 'a', 'Vállalati megoldás.'],
        ['Hosszú távú gondolkodás: a jelen döntései hatnak a jövő generációira.', 'b', 'Az oktatás szerepe.'],
        ['Energiahatékonyság, például LED-világítás.', 'a', 'Vállalati megoldás.'],
        ['Közösségi összefogás erősítése.', 'b', 'Az oktatás megérteti, hogy közösen kell cselekedni.'],
        ['Partnerség helyi környezetvédelmi szervezetekkel.', 'a', 'Vállalati megoldás (partnerségek).'],
        ['A dia szerint a biodiverzitás védelmét szolgálja.', 'm', 'Mindkét lista a biodiverzitás védelméről szól.'],
        ['Környezetbarát adóztatás ösztönzése.', 'n', 'Ez az EU-stratégia „gazdálkodók érdekei” pontja, nem vállalati megoldás és nem az oktatás szerepe.']
      ] }
  ],

  feladat: [
    // ---------- igaz-hamis ----------
    { id: 'bi-ih01', t: 'biodiv', tip: 'ih', q: 'A biodiverzitás az ökoszisztémák, a fajok és a gének változatossága világszerte vagy egy bizonyos élőhelyen.', a: true,
      x: 'Így szól a dia definíciója: három szint — ökoszisztéma, faj, gén.', f: 'dia 11' },
    { id: 'bi-ih02', t: 'biodiv', tip: 'ih', q: 'A biodiverzitás fogalma csak a fajok sokféleségét jelenti, az ökoszisztémák és a gének változatosságát nem.', a: false,
      x: 'A dia szerint az ökoszisztémák (természeti tőke), a fajok ÉS a gének változatossága is beletartozik.', f: 'dia 11' },
    { id: 'bi-ih03', t: 'biodiv', tip: 'ih', q: 'A beporzás, a klímaszabályozás és az árvízvédelem ökoszisztéma-szolgáltatások, amelyekhez a biodiverzitás kritikus fontosságú.', a: true,
      x: 'A dia még a talaj termékenységét és az élelmiszerek, üzemanyagok, rostok, gyógyszerek előállítását sorolja ide.', f: 'dia 11' },
    { id: 'bi-ih04', t: 'biodiv', tip: 'ih', q: 'A biodiverzitást fenyegető tényezőket öt fő csoportba soroljuk.', a: true,
      x: 'Területhasználat változása, túlzott kiaknázás, szennyezés, éghajlatváltozás, idegenhonos fajok elterjedése.', f: 'dia 24' },
    { id: 'bi-ih05', t: 'biodiv', tip: 'ih', q: 'Az idegenhonos fajok elterjedése nem tartozik a biodiverzitást fenyegető öt fő csoport közé.', a: false,
      x: 'Az idegenhonos fajok elterjedése az öt fő csoport egyike.', f: 'dia 28' },
    { id: 'bi-ih06', t: 'biodiv', tip: 'ih', q: 'A dia szerint az éghajlatváltozás a biodiverzitás pusztulásának egyszerre oka és következménye.', a: true,
      x: 'A „Pusztulás okai” dia szó szerint így írja.', f: 'dia 21' },
    { id: 'bi-ih07', t: 'biodiv', tip: 'ih', q: 'A FAO szerint a globális erdőirtás legalább 50%-át az urbanizáció okozza.', a: false,
      x: 'A mezőgazdaság okozza (főleg olajpálma és szója). Az urbanizáció globálisan csak a 3. ok, kicsit több mint 6%.', f: 'dia 21' },
    { id: 'bi-ih08', t: 'biodiv', tip: 'ih', q: 'Európában az urbanizáció az erdőirtás fő oka.', a: true,
      x: 'Globálisan a 3. ok, de a dia szerint Európában a fő ok. (A mezőgazdaság Európában 15–20%.)', f: 'dia 21' },
    { id: 'bi-ih09', t: 'biodiv', tip: 'ih', q: 'Az EU stratégiája szerint 2030-ig a tagállamok területének 10%-át kell védetté, 30%-át szigorúan védetté nyilvánítani.', a: false,
      x: 'Fordítva: 30% védett és 10% szigorúan védett terület.', f: 'dia 25' },
    { id: 'bi-ih10', t: 'biodiv', tip: 'ih', q: 'Az EU biodiverzitás-stratégiája 2030-ig 3 milliárd új fa ültetését tűzte ki célul.', a: true,
      x: 'Emellett az erdők minőségét is javítani kell, mert az növeli a szénmegkötő képességet.', f: 'dia 25' },
    { id: 'bi-ih11', t: 'biodiv', tip: 'ih', q: 'Az EU stratégiája szerint 2030-ig a műtrágyahasználatot 50%-kal, a növényvédő szerekből eredő kockázatot 20%-kal kell csökkenteni.', a: false,
      x: 'Fordítva: a növényvédő szerek kockázata −50%, a műtrágyahasználat −20%.', f: 'dia 25' },
    { id: 'bi-ih12', t: 'biodiv', tip: 'ih', q: 'Az őshonos fajok védelmében a szárazföldön ökológiai folyosókat kell létrehozni, hogy elkerüljük a genetikai izolációt.', a: true,
      x: 'Így szerepel az EU-stratégia dián.', f: 'dia 26' },
    { id: 'bi-ih13', t: 'biodiv', tip: 'ih', q: 'Az EU stratégiája szerint a halászatban a lehető legnagyobb fogásra kell törekedni, hogy az ágazat versenyképes maradjon.', a: false,
      x: 'A maximális FENNTARTHATÓ hozamra kell törekedni: a halászok is megéljenek, és a biodiverzitás is fennmaradjon.', f: 'dia 26' },
    { id: 'bi-ih14', t: 'biodiv', tip: 'ih', q: 'A dia szerint az őshonos fajok védelme elsősorban állatbaráti kötelesség, az emberi egészséghez nincs köze.', a: false,
      x: 'Nem csupán állatbaráti kötelesség: genetikai sokféleségük az egészséges étrendhez, az egészséges emberi élethez is kell.', f: 'dia 26' },
    { id: 'bi-ih15', t: 'biodiv', tip: 'ih', q: 'A napjainkban termesztett élelmiszernövények 75%-át rovarok porozzák be.', a: true,
      x: 'Ezért a biodiverzitás az élelmezésbiztonság szempontjából is nélkülözhetetlen.', f: 'dia 24' },
    { id: 'bi-ih16', t: 'biodiv', tip: 'ih', q: 'A világ első nemzeti parkja a Yellowstone Nemzeti Park volt (1872).', a: true,
      x: 'Az első európai nemzeti park Abisko (Svédország, 1909).', f: 'dia 4' },
    { id: 'bi-ih17', t: 'biodiv', tip: 'ih', q: 'Az első európai nemzeti parkot Magyarországon, a Hortobágyon alapították.', a: false,
      x: 'Az első európai NP Abisko (Svédország, 1909). A Hortobágyi NP (1973) az első magyar nemzeti park.', f: 'dia 4' },
    { id: 'bi-ih18', t: 'biodiv', tip: 'ih', q: 'A WWF célkitűzései: a biodiverzitás megőrzése, a természeti erőforrások védelme és a környezetszennyezés megszüntetése.', a: true,
      x: 'A Természetvédelmi Világalap (WWF) 1961-ben alakult; ez a három célja szerepel a dián.', f: 'dia 4' },
    { id: 'bi-ih19', t: 'biodiv', tip: 'ih', q: 'A Római Klub első jelentése a Néma tavasz volt.', a: false,
      x: 'A Római Klub (1968) első jelentése A növekedés határai (1972). A Néma tavasz Rachel Carson könyve (1962).', f: 'dia 7' },
    { id: 'bi-ih20', t: 'biodiv', tip: 'ih', q: 'Rachel Carson Néma tavasz című könyvét (1962) a modern környezetvédelem és a környezeti nevelés kezdetének tekintik.', a: true,
      x: 'A dia mindkettőt kiemeli.', f: 'dia 7' },
    { id: 'bi-ih21', t: 'biodiv', tip: 'ih', q: 'A dia szerint a 19. század legfontosabb hazai természetvédelmi rendelkezése az 1935-ös első természetvédelmi törvény volt.', a: false,
      x: 'A 19. század legfontosabb rendelkezése az 1879-es Erdőtörvény. Az első természetvédelmi törvény 1935-ös, az már a 20. század.', f: 'dia 5' },
    { id: 'bi-ih22', t: 'biodiv', tip: 'ih', q: 'Az 1950-es években a nagyüzemi mezőgazdaság bevezetése kedvező folyamatokat indított el a hazai természetvédelemben.', a: false,
      x: 'Kedvezőtlen folyamatokat: nagyívű természetátalakítás, idegenhonos fajok telepítése.', f: 'dia 6' },
    { id: 'bi-ih23', t: 'biodiv', tip: 'ih', q: 'Az ipari forradalom idején a technoszféra helyett a bioszféra került a középpontba.', a: false,
      x: 'Fordítva: a bioszféra helyett a technoszféra került a középpontba, az ember eltávolodott a környezettől.', f: 'dia 2' },

    // ---------- felsorolás ----------
    { id: 'bi-fel01', t: 'biodiv', tip: 'fel', q: 'Soroljon fel 5 csoportot, amelybe a biodiverzitást fenyegető tényezőket soroljuk!', n: 5,
      lista: [
        { v: 'Szárazföldi és tengeri területhasználat változása', k: ['területhaszn', 'földhaszn', 'terület', 'élőhely'] },
        { v: 'A természet túlzott kiaknázása', k: ['kiaknáz', 'kizsákmány', 'túlhalász', 'vadász', 'túlhasznál', 'kihasznál'] },
        { v: 'Szennyezés', k: ['szennyez'] },
        { v: 'Éghajlatváltozás (az előzőekkel is összefügg)', k: ['éghajlat', 'klíma', 'felmeleged'] },
        { v: 'Idegenhonos fajok elterjedése', k: ['idegen', 'invazív', 'özönfaj', 'betelepít'] }
      ], x: 'Ez a dia 39 ismétlő kérdése is. A dia 28 táblázatban is ugyanezt mutatja.', f: 'dia 24' },
    { id: 'bi-fel02', t: 'biodiv', tip: 'fel', q: 'Soroljon fel 5 okot, amely a biodiverzitás csökkenéséhez vezet!', n: 5,
      lista: [
        { v: 'Intenzív mezőgazdasági termelőrendszerek', k: ['mezőgazd', 'monokult', 'állattart', 'állattenyészt'] },
        { v: 'Építkezés, urbanizáció', k: ['építk', 'urbaniz', 'beépít', 'város'] },
        { v: 'Bányászat', k: ['bány'] },
        { v: 'Az erdők, óceánok, folyók, tavak és a talaj túlzott kihasználása', k: ['túlzott', 'kihaszn', 'kiaknáz', 'erdőirt', 'túlhalász', 'fakitermel', 'fakészlet'] },
        { v: 'Idegenhonos özönfajok', k: ['idegen', 'özönfaj', 'invazív'] },
        { v: 'Szennyezés', k: ['szennyez'] },
        { v: 'Globális klímaváltozás', k: ['klíma', 'éghajlat', 'felmeleged'] },
        { v: 'Megnövekedett fogyasztási igény', k: ['fogyaszt'] }
      ], x: 'A dia 14 és a dia 21 („Pusztulás okai”) listája együtt. Ismétlő kérdés is (dia 39).', f: 'dia 14, 21' },
    { id: 'bi-fel03', t: 'biodiv', tip: 'fel', q: 'Soroljon fel 3 célkitűzést, amelyet a WWF (Természetvédelmi Világalap) maga elé tűzött!', n: 3,
      lista: [
        { v: 'A biodiverzitás megőrzése', k: ['biodiverz', 'sokféleség', 'fajok'] },
        { v: 'A természeti erőforrások védelme', k: ['erőforr'] },
        { v: 'A környezetszennyezés megszüntetése', k: ['szennyez'] }
      ], x: 'Ismétlő kérdés (dia 39). A WWF 1961-ben alakult.', f: 'dia 4' },
    { id: 'bi-fel04', t: 'biodiv', tip: 'fel', q: 'Soroljon fel 5 vállalati szintű megoldást a biodiverzitás védelmére!', n: 5,
      lista: [
        { v: 'Fenntartható beszerzés (alapanyagok fenntartható forrásból)', k: ['beszerz', 'alapanyag'] },
        { v: 'Zöld infrastruktúra (zöld tetők, falak, parkok, méhlegelők)', k: ['zöld', 'infrastrukt', 'méhlegel', 'park'] },
        { v: 'Körforgásos gazdaság (újrahasznosítás, kevesebb hulladék)', k: ['körforg', 'újrahasznosít', 'hulladék'] },
        { v: 'Helyi források használata (rövidebb szállítás)', k: ['helyi forr', 'helyben', 'szállít'] },
        { v: 'Fenntartható termékek és csomagolások', k: ['csomagol', 'termék'] },
        { v: 'Energiahatékonyság (pl. LED-világítás)', k: ['energia', 'led'] },
        { v: 'Partnerségek helyi környezetvédelmi szervezetekkel', k: ['partner', 'együttműk'] }
      ], x: 'Példák a dián: Unilever, IKEA (a WWF-fel), Nestlé, Google.', f: 'dia 33' },
    { id: 'bi-fel05', t: 'biodiv', tip: 'fel', q: 'Soroljon fel 5 szerepet, amelyet az oktatás a környezet (a biodiverzitás) védelmében betölt!', n: 5,
      lista: [
        { v: 'Tudatosság növelése', k: ['tudatos'] },
        { v: 'Felelősségtudat kialakítása', k: ['felelős'] },
        { v: 'Készségek fejlesztése', k: ['készség', 'életmód'] },
        { v: 'Közösségi összefogás erősítése', k: ['közösség', 'összefog'] },
        { v: 'Hosszú távú gondolkodás', k: ['hosszú táv', 'hosszútáv', 'jövő', 'generáci'] }
      ], x: 'A dia szerint ez csak akkor működik, ha van önbecsülés és mások iránti szeretet és törődés.', f: 'dia 35' },
    { id: 'bi-fel06', t: 'biodiv', tip: 'fel', q: 'Soroljon fel 3 okot, amiért a biodiverzitás-stratégia szerint szükség van a biodiverzitásra!', n: 3,
      lista: [
        { v: 'Népegészségügyi ok: növeli a társadalmak ellenálló képességét', k: ['népegészs', 'egészs', 'ellenáll'] },
        { v: 'Gazdasági ok: élelmiszer-, gyógyszer-, építőipar, biztosítás, munkahelyteremtés', k: ['gazdas', 'ipar', 'munkahely', 'biztosít'] },
        { v: 'Élelmezésbiztonsági ok: a növények 75%-a rovarporzású, változatos étrend', k: ['élelmez', 'étrend', 'beporz', 'porzás', 'rovar'] }
      ], f: 'dia 27' },

    // ---------- kakukktojás ----------
    { id: 'bi-kk01', t: 'biodiv', tip: 'kk', q: 'Melyik NEM tartozik a biodiverzitást fenyegető 5 fő csoport közé?',
      o: ['Szárazföldi és tengeri területhasználat változása', 'A természet túlzott kiaknázása', 'Az ózonréteg elvékonyodása', 'Éghajlatváltozás', 'Idegenhonos fajok elterjedése'], a: 2,
      x: 'Az ózonréteg nem szerepel a listában. Az ötödik csoport a szennyezés.', f: 'dia 24' },
    { id: 'bi-kk02', t: 'biodiv', tip: 'kk', q: 'Melyik NEM vállalati szintű megoldás a biodiverzitás védelmére a dia szerint?',
      o: ['Zöld infrastruktúra', 'Helyi források használata', 'Energiahatékonyság (LED-világítás)', 'Környezetbarát adóztatás ösztönzése', 'Fenntartható beszerzés'], a: 3,
      x: 'A környezetbarát adóztatás az EU-stratégia „gazdálkodók érdekei” pontja (dia 30), nem vállalati megoldás.', f: 'dia 33' },
    { id: 'bi-kk03', t: 'biodiv', tip: 'kk', q: 'Melyik NEM szerepel az EU 2030-as biodiverzitás-stratégiájának céljai között?',
      o: ['A szárazföldi és tengeri területek 30%-ának védelme', '3 milliárd új fa ültetése', 'A növényvédő szerek kockázatának 50%-os csökkentése', 'A biogazdaságok aránya legyen 25% a mezőgazdaságban', 'Az erdőterület 40%-os növelése'], a: 4,
      x: 'A 40% más dián szerepel: ennyivel zsugorodott az erdők területe a mezőgazdaság kezdete óta. Erdőnövelési százalékcél nincs, csak a 3 milliárd fa.', f: 'dia 29' },

    // ---------- fogalom ----------
    { id: 'bi-fog01', t: 'biodiv', tip: 'fog', q: 'Mit nevezünk biodiverzitásnak?',
      v: 'Biodiverzitásnak (biológiai sokféleségnek) az ökoszisztémák (természeti tőke), a fajok és a gének változatosságát nevezzük világszerte vagy egy bizonyos élőhelyen.',
      k: [['változatos', 'sokféle', 'sokszín'], ['ökoszisz'], ['faj'], ['gén', 'genetik']],
      x: 'A három szintet (ökoszisztéma, faj, gén) ne hagyd ki. A másik dia-definíció is jó: a Földön élő több milliárd élő szervezet összessége és a közöttük lévő kölcsönhatások.', f: 'dia 11' },
    { id: 'bi-fog02', t: 'biodiv', tip: 'fog', q: 'Mik az ökoszisztéma-szolgáltatások? Mondjon rájuk példát is!',
      v: 'Azok a szolgáltatások, amelyeket a természet nyújt nekünk, és amelyekhez a biodiverzitás kritikus fontosságú. Például: beporzás, klímaszabályozás, árvízvédelem, a talaj termékenysége, élelmiszerek, üzemanyagok, rostok és gyógyszerek előállítása.',
      k: [['természet'], ['szolgáltat', 'nyújt', 'biztosít', 'ad nekünk'], ['beporz', 'klíma', 'árvíz', 'talaj', 'élelm', 'gyógysz', 'rost', 'üzemanyag']],
      x: 'Legalább 2–3 példát írj a dia listájából.', f: 'dia 11' },
    { id: 'bi-fog03', t: 'biodiv', tip: 'fog', q: 'Miért fontos az őshonos fajok védelme, és mit javasol az EU ennek megvalósításához?',
      v: 'Nem csupán állatbaráti kötelesség: az őshonosan tenyésztett és termesztett fajok genetikai sokfélesége hozzájárul az egészséges étrendhez, az egészséges emberi élethez. Az EU javaslata: az idegenhonos fajok visszaszorítása és az őshonosak megőrzése szárazföldön, tengeren és édesvízen; a szárazföldön ökológiai folyosók a genetikai izoláció ellen.',
      k: [['egészs', 'étrend'], ['genetik', 'gén'], ['folyosó'], ['idegen', 'visszaszor', 'invazív']],
      x: 'Ismétlő kérdés (dia 39). Két része van: MIÉRT (egészség, genetikai sokféleség) és MIT javasol (folyosók, idegenhonos fajok visszaszorítása).', f: 'dia 26' },
    { id: 'bi-fog04', t: 'biodiv', tip: 'fog', q: 'Mit jelent a halászatban a maximális fenntartható hozam?',
      v: 'Olyan szintű halászatra kell törekedni, amely mellett az ágazatban dolgozók is megélhetnek, és a biodiverzitás (a halállomány) is fennmaradhat.',
      k: [['megél', 'dolgoz', 'halász'], ['biodiverz', 'fennmarad', 'állomány', 'szaporul']],
      x: 'Mindkét fél kell: a halászok megélhetése ÉS a természet fennmaradása. Háttér: a tengeri halfajok kétharmadát már a természetes szaporulat felett túlhalászták (dia 20).', f: 'dia 26' },
    { id: 'bi-fog05', t: 'biodiv', tip: 'fog', q: 'Mikor alakult a Római Klub, mi volt a célkitűzése, és mi volt az első jelentése?',
      v: 'A Római Klub 1968-ban alakult. Célja a globális szemléletű, holisztikus és politikai ciklusokon átívelő gondolkodás kialakítása. Első jelentése: A növekedés határai (1972).',
      k: [['1968'], ['globális', 'holiszt', 'ciklus'], ['növekedés határ']],
      x: 'Ismétlő kérdés (dia 39). Ne keverd a Néma tavasszal (Rachel Carson, 1962).', f: 'dia 7' },

    // ---------- párosítás ----------
    { id: 'bi-par01', t: 'biodiv', tip: 'par', q: 'Párosítsa a nemzetközi természetvédelmi eseményt az évszámával!',
      p: [['Az első rezervátum (Lengyelország)', '1564'], ['Yellowstone, a világ első nemzeti parkja', '1872'], ['Abisko, az első európai nemzeti park', '1909'], ['IUCN (Nemzetközi Természetvédelmi Unió)', '1948'], ['WWF (Természetvédelmi Világalap)', '1961'], ['Néma tavasz (Rachel Carson)', '1962'], ['A Római Klub megalakulása', '1968']],
      f: 'dia 4, 7' },
    { id: 'bi-par02', t: 'biodiv', tip: 'par', q: 'Párosítsa a hazai természetvédelmi mérföldkövet az évszámával!',
      p: [['Garam menti erdőrendtartás', '1565'], ['Erdőtörvény', '1879'], ['Madarak és Fák Napja', '1902'], ['Az első természetvédelmi törvény', '1935'], ['Az első védett terület (pl. debreceni Nagyerdő)', '1939'], ['Az első tájvédelmi körzet (Tihanyi-félsziget)', '1952'], ['Az első nemzeti park (Hortobágy)', '1973'], ['Környezetvédelmi és Vízügyi Minisztérium', '1987']],
      f: 'dia 5, 6' },
    { id: 'bi-par03', t: 'biodiv', tip: 'par', q: 'Párosítsa a veszélyt az EU 2030-as stratégiájában rá adott megoldással!',
      p: [['Területhasználat változása', '30% védett és 10% szigorúan védett terület'], ['A természet túlzott kiaknázása', 'talajvédelmi stratégia, kevesebb növényvédő szer és műtrágya'], ['Szennyezés és éghajlatváltozás', '3 milliárd új fa, városzöldítés'], ['Idegenhonos fajok', 'ökológiai folyosók a genetikai izoláció ellen']],
      f: 'dia 29' },

    // ---------- sorrend ----------
    { id: 'bi-sor01', t: 'biodiv', tip: 'sor', q: 'Állítsa időrendbe az ember természethez való viszonyának szakaszait!',
      o: ['Eredendő természetszemlélet (csodálat, tisztelet)', 'A természet mint kiaknázható nyersanyagforrás (kizsákmányolás)', 'Ipari forradalom: a technoszféra kerül a középpontba', 'Környezeti informálódás: a környezetrombolás globális probléma (80-as évek)'],
      x: 'Az első három a dia 2, a negyedik a dia 7 tartalma.', f: 'dia 2, 7' }
  ]
});
