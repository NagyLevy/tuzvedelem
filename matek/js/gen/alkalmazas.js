/* 8. feladat (a): két grafikon által közrezárt síkrész területe, forgástest térfogata.
   A menet és a mondatok Lukács Antal megoldásait követik:
   [G3M F3–F4] hiperbola és egyenes: metszéspontok, ábra, g − f integrálja, ln-es végeredmény,
   [L13 3.]    parabola és egyenes: megoldóképlet, a végpontok értéke, „konvex parabola… egyenes”, a különbség integrálja,
   [G3M F5–F6] forgástest: V = π∫f²(x)dx, behelyettesítés, négyzetre emelés, alapintegrál, Newton–Leibniz,
   [L13 4–5.]  forgástest gyökfüggvénnyel: egyetlen hatvánnyá alakítás, a konstans kiemelése a szögletes zárójel elé,
   [G2M]       az ∫f(ax+b)dx szabály (az A8 típusához a [G3M F5] menetével összefűzve).
   SAJÁT (nincs kidolgozott tanári példa): a tiszta másodfokú egyenlet (x² = d) megoldása a C8 típusnál, a (√x + c)² kifejtése
   utáni lépések szövege, a c/∛(px+q) típus összefűzött menete, a lépések címe és a „miért” magyarázatok.
   A képletek kézzel írt TeX-ek; a metszéspontokat, a területet és a térfogatot a motor számszerűen ellenőrzi. */
(function () {
  'use strict';
  const { M, MAT, SEG } = window;
  const Q = M.Q;
  const sz = SEG.sz, qt = SEG.qt, qs = SEG.qs, egyh = SEG.egyh, par = SEG.par, zj = SEG.zj;
  const egyedi = (l) => l.filter((t, i) => t != null && (!i || t !== l[i - 1]));
  const absQ = (q) => Q(Math.abs(q.p), q.q);
  const lim = (t) => (t.includes('\\frac') ? `{\\textstyle ${t}}` : `{${t}}`);
  const hatT = (aT, bT) => `_${lim(aT)}^${lim(bT)}`;
  /** Együttható a törzzsel egy törtben, ahogy a tanár: \frac{x^2}{4}, \frac{3x^2}{2}, 2x^2 */
  const tortX = (c, torzs, pont) => {
    c = absQ(Q.of(c));
    const s = c.p === 1 ? torzs : `${c.p}${pont ? ' \\cdot ' : ''}${torzs}`;
    return c.q === 1 ? s : `\\frac{${s}}{${c.q}}`;
  };
  /** A behelyettesített szám hatványa: 4^2, (-2)^2, \left(\frac{1}{2}\right)^2 */
  const hatvT = (x, n) => { const t = qt(x); return (t.startsWith('-') || t.includes('\\frac') ? zj(t) : t) + `^${n}`; };
  /** Előjeles tagok összefűzése: [[előjel, TeX]] */
  const fuz = (l) => l.map(([s, t], i) => (i ? (s < 0 ? ' - ' : ' + ') : s < 0 ? '-' : '') + t).join('');
  /** Előjeles értékek összege kiírva; a 0 tagok elmaradnak. */
  const ertekek = (E) => { const l = E.filter((e) => e.p !== 0).map((e) => [e.p < 0 ? -1 : 1, qt(absQ(e))]); return l.length ? fuz(l) : '0'; };
  /** Polinom (tagok: [{ c, n }], c·xⁿ) a behelyettesített x-szel: T a helyettesítés tagjai, E az értékek, v az összeg. */
  const polSub = (tagok, x) => {
    const T = [], E = [];
    let v = Q(0);
    for (const { c, n } of tagok) {
      if (c.p === 0) continue;
      const a = absQ(c), xt = par(qt(x));
      const t = n === 1 ? (a.p === 1 && a.q === 1 ? xt : `${qt(a)} \\cdot ${xt}`) : tortX(a, hatvT(x, n), true);
      T.push([c.p < 0 ? -1 : 1, t]);
      const e = Q.mul(c, Q.pow(x, n));
      E.push(e); v = Q.add(v, e);
    }
    return { T, E, v };
  };
  /** Polinom primitív függvényének tagjai kiírva: 2x - \frac{x^2}{2} - \frac{x^3}{3} */
  const polT = (tagok) => fuz(tagok.filter((t) => t.c.p !== 0).map(({ c, n }) => [c.p < 0 ? -1 : 1, n === 1 ? `${egyh(absQ(c))}x` : tortX(c, `x^${n}`)]));
  /** Racionális szám pontos négyzetgyöke, ha van. */
  const gyokQ = (q) => {
    if (q.p < 0) return null;
    const a = Math.round(Math.sqrt(q.p)), b = Math.round(Math.sqrt(q.q));
    return a * a === q.p && b * b === q.q ? Q(a, b) : null;
  };
  /** Megoldóképlet a számokkal, ahogy a tanár írja [L13 3.] */
  const megoldo = (a, b, c) => `\\frac{${-b} \\pm \\sqrt{${b < 0 ? `(${b})` : b}^2 - 4 \\cdot ${a} \\cdot ${c < 0 ? `(${c})` : c}}}{2 \\cdot ${a}}`;
  /** Felirat a görbe mellé: a nézet t arányú helyétől befelé keres látható pontot. */
  function cimke(G, f, nz, nev, k, t, fel = 1) {
    const [xa, xb] = nz.x, [ya, yb] = nz.y, H = yb - ya;
    for (let i = 0; i < 40; i++) {
      const x = xa + (xb - xa) * (t + (t < 0.5 ? 1 : -1) * i * 0.02), y = f(x) + fel * 0.07 * H;
      if (isFinite(y) && y > ya + 0.06 * H && y < yb - 0.06 * H) return G.szoveg(x, y, nev, { k, id: 'c-' + nev });
    }
    return null;
  }

  /* =====================================================================
     8(a) — két grafikon által közrezárt terület
     ===================================================================== */
  /** A közös rész: önellenőrzés, ábra, válasz. o: { csalad, fT, gT, fS, gS, x1, x2, L(k), vegT, vegS, kozel, rossz, minta, abraKer } */
  function terKesz(o) {
    const f = SEG.fv(o.fS), g = SEG.fv(o.gS), a = Q.val(o.x1), b = Q.val(o.x2), w = b - a;
    const veg = SEG.fv(o.vegS)(0);
    SEG.egyenlo(f(a), g(a), `terulet (${o.csalad}): metszéspont`, 1e-9);
    SEG.egyenlo(f(b), g(b), `terulet (${o.csalad}): metszéspont`, 1e-9);
    for (const t of [0.2, 0.5, 0.8]) if (!(g(a + t * w) > f(a + t * w))) throw new Error('terulet: g nem nagyobb a két metszéspont között');
    SEG.egyenlo(veg, M.numInt((x) => g(x) - f(x), a, b, 4000), `terulet (${o.csalad})`, 1e-6);
    let xa = a - 0.45 * w, xb = b + 0.45 * w;
    if (o.pozitiv) xa = Math.max(0.4 * a, a - 0.3 * w);
    const graf = MAT.nezet([f, g], xa, xb);
    const k = {
      f, g, a, b, graf,
      pontok: (G) => { G.pont(a, f(a), { k: 'k3', id: 'm1' }); G.pont(b, f(b), { k: 'k3', id: 'm2' }); },
      terulet: (G) => G.terulet(g, f, a, b, { k: 'k3', id: 'ter' }),
    };
    const L = o.L(k);
    const vegK = o.vegT + (o.kozel ? ` \\approx ${SEG.csonk(veg)}` : '');
    L[L.length - 1].eredmeny = `T = ${vegK}`;
    return {
      szoveg: `Határozza meg az $\\displaystyle f(x)=${o.fT}$ és $\\displaystyle g(x)=${o.gT}$ függvények grafikonjai által közrezárt véges síkrész területét!${o.abraKer ? ' Készítsen ábrát!' : ''}`,
      valaszok: [{ tipus: 'szam', nev: 'T =', helyes: veg, tex: vegK, be: o.vegS, rossz: o.rossz }],
      tipp: 'Először a metszéspontok kellenek: oldja meg az $f(x) = g(x)$ egyenletet. A terület a nagyobb és a kisebb függvény különbségének integrálja a két metszéspont között.',
      lepesek: L, graf,
      alap: (G) => { G.fn(f, { k: 'k1' }); G.fn(g, { k: 'k2' }); cimke(G, f, graf, 'f', 'k1', 0.06); cimke(G, g, graf, 'g', 'k2', 0.94); },
      csalad: o.csalad,
      param: { tipus: 'terulet', fS: o.fS, gS: o.gS, A: a, B: b },
    };
  }

  /* ---------- Hiperbola és egyenes [G3M F3] ---------- */
  /** f = k/x, g = B − s·x; a metszéspontok 0 < x1 < x2 (racionálisak). o: { k, x1, x2, minta? } */
  function hiperbola(o) {
    const k = o.k, x1 = Q.of(o.x1), x2 = Q.of(o.x2);
    if (!(k > 0 && Q.val(x1) > 0 && Q.val(x1) < Q.val(x2))) throw new Error('terulet: rossz paraméter');
    const s = Q.div(Q(k), Q.mul(x1, x2)), B = Q.mul(s, Q.add(x1, x2));
    const N = M.lcm(s.q, B.q), P = B.p * (N / B.q), R = s.p * (N / s.q);       // g = (P − R·x)/N
    const tort = B.q !== 1;
    const fT = `\\frac{${k}}{x}`, fS = `${k}/x`;
    const sxT = tortX(s, 'x');
    const gT = tort ? `\\frac{${P} - ${R === 1 ? '' : R}x}{${N}}` : `${qt(B)} - ${sxT}`;
    const gS = `(${qs(B)}) - (${qs(s)})*x`;
    const hat = hatT(qt(x1), qt(x2));
    const IT = (t) => `\\int\\limits${hat} ${t}\\,dx`;
    const intT = `\\left[${qt(x1)}, ${qt(x2)}\\right]`;

    /* a metszéspontok egyenlete */
    const d = M.gcd(M.gcd(R, P), k * N);
    const nullT = (a, b, c) => SEG.osszeg([[a, 'x^2'], [-b, 'x'], [c, '']]);
    const egyenlet = egyedi([`${k * N} = ${SEG.osszeg([[P, 'x'], [-R, 'x^2']])}`, `${nullT(R, P, k * N)} = 0`, d > 1 ? `${nullT(R / d, P / d, (k * N) / d)} = 0` : null]);

    /* a primitív függvény: B·x − (s/2)·x² − k·ln x */
    const tagok = [{ c: B, n: 1 }, { c: Q.neg(Q.div(s, 2)), n: 2 }];
    const lnT = (x) => `${k === 1 ? '' : k}\\ln ${qt(x)}`;
    const primT = `${polT(tagok)} - ${k === 1 ? '' : k}\\ln x`;
    const S1 = polSub(tagok, x1), S2 = polSub(tagok, x2);
    const sub = (S, x) => `\\left(${fuz(S.T)} - ${lnT(x)}\\right)`;
    const val = (S, x) => zj(`${ertekek(S.E)} - ${lnT(x)}`);
    const Rq = Q.sub(S2.v, S1.v), ro = Q.div(x2, x1);
    const egy1 = x1.p === 1 && x1.q === 1;
    const vegT = `${qt(Rq)} - ${lnT(ro)}`, vegS = `(${qs(Rq)}) - ${k}*ln(${qs(ro)})`;
    const lanc = egyedi([egy1 ? null : `${qt(Rq)} - ${lnT(x2)} + ${lnT(x1)}`, vegT]);

    return terKesz({
      csalad: 'hiperbola', fT, gT, fS, gS, x1, x2, vegT, vegS, kozel: true, pozitiv: true, minta: o.minta,
      rossz: [`-(${vegS})`, `(${qs(Rq)}) + ${k}*ln(${qs(ro)})`],
      L: (K) => [
        {
          cim: 'A metszéspontok',
          sorok: [
            sz('A feladatban szereplő síkrész a grafikonok metszéspontjai között alakulhat ki, ezért elsőként meg kell határoznunk, hogy hol metszik egymást a grafikonok. Ez az $f(x) = g(x)$ egyenlet megoldását jelenti.'),
            `${fT} = ${gT} \\implies ${egyenlet.join(' \\implies ')}`,
            sz(`A kapott másodfokú egyenlet megoldásai: $x_1 = ${qt(x1)}$ és $x_2 = ${qt(x2)}$.`),
          ],
          miert: `Az első lépésben az egyenlet mindkét oldalát megszoroztuk a nevezőkkel (a szorzó $${N === 1 ? '' : N}x$), utána egy oldalra rendeztünk. A megoldóképlettel: $x_{1,2} = ${megoldo(R / d, -P / d, (k * N) / d)}$.`,
          abra: K.pontok,
        },
        {
          cim: 'Az ábra',
          sorok: [
            sz('A metszéspontok helyének ismeretében már könnyen ábrázolhatjuk a függvényeket.'),
            sz(`Az ábráról leolvasható, hogy a két metszéspont között $f(x) < g(x)$. Ezért a kérdéses területet úgy kapjuk, hogy integráljuk a $g(x) - f(x)$ függvényt a két metszéspont között, azaz ${SEG.nv(intT)} intervallumon.`),
            `T = ${IT(`${gT} - ${fT}`)}`,
          ],
          abra: K.terulet,
        },
        {
          cim: 'A primitív függvény',
          sorok: [
            ...(tort ? [sz('Az integráláshoz bontsuk két részre az első törtet.'), `T = ${IT(`${qt(B)} - ${sxT} - ${fT}`)}`] : []),
            sz('Határozzuk meg a primitív függvényt.'),
            `T = \\left[${primT}\\right]${hat}`,
          ],
          megj: 'Az intervallumon $x > 0$, ezért $\\ln|x|$ helyett $\\ln x$ írható.',
          chip: primT,
        },
        {
          cim: 'A határok behelyettesítése',
          sorok: [
            sz('Helyettesítsük be az integrálási határokat.'),
            `T = ${sub(S2, x2)} - ${sub(S1, x1)} =`,
            `= ${val(S2, x2)} - ${val(S1, x1)} =`,
            `= ${lanc.join(' = ')} \\approx ${SEG.csonk(SEG.fv(vegS)(0))}`,
          ],
          miert: `Felhasználtuk, hogy $\\ln a - \\ln b = \\ln\\frac{a}{b}$${egy1 ? ', és hogy $\\ln 1 = 0$' : ''}.`,
        },
      ],
    });
  }

  /* ---------- Parabola és egyenes [L13 3.] ---------- */
  /** f = x² + bx + c (alak: 'alt') vagy (x − u)² + v (alak: 'csucs'), g = m·x + n. o: { alak, b, c | u, v, m, n, minta?, abraKer? } */
  function parabola(o) {
    const m = Q.of(o.m), n = Q.of(o.n), csucs = o.alak === 'csucs';
    if (m.p === 0) throw new Error('terulet: g nem elsőfokú');
    let b, c, fT, fS, fKi = null;
    if (csucs) {
      const { u, v } = o;
      b = Q(-2 * u); c = Q(u * u + v);
      fT = `(x ${u < 0 ? '+' : '-'} ${Math.abs(u)})^2${v ? ` ${v < 0 ? '-' : '+'} ${Math.abs(v)}` : ''}`;
      fS = `(x - (${u}))^2 + (${v})`;
      fKi = fuz([[1, 'x^2'], [-u, `${2 * Math.abs(u)}x`], [1, String(u * u)], ...(v ? [[v, String(Math.abs(v))]] : [])]);
    } else {
      b = Q.of(o.b); c = Q.of(o.c);
      fT = SEG.osszeg([[1, 'x^2'], [b, 'x'], [c, '']]);
      fS = `x^2 + (${qs(b)})*x + (${qs(c)})`;
    }
    const am = absQ(m), mEgy = am.p === 1 && am.q === 1;
    const gT = m.p < 0 ? SEG.linF(n, m) : SEG.lin(m, n);
    const gS = `(${qs(m)})*x + (${qs(n)})`;
    /* f = g ⟺ x² + βx + γ = 0 */
    const be = Q.sub(b, m), ga = Q.sub(c, n);
    const gyok = gyokQ(Q.sub(Q.mul(be, be), Q.mul(ga, 4)));
    if (!gyok || gyok.p === 0) throw new Error('terulet: nincs két racionális metszéspont');
    const x1 = Q.div(Q.sub(Q.neg(be), gyok), 2), x2 = Q.div(Q.add(Q.neg(be), gyok), 2);
    const hat = hatT(qt(x1), qt(x2));
    const IT = (t) => `\\int\\limits${hat} ${t}\\,dx`;
    const intT = `\\left[${qt(x1)}, ${qt(x2)}\\right]`;

    let megoldas;
    if (be.p === 0) {
      megoldas = [
        ...(csucs ? [sz('Bontsuk fel a zárójelet, és rendezzük az egyenletet.')] : []),
        `${csucs ? fKi : fT} = ${gT} \\Leftrightarrow x^2 = ${qt(Q.neg(ga))}`,
        `x_{1,2} = \\pm ${qt(x2)}`,
      ];
    } else {
      if (!Q.isInt(be) || !Q.isInt(ga)) throw new Error('terulet: a megoldóképlethez egész együtthatók kellenek');
      megoldas = [
        ...(csucs ? [sz('Bontsuk fel a zárójelet, és rendezzük az egyenletet.')] : []),
        `${csucs ? fKi : fT} = ${gT} \\Leftrightarrow ${SEG.osszeg([[1, 'x^2'], [be, 'x'], [ga, '']])} = 0`,
        `x_{1,2} = ${megoldo(1, be.p, ga.p)} = \\begin{cases} ${qt(x2)} \\\\ ${qt(x1)} \\end{cases}`,
      ];
    }

    /* g a végpontokban */
    const gE = (x) => Q.add(Q.mul(m, x), n);
    const gSub = (x) => {
      const mt = mEgy ? par(qt(x)) : `${qt(am)} \\cdot ${par(qt(x))}`;
      return m.p < 0 ? fuz([...(n.p ? [[n.p, qt(absQ(n))]] : []), [-1, mt]]) : fuz([[1, mt], ...(n.p ? [[n.p, qt(absQ(n))]] : [])]);
    };
    const vegpont = (x) => egyedi([`f${zj(qt(x))} = g${zj(qt(x))}`, gSub(x), qt(gE(x))]).join(' = ');

    /* g − f = −γ − βx − x² és a primitív függvénye */
    const kul = SEG.osszeg([[Q.neg(ga), ''], [Q.neg(be), 'x'], [-1, 'x^2']]);
    const tagok = [{ c: Q.neg(ga), n: 1 }, { c: Q.neg(Q.div(be, 2)), n: 2 }, { c: Q(-1, 3), n: 3 }];
    const primT = polT(tagok);
    const S1 = polSub(tagok, x1), S2 = polSub(tagok, x2);
    const zar = (t) => (/\\frac|\(/.test(t) ? `\\left(${t}\\right)` : `(${t})`);
    const ertZ = (S) => { const t = ertekek(S.E); return t.includes(' ') ? zar(t) : par(t); };
    const T = Q.sub(S2.v, S1.v);
    const vegT = SEG.tiz(T), vegS = qs(T);

    return terKesz({
      csalad: csucs ? 'parabola (csúcsalak)' : 'parabola', fT, gT, fS, gS, x1, x2, vegT, vegS, kozel: false, minta: o.minta, abraKer: o.abraKer,
      rossz: [`-(${vegS})`, `2*(${vegS})`],
      L: (K) => [
        {
          cim: 'A metszéspontok',
          sorok: [
            sz('Mivel két görbe által közrezárt síkrész területe a kérdés, ezért meg kell határoznunk a metszéspontjaikat. Oldjuk meg tehát az $f(x) = g(x)$ egyenletet.'),
            ...(csucs ? [`${fT} = ${gT}`] : []),
            ...megoldas,
          ],
          abra: K.pontok,
        },
        {
          cim: 'Melyik függvény a nagyobb?',
          sorok: [
            sz(`A kérdezett területet ezután úgy kaphatjuk, hogy a két függvény különbségét integráljuk a két metszéspont között, azaz ${SEG.nv(intT)} intervallumon, s vesszük az integrál abszolút értékét. Ha azonban el tudjuk dönteni, melyik függvény nagyobb az intervallum belsejében, és a nagyobb értékű függvényből vonjuk ki a kisebb értékűt, akkor nincs szükség az abszolút értékre. Ha készítünk egy ábrát, akkor arról ezt le tudjuk majd olvasni.`),
          ],
        },
        {
          cim: 'Az ábra',
          sorok: [
            sz('Az intervallum végpontjaiban a két függvény most ugyanazon értékeket veszi fel. Mivel $g(x)$ az egyszerűbb, így ebbe célszerű helyettesíteni.'),
            vegpont(x1), vegpont(x2),
            sz('Az $f(x)$ másodfokú függvény, grafikonja konvex parabola, $g(x)$ elsőfokú, grafikonja egyenes. Ezek után már könnyű egy jó ábrát készíteni.'),
          ],
        },
        {
          cim: 'A különbség integrálja',
          sorok: [
            sz(`${SEG.nv(intT, true)} intervallum belsejében láthatóan $g(x) > f(x)$, ezért a $g(x) - f(x)$ függvényt integráljuk, s így nem lesz szükség abszolút értékre.`),
            `T = ${IT(`${zar(gT)} - ${zar(fT)}`)} = ${IT(kul)}`,
          ],
          abra: K.terulet,
        },
        {
          cim: 'A primitív függvény',
          sorok: [sz('Határozzuk meg a primitív függvényt.'), `T = \\left[${primT}\\right]${hat}`],
          chip: primT,
        },
        {
          cim: 'A határok behelyettesítése',
          sorok: [
            sz('Helyettesítsük a határokat, és vegyük a helyettesítési értékek különbségét, és végezzük el a műveleteket.'),
            `T = \\left(${fuz(S2.T)}\\right) - \\left(${fuz(S1.T)}\\right) =`,
            `= ${ertZ(S2)} - ${ertZ(S1)} = ${vegT}`,
            sz(`A két grafikon által közrezárt terület tehát $${vegT}$ egység.`),
          ],
        },
      ],
    });
  }

  /* ---------- 8(a) terület: generátor ---------- */
  function genTerulet(r) {
    const cs = SEG.sulyos(r, [{ w: 50, k: 'H' }, { w: 25, k: 'P1' }, { w: 25, k: 'P2' }]).k;
    for (let proba = 0; proba < 400; proba++) {
      try {
        if (cs === 'H') {
          const x1 = r.pick([Q(1, 2), Q(1), Q(1), Q(2), Q(2), Q(3), Q(4)]);
          const x2 = Q(r.int(Math.floor(Q.val(x1)) + 1, 9)), k = r.int(1, 12);
          const s = Q.div(Q(k), Q.mul(x1, x2)), B = Q.mul(s, Q.add(x1, x2));
          const N = M.lcm(s.q, B.q);
          if (s.q > 4 || s.p > 3 || B.q > 4 || Q.val(B) > 12 || k * N > 36 || B.p * (N / B.q) > 24) continue;
          return hiperbola({ k, x1, x2 });
        }
        if (cs === 'P1') {
          const x1 = r.int(-4, 2), x2 = x1 + r.pick([1, 2, 2, 3, 3, 3, 4, 4, 5, 6]);
          const m = r.nz(-3, 3), n = r.int(-4, 5), b = m - (x1 + x2), c = n + x1 * x2;
          if (Math.abs(b) > 6 || Math.abs(c) > 8 || Math.abs(x2) > 5) continue;
          return parabola({ alak: 'alt', b, c, m, n });
        }
        const u = r.nz(-3, 3), v = r.int(-4, 4);
        const gy = r.pick([Q(1, 2), Q(3, 2), Q(2, 3), Q(1, 3), Q(4, 3), Q(5, 2), Q(1), Q(2), Q(3), Q(1, 2), Q(3, 2)]);
        const n = Q.add(Q.mul(gy, gy), Q(u * u + v));
        if (Math.abs(Q.val(n)) > 12) continue;
        return parabola({ alak: 'csucs', u, v, m: -2 * u, n });
      } catch (e) { if (proba === 399) throw e; }
    }
    throw new Error('terulet: nem sikerült feladatot generálni');
  }

  /* =====================================================================
     8(a) — forgástest térfogata
     ===================================================================== */
  /** A közös rész. o: { csalad, fT, fS, aT, bT, Av, Bv, L (a 2. lépéstől), vegT, vegS, tart?: [lo, hi], pi?, kerek?, minta? } */
  function terfKesz(o) {
    const f = SEG.fv(o.fS), { Av, Bv } = o, w = Bv - Av;
    const veg = SEG.fv(o.vegS)(0);
    SEG.egyenlo(veg, Math.PI * M.numInt((x) => f(x) ** 2, Av, Bv, 20000), `terfogat (${o.csalad})`, 1e-4);
    if (!(veg > 0)) throw new Error('terfogat: nem pozitív');
    let xa = Av - 0.4 * w, xb = Bv + 0.4 * w;
    if (o.tart) { xa = Math.max(xa, o.tart[0]); xb = Math.min(xb, o.tart[1]); }
    let Y = 0;
    for (let i = 0; i <= 60; i++) { const y = Math.abs(f(Av + (w * i) / 60)); if (isFinite(y)) Y = Math.max(Y, y); }
    const graf = { x: [xa, xb], y: [-1.25 * Y, 1.25 * Y], ...(o.pi ? { pi: true } : {}) };
    const hat = hatT(o.aT, o.bT);
    const vegK = `${o.vegT} \\approx ${o.kerek ? M.fmt(veg, 2) : SEG.csonk(veg)}`;
    const L = [
      {
        cim: 'A forgástest térfogata',
        sorok: [
          sz('Tudjuk, hogy egy folytonos függvény $[a, b]$ intervallumhoz tartozó ívének $x$-tengely körüli forgatásakor keletkező forgástest térfogatára az alábbi összefüggés igaz:'),
          'V = \\pi\\int\\limits_a^b f^2(x)\\,dx',
          sz('Lényegében annyi a feladatunk, hogy behelyettesítünk ebbe a képletbe, majd elvégezzük az integrálást. A helyettesítés során egyrészt a függvényt kell helyettesíteni, másrészt pedig az intervallum végpontjait. Jelen esetben így az alábbit kapjuk:'),
          `V = \\pi\\int\\limits${hat} \\left(${o.fT}\\right)^2 dx`,
        ],
        abra: (G) => { G.forgas(f, Av, Bv, { k: 'k3', id: 'rot' }); G.fugg(Av, { id: 'ha' }); G.fugg(Bv, { id: 'hb' }); },
      },
      ...o.L,
    ];
    const ut = L[L.length - 1];
    ut.eredmeny = `V = ${vegK}`;
    if (o.kerek) ut.sorok.push(sz(`A keletkező forgástest térfogata tehát közelítőleg $${M.fmt(veg, 2)}$ egység.`));
    const intT = /\\frac/.test(o.aT + o.bT) ? `\\left[${o.aT}, ${o.bT}\\right]` : `[${o.aT}, ${o.bT}]`;
    return {
      szoveg: `Határozza meg azon test térfogatát, melyet úgy kapunk, hogy az $\\displaystyle f(x)=${o.fT}$ függvény grafikonjának $${intT}$ intervallumhoz tartozó ívét megforgatjuk az $x$-tengely körül!`,
      valaszok: [{ tipus: 'szam', nev: 'V =', helyes: veg, tex: vegK, be: o.vegS, rossz: [`(${o.vegS})/pi`, `2*(${o.vegS})`] }],
      tipp: 'A forgástest térfogata: $V = \\pi\\int\\limits_a^b f^2(x)\\,dx$. Először emelje négyzetre a függvényt, utána integráljon.',
      lepesek: L, graf,
      alap: (G) => { G.fn(f, { k: 'k1' }); cimke(G, f, graf, 'f', 'k1', 0.9); },
      csalad: o.csalad,
      param: { tipus: 'terfogat', fS: o.fS, A: Av, B: Bv },
    };
  }
  /** A térfogat-képlet sorai az adott határokkal. */
  const terfSor = (aT, bT) => {
    const hat = hatT(aT, bT);
    return {
      VI: (t, d = '\\,dx') => `\\pi\\int\\limits${hat} ${t}${d}`,
      SZ: (t, K = '') => `${K}\\pi\\left[${t}\\right]${hat}`,
    };
  };
  const NEGYZET = (fT) => `\\left(${fT}\\right)^2`;
  const KIVON = 'Helyettesítsük a felső határt, és vonjuk ki belőle az alsó határ helyettesítési értékét. Azután végezzük el a műveleteket.';

  /* ---------- k/x [G3M F5] ---------- */
  function terfRecip(o) {
    const { k, a, b } = o, k2 = k * k, S = terfSor(String(a), String(b));
    const fT = `\\frac{${k}}{x}`, e = k2 === 1 ? '' : String(k2);
    const R = Q.sub(Q(k2, a), Q(k2, b));
    return terfKesz({
      csalad: 'k/x', fT, fS: `${k}/x`, aT: String(a), bT: String(b), Av: a, Bv: b, tart: [0.35 * a, Infinity], minta: o.minta,
      vegT: SEG.piT(R), vegS: SEG.piS(R),
      L: [
        {
          cim: 'Az integrandus átalakítása',
          sorok: [
            sz('Alakítsunk az integranduson. Emeljük négyzetre külön a számlálót és a nevezőt, majd a tört helyett írjuk negatív kitevős hatványt.'),
            ...SEG.lanc('V', [S.VI(NEGYZET(fT), ' dx'), S.VI(`\\frac{${k2}}{x^2}`), S.VI(`${e}x^{-2}`)]),
          ],
        },
        {
          cim: 'A primitív függvény',
          sorok: [sz('Határozzuk meg a primitív függvényt.'), `V = ${S.SZ(`${e ? e + ' \\cdot ' : ''}\\frac{x^{-1}}{-1}`)} = ${S.SZ(`-\\frac{${k2}}{x}`)}`],
          chip: `-\\frac{${k2}}{x}`,
        },
        {
          cim: 'A határok behelyettesítése',
          sorok: [
            sz('Végül helyettesítsük az integrálási határokat, és vegyük az értékek különbségét.'),
            `V = \\pi\\left(${qt(Q(-k2, b))} - ${zj(qt(Q(-k2, a)))}\\right) = ${SEG.piT(R)} \\approx ${SEG.csonk(Q.val(R) * Math.PI)}`,
          ],
        },
      ],
    });
  }

  /* ---------- c·ᵐ√x [L13 4.] ---------- */
  /** o: { c, m: 3|4, a, b } — a határok teljes hatványok (m = 3: köbszámok, m = 4: négyzetszámok). */
  function terfGyok(o) {
    const { c, m, a, b } = o, c2 = c * c, e = c2 === 1 ? '' : String(c2), S = terfSor(String(a), String(b));
    const kit = Q(2, m), kit1 = Q.add(kit, 1), gyk = kit.q, bel = kit1.p;          // f² = c²·x^kit, primitív: c²·x^kit1/kit1
    const gy = (t) => (gyk === 2 ? `\\sqrt{${t}}` : `\\sqrt[${gyk}]{${t}}`);
    const fT = `${c === 1 ? '' : c}\\sqrt[${m}]{x}`;
    const K = Q.div(Q(c2), kit1), KT = egyh(K);
    const alap = (x) => { const t = Math.round(Math.pow(x, 1 / gyk)); if (Math.pow(t, gyk) !== x) throw new Error('terfogat: a határ nem teljes hatvány'); return Math.pow(t, bel); };
    const va = alap(a), vb = alap(b), R = Q.mul(K, vb - va);
    return terfKesz({
      csalad: 'gyök', fT, fS: `${c}*x^(1/${m})`, aT: String(a), bT: String(b), Av: a, Bv: b, tart: [0, Infinity], kerek: true, minta: o.minta,
      vegT: SEG.piT(R), vegS: SEG.piS(R),
      L: [
        {
          cim: 'Az integrandus átalakítása',
          sorok: [sz('Alakítsuk át az integrandust egyetlen hatvánnyá.'), `V = ${S.VI(NEGYZET(fT), ' dx')} = ${S.VI(`${e}x^{${qt(kit)}}`)}`],
          miert: `$\\sqrt[${m}]{x} = x^{\\frac{1}{${m}}}$, a négyzete pedig $x^{\\frac{2}{${m}}}${m === 4 ? ' = x^{\\frac{1}{2}}' : ''}$.`,
        },
        {
          cim: 'A primitív függvény',
          sorok: [sz('Határozzuk meg a primitív függvényt.'), `V = ${S.SZ(`${e ? e + ' \\cdot ' : ''}\\frac{x^{${qt(kit1)}}}{${qt(kit1)}}`)} = ${S.SZ(gy(`x^${bel}`), KT)}`],
          chip: `${KT}${gy(`x^${bel}`)}`,
        },
        {
          cim: 'A határok behelyettesítése',
          sorok: [
            sz(KIVON),
            `V = ${KT}\\pi\\left(${gy(`${b}^${bel}`)} - ${gy(`${a}^${bel}`)}\\right) = ${KT}\\pi(${vb} - ${va}) = ${SEG.piT(R)} \\approx ${M.fmt(Q.val(R) * Math.PI, 2)}`,
          ],
        },
      ],
    });
  }

  /* ---------- √x + c [L13 5.] ---------- */
  /** o: { c, a, b } — a határok négyzetszámok. */
  function terfOsszeg(o) {
    const { c, a, b } = o, S = terfSor(String(a), String(b));
    const fT = `\\sqrt{x} + ${c}`, c2 = c * c;
    const gyokE = (x) => { const t = Math.round(Math.sqrt(x)); if (t * t !== x) throw new Error('terfogat: a határ nem négyzetszám'); return t; };
    const K = Q(4 * c, 3);                                                          // 2c·x^{3/2}/(3/2) = (4c/3)·√(x³)
    const tag3 = (x) => (c2 === 1 ? String(x) : `${c2} \\cdot ${x}`);
    const sub = (x) => `\\frac{${x}^2}{2} + ${qt(K)}\\sqrt{${x}^3} + ${tag3(x)}`;
    const E = (x) => [Q(x * x, 2), Q.mul(K, gyokE(x) ** 3), Q(c2 * x)];
    const osszeg = (x) => E(x).reduce((s, t) => Q.add(s, t), Q(0));
    const ert = (x) => { const t = ertekek(E(x)); return t.includes(' ') ? `\\left(${t}\\right)` : t; };
    const R = Q.sub(osszeg(b), osszeg(a));
    const primT = `\\frac{x^2}{2} + ${qt(K)}\\sqrt{x^3} + ${c2 === 1 ? '' : c2}x`;
    return terfKesz({
      csalad: 'gyök + konstans', fT, fS: `sqrt(x) + ${c}`, aT: String(a), bT: String(b), Av: a, Bv: b, tart: [0, Infinity], minta: o.minta,
      vegT: SEG.piT(R), vegS: SEG.piS(R),
      L: [
        {
          cim: 'A négyzetre emelés',
          sorok: [
            sz('Végezzük el a négyzetre emelést.'),
            `V = ${S.VI(`(${fT})^2`, ' dx')} = ${S.VI(`x + ${2 * c}\\sqrt{x} + ${c2}`)}`,
            sz('Írjuk át a gyököt törtkitevős hatvánnyá.'),
            `V = ${S.VI(`x + ${2 * c}x^{\\frac{1}{2}} + ${c2}`)}`,
          ],
          miert: `$(a + b)^2 = a^2 + 2ab + b^2$, most $a = \\sqrt{x}$ és $b = ${c}$.`,
        },
        {
          cim: 'A primitív függvény',
          sorok: [
            sz('Határozzuk meg a primitív függvényt.'),
            `V = ${S.SZ(`\\frac{x^2}{2} + ${2 * c} \\cdot \\frac{x^{\\frac{3}{2}}}{\\frac{3}{2}} + ${c2 === 1 ? '' : c2}x`)} =`,
            `= ${S.SZ(primT)}`,
          ],
          chip: primT,
        },
        {
          cim: 'A határok behelyettesítése',
          sorok: [
            sz(KIVON),
            `V = \\pi\\left(\\left(${sub(b)}\\right) - \\left(${sub(a)}\\right)\\right) =`,
            `= \\pi\\left(${ert(b)} - ${ert(a)}\\right) = ${SEG.piT(R)} \\approx ${SEG.csonk(Q.val(R) * Math.PI)}`,
          ],
        },
      ],
    });
  }

  /* ---------- c/∛(px+q) — az A8 típusa: [G3M F5] menete az ∫f(ax+b)dx szabállyal [G2M] ---------- */
  /** o: { c, p, q, A, B } — p > 0, a p·x + q értéke mindkét határon köbszám. */
  function terfLinGyok(o) {
    const { c, p, q, A, B } = o, c2 = c * c, e = c2 === 1 ? '' : String(c2), S = terfSor(String(A), String(B));
    if (!(p > 0) || (p === 1 && q === 0)) throw new Error('terfogat: rossz paraméter');
    const uT = SEG.lin(p, q), gyT = (t) => `\\sqrt[3]{${t}}`;
    const fT = `\\frac{${c}}{${gyT(uT)}}`;
    const kob = (x) => { const u = p * x + q, t = Math.round(Math.cbrt(u)); if (u <= 0 || t * t * t !== u) throw new Error('terfogat: a határon nem köbszám áll'); return t; };
    const tA = kob(A), tB = kob(B);
    const K = Q(3 * c2, p), KT = egyh(K), R = Q.mul(K, tB - tA);
    const uSub = (x) => `${p === 1 ? '' : p + ' \\cdot '}${x < 0 ? `(${x})` : x}${q ? ` ${q < 0 ? '-' : '+'} ${Math.abs(q)}` : ''}`;
    const nyers = `${e ? e + ' \\cdot ' : ''}${p === 1 ? `3${gyT(uT)}` : `\\frac{3${gyT(uT)}}{${p}}`}`;
    return terfKesz({
      csalad: 'c/∛(px+q)', fT, fS: `${c}/((${p})*x + (${q}))^(1/3)`, aT: String(A), bT: String(B), Av: A, Bv: B, tart: [-q / p + 0.25 * (A + q / p), Infinity], minta: o.minta,
      vegT: SEG.piT(R), vegS: SEG.piS(R),
      L: [
        {
          cim: 'Az integrandus átalakítása',
          sorok: [
            sz('Végezzük el a négyzetre emelést, majd a tört helyett írjunk negatív kitevős hatványt.'),
            ...SEG.lanc('V', [S.VI(NEGYZET(fT), ' dx'), S.VI(`\\frac{${c2}}{${gyT(`(${uT})^2`)}}`), S.VI(`${e}(${uT})^{-\\frac{2}{3}}`)]),
          ],
        },
        {
          cim: 'Az integrálási szabály',
          sorok: [
            sz('Az integrandus olyan összetett függvény, amelynek belső függvénye elsőfokú. A szabály, melyet ilyen esetekben alkalmazhatunk, a következő:'),
            '\\int f(ax+b)\\,dx = \\frac{F(ax+b)}{a} + c',
            sz('A külső függvény $x^{-\\frac{2}{3}}$, vagyis egy hatványfüggvény. Ennek integrálja:'),
            '\\int x^{-\\frac{2}{3}}\\,dx = \\frac{x^{\\frac{1}{3}}}{\\frac{1}{3}} + c = 3\\sqrt[3]{x} + c',
            sz(`A belső függvény $${uT}$, tehát $a = ${p}$ és $b = ${q}$.`),
          ],
        },
        {
          cim: 'A primitív függvény',
          sorok: [sz('Alkalmazva a szabályt, az alábbi eredményt kapjuk:'), `V = ${S.SZ(nyers)} = ${S.SZ(gyT(uT), KT)}`],
          chip: `${KT}${gyT(uT)}`,
        },
        {
          cim: 'A határok behelyettesítése',
          sorok: [
            sz(KIVON),
            `V = ${KT}\\pi\\left(${gyT(uSub(B))} - ${gyT(uSub(A))}\\right) =`,
            `= ${KT}\\pi\\left(${gyT(p * B + q)} - ${gyT(p * A + q)}\\right) = ${KT}\\pi(${tB} - ${tA}) = ${SEG.piT(R)} \\approx ${SEG.csonk(Q.val(R) * Math.PI)}`,
          ],
        },
      ],
    });
  }

  /* ---------- 1/sin x, 1/cos x [G3M F6] ---------- */
  const S3 = SEG.S3;
  const CTG = { '1/6': S3(0, 1), '1/4': S3(1, 0), '1/3': S3(0, Q(1, 3)), '1/2': S3(0, 0) };
  const TG = { '0': S3(0, 0), '1/6': S3(0, Q(1, 3)), '1/4': S3(1, 0), '1/3': S3(0, 1) };
  /** π·(a + b√3) kiírva: \pi\sqrt{3}, \frac{2\pi\sqrt{3}}{3}, \pi(\sqrt{3} - 1) */
  const piS3T = (v) => {
    if (v.b.p === 0) return SEG.piT(v.a);
    if (v.a.p === 0) { const n = v.b.p === 1 ? '' : v.b.p; return v.b.q === 1 ? `${n}\\pi\\sqrt{3}` : `\\frac{${n}\\pi\\sqrt{3}}{${v.b.q}}`; }
    const d = M.lcm(v.a.q, v.b.q), A = v.a.p * (d / v.a.q), B = v.b.p * (d / v.b.q);
    const g = (Math.abs(B) === 1 ? '' : Math.abs(B)) + '\\sqrt{3}';
    const s = B > 0 ? `${g} ${A < 0 ? '-' : '+'} ${Math.abs(A)}` : `${A} - ${g}`;
    return d === 1 ? `\\pi(${s})` : `\\frac{\\pi(${s})}{${d}}`;
  };
  /** o: { fn: 'sin'|'cos', A, B } — a határok a π többszörösei (Q). */
  function terfTrig(o) {
    const sin = o.fn === 'sin', A = Q.of(o.A), B = Q.of(o.B), tabla = sin ? CTG : TG;
    const eA = tabla[qs(A)], eB = tabla[qs(B)];
    if (!eA || !eB || !(Q.val(A) < Q.val(B))) throw new Error('terfogat: a határ nincs a táblázatban');
    const aT = SEG.piT(A), bT = SEG.piT(B), S = terfSor(aT, bT);
    const fT = `\\frac{1}{\\${o.fn} x}`, nev = sin ? '\\mathrm{ctg}' : '\\mathrm{tg}';
    const arg = (t) => (t.startsWith('\\frac') ? t : `\\,${t}`);
    const v = sin ? S3(Q.sub(eA.a, eB.a), Q.sub(eA.b, eB.b)) : S3(Q.sub(eB.a, eA.a), Q.sub(eB.b, eA.b));
    const veg = SEG.s3V(v) * Math.PI;
    const prim = sin ? `-${nev}\\,x` : `${nev}\\,x`;
    const sub = sin ? `-${nev}${arg(bT)} - \\left(-${nev}${arg(aT)}\\right)` : `${nev}${arg(bT)} - ${nev}${arg(aT)}`;
    const ert = sin ? `-${SEG.s3T(eB)} + ${SEG.s3T(eA)}` : `${SEG.s3T(eB)} - ${SEG.s3T(eA)}`;
    const vegT = piS3T(v);
    return terfKesz({
      csalad: `1/${o.fn}`, fT, fS: `1/${o.fn}(x)`, aT, bT, Av: Q.val(A) * Math.PI, Bv: Q.val(B) * Math.PI, pi: true, minta: o.minta,
      tart: sin ? [0.3, Math.PI - 0.3] : [-1.25, 1.25],
      vegT, vegS: `pi*(${SEG.s3S(v)})`,
      L: [
        {
          cim: 'A négyzetre emelés',
          sorok: [sz('Végezzük el a négyzetre emelést.'), `V = ${S.VI(NEGYZET(fT), ' dx')} = ${S.VI(`\\frac{1}{\\${o.fn}^2 x}`)}`],
        },
        {
          cim: 'A primitív függvény',
          sorok: [sz('Egy alapintegrált kaptunk, így könnyen meghatározhatjuk a primitív függvényt.'), `V = ${S.SZ(prim)}`],
          miert: `Az alapintegrál: $\\int \\frac{1}{\\${o.fn}^2 x}\\,dx = ${prim} + c$.`,
          chip: prim,
        },
        {
          cim: 'A határok behelyettesítése',
          sorok: [
            sz('Utolsó lépésként helyettesítsünk a Newton-Leibniz-szabályba, és végezzük el a műveleteket.'),
            `V = \\pi\\left(${sub}\\right) = ${egyedi([`\\pi\\left(${ert}\\right)`, vegT]).join(' = ')} \\approx ${SEG.csonk(veg)}`,
          ],
        },
      ],
    });
  }

  /* ---------- 8(a) térfogat: generátor ---------- */
  function genTerfogat(r) {
    const cs = SEG.sulyos(r, [{ w: 28, k: 'K' }, { w: 22, k: 'S' }, { w: 18, k: 'R' }, { w: 16, k: 'C' }, { w: 16, k: 'T' }]).k;
    for (let proba = 0; proba < 400; proba++) {
      try {
        if (cs === 'K') {
          const [uA, uB] = r.pick([[1, 8], [1, 27], [8, 27], [1, 8], [1, 27]]);
          const p = r.pick([1, 1, 2, 7, 13, 19].filter((t) => (uB - uA) % t === 0));
          const A = r.int(-2, 4), q = uA - p * A, B = A + (uB - uA) / p;
          if (Math.abs(q) > 15 || (p === 1 && q === 0)) continue;
          return terfLinGyok({ c: r.pick([1, 2, 2, 3]), p, q, A, B });
        }
        if (cs === 'S') {
          const a = r.pick([0, 1, 1, 4]), b = r.pick([1, 4, 9].filter((t) => t > a));
          return terfOsszeg({ c: r.pick([1, 1, 2, 3]), a, b });
        }
        if (cs === 'R') {
          const a = r.int(1, 4), b = a + r.int(1, 4);
          return terfRecip({ k: r.pick([1, 1, 2, 3, 4]), a, b });
        }
        if (cs === 'C') {
          const m = r.pick([3, 3, 4]), racs = m === 3 ? [0, 1, 8] : [0, 1, 4, 9];
          const a = r.pick(racs.slice(0, -1)), b = r.pick(racs.filter((t) => t > a));
          return terfGyok({ c: r.pick([1, 1, 2, 3]), m, a, b });
        }
        const fn = r.pick(['sin', 'cos']), racs = fn === 'sin' ? [Q(1, 6), Q(1, 4), Q(1, 3), Q(1, 2)] : [Q(0), Q(1, 6), Q(1, 4), Q(1, 3)];
        const i = r.int(0, 2), j = r.int(i + 1, 3);
        return terfTrig({ fn, A: racs[i], B: racs[j] });
      } catch (e) { if (proba === 399) throw e; }
    }
    throw new Error('terfogat: nem sikerült feladatot generálni');
  }

  /* ---------- Típusok ---------- */
  MAT.tipus({
    id: 'terulet', vf: 8, resz: 'a', nev: 'Közrezárt terület', rovid: 'Két grafikon közötti véges síkrész', het: 13, pont: 7,
    leiras: 'Metszéspontok az f(x) = g(x) egyenletből, ábra, majd a két függvény különbségének integrálja.', gen: genTerulet,
  });
  MAT.tipus({
    id: 'terfogat', vf: 8, resz: 'a', nev: 'Forgástest térfogata', rovid: 'V = π∫f²(x)dx', het: 13, pont: 7,
    leiras: 'A függvény négyzetének integrálja az adott intervallumon, szorozva π-vel.', gen: genTerfogat,
  });

  /* ---------- A mintavizsgák 8. feladatának (a) része; a (b) részt a numint.js fűzi hozzá ---------- */
  MAT.minta8a = {
    A: () => terfLinGyok({ c: 2, p: 2, q: -1, A: 1, B: 14, minta: true }),
    B: () => hiperbola({ k: 8, x1: 2, x2: 8, minta: true }),
    C: () => parabola({ alak: 'csucs', u: 1, v: -1, m: -2, n: Q(4, 9), minta: true, abraKer: true }),
    D: () => terfOsszeg({ c: 1, a: 1, b: 9, minta: true }),
  };
})();
