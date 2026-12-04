/* 6. feladat (a)–(b): alapintegrálok átalakítás után, és határozott integrál lineáris belső függvénnyel.
   A menet és a mondatok Lukács Antal megoldásait követik:
   [G1M F3] szorzat → a zárójel felbontása, [G1M F4] hányados → tagonkénti osztás, [L11 5–6] a kitevők és az x^{-1} kivétel,
   [G1M F7] Newton–Leibniz-tétel, a határok behelyettesítése, [G2M F1–F4], [L12 5] az ∫f(ax+b)dx szabály.
   A négyzetre emelésre (B6a) és az f(ax+b) + Newton–Leibniz együttesére (6b) nincs kidolgozott tanári példa:
   ott a két forrás lépéseit fűzzük össze, a saját mondatokat „SAJÁT” jelöli.
   A képletek kézzel írt TeX-ek; az átalakítást, a primitív függvényt és az integrál értékét a motor számszerűen ellenőrzi. */
(function () {
  'use strict';
  const { M, MAT, SEG } = window;
  const Q = M.Q;
  const sz = SEG.sz, qt = SEG.qt, qs = SEG.qs, egyh = SEG.egyh;
  const egyedi = (l) => l.filter((t, i) => t != null && (!i || t !== l[i - 1]));
  const absQ = (q) => Q(Math.abs(q.p), q.q);
  const SORSZ = ['az első', 'a második', 'a harmadik', 'a negyedik'];
  const nagy = (s) => s[0].toUpperCase() + s.slice(1);
  const PONTOK = [0.6, 1.3, 2.7];
  const I = (t) => `\\int ${t}\\,dx`;

  /* =====================================================================
     6(a) — alapintegrálok
     ===================================================================== */
  /** x^e: x, x^{2}, x^{-\frac{5}{3}}; e = 0 → '' */
  const xh = (e) => (e.p === 0 ? '' : e.p === 1 && e.q === 1 ? 'x' : `x^{${qt(e)}}`);
  /** Gyök: \sqrt{x}, \sqrt[3]{x^{2}} */
  const gy = (n, j = 1) => { const b = j === 1 ? 'x' : `x^{${j}}`; return n === 2 ? `\\sqrt{${b}}` : `\\sqrt[${n}]{${b}}`; };
  const xS = (e) => (e.p === 0 ? '1' : e.p === 1 && e.q === 1 ? 'x' : `x^(${qs(e)})`);
  /** Tag: c·x^e; a: ahogy a feladatban áll — h: hatvány, gy: gyök, r: c/x^k, gyr: c/gyök, gyo: gyök/d */
  const tg = (c, e, a = 'h') => ({ c: Q.of(c), e: Q.of(e), a });
  /** A tag eredeti alakja előjel nélkül. */
  const ered = (t) => {
    const c = absQ(t.c), k = egyh(c);
    if (t.a === 'gy') return k + gy(t.e.q, t.e.p);
    if (t.a === 'r') return `\\frac{${qt(c)}}{${xh(Q.neg(t.e))}}`;
    if (t.a === 'gyr') return `\\frac{${qt(c)}}{${gy(t.e.q, -t.e.p)}}`;
    if (t.a === 'gyo') return `\\frac{${c.p === 1 ? '' : c.p}${gy(t.e.q, t.e.p)}}{${c.q}}`;
    return t.e.p === 0 ? qt(c) : k + xh(t.e);
  };
  /** A tag hatvány alakban, előjel nélkül: 4x^{-2}, \frac{1}{3}x^{\frac{1}{4}} */
  const hatv = (t) => { const c = absQ(t.c); return t.e.p === 0 ? qt(c) : egyh(c) + xh(t.e); };
  /** Tagok összefűzése előjellel; f a tag előjel nélküli alakja. */
  const fuz = (ts, f) => ts.map((t, i) => (i ? (t.c.p < 0 ? ' - ' : ' + ') : t.c.p < 0 ? '-' : '') + f(t, i)).join('');
  const tS = (t) => `(${qs(t.c)})*${xS(t.e)}`;
  const sumS = (ts) => ts.map(tS).join(' + ');
  const mu = (ts) => (ts.every((t) => t.c.p > 0) ? 'összeg' : ts.slice(1).every((t) => t.c.p < 0) ? 'különbség' : 'összeg, illetve különbség');

  /** A c·x^e tag integrálja: c·ln|x|, vagy c/(e+1)·x^{e+1} */
  const integ = (t) => (t.e.p === -t.e.q ? { c: t.c, ln: true, e: Q(0) } : { c: Q.div(t.c, Q.add(t.e, 1)), e: Q.add(t.e, 1) });
  /** Az integrálás kiírva, ahogy a tanár: 3\frac{x^{\frac{7}{3}}}{\frac{7}{3}} */
  const emelt = (t) => {
    const k = egyh(absQ(t.c));
    if (t.e.p === -t.e.q) return k + '\\ln|x|';
    if (t.e.p === 0) return k + 'x';
    const n = Q.add(t.e, 1);
    return (k.includes('\\frac') ? k + ' \\cdot ' : k) + `\\frac{${xh(n)}}{${qt(n)}}`;
  };
  const kesz = (r) => egyh(absQ(r.c)) + (r.ln ? '\\ln|x|' : xh(r.e));
  /** Gyökös, törtes alak: \frac{3}{10}\sqrt[3]{x^{10}}, \frac{3}{2\sqrt[3]{x^{2}}}, \frac{3}{x} */
  const gyokos = (r) => {
    if (r.ln || (r.e.q === 1 && r.e.p > 0)) return kesz(r);
    const c = absQ(r.c), neg = r.e.p < 0, e = neg ? Q.neg(r.e) : r.e;
    const mag = e.q === 1 ? xh(e) : gy(e.q, e.p);
    return neg ? `\\frac{${c.p}}{${c.q === 1 ? '' : c.q}${mag}}` : egyh(c) + mag;
  };
  const rS = (r) => `(${qs(r.c)})*${r.ln ? 'ln(abs(x))' : xS(r.e)}`;
  const rBe = (rs) => rs.map((r, i) => {
    const c = absQ(r.c);
    return (i ? (r.c.p < 0 ? ' - ' : ' + ') : r.c.p < 0 ? '-' : '') + (c.p === c.q ? '' : qs(c) + '*') + (r.ln ? 'ln|x|' : xS(r.e));
  }).join('') + ' + c';
  /** Mit kell hatvánnyá írni: gyököt, reciprokot? */
  const atirSz = (ts) => {
    const g = ts.some((t) => t.a === 'gy' || t.a === 'gyr' || t.a === 'gyo'), r = ts.some((t) => t.a === 'r' || t.a === 'gyr');
    return g && r ? 'Írjunk a gyök helyett törtkitevős hatványt, a reciprok helyett pedig negatív kitevős hatványt.'
      : g ? 'Írjunk a gyök helyett törtkitevős hatványt.' : r ? 'A reciprok helyett írjunk negatív kitevős hatványt.' : '';
  };

  /** A közös rész: az átalakított ∫ Σ c·x^e dx integrálása.
      o: { csalad, fT, fS, tagok: [{c, e}], elo: [az átalakítás lépései], minta? } */
  function alapFeladat(o) {
    const tagok = o.tagok;
    for (let i = 0; i < tagok.length; i++) for (let j = 0; j < i; j++) if (Q.eq(tagok[i].e, tagok[j].e)) throw new Error(`${o.csalad}: két tag kitevője egyezik`);
    const f = SEG.fv(o.fS), g = SEG.fv(sumS(tagok));
    for (const p of PONTOK) SEG.egyenlo(f(p), g(p), `${o.csalad}: az átalakítás`, 1e-9);
    const R = tagok.map(integ);
    const FS = R.map(rS).join(' + ');
    SEG.derivOk(FS, o.fS, PONTOK, o.csalad);

    const L = [...o.elo];
    const hatvForma = fuz(tagok, hatv);
    let integrandus = hatvForma;
    const iLn = tagok.findIndex((t) => t.e.p === -t.e.q);
    if (iLn >= 0) {
      // [L11 6. feladat], [G2M F2]
      const c = absQ(tagok[iLn].c);
      const rec = `\\frac{${c.p}}{${c.q === 1 ? '' : c.q}x}`;
      integrandus = fuz(tagok, (t, i) => (i === iLn ? rec : hatv(t)));
      L.push({
        cim: 'A kivételes tag',
        sorok: [
          sz(`Vigyázzunk, mert ${tagok.length > 1 ? SORSZ[iLn] + ' tagban' : 'az integrandusban'} éppen $x^{-1}$ áll, aminek integrálása különbözik a többi hatvány integrálásától. Éppen ezért ezt nem is írjuk hatványként, hanem inkább $\\frac{1}{x}$ alakban.`),
          `${I(hatvForma)} = ${I(integrandus)}`,
          '\\int \\frac{1}{x}\\,dx = \\ln|x| + c',
        ],
        megj: 'Bár az $\\frac{1}{x}$ is hatványfüggvény, hiszen $\\frac{1}{x} = x^{-1}$, de integrálása másképp történik, mint a többi hatványfüggvénynek. Az integrálásnál a mínusz egyedik hatvány kivételt alkot.',
      });
    }

    /* integrálás tagonként [G1M F3, F4, F7] */
    const emeltT = fuz(tagok, emelt) + ' + c', keszT = fuz(R, kesz) + ' + c';
    const vanHatv = tagok.some((t) => t.e.p !== -t.e.q);
    L.push({
      cim: 'Integrálás tagonként',
      sorok: [
        sz(tagok.length > 1 ? 'Az összeget tagonként integráljuk, a konstans szorzók pedig kiemelhetők.' : 'Már csak egy hatványt kell integrálnunk.'),
        vanHatv ? sz('Hatvány integrálásakor eggyel növeljük a kitevőt, s az új kitevővel osztunk.') : null,
        ...(emeltT === keszT ? [`${I(integrandus)} = ${keszT}`] : [`${I(integrandus)} = ${emeltT} =`, `= ${keszT}`]),
      ].filter(Boolean),
      eredmeny: `${I(o.fT)} = ${keszT}`,
    });

    /* más alak [G1M F3] */
    const tortKit = R.some((r) => !r.ln && r.e.q !== 1);
    if (tortKit || R.some((r) => !r.ln && r.e.p < 0)) {
      L.push({
        cim: 'Az eredmény más alakban',
        sorok: [
          sz(tortKit ? 'Az eredményt nem csak ilyen alakban írhatjuk, hisz egy törtkitevős hatvány gyökös kifejezéssé alakítható.' : 'Az eredményt írhatjuk más alakban is.'),
          `${I(o.fT)} = ${fuz(R, gyokos)} + c`,
        ],
      });
    }

    const elso = R[0];
    return {
      szoveg: o.minta ? `$\\displaystyle\\int ${o.fT}\\,dx=$` : `Határozza meg az alábbi határozatlan integrált!$$\\int ${o.fT}\\,dx$$`,
      valaszok: [{
        tipus: 'kif', primitiv: true, nev: '\\int f(x)\\,dx =', helyes: M.parse(FS), tex: keszT, tart: [0.3, 4],
        be: rBe(R),
        rossz: [o.fS, rBe([{ ...elso, c: Q.mul(elso.c, 2) }, ...R.slice(1)])],
      }],
      tipp: 'Írja a gyököket és a reciprokokat hatvány alakba, bontsa tagokra az integrandust, majd tagonként integráljon: $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + c$, ha $n \\ne -1$.',
      lepesek: L,
      csalad: o.csalad,
      param: { tipus: 'alapint', fS: o.fS },
    };
  }

  /** Hányados [G1M F4], [L11 6]: (tagok)/x^m vagy (tagok)/gyök — A6a: (4x − ∛x + 3)/x² */
  function hanyados(szaml, nev, minta) {
    const D = tg(1, nev.e, nev.a || 'h'), DT = ered(D), Dh = xh(D.e);
    const vanGyok = D.a === 'gy' || szaml.some((t) => t.a === 'gy');
    const fT = `\\frac{${fuz(szaml, ered)}}{${DT}}`;
    const tagok = szaml.map((t) => tg(t.c, Q.sub(t.e, D.e)));
    const bont = fuz(szaml, (t) => `\\frac{${ered(t)}}{${DT}}`);
    const bontH = fuz(szaml, (t) => `\\frac{${hatv(t)}}{${Dh}}`);
    // a kitevők kivonása kiírva: 4x^{1 - 2}; a konstans tag reciprok: 3x^{-2}
    const kitev = fuz(szaml, (t, i) => (t.e.p === 0 ? hatv(tagok[i]) : `${egyh(absQ(t.c))}x^{${qt(t.e)} - ${qt(D.e)}}`));
    const iKonst = szaml.findIndex((t) => t.e.p === 0);
    const tobb = szaml.length > 1;
    const elo = [
      {
        cim: tobb ? 'A tört felbontása' : 'Átírás hatványokká',
        sorok: egyedi([
          sz('Függvények hányadosa szerepel az integrandusban, amire nincs általános integrálási szabály. Tudunk azonban alakítani a függvényen.'),
          tobb ? sz(`A számlálóban ${mu(szaml)} áll, ezért a tagokat külön-külön oszthatjuk a nevezővel${vanGyok ? ', a gyököt pedig hatvány alakban írhatjuk' : ''}.`)
            : vanGyok ? sz('A gyököt hatvány alakban írhatjuk.') : null,
          ...(bont === bontH ? [`${I(fT)} = ${I(bont)}`] : tobb ? [`${I(fT)} = ${I(bont)} =`, `= ${I(bontH)}`] : [`${I(fT)} = ${I(bontH)}`]),
        ]),
      },
      {
        cim: 'Az osztások elvégzése',
        sorok: [
          sz(`${tobb ? 'Végezzük el az osztásokat.' : 'Végezzük el az osztást.'} Azonos alapú hatványok hányadosát egyetlen hatvánnyá alakíthatjuk. Ekkor a kitevők különbségét kell vennünk.`),
          iKonst >= 0 ? sz(`${tobb ? nagy(SORSZ[iKonst]) + ' tagban' : 'Most'} egy hatvány reciproka szerepel, amit negatív kitevős hatványként írhatunk.`) : null,
          `${I(bontH)} = ${I(kitev)} =`,
          `= ${I(fuz(tagok, hatv))}`,
        ].filter(Boolean),
        megj: tobb ? 'Így sikerült elérnünk, hogy csak hatványfüggvények összegét kell integrálnunk.' : undefined,
      },
    ];
    return alapFeladat({ csalad: 'hanyados', fT, fS: `(${sumS(szaml)})/(${xS(D.e)})`, tagok, elo, minta });
  }

  /** Szorzat [G1M F3], [L11 5]: x^k·(tagok) vagy gyök·(tagok) — C6a: x(4/x² − ⁴√x/3), D6a: x²(4 − ⁶√x + 2/x³) */
  function szorzat(kulso, belso, minta) {
    const K = tg(1, kulso.e, kulso.a || 'h'), KT = ered(K), Kh = xh(K.e);
    const fT = `${KT}\\left(${fuz(belso, ered)}\\right)`;
    const atir = `${Kh}\\left(${fuz(belso, hatv)}\\right)`;
    const tagok = belso.map((t) => tg(t.c, Q.add(t.e, K.e)));
    const szorz = fuz(belso, (t) => { const k = egyh(absQ(t.c)); return t.e.p === 0 ? k + Kh : `${k}${Kh} \\cdot ${xh(t.e)}`; });
    const hatvForma = fuz(tagok, hatv);
    const nyito = 'Függvények szorzatát kell integrálnunk, amire nincsen általános integrálási szabály. Ezért próbáljuk meg úgy átalakítani a függvényt, hogy ne szerepeljen benne szorzás.';
    const elo = [];
    if (atir !== fT) elo.push({ cim: 'Átírás hatványokká', sorok: [sz(nyito), sz(atirSz([K, ...belso])), `${I(fT)} = ${I(atir)}`] });
    elo.push({
      cim: 'A zárójel felbontása',
      sorok: [
        atir === fT ? sz(nyito) : null,
        sz('Bontsuk fel a zárójelet. A tagokban azonos alapú hatványok szorzata áll, melyeket egyetlen hatványként is írhatunk. A kitevők ekkor összeadódnak.'),
        ...(szorz === hatvForma ? [`${I(atir)} = ${I(hatvForma)}`] : [`${I(atir)} = ${I(szorz)} =`, `= ${I(hatvForma)}`]),
      ].filter(Boolean),
      megj: `Így sikerült elérnünk, hogy nem szerepel már szorzás az integrandusban, hanem csak ${mu(tagok)}.`,
    });
    return alapFeladat({ csalad: 'szorzat', fT, fS: `${xS(K.e)}*(${sumS(belso)})`, tagok, elo, minta });
  }

  /** Négyzet — B6a: (x² − 3/√x)². SAJÁT: nincs kidolgozott tanári példa; a menet a szorzaté (a műveletet elvégezzük, utána tagonként). */
  function negyzet(A, B, minta) {
    if (A.c.p < 0) throw new Error('negyzet: az első tag legyen pozitív');
    const fT = `\\left(${fuz([A, B], ered)}\\right)^2`;
    const atir = `\\left(${fuz([A, B], hatv)}\\right)^2`;
    const minusz = B.c.p < 0;
    const tagok = [tg(Q.mul(A.c, A.c), Q.mul(A.e, 2)), tg(Q.mul(Q.mul(A.c, B.c), 2), Q.add(A.e, B.e)), tg(Q.mul(B.c, B.c), Q.mul(B.e, 2))];
    const zj = (t) => (/^x$|^\d+$/.test(t) ? t : `\\left(${t}\\right)`);
    const kifejt = `${zj(hatv(A))}^2 ${minusz ? '-' : '+'} 2 \\cdot ${hatv(A)} \\cdot ${hatv(B)} + ${zj(hatv(B))}^2`;
    const hatvForma = fuz(tagok, hatv);
    const nyito = `Egy ${minusz ? 'különbség' : 'összeg'} négyzetét kell integrálnunk, amire nincsen integrálási szabály. Ezért alakítsuk át a függvényt úgy, hogy csak összeg, illetve különbség szerepeljen benne.`;
    const elo = [];
    if (atir !== fT) elo.push({ cim: 'Átírás hatványokká', sorok: [sz(nyito), sz(atirSz([A, B])), `${I(fT)} = ${I(atir)}`] });
    elo.push({
      cim: 'A négyzetre emelés',
      sorok: [
        atir === fT ? sz(nyito) : null,
        sz(`Végezzük el a négyzetre emelést az $(a ${minusz ? '-' : '+'} b)^2 = a^2 ${minusz ? '-' : '+'} 2ab + b^2$ azonossággal.`),
        `${atir} = ${kifejt} =`,
        `= ${hatvForma}`,
        sz('Hatvány hatványozásakor a kitevők összeszorzódnak, azonos alapú hatványok szorzásakor pedig összeadódnak.'),
        `${I(atir)} = ${I(hatvForma)}`,
      ].filter(Boolean),
    });
    return alapFeladat({ csalad: 'negyzet', fT, fS: `(${sumS([A, B])})^2`, tagok, elo, minta });
  }

  /* ---------- 6(a) generátor ---------- */
  const kulonbozo = (ts) => ts.every((t, i) => ts.slice(0, i).every((u) => !Q.eq(u.e, t.e)));
  function genAlapint(r) {
    const GYK = [Q(1, 2), Q(1, 2), Q(1, 3), Q(1, 3), Q(1, 4), Q(2, 3), Q(3, 2)];
    const csalad = SEG.sulyos(r, [{ w: 40, k: 'h' }, { w: 40, k: 's' }, { w: 20, k: 'n' }]).k;
    for (let proba = 0; proba < 200; proba++) {
      try {
        if (csalad === 'h') {
          const nev = r.pick([{ e: Q(1) }, { e: Q(2) }, { e: Q(2) }, { e: Q(3) }, { e: Q(1, 2), a: 'gy' }, { e: Q(1, 3), a: 'gy' }]);
          const db = r.pick([2, 3, 3]);
          const szaml = [];
          for (let i = 0; i < db; i++) {
            szaml.push(r.chance(0.35) ? tg(r.pick([1, 1, 2, 3]) * r.sign(), r.pick(GYK), 'gy') : tg(r.nz(-6, 6), r.int(0, 3)));
          }
          if (!kulonbozo(szaml) || szaml.every((t) => t.a === 'h') && nev.a !== 'gy' && r.chance(0.7)) continue;
          szaml.sort((a, b) => Q.val(b.e) - Q.val(a.e));
          szaml[0].c = absQ(szaml[0].c);
          return hanyados(szaml, nev);
        }
        if (csalad === 's') {
          const kulso = r.pick([{ e: Q(1) }, { e: Q(2) }, { e: Q(2) }, { e: Q(3) }, { e: Q(1, 2), a: 'gy' }, { e: Q(1, 3), a: 'gy' }]);
          const db = r.pick([2, 2, 3]);
          const belso = [];
          for (let i = 0; i < db; i++) {
            const t = r.pick(['h', 'h', 'r', 'r', 'gy', 'gy', 'gyo', 'gyr']);
            belso.push(t === 'h' ? tg(r.nz(-6, 6), r.int(0, 2))
              : t === 'r' ? tg(r.nz(-6, 6), -r.int(1, 3), 'r')
                : t === 'gy' ? tg(r.pick([1, 1, 2, 3]) * r.sign(), r.pick([Q(1, 2), Q(1, 3), Q(1, 4), Q(1, 6)]), 'gy')
                  : t === 'gyo' ? tg(Q(r.sign(), r.int(2, 4)), r.pick([Q(1, 2), Q(1, 3), Q(1, 4)]), 'gyo')
                    : tg(r.nz(-5, 5), Q(-1, 2), 'gyr'));
          }
          if (!kulonbozo(belso) || (kulso.a !== 'gy' && belso.every((t) => t.a === 'h'))) continue;
          belso[0].c = absQ(belso[0].c);
          return szorzat(kulso, belso);
        }
        const A = r.pick([tg(1, 1), tg(1, 2), tg(1, 2), tg(2, 1), tg(1, Q(1, 2), 'gy'), tg(1, 3)]);
        const c = r.nz(-4, 4);
        const B = r.pick([tg(c, Q(-1, 2), 'gyr'), tg(c, -1, 'r'), tg(c, Q(1, 2), 'gy'), tg(c, Q(1, 3), 'gy'), tg(c, 0), tg(c, -2, 'r')]);
        if (Q.eq(A.e, B.e)) continue;
        return negyzet(A, B);
      } catch (e) { if (proba === 199) throw e; }
    }
    throw new Error('alapint: nem sikerült feladatot generálni');
  }

  /* =====================================================================
     6(b) — határozott integrál, ∫f(ax+b)dx
     ===================================================================== */
  /** A π többszöröse: \frac{2\pi}{3}, -\frac{\pi}{6}, \pi, 0 */
  const piT = (q) => {
    q = Q.of(q);
    if (q.p === 0) return '0';
    const a = Math.abs(q.p), s = a === 1 ? '\\pi' : `${a}\\pi`;
    return (q.p < 0 ? '-' : '') + (q.q === 1 ? s : `\\frac{${s}}{${q.q}}`);
  };
  /** Zárójel a negatív köré. */
  const par = (t) => (t.startsWith('-') ? (t.includes('\\frac') ? `\\left(${t}\\right)` : `(${t})`) : t);
  const zj = (t) => (t.includes('\\frac') ? `\\left(${t}\\right)` : `(${t})`);
  /** Szorzat a konstanssal: \frac{1}{3\ln 2} \cdot 2^{…}, \frac{1}{3}\sin(…), -\cos(…) */
  const prod = (KT, G) => (KT === '' ? G : KT === '-' ? '-' + G : KT + (/^(\d|\\frac)/.test(G) ? ' \\cdot ' : '') + G);

  /* a + b√3 alakú számok (a szögfüggvények értékei a π/6-os rácson) */
  const S3 = (a, b) => ({ a: Q.of(a), b: Q.of(b) });
  const H = Q(1, 2), MH = Q(-1, 2);
  const SIN6 = [S3(0, 0), S3(H, 0), S3(0, H), S3(1, 0), S3(0, H), S3(H, 0), S3(0, 0), S3(MH, 0), S3(0, MH), S3(-1, 0), S3(0, MH), S3(MH, 0)];
  const sin6 = (k) => SIN6[((k % 12) + 12) % 12];
  const s3T = (v) => {
    if (v.b.p === 0) return qt(v.a);
    if (v.b.p < 0 && v.a.p <= 0) return '-' + s3T(S3(Q.neg(v.a), Q.neg(v.b)));
    const d = M.lcm(v.a.q, v.b.q), A = v.a.p * (d / v.a.q), B = v.b.p * (d / v.b.q);
    const g = (Math.abs(B) === 1 ? '' : Math.abs(B)) + '\\sqrt{3}';
    const s = A === 0 ? g : B > 0 ? `${g} ${A < 0 ? '-' : '+'} ${Math.abs(A)}` : `${A} - ${g}`;
    return d === 1 ? s : `\\frac{${s}}{${d}}`;
  };
  const s3S = (v) => `(${qs(v.a)}) + (${qs(v.b)})*sqrt(3)`;

  const KITEVO = ['', '', 'négyzet', 'köb', 'negyedik hatvány', 'ötödik hatvány'];

  /** o: { kul: 'exp'|'e'|'sin'|'cos'|'hatv'|'gyok'|'recip', alap?, n?, m?, p, q, ford?, A, B, minta? }
      A belső függvény p·x + q. A szögfüggvényeknél q, A és B a π többszörösei (Q). */
  function hatFeladat(o) {
    const trig = o.kul === 'sin' || o.kul === 'cos';
    const p = o.p, ap = Math.abs(p), q = Q.of(o.q), A = Q.of(o.A), B = Q.of(o.B);
    if (!p || !(Q.val(A) < Q.val(B))) throw new Error('hatarozott: rossz paraméter');
    const kT = trig ? piT : qt;                       // konstans, határ kiírása
    const szam = (x) => Q.val(x) * (trig ? Math.PI : 1);
    const AT = kT(A), BT = kT(B);
    const lim = (t) => (t.includes('\\frac') ? `{\\textstyle ${t}}` : `{${t}}`);
    const hat = `_${lim(AT)}^${lim(BT)}`;
    const ID = (t) => `\\int\\limits${hat} ${t}\\,dx`;
    const SZ = (t) => `\\left[${t}\\right]${hat}`;

    /* a belső függvény */
    const pxT = SEG.lin(p, 0);
    const uT = q.p === 0 ? pxT : o.ford ? `${kT(q)} ${p < 0 ? '-' : '+'} ${egyh(ap)}x` : `${pxT} ${q.p < 0 ? '-' : '+'} ${kT(absQ(q))}`;
    const uS = trig ? `(${p})*x + (${qs(q)})*pi` : `(${p})*x + (${qs(q)})`;
    const uQ = (x) => Q.add(Q.mul(x, p), q);
    /** A belső függvény a behelyettesített határral: 3 \cdot 1 - 1, 6 - 4 \cdot 2 */
    const uSub = (x) => {
      const t = kT(x), tag = ap === 1 ? null : `${ap} \\cdot ${par(t)}`;
      if (q.p === 0) return (p < 0 ? '-' : '') + (tag || (p < 0 ? par(t) : t));
      if (o.ford) return `${kT(q)} ${p < 0 ? '-' : '+'} ${tag || par(t)}`;
      return `${p < 0 ? '-' : ''}${tag || (p < 0 ? par(t) : t)} ${q.p < 0 ? '-' : '+'} ${kT(absQ(q))}`;
    };
    const uV = (x) => kT(uQ(x));

    /* a külső függvény */
    let fT, fS, kulSz, intSor, G, kc, nyers, gE = null, lnA = 0, megj;
    const a = o.alap, n = o.n, m = o.m;
    const fnT = (nev, u, ert) => (ert && !u.startsWith('-') ? `${nev} ${u}` : `${nev}${zj(u)}`);
    const pN = p < 0 ? `(${p})` : String(p);
    if (o.kul === 'exp') {
      fT = `${a}^{${uT}}`; fS = `${a}^(${uS})`; kc = Q(1); lnA = a;
      kulSz = `A külső függvény $${a}^x$. Ennek integrálja:`;
      intSor = [`\\int ${a}^x\\,dx = \\frac{${a}^x}{\\ln ${a}} + c`];
      G = (u) => `${a}^{${u}}`;
      nyers = `\\frac{${a}^{${uT}}}{${p === 1 ? '' : p === -1 ? '-' : `${p} \\cdot `}\\ln ${a}}`;
      gE = (u) => { if (!Q.isInt(u)) throw new Error('exp: nem egész kitevő'); return Q.pow(Q(a), u.p); };
    } else if (o.kul === 'e') {
      fT = `e^{${uT}}`; fS = `e^(${uS})`; kc = Q(1);
      kulSz = `A külső függvény ${SEG.nv('e^x')}, melynek integrálja önmaga, azaz:`;
      intSor = ['\\int e^x\\,dx = e^x + c'];
      G = (u) => `e^{${u}}`;
      nyers = p === 1 ? `e^{${uT}}` : `\\frac{e^{${uT}}}{${p}}`;
    } else if (trig) {
      const sin = o.kul === 'sin';
      fT = fnT(sin ? '\\sin' : '\\cos', uT); fS = `${o.kul}(${uS})`; kc = Q(sin ? -1 : 1);
      kulSz = `A külső függvény $${sin ? '\\sin' : '\\cos'} x$. Ennek integrálja:`;
      intSor = [sin ? '\\int \\sin x\\,dx = -\\cos x + c' : '\\int \\cos x\\,dx = \\sin x + c'];
      G = (u, ert) => fnT(sin ? '\\cos' : '\\sin', u, ert);
      nyers = p === 1 ? (sin ? '-' : '') + G(uT) : `\\frac{${sin ? '-' : ''}${G(uT)}}{${p}}`;
      gE = (u) => { const k = Q.mul(u, 6); if (!Q.isInt(k)) throw new Error('trig: a szög nincs a π/6-os rácson'); return sin6(k.p + (sin ? 3 : 0)); };
    } else if (o.kul === 'hatv') {
      fT = `(${uT})^{${n}}`; fS = `(${uS})^(${n})`; kc = Q(1, n + 1);
      kulSz = `A külső függvény $x^{${n}}$, vagyis egy hatványfüggvény. Ennek integrálja:`;
      intSor = [`\\int x^{${n}}\\,dx = \\frac{x^{${n + 1}}}{${n + 1}} + c`];
      G = (u, ert) => `${ert ? par(u) : `(${u})`}^{${n + 1}}`;
      nyers = `\\frac{(${uT})^{${n + 1}}}{${p === 1 ? n + 1 : `${n + 1} \\cdot ${pN}`}}`;
      gE = (u) => Q.pow(u, n + 1);
    } else if (o.kul === 'gyok') {
      const e1 = Q(m + 1, m), kit = `\\frac{${m + 1}}{${m}}`, gyx = m === 2 ? '\\sqrt{x}' : `\\sqrt[${m}]{x}`;
      fT = m === 2 ? `\\sqrt{${uT}}` : `\\sqrt[${m}]{${uT}}`; fS = `(${uS})^(1/${m})`; kc = Q(m, m + 1);
      kulSz = `A külső függvény ${SEG.nv(gyx)}, melynek integrálja:`;
      intSor = [`\\int ${gyx}\\,dx = \\int x^{\\frac{1}{${m}}}\\,dx = \\frac{x^{${kit}}}{${kit}} + c = ${qt(kc)}x^{${kit}} + c`];
      G = (u, ert) => `${ert ? par(u) : `(${u})`}^{${kit}}`;
      nyers = p === 1 ? `${qt(kc)}(${uT})^{${kit}}` : `${qt(kc)} \\cdot \\frac{(${uT})^{${kit}}}{${p}}`;
      gE = (u) => {
        const s = Math.round(Math.pow(Q.val(u), 1 / m));
        if (!Q.isInt(u) || u.p < 0 || Math.pow(s, m) !== u.p) throw new Error('gyok: a határon nem teljes hatvány áll');
        return Q.pow(Q(s), e1.p);
      };
    } else if (o.kul === 'recip') {
      fT = `\\frac{1}{${uT}}`; fS = `1/(${uS})`; kc = Q(1);
      kulSz = `A külső függvény ${SEG.nv('\\frac{1}{x}')}. Ennek integrálja a következő:`;
      intSor = ['\\int \\frac{1}{x}\\,dx = \\ln|x| + c'];
      megj = 'Bár az $\\frac{1}{x}$ is hatványfüggvény, hiszen $\\frac{1}{x} = x^{-1}$, de integrálása másképp történik, mint a többi hatványfüggvénynek. Az integrálásnál a mínusz egyedik hatvány kivételt alkot.';
      G = (u) => `\\ln|${u}|`;
      nyers = p === 1 ? `\\ln|${uT}|` : `\\frac{\\ln|${uT}|}{${p}}`;
      if (Q.val(uQ(A)) * Q.val(uQ(B)) <= 0) throw new Error('recip: a nevező előjelet vált az intervallumon');
    } else throw new Error('hatarozott: ismeretlen külső függvény: ' + o.kul);

    const K = Q.div(kc, p);
    const aK = absQ(K);
    const KT = lnA ? `${K.p < 0 ? '-' : ''}\\frac{${aK.p}}{${aK.q === 1 ? '' : aK.q}\\ln ${lnA}}` : egyh(K);
    const prim = prod(KT, G(uT));
    const uA = uQ(A), uB = uQ(B);

    /* a pontos érték */
    let vegT, vegS, kozel = false, ertekes = false, gT = null;
    if (o.kul === 'e') {
      const eT = (u) => (u.p === 0 ? '' : u.p === 1 && u.q === 1 ? 'e' : `e^{${qt(u)}}`);
      vegT = SEG.osszeg([[K, eT(uB)], [Q.neg(K), eT(uA)]]);
      vegS = `(${qs(K)})*e^(${qs(uB)}) - (${qs(K)})*e^(${qs(uA)})`; kozel = true;
    } else if (o.kul === 'recip') {
      const lnT = (u) => { const w = absQ(u); return w.p === w.q ? null : `\\ln ${w.q === 1 ? w.p : qt(w)}`; };
      const t = [[K, lnT(uB)], [Q.neg(K), lnT(uA)]].filter((x) => x[1]);
      if (!t.length || Q.eq(absQ(uA), absQ(uB))) throw new Error('recip: az integrál értéke 0');
      vegT = SEG.osszeg(t);
      vegS = `(${qs(K)})*ln(${qs(absQ(uB))}) - (${qs(K)})*ln(${qs(absQ(uA))})`; kozel = true;
    } else if (trig) {
      const gA = gE(uA), gB = gE(uB);
      const v = S3(Q.mul(K, Q.sub(gB.a, gA.a)), Q.mul(K, Q.sub(gB.b, gA.b)));
      vegT = s3T(v); vegS = s3S(v); kozel = v.b.p !== 0; ertekes = true;
      gT = (x) => s3T(gE(uQ(x)));
    } else {
      const r = Q.mul(K, Q.sub(gE(uB), gE(uA))), ar = absQ(r);
      if (lnA) { vegT = `${r.p < 0 ? '-' : ''}\\frac{${ar.p}}{${ar.q === 1 ? '' : ar.q}\\ln ${lnA}}`; vegS = `(${qs(r)})/ln(${lnA})`; kozel = true; } else { vegT = qt(r); vegS = qs(r); }
      ertekes = true;
      gT = (x) => qt(gE(uQ(x)));
    }
    const veg = SEG.fv(vegS)(0);
    const f = SEG.fv(fS), Av = szam(A), Bv = szam(B);
    SEG.egyenlo(veg, M.numInt(f, Av, Bv, 4000), `hatarozott (${o.kul})`, 1e-6);
    if (Math.abs(veg) < 1e-9) throw new Error('hatarozott: az integrál értéke 0');
    SEG.derivOk(`(${lnA ? `(${qs(K)})/ln(${lnA})` : qs(K)})*(${o.kul === 'exp' ? `${a}^(${uS})` : o.kul === 'e' ? `e^(${uS})` : o.kul === 'sin' ? `cos(${uS})` : o.kul === 'cos' ? `sin(${uS})` : o.kul === 'hatv' ? `(${uS})^(${n + 1})` : o.kul === 'gyok' ? `(${uS})^(${m + 1}/${m})` : `ln(abs(${uS}))`})`,
      fS, [0.25, 0.5, 0.75].map((t) => Av + t * (Bv - Av)), `hatarozott (${o.kul}): primitív függvény`);
    const vegK = vegT + (kozel ? ` \\approx ${SEG.csonk(veg)}` : '');

    /* a behelyettesítés láncolata */
    const kul = (tB, tA) => (K.p < 0 ? `${tB} - \\left(${tA}\\right)` : `${tB} - ${KT === '' ? par(tA) : tA}`);
    const tSub = (x) => prod(KT, G(uSub(x), false));
    const tVal = (x) => prod(KT, G(uV(x), true));
    const tG = (x) => { const t = gT(x); return KT === '' ? t : KT === '-' ? '-' + par(t) : `${KT} \\cdot ${par(t)}`; };
    const sub = kul(tSub(B), tSub(A)), val = kul(tVal(B), tVal(A));
    const lanc = egyedi([val, ertekes ? kul(tG(B), tG(A)) : null]);

    /* ábra: előjeles terület */
    const w = Bv - Av;
    let xa = Av - 0.6 * w, xb = Bv + 0.6 * w;
    if (o.kul === 'gyok' || o.kul === 'recip') {
      // az értelmezési tartomány széle, illetve a pólus ne kerüljön a képbe
      const x0 = -Q.val(q) / p, tav = Math.min(Math.abs(Av - x0), Math.abs(Bv - x0));
      const res = o.kul === 'gyok' ? 0 : 0.35 * tav;
      if (x0 <= Av) xa = Math.max(xa, x0 + res); else xb = Math.min(xb, x0 - res);
    }
    const graf = { ...MAT.nezet([f], xa, xb), ...(trig ? { pi: true } : {}) };
    const szakaszok = [];
    {
      const N = 240; let s = Av, elo = Math.sign(f(Av + w / (2 * N)));
      for (let i = 1; i <= N; i++) {
        const x = Av + (w * (i + 0.5)) / N, e = i === N ? 0 : Math.sign(f(x));
        if (i === N || (e && e !== elo)) {
          const t = i === N ? Bv : Av + (w * i) / N;
          if (t - s > 1e-9) szakaszok.push([s, t, elo]);
          s = t; if (e) elo = e;
        }
      }
    }
    const terAbra = (G_) => {
      szakaszok.forEach(([s, t, e], i) => G_.terulet(f, null, s, t, { k: e < 0 ? 'k5' : 'k3', id: 'ter' + i }));
      G_.fugg(Av, { id: 'ha' }); G_.fugg(Bv, { id: 'hb' });
    };

    const bT = kT(q);
    const L = [
      {
        cim: 'A Newton–Leibniz-tétel',
        sorok: [
          sz('Egy határozott integrál kiszámolása a feladat. Ilyenkor a Newton-Leibniz-tételt használhatjuk:'),
          '\\int\\limits_a^b f(x)\\,dx = \\left[F(x)\\right]_a^b = F(b) - F(a)',
          sz('Eszerint elsőként szükségünk van egy primitív függvényre, azaz tulajdonképpen határozatlanul kell integrálnunk. Ezután már csak be kell helyettesítenünk az integrálási határokat a kapott primitív függvénybe, és venni azok különbségét.'),
        ],
        abra: terAbra,
      },
      {
        cim: 'Az integrálási szabály',
        sorok: [
          sz('Az integrandus olyan összetett függvény, amelynek belső függvénye elsőfokú. Ha egy ilyen függvény külső függvényének ismerjük a határozatlan integrálját, akkor az összetett függvényt is tudjuk integrálni. A szabály, melyet ilyen esetekben alkalmazhatunk, a következő:'),
          '\\int f(ax+b)\\,dx = \\frac{F(ax+b)}{a} + c',
          sz('Itt $F$ a külső függvény integrálja, azaz $\\int f(x)\\,dx = F(x) + c$.'),
        ],
        miert: 'Szövegben: vesszük a külső függvény integrálját, összetett függvényt alkotunk az eredeti lineáris belső függvénnyel, és ezt osztjuk a lineáris belső függvényből $x$ együtthatójával.',
      },
      {
        cim: 'A külső és a belső függvény',
        sorok: [
          sz(kulSz), ...intSor,
          sz(`A belső függvény $${uT}$, tehát $a = ${p}$ és $b = ${bT}$.`),
          o.ford ? sz('Figyeljünk arra, hogy a lineáris belső függvényben most fordított a sorrend, azaz a konstans áll elöl, és az elsőfokú rész hátul. Ne feledkezzünk el arról sem, hogy az együtthatóba az előjel is beletartozik.')
            : p < 0 ? sz('Ne feledkezzünk el arról, hogy az együtthatóba az előjel is beletartozik.') : null,
        ].filter(Boolean),
        megj,
      },
      {
        cim: 'A primitív függvény',
        sorok: [
          sz('Alkalmazva a szabályt, az alábbi eredményt kapjuk:'),
          `\\int ${fT}\\,dx = ${egyedi([nyers, prim]).map((t) => t + ' + c').join(' = ')}`,
        ],
        chip: prim,
      },
      {
        cim: 'A határok behelyettesítése',
        sorok: [
          sz('Helyettesítsük be az integrálási határokat, s vegyük a két érték különbségét. A felső határ helyettesítési értékéből vonjuk az alsó határ helyettesítési értékét.'),
          `${ID(fT)} = ${egyedi([SZ(prim), KT === '' ? null : `${KT}${SZ(G(uT))}`]).join(' = ')} =`,
          `= ${sub}`,
        ],
        megj: 'A határozott integrálnál nincs $+ c$: a különbségből kiesne.',
      },
      {
        cim: 'Az integrál értéke',
        sorok: [`${sub} =`, ...lanc.map((t, i) => `= ${t}${i < lanc.length - 1 ? ' =' : ` = ${vegK}`}`)],
        eredmeny: `${ID(fT)} = ${vegK}`,
      },
    ];

    return {
      szoveg: o.minta ? `$\\displaystyle${ID(fT)}=$` : `Számítsa ki az alábbi határozott integrált!$$${ID(fT)}$$`,
      valaszok: [{
        tipus: 'szam', nev: '\\int\\limits_a^b f(x)\\,dx =', helyes: veg, tex: vegK,
        be: vegS, rossz: [`-(${vegS})`, ap !== 1 ? `(${p})*(${vegS})` : `(${vegS}) + 1`],
      }],
      tipp: 'Először primitív függvény kell: $\\int f(ax+b)\\,dx = \\frac{F(ax+b)}{a} + c$. Utána a felső határ helyettesítési értékéből vonja ki az alsó határ helyettesítési értékét.',
      lepesek: L, graf,
      alap: (G_) => G_.fn(f, { k: 'k1' }),
      csalad: o.kul,
      param: { tipus: 'hatarozott', fS, A: Av, B: Bv },
    };
  }

  /* ---------- 6(b) generátor ---------- */
  function genHatarozott(r) {
    const kul = SEG.sulyos(r, [{ w: 22, k: 'exp' }, { w: 14, k: 'e' }, { w: 24, k: 'trig' }, { w: 18, k: 'hatv' }, { w: 10, k: 'gyok' }, { w: 12, k: 'recip' }]).k;
    for (let proba = 0; proba < 400; proba++) {
      try {
        if (kul === 'exp' || kul === 'e') {
          const a = kul === 'exp' ? r.pick([2, 2, 3]) : 0;
          const p = r.pick([1, 2, 2, 3, 3, -1, -2]), q = r.int(-3, 3), A = r.int(-1, 1), B = A + r.pick([1, 1, 2]);
          const hatar = a === 3 ? 3 : 4;
          if ((p === 1 && q === 0) || Math.abs(p * A + q) > hatar || Math.abs(p * B + q) > hatar) continue;
          return hatFeladat({ kul, alap: a, p, q, ford: p < 0 && q > 0, A, B });
        }
        if (kul === 'trig') {
          const racs = [Q(-1, 2), Q(-1, 3), Q(-1, 6), Q(0), Q(0), Q(1, 6), Q(1, 3), Q(1, 2), Q(1)];
          const q = r.pick([Q(0), Q(1, 6), Q(1, 3), Q(1, 2), Q(1), Q(1), Q(-1, 6), Q(-1, 3), Q(-1, 2), Q(1, 6), Q(1, 2)]);
          const p = q.p > 0 && r.chance(0.15) ? -r.int(1, 2) : r.pick([1, 2, 2, 3, 3]);
          let A = r.pick(racs), B = r.pick(racs);
          if (Q.val(A) > Q.val(B)) [A, B] = [B, A];
          if (Q.eq(A, B) || Q.val(B) - Q.val(A) > 1 || (p === 1 && q.p === 0)) continue;
          return hatFeladat({ kul: r.pick(['sin', 'cos']), p, q, ford: p < 0, A, B });
        }
        if (kul === 'hatv') {
          const n = r.pick([2, 3, 3, 4]), p = r.nz(-4, 4), q = r.nz(-6, 6), A = r.int(-2, 2), B = A + r.pick([1, 1, 2]);
          const hatar = n === 2 ? 4 : n === 3 ? 3 : 2;
          if (Math.abs(p * A + q) > hatar || Math.abs(p * B + q) > hatar) continue;
          return hatFeladat({ kul, n, p, q, ford: p < 0 && q > 0, A, B });
        }
        if (kul === 'gyok') {
          const m = r.pick([2, 2, 3]), max = m === 2 ? 5 : 3;
          const s = r.int(0, max - 1), t = r.int(s + 1, max), p = r.pick([1, 2, 3, 4, 5, -1, -2, -3]);
          const uA = Math.pow(p > 0 ? s : t, m), uB = Math.pow(p > 0 ? t : s, m);
          const A = r.int(-3, 4), q = uA - p * A, d = (uB - uA) / p;
          if (!Number.isInteger(d) || d > 8 || Math.abs(q) > 12 || (p === 1 && q === 0)) continue;
          return hatFeladat({ kul, m, p, q, ford: p < 0 && q > 0, A, B: A + d });
        }
        const p = r.pick([1, 2, 3, 4, -1, -2, -3]), q = r.int(-9, 9), A = r.int(-3, 3), B = A + r.int(1, 4);
        const uA = p * A + q, uB = p * B + q;
        if (uA * uB <= 0 || Math.abs(uA) > 15 || Math.abs(uB) > 15 || (p === 1 && q === 0)) continue;
        return hatFeladat({ kul: 'recip', p, q, ford: p < 0 && q > 0, A, B });
      } catch (e) { if (proba === 399) throw e; }
    }
    throw new Error('hatarozott: nem sikerült feladatot generálni');
  }

  /* ---------- Típusok ---------- */
  MAT.tipus({
    id: 'alapint', vf: 6, resz: 'a', nev: 'Alapintegrálok', rovid: 'Átalakítás, majd tagonként', het: 11, pont: 5,
    leiras: 'Szorzat, hányados vagy négyzet átalakítása hatványok összegévé, utána tagonkénti integrálás.', gen: genAlapint,
  });
  MAT.tipus({
    id: 'hatarozott', vf: 6, resz: 'b', nev: 'Határozott integrál', rovid: 'Newton–Leibniz, lineáris belső függvény', het: 11, pont: 5,
    leiras: 'Primitív függvény az ∫f(ax+b)dx szabállyal, majd a határok behelyettesítése.', gen: genHatarozott,
  });

  /* ---------- A mintavizsgák 6. feladata ---------- */
  MAT.minta = MAT.minta || {};
  const ket = (a, b) => [{ ...a, resz: 'a' }, { ...b, resz: 'b' }];
  MAT.minta.A6 = () => ket(
    hanyados([tg(4, 1), tg(-1, Q(1, 3), 'gy'), tg(3, 0)], { e: Q(2) }, true),
    hatFeladat({ kul: 'exp', alap: 2, p: 3, q: -1, A: 0, B: 1, minta: true }));
  MAT.minta.B6 = () => ket(
    negyzet(tg(1, 2), tg(-3, Q(-1, 2), 'gyr'), true),
    hatFeladat({ kul: 'sin', p: 2, q: 1, A: Q(-1, 6), B: 0, minta: true }));
  MAT.minta.C6 = () => ket(
    szorzat({ e: Q(1) }, [tg(4, -2, 'r'), tg(Q(-1, 3), Q(1, 4), 'gyo')], true),
    hatFeladat({ kul: 'cos', p: 3, q: Q(1, 6), A: 0, B: Q(1, 6), minta: true }));
  MAT.minta.D6 = () => ket(
    szorzat({ e: Q(2) }, [tg(4, 0), tg(-1, Q(1, 6), 'gy'), tg(2, -3, 'r')], true),
    hatFeladat({ kul: 'hatv', n: 4, p: -4, q: 6, ford: true, A: 1, B: 2, minta: true }));
})();
