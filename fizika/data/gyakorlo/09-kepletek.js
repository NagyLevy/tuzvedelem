/* Elmélet gyakorló — Fejben tartsd képletek: csak ami NINCS a puskán (puska: false a leckékben),
   és ami a ZH-feladatokban kell. Forrás: a leckék diái és a tanári megoldások. kp: true → Ábrák és képletek mód. */
window.FIZ_GYAK = (window.FIZ_GYAK || []).concat([
  { id: '3a-kp01', t: '3a', tip: 'mc', kp: true, forras: '3a-Lendület diasor; GYF Lendület, erőlökés 3.',
    q: 'Mekkora az átlagos erő egy rövid ütközésnél (például ütő és labda között)?',
    o: ['$F_{\\text{átl}} = \\dfrac{\\Delta p}{\\Delta t}$', '$F_{\\text{átl}} = \\Delta p\\cdot\\Delta t$', '$F_{\\text{átl}} = \\dfrac{\\Delta t}{\\Delta p}$', '$F_{\\text{átl}} = \\dfrac{mv^2}{2\\Delta t}$'], a: [0],
    x: 'A lendület megváltozása osztva az erőhatás idejével. Golfos ZH-feladat: $p = 0{,}051\\cdot 80 = 4{,}08$ kg·m/s, $F = 4{,}08/0{,}006 = 680$ N (saját számolás). Ha a labda előtte állt, $\\Delta p = p$.' },

  { id: '3b-kp01', t: '3b', tip: 'mc', kp: true, forras: '3b-Munka, Energia diasor (munkatétel)',
    q: 'Mit mond ki a munkatétel?',
    o: ['$W = \\frac12 mv_2^2 - \\frac12 mv_1^2$', '$W = \\frac12 m(v_2 - v_1)^2$', '$W = m(v_2 - v_1)$', '$W = \\frac12 mv_2^2 + \\frac12 mv_1^2$'], a: [0],
    x: 'Az eredő erő munkája = a mozgási energia megváltozása. Fékútnál: $-\\mu mg\\,s = 0 - \\frac12 mv^2$, ebből $s = \\frac{v^2}{2\\mu g}$, a tömeg kiesik (saját számolás). ZH: 25 m/s, $\\mu = 0{,}8$ → kb. 39 m.' },

  { id: '3b-kp02', t: '3b', tip: 'mc', kp: true, forras: '3b-Munka, Energia diasor (mechanikai energia megmaradása)',
    q: 'Rugóhoz kötött test rezeg, csak a rugóerő hat rá. Melyik mennyiség állandó?',
    o: ['$\\frac12 mv^2 + \\frac12 Dx^2$', '$\\frac12 mv^2 - \\frac12 Dx^2$', '$\\frac12 mv^2 + Dx$', '$mv + Dx$'], a: [0],
    x: 'A mozgási és a rugalmas energia összege marad állandó: $\\frac12 mv^2 + \\frac12 Dx^2 = $ áll. Nehézségi erőnél ugyanígy: $\\frac12 mv_1^2 + mgz_1 = \\frac12 mv_2^2 + mgz_2$.' },

  { id: '4-kp01', t: '4', tip: 'mc', kp: true, forras: '4-Rezgéstan diasor (sebesség és gyorsulás)',
    q: 'Harmonikus rezgésnél mekkora a legnagyobb sebesség és a legnagyobb gyorsulás?',
    o: ['$v_{max} = A\\omega,\\ a_{max} = A\\omega^2$', '$v_{max} = A\\omega^2,\\ a_{max} = A\\omega$', '$v_{max} = \\frac{A}{\\omega},\\ a_{max} = \\frac{A}{\\omega^2}$', '$v_{max} = A\\omega,\\ a_{max} = A^2\\omega$'], a: [0],
    x: 'Deriválással: $v = A\\omega\\cos(\\omega t + \\alpha)$, $a = -A\\omega^2\\sin(\\omega t + \\alpha)$. A sebesség az egyensúlyi helyzetben, a gyorsulás a szélső helyzetben a legnagyobb. Hullámnál ugyanez a húr egy pontjára.' },

  { id: '4-kp02', t: '4', tip: 'mc', kp: true, forras: 'GYF Harmonikus rezgés 1. (tanári megoldás); ZH: A/3, 0,8A',
    q: 'A test az egyensúlyi helyzetből indul. Mennyi idő alatt ér $x$ kitérésbe ($T$ a rezgésidő)?',
    o: ['$t = \\dfrac{T}{2\\pi}\\arcsin\\dfrac{x}{A}$', '$t = \\dfrac{T}{2\\pi}\\arccos\\dfrac{x}{A}$', '$t = \\dfrac{x}{A}\\,T$', '$t = 2\\pi T\\arcsin\\dfrac{x}{A}$'], a: [0],
    x: 'Az egyensúlyból indul, ezért $x = A\\sin\\omega t$, és $\\omega = \\frac{2\\pi}{T}$. <b>Radiánban számolj!</b> Pl. $x = A/3$, $T = 1{,}5$ s: $t \\approx 0{,}081$ s; $x = 0{,}8A$, $T = 2{,}5$ s: $t \\approx 0{,}37$ s (saját számolás). Az arccos akkor kell, ha a szélső helyzetből indul.' },

  { id: '4-kp03', t: '4', tip: 'mc', kp: true, forras: '4-Rezgéstan diasor; GYF Csillapított rezgés 1.',
    q: 'A csillapított rezgés amplitúdója $t$ idő alatt $A_0$-ról $A$-ra csökken. Mekkora a csillapítási tényező?',
    o: ['$\\beta = \\dfrac{1}{t}\\ln\\dfrac{A_0}{A}$', '$\\beta = \\dfrac{A_0 - A}{t}$', '$\\beta = t\\ln\\dfrac{A_0}{A}$', '$\\beta = \\dfrac{1}{t}\\ln\\dfrac{A}{A_0}$'], a: [0],
    x: 'A puskán $A_0e^{-\\beta t}$ van, ezt kell átrendezni: $\\frac{A_0}{A} = e^{\\beta t}$. ZH: 15 cm → 5 cm, 25 s alatt: $\\beta = \\frac{\\ln 3}{25} \\approx 0{,}044$ 1/s (saját számolás). Az $\\ln\\frac{A}{A_0}$ negatív lenne.' },

  { id: '4-kp04', t: '4', tip: 'mc', kp: true, forras: '4-Rezgéstan diasor (lebegés)',
    q: 'Két közeli frekvenciájú ($\\nu_1$, $\\nu_2$) egyirányú rezgés összeadódik. Mekkora a lebegés frekvenciája?',
    o: ['$\\nu_l = \\nu_1 - \\nu_2$', '$\\nu_l = \\nu_1 + \\nu_2$', '$\\nu_l = \\dfrac{\\nu_1 + \\nu_2}{2}$', '$\\nu_l = \\nu_1\\nu_2$'], a: [0],
    x: 'A lebegés frekvenciája a két frekvencia különbsége, a periódusa $T_l = \\frac{1}{\\nu_1 - \\nu_2}$. A burkoló lassan, maga a rezgés gyorsan változik.' },

  { id: '5-kp01', t: '5', tip: 'mc', kp: true, forras: '5-Pontrendszerek diasor (rugalmatlan ütközés)',
    q: 'Tökéletesen rugalmatlan ütközés után mekkora a közös sebesség?',
    o: ['$v\' = \\dfrac{m_1v_1 + m_2v_2}{m_1 + m_2}$', '$v\' = \\dfrac{v_1 + v_2}{2}$', '$v\' = \\dfrac{m_1v_1 - m_2v_2}{m_1 - m_2}$', '$v\' = \\sqrt{\\dfrac{m_1v_1^2 + m_2v_2^2}{m_1 + m_2}}$'], a: [0],
    x: 'Együtt mennek tovább, csak a lendület marad meg: $m_1v_1 + m_2v_2 = (m_1 + m_2)v\'$. Az energia egy része elvész, ezért a gyökös (energiás) alak rossz. Szemben haladásnál az egyik sebesség negatív.' },

  { id: '5-kp02', t: '5', tip: 'mc', kp: true, forras: '5-Pontrendszerek diasor (ballisztikus inga); GYF Ballisztikus inga',
    q: 'Ballisztikus inga: $m_1$ lövedék, $m_2$ inga, $l$ fonálhossz, $\\alpha$ kitérési szög. Mekkora volt a lövedék sebessége?',
    o: ['$v_1 = \\dfrac{m_1 + m_2}{m_1}\\sqrt{2gl(1 - \\cos\\alpha)}$', '$v_1 = \\dfrac{m_1}{m_1 + m_2}\\sqrt{2gl(1 - \\cos\\alpha)}$', '$v_1 = \\dfrac{m_1 + m_2}{m_1}\\sqrt{2gl\\cos\\alpha}$', '$v_1 = \\sqrt{2gl(1 - \\cos\\alpha)}$'], a: [0],
    x: 'Két lépés. 1) Emelkedés (energia): $h = l(1 - \\cos\\alpha)$, $V = \\sqrt{2gh}$. 2) Ütközés (lendület): $m_1v_1 = (m_1 + m_2)V$. ZH: 10 kg homokzsák, 10 g golyó, 2 m, 18° → $v \\approx 1400$ m/s (saját számolás).' },

  { id: '5-kp03', t: '5', tip: 'mc', kp: true, forras: '5-Pontrendszerek diasor (ballisztikus inga)',
    q: 'Egy $l$ hosszú fonálon lógó inga $\\alpha$ szöggel tér ki. Mennyivel emelkedik meg?',
    o: ['$h = l(1 - \\cos\\alpha)$', '$h = l\\cos\\alpha$', '$h = l\\sin\\alpha$', '$h = l(1 - \\sin\\alpha)$'], a: [0],
    x: 'Kitérve a felfüggesztés alatt $l\\cos\\alpha$ mélyen van, nyugalomban $l$ mélyen. A különbség $l - l\\cos\\alpha$. A számológép most fokban legyen!' },

  { id: '5-kp04', t: '5', tip: 'mc', kp: true, forras: '5-Pontrendszerek diasor (rugalmas ütközés utáni sebességek)',
    q: 'Két egyenlő tömegű golyó egyenesen, centrálisan, tökéletesen rugalmasan ütközik. Mi történik?',
    o: ['Sebességet cserélnek', 'Mindkettő megáll', 'Együtt mennek tovább a sebességek átlagával', 'Mindkettő megtartja a sebessége nagyságát, csak visszafordul'], a: [0],
    x: 'A képletben $m_1 = m_2$: $v_1\' = v_2$ és $v_2\' = v_1$. A teljes képlet $v_1\' = \\frac{m_1 - m_2}{m_1 + m_2}v_1 + \\frac{2m_2}{m_1 + m_2}v_2$. Ezt a kedd reggeli ZH-lapra rá is írták, de fejből is tudd. Szemben haladásnál az egyik $v$ negatív!' },

  { id: '5-kp05', t: '5', tip: 'mc', kp: true, forras: '5-Pontrendszerek diasor (súllyal mozgatott kocsi)',
    q: 'Vízszintes, súrlódásmentes asztalon $m_2$ tömegű kocsi. Csigán átvetett fonálon $m_1$ tömegű test lóg rajta. Mekkora a gyorsulás?',
    o: ['$a = \\dfrac{m_1}{m_1 + m_2}g$', '$a = \\dfrac{m_2}{m_1 + m_2}g$', '$a = \\dfrac{m_1 - m_2}{m_1 + m_2}g$', '$a = g$'], a: [0],
    x: 'Csak a lógó test súlya gyorsít, de mindkét testet: $m_1g = (m_1 + m_2)a$. Kiinduló egyenletek: $m_1a = m_1g - F\'$ és $m_2a = F\'$.' },

  { id: '5-kp06', t: '5', tip: 'mc', kp: true, forras: '5-Pontrendszerek diasor (állócsigán átvetett fonál)',
    q: 'Állócsigán átvetett fonál két végén $m_1 > m_2$ tömegű test lóg. Mekkora a gyorsulás?',
    o: ['$a = \\dfrac{m_1 - m_2}{m_1 + m_2}g$', '$a = \\dfrac{m_1}{m_1 + m_2}g$', '$a = \\dfrac{m_1 + m_2}{m_1 - m_2}g$', '$a = \\dfrac{m_1 - m_2}{m_1}g$'], a: [0],
    x: 'A két súly különbsége gyorsít, a teljes tömeget: $(m_1 - m_2)g = (m_1 + m_2)a$. Kiinduló egyenletek: $m_1a = m_1g - F\'$ és $m_2a = F\' - m_2g$.' },

  { id: '6-kp01', t: '6', tip: 'mc', kp: true, forras: '6-Merev testek diasor (Steiner-tétel)',
    q: 'Mit mond ki a Steiner-tétel ($s$ a két párhuzamos tengely távolsága)?',
    o: ['$\\Theta_A = \\Theta_S + ms^2$', '$\\Theta_A = \\Theta_S - ms^2$', '$\\Theta_A = \\Theta_S + ms$', '$\\Theta_A = \\Theta_S\\cdot ms^2$'], a: [0],
    x: '$\\Theta_S$ a tömegközépponton átmenő tengelyre vonatkozik. A súlyponti tengelyre a legkisebb a tehetetlenségi nyomaték, minden más párhuzamos tengelyre nagyobb.' },

  { id: '6-kp02', t: '6', tip: 'mc', kp: true, forras: '6-Merev testek diasor (Steiner-tétel, rúd példa)',
    q: 'Mekkora egy vékony rúd ($m$, $L$) tehetetlenségi nyomatéka a <b>végén</b> átmenő, rá merőleges tengelyre?',
    o: ['$\\frac13 mL^2$', '$\\frac{1}{12} mL^2$', '$\\frac12 mL^2$', '$mL^2$'], a: [0],
    x: 'Steinerrel: $\\frac{1}{12}mL^2 + m\\left(\\frac L2\\right)^2 = \\frac13 mL^2$. Az $\\frac{1}{12}mL^2$ a középen átmenő tengelyre érvényes.' },

  { id: '6-kp03', t: '6', tip: 'mc', kp: true, forras: '6-Merev testek diasor (fizikai inga)',
    q: 'Mekkora a fizikai inga lengésideje ($s$ a tengely és a súlypont távolsága)?',
    o: ['$T = 2\\pi\\sqrt{\\dfrac{\\Theta}{mgs}}$', '$T = 2\\pi\\sqrt{\\dfrac{l}{g}}$', '$T = 2\\pi\\sqrt{\\dfrac{mgs}{\\Theta}}$', '$T = 2\\pi\\sqrt{\\dfrac{\\Theta}{ms}}$'], a: [0],
    x: '$\\Theta$ a felfüggesztési tengelyre értendő (Steiner!). A $2\\pi\\sqrt{l/g}$ a matematikai inga. Végén lengetett rúd: $T = 2\\pi\\sqrt{\\frac{2L}{3g}}$.' },

  { id: '6-kp04', t: '6', tip: 'mc', kp: true, forras: '6-Merev testek diasor (egyenletesen gyorsuló forgás)',
    q: 'Egy test nyugalomból, állandó $\\beta$ szöggyorsulással forog. Mekkora szöggel fordul el $t$ idő alatt?',
    o: ['$\\varphi = \\frac12\\beta t^2$', '$\\varphi = \\beta t$', '$\\varphi = \\beta t^2$', '$\\varphi = \\frac12\\beta t$'], a: [0],
    x: 'Pont mint az egyenletesen gyorsuló mozgás, csak szögekkel: $\\omega = \\omega_0 + \\beta t$, $\\varphi = \\frac12\\beta t^2$. Fordulatszám: $\\varphi / 2\\pi$.' },

  { id: '6-kp05', t: '6', tip: 'mc', kp: true, forras: 'PróbaZH Merevtestek 8. feladat (tanári megoldás); ZH: korong + fonal',
    q: 'Egy $m$ tömegű, $R$ sugarú korong kerületére tekert fonalat $F$ erővel húzunk. Mekkora a szöggyorsulás?',
    o: ['$\\beta = \\dfrac{2F}{mR}$', '$\\beta = \\dfrac{F}{mR}$', '$\\beta = \\dfrac{FR}{mR^2}$', '$\\beta = \\dfrac{2FR}{m}$'], a: [0],
    x: '$\\beta = \\frac{M}{\\Theta} = \\frac{FR}{\\frac12 mR^2} = \\frac{2F}{mR}$ (saját átrendezés). ZH: $F = 15{,}5$ N, 2 kg, 15 cm → $\\beta \\approx 103$ 1/s².' },

  { id: '7-kp01', t: '7', tip: 'mc', kp: true, forras: '7-Deformálható testek diasor (szakadás saját súly alatt)',
    q: 'Milyen hosszú függő huzal szakad el a saját súlya alatt ($\\sigma_{max}$ szakítószilárdság, $\\rho$ sűrűség)?',
    o: ['$L = \\dfrac{\\sigma_{max}}{\\rho g}$', '$L = \\dfrac{\\rho g}{\\sigma_{max}}$', '$L = \\dfrac{\\sigma_{max}}{\\rho}$', '$L = \\dfrac{\\sigma_{max}A}{\\rho g}$'], a: [0],
    x: '$\\sigma_{max} = \\frac{mg}{A} = \\frac{\\rho A L g}{A} = \\rho L g$. A keresztmetszet kiesik! Diás példa: 400 N/mm², 8 kg/dm³ → 5000 m.' },

  { id: '7-kp02', t: '7', tip: 'mc', kp: true, forras: '7-Deformálható testek diasor (végeken alátámasztott rúd)',
    q: 'A két végén alátámasztott rudat középen $F$ erő terheli. Mekkora a lehajlás?',
    o: ['$s\' = \\dfrac{1}{48E}\\dfrac{l^3}{I}F$', '$s = \\dfrac{1}{3E}\\dfrac{l^3}{I}F$', '$s\' = \\dfrac{1}{48E}\\dfrac{l^2}{I}F$', '$s\' = \\dfrac{1}{12E}\\dfrac{l^3}{I}F$'], a: [0],
    x: 'A puskán csak az <b>egyik végén befogott</b> rúd van: $s = \\frac{1}{3E}\\frac{l^3}{I}F$. A két végén alátámasztott rúdnál 48 áll a nevezőben. $I$ a felületi nyomaték (a diákon $T$).' },

  { id: '7-kp03', t: '7', tip: 'mc', kp: true, forras: '7-Deformálható testek diasor (torziós inga)',
    q: 'Mekkora a torziós inga lengésideje ($D^*$ a direkciós nyomaték)?',
    o: ['$T = 2\\pi\\sqrt{\\dfrac{\\Theta}{D^*}}$', '$T = 2\\pi\\sqrt{\\dfrac{D^*}{\\Theta}}$', '$T = 2\\pi\\sqrt{\\dfrac{\\Theta}{mgs}}$', '$T = 2\\pi\\sqrt{\\dfrac{m}{D^*}}$'], a: [0],
    x: 'Mint a rugós rezgő ($T = 2\\pi\\sqrt{m/D}$), csak $m \\to \\Theta$ és $D \\to D^*$. A torziós inga tehetetlenségi nyomaték mérésére jó.' },

  { id: '8-kp01', t: '8', tip: 'mc', kp: true, forras: '8-Hullámtan diasor (rugalmas hullám szilárd testben)',
    q: 'Mekkora a longitudinális és a transzverzális hullám sebessége szilárd testben?',
    o: ['$c_l = \\sqrt{\\dfrac{E}{\\rho}},\\ c_{tr} = \\sqrt{\\dfrac{G}{\\rho}}$', '$c_l = \\sqrt{\\dfrac{G}{\\rho}},\\ c_{tr} = \\sqrt{\\dfrac{E}{\\rho}}$', '$c_l = \\sqrt{\\dfrac{\\rho}{E}},\\ c_{tr} = \\sqrt{\\dfrac{\\rho}{G}}$', '$c_l = \\dfrac{E}{\\rho},\\ c_{tr} = \\dfrac{G}{\\rho}$'], a: [0],
    x: 'Longitudinálisnál nyújtás van ($E$), transzverzálisnál nyírás ($G$). Mivel $E > G$, a longitudinális gyorsabb, kb. $c_l \\approx 2c_{tr}$. Ez volt a pénteki ZH 2. kérdése.' },

  { id: '8-kp02', t: '8', tip: 'mc', kp: true, forras: '8-Hullámtan diasor (gömbhullám)',
    q: 'Pontszerű forrás gömbhulláma: hogyan változik az amplitúdó a forrástól mért $r$ távolsággal?',
    o: ['$\\dfrac{A}{r}$ szerint csökken', '$\\dfrac{A}{r^2}$ szerint csökken', 'Állandó marad', '$A\\cdot r$ szerint nő'], a: [0],
    x: '$Z(r,t) = \\frac{A}{r}\\sin\\left(\\omega\\left(t - \\frac{r}{c}\\right) + \\alpha\\right)$. Az intenzitás az amplitúdó négyzetével arányos, az csökken $1/r^2$ szerint. Ez a csapda.' },

  { id: '9-kp01', t: '9', tip: 'mc', kp: true, forras: '9-Hangtan diasor (húr sajátfrekvenciái)',
    q: 'Mekkorák egy $l$ hosszú, $F$ erővel feszített húr sajátfrekvenciái ($q$ keresztmetszet, $\\rho$ sűrűség)?',
    o: ['$f_n = \\dfrac{n}{2l}\\sqrt{\\dfrac{F}{q\\rho}}$', '$f_n = \\dfrac{n}{l}\\sqrt{\\dfrac{F}{q\\rho}}$', '$f_n = \\dfrac{n}{4l}\\sqrt{\\dfrac{F}{q\\rho}}$', '$f_n = \\dfrac{2l}{n}\\sqrt{\\dfrac{F}{q\\rho}}$'], a: [0],
    x: '$q\\rho = \\mu$ (tömeg per hossz), így ez $f_n = \\frac{n}{2l}v$ a puskás $v = \\sqrt{F/\\mu}$-vel. Mindkét vég rögzített: $\\lambda_n = \\frac{2l}{n}$.' },

  { id: '9-kp02', t: '9', tip: 'mc', kp: true, forras: '9-Hangtan diasor (nyitott síp)',
    q: 'Mekkorák a <b>mindkét végén nyitott</b> síp sajátfrekvenciái?',
    o: ['$f_n = n\\cdot\\dfrac{c}{2l}$', '$f_n = (2n - 1)\\cdot\\dfrac{c}{4l}$', '$f_n = n\\cdot\\dfrac{c}{4l}$', '$f_n = n\\cdot\\dfrac{2l}{c}$'], a: [0],
    x: 'Két végén duzzadóhely, alaphangnál egy félhullám: $l = \\frac{\\lambda}{2}$. Minden felhang megszólal: $f_n = n f_1$. ZH: 31 cm, 340 m/s → $f_1 \\approx 548$ Hz, $f_2 \\approx 1097$ Hz.' },

  { id: '9-kp03', t: '9', tip: 'mc', kp: true, forras: '9-Hangtan diasor (zárt síp)',
    q: 'Mekkorák az <b>egyik végén zárt</b> síp sajátfrekvenciái?',
    o: ['$f_n = (2n - 1)\\cdot\\dfrac{c}{4l}$', '$f_n = n\\cdot\\dfrac{c}{2l}$', '$f_n = n\\cdot\\dfrac{c}{4l}$', '$f_n = (2n + 1)\\cdot\\dfrac{c}{2l}$'], a: [0],
    x: 'Zárt végen csomópont, nyitott végen duzzadóhely, alaphangnál egy negyed hullám: $l = \\frac{\\lambda}{4}$. Csak a páratlan felhangok szólnak: $f_1$, $3f_1$, $5f_1$…' },

  { id: '9-kp04', t: '9', tip: 'mc', kp: true, forras: '9-Hangtan diasor (zárt síp)',
    q: 'Hogyan aránylik egy zárt síp alaphangja egy ugyanolyan hosszú nyitott sípéhoz?',
    o: ['Egy oktávval mélyebb (fele akkora frekvencia)', 'Egy oktávval magasabb (kétszeres frekvencia)', 'Ugyanakkora', 'Negyed akkora a frekvenciája'], a: [0],
    x: 'Zárt: $f_1 = \\frac{c}{4l}$, nyitott: $f_1 = \\frac{c}{2l}$. A hányados 1 : 2, ez egy oktáv (az oktáv frekvenciaaránya 2 : 1).' },

  { id: '10-kp01', t: '10', tip: 'mc', kp: true, forras: '10-Optika (fénysebesség közegben)',
    q: 'Mekkora a fény sebessége egy $n$ törésmutatójú közegben?',
    o: ['$c_{közeg} = \\dfrac{c}{n}$', '$c_{közeg} = c\\cdot n$', '$c_{közeg} = \\dfrac{n}{c}$', '$c_{közeg} = c(n - 1)$'], a: [0],
    x: 'A közegben lassabb, mert $n > 1$. Víz: $n = 1{,}333$, $c_{víz} \\approx 2{,}25\\cdot 10^8$ m/s. A frekvencia nem változik, a hullámhossz rövidül.' },

  { id: '10-kp02', t: '10', tip: 'mc', kp: true, forras: '10-Optika (Brewster-szög)',
    q: 'Mi a Brewster-szög feltétele ($n$ a törésmutató)?',
    o: ['$\\operatorname{tg}\\alpha_B = n$', '$\\sin\\alpha_B = n$', '$\\operatorname{tg}\\alpha_B = \\dfrac{1}{n}$', '$\\cos\\alpha_B = \\dfrac{1}{n}$'], a: [0],
    x: 'Ekkor a visszavert és a megtört sugár merőleges ($\\alpha_B + \\beta = 90°$), és a visszavert fény teljesen poláros. Levezetés: Snellius + $\\sin(90° - \\alpha_B) = \\cos\\alpha_B$.' }
]);
