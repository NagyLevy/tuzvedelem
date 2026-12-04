/* 5. feladat (a)–(b): Taylor- és Maclaurin-polinom, numerikus deriválás (a B mintavizsga 5. feladata).
   A menet és a mondatok Lukács Antal megoldásait követik:
   [GyM 6–7] Maclaurin-polinom (e^{3x}, ⁵√(1−x)), [GyM 9–11] Taylor-polinom (cos(x/2), ln(−2x), harmadfokú polinom),
   [L10 26–28] numerikus deriválás: előrelépő, visszalépő és centrális séma.
   A feladat szövege a vizsgáé („x₀ körüli harmadfokú Taylor-polinomját”), ezért a tanár a-ja helyett x₀ áll.
   A képletek kézzel írt TeX-ek; a kiírt deriváltakat és értékeket a motor számszerűen ellenőrzi. */
(function () {
  'use strict';
  const { M, MAT, SEG } = window;
  const Q = M.Q;
  const sz = SEG.sz, qt = SEG.qt, qp = SEG.qp, qs = SEG.qs, egyh = SEG.egyh;
  const VESZ = ['', "'", "''", "'''"];
  const FOK = ['', 'első', 'másod', 'harmad'];
  const SORSZ = ['', 'első', 'második', 'harmadik'];
  const FAKT = [1, 1, 2, 6];
  const egyedi = (l) => l.filter((t, i) => t != null && (!i || t !== l[i - 1]));

  /* ---------- Helyek (x₀) ---------- */
  /** Racionális hely. */
  const pQ = (q) => { q = Q.of(q); return { T: qt(q), S: qs(q), v: Q.val(q), q }; };
  /** A π racionális többszöröse (q ≥ 0): \frac{\pi}{4}, 2\pi */
  const pPi = (q) => {
    q = Q.of(q);
    if (q.p === 0) return pQ(0);
    const s = q.p === 1 ? '\\pi' : `${q.p}\\pi`;
    return { T: q.q === 1 ? s : `\\frac{${s}}{${q.q}}`, S: q.q === 1 ? `${q.p}*pi` : `${q.p}*pi/${q.q}`, v: Q.val(q) * Math.PI };
  };
  const tort = (p) => p.T.includes('\\frac');
  const zar = (p) => (tort(p) ? `\\left(${p.T}\\right)` : `(${p.T})`);
  /** Szorzótényezőként: a negatív zárójelben. */
  const teny = (p) => (p.v < 0 ? zar(p) : p.T);
  /** Hatványalapként: a negatív és a tört zárójelben. */
  const alapT = (p) => (p.v < 0 || tort(p) ? zar(p) : p.T);
  /** (x − x₀): x, (x - 2), (x + 2), \left(x - \frac{\pi}{4}\right); nyers: x − (−½), ahogy a tanár először írja. */
  const xa = (a, nyers) => {
    if (a.v === 0) return 'x';
    const t = tort(a);
    const b = a.v > 0 ? `x - ${a.T}` : nyers && t ? `x - \\left(${a.T}\\right)` : `x + ${a.T.replace(/^-/, '')}`;
    return t ? `\\left(${b}\\right)` : `(${b})`;
  };
  const xaH = (a, k, nyers) => (k === 1 ? xa(a, nyers) : `${xa(a, nyers)}^${k}`);
  const xaS = (a) => (a.v === 0 ? 'x' : a.v > 0 ? `(x - ${a.S})` : `(x + ${a.S.replace(/^-/, '')})`);
  /** f'(2), f''\left(-\frac{1}{2}\right) */
  const fa = (k, a) => (tort(a) ? `f${VESZ[k]}\\left(${a.T}\\right)` : `f${VESZ[k]}(${a.T})`);
  /** Beírható összeg előjelekkel: [[együttható, törzs]] → „1 + 1/2*(x - 2) - 1/8*(x - 2)^2” */
  const osszS = (tagok) => {
    let out = '';
    for (const [c0, torzs] of tagok) {
      const c = Q.of(c0);
      if (c.p === 0) continue;
      const a = qs(Q(Math.abs(c.p), c.q));
      const t = !torzs ? a : a === '1' ? torzs : `${a}*${torzs}`;
      out += out ? (c.p < 0 ? ' - ' : ' + ') + t : (c.p < 0 ? '-' : '') + t;
    }
    return out || '0';
  };
  /** Hosszú összeg két sorban, ahogy a tanár: a sor végén és a következő elején „+”. */
  const tordel = (bal, tagok) => (tagok.length <= 3
    ? [`${bal} = ${tagok.join(' + ')}`]
    : [`${bal} = ${tagok.slice(0, 3).join(' + ')} +`, `+ ${tagok.slice(3).join(' + ')}`]);

  /* ---------- A motor ---------- */
  /** o = { csalad, fT, fS, a: hely, n, w (az ábra félszélessége), szint: [k = 0..n: { dS, der?, atir?, intro?, megj?, konst?, ert, q }],
            polinom? (f maga polinom), elso? (mondat az 1. lépés végére) }
      szint[k].der: az f^(k)(x) = … lánc jobb oldalai (az utolsó a végső alak), ert: az f^(k)(x₀) = … lánc, q: az érték (Q). */
  function taylorFeladat(o) {
    const { a, n } = o, S = o.szint;
    const mac = a.v === 0;
    const nev = `${mac ? 'M' : 'T'}_${n} f(x)`;
    const fok = FOK[n] + 'fokú', pol = mac ? 'Maclaurin-polinom' : 'Taylor-polinom';
    const f = SEG.fv(o.fS);
    const c = S.map((s, k) => Q.div(s.q, FAKT[k]));

    /* önellenőrzés: a kiírt deriváltak és értékek */
    const proba = [-0.11, 0.07, 0.13].map((d) => a.v + d);
    S[0].dS = o.fS;
    for (let k = 0; k <= n; k++) {
      if (k) SEG.derivOk(S[k - 1].dS, S[k].dS, proba, `${o.csalad}: ${k}. derivált`);
      SEG.egyenlo(SEG.fv(S[k].dS)(a.v), Q.val(S[k].q), `${o.csalad}: f^(${k})(x0)`, 1e-9);
    }
    const reszT = (m) => (x) => { let s = 0; for (let k = 0; k <= m; k++) s += Q.val(c[k]) * Math.pow(x - a.v, k); return s; };
    const T = reszT(n);

    /* a képlet */
    const x0 = mac ? '0' : 'x_0';
    const kepTag = (k) => (k === 0 ? `f(${x0})` : `\\frac{1}{${k}!}f${VESZ[k]}(${x0}) \\cdot ${mac ? xaH(pQ(0), k) : k === 1 ? '(x - x_0)' : `(x - x_0)^${k}`}`);
    const ertekek = SEG.felsorol(S.map((s, k) => `$${fa(k, a)}$`));
    const L = [];
    L.push({
      cim: `A ${pol} képlete`,
      miert: mac
        ? 'A Maclaurin-polinom a $0$ körüli Taylor-polinom. A függvény és a deriváltak $0$ helyen vett értéke kell hozzá.'
        : 'A Taylor-polinomhoz a függvény és a deriváltak $x_0$ helyen vett értéke kell.',
      sorok: [
        sz(`Induljunk ki a ${fok} ${pol} definíciójából.`),
        ...tordel(nev, S.map((s, k) => kepTag(k))),
        sz(mac
          ? `Elő kell állítanunk az ${ertekek} értékeket.`
          : `Most $x_0 = ${a.T}$. A kérdéses Taylor-polinomot akkor tudjuk felírni, ha meghatározzuk az ${ertekek} értékeket.`),
        ...(o.elso ? [sz(o.elso)] : []),
      ],
    });

    /* a függvény értéke */
    L.push({
      cim: 'A függvény értéke',
      sorok: [sz(mac ? 'Helyettesítsük be elsőként a függvénybe a 0-t.' : 'Helyettesítsünk először a függvénybe.'), ...SEG.lanc(fa(0, a), egyedi(S[0].ert), 3)],
      chip: `${fa(0, a)} = ${qt(S[0].q)}`,
      abra: (G) => G.pont(a.v, Q.val(S[0].q), { k: 'k2', id: 'p0' }),
    });

    /* a deriváltak */
    const BEV = ['', 'Ezután állítsuk elő a függvény deriváltját.', mac ? 'Állítsuk elő a második deriváltat is.' : 'Ezután deriváljunk még egyszer.', 'Deriváljunk harmadszor is.'];
    const hely = `${SEG.nv(`x_0 = ${a.T}`)} értéket`;
    const BE = mac
      ? ['', 'Helyettesítsük be a deriváltba a 0-t.', 'Határozzuk meg a második derivált 0 helyen vett helyettesítési értékét.', 'Helyettesítsük ebbe is a 0-t.']
      : ['', 'Helyettesítsünk most a deriváltba is.', `A második deriváltba is helyettesítsük be ${hely}.`, `Helyettesítsük ebbe is ${hely}.`];
    for (let k = 1; k <= n; k++) {
      const s = S[k];
      const sorok = [sz(BEV[k] + (s.intro ? ' ' + s.intro : '')), ...(s.atir || []), ...SEG.lanc(`f${VESZ[k]}(x)`, egyedi(s.der), 2), ...(s.megj || [])];
      if (s.konst) sorok.push(sz(`A ${SORSZ[k]} derivált egy konstans függvény, így nyilván ${SEG.nv(a.T)} helyen is ezt a konstanst veszi fel, azaz`), `${fa(k, a)} = ${qt(s.q)}`);
      else sorok.push(sz(BE[k]), ...SEG.lanc(fa(k, a), egyedi(s.ert), 3));
      L.push({
        cim: `${k === 1 ? 'Az' : 'A'} ${SORSZ[k]} derivált`, sorok, chip: `${fa(k, a)} = ${qt(s.q)}`,
        abra: k < n ? (G) => { G.torol('tp'); G.fn(reszT(k), { k: 'k3', id: 'tp', dash: true }); } : undefined,
      });
    }

    /* a polinom */
    const nyersTag = (k) => (k === 0 ? qt(S[0].q) : `\\frac{1}{${k}!} \\cdot ${qp(S[k].q)} \\cdot ${xaH(a, k, true)}`);
    const kozep = [];
    S.forEach((s, k) => { if (Q.of(s.q).p !== 0) kozep.push(k === 0 ? qt(s.q) : `\\frac{1}{${FAKT[k]}} \\cdot ${qp(s.q)} \\cdot ${xaH(a, k)}`); });
    const vegso = SEG.osszeg(c.map((ck, k) => [ck, k === 0 ? '' : xaH(a, k)]));
    const kozepSorok = tordel(nev, kozep.length ? kozep : ['0']);
    kozepSorok[kozepSorok.length - 1] += ' =';
    const utolso = { cim: 'A polinom felírása', sorok: [
      sz(mac
        ? `Utolsó lépésként helyettesítsük be a meghatározott ${ertekek} értékeket a ${fok} Maclaurin-polinom képletébe.`
        : 'Helyettesítsük be a meghatározott értékeket a Taylor-polinom képletébe.'),
      ...tordel(nev, S.map((s, k) => nyersTag(k))),
      sz(mac
        ? 'A behelyettesítés után határozzuk meg a faktoriálisok értékét, és egy-egy tagban szorozva a konstansokat, hozzuk egyszerűbb alakra a polinomot.'
        : 'Végül hozzuk egyszerűbb alakra a polinom együtthatóit.'),
      ...kozepSorok, `= ${vegso}`,
    ], eredmeny: `${nev} = ${vegso}`, abra: (G) => { G.torol('tp'); G.fn(T, { k: 'k2', id: 'tn' }); } };
    if (o.polinom) {
      const csokk = SEG.osszeg(c.map((ck, k) => [ck, k === 0 ? '' : xaH(a, k)]).reverse());
      utolso.megj = `Mivel $f(x)$ ${fok} polinom, a ${fok} Taylor-polinomja megegyezik vele. Ha csökkenő sorrendben írjuk a tagokat, akkor a függvény az $f(x) = ${csokk}$ alakban írható.`;
    }
    L.push(utolso);

    /* válasz */
    const pS = osszS(c.map((ck, k) => [ck, k === 0 ? '' : k === 1 ? xaS(a) : `${xaS(a)}^${k}`]));
    const helyes = M.parse(pS), hf = M.f(helyes);
    for (const d of [-0.4, 0.3, 1.1]) SEG.egyenlo(hf(a.v + d), T(a.v + d), `${o.csalad}: a beírható polinom`, 1e-9);
    const rossz = [];
    if (Q.of(c[n]).p !== 0) rossz.push(osszS(c.slice(0, n).map((ck, k) => [ck, k === 0 ? '' : k === 1 ? xaS(a) : `${xaS(a)}^${k}`])));
    if (!o.polinom) rossz.push(o.fS);
    rossz.push(osszS(c.map((ck, k) => [k === 0 ? Q.add(ck, 1) : ck, k === 0 ? '' : k === 1 ? xaS(a) : `${xaS(a)}^${k}`])));

    const graf = MAT.nezet([f], a.v - o.w, a.v + o.w);
    const disp = o.fT.includes('\\frac') ? '\\displaystyle ' : '';
    return {
      szoveg: mac
        ? `Írja fel az $${disp}f(x)=${o.fT}$ függvény ${fok} Maclaurin-polinomját!`
        : `Írja fel az $${disp}f(x)=${o.fT}$ függvény $x_0=${a.T}$ körüli ${fok} Taylor-polinomját!`,
      valaszok: [{ tipus: 'kif', nev: `${nev} =`, helyes, tex: vegso, tart: [a.v - 1.5, a.v + 1.5], be: pS, rossz }],
      tipp: mac
        ? "A Maclaurin-polinomhoz az $f(0)$, $f'(0)$, $f''(0)$, … értékek kellenek. Az egyes tagok együtthatója: $\\frac{1}{k!}f^{(k)}(0)$."
        : "A Taylor-polinomhoz az $f(x_0)$, $f'(x_0)$, $f''(x_0)$, … értékek kellenek. Az egyes tagok alakja: $\\frac{1}{k!}f^{(k)}(x_0) \\cdot (x - x_0)^k$.",
      lepesek: L, graf,
      alap: (G) => G.fn(f, { k: 'k1' }),
      csalad: o.csalad,
      param: { tipus: 'taylor', fS: o.fS, a: a.v, n, polS: pS, polinom: !!o.polinom },
    };
  }

  const OSSZETETT = 'Figyeljünk oda, mert összetett függvényről van szó, ne felejtsünk el szorozni a belső függvény deriváltjával.';

  /* ---------- Családok ---------- */
  /** T1 — (q + px)^r: gyök (r = 1/2, 1/3, 1/5) vagy reciprok (r = −1) [GyM 7], [L10 13]; B5: √(x − 1), x₀ = 2 */
  function tHatvany(r, p, q, a0, n) {
    r = Q.of(r);
    const a = pQ(a0), u0 = q + p * Q.val(a.q);
    if (!Q.isInt(a.q) || u0 <= 0 || q === 0) throw new Error('tHatvany: rossz paraméter');
    const uT = p < 0 ? SEG.linF(q, p) : SEG.lin(p, q), uS = `(${p})*x + (${q})`;
    const gyok = r.p === 1 && r.q > 1;
    const fT = gyok ? (r.q === 2 ? `\\sqrt{${uT}}` : `\\sqrt[${r.q}]{${uT}}`) : `\\frac{1}{${uT}}`;
    const hat = (e) => `(${uT})^{${qt(e)}}`;
    // a belső függvény a helyen: 2 - 1, 1 - 0, 3 - 2 \cdot 0, 2 \cdot (-1) + 3
    const pa = Math.abs(p) === 1 ? null : `${Math.abs(p)} \\cdot ${teny(a)}`;
    const uH = p < 0 ? `${q} - ${pa || teny(a)}` : `${pa || a.T} ${q < 0 ? '-' : '+'} ${Math.abs(q)}`;
    /** u₀^e pontosan (u₀ teljes hatvány) */
    const uPow = (e) => {
      if (e.q === 1) return Q.pow(Q.of(u0), e.p);
      const g = Math.round(Math.pow(u0, 1 / e.q));
      if (Math.pow(g, e.q) !== u0) throw new Error('tHatvany: u0 nem teljes hatvány');
      return Q.pow(Q.of(g), e.p);
    };
    const gy = (t) => (r.q === 2 ? `\\sqrt{${t}}` : `\\sqrt[${r.q}]{${t}}`);
    const szint = [{
      ert: gyok ? [gy(uH), u0 === 1 ? null : gy(u0), qt(uPow(r))] : [`\\frac{1}{${uH}}`, qt(uPow(r))],
      q: uPow(r),
    }];
    let c = Q.of(1), e = r;
    for (let k = 1; k <= n; k++) {
      const cu = Q.mul(Q.mul(c, e), p), eu = Q.sub(e, 1);
      let nyers;
      if (k === 1) nyers = r.q === 1 ? `${qt(r)} \\cdot ${hat(eu)}` : `${qt(r)}${hat(eu)}`;
      else if (c.q === 1 && e.q === 1) nyers = `${Math.abs(c.p) === 1 ? (c.p < 0 ? '-' : '') : `${qt(c)} \\cdot `}${qp(e)} \\cdot ${hat(eu)}`;
      else nyers = `${egyh(c)}${Math.abs(c.p) === c.q && e.p > 0 ? qt(e) : qp(e)}${hat(eu)}`;
      if (p !== 1) nyers += ` \\cdot ${qp(p)}`;
      const dT = `${egyh(cu)}${hat(eu)}`;
      const pw = uPow(eu), val = Q.mul(cu, pw);
      const egy = Math.abs(cu.p) === cu.q;
      const ert = [`${egyh(cu)}(${uH})^{${qt(eu)}}`];
      if (u0 !== 1) {
        ert.push(`${egy ? egyh(cu) : `${qt(cu)} \\cdot `}${u0}^{${qt(eu)}}`);
        if (!egy) ert.push(`${qt(cu)} \\cdot ${qt(pw)}`);
      }
      ert.push(qt(val));
      const s = { dS: `(${qs(cu)})*(${uS})^(${qs(eu)})`, der: [nyers, dT], ert, q: val };
      if (k === 1) {
        s.atir = [
          sz(gyok
            ? 'A deriválás előtt célszerű átalakítani a függvényt. A gyök helyett írjunk törtkitevős hatványt.'
            : 'A deriválás előtt célszerű átalakítani a függvényt. Írjuk a törtet negatív kitevős hatványként, mert akkor tört helyett összetett függvényünk lesz.'),
          `f(x) = ${fT} = ${hat(r)}`,
          sz('Ebből az alakból már egyszerű a deriválás.'),
        ];
        if (p !== 1) s.megj = [sz(`Mivel összetett függvényt deriválunk, a külső függvény deriváltját szoroznunk kell még a belső függvény deriváltjával. A belső függvény most $${uT}$, aminek deriváltja $${p}$, ezért szerepel a deriváltban ${SEG.nv(String(p))} szorzó.`)];
      }
      szint.push(s);
      c = cu; e = eu;
    }
    return { csalad: 'T1', fT, fS: `(${uS})^(${qs(r)})`, a, n, w: 3, szint };
  }

  /** T2 — e^{kx} Maclaurin-polinomja [GyM 6] */
  function tExp(k, n) {
    const a = pQ(0), eT = `e^{${k}x}`;
    const szint = [{ ert: [`e^{${k} \\cdot 0}`, 'e^0', '1'], q: Q.of(1) }];
    for (let j = 1; j <= n; j++) {
      const c = Q.pow(Q.of(k), j), ce = Q.pow(Q.of(k), j - 1);
      const s = {
        dS: `(${qs(c)})*e^(${k}*x)`,
        der: [`${egyh(ce)}${eT} \\cdot ${qp(k)}`, `${egyh(c)}${eT}`],
        ert: [`${egyh(c)}e^{${k} \\cdot 0}`, `${egyh(c)}e^0`, qt(c)], q: c,
      };
      if (j === 1) s.intro = OSSZETETT;
      szint.push(s);
    }
    return { csalad: 'T2', fT: eT, fS: `e^(${k}*x)`, a, n, w: 1.5, szint };
  }

  /** T3 — sin(kx), cos(kx) a π/2 többszöröseinél: kx₀ = j·π/2 [GyM 9], [L10 16]; k ∈ {1/2, 2, 3} */
  function tTrig(fn, k, j, n) {
    k = Q.of(k);
    const a = pPi(Q.div(Q(j, 2), k)), th = pPi(Q(j, 2));
    const egesz = k.q === 1;
    const uT = egesz ? `${k.p}x` : `\\frac{x}{${k.q}}`, uS = egesz ? `${k.p}*x` : `x/${k.q}`;
    const g = (nev, bel) => (bel.includes('\\frac') ? `\\${nev}\\left(${bel}\\right)` : `\\${nev}(${bel})`);
    // a belső függvény a helyen: 2 \cdot \frac{\pi}{4}, \frac{2\pi}{2}
    const uH = egesz ? `${k.p} \\cdot ${a.T}` : `\\frac{${a.T}}{${k.q}}`;
    if (!egesz && tort(a)) throw new Error('tTrig: tört a törtben');
    const CIKL = fn === 'sin' ? [['sin', 1], ['cos', 1], ['sin', -1], ['cos', -1]] : [['cos', 1], ['sin', -1], ['cos', -1], ['sin', 1]];
    const ERT = { sin: [0, 1, 0, -1, 0], cos: [1, 0, -1, 0, 1] };
    const szint = [];
    for (let i = 0; i <= n; i++) {
      const [nev, jel] = CIKL[i], c = Q.mul(jel, Q.pow(k, i)), t = ERT[nev][j], val = Q.mul(c, t);
      const egy = Math.abs(c.p) === c.q;
      const ert = [`${egyh(c)}${g(nev, uH)}`, `${egyh(c)}${g(nev, th.T)}`];
      if (t === -1 && !(egy && c.p > 0)) ert.push(egy ? '-(-1)' : `${qt(c)} \\cdot (-1)`);
      ert.push(qt(val));
      const s = { dS: `(${qs(c)})*${nev}(${uS})`, ert, q: val };
      if (i) {
        const [en, ej] = CIKL[i - 1], ce = Q.mul(ej, Q.pow(k, i - 1));
        let nyers;
        if (en === 'sin') nyers = `${egyh(ce)}${g('cos', uT)}`;
        else if (ce.p === ce.q) nyers = `-${g('sin', uT)}`;
        else nyers = `${ce.p === -ce.q ? '-' : `${qt(ce)} \\cdot `}\\left(-${g('sin', uT)}\\right)`;
        s.der = [`${nyers} \\cdot ${qt(k)}`, `${egyh(c)}${g(nev, uT)}`];
        if (i === 1) s.intro = OSSZETETT;
      }
      szint.push(s);
    }
    return { csalad: 'T3', fT: g(fn, uT), fS: `${fn}(${uS})`, a, n, w: 0.9 * Math.PI / Q.val(k), szint };
  }

  /** T4 — ln(kx) az 1/k helyen [GyM 10] */
  function tLnK(k, n) {
    const a = pQ(Q(1, k));
    const szint = [
      { ert: k === 1 ? ['\\ln 1', '0'] : [`\\ln\\left(${k} \\cdot ${teny(a)}\\right)`, '\\ln 1', '0'], q: Q.of(0) },
      { dS: '1/x', der: k === 1 ? ['\\frac{1}{x}'] : [`\\frac{1}{${k}x} \\cdot ${qp(k)}`, '\\frac{1}{x}'], ert: [`\\frac{1}{${a.T}}`, String(k)], q: Q.of(k) },
      { dS: '-1/x^2', der: ['-\\frac{1}{x^2}'], ert: [`-\\frac{1}{${alapT(a)}^2}`, String(-k * k)], q: Q.of(-k * k) },
      // SAJÁT: nincs forrás (a tanár csak másodfokút ír fel)
      { dS: '2/x^3', der: ["\\left(-x^{-2}\\right)'", '2x^{-3}', '\\frac{2}{x^3}'], ert: [`\\frac{2}{${alapT(a)}^3}`, String(2 * k * k * k)], q: Q.of(2 * k * k * k) },
    ].slice(0, n + 1);
    if (k !== 1) szint[1].intro = OSSZETETT;
    return { csalad: 'T4', fT: k === 1 ? '\\ln x' : `\\ln(${k}x)`, fS: `ln(${k}*x)`, a, n, w: 2, szint };
  }

  /** T5 — ln(x + q) az 1 − q helyen (q = 1: Maclaurin). SAJÁT: nincs forrás, a [GyM 10] mintájára. */
  function tLnEl(q, n) {
    const a = pQ(1 - q), j = q < 0 ? '-' : '+', b = Math.abs(q);
    const uT = `x ${j} ${b}`, uS = uT, uH = `${a.T} ${j} ${b}`;
    const szint = [
      { ert: [`\\ln(${uH})`, '\\ln 1', '0'], q: Q.of(0) },
      { dS: `1/(${uS})`, der: [`\\frac{1}{${uT}}`], ert: [`\\frac{1}{${uH}}`, '1'], q: Q.of(1) },
      { dS: `-1/(${uS})^2`, der: [`\\left((${uT})^{-1}\\right)'`, `-(${uT})^{-2}`, `-\\frac{1}{(${uT})^2}`], ert: [`-\\frac{1}{(${uH})^2}`, '-1'], q: Q.of(-1) },
      { dS: `2/(${uS})^3`, der: [`\\left(-(${uT})^{-2}\\right)'`, `2(${uT})^{-3}`, `\\frac{2}{(${uT})^3}`], ert: [`\\frac{2}{(${uH})^3}`, '2'], q: Q.of(2) },
    ].slice(0, n + 1);
    return { csalad: 'T5', fT: `\\ln(${uT})`, fS: `ln(${uS})`, a, n, w: 2, szint };
  }

  /** T6 — harmadfokú polinom harmadfokú Taylor-polinomja [GyM 11] */
  function tPoly(co, a0) {
    const a = pQ(a0), av = Q.val(a.q);
    const HATV = ['', 'x', 'x^2', 'x^3'], HS = ['', 'x', 'x^2', 'x^3'];
    const sor = (l) => l.map((ck, i) => [ck, l.length - 1 - i]);         // [[együttható, kitevő]]
    const tex = (l) => SEG.osszeg(sor(l).map(([ck, m]) => [ck, HATV[m]]));
    const str = (l) => osszS(sor(l).map(([ck, m]) => [ck, HS[m]]));
    const be = (l) => SEG.osszeg(sor(l).map(([ck, m]) => [ck, m === 0 ? '' : m === 1 ? teny(a) : `${alapT(a)}^${m}`, true]));
    const ert = (l) => l.reduce((s, ck) => s * av + ck, 0);
    const lanc = [co, [3 * co[0], 2 * co[1], co[2]], [6 * co[0], 2 * co[1]], [6 * co[0]]];
    const szint = lanc.map((l, k) => {
      const s = { dS: str(l), ert: [be(l), String(ert(l))], q: Q.of(ert(l)) };
      if (k) s.der = [tex(l)];
      if (k === 3) s.konst = true;
      return s;
    });
    return {
      csalad: 'T6', fT: tex(co), fS: str(co), a, n: 3, w: 2.5, szint, polinom: true,
      elso: 'Mivel $f(x)$ egy harmadfokú polinom, s ennek harmadfokú Taylor-polinomját írjuk majd fel, ezért $f(x)$ egyenlő lesz a Taylor-polinommal.',
    };
  }

  function genTaylor(r) {
    for (let proba = 0; proba < 60; proba++) {
      const cs = SEG.sulyos(r, [{ w: 4, id: 'T1' }, { w: 2, id: 'T2' }, { w: 2.5, id: 'T3' }, { w: 1.5, id: 'T4' }, { w: 1.5, id: 'T5' }, { w: 1.5, id: 'T6' }]).id;
      let o = null;
      if (cs === 'T1') {
        const rr = SEG.sulyos(r, [{ w: 3, r: Q(1, 2) }, { w: 2, r: Q(1, 3) }, { w: 1, r: Q(1, 5) }, { w: 2, r: Q(-1) }]).r;
        const p = r.pick([1, 1, -1, -1, 2, -2, 3]);
        const u0 = rr.p < 0 ? r.pick([1, 1, 2, 3]) : rr.q === 2 && Math.abs(p) === 1 && r.chance(0.2) ? 4 : 1;
        const a0 = r.chance(0.35) ? 0 : r.int(-2, 3);
        const q = u0 - p * a0;
        if (q === 0 || Math.abs(q) > 7) continue;
        o = tHatvany(rr, p, q, a0, rr.q === 5 ? 2 : r.pick([2, 3, 3]));
      } else if (cs === 'T2') o = tExp(r.pick([2, 3, 4, -2, -3]), r.pick([2, 3, 3]));
      else if (cs === 'T3') {
        const fn = r.pick(['sin', 'cos']), k = r.pick([Q(1, 2), Q(2), Q(2), Q(3)]);
        const j = k.q === 2 ? r.pick([0, 2, 4]) : r.int(0, 4);
        // a legmagasabb fokú tag ne tűnjön el: sin páros j-nél páratlan fokú, cos páros j-nél páros fokú
        const parosTag = (fn === 'cos') === (j % 2 === 0);
        o = tTrig(fn, k, j, parosTag ? 2 : 3);
      } else if (cs === 'T4') o = tLnK(r.pick([1, 2, 3, 4, -2, -3, -4]), r.pick([2, 2, 3]));
      else if (cs === 'T5') o = tLnEl(r.pick([1, 1, 2, 3, 4, -1, -2, -3]), r.pick([2, 3, 3]));
      else o = tPoly([r.pick([1, 1, 1, 2, -1]), r.int(-4, 4), r.int(-6, 6), r.int(-13, 13)], r.pick([-3, -2, -1, 1, 2, 3]));
      return taylorFeladat(o);
    }
    throw new Error('genTaylor: nem sikerült');
  }

  /* ---------- Numerikus deriválás [L10 26–28] ---------- */
  const SEMA = {
    elore: { nev: 'előrelépő', nv: 'az előrelépő', Nv: 'Az előrelépő', kep: "f'(x_k) \\approx \\frac{f_{k+1} - f_k}{h}", d: [1, 0], oszt: 1 },
    vissza: { nev: 'visszalépő', nv: 'a visszalépő', Nv: 'A visszalépő', kep: "f'(x_k) \\approx \\frac{f_k - f_{k-1}}{h}", d: [0, -1], oszt: 1 },
    centr: { nev: 'centrális', nv: 'a centrális', Nv: 'A centrális', kep: "f'(x_k) \\approx \\frac{f_{k+1} - f_{k-1}}{2h}", d: [1, -1], oszt: 2 },
  };
  /** o = { xs: [Q] (egyenlő közű alappontok), fs: [Q], kerd: [{ sema, i }] } */
  function numderFeladat(o) {
    const xs = o.xs.map(Q.of), fs = o.fs.map(Q.of), N = xs.length;
    const h = Q.sub(xs[1], xs[0]);
    for (let i = 1; i < N; i++) if (!Q.eq(Q.sub(xs[i], xs[i - 1]), h)) throw new Error('numder: nem egyenlő közű');
    const t = (q) => { const s = SEG.tiz(q, 6); if (s.includes('\\')) throw new Error('numder: nem véges tizedes tört'); return s; };
    const L = [{
      cim: 'Az alappontok és a lépésköz',
      miert: 'A deriváltat csak közelíteni tudjuk, mert a függvényt nem ismerjük, csak néhány értékét. A közelítés egy differenciahányados.',
      sorok: [
        // SAJÁT: nincs forrás (a tanár feladatában eleve indexelve vannak az alappontok)
        sz('Jelöljük az alappontokat és az alappontbeli helyettesítési értékeket a szokásos módon.'),
        xs.map((x, i) => `x_${i} = ${t(x)}`).join(';\\; '),
        fs.map((f, i) => `f_${i} = ${t(f)}`).join(';\\; '),
        sz(`A szomszédos alappontok távolsága, azaz $h = ${t(h)}$.`),
      ],
      chip: `h = ${t(h)}`,
    }];
    const valaszok = [];
    o.kerd.forEach((k, j) => {
      const S = SEMA[k.sema], i = k.i, ia = i + S.d[0], ib = i + S.d[1];
      if (ib < 0 || ia >= N) throw new Error('numder: a séma itt nem alkalmazható');
      const nevezo = Q.mul(S.oszt, h), val = Q.div(Q.sub(fs[ia], fs[ib]), nevezo);
      const sorok = [
        sz(`${S.Nv} séma:`), S.kep,
        // SAJÁT: nincs forrás
        sz(`Most ${SEG.nv(`x_${i} = ${t(xs[i])}`)} helyen keressük a derivált közelítő értékét, tehát $k = ${i}$.`),
        sz(`${S.Nv} sémát használva`),
        `f'(x_${i}) \\approx \\frac{f_${ia} - f_${ib}}{${S.oszt === 2 ? '2h' : 'h'}} = \\frac{${t(fs[ia])} - ${fs[ib].p < 0 ? `(${t(fs[ib])})` : t(fs[ib])}}{${t(nevezo)}} = ${t(val)}`,
      ];
      const lep = {
        cim: `${S.Nv} séma`, sorok, chip: `f'(${t(xs[i])}) \\approx ${t(val)}`,
        abra: (G) => G.vonal(Q.val(xs[ib]), Q.val(fs[ib]), Q.val(xs[ia]), Q.val(fs[ia]), { k: j ? 'k3' : 'k2', id: 'hur' + j }),
      };
      // [L10 28. b)] a tanár indoklása a visszalépő sémára
      if (k.sema === 'vissza' && i === N - 1) lep.megj = 'Az utolsó alappontnál nagyobb helyeken nem ismerjük a függvény helyettesítési értékét, ezért itt sem az előrelépő, sem a centrális sémát nem tudjuk alkalmazni. A visszalépő séma viszont használható.';
      if (k.sema === 'elore' && i === 0) lep.megj = 'Az első alappontnál kisebb helyeken nem ismerjük a függvény helyettesítési értékét, ezért itt sem a visszalépő, sem a centrális sémát nem tudjuk alkalmazni. Az előrelépő séma viszont használható.';
      L.push(lep);
      const v = Q.val(val);
      valaszok.push({ tipus: 'szam', nev: `f'(${t(xs[i])}) \\approx`, helyes: v, tex: t(val), be: t(val), rossz: [v === 0 ? '1' : t(Q.neg(val))] });
    });
    const ys = fs.map(Q.val), lo = Math.min(...ys), hi = Math.max(...ys), ry = Math.max(hi - lo, 1), hv = Q.val(h);
    const [k1, k2] = o.kerd;
    const kerdes = (k) => `$f'(${t(xs[k.i])})$ közelítő értékét ${SEMA[k.sema].nv} séma`;
    return {
      szoveg: `Egy deriválható függvényről a következőket tudjuk.<br>${xs.map((x, i) => `$f(${t(x)})=${t(fs[i])}$`).join(', ')}<br>` +
        `Határozza meg ${kerdes(k1)}, és ${kerdes(k2)} segítségével!`,
      valaszok,
      tipp: 'Az előrelépő séma a következő, a visszalépő az előző alappontot használja, a nevezőben $h$ áll. A centrális séma a két szomszédot használja, a nevezőben $2h$ áll.',
      lepesek: L,
      graf: { x: [Q.val(xs[0]) - hv, Q.val(xs[N - 1]) + hv], y: [lo - 0.2 * ry, hi + 0.2 * ry] },
      alap: (G) => xs.forEach((x, i) => G.pont(Q.val(x), ys[i], { k: 'k1', id: 'a' + i })),
      csalad: `N-${k1.sema}-${k2.sema}`,
      param: { tipus: 'numder', xs: xs.map(Q.val), fs: ys, kerd: o.kerd },
    };
  }

  function genNumder(r) {
    const N = 5;
    const h = r.pick([Q(1, 2), Q(1, 2), Q(1, 4), Q(1, 5), Q(1, 10), Q(1), Q(2)]);
    const x0 = r.chance(0.5) ? Q.of(0) : Q.mul(h, r.int(1, 6));
    const xs = Array.from({ length: N }, (_, i) => Q.add(x0, Q.mul(h, i)));
    // sima függvény értékei: a különbségek lassan változnak, ahogy a vizsgán (33, 25, 19, 14, 10)
    const irany = r.sign(), gorb = r.sign();
    let d = r.int(4, 9), f = irany > 0 ? r.int(2, 12) : r.int(30, 45);
    const fs = [f];
    for (let i = 1; i < N; i++) { f += irany * d; fs.push(f); d = Math.max(1, d + gorb * r.int(0, 2)); }
    const tized = r.chance(0.3) ? 10 : 1;
    const par = r.pick([['centr', 'vissza'], ['centr', 'vissza'], ['centr', 'elore'], ['elore', 'centr'], ['elore', 'vissza'], ['vissza', 'centr']]);
    const helyek = { elore: () => (r.chance(0.5) ? 0 : r.int(1, N - 2)), vissza: () => (r.chance(0.6) ? N - 1 : r.int(1, N - 2)), centr: () => r.int(1, N - 2) };
    const kerd = par.map((sema) => ({ sema, i: helyek[sema]() }));
    return numderFeladat({ xs, fs: fs.map((v) => Q(v, tized)), kerd });
  }

  /* ---------- Típusok ---------- */
  MAT.tipus({
    id: 'taylor', vf: 5, resz: 'a', nev: 'Taylor- és Maclaurin-polinom', rovid: 'Taylor-polinom', het: 10, pont: 8,
    leiras: 'A függvény és a deriváltak értéke az x₀ helyen, majd behelyettesítés a Taylor-polinom képletébe.', gen: genTaylor,
  });
  MAT.tipus({
    id: 'numder', vf: 5, resz: 'b', nev: 'Numerikus deriválás', rovid: 'Előrelépő, visszalépő, centrális séma', het: 10, pont: 4,
    leiras: 'A derivált közelítő értéke a függvény néhány ismert értékéből, differenciahányadossal.', gen: genNumder,
  });

  /* ---------- A B mintavizsga 5. feladata ---------- */
  MAT.minta = MAT.minta || {};
  MAT.minta.B5 = () => [
    { ...taylorFeladat(tHatvany(Q(1, 2), 1, -1, 2, 3)), resz: 'a' },
    { ...numderFeladat({ xs: [0, Q(1, 2), 1, Q(3, 2), 2], fs: [33, 25, 19, 14, 10], kerd: [{ sema: 'centr', i: 1 }, { sema: 'vissza', i: 4 }] }), resz: 'b' },
  ];
})();
