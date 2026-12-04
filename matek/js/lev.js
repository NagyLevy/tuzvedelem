/* Levezetés-lejátszó (window.LEV): a megoldás lépésenként, animálva.
   Lépés: { cim, csoport?, miert? (HTML, $TeX$ beágyazva), szabaly? (TeX), sorok? [TeX | {sz: HTML}], eredmeny? (TeX),
            chip? (TeX, csak a fejlécben), megj? (HTML), tabla? (előjeltáblázat), szegy? (számegyenes: {spec, sor}),
            abra? (G, anim) => void, graf? {x, y, pi?} (új ábranézet ettől a lépéstől), alap? (G) => void (a nézet alapja) }
   A lépés azonnal megjelenik; a képletsor szegmensenként (A = B = C) ALAKUL ÁT az előzőből: ami megmarad, átrepül,
   ami változik, felvillan. A {sz} sor a tanár mondata a képletek között (a Lukács-megoldások így váltakoznak). A színes részek (k1…k6) összetartoznak:
   rámutatva / koppintva az összes lépésben felvillan ugyanaz a rész — így látszik, „miért annyi, amennyi”.
   Az ábra (GRAF) minden lépésnél újrarajzolódik a legutóbbi nézetváltástól: előre-hátra lépkedve is mindig helyes. */
(function () {
  'use strict';
  const LEV = (window.LEV = {});
  const reduce = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const KOPT = { throwOnError: false, strict: false, trust: (c) => c.command === '\\htmlClass' };
  LEV.T = (s, display = false) => {
    if (!window.katex) return s;
    try { return window.katex.renderToString(String(s), { ...KOPT, displayMode: display }); } catch (e) { return s; }
  };
  /** HTML-szöveg $…$ részeit KaTeX-szé alakítja. */
  LEV.H = (html) => String(html || '').replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (_, d, i) => (d ? LEV.T(d, true) : LEV.T(i, false)));

  const h = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };

  /* ---------- Előjeltáblázat ----------
     t: { fej: [TeX…] (első oszlop üres vagy 'x'), sorok: [{ nev: TeX, c: [cella…] }] }
     cella: '+', '-', '0', 'fel' (↑), 'le' (↓), 'cx' (konvex ⌣), 'cv' (konkáv ⌢), 'max', 'min', 'infl', 'x' (X: nincs értelmezve), vagy TeX */
  // a tanár jelei ([GYFM]): ↑ ↓ ⌣ ⌢, és X ott, ahol a függvény nincs értelmezve
  const CELLA = {
    '+': ['+', 'jel-p'], '-': ['−', 'jel-m'], '0': ['0', 'jel-0'], x: ['X', 'jel-x'],
    fel: ['↑', 'nyil-fel'], le: ['↓', 'nyil-le'], cx: ['⌣', 'nyil-cx'], cv: ['⌢', 'nyil-cv'],
    max: ['max', 'jel-sz'], min: ['min', 'jel-sz'], infl: ['infl.', 'jel-sz'],
  };
  LEV.tabla = function (t, animal) {
    const wrap = h('div', 'ejt-wrap');
    const tb = h('table', 'ejt');
    const thead = h('thead');
    const tr = h('tr');
    t.fej.forEach((f, i) => { const th = h('th', i ? 'col' : 'fejx', LEV.T(f)); th.dataset.col = i; tr.appendChild(th); });
    thead.appendChild(tr); tb.appendChild(thead);
    const tbody = h('tbody');
    t.sorok.forEach((s) => {
      const r = h('tr', s.k || '');
      r.appendChild(h('th', 'sorfej', LEV.T(s.nev)));
      s.c.forEach((c, i) => {
        const m = CELLA[c];
        const td = h('td', m ? m[1] : 'jel-tex', m ? m[0] : LEV.T(c));
        td.dataset.col = i + 1;
        r.appendChild(td);
      });
      tbody.appendChild(r);
    });
    tb.appendChild(tbody);
    wrap.appendChild(tb);
    if (animal && !reduce()) {
      tb.querySelectorAll('td, thead th.col').forEach((td) => {
        const col = +td.dataset.col;
        td.style.animationDelay = 60 + col * 70 + (td.tagName === 'TD' ? 40 : 0) + 'ms';
        td.classList.add('ejt-be');
      });
    }
    return wrap;
  };

  const szoHossz = (html) => String(html || '').replace(/<[^>]+>|\$[^$]*\$/g, ' ').length;

  /* ---------- Képlet-átalakulás ----------
     Egy képletsor szegmensekből áll: A = B = C → [A] [= B] [= C]. Minden szegmens az előzőből ALAKUL ÁT:
     ami megmarad, a régi helyéről átrepül az újra; ami eltűnik, felvillan; ami új, színesen jelenik meg.
     Így látszik, mi lett miből (egyszerűsítés, kiemelés, behelyettesítés). */
  const VALT = new Set(['=', '≈']);
  const tartalom = (n) => !!(n.textContent.replace(/[\s​]/g, '') || n.querySelector('svg, .frac-line'));
  function szegmensek(sor) {
    const html = sor.querySelector('.katex-html');
    if (!html) return [];
    const segs = [[]];
    for (const base of html.children) for (const c of base.children) {
      if (c.classList.contains('strut')) continue;
      if (c.classList.contains('mrel') && VALT.has(c.textContent) && segs[segs.length - 1].some(tartalom)) segs.push([]);
      segs[segs.length - 1].push(c);
    }
    // a sorvégi magányos „=” az előző szegmenssel együtt jelenik meg
    const ki = [];
    segs.forEach((g) => {
      if (ki.length && !g.some((n) => !n.classList.contains('mrel') && tartalom(n))) ki[ki.length - 1].push(...g);
      else ki.push(g);
    });
    const segs2 = ki.filter((g) => g.some(tartalom));
    if (segs2.length >= 2) {
      const elso = glifek(segs2[0]);
      const folyt = segs2[0][0].classList.contains('mrel');
      // „f'(x) = …”, „y = …”: a név nem külön lépés
      const nev = !folyt && elso.length <= 6 && !elso.some((g) => g.alak || /[0-9]/.test(g.k));
      // „2x − 4 = 0”: az egyenlet két oldala együtt jelenik meg
      const egyenlet = segs2.length === 2 && glifek(segs2[1]).length <= 2;
      if (nev || egyenlet) segs2.splice(0, 2, [...segs2[0], ...segs2[1]]);
    }
    return segs2;
  }
  /** A szegmens jelei (betű, szám, műveleti jel, törtvonal, gyökjel) a DOM sorrendjében. */
  function glifek(nodes) {
    const out = [];
    const jar = (el) => {
      const cl = el.classList;
      if (cl.contains('pstrut') || cl.contains('strut') || cl.contains('vlist-s') || cl.contains('mspace')) return;
      if (el.tagName.toLowerCase() === 'svg') { out.push({ el: el.parentElement, k: '§svg', alak: true }); return; }
      if (cl.contains('frac-line')) { out.push({ el, k: '§tort', alak: true }); return; }
      if (!el.children.length) { const t = el.textContent.replace(/​/g, ''); if (t.trim()) out.push({ el, k: t }); return; }
      for (const c of el.children) jar(c);
    };
    nodes.forEach(jar);
    return out;
  }
  /** Párosítás: először sorrendtartón (LCS), aztán a maradék azonos jelek (pl. a kitevő lejön együtthatónak). */
  function parosit(A, B) {
    const n = A.length, m = B.length;
    const T = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) T[i][j] = A[i].k === B[j].k ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
    const par = [], ua = new Set(), ub = new Set();
    let i = 0, j = 0;
    while (i < n && j < m) {
      if (A[i].k === B[j].k) { par.push([i, j]); ua.add(i); ub.add(j); i++; j++; }
      else if (T[i + 1][j] >= T[i][j + 1]) i++;
      else j++;
    }
    for (let b = 0; b < m; b++) {
      if (ub.has(b)) continue;
      const a = A.findIndex((g, x) => !ua.has(x) && g.k === B[b].k);
      if (a >= 0) { par.push([a, b]); ua.add(a); ub.add(b); }
    }
    return { par, ua, ub };
  }
  /** Ami törés után sem fér ki (telefonon a nagy törtek): kisebb betűvel, hogy ne kelljen oldalra görgetni. */
  function illeszt(el) {
    const k = el.querySelector('.katex'), d = el.querySelector('.katex-display') || el;
    if (!k || d.scrollWidth <= d.clientWidth + 1) return;
    const px = parseFloat(getComputedStyle(k).fontSize);
    let r = (d.clientWidth - 2) / d.scrollWidth;
    if (r < 0.74) { // nagyon hosszú: a műveleti jeleknél törjön, és csak a legszélesebb darabhoz igazodjon
      el.classList.add('tor');
      r = d.scrollWidth <= d.clientWidth + 1 ? 1 : (d.clientWidth - 2) / d.scrollWidth;
    }
    if (r < 1) k.style.fontSize = px * Math.max(0.6, r) + 'px';
  }
  const SZEG = 400, REPUL = 360; // ms, 1× sebességnél: szegmensek köze, ill. az átrepülés hossza
  /** Érdemes-e az új szegmenst a régiből átalakítani? Ha igen, a párosítás; ha nem, null (akkor csak megjelenik). */
  function terv(seg, src) {
    if (!src) return null;
    const U = glifek(seg), R = glifek(src);
    if (!U.length || R.length * U.length > 40000) return null;
    const { par, ua, ub } = parosit(R, U);
    if (par.length < 2 || par.length < U.length * 0.34) return null;
    return { R, U, par, ua, ub };
  }
  function atalakul(seg, tv, seb) {
    seg.forEach((n) => { n.style.opacity = ''; });
    const beuszik = () => seg.forEach((n) => n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 170 / seb, easing: 'ease-out' }));
    const sor = seg[0].closest('.lev-sor');
    const disp = sor && (sor.querySelector('.katex-display') || sor);
    if (!tv || !sor || !tv.R[0].el.isConnected || disp.scrollWidth > disp.clientWidth + 2) return beuszik();
    const { R, U, par, ua, ub } = tv;
    const D = REPUL / seb;
    const rR = R.map((g) => g.el.getBoundingClientRect()), rU = U.map((g) => g.el.getBoundingClientRect());
    const W = getComputedStyle(sor).getPropertyValue('--warn').trim() || '#ff9f0a';
    const szin = (el) => getComputedStyle(el).color;
    const ujSzin = U.map((g, b) => (ub.has(b) ? null : szin(g.el))), regiSzin = R.map((g, a) => (ua.has(a) ? null : szin(g.el)));
    sor.classList.add('repul');
    setTimeout(() => sor.classList.remove('repul'), D + 80);
    par.forEach(([a, b]) => {
      const p = rR[a], q = rU[b], g = U[b], el = g.el;
      if (!q.width || !q.height || !p.width || !p.height) return;
      const dx = p.left + p.width / 2 - (q.left + q.width / 2), dy = p.top + p.height / 2 - (q.top + q.height / 2);
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;
      const sx = g.alak ? p.width / q.width : p.height / q.height;
      const sy = g.alak ? Math.min(2, Math.max(0.5, p.height / q.height)) : sx;
      const inl = getComputedStyle(el).display === 'inline';
      if (inl) el.style.display = 'inline-block';
      const an = el.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` }, { transform: 'none' }], { duration: D, easing: 'cubic-bezier(.35,.05,.2,1)' });
      const vissza = () => { if (inl) el.style.display = ''; };
      an.onfinish = vissza; an.oncancel = vissza;
    });
    // ami új: az átrepülés végén, kiemelve jelenik meg, aztán visszaveszi a saját színét
    U.forEach((g, b) => {
      if (ub.has(b)) return;
      g.el.animate([{ opacity: 0, color: W }, { opacity: 0, color: W, offset: 0.3 }, { opacity: 1, color: W, offset: 0.5 }, { opacity: 1, color: W, offset: 0.75 }, { opacity: 1, color: ujSzin[b] }], { duration: D * 3, easing: 'ease-out' });
    });
    // ami eltűnik / megváltozik: a régi kifejezésben felvillan
    R.forEach((g, a) => {
      if (ua.has(a)) return;
      g.el.animate([{ color: regiSzin[a] }, { color: W, offset: 0.2 }, { color: W, offset: 0.7 }, { color: regiSzin[a] }], { duration: D * 2.6 });
    });
  }

  /**
   * o: { lepesek, graf?: {x, y, pi?, w?, h?}, alap?: (G) => void (a feladat alapábrája, pl. a függvény), cim? }
   */
  LEV.mount = function (host, o) {
    const L = o.lepesek || [];
    const root = h('div', 'lev');
    const bar = h('div', 'lev-bar');
    bar.innerHTML = `
      <button class="lev-b" data-a="elejere" title="Elejére" aria-label="Elejére">⟲</button>
      <button class="lev-b" data-a="elozo" title="Előző lépés (←)" aria-label="Előző lépés">◀</button>
      <button class="lev-b lev-play" data-a="play" title="Lejátszás / szünet (szóköz)">▶ Lejátszás</button>
      <button class="lev-b" data-a="kov" title="Következő lépés (→)" aria-label="Következő lépés">▶</button>
      <span class="lev-szam"><b>0</b> / ${L.length}</span>
      <span class="lev-ter"></span>
      <label class="lev-seb" title="Sebesség">
        <select aria-label="Sebesség"><option value="0.6">0,6×</option><option value="1" selected>1×</option><option value="1.5">1,5×</option><option value="2.2">2×</option></select>
      </label>
      <button class="lev-b lev-mind" data-a="mind" title="Minden lépés egyszerre">☰ Mind</button>`;
    const prog = h('div', 'lev-prog'); prog.appendChild(h('i'));
    // ábra kell, ha a feladatnak vagy bármelyik lépésnek van nézete; ha csak a lépéseknek, az első nézet az alap
    if (!o.graf) { const g = L.find((s) => s.graf); if (g) o = { ...o, graf: g.graf }; }
    let nezetKulcs = '';
    const grid = h('div', 'lev-grid' + (o.graf ? '' : ' egy'));
    const abraBox = h('div', 'lev-abra');
    const lista = h('ol', 'lev-lista');
    if (o.graf) { const gh = h('div', 'lev-g'); abraBox.appendChild(gh); grid.appendChild(abraBox); }
    grid.appendChild(lista);
    root.append(bar, prog, grid);
    host.replaceChildren(root);

    let G = null;
    if (o.graf && window.GRAF) { G = window.GRAF.make(abraBox.querySelector('.lev-g'), o.graf); nezetKulcs = JSON.stringify([o.graf.x, o.graf.y, o.graf.pi || 0]); }

    // lépések
    let elozoCsop = null;
    const li = L.map((s, i) => {
      if (s.csoport && s.csoport !== elozoCsop) lista.appendChild(h('li', 'lev-csop', LEV.H(s.csoport)));
      elozoCsop = s.csoport || elozoCsop;
      const item = h('li', 'lev-l jovo');
      const fej = h('button', 'lev-fej');
      fej.type = 'button';
      const chip = s.chip || s.eredmeny;
      fej.innerHTML = `<span class="lev-n">${i + 1}</span><span class="lev-c">${LEV.H(s.cim)}</span>` + (chip ? `<span class="lev-chip">${LEV.T(chip)}</span>` : '');
      fej.addEventListener('click', () => { pause(); go(i, true); });
      item.append(fej, h('div', 'lev-body'));
      lista.appendChild(item);
      return item;
    });

    let aktVege = 1, akt = -1, mind = false, playing = false, seb = 1, timers = [], t0 = 0, raf = 0, eltelt = 0;
    const clear = () => { timers.forEach(clearTimeout); timers = []; };

    function tolt(i, animal) {
      const s = L[i];
      const body = li[i].querySelector('.lev-body');
      const parts = [];
      if (s.miert) parts.push(h('p', 'lev-miert', LEV.H(s.miert)));
      if (s.szabaly) { const sz = h('div', 'lev-szab'); sz.innerHTML = `<span class="lev-szab-c">Szabály</span>${LEV.T(s.szabaly, true)}`; parts.push(sz); }
      const sorok = [];
      let olvas = 1300 + szoHossz(s.miert) * 30;
      (s.sorok || []).forEach((tx) => {
        let sor;
        if (tx && typeof tx === 'object') { sor = h('p', 'lev-sz', LEV.H(tx.sz)); olvas += 300 + szoHossz(tx.sz) * 28; } // a tanár mondata a képletek között
        else {
          const folyt = /^\s*(=|\\approx|\\Rightarrow|\\Longrightarrow|\\implies|\\iff|\\Leftrightarrow|\\to)/.test(tx);
          sor = h('div', 'lev-sor' + (folyt ? ' folyt' : ''), LEV.T(tx, true));
        }
        parts.push(sor); sorok.push(sor);
      });
      if (s.szegy) {
        const sh = h('div', 'lev-szegy');
        parts.push(sh);
        timers.push(setTimeout(() => {
          const ctl = window.GRAF.szamegyenes(sh, s.szegy.spec);
          ctl.mutat(s.szegy.sor ?? s.szegy.spec.sorok.length - 1, animal);
        }, 0));
      }
      let tb = null, er = null;
      if (s.tabla) { tb = LEV.tabla(s.tabla, animal); parts.push(tb); }
      if (s.eredmeny) { er = h('div', 'lev-ered', LEV.T(s.eredmeny, true)); parts.push(er); }
      if (s.megj) parts.push(h('p', 'lev-megj', LEV.H(s.megj)));
      body.replaceChildren(...parts);
      body.querySelectorAll('.lev-sor, .lev-ered').forEach(illeszt);

      // Időrend (ms, 1× sebességnél): a képlet azonnal indul, szegmensenként alakul át az előzőből.
      const mozog = animal && !reduce();
      const esem = [];
      let t = 40, elozo = null, gy = seb;
      const varBe = (n) => { if (mozog) { n.classList.add('var'); esem.push([t, () => n.classList.add('in')]); } };
      sorok.forEach((sor) => {
        if (!sor.classList.contains('lev-sor')) { varBe(sor); t += 120; return; }
        const segs = szegmensek(sor);
        if (!segs.length) { varBe(sor); t += 200; return; }
        segs.forEach((seg) => {
          const tv = mozog ? terv(seg, elozo) : null;
          if (mozog) { seg.forEach((n) => { n.style.opacity = '0'; }); esem.push([t, () => atalakul(seg, tv, gy)]); }
          t += tv ? SZEG : 190; olvas += 420; elozo = seg;
        });
      });
      if (tb) { varBe(tb); t += s.tabla.fej.length * 70 + 300; }
      if (er) { varBe(er); t += 300; }
      const suru = Math.min(2, Math.max(1, t / 2000)); // sok átalakítás egy lépésben: sűrítve, hogy a lépés kb. 2 mp alatt kész legyen
      gy = seb * suru;
      esem.forEach(([at, fn]) => timers.push(setTimeout(fn, at / gy)));
      return { vege: Math.max(t / suru + 900, olvas) };
    }

    /** A legutóbbi nézetváltás (graf) az i-edik lépésig; -1, ha nincs: akkor a feladat saját nézete él. */
    const nezetLepes = (i) => { for (let j = i; j >= 0; j--) if (L[j].graf) return j; return -1; };
    function rajzol(i, animal) {
      if (!G) return;
      const k = nezetLepes(i);
      const nz = k >= 0 ? L[k].graf : o.graf;
      const kulcs = JSON.stringify([nz.x, nz.y, nz.pi || 0]);
      G.animal = false;
      if (kulcs !== nezetKulcs) { G.ujNezet(nz.x, nz.y); nezetKulcs = kulcs; } else G.reset();
      const alap = k >= 0 ? L[k].alap || o.alap : o.alap;
      if (alap) try { alap(G); } catch (e) { console.error(e); }
      for (let j = Math.max(0, k); j <= i; j++) {
        if (!L[j].abra) continue;
        G.animal = animal && j === i;
        try { L[j].abra(G, G.animal); } catch (e) { console.error(e); }
      }
      G.animal = true;
    }

    function go(i, animal = true) {
      if (i < 0 || i >= L.length) return;
      clear();
      akt = i;
      eltelt = 0; t0 = performance.now();
      li.forEach((n, j) => {
        n.classList.toggle('akt', j === i);
        n.classList.toggle('mult', j < i);
        n.classList.toggle('jovo', j > i);
        if (j !== i && !mind) n.querySelector('.lev-body').replaceChildren();
      });
      aktVege = tolt(i, animal).vege;
      rajzol(i, animal);
      bar.querySelector('.lev-szam b').textContent = i + 1;
      const n = li[i];
      // csak a lista görgessen, ha kilóg; a lap ugráljon minél kevesebbet
      const r = n.getBoundingClientRect();
      if (r.top < 70 || r.top > window.innerHeight * 0.7) n.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'center' });
      if (o.onStep) o.onStep(i);
    }

    function hossz() { return akt >= 0 ? aktVege : 1; }
    function loop() {
      if (!playing) return;
      const p = Math.min(1, (eltelt + (performance.now() - t0) * seb) / hossz());
      prog.firstChild.style.width = ((akt + p) / L.length) * 100 + '%';
      if (p >= 1) {
        if (akt < L.length - 1) go(akt + 1); else { pause(); return; }
      }
      raf = requestAnimationFrame(loop);
    }
    function play() {
      if (!L.length) return;
      if (mind) setMind(false);
      if (akt >= L.length - 1) go(0);
      else if (akt < 0) go(0);
      playing = true; t0 = performance.now();
      bar.querySelector('.lev-play').textContent = '❚❚ Szünet';
      root.classList.add('megy');
      loop();
    }
    function pause() {
      if (playing) eltelt += (performance.now() - t0) * seb;
      playing = false;
      cancelAnimationFrame(raf);
      bar.querySelector('.lev-play').textContent = '▶ Lejátszás';
      root.classList.remove('megy');
      if (akt >= 0) prog.firstChild.style.width = ((akt + 1) / L.length) * 100 + '%';
    }
    function setMind(v) {
      mind = v;
      root.classList.toggle('mind', v);
      bar.querySelector('.lev-mind').classList.toggle('on', v);
      clear();
      if (v) {
        pause();
        li.forEach((n, j) => { n.classList.remove('jovo'); n.classList.add('mult'); tolt(j, false); });
        rajzol(L.length - 1, false);
        akt = L.length - 1;
        bar.querySelector('.lev-szam b').textContent = L.length;
        prog.firstChild.style.width = '100%';
      } else go(Math.max(0, akt), false);
    }

    bar.addEventListener('click', (e) => {
      const b = e.target.closest('[data-a]');
      if (!b) return;
      const a = b.dataset.a;
      if (a === 'play') playing ? pause() : play();
      else if (a === 'kov') { pause(); if (mind) setMind(false); go(Math.min(L.length - 1, akt + 1)); }
      else if (a === 'elozo') { pause(); if (mind) setMind(false); go(Math.max(0, akt - 1)); }
      else if (a === 'elejere') { pause(); if (mind) setMind(false); go(0); play(); }
      else if (a === 'mind') setMind(!mind);
    });
    bar.querySelector('select').addEventListener('change', (e) => {
      if (playing) { eltelt += (performance.now() - t0) * seb; t0 = performance.now(); }
      seb = +e.target.value;
    });

    // Összetartozó színes részek kiemelése (rámutatás / koppintás)
    const KCL = ['k1', 'k2', 'k3', 'k4', 'k5', 'k6'];
    const lit = (k) => { KCL.forEach((c) => root.classList.toggle('lit-' + c, c === k)); };
    root.addEventListener('mouseover', (e) => {
      const n = e.target.closest('.k1,.k2,.k3,.k4,.k5,.k6');
      lit(n ? KCL.find((c) => n.classList.contains(c)) : null);
    });
    root.addEventListener('mouseleave', () => lit(null));
    root.addEventListener('click', (e) => {
      const n = e.target.closest('.lev-body .k1,.lev-body .k2,.lev-body .k3,.lev-body .k4,.lev-body .k5,.lev-body .k6');
      if (n) lit(KCL.find((c) => n.classList.contains(c)));
    });

    const key = (e) => {
      if (!root.isConnected) { document.removeEventListener('keydown', key); return; }
      if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement && document.activeElement.tagName)) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); pause(); if (mind) setMind(false); go(Math.min(L.length - 1, akt + 1)); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); pause(); if (mind) setMind(false); go(Math.max(0, akt - 1)); }
      else if (e.key === ' ' && root.getBoundingClientRect().top < window.innerHeight) { e.preventDefault(); playing ? pause() : play(); }
    };
    document.addEventListener('keydown', key);

    if (G) { G.animal = false; if (o.alap) o.alap(G); G.animal = true; }
    return {
      el: root, G,
      go: (i) => { pause(); go(i); }, play, pause,
      mind: () => setMind(true),
      destroy() { pause(); clear(); document.removeEventListener('keydown', key); root.remove(); },
    };
  };
})();
