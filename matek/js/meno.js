/* Matek 1 — haladás és gyorskereső (window.MENO): napi cél, sorozat, begyakorlás, ajánló, kereső (Ctrl+K).
   Az állapotot az app.js menti ('mat.v1': { t: {típus: {j, r}}, nap: {ÉÉÉÉ-HH-NN: db} }); itt csak olvassuk.
   Saját kulcs: 'mat.meno' { cel }.
   SAJÁT: nincs forrás — a felület szövegei és a „begyakorolva” mérce (típusonként három jó megoldás) saját. */
(function () {
  'use strict';
  const { M, MAT } = window;
  const MENO = (window.MENO = {});
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const KEY = 'mat.v1', SAJAT = 'mat.meno', SZINT = 3, CELOK = [3, 5, 10];

  const olvas = () => { let S = { t: {}, nap: {} }; try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {} return S; };
  let B = { cel: 5 };
  try { B = Object.assign(B, JSON.parse(localStorage.getItem(SAJAT) || '{}')); } catch (e) {}
  const ment = () => { try { localStorage.setItem(SAJAT, JSON.stringify(B)); } catch (e) {} };

  /* ---------- Számolás ---------- */
  /** Helyi dátum kulcsa (ÉÉÉÉ-HH-NN). */
  MENO.nap = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const napEl = (k) => { const d = new Date(); d.setDate(d.getDate() - k); return d; };
  /** Egy típus szintje: 0…3 (a jó megoldások száma, legfeljebb három). */
  MENO.szint = (id, S = olvas()) => Math.min(SZINT, (S.t[id] && S.t[id].j) || 0);
  /** Egy vizsgafeladat (1–8.) begyakorlása: 0…1. */
  MENO.vfArany = (n, S = olvas()) => {
    const ts = MAT.vfTipusok(n);
    return ts.length ? ts.reduce((s, t) => s + MENO.szint(t.id, S), 0) / (ts.length * SZINT) : 0;
  };
  MENO.stat = () => {
    const S = olvas();
    const ma = S.nap[MENO.nap()] || 0;
    let sor = 0;
    for (let k = ma ? 0 : 1; S.nap[MENO.nap(napEl(k))]; k++) sor++;
    const kesz = MAT.tipusok.filter((t) => MENO.szint(t.id, S) >= SZINT).length;
    return { S, ma, cel: B.cel, sor, kesz, ossz: MAT.tipusok.length, arany: Math.min(1, ma / B.cel) };
  };
  /** A leggyengébb típus: a legalacsonyabb szint, azon belül ahol több a hiba, végül a vizsga sorrendje. */
  MENO.ajanlott = (kiveve) => {
    const S = olvas();
    const rend = MAT.tipusok.filter((t) => t.id !== kiveve).map((t, i) => {
      const a = S.t[t.id] || { j: 0, r: 0 };
      return { t, i, sz: MENO.szint(t.id, S), h: (a.r || 0) - (a.j || 0) };
    });
    rend.sort((a, b) => a.sz - b.sz || b.h - a.h || a.i - b.i);
    return rend[0] ? rend[0].t : null;
  };
  const link = (t) => `#/f/${t.id}?s=${M.ujSeed()}`;

  /* ---------- Vizsga ---------- */
  /** A vizsga napja (a tulajdonostól): 2026. december 14. */
  const VIZSGA = new Date(2026, 11, 14);
  /** Hány nap van a vizsgáig: 0 = ma, negatív = már elmúlt. Helyi dátummal számol. */
  MENO.vizsgaig = (d = new Date()) => Math.round((VIZSGA - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5);
  const vizsgaJel = (tag) => {
    const n = MENO.vizsgaig();
    const s = n > 1 ? `Vizsga dec. 14. · még ${n} nap` : n === 1 ? 'Holnap vizsga' : n === 0 ? 'Ma van a vizsga. Sok sikert!' : '';
    return s ? `<${tag} class="mn-vizsga${n <= 3 ? ' kozel' : ''}">${s}</${tag}>` : '';
  };
  /** SAJÁT: nincs forrás — napi ütem: a hiányzó jó megoldások elosztva a vizsgáig hátralévő napokra. */
  const utem = (S) => {
    const n = MENO.vizsgaig();
    const kell = MAT.tipusok.reduce((s, t) => s + SZINT - MENO.szint(t.id, S), 0);
    if (n < 0 || !kell) return '';
    return ` A vizsgáig még ${kell} jó megoldás hiányzik: napi ${Math.ceil(kell / Math.max(1, n))}.`;
  };

  /* ---------- Kis építőelemek ---------- */
  /** Kör alakú haladásjelző. p: 0…1. */
  MENO.gyuru = (p, meret, belul) => `<svg class="mn-gy${p >= 1 ? ' tele' : ''}" width="${meret}" height="${meret}" viewBox="0 0 40 40" aria-hidden="true">
      <circle class="g0" cx="20" cy="20" r="16"/><circle class="g1" cx="20" cy="20" r="16" pathLength="100" stroke-dasharray="${Math.round(Math.min(1, p) * 100)} 100"/>
      ${belul != null ? `<text x="20" y="20" text-anchor="middle" dominant-baseline="central">${belul}</text>` : ''}</svg>`;
  /** Három pötty: a típus szintje. */
  MENO.szintJel = (id, S) => {
    const sz = MENO.szint(id, S);
    return `<span class="mn-pp${sz >= SZINT ? ' kesz' : ''}" title="${sz >= SZINT ? 'Begyakorolva' : `Szint: ${sz} / ${SZINT} — három jó megoldás után begyakorolva`}">${[0, 1, 2].map((i) => `<i${i < sz ? ' class="on"' : ''}></i>`).join('')}</span>`;
  };
  const sorSzoveg = (sor) => (sor ? `${sor} napos sorozat` : 'Ma kezdődik a sorozat');

  /* ---------- Fejléc: napi gyűrű + sorozat ---------- */
  function frissit() {
    const chip = $('#mnChip');
    if (!chip) return;
    const st = MENO.stat();
    $('.g1', chip).setAttribute('stroke-dasharray', `${Math.round(st.arany * 100)} 100`);
    const b = $('b', chip);
    if (b.textContent !== String(st.sor)) { b.textContent = st.sor; chip.classList.remove('ugrik'); void chip.offsetWidth; chip.classList.add('ugrik'); }
    chip.classList.toggle('eg', st.sor > 0);
    chip.classList.toggle('megvan', st.ma >= st.cel);
    chip.title = `Ma: ${st.ma} / ${st.cel} feladat · ${sorSzoveg(st.sor)}`;
  }
  MENO.frissit = frissit;

  /** Az app.js hívja minden megjelölt feladat után (mentés után). Vissza: üzenet a toastba, vagy ''. */
  let combo = 0;
  MENO.esemeny = (id, ok) => {
    const st = MENO.stat();
    frissit();
    combo = ok ? combo + 1 : 0;
    if (st.ma === st.cel) return `Megvan a mai cél: ${st.cel} feladat 🎯`;
    const t = MAT.byId[id];
    if (ok && t && ((st.S.t[id] || {}).j || 0) === SZINT) return `Begyakorolva: ${t.nev} ⭐`;
    if (ok && (combo === 3 || combo === 5 || combo % 10 === 0)) return `${combo} jó egymás után 🔥`;
    return '';
  };

  /* ---------- Kezdőlap: „Ma” sáv ---------- */
  MENO.maSav = () => {
    const st = MENO.stat();
    const t = MENO.ajanlott();
    const vf = t ? MAT.vf(t.vf) : null;
    const hatra = st.cel - st.ma;
    return `<div class="card mn-ma reveal">
      <button class="mn-ma-b mn-ma-ma" data-meno="panel" aria-label="Haladás megnyitása">
        ${MENO.gyuru(st.arany, 76, st.ma >= st.cel ? '✓' : st.ma)}
        <span><span class="eyebrow">Ma</span><span class="mn-nagy">${st.ma}<small> / ${st.cel} feladat</small></span>
        <span class="muted small">${hatra > 0 ? `Még ${hatra}, és megvan a mai cél.` : 'Megvan a mai cél. Szép munka!'}</span>${vizsgaJel('span')}</span>
      </button>
      ${t ? `<a class="mn-ma-b mn-ma-aj" href="${link(t)}" style="--c:${vf.c}">
        <span class="mn-ma-n">${vf.n}</span>
        <span><span class="eyebrow">${st.kesz || Object.keys(st.S.t).length ? 'Ezt gyakorold most' : 'Kezdd itt'}</span><span class="mn-cim">${esc(t.nev)}</span>
        <span class="muted small">${vf.n}. feladat · ${esc(vf.cim)} ${MENO.szintJel(t.id, st.S)}</span></span>
        <span class="mn-nyil" aria-hidden="true">→</span>
      </a>` : ''}
      <button class="mn-ma-b mn-ma-ossz" data-meno="panel" aria-label="Haladás megnyitása">
        <span><span class="eyebrow">Begyakorolva</span><span class="mn-nagy">${st.kesz}<small> / ${st.ossz} típus</small></span></span>
        <span class="mn-oszl" aria-hidden="true">${MAT.VF.map((v) => `<i style="--tc:${v.c};--p:${Math.round(MENO.vfArany(v.n, st.S) * 100)}%"></i>`).join('')}</span>
      </button>
    </div>`;
  };

  /* ---------- Lebegő lap (haladás, kereső) ---------- */
  let ov = null, bezarFn = null, elozoFokusz = null;
  function nyit(html, cls) {
    zar();
    elozoFokusz = document.activeElement;
    ov = document.createElement('div');
    ov.className = 'mn-ov ' + (cls || '');
    ov.innerHTML = html;
    ov.addEventListener('pointerdown', (e) => { if (e.target === ov) zar(); });
    document.body.appendChild(ov);
    document.documentElement.classList.add('mn-nyitva');
    return ov;
  }
  function zar() {
    if (!ov) return;
    ov.remove(); ov = null;
    document.documentElement.classList.remove('mn-nyitva');
    if (bezarFn) { bezarFn(); bezarFn = null; }
    if (elozoFokusz && elozoFokusz.focus && elozoFokusz.isConnected) elozoFokusz.focus({ preventScroll: true });
  }
  MENO.zar = zar;

  /* ---------- Haladás-lap ---------- */
  function panelHtml() {
    const st = MENO.stat();
    const t = MENO.ajanlott();
    const hatra = st.cel - st.ma;
    const napok = Array.from({ length: 14 }, (_, k) => {
      const d = napEl(13 - k), n = st.S.nap[MENO.nap(d)] || 0;
      const f = n ? Math.min(1, 0.35 + 0.65 * (n / st.cel)) : 0;
      return `<span class="mn-nap${k === 13 ? ' ma' : ''}" title="${d.getMonth() + 1}. ${d.getDate()}.: ${n} feladat"><i style="--f:${f.toFixed(2)}"></i><small>${'VHKSCPS'[d.getDay()]}</small></span>`;
    }).join('');
    const sorok = MAT.VF.map((v) => {
      const ts = MAT.vfTipusok(v.n), kesz = ts.filter((x) => MENO.szint(x.id, st.S) >= SZINT).length;
      return `<div class="mn-vf" style="--tc:${v.c}"><span class="mn-vf-n">${v.n}</span><span class="mn-vf-c">${esc(v.cim)}</span>
        <span class="mn-sav"><i style="width:${Math.round(MENO.vfArany(v.n, st.S) * 100)}%"></i></span><span class="mn-vf-db">${kesz}/${ts.length}</span></div>`;
    }).join('');
    return `<div class="mn-lap mn-panel" role="dialog" aria-modal="true" aria-label="Haladás">
      <div class="mn-fej">
        ${MENO.gyuru(st.arany, 92, st.ma >= st.cel ? '✓' : st.ma)}
        <div><p class="eyebrow">Ma</p><p class="mn-nagy">${st.ma}<small> / ${st.cel} feladat</small></p>
          <p class="muted small">${hatra > 0 ? `Még ${hatra}, és megvan a mai cél.` : 'Megvan a mai cél. Szép munka!'}</p>${vizsgaJel('p')}</div>
        <button class="icon-btn mn-x" data-meno="zar" aria-label="Bezárás">✕</button>
      </div>
      <div class="mn-blokk">
        <div class="mn-bfej"><span>Elmúlt 14 nap</span><span class="mn-sor${st.sor ? ' eg' : ''}">${LANG} ${sorSzoveg(st.sor)}</span></div>
        <div class="mn-napok">${napok}</div>
      </div>
      <div class="mn-blokk">
        <div class="mn-bfej"><span>Begyakorolva</span><span>${st.kesz} / ${st.ossz} típus</span></div>
        ${sorok}
        <p class="muted mn-apro">Egy típus három jó megoldás után számít begyakoroltnak.${utem(st.S)}</p>
      </div>
      <div class="mn-blokk mn-alul">
        <div class="mn-cel"><span class="muted small">Napi cél</span>${CELOK.map((c) => `<button class="chip${c === st.cel ? ' on' : ''}" data-cel="${c}">${c}</button>`).join('')}</div>
        ${t ? `<a class="btn" href="${link(t)}">Ezt gyakorold most: ${esc(t.nev)} →</a>` : ''}
      </div>
    </div>`;
  }
  const LANG = '<svg class="mn-lang" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c1.2 4 5.5 5.6 5.5 11a5.5 5.5 0 0 1-11 0c0-2.2 1-3.7 2.2-4.9.2 2 1.2 3 2.1 3C11.2 9.4 10.2 6 12 2.5z"/></svg>';
  MENO.panel = () => {
    const o = nyit(panelHtml(), 'also');
    o.addEventListener('click', (e) => {
      const c = e.target.closest('[data-cel]');
      if (c) { B.cel = +c.dataset.cel; ment(); frissit(); o.innerHTML = panelHtml(); document.dispatchEvent(new CustomEvent('meno:valt')); return; }
      if (e.target.closest('[data-meno="zar"], a[href]')) zar();
    });
  };

  /* ---------- Gyorskereső ---------- */
  const sima = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const IKON = {
    lap: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    keres: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
  };
  function elemek() {
    const S = olvas();
    const aj = MENO.ajanlott();
    const veletlen = MAT.tipusok[Math.floor(Math.random() * MAT.tipusok.length)];
    const E = [];
    if (aj) { const vf = MAT.vf(aj.vf); E.push({ c: aj.nev, a: 'Ajánlott most · ' + vf.n + '. feladat', href: link(aj), szin: vf.c, jel: vf.n, k: 'ajanlott ' + aj.nev, sz: MENO.szintJel(aj.id, S), elol: true }); }
    MAT.tipusok.forEach((t) => {
      const vf = MAT.vf(t.vf);
      E.push({ c: t.nev, a: `${vf.n}. feladat · ${vf.cim}`, href: link(t), szin: vf.c, jel: vf.n, k: [t.nev, t.rovid, vf.cim, vf.al, t.leiras, vf.n + '. feladat'].join(' '), sz: MENO.szintJel(t.id, S) });
    });
    [['#/', 'Kezdőlap', ''], ['#/gyak', 'Gyakorlás', 'Témák a vizsga sorrendjében'], ['#/minta', 'Mintavizsgák', 'A négy minta (A–D)'],
      ['#/proba', 'Próbavizsga', 'Nyolc feladat új számokkal, stopperrel'], ['#/kepletlap', 'Képletek', 'A tananyag képletei'], ['#/kartyak', 'Villámkártyák', 'Deriválási, integrálási szabályok és képletek fejből']]
      .forEach(([href, c, a]) => E.push({ c, a: a || 'Oldal', href, k: c + ' ' + a + ' oldal' }));
    (MAT.mintaLapok || []).forEach((L) => E.push({ c: L.cim, a: 'Mintavizsga megoldással', href: '#/minta/' + L.id, jel: L.id, k: L.cim + ' minta vizsga ' + L.id }));
    if (veletlen) E.push({ c: 'Véletlen feladat', a: 'Bármelyik típusból', href: link(veletlen), jel: '?', k: 'veletlen random barmi feladat' });
    E.push({ c: 'Haladásom', a: 'Napi cél, sorozat, begyakorlás', fn: () => MENO.panel(), jel: '◔', k: 'haladas napi cel sorozat statisztika' });
    E.push({ c: 'Világos / sötét mód', a: 'Téma váltása', fn: () => $('#themeBtn').click(), jel: '☼', k: 'tema vilagos sotet dark light mod' });
    E.forEach((e) => { e.kc = sima(e.c); e.kk = sima(e.k); });
    return E;
  }
  MENO.kereso = () => {
    const E = elemek();
    const o = nyit(`<div class="mn-lap mn-pal" role="dialog" aria-modal="true" aria-label="Kereső">
      <div class="mn-pal-in">${IKON.keres}<input type="text" placeholder="Keress témát, feladatot, oldalt…" aria-label="Keresés" autocomplete="off" spellcheck="false" enterkeyhint="go"><kbd>Esc</kbd></div>
      <ul class="mn-lista" role="listbox"></ul>
      <p class="mn-lab"><kbd>↑</kbd><kbd>↓</kbd> választ · <kbd>Enter</kbd> megnyit</p>
    </div>`, 'felul');
    const inp = $('input', o), ul = $('.mn-lista', o);
    let lista = [], akt = 0;
    const rajz = () => {
      const szavak = sima(inp.value).split(/\s+/).filter(Boolean);
      lista = E.filter((e) => (szavak.length ? szavak.every((w) => e.kk.includes(w)) : true));
      if (szavak.length) {
        const pont = (e) => (e.kc.startsWith(szavak[0]) ? 0 : e.kc.includes(szavak[0]) ? 1 : 2);
        lista = lista.filter((e) => !e.elol).sort((a, b) => pont(a) - pont(b));
      }
      akt = Math.min(akt, Math.max(0, lista.length - 1));
      ul.innerHTML = lista.length
        ? lista.map((e, i) => `<li class="mn-e${i === akt ? ' on' : ''}" role="option" data-i="${i}" aria-selected="${i === akt}">
            <span class="mn-j" style="--tc:${e.szin || 'var(--muted)'}">${e.jel != null ? esc(e.jel) : IKON.lap}</span>
            <span class="mn-c">${esc(e.c)}<small>${esc(e.a)}</small></span>${e.sz || ''}</li>`).join('')
        : '<li class="mn-ures">Nincs találat. Próbáld így: „derivál”, „integrál”, „határérték”.</li>';
    };
    const megy = (e) => { if (!e) return; zar(); if (e.fn) e.fn(); else location.hash = e.href.slice(1); };
    const jelol = (i) => {
      akt = (i + lista.length) % lista.length;
      ul.querySelectorAll('.mn-e').forEach((li, k) => { li.classList.toggle('on', k === akt); li.setAttribute('aria-selected', k === akt); });
      const li = ul.children[akt];
      if (li) li.scrollIntoView({ block: 'nearest' });
    };
    inp.addEventListener('input', () => { akt = 0; rajz(); ul.scrollTop = 0; });
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); if (lista.length) jelol(akt + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (lista.length) jelol(akt - 1); }
      else if (e.key === 'Enter') { e.preventDefault(); megy(lista[akt]); }
    });
    ul.addEventListener('click', (e) => { const li = e.target.closest('.mn-e'); if (li) megy(lista[+li.dataset.i]); });
    ul.addEventListener('pointermove', (e) => { const li = e.target.closest('.mn-e'); if (li && +li.dataset.i !== akt) jelol(+li.dataset.i); });
    rajz();
    inp.focus();
  };

  /* ---------- Indulás ---------- */
  document.addEventListener('keydown', (e) => {
    const gepel = /INPUT|TEXTAREA|SELECT/.test((document.activeElement && document.activeElement.tagName) || '');
    if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'k') { e.preventDefault(); ov && $('.mn-pal', ov) ? zar() : MENO.kereso(); }
    else if (e.key === '/' && !gepel && !ov) { e.preventDefault(); MENO.kereso(); }
    else if (e.key === 'Escape' && ov) { e.preventDefault(); zar(); }
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-meno]');
    if (!b || (ov && ov.contains(b))) return;
    if (b.dataset.meno === 'panel') MENO.panel();
    else if (b.dataset.meno === 'kereso') MENO.kereso();
  });
  window.addEventListener('hashchange', zar);
  // másik lapon (fülön) is gyakorolhat: visszatéréskor friss számok
  document.addEventListener('visibilitychange', () => { if (!document.hidden) frissit(); });
  frissit();
})();
