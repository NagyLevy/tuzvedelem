/* 4. feladat: függvényvizsgálat — monotonitás és szélsőérték (a konvexitás a konvex.js-ben, ugyanezzel a motorral).
   A menet és a mondatok Lukács Antal gyakorlatmegoldásait követik:
   [GYFM 5–7] értelmezési tartomány → derivált → f'(x) = 0 → előjel próbahelyekkel → teljes táblázat → a szélsőérték értéke,
   [L8 39–40] tört / szorzat előjele tényezőnként („Ha x < −1, akkor …”).
   A képletek kézzel írt TeX-ek; a motor (vizsgal) minden kiírt deriváltat, zérushelyet, előjelet és értéket számszerűen ellenőriz. */
(function () {
  'use strict';
  const { M, MAT, SEG } = window;
  const Q = M.Q;
  const sz = SEG.sz;

  /* ---------- Kiírás ---------- */
  const xh = (n) => (n === 1 ? 'x' : `x^{${n}}`);
  const eh = (m) => (m === 1 ? 'e' : `e^{${m}}`);
  /** e^{kx} TeX-ben és beírható alakban */
  const ekT = (k) => `e^{${SEG.egyh(k)}x}`;
  const ekS = (k) => `e^(${k}*x)`;
  /** Nevezetes pont: kiírt alak, beírható alak, érték. */
  const P = (T, S) => ({ T, S, v: SEG.fv(S)(0) });
  const pq = (q) => ({ T: SEG.tiz(q), S: SEG.qs(q), v: Q.val(q), q: Q.of(q) });
  /** Szám hatvány alapjaként vagy szorzótényezőként: 2, (-3), (0.5), \left(\frac{2}{3}\right) */
  function alap(q, tort = true) {
    q = Q.of(q);
    const t = SEG.tiz(q);
    if (q.q === 1 && q.p >= 0) return t;
    if (t.includes('\\frac')) return `\\left(${t}\\right)`;
    return q.p < 0 || tort ? `(${t})` : t;
  }
  const hatv = (q, n) => (n === 1 ? alap(q, false) : `${alap(q)}^{${n}}`);
  /** q·e^m, ahogy a tanár írja: -\frac{27}{e^3}, \frac{e^2}{4}, e^2 */
  function eAlak(q, m) {
    q = Q.of(q);
    if (q.p === 0) return { T: '0', S: '0' };
    if (m === 0) return { T: SEG.qt(q), S: SEG.qs(q) };
    const neg = q.p < 0 ? '-' : '', p = Math.abs(q.p);
    let T;
    if (m > 0) { const s = p === 1 ? eh(m) : `${p}${eh(m)}`; T = q.q === 1 ? neg + s : `${neg}\\frac{${s}}{${q.q}}`; }
    else T = `${neg}\\frac{${p}}{${q.q === 1 ? eh(-m) : `${q.q}${eh(-m)}`}}`;
    return { T, S: q.p === 1 && q.q === 1 ? `e^(${m})` : `${SEG.qs(q)}*e^(${m})` };
  }
  /** A k·z kitevő kiírva (z behelyettesítve): -2 \cdot (-1), 3, -2 */
  function kitevo(k, z) {
    z = Q.of(z);
    if (k === 1) return SEG.tiz(z);
    if (k === -1) return z.p === 0 ? '0' : `-${alap(z, false)}`;
    return `${k} \\cdot ${alap(z, false)}`;
  }
  const egyedi = (l) => l.filter((t, i) => !i || t !== l[i - 1]);
  /** „a $(-3, 0)$ és $(0, \infty)$” — névelő csak az első előtt */
  const ivNev = (l) => SEG.felsorol(l.map((v, i) => (i ? `$${v.T}$` : SEG.nv(v.T))));

  const TIPP = {
    mon: 'Egy függvény növekedését, illetve csökkenését az első derivált előjeléből tudjuk vizsgálni.',
    konv: 'A konvexitás vizsgálatánál ugyanúgy járhatunk el, mint a növekedés és csökkenés vizsgálatánál, azonban ilyenkor a második derivált előjelével kell foglalkoznunk.',
  };

  /* ---------- Az előjelvizsgálat sorai ---------- */
  /** [GYFM 5] próbahely: „-1 ∈ (-∞, 0):  f'(-1) = … = -4 < 0 ⇒ a függvény itt csökken” */
  function helySor(c, i, t, lanc, ert) {
    const v = c.iv[i], d = c.D(t.v);
    if ((v.a && t.v <= v.a.v) || (v.b && t.v >= v.b.v) || Math.sign(d) !== v.jel) throw new Error('helySor: rossz próbahely');
    if (ert !== undefined) SEG.egyenlo(d, ert, 'helySor');
    return `${t.T} \\in ${v.T}:\\quad ${c.dn}(${t.T}) = ${lanc.join(' = ')} ${v.jel < 0 ? '<' : '>'} 0 \\;\\Rightarrow\\; \\text{a függvény itt ${c.szo(v.jel)}}`;
  }
  /** [L8 39] két tényező (számláló és nevező) előjele: „Ha x < -1, akkor a számláló, azaz 2x negatív, és …” */
  function haKet(c, A, B) {
    const n = (s) => (s < 0 ? 'negatív' : 'pozitív');
    return c.iv.map((v, i) => {
      const sa = Math.sign(A.f(v.t)), sb = Math.sign(B.f(v.t));
      if (sa * sb !== v.jel) throw new Error('haKet: az előjel nem egyezik');
      const an = !i && A.szerep ? `${A.szerep}, azaz $${A.T}$` : `$${A.T}$`, bn = !i && B.szerep ? `${B.szerep}, azaz $${B.T}$` : `$${B.T}$`;
      const eleje = sa !== sb ? `${an} ${n(sa)}, de ${bn} ${n(sb)}` : `${an}${i ? ' is' : ''} ${n(sa)}, és ${bn} is ${n(sb)}`;
      const j = n(v.jel), ige = c.szo(v.jel);
      const vege = [
        `így ${c.dNev} ekkor ${j}. Ebben az esetben tehát ${ige} a függvény.`,
        `így ${j} lesz ${c.dNev}. A függvény tehát ekkor ${ige}.`,
        `azaz ${j} lesz ${c.dNev}. Ebből következően itt ${ige} a függvény.`,
      ][i % 3];
      return sz(`Ha $${v.felt}$, akkor ${eleje}, ${vege}`);
    });
  }
  /** [L9 6] egyetlen tényező dönt: „Ha x < -0.5, akkor 1 + 2x < 0, így a második derivált negatív, …” */
  function haEgy(c, g) {
    const u = c.iv.length - 1;
    return c.iv.map((v, i) => {
      if (Math.sign(g.f(v.t)) !== v.jel) throw new Error('haEgy: az előjel nem egyezik');
      const rel = `$${g.T} ${v.jel < 0 ? '<' : '>'} 0$`, ige = c.szo(v.jel), ism = i > 0 && c.iv[i - 1].jel === v.jel;
      if (!i) return sz(`Ha $${v.felt}$, akkor ${rel}, így ${c.dNev} ${v.jel < 0 ? 'negatív' : 'pozitív'}, s ebből következően itt ${ige} a függvény.`);
      if (i < u) return sz(`Ha $${v.felt}$, akkor ${rel}${ism ? ' ismét' : ''}, s ezért itt ${ism ? 'is ' : ''}${ige} a függvény.`);
      return sz(`Ha pedig $${v.felt}$, akkor ${rel}${ism ? ' ismét' : ''}, így itt ${ism ? 'is ' : ''}${ige} a függvény.`);
    });
  }
  /** [GYFM 6] „Ez a (-∞, -3) intervallumban negatív, a (-3, 0) és (0, ∞) intervallumokban pozitív.” */
  function osszefoglal(c, g) {
    c.iv.forEach((v) => { if (Math.sign(g.f(v.t)) !== v.jel) throw new Error('osszefoglal: az előjel nem egyezik'); });
    const cs = (j) => { const l = c.iv.filter((v) => v.jel === j); return l.length ? `${ivNev(l)} ${l.length > 1 ? 'intervallumokban' : 'intervallumban'} ${j < 0 ? 'negatív' : 'pozitív'}` : ''; };
    const e = c.iv[0].jel;
    return `Ez ${[cs(e), cs(-e)].filter(Boolean).join(', ')}.`;
  }
  /** [GYFM 6f] „(-∞, 0):  x < 0 és 2 - 2x > 0 ⇒ f' < 0 ⇒ a függvény itt csökken” */
  function tenyezoSor(c, i, A, B) {
    const v = c.iv[i], sa = Math.sign(A.f(v.t)), sb = Math.sign(B.f(v.t)), r = (s) => (s < 0 ? '<' : '>');
    if (sa * sb !== v.jel) throw new Error('tenyezoSor: az előjel nem egyezik');
    return `${v.T}:\\quad ${A.T} ${r(sa)} 0 \\text{ és } ${B.T} ${r(sb)} 0 \\;\\Rightarrow\\; ${c.dn} ${r(v.jel)} 0 \\;\\Rightarrow\\; \\text{a függvény itt ${c.szo(v.jel)}}`;
  }

  /* ---------- A motor ----------
     o: { mod: 'mon' | 'konv', csalad, fT, fS, Df: { sorok, T, szak: [P], bal?: P }, der: [lépés], d1S, d2S?,
          nulla: { sorok, z: [P] }, elojel: { bev: HTML | (c) => HTML, sorok: (c) => sorok, mondatos?, tablaSz? },
          ertek: (P) => { sor, T, S }, koord? } */
  function vizsgal(o) {
    const konv = o.mod === 'konv';
    const f = SEG.fv(o.fS), d1 = SEG.fv(o.d1S), d2 = konv ? SEG.fv(o.d2S) : null, D = konv ? d2 : d1;
    const dn = konv ? "f''" : "f'", dNev = konv ? 'a második derivált' : 'a derivált';
    const szo = (j) => (konv ? (j > 0 ? 'konvex' : 'konkáv') : j > 0 ? 'nő' : 'csökken');
    const szak = o.Df.szak || [], bal = o.Df.bal || null;
    const hat = [...szak.map((p) => ({ ...p, szak: true })), ...o.nulla.z.map((p) => ({ ...p, szak: false }))].sort((p, q) => p.v - q.v);
    if (!hat.length) throw new Error('vizsgal: nincs határpont');
    const zs = hat.filter((p) => !p.szak);

    // intervallumok, a derivált előjele két belső pontban
    const iv = [];
    for (let i = 0; i <= hat.length; i++) {
      const a = i ? hat[i - 1] : bal, b = i < hat.length ? hat[i] : null;
      const t = a && b ? [a.v + (b.v - a.v) / 3, a.v + (2 * (b.v - a.v)) / 3] : a ? [a.v + 1, a.v + 3] : [b.v - 1, b.v - 3];
      const j = t.map((x) => Math.sign(D(x)));
      if (!j[0] || j[0] !== j[1]) throw new Error(`vizsgal (${o.csalad}): bizonytalan előjel a(z) ${i}. intervallumon`);
      iv.push({
        a, b, t: t[0], jel: j[0],
        T: `(${a ? a.T : '-\\infty'}, ${b ? b.T : '\\infty'})`, S: `(${a ? a.S : '-inf'}, ${b ? b.S : 'inf'})`,
        felt: a && b ? `${a.T} < x < ${b.T}` : a ? `${a.T} < x` : `x < ${b.T}`,
      });
    }
    hat.forEach((p, i) => {
      const l = iv[i].jel, r = iv[i + 1].jel;
      p.valt = l !== r;
      p.fajta = p.szak ? 'x' : !p.valt ? 'nincs' : konv ? 'infl' : l < 0 ? 'min' : 'max';
    });

    // önellenőrzés
    const proba = iv.map((v) => v.t);
    SEG.derivOk(f, d1, proba, `${o.csalad} f'`);
    if (konv) SEG.derivOk(d1, d2, proba, `${o.csalad} f''`);
    for (const z of zs) {
      if (!(Math.abs(D(z.v)) < 1e-8 * Math.max(1, Math.abs(D(z.v + 0.1))))) throw new Error(`vizsgal (${o.csalad}): ${z.S} nem zérushely`);
      if (!isFinite(f(z.v))) throw new Error(`vizsgal (${o.csalad}): a zérushely nincs az értelmezési tartományban`);
    }
    const kul = zs.filter((p) => p.fajta !== 'nincs');
    for (const p of kul) {
      p.e = o.ertek(p);
      p.y = f(p.v);
      SEG.egyenlo(SEG.fv(p.e.S)(0), p.y, `${o.csalad} f(${p.S})`);
    }
    const c = { iv, hat, zs, f, d1, d2, D, dn, dNev, szo, mod: o.mod };

    /* --- lépések --- */
    const L = [];
    const s1 = { cim: 'Az értelmezési tartomány', miert: TIPP[o.mod], sorok: o.Df.sorok, chip: o.Df.T };
    if (szak.length) s1.abra = (G) => szak.forEach((p, i) => G.fugg(p.v, { id: 'sz' + i }));
    L.push(s1, ...o.der);

    L.push({
      cim: `Az $${dn}(x) = 0$ egyenlet`, sorok: o.nulla.sorok,
      chip: zs.length === 1 ? `x = ${zs[0].T}` : zs.map((z, i) => `x_${i + 1} = ${z.T}`).join(',\\; '),
      abra: (G) => zs.forEach((z, i) => G.fugg(z.v, { k: 'k2', id: 'z' + i })),
    });

    let bonto;
    if (szak.length) {
      const s = `${SEG.nv('x = ' + szak[0].T)} szakadási hely`;
      bonto = zs.length === 1 ? `${s}, és ${dNev} $x = ${zs[0].T}$ zérushelye bontja` : `${s}, és ${dNev} zérushelyei bontják`;
    } else bonto = zs.length === 1 ? `${dNev} zérushelye bontja` : `${dNev} zérushelyei bontják`;
    const bev = typeof o.elojel.bev === 'function' ? o.elojel.bev(c) : o.elojel.bev;
    const eSorok = [
      sz(`Készítsük el a ${konv ? 'konvexitási' : 'monotonitási'} táblázatot. Az értelmezési tartományt ${bonto} részekre, így a vizsgálandó intervallumok: ${SEG.felsorol(iv.map((v) => `$${v.T}$`))}. ${bev}`),
      ...o.elojel.sorok(c),
    ];
    if (o.elojel.mondatos && kul.length) {
      if (!konv) {
        for (const p of kul) {
          eSorok.push(sz(`${SEG.nv('x = ' + p.T, true)} helyen a derivált előjele megváltozik, így itt szélsőértéke van a függvénynek. Mivel a derivált ${p.fajta === 'min' ? 'negatívból pozitívba' : 'pozitívból negatívba'} megy át ezen a helyen, így itt lokális ${p.fajta === 'min' ? 'minimuma' : 'maximuma'} van a függvénynek.`));
        }
      } else if (kul.length === 1) eSorok.push(sz(`${SEG.nv('x = ' + kul[0].T, true)} helyen előjelet vált a második derivált, így ezen a helyen inflexiós pontja van a függvénynek.`));
      else eSorok.push(sz(`${SEG.felsorol(kul.map((p, i) => SEG.nv('x = ' + p.T, !i)))} helyen előjelet vált a második derivált, így ezeken a helyeken inflexiós pontja van a függvénynek.`));
    }
    L.push({ cim: konv ? 'A második derivált előjele' : 'A derivált előjele', sorok: eSorok });

    // a teljes táblázat
    const CELLA = { min: '\\text{lok. min.}', max: '\\text{lok. max.}', infl: '\\text{infl. p.}', nincs: konv ? '\\text{nincs IP}' : '\\text{nincs SZÉ}', x: 'x' };
    const fej = [''], c1 = [], c2 = [];
    iv.forEach((v, i) => {
      fej.push(v.felt); c1.push(v.jel > 0 ? '+' : '-'); c2.push(konv ? (v.jel > 0 ? 'cx' : 'cv') : v.jel > 0 ? 'fel' : 'le');
      if (i < hat.length) { const p = hat[i]; fej.push(`x = ${p.T}`); c1.push(p.szak ? 'x' : '0'); c2.push(CELLA[p.fajta]); }
    });
    const e0 = iv[0].jel;
    const cs = (j) => { const l = iv.filter((v) => v.jel === j); return l.length ? `${ivNev(l)} ${l.length > 1 ? 'intervallumokon' : 'intervallumon'}` : ''; };
    let megj = `A táblázatból látható, hogy a függvény ${cs(e0)} ${szo(e0)}${cs(-e0) ? `, ${cs(-e0)} pedig ${szo(-e0)}` : ''}.`;
    const KNEV = { min: 'lokális minimuma', max: 'lokális maximuma' };
    if (!kul.length) megj += konv ? ' Inflexiós pontja nincs.' : ' Szélsőértéke nincs.'; // SAJÁT: nincs forrás
    else if (konv) megj += ` ${SEG.felsorol(kul.map((p, i) => SEG.nv('x = ' + p.T, !i)))} helyen inflexiós pontja van.`;
    else megj += ' ' + kul.map((p, i) => `${SEG.nv('x = ' + p.T, !i)} helyen ${i && i === kul.length - 1 ? 'pedig ' : ''}${KNEV[p.fajta]}`).join(', ') + ' van.';
    for (const p of hat) {
      // SAJÁT: nincs forrás (előjelet nem váltó zérushely)
      if (!p.szak && p.fajta === 'nincs') megj += ` ${SEG.nv('x = ' + p.T, true)} helyen ${dNev} előjele nem változik meg, ezért itt nincs ${konv ? 'inflexiós pont' : 'szélsőérték'}.`;
      // [L8 30]
      if (p.szak && p.valt) megj += ` Bár ${SEG.nv('x = ' + p.T)} helyen megváltozik ${dNev} előjele, ez mégsem ${konv ? 'inflexiós pont' : 'szélsőérték'}, hiszen itt a függvény nincs értelmezve.`;
    }
    const tSz = o.elojel.tablaSz || (o.elojel.mondatos ? (konv ? 'Töltsük ki a teljes táblázatot.' : 'Készítsük el a teljes táblázatot.') : konv ? 'Töltsük ki most a teljes táblázatot.' : 'Töltsük ki egyből a teljes táblázatot.');
    L.push({ cim: 'A teljes táblázat', sorok: [sz(tSz)], tabla: { fej, sorok: [{ nev: dn, c: c1 }, { nev: 'f', c: c2 }] }, megj });

    // a szélsőérték értéke / az inflexiós pont második koordinátája
    const sorai = (p) => [].concat(p.e.sor);
    const abra = (G) => kul.forEach((p, i) => G.pont(p.v, p.y, { k: 'k2', cimke: { min: 'min', max: 'max', infl: 'IP' }[p.fajta], id: 'e' + i }));
    const ENEV = { min: 'minimum', max: 'maximum' };
    if (!konv && kul.length === 1) {
      const p = kul[0], n = ENEV[p.fajta];
      L.push({
        cim: `A lokális ${n} értéke`,
        sorok: [
          sz(o.elojel.mondatos
            ? 'Már csak egyetlen feladatunk van, megadni a szélsőérték nagyságát. Helyettesítsük be a függvénybe azt a helyet, ahol szélsőértéke van.'
            : `A ${n} értékét megkapjuk, ha a függvénybe ${SEG.nv('x = ' + p.T)} értéket helyettesítjük.`),
          ...sorai(p), sz(`A lokális ${n} értéke tehát $${p.e.T}$.`),
        ],
        chip: `f(${p.T}) = ${p.e.T}`, abra,
      });
    } else if (!konv && kul.length > 1) {
      const s = [sz(`Határozzuk meg a ${ENEV[kul[0].fajta]} és ${ENEV[kul[1].fajta]} értékét is.`)];
      for (const p of kul) s.push(sz(`A lokális ${ENEV[p.fajta]} értéke:`), ...sorai(p));
      L.push({ cim: 'A szélsőértékek', sorok: s, chip: kul.map((p) => `f(${p.T}) = ${p.e.T}`).join(',\\; '), abra });
    } else if (konv && kul.length) {
      const tobb = kul.length > 1, pt = kul.map((p) => `$(${p.T}, ${p.e.T})$`);
      L.push({
        cim: tobb ? 'Az inflexiós pontok' : 'Az inflexiós pont',
        sorok: [
          sz(`Határozzuk meg az inflexiós ${tobb ? 'pontok' : 'pont'} második koordinátáját. Helyettesítsük a függvénybe ${SEG.felsorol(kul.map((p) => SEG.nv('x = ' + p.T)))} értéket.`),
          ...kul.flatMap(sorai),
          sz(`Az inflexiós ${tobb ? 'pontok' : 'pont'} koordinátái tehát: ${SEG.felsorol(pt)}.`),
        ],
        abra,
      });
    }

    /* --- válaszok --- */
    const runs = [];
    let cur = null;
    iv.forEach((v, i) => {
      if (cur && !hat[i - 1].szak && cur.jel === v.jel) cur.b = v.b;
      else { cur = { a: v.a, b: v.b, jel: v.jel }; runs.push(cur); }
    });
    const laza = zs.map((z) => z.v);
    const hz = (j) => {
      const l = runs.filter((r) => r.jel === j);
      return {
        helyes: { iv: l.map((r) => ({ a: r.a ? r.a.v : -Infinity, b: r.b ? r.b.v : Infinity, ac: false, bc: false })), ki: [] },
        be: l.length ? l.map((r) => `(${r.a ? r.a.S : '-inf'}, ${r.b ? r.b.S : 'inf'})`).join(' U ') : 'nincs',
        tex: l.length ? l.map((r) => `(${r.a ? r.a.T : '-\\infty'}, ${r.b ? r.b.T : '\\infty'})`).join(' \\cup ') : '\\text{nincs}',
      };
    };
    const A = hz(1), B = hz(-1);
    const halmaz = (nev, h, masik) => ({ tipus: 'halmaz', nev, helyes: h.helyes, laza, be: h.be, tex: h.tex, rossz: masik.be === h.be ? [] : [masik.be] });
    const pont = (nev, l) => ({
      tipus: 'pontok', nev, helyes: l.map((p) => [p.v, p.y]),
      be: l.length ? l.map((p) => `(${p.S}; ${p.e.S})`).join('; ') : 'nincs',
      tex: l.length ? l.map((p) => `(${p.T}, ${p.e.T})`).join(',\\ ') : '\\text{nincs}',
      rossz: l.length ? ['nincs'] : ['(0; 1)'],
    });
    const valaszok = konv
      ? [halmaz('\\text{Konvex:}', A, B), halmaz('\\text{Konkáv:}', B, A)]
      : [halmaz('\\text{Nő:}', A, B), halmaz('\\text{Csökken:}', B, A)];
    if (!konv) valaszok.push(pont('\\text{Lokális minimum:}', kul.filter((p) => p.fajta === 'min')), pont('\\text{Lokális maximum:}', kul.filter((p) => p.fajta === 'max')));
    else if (o.koord) valaszok.push(pont('\\text{Inflexiós pont(ok):}', kul));
    else {
      valaszok.push({
        tipus: 'lista', nev: '\\text{Inflexiós hely(ek):}', helyes: kul.map((p) => p.v),
        be: kul.length ? kul.map((p) => p.S).join('; ') : 'nincs',
        tex: kul.length ? kul.map((p) => `x = ${p.T}`).join(',\\ ') : '\\text{nincs}',
        rossz: kul.length ? ['nincs'] : ['0'],
      });
    }

    /* --- ábra --- */
    const xs = hat.map((p) => p.v).concat(bal ? [bal.v] : []), lo = Math.min(...xs), hi = Math.max(...xs), pad = Math.max(2, 0.6 * (hi - lo));
    const graf = MAT.nezet([f], bal ? bal.v - 0.5 : lo - pad, hi + pad);
    for (const p of kul) {
      const r = graf.y[1] - graf.y[0];
      if (p.y > graf.y[1] - 0.1 * r && p.y < graf.y[1] + r) graf.y[1] = p.y + 0.15 * r;
      if (p.y < graf.y[0] + 0.1 * r && p.y > graf.y[0] - r) graf.y[0] = p.y - 0.15 * r;
    }

    const disp = o.fT.includes('\\frac') ? '\\displaystyle ' : '';
    return {
      szoveg: konv
        ? `Vizsgálja meg konvexitás szempontjából az $${disp}f(x)=${o.fT}$ függvényt!${o.koord ? ' Adja meg az inflexiós pont(ok) koordinátáit is!' : ''}`
        : `Vizsgálja meg monotonitás és szélsőérték szempontjából az $${disp}f(x)=${o.fT}$ függvényt!`,
      valaszok, tipp: TIPP[o.mod], lepesek: L, graf,
      alap: (G) => G.fn(f, { k: 'k1' }),
      csalad: o.csalad,
      param: { tipus: 'vizsg', mod: o.mod, fS: o.fS, d1S: o.d1S, d2S: o.d2S, hatarok: xs, proba },
    };
  }

  /* ---------- Közös építők (a konvex.js is használja) ---------- */
  const DF_NULLA = () => ({
    sorok: [sz('Mivel ki kell kötnünk, hogy a nevező nem lehet $0$, ezért $D_f = \\mathbb{R} \\setminus \\{0\\}$.')],
    T: 'D_f = \\mathbb{R} \\setminus \\{0\\}', szak: [pq(0)],
  });
  const DF_R = () => ({ sorok: [sz('Nem kell kikötnünk semmit, ezért $D_f = \\mathbb{R}$.')], T: 'D_f = \\mathbb{R}', szak: [] });

  /** [GYFM 5] f = x² + c/x: a derivált negatív kitevős alakban. */
  function x2cx(c) {
    const a = Math.abs(c), j = c < 0 ? '-' : '+', dj = c < 0 ? '+' : '-';
    const fT = `x^2 ${j} \\frac{${a}}{x}`, fS = `x^2 ${j} ${a}/x`;
    const hT = SEG.osszeg([[1, 'x^2'], [c, 'x^{-1}', true]]);
    const d1N = SEG.osszeg([[2, 'x'], [-c, 'x^{-2}', true]]);
    return {
      c, fT, fS, d1N, d1T: `2x ${dj} \\frac{${a}}{x^2}`, d1S: `2*x ${dj} ${a}/x^2`, Df: DF_NULLA(),
      der: {
        cim: 'A derivált',
        sorok: [sz('Deriváljuk a függvényt.'), `f'(x) = \\left(${fT}\\right)' = \\left(${hT}\\right)' =`, `= 2x ${j} ${a === 1 ? '' : `${a} \\cdot `}(-1) \\cdot x^{-2} = ${d1N}`],
        chip: `f'(x) = ${d1N}`,
      },
    };
  }

  /** [GYFM 7] f = ln x / xⁿ: hányadosszabály. */
  function lnxDer(n) {
    const xn = xh(n), fT = `\\frac{\\ln x}{${xn}}`, fS = n === 1 ? 'ln(x)/x' : `ln(x)/x^${n}`;
    const nl = n === 1 ? '\\ln x' : `${n}\\ln x`;
    const d1T = `\\frac{1 - ${nl}}{${xh(n + 1)}}`, d1S = `(1 - ${n}*ln(x))/x^${n + 1}`;
    const sorok = [sz('Deriváljuk a függvényt. Alkalmazzuk a törtekre vonatkozó deriválási szabályt.')];
    if (n === 1) {
      sorok.push(`f'(x) = \\left(${fT}\\right)' = \\frac{(\\ln x)' \\cdot x - \\ln x \\cdot (x)'}{x^2} =`, `= \\frac{\\frac{1}{x} \\cdot x - \\ln x \\cdot 1}{x^2} = ${d1T}`);
    } else {
      const xm = xh(n - 1);
      sorok.push(
        `f'(x) = \\left(${fT}\\right)' = \\frac{(\\ln x)' \\cdot ${xn} - \\ln x \\cdot (${xn})'}{(${xn})^2} =`,
        `= \\frac{\\frac{1}{x} \\cdot ${xn} - \\ln x \\cdot ${n}${xm}}{x^{${2 * n}}} = \\frac{${xm} - ${n}${xm}\\ln x}{x^{${2 * n}}}`,
        sz('Emeljünk ki a számlálóban, majd egyszerűsítsük a törtet.'),
        `f'(x) = \\frac{${xm}(1 - ${nl})}{x^{${2 * n}}} = ${d1T}`,
      );
    }
    return {
      n, fT, fS, nl, d1T, d1S,
      Df: {
        sorok: [sz('A nevező miatt ki kell kötnünk, hogy $x \\ne 0$. Az $\\ln x$ miatt ki kell kötnünk, hogy $x > 0$. Ha $x$ eleget tesz a második kikötésnek, akkor az első kikötés is teljesül, ezért $D_f = (0, \\infty) = \\mathbb{R}^+$.')],
        T: 'D_f = (0, \\infty)', szak: [], bal: pq(0),
      },
      der: { cim: 'A derivált', sorok, chip: `f'(x) = ${d1T}` },
    };
  }

  /** [GYFM 6], [L8 40] f = xⁿ·e^{kx}: szorzatszabály, kiemelés. */
  function xnekx(n, k) {
    const e = ekT(k), xn = xh(n), fT = `${xn} \\cdot ${e}`, fS = `${n === 1 ? 'x' : `x^${n}`}*${ekS(k)}`;
    const gT = SEG.linF(n, k);
    const d1T = `${n === 1 ? '' : `${xh(n - 1)} \\cdot `}${e}(${gT})`;
    const d1S = `${n === 1 ? '' : n === 2 ? 'x*' : `x^${n - 1}*`}${ekS(k)}*(${n} ${k < 0 ? '-' : '+'} ${Math.abs(k)}*x)`;
    const dx = n === 1 ? '1' : `${n}${xh(n - 1)}`;
    const sor1 = `f'(x) = \\left(${fT}\\right)' = (${xn})' \\cdot ${e} + ${xn} \\cdot (${e})' =`;
    const sorok = k === 1
      ? [sz('Deriváljuk a függvényt, majd emeljünk ki amit csak lehet.'), sor1, `= ${dx} \\cdot ${e} + ${xn} \\cdot ${e} = ${d1T}`]
      : [
        sz('Deriváljuk a függvényt. Alkalmazzuk a szorzatra vonatkozó deriválási szabályt, és ne feledkezzünk el arról, hogy a szorzat második tényezője összetett függvény.'),
        sor1, `= ${dx} \\cdot ${e} + ${xn} \\cdot ${e} \\cdot ${SEG.qp(k)}`,
        sz('Emeljük ki, amit lehet.'), `f'(x) = ${d1T}`,
      ];
    return { n, k, e, fT, fS, gT, d1T, d1S, g: { T: gT, f: (x) => n + k * x }, Df: DF_R(), der: { cim: 'A derivált', sorok, chip: `f'(x) = ${d1T}` } };
  }
  const NINCS_EXP = 'mert exponenciális függvény csak pozitív értékeket vesz fel';

  /* ---------- Családok: monotonitás ---------- */
  /** M1 — e^{kx}/xⁿ (A4: k = −2, n = 2) */
  function famM1(k, n) {
    const e = ekT(k), xn = xh(n), fT = `\\frac{${e}}{${xn}}`, fS = `${ekS(k)}/x${n > 1 ? `^${n}` : ''}`;
    const gT = SEG.lin(k, -n), g = { T: gT, f: (x) => k * x - n };
    const d1T = `\\frac{${e}(${gT})}{${xh(n + 1)}}`, d1S = `${ekS(k)}*(${k}*x - ${n})/x^${n + 1}`;
    const de = k === 1 ? e : `${e} \\cdot ${SEG.qp(k)}`, dx = n === 1 ? '1' : `${n}${xh(n - 1)}`;
    const z = pq(Q(n, k)), nev = { T: xh(n + 1), f: (x) => x ** (n + 1) };
    const paros = n % 2 === 0;
    return {
      mod: 'mon', csalad: 'M1', fT, fS, d1S, Df: DF_NULLA(),
      der: [{
        cim: 'A derivált',
        sorok: [
          sz(`Deriváljuk a függvényt. Alkalmazzuk a törtekre vonatkozó deriválási szabályt${k === 1 ? '' : ', és ne feledkezzünk el arról, hogy a számláló összetett függvény'}.`),
          `f'(x) = \\left(${fT}\\right)' = \\frac{(${e})' \\cdot ${xn} - ${e} \\cdot (${xn})'}{${n === 1 ? 'x^2' : `(${xn})^2`}} =`,
          `= \\frac{${de} \\cdot ${xn} - ${e} \\cdot ${dx}}{x^{${2 * n}}}`,
          sz(n === 1 ? 'Emeljük ki, amit lehet.' : 'Emeljük ki, amit lehet, majd egyszerűsítsük a törtet.'),
          n === 1 ? `f'(x) = ${d1T}` : `f'(x) = \\frac{${xh(n - 1)} \\cdot ${e}(${gT})}{x^{${2 * n}}} = ${d1T}`,
        ],
        chip: `f'(x) = ${d1T}`,
      }],
      nulla: {
        sorok: [
          sz("Oldjuk meg az $f'(x) = 0$ egyenletet. Tört csak úgy lehet egyenlő 0-val, ha számlálója 0."),
          `${e}(${gT}) = 0 \\iff ${e} = 0 \\text{ vagy } ${gT} = 0`,
          sz(`${SEG.nv(`${e} = 0`, true)} egyenletnek nincs megoldása, ${NINCS_EXP}, ${SEG.nv(`${gT} = 0`)} egyenlet megoldása pedig $x = ${z.T}$.`),
          sz(`A deriváltnak tehát egy zérushelye van, az $x = ${z.T}$.`),
        ],
        z: [z],
      },
      elojel: paros
        ? {
          bev: `A derivált előjelét az $\\displaystyle f'(x) = ${d1T}$ alakból a legegyszerűbb meghatározni. ${SEG.nv(e, true)} csak pozitív lehet, így elég csak ${SEG.nv(gT)} és a nevező, azaz ${SEG.nv(nev.T)} előjelét vizsgálni.`,
          sorok: (c) => haKet(c, g, nev), mondatos: true,
        }
        : {
          bev: `A derivált előjelét az $\\displaystyle f'(x) = ${d1T}$ alakból a legegyszerűbb meghatározni. ${SEG.nv(e, true)} és a nevező, azaz ${SEG.nv(nev.T)} csak pozitív lehet, így elég csak ${SEG.nv(gT)} előjelét vizsgálni.`,
          sorok: (c) => haEgy(c, g), mondatos: true,
        },
      ertek: (p) => {
        const zn = Q.pow(p.q, n), v = eAlak(Q.div(1, zn), n);
        const l = egyedi([`\\frac{e^{${kitevo(k, p.q)}}}{${hatv(p.q, n)}}`, `\\frac{${eh(n)}}{${SEG.qt(zn)}}`, v.T]);
        return { sor: `f(${p.T}) = ${l.join(' = ')} = ${SEG.csonk(SEG.fv(v.S)(0))}`, T: v.T, S: v.S };
      },
    };
  }

  /** M2 — (x+a)²/(x+c)² [L8 39] (C4: a = 0, c = −1) */
  function famM2(a, c) {
    const lS = (t) => `x ${t < 0 ? '-' : '+'} ${Math.abs(t)}`;
    const pa = a ? `(${SEG.lin(1, a)})` : 'x', pc = `(${SEG.lin(1, c)})`, paS = a ? `(${lS(a)})` : 'x';
    const szT = a ? `${pa}^2` : 'x^2', fT = `\\frac{${szT}}{${pc}^2}`, fS = `${paS}^2/(${lS(c)})^2`;
    const m = 2 * (c - a), numT = `${m}${pa}`;
    const d1T = `\\frac{${numT}}{${pc}^3}`, d1S = `${m}*${paS}/(${lS(c)})^3`;
    const be = (t) => (t ? `(${-a} ${t < 0 ? '-' : '+'} ${Math.abs(t)})^2` : `${-a}^2`);
    return {
      mod: 'mon', csalad: 'M2', fT, fS, d1S,
      Df: {
        sorok: [sz(`Jelen esetben ki kell kötnünk, hogy a nevező nem lehet $0$, s ebből az következik, hogy $x \\ne ${-c}$. A függvény értelmezési tartománya tehát: $D_f = \\mathbb{R} \\setminus \\{${-c}\\}$.`)],
        T: `D_f = \\mathbb{R} \\setminus \\{${-c}\\}`, szak: [pq(-c)],
      },
      der: [{
        cim: 'A derivált',
        sorok: [
          sz('Deriváljuk a függvényt. Alkalmazzuk a törtekre vonatkozó deriválási szabályt.'),
          `f'(x) = \\frac{2${pa} \\cdot ${pc}^2 - ${szT} \\cdot 2${pc}}{\\left(${pc}^2\\right)^2}`,
          sz('Ez ilyen formában nagyon csúnyán néz ki, ezért próbáljunk alakítani rajta. Emeljünk ki a számlálóban, amit csak lehet, a nevezőt pedig írjuk egyetlen hatványként.'),
          `f'(x) = \\frac{2${pa}${pc}\\left[${pc} - ${pa}\\right]}{${pc}^4}`,
          sz('Ezután egyszerűsítsünk, és a szögletes zárójelen belül vonjunk össze.'),
          `f'(x) = ${d1T}`,
        ],
        chip: `f'(x) = ${d1T}`,
      }],
      nulla: {
        sorok: [
          sz("Most oldjuk meg az $f'(x) = 0$ egyenletet, hogy megkapjuk, hol lehet szélsőértéke a függvénynek."),
          `${d1T} = 0`,
          sz('Tört csak úgy lehet egyenlő 0-val, ha számlálója 0, így egyszerűbb egyenletet kapunk.'),
          `${numT} = 0 \\iff x = ${-a}`,
        ],
        z: [pq(-a)],
      },
      elojel: {
        bev: 'A derivált tört, így külön vizsgálhatjuk a számláló és a nevező előjelét, amiből következtethetünk a tört előjelére.',
        sorok: (ctx) => haKet(ctx, { T: numT, f: (x) => m * (x + a), szerep: 'a számláló' }, { T: `${pc}^3`, f: (x) => (x + c) ** 3, szerep: 'a nevező' }),
        mondatos: true,
      },
      ertek: (p) => ({ sor: `f(${p.T}) = \\frac{${be(a)}}{${be(c)}} = \\frac{0}{${(c - a) ** 2}} = 0`, T: '0', S: '0' }),
    };
  }

  /** M3 — xⁿ·e^{kx} [GYFM 6], [L8 40] */
  function famM3(n, k) {
    const b = xnekx(n, k), { e, gT, d1T, g } = b;
    const z1 = pq(Q(-n, k)), zer = n === 1 ? [z1] : [pq(0), z1];
    const rend = [...zer].sort((p, q) => p.v - q.v);
    const tenyezok = `${n === 1 ? 'két' : 'három'} tényezős szorzat`;
    const nSorok = [sz(`Oldjuk meg az $f'(x) = 0$ egyenletet. Egy ${tenyezok} egyenlő 0-val, ami csak úgy lehetséges, ha valamelyik tényező 0.`)];
    if (n === 1) {
      nSorok.push(
        `${d1T} = 0 \\iff ${e} = 0 \\text{ vagy } ${gT} = 0`,
        sz(`${SEG.nv(`${e} = 0`, true)} egyenletnek nincs megoldása, ${NINCS_EXP}, ${SEG.nv(`${gT} = 0`)} egyenlet megoldása pedig $x = ${z1.T}$.`),
        sz(`A deriváltnak tehát egy zérushelye van, az $x = ${z1.T}$.`),
      );
    } else {
      const x1 = xh(n - 1);
      nSorok.push(
        `${d1T} = 0 \\iff ${x1} = 0 \\text{ vagy } ${e} = 0 \\text{ vagy } ${gT} = 0`,
        sz(`${n === 2 ? 'Az $x = 0$ egyenlettel semmit sem kell tenni' : `Az $${x1} = 0$ egyenlet megoldása $x = 0$`}, ${SEG.nv(`${e} = 0`)} egyenletnek nincs megoldása, ${NINCS_EXP}, ${SEG.nv(`${gT} = 0`)} egyenlet megoldása pedig $x = ${z1.T}$.`),
        sz(`A deriváltnak tehát két zérushelye van, ${SEG.nv(rend[0].T)} és ${SEG.nv(rend[1].T)}.`),
      );
    }
    const alakbol = `A derivált előjelét az $f'(x) = ${d1T}$ alakból a legegyszerűbb meghatározni.`;
    const elojel = n === 3
      ? { bev: (c) => `${alakbol} Ez egy három tényezős szorzat, amelynek első és második tényezője sosem negatív, ezért csak a harmadik tényező, ${SEG.nv(gT)} előjelét kell vizsgálni. ${osszefoglal(c, g)}`, sorok: () => [], tablaSz: 'Ezután könnyen kitölthetjük a teljes táblázatot.' }
      : n === 1
        ? { bev: (c) => `${alakbol} Ez egy két tényezős szorzat, amelynek első tényezője csak pozitív lehet, ezért csak a második tényező, ${SEG.nv(gT)} előjelét kell vizsgálni. ${osszefoglal(c, g)}`, sorok: () => [], tablaSz: 'Ezután könnyen kitölthetjük a teljes táblázatot.' }
        : {
          bev: `A derivált előjelét a szorzat egyes tényezőinek előjeléből könnyen vizsgálhatjuk. ${SEG.nv(e, true)} mindig pozitív, így elég a másik két tényező előjelét vizsgálni.`,
          sorok: (c) => c.iv.map((v, i) => tenyezoSor(c, i, { T: 'x', f: (x) => x }, g)),
        };
    return {
      mod: 'mon', csalad: 'M3', fT: b.fT, fS: b.fS, d1S: b.d1S, Df: b.Df, der: [b.der],
      nulla: { sorok: nSorok, z: zer }, elojel,
      ertek: (p) => xnekxErtek(n, k, p),
    };
  }
  /** f(z) = zⁿ·e^{kz} kiírva (z = 0 vagy kz egész). */
  function xnekxErtek(n, k, p) {
    const elso = `${hatv(p.q, n)} \\cdot e^{${kitevo(k, p.q)}}`;
    if (p.q.p === 0) return { sor: `f(0) = ${elso} = 0`, T: '0', S: '0' };
    const m = Q.mul(k, p.q);
    if (m.q !== 1) throw new Error('xnekxErtek: a kitevő nem egész');
    const v = eAlak(Q.pow(p.q, n), m.p);
    return { sor: `f(${p.T}) = ${egyedi([elso, v.T]).join(' = ')} = ${SEG.csonk(SEG.fv(v.S)(0))}`, T: v.T, S: v.S };
  }

  /** M4 — x² + c/x, c = 2·x₀³ [GYFM 5] */
  function famM4(x0) {
    const c = 2 * x0 ** 3, a = Math.abs(c), b = x2cx(c);
    const szam = SEG.osszeg([[2, 'x^3'], [-c, '']]);
    const tp = [Q.of(-x0), Q(x0, 2), Q.of(2 * x0)].sort((p, q) => Q.val(p) - Q.val(q));
    const hely = (t) => {
      const v = Q.sub(Q.mul(2, t), Q.div(c, Q.mul(t, t)));
      return { l: [`2 \\cdot ${alap(t, false)} ${c < 0 ? '+' : '-'} \\frac{${a}}{${hatv(t, 2)}}`, SEG.tiz(v)], v: Q.val(v) };
    };
    return {
      mod: 'mon', csalad: 'M4', fT: b.fT, fS: b.fS, d1S: b.d1S, Df: b.Df, der: [b.der],
      nulla: {
        sorok: [
          sz("Oldjuk meg az $f'(x) = 0$ egyenletet. Ehhez célszerű a negatív kitevős hatványt törtként írni, majd közös nevezőre hozni."),
          `${b.d1N} = ${b.d1T} = \\frac{${szam}}{x^2}`,
          sz('Csak a számlálót kell vizsgálnunk.'),
          `${szam} = 0 \\iff x^3 = ${x0 ** 3} \\iff x = ${x0}`,
          sz(`A deriváltnak tehát egy zérushelye van, az $x = ${x0}$.`),
        ],
        z: [pq(x0)],
      },
      elojel: {
        bev: `A derivált előjelét talán az $\\displaystyle f'(x) = ${b.d1T}$ alakba történő helyettesítéssel a legegyszerűbb meghatározni.`,
        sorok: (ctx) => tp.map((t, i) => { const h = hely(t); return helySor(ctx, i, pq(t), h.l, h.v); }),
      },
      ertek: (p) => ({
        sor: `f(${p.T}) = ${hatv(x0, 2)} ${c < 0 ? '-' : '+'} \\frac{${a}}{${x0}} = ${x0 * x0} + ${2 * x0 * x0} = ${3 * x0 * x0}`,
        T: String(3 * x0 * x0), S: String(3 * x0 * x0),
      }),
    };
  }

  /** M5 — ln x / xⁿ [GYFM 7] */
  function famM5(n) {
    const b = lnxDer(n), { nl, d1T } = b;
    const z = [P('e', 'e'), P('\\sqrt{e}', 'sqrt(e)'), P('\\sqrt[3]{e}', 'e^(1/3)')][n - 1];
    const kit = n === 1 ? '1' : `\\frac{1}{${n}}`;
    const t2 = n === 1 ? P('e^2', 'e^2') : P('e', 'e');
    const l1 = [`\\frac{1 - ${n === 1 ? '' : n}\\ln 1}{1^{${n + 1}}}`, `\\frac{1 - ${n === 1 ? '0' : `${n} \\cdot 0`}}{1}`, '1'];
    const l2 = n === 1
      ? ['\\frac{1 - \\ln e^2}{(e^2)^2}', '\\frac{1 - 2}{e^4}', '-\\frac{1}{e^4}']
      : [`\\frac{1 - ${n}\\ln e}{e^{${n + 1}}}`, `\\frac{1 - ${n}}{e^{${n + 1}}}`, `-\\frac{${n - 1}}{e^{${n + 1}}}`];
    return {
      mod: 'mon', csalad: 'M5', fT: b.fT, fS: b.fS, d1S: b.d1S, Df: b.Df, der: [b.der],
      nulla: {
        sorok: [
          sz("Oldjuk meg az $f'(x) = 0$ egyenletet."),
          `${d1T} = 0 \\;\\Rightarrow\\; 1 - ${nl} = 0 \\;\\Rightarrow\\; \\ln x = ${kit}`,
          `e^{\\ln x} = e^{${kit}} \\;\\Rightarrow\\; x = ${z.T}`,
          sz(`A deriváltnak tehát egy zérushelye van, az $x = ${z.T}${n === 1 ? '' : ` = ${SEG.csonk(z.v)}`}$.`),
        ],
        z: [z],
      },
      elojel: {
        bev: 'A derivált előjelét talán a deriváltba történő helyettesítéssel határozzuk meg.',
        sorok: (c) => [helySor(c, 0, P('1', '1'), l1, 1), helySor(c, 1, t2, l2)],
      },
      ertek: (p) => {
        const T = n === 1 ? '\\frac{1}{e}' : `\\frac{1}{${n}e}`, S = n === 1 ? '1/e' : `1/(${n}*e)`;
        const l = n === 1 ? ['\\frac{\\ln e}{e}', T] : [`\\frac{\\ln${z.T}}{(${z.T})^{${n}}}`, `\\frac{\\frac{1}{${n}}}{e}`, T];
        return { sor: `f(${p.T}) = ${l.join(' = ')} = ${SEG.csonk(1 / (n * Math.E))}`, T, S };
      },
    };
  }

  /* ---------- Generátor ---------- */
  function genMonoton(r) {
    const fam = SEG.sulyos(r, [
      { w: 3, f: () => famM1(r.nz(-3, 3), r.int(1, 3)) },
      { w: 3, f: () => { const a = r.chance(0.4) ? 0 : r.nz(-3, 3); let c; do c = r.nz(-3, 3); while (c === a); return famM2(a, c); } },
      { w: 2, f: () => famM3(r.int(1, 3), r.chance(0.3) ? 1 : r.nz(-3, 3)) },
      { w: 2, f: () => famM4(r.pick([1, 1, -1, 2, 2, -2, 3, -3])) },
      { w: 2, f: () => famM5(r.pick([1, 1, 2, 3])) },
    ]);
    return vizsgal(fam.f());
  }

  MAT.tipus({
    id: 'monoton', vf: 4, resz: null, nev: 'Monotonitás és szélsőérték', rovid: 'Derivált, zérushely, előjeltáblázat', het: 8, pont: 14,
    leiras: 'Értelmezési tartomány, derivált, az f\'(x) = 0 egyenlet, a derivált előjele a részintervallumokon, táblázat, végül a szélsőérték értéke.', gen: genMonoton,
  });

  /* ---------- A mintavizsgák 4. feladata (A, C) ---------- */
  MAT.minta = MAT.minta || {};
  MAT.minta.A4 = () => vizsgal(famM1(-2, 2));
  MAT.minta.C4 = () => vizsgal(famM2(0, -1));

  /** A konvex.js ezekből építkezik. */
  MAT.vizsgal = { vizsgal, P, pq, xh, eh, ekT, ekS, alap, hatv, eAlak, kitevo, egyedi, helySor, haKet, haEgy, osszefoglal, tenyezoSor, x2cx, lnxDer, xnekx, xnekxErtek, DF_NULLA, DF_R, NINCS_EXP };
})();
