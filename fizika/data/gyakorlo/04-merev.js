/* Elmélet gyakorló — 6 Merev testek. Forrás: 6-Merev testek.ppt látható diái (a diaszámok a dián látható eredeti számok, 3–61.), puska, PróbaZH Merevtestek (tanári megoldással), MINTA vizsga 6., Merev testek GYF, lecke- és roadmap-adat. */
window.FIZ_GYAK = (window.FIZ_GYAK || []).concat([

  /* ───────── Feleletválasztós ───────── */

  { id: '6-mc01', t: '6', tip: 'mc', q: 'Hány független adat határozza meg egy <b>szabadon mozgó</b> merev test helyzetét?',
    o: ['6: 3 haladó és 3 forgó szabadsági fok', '9: a három pont mindhárom koordinátája', '3: a tömegközéppont három koordinátája', '12: négy pont három-három koordinátája'], a: [0],
    x: 'Három pont helyzetéhez 9 adat kellene, de a pontok egymástól mért távolsága állandó (3 egyenlet), ezért csak 6 független. A szabad merev testnek 6 mechanikai szabadsági foka van: 3 transzlációs és 3 rotációs.', forras: '6-Merev testek, 3–4. dia' },

  { id: '6-mc02', t: '6', tip: 'mc', q: 'Mi határozza meg egyértelműen a merev test helyzetét a térben?',
    o: ['Három tetszőleges, de nem egy egyenesbe eső pontjának helyzete', 'Két tetszőleges pontjának helyzete', 'A tömegközéppontjának helyzete', 'Három, egy egyenesbe eső pontjának helyzete'], a: [0],
    x: 'A dia szerint három tetszőleges, <b>nem egy egyenesbe eső</b> pont kell. Egy egyenesbe eső pontok mellett a test még elfordulhatna az egyenes körül.', forras: '6-Merev testek, 3. dia' },

  { id: '6-mc03', t: '6', tip: 'mc', q: 'Melyik állítás jellemzi a merev test <b>haladó mozgását</b> (transzlációját)?',
    o: ['A test minden pontjának sebessége ugyanaz', 'A test térbeli irányítása megváltozik', 'Egy egyenes, a tengely pontjai helyben maradnak', 'A pontok sebessége a tengelytől mért távolsággal arányos'], a: [0],
    x: 'Haladásnál az irányítás nem változik, minden pont párhuzamos és egybevágó görbét ír le, és minden pont sebessége ugyanaz. A többi opció a forgás jellemzője.', forras: '6-Merev testek, 5–6. dia' },

  { id: '6-mc04', t: '6', tip: 'mc', q: 'Milyen pályán mozognak a tengely körül forgó merev test (tengelyen kívüli) pontjai?',
    o: ['A forgástengelyre merőleges síkokban fekvő köríveken', 'Egymással párhuzamos és egybevágó görbéken', 'A forgástengellyel párhuzamos egyeneseken', 'Mind ugyanazon a körön, ugyanakkora sebességgel'], a: [0],
    x: 'Forgásnál a tengely pontjai helyükön maradnak, a többi pont pályája a tengelyre merőleges síkban fekvő körív. A párhuzamos, egybevágó görbe a haladó mozgás jellemzője.', forras: '6-Merev testek, 6. dia' },

  { id: '6-mc05', t: '6', tip: 'mc', q: 'Haladó mozgásnál mit elég megadni a merev test mozgásának leírásához?',
    o: ['A test egyetlen pontjának (pl. a tömegközéppontjának) a mozgását', 'Három, nem egy egyenesbe eső pont mozgását', 'A forgástengely helyzetét és a szögsebességet', 'Mind a 6 szabadsági fok időfüggését külön-külön'], a: [0],
    x: 'Haladó mozgásnál minden pont ugyanúgy mozog, ezért elegendő egyetlen pont, például a tömegközéppont mozgását megadni.', forras: '6-Merev testek, 5. dia' },

  { id: '6-mc06', t: '6', tip: 'mc', q: 'Az eltolási tétel szerint a merev testre ható erő támadáspontja hová helyezhető át úgy, hogy az erő hatása ne változzon?',
    o: ['A testben a hatásvonal bármely más pontjába', 'A test bármely pontjába', 'Csak a test súlypontjába', 'A hatásvonallal párhuzamos bármely egyenes egy pontjába'], a: [0],
    x: 'Az eltolás csak a <b>hatásvonal mentén</b> megengedett. Ha az erőt a hatásvonalán kívülre tennénk, megváltozna a forgató hatása.', forras: '6-Merev testek, 12. dia; PróbaZH Merevtestek 1.' },

  { id: '6-mc07', t: '6', tip: 'mc', q: 'Mikor van egyensúlyban a merev test két egyenlő nagyságú és ellentétes irányú erő hatására?',
    o: ['Ha az erők hatásvonalai egybeesnek', 'Mindig, a hatásvonalak helyzetétől függetlenül', 'Ha a hatásvonalak párhuzamosak, de különbözők', 'Csak ha mindkét erő a súlypontban támad'], a: [0],
    x: 'A dia szerint akkor, ha a hatásvonalak egybeesnek. Különböző hatásvonalon a két erő erőpárt alkot, és az forgat.', forras: '6-Merev testek, 12. dia' },

  { id: '6-mc08', t: '6', tip: 'mc', q: 'Mit nevezünk erőpárnak?',
    o: ['Két antiparalel, egyenlő nagyságú és különböző hatásvonalú erőt', 'Két antiparalel, egyenlő nagyságú és azonos hatásvonalú erőt', 'Két párhuzamos, azonos irányú és egyenlő nagyságú erőt', 'Két antiparalel, különböző nagyságú erőt'], a: [0],
    x: 'Mindhárom jelző kell: antiparalel (párhuzamos, ellentétes irányú), egyenlő nagyságú, különböző hatásvonalú. Azonos hatásvonalon a két erő egyensúlyt tart, nem erőpár.', forras: '6-Merev testek, 16. dia; PróbaZH Merevtestek 3.' },

  { id: '6-mc09', t: '6', tip: 'mc', q: 'Hogyan helyettesíthető egy erőpár egyetlen erővel?',
    o: ['Sehogy: az erőpár a legegyszerűbb olyan erőrendszer, amely nem helyettesíthető egyetlen erővel', 'Egy $2F$ nagyságú erővel, amely a két hatásvonal között félúton hat', 'Egy $F$ nagyságú erővel, amely a súlypontban támad', 'Az eltolási tétellel: mindkét erőt egy pontba toljuk, és összeadjuk'], a: [0],
    x: 'Beugrató kérdés a PróbaZH-ból: a jó válasz az, hogy <b>sehogy</b>. Az erők vektori összege nulla, mégis forgatnak, ezért egyetlen erő nem pótolja őket.', forras: '6-Merev testek, 16. dia; PróbaZH Merevtestek 3. (tanári megoldás)' },

  { id: '6-mc10', t: '6', tip: 'mc', q: 'Hogyan szerkesztjük meg két, nem párhuzamos hatásvonalú erő eredőjét a merev testen?',
    o: ['A támadáspontokat a hatásvonalak metszéspontjába toljuk, és ott összeadjuk a két vektort', 'A két vektort az eredeti támadáspontjukban adjuk össze', 'A két erő nagyságát összeadjuk, és az eredő a súlypontban hat', 'Mindig erőpárt kapunk, amely nem adható össze'], a: [0],
    x: 'Az eltolási tétel miatt a támadáspontok a hatásvonalak D metszéspontjába tolhatók. Ott megszerkesztjük az eredőt, amelynek támadáspontja az eredő hatásvonalának bármelyik pontja lehet.', forras: '6-Merev testek, 13. dia' },

  { id: '6-mc11', t: '6', tip: 'mc', q: 'Párhuzamos erők összetevésénél milyen segéderőket vesz fel a dia?',
    o: ['Két, az $A_1A_2$ egyenesen ható, egymás hatását kompenzáló $F^{\\prime}$ és $-F^{\\prime}$ erőt', 'Egy, a súlypontban ható, az eredővel ellentétes erőt', 'Két, a hatásvonalakra merőleges, azonos irányú erőt', 'Egy erőpárt, amely a két erőt egy pontba forgatja'], a: [0],
    x: 'Az $A_1$ és $A_2$ pontokban felvett $F^{\\prime}$ és $-F^{\\prime}$ együtt nem változtat semmin, de így a két erő hatásvonala már metszi egymást. Utána a támadáspontokat a D metszéspontba toljuk, és összeadjuk.', forras: '6-Merev testek, 14. dia' },

  { id: '6-mc12', t: '6', tip: 'mc', q: 'Mikor létesít forgást egy erő egy adott forgástengely körül?',
    o: ['Ha a hatásvonala nem párhuzamos a tengellyel és nem metszi a tengelyt', 'Ha a hatásvonala párhuzamos a tengellyel', 'Ha a hatásvonala metszi a tengelyt', 'Mindig, ha a támadáspontja nincs a tengelyen'], a: [0],
    x: 'A dián két feltétel áll: (1) a hatásvonal nem párhuzamos a forgástengellyel, (2) a hatásvonal nem metszi a tengelyt. Mindkettőnek teljesülnie kell.', forras: '6-Merev testek, 19. dia' },

  { id: '6-mc13', t: '6', tip: 'mc', q: 'Mi az erőkar ($k$)?',
    o: ['A forgástengely (vagy az $O$ pont) és az erő hatásvonalának távolsága: $k = r\\sin\\vartheta$', 'A támadáspont távolsága a tengelytől: $k = r$', 'A támadáspont távolsága a súlyponttól', '$k = r\\cos\\vartheta$, a helyvektor erő irányú vetülete'], a: [0],
    x: 'Az erőkar a tengely és a <b>hatásvonal</b> távolsága, nem a támadáspont távolsága. Ezért $k = r\\sin\\vartheta$, és $M = Fk = rF\\sin\\vartheta$.', forras: '6-Merev testek, 19., 21. dia' },

  { id: '6-mc14', t: '6', tip: 'mc', q: 'Mi a $P$ pontban támadó $\\underline{F}$ erő $O$ pontra vonatkozó forgatónyomatéka?',
    o: ['$\\underline{M} = \\underline{r}\\times\\underline{F}$, nagysága $rF\\sin\\vartheta$', '$M = \\underline{r}\\cdot\\underline{F} = rF\\cos\\vartheta$', '$M = F/k$', '$M = rF$, a szögtől függetlenül'], a: [0],
    x: 'A forgatónyomaték vektor: az $\\underline{r}$ és $\\underline{F}$ vektoriális szorzata. Nagysága a vektorszorzat abszolút értéke: $M = Fk = rF\\sin\\vartheta$. A skaláris szorzat (cos) a munkánál szerepel.', forras: '6-Merev testek, 21. dia' },

  { id: '6-mc15', t: '6', tip: 'mc', q: 'Mi a forgatónyomaték mértékegysége?',
    o: ['N·m', 'N/m', 'kg·m²', 'kg·m/s'], a: [0],
    x: 'Erő szorozva erőkarral: N · m. A dián a fékező forgatónyomaték 0,553 Nm. A kg·m² a tehetetlenségi nyomaték, a kg·m/s a lendület egysége.', forras: '6-Merev testek, 19., 45. dia' },

  { id: '6-mc16', t: '6', tip: 'mc', q: 'Mikor van egyensúlyban egy <b>rögzített $O$ ponttal</b> rendelkező merev test tetszőleges erők hatására?',
    o: ['Ha az erők $O$ pontra vonatkozó forgatónyomatékainak vektori összege zérus', 'Ha az erők vektori összege zérus', 'Ha minden erő egyenlő nagyságú', 'Ha minden erő hatásvonala párhuzamos'], a: [0],
    x: 'A rögzített pontot a kényszer tartja, ezért itt elég a forgatónyomatékokra vonatkozó feltétel: $\\sum\\underline{M}_i = 0$.', forras: '6-Merev testek, 23. dia' },

  { id: '6-mc17', t: '6', tip: 'mc', q: 'Mivel helyettesíthető a merev testre ható tetszőleges erőrendszer?',
    o: ['Egy, a test tetszőleges $O$ pontjában támadó erővel és egy $M$ nyomatékú erőpárral', 'Mindig egyetlen erővel', 'Mindig egyetlen erőpárral', 'Két erőpárral, amelyek egymásra merőlegesek'], a: [0],
    x: 'Redukálás: $\\underline{F} = \\sum\\underline{F}_i$ az $O$ pontban, és $\\underline{M} = \\sum\\underline{M}_i$ nyomatékú erőpár. Egyetlen erő nem mindig elég, mert az erőpár nem helyettesíthető egyetlen erővel.', forras: '6-Merev testek, 27. dia' },

  { id: '6-mc18', t: '6', tip: 'mc', q: 'Mi a merev test egyensúlyának feltétele?',
    o: ['Az erők vektori eredője és a forgatónyomatékok vektori eredője is nulla', 'Csak az erők vektori eredője nulla', 'Csak a forgatónyomatékok vektori eredője nulla', 'Az erők nagyságainak összege nulla'], a: [0],
    x: 'Két feltétel kell egyszerre: $\\sum\\underline{F}_i = 0$ és $\\sum\\underline{M}_i = 0$. Csak az első nem elég: az erőpár eredője nulla, mégis forgat.', forras: '6-Merev testek, 27. dia; MINTA vizsga 6.' },

  { id: '6-mc19', t: '6', tip: 'mc', q: 'Miért van a súlypontjában alátámasztott merev test bármely helyzetben egyensúlyban?',
    o: ['Mert a test súlyának a súlypontra vonatkozó forgatónyomatéka bármely helyzetben zérus', 'Mert a súlypontban nem hat súlyerő', 'Mert a súlypont mindig a test geometriai közepén van', 'Mert az alátámasztás forgatónyomatéka kiegyenlíti a súlyerőt'], a: [0],
    x: 'A dia indoklása: a súlyerő forgatónyomatéka a súlypontra a test bármely helyzetében nulla. A geometriai közép csak homogén, szimmetrikus testnél (pl. homogén rúd) esik egybe a súlyponttal.', forras: '6-Merev testek, 28. dia' },

  { id: '6-mc20', t: '6', tip: 'mc', q: 'Az $x$ tengelyen egy 0,4 kg-os test az $x_1 = 2$ m, egy 0,6 kg-os az $x_2 = 7$ m pontban van (elhanyagolható tömegű rúd köti össze). Hol a súlypont?',
    o: ['$x_s = 5$ m', '$x_s = 4{,}5$ m', '$x_s = 4$ m', '$x_s = 3$ m'], a: [0],
    x: '$x_s = \\frac{m_1x_1+m_2x_2}{m_1+m_2} = \\frac{0{,}4\\cdot 2+0{,}6\\cdot 7}{1} = 5$ m. A 4,5 m a felezőpont (tömeg nélkül), a 4 m a felcserélt tömegekkel jön ki. A súlypont a nehezebb testhez van közelebb.', forras: '6-Merev testek, 30. dia' },

  { id: '6-mc21', t: '6', tip: 'mc', q: 'Melyik képlet adja egy folytonos anyageloszlású test súlypontjának helyvektorát?',
    o: ['$\\underline{r}_s = \\frac{\\int\\rho(\\underline{r})\\,\\underline{r}\\,dV}{\\int\\rho(\\underline{r})\\,dV}$', '$\\underline{r}_s = \\frac{\\int\\rho(\\underline{r})\\,dV}{\\int\\rho(\\underline{r})\\,\\underline{r}\\,dV}$', '$\\underline{r}_s = \\int\\rho(\\underline{r})\\,\\underline{r}^2\\,dV$', '$\\underline{r}_s = \\frac{\\sum\\underline{r}_i}{\\sum m_i}$'], a: [0],
    x: 'A pontrendszer $\\underline{r}_s = \\frac{\\sum m_i\\underline{r}_i}{\\sum m_i}$ képletében $m_i = \\rho_i\\Delta V$, és az összegből integrál lesz. A nevező a teljes tömeg, $m$.', forras: '6-Merev testek, 31. dia' },

  { id: '6-mc22', t: '6', tip: 'mc', q: 'Egy $L$ hosszú rúd az origótól $x = L$-ig tart, sűrűsége $\\rho = Px$ ($P$ állandó). Hol a tömegközéppont?',
    o: ['$x_s = \\frac{2}{3}L$', '$x_s = \\frac{1}{2}L$', '$x_s = \\frac{1}{3}L$', '$x_s = \\frac{3}{4}L$'], a: [0],
    x: '$x_s = \\frac{\\int_0^L Px^2A\\,dx}{\\int_0^L PxA\\,dx} = \\frac{L^3/3}{L^2/2} = \\frac{2}{3}L$. A sűrűség a rúd vége felé nő, ezért a súlypont a középtől a sűrűbb vég felé tolódik.', forras: '6-Merev testek, 32. dia' },

  { id: '6-mc23', t: '6', tip: 'mc', q: 'Hogyan definiáljuk a merev test $z$ tengelyre vonatkozó tehetetlenségi nyomatékát?',
    o: ['$\\Theta = \\sum m_i l_i^2$, ahol $l_i$ a pont távolsága a forgástengelytől', '$\\Theta = \\sum m_i l_i$, ahol $l_i$ a pont távolsága a forgástengelytől', '$\\Theta = \\sum m_i r_i^2$, ahol $r_i$ a pont távolsága a súlyponttól', '$\\Theta = \\sum m_i^2 l_i$'], a: [0],
    x: 'A tömegeket a <b>tengelytől</b> mért távolság <b>négyzetével</b> súlyozzuk. Folytonos testre $\\Theta = \\int\\rho\\,l^2\\,dV$.', forras: '6-Merev testek, 35., 37. dia' },

  { id: '6-mc24', t: '6', tip: 'mc', q: 'Mi a tehetetlenségi nyomaték mértékegysége?',
    o: ['kg·m²', 'kg·m', 'N·m', 'kg/m²'], a: [0],
    x: '$\\Theta = \\sum m_i l_i^2$, tehát tömeg szorozva hossz négyzetével: kg·m² (a dián pl. 1,16 kgm²). Az N·m a forgatónyomaték egysége.', forras: '6-Merev testek, 36. dia' },

  { id: '6-mc25', t: '6', tip: 'mc', q: 'Egy 0,8 m hosszú, elhanyagolható tömegű rúd végein 2 kg és 3 kg-os kis test ül. Mekkora $\\Theta$ a rúdra merőleges, a 2 kg-os testtől 0,2 m-re lévő tengelyre?',
    o: ['1,16 kg·m²', '2,2 kg·m²', '3,2 kg·m²', '0,768 kg·m²'], a: [0],
    x: '$\\Theta = 2\\cdot 0{,}2^2 + 3\\cdot 0{,}6^2 = 0{,}08 + 1{,}08 = 1{,}16$ kg·m². A 2,2 a négyzetre emelés nélkül jön ki, a 0,768 a súlyponton átmenő tengelyre vonatkozik.', forras: '6-Merev testek, 36. dia; GYF Dinamika 1.' },

  { id: '6-mc26', t: '6', tip: 'mc', q: 'Mekkora egy $m$ tömegű, $R$ sugarú homogén henger tehetetlenségi nyomatéka a szimmetriatengelyére?',
    o: ['$\\frac{1}{2}mR^2$', '$mR^2$', '$\\frac{2}{5}mR^2$', '$\\frac{1}{12}mR^2$'], a: [0],
    x: 'A dia vékony hengergyűrűkre bontással vezeti le: $\\Theta = 2\\pi\\rho h\\frac{R^4}{4} = \\frac12 mR^2$. Az $mR^2$ a vékony abroncsé, a $\\frac25 mR^2$ a gömbé.', forras: '6-Merev testek, 37. dia; Puska' },

  { id: '6-mc27', t: '6', tip: 'mc', q: 'Melyik párosítás helyes (tömegközépponton átmenő szimmetriatengelyre)?',
    o: ['Tömör gömb: $\\frac{2}{5}mR^2$', 'Vékony abroncs: $\\frac{1}{2}mR^2$', 'Korong: $mR^2$', 'Tömör gömb: $\\frac{1}{2}mR^2$'], a: [0],
    x: 'A puska szerint: abroncs $mR^2$, korong $\\frac12 mR^2$, gömb $\\frac25 mR^2$. Az abroncsnál minden tömeg $R$ távolságra van, ezért nála a legnagyobb.', forras: 'Puska (Nevezetes Θ-k)' },

  { id: '6-mc28', t: '6', tip: 'mc', q: 'Mekkora a rögzített $z$ tengely körül $\\omega_z$ szögsebességgel forgó merev test perdülete?',
    o: ['$N_z = \\Theta\\,\\omega_z$', '$N_z = \\frac12\\Theta\\,\\omega_z^2$', '$N_z = \\Theta\\,\\beta$', '$N_z = m\\,\\omega_z$'], a: [0],
    x: 'Egy pontra $N_{iz} = m_iv_il_i = m_il_i^2\\omega$, összegezve $N_z = \\omega_z\\sum m_il_i^2 = \\Theta\\omega_z$. Ez a $p = mv$ forgó párja. A $\\frac12\\Theta\\omega^2$ az energia, a $\\Theta\\beta$ a forgatónyomaték.', forras: '6-Merev testek, 34–35., 57. dia' },

  { id: '6-mc29', t: '6', tip: 'mc', q: 'Mi a rögzített tengely körül forgó merev test mozgásegyenlete?',
    o: ['$\\Theta\\beta = M_z$, azaz $\\Theta\\frac{d^2\\varphi}{dt^2} = M_z$', '$\\Theta\\omega = M_z$', '$m\\beta = M_z$', '$\\Theta = M_z\\,\\beta$'], a: [0],
    x: '$\\frac{dN_z}{dt} = M_z$ és $N_z = \\Theta\\omega_z$, így $\\Theta\\frac{d\\omega_z}{dt} = \\Theta\\beta = M_z$. Ez az $ma = F$ forgó párja: $m$ helyett $\\Theta$, $a$ helyett $\\beta$, $F$ helyett $M_z$.', forras: '6-Merev testek, 40., 54. dia' },

  { id: '6-mc30', t: '6', tip: 'mc', q: 'Mi történik a rögzített tengely körül forgó merev testtel, ha a rá ható külső forgatónyomaték $M_z = 0$?',
    o: ['A szögsebessége állandó marad', 'Azonnal megáll', 'Egyenletesen gyorsulva forog tovább', 'A szögelfordulása állandó, vagyis áll'], a: [0],
    x: 'Ha $M_z = 0$, akkor $\\Theta\\frac{d\\omega}{dt} = 0$, tehát $\\frac{d\\varphi}{dt} = \\omega = $ állandó. Nyomaték nélkül a forgás nem áll le, hanem egyenletes marad.', forras: '6-Merev testek, 40. dia' },

  { id: '6-mc31', t: '6', tip: 'mc', q: 'Egy korong ($m = 1$ kg, $R = 0{,}1$ m, $\\Theta = \\frac12 mR^2$) kerületére csavart fonalat $F = 0{,}157$ N erővel húzunk. Mekkora a szöggyorsulás?',
    o: ['$\\beta \\approx 3{,}14\\ \\mathrm{1/s^2}$', '$\\beta \\approx 1{,}57\\ \\mathrm{1/s^2}$', '$\\beta \\approx 6{,}28\\ \\mathrm{1/s^2}$', '$\\beta \\approx 0{,}0157\\ \\mathrm{1/s^2}$'], a: [0],
    x: '$M_z = FR = 0{,}0157$ Nm, $\\Theta = \\frac12\\cdot 1\\cdot 0{,}1^2 = 0{,}005$ kgm², $\\beta = M_z/\\Theta \\approx 3{,}14 \\approx \\pi$ 1/s². Az 1,57 a $\\Theta = mR^2$ hibás képlettel jön ki, a 6,28 a 2 s utáni szögsebesség.', forras: '6-Merev testek, 43–44. dia' },

  { id: '6-mc32', t: '6', tip: 'mc', q: 'Mi a forgó merev test mozgási (forgási) energiája?',
    o: ['$E_{kin} = \\frac12\\Theta\\omega^2$', '$E_{kin} = \\frac12\\Theta\\omega$', '$E_{kin} = \\Theta\\omega^2$', '$E_{kin} = \\frac12 m\\omega^2$'], a: [0],
    x: '$E_{kin} = \\frac12\\sum m_iv_i^2$ és $v_i = \\omega l_i$, így $E_{kin} = \\frac12\\omega^2\\sum m_il_i^2 = \\frac12\\Theta\\omega^2$. Ez a $\\frac12 mv^2$ forgó párja.', forras: '6-Merev testek, 46., 61. dia' },

  { id: '6-mc33', t: '6', tip: 'mc', q: 'Egy 10 kg-os, 12 cm <b>átmérőjű</b> henger a tengelye körül 2 1/s szögsebességgel forog. Mekkora a forgási energiája?',
    o: ['0,036 J', '0,144 J', '0,072 J', '0,018 J'], a: [0],
    x: '$R = 0{,}06$ m (az átmérő fele!), $\\Theta = \\frac12\\cdot 10\\cdot 0{,}06^2 = 0{,}018$ kgm², $E = \\frac12\\cdot 0{,}018\\cdot 2^2 = 0{,}036$ J. A 0,144 J az átmérővel számolva jön ki, a 0,072 J az $\\frac12$ elhagyásával.', forras: '6-Merev testek, 47. dia' },

  { id: '6-mc34', t: '6', tip: 'mc', q: 'Mit mond ki Steiner tétele?',
    o: ['$\\Theta_A = \\Theta_S + m\\,s^2$, ahol $s$ a két párhuzamos tengely távolsága', '$\\Theta_A = \\Theta_S - m\\,s^2$, ahol $s$ a két párhuzamos tengely távolsága', '$\\Theta_A = \\Theta_S + m\\,s$, ahol $s$ a két párhuzamos tengely távolsága', '$\\Theta_A = \\Theta_S + m\\,s^2$, ahol $s$ a test hossza'], a: [0],
    x: 'A súlyponton átmenő tengelyre vett $\\Theta_S$-hez a vele párhuzamos $A$ tengelyre $m s^2$ adódik hozzá. Ezért a súlyponti tengelyre a legkisebb a tehetetlenségi nyomaték.', forras: '6-Merev testek, 48. dia' },

  { id: '6-mc35', t: '6', tip: 'mc', q: 'Egy 2 m hosszú, 8 kg-os vékony rúdra $\\Theta_S = \\frac{1}{12}mL^2$. Mekkora $\\Theta$ az egyik végén átmenő, vele párhuzamos tengelyre?',
    o: ['$\\frac13 mL^2 \\approx 10{,}7$ kg·m²', '$\\frac{1}{12}mL^2 \\approx 2{,}67$ kg·m²', '$mL^2 = 32$ kg·m²', '$m\\left(\\frac L2\\right)^2 = 8$ kg·m²'], a: [0],
    x: 'Steiner: $\\Theta_A = \\frac{1}{12}mL^2 + m\\left(\\frac L2\\right)^2 = \\frac13 mL^2 = \\frac13\\cdot 8\\cdot 2^2 \\approx 10{,}7$ kg·m². A $\\frac{1}{12}mL^2$ a középre vonatkozik, az $m(L/2)^2$ csak a Steiner-tag.', forras: '6-Merev testek, 48. dia' },

  { id: '6-mc36', t: '6', tip: 'mc', q: 'Mi a fizikai inga lengésideje kis kitérésekre, és mit jelent benne $s$?',
    o: ['$T = 2\\pi\\sqrt{\\frac{\\Theta}{mgs}}$; $s$ a forgástengely és a súlypont távolsága', '$T = 2\\pi\\sqrt{\\frac{mgs}{\\Theta}}$; $s$ a forgástengely és a súlypont távolsága', '$T = 2\\pi\\sqrt{\\frac{\\Theta}{mgs}}$; $s$ a test teljes hossza', '$T = 2\\pi\\sqrt{\\frac{s}{g}}$; $s$ a test teljes hossza'], a: [0],
    x: 'A mozgásegyenlet $\\Theta\\ddot\\varphi = -mgs\\sin\\varphi \\approx -mgs\\,\\varphi$, ebből $\\omega^2 = \\frac{mgs}{\\Theta}$ és $T = 2\\pi\\sqrt{\\frac{\\Theta}{mgs}}$. $\\Theta$ a felfüggesztési tengelyre értendő, $s$ a súlypont távolsága tőle.', forras: '6-Merev testek, 49. dia' },

  { id: '6-mc37', t: '6', tip: 'mc', q: 'A haladó mozgás <b>tömegének</b> melyik mennyiség felel meg a forgó mozgásban?',
    o: ['A tehetetlenségi nyomaték, $\\Theta$', 'A forgatónyomaték, $M_z$', 'A perdület, $N_z$', 'A szöggyorsulás, $\\beta_z$'], a: [0],
    x: 'Megfelelések: $m \\leftrightarrow \\Theta$, $F \\leftrightarrow M_z$, $p \\leftrightarrow N_z$, $a \\leftrightarrow \\beta$, $x \\leftrightarrow \\varphi$, $v \\leftrightarrow \\omega$.', forras: '6-Merev testek, 51–61. dia' },

  { id: '6-mc38', t: '6', tip: 'mc', q: 'Mit mond ki a perdület tétele pontrendszerre?',
    o: ['A rendszer perdületének deriváltja egyenlő a rá ható <b>külső</b> erők forgatónyomatékának eredőjével', 'A perdület deriváltja egyenlő a külső és belső erők eredőjével', 'A perdület deriváltja egyenlő a belső erők forgatónyomatékának eredőjével', 'A rendszer perdülete mindig állandó'], a: [0],
    x: '$\\frac{d\\underline{N}}{dt} = \\underline{M}$, ahol $\\underline{M} = \\sum\\underline{r}_i\\times\\underline{F}_i$ a <b>külső</b> erők nyomatéka. Erő (és nem nyomaték) az impulzustételben áll; a perdület csak akkor állandó, ha $\\underline{M} = 0$.', forras: '6-Merev testek, 39. dia' },

  { id: '6-mc39', t: '6', tip: 'mc', q: 'Egy korong 360 1/min fordulatszámmal forog. Mekkora a kezdeti szögsebessége?',
    o: ['$\\omega_0 = 2\\pi\\cdot\\frac{360}{60} \\approx 37{,}68$ 1/s', '$\\omega_0 = 2\\pi\\cdot 360 \\approx 2261$ 1/s', '$\\omega_0 = \\frac{360}{60} = 6$ 1/s', '$\\omega_0 = \\frac{360}{2\\pi} \\approx 57{,}3$ 1/s'], a: [0],
    x: '$\\omega_0 = 2\\pi f_0$, és a percet másodpercre kell váltani: $f_0 = 6$ 1/s. A 6 1/s maga a fordulatszám, nem a szögsebesség.', forras: '6-Merev testek, 45. dia' },

  /* ───────── Igaz / hamis ───────── */

  { id: '6-ih01', t: '6', tip: 'ih', q: 'A szabad merev testnek 6 mechanikai szabadsági foka van: 3 haladó (transzlációs) és 3 forgó (rotációs).', a: true,
    x: 'Igaz: a 9 adatból a három állandó távolság miatt 6 független.', forras: '6-Merev testek, 3–4. dia' },

  { id: '6-ih02', t: '6', tip: 'ih', q: 'A merev test helyzetét bármely három pontjának helyzete egyértelműen megadja, akkor is, ha a három pont egy egyenesbe esik.', a: false,
    x: 'Hamis: a három pont <b>nem eshet egy egyenesbe</b>. Különben a test elfordulhatna az egyenes körül.', forras: '6-Merev testek, 3. dia' },

  { id: '6-ih03', t: '6', tip: 'ih', q: 'Haladó mozgásnál a merev test térbeli irányítása megváltozik.', a: false,
    x: 'Hamis: transzlációnál az irányítás <b>nem</b> változik. Az irányítás változása a forgás (rotáció) jellemzője.', forras: '6-Merev testek, 5–6. dia' },

  { id: '6-ih04', t: '6', tip: 'ih', q: 'Tengely körüli forgásnál a test pontjainak sebessége nem ugyanaz.', a: true,
    x: 'Igaz: a dia szerint forgásnál a pontok sebessége különböző ($v_i = \\omega l_i$, a tengelytől távolabbi pont gyorsabb). Haladásnál ugyanaz.', forras: '6-Merev testek, 6., 46. dia' },

  { id: '6-ih05', t: '6', tip: 'ih', q: 'A merev testre ható erő támadáspontja a test bármely pontjába áthelyezhető anélkül, hogy az erő hatása megváltozna.', a: false,
    x: 'Hamis: az eltolási tétel szerint csak a <b>hatásvonal</b> egy másik pontjába tolható. A hatásvonalról letolva megváltozik a forgató hatás.', forras: '6-Merev testek, 12. dia' },

  { id: '6-ih06', t: '6', tip: 'ih', q: 'Az erőpár helyettesíthető egyetlen erővel, amely a két erő hatásvonala között félúton hat.', a: false,
    x: 'Hamis: az erőpár a legegyszerűbb olyan erőrendszer, amely <b>nem helyettesíthető egyetlen erővel</b>.', forras: '6-Merev testek, 16. dia; PróbaZH Merevtestek 3.' },

  { id: '6-ih07', t: '6', tip: 'ih', q: 'A merev test két egyenlő nagyságú, ellentétes irányú erő hatására egyensúlyban van, ha a két erő hatásvonala egybeesik.', a: true,
    x: 'Igaz: ez szó szerint a dia állítása. Ha a hatásvonalak különböznek, erőpárt kapunk.', forras: '6-Merev testek, 12. dia' },

  { id: '6-ih08', t: '6', tip: 'ih', q: 'Az az erő is forgathatja a testet egy tengely körül, amelynek hatásvonala párhuzamos a forgástengellyel.', a: false,
    x: 'Hamis: csak olyan erő forgathat, amelynek hatásvonala <b>nem párhuzamos</b> a forgástengellyel.', forras: '6-Merev testek, 19. dia' },

  { id: '6-ih09', t: '6', tip: 'ih', q: 'Ha egy erő hatásvonala metszi a forgástengelyt, az erő e tengely körül nem létesít forgást.', a: true,
    x: 'Igaz: a dia 2. feltétele szerint az erő csak akkor forgat, ha a hatásvonala nem metszi a tengelyt. Metsző hatásvonalnál az erőkar nulla.', forras: '6-Merev testek, 19. dia' },

  { id: '6-ih10', t: '6', tip: 'ih', q: 'Az erőkar a támadáspont és a forgástengely távolsága.', a: false,
    x: 'Hamis: az erőkar a tengely és a <b>hatásvonal</b> távolsága: $k = r\\sin\\vartheta$. A támadáspont távolsága $r$.', forras: '6-Merev testek, 19., 21. dia' },

  { id: '6-ih11', t: '6', tip: 'ih', q: 'Az $O$ pontra vonatkozó forgatónyomaték $\\underline{M} = \\underline{r}\\times\\underline{F}$, nagysága $rF\\sin\\vartheta$.', a: true,
    x: 'Igaz: a forgatónyomaték az $\\underline{r}$ és $\\underline{F}$ vektorszorzata, nagysága a vektorszorzat abszolút értéke, $Fk = rF\\sin\\vartheta$.', forras: '6-Merev testek, 21. dia' },

  { id: '6-ih12', t: '6', tip: 'ih', q: 'A merev test egyensúlyához elegendő, hogy a ráható erők vektori eredője nulla legyen.', a: false,
    x: 'Hamis: a forgatónyomatékok vektori eredőjének is nullának kell lennie. Az erőpár eredője nulla, mégis forgatja a testet.', forras: '6-Merev testek, 27. dia; MINTA vizsga 6.' },

  { id: '6-ih13', t: '6', tip: 'ih', q: 'A merev testre ható tetszőleges erőrendszer helyettesíthető egy, a test tetszőleges $O$ pontjában támadó erővel és egy erőpárral.', a: true,
    x: 'Igaz: ez az erőrendszer redukálása. Az erő $\\sum\\underline{F}_i$, az erőpár nyomatéka $\\sum\\underline{M}_i$.', forras: '6-Merev testek, 27. dia' },

  { id: '6-ih14', t: '6', tip: 'ih', q: 'A súlypontjában alátámasztott merev test csak egyetlen, kitüntetett helyzetben van egyensúlyban.', a: false,
    x: 'Hamis: a súlypontjában alátámasztott test <b>bármely helyzetben</b> egyensúlyban van, mert a súlyerő súlypontra vett nyomatéka mindig nulla.', forras: '6-Merev testek, 28. dia; PróbaZH Merevtestek 4.' },

  { id: '6-ih15', t: '6', tip: 'ih', q: 'Homogén anyageloszlású, állandó keresztmetszetű rúd súlypontja a rúd geometriai középpontjában van.', a: true,
    x: 'Igaz: ez a PróbaZH tanári válasza. Nem homogén rúdnál (pl. $\\rho = Px$) a súlypont eltolódik.', forras: 'PróbaZH Merevtestek 4. (tanári megoldás); 6-Merev testek, 32. dia' },

  { id: '6-ih16', t: '6', tip: 'ih', q: 'Egy merev test tehetetlenségi nyomatéka csak a tömegétől függ, a forgástengely helyzetétől nem.', a: false,
    x: 'Hamis: $\\Theta = \\sum m_il_i^2$, ahol $l_i$ a <b>tengelytől</b> mért távolság. Más tengelyre más $\\Theta$ adódik (Steiner-tétel; a diás példában 1,16 és 0,768 kg·m²).', forras: '6-Merev testek, 35., 48. dia; GYF Dinamika 1.' },

  { id: '6-ih17', t: '6', tip: 'ih', q: 'Egymással párhuzamos tengelyek közül a súlyponton átmenőre a legkisebb a tehetetlenségi nyomaték.', a: true,
    x: 'Igaz: Steiner szerint $\\Theta_A = \\Theta_S + m s^2$, és $m s^2 \\gt 0$, ha $s \\neq 0$. Erre épül a PróbaZH 5. kérdése is.', forras: '6-Merev testek, 48. dia; PróbaZH Merevtestek 5.' },

  { id: '6-ih18', t: '6', tip: 'ih', q: 'Adott tömeg és sugár mellett a homogén henger szimmetriatengelyre vett tehetetlenségi nyomatéka nem függ a henger magasságától.', a: true,
    x: 'Igaz: a levezetés végén $\\Theta = \\frac12(R^2\\pi h\\rho)R^2 = \\frac12 mR^2$; a $h$ csak a tömegben szerepel.', forras: '6-Merev testek, 37. dia' },

  { id: '6-ih19', t: '6', tip: 'ih', q: 'Ha a rögzített tengely körül forgó merev testre ható forgatónyomaték nulla, a test megáll.', a: false,
    x: 'Hamis: $M_z = 0$ esetén $\\omega = $ állandó, a test egyenletesen forog tovább. Ez a tehetetlenség törvényének forgó párja.', forras: '6-Merev testek, 40. dia' },

  { id: '6-ih20', t: '6', tip: 'ih', q: 'A forgó merev test mozgási energiája $\\frac12\\Theta\\omega$.', a: false,
    x: 'Hamis: a szögsebesség <b>négyzete</b> kell: $E_{kin} = \\frac12\\Theta\\omega^2$ (a $\\frac12 mv^2$ párja).', forras: '6-Merev testek, 46. dia' },

  { id: '6-ih21', t: '6', tip: 'ih', q: 'A fizikai inga $T = 2\\pi\\sqrt{\\Theta/(mgs)}$ képletében $s$ a lengő test teljes hossza.', a: false,
    x: 'Hamis: $s$ a forgástengely és a <b>súlypont</b> távolsága. A végén lengetett rúdnál $s = L/2$.', forras: '6-Merev testek, 49–50. dia' },

  { id: '6-ih22', t: '6', tip: 'ih', q: 'A fizikai inga csak kis kitérésekre végez harmonikus rezgést, mert a levezetésben $\\sin\\varphi \\approx \\varphi$ közelítést használunk.', a: true,
    x: 'Igaz: a pontos egyenlet $\\Theta\\ddot\\varphi = -mgs\\sin\\varphi$; kis szögre $\\sin\\varphi\\approx\\varphi$, és így lesz belőle $\\ddot x = -\\omega^2x$ alakú egyenlet.', forras: '6-Merev testek, 49. dia' },

  { id: '6-ih23', t: '6', tip: 'ih', q: 'A perdület tétele szerint egy mechanikai rendszer perdületét a belső erők forgatónyomatéka is megváltoztathatja.', a: false,
    x: 'Hamis: a perdület deriváltja a rendszerre ható <b>külső</b> erők forgatónyomatékának eredőjével egyenlő.', forras: '6-Merev testek, 39. dia' },

  { id: '6-ih24', t: '6', tip: 'ih', q: 'A $\\Theta\\frac{d^2\\varphi}{dt^2} = M_z$ egyenlet a haladó mozgás $m\\frac{d^2x}{dt^2} = F_x$ egyenletének forgó megfelelője.', a: true,
    x: 'Igaz: a megfeleléseket mutató diák szerint $m \\leftrightarrow \\Theta$, $x \\leftrightarrow \\varphi$, $F_x \\leftrightarrow M_z$.', forras: '6-Merev testek, 54. dia' },

  { id: '6-ih25', t: '6', tip: 'ih', q: 'A pontszerű testekből álló merev test tehetetlenségi nyomatékában a tengelytől mért távolságok első hatványa szerepel.', a: false,
    x: 'Hamis: a távolság <b>négyzete</b>: $\\Theta = \\sum m_il_i^2$. A négyzet elhagyása tipikus hiba (a diás példában 1,16 helyett 2,2 jönne ki).', forras: '6-Merev testek, 35–36. dia' },

  /* ───────── Kifejtős ───────── */

  { id: '6-ny01', t: '6', tip: 'ny', q: 'Fogalmazza meg az eltolási tételt!',
    v: 'A merev testre ható erő támadáspontja a testben a <b>hatásvonal</b> bármely más pontjába áthelyezhető anélkül, hogy az erő hatása megváltozna.',
    kulcs: ['támadáspont áthelyezése', 'csak a hatásvonal mentén', 'az erő hatása nem változik'],
    zh: 'PróbaZH Merevtestek 1.', forras: 'PróbaZH Merevtestek 1. (tanári megoldás); 6-Merev testek, 12. dia' },

  { id: '6-ny02', t: '6', tip: 'ny', q: 'Mondjon példát arra, amikor egy merev testnek 2 transzlációs és 1 rotációs szabadsági foka van!',
    v: 'Egy guruló forgószék: a vízszintes síkban két irányban ($x$, $y$) tud transzlációs mozgást végezni, és a függőleges $z$ tengely körül tud elfordulni.',
    kulcs: ['konkrét példa (pl. guruló forgószék)', 'elmozdulás $x$ és $y$ irányban (2 transzláció)', 'elfordulás a $z$ tengely körül (1 rotáció)'],
    zh: 'PróbaZH Merevtestek 2.', forras: 'PróbaZH Merevtestek 2. (tanári megoldás); 6-Merev testek, 4. dia' },

  { id: '6-ny03', t: '6', tip: 'ny', q: 'Mit nevezünk erőpárnak? Írja le röviden, hogyan helyettesítene egy erőpárt egyetlen erővel!',
    v: 'Két antiparalel, egyenlő nagyságú és különböző hatásvonalú erőt erőpárnak nevezünk. Az erőpár <b>nem helyettesíthető</b> egyetlen erővel: ez a legegyszerűbb ilyen erőrendszer.',
    kulcs: ['antiparalel, egyenlő nagyságú', 'különböző hatásvonalú', 'egyetlen erővel nem helyettesíthető'],
    zh: 'PróbaZH Merevtestek 3.', forras: 'PróbaZH Merevtestek 3. (tanári megoldás); 6-Merev testek, 16. dia' },

  { id: '6-ny04', t: '6', tip: 'ny', q: 'Mit nevezünk súlypontnak? Hol van egy homogén anyageloszlású, állandó keresztmetszetű rúd súlypontja?',
    v: 'A súlypontjában alátámasztott merev test bármely helyzetben egyensúlyban van (mert a súlyerő súlypontra vonatkozó forgatónyomatéka bármely helyzetben zérus). Homogén, állandó keresztmetszetű rúd súlypontja a <b>geometriai középpontjában</b> van.',
    kulcs: ['ott alátámasztva bármely helyzetben egyensúly', 'homogén rúd: geometriai középpont'],
    zh: 'PróbaZH Merevtestek 4.', forras: 'PróbaZH Merevtestek 4. (tanári megoldás); 6-Merev testek, 28. dia' },

  { id: '6-ny05', t: '6', tip: 'ny', q: 'Egy elhanyagolható tömegű rúd végeire $m$, illetve $2m$ tömegű kis gömböt rögzítek. Kiszámolom a rendszer tehetetlenségi nyomatékát a súlypontján, majd a rúd felezőpontján átmenő, a rúdra merőleges tengelyre. Melyik lesz a nagyobb? Indokolja!',
    v: 'Steiner tétele szerint $\\Theta_F = \\Theta_S + m\\cdot s^2$. A tömegek különbözők, ezért a súlypont nem a felezőpontban van, $s \\neq 0$. Mivel $m\\cdot s^2 \\gt 0$, a <b>felezőponton</b> átmenő tengelyre vonatkozó tehetetlenségi nyomaték a nagyobb: $\\Theta_S \\lt \\Theta_F$.',
    kulcs: ['Steiner-tétel: $\\Theta_F = \\Theta_S + m s^2$', '$m s^2 \\gt 0$ (a súlypont nem a felezőpont)', 'a felezőponti tengelyre nagyobb'],
    zh: 'PróbaZH Merevtestek 5.', forras: 'PróbaZH Merevtestek 5. (tanári megoldás); 6-Merev testek, 48. dia' },

  { id: '6-ny06', t: '6', tip: 'ny', q: 'Fogalmazza meg a merev testek egyensúlyának a feltételét!',
    v: 'A merev testre ható erők vektori eredője és az erők forgatónyomatékainak vektori eredője is legyen nulla: $\\sum\\underline{F}_i = 0$ és $\\sum\\underline{M}_i = 0$.',
    kulcs: ['erők vektori eredője nulla', 'forgatónyomatékok vektori eredője nulla', 'mindkettő egyszerre'],
    zh: 'MINTA vizsga 6.', forras: 'MINTA vizsga 6. (tanári megoldás); 6-Merev testek, 27. dia' },

  { id: '6-ny07', t: '6', tip: 'ny', q: 'Hány szabadsági foka van a szabad merev testnek? Indokolja!',
    v: 'A helyzetet három, nem egy egyenesbe eső pont adja meg, ehhez 9 koordináta kellene. A pontok távolsága azonban állandó (3 egyenlet), ezért csak <b>6</b> adat független. A szabad merev testnek 6 mechanikai szabadsági foka van: 3 haladó (transzlációs) és 3 forgó (rotációs).',
    kulcs: ['3 nem egy egyenesbe eső pont, 9 adat', 'állandó távolságok miatt 6 független', '3 transzlációs + 3 rotációs'],
    forras: '6-Merev testek, 3–4. dia' },

  { id: '6-ny08', t: '6', tip: 'ny', q: 'Hasonlítsa össze a merev test haladó mozgását és tengely körüli forgását!',
    v: '<b>Haladás:</b> a test irányítása nem változik, minden pont párhuzamos, egybevágó görbét ír le, minden pont sebessége ugyanaz; elég egy pont (pl. a tömegközéppont) mozgását megadni.<br><b>Forgás:</b> az irányítás változik, a forgástengely pontjai helyben maradnak, a többi pont a tengelyre merőleges síkban körívet ír le, a pontok sebessége nem ugyanaz.',
    kulcs: ['haladás: irányítás nem változik, sebességek egyenlők', 'forgás: tengely pontjai állnak, többi körív', 'forgásnál a sebességek különbözők'],
    forras: '6-Merev testek, 5–6. dia' },

  { id: '6-ny09', t: '6', tip: 'ny', q: 'Milyen feltételek mellett forgat egy erő egy tengely körül, és mekkora a tengelyre vonatkozó forgatónyomatéka?',
    v: 'Csak az az erő forgathat, amelynek hatásvonala (1) <b>nem párhuzamos</b> a forgástengellyel és (2) <b>nem metszi</b> a tengelyt. A tengelyre merőleges síkban ható erő forgatónyomatéka az erő és az erőkar szorzata: $M_z = \\pm F\\cdot k$, ahol $k$ a tengely és a hatásvonal távolsága.',
    kulcs: ['hatásvonal nem párhuzamos a tengellyel', 'hatásvonal nem metszi a tengelyt', '$M_z = \\pm Fk$, $k$ erőkar'],
    forras: '6-Merev testek, 19. dia' },

  { id: '6-ny10', t: '6', tip: 'ny', q: 'Adja meg egy erő pontra vonatkozó forgatónyomatékát vektorként! Mekkora a nagysága?',
    v: 'A $P$ pontban támadó $\\underline{F}$ erő $O$ pontra vonatkozó forgatónyomatéka $\\underline{M} = \\underline{r}\\times\\underline{F}$, ahol $\\underline{r}$ az $O$-ból $P$-be mutató vektor. Nagysága a vektorszorzat abszolút értéke: $M = Fk = rF\\sin\\vartheta$, ahol $k = r\\sin\\vartheta$ az erőkar.',
    kulcs: ['$\\underline{M} = \\underline{r}\\times\\underline{F}$', '$M = rF\\sin\\vartheta = Fk$', '$k = r\\sin\\vartheta$ az erőkar'],
    forras: '6-Merev testek, 21. dia' },

  { id: '6-ny11', t: '6', tip: 'ny', q: 'Mikor van egyensúlyban egy rögzített ponttal rendelkező merev test?',
    v: 'Egy rögzített $O$ ponttal rendelkező merev test tetszőleges $\\underline{F}_1, \\underline{F}_2, \\ldots$ erők hatására akkor van egyensúlyban, ha az erők $O$ pontra vonatkozó forgatónyomatékainak vektori összege zérus: $\\sum\\underline{M}_i = 0$.',
    kulcs: ['rögzített $O$ pontra vett nyomatékok', 'vektori összegük zérus'],
    forras: '6-Merev testek, 23. dia' },

  { id: '6-ny12', t: '6', tip: 'ny', q: 'Mit jelent egy tetszőleges erőrendszer redukálása?',
    v: 'A merev test $A_1, \\ldots, A_n$ pontjaiban támadó $\\underline{F}_1, \\ldots, \\underline{F}_n$ erők rendszere helyettesíthető egy, a test tetszőleges $O$ pontjában támadó $\\underline{F} = \\sum\\underline{F}_i$ erővel és egy $\\underline{M} = \\sum\\underline{M}_i$ nyomatékú erőpárral. Egyensúlyban mindkettő nulla.',
    kulcs: ['tetszőleges $O$ pontban ható erő: $\\sum\\underline{F}_i$', '$\\underline{M} = \\sum\\underline{M}_i$ nyomatékú erőpár'],
    forras: '6-Merev testek, 27. dia' },

  { id: '6-ny13', t: '6', tip: 'ny', q: 'Hogyan számítjuk ki egy pontrendszer, illetve egy folytonos test súlypontját?',
    v: 'Pontrendszerre a tömegekkel súlyozott átlag: $\\underline{r}_s = \\frac{\\sum m_i\\underline{r}_i}{\\sum m_i}$ (koordinátánként, pl. $x_s = \\frac{\\sum m_ix_i}{\\sum m_i}$). Folytonos testre $m_i = \\rho\\Delta V$, és az összegből integrál lesz: $\\underline{r}_s = \\frac{\\int\\rho(\\underline{r})\\,\\underline{r}\\,dV}{m}$.',
    kulcs: ['$\\underline{r}_s = \\frac{\\sum m_i\\underline{r}_i}{\\sum m_i}$', 'koordinátánként külön', 'folytonos test: $\\int\\rho\\,\\underline{r}\\,dV / m$'],
    forras: '6-Merev testek, 29–31. dia' },

  { id: '6-ny14', t: '6', tip: 'ny', q: 'Mit nevezünk tehetetlenségi nyomatéknak? Mitől függ, és mi a mértékegysége?',
    v: 'A $z$ tengelyre vonatkozó tehetetlenségi nyomaték $\\Theta = \\sum m_il_i^2$ (folytonos testre $\\int\\rho\\,l^2\\,dV$), ahol $l_i$ a tömegpont távolsága a <b>forgástengelytől</b>. Függ a tömegtől, a tömegeloszlástól és a tengely helyzetétől. Mértékegysége kg·m². A forgásban a tömeg szerepét játssza.',
    kulcs: ['$\\Theta = \\sum m_il_i^2$', '$l_i$ a tengelytől mért távolság', 'tengelyfüggő; kg·m²'],
    forras: '6-Merev testek, 35., 37., 55. dia' },

  { id: '6-ny15', t: '6', tip: 'ny', q: 'Írja fel a rögzített tengely körül forgó merev test perdületét és mozgásegyenletét! Mi következik, ha $M_z = 0$?',
    v: 'Perdület: $N_z = \\omega_z\\sum m_il_i^2 = \\Theta\\omega_z$. A perdülettételből $\\frac{dN_z}{dt} = M_z$, így $\\Theta\\frac{d\\omega_z}{dt} = \\Theta\\frac{d^2\\varphi}{dt^2} = \\Theta\\beta = M_z$. Ha $M_z = 0$, akkor $\\omega = \\frac{d\\varphi}{dt} = $ állandó: a test egyenletesen forog.',
    kulcs: ['$N_z = \\Theta\\omega_z$', '$\\Theta\\beta = M_z$', '$M_z = 0$ esetén $\\omega$ állandó'],
    forras: '6-Merev testek, 34–35., 40. dia' },

  { id: '6-ny16', t: '6', tip: 'ny', q: 'Vezesse le a forgó merev test mozgási energiáját!',
    v: 'A mozgási energia a pontok energiáinak összege: $E_{kin} = \\frac12\\sum m_iv_i^2$. Forgásnál $v_i = \\omega l_i$, így $E_{kin} = \\frac12\\omega^2\\sum m_il_i^2 = \\frac12\\Theta\\omega^2$.',
    kulcs: ['$E = \\frac12\\sum m_iv_i^2$', '$v_i = \\omega l_i$', '$E_{kin} = \\frac12\\Theta\\omega^2$'],
    forras: '6-Merev testek, 46. dia' },

  { id: '6-ny17', t: '6', tip: 'ny', q: 'Mondja ki Steiner tételét, és értelmezze a benne szereplő mennyiségeket!',
    v: '$\\Theta_A = \\Theta_S + m\\cdot s^2$. $\\Theta_S$ a tömegközépponton (súlyponton) átmenő tengelyre, $\\Theta_A$ egy vele párhuzamos $A$ tengelyre vonatkozó tehetetlenségi nyomaték, $m$ a test tömege, $s$ a két tengely távolsága. Pl. rúd a végére: $\\frac{1}{12}mL^2 + m\\left(\\frac L2\\right)^2 = \\frac13 mL^2$.',
    kulcs: ['$\\Theta_A = \\Theta_S + m s^2$', 'párhuzamos tengelyek, az egyik a súlyponton át', '$s$ a tengelyek távolsága'],
    forras: '6-Merev testek, 48. dia' },

  { id: '6-ny18', t: '6', tip: 'ny', q: 'Mi a fizikai inga lengésideje? Mit jelentenek a képletben szereplő mennyiségek?',
    v: 'Mozgásegyenlet: $\\Theta\\frac{d^2\\varphi}{dt^2} = -mgs\\sin\\varphi$; kis kitérésre $\\sin\\varphi\\approx\\varphi$, ez harmonikus rezgés. Lengésidő: $T = 2\\pi\\sqrt{\\frac{\\Theta}{mgs}}$. $\\Theta$ a felfüggesztési tengelyre vett tehetetlenségi nyomaték, $s$ a tengely és a súlypont távolsága.',
    kulcs: ['$T = 2\\pi\\sqrt{\\Theta/(mgs)}$', 'kis kitérés ($\\sin\\varphi\\approx\\varphi$)', '$\\Theta$ a tengelyre, $s$ a súlypont távolsága'],
    forras: '6-Merev testek, 49–50. dia' },

  { id: '6-ny19', t: '6', tip: 'ny', q: 'Fogalmazza meg a perdület tételét pontrendszerre!',
    v: 'Egy mechanikai rendszer perdületének deriváltja egyenlő a rendszerre ható <b>külső</b> erők forgatónyomatékának eredőjével: $\\frac{d\\underline{N}}{dt} = \\underline{M}$, ahol $\\underline{N} = \\sum\\underline{r}_i\\times\\underline{p}_i$ és $\\underline{M} = \\sum\\underline{r}_i\\times\\underline{F}_i$.',
    kulcs: ['$\\frac{d\\underline{N}}{dt} = \\underline{M}$', 'csak a külső erők nyomatéka', '$\\underline{N} = \\sum\\underline{r}_i\\times\\underline{p}_i$'],
    forras: '6-Merev testek, 39. dia; Puska' },

  { id: '6-ny20', t: '6', tip: 'ny', q: 'Sorolja fel a haladó és a forgó mozgás mennyiségei közötti megfeleléseket!',
    v: '$x \\leftrightarrow \\varphi$, $v = \\frac{dx}{dt} \\leftrightarrow \\omega = \\frac{d\\varphi}{dt}$, $a \\leftrightarrow \\beta$, $m \\leftrightarrow \\Theta = \\sum m_il_i^2$, $F \\leftrightarrow M_z$, $p = mv \\leftrightarrow N_z = \\Theta\\omega$, $\\frac{dp}{dt} = F \\leftrightarrow \\frac{dN_z}{dt} = M_z$, $ma = F \\leftrightarrow \\Theta\\beta = M_z$, $\\frac12 mv^2 \\leftrightarrow \\frac12\\Theta\\omega^2$.',
    kulcs: ['$m \\leftrightarrow \\Theta$, $F \\leftrightarrow M_z$', '$p \\leftrightarrow N_z = \\Theta\\omega$', 'mozgásegyenlet és energia párja'],
    forras: '6-Merev testek, 51–61. dia' },

  /* ───────── Párbaj ───────── */

  { id: '6-pb01', t: '6', tip: 'pb', a: ['Haladó mozgás (transzláció)', 'Az irányítás nem változik, minden pont egyformán mozog.'], b: ['Forgás (rotáció)', 'A tengely pontjai állnak, a többiek körívet írnak le.'],
    s: [
      ['A test térbeli irányítása nem változik.', 'a'],
      ['A test térbeli irányítása megváltozik.', 'b'],
      ['A test minden pontjának sebessége ugyanaz.', 'a'],
      ['A pontok sebessége nem ugyanaz.', 'b', '$v_i = \\omega l_i$: a tengelytől távolabbi pont gyorsabb.'],
      ['Minden pont párhuzamos és egybevágó görbét ír le.', 'a'],
      ['A pályák a tengelyre merőleges síkokban fekvő körívek.', 'b'],
      ['Elég egyetlen pont (pl. a tömegközéppont) mozgását megadni.', 'a'],
      ['Egy meghatározott egyenes pontjai helyben maradnak.', 'b', 'Ez az egyenes a forgástengely.']
    ], forras: '6-Merev testek, 5–6. dia' },

  { id: '6-pb02', t: '6', tip: 'pb', a: ['Két ellentétes erő közös hatásvonalon', 'Egyenlő nagyságú, ellentétes irányú erők, egybeeső hatásvonallal.'], b: ['Erőpár', 'Antiparalel, egyenlő nagyságú erők, különböző hatásvonallal.'],
    s: [
      ['A merev test egyensúlyban van.', 'a', 'A dia szerint ehhez a hatásvonalaknak egybe kell esniük.'],
      ['A legegyszerűbb erőrendszer, amely nem helyettesíthető egyetlen erővel.', 'b'],
      ['A két erő hatásvonala különböző.', 'b'],
      ['A két erő hatásvonala egybeesik.', 'a'],
      ['A redukálásnál ez képviseli a $\\sum\\underline{M}_i$ nyomatékot.', 'b', 'Az erőrendszer egy erőre és egy $M$ nyomatékú erőpárra redukálható.'],
      ['A test forgatónyomatékok tekintetében is egyensúlyban van.', 'a'],
      ['Az erők vektori összege nulla, mégis forgatja a testet.', 'b', 'Ezért kell az egyensúlyhoz a nyomatéki feltétel is.']
    ], forras: '6-Merev testek, 12., 16., 27. dia' },

  { id: '6-pb03', t: '6', tip: 'pb', a: ['Haladó mozgás', 'Tömeg, erő, lendület.'], b: ['Forgó mozgás', 'Tehetetlenségi nyomaték, forgatónyomaték, perdület.'],
    s: [
      ['$p_x = m v_x$', 'a'],
      ['$N_z = \\Theta\\omega_z$', 'b'],
      ['$\\frac{dp_x}{dt} = F_x$', 'a', 'Impulzustétel.'],
      ['$\\frac{dN_z}{dt} = M_z$', 'b', 'Impulzusmomentum-tétel.'],
      ['$m\\frac{d^2x}{dt^2} = F_x$', 'a'],
      ['$\\Theta\\frac{d^2\\varphi}{dt^2} = M_z$', 'b'],
      ['$E_{kin} = \\frac12 m v^2$', 'a'],
      ['$E_{kin} = \\frac12\\Theta\\omega^2$', 'b'],
      ['$\\beta_z = \\frac{d\\omega_z}{dt}$', 'b', 'Szöggyorsulás, az $a_x = \\frac{dv_x}{dt}$ párja.']
    ], forras: '6-Merev testek, 51–61. dia' },

  { id: '6-pb04', t: '6', tip: 'pb', a: ['Súlypont', 'A tömegek súlyozott átlaghelye.'], b: ['Tehetetlenségi nyomaték', 'A forgással szembeni tehetetlenség mértéke.'],
    s: [
      ['$\\underline{r}_s = \\frac{\\sum m_i\\underline{r}_i}{\\sum m_i}$', 'a'],
      ['$\\Theta = \\sum m_i l_i^2$', 'b'],
      ['Mértékegysége kg·m².', 'b'],
      ['Ha itt támasztjuk alá a testet, bármely helyzetben egyensúlyban van.', 'a'],
      ['Értéke a választott tengelytől függ (Steiner-tétel).', 'b'],
      ['Homogén, állandó keresztmetszetű rúdnál a geometriai középpontban van.', 'a'],
      ['A forgás mozgásegyenletében a tömeg szerepét játssza.', 'b'],
      ['Két test esetén a nehezebbhez van közelebb.', 'a', 'Diás példa: 0,4 kg 2 m-nél és 0,6 kg 7 m-nél: $x_s = 5$ m.']
    ], forras: '6-Merev testek, 28–31., 35., 48., 55. dia; PróbaZH Merevtestek 4.' },
]);
