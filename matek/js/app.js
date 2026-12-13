/* Matek 1 — alkalmazás: hash-router, nézetek, haladás (localStorage 'mat.v1').
   Nézetek: #/ (kezdőlap) · #/f/<tipus>?s=<seed> (feladat) · #/gyak (témaválasztó)
            #/minta (a négy mintavizsga) · #/minta/<A–D> (feladatlap megoldással; ?f=<n>: az n. feladat megoldása nyitva)
            #/proba?s=<seed> (próbavizsga) · #/kepletlap (képletek a tananyagból)
            #/kartyak (villámkártyák: deriválási, integrálási szabályok és képletek; js/kartyak.js)
   SAJÁT: nincs forrás — a felület szövegei (címek, gombok, tippek, súgó- és eredménymondatok) saját szövegek.
   A feladatok szövege a data/minta.js-ből és a generátorokból jön, a képletek forrása a kártyák alján. */
(function () {
  'use strict';
  const { M, MAT, LEV, VAL, GRAF, MENO } = window;
  const $ = (s, r = document) => r.querySelector(s);
  const app = $('#app');
  const h = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const tex = String.raw;

  /* ---------- Haladás ---------- */
  const KEY = 'mat.v1';
  let S = { t: {}, nap: {} };
  try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const jelol = (id, ok) => {
    const t = (S.t[id] = S.t[id] || { j: 0, r: 0 });
    ok ? t.j++ : t.r++;
    const d = MENO.nap(); // helyi dátum: éjfélkor vált a nap, nem UTC szerint
    S.nap[d] = (S.nap[d] || 0) + 1;
    save();
    const uz = MENO.esemeny(id, ok); // napi cél, begyakorlás, sorozat
    if (uz) setTimeout(() => toast(uz), 700);
  };
  const osszJo = () => Object.values(S.t).reduce((s, t) => s + t.j, 0);

  /* ---------- Téma ---------- */
  $('#themeBtn').addEventListener('click', () => {
    const cur = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = cur;
    try { localStorage.setItem('mat.theme', cur); } catch (e) {}
  });

  /* ---------- Segédek ---------- */
  let toastT = 0;
  const toast = (s) => { const t = $('#toast'); t.textContent = s; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200); };
  const setC = (c) => document.documentElement.style.setProperty('--c', c || '#2997FF');
  let leave = [];
  const onLeave = (f) => leave.push(f);
  function reveal(root) {
    const els = root.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach((e) => io.observe(e));
    onLeave(() => io.disconnect());
  }
  // kártyákon a fény követi az egeret
  document.addEventListener('pointermove', (e) => {
    const c = e.target.closest && e.target.closest('.card');
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', e.clientX - r.left + 'px');
    c.style.setProperty('--my', e.clientY - r.top + 'px');
  });
  const szavak = (s) => s.split(' ').map((w, i) => `<span class="w" style="animation-delay:${80 + i * 70}ms">${w}</span>`).join(' ');
  /** Pontszám fél pontra kerekítve, tizedesponttal (a tulajdonos kérése). */
  const szam = (x) => String(Math.round(x * 2) / 2);

  /* ---------- Kezdőlap ---------- */
  function home() {
    setC('#2997FF');
    const v = h('div', 'view');
    const db = MAT.tipusok.length;
    const aj = Object.keys(S.t).length ? MENO.ajanlott() : null; // aki már gyakorolt, ott folytatja, ahol a leggyengébb
    v.innerHTML = `
      <section class="wrap hero mid">
        <p class="eyebrow">SZE · Matematika 1 · MSTM001</p>
        <h1 class="h-hero word-rise">${szavak('Matek, lépésről')}<br><span class="dim">${szavak('lépésre.')}</span></h1>
        <p class="lead">Végtelen sok vizsgafeladat, <b>animált levezetéssel</b>. Minden lépésnél látod, <b>miért annyi, amennyi</b> — a tanár menetével és jelölésével.</p>
        <div class="row">
          <a class="btn" href="#/f/${(aj || MENO.ajanlott()).id}?s=${M.ujSeed()}">${aj ? 'Folytatás' : 'Kezdjük egy feladattal'}</a>
          <a class="btn ghost" href="#/gyak">Témák</a>
          <button class="btn ghost" data-meno="kereso" aria-label="Keresés">Keresés <kbd>Ctrl K</kbd></button>
        </div>
        <div class="hero-abra card" id="heroAbra" aria-hidden="true"></div>
        <p class="hero-tipp">Húzd végig rajta az egeret vagy az ujjad: az érintő meredeksége a derivált.</p>
      </section>
      <section class="wrap mn-ma-szek" id="maSav">${MENO.maSav()}</section>
      <section class="wrap">
        <div class="sec-head reveal"><div><p class="eyebrow">A vizsga 8 feladata</p><h2 class="h2">Pont úgy, mint a ZH-n.</h2></div>
          <p class="muted small">${db} feladattípus · ${osszJo()} megoldott feladat</p></div>
        <div class="grid vf-grid">${MAT.VF.map(vfKartya).join('')}</div>
      </section>
      <section class="wrap tav">
        <div class="sec-head reveal"><div><p class="eyebrow">Vizsgára készülsz?</p><h2 class="h2">Próbáld ki élesben.</h2></div></div>
        <div class="grid" style="--min:260px">
          ${[
            ['#/minta', 'A', 'Mintavizsgák', 'A négy minta (A–D), szó szerint. Oldd meg, aztán nézd meg a megoldást.'],
            ['#/proba', '⏱', 'Próbavizsga', 'Nyolc feladat új számokkal, stopperrel. Beadás után pont és levezetés.'],
            ['#/kepletlap', '∑', 'Képletek', 'Ami a tananyagban van, a tanár jelölésével. Mindegyiknél ott a forrás.'],
            ['#/kartyak', '⇄', 'Villámkártyák', `${window.KARTYA.osszes()} kártya: deriválási és integrálási szabályok, képletek. Fordítsd meg, és jelöld, tudod-e.`],
          ].map(([href, i, c, s]) => `<a class="card reveal feat" href="${href}"><span class="feat-i">${i}</span><h3 class="h3">${c}</h3><p class="muted">${s}</p></a>`).join('')}
        </div>
      </section>
      <section class="wrap tav">
        <div class="grid" style="--min:260px">
          ${[
            ['∞', 'Végtelen feladat', 'Minden feladat véletlen számokkal készül. Ugyanaz a link mindig ugyanazt adja: megoszthatod.'],
            ['▶', 'Animált levezetés', 'Lejátszás, léptetés, sebesség. Az ábra lépésről lépésre épül fel.'],
            ['◐', 'Színkód', 'Mutass rá egy színes részre: minden lépésben felvillan, honnan jött és hova megy.'],
            ['✓', 'Okos ellenőrzés', 'Bármelyik helyes alakot elfogadja: √x vagy x^(1/2), összevonva vagy anélkül.'],
          ].map(([i, c, s]) => `<div class="card reveal feat"><span class="feat-i">${i}</span><h3 class="h3">${c}</h3><p class="muted">${s}</p></div>`).join('')}
        </div>
      </section>`;
    app.replaceChildren(v);
    reveal(v);
    heroAbra($('#heroAbra', v));
    // a napi cél átállítása után a „Ma” sáv is frissül
    const ujMa = () => { const m = $('#maSav', v); if (m) { m.innerHTML = MENO.maSav(); m.querySelectorAll('.reveal').forEach((e) => e.classList.add('in')); } };
    document.addEventListener('meno:valt', ujMa);
    onLeave(() => document.removeEventListener('meno:valt', ujMa));
  }
  function vfKartya(vf) {
    const ts = MAT.vfTipusok(vf.n);
    const linkek = ts.length
      ? ts.map((t) => `<a href="#/f/${t.id}?s=${M.ujSeed()}"${MENO.szint(t.id, S) >= 3 ? ' class="kesz"' : ''}>${esc(t.nev)}${S.t[t.id] && S.t[t.id].j ? MENO.szintJel(t.id, S) : ''}</a>`).join('')
      : '<span class="pill">Hamarosan</span>';
    const p = Math.round(MENO.vfArany(vf.n, S) * 100);
    return `<div class="card vf reveal" style="--tc:${vf.c}">
      <span class="vf-pont">${p >= 100 ? '<b class="vf-kesz">✓ Begyakorolva</b>' : ''}${vf.pont} p</span>
      <span class="vf-n" style="--p:${p}%">${vf.n}</span>
      <h3 class="vf-cim">${vf.cim}</h3>
      <p class="muted small" style="margin:0">${vf.al}</p>
      <div class="vf-tip">${linkek}</div>
    </div>`;
  }
  /** Hero: görbe, rajta végigcsúszó érintő — a derivált „élőben” */
  function heroAbra(host) {
    const f = (x) => 0.18 * x * x * x - 1.1 * x + 0.4 * Math.sin(2 * x);
    const df = (x) => 0.54 * x * x - 1.1 + 0.8 * Math.cos(2 * x);
    const G = GRAF.make(host, { x: [-3.4, 3.4], y: [-3.2, 3.2], w: 900, h: 340 });
    G.fn(f, { k: 'k1', ms: 1800 });
    let t0 = performance.now(), raf = 0;
    // egérrel / ujjal húzva az érintő a mutatót követi; ha elengeded, onnan csúszik tovább magától
    let cel = null, x0 = 0;
    const svg = $('svg', host);
    const kovet = (e) => {
      const r = svg.getBoundingClientRect();
      cel = Math.max(-2.9, Math.min(2.9, -3.4 + (((e.clientX - r.left) / r.width) * 900 - 34) / 850 * 6.8));
    };
    const elenged = () => { if (cel != null) { t0 = performance.now() - Math.asin(Math.max(-1, Math.min(1, x0 / 2.7))) * 2600; cel = null; } };
    host.addEventListener('pointermove', kovet);
    host.addEventListener('pointerdown', kovet);
    host.addEventListener('pointerleave', elenged);
    host.addEventListener('pointercancel', elenged);
    const tick = (t) => {
      x0 = cel != null ? x0 + (cel - x0) * 0.2 : Math.sin((t - t0) / 2600) * 2.7;
      const m = df(x0), y0 = f(x0);
      G.torol('e'); G.torol('p'); G.torol('m');
      const save = G.animal; G.animal = false;
      G.vonal(x0 - 1.6, y0 - 1.6 * m, x0 + 1.6, y0 + 1.6 * m, { k: 'k2', id: 'e', w: 3 });
      G.pont(x0, y0, { k: 'k2', id: 'p' });
      G.szoveg(x0, y0 + (m > 0 ? -0.75 : 0.95), `f′ = ${m.toFixed(2)}`, { k: m >= 0 ? 'ok' : 'bad', id: 'm' });
      G.animal = save;
      raf = requestAnimationFrame(tick);
    };
    const start = setTimeout(() => { raf = requestAnimationFrame(tick); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1700);
    onLeave(() => { clearTimeout(start); cancelAnimationFrame(raf); });
  }

  /* ---------- Témák ---------- */
  function gyak() {
    setC('#2997FF');
    const v = h('div', 'view');
    v.innerHTML = `<section class="wrap fh"><p class="eyebrow">Gyakorlás</p><h1 class="h1">Válassz témát.</h1>
      <p class="lead">A vizsga sorrendjében. Minden kattintás új, véletlen feladat.</p></section>
      <section class="wrap"><div class="grid vf-grid">${MAT.VF.map(vfKartya).join('')}</div></section>`;
    app.replaceChildren(v);
    reveal(v);
  }

  /* ---------- Feladatblokk: válaszmezők, gombok, levezetés (feladat, mintavizsga, próbavizsga) ---------- */
  // Egyszerre egy levezetés él az oldalon: a LEV.mount a dokumentumra tesz billentyűfigyelőt (← → szóköz).
  let levAkt = null;
  const LEV_FEJ = '<div class="sec-head"><div><p class="eyebrow">Levezetés</p><h2 class="h2">Miért annyi, amennyi?</h2></div><p class="muted small">← → léptet · szóköz: lejátszás · mutass a színes részekre</p></div>';
  const levFej = (cim) => `<div class="sec-head"><div><p class="eyebrow">Levezetés · ${esc(cim)}</p><h3 class="h3">Miért annyi, amennyi?</h3></div><p class="muted small">← → léptet · szóköz: lejátszás</p></div>`;
  /** Vizsgán az Enter a következő mezőre ugrik. */
  const kovMezo = (inp) => {
    const all = [...app.querySelectorAll('.vm-in:not(:disabled)')];
    const n = all[all.indexOf(inp) + 1];
    n ? n.focus() : inp.blur();
  };
  /**
   * F: feladat ({ szoveg, valaszok, tipp?, lepesek, graf?, alap? }); rajzos, ha nincs válaszmezője.
   * o: { cls, szoveg (a feladat szövege is), jel (részbetű a szöveg elé), vizsga (gombok csak a beadás után),
   *      uj (az „Új feladat” link), levFej (HTML), jelol(ok) (haladás), onValt() (a rajz önértékelése változott) }
   * Vissza: { el, levEl, mezok, rajz, onert, ellenoriz(), megold(play), bead() → mezőnkénti eredmény, bezar(), setOnert(v) }
   */
  function blokk(F, o = {}) {
    const rajz = !(F.valaszok && F.valaszok.length);
    const el = h('div', o.cls || 'feladat');
    const gombok = o.vizsga
      ? '<button class="btn ghost" data-a="meg">Levezetés</button>' +
        (rajz ? '<span class="onert">Jó lett a rajz? <button class="chip" data-a="jo">✓ Igen</button><button class="chip" data-a="rossz">✗ Nem</button></span>' : '')
      : (rajz
        ? '<button class="btn" data-a="meg">Levezetés</button><button class="btn ghost" data-a="tipp">Tipp</button>'
        : '<button class="btn" data-a="ell">Ellenőrzés</button><button class="btn ghost" data-a="tipp">Tipp</button><button class="btn ghost" data-a="meg">Levezetés</button>') +
        '<span class="lev-ter"></span>' +
        (o.uj ? `<a class="btn ghost" href="${o.uj}">Új feladat ↻</a>` : '');
    el.innerHTML = `
      ${o.szoveg ? `<div class="szoveg">${o.jel ? `<span class="resz-jel">${esc(o.jel)}</span>` : ''}${LEV.H(F.szoveg)}</div>` : ''}
      ${rajz ? '<p class="rajz-tipp">Rajzold le papíron, aztán nézd meg a mintamegoldást.</p>' : '<div class="valaszok"></div>'}
      <div class="akciok"${o.vizsga ? ' hidden' : ''}>${gombok}</div>
      <div class="tipp-hely"></div>
      <div class="ered-hely"></div>`;
    const levEl = h('div', 'megoldas');
    // Enter: ellenőrzés; ha már jó, a második Enter a következő feladatra visz
    let siker = false;
    const mezok = rajz ? [] : F.valaszok.map((s) => { const m = VAL.mezo(s, () => (o.vizsga ? kovMezo(m.input) : siker && o.uj ? (location.hash = o.uj.slice(1)) : ellenoriz())); return m; });
    if (!rajz) $('.valaszok', el).append(...mezok.map((m) => m.el));
    el.addEventListener('input', () => { siker = false; });
    let kesz = false, lev = null;
    const ctl = { el, levEl, mezok, rajz, onert: null, ellenoriz, megold, bead, bezar, setOnert };
    const jel = (ok) => { if (!kesz && o.jelol) o.jelol(ok); kesz = true; };
    function ellenoriz() {
      const r = mezok.map((m) => m.ellenoriz());
      if (r.some((x) => x.ures)) { toast('Írd be a választ (vagy nézd meg a levezetést).'); return; }
      const ok = r.every((x) => x.ok);
      jel(ok);
      siker = ok;
      $('.ered-hely', el).innerHTML = ok
        ? `<div class="ered-sav ok"><span class="big">✓</span> <span>Helyes! ${r.some((x) => x.msg) ? '' : 'Nézd meg a levezetést is, vagy jöhet a következő.'}</span>
            <span class="ered-gombok">${o.tovabb ? o.tovabb() : ''}${o.uj ? `<a class="btn sm ok" href="${o.uj}">Következő → <span class="mn-kbd" aria-hidden="true">Enter</span></a>` : ''}</span></div>`
        : '<div class="ered-sav rossz"><span class="big">✗</span> Még nem jó. Próbáld újra, vagy játszd le a levezetést.</div>';
      if (ok) konfetti();
      else { el.classList.remove('raz'); void el.offsetWidth; el.classList.add('raz'); }
      if (o.utana) o.utana(ok);
    }
    function megold(play) {
      mezok.forEach((m) => m.helyesMutat());
      if (lev) { levEl.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      if (levAkt && levAkt !== ctl) levAkt.bezar();
      levAkt = ctl;
      levEl.innerHTML = (o.levFej || LEV_FEJ) + '<div class="lev-host"></div>';
      lev = LEV.mount($('.lev-host', levEl), { lepesek: F.lepesek || [], graf: F.graf, alap: F.alap });
      levEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (play) setTimeout(() => lev && lev.play(), 500);
    }
    function bezar() {
      if (lev) { lev.destroy(); lev = null; }
      levEl.replaceChildren();
      if (levAkt === ctl) levAkt = null;
    }
    /** Vizsga: lezárja a mezőket, megjelöli a jót és a rosszat, és előhozza a Levezetés gombot. */
    function bead() {
      const r = mezok.map((m) => {
        const x = m.ellenoriz();
        m.input.disabled = true;
        if (!x.ok) m.helyesMutat();
        return x;
      });
      el.classList.add('zarva');
      $('.akciok', el).hidden = false;
      return r;
    }
    function setOnert(v) {
      ctl.onert = v;
      el.querySelectorAll('.onert .chip').forEach((b) => b.classList.toggle('on', (b.dataset.a === 'jo') === v));
    }
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-a]');
      if (!b) return;
      const a = b.dataset.a;
      if (a === 'ell') ellenoriz();
      else if (a === 'meg') { if (!rajz) jel(false); megold(true); }
      else if (a === 'tipp') $('.tipp-hely', el).innerHTML = `<div class="tipp">${LEV.H(F.tipp || 'Kezdd az első lépéssel: mi az utolsó művelet?')}</div>`;
      else if (a === 'jo' || a === 'rossz') { setOnert(a === 'jo'); if (o.onValt) o.onValt(); }
    });
    return ctl;
  }

  /* ---------- Feladat ---------- */
  function feladat(id, seed) {
    const t = MAT.byId[id];
    if (!t) return home();
    if (!seed) { location.replace(`#/f/${id}?s=${M.ujSeed()}`); return; }
    const vf = MAT.vf(t.vf);
    setC(vf.c);
    let F;
    try { F = MAT.general(id, seed); } catch (e) { console.error(e); app.innerHTML = `<section class="wrap fh"><h1 class="h2">Hiba a feladat előállításakor</h1><p class="muted">${esc(e.message || e)}</p><a class="btn" href="#/f/${id}?s=${M.ujSeed()}">Másik feladat</a></section>`; return; }
    const v = h('div', 'view');
    v.innerHTML = `
      <section class="wrap fh">
        <div class="row"><a class="pill c" href="#/gyak">${vf.n}. feladat · ${esc(vf.cim)}</a><span class="pill">${esc(t.nev)} <span id="szintJel">${MENO.szintJel(id)}</span></span><span class="pill" title="Ezzel a kóddal ugyanez a feladat jön újra">#${esc(seed)}</span></div>
        <h1 class="h1">${LEV.H(F.cim || t.nev)}</h1>
      </section>
      <section class="wrap"></section>`;
    const B = blokk(F, {
      szoveg: true, uj: `#/f/${id}?s=${M.ujSeed()}`, jelol: (ok) => jelol(id, ok),
      utana: () => { const j = $('#szintJel', v); if (j) j.innerHTML = MENO.szintJel(id); },
      // ha ez a típus már megy (három jó megoldás), a leggyengébb másik típust is felkínálja
      tovabb: () => {
        const m = MENO.szint(id) >= 3 ? MENO.ajanlott(id) : null;
        return m && MENO.szint(m.id) < 3 ? `<a class="btn sm ghost" href="#/f/${m.id}?s=${M.ujSeed()}">Más téma: ${esc(m.nev)}</a>` : '';
      },
    });
    B.levEl.id = 'megoldas';
    v.lastElementChild.append(B.el, B.levEl);
    app.replaceChildren(v);
    setTimeout(() => B.mezok[0] && B.mezok[0].input.focus({ preventScroll: true }), 300);
  }

  /* ---------- Mintavizsgák ---------- */
  const lapok = () => MAT.mintaLapok || [];
  const mintaFv = (k) => (MAT.minta && typeof MAT.minta[k] === 'function' ? MAT.minta[k] : null);
  const lapPont = (L) => L.feladatok.reduce((s, f) => s + f.pont, 0);

  function mintaLista() {
    setC('#2997FF');
    const v = h('div', 'view');
    v.innerHTML = `
      <section class="wrap fh">
        <p class="eyebrow">Mintavizsgák</p>
        <h1 class="h1">A négy minta.</h1>
        <p class="lead">Az A, B, C és D feladatsor, szó szerint. Oldd meg papíron, aztán nézd meg a megoldást, lépésről lépésre.</p>
      </section>
      <section class="wrap">
        <div class="grid" style="--min:250px">${lapok().map(mintaKartya).join('')}</div>
        <p class="muted small" style="margin:16px 0 0">Színes szám: ahhoz a feladathoz már van megoldás.</p>
      </section>
      <section class="wrap tav">
        <a class="card cta-k reveal" href="#/proba">
          <span class="minta-betu" aria-hidden="true">⏱</span>
          <div><p class="eyebrow">Új számokkal</p><h2 class="h3">Próbavizsga</h2><p class="muted">Ugyanez a nyolc feladat, véletlen számokkal. Beadod, és látod a pontodat.</p></div>
          <span class="btn sm">Indítás</span>
        </a>
      </section>`;
    app.replaceChildren(v);
    reveal(v);
  }
  function mintaKartya(L) {
    const van = L.feladatok.filter((f) => mintaFv(L.id + f.n)).length;
    const pontok = L.feladatok.map((f) => {
      const vf = MAT.vf(f.n);
      return `<span class="pd${mintaFv(L.id + f.n) ? ' van' : ''}" style="--c:${vf ? vf.c : '#2997FF'}" title="${f.n}. feladat${vf ? ' · ' + esc(vf.cim) : ''}">${f.n}</span>`;
    }).join('');
    return `<a class="card minta-k reveal" href="#/minta/${L.id}">
        <span class="minta-betu">${L.id}</span>
        <h3 class="h3">${esc(L.cim)}</h3>
        <p class="muted small">${L.feladatok.length} feladat · ${lapPont(L)} pont</p>
        <div class="pd-sor">${pontok}</div>
        <p class="small muted">${van ? `Megoldás: ${van} / ${L.feladatok.length} feladathoz` : 'A megoldások hamarosan jönnek.'}</p>
      </a>`;
  }
  function mintaLap(id, nyit) {
    const L = lapok().find((x) => x.id === String(id).toUpperCase());
    if (!L) { location.replace('#/minta'); return; }
    setC('#2997FF');
    const i = lapok().indexOf(L), elozo = lapok()[i - 1], kov = lapok()[i + 1];
    const v = h('div', 'view');
    v.innerHTML = `
      <section class="wrap fh">
        <div class="row"><a class="pill c" href="#/minta">Mintavizsgák</a><span class="pill">${L.feladatok.length} feladat · ${lapPont(L)} pont</span></div>
        <h1 class="h1">${esc(L.cim)}</h1>
        <p class="lead">Szó szerint, ahogy a mintán. Oldd meg papíron, aztán nyisd ki a megoldást.</p>
        <nav class="row lap-valt" aria-label="Mintavizsgák">${lapok().map((x) => `<a class="chip${x === L ? ' on' : ''}" href="#/minta/${x.id}"${x === L ? ' aria-current="page"' : ''}>${x.id}</a>`).join('')}</nav>
      </section>
      <section class="wrap"><div class="lap"></div></section>
      <section class="wrap"><div class="row lap-lapoz">
        ${elozo ? `<a class="btn ghost" href="#/minta/${elozo.id}">← ${esc(elozo.cim)}</a>` : '<span></span>'}
        ${kov ? `<a class="btn ghost" href="#/minta/${kov.id}">${esc(kov.cim)} →</a>` : '<a class="btn" href="#/proba">Próbavizsga →</a>'}
      </div></section>`;
    const lap = $('.lap', v);
    L.feladatok.forEach((f) => lap.append(...mintaFeladat(L, f)));
    app.replaceChildren(v);
    const art = nyit && $('#lap-' + parseInt(nyit, 10), v);
    if (art) {
      const b = $('[data-a="megoldas"]', art);
      if (b) b.click();
      art.scrollIntoView({ block: 'start' });
    }
  }
  /** Egy feladat a lapon: a szöveg szó szerint, alatta a Megoldás (MAT.minta['A3'] stb.), ha már van. */
  function mintaFeladat(L, f) {
    const vf = MAT.vf(f.n) || { n: f.n, cim: '', c: '#2997FF' };
    const k = L.id + f.n;
    const fv = mintaFv(k);
    const ts = MAT.vfTipusok(f.n);
    const hasonlo = ts.length ? ts[Math.floor(Math.random() * ts.length)] : null;
    const art = h('article', 'card vf lap-f');
    art.id = 'lap-' + f.n;
    art.style.cssText = `--c:${vf.c};--tc:${vf.c}`;
    const reszek = (f.reszek || []).map((r) => `<div class="lap-resz"><span class="resz-jel">${r.j}</span><div class="lap-resz-s">${LEV.H(r.s)}${r.megj ? `<span class="lap-megj">${esc(r.megj)}</span>` : ''}</div></div>`).join('');
    art.innerHTML = `
      <header class="lap-fej"><span class="vf-n">${f.n}</span><span class="lap-tema">${esc(vf.cim)}</span><span class="lap-pont">${f.pont} pont</span></header>
      <div class="szoveg lap-szoveg">${f.s ? `<p>${LEV.H(f.s)}</p>` : ''}${reszek}</div>
      <div class="row lap-gombok">
        ${fv ? '<button class="btn sm" data-a="megoldas">Megoldás</button>' : '<span class="pill">Megoldás: hamarosan</span>'}
        ${hasonlo ? `<a class="btn sm ghost" href="#/f/${hasonlo.id}?s=${M.ujSeed()}">Hasonló feladat ↻</a>` : ''}
      </div>
      <div class="lap-meg"></div>`;
    const levek = h('div', 'lap-lev');
    let B = null;
    art.addEventListener('click', (e) => {
      const b = e.target.closest('[data-a="megoldas"]');
      if (!b) return;
      const hely = $('.lap-meg', art);
      if (B) { B.forEach((x) => x.bezar()); B = null; hely.replaceChildren(); levek.replaceChildren(); b.textContent = 'Megoldás'; return; }
      let F;
      try { F = fv(); } catch (err) { console.error(err); }
      if (!F) { toast('Ezt a megoldást most nem sikerült előállítani.'); return; }
      // egy feladat minden részével, vagy részenként egy-egy feladat (tömb / { reszek })
      const lista = Array.isArray(F) ? F : Array.isArray(F.reszek) ? F.reszek : [F];
      B = lista.map((x, i) => {
        const jel = lista.length > 1 ? x.resz || 'abcdef'[i] : '';
        const blk = blokk(x, { cls: 'lap-blokk', levFej: levFej(`${f.n}. feladat${jel ? ` (${jel})` : ''}`), jelol: (ok) => jelol(`minta:${k}${jel}`, ok) });
        if (jel) blk.el.prepend(h('p', 'lap-blokk-jel', `<span class="resz-jel">${esc(jel)}</span>`));
        hely.append(blk.el);
        levek.append(blk.levEl);
        return blk;
      });
      b.textContent = 'Megoldás elrejtése';
    });
    return [art, levek];
  }

  /* ---------- Próbavizsga ---------- */
  // Egy rész pontja a típus saját pontja (t.pont), ha a részek összege a MAT.VF pontsávjába esik (pl. 6 + 7 = 13 a „12–13”-ban).
  // SAJÁT: nincs forrás — különben az A, B és D minta pontja (12, 14, 12, 14, 12, 10, 12, 14; összesen 100), egyenlően a részek között;
  //        egy rész a jó mezők arányában kap pontot; a rajzos részt a diák maga értékeli a levezetés alapján.
  const PROBA_PONT = [12, 14, 12, 14, 12, 10, 12, 14];
  const oszt = (p, n) => Array.from({ length: n }, (_, i) => Math.floor(p / n) + (i < p % n ? 1 : 0));
  const pontSav = (s) => { const m = String(s || '').match(/\d+/g); return m ? [+m[0], +m[m.length - 1]] : null; };
  function reszPontok(vf, tk) {
    const sajat = tk.map((t) => +t.pont || 0), ossz = sajat.reduce((s, p) => s + p, 0);
    const sav = pontSav(vf.pont);
    if (sav && sajat.every((p) => p > 0) && ossz >= sav[0] && ossz <= sav[1]) return sajat;
    return oszt(PROBA_PONT[vf.n - 1] ?? (sav ? sav[0] : 12), tk.length);
  }
  const idoFmt = (ms) => {
    const s = Math.floor(ms / 1000), o = Math.floor(s / 3600), p = Math.floor((s % 3600) / 60), mp = String(s % 60).padStart(2, '0');
    return o ? `${o}:${String(p).padStart(2, '0')}:${mp}` : `${p}:${mp}`;
  };
  /** A vizsga seedből: feladatonként vagy egy egész típus (resz nélkül), vagy az 'a', 'b', 'c' részből egy-egy típus. */
  // Ha egy generátor egy seedre hibát dob, a seedből képzett következő seeddel újra próbálja: így is determinisztikus marad.
  function generalBiztos(id, s) {
    for (let i = 0; i < 6; i++) {
      const si = i ? `${s}~${i}` : s;
      try { const F = MAT.general(id, si); if (F) return F; } catch (e) { console.warn(`${id} (s=${si}):`, e.message || e); }
    }
    console.error(`${id} (s=${s}): a generátor hat próbálkozásra sem adott feladatot.`);
    return null;
  }
  function probaSor(seed) {
    const rng = M.rng('proba:' + seed);
    return MAT.VF.map((vf) => {
      const ts = MAT.vfTipusok(vf.n);
      const egesz = ts.filter((t) => t.resz == null);
      const betuk = [...new Set(ts.map((t) => t.resz).filter((b) => b != null))].sort();
      const db = egesz.length + (betuk.length ? 1 : 0);
      if (!db) return { vf, pont: PROBA_PONT[vf.n - 1] ?? 12, reszek: [] };
      const k = rng.int(0, db - 1);
      const tk = k < egesz.length ? [egesz[k]] : betuk.map((b) => rng.pick(ts.filter((t) => t.resz === b)));
      const pontok = reszPontok(vf, tk);
      return {
        vf, pont: pontok.reduce((s, p) => s + p, 0),
        reszek: tk.map((t, i) => {
          const F = generalBiztos(t.id, `${seed}.${vf.n}${t.resz || ''}`);
          return { t, F, pont: pontok[i], jel: tk.length > 1 ? t.resz : '', kulcs: `${vf.n}${t.resz || ''}` };
        }),
      };
    });
  }
  function proba(seed0) {
    const seed = String(seed0 || '').replace(/[^\w-]/g, '').slice(0, 24);
    if (!seed) { location.replace(`#/proba?s=${M.ujSeed()}`); return; }
    setC('#2997FF');
    // a kitöltés és a stopper a lapon marad (sessionStorage), ha közben átnézel a Képletekre
    const TAR = 'mat.proba.' + seed;
    const X = probaSor(seed);
    // ujjlenyomat: ha közben új feladattípus jött, ugyanaz a seed más vizsgát ad — akkor tiszta lappal indul
    const ujj = X.map((x) => x.reszek.map((R) => R.t.id).join('+')).join('|');
    let st = { v: {}, ido: 0, start: null, beadva: false, onert: {}, ujj };
    try { const r = JSON.parse(sessionStorage.getItem(TAR) || 'null'); if (r && r.ujj === ujj) st = Object.assign(st, r); } catch (e) {}
    const ment = () => { try { sessionStorage.setItem(TAR, JSON.stringify(st)); } catch (e) {} };
    const uj = `#/proba?s=${M.ujSeed()}`;
    const v = h('div', 'view');
    v.innerHTML = `
      <section class="wrap fh">
        <div class="row"><span class="pill c">Próbavizsga</span><span class="pill" title="Ezzel a kóddal ugyanez a vizsga jön újra">#${esc(seed)}</span></div>
        <h1 class="h1">Próbavizsga</h1>
        <p class="lead">Nyolc feladat, mint a ZH-n, új számokkal. A végén beadod, és megkapod a pontodat meg a levezetéseket.</p>
      </section>
      <section class="wrap">
        <div class="vizsga-fej proba-fej">
          <span class="ora" aria-label="Eltelt idő">0:00</span>
          <button class="btn sm ghost" data-a="ora">▶ Stopper</button>
          <span class="lev-ter"></span>
          <span class="muted small proba-kit"></span>
          <button class="btn sm" data-a="bead">Beadás</button>
          <a class="btn sm ghost" href="${uj}" data-uj hidden>Új próbavizsga ↻</a>
        </div>
        <div class="proba-ered" hidden></div>
        <div class="lap proba-lista"></div>
        <div class="row proba-veg">
          <button class="btn" data-a="bead">Beadás</button>
          <a class="btn ghost" href="${uj}">Új próbavizsga ↻</a>
        </div>
      </section>`;
    const lista = $('.proba-lista', v);
    const mezok = [];
    X.forEach((x) => {
      const art = h('article', 'card vf lap-f');
      art.id = 'proba-' + x.vf.n;
      art.style.cssText = `--c:${x.vf.c};--tc:${x.vf.c}`;
      art.innerHTML = `<header class="lap-fej"><span class="vf-n">${x.vf.n}</span><span class="lap-tema">${esc(x.vf.cim)}</span><span class="lap-pont">${x.pont} pont</span></header>`;
      const levek = h('div', 'lap-lev');
      const elo = x.reszek.filter((R) => R.F);
      if (!elo.length) {
        art.classList.add('lap-ures');
        art.append(h('p', 'muted small', 'Ehhez a feladathoz még készül a generátor. Most nem számít bele a pontba.'));
      }
      elo.forEach((R) => {
        const wrap = h('div', 'proba-resz');
        R.B = blokk(R.F, {
          cls: 'proba-blokk', szoveg: true, vizsga: true, jel: R.jel,
          levFej: levFej(`${x.vf.n}. feladat${R.jel ? ` (${R.jel})` : ''}`),
          onValt: () => { st.onert[R.kulcs] = R.B.onert; ment(); if (st.beadva) eredmeny(); },
        });
        R.B.mezok.forEach((m, i) => {
          const k = R.kulcs + ':' + i;
          if (st.v[k]) { m.input.value = st.v[k]; m.input.dispatchEvent(new Event('input')); }
          m.input.addEventListener('input', () => { st.v[k] = m.input.value; ment(); kitolt(); });
          mezok.push(m);
        });
        if (st.onert[R.kulcs] != null) R.B.setOnert(st.onert[R.kulcs]);
        wrap.append(R.B.el);
        art.append(wrap);
        levek.append(R.B.levEl);
      });
      lista.append(art, levek);
    });

    const kitEl = $('.proba-kit', v);
    function kitolt() {
      const db = mezok.filter((m) => m.input.value.trim()).length;
      kitEl.textContent = mezok.length && !st.beadva ? `${db} / ${mezok.length} kitöltve` : '';
    }

    // Stopper: nincs időkorlát; a falióra szerint megy, akkor is, ha közben máshova nézel
    const oraEl = $('.ora', v), oraB = $('[data-a="ora"]', v);
    const eltelt = () => st.ido + (st.start ? Date.now() - st.start : 0);
    let iv = 0;
    const oraRajz = () => {
      oraEl.textContent = idoFmt(eltelt());
      oraB.textContent = st.start ? '❚❚ Szünet' : eltelt() >= 1000 ? '▶ Folytatás' : '▶ Stopper';
    };
    const oraIndit = () => { if (st.start || st.beadva) return; st.start = Date.now(); ment(); clearInterval(iv); iv = setInterval(oraRajz, 1000); oraRajz(); };
    const oraAllj = () => { if (!st.start) return; st.ido = eltelt(); st.start = null; ment(); clearInterval(iv); oraRajz(); };
    if (st.start) iv = setInterval(oraRajz, 1000);
    onLeave(() => clearInterval(iv));
    oraRajz();

    // Beadás: üres mező esetén egyszer visszakérdez
    let biztos = 0;
    function beadas() {
      if (st.beadva) return;
      const ures = mezok.filter((m) => !m.input.value.trim()).length;
      if (ures && Date.now() - biztos > 6000) {
        biztos = Date.now();
        toast(`Még ${ures} mező üres. Ha így is beadod, kattints újra.`);
        v.querySelectorAll('[data-a="bead"]').forEach((b) => { b.textContent = 'Mégis beadom'; });
        setTimeout(() => v.querySelectorAll('[data-a="bead"]').forEach((b) => { b.textContent = 'Beadás'; }), 6000);
        return;
      }
      lezar(false);
    }
    function lezar(csendes) {
      oraAllj();
      st.beadva = true;
      ment();
      X.forEach((x) => x.reszek.forEach((R) => {
        if (!R.B) return;
        R.er = R.B.bead();
        if (!csendes && R.er.length && R.er.some((y) => !y.ures)) jelol(R.t.id, R.er.every((y) => y.ok));
      }));
      v.querySelectorAll('[data-a="bead"], [data-a="ora"]').forEach((b) => { b.hidden = true; });
      $('[data-uj]', v).hidden = false;
      $('.proba-fej', v).classList.add('kesz');
      kitolt();
      const E = eredmeny();
      if (!csendes) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (E.max && E.pont >= E.max) konfetti();
      }
    }
    const eredEl = $('.proba-ered', v);
    function eredmeny() {
      let pont = 0, max = 0, rajzVan = false;
      const sor = X.map((x) => {
        let p = 0, m = 0;
        x.reszek.forEach((R) => {
          if (!R.B) return;
          m += R.pont;
          if (R.B.rajz) { rajzVan = true; if (R.B.onert) p += R.pont; }
          else if (R.er && R.er.length) p += (R.pont * R.er.filter((y) => y.ok).length) / R.er.length;
        });
        pont += p; max += m;
        const pe = $(`#proba-${x.vf.n} .lap-pont`, v);
        if (pe && m) { pe.textContent = `${szam(p)} / ${m} pont`; pe.className = 'lap-pont ' + (p >= m ? 'ok' : p > 0 ? 'felig' : 'bad'); }
        return { n: x.vf.n, p, m };
      });
      const szazalek = max ? Math.round((pont / max) * 100) : 0;
      const hiany = X.reduce((s, x) => s + x.pont, 0) - max;
      eredEl.hidden = false;
      eredEl.innerHTML = `
        <div class="card proba-ered-k">
          <p class="eyebrow">Eredmény</p>
          <div class="pontsav">${szam(pont)}<small>/ ${max} pont</small></div>
          <p class="muted">${szazalek}%${st.ido >= 1000 ? ` · idő: ${idoFmt(st.ido)}` : ''}${hiany > 0 ? ` · ${hiany} pont még nincs benne: nem minden feladat kész` : ''}</p>
          <div class="vf-eredm">${sor.filter((s) => s.m).map((s) => `<button class="chip ${s.p >= s.m ? 'ok' : s.p > 0 ? 'felig' : 'bad'}" data-a="ugrik" data-n="${s.n}">${s.n}. · ${szam(s.p)}/${s.m}</button>`).join('')}</div>
          <p class="small muted">Becsült pont: egy rész a jó válaszok arányában kap pontot.${rajzVan ? ' A rajzot te értékeled: nézd meg a levezetést, és jelöld, jó lett-e.' : ''}</p>
        </div>`;
      return { pont, max };
    }

    v.addEventListener('click', (e) => {
      const b = e.target.closest('[data-a]');
      if (!b) return;
      const a = b.dataset.a;
      if (a === 'ora') st.start ? oraAllj() : oraIndit();
      else if (a === 'bead') beadas();
      else if (a === 'ugrik') { const t = $('#proba-' + b.dataset.n, v); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
    app.replaceChildren(v);
    kitolt();
    if (st.beadva) lezar(true);
  }

  /* ---------- Képletlap ---------- */
  // Csak a tananyagból (D:\matek: diák és gyakorlat-megoldások), a tanár jelölésével; minden kártyán a forrás.
  // tabla: [bal, jobb] — szöveg: TeX; { h }: HTML, benne $TeX$
  const KL = [
    { eyebrow: 'Differenciálszámítás', cim: 'Deriválás', k: [
      { cim: 'Elemi függvények deriváltja', fej: ['$f(x)$', "$f'(x)$"], tabla: [
        ['c', '0'], ['x^n', 'nx^{n-1}'], ['x^{-n}', '-nx^{-n-1}'], [tex`\frac{1}{x}`, tex`-\frac{1}{x^2}`], [tex`\sqrt{x}`, tex`\frac{1}{2\sqrt{x}}`],
        [tex`\sqrt[n]{x}`, tex`\frac{1}{n\cdot\sqrt[n]{x^{n-1}}}`], [tex`x^\alpha`, tex`\alpha x^{\alpha-1}`],
        ['e^x', 'e^x'], ['a^x', tex`a^x\cdot\ln a`], [tex`\ln x`, tex`\frac{1}{x}`], [tex`\log_a x`, tex`\frac{1}{x\cdot\ln a}`],
        [tex`\sin x`, tex`\cos x`], [tex`\cos x`, tex`-\sin x`], [tex`\operatorname{tg}x`, tex`\frac{1}{\cos^2x}`], [tex`\operatorname{ctg}x`, tex`-\frac{1}{\sin^2x}`],
        [tex`\arcsin x`, tex`\frac{1}{\sqrt{1-x^2}}`], [tex`\arccos x`, tex`-\frac{1}{\sqrt{1-x^2}}`], [tex`\operatorname{arctg}x`, tex`\frac{1}{1+x^2}`], [tex`\operatorname{arcctg}x`, tex`-\frac{1}{1+x^2}`],
      ], forras: '7. hét Függvénytan-differenciálszámítás (2. rész), 4–5. o.' },
      // SAJÁT: nincs forrás — a szabályok rövid nevei (Konstansszoros, Összeg, Szorzat, Három tényező, Hányados, Reciprok, Többszörös lánc) saját címkék; a képletek a forrásból
      { cim: 'Deriválási szabályok', sorok: [
        { nev: 'Konstansszoros', tex: tex`(c\cdot f(x))'=c\cdot f'(x)` },
        { nev: 'Összeg', tex: tex`(f+g)'=f'+g'` },
        { nev: 'Szorzat', tex: tex`(g\cdot h)'=g'\cdot h+g\cdot h'` },
        { nev: 'Három tényező', tex: tex`(fgh)'=f'gh+fg'h+fgh'` },
        { nev: 'Hányados', tex: tex`\left(\frac{g}{h}\right)'=\frac{g'\cdot h-g\cdot h'}{h^2}` },
        { nev: 'Reciprok', tex: tex`\left(\frac{1}{g}\right)'=-\frac{g'}{g^2}` },
        { nev: 'Láncszabály', tex: tex`(g(f(x)))'=g'(f(x))\cdot f'(x)` },
        { nev: 'Többszörös lánc', tex: tex`\begin{aligned}&(h(g(f(x))))'=\\&=h'(g(f(x)))\cdot g'(f(x))\cdot f'(x)\end{aligned}` },
      ], szoveg: ['Láncszabály: „a külső függvény deriváltjában a változó helyére a belső függvényt helyettesítjük, majd ezt még megszorozzuk a belső függvény deriváltjával.”'],
      forras: 'Gyakorlat_8.hét_megoldás, 1–2. o.; 8. hét Függvénytan-differenciálszámítás 3. lecke, 1–2. és 7–9. o.' },
      { cim: 'Érintő egyenlete', sorok: [{ tex: tex`y=f'(x_0)(x-x_0)+f(x_0)` }], szoveg: [
        tex`Párhuzamos érintő: ugyanaz a meredeksége, mint az egyenesé. Az egyenest $y$-ra rendezzük: a meredekség az $x$ együtthatója.`,
        tex`Merőleges érintő: $m_g\cdot m_e=-1$ ($m_g$ az egyenes, $m_e$ az érintő meredeksége).`, // SAJÁT: nincs forrás (a zárójeles magyarázat)
      ], forras: 'Gyakorlat (érintő, LHospital, Taylor) megoldás, 1., 4. és 5. feladat; 10. hét Függvénytan-differenciálszámítás 6. lecke, 2–3. o.' },
      { cim: 'Taylor-polinom', sorok: [
        { tex: tex`\begin{aligned}T_nf(x)={}&f(a)+\frac{1}{1!}f'(a)\cdot(x-a)\\&+\frac{1}{2!}f''(a)\cdot(x-a)^2+\dots\\&+\frac{1}{n!}f^{(n)}(a)\cdot(x-a)^n\end{aligned}` },
        { nev: 'Maclaurin-polinom ($a=0$)', tex: tex`M_nf(x)=f(0)+\frac{1}{1!}f'(0)\cdot x+\dots` },
      ], szoveg: [tex`A vizsgán „$x_0$ körüli” Taylor-polinom: $a=x_0$.`], // SAJÁT: nincs forrás (a mondat)
      forras: '10. hét Függvénytan-differenciálszámítás 6. lecke, 11. o.; Gyakorlat (érintő, LHospital, Taylor) megoldás, 9. feladat' },
      { cim: 'Numerikus derivált', sorok: [
        { nev: 'Előrelépő séma', tex: tex`f'(x_k)\approx\frac{f_{k+1}-f_k}{h}` },
        { nev: 'Visszalépő séma', tex: tex`f'(x_k)\approx\frac{f_k-f_{k-1}}{h}` },
        { nev: 'Centrális séma', tex: tex`f'(x_k)\approx\frac{f_{k+1}-f_{k-1}}{2h}` },
      ], szoveg: [tex`$f_k=f(x_k)$, $h$ a lépésköz.`],
      forras: '10. hét Függvénytan-differenciálszámítás 6. lecke, 28–29. o.' },
      { cim: 'Monotonitás, konvexitás', tabla: [
        [tex`f'(x)>0`, { h: 'nő ↑' }], [tex`f'(x)<0`, { h: 'csökken ↓' }], [tex`f''(x)>0`, { h: 'konvex ⌣' }], [tex`f''(x)<0`, { h: 'konkáv ⌢' }],
      ], szoveg: [tex`Szélsőérték szükséges feltétele: $f'(x_0)=0$.`, tex`Inflexió szükséges feltétele: $f''(c)=0$.`],
      forras: '8. hét Függvénytan-differenciálszámítás 3. lecke, 18–21. o.; 9. hét Függvénytan-differenciálszámítás 4. lecke, 1–2. o.' },
    ] },
    { eyebrow: 'Integrálszámítás', cim: 'Integrálás', k: [
      { cim: 'Alapintegrálok', fej: ['$f(x)$', tex`$\int f(x)\,dx$`], tabla: [
        ['k', 'kx+c'], [tex`x^\alpha`, tex`\frac{x^{\alpha+1}}{\alpha+1}+c`], [tex`\frac{1}{x}`, tex`\ln|x|+c`], ['e^x', 'e^x+c'], ['a^x', tex`\frac{a^x}{\ln a}+c`],
        [tex`\sin x`, tex`-\cos x+c`], [tex`\cos x`, tex`\sin x+c`], [tex`\frac{1}{\cos^2x}`, tex`\operatorname{tg}x+c`], [tex`\frac{1}{\sin^2x}`, tex`-\operatorname{ctg}x+c`],
        [tex`\frac{1}{\sqrt{1-x^2}}`, tex`\arcsin x+c`], [tex`\frac{1}{1+x^2}`, tex`\operatorname{arctg}x+c`],
      ], sorok: [
        { tex: tex`\int k\cdot f(x)\,dx=k\cdot\int f(x)\,dx` },
        { tex: tex`\begin{aligned}&\int(f(x)+g(x))\,dx=\\&=\int f(x)\,dx+\int g(x)\,dx\end{aligned}` },
      ], szoveg: [tex`$x^\alpha$-nál $\alpha\in\mathbb{R}\setminus\{-1\}$.`],
      forras: '11. hét Integrálszámítás 1. lecke, 3–4. o.' },
      { cim: 'Newton–Leibniz-formula', sorok: [{ tex: tex`\int_a^b f(x)\,dx=F(b)-F(a)=\big[F(x)\big]_a^b` }],
        forras: '11. hét Integrálszámítás 1. lecke, 18. o.' },
      { cim: 'Lineáris belső függvény', sorok: [{ tex: tex`\int f(ax+b)\,dx=\frac{F(ax+b)}{a}+c` }], szoveg: [tex`$a,b\in\mathbb{R}$, $a\neq0$.`],
        forras: '12. hét Integrálszámítás 2. lecke, 1. o.; Integrálás 2 gyakorlat megoldás, 1. feladat' },
      { cim: 'Parciális integrálás', sorok: [{ tex: tex`\begin{aligned}&\int u(x)\cdot v'(x)\,dx=\\&=u(x)\cdot v(x)-\int u'(x)\cdot v(x)\,dx\end{aligned}` }],
        tabla: [[{ h: tex`polinom · $a^x$, $e^x$, $\sin x$, $\cos x$` }, { h: '$u$ = a polinom' }], [{ h: tex`polinom · $\ln x$` }, { h: tex`$u=\ln x$` }]], // SAJÁT: nincs forrás (a táblázat megfogalmazása; a választás a megoldott feladatokból)
        forras: '12. hét Integrálszámítás 2. lecke, 4. o.; Integrálás 2 gyakorlat megoldás, 7. feladat' },
      { cim: 'Helyettesítés', sorok: [{ tex: tex`\int f(g(x))\cdot g'(x)\,dx=F(g(x))+c` }],
        forras: '12. hét Integrálszámítás 2. lecke, 11. o.' },
      { cim: 'Terület', sorok: [{ tex: tex`T=\left|\int_a^b f(x)-g(x)\,dx\right|` }], szoveg: [
        tex`Ha $f(x)\ge g(x)$, akkor $T=\int_a^b f(x)-g(x)\,dx$: „a nem kisebb függvényből kivonjuk a nem nagyobbat”.`,
        tex`Az $x$-tengely alatti részre: az integrál $(-1)$-szerese.`,
      ], forras: '13. hét Integrálszámítás 3. lecke, 1–3. o.; Integrál 1 gyakorlatmegoldás, 10. feladat' },
      { cim: 'Forgástest térfogata', sorok: [{ tex: tex`V=\pi\int_a^b f^2(x)\,dx` }], szoveg: [tex`Az $f$ grafikonjának $[a,b]$-hez tartozó ívét az $x$-tengely körül forgatjuk.`], // SAJÁT: nincs forrás (a mondat)
        forras: '13. hét Integrálszámítás 3. lecke, 4. o.' },
      { cim: 'Numerikus integrálás', sorok: [
        { nev: 'Érintőformula (középpont szabály, téglalap módszer)', tex: tex`I_0(f)=f\left(\frac{a+b}{2}\right)(b-a)` },
        { nev: 'Trapézformula', tex: tex`I_1(f)=\frac{f(a)+f(b)}{2}(b-a)` },
        { nev: 'Simpson-formula', tex: tex`I_2(f)=\frac{f(a)+4f\left(\frac{a+b}{2}\right)+f(b)}{6}(b-a)` },
      ], szoveg: ['Az érintő- és a trapézformula elsőfokú polinomig pontos, a Simpson-formula harmadfokúig.'],
      forras: '13. hét Numerikus integral, 1–2. o.' },
    ] },
  ];
  const klCella = (c) => (typeof c === 'string' ? LEV.T(c) : LEV.H(c.h));
  const klKartya = (k) => `<div class="card kl-k reveal">
      <h3>${esc(k.cim)}</h3>
      ${k.tabla ? `<table>${k.fej ? `<thead><tr>${k.fej.map((f) => `<th>${LEV.H(f)}</th>`).join('')}</tr></thead>` : ''}<tbody>${k.tabla.map((r) => `<tr>${r.map((c) => `<td>${klCella(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : ''}
      ${(k.sorok || []).map((s) => `<div class="kl-sor">${s.nev ? `<span class="kl-nev">${LEV.H(s.nev)}</span>` : ''}<div class="kl-tex">${LEV.T(s.tex, true)}</div></div>`).join('')}
      ${(k.szoveg || []).map((s) => `<p class="kl-szoveg">${LEV.H(s)}</p>`).join('')}
      <p class="kl-forras"><b>Forrás:</b> ${esc(k.forras)}</p>
    </div>`;
  function kepletlap() {
    setC('#2997FF');
    const v = h('div', 'view');
    v.innerHTML = `
      <section class="wrap fh">
        <p class="eyebrow">Képletek</p>
        <h1 class="h1">Képletek a tananyagból.</h1>
        <p class="lead">Csak ami a diákon és a gyakorlatok megoldásában szerepel, a tanár jelölésével. Minden kártya alján a forrás.</p>
        <div class="row no-print"><button class="btn sm ghost" data-a="nyomtat">Nyomtatás</button></div>
      </section>
      ${KL.map((cs) => `<section class="wrap kl-csop">
        <div class="sec-head reveal"><div><p class="eyebrow">${cs.eyebrow}</p><h2 class="h2">${cs.cim}</h2></div></div>
        <div class="kl">${cs.k.map(klKartya).join('')}</div>
      </section>`).join('')}`;
    v.addEventListener('click', (e) => { if (e.target.closest('[data-a="nyomtat"]')) window.print(); });
    app.replaceChildren(v);
    reveal(v);
  }

  /* ---------- Villámkártyák ---------- */
  function kartyak() {
    setC('#30D158');
    const v = h('div', 'view');
    v.innerHTML = `
      <section class="wrap fh ka-wrap">
        <p class="eyebrow">Villámkártyák</p>
        <h1 class="h1">Szabályok, fejből.</h1>
        <p class="lead">Deriválás és integrálás, a Képletlap képleteiből. Gondold végig, fordítsd meg, és jelöld: <b>tudom</b> vagy <b>még nem</b>.</p>
        <p class="muted small">Szóköz: fordít · → tudom · ← még nem. Három „tudom” után begyakorolt.</p>
      </section>
      <section class="wrap ka-wrap"><div id="kaHost"></div></section>`;
    app.replaceChildren(v);
    onLeave(window.KARTYA.mount($('#kaHost', v), { toast }));
  }

  /* ---------- Konfetti ---------- */
  function konfetti() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = document.createElement('canvas');
    c.className = 'konfetti';
    document.body.appendChild(c);
    const W = (c.width = innerWidth * devicePixelRatio), H = (c.height = innerHeight * devicePixelRatio);
    const x = c.getContext('2d');
    const col = ['#2997FF', '#30D158', '#FF9F0A', '#BF5AF2', '#FF375F', '#FFD60A'];
    const p = Array.from({ length: 90 }, () => ({ x: W / 2, y: H * 0.62, vx: (Math.random() - 0.5) * 22 * devicePixelRatio, vy: -(10 + Math.random() * 16) * devicePixelRatio, r: (3 + Math.random() * 4) * devicePixelRatio, c: col[(Math.random() * col.length) | 0], a: Math.random() * 6 }));
    let n = 0;
    const step = () => {
      x.clearRect(0, 0, W, H);
      p.forEach((q) => { q.x += q.vx; q.y += q.vy; q.vy += 0.6 * devicePixelRatio; q.vx *= 0.985; q.a += 0.2; x.fillStyle = q.c; x.save(); x.translate(q.x, q.y); x.rotate(q.a); x.fillRect(-q.r, -q.r / 2, q.r * 2, q.r); x.restore(); });
      if (++n < 110) requestAnimationFrame(step); else c.remove();
    };
    step();
  }

  /* ---------- Router ---------- */
  let navUt = '/';
  const navAkt = (p, sima = true) => {
    navUt = p;
    const n = $('#navLinks');
    n.querySelectorAll('a').forEach((a) => {
      const on = a.dataset.nav === p;
      a.classList.toggle('on', on);
      // mobilon a menü vízszintesen görgethető: az aktív pont legyen látható
      if (on && n.scrollWidth > n.clientWidth) n.scrollBy({ left: a.getBoundingClientRect().left - n.getBoundingClientRect().left - (n.clientWidth - a.offsetWidth) / 2, behavior: sima ? 'smooth' : 'auto' });
    });
  };
  let rajzolt = null; // az utoljára kirajzolt hash: egy késve érkező áttűnés ne rajzolja újra ugyanazt a lapot
  function rajzol() {
    rajzolt = location.hash;
    leave.forEach((f) => { try { f(); } catch (e) {} });
    leave = [];
    if (levAkt) { try { levAkt.bezar(); } catch (e) {} levAkt = null; }
    const raw = location.hash.slice(1) || '/';
    const [path, qs] = raw.split('?');
    const q = new URLSearchParams(qs || '');
    const p = path.split('/').filter(Boolean);
    window.scrollTo(0, 0);
    if (p[0] === 'f') { navAkt('/gyak'); feladat(p[1], q.get('s')); }
    else if (p[0] === 'gyak') { navAkt('/gyak'); gyak(); }
    else if (p[0] === 'minta') { navAkt('/minta'); p[1] ? mintaLap(p[1], q.get('f')) : mintaLista(); }
    else if (p[0] === 'proba') { navAkt('/proba'); proba(q.get('s')); }
    else if (p[0] === 'kepletlap') { navAkt('/kepletlap'); kepletlap(); }
    else if (p[0] === 'kartyak') { navAkt('/kartyak'); kartyak(); }
    else { navAkt('/'); home(); }
  }
  /** Lapváltás: ahol a böngésző tudja (View Transitions), finom áttűnéssel. */
  function route() {
    const attunes = document.startViewTransition && document.visibilityState === 'visible' && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!attunes) { rajzol(); return; }
    try {
      const vt = document.startViewTransition(() => { if (location.hash !== rajzolt) rajzol(); });
      // ha a böngésző nem rajzol (háttérben futó lap), ne ragadjon be az áttűnés
      const ora = setTimeout(() => vt.skipTransition(), 450);
      vt.ready.catch(() => {});
      vt.finished.catch(() => {}).then(() => clearTimeout(ora));
    } catch (e) { rajzol(); }
  }
  window.addEventListener('hashchange', route);
  rajzol();
  // első betöltéskor a webfont még tölthet, és a menüpontok szélessége változik: utána újra középre az aktív pont
  if (document.fonts) document.fonts.ready.then(() => navAkt(navUt, false));
})();
