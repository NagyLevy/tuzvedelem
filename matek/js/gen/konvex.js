/* 4. feladat: függvényvizsgálat — konvexitás és inflexiós pont. A motor és a közös építők a vizsgalat.js-ben vannak (MAT.vizsgal).
   A menet és a mondatok Lukács Antal megoldásait követik:
   [GYFM 5f, 7f] második derivált → f''(x) = 0 → előjel próbahelyekkel → teljes táblázat → az inflexiós pont második koordinátája,
   [L9 6] e^{1/x}: kiemelés, „elég csak az 1 + 2x előjelét vizsgálnunk”, „Ha x < −0.5, akkor …”. */
(function () {
  'use strict';
  const { MAT, SEG } = window;
  const Q = window.M.Q;
  const sz = SEG.sz;
  const V = MAT.vizsgal;
  const { vizsgal, P, pq, ekT, ekS, alap, hatv, eAlak, kitevo, helySor, haEgy, osszefoglal, x2cx, lnxDer, xnekx, NINCS_EXP } = V;

  /** K1 — x² + c/x [GYFM 5f] (B4: c = −1); c = −z³ */
  function famK1(c, koord) {
    const b = x2cx(c), a = Math.abs(c), j = c < 0 ? '-' : '+';
    const z = -Math.sign(c) * Math.round(Math.cbrt(a));
    const d2N = SEG.osszeg([[2, ''], [2 * c, 'x^{-3}', true]]);
    const d2T = `2 ${j} \\frac{${2 * a}}{x^3}`, d2S = `2 ${j} ${2 * a}/x^3`;
    const szam = SEG.osszeg([[2, 'x^3'], [2 * c, '']]);
    const tp = [Q.of(-z), Q(z, 2), Q.of(2 * z)].sort((p, q) => Q.val(p) - Q.val(q));
    const hely = (t) => {
      const v = Q.add(2, Q.div(2 * c, Q.pow(t, 3)));
      return { l: [`2 ${j} \\frac{${2 * a}}{${hatv(t, 3)}}`, SEG.tiz(v)], v: Q.val(v) };
    };
    return {
      mod: 'konv', csalad: 'K1', fT: b.fT, fS: b.fS, d1S: b.d1S, d2S, Df: b.Df, koord,
      der: [b.der, {
        cim: 'A második derivált',
        sorok: [
          sz(`Állítsuk elő a második deriváltat is. Legcélszerűbb talán a derivált $f'(x) = ${b.d1N}$ alakjából deriválni.`),
          `f''(x) = \\left(${b.d1N}\\right)' = 2 ${c < 0 ? '+' : '-'} ${a === 1 ? '' : `${a} \\cdot `}(-2) \\cdot x^{-3} = ${d2N}`,
        ],
        chip: `f''(x) = ${d2N}`,
      }],
      nulla: {
        sorok: [
          sz("Oldjuk meg az $f''(x) = 0$ egyenletet. Ehhez ismét célszerű a negatív kitevős hatványt törtként írni, majd közös nevezőre hozni."),
          `${d2N} = ${d2T} = \\frac{${szam}}{x^3} = 0`,
          sz('Ismét csak a számlálóval kell foglalkoznunk.'),
          `${szam} = 0 \\iff x^3 = ${-c} \\iff x = ${z}`,
          sz(`A második deriváltnak tehát egy zérushelye van, az $x = ${z}$.`),
        ],
        z: [pq(z)],
      },
      elojel: {
        bev: `A második derivált előjelét talán az $\\displaystyle f''(x) = ${d2T}$ alakba történő helyettesítéssel a legegyszerűbb meghatározni.`,
        sorok: (ctx) => tp.map((t, i) => { const h = hely(t); return helySor(ctx, i, pq(t), h.l, h.v); }),
      },
      ertek: (p) => ({ sor: `f(${p.T}) = ${hatv(z, 2)} ${j} \\frac{${a}}{${z}} = ${z * z} - ${z * z} = 0`, T: '0', S: '0' }),
    };
  }

  /** K2 — ln(ax² + b) (D4: a = 1, b = 1); zérushelyek ±√(b/a) */
  function famK2(a, b, koord) {
    const inT = SEG.osszeg([[a, 'x^2'], [b, '']]), inS = `${a}*x^2 + ${b}`;
    const fT = `\\ln(${inT})`, fS = `ln(${inS})`;
    const dx = `${2 * a}x`;
    const d1T = `\\frac{${dx}}{${inT}}`, d1S = `${2 * a}*x/(${inS})`;
    const numT = `${2 * a * b} - ${2 * a * a}x^2`;
    const d2T = `\\frac{${numT}}{(${inT})^2}`, d2S = `(${2 * a * b} - ${2 * a * a}*x^2)/(${inS})^2`;
    const r = Q(Math.round(Math.sqrt(b)), Math.round(Math.sqrt(a)));
    const zl = [pq(Q.neg(r)), pq(r)];
    return {
      mod: 'konv', csalad: 'K2', fT, fS, d1S, d2S, koord,
      Df: {
        // SAJÁT: nincs forrás (az ln belseje mindig pozitív)
        sorok: [sz(`Az $\\ln$ miatt ki kell kötnünk, hogy $${inT} > 0$. Ez minden $x$ esetén teljesül, ezért $D_f = \\mathbb{R}$.`)],
        T: 'D_f = \\mathbb{R}', szak: [],
      },
      der: [{
        cim: 'A derivált',
        sorok: [
          sz(`Állítsuk elő a függvény második deriváltját, mert a konvexitás vizsgálatához erre lesz szükségünk. Az első derivált előállításakor egy összetett függvényt deriválunk. A külső függvény az $\\ln x$, a belső függvény pedig ${SEG.nv(inT)}.`),
          `f'(x) = \\frac{1}{${inT}} \\cdot (${inT})' = \\frac{1}{${inT}} \\cdot ${dx} = ${d1T}`,
        ],
        chip: `f'(x) = ${d1T}`,
      }, {
        cim: 'A második derivált',
        sorok: [
          sz('A második deriválás során a törtekre vonatkozó deriválási szabályt használjuk.'),
          `f''(x) = \\frac{(${dx})' \\cdot (${inT}) - ${dx} \\cdot (${inT})'}{(${inT})^2} =`,
          `= \\frac{${2 * a} \\cdot (${inT}) - ${dx} \\cdot ${dx}}{(${inT})^2} =`,
          `= \\frac{${2 * a * a}x^2 + ${2 * a * b} - ${4 * a * a}x^2}{(${inT})^2} = ${d2T}`,
        ],
        chip: `f''(x) = ${d2T}`,
      }],
      nulla: {
        sorok: [
          sz("Oldjuk meg az $f''(x) = 0$ egyenletet."),
          `${d2T} = 0`,
          sz('Tört csak úgy lehet egyenlő 0-val, ha számlálója 0, így egyszerűbb egyenletet kapunk.'),
          `${numT} = 0 \\iff x^2 = ${SEG.qt(Q(b, a))} \\iff x = \\pm ${zl[1].T}`,
          sz(`A második deriváltnak tehát két zérushelye van, ${SEG.nv(zl[0].T)} és ${SEG.nv(zl[1].T)}.`),
        ],
        z: zl,
      },
      elojel: {
        bev: `A második derivált előjelét az $\\displaystyle f''(x) = ${d2T}$ alakból a legegyszerűbb meghatározni. A nevező, azaz ${SEG.nv(`(${inT})^2`)} csak pozitív lehet, így elég csak a számláló, azaz ${SEG.nv(numT)} előjelét vizsgálni.`,
        sorok: (c) => haEgy(c, { T: numT, f: (x) => 2 * a * b - 2 * a * a * x * x }),
        mondatos: true,
      },
      ertek: (p) => ({
        sor: `f(${p.T}) = \\ln\\left(${a === 1 ? '' : `${a} \\cdot `}${hatv(p.q, 2)} + ${b}\\right) = \\ln ${2 * b} = ${SEG.csonk(Math.log(2 * b))}`,
        T: `\\ln ${2 * b}`, S: `ln(${2 * b})`,
      }),
    };
  }

  /** K3 — e^{c/x} [L9 6] */
  function famK3(c, koord) {
    const a = Math.abs(c), tort = `${c < 0 ? '-' : ''}\\frac{${a}}{x}`;
    const e = `e^{${tort}}`, fS = `e^(${c}/x)`;
    const m1 = `${SEG.egyh(-c)}x^{-2}`;
    const gT = SEG.linF(c * c, 2 * c), g = { T: gT, f: (x) => c * c + 2 * c * x };
    const d2T = `${e} \\cdot \\frac{${gT}}{x^4}`;
    const z = pq(Q(-c, 2));
    return {
      mod: 'konv', csalad: 'K3', fT: e, fS, koord,
      d1S: `${-c}*${fS}/x^2`, d2S: `${fS}*(${c * c} ${c < 0 ? '-' : '+'} ${2 * a}*x)/x^4`,
      Df: {
        sorok: [sz('Mivel a nevező nem lehet zérus, így ki kell kötnünk, hogy a kitevőben $x \\ne 0$, azaz $D_f = \\mathbb{R} \\setminus \\{0\\}$.')],
        T: 'D_f = \\mathbb{R} \\setminus \\{0\\}', szak: [pq(0)],
      },
      der: [{
        cim: 'A derivált',
        sorok: [
          sz(`Ezután állítsuk elő a függvény második deriváltját, mert a konvexitás vizsgálatához erre lesz szükségünk. Az első derivált előállításakor egy összetett függvényt deriválunk. A külső függvény az $e^x$, a belső függvény pedig ${SEG.nv(tort)}.`),
          `f'(x) = ${e} \\cdot \\left(${tort}\\right)' = ${e} \\cdot (${SEG.egyh(c)}x^{-1})' = ${e} \\cdot (${m1})`,
        ],
        chip: `f'(x) = ${e} \\cdot (${m1})`,
      }, {
        cim: 'A második derivált',
        sorok: [
          sz('A második deriválás során a szorzatra vonatkozó deriválási szabályt használjuk.'),
          `f''(x) = \\left(${e}\\right)' \\cdot (${m1}) + ${e} \\cdot (${m1})' =`,
          `= ${e} \\cdot (${m1}) \\cdot (${m1}) + ${e} \\cdot (${2 * c}x^{-3}) =`,
          `= ${SEG.osszeg([[c * c, `${e} \\cdot x^{-4}`], [2 * c, `${e} \\cdot x^{-3}`]])}`,
          sz('Ilyenkor célszerű kiemelni, amit csak lehet. Figyeljünk oda, hogy a hatványokból azt emeljük ki, ahol kisebb a kitevő, s ez most az $x^{-4}$.'),
          `f''(x) = ${e} \\cdot x^{-4} \\cdot (${gT})`,
          sz('A negatív kitevős hatvány helyett törtet is írhatunk. Így a második derivált a következő alakot ölti:'),
          `f''(x) = ${d2T}`,
        ],
        chip: `f''(x) = ${d2T}`,
      }],
      nulla: {
        sorok: [
          sz("Miután a második deriváltat sikerült egyszerűbb alakra hozni, oldjuk meg az $f''(x) = 0$ egyenletet."),
          `${d2T} = 0`,
          sz('Tudjuk, hogy egy szorzat akkor zérus, ha valamelyik tényezője zérus. Az első tényező nem lehet egyenlő 0-val, hiszen az exponenciális függvény csak pozitív értékeket vesz fel. Ennek következtében elég csak a második tényezőben levő törtet vizsgálnunk.'),
          `\\frac{${gT}}{x^4} = 0`,
          sz('De a tört csak úgy lehet 0, ha a számlálója 0, így az egyenlet még tovább egyszerűsödik.'),
          `${gT} = 0`,
          sz(`Ennek megoldása pedig $x = ${z.T}$.`),
        ],
        z: [z],
      },
      elojel: {
        bev: `Vizsgáljuk meg ezután a második derivált előjelét a különböző részeken. Ehhez a kiemelést követően kapott szorzattá alakított formát célszerű használni. ${SEG.nv(e, true)}, valamint az $x^{-4}$ csak pozitív értékeket vehet fel, így elég csak ${SEG.nv(gT)} előjelét vizsgálnunk.`,
        sorok: (ctx) => haEgy(ctx, g),
        mondatos: true,
      },
      ertek: (p) => ({ sor: `f(${p.T}) = e^{\\frac{${c}}{${p.T}}} = e^{-2} = ${SEG.csonk(Math.exp(-2))}`, T: 'e^{-2}', S: 'e^(-2)' }),
    };
  }

  /** K4 — ln x / x [GYFM 7f] */
  function famK4(koord) {
    const b = lnxDer(1), d2T = '\\frac{2\\ln x - 3}{x^3}';
    const z = P('\\sqrt{e^3}', 'sqrt(e^3)');
    return {
      mod: 'konv', csalad: 'K4', fT: b.fT, fS: b.fS, d1S: b.d1S, d2S: '(2*ln(x) - 3)/x^3', Df: b.Df, koord,
      der: [b.der, {
        cim: 'A második derivált',
        sorok: [
          sz('Állítsuk elő a második deriváltat.'),
          "f''(x) = \\left(\\frac{1 - \\ln x}{x^2}\\right)' = \\frac{(1 - \\ln x)' \\cdot x^2 - (1 - \\ln x) \\cdot (x^2)'}{(x^2)^2} =",
          '= \\frac{-\\frac{1}{x} \\cdot x^2 - (1 - \\ln x) \\cdot 2x}{x^4}',
          sz('Egyszerűsítsünk a számláló első tagjában, majd emeljünk ki, és egyszerűsítsük a törtet.'),
          `f''(x) = \\frac{-x - 2x(1 - \\ln x)}{x^4} = \\frac{x(-1 - 2 + 2\\ln x)}{x^4} = ${d2T}`,
        ],
        chip: `f''(x) = ${d2T}`,
      }],
      nulla: {
        sorok: [
          sz("Oldjuk meg az $f''(x) = 0$ egyenletet."),
          `${d2T} = 0 \\;\\Rightarrow\\; 2\\ln x - 3 = 0 \\;\\Rightarrow\\; \\ln x = \\frac{3}{2}`,
          'e^{\\ln x} = e^{\\frac{3}{2}} \\;\\Rightarrow\\; x = \\sqrt{e^3}',
          sz(`A második deriváltnak is egyetlen zérushelye van, az $x = \\sqrt{e^3} = ${SEG.csonk(z.v)}$.`),
        ],
        z: [z],
      },
      elojel: {
        bev: 'A második derivált előjelét talán a második deriváltba történő behelyettesítéssel határozzuk meg.',
        sorok: (c) => [
          helySor(c, 0, P('1', '1'), ['\\frac{2\\ln 1 - 3}{1^3}', '\\frac{2 \\cdot 0 - 3}{1}', '-3'], -3),
          helySor(c, 1, P('e^2', 'e^2'), ['\\frac{2\\ln e^2 - 3}{(e^2)^3}', '\\frac{2 \\cdot 2 - 3}{e^6}', '\\frac{1}{e^6}'], Math.exp(-6)),
        ],
      },
      ertek: () => ({
        sor: `f(\\sqrt{e^3}) = \\frac{\\ln\\sqrt{e^3}}{\\sqrt{e^3}} = \\frac{\\frac{3}{2}}{\\sqrt{e^3}} = \\frac{3}{2\\sqrt{e^3}} = ${SEG.csonk(1.5 / Math.exp(1.5))}`,
        T: '\\frac{3}{2\\sqrt{e^3}}', S: '3/(2*sqrt(e^3))',
      }),
    };
  }

  /** K5 — x·e^{kx} (az első derivált a [GYFM 6] / [L8 40] szerint) */
  function famK5(k, koord) {
    const b = xnekx(1, k), e = b.e, ak = Math.abs(k);
    const g2T = k > 0 ? SEG.linF(2 * k, k * k) : SEG.lin(k * k, 2 * k), g2 = { T: g2T, f: (x) => 2 * k + k * k * x };
    const d2T = `${e}(${g2T})`;
    const z = pq(Q(-2, k));
    const de = k === 1 ? e : `${e} \\cdot ${SEG.qp(k)}`;
    return {
      mod: 'konv', csalad: 'K5', fT: b.fT, fS: b.fS, d1S: b.d1S, d2S: `${ekS(k)}*(${k * k}*x ${k < 0 ? '-' : '+'} ${2 * ak})`, Df: b.Df, koord,
      der: [b.der, {
        cim: 'A második derivált',
        sorok: [
          // SAJÁT: nincs forrás
          sz('Állítsuk elő a második deriváltat is. A szorzatra vonatkozó deriválási szabályt használjuk, majd ismét emeljünk ki.'),
          `f''(x) = \\left(${b.d1T}\\right)' = (${e})' \\cdot (${b.gT}) + ${e} \\cdot (${b.gT})' =`,
          `= ${de} \\cdot (${b.gT}) + ${e} \\cdot ${SEG.qp(k)} = ${e}\\left[${SEG.osszeg([[k, `(${b.gT})`], [k, '']])}\\right] = ${d2T}`,
        ],
        chip: `f''(x) = ${d2T}`,
      }],
      nulla: {
        sorok: [
          sz("Oldjuk meg az $f''(x) = 0$ egyenletet. Egy két tényezős szorzat egyenlő 0-val, ami csak úgy lehetséges, ha valamelyik tényező 0."),
          `${d2T} = 0 \\iff ${e} = 0 \\text{ vagy } ${g2T} = 0`,
          sz(`${SEG.nv(`${e} = 0`, true)} egyenletnek nincs megoldása, ${NINCS_EXP}, ${SEG.nv(`${g2T} = 0`)} egyenlet megoldása pedig $x = ${z.T}$.`),
          sz(`A második deriváltnak tehát egy zérushelye van, az $x = ${z.T}$.`),
        ],
        z: [z],
      },
      elojel: {
        bev: (c) => `A második derivált előjelét az $f''(x) = ${d2T}$ alakból a legegyszerűbb meghatározni. Ez egy két tényezős szorzat, amelynek első tényezője csak pozitív lehet, ezért csak a második tényező, ${SEG.nv(g2T)} előjelét kell vizsgálni. ${osszefoglal(c, g2)}`,
        sorok: () => [], tablaSz: 'Ezután könnyen kitölthetjük a teljes táblázatot.',
      },
      ertek: (p) => {
        const v = eAlak(p.q, -2);
        return { sor: `f(${p.T}) = ${p.q.p < 0 && p.q.q === 1 ? p.T : alap(p.q, false)} \\cdot e^{${kitevo(k, p.q)}} = ${v.T} = ${SEG.csonk(SEG.fv(v.S)(0))}`, T: v.T, S: v.S };
      },
    };
  }

  function genKonvex(r) {
    const koord = r.chance(0.5);
    const fam = SEG.sulyos(r, [
      { w: 3, f: () => famK1(r.pick([1, -1, -1, 8, -8, 27, -27]), koord) },
      { w: 3, f: () => { const [a, b] = r.pick([[1, 1], [1, 4], [1, 9], [4, 1], [4, 9]]); return famK2(a, b, koord); } },
      { w: 2, f: () => famK3(r.nz(-4, 4), koord) },
      { w: 0.7, f: () => famK4(koord) },
      { w: 2, f: () => famK5(r.chance(0.3) ? 1 : r.nz(-3, 3), koord) },
    ]);
    return vizsgal(fam.f());
  }

  MAT.tipus({
    id: 'konvex', vf: 4, resz: null, nev: 'Konvexitás és inflexiós pont', rovid: 'Második derivált, előjeltáblázat', het: 9, pont: 14,
    leiras: 'Értelmezési tartomány, első és második derivált, az f\'\'(x) = 0 egyenlet, a második derivált előjele, táblázat, végül az inflexiós pont.', gen: genKonvex,
  });

  /* ---------- A mintavizsgák 4. feladata (B, D) ---------- */
  MAT.minta = MAT.minta || {};
  MAT.minta.B4 = () => vizsgal(famK1(-1, false));
  MAT.minta.D4 = () => vizsgal(famK2(1, 1, true));
})();
