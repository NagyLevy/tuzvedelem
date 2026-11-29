/* Elmélet gyakorló — 4 Rezgéstan. Forrás: 4-Rezgéstan.ppt látható diái (a diaszámok az eredeti, a dián nyomtatott számok, 2–57.),
   puska, PróbaZH Rezgések (tanári megoldással), MINTA vizsga 4., lecke-adat (04-rezgestan.js), roadmap (04-rezgesek.js). */
window.FIZ_GYAK = (window.FIZ_GYAK || []).concat([

  /* ---------- Feleletválasztós ---------- */

  { id: '4-mc01', t: '4', tip: 'mc', q: 'A diák definíciója szerint mikor végez egy test rezgőmozgást?',
    o: ['Ha mozgása során többször visszatér a tér egy adott pontjába.', 'Ha egyenes mentén, állandó sebességgel mozog.', 'Ha a pályája kör.', 'Ha a rá ható erők eredője mindig nulla.'], a: [0],
    x: 'A definíció csak annyit kér, hogy a test <b>többször visszatérjen</b> a tér egy adott pontjába. A pálya nem kell, hogy egyenes vagy kör legyen: a dián egy hurkolt görbe látható.', forras: '4-Rezgéstan, 2. dia' },

  { id: '4-mc02', t: '4', tip: 'mc', q: 'Melyik a rezgőmozgás dinamikai (erőtani) feltétele?',
    o: ['Van egy pont, ahol a test erőmentes, $\\sum F_i(x_0)=0$, és innen kimozdítva visszatérítő erő hat rá.', 'Van egy pont, ahol a test erőmentes, és innen kimozdítva az egyensúlyi helyzettől távolító erő hat rá.', 'A testre mindenhol állandó nagyságú és irányú erő hat.', 'A test sebessége mindenhol állandó.'], a: [0],
    x: 'Két feltétel kell: (1) erőmentes egyensúlyi pont, (2) kimozdításkor az egyensúlyi hely felé mutató, <b>visszatérítő</b> erő. Távolító erőnél (domb teteje) a test elgurul, nem rezeg.', forras: '4-Rezgéstan, 3–4. dia; PróbaZH Rezgések 2.' },

  { id: '4-mc03', t: '4', tip: 'mc', q: 'Milyen az $F(x)$ erőfüggvény annak az $x_0$ egyensúlyi helyzetnek a környezetében, amely körül rezgés alakulhat ki?',
    o: ['Monoton fogyó', 'Monoton növő', 'Állandó, nullától különböző', 'Az $x_0$ környezetében mindenhol nulla'], a: [0],
    x: 'A 4. dia szerint az erőfüggvény az egyensúlyi helyzet környezetében <b>monoton fogyó</b>: jobbra kitérítve negatív (balra húzó), balra kitérítve pozitív erő hat. A monoton növő $F(x)$ a domb teteje: ott a test eltávolodik.', forras: '4-Rezgéstan, 4. dia' },

  { id: '4-mc04', t: '4', tip: 'mc', q: 'Mekkora a $D$ rugóállandójú rugón rezgő, $m$ tömegű test körfrekvenciája?',
    o: ['$\\omega=\\sqrt{D/m}$', '$\\omega=\\sqrt{m/D}$', '$\\omega=D/m$', '$\\omega=\\sqrt{D\\cdot m}$'], a: [0],
    x: 'Newton II.: $ma=-Dx$, harmonikus rezgésnél $a=-\\omega^2x$. Összevetve $\\omega^2=D/m$. A csapda a felcserélt tört és a hiányzó gyök.', forras: '4-Rezgéstan, 8. dia; Puska' },

  { id: '4-mc05', t: '4', tip: 'mc', q: 'Egy rugós rezgő frekvenciája az alábbiak közül melyiktől <b>nem</b> függ?',
    o: ['Az amplitúdótól', 'A rugóállandótól', 'A test tömegétől', 'A $D/m$ hányadostól'], a: [0],
    x: '$\\omega=2\\pi f=\\sqrt{D/m}$: csak a rugóállandó és a tömeg van benne. Az amplitúdó nem szerepel, tehát a frekvencia független tőle.', forras: '4-Rezgéstan, 8. dia; PróbaZH Rezgések 1. (tanári megoldás)' },

  { id: '4-mc06', t: '4', tip: 'mc', q: 'Melyik a harmonikus rezgőmozgás dinamikai alapegyenlete (differenciálegyenlete)?',
    o: ['$\\dfrac{d^2x}{dt^2}=-\\omega^2x$', '$\\dfrac{d^2x}{dt^2}=\\omega^2x$', '$\\dfrac{dx}{dt}=-\\omega x$', '$\\dfrac{d^2x}{dt^2}=-\\omega x$'], a: [0],
    x: 'A gyorsulás (a kitérés második deriváltja) a kitérés $-\\omega^2$-szerese. Előjel nélkül nem lenne visszatérítő, négyzet nélkül nem stimmelne a mértékegység.', forras: '4-Rezgéstan, 8. dia' },

  { id: '4-mc07', t: '4', tip: 'mc', q: 'Mi a frekvencia (rezgésszám) mértékegysége?',
    o: ['$1/\\mathrm{s}$, azaz hertz (Hz)', 'másodperc (s)', '$\\mathrm{m/s}$', '$\\mathrm{N/m}$'], a: [0],
    x: '$f=1/T$, ezért a mértékegysége $1/\\mathrm{s}$ = Hz. A másodperc a periódusidő ($T$) egysége, a N/m a rugóállandóé.', forras: '4-Rezgéstan, 13. dia' },

  { id: '4-mc08', t: '4', tip: 'mc', q: 'Melyik összefüggés helyes a körfrekvencia, a frekvencia és a periódusidő között?',
    o: ['$\\omega=2\\pi f=\\dfrac{2\\pi}{T}$', '$\\omega=\\dfrac{f}{2\\pi}=\\dfrac{1}{2\\pi T}$', '$\\omega=2\\pi T$', '$\\omega=f=\\dfrac{1}{T}$'], a: [0],
    x: 'A 13. dia: $f=1/T$ és $\\omega=2\\pi f=2\\pi/T$. Az $\\omega$ és az $f$ nem ugyanaz, $2\\pi$ a szorzó köztük.', forras: '4-Rezgéstan, 13. dia' },

  { id: '4-mc09', t: '4', tip: 'mc', q: 'Az $x(t)=A\\sin(\\omega t+\\alpha)$ rezgés sebessége:',
    o: ['$v(t)=A\\omega\\cos(\\omega t+\\alpha)$', '$v(t)=-A\\omega\\cos(\\omega t+\\alpha)$', '$v(t)=A\\omega^2\\cos(\\omega t+\\alpha)$', '$v(t)=\\dfrac{A}{\\omega}\\cos(\\omega t+\\alpha)$'], a: [0],
    x: 'A sebesség a kitérés idő szerinti deriváltja: $\\sin$-ből $\\cos$ lesz, és kijön egy $\\omega$ szorzó. A $-\\omega^2$ a gyorsulásnál jelenik meg.', forras: '4-Rezgéstan, 14. dia' },

  { id: '4-mc10', t: '4', tip: 'mc', q: 'Mit fejez ki az $a_x=-\\omega^2x$ összefüggés?',
    o: ['A gyorsulás arányos a kitéréssel, és azzal mindig ellentétes irányú.', 'A gyorsulás arányos a kitéréssel, és azzal mindig azonos irányú.', 'A gyorsulás arányos a sebességgel.', 'A gyorsulás nagysága állandó.'], a: [0],
    x: 'A 18. dia szövege: „a gyorsulás arányos a kitéréssel, azzal mindig ellentétes irányú.” Ezt a mínuszjel mutatja.', forras: '4-Rezgéstan, 18. dia' },

  { id: '4-mc11', t: '4', tip: 'mc', q: 'Harmonikus rezgésnél hol a legnagyobb a test gyorsulásának nagysága?',
    o: ['A két szélső helyzetben ($x=\\pm A$)', 'Az egyensúlyi helyzetben ($x=0$)', 'Az $x=A/2$ helyen', 'Mindenhol ugyanakkora'], a: [0],
    x: '$a=-\\omega^2x$, tehát a gyorsulás ott a legnagyobb, ahol a kitérés: a szélső helyzetben, $a_{max}=A\\omega^2$. Az egyensúlyi helyzetben a gyorsulás nulla.', forras: '4-Rezgéstan, 14. és 18. dia' },

  { id: '4-mc12', t: '4', tip: 'mc', q: 'Harmonikus rezgésnél hol a legnagyobb a test sebessége?',
    o: ['Az egyensúlyi helyzetben ($x=0$)', 'A két szélső helyzetben ($x=\\pm A$)', 'Az $x=A/2$ helyen', 'Mindenhol ugyanakkora'], a: [0],
    x: 'Az energia állandó: $\\frac12mv^2+\\frac12Dx^2=\\frac12DA^2$. A mozgási energia (és a sebesség) ott a legnagyobb, ahol $x=0$: $v_{max}=A\\omega$. A szélső helyzetben a test egy pillanatra megáll.', forras: '4-Rezgéstan, 14. és 17. dia' },

  { id: '4-mc13', t: '4', tip: 'mc', q: 'Mekkora a harmonikus rezgés teljes mechanikai energiája?',
    o: ['$E=\\frac12DA^2$', '$E=\\frac12DA$', '$E=DA^2$', '$E=\\frac12mA^2$'], a: [0],
    x: '$E=\\frac12mv^2+\\frac12Dx^2=\\frac12m\\omega^2A^2=\\frac12DA^2$. Az amplitúdó a <b>négyzeten</b> szerepel, és $\\frac12$ a szorzó.', forras: '4-Rezgéstan, 17. dia; Puska' },

  { id: '4-mc14', t: '4', tip: 'mc', q: 'Ugyanazon a rugón kétszeres amplitúdóval rezegtetjük a testet. Hogyan változik a rezgés mechanikai energiája?',
    o: ['A négyszeresére nő', 'A kétszeresére nő', 'Nem változik', 'A felére csökken'], a: [0],
    x: '$E=\\frac12DA^2$: az energia az amplitúdó négyzetével arányos, $2^2=4$. A frekvencia viszont nem változik.', forras: '4-Rezgéstan, 17. dia' },

  { id: '4-mc15', t: '4', tip: 'mc', q: 'Milyen mozgás merőleges vetülete harmonikus rezgőmozgás a diák szerint?',
    o: ['Körpályán egyenletesen mozgó pont vetülete a kör síkjában fekvő egyenesre', 'Körpályán egyenletesen gyorsuló pont vetülete a kör síkjára merőleges egyenesre', 'Egyenes vonalú egyenletes mozgást végző pont vetülete', 'Szabadon eső test vetülete'], a: [0],
    x: 'A 11–12. dia: „Körpályán egyenletesen mozgó pont merőleges vetülete a kör síkjában fekvő egyenesre harmonikus rezgőmozgást végez.” A kör sugara az amplitúdó, a szögsebesség az $\\omega$.', forras: '4-Rezgéstan, 11–12. dia' },

  { id: '4-mc16', t: '4', tip: 'mc', q: 'Egy test $x(t)=A\\sin(\\omega t+\\alpha)$ szerint rezeg. A $t=0$ pillanatban a kitérése $+A$. Mekkora a kezdőfázis?',
    o: ['$\\alpha=\\pi/2$', '$\\alpha=0$', '$\\alpha=\\pi$', '$\\alpha=-\\pi/2$'], a: [0],
    x: '$A\\sin\\alpha=A$, tehát $\\sin\\alpha=1$, $\\alpha=\\pi/2$ (90°). A diás feladatban ($A=13$ cm, kezdetben $+13$ cm) is ez jön ki. $\\alpha=0$ akkor lenne, ha a test az egyensúlyi helyzetből indulna.', forras: '4-Rezgéstan, 16. dia' },

  { id: '4-mc17', t: '4', tip: 'mc', q: 'Mekkora az $l$ hosszúságú matematikai inga lengésideje kis kitérésnél?',
    o: ['$T_0=2\\pi\\sqrt{\\dfrac{l}{g}}$', '$T_0=2\\pi\\sqrt{\\dfrac{g}{l}}$', '$T_0=2\\pi\\dfrac{l}{g}$', '$T_0=\\dfrac{1}{2\\pi}\\sqrt{\\dfrac{l}{g}}$'], a: [0],
    x: '$\\omega=\\sqrt{g/l}$, és $T_0=2\\pi/\\omega=2\\pi\\sqrt{l/g}$. A $\\sqrt{g/l}$ a körfrekvencia, nem a periódusidő: ez a tipikus csere.', forras: '4-Rezgéstan, 23. dia; Puska' },

  { id: '4-mc18', t: '4', tip: 'mc', q: 'Milyen feltétel mellett tekinthető a matematikai inga mozgása harmonikus rezgőmozgásnak?',
    o: ['Kis kitérésnél, mert ekkor $\\sin\\varphi\\approx\\varphi$', 'Kis tömegnél, mert ekkor elhanyagolható a nehézségi erő', 'Rövid fonálnál, mert ekkor nincs centripetális erő', 'Bármekkora kitérésnél, mert az inga mindig harmonikus'], a: [0],
    x: 'A pontos egyenlet $\\ddot\\varphi=-\\frac{g}{l}\\sin\\varphi$. Csak kis szögnél írható $\\sin\\varphi\\approx\\varphi$, és csak ekkor lesz $\\ddot\\varphi=-\\omega^2\\varphi$ alakú.', forras: '4-Rezgéstan, 23. dia; PróbaZH Rezgések 3.' },

  { id: '4-mc19', t: '4', tip: 'mc', q: 'Egy matematikai inga fonalát a négyszeresére hosszabbítjuk. Hogyan változik a lengésidő (kis kitérésnél)?',
    o: ['A kétszeresére nő', 'A négyszeresére nő', 'A felére csökken', 'Nem változik'], a: [0],
    x: '$T_0=2\\pi\\sqrt{l/g}$: a lengésidő a hossz <b>gyökével</b> arányos. $\\sqrt4=2$, tehát kétszeres.', forras: '4-Rezgéstan, 23. dia' },

  { id: '4-mc20', t: '4', tip: 'mc', q: 'Melyik erő téríti vissza a matematikai ingát az egyensúlyi helyzet felé?',
    o: ['A nehézségi erő pálya menti (érintő irányú) összetevője, $mg\\sin\\varphi$', 'A fonálerő ($F\'$)', 'A nehézségi erő fonál irányú összetevője, $mg\\cos\\varphi$', 'A közegellenállási erő'], a: [0],
    x: 'A pálya mentén: $m\\frac{d^2s}{dt^2}=-mg\\sin\\varphi$. A fonálerő és az $mg\\cos\\varphi$ a fonál irányában hat, ezek adják a körpályán tartó $m\\frac{v^2}{l}$ erőt.', forras: '4-Rezgéstan, 22. dia' },

  { id: '4-mc21', t: '4', tip: 'mc', q: 'Melyik a matematikai inga (nem közelített) mozgásegyenlete?',
    o: ['$\\dfrac{d^2\\varphi}{dt^2}=-\\dfrac{g}{l}\\sin\\varphi$', '$\\dfrac{d^2\\varphi}{dt^2}=-\\dfrac{l}{g}\\sin\\varphi$', '$\\dfrac{d^2\\varphi}{dt^2}=-\\dfrac{g}{l}\\cos\\varphi$', '$\\dfrac{d^2\\varphi}{dt^2}=\\dfrac{g}{l}\\sin\\varphi$'], a: [0],
    x: '$s=l\\varphi$-t beírva az $m\\ddot s=-mg\\sin\\varphi$ egyenletbe: $\\ddot\\varphi=-\\frac{g}{l}\\sin\\varphi$. A visszatérítést a $\\sin$-os tag és a mínuszjel adja.', forras: '4-Rezgéstan, 22. dia' },

  { id: '4-mc22', t: '4', tip: 'mc', q: 'Mire alkalmas eszköz a diák szerint a matematikai inga?',
    o: ['A nehézségi gyorsulás ($g$) mérésére', 'A test tömegének mérésére', 'Rugóállandó mérésére', 'A csillapítási tényező mérésére'], a: [0],
    x: 'A lengésidő csak $l$-től és $g$-től függ: $T_0=2\\pi\\sqrt{l/g}$. Ismert hossznál a lengésidőből $g$ kiszámítható. A tömegtől nem függ, ezért arra nem jó.', forras: '4-Rezgéstan, 23. dia' },

  { id: '4-mc23', t: '4', tip: 'mc', q: 'Mekkora az $x_0$ egyensúlyi helyzet körüli kis rezgések körfrekvenciája, ha a testre $F(x)$ erő hat?',
    o: ['$\\omega=\\sqrt{-\\dfrac1m\\left(\\dfrac{dF}{dx}\\right)_{x_0}}$', '$\\omega=\\sqrt{\\dfrac1m\\left(\\dfrac{dF}{dx}\\right)_{x_0}}$', '$\\omega=\\sqrt{-m\\left(\\dfrac{dF}{dx}\\right)_{x_0}}$', '$\\omega=\\sqrt{-\\dfrac{F(x_0)}{m}}$'], a: [0],
    x: 'Az erőfüggvényt az $x_0$-beli érintővel közelítjük: $F(x_0+\\Delta x)\\approx\\left(\\frac{dF}{dx}\\right)_{x_0}\\Delta x=-D\\,\\Delta x$. Tehát $D=-\\frac{dF}{dx}$, és $\\omega=\\sqrt{D/m}$. Az $F(x_0)$ nulla, abból nem jön semmi.', forras: '4-Rezgéstan, 30. dia; Puska' },

  { id: '4-mc24', t: '4', tip: 'mc', q: 'Egy testre $F(x)=x^4-x^2-12$ erő hat (SI). Egyensúlyi helyei $x=-2$ és $x=2$. Melyik körül alakulhat ki rezgés?',
    o: ['$x=-2$ körül, mert ott $dF/dx=-28\\lt 0$', '$x=2$ körül, mert ott $dF/dx=28\\gt 0$', 'Mindkettő körül, mert mindkettőben $F=0$', 'Az $x=0$ körül, mert ott a legkisebb az erő'], a: [0],
    x: '$\\frac{dF}{dx}=4x^3-2x$. Az $x=-2$ helyen $-28$ (monoton csökkenő $F$, visszatérítő erő), az $x=2$ helyen $+28$ (távolító erő). Az $F=0$ csak az egyensúly feltétele, a rezgéshez negatív derivált is kell.', forras: '4-Rezgéstan, 31. dia' },

  { id: '4-mc25', t: '4', tip: 'mc', q: 'Milyen alakú a csillapított rezgésnél figyelembe vett közegellenállási erő?',
    o: ['$F_{közeg}=-C\\cdot v$', '$F_{közeg}=-C\\cdot x$', '$F_{közeg}=-C\\cdot a$', '$F_{közeg}=+C\\cdot v$'], a: [0],
    x: 'A 32. dia: $F_{közeg}=-C\\,v=-C\\frac{dx}{dt}$. A sebességgel arányos, és azzal ellentétes irányú. A $-Cx$ alak rugóerő lenne.', forras: '4-Rezgéstan, 32. dia' },

  { id: '4-mc26', t: '4', tip: 'mc', q: 'Mi a $\\beta$ csillapítási tényező a közegellenállás $C$ együtthatójával kifejezve?',
    o: ['$\\beta=\\dfrac{C}{2m}$', '$\\beta=\\dfrac{C}{m}$', '$\\beta=\\dfrac{2C}{m}$', '$\\beta=\\dfrac{D}{2m}$'], a: [0],
    x: 'Az $m\\ddot x=-C\\dot x-Dx$ egyenletet $m$-mel osztva $\\ddot x+\\frac{C}{m}\\dot x+\\frac{D}{m}x=0$, és ezt $\\ddot x+2\\beta\\dot x+\\omega_0^2x=0$ alakba írjuk. Tehát $2\\beta=C/m$.', forras: '4-Rezgéstan, 32. dia; Puska' },

  { id: '4-mc27', t: '4', tip: 'mc', q: 'Hogyan változik a csillapított rezgés amplitúdója az időben?',
    o: ['Exponenciálisan csökken: $A(t)=A_0e^{-\\beta t}$', 'Lineárisan csökken: $A(t)=A_0-\\beta t$', 'Exponenciálisan nő: $A(t)=A_0e^{\\beta t}$', 'Állandó marad, csak a frekvencia csökken'], a: [0],
    x: 'A 33. dia: $A(t)=A_0e^{-\\beta t}$. Az ábrán a kitérés az $\\pm A_0e^{-\\beta t}$ burkolók között rezeg.', forras: '4-Rezgéstan, 33. dia' },

  { id: '4-mc28', t: '4', tip: 'mc', q: 'Mekkora a csillapított rezgés körfrekvenciája ($\\omega_{cs}$)?',
    o: ['$\\omega_{cs}=\\sqrt{\\omega_0^2-\\beta^2}$', '$\\omega_{cs}=\\sqrt{\\omega_0^2+\\beta^2}$', '$\\omega_{cs}=\\omega_0-\\beta$', '$\\omega_{cs}=\\omega_0$, a csillapítás nem változtat rajta'], a: [0],
    x: 'A 33. dia: $\\omega_{cs}=\\sqrt{\\omega_0^2-\\beta^2}$, tehát kisebb, mint a csillapítatlan $\\omega_0$. A pluszjeles alak ($\\omega_0=\\sqrt{\\omega_{cs}^2+\\beta^2}$) a visszafelé rendezett képlet, nem $\\omega_{cs}$.', forras: '4-Rezgéstan, 33. dia; Puska' },

  { id: '4-mc29', t: '4', tip: 'mc', q: 'Mi a csillapítási tényező ($\\beta$) mértékegysége?',
    o: ['$1/\\mathrm{s}$', '$\\mathrm{s}$', '$\\mathrm{m/s}$', '$\\mathrm{N/m}$'], a: [0],
    x: 'Az $e^{-\\beta t}$ kitevője mértékegység nélküli, tehát $\\beta$ egysége $1/\\mathrm{s}$. A diás feladatokban is így áll: $\\beta=31{,}2\\ \\frac1s$, $\\beta=0{,}072\\ \\frac1s$.', forras: '4-Rezgéstan, 34. dia' },

  { id: '4-mc30', t: '4', tip: 'mc', q: 'Mi történik, ha a csillapítás nagyon erős, $\\beta=\\omega_0$ vagy $\\beta\\gg\\omega_0$?',
    o: ['A test lengés nélkül tér vissza az egyensúlyi helyzetbe.', 'A test a $\\omega_0$-nál nagyobb körfrekvenciával leng.', 'Rezonancia lép fel.', 'Az amplitúdó időben nő.'], a: [0],
    x: 'A 33. dia jobb oldali grafikonján $\\beta=\\omega_0$ és $\\beta\\gg\\omega_0$ esetén a kitérés átlendülés nélkül csökken. Lengés csak $\\beta\\lt\\omega_0$ esetén van (a puska is így adja meg a képletet).', forras: '4-Rezgéstan, 33. dia; Puska' },

  { id: '4-mc31', t: '4', tip: 'mc', q: 'A gerjesztett rezgés egyenlete $\\ddot x+2\\beta\\dot x+\\omega_0^2x=a_0\\sin\\omega_gt$. Mi az $a_0$?',
    o: ['$F_0/m$', '$F_0\\cdot m$', '$D/m$', '$C/(2m)$'], a: [0],
    x: 'Az $m\\ddot x=-C\\dot x-Dx+F_0\\sin\\omega_gt$ egyenletet $m$-mel osztjuk, így a jobb oldalon $\\frac{F_0}{m}\\sin\\omega_gt$ áll. A $D/m$ az $\\omega_0^2$, a $C/(2m)$ a $\\beta$.', forras: '4-Rezgéstan, 36. dia' },

  { id: '4-mc32', t: '4', tip: 'mc', q: 'Milyen körfrekvenciával rezeg tartósan (a bekapcsolás után elég sokára) egy gerjesztett rezgő rendszer?',
    o: ['A gerjesztő erő körfrekvenciájával, $\\omega_g$-vel', 'A saját körfrekvenciájával, $\\omega_0$-val', 'A csillapított rezgés körfrekvenciájával, $\\omega_{cs}$-sel', '$\\omega_0-\\omega_g$ körfrekvenciával'], a: [0],
    x: '$x(t)=A_g\\sin(\\omega_gt+\\delta)+Ae^{-\\beta t}\\sin(\\omega_{cs}t+\\varphi_0)$. A második tag lecseng, marad az $\\omega_g$-s tag. A tanári válasz is: „nem a sajátfrekvenciáján, hanem a külső hatás frekvenciáján fog rezegni”.', forras: '4-Rezgéstan, 37. dia; PróbaZH Rezgések 5. (tanári megoldás)' },

  { id: '4-mc33', t: '4', tip: 'mc', q: 'A gerjesztett rezgés kitérése $x(t)=A_g\\sin(\\omega_gt+\\delta)+Ae^{-\\beta t}\\sin(\\omega_{cs}t+\\varphi_0)$. Mi a szerepe a második tagnak?',
    o: ['Kezdeti (bekapcsolási) rész, amely idővel lecseng', 'Ez adja a tartós rezgést, az első tag lecseng', 'Ez a rezonancia miatt időben növekvő rész', 'A gerjesztő erő maga'], a: [0],
    x: 'A második tagban $e^{-\\beta t}$ szorzó van, ezért idővel eltűnik. A 37. dia grafikonján az elején szabálytalan a rezgés, utána állandó $A_g$ amplitúdóval rezeg.', forras: '4-Rezgéstan, 37. dia' },

  { id: '4-mc34', t: '4', tip: 'mc', q: 'Mikor lép fel rezonancia gerjesztett rezgésnél?',
    o: ['Ha a gerjesztő körfrekvencia közel van a saját körfrekvenciához ($\\omega_g\\approx\\omega_0$)', 'Ha a gerjesztő körfrekvencia nagyon kicsi ($\\omega_g\\to 0$)', 'Ha a gerjesztő körfrekvencia nagyon nagy ($\\omega_g\\gg\\omega_0$)', 'Ha a csillapítás nagyon nagy'], a: [0],
    x: 'Az $A_g=\\frac{a_0}{\\sqrt{(\\omega_0^2-\\omega_g^2)^2+4\\beta^2\\omega_g^2}}$ nevezője $\\omega_g\\approx\\omega_0$ közelében a legkisebb, ott van a rezonanciagörbe csúcsa. Nagy csillapítás a csúcsot lelapítja.', forras: '4-Rezgéstan, 38. dia' },

  { id: '4-mc35', t: '4', tip: 'mc', q: 'Hogyan változik a rezonanciagörbe csúcsa, ha a csillapítást csökkentjük?',
    o: ['A csúcs magasabb lesz (nagyobb az $A_g$ a rezonanciánál)', 'A csúcs alacsonyabb lesz', 'A csúcs eltűnik', 'A csúcs nem változik, csak eltolódik nagy $\\omega_g$ felé'], a: [0],
    x: 'A 38. dia rezonanciagörbéin a kisebb csillapításhoz tartozó görbe a legmagasabb. A képletben is: $\\omega_g=\\omega_0$-nál $A_g=\\frac{a_0}{2\\beta\\omega_0}$, ami kisebb $\\beta$-nál nagyobb.', forras: '4-Rezgéstan, 38. dia' },

  { id: '4-mc36', t: '4', tip: 'mc', q: 'Mekkora a gerjesztett rezgés amplitúdója, ha éppen $\\omega_g=\\omega_0$ (behelyettesítés a 38. dia képletébe)?',
    o: ['$A_g=\\dfrac{a_0}{2\\beta\\omega_0}$', '$A_g=\\dfrac{a_0}{\\omega_0^2}$', '$A_g=\\dfrac{a_0}{4\\beta^2\\omega_0^2}$', '$A_g=0$'], a: [0],
    x: 'A nevező első tagja nulla, marad $\\sqrt{4\\beta^2\\omega_0^2}=2\\beta\\omega_0$. Az $\\frac{a_0}{\\omega_0^2}$ a nagyon kis gerjesztő frekvenciához ($\\omega_g\\to0$) tartozik, a $4\\beta^2\\omega_0^2$-es változatból a gyök maradt le.', forras: '4-Rezgéstan, 38. dia' },

  { id: '4-mc37', t: '4', tip: 'mc', q: 'Melyik példát hozzák a diák gerjesztett rezgésre az elektromosságtanból?',
    o: ['Töltött részecske ($m$, $Q$) váltakozó feszültségű kondenzátorban: $F(t)=E_0Q\\sin\\omega_gt$', 'Töltött részecske állandó feszültségű kondenzátorban: $F=E_0Q$ állandó', 'Rugóra akasztott test, amelyet egyszer kitérítünk és elengedünk', 'Matematikai inga légüres térben'], a: [0],
    x: 'A 35. dia: $U(t)=U_0\\sin\\omega_gt$, $E(t)=E_0\\sin\\omega_gt$, $F(t)=E_0Q\\sin\\omega_gt$. A gerjesztéshez <b>periodikus</b> külső erő kell. Az egyszer kitérített rugós test vagy inga szabad (saját) rezgést végez.', forras: '4-Rezgéstan, 35. dia' },

  { id: '4-mc38', t: '4', tip: 'mc', q: 'Két egyirányú harmonikus rezgést adunk össze, $\\omega_1\\ne\\omega_2$. Mit mondanak erről a diák?',
    o: ['Az eredő nem hozható $A\\sin(\\omega t+\\varphi)$ alakra; periodikus, ha $\\omega_1/\\omega_2=p/q$.', 'Az eredő mindig harmonikus, körfrekvenciája $\\omega_1+\\omega_2$.', 'Az eredő mindig harmonikus, körfrekvenciája $(\\omega_1+\\omega_2)/2$.', 'Az eredő mindig nulla.'], a: [0],
    x: 'A 42. dia: „NEM HOZHATÓ $x(t)=A\\sin(\\omega t+\\varphi)$ ALAKRA!” A 43. dia: ha $\\omega_1/\\omega_2=p/q$, periodikus rezgést kapunk, de ez nem harmonikus.', forras: '4-Rezgéstan, 42–43. dia; MINTA vizsga 4.' },

  { id: '4-mc39', t: '4', tip: 'mc', q: 'Mekkora két egyirányú, azonos frekvenciájú harmonikus rezgés eredőjének amplitúdója?',
    o: ['$A=\\sqrt{A_1^2+A_2^2+2A_1A_2\\cos(\\varphi_1-\\varphi_2)}$', '$A=A_1+A_2$, a fázistól függetlenül', '$A=\\sqrt{A_1^2+A_2^2}$, a fázistól függetlenül', '$A=\\sqrt{A_1^2+A_2^2-2A_1A_2\\sin(\\varphi_1-\\varphi_2)}$'], a: [0],
    x: 'A forgó vektorok összeadásából (koszinusztétel) jön. Az $A_1+A_2$ csak azonos fázisnál igaz, a $\\sqrt{A_1^2+A_2^2}$ csak 90°-os fáziskülönbségnél.', forras: '4-Rezgéstan, 45–47. dia; Puska' },

  { id: '4-mc40', t: '4', tip: 'mc', q: 'Két egyirányú, azonos frekvenciájú rezgés fázisa $\\pi$-vel tér el ($\\varphi_1=\\varphi_2+\\pi$). Mekkora az eredő amplitúdó?',
    o: ['$A=|A_1-A_2|$', '$A=A_1+A_2$', '$A=\\sqrt{A_1^2+A_2^2}$', '$A=\\sqrt{A_1A_2}$'], a: [0],
    x: '$\\cos\\pi=-1$, így $A=\\sqrt{(A_1-A_2)^2}=|A_1-A_2|$. Egyenlő amplitúdónál ez nulla: a két rezgés kioltja egymást. Azonos fázisnál ($\\varphi_1=\\varphi_2$) lenne $A_1+A_2$.', forras: '4-Rezgéstan, 47. dia' },

  { id: '4-mc41', t: '4', tip: 'mc', q: 'Két párhuzamos rezgés amplitúdója egyaránt $A$, fázisuk 90°-kal tér el. Mekkora az eredő amplitúdó?',
    o: ['$A\\sqrt2$', '$2A$', '$0$', '$A/\\sqrt2$'], a: [0],
    x: '$\\cos 90°=0$, így $\\sqrt{A^2+A^2}=A\\sqrt2$. A fázis: $\\operatorname{tg}\\varphi=1$, azaz 45°-kal tér el mindkét eredeti rezgéstől.', forras: '4-Rezgéstan, 48. dia' },

  { id: '4-mc42', t: '4', tip: 'mc', q: 'Két egyirányú, közeli frekvenciájú rezgés összeadódik. Mekkora a lebegési frekvencia?',
    o: ['$\\nu_l=\\nu_1-\\nu_2$', '$\\nu_l=\\dfrac{\\nu_1-\\nu_2}{2}$', '$\\nu_l=\\dfrac{\\nu_1+\\nu_2}{2}$', '$\\nu_l=\\nu_1+\\nu_2$'], a: [0],
    x: 'Az 53. dia: $T_l=\\frac{2\\pi}{\\omega_1-\\omega_2}=\\frac{1}{\\nu_1-\\nu_2}$, és $\\nu_l=\\nu_1-\\nu_2$. A képletben szereplő $\\frac{\\omega_1-\\omega_2}{2}$ csalóka: a lebegési frekvencia mégis a teljes különbség, nem a fele.', forras: '4-Rezgéstan, 53. dia' },

  { id: '4-mc43', t: '4', tip: 'mc', q: 'Lebegésnél $y(t)=2A\\cos\\left(\\frac{\\omega_1-\\omega_2}{2}t\\right)\\sin\\left(\\frac{\\omega_1+\\omega_2}{2}t\\right)$. Melyik igaz?',
    o: ['A koszinuszos tényező lassan változik: ez a változó amplitúdó (burkoló).', 'A koszinuszos tényező gyorsan változik, a szinuszos lassan.', 'Mindkét tényező ugyanolyan gyorsan változik.', 'Az amplitúdó végig állandó, $2A$.'], a: [0],
    x: 'Ha $\\omega_1\\approx\\omega_2$, a különbség kicsi, az összeg nagy. Az 52. dia jelölése: a $\\sin$ tag „gyorsan változik”, a $\\cos$ tag „lassan változik”, ezért a $[2A\\cos(\\dots)]$ a lassan változó amplitúdó.', forras: '4-Rezgéstan, 52. dia' },

  { id: '4-mc44', t: '4', tip: 'mc', q: 'Egy test egymásra merőleges, azonos frekvenciájú és azonos amplitúdójú rezgést végez, a fáziskülönbség $\\delta=\\varphi_2-\\varphi_1=\\pi/2$. Milyen a pálya?',
    o: ['Kör: $x^2+y^2=A^2$', 'Egyenes: $y=x$', 'A test nyugalomban marad az origóban', 'Parabola'], a: [0],
    x: 'Az ellipszis-egyenletbe $\\delta=\\pi/2$-t és $A_1=A_2$-t írva $\\frac{x^2}{A^2}+\\frac{y^2}{A^2}=1$, azaz kör. Az $y=x$ egyenes a $\\delta=0$ eset. Merőleges rezgések soha nem oltják ki egymást.', forras: '4-Rezgéstan, 55–57. dia' },

  { id: '4-mc45', t: '4', tip: 'mc', q: 'Egymásra merőleges, azonos frekvenciájú és azonos amplitúdójú rezgések, $\\delta=0$ fáziskülönbséggel. Mi az eredő pálya?',
    o: ['Az $y=x$ egyenes', 'Az $x^2+y^2=A^2$ kör', 'Ellipszis, amelynek tengelyei a koordinátatengelyek', 'Egyetlen pont, az origó'], a: [0],
    x: '$\\delta=0$-nál $\\cos\\delta=1$, $\\sin^2\\delta=0$: $x^2+y^2-2xy=0$, azaz $(x-y)^2=0$, tehát $y=x$. A kör a $\\delta=\\pi/2$ eset.', forras: '4-Rezgéstan, 56. dia' },

  { id: '4-mc46', t: '4', tip: 'mc', q: 'Mit neveznek a diák Lissajous-görbéknek?',
    o: ['Két egymásra merőleges harmonikus rezgés eredő pályáját, ha $\\omega_1/\\omega_2=p/q$', 'Két egyirányú, közeli frekvenciájú rezgés összegét', 'A gerjesztett rezgés amplitúdóját a gerjesztő frekvencia függvényében', 'A csillapított rezgés kitérés–idő grafikonját'], a: [0],
    x: 'Az 54. dia: $x(t)=A_1\\sin(\\omega_1t+\\varphi_1)$, $y(t)=A_2\\sin(\\omega_2t+\\varphi_2)$, és ha $\\omega_1/\\omega_2=p/q$, periodikus a mozgás (pl. 1:2, 2:3, 8:9). A második opció a lebegés, a harmadik a rezonanciagörbe.', forras: '4-Rezgéstan, 54. dia' },

  { id: '4-mc47', t: '4', tip: 'mc', q: 'Mekkora a harmonikus rezgés legnagyobb sebessége és legnagyobb gyorsulása?',
    o: ['$v_{max}=A\\omega$, $a_{max}=A\\omega^2$', '$v_{max}=A\\omega^2$, $a_{max}=A\\omega$', '$v_{max}=A/\\omega$, $a_{max}=A/\\omega^2$', '$v_{max}=A\\omega$, $a_{max}=A\\omega$'], a: [0],
    x: 'A $v=A\\omega\\cos(\\omega t+\\alpha)$ és az $a=-A\\omega^2\\sin(\\omega t+\\alpha)$ amplitúdója. Hányadosuk: $a_{max}/v_{max}=\\omega$.', forras: '4-Rezgéstan, 14. dia' },

  { id: '4-mc48', t: '4', tip: 'mc', q: 'Mi a különbség a diákon látható „periodikus rezgőmozgás” (háromszög alakú $x(t)$) és a harmonikus rezgőmozgás között?',
    o: ['A periodikus mozgás szabályosan ismétlődik, de nem feltétlenül szinuszos; a harmonikus $x(t)=A\\sin(\\omega t+\\alpha)$ alakú.', 'Nincs különbség, minden periodikus rezgés harmonikus.', 'A harmonikus rezgés nem ismétlődik szabályosan.', 'A periodikus rezgésnek nincs periódusideje.'], a: [0],
    x: 'A 6. dián a kitérés–idő grafikon háromszög alakú: periodikus, de nem szinuszos, tehát nem harmonikus. Harmonikus csak az $A\\sin(\\omega t+\\alpha)$ alakú mozgás (8. dia).', forras: '4-Rezgéstan, 5–6. és 8. dia' },

  /* ---------- Igaz / hamis ---------- */

  { id: '4-ih01', t: '4', tip: 'ih', q: 'A harmonikus rezgés periódusideje függ az amplitúdótól.', a: false,
    x: 'Hamis: $T=2\\pi/\\omega$ és $\\omega=\\sqrt{D/m}$. Csak a rugóállandó és a tömeg számít, az amplitúdó nem.', forras: '4-Rezgéstan, 8. dia; PróbaZH Rezgések 1.' },

  { id: '4-ih02', t: '4', tip: 'ih', q: 'Harmonikus rezgőmozgásnál a gyorsulás arányos a kitéréssel, és azzal mindig ellentétes irányú.', a: true,
    x: 'Igaz: $a_x=-\\omega^2x$. Ez szó szerint a 18. dia mondata.', forras: '4-Rezgéstan, 18. dia' },

  { id: '4-ih03', t: '4', tip: 'ih', q: 'Rezgés olyan egyensúlyi helyzet körül alakul ki, ahol az $F(x)$ erőfüggvény monoton növő.', a: false,
    x: 'Hamis: monoton <b>fogyó</b> erőfüggvény kell ($dF/dx\\lt 0$). Monoton növő $F$-nél a kitérített testre távolító erő hat (domb teteje).', forras: '4-Rezgéstan, 4. és 31. dia' },

  { id: '4-ih04', t: '4', tip: 'ih', q: 'Minden periodikus rezgőmozgás harmonikus.', a: false,
    x: 'Hamis: a 6. dián háromszög alakú $x(t)$ látható, ami periodikus, de nem szinuszos. Harmonikus csak az $A\\sin(\\omega t+\\alpha)$ alakú rezgés.', forras: '4-Rezgéstan, 6. és 8. dia' },

  { id: '4-ih05', t: '4', tip: 'ih', q: 'Körpályán egyenletesen mozgó pont merőleges vetülete a kör síkjában fekvő egyenesre harmonikus rezgőmozgást végez.', a: true,
    x: 'Igaz: ez a 11–12. dia állítása. A sugár az amplitúdó, a szögsebesség a körfrekvencia.', forras: '4-Rezgéstan, 11–12. dia' },

  { id: '4-ih06', t: '4', tip: 'ih', q: 'A frekvencia mértékegysége a hertz: $1\\ \\mathrm{Hz}=1/\\mathrm{s}$.', a: true,
    x: 'Igaz: $f=1/T$, a 13. dián „1/s, hertz, Hz”.', forras: '4-Rezgéstan, 13. dia' },

  { id: '4-ih07', t: '4', tip: 'ih', q: 'A matematikai inga lengésideje nagyobb tömegű testtel nagyobb.', a: false,
    x: 'Hamis: $T_0=2\\pi\\sqrt{l/g}$, a tömeg nem szerepel benne. A lengésidő a fonálhossztól függ, a tömegtől nem.', forras: '4-Rezgéstan, 21. és 23. dia' },

  { id: '4-ih08', t: '4', tip: 'ih', q: 'A matematikai inga bármekkora kitérésnél harmonikus rezgőmozgást végez.', a: false,
    x: 'Hamis: csak kis kitérésnél, amikor $\\sin\\varphi\\approx\\varphi$. A pontos egyenletben $\\sin\\varphi$ áll, az nem harmonikus.', forras: '4-Rezgéstan, 23. dia; PróbaZH Rezgések 3.' },

  { id: '4-ih09', t: '4', tip: 'ih', q: 'A harmonikus rezgés teljes mechanikai energiája az amplitúdó négyzetével arányos.', a: true,
    x: 'Igaz: $E=\\frac12DA^2=\\frac12m\\omega^2A^2$.', forras: '4-Rezgéstan, 17. dia' },

  { id: '4-ih10', t: '4', tip: 'ih', q: 'A csillapítatlan harmonikus rezgés teljes mechanikai energiája periodikusan változik az időben.', a: false,
    x: 'Hamis: a mozgási és a rugalmas energia változik ($\\cos^2$ és $\\sin^2$), de az összegük állandó: $\\frac12mv^2+\\frac12Dx^2=\\frac12DA^2$.', forras: '4-Rezgéstan, 17. dia' },

  { id: '4-ih11', t: '4', tip: 'ih', q: 'A csillapított rezgés körfrekvenciája nagyobb, mint ugyanannak a rendszernek a csillapítatlan körfrekvenciája.', a: false,
    x: 'Hamis: $\\omega_{cs}=\\sqrt{\\omega_0^2-\\beta^2}$, tehát kisebb. A diás feladatban is: csillapítatlanul 100, levegőben 95.', forras: '4-Rezgéstan, 33–34. dia' },

  { id: '4-ih12', t: '4', tip: 'ih', q: 'A csillapított rezgés amplitúdója az időben lineárisan csökken.', a: false,
    x: 'Hamis: exponenciálisan csökken, $A(t)=A_0e^{-\\beta t}$.', forras: '4-Rezgéstan, 33. dia' },

  { id: '4-ih13', t: '4', tip: 'ih', q: 'Ha a csillapítási tényező eléri vagy meghaladja a saját körfrekvenciát ($\\beta\\geq\\omega_0$), a test lengés nélkül tér vissza az egyensúlyi helyzetbe.', a: true,
    x: 'Igaz: a 33. dia grafikonján $\\beta=\\omega_0$ és $\\beta\\gg\\omega_0$ esetén nincs lengés. A lengő megoldás csak $\\omega_0\\gt\\beta$ esetén érvényes (puska).', forras: '4-Rezgéstan, 33. dia; Puska' },

  { id: '4-ih14', t: '4', tip: 'ih', q: 'A gerjesztett rezgő rendszer tartósan a saját frekvenciáján rezeg, a gerjesztő frekvenciától függetlenül.', a: false,
    x: 'Hamis: tartósan a <b>gerjesztő</b> frekvencián rezeg ($A_g\\sin(\\omega_gt+\\delta)$). A sajátfrekvenciás tag $e^{-\\beta t}$ miatt lecseng.', forras: '4-Rezgéstan, 37. dia; PróbaZH Rezgések 5. (tanári megoldás)' },

  { id: '4-ih15', t: '4', tip: 'ih', q: 'Rezonancia akkor lép fel, ha a gerjesztő frekvencia közel van a rendszer sajátfrekvenciájához.', a: true,
    x: 'Igaz: $\\omega_g\\approx\\omega_0$-nál a legkisebb az $A_g$ képletének nevezője, ott a rezonanciagörbe csúcsa.', forras: '4-Rezgéstan, 38. dia' },

  { id: '4-ih16', t: '4', tip: 'ih', q: 'Kisebb csillapításnál magasabb a rezonanciagörbe csúcsa.', a: true,
    x: 'Igaz: a 38. dia görbéi közül a legkisebb csillapításhoz tartozó a legmagasabb. $\\omega_g=\\omega_0$-nál $A_g=\\frac{a_0}{2\\beta\\omega_0}$.', forras: '4-Rezgéstan, 38. dia' },

  { id: '4-ih17', t: '4', tip: 'ih', q: 'A gerjesztett rezgés amplitúdója nem függ a gerjesztő erő frekvenciájától.', a: false,
    x: 'Hamis: $A_g=\\frac{a_0}{\\sqrt{(\\omega_0^2-\\omega_g^2)^2+4\\beta^2\\omega_g^2}}$, erősen függ $\\omega_g$-től. A tanári válasz is kimondja: „amplitúdója függ a gerjesztő hatás frekvenciájától”.', forras: '4-Rezgéstan, 38. dia; PróbaZH Rezgések 5. (tanári megoldás)' },

  { id: '4-ih18', t: '4', tip: 'ih', q: 'Két különböző frekvenciájú, egyirányú harmonikus rezgés eredője is harmonikus rezgés.', a: false,
    x: 'Hamis: az eredő nem hozható $A\\sin(\\omega t+\\varphi)$ alakra. Harmonikus eredő csak azonos frekvenciánál van.', forras: '4-Rezgéstan, 42. dia; MINTA vizsga 4.' },

  { id: '4-ih19', t: '4', tip: 'ih', q: 'Két egyirányú harmonikus rezgés eredője periodikus, ha körfrekvenciáik aránya $p/q$ alakú.', a: true,
    x: 'Igaz: a 43. dia szerint ekkor periodikus rezgést kapunk (de nem harmonikusat).', forras: '4-Rezgéstan, 43. dia' },

  { id: '4-ih20', t: '4', tip: 'ih', q: 'Két egyirányú, azonos frekvenciájú és azonos amplitúdójú rezgés kioltja egymást, ha fázisuk $\\pi$-vel tér el.', a: true,
    x: 'Igaz: $\\varphi_1=\\varphi_2+\\pi$ esetén $A=|A_1-A_2|$, ami $A_1=A_2$-nél nulla.', forras: '4-Rezgéstan, 47. dia' },

  { id: '4-ih21', t: '4', tip: 'ih', q: 'Két egymásra merőleges, azonos frekvenciájú és azonos amplitúdójú rezgés kioltja egymást, ha fázisuk $\\pi$-vel tér el.', a: false,
    x: 'Hamis: egymásra merőleges irányú rezgések <b>soha</b> nem oltják ki egymást. Ez a próba-ZH beugratója; a kioltás csak egyirányú rezgéseknél lehetséges.', forras: 'PróbaZH Rezgések 4. (tanári megoldás); 4-Rezgéstan, 55. dia' },

  { id: '4-ih22', t: '4', tip: 'ih', q: 'A lebegési frekvencia a két összeadott rezgés frekvenciájának összege.', a: false,
    x: 'Hamis: a különbsége, $\\nu_l=\\nu_1-\\nu_2$.', forras: '4-Rezgéstan, 53. dia' },

  { id: '4-ih23', t: '4', tip: 'ih', q: 'Harmonikus rezgésnél az egyensúlyi helyzeten áthaladva a test sebessége nulla.', a: false,
    x: 'Hamis: ott a legnagyobb, $v_{max}=A\\omega$. A sebesség a szélső helyzetben nulla, ott a gyorsulás a legnagyobb.', forras: '4-Rezgéstan, 14. és 17. dia' },

  { id: '4-ih24', t: '4', tip: 'ih', q: 'Egymásra merőleges, azonos frekvenciájú és azonos amplitúdójú rezgések eredője kör, ha a fáziskülönbség $\\pi/2$.', a: true,
    x: 'Igaz: $A_1=A_2$ és $\\delta=\\pi/2$ esetén $x^2+y^2=A^2$.', forras: '4-Rezgéstan, 57. dia' },

  { id: '4-ih25', t: '4', tip: 'ih', q: 'A matematikai inga alkalmas eszköz a nehézségi gyorsulás mérésére.', a: true,
    x: 'Igaz: a 23. dia mondja. $T_0=2\\pi\\sqrt{l/g}$, ismert $l$ és mért $T_0$ mellett $g$ kiszámítható.', forras: '4-Rezgéstan, 23. dia' },

  { id: '4-ih26', t: '4', tip: 'ih', q: 'Az egyensúlyi helyzetben a testre ható erők eredője nulla: $\\sum F_i(x_0)=0$.', a: true,
    x: 'Igaz: ez a rezgés első dinamikai feltétele, az erőmentes pont.', forras: '4-Rezgéstan, 3. dia' },

  { id: '4-ih27', t: '4', tip: 'ih', q: 'Az általános rezgőmozgás kitérés–idő grafikonja nem feltétlenül periodikus.', a: true,
    x: 'Igaz: az 5. dia „általános rezgőmozgás” görbéje szabálytalan, nem ismétlődik. A periodikus rezgőmozgás ennek egy szűkebb esete (6. dia).', forras: '4-Rezgéstan, 5–6. dia' },

  { id: '4-ih28', t: '4', tip: 'ih', q: 'A kis rezgések körfrekvenciájához az erőfüggvény egyensúlyi helyen vett deriváltja kell.', a: true,
    x: 'Igaz: $\\omega=\\sqrt{-\\frac1m\\left(\\frac{dF}{dx}\\right)_{x_0}}$. A derivált itt a rugóállandó szerepét játssza: $D=-\\frac{dF}{dx}$.', forras: '4-Rezgéstan, 30. dia' },

  { id: '4-ih29', t: '4', tip: 'ih', q: 'Ugyanazon a rugón nagyobb tömegű test kisebb periódusidővel rezeg.', a: false,
    x: 'Hamis: $\\omega=\\sqrt{D/m}$, nagyobb tömegnél kisebb a körfrekvencia, tehát <b>nagyobb</b> a periódusidő ($T=2\\pi/\\omega$).', forras: '4-Rezgéstan, 8. és 19. dia' },

  { id: '4-ih30', t: '4', tip: 'ih', q: 'A lebegési idő $T_l=\\dfrac{2\\pi}{\\omega_1-\\omega_2}=\\dfrac{1}{\\nu_1-\\nu_2}$.', a: true,
    x: 'Igaz: ez az 53. dia képlete. A lebegési frekvencia ennek reciproka, $\\nu_1-\\nu_2$.', forras: '4-Rezgéstan, 53. dia' },

  /* ---------- Kifejtős ---------- */

  { id: '4-ny01', t: '4', tip: 'ny', q: 'Mi határozza meg egy harmonikus rezgőmozgás frekvenciáját?',
    v: 'A rugóállandó ($D$) és a ráakasztott, rezgésbe hozott test tömege ($m$) <b>együttesen</b> határozza meg: $\\omega=2\\pi f=\\sqrt{\\dfrac{D}{m}}$. Az amplitúdótól nem függ.',
    kulcs: ['rugóállandó', 'tömeg', '$\\omega=2\\pi f=\\sqrt{D/m}$'],
    zh: 'PróbaZH Rezgések 1.', forras: 'PróbaZH Rezgések 1. (tanári megoldás); 4-Rezgéstan, 8. dia' },

  { id: '4-ny02', t: '4', tip: 'ny', q: 'Mi a harmonikus rezgőmozgás kialakulásának erőtani feltétele?',
    v: '1. Legyen egy olyan pont, ahol a test erőmentes állapotban van: $\\sum F_i(x_0)=0$.<br>2. Ha a testet ebből a helyzetéből kimozdítjuk, akkor az egyensúlyi, erőmentes hely irányába <b>visszatérítő</b> erő vagy erők hassanak rá. (Az erőfüggvény az egyensúlyi helyzet környezetében monoton fogyó; harmonikus rezgésnél $F=-Dx$.)',
    kulcs: ['erőmentes pont: $F(x_0)=0$', 'kimozdítva visszatérítő erő hat', 'az egyensúlyi hely felé mutat'],
    zh: 'PróbaZH Rezgések 2.', forras: 'PróbaZH Rezgések 2. (tanári megoldás); 4-Rezgéstan, 3–4. és 8. dia' },

  { id: '4-ny03', t: '4', tip: 'ny', q: 'Milyen feltételek mellett lesz egy toronydaru kötele lengéseinek harmonikus rezgőmozgás jellege?',
    v: 'Abban az esetben, ha a kötél (a rajta lógó kampóval) <b>kis kitérésű</b> lengéseket végez. Ez egy matematikai inga: mozgásegyenlete $\\ddot\\varphi=-\\frac{g}{l}\\sin\\varphi$, és csak kis szögnél írható $\\sin\\varphi\\approx\\varphi$. Ekkor $\\omega=\\sqrt{g/l}$, $T_0=2\\pi\\sqrt{l/g}$.',
    kulcs: ['kis kitérés', '$\\sin\\varphi\\approx\\varphi$', 'fonálinga: $T_0=2\\pi\\sqrt{l/g}$'],
    zh: 'PróbaZH Rezgések 3.', forras: 'PróbaZH Rezgések 3. (tanári megoldás); 4-Rezgéstan, 22–25. dia' },

  { id: '4-ny04', t: '4', tip: 'ny', q: 'Egy test egyszerre végez egymásra merőleges irányokban azonos frekvenciájú és amplitúdójú harmonikus rezgőmozgást. Milyen feltételek mellett oltja ki egymást a két rezgés, azaz mikor lesz az eredő amplitúdó nulla?',
    v: 'Egymásra merőleges irányú rezgések <b>soha</b> nem oltják ki egymást. Azonos frekvenciánál az eredő pálya ellipszis: $\\frac{x^2}{A_1^2}+\\frac{y^2}{A_2^2}-\\frac{2xy}{A_1A_2}\\cos\\delta=\\sin^2\\delta$. Azonos amplitúdónál $\\delta=0$-nál egyenes ($y=x$), $\\delta=\\pi/2$-nél kör ($x^2+y^2=A^2$). (Kioltás csak egyirányú rezgéseknél lehet: $A=|A_1-A_2|$.)',
    kulcs: ['soha', 'merőleges rezgések nem oltják ki egymást', 'az eredő pálya ellipszis / egyenes / kör'],
    zh: 'PróbaZH Rezgések 4.', forras: 'PróbaZH Rezgések 4. (tanári megoldás); 4-Rezgéstan, 55–57. dia' },

  { id: '4-ny05', t: '4', tip: 'ny', q: 'Mi a rezonanciakatasztrófa és mi a kialakulásának a feltétele?',
    v: 'Ha egy rezgő rendszert kívülről hosszan tartó periodikus erőhatás ér, akkor idővel a rendszer nem a sajátfrekvenciáján, hanem a <b>külső hatás frekvenciáján</b> rezeg. A kialakuló gerjesztett rezgés amplitúdója függ a gerjesztő frekvenciától: $A_g=\\frac{a_0}{\\sqrt{(\\omega_0^2-\\omega_g^2)^2+4\\beta^2\\omega_g^2}}$. Amikor a gerjesztő frekvencia éppen megegyezik a sajátfrekvenciával, az amplitúdó olyan nagy lehet, hogy a rendszerben <b>maradandó károsodás</b> alakul ki: ez a rezonanciakatasztrófa (példa a diákon: Tacoma Narrows híd).',
    kulcs: ['tartós periodikus külső erő, a rendszer a gerjesztő frekvencián rezeg', 'az amplitúdó a gerjesztő frekvenciától függ', 'feltétel: gerjesztő frekvencia = sajátfrekvencia', 'akkora amplitúdó, hogy maradandó károsodás lesz'],
    zh: 'PróbaZH Rezgések 5.', forras: 'PróbaZH Rezgések 5. (tanári megoldás); 4-Rezgéstan, 37–41. dia' },

  { id: '4-ny06', t: '4', tip: 'ny', q: 'Mikor lesz két harmonikus rezgőmozgás eredője is harmonikus?',
    v: '<b>Csak</b> abban az esetben, ha a frekvenciájuk megegyezik. Ekkor $A\\sin(\\omega t+\\varphi)=A_1\\sin(\\omega t+\\varphi_1)+A_2\\sin(\\omega t+\\varphi_2)$, ugyanazzal az $\\omega$-val. Különböző frekvenciánál az eredő nem hozható $A\\sin(\\omega t+\\varphi)$ alakra; ha $\\omega_1/\\omega_2=p/q$, periodikus, de nem harmonikus.',
    kulcs: ['csak', 'azonos frekvencia', 'különböző frekvenciánál nem hozható $A\\sin(\\omega t+\\varphi)$ alakra'],
    zh: 'MINTA vizsga 4.', forras: 'MINTA vizsga 4. (tanári megoldás); 4-Rezgéstan, 42–45. dia' },

  { id: '4-ny07', t: '4', tip: 'ny', q: 'Mikor végez egy test rezgőmozgást? Mi a különbség az általános, a periodikus és a harmonikus rezgőmozgás között?',
    v: 'Rezgőmozgást végez a test, ha mozgása során <b>többször visszatér</b> a tér egy adott pontjába. Az általános rezgőmozgás $x(t)$ grafikonja szabálytalan. A periodikus rezgőmozgás szabályosan ismétlődik (de lehet pl. háromszög alakú). A harmonikus rezgőmozgás kitérése szinuszos: $x(t)=A\\sin(\\omega t+\\alpha)$.',
    kulcs: ['többször visszatér a tér egy adott pontjába', 'periodikus: szabályosan ismétlődik', 'harmonikus: $x(t)=A\\sin(\\omega t+\\alpha)$'],
    forras: '4-Rezgéstan, 2., 5–6. és 8. dia' },

  { id: '4-ny08', t: '4', tip: 'ny', q: 'Milyen feltétel mellett harmonikus rezgőmozgás egy egyenes vonalú mozgás? Mekkora ekkor a rezgésidő?',
    v: 'Ha a gyorsulás arányos és ellentétes előjelű az $x$ koordinátával: $a_x=-\\omega^2x$ ($\\omega\\gt0$). Ekkor a mozgás harmonikus, rezgésideje $T=\\dfrac{2\\pi}{\\omega}$. Rugónál $ma=-Dx$, tehát $\\omega^2=D/m$.',
    kulcs: ['$a_x=-\\omega^2x$', 'arányos és ellentétes irányú a kitéréssel', '$T=2\\pi/\\omega$'],
    forras: '4-Rezgéstan, 8., 18–19. dia' },

  { id: '4-ny09', t: '4', tip: 'ny', q: 'Függ-e a matematikai inga lengésideje a fonál hosszától és a ráakasztott test tömegétől?',
    v: 'Kis kitérésnél $T_0=2\\pi\\sqrt{\\dfrac{l}{g}}$. A lengésidő <b>függ</b> a fonál hosszától (annak gyökével arányos), de <b>nem függ</b> a test tömegétől. Ezért az inga alkalmas a $g$ mérésére.',
    kulcs: ['$T_0=2\\pi\\sqrt{l/g}$', 'függ a hossztól', 'nem függ a tömegtől', 'csak kis kitérésre'],
    forras: '4-Rezgéstan, 21. és 23. dia' },

  { id: '4-ny10', t: '4', tip: 'ny', q: 'Mekkora a harmonikus rezgés mechanikai energiája, és hogyan oszlik meg a rezgés során?',
    v: 'A mozgási és a rugalmas energia összege: $E=\\frac12mv(t)^2+\\frac12Dx(t)^2$. Ez az összeg állandó: $E=\\frac12m\\omega^2A^2=\\frac12DA^2$. A szélső helyzetben csak rugalmas, az egyensúlyi helyzetben csak mozgási energia van. Az energia az amplitúdó négyzetével arányos.',
    kulcs: ['$E=\\frac12mv^2+\\frac12Dx^2$', '$E=\\frac12DA^2$, állandó', 'az amplitúdó négyzetével arányos'],
    forras: '4-Rezgéstan, 17. dia; Puska' },

  { id: '4-ny11', t: '4', tip: 'ny', q: 'Hogyan határozható meg egy $F(x)$ erő hatására mozgó test kis rezgéseinek körfrekvenciája? Melyik egyensúlyi hely körül alakulhat ki rezgés?',
    v: 'Az egyensúlyi helyek az $F(x)=0$ egyenlet megoldásai. Az $x_0$ környezetében az erőt az érintővel közelítjük: $F(x_0+\\Delta x)\\approx\\left(\\frac{dF}{dx}\\right)_{x_0}\\Delta x=-D\\,\\Delta x$. Így $\\omega=\\sqrt{-\\dfrac1m\\left(\\dfrac{dF}{dx}\\right)_{x_0}}$. Rezgés csak ott alakulhat ki, ahol $F(x)$ monoton csökkenő, azaz $\\frac{dF}{dx}\\lt0$.',
    kulcs: ['egyensúly: $F(x_0)=0$', 'érintős közelítés, $D=-dF/dx$', '$\\omega=\\sqrt{-\\frac1m\\frac{dF}{dx}}$', 'rezgés csak ahol $dF/dx\\lt0$'],
    forras: '4-Rezgéstan, 30–31. dia' },

  { id: '4-ny12', t: '4', tip: 'ny', q: 'Mi a csillapított rezgőmozgás? Írja fel a mozgásegyenletét és a kitérés–idő függvényét!',
    v: 'A rugóerő ($-Dx$) mellett a sebességgel arányos közegellenállás is hat: $F_{közeg}=-Cv$. Mozgásegyenlet: $m\\ddot x=-C\\dot x-Dx$, rendezve $\\ddot x+2\\beta\\dot x+\\omega_0^2x=0$, ahol $\\beta=\\frac{C}{2m}$ a csillapítási tényező és $\\omega_0^2=D/m$. Megoldás: $x(t)=A_0e^{-\\beta t}\\sin(\\omega_{cs}t+\\varphi_0)$, az amplitúdó exponenciálisan csökken: $A(t)=A_0e^{-\\beta t}$.',
    kulcs: ['közegellenállás $-Cv$', '$\\ddot x+2\\beta\\dot x+\\omega_0^2x=0$, $\\beta=C/(2m)$', '$A(t)=A_0e^{-\\beta t}$'],
    forras: '4-Rezgéstan, 32–33. dia; Puska' },

  { id: '4-ny13', t: '4', tip: 'ny', q: 'Hogyan viszonyul a csillapított rezgés körfrekvenciája a csillapítatlanhoz? Mikor nem jön létre lengés?',
    v: '$\\omega_{cs}=\\sqrt{\\omega_0^2-\\beta^2}$, tehát a csillapított rezgés körfrekvenciája <b>kisebb</b>, mint a csillapítatlan $\\omega_0$. Lengés csak $\\beta\\lt\\omega_0$ esetén van. Ha $\\beta=\\omega_0$ vagy $\\beta\\gg\\omega_0$, a test lengés nélkül tér vissza az egyensúlyi helyzetbe.',
    kulcs: ['$\\omega_{cs}=\\sqrt{\\omega_0^2-\\beta^2}$', '$\\omega_{cs}\\lt\\omega_0$', '$\\beta\\geq\\omega_0$: nincs lengés'],
    forras: '4-Rezgéstan, 33–34. dia; Puska' },

  { id: '4-ny14', t: '4', tip: 'ny', q: 'Mi a gerjesztett rezgőmozgás? Milyen frekvenciával és mekkora amplitúdóval rezeg tartósan a rendszer?',
    v: 'A csillapított rezgőre periodikus külső erő is hat: $F(t)=F_0\\sin\\omega_gt$ (pl. töltött részecske váltakozó feszültségű kondenzátorban). Egyenlet: $\\ddot x+2\\beta\\dot x+\\omega_0^2x=a_0\\sin\\omega_gt$, $a_0=F_0/m$. Megoldás: $x(t)=A_g\\sin(\\omega_gt+\\delta)+Ae^{-\\beta t}\\sin(\\omega_{cs}t+\\varphi_0)$. A második tag lecseng, a rendszer tartósan a <b>gerjesztő</b> $\\omega_g$-vel rezeg, $A_g=\\frac{a_0}{\\sqrt{(\\omega_0^2-\\omega_g^2)^2+4\\beta^2\\omega_g^2}}$ amplitúdóval.',
    kulcs: ['periodikus külső erő $F_0\\sin\\omega_gt$', 'tartósan a gerjesztő $\\omega_g$-vel rezeg', 'a sajátfrekvenciás tag lecseng', '$A_g$ függ $\\omega_g$-től'],
    forras: '4-Rezgéstan, 35–38. dia; Puska' },

  { id: '4-ny15', t: '4', tip: 'ny', q: 'Mi a lebegés? Mekkora a lebegési idő és a lebegési frekvencia?',
    v: 'Két egyirányú, azonos amplitúdójú, közeli körfrekvenciájú ($\\omega_1\\approx\\omega_2$) rezgés összege: $y(t)=\\left[2A\\cos\\left(\\frac{\\omega_1-\\omega_2}{2}t\\right)\\right]\\sin\\left(\\frac{\\omega_1+\\omega_2}{2}t\\right)$. A szinuszos tényező gyorsan, a koszinuszos (az amplitúdó) lassan változik. Lebegési idő: $T_l=\\frac{2\\pi}{\\omega_1-\\omega_2}=\\frac{1}{\\nu_1-\\nu_2}$, lebegési frekvencia: $\\nu_l=\\nu_1-\\nu_2$.',
    kulcs: ['két közeli frekvenciájú egyirányú rezgés összege', 'lassan változó amplitúdó', '$\\nu_l=\\nu_1-\\nu_2$', '$T_l=1/(\\nu_1-\\nu_2)$'],
    forras: '4-Rezgéstan, 50–53. dia' },

  { id: '4-ny16', t: '4', tip: 'ny', q: 'Milyen kapcsolat van a harmonikus rezgőmozgás és az egyenletes körmozgás között?',
    v: 'Körpályán egyenletesen mozgó pont merőleges vetülete a kör síkjában fekvő egyenesre harmonikus rezgőmozgást végez. A kör sugara az amplitúdó ($A$), a szögsebesség a körfrekvencia ($\\omega$), a pillanatnyi szög a fázis ($\\omega t+\\alpha$). Ezért $x=A\\sin(\\omega t+\\alpha)$.',
    kulcs: ['egyenletes körmozgás merőleges vetülete', 'sugár = amplitúdó', 'szögsebesség = körfrekvencia'],
    forras: '4-Rezgéstan, 11–12. dia' },

  { id: '4-ny17', t: '4', tip: 'ny', q: 'Mekkora két egyirányú, azonos frekvenciájú harmonikus rezgés eredőjének amplitúdója? Mikor a legnagyobb és mikor a legkisebb?',
    v: 'Az eredő is ugyanilyen frekvenciájú harmonikus rezgés: $A=\\sqrt{A_1^2+A_2^2+2A_1A_2\\cos(\\varphi_1-\\varphi_2)}$, $\\operatorname{tg}\\varphi=\\frac{A_1\\sin\\varphi_1+A_2\\sin\\varphi_2}{A_1\\cos\\varphi_1+A_2\\cos\\varphi_2}$ (forgó vektorok összege). Azonos fázisnál ($\\varphi_1=\\varphi_2$) a legnagyobb: $A=A_1+A_2$. Ellentétes fázisnál ($\\varphi_1=\\varphi_2+\\pi$) a legkisebb: $A=|A_1-A_2|$.',
    kulcs: ['$A=\\sqrt{A_1^2+A_2^2+2A_1A_2\\cos(\\varphi_1-\\varphi_2)}$', 'azonos fázis: $A_1+A_2$', 'ellentétes fázis: $|A_1-A_2|$'],
    forras: '4-Rezgéstan, 44–47. dia; Puska' },

  { id: '4-ny18', t: '4', tip: 'ny', q: 'Milyen pályát ír le egy test, amely két egymásra merőleges harmonikus rezgést végez egyszerre?',
    v: 'Azonos frekvenciánál ellipszist: $\\frac{x^2}{A_1^2}+\\frac{y^2}{A_2^2}-\\frac{2xy}{A_1A_2}\\cos\\delta=\\sin^2\\delta$, ahol $\\delta=\\varphi_2-\\varphi_1$. Ha $A_1=A_2$ és $\\delta=0$, egyenes ($y=x$); ha $A_1=A_2$ és $\\delta=\\pi/2$, kör ($x^2+y^2=A^2$). Különböző frekvenciánál, ha $\\omega_1/\\omega_2=p/q$, periodikus pályát kapunk: ezek a Lissajous-görbék.',
    kulcs: ['azonos frekvencia: ellipszis', '$\\delta=0$: egyenes, $\\delta=\\pi/2$: kör ($A_1=A_2$)', '$\\omega_1/\\omega_2=p/q$: Lissajous-görbe'],
    forras: '4-Rezgéstan, 54–57. dia' },

  { id: '4-ny19', t: '4', tip: 'ny', q: 'Mi a periódusidő, a frekvencia és a körfrekvencia, és mi köztük a kapcsolat?',
    v: 'A periódusidő ($T$, s) egy teljes rezgés ideje. A frekvencia (rezgésszám) $f=\\frac1T$, mértékegysége $1/\\mathrm{s}$ = hertz (Hz). A körfrekvencia $\\omega=2\\pi f=\\frac{2\\pi}{T}$. A kitérés így is írható: $x(t)=A\\sin\\left(\\frac{2\\pi}{T}t+\\alpha\\right)=A\\sin(2\\pi ft+\\alpha)$.',
    kulcs: ['$f=1/T$, Hz $=1/\\mathrm{s}$', '$\\omega=2\\pi f=2\\pi/T$'],
    forras: '4-Rezgéstan, 13. dia' },

  /* ---------- Párbaj ---------- */

  { id: '4-pb01', t: '4', tip: 'pb',
    a: ['Csillapított rezgés', 'Rugóerő és közegellenállás hat, külső hajtás nincs. Az amplitúdó csökken.'],
    b: ['Gerjesztett rezgés', 'Periodikus külső erő is hajtja a rendszert. Tartósan állandó amplitúdóval rezeg.'],
    s: [
      ['$x(t)=A_0e^{-\\beta t}\\sin(\\omega_{cs}t+\\varphi_0)$', 'a'],
      ['Tartósan a külső erő körfrekvenciájával ($\\omega_g$) rezeg', 'b'],
      ['Rezonancia léphet fel', 'b', 'Ha $\\omega_g$ közel van $\\omega_0$-hoz, nagyon nagy az $A_g$.'],
      ['Mozgásegyenlete: $\\ddot x+2\\beta\\dot x+\\omega_0^2x=0$', 'a', 'A jobb oldal nulla: nincs külső hajtás.'],
      ['Mozgásegyenlete: $\\ddot x+2\\beta\\dot x+\\omega_0^2x=a_0\\sin\\omega_gt$', 'b'],
      ['Ha $\\beta\\geq\\omega_0$, lengés nélkül tér vissza az egyensúlyba', 'a'],
      ['Amplitúdója exponenciálisan csökken', 'a', '$A(t)=A_0e^{-\\beta t}$'],
      ['A bekapcsolás után egy lecsengő tag után állandó $A_g$ amplitúdóval rezeg', 'b'],
      ['Példa: töltött részecske váltakozó feszültségű kondenzátorban', 'b', '$F(t)=E_0Q\\sin\\omega_gt$ (35. dia).']
    ], forras: '4-Rezgéstan, 32–38. dia' },

  { id: '4-pb02', t: '4', tip: 'pb',
    a: ['Rugós rezgő', 'Rugóra erősített test, a visszatérítő erő a rugóerő: $F=-Dx$.'],
    b: ['Matematikai inga', 'Fonálon lengő test, a visszatérítő erő a nehézségi erő érintő irányú összetevője.'],
    s: [
      ['$\\omega=\\sqrt{D/m}$', 'a'],
      ['$\\omega=\\sqrt{g/l}$', 'b'],
      ['A periódusidő nem függ a test tömegétől', 'b', '$T_0=2\\pi\\sqrt{l/g}$: nincs benne $m$.'],
      ['Nagyobb tömeggel nő a periódusidő', 'a', '$\\omega=\\sqrt{D/m}$ csökken, $T=2\\pi/\\omega$ nő.'],
      ['Csak kis kitérésnél harmonikus ($\\sin\\varphi\\approx\\varphi$)', 'b'],
      ['Mozgásegyenlete: $ma=-Dx$', 'a'],
      ['Visszatérítő erő: $mg\\sin\\varphi$', 'b'],
      ['Alkalmas eszköz a $g$ mérésére', 'b'],
      ['Teljes energiája $\\frac12DA^2$', 'a']
    ], forras: '4-Rezgéstan, 8., 17., 21–23. dia' },

  { id: '4-pb03', t: '4', tip: 'pb',
    a: ['Egyirányú rezgések eredője', 'Azonos egyenes mentén, azonos $\\omega$-val: az eredő is harmonikus rezgés.'],
    b: ['Egymásra merőleges rezgések eredője', 'Két merőleges irányban, azonos $\\omega$-val: az eredő síkbeli pálya.'],
    s: [
      ['$A=\\sqrt{A_1^2+A_2^2+2A_1A_2\\cos(\\varphi_1-\\varphi_2)}$', 'a'],
      ['$\\dfrac{x^2}{A_1^2}+\\dfrac{y^2}{A_2^2}-\\dfrac{2xy}{A_1A_2}\\cos\\delta=\\sin^2\\delta$', 'b'],
      ['$A_1=A_2$ és ellentétes fázis esetén kioltják egymást', 'a', '$A=|A_1-A_2|=0$.'],
      ['Soha nem oltják ki egymást', 'b', 'PróbaZH 4. tanári válasza.'],
      ['$A_1=A_2$ és $\\delta=\\pi/2$: a pálya kör', 'b'],
      ['Azonos fázisnál $A=A_1+A_2$', 'a'],
      ['Az eredő $A\\sin(\\omega t+\\varphi)$ alakú, ugyanazzal az $\\omega$-val', 'a'],
      ['$A_1=A_2$ és $\\delta=0$: a pálya az $y=x$ egyenes', 'b']
    ], forras: '4-Rezgéstan, 45–47. és 55–57. dia; PróbaZH Rezgések 4.' },

  { id: '4-pb04', t: '4', tip: 'pb',
    a: ['Lebegés', 'Két egyirányú, közeli frekvenciájú ($\\omega_1\\approx\\omega_2$) rezgés összege.'],
    b: ['Lissajous-görbe', 'Két egymásra merőleges rezgés eredő pályája, ha $\\omega_1/\\omega_2=p/q$.'],
    s: [
      ['Lassan változó amplitúdó (burkoló), gyorsan változó rezgés', 'a'],
      ['$\\nu_l=\\nu_1-\\nu_2$', 'a'],
      ['$T_l=\\dfrac{2\\pi}{\\omega_1-\\omega_2}$', 'a'],
      ['$x(t)=A_1\\sin(\\omega_1t+\\varphi_1)$ és $y(t)=A_2\\sin(\\omega_2t+\\varphi_2)$', 'b'],
      ['A dián 1:2, 2:3 és 8:9 frekvenciaarányú ábrák szerepelnek', 'b'],
      ['$y(t)=2A\\cos\\left(\\frac{\\omega_1-\\omega_2}{2}t\\right)\\sin\\left(\\frac{\\omega_1+\\omega_2}{2}t\\right)$', 'a'],
      ['A két rezgés ugyanazon egyenes mentén történik', 'a'],
      ['Síkbeli pálya, amelyet a két koordináta együtt rajzol ki', 'b']
    ], forras: '4-Rezgéstan, 52–54. dia' }
]);
