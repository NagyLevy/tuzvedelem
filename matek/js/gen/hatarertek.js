/* 2. feladat — határérték. Források: [GYM] = Gyakorlat_7.hét_megoldás.pdf, [L2] = 7. heti 2. lecke, MV-A…D = mintavizsgák.
   (a) sorozat: polinom/polinom ([GYM] 3–5.), gyökös tört ([GYM] 6., MV-B, MV-C), exponenciális tört ([GYM] 8–11., MV-A, MV-D).
       A tanár menete: a számláló és a nevező határértéke → ∞/∞ típus → egyszerűsítés a nevező leggyorsabban
       növekvő tagjával → a részek határértéke → behelyettesített alak.
   (b) függvény: 0/0, szorzattá bontás ([GYM] 21., MV-B, MV-D); véges≠0 / 0 egyoldali határérték a nevező ábrájával
       ([GYM] 19–20., [L2] 22., MV-A, MV-C).
   (c) vázlat a megadott határértékekből (MV-A, MV-B, MV-D).
       SAJÁT: nincs forrás — kidolgozott ilyen feladat nincs az anyagban; a mondatok az [L2] 5–6., 23. és 27–28. oldalának
       grafikonról leolvasó mondatait követik, a rajz menete (aszimptoták → darabok → összekötés) saját.
   A minták: MAT.minta['A2'] … ['D2'] ugyanezekkel az építőkkel, minden részükkel. */
(function () {
  'use strict';
  const { M, MAT } = window;
  const Q = M.Q;

  /* ---------- Közös segédek ---------- */
  const T = (q) => Q.tex(Q.of(q));
  const negQ = (q) => Q.of(q).p < 0;
  const absQ = (q) => (negQ(q) ? Q.neg(q) : Q.of(q));
  const egy = (q) => { q = Q.of(q); return Math.abs(q.p) === 1 && q.q === 1; };
  const ert = (q) => Q.val(Q.of(q));
  /** Tagok összege: [{neg, s}] → „a - b + c” */
  const osszeg = (L) => (L.length ? L.map((t, i) => (i ? (t.neg ? ' - ' : ' + ') : t.neg ? '-' : '') + t.s).join('') : '0');
  const inf = (s) => (s > 0 ? '\\infty' : '-\\infty');
  /** Szám folyószövegben (nem képletben), hogy ragot kaphasson, ahogy a tanár írja: „1-hez”, „0-hoz”. */
  const szamSz = (v) => String(v).replace('-', '−');
  /** Névelő szám elé: az 1, az 5, az 50…; a többi elé a. */
  const az = (v) => (v > 0 && Number.isInteger(v) && (v === 1 || /^5/.test(String(v))) ? 'az' : 'a');
  const HOZ = ['hoz', 'hez', 'höz', 'hoz', 'hez', 'höz', 'hoz', 'hez', 'hoz', 'hez'];
  const HOZ10 = { 1: 'hez', 2: 'hoz', 3: 'hoz', 4: 'hez', 5: 'hez', 6: 'hoz', 7: 'hez', 8: 'hoz', 9: 'hez' };
  /** -hoz/-hez/-höz egész szám után (a kiejtett utolsó szó szerint: egyhez, kettőhöz, háromhoz…). */
  const hoz = (v) => { const a = Math.abs(v); if (a === 0) return 'hoz'; if (a % 10) return HOZ[a % 10]; return HOZ10[(a / 10) % 10] || 'hoz'; };
  const szamHoz = (v) => `${szamSz(v)}-${hoz(v)}`;
  /** Felsorolás: „A, B és C” */
  const felsor = (L) => (L.length < 2 ? L.join('') : L.slice(0, -1).join(', ') + ' és ' + L[L.length - 1]);
  /** Szám TeX-je behelyettesítéshez: negatív zárójelben. */
  const szamZ = (v) => (v < 0 ? `(${T(v)})` : T(v));
  const nagyBetu = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /** Ábranézet egy pontsorhoz (robusztus, mint a MAT.nezet). */
  function nezetY(ys, o = {}) {
    ys = ys.filter((y) => isFinite(y) && Math.abs(y) < 1e6).sort((p, q) => p - q);
    if (!ys.length) return [-5, 5];
    const q = (p) => ys[Math.min(ys.length - 1, Math.max(0, Math.round((ys.length - 1) * p)))];
    let lo = q(0.03), hi = q(0.97);
    const q1 = q(0.2), q3 = q(0.8), iq = Math.max(q3 - q1, 1);
    lo = Math.max(lo, q1 - 2.5 * iq); hi = Math.min(hi, q3 + 2.5 * iq);
    for (const y of o.kell || []) { lo = Math.min(lo, y); hi = Math.max(hi, y); }
    if (o.nulla !== false) { lo = Math.min(lo, 0); hi = Math.max(hi, 0); }
    if (hi - lo < 2) { hi += 1; lo -= 1; }
    const r = (hi - lo) * 0.14;
    return [lo - r, hi + r];
  }

  /* =====================================================================================
     (a) SOROZAT
     Tag (polinom- és gyökös család): {t:'p', c, k} = c·nᵏ, vagy {t:'g', c, g:[{c, k}]} = c·√(Σ cᵢ·n^kᵢ).
     Exponenciális család: {s, B, al, be} = s·B^(al·n + be), vagy {s, c} = s·c (konstans).
     ===================================================================================== */
  const LIMN = '\\lim_{n\\to\\infty}';
  const LIMNi = '\\lim\\limits_{n\\to\\infty}';
  const nv = () => M.v('n');

  /** c·nᵏ abszolút értékének TeX-je; k < 0 esetén tört: 7/n² */
  function nTag(c, k) {
    const a = absQ(c);
    if (k === 0) return T(a);
    if (k < 0) {
      const h = k === -1 ? 'n' : `n^{${-k}}`;
      return a.q === 1 ? `\\frac{${a.p}}{${h}}` : `\\frac{${a.p}}{${a.q}${h}}`;
    }
    return (egy(a) ? '' : T(a)) + (k === 1 ? 'n' : `n^{${k}}`);
  }
  const gyokBelso = (g) => osszeg(g.map((u) => ({ neg: negQ(u.c), s: nTag(u.c, u.k) })));
  function tagTex(it) {
    if (it.t === 'p') return { neg: negQ(it.c), s: nTag(it.c, it.k) };
    return { neg: negQ(it.c), s: (egy(it.c) ? '' : T(absQ(it.c))) + `\\sqrt{${gyokBelso(it.g)}}` };
  }
  const reszTex = (R) => osszeg(R.map(tagTex));
  const novekedes = (it) => (it.t === 'p' ? it.k : Math.max(...it.g.map((u) => u.k)) / 2);
  const osztva = (it, q) => (it.t === 'p' ? { ...it, k: it.k - q } : { ...it, g: it.g.map((u) => ({ ...u, k: u.k - 2 * q })) });
  /** Kifejezésfa (a független ellenőrzéshez és az ábrához). */
  const tagFa = (it) => (it.t === 'p' ? M.mul(it.c, M.pow(nv(), it.k)) : M.mul(it.c, M.sqrt(M.add(...it.g.map((u) => M.mul(u.c, M.pow(nv(), u.k)))))));
  const reszFa = (R) => M.add(...R.map(tagFa));

  /** √n = k·√r (n ≥ 0 egész) */
  function gyokEgysz(n) {
    n = Q.of(n);
    if (n.q !== 1 || n.p < 0) throw new Error('rossz gyök alatti érték');
    let a = n.p, k = 1;
    if (a === 0) return { k: 0, r: 1 };
    for (let d = 2; d * d <= a; d++) while (a % (d * d) === 0) { a /= d * d; k *= d; }
    return { k, r: a };
  }
  /** q·√r TeX-je */
  function surdTex(q, r) {
    q = Q.of(q);
    if (q.p === 0) return '0';
    if (r === 1) return T(q);
    const a = absQ(q), sz = (a.p === 1 ? '' : a.p) + `\\sqrt{${r}}`;
    return (q.p < 0 ? '-' : '') + (a.q === 1 ? sz : `\\frac{${sz}}{${a.q}}`);
  }

  /** Az osztás utáni tag határértéke: {v: ±∞} vagy {q, r} (= q·√r) */
  function tagHat(it) {
    if (it.t === 'p') return it.k > 0 ? { v: negQ(it.c) ? -Infinity : Infinity } : { q: it.k === 0 ? Q.of(it.c) : Q(0), r: 1 };
    if (it.g.some((u) => u.k > 0)) return { v: negQ(it.c) ? -Infinity : Infinity }; // a gyök alatt végtelenhez tartó tag (a főtag pozitív)
    const e = it.g.filter((u) => u.k === 0).reduce((s, u) => Q.add(s, u.c), Q(0));
    const { k, r } = gyokEgysz(e);
    return { q: Q.mul(it.c, k), r };
  }
  function reszHat(L) {
    let v = 0, q = Q(0), r = 1;
    for (const h of L) {
      if (h.v) { if (v && Math.sign(h.v) !== v) throw new Error('∞ − ∞ az osztás után'); v = Math.sign(h.v); continue; }
      if (Q.of(h.q).p === 0) continue;
      if (q.p !== 0 && h.r !== r) throw new Error('különböző gyökök összege');
      q = Q.add(q, h.q); r = h.r;
    }
    return v ? { v: v * Infinity } : { q, r: q.p === 0 ? 1 : r };
  }
  /** A tag „behelyettesítve”: 0, konstans, ∞, √(…) — a tanár: 2n helyére ∞ ([GYM] 4.: \frac{\infty+0}{7+0}) */
  function tagHely(it) {
    if (it.t === 'p') return { neg: negQ(it.c), s: it.k < 0 ? '0' : it.k === 0 ? T(absQ(it.c)) : '\\infty' };
    const b = osszeg(it.g.map((u) => tagHely({ t: 'p', c: u.c, k: u.k })));
    return { neg: negQ(it.c), s: (egy(it.c) ? '' : T(absQ(it.c))) + `\\sqrt{${b}}` };
  }

  /** A számláló és nevező határértékéből az eredmény; a lánc végét is megadja: = \frac{A}{B} = eredmény */
  function vegeredmeny(szH, nvH) {
    if (nvH.v || nvH.r !== 1 || Q.of(nvH.q).p === 0) throw new Error('a nevező nem véges, nem nulla számhoz tart');
    const nev = Q.of(nvH.q);
    let tex, v, szT;
    if (szH.v) {
      const s = Math.sign(szH.v) * Math.sign(ert(nev));
      tex = inf(s); v = s * Infinity; szT = inf(Math.sign(szH.v));
    } else {
      const q = Q.div(szH.q, nev);
      tex = surdTex(q, szH.r); v = ert(q) * Math.sqrt(szH.r); szT = surdTex(szH.q, szH.r);
    }
    // a köztes \frac{A}{B} csak akkor, ha mond valamit (a tanár: \frac{\infty}{7}=\infty, \frac02=0, de \frac{3+0}{5+0}=\frac35)
    const kozt = `\\frac{${szT}}{${T(nev)}}`;
    const kell = nev.q === 1 && !egy(nev) && kozt !== tex || (nev.q === 1 && !egy(nev) && szH.q && Q.of(szH.q).p === 0 && tex === '0') || (nev.p === -1 && nev.q === 1);
    return { tex, v, kozt: kell ? kozt : null };
  }

  /** A sorozat ábrája: az első tagok pontjai, a végén a határérték (szaggatott). */
  function sorozatAbra(an, N, L) {
    const f = M.f(an, 'n');
    const pts = [];
    for (let n = 1; n <= N; n++) { const y = f(n); if (isFinite(y)) pts.push([n, y]); }
    const y = nezetY(pts.map((p) => p[1]), { kell: isFinite(L) ? [L] : [] });
    const graf = { x: [0, N + 1], y };
    const alap = (G) => {
      for (const [n, v] of pts) if (v > y[0] && v < y[1]) G.pont(n, v, { k: 'k1', r: 3.2, anim: false });
      G.szoveg(N * 0.55, y[1] - (y[1] - y[0]) * 0.07, 'aₙ', { k: 'k1', anim: false });
    };
    const abra = (G) => {
      if (isFinite(L)) {
        G.vizsz(L, { k: 'k6', id: 'L' });
        G.szoveg(N + 0.5, Math.min(y[1] - (y[1] - y[0]) * 0.04, L + (y[1] - y[0]) * 0.05), '→ ' + M.fmtT(L, 3), { k: 'k6', anchor: 'end', id: 'Lt' });
      } else G.szoveg(N + 0.5, L > 0 ? y[1] - (y[1] - y[0]) * 0.07 : y[0] + (y[1] - y[0]) * 0.05, L > 0 ? '→ ∞' : '→ −∞', { k: 'k6', anchor: 'end', id: 'Lt' });
    };
    return { graf, alap, abra };
  }

  const MONDAT_KEZD = 'Mivel egy tört határértéke a kérdés, ezért vizsgáljuk meg először, hogy létezik-e határértéke a számlálónak és a nevezőnek. Ha igen, akkor egyszerűen vennünk kell a két határérték hányadosát.';
  const mondatTipus = (s1, s2) => `A számlálónak és a nevezőnek tehát nincs határértéke. Az eddigieket röviden úgy fogalmazhatjuk meg, hogy a meghatározandó határérték $\\frac{${inf(s1)}}{${inf(s2)}}$ típusú. Az ilyen típusú határértékek esetében bármilyen valós szám, sőt végtelen is lehet az eredmény, ezért az ilyen típust kritikusnak vagy határozatlannak nevezzük. Ilyenkor átalakítjuk a sorozatot megadó kifejezést úgy, hogy már ne legyen kritikus típusú.`;
  const MONDAT_EGYSZ = 'A $\\frac{\\infty}{\\infty}$ típusú határértékek esetében általában célszerű egyszerűsíteni úgy a törtet, hogy a nevező már ne tartson végtelenhez. Ezt úgy érhetjük el, ha a nevező leggyorsabban növekvő tagjával egyszerűsítünk.';
  const MONDAT_DIV = 'A sorozat tehát nem konvergens, nincs határértéke.';

  /** Polinom- és gyökös tört: { sz: [tag], nv: [tag] } → feladat */
  function sorozatPG(spec) {
    const { sz, nv: nev } = spec;
    const an = M.div(reszFa(sz), reszFa(nev));
    const szT = reszTex(sz), nvT = reszTex(nev);
    const anT = `\\frac{${szT}}{${nvT}}`;
    // a nevező leggyorsabban növekvő tagja (egész kitevőjű polinomtag)
    const q = Math.max(...nev.map(novekedes));
    if (!Number.isInteger(q) || !nev.some((it) => it.t === 'p' && it.k === q)) throw new Error('a nevező főtagja nem nᵠ');
    const oszto = q === 1 ? 'n' : `n^{${q}}`;
    const szO = sz.map((it) => osztva(it, q)), nvO = nev.map((it) => osztva(it, q));
    const szOT = reszTex(szO), nvOT = reszTex(nvO);
    const elojel = (R) => { const g = Math.max(...R.map(novekedes)); const it = R.find((u) => novekedes(u) === g); return negQ(it.c) ? -1 : 1; };
    const s1 = elojel(sz), s2 = elojel(nev);
    const lepesek = [];
    const e = vegeredmeny(reszHat(szO.map(tagHat)), reszHat(nvO.map(tagHat)));
    const fig = sorozatAbra(an, 30, e.v);

    // 1. A határérték típusa
    const s1sorok = [{ sz: MONDAT_KEZD }];
    const gyokos = [['számlálóban', sz], ['nevezőben', nev]].filter(([, R]) => R.some((it) => it.t === 'g'));
    for (const [hol] of gyokos) s1sorok.push({ sz: `A ${hol} a gyök alatti kifejezés nyilván végtelenhez tart, s ebből következően az egész gyökös kifejezés is végtelenhez tart.` });
    s1sorok.push(`${LIMN}\\left(${szT}\\right)=${inf(s1)}`, `${LIMN}\\left(${nvT}\\right)=${inf(s2)}`, { sz: mondatTipus(s1, s2) });
    lepesek.push({ cim: 'A határérték típusa', sorok: s1sorok, chip: `\\frac{${inf(s1)}}{${inf(s2)}}`, graf: fig.graf, alap: fig.alap });

    // 2. Egyszerűsítés a nevező leggyorsabban növekvő tagjával
    const s2sorok = [{ sz: MONDAT_EGYSZ }, { sz: `Jelen esetben a nevezőben $${oszto}$ növekszik a leggyorsabban, így célszerű ezzel egyszerűsíteni a törtet.` }];
    [['számláló', sz], ['nevező', nev]].forEach(([hol, R]) => R.forEach((it) => {
      if (it.t !== 'g') return;
      const o2 = `n^{${2 * q}}`;
      s2sorok.push({ sz: `A ${hol} osztásánál figyeljünk oda! Gyökös kifejezés osztása esetén a gyök alatt már az osztó négyzetével kell osztani:` });
      s2sorok.push(`\\frac{\\sqrt{${gyokBelso(it.g)}}}{${oszto}}=\\sqrt{\\frac{${gyokBelso(it.g)}}{${o2}}}=\\sqrt{${gyokBelso(osztva(it, q).g)}}`);
    }));
    s2sorok.push(`${LIMN}${anT}=${LIMN}\\frac{${szOT}}{${nvOT}}`);
    lepesek.push({ cim: 'Egyszerűsítés a nevező leggyorsabban növekvő tagjával', sorok: s2sorok, chip: `\\div\\, ${oszto}` });

    // 3. A részek határértéke
    const kicsik = [], nagyok = [];
    const gyujt = (R, hol) => R.forEach((it) => {
      if (it.t === 'p') {
        if (it.k < 0) kicsik.push(nTag(it.c, it.k));
        else if (it.k > 0) nagyok.push({ hol, it });
      } else it.g.forEach((u) => { if (u.k < 0) kicsik.push(nTag(u.c, u.k)); else if (u.k > 0) nagyok.push({ hol: 'gy', it: { t: 'p', c: u.c, k: u.k }, gy: it }); });
    });
    gyujt(szO, 'sz'); gyujt(nvO, 'nv');
    const s3sorok = [];
    if (kicsik.length) {
      const ki = [...new Set(kicsik)];
      const lista = felsor(ki.map((s) => `$${s}\\longrightarrow0$`));
      s3sorok.push({ sz: `Tudjuk, hogy ${lista}, mert ${ki.length > 2 ? 'mindegyik ' : ki.length === 2 ? 'mindkettő ' : ''}$\\frac{\\text{véges}}{\\infty}$ típusú. A konstansok határértéke pedig önmaga a konstans.` });
    }
    for (const g of nagyok) {
      const t = tagTex(g.it), tt = (t.neg ? '-' : '') + t.s;
      const merre = t.neg ? 'mínusz végtelenhez' : 'végtelenhez';
      // a tanár mondata ([GYM] 4.)
      const vanKonst = szO.some((u) => u.t === 'p' && u.k === 0);
      if (g.hol === 'sz' && vanKonst) s3sorok.push({ sz: `Viszont a számlálóban most ezen kívül nem csak egy konstans maradt, hanem $${tt}$. Ez nyilván ${merre} tart.` });
      // SAJÁT: nincs forrás — ha a számlálóban nem marad konstans, a mondat fele elmarad
      else if (g.hol === 'sz') s3sorok.push({ sz: `Viszont a számlálóban most $${tt}$ maradt. Ez nyilván ${merre} tart.` });
      // SAJÁT: a [GYM] 4. és 6. mondatából, ha a gyök alatt marad végtelenhez tartó tag (MV-B)
      else if (g.hol === 'gy') s3sorok.push({ sz: `Viszont a gyök alatt most nem csak egy konstans maradt, hanem $${tt}$. Ez nyilván ${merre} tart, s ebből következően az egész gyökös kifejezés is végtelenhez tart.` });
    }
    lepesek.push({ cim: 'A részek határértéke', szabaly: '\\frac{\\text{véges}}{\\infty}\\longrightarrow0', sorok: s3sorok });

    // 4. A határérték
    const hely = `\\frac{${osszeg(szO.map(tagHely))}}{${osszeg(nvO.map(tagHely))}}`;
    const s4sorok = [{ sz: `${nagyok.length ? 'Így' : 'Ebből következően'} a határérték a következő:` }, `${LIMN}\\frac{${szOT}}{${nvOT}}=${hely}${e.kozt ? '=' + e.kozt : ''}=${e.tex}`];
    if (!isFinite(e.v)) s4sorok.push({ sz: MONDAT_DIV });
    lepesek.push({ cim: 'A határérték', sorok: s4sorok, eredmeny: `${LIMN}a_n=${e.tex}`, abra: fig.abra });

    return {
      anT, an, lepesek, valasz: e,
      tipp: 'Egyszerűsítse a törtet a nevező leggyorsabban növekvő tagjával! Gyökös kifejezésnél a gyök alatt az osztó négyzetével kell osztani.',
    };
  }

  /* ---------- Exponenciális tört ---------- */
  const kitevo = (al, be) => (al === 1 ? '' : al) + 'n' + (be > 0 ? '+' + be : be < 0 ? '-' + -be : '');
  const expEgyutth = (it) => Q.mul(it.s, Q.pow(Q(it.B), it.be)); // s·B^be
  const expAlap = (it) => Math.pow(it.B, it.al);
  const expEredeti = (it) => ('c' in it ? { neg: it.s < 0, s: String(it.c) } : { neg: it.s < 0, s: `${it.B}^{${kitevo(it.al, it.be)}}` });
  const egyutthatoval = (c, s) => (egy(c) ? s : `${T(absQ(c))}\\cdot ${s}`);
  function expAtirt(it) {
    if ('c' in it) return { neg: it.s < 0, s: String(it.c) };
    const c = expEgyutth(it);
    return { neg: negQ(c), s: egyutthatoval(c, `${expAlap(it)}^{n}`) };
  }
  const expFa = (it) => ('c' in it ? M.n(it.s * it.c) : M.mul(it.s, M.pow(it.B, M.add(M.mul(it.al, nv()), it.be))));
  const nevezoNemNulla = (f) => { for (let n = 1; n <= 80; n++) { const v = f(n); if (!isFinite(v) || Math.abs(v) < 1e-9) return false; } return true; };

  /** Exponenciális tört: { sz: [tag], nv: [tag] } → feladat ([GYM] 8–11.) */
  function sorozatExp(spec) {
    const { sz, nv: nev } = spec;
    const an = M.div(M.add(...sz.map(expFa)), M.add(...nev.map(expFa)));
    const szT = osszeg(sz.map(expEredeti)), nvT = osszeg(nev.map(expEredeti));
    const anT = `\\frac{${szT}}{${nvT}}`;
    const D = Math.max(...nev.filter((it) => !('c' in it)).map(expAlap));
    if (nev.filter((it) => !('c' in it) && expAlap(it) === D).length !== 1) throw new Error('a nevező főtagja nem egyértelmű');
    const lepesek = [];
    const hat = (R) => {
      const v = R.filter((it) => !('c' in it) && expAlap(it) > D);
      if (v.length) { const s = v.reduce((m, it) => (expAlap(it) > expAlap(m) ? it : m)); return { v: negQ(expEgyutth(s)) ? -Infinity : Infinity }; }
      return { q: R.filter((it) => !('c' in it) && expAlap(it) === D).reduce((s, it) => Q.add(s, expEgyutth(it)), Q(0)), r: 1 };
    };
    const e = vegeredmeny(hat(sz), hat(nev));
    const fig = sorozatAbra(an, 14, e.v);
    const fo = (R) => { const e = R.filter((it) => !('c' in it)); const m = Math.max(...e.map(expAlap)); return e.filter((it) => expAlap(it) === m).reduce((s, it) => s + ert(expEgyutth(it)), 0) > 0 ? 1 : -1; };
    const s1 = fo(sz), s2 = fo(nev);

    // 1. A határérték típusa
    const hatvT = [...sz, ...nev].filter((it) => !('c' in it));
    const hatv = hatvT.map((it) => `$${it.B}^{${kitevo(it.al, it.be)}}$`), elsoB = hatvT[0].B;
    lepesek.push({
      cim: 'A határérték típusa', chip: `\\frac{${inf(s1)}}{${inf(s2)}}`, graf: fig.graf, alap: fig.alap,
      sorok: [{ sz: MONDAT_KEZD }, { sz: `${nagyBetu(az(elsoB))} ${felsor(hatv)} hatványok mindegyike végtelenhez tart, hiszen az alapjuk 1-nél nagyobb.` },
        `${LIMN}\\left(${szT}\\right)=${inf(s1)}`, `${LIMN}\\left(${nvT}\\right)=${inf(s2)}`, { sz: mondatTipus(s1, s2) }],
    });

    // 2. Átírás: mindenütt csak n álljon a kitevőben ([GYM] 9–11.)
    const atir = [...sz, ...nev].filter((it) => !('c' in it) && (it.al !== 1 || it.be !== 0));
    const szA = osszeg(sz.map(expAtirt)), nvA = osszeg(nev.map(expAtirt));
    if (atir.length) {
      const sorok = [{ sz: 'Használjuk a hatványozás azonosságait, és érjük el, hogy mindenütt csak $n$ álljon kitevőben.' }];
      const volt = new Set();
      for (const it of atir) {
        const bal = `${it.B}^{${kitevo(it.al, it.be)}}`;
        if (volt.has(bal)) continue;
        volt.add(bal);
        const c = Q.pow(Q(it.B), it.be), b = expAlap(it);
        const kit = it.be === 0 ? '' : `\\cdot ${it.B}^{${it.be}}`;
        if (it.al === 1) sorok.push(`${bal}=${it.B}^{n}${kit}=${egyutthatoval(c, `${b}^{n}`)}`);
        else sorok.push(`${bal}=\\left(${it.B}^{${it.al}}\\right)^{n}${kit}=${egyutthatoval(c, `${b}^{n}`)}`);
      }
      sorok.push({ sz: 'Ezután a következőt írhatjuk:' }, `${LIMN}${anT}=${LIMN}\\frac{${szA}}{${nvA}}`);
      lepesek.push({ cim: 'Átírás: a kitevőben csak $n$ álljon', szabaly: 'a^{b+c}=a^{b}\\cdot a^{c},\\qquad a^{b\\cdot c}=\\left(a^{b}\\right)^{c}', sorok });
    }

    // 3. Egyszerűsítés Dⁿ-nel
    const tort = (b) => { const g = M.gcd(b, D); return `\\left(\\frac{${b / g}}{${D / g}}\\right)^{n}`; };
    const osztT = (it, hatvany) => {
      if ('c' in it) return { neg: it.s < 0, s: `\\frac{${it.c}}{${D}^{n}}` };
      const c = expEgyutth(it), b = expAlap(it);
      if (b === D) return { neg: negQ(c), s: T(absQ(c)) };
      return { neg: negQ(c), s: egyutthatoval(c, hatvany ? tort(b) : `\\frac{${b}^{n}}{${D}^{n}}`) };
    };
    const vanTort = [...sz, ...nev].some((it) => !('c' in it) && expAlap(it) !== D);
    const sz1 = osszeg(sz.map((it) => osztT(it, false))), nv1 = osszeg(nev.map((it) => osztT(it, false)));
    const sz2 = osszeg(sz.map((it) => osztT(it, true))), nv2 = osszeg(nev.map((it) => osztT(it, true)));
    const s3 = [{ sz: `Jelen esetben a nevezőben $${D}^{n}$ növekszik a leggyorsabban, így célszerű ezzel egyszerűsíteni a törtet.` },
      `${LIMN}\\frac{${szA}}{${nvA}}=${LIMN}\\frac{${sz1}}{${nv1}}`];
    if (vanTort) s3.push({ sz: 'Ahol a számlálóban és a nevezőben azonos kitevő szerepel, ott írjuk inkább a tört hatványát.' }, `=${LIMN}\\frac{${sz2}}{${nv2}}`);
    lepesek.push({ cim: 'Egyszerűsítés a nevező leggyorsabban növekvő tagjával', chip: `\\div\\, ${D}^{n}`, sorok: s3 });

    // 4. A részek határértéke
    const konst = [], kis = [], nagy = [];
    for (const it of [...sz, ...nev]) {
      if ('c' in it) konst.push(`\\frac{${it.c}}{${D}^{n}}`);
      else if (expAlap(it) < D) kis.push(tort(expAlap(it)));
      else if (expAlap(it) > D) nagy.push(tort(expAlap(it)));
    }
    const uniq = (L) => [...new Set(L)];
    const s4 = [{ sz: 'Ezután vizsgáljuk külön a szereplő kicsi törtek határértékét!' }];
    const tobb = (L) => (L.length === 2 ? 'mindkettő ' : L.length > 2 ? 'mindegyik ' : '');
    const konstU = uniq(konst), kisU = uniq(kis), nagyU = uniq(nagy);
    if (konstU.length) s4.push({ sz: `${felsor(konstU.map((s) => `$${LIMNi}${s}=0$`))}, mert ${tobb(konstU)}$\\frac{\\text{véges}}{\\infty}$ típusú.` });
    if (kisU.length) s4.push({ sz: `${felsor(kisU.map((s) => `$${LIMNi}${s}=0$`))}, mert ${tobb(kisU)}$a^n$ típusú, ahol $-1<a<1$.` });
    if (nagyU.length) s4.push({ sz: `Viszont ${felsor(nagyU.map((s) => `$${LIMNi}${s}=\\infty$`))}, mert ${tobb(nagyU)}$a^n$ típusú, de itt $a>1$.` });
    lepesek.push({ cim: 'A részek határértéke', szabaly: '\\lim_{n\\to\\infty}a^{n}=\\begin{cases}\\infty, & \\text{ha } a>1\\\\ 0, & \\text{ha } -1<a<1\\end{cases}', sorok: s4 });

    // 5. A határérték
    const helyT = (it) => {
      if ('c' in it) return { neg: it.s < 0, s: '0' };
      const c = expEgyutth(it), b = expAlap(it);
      if (b === D) return { neg: negQ(c), s: T(absQ(c)) };
      return { neg: negQ(c), s: egy(c) ? (b < D ? '0' : '\\infty') : `${T(absQ(c))}\\cdot ${b < D ? '0' : '\\infty'}` };
    };
    const sorok = [{ sz: 'Ezen részletek alapján az eredeti határérték a következő:' },
      `${LIMN}\\frac{${vanTort ? sz2 : sz1}}{${vanTort ? nv2 : nv1}}=\\frac{${osszeg(sz.map(helyT))}}{${osszeg(nev.map(helyT))}}${e.kozt ? '=' + e.kozt : ''}=${e.tex}`];
    if (!isFinite(e.v)) sorok.push({ sz: MONDAT_DIV });
    lepesek.push({ cim: 'A határérték', sorok, eredmeny: `${LIMN}a_n=${e.tex}`, abra: fig.abra });
    return {
      anT, an, lepesek, valasz: e, exp: true,
      tipp: 'Írja át a hatványokat úgy, hogy mindenütt csak $n$ álljon a kitevőben, majd egyszerűsítsen a nevező leggyorsabban növekvő tagjával!',
    };
  }

  /** Sorozat-feladat (a) a specifikációból. minta: a vizsga szövegével. */
  function sorozatF(spec, minta) {
    const L = spec.tipus === 'exp' ? sorozatExp(spec) : sorozatPG(spec);
    return {
      cim: 'Határozza meg a sorozat határértékét!',
      szoveg: minta ? `Határozza meg az $\\displaystyle a_n=${L.anT}$ sorozat határértékét!` : `Határozza meg az alábbi sorozat határértékét!$$a_n=${L.anT}$$`,
      valaszok: [{ tipus: 'szam', nev: `${LIMNi}a_n =`, helyes: L.valasz.v, tex: L.valasz.tex }],
      tipp: L.tipp,
      lepesek: L.lepesek,
      csalad: spec.csalad,
      ell: { tipus: 'sorozat', an: L.an, exp: !!L.exp, v: L.valasz.v },
    };
  }

  /* ---------- Véletlen sorozatok ---------- */
  const P = (c, k) => ({ t: 'p', c: Q(c), k });
  const sorozatJo = (spec) => {
    try {
      const f = M.f(spec.tipus === 'exp' ? M.add(...spec.nv.map(expFa)) : reszFa(spec.nv), 'n');
      if (!nevezoNemNulla(f)) return false;
      if (spec.tipus !== 'exp') { // a gyök alatt sem lehet negatív, és ne legyen állandó a sorozat
        const a = M.f(M.div(reszFa(spec.sz), reszFa(spec.nv)), 'n');
        for (let n = 1; n <= 80; n++) if (!isFinite(a(n))) return false;
        if (Math.abs(a(1) - a(2)) < 1e-12 && Math.abs(a(2) - a(3)) < 1e-12) return false;
      }
      return true;
    } catch (e) { return false; }
  };
  function genPolinom(r) {
    for (let t = 0; ; t++) {
      if (t > 20000) throw new Error('a generátor nem talált jó feladatot');
      const q = r.pick([1, 2, 2, 3]);
      const p = q + r.pick([0, 0, 1, -1]);
      if (p < 1) continue;
      const ketTag = (fok, lead) => [P(lead, fok), P(r.nz(-9, 9), r.int(0, fok - 1))];
      const sz = ketTag(p, r.chance(0.8) ? r.int(1, 9) : -r.int(1, 9));
      const nev = ketTag(q, r.chance(0.85) ? r.int(2, 9) : -r.int(2, 9));
      if (r.chance(0.2)) sz.reverse();
      if (r.chance(0.15)) nev.reverse();
      const spec = { tipus: 'pg', sz, nv: nev, csalad: p === q ? 'polinom/polinom, azonos fok' : p > q ? 'polinom/polinom, a számláló foka nagyobb' : 'polinom/polinom, a nevező foka nagyobb' };
      if (sorozatJo(spec)) return spec;
    }
  }
  function genGyokos(r) {
    for (let t = 0; ; t++) {
      if (t > 20000) throw new Error('a generátor nem talált jó feladatot');
      const tip = r.pick(['egyenlo', 'egyenlo', 'gyorsabb', 'lassabb', 'lassabb']);
      let spec;
      if (tip === 'egyenlo') { // [GYM] 6.: √(a·n^{2q} + b·nʲ) / (c·n^q + d)
        const q = r.pick([1, 2]);
        const g = [{ c: Q(r.pick([2, 3, 5, 6, 7, 4, 9])), k: 2 * q }, { c: Q(r.chance(0.7) ? r.int(1, 9) : -r.int(1, 9)), k: r.int(0, 2 * q - 1) }];
        spec = { sz: [{ t: 'g', c: Q(1), g }], nv: [P(r.int(2, 9), q), P(r.nz(-9, 9), r.int(0, q - 1))], csalad: 'gyökös tört, azonos növekedés' };
      } else if (tip === 'gyorsabb') { // MV-B: √(a·n³ + b·n + c) / (d·n + e)
        const g = [{ c: Q(r.int(2, 7)), k: 3 }, { c: Q(r.nz(-6, 6)), k: r.pick([1, 2]) }];
        if (r.chance(0.6)) g.push({ c: Q(r.nz(-5, 5)), k: 0 });
        spec = { sz: [{ t: 'g', c: Q(1), g }], nv: [P(r.int(2, 9), 1), P(r.nz(-9, 9), 0)], csalad: 'gyökös tört, a számláló nő gyorsabban' };
      } else if (r.chance(0.6)) { // MV-C: (a − b·n) / (c·n² + √(n² + d))
        const sz = [P(r.int(1, 9), 0), P(r.nz(-9, 9), 1)];
        if (r.chance(0.3)) sz.reverse();
        spec = { sz, nv: [P(r.int(2, 9), 2), { t: 'g', c: Q(1), g: [{ c: Q(r.int(1, 4)), k: 2 }, { c: Q(r.int(1, 9)), k: 0 }] }], csalad: 'gyökös tört, a nevező nő gyorsabban' };
      } else { // √(a·n² + b) / (c·n² + d)
        spec = { sz: [{ t: 'g', c: Q(1), g: [{ c: Q(r.int(1, 9)), k: 2 }, { c: Q(r.nz(-5, 9)), k: r.int(0, 1) }] }], nv: [P(r.int(2, 9), 2), P(r.nz(-9, 9), r.int(0, 1))], csalad: 'gyökös tört, a nevező nő gyorsabban' };
      }
      spec.tipus = 'pg';
      if (sorozatJo(spec)) return spec;
    }
  }
  /** b alap felírása B^al alakban (B ≤ 9): 8 = 2³, 9 = 3², 25 = 5² … */
  function felir(r, b, csakSima) {
    const L = [];
    for (let B = 2; B <= 9; B++) for (let al = 1; al <= 3; al++) if (Math.pow(B, al) === b) L.push({ B, al });
    const jo = csakSima ? L.filter((x) => x.al === 1) : L;
    return r.pick(jo.length ? jo : L);
  }
  function genExp(r) {
    for (let t = 0; ; t++) {
      if (t > 20000) throw new Error('a generátor nem talált jó feladatot');
      const fajta = r.pick(['veges', 'veges', 'nulla', 'vegtelen']);
      const D = r.pick([3, 4, 4, 5, 6, 7, 8, 9]);
      const elt = () => (r.chance(0.55) ? r.int(-2, 3) : 0);
      const tag = (b, s) => { const f = felir(r, b, r.chance(0.35)); let be = elt(); while (Math.pow(f.B, Math.abs(be)) > (be > 0 ? 64 : 49)) be = Math.sign(be) * (Math.abs(be) - 1); return { s, B: f.B, al: f.al, be }; };
      const kisebb = (m) => r.int(2, m - 1);
      const nev = [tag(D, r.chance(0.8) ? 1 : -1)];
      nev.push(r.chance(0.5) ? { s: r.sign(), c: r.int(1, 9) } : tag(kisebb(D), r.sign()));
      if (r.chance(0.3)) nev.reverse();
      const b1 = fajta === 'veges' ? D : fajta === 'nulla' ? kisebb(D) : r.pick([5, 6, 7, 8, 9, 16, 25, 27].filter((x) => x > D));
      if (!b1) continue;
      const sz = [tag(b1, r.chance(0.8) ? 1 : -1)];
      const masik = r.chance(0.5) || b1 <= 2 ? { s: r.sign(), c: r.int(1, 9) } : tag(kisebb(Math.min(b1, D + 1)), r.sign());
      if ('B' in masik && expAlap(masik) === b1) continue;
      sz.push(masik);
      const spec = { tipus: 'exp', sz, nv: nev, csalad: fajta === 'veges' ? 'exponenciális tört, véges határérték' : fajta === 'nulla' ? 'exponenciális tört, 0 határérték' : 'exponenciális tört, végtelen' };
      if (![...sz, ...nev].some((it) => !('c' in it) && (it.al !== 1 || it.be !== 0)) && r.chance(0.7)) continue; // többnyire legyen átírás
      if (fajta === 'veges') { // ne legyen csúnya az eredmény
        const e = Q.div(expEgyutth(sz[0]), expEgyutth(nev.find((it) => !('c' in it) && expAlap(it) === D)));
        if (Math.abs(e.p) > 64 || e.q > 64) continue;
      }
      if (sorozatJo(spec)) return spec;
    }
  }
  function genSorozat(r) {
    const u = r.next();
    const spec = u < 0.3 ? genPolinom(r) : u < 0.6 ? genGyokos(r) : genExp(r);
    return sorozatF(spec);
  }

  /* =====================================================================================
     (b) FÜGGVÉNY HATÁRÉRTÉKE
     '00':    N = (x − x0)·L1, D = (x − x0)·L2, L = [a, b] (ax + b; a = 0: konstans)   [GYM] 21.
     'veges': N(x0) ≠ 0, D(x0) = 0; D: {tip:'parab', L:[c, d]} = (x − x0)(cx + d), vagy {tip:'exp', B, e} = e·(Bˣ − B^x0)
     ===================================================================================== */
  const X = () => M.x();
  const szorozva = (L1, x0) => (L1[0] === 0 ? [L1[1], -L1[1] * x0] : [L1[0], L1[1] - L1[0] * x0, -L1[1] * x0]);
  const polyT = (co) => M.tex(M.poly(co));
  const tenyezo = (x0) => `(${polyT([1, -x0])})`;
  function szorzatT(L1, x0, k) {
    const t = k ? M.kk(k, tenyezo(x0)) : tenyezo(x0);
    if (L1[0] === 0) return (L1[1] === 1 ? '' : L1[1] === -1 ? '-' : L1[1]) + t;
    return `${t}(${polyT(L1)})`;
  }
  /** Behelyettesítés polinomba: 1^{2}-3\cdot1+2 */
  function polyHely(co, x0) {
    const n = co.length - 1, X0 = szamZ(x0);
    const tagok = [];
    co.forEach((c, i) => {
      const k = n - i;
      if (c === 0) return;
      const a = Math.abs(c);
      let s;
      if (k === 0) s = String(a);
      else { const h = k === 1 ? X0 : `${X0}^{${k}}`; s = a === 1 ? h : `${a}\\cdot ${h}`; }
      tagok.push({ neg: c < 0, s });
    });
    return osszeg(tagok);
  }
  const polyErt = (co, x) => co.reduce((s, c) => s * x + c, 0);
  const limx = (x0, o) => `\\lim_{x\\to${x0 < 0 ? `{${x0}}` : x0}${o < 0 ? '^-' : o > 0 ? '^+' : ''}}`;
  const limxi = (x0, o) => limx(x0, o).replace('\\lim_', '\\lim\\limits_');
  const oldalSz = (o) => (o < 0 ? 'balról' : 'jobbról');

  function nevezoAdat(spec) {
    const { x0 } = spec, Dn = spec.D;
    if (Dn.tip === 'parab') {
      const co = szorozva(Dn.L, x0);
      return { tex: polyT(co), co, f: (x) => polyErt(co, x), fa: M.poly(co), hely: polyHely(co, x0), gyok: -Dn.L[1] / Dn.L[0], derivJel: Math.sign(Dn.L[0] * x0 + Dn.L[1]) };
    }
    const c = Math.pow(Dn.B, x0);
    const tex = Dn.e > 0 ? `${Dn.B}^{x}-${c}` : `${c}-${Dn.B}^{x}`;
    const fa = Dn.e > 0 ? M.sub(M.pow(Dn.B, X()), c) : M.sub(c, M.pow(Dn.B, X()));
    return { tex, f: (x) => Dn.e * (Math.pow(Dn.B, x) - c), fa, hely: Dn.e > 0 ? `${Dn.B}^{${szamZ(x0)}}-${c}` : `${c}-${Dn.B}^{${szamZ(x0)}}`, derivJel: Dn.e };
  }

  /** A (b) első lépésének ábrája: a számláló (kék) és a nevező (narancs) a pont körül. */
  function szNvAbra(Nf, Df, x0, xs, kell = [0]) {
    const a = Math.min(x0 - 2.5, ...xs.map((x) => x - 1.2)), b = Math.max(x0 + 2.5, ...xs.map((x) => x + 1.2));
    const ys = [];
    for (let i = 0; i <= 200; i++) { const x = a + ((b - a) * i) / 200; ys.push(Nf(x), Df(x)); }
    const graf = { x: [a, b], y: nezetY(ys, { kell }) };
    const cimke = (G, f, k, s) => {
      const xc = b - (b - a) * 0.12, yc = f(xc);
      const [y0, y1] = graf.y;
      G.szoveg(xc, Math.max(y0 + (y1 - y0) * 0.08, Math.min(y1 - (y1 - y0) * 0.06, yc + (y1 - y0) * 0.05)), s, { k, anchor: 'end', anim: false });
    };
    const alap = (G) => {
      G.fn(Nf, { k: 'k1', anim: false }); G.fn(Df, { k: 'k2', anim: false });
      cimke(G, Nf, 'k1', 'számláló'); cimke(G, Df, 'k2', 'nevező');
    };
    return { graf, alap };
  }

  function fvhatarF(spec, minta) {
    const { x0 } = spec;
    const o = spec.oldal || 0;
    const L = [];
    let Nco, Ntex, fa, v, vtex, Nf, Df, Dtex;
    const lim = limx(x0, o);
    if (spec.tipus === '00') {
      Nco = szorozva(spec.L1, x0);
      const Dco = szorozva(spec.L2, x0);
      Ntex = polyT(Nco); Dtex = polyT(Dco);
      Nf = (x) => polyErt(Nco, x); Df = (x) => polyErt(Dco, x);
      fa = M.div(M.poly(Nco), M.poly(Dco));
      const l1 = polyErt(spec.L1, x0), l2 = polyErt(spec.L2, x0);
      if (!l1 || !l2) throw new Error('nem egyszerű gyök');
      const q = Q(l1, l2);
      v = ert(q); vtex = T(q);
      const fT = `\\frac{${Ntex}}{${Dtex}}`;
      const xs = [x0];
      if (spec.L1[0]) xs.push(-spec.L1[1] / spec.L1[0]);
      if (spec.L2[0]) xs.push(-spec.L2[1] / spec.L2[0]);
      const ab = szNvAbra(Nf, Df, x0, xs.filter((x) => Math.abs(x - x0) < 6));
      // 1. behelyettesítés: 0/0 ([GYM] 21.)
      L.push({
        cim: 'A számláló és a nevező határértéke', chip: '\\frac{0}{0}', graf: ab.graf, alap: ab.alap,
        abra: (G) => G.pont(x0, 0, { k: 'k6', cimke: `x₀ = ${szamSz(x0)}`, id: 'x0' }),
        sorok: [
          { sz: `Az $x_0=${x0}$ helyen nem értelmezhető a függvény. A nevező határértéke itt:` },
          `${lim}\\left(${Dtex}\\right)=${polyHely(Dco, x0)}=0`,
          { sz: 'A számláló határértéke:' },
          `${lim}\\left(${Ntex}\\right)=${polyHely(Nco, x0)}=0`,
          { sz: 'Jelen esetben egy $\\frac{0}{0}$ típusú határértékünk van. Ez kritikus típus. Át kell alakítanunk a törtet a határérték meghatározásához.' },
        ],
      });
      // 2. szorzattá bontás
      const monik = spec.L1[0] === 1 && spec.L2[0] === 1;
      L.push({
        cim: 'Szorzattá bontás', chip: tenyezo(x0),
        sorok: [
          { sz: `Az eddigiekben kiderült, hogy a számlálóban és a nevezőben álló polinomnak is zérushelye ${az(x0)} ${szamSz(x0)}. Ez azt jelenti, mindkettő szorzattá bontható úgy, hogy a szorzat egyik tényezője $${tenyezo(x0).slice(1, -1)}$. A szorzatok másik tényezője ezután már könnyen meghatározható.` },
          { sz: 'A számláló:' }, `${Ntex}=${szorzatT(spec.L1, x0, 'k2')}`,
          { sz: 'A nevező:' }, `${Dtex}=${szorzatT(spec.L2, x0, 'k2')}`,
        ],
        // SAJÁT: a másik tényező megtalálásának segítsége (a tanár: „könnyen meghatározható”)
        megj: monik ? 'A másik tényező gyöke a gyökök és együtthatók összefüggéséből: $x^2+px+q=(x-x_1)(x-x_2)$ esetén $x_1\\cdot x_2=q$. Ellenőrzésként a szorzatot kibontva visszakapjuk az eredeti polinomot.' : 'Ellenőrzésként a szorzatot kibontva visszakapjuk az eredeti polinomot.',
      });
      // 3. egyszerűsítés
      const egyszT = (L1) => (L1[0] === 0 ? String(L1[1]) : polyT(L1));
      const eT = `\\frac{${egyszT(spec.L1)}}{${egyszT(spec.L2)}}`;
      L.push({
        cim: 'Egyszerűsítés', chip: eT,
        sorok: [
          { sz: 'Írjuk be ezeket a törtbe.' },
          `${lim}${fT}=${lim}\\frac{${szorzatT(spec.L1, x0, 'k2')}}{${szorzatT(spec.L2, x0, 'k2')}}`,
          { sz: 'Egyszerűsítsük a törtet.' },
          `=${lim}${eT}`,
        ],
      });
      // 4. behelyettesítés az egyszerűsített törtbe
      const helyL = (L1) => (L1[0] === 0 ? String(L1[1]) : polyHely(L1, x0));
      const nyers = `\\frac{${l1}}{${l2}}`;
      const lanc = `\\frac{${helyL(spec.L1)}}{${helyL(spec.L2)}}${nyers !== vtex ? '=' + nyers : ''}=${vtex}`;
      const g = (x) => polyErt(spec.L1, x) / polyErt(spec.L2, x);
      const r2 = spec.L2[0] ? -spec.L2[1] / spec.L2[0] : null;
      const xa = ab.graf.x[0], xb = ab.graf.x[1];
      const ys = []; for (let i = 0; i <= 300; i++) { const y = g(xa + ((xb - xa) * i) / 300); ys.push(y); }
      const grafF = { x: [xa, xb], y: nezetY(ys, { kell: [v] }) };
      L.push({
        cim: 'Behelyettesítés',
        sorok: [{ sz: `Ebbe a törtbe már behelyettesíthető ${az(x0)} ${szamSz(x0)}, így megkapjuk a határértéket.` }, `${lim}${eT}=${lanc}`],
        eredmeny: `${lim}${fT}=${vtex}`,
        graf: grafF,
        alap: (G) => { if (r2 !== null && r2 > xa && r2 < xb) G.fugg(r2, { anim: false }); G.fn(g, { k: 'k1', anim: false }); },
        abra: (G) => G.pont(x0, v, { k: 'k6', ures: true, id: 'lyuk' }),
        // SAJÁT: az ábra magyarázata
        megj: `Az ábrán a függvény grafikonja: az $x_0=${x0}$ helyen nincs értelmezve (üres karika), de a görbe mindkét oldalról ${az(x0)} $(${x0}, ${vtex})$ ponthoz tart.`,
      });
    } else {
      // véges ≠ 0 / 0, egyoldali ([GYM] 19–20., [L2] 22.)
      Nco = spec.N; Ntex = polyT(Nco); Nf = (x) => polyErt(Nco, x);
      const Dn = nevezoAdat(spec);
      Dtex = Dn.tex; Df = Dn.f;
      fa = M.div(M.poly(Nco), Dn.fa);
      const nx = polyErt(Nco, x0);
      if (!nx) throw new Error('a számláló is 0');
      const jel = Math.sign(nx) * o * Dn.derivJel;
      v = jel * Infinity; vtex = inf(jel);
      const fT = `\\frac{${Ntex}}{${Dtex}}`;
      const xs = [x0]; if (Dn.gyok !== undefined) xs.push(Dn.gyok);
      const ab = szNvAbra(Nf, Df, x0, xs, [0, nx]);
      L.push({
        cim: 'A számláló és a nevező határértéke', chip: `\\frac{${nx}}{0}`, graf: ab.graf, alap: ab.alap,
        abra: (G) => { G.pont(x0, 0, { k: 'k2', id: 'n0' }); G.pont(x0, nx, { k: 'k1', id: 's0' }); },
        sorok: [
          { sz: `Az $x_0=${x0}$ helyen nem értelmezhető a függvény, mert ott a nevező zérus lenne. A nevező tehát itt 0-hoz tart.` },
          `${lim}\\left(${Dtex}\\right)=${Dn.hely}=0`,
          { sz: 'A számláló határértéke a következő:' },
          `${lim}\\left(${Ntex}\\right)=${polyHely(Nco, x0)}=${nx}`,
          { sz: 'Így a határérték egyszerű behelyettesítéssel nem kapható meg.' },
        ],
      });
      L.push({
        cim: 'A határérték típusa', chip: '\\frac{\\text{véges}\\neq0}{0}',
        sorok: [
          { sz: 'Olyan tört határértéke tehát a kérdés, amelynek számlálója egy nem zérus számhoz, nevezője pedig 0-hoz tart. Ezt úgy is mondhatjuk, hogy a határérték típusa $\\frac{\\text{véges}\\neq0}{0}$.' },
          { sz: 'Gondoljunk bele, ha egy véges értéket, mely nem zérus, 0-hoz egyre közelebbi értékkel osztunk, akkor a tört abszolút értéke egyre nagyobb lesz, s ez azt jelenti, hogy valamelyik végtelenhez tart ekkor a függvény. Fontos szerep jut ilyenkor az előjeleknek, mert azok döntik el, hogy melyik végtelenhez tart a függvény.' },
        ],
      });
      // 3. a nevező ábrája ([L2] 22.; exponenciális nevező: SAJÁT)
      let xa, xb;
      if (spec.D.tip === 'parab') { xa = Math.min(x0, Dn.gyok) - 1.8; xb = Math.max(x0, Dn.gyok) + 1.8; }
      else { xa = x0 - 3.5; xb = x0 + 1.8; }
      if (xb - xa < 5) { const m = (xa + xb) / 2; xa = m - 2.5; xb = m + 2.5; }
      const ys = []; for (let i = 0; i <= 200; i++) ys.push(Df(xa + ((xb - xa) * i) / 200));
      const grafD = { x: [xa, xb], y: nezetY(ys) };
      const s3 = [{ sz: 'Ilyenkor az a döntő, hogy a nevező hogyan tart nullába. Ezt legegyszerűbben a nevező grafikonjának felrajzolásával tisztázhatjuk.' }];
      let gyokPontok = [x0];
      if (spec.D.tip === 'parab') {
        const r2 = Dn.gyok, gyT = [x0, r2].sort((p, q) => p - q).map((x) => `$${T(Q.of(x))}$`);
        gyokPontok = [x0, r2];
        s3.push(`${Dtex}=${szorzatT(spec.D.L, x0)}`);
        s3.push({ sz: `Ez most könnyű, mert a nevező két gyöke ${gyT[0]} és ${gyT[1]}, a grafikonja ${spec.D.L[0] > 0 ? 'felfelé' : 'lefelé'} nyíló parabola, amely átmegy a gyökökön.` });
      } else {
        const c = Math.pow(spec.D.B, x0);
        // SAJÁT: nincs forrás (exponenciális nevező az anyagban nincs kidolgozva)
        s3.push({ sz: spec.D.e > 0
          ? `A nevező grafikonja a $${spec.D.B}^{x}$ exponenciális függvény grafikonja, ${c} egységgel lefelé eltolva. Ez szigorúan monoton növő görbe, amely az $x=${x0}$ helyen metszi az $x$ tengelyt, hiszen $${Dn.hely}=0$.`
          : `A nevező grafikonja a $${spec.D.B}^{x}$ exponenciális függvény grafikonjának az $x$ tengelyre vett tükörképe, ${c} egységgel felfelé eltolva. Ez szigorúan monoton fogyó görbe, amely az $x=${x0}$ helyen metszi az $x$ tengelyt, hiszen $${Dn.hely}=0$.` });
      }
      L.push({
        cim: 'A nevező ábrája', graf: grafD, chip: spec.D.tip === 'parab' ? `x_1=${T(Q.of(Math.min(x0, Dn.gyok)))},\\ x_2=${T(Q.of(Math.max(x0, Dn.gyok)))}` : null,
        alap: () => {},
        abra: (G) => {
          G.fn(Df, { k: 'k2', id: 'D', ms: 1300 });
          gyokPontok.forEach((x, i) => G.pont(x, 0, { k: 'k2', id: 'gy' + i, delay: 900 }));
          const xc = xb - (xb - xa) * 0.1, [y0, y1] = grafD.y;
          G.szoveg(xc, Math.max(y0 + (y1 - y0) * 0.08, Math.min(y1 - (y1 - y0) * 0.06, Df(xc) + (y1 - y0) * 0.06)), 'nevező', { k: 'k2', anchor: 'end', id: 'Dt' });
        },
        sorok: s3,
      });
      // 4. melyik oldalról, milyen előjellel
      const nevJel = o * Dn.derivJel;
      const tip = `\\frac{${nx > 0 ? '+' : '-'}\\text{véges}}{${nevJel > 0 ? '+' : '-'}0}`;
      const xp = x0 + o * 0.001, fp = polyErt(Nco, xp) / Df(xp);
      L.push({
        cim: `${o < 0 ? 'Bal' : 'Jobb'} oldali határérték`,
        sorok: [
          { sz: `Erről látjuk, hogy ha $x$ ${oldalSz(o)} tart ${szamHoz(x0)}, akkor a nevező a ${nevJel < 0 ? 'negatív' : 'pozitív'} számokon keresztül tart nullába. A számláló közben ${nx > 0 ? 'pozitív' : 'negatív'} számhoz, ${szamHoz(nx)} tart.` },
          { sz: `Ekkor a határérték $${tip}$ típusú, így a határérték $${vtex}$ lesz. Jelölésben:` },
        ],
        eredmeny: `${lim}${fT}=${vtex}`,
        abra: (G) => {
          G.fugg(x0, { id: 'asz' });
          const a2 = o < 0 ? Math.max(xa, x0 - 1.2) : x0 + 0.004, b2 = o < 0 ? x0 - 0.004 : Math.min(xb, x0 + 1.2);
          G.fn(Df, { k: 'k6', from: a2, to: b2, w: 5, id: 'old', ms: 800 });
          G.pont(x0, 0, { k: 'k6', ures: true, id: 'x0' });
          const xm = x0 + o * 0.6, [y0, y1] = grafD.y;
          const ym = Df(xm), dy = (y1 - y0) * 0.09;
          G.szoveg(xm, nevJel < 0 ? Math.max(y0 + dy * 0.6, ym - dy) : Math.min(y1 - dy * 0.3, ym + dy), nevJel < 0 ? 'nevező < 0' : 'nevező > 0', { k: 'k6', anchor: o < 0 ? 'end' : 'start', id: 'jt' });
        },
        megj: `Egy kis numerikus kísérlettel meg is győződhetünk erről: $x=${M.fmt(xp, 3)}$ esetén a tört értéke $\\approx ${M.fmt(fp, 1)}$. A másik oldalról a határérték $${inf(-jel)}$, így kétoldali határérték nincs.`,
      });
    }
    const fTex = `\\frac{${Ntex}}{${Dtex}}`;
    return {
      cim: 'Határozza meg a határértéket!',
      szoveg: (minta ? `$\\displaystyle${lim}${fTex}=$` : `Határozza meg az alábbi határértéket!$$${lim}${fTex}$$`) + (spec.tipus === 'veges' ? (minta ? ' ' : '') + 'Az indokláshoz ábrázolja a nevezőt!' : ''),
      valaszok: [{ tipus: 'szam', nev: `${limxi(x0, o)}${fTex} =`, helyes: v, tex: vtex }],
      tipp: spec.tipus === '00'
        ? 'Helyettesítsen be: a számláló és a nevező is 0-hoz tart. Bontsa szorzattá mindkettőt: közös tényezőjük az $(x-x_0)$.'
        : 'A számláló nem nullához, a nevező nullához tart. A nevező előjele dönti el, melyik végtelen: rajzolja fel a nevezőt!',
      lepesek: L,
      csalad: spec.tipus === '00' ? '0/0, szorzattá bontás' : spec.D.tip === 'exp' ? 'véges/0, exponenciális nevező' : 'véges/0, parabola nevező',
      ell: { tipus: 'fv', f: fa, x0, oldal: o, v },
    };
  }

  function genFv(r) {
    for (let t = 0; ; t++) {
      if (t > 20000) throw new Error('a generátor nem talált jó feladatot');
      const x0 = r.pick([-3, -2, -1, 1, 1, 2, 2, 3, 4]);
      if (r.chance(0.5)) { // 0/0
        const lin = (k) => (k ? [0, r.pick([2, 3, 4, -1, -2])] : [r.pick([1, 1, 1, 2, 3]), r.int(-6, 6)]);
        const tip = r.pick([null, null, null, 'sz', 'nv']);
        const L1 = lin(tip === 'sz'), L2 = lin(tip === 'nv');
        const l1 = polyErt(L1, x0), l2 = polyErt(L2, x0);
        if (!l1 || !l2) continue;
        if (L1[0] * L2[1] === L2[0] * L1[1]) continue; // arányos tényezők: túl egyszerű
        if (Math.abs(Q(l1, l2).p) > 20 || Q(l1, l2).q > 20) continue;
        return fvhatarF({ tipus: '00', x0, L1, L2 });
      }
      const o = r.sign();
      let D, x1 = x0;
      if (r.chance(0.75)) {
        D = { tip: 'parab', L: [r.pick([1, 1, 1, 2, -1]), r.int(-6, 6)] };
        const gy = -D.L[1] / D.L[0];
        if (Math.abs(gy - x0) < 1 || Math.abs(gy - x0) > 6) continue;
      } else { // SAJÁT: exponenciális nevező (MV-C: 2ˣ − 4), kidolgozott példa nincs rá
        const B = r.pick([2, 3]);
        x1 = B === 2 ? r.pick([1, 2, 3]) : r.pick([1, 2]);
        D = { tip: 'exp', B, e: r.chance(0.8) ? 1 : -1 };
      }
      const N = r.chance(0.5) ? [r.pick([1, 2, 3, -1, -2]), r.int(-7, 7)] : [1, r.int(-5, 5), r.int(-6, 6)];
      const nx = polyErt(N, x1);
      if (!nx || Math.abs(nx) > 12) continue;
      return fvhatarF({ tipus: 'veges', x0: x1, oldal: o, N, D });
    }
  }

  /* =====================================================================================
     (c) VÁZLAT A HATÁRÉRTÉKEKBŐL — SAJÁT: nincs forrás (az anyagban nincs kidolgozott ilyen feladat)
     spec: { ki: [p…], bal: {v}|{s} (x → −∞), jobb: {v}|{s} (x → ∞), pontok: [{p, b, j}] (egyoldali határértékek
             a kizárt helyeken), belso: [{x, v}] (értelmezett hely, ahol a határérték adott) }
     A rajzolt függvény intervallumonként: horgonypontokon át monoton Hermite-ív (Fritsch–Carlson), a végeken
     a határértéket adó „farok” (aszimptotához simuló, pólusba kifutó, végtelenbe tartó).
     ===================================================================================== */
  const TAU = 1.1, KP = 0.8, MN = 0.9, ALAPM = 0.7;
  /** Horgony nélküli intervallum: klasszikus alakok. */
  function zartAlak(a, b, bal, jobb) {
    if (!isFinite(a)) {
      const s = jobb.s;
      if ('v' in bal) return (x) => bal.v + (s * KP) / (b - x);
      return (x) => (s * KP) / (b - x) + bal.s * 0.6 * (b - x);
    }
    if (!isFinite(b)) {
      const s = bal.s;
      if ('v' in jobb) return (x) => jobb.v + (s * KP) / (x - a);
      return (x) => (s * KP) / (x - a) + jobb.s * 0.6 * (x - a);
    }
    return (x) => (bal.s * KP) / (x - a) + (jobb.s * KP) / (b - x);
  }
  function gorbe(a, b, bal, jobb, belso) {
    const nyB = isFinite(a) && 'v' in bal, nyJ = isFinite(b) && 'v' in jobb;
    const H = [];
    if (nyB) H.push([a, bal.v]);
    belso.forEach((p) => H.push([p.x, p.v]));
    if (nyJ) H.push([b, jobb.v]);
    if (!H.length) return zartAlak(a, b, bal, jobb);
    const n = H.length;
    const [x1, y1] = H[0], [xk, yk] = H[n - 1];
    // a farkak iránya (f′ előjele a szélső horgony mellett); null: nyitott vég (lyuk), ott nincs farok
    const dirL = nyB ? null : !isFinite(a) && 'v' in bal ? Math.sign(y1 - bal.v) : -bal.s;
    const dirR = nyJ ? null : !isFinite(b) && 'v' in jobb ? Math.sign(jobb.v - yk) : jobb.s;
    const h = [], Dl = [];
    for (let i = 0; i + 1 < n; i++) { h.push(H[i + 1][0] - H[i][0]); Dl.push((H[i + 1][1] - H[i][1]) / h[i]); }
    const d = new Array(n).fill(0);
    for (let i = 1; i < n - 1; i++) if (Dl[i - 1] * Dl[i] > 0) { const w1 = 2 * h[i] + h[i - 1], w2 = h[i] + 2 * h[i - 1]; d[i] = (w1 + w2) / (w1 / Dl[i - 1] + w2 / Dl[i]); }
    const veg = (dir, sec) => {
      if (dir === null) return sec === undefined ? 0 : sec;
      if (sec === undefined || dir === 0) return dir * ALAPM;
      return Math.sign(sec) === dir ? dir * Math.min(Math.abs(sec), 1.5) : 0;
    };
    if (n === 1) {
      d[0] = dirL === null ? (dirR || 0) * ALAPM : dirR === null ? (dirL || 0) * ALAPM : dirL === dirR ? dirL * ALAPM : 0;
    } else { d[0] = veg(dirL, Dl[0]); d[n - 1] = veg(dirR, Dl[n - 2]); }
    // aszimptotához simuló faroknál a meredekség korlátja
    if (!nyB && !isFinite(a) && 'v' in bal) d[0] = Math.sign(d[0]) * Math.min(Math.abs(d[0]), (0.9 * Math.abs(y1 - bal.v)) / TAU);
    if (!nyJ && !isFinite(b) && 'v' in jobb) d[n - 1] = Math.sign(d[n - 1]) * Math.min(Math.abs(d[n - 1]), (0.9 * Math.abs(jobb.v - yk)) / TAU);
    // Fritsch–Carlson: monoton szakaszok
    for (let i = 0; i + 1 < n; i++) {
      if (Dl[i] === 0) { d[i] = 0; d[i + 1] = 0; continue; }
      const al = d[i] / Dl[i], be = d[i + 1] / Dl[i];
      if (al < 0) d[i] = 0;
      if (be < 0) d[i + 1] = 0;
      const s = al * al + be * be;
      if (s > 9) { const t = 3 / Math.sqrt(s); d[i] = t * al * Dl[i]; d[i + 1] = t * be * Dl[i]; }
    }
    const herm = (x) => {
      let i = 0;
      while (i < n - 2 && x > H[i + 1][0]) i++;
      const [xa, ya] = H[i], [xb, yb] = H[i + 1], hh = xb - xa, t = (x - xa) / hh, t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * ya + (t3 - 2 * t2 + t) * hh * d[i] + (-2 * t3 + 3 * t2) * yb + (t3 - t2) * hh * d[i + 1];
    };
    let farokL = () => NaN, farokR = () => NaN;
    const d0 = d[0], dk = d[n - 1];
    if (!nyB) {
      if (!isFinite(a) && 'v' in bal) {
        const A = bal.v, sg = y1 === A ? 0 : (d0 * TAU) / (y1 - A);
        farokL = (x) => { const t = (x1 - x) / TAU; return A + (y1 - A) * (1 + (1 - sg) * t) * Math.exp(-t); };
      } else if (!isFinite(a)) farokL = (x) => y1 + d0 * (x - x1) + bal.s * MN * (Math.sqrt((x1 - x) ** 2 + 1) - 1);
      else farokL = (x) => y1 + bal.s * KP * (1 / (x - a) - 1 / (x1 - a)) + (d0 + (bal.s * KP) / (x1 - a) ** 2) * (x - x1);
    }
    if (!nyJ) {
      if (!isFinite(b) && 'v' in jobb) {
        const B = jobb.v, sg = yk === B ? 0 : (dk * TAU) / (B - yk);
        farokR = (x) => { const t = (x - xk) / TAU; return B + (yk - B) * (1 + (1 - sg) * t) * Math.exp(-t); };
      } else if (!isFinite(b)) farokR = (x) => yk + dk * (x - xk) + jobb.s * MN * (Math.sqrt((x - xk) ** 2 + 1) - 1);
      else farokR = (x) => yk + jobb.s * KP * (1 / (b - x) - 1 / (b - xk)) + (dk - (jobb.s * KP) / (b - xk) ** 2) * (x - xk);
    }
    return (x) => (x < x1 ? farokL(x) : x > xk ? farokR(x) : n === 1 ? y1 : herm(x));
  }
  function vazlatGorbe(spec) {
    const hat = [-Infinity, ...spec.ki, Infinity];
    const pont = (p) => spec.pontok.find((q) => q.p === p);
    const szak = [];
    for (let i = 0; i + 1 < hat.length; i++) {
      const a = hat[i], b = hat[i + 1];
      const bal = isFinite(a) ? pont(a).j : spec.bal, jobb = isFinite(b) ? pont(b).b : spec.jobb;
      szak.push({ a, b, bal, jobb, f: gorbe(a, b, bal, jobb, spec.belso.filter((q) => q.x > a && q.x < b).sort((p, q) => p.x - q.x)) });
    }
    const f = (x) => { for (const s of szak) if (x > s.a && x < s.b) return s.f(x); return NaN; };
    return { szak, f };
  }
  function vazlatNezet(spec) {
    const xs = [...spec.ki, ...spec.belso.map((q) => q.x)];
    let x0 = Math.min(...xs) - 3.5, x1 = Math.max(...xs) + 3.5;
    if (x1 - x0 < 9) { const m = (x0 + x1) / 2; x0 = m - 4.5; x1 = m + 4.5; }
    const ys = [0];
    if ('v' in spec.bal) ys.push(spec.bal.v);
    if ('v' in spec.jobb) ys.push(spec.jobb.v);
    spec.pontok.forEach((q) => { if ('v' in q.b) ys.push(q.b.v); if ('v' in q.j) ys.push(q.j.v); });
    spec.belso.forEach((q) => ys.push(q.v));
    let y0 = Math.min(...ys) - 2.6, y1 = Math.max(...ys) + 2.6;
    if (y1 - y0 < 7.5) { const m = (y0 + y1) / 2; y0 = m - 3.75; y1 = m + 3.75; }
    return { x: [x0, x1], y: [y0, y1] };
  }
  /** Szép-e a rajz: a pólusoktól és a végtelenbe tartó szélektől távol a görbe az ábrán belül marad, és mutatja a határértéket. */
  function vazlatSzep(spec, gb, nz) {
    const [X0, X1] = nz.x, [Y0, Y1] = nz.y;
    for (const s of gb.szak) {
      const a = Math.max(s.a, X0), b = Math.min(s.b, X1);
      for (let x = a + 0.01; x < b; x += 0.02) {
        if (isFinite(s.a) && 's' in s.bal && x - s.a < 0.45) continue;
        if (isFinite(s.b) && 's' in s.jobb && s.b - x < 0.45) continue;
        if (!isFinite(s.b) && 's' in s.jobb && x > X1 - 2.2) continue;
        if (!isFinite(s.a) && 's' in s.bal && x < X0 + 2.2) continue;
        const y = s.f(x);
        if (!isFinite(y) || y < Y0 + 0.25 || y > Y1 - 0.25) return false;
      }
    }
    // a végtelenbe tartó szélen tényleg kifelé tart, az aszimptotánál közel van hozzá
    const fb = gb.szak[0].f, fj = gb.szak[gb.szak.length - 1].f;
    if ('s' in spec.bal && spec.bal.s * (fb(X0) - fb(X0 + 1)) < 0.4) return false;
    if ('s' in spec.jobb && spec.jobb.s * (fj(X1) - fj(X1 - 1)) < 0.4) return false;
    if ('v' in spec.bal && Math.abs(fb(X0) - spec.bal.v) > 0.6) return false;
    if ('v' in spec.jobb && Math.abs(fj(X1) - spec.jobb.v) > 0.6) return false;
    return true;
  }
  const hatTex = (h) => ('v' in h ? String(h.v) : inf(h.s));
  const ugyanaz = (p, q) => ('v' in p && 'v' in q && p.v === q.v) || ('s' in p && 's' in q && p.s === q.s);
  const dfTex = (ki) => `D_f=\\mathbb{R}\\setminus\\{${ki.join(',\\,')}\\}`;
  /** A feltételek a vizsga sorrendjében: −∞, a helyek balról jobbra, +∞. */
  function feltetelek(spec) {
    const L = [{ x: -Infinity, sor: [`\\lim_{x\\to-\\infty}f(x)=${hatTex(spec.bal)}`] }];
    spec.pontok.forEach((q) => L.push({ x: q.p, q, sor: ugyanaz(q.b, q.j) ? [`${limx(q.p, 0)}f(x)=${hatTex(q.b)}`] : [`${limx(q.p, -1)}f(x)=${hatTex(q.b)}`, `${limx(q.p, 1)}f(x)=${hatTex(q.j)}`] }));
    spec.belso.forEach((q) => L.push({ x: q.x, belso: q, sor: [`${limx(q.x, 0)}f(x)=${q.v}`] }));
    L.push({ x: Infinity, sor: [`\\lim_{x\\to\\infty}f(x)=${hatTex(spec.jobb)}`] });
    return L.sort((p, q) => p.x - q.x);
  }
  function vazlatF(spec) {
    const gb = vazlatGorbe(spec);
    const nz = vazlatNezet(spec);
    const [X0, X1] = nz.x, [Y0, Y1] = nz.y;
    const F = feltetelek(spec);
    // a vizsga szövege (MV-A, B, D): a feltételek egy sorban, vesszővel elválasztva
    const sorok = F.flatMap((c) => c.sor);
    const szoveg = `Egy a $${dfTex(spec.ki)}$ halmazon értelmezett függvényről a következőket tudjuk.<br>${sorok.map((s) => `$\\displaystyle${s}$`).join(', ')}<br>Ábrázoljon egy ilyen tulajdonságokkal rendelkező függvényt!`;
    const szak = (x) => gb.szak.find((s) => x > s.a && x < s.b);
    const darab = (G, from, to, id, delay = 0) => {
      const s = szak((from + to) / 2);
      if (!s) return;
      from = Math.max(from, s.a + 1e-4, X0 - 0.2); to = Math.min(to, s.b - 1e-4, X1 + 0.2);
      if (to > from) G.fn(s.f, { k: 'k1', from, to, id, ms: 700, delay, w: 3.2 });
    };
    const L = [];
    const kiSz = felsor(spec.ki.map((p) => `${az(p)} $${p}$`));
    const dfAbra = (G) => {
      const hat = [X0 - 1, ...spec.ki, X1 + 1];
      for (let i = 0; i + 1 < hat.length; i++) G.vonal(hat[i] + (i ? 0.12 : 0), 0, hat[i + 1] - (i + 2 < hat.length ? 0.12 : 0), 0, { k: 'k3', w: 5, id: 'df' + i, ms: 500, delay: 150 * i });
      spec.ki.forEach((p, i) => G.pont(p, 0, { k: 'k3', ures: true, r: 5, id: 'dfk' + i, delay: 400 }));
    };
    L.push({
      cim: 'Az értelmezési tartomány', graf: nz, alap: () => {}, abra: dfAbra,
      sorok: [{ sz: `$${dfTex(spec.ki)}$: a függvény ${kiSz} helyen nincs értelmezve, ott a grafikon megszakad. Az ábrán ez az $x$ tengelyen kiemelve látszik.` },
        { sz: 'A rajzot a megadott határértékekből rakjuk össze: a többi helyen a függvényt folytonosnak rajzoljuk, az alakját szabadon választhatjuk.' }],
    });
    // végtelenben
    const vsor = [], vAbra = [];
    const elsoKi = spec.ki[0], utolsoKi = spec.ki[spec.ki.length - 1];
    [[-1, spec.bal], [1, spec.jobb]].forEach(([o, h]) => {
      const lim = o < 0 ? '\\lim_{x\\to-\\infty}f(x)' : '\\lim_{x\\to\\infty}f(x)';
      const merre = o < 0 ? 'ha $x$ minden határon túl csökken' : 'ha $x$ minden határon túl nő';
      if ('v' in h) {
        vsor.push({ sz: `$${lim}=${h.v}$: ${merre}, a függvényértékek tetszőlegesen közel kerülnek ${az(h.v)} ${szamHoz(h.v)}. ${h.v === 0 ? `A grafikon ${o < 0 ? 'balra' : 'jobbra'} az $x$ tengelyhez simul: az $y=0$ egyenes vízszintes aszimptota.` : `A grafikon ${o < 0 ? 'balra' : 'jobbra'} az $y=${h.v}$ egyenesbe simul: ez vízszintes aszimptota, szaggatott vonallal rajzoljuk be.`}` });
        vAbra.push((G) => {
          if (o < 0) G.vonal(X0 - 1, h.v, elsoKi, h.v, { dash: true, k: 'g-asz', id: 'hb' }); else G.vonal(utolsoKi, h.v, X1 + 1, h.v, { dash: true, k: 'g-asz', id: 'hj' });
          G.szoveg(o < 0 ? X0 + 0.15 : X1 - 0.15, h.v + (Y1 - Y0) * 0.035, `y = ${szamSz(h.v)}`, { k: 'g-asz', anchor: o < 0 ? 'start' : 'end', id: o < 0 ? 'hbt' : 'hjt' });
        });
      } else {
        vsor.push({ sz: `$${lim}=${inf(h.s)}$: ${merre}, a függvényértékek minden határon túl ${h.s > 0 ? 'nőnek' : 'csökkennek'}. A grafikon ${o < 0 ? 'balra' : 'jobbra'} ${h.s > 0 ? 'felfelé' : 'lefelé'} fut ki az ábrából.` });
      }
      vAbra.push((G) => (o < 0 ? darab(G, X0 - 0.2, X0 + 2.2, 'vb', 300) : darab(G, X1 - 2.2, X1 + 0.2, 'vj', 300)));
    });
    L.push({ cim: 'A végtelenben', sorok: vsor, abra: (G) => vAbra.forEach((f) => f(G)) });
    // a kizárt helyek és a belső pontok, balról jobbra
    F.filter((c) => isFinite(c.x)).forEach((c, i) => {
      if (c.belso) {
        const { x, v } = c.belso;
        L.push({
          cim: `Az $x=${x}$ hely`,
          sorok: [{ sz: `$${limx(x, 0)}f(x)=${v}$, és ${az(x)} ${szamSz(x)} benne van az értelmezési tartományban. Itt folytonosnak rajzoljuk a függvényt, vagyis $f(${x})=${v}$: a grafikon átmegy ${az(x)} $(${x}, ${v})$ ponton.` }],
          abra: (G) => { G.pont(x, v, { k: 'k1', id: 'bp' + i }); darab(G, x - 0.9, x + 0.9, 'bd' + i, 200); },
        });
        return;
      }
      const { p, b, j } = c.q;
      const mondat = [];
      const vegtelenOldal = 's' in b || 's' in j;
      if (ugyanaz(b, j) && 'v' in b) {
        mondat.push(`$${limx(p, 0)}f(x)=${b.v}$: ${az(p)} ${szamHoz(p)} mindkét oldalról közeledve a függvényértékek tetszőlegesen közel kerülnek ${az(b.v)} ${szamHoz(b.v)}. ${az(p) === 'az' ? 'Az' : 'A'} ${szamSz(p)} nincs benne az értelmezési tartományban, ezért a grafikon mindkét oldalról ${az(p)} $(${p}, ${b.v})$ ponthoz fut be, de magát a pontot üres karikával jelöljük.`);
      } else if (ugyanaz(b, j)) {
        mondat.push(`$${limx(p, 0)}f(x)=${inf(b.s)}$: ${az(p)} ${szamHoz(p)} mindkét oldalról közeledve a függvényértékek minden határon túl ${b.s > 0 ? 'nőnek' : 'csökkennek'}. Az $x=${p}$ egyenes függőleges aszimptota, a grafikon mindkét oldalon ${b.s > 0 ? 'felfelé' : 'lefelé'} simul hozzá.`);
      } else {
        const oldal = (h, o) => ('v' in h ? `${o < 0 ? 'balról' : 'jobbról'} ${az(p)} $(${p}, ${h.v})$ ponthoz tart, amelyet üres karikával jelölünk` : `${o < 0 ? 'balról' : 'jobbról'} ${h.s > 0 ? 'felfelé' : 'lefelé'} simul az aszimptotához`);
        mondat.push(`$${limx(p, -1)}f(x)=${hatTex(b)}$ és $${limx(p, 1)}f(x)=${hatTex(j)}$: itt egyáltalán nem mindegy, hogy ${az(p)} ${szamHoz(p)} a bal vagy a jobb oldalról közeledünk. ${vegtelenOldal ? `Az $x=${p}$ egyenes függőleges aszimptota. ` : ''}A grafikon ${'s' in b && 's' in j ? `balról ${b.s > 0 ? 'felfelé' : 'lefelé'}, jobbról ${j.s > 0 ? 'felfelé' : 'lefelé'} simul az aszimptotához` : `${oldal(b, -1)}, ${oldal(j, 1)}`}.`);
      }
      L.push({
        cim: `Az $x=${p}$ hely környezete`,
        sorok: mondat.map((s) => ({ sz: s })),
        abra: (G) => {
          if (vegtelenOldal) G.fugg(p, { id: 'fa' + i });
          [[-1, b], [1, j]].forEach(([o, h]) => {
            if ('v' in h) G.pont(p, h.v, { k: 'k1', ures: true, id: `ly${i}${o}`, delay: 500 });
            darab(G, o < 0 ? p - 1.3 : p + 1e-4, o < 0 ? p - 1e-4 : p + 1.3, `pd${i}${o}`, 250);
          });
        },
      });
    });
    L.push({
      cim: 'A vázlat',
      sorok: [{ sz: 'Végül kössük össze a darabokat folytonos vonallal. A grafikon csak a kizárt helyeken szakad meg.' }],
      abra: (G) => {
        G.torol('df0'); for (let i = 0; i <= spec.ki.length; i++) { G.torol('df' + i); G.torol('dfk' + i); }
        gb.szak.forEach((s, i) => {
          const from = Math.max(s.a + 1e-4, X0 - 0.2), to = Math.min(s.b - 1e-4, X1 + 0.2);
          G.fn(s.f, { k: 'k1', from, to, id: 'f' + i, ms: 1400, delay: 350 * i, w: 3.2 });
        });
      },
      megj: 'Ez csak egy a sok jó megoldás közül: minden olyan grafikon helyes, amelyre a megadott határértékek teljesülnek, és amely csak a kizárt helyeken szakad meg.',
    });
    return {
      cim: 'Ábrázoljon egy ilyen függvényt!',
      szoveg,
      valaszok: [],
      tipp: 'Először rajzolja be szaggatott vonallal az aszimptotákat, aztán a határértékek mellé a görbedarabokat, végül kösse össze őket!',
      lepesek: L,
      csalad: `${spec.ki.length} kizárt hely${spec.belso.length ? ', belső pont' : ''}`,
      ell: { tipus: 'vazlat', spec, f: gb.f, szak: gb.szak, nezet: nz },
    };
  }

  function genVazlat(r) {
    for (let t = 0; ; t++) {
      if (t > 20000) throw new Error('a generátor nem talált jó feladatot');
      const ki = r.chance(0.6) ? (() => { const p = r.int(-4, 1); return [p, p + r.int(3, 5)]; })() : [r.int(-3, 4)];
      const tipus = () => {
        const t = r.pick(['lyuk', 'polus', 'polus', 'vegyes']);
        if (t === 'lyuk') { const v = r.int(-3, 3); return { b: { v }, j: { v } }; }
        if (t === 'polus') return { b: { s: r.sign() }, j: { s: r.sign() } };
        const v = { v: r.int(-3, 3) }, s = { s: r.sign() };
        return r.chance(0.5) ? { b: v, j: s } : { b: s, j: v };
      };
      const pontok = ki.map((p) => ({ p, ...tipus() }));
      if (!pontok.some((q) => 's' in q.b || 's' in q.j)) continue; // legyen függőleges aszimptota
      if (pontok.filter((q) => 'v' in q.b && 'v' in q.j).length > 1) continue;
      const veg = () => (r.chance(0.65) ? { v: r.int(-3, 3) } : { s: r.sign() });
      const bal = veg(), jobb = veg();
      if (!('v' in bal) && !('v' in jobb)) continue; // legyen vízszintes aszimptota
      const belso = [];
      if (r.chance(0.4)) {
        const x = r.int(Math.min(...ki) - 2, Math.max(...ki) + 2);
        if (ki.every((p) => Math.abs(p - x) >= 2)) belso.push({ x, v: r.int(-3, 3) });
      }
      const spec = { ki, pontok, bal, jobb, belso };
      // a vízszintes aszimptota és a szomszédos véges érték ne essen egybe (lapos lenne a rajz)
      const gb = vazlatGorbe(spec);
      const elso = gb.szak[0], utolso = gb.szak[gb.szak.length - 1];
      const horgony = (s, bal) => { const H = [...('v' in s.bal && isFinite(s.a) ? [s.bal.v] : []), ...spec.belso.filter((q) => q.x > s.a && q.x < s.b).map((q) => q.v), ...('v' in s.jobb && isFinite(s.b) ? [s.jobb.v] : [])]; return bal ? H[0] : H[H.length - 1]; };
      if ('v' in bal && horgony(elso, true) === bal.v) continue;
      if ('v' in jobb && horgony(utolso, false) === jobb.v) continue;
      if (!vazlatSzep(spec, gb, vazlatNezet(spec))) continue;
      return vazlatF(spec);
    }
  }

  /* ---------- Típusok ---------- */
  MAT.tipus({ id: 'sorozat', vf: 2, resz: 'a', nev: 'Sorozat határértéke', rovid: 'Polinom, gyök, exponenciális tört', het: 7, pont: 5,
    leiras: 'A nevező leggyorsabban növekvő tagjával egyszerűsítünk, majd a részek határértékéből jön az eredmény.', gen: genSorozat });
  MAT.tipus({ id: 'fvhatar', vf: 2, resz: 'b', nev: 'Függvény határértéke', rovid: '0/0 szorzattá bontással, véges/0 egyoldalról', het: 7, pont: 5,
    leiras: 'Behelyettesítés, a típus felismerése; 0/0-nál szorzattá bontás, véges/0-nál a nevező előjele az ábráról.', gen: genFv });
  MAT.tipus({ id: 'vazlat', vf: 2, resz: 'c', nev: 'Vázlat határértékekből', rovid: 'Aszimptoták, egyoldali határértékek, lyuk', het: 7, pont: 4,
    leiras: 'Megadott határértékekhez függvényvázlat: aszimptoták, a görbe darabjai, végül az összekötés.', gen: genVazlat });

  /* ---------- Mintavizsgák, 2. feladat ---------- */
  /** A részek egy feladatban (mint az 1. feladat mintái): csoportfej, a részek saját ábranézete az első lépésükön. */
  function osszetett(pont, reszek) {
    return {
      szoveg: reszek.map(([b, F]) => `<p><b>(${b})</b> ${F.szoveg}</p>`).join(''),
      valaszok: reszek.flatMap(([b, F]) => F.valaszok.map((v) => ({ ...v, nev: `\\text{(${b})}\\ ${v.nev}` }))),
      lepesek: reszek.flatMap(([b, F]) => F.lepesek.map((l) => ({ ...l, csoport: `(${b})` }))),
      pont,
      tipp: reszek.map(([b, F]) => `<b>(${b})</b> ${F.tipp}`).join('<br>'),
      csalad: 'minta',
      ell: reszek.map(([, F]) => F.ell),
    };
  }
  const E = (s, B, al, be) => ({ s, B, al, be });
  const K = (s, c) => ({ s, c });
  const G1 = (...g) => ({ t: 'g', c: Q(1), g: g.map(([c, k]) => ({ c: Q(c), k })) });

  MAT.minta['A2'] = () => osszetett(14, [
    ['a', sorozatF({ tipus: 'exp', sz: [E(1, 2, 2, 3), K(-1, 5)], nv: [E(1, 3, 1, -1), E(-1, 4, 1, 2)] }, true)],
    ['b', fvhatarF({ tipus: 'veges', x0: 1, oldal: -1, N: [1, 3, -2], D: { tip: 'parab', L: [1, 4] } }, true)],
    ['c', vazlatF({ ki: [-1, 2], bal: { v: 2 }, jobb: { s: 1 }, belso: [],
      pontok: [{ p: -1, b: { v: 1 }, j: { v: 1 } }, { p: 2, b: { s: -1 }, j: { s: 1 } }] })],
  ]);
  MAT.minta['B2'] = () => osszetett(14, [
    ['a', sorozatF({ tipus: 'pg', sz: [G1([2, 3], [4, 1], [-1, 0])], nv: [P(7, 1), P(10, 0)] }, true)],
    ['b', fvhatarF({ tipus: '00', x0: 1, L1: [1, -2], L2: [1, 4] }, true)],
    ['c', vazlatF({ ki: [-1], bal: { v: -2 }, jobb: { s: -1 }, belso: [{ x: 2, v: 1 }],
      pontok: [{ p: -1, b: { s: 1 }, j: { v: 0 } }] })],
  ]);
  MAT.minta['C2'] = () => osszetett(13, [
    ['a', sorozatF({ tipus: 'pg', sz: [P(1, 0), P(-3, 1)], nv: [P(2, 2), G1([1, 2], [1, 0])] }, true)],
    ['b', fvhatarF({ tipus: 'veges', x0: 2, oldal: -1, N: [3, -5], D: { tip: 'exp', B: 2, e: 1 } }, true)],
  ]);
  MAT.minta['D2'] = () => osszetett(14, [
    ['a', sorozatF({ tipus: 'exp', sz: [E(1, 3, 1, 2), K(-1, 2)], nv: [E(1, 2, 1, 0), E(1, 4, 1, -1)] }, true)],
    ['b', fvhatarF({ tipus: '00', x0: 1, L1: [1, 3], L2: [1, 5] }, true)],
    ['c', vazlatF({ ki: [5], bal: { v: 2 }, jobb: { v: 0 }, belso: [{ x: 3, v: 0 }],
      pontok: [{ p: 5, b: { s: -1 }, j: { s: 1 } }] })],
  ]);

  /** Építők más részeknek / teszteknek. */
  MAT.hatarertek = { sorozatF, fvhatarF, vazlatF };
})();
