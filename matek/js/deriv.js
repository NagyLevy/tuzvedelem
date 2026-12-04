/* Deriválás lépésenként (window.DER) — a tanár menetével ([GY8M], [L8]):
   1. deriválás előtt átalakítunk (gyök → törtkitevő, c/xⁿ → c·x⁻ⁿ);
   2. megkeressük az utolsó műveletet, kimondjuk a szabályt, és előbb csak KIJELÖLJÜK a deriválást: (…)′;
   3. a részeket külön lépésben deriváljuk (láncszabálynál: külső / belső függvény);
   4. visszahelyettesítünk; csak deriválásnál nem kötelező összevonni.
   Színkód: a szabály u, v (belső) része ugyanazzal a színnel látszik minden lépésben → „miért annyi”.
   M.szep: negatív kitevő → tört, törtkitevő → gyök (a végeredmény „szép” alakja). */
(function () {
  'use strict';
  const M = window.M;
  const DER = (window.DER = {});
  const Q = M.Q;
  const tex = M.tex;
  const num = M.n;
  const dep = (e) => M.dep(e, 'x');
  const isX = (e) => e.t === 'v' && e.n === 'x';
  const SZINEK = ['k1', 'k2', 'k3', 'k4', 'k5', 'k6'];

  /** Színek levétele (a végeredmény egyszerűsítéséhez). */
  const szintelen = (M.szintelen = function sz(e) {
    if (!e || typeof e !== 'object') return e;
    const o = { ...e };
    delete o.k;
    if (Array.isArray(o.a)) o.a = o.a.map(sz);
    else if (o.a) o.a = sz(o.a);
    if (o.b) o.b = sz(o.b);
    return o;
  });
  /**
   * Összevonás szorzatban: azonos alapú hatványok kitevőit összeadja (x²·x⁻³ → x⁻¹, x²/x → x),
   * az 1/… tényezőket a nevezőbe teszi. Az eredetileg is nevezőben álló alap a nevezőben marad;
   * a hatványalakban írt x^(−½) hatványalakban marad (a tanár így hagyja a részeredményt).
   */
  const osszevon = (M.osszevon = function ov(e) {
    if (!e || typeof e !== 'object') return e;
    let o = { ...e };
    if (Array.isArray(o.a)) o.a = o.a.map(ov);
    else if (o.a && typeof o.a === 'object') o.a = ov(o.a);
    if (o.b && o.t !== 'f') o.b = ov(o.b);
    if (o.t !== '*' && o.t !== '/') return o;
    let c = Q(1);
    const fak = [];
    const add = (f, s, nev) => {
      if (f.t === 'n') { c = s > 0 ? Q.mul(c, f) : Q.div(c, f); return; }
      if (f.t === '*') { f.a.forEach((g) => add(g, s, nev)); return; }
      if (f.t === '/') { add(f.a, s, nev); add(f.b, -s, true); return; }
      if (f.t === '-') { c = Q.neg(c); add(f.a, s, nev); return; }
      if (f.t === '^' && f.b.t === 'n') { fak.push({ a: f.a, e: Q.mul(Q(f.b.p, f.b.q), s), nev: nev || s < 0, gy: f.gy }); return; }
      fak.push({ a: f, e: Q(s), nev: nev || s < 0 });
    };
    add(o, 1, false);
    const csop = new Map();
    for (const f of fak) {
      const k = M.tex(f.a);
      const v = csop.get(k);
      if (v) { v.e = Q.add(v.e, f.e); v.nev = v.nev || f.nev; v.gy = v.gy && f.gy; } else csop.set(k, { ...f });
    }
    const fel = [], le = [];
    for (const f of csop.values()) {
      if (f.e.p === 0) continue;
      const hatv = (q) => (q.p === 1 && q.q === 1 ? f.a : { t: '^', a: f.a, b: num(q.p, q.q), ...(f.gy ? { gy: 1 } : {}) });
      if (f.e.p < 0 && f.nev) le.push(hatv(Q.neg(f.e)));
      else fel.push(hatv(f.e));
    }
    if (!le.length) return M.simp({ t: '*', a: [num(c.p, c.q), ...fel] });
    const sz = M.simp({ t: '*', a: [num(c.p), ...fel] });
    const nv = M.simp({ t: '*', a: [num(c.q), ...le] });
    return M.simp({ t: '/', a: sz, b: nv });
  });
  const tisztit = (e) => osszevon(M.simp(szintelen(e)));

  /* ---------- Szép alak: x^(−1/2) → 1/√x, x^(1/3) → ∛x, szorzat negatív kitevős tényezői a nevezőbe ---------- */
  M.szep = function szep(e) {
    e = M.simp(e);
    switch (e.t) {
      case '^': {
        const a = szep(e.a), b = e.b;
        if (b.t === 'n' && b.p < 0) return { t: '/', a: num(1), b: szep({ t: '^', a, b: num(-b.p, b.q) }) };
        if (b.t === 'n' && b.q > 1) return { t: '^', a: a.t === '^' ? { ...a, par: 1 } : a, b, gy: 1 };
        return { t: '^', a, b: dep(b) ? szep(b) : b };
      }
      case '*': {
        let c = Q(1);
        const fel = [], le = [];
        for (const f of e.a) {
          if (f.t === 'n') { c = Q.mul(c, f); continue; }
          if (f.t === '^' && f.b.t === 'n' && f.b.p < 0) { le.push(szep({ t: '^', a: f.a, b: num(-f.b.p, f.b.q) })); continue; }
          const s = szep(f);
          if (s.t === '/') { if (!(s.a.t === 'n' && s.a.p === 1 && s.a.q === 1)) fel.push(s.a); le.push(s.b); continue; }
          fel.push(s);
        }
        if (!le.length) return M.simp({ t: '*', a: [num(c.p, c.q), ...fel] });
        const sz = fel.length ? M.simp({ t: '*', a: [num(c.p), ...fel] }) : num(c.p);
        const nev = M.simp({ t: '*', a: [num(c.q), ...le] });
        return { t: '/', a: sz, b: nev };
      }
      case '/': {
        const a = szep(e.a), b = szep(e.b);
        if (a.t === '/' && b.t !== '/') return { t: '/', a: a.a, b: M.simp({ t: '*', a: [a.b, b] }) };
        return { t: '/', a, b };
      }
      case '+': return { t: '+', a: e.a.map(szep) };
      case '-': return { t: '-', a: szep(e.a) };
      case 'f': return e.b ? { ...e, a: szep(e.a) } : { ...e, a: szep(e.a) };
    }
    return e;
  };

  /* ---------- Átalakítás deriválás előtt ---------- */
  /** c / (k·x^r) → (c/k)·x^(−r), ha a nevező egytagú x-hatvány */
  function xHatvany(b) {
    if (isX(b)) return { k: Q(1), r: Q(1) };
    if (b.t === '^' && isX(b.a) && b.b.t === 'n') return { k: Q(1), r: Q(b.b.p, b.b.q) };
    if (b.t === '*' && b.a.length === 2 && b.a[0].t === 'n') { const r = xHatvany(b.a[1]); if (r) return { k: Q(b.a[0].p, b.a[0].q), r: r.r }; }
    return null;
  }
  function atir(e) {
    switch (e.t) {
      case '^': { const o = { t: '^', a: atir(e.a), b: atir(e.b) }; if (e.k) o.k = e.k; return o; }
      case '/': {
        const a = atir(e.a), b = atir(e.b);
        const h = !dep(a) ? xHatvany(b) : null;
        if (h) {
          const r = Q.neg(h.r);
          return M.simp(M.mul(M.div(a, num(h.k.p, h.k.q)), { t: '^', a: M.x(), b: num(r.p, r.q) }));
        }
        return { t: '/', a, b };
      }
      case '+': case '*': return { ...e, a: e.a.map(atir) };
      case '-': return { ...e, a: atir(e.a) };
      case 'f': return { ...e, a: atir(e.a) };
    }
    return e;
  }
  DER.atir = (e) => M.simp(atir(M.simp(e)));

  /* ---------- Elemi deriváltak táblázata ---------- */
  const TABLA = {
    sin: "(\\sin x)' = \\cos x",
    cos: "(\\cos x)' = -\\sin x",
    tg: "(\\operatorname{tg} x)' = \\frac{1}{\\cos^2 x}",
    ctg: "(\\operatorname{ctg} x)' = -\\frac{1}{\\sin^2 x}",
    ln: "(\\ln x)' = \\frac{1}{x}",
    lg: "(\\lg x)' = \\frac{1}{x \\ln 10}",
    log: "(\\log_a x)' = \\frac{1}{x \\ln a}",
    exp: "(e^x)' = e^x",
    arcsin: "(\\arcsin x)' = \\frac{1}{\\sqrt{1-x^2}}",
    arccos: "(\\arccos x)' = -\\frac{1}{\\sqrt{1-x^2}}",
    arctg: "(\\operatorname{arctg} x)' = \\frac{1}{1+x^2}",
    pow: "(x^n)' = n\\cdot x^{n-1}",
    ax: "(a^x)' = a^x \\ln a",
    ex: "(e^x)' = e^x",
    c: "(c)' = 0",
    x: "(x)' = 1",
  };
  DER.TABLA = TABLA;
  const NEV = { sin: 'szinusz', cos: 'koszinusz', tg: 'tangens', ctg: 'kotangens', ln: 'természetes logaritmus', lg: 'tízes alapú logaritmus', log: 'logaritmus', exp: 'exponenciális', arcsin: 'arkusz szinusz', arccos: 'arkusz koszinusz', arctg: 'arkusz tangens' };

  const qtex = (q) => Q.tex(q);
  /** Kitevő kiírása: törtnél zárójel nélkül \frac12 */
  const kitTex = (q) => qtex(q);

  /**
   * Elemi tag deriváltja egy sorban: c, x, c·xⁿ, c·f(x), c·aˣ, ax+b, összegük.
   * Vissza: { d, kozep (TeX, a kiszámolás közbülső alakja), szab: [táblázati sorok] } vagy null.
   */
  function elemi(e) {
    if (!dep(e)) return { d: num(0), kozep: '0', szab: ['c'] };
    if (isX(e)) return { d: num(1), kozep: '1', szab: ['x'] };
    if (e.t === '-') { const r = elemi(e.a); return r && { d: M.simp(M.neg(r.d)), kozep: '-' + zar(r.kozep), szab: r.szab }; }
    if (e.t === '*') {
      const c = e.a.filter((f) => !dep(f)), g = e.a.filter(dep);
      if (g.length !== 1) return null;
      const r = elemi(g[0]);
      if (!r) return null;
      const ct = M.simp(c.length === 1 ? c[0] : { t: '*', a: c });
      const d = M.simp({ t: '*', a: [...c, r.d] });
      if (isX(g[0])) return { d, kozep: tex(d), szab: ['x'] };
      const ctx = ct.t === 'n' && ct.p === -1 && ct.q === 1 ? '-' : tex(ct) + ' \\cdot ';
      return { d, kozep: ctx + zar(r.kozep), szab: r.szab };
    }
    if (e.t === '/' && !dep(e.b)) {
      const r = elemi(e.a);
      return r && { d: M.simp(M.div(r.d, e.b)), kozep: `\\frac{${r.kozep}}{${tex(e.b)}}`, szab: r.szab };
    }
    if (e.t === '^' && isX(e.a) && e.b.t === 'n') {
      const n = Q(e.b.p, e.b.q), n1 = Q.sub(n, 1);
      // a tanár a kitevőt kiszámolás előtt zárójelben hagyja: x^{(7/3 − 1)}
      const kit = `\\left(${kitTex(n)}-1\\right)`;
      return { d: M.simp(M.mul(num(n.p, n.q), { t: '^', a: M.x(), b: num(n1.p, n1.q) })), kozep: `${kitTex(n)}\\cdot x^{${kit}}`, szab: ['pow'] };
    }
    if (e.t === '^' && !dep(e.a) && isX(e.b)) {
      if (e.a.t === 'c' && e.a.n === 'e') return { d: e, kozep: tex(e), szab: ['ex'] };
      return { d: M.mul(e, M.ln(e.a)), kozep: `${tex(e)} \\ln ${tex(e.a)}`, szab: ['ax'] };
    }
    if (e.t === 'f' && isX(e.a) && e.n !== 'abs') {
      const d = M.kulsoDeriv(e.n, M.x(), e.b);
      return d && { d: M.simp(d), kozep: tex(M.simp(d)), szab: [e.n] };
    }
    if (e.t === '+') {
      const r = e.a.map(elemi);
      if (r.some((x) => !x)) return null;
      let kozep = '';
      r.filter((x) => x.kozep !== '0').forEach((x, i) => {
        const neg = x.kozep.startsWith('-');
        kozep += i === 0 ? x.kozep : neg ? ' - ' + x.kozep.slice(1) : ' + ' + x.kozep;
      });
      if (!kozep) kozep = '0';
      return { d: M.simp({ t: '+', a: r.map((x) => x.d) }), kozep, szab: [...new Set(r.flatMap((x) => x.szab))] };
    }
    return null;
  }
  DER.elemi = elemi;
  const zar = (s) => (/^[-]|[+-]/.test(s.replace(/\\frac\{[^}]*\}\{[^}]*\}/g, 'F').replace(/\{[^{}]*\}/g, '')) ? `\\left(${s}\\right)` : s);
  const vesz = (s) => (/^-/.test(s) ? `\\left(${s}\\right)` : s);

  /** (…)′ kijelölése */
  const jel = (e, k) => `\\left(${k ? M.kk(k, tex(e)) : tex(e)}\\right)'`;
  const kt = (e, k) => (k ? M.kk(k, tex(e)) : tex(e));

  /** A külső függvény t-vel és deriváltja (a láncszabály magyarázatához). */
  function kulso(e) {
    const t = M.v('t');
    if (e.t === 'f') {
      const g = M.fn(e.n, t, e.b);
      return { g, gd: M.simp(M.kulsoDeriv(e.n, t, e.b)), belso: e.a, gdU: (u) => M.simp(M.kulsoDeriv(e.n, u, e.b)), nev: NEV[e.n] || e.n };
    }
    if (e.t === '^' && !dep(e.b)) {
      const n = e.b, n1 = M.simp(M.add(n, -1));
      return {
        g: { t: '^', a: t, b: n }, gd: M.simp(M.mul(n, { t: '^', a: t, b: n1 })), belso: e.a,
        gdU: (u) => M.simp(M.mul(n, { t: '^', a: { ...u }, b: n1 })), nev: 'hatvány',
      };
    }
    if (e.t === '^' && !dep(e.a)) {
      const ee = e.a.t === 'c' && e.a.n === 'e';
      return {
        g: { t: '^', a: e.a, b: t }, gd: ee ? { t: '^', a: e.a, b: t } : M.mul({ t: '^', a: e.a, b: t }, M.ln(e.a)), belso: e.b,
        gdU: (u) => (ee ? { t: '^', a: e.a, b: u } : M.mul({ t: '^', a: e.a, b: u }, M.ln(e.a))), nev: 'exponenciális',
      };
    }
    return null;
  }

  /**
   * Rekurzív magyarázó. Lépéseket tesz ctx.L-be, és visszaadja a deriváltat (kifejezésfa).
   * o: { bal: TeX a bal oldalra (pl. "f'(x)"), cim, csoport }
   */
  function D(e, ctx, o = {}) {
    const bal = o.bal || jel(e);
    const el = elemi(e);
    if (el) {
      if (o.lepes !== false) {
        const sz = el.szab.filter((s) => s !== 'c' && s !== 'x').map((s) => TABLA[s]);
        ctx.L.push({
          cim: o.cim || `$${tex(e)}$ deriváltja`,
          csoport: o.csoport,
          miert: o.miert || (e.t === '+' ? 'Tagonként deriválunk, mindegyik tag <b>elemi függvény</b> (konstansszor). A konstans szorzó megmarad, a konstans tag deriváltja 0.' : 'Ez <b>elemi függvény</b> (esetleg konstansszor): a deriválttáblázatból jön. A konstans szorzó megmarad.'),
          szabaly: sz.length ? sz.join(',\\qquad ') : undefined,
          sorok: [`${bal} = ${el.kozep}`].concat(tex(el.d) !== el.kozep ? [`= ${tex(el.d)}`] : []),
          eredmeny: `${bal} = ${tex(el.d)}`,
        });
      }
      return el.d;
    }
    switch (e.t) {
      case '+': return osszeg(e, ctx, o, bal);
      case '-': {
        const d = D(e.a, ctx, { ...o, bal: jel(e.a) });
        return M.simp(M.neg(d));
      }
      case '*': return szorzat(e, ctx, o, bal);
      case '/': return hanyados(e, ctx, o, bal);
      case '^': case 'f': return lanc(e, ctx, o, bal);
    }
    return M.d(e);
  }

  const szin = (ctx) => SZINEK[ctx.sz++ % SZINEK.length];

  function osszeg(e, ctx, o, bal) {
    const tagok = e.a;
    const k = tagok.map(() => szin(ctx));
    const nyers = tagok.map((t, i) => {
      const n = M.negOf(t);
      return n ? { neg: true, e: n, k: k[i] } : { neg: false, e: t, k: k[i] };
    });
    let kij = '';
    nyers.forEach((t, i) => { kij += (i === 0 ? (t.neg ? '-' : '') : t.neg ? ' - ' : ' + ') + jel(t.e, t.k); });
    const elemiek = nyers.map((t) => elemi(t.e));
    const mind = elemiek.every(Boolean);
    const lep = {
      cim: o.cim || 'Összeg: tagonként deriválunk',
      csoport: o.csoport,
      miert: (o.fo ? 'A függvény képzésében az <b>utolsó művelet az összeadás</b> (kivonás). ' : '') + 'Összeget tagonként deriválunk. Előbb csak <b>kijelöljük</b> a deriválást, minden tagot a saját színével.',
      szabaly: "(u \\pm v)' = u' \\pm v'",
      sorok: [`${bal} = ${kij}`],
    };
    ctx.L.push(lep);
    const ds = nyers.map((t, i) => {
      if (mind || elemiek[i]) return elemiek[i].d;
      return D(t.e, ctx, { cim: `A(z) ${i + 1}. tag: $${tex(t.e)}$`, csoport: o.csoport, bal: jel(t.e, t.k) });
    });
    const osz = ds.map((d, i) => ({ t: '*', a: [num(nyers[i].neg ? -1 : 1), M.k(M.par(d), k[i])] }));
    let sor = '';
    ds.forEach((d, i) => {
      const s = mind ? elemiek[i].kozep : tex(d);
      const negd = s.startsWith('-');
      const op = i === 0 ? (nyers[i].neg ? '-' : '') : nyers[i].neg ? ' - ' : ' + ';
      const belso = (nyers[i].neg || i > 0) && negd ? `\\left(${s}\\right)` : s;
      sor += op + M.kk(k[i], belso);
    });
    const d = tisztit({ t: '+', a: ds.map((x, i) => (nyers[i].neg ? M.neg(x) : x)) });
    if (mind) {
      lep.sorok.push(`= ${sor}`);
      lep.eredmeny = `${bal} = ${tex(d)}`;
      const sz = [...new Set(elemiek.flatMap((x) => x.szab))].filter((s) => s !== 'c' && s !== 'x').map((s) => TABLA[s]);
      if (sz.length) lep.miert += ' A tagok elemi függvények: ' + sz.map((s) => `$${s}$`).join(', ') + '.';
    } else {
      ctx.L.push({
        cim: 'Összerakjuk a tagokat',
        csoport: o.csoport,
        miert: 'A kijelölt deriváltak helyére beírjuk, amit kiszámoltunk. A színek mutatják, melyik tag deriváltja melyik.',
        sorok: [`${bal} = ${sor}`],
        eredmeny: `${bal} = ${tex(d)}`,
      });
    }
    void osz;
    return d;
  }

  function szorzat(e, ctx, o, bal) {
    const c = e.a.filter((f) => !dep(f));
    let g = e.a.filter(dep);
    // konstansszoros: (c·u)' = c·u'
    if (g.length === 1) {
      const ct = M.simp(c.length === 1 ? c[0] : { t: '*', a: c });
      const ku = szin(ctx);
      const u = g[0];
      const lep = {
        cim: o.cim || 'Konstans szorzó',
        csoport: o.csoport,
        miert: `A konstans szorzó ($${tex(ct)}$) <b>megmarad</b>, csak a többit deriváljuk.`,
        szabaly: "(c\\cdot u)' = c\\cdot u'",
        sorok: [`${bal} = ${tex(ct)} \\cdot ${jel(u, ku)}`],
      };
      ctx.L.push(lep);
      const du = D(u, ctx, { csoport: o.csoport, bal: jel(u, ku) });
      const d = tisztit(M.mul(ct, du));
      ctx.L.push({ cim: 'Visszaírjuk', csoport: o.csoport, miert: 'A konstans szorzót visszaszorozzuk.', sorok: [`${bal} = ${tex(ct)} \\cdot ${M.kk(ku, '\\left(' + tex(du) + '\\right)')}`], eredmeny: `${bal} = ${tex(d)}` });
      return d;
    }
    // u = (konstans ·) első tényező, v = a többi
    const u = M.simp(c.length ? { t: '*', a: [...c, g[0]] } : g[0]);
    const v = g.length === 2 ? g[1] : { t: '*', a: g.slice(1) };
    const ku = szin(ctx), kv = szin(ctx);
    const eu = elemi(u), ev = elemi(v);
    const lep = {
      cim: o.cim || 'Szorzatszabály',
      csoport: o.csoport,
      miert: (o.fo ? 'Az <b>utolsó művelet a szorzás</b>, és mindkét tényező függ $x$-től. ' : 'Ez két $x$-től függő tényező szorzata. ') +
        `Legyen $${M.kk(ku, 'u = ' + tex(u))}$ és $${M.kk(kv, 'v = ' + tex(v))}$. Előbb csak <b>kijelöljük</b> a deriválásokat.`,
      szabaly: "(u\\cdot v)' = u'\\cdot v + u\\cdot v'",
      sorok: [`${bal} = ${jel(u, ku)} \\cdot ${zarT(v, kv)} + ${zarT(u, ku)} \\cdot ${jel(v, kv)}`],
    };
    ctx.L.push(lep);
    let du, dv;
    if (eu && ev) {
      du = eu.d; dv = ev.d;
      lep.sorok.push(`= ${M.kk(ku, zar(eu.kozep))} \\cdot ${zarT(v, kv)} + ${zarT(u, ku)} \\cdot ${M.kk(kv, zar(ev.kozep))}`);
      const sz = [...new Set([...eu.szab, ...ev.szab])].filter((s) => s !== 'c' && s !== 'x').map((s) => TABLA[s]);
      if (sz.length) lep.miert += ' Mindkettő elemi: ' + sz.map((s) => `$${s}$`).join(', ') + '.';
    } else {
      du = D(u, ctx, { cim: `$u' $ kiszámolása`, csoport: o.csoport, bal: jel(u, ku) + '', lepes: true });
      dv = D(v, ctx, { cim: `$v' $ kiszámolása`, csoport: o.csoport, bal: jel(v, kv), lepes: true });
    }
    const d = tisztit(M.add(M.mul(du, v), M.mul(u, dv)));
    const sor = `${bal} = ${M.kk(ku, zar(tex(du)))} \\cdot ${zarT(v, kv)} + ${zarT(u, ku)} \\cdot ${M.kk(kv, zar(tex(dv)))}`;
    if (eu && ev) { lep.eredmeny = `${bal} = ${tex(d)}`; }
    else ctx.L.push({ cim: 'Behelyettesítés a szorzatszabályba', csoport: o.csoport, miert: `$u'$ és $v'$ helyére beírjuk, amit kaptunk.`, szabaly: "(u\\cdot v)' = u'\\cdot v + u\\cdot v'", sorok: [sor], eredmeny: `${bal} = ${tex(d)}` });
    return d;
  }
  /** Szorzótényező TeX-je (összeg zárójelben) színnel */
  const zarT = (e, k) => {
    const s = tex(e);
    const kell = e.t === '+' || (e.t === 'n' && e.p < 0) || M.negOf(e);
    return M.kk(k, kell ? `\\left(${s}\\right)` : s);
  };

  /** A nevező négyzete: x² vagy (…)², hogy a kitevő ne „ragadjon” a hatványra */
  const negyzet = (v, k) => (v.t === 'v' ? M.kk(k, tex(v)) + '^2' : '\\left(' + M.kk(k, tex(v)) + '\\right)^2');

  function hanyados(e, ctx, o, bal) {
    const u = e.a, v = e.b;
    if (!dep(v)) {
      // (u / c)' = u' / c
      const ku = szin(ctx);
      const lep = { cim: o.cim || 'Konstanssal osztás', csoport: o.csoport, miert: `A nevező konstans ($${tex(v)}$): ez csak egy $\\frac{1}{${tex(v)}}$ szorzó, <b>megmarad</b>.`, szabaly: "\\left(\\frac{u}{c}\\right)' = \\frac{u'}{c}", sorok: [`${bal} = \\frac{${jel(u, ku)}}{${tex(v)}}`] };
      ctx.L.push(lep);
      const du = D(u, ctx, { csoport: o.csoport, bal: jel(u, ku) });
      const d = tisztit(M.div(du, v));
      ctx.L.push({ cim: 'Visszaírjuk', csoport: o.csoport, miert: 'Elosztjuk a konstanssal.', sorok: [`${bal} = \\frac{${M.kk(ku, tex(du))}}{${tex(v)}}`], eredmeny: `${bal} = ${tex(d)}` });
      return d;
    }
    const ku = szin(ctx), kv = szin(ctx);
    const eu = elemi(u), ev = elemi(v);
    const lep = {
      cim: o.cim || 'Hányadosszabály',
      csoport: o.csoport,
      miert: (o.fo ? 'Az <b>utolsó művelet az osztás</b>, és a nevező is függ $x$-től — átalakítással nem tudjuk kiküszöbölni a törtet. ' : 'Ez egy tört, a nevező is függ $x$-től. ') +
        `Legyen a számláló $${M.kk(ku, 'u = ' + tex(u))}$, a nevező $${M.kk(kv, 'v = ' + tex(v))}$.`,
      szabaly: "\\left(\\frac{u}{v}\\right)' = \\frac{u'\\cdot v - u\\cdot v'}{v^2}",
      sorok: [`${bal} = \\frac{${jel(u, ku)} \\cdot ${zarT(v, kv)} - ${zarT(u, ku)} \\cdot ${jel(v, kv)}}{${negyzet(v, kv)}}`],
    };
    ctx.L.push(lep);
    let du, dv;
    if (eu && ev) {
      du = eu.d; dv = ev.d;
      const sz = [...new Set([...eu.szab, ...ev.szab])].filter((s) => s !== 'c' && s !== 'x').map((s) => TABLA[s]);
      if (sz.length) lep.miert += ' Mindkettő elemi: ' + sz.map((s) => `$${s}$`).join(', ') + '.';
    } else {
      du = D(u, ctx, { cim: `A számláló deriváltja ($u'$)`, csoport: o.csoport, bal: jel(u, ku) });
      dv = D(v, ctx, { cim: `A nevező deriváltja ($v'$)`, csoport: o.csoport, bal: jel(v, kv) });
    }
    const d = tisztit(M.div(M.sub(M.mul(du, v), M.mul(u, dv)), M.pow(v, 2)));
    const sor = `${bal} = \\frac{${M.kk(ku, zar(tex(du)))} \\cdot ${zarT(v, kv)} - ${zarT(u, ku)} \\cdot ${M.kk(kv, zar(tex(dv)))}}{${negyzet(v, kv)}}`;
    // a számlálót összevonjuk, a nevező négyzetét nem bontjuk ki ([L8] o.7)
    const szaml = tisztit(M.sub(M.mul(du, v), M.mul(u, dv)));
    const dSz = { t: '/', a: szaml, b: { t: '^', a: M.simp(v), b: num(2) } };
    if (eu && ev) { lep.sorok.push(sor.replace(bal + ' = ', '= ')); lep.eredmeny = `${bal} = ${tex(dSz)}`; }
    else ctx.L.push({ cim: 'Behelyettesítés a hányadosszabályba', csoport: o.csoport, miert: `$u'$ és $v'$ helyére beírjuk, amit kaptunk. A nevező négyzetét <b>nem bontjuk ki</b>.`, szabaly: "\\left(\\frac{u}{v}\\right)' = \\frac{u'\\cdot v - u\\cdot v'}{v^2}", sorok: [sor], eredmeny: `${bal} = ${tex(dSz)}` });
    return dSz;
  }

  function lanc(e, ctx, o, bal) {
    const K = kulso(e);
    if (!K) return M.d(e);
    const kb = szin(ctx);
    const U = K.belso;
    const t = M.v('t');
    const gdU = K.gdU(M.k(U, kb));
    const eb = elemi(U);
    const lep = {
      cim: o.cim || 'Láncszabály (összetett függvény)',
      csoport: o.csoport,
      miert: `Összetett függvény. <b>Külső:</b> $g(t) = ${tex(K.g)}$, ennek deriváltja $g'(t) = ${tex(K.gd)}$. <b>Belső:</b> $${M.kk(kb, tex(U))}$. ` +
        'A külső függvény deriváltjába a belsőt helyettesítjük, majd <b>szorzunk a belső deriváltjával</b>.',
      szabaly: "\\big(g(f(x))\\big)' = g'\\big(f(x)\\big)\\cdot f'(x)",
      sorok: [`${bal} = ${zarG(gdU)} \\cdot ${jel(U, kb)}`],
    };
    ctx.L.push(lep);
    let dU;
    if (eb) {
      dU = eb.d;
      lep.sorok.push(`= ${zarG(gdU)} \\cdot ${M.kk(kb, zar(eb.kozep))}`);
    } else {
      lep.megj = undefined;
      dU = D(U, ctx, { cim: `A belső függvény deriváltja: $${jel(U)}$`, csoport: o.csoport, bal: jel(U, kb) });
    }
    const d = tisztit(M.mul(K.gdU(U), dU));
    if (eb) lep.eredmeny = `${bal} = ${tex(d)}`;
    else ctx.L.push({ cim: 'Visszahelyettesítés a láncszabályba', csoport: o.csoport, miert: 'A kijelölt belső derivált helyére beírjuk, amit kaptunk.', sorok: [`${bal} = ${zarG(gdU)} \\cdot ${M.kk(kb, zar(tex(dU)))}`], eredmeny: `${bal} = ${tex(d)}` });
    void t;
    return d;
  }
  const zarG = (e) => { const s = tex(e); return e.t === '+' ? `\\left(${s}\\right)` : s; };

  /**
   * Teljes levezetés. e: kifejezés (vagy szöveg, pl. "5√x·cos 3x"). o: { nev: 'f' }
   * Vissza: { f, d (egyszerűsített derivált), szep (gyökös/törtes alak), lepesek }
   */
  DER.levezet = function (e, o = {}) {
    if (typeof e === 'string') e = M.parse(e);
    const nev = o.nev || 'f';
    const bal = `${nev}'(x)`;
    const ctx = { L: [], sz: 0 };
    const e0 = M.simp(e);
    let f = e0;
    const a = DER.atir(e0);
    if (tex(a) !== tex(e0)) {
      ctx.L.push({
        cim: 'Átalakítás deriválás előtt',
        miert: 'Deriválás előtt célszerű átalakítani: a <b>gyök helyett törtkitevős hatványt</b> írunk ($\\sqrt[n]{x^k} = x^{\\frac{k}{n}}$), a $\\frac{c}{x^n}$ alakot $c\\cdot x^{-n}$-nek. Így a hatványfüggvény szabálya használható.',
        sorok: [`${nev}(x) = ${tex(e0)}`, `= ${tex(a)}`],
      });
      f = a;
    }
    const d = D(f, ctx, { bal, fo: true });
    const dd = tisztit(d);
    const sz = M.szep(dd);
    const szT = tex(sz), dT = tex(d);
    const veg = { cim: 'Végeredmény', miert: 'Ha csak a derivált a kérdés, <b>nem kötelező összevonni</b> — bármelyik helyes alak elfogadott. A gyökös írásmód visszaállítva gyakran szebb.', sorok: [`${bal} = ${dT}`] };
    if (szT !== dT) veg.sorok.push(`= ${szT}`);
    veg.eredmeny = `${bal} = ${szT}`;
    ctx.L.push(veg);
    return { f: e0, d: dd, szep: sz, lepesek: ctx.L };
  };

  /** Csak a derivált (egyszerűsítve) — más modulok (szélsőérték, érintő) használják. */
  DER.d = (e) => tisztit(M.dNyers(M.simp(e)));
})();
