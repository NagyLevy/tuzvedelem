/* Elmélet gyakorló: villámkvíz (feleletválasztós + igaz-hamis), kifejtős kártyák, párbaj, elméleti próba-ZH.
   Adat: FIZ_GYAK (data/gyakorlo/*.js). A közös segédeket az app.js adja (FIZ.h). Útvonal: #/gyakorlo[/mód][?t=4,5].
   Állapot (localStorage 'fiz.gyak.v1'): k: { id: { u: utolsó eredmény 0 | 0.5 | 1, j: jó, r: rossz } }, zh: [{ p, t }], sel: kiválasztott leckék. */
(function () {
  'use strict';
  const GYAK = window.FIZ_GYAK || [];
  const TEMAK = window.FIZ_TEMAK || [];
  const KEY = 'fiz.gyak.v1';
  let G = { k: {}, zh: [], sel: [] };
  try { G = Object.assign(G, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(G)); } catch (e) {} };

  const TIPNEV = { mc: 'Feleletválasztós', ih: 'Igaz vagy hamis?', ny: 'Kifejtős', pb: 'Párbaj' };
  const KVIZ_DB = 20, KIF_DB = 12, PB_DB = 3, ZH_DB = 5, VONAT_DB = 20;
  /* Vonat 100: rögzített válogatás (data/gyakorlo/00-vonat.js) */
  const VONAT = (window.FIZ_GYAK_VONAT || []).map((id) => GYAK.find((k) => k.id === id)).filter(Boolean);
  /* Ábrák és képletek: állóhullám-rajzos kérdések + puskán nem szereplő képletek */
  const KEPEK = GYAK.filter((k) => k.abra || k.kp);
  const vonatStat = () => {
    const lat = VONAT.filter((k) => allapot(k.id)).length;
    const megy = VONAT.filter((k) => (allapot(k.id) || {}).u >= 1).length;
    return { n: VONAT.length, lat, megy, pct: VONAT.length ? Math.round((megy / VONAT.length) * 100) : 0 };
  };

  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const all = (t) => (t && t.length ? GYAK.filter((k) => t.includes(k.t)) : GYAK);
  const leckek = () => TEMAK.filter((t) => GYAK.some((k) => k.t === t.id));
  const allapot = (id) => G.k[id];
  const jelol = (id, u) => {
    const s = G.k[id] || (G.k[id] = { j: 0, r: 0 });
    s.u = u;
    if (u >= 1) s.j++; else s.r++;
    save();
  };
  /* Sorrend: amit elrontottál → amit még nem láttál → ami ment; azon belül véletlen */
  const prio = (id) => { const s = allapot(id); return !s ? 1 : s.u < 1 ? 0 : 2; };
  const valogat = (lista, n, idOf = (k) => k.id) => shuffle(lista).sort((a, b) => prio(idOf(a)) - prio(idOf(b))).slice(0, n);

  /* Tételek a statisztikához: minden kérdés egy tétel, a párbajban minden állítás egy tétel */
  const tetelek = (t) => all(t).flatMap((k) => (k.tip === 'pb' ? k.s.map((_, i) => k.id + '|' + i) : [k.id]));
  const stat = (t) => {
    const ids = tetelek(t);
    const megy = ids.filter((id) => (allapot(id) || {}).u >= 1).length;
    const hiba = ids.filter((id) => { const s = allapot(id); return s && s.u < 1; }).length;
    return { ossz: ids.length, megy, hiba, pct: ids.length ? Math.round((megy / ids.length) * 100) : 0 };
  };
  const hibasak = (tip) => GYAK.filter((k) => tip.includes(k.tip) && (allapot(k.id) || { u: 1 }).u < 1);

  function view(mod, q) {
    const h = window.FIZ.h;
    if (!h) return '';
    const t = q.t ? q.t.split(',').filter(Boolean) : G.sel;
    if (!mod) return attekintes(h);
    if (mod === 'kviz') return ses(h, kvizKor, { cim: 'Villámkvíz', lista: valogat(all(t).filter((k) => k.tip === 'mc' || k.tip === 'ih'), KVIZ_DB) });
    if (mod === 'hibak') return ses(h, kvizKor, { cim: 'Hibáim: kvíz', lista: shuffle(hibasak(['mc', 'ih'])), ures: 'Nincs elrontott kvízkérdés. Szép.' });
    if (mod === 'kifejtos') {
      let lista = all(t).filter((k) => k.tip === 'ny');
      if (q.zh) lista = lista.filter((k) => k.zh);
      if (q.hiba) lista = hibasak(['ny']);
      return ses(h, kifejtosKor, { cim: q.hiba ? 'Hibáim: kifejtős' : q.zh ? 'Volt ZH-kérdések' : 'Kifejtős', lista: valogat(lista, q.zh ? 99 : KIF_DB), ures: 'Nincs olyan kifejtős kérdés, ami nem ment.' });
    }
    if (mod === 'parbaj') return ses(h, parbajKor, { cim: 'Párbaj', lista: valogat(all(t).filter((k) => k.tip === 'pb'), PB_DB) });
    if (mod === 'zh') return ses(h, zhKor, { cim: 'Elméleti próba-ZH', lista: zhSor(t) });
    if (mod === 'vonat') return ses(h, vegyesKor, { cim: 'Vonat 100', lista: valogat(VONAT, VONAT_DB) });
    if (mod === 'kepek') return ses(h, kvizKor, { cim: 'Ábrák és képletek', lista: valogat(KEPEK, KVIZ_DB) });
    return h.view404();
  }

  /* Próba-ZH: 5 kifejtős kérdés, lehetőleg 5 különböző leckéből, a volt ZH-kérdések előnyben */
  function zhSor(t) {
    const pool = shuffle(all(t).filter((k) => k.tip === 'ny')).sort((a, b) => (b.zh ? 1 : 0) - (a.zh ? 1 : 0) || prio(a.id) - prio(b.id));
    const ki = [], volt = new Set();
    pool.forEach((k) => { if (ki.length < ZH_DB && !volt.has(k.t)) { ki.push(k); volt.add(k.t); } });
    pool.forEach((k) => { if (ki.length < ZH_DB && !ki.includes(k)) ki.push(k); });
    return shuffle(ki);
  }

  const ses = (h, kor, o) => {
    h.setColor();
    o.vissza = '#/gyakorlo';
    return { html: '<div class="sess gy-sess" data-sess></div>', after: () => kor(document.querySelector('[data-sess]'), o, h) };
  };

  /* ——— Áttekintés ——— */
  function attekintes(h) {
    const { esc, I } = h;
    h.setColor();
    const st = stat(G.sel), osszes = stat();
    const db = (tip, t = G.sel) => all(t).filter((k) => k.tip === tip).length;
    const zhDb = all(G.sel).filter((k) => k.tip === 'ny' && k.zh).length;
    const hk = hibasak(['mc', 'ih']).length, hn = hibasak(['ny']).length;
    const utolso = G.zh[G.zh.length - 1];
    const szukit = G.sel.length ? ` <span class="gy-szuk">· szűrve: ${G.sel.map(esc).join(', ')}</span>` : '';
    if (!GYAK.length) return `<div class="wrap empty"><h1 class="h1">Gyakorló</h1><p class="lead">A kérdésbank még üres.</p></div>`;
    return `<div class="wrap">
      <section class="hero" style="padding-bottom:40px">
        <p class="eyebrow">Elmélet · hogy ne tudjanak megfogni</p><h1 class="h1 word-rise">Gyakorló</h1>
        <p class="lead reveal">${osszes.ossz} elméleti kérdés és állítás a diákból és a tanár próba-ZH-iból. A ZH első öt kérdése elmélet: itt addig kérdezed ki magad, amíg minden fejezetből megy.</p>
      </section>
      ${VONAT.length ? (() => { const v = vonatStat(); return `<section style="padding-top:0">
        <a class="card gy-vonat reveal" href="#/gyakorlo/vonat">
          <div class="gy-vonat-sz"><span class="k">Kevés időd van? Ezt csináld.</span>
            <span class="t">Vonat 100</span>
            <span class="d">A ${v.n} legfontosabb kérdés: mind a 48 volt ZH-elméleti kérdés és fejezetenként a legtöbbször kérdezett csapdák. ${VONAT_DB}-as körök, telefonon gépelés nélkül. A kifejtősnél fejben válaszolsz, aztán megnézed a mintát.</span>
            <span class="btn inv sm" style="align-self:flex-start">${!v.lat ? 'Indítás' : v.lat < v.n ? 'Következő ' + VONAT_DB : v.megy < v.n ? 'Hibák újra' : 'Még egy kör'} ${I.arrow}</span></div>
          <div class="gy-vonat-st">${FX.ring(v.pct, `<b>${v.megy}</b>`, true)}<span>ment a ${v.n}-ból<br>${v.lat} már volt</span></div>
        </a>
      </section>`; })() : ''}
      ${KEPEK.length ? (() => { const ab = KEPEK.filter((k) => k.abra).length, megy = KEPEK.filter((k) => (allapot(k.id) || {}).u >= 1).length; return `<section style="padding-top:0">
        <a class="card gy-kepek reveal" href="#/gyakorlo/kepek" style="--c:${(h.tema('9') || {}).szin || 'var(--accent)'}">
          <span class="n">${KEPEK.length}</span>
          <div class="gy-kepek-sz"><span class="t">Ábrák és képletek</span>
            <span class="d">${ab} állóhullám-rajz (nyitott vagy zárt? hány csomópont, hány duzzadóhely? melyik képlet?) és ${KEPEK.length - ab} képlet, ami kell a ZH-hoz, de <b>nincs a puskán</b>. ${megy ? megy + ' ment eddig.' : ''}</span></div>
          <span class="btn sm">${KVIZ_DB} kérdés ${I.arrow}</span>
        </a>
      </section>`; })() : ''}
      <section class="bento">
        <div class="card stat reveal" style="--tc:var(--ok)"><span class="k">Tudás${szukit}</span>
          <div class="mid">${FX.ring(st.pct, `<b>${st.pct}%</b>`, true)}<div><span class="v2">${st.megy} <small>/ ${st.ossz}</small></span><br><span class="s">tétel ment legutóbb</span></div></div></div>
        <a class="card stat acc reveal" href="#/gyakorlo/zh"><span class="k">Elméleti próba-ZH</span>
          <span class="v">${utolso ? `${fmt(utolso.p)}<small>/${ZH_DB}</small>` : ZH_DB}</span>
          <span class="s">${utolso ? 'pont volt a legutóbbi. Megy az 5/5?' : 'kifejtős kérdés, mint a ZH elején. Pontozod magad.'}</span>
          <span class="btn inv sm end" style="align-self:flex-start">${utolso ? 'Újra' : 'Indítás'}</span></a>
        <div class="card stat reveal" style="--tc:var(--bad)"><span class="k">Hibáim</span>
          <span class="v">${hk + hn}</span><span class="s">kérdés ment rosszul legutóbb. Ezeket nézd át először.</span>
          <div class="row end">${hk ? `<a class="btn ghost sm" href="#/gyakorlo/hibak">Kvíz (${hk})</a>` : ''}${hn ? `<a class="btn ghost sm" href="#/gyakorlo/kifejtos?hiba=1">Kifejtős (${hn})</a>` : ''}${hk + hn ? '' : '<span class="s">Még nincs ilyen.</span>'}</div></div>
      </section>
      <section>
        <div class="sec-head"><h2 class="h2">Miből?</h2><span>Ha nem jelölsz ki semmit, minden fejezetből kérdez.</span></div>
        <div class="row gy-sel reveal">
          <button class="chip${G.sel.length ? '' : ' on'}" data-gysel="">Minden fejezet</button>
          ${leckek().map((t) => `<button class="chip${G.sel.includes(t.id) ? ' on' : ''}" data-gysel="${esc(t.id)}" style="--c:${t.szin}"><b>${esc(t.id)}</b> ${esc(t.nev)}</button>`).join('')}
        </div>
      </section>
      <section>
        <div class="sec-head"><h2 class="h2">Módok</h2><span>Kezdd a villámkvízzel, aztán jöhet a kifejtős.</span></div>
        <div class="grid modes" style="--min:250px">
          <a class="card reveal" href="#/gyakorlo/kviz"><span class="n">${db('mc') + db('ih')}</span><span class="t">Villámkvíz</span><span class="d">${KVIZ_DB} kérdés: feleletválasztós és igaz-hamis, beugratós válaszokkal. Azonnal kiderül, mi a csapda.</span></a>
          <a class="card reveal" href="#/gyakorlo/kifejtos"><span class="n">${db('ny')}</span><span class="t">Kifejtős</span><span class="d">ZH-stílusú kérdés. Elmondod vagy leírod, aztán összeveted a mintaválasszal és a pontot érő kulcspontokkal.</span></a>
          <a class="card reveal" href="#/gyakorlo/kifejtos?zh=1"><span class="n">${zhDb}</span><span class="t">Volt ZH-kérdések</span><span class="d">Az összes elméleti kérdés a próba-ZH-kból és a minta vizsgából. Ezeket mindenképp tudd.</span></a>
          <a class="card reveal" href="#/gyakorlo/parbaj"><span class="n">${db('pb')}</span><span class="t">Párbaj</span><span class="d">Két könnyen összekeverhető fogalom. Minden állítást a jó oldalra kell küldeni.</span></a>
        </div>
      </section>
      <section>
        <div class="sec-head"><h2 class="h2">Fejezetenként</h2><span>A sáv azt mutatja, mennyi ment legutóbb.</span></div>
        <div class="tl reveal">${leckek().map((t) => { const s = stat([t.id]); return `<div class="tl-row" style="--tc:${t.szin}"><span class="num">${esc(t.id)}</span>
          <div class="inf"><div class="nev"><a href="#/lecke/${t.id}">${esc(t.nev)}</a><span>${s.megy}/${s.ossz}</span></div><span class="meter"><i style="width:${s.pct}%"></i></span></div>
          <div class="acts"><a class="btn ghost sm" href="#/gyakorlo/kviz?t=${t.id}">Kvíz</a><a class="btn ghost sm" href="#/gyakorlo/kifejtos?t=${t.id}">Kifejtős</a></div></div>`; }).join('')}</div>
      </section>
      <section style="padding-bottom:120px">
        <div class="sec-head"><h2 class="h2">Így működik</h2></div>
        <div class="how">
          <div class="card reveal"><b style="color:var(--bad)">Hibák előre</b><span>Amit elrontottál, a következő körben elsőként jön vissza. Utána jön az, amit még nem láttál.</span></div>
          <div class="card reveal"><b style="color:var(--fejben)">Kulcspontok</b><span>A kifejtősnél pipáld ki, mi volt benne a válaszodban. A ZH-n a pont a kulcspontokért jár.</span></div>
          <div class="card reveal"><b style="color:var(--ok)">Forrás</b><span>Minden kérdés mellett ott a dia vagy a próba-ZH száma, ahonnan jön. Ha kétséges, ott nézd meg.</span></div>
        </div>
        <p class="apro" style="margin:24px 0 16px">A kérdések a látható diákból, a segédletből és a tanár feladatsoraiból készültek. A rossz válaszok szándékosan a tipikus tévedések. A haladás csak ebben a böngészőben marad meg.</p>
        <button class="chip" data-gyreset>Gyakorló haladás törlése</button>
      </section>
    </div>`;
  }
  const fmt = (p) => String(p).replace('.', ',');

  /* Szűrő és törlés (az app.js kattintáskezelője előtt, a dokumentumon) */
  document.addEventListener('click', (e) => {
    const s = e.target.closest('[data-gysel]');
    if (s) {
      const id = s.dataset.gysel;
      if (!id) G.sel = [];
      else G.sel = G.sel.includes(id) ? G.sel.filter((x) => x !== id) : G.sel.concat(id);
      save();
      const y = window.scrollY;
      window.dispatchEvent(new HashChangeEvent('hashchange'));
      window.scrollTo(0, y);
      return;
    }
    if (e.target.closest('[data-gyreset]') && window.confirm('Törlöd a Gyakorló haladását? A többi rész (kártyák, Roadmap) megmarad.')) {
      G = { k: {}, zh: [], sel: G.sel }; save();
      FX.toast('Törölve');
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    }
  });

  const urest = (el, o, h) => {
    el.innerHTML = `${h.sessTop(o, 0, 0)}<div class="res"><h2 class="q-nev">${o.ures || 'Ehhez nincs kérdés.'}</h2>
      <div class="row" style="justify-content:center"><a class="btn" href="#/gyakorlo">Vissza</a></div></div>`;
  };
  const temaFej = (h, k) => { const t = h.tema(k.t); return `<p class="eyebrow">${t ? h.esc(t.id + ' · ' + t.nev) : ''} · ${TIPNEV[k.tip]}${k.zh ? ` <span class="pill zh">${h.esc(k.zh)}</span>` : ''}${k.kp ? ' <span class="pill fejben">Nincs a puskán</span>' : ''}</p>`; };

  /* Állóhullám-ábra (saját szemléltetés). a.v: bal+jobb vég (r = rögzített/zárt, s = szabad/nyitott), a.m: rezgési mód,
     a.cso: síp, a.fal: látszanak-e a végek. jelol: csomópontok (K) és duzzadóhelyek (D) feliratozva. */
  function abraSvg(a, jelol) {
    const x0 = 50, x1 = 550, mid = 84, A = 48, Lx = x1 - x0;
    const egy = a.v === 'rs' || a.v === 'sr';
    const fr = egy ? ((2 * a.m - 1) * Math.PI) / 2 : a.m * Math.PI;
    const o = a.v[0] === 'r' ? 0 : Math.PI / 2; /* bal vég: rögzített → sin, szabad → cos */
    const f = (u) => Math.sin(fr * u + o);
    let p1 = '', p2 = '';
    for (let i = 0; i <= 160; i++) {
      const u = i / 160, x = (x0 + u * Lx).toFixed(1), y = A * f(u);
      p1 += `${i ? 'L' : 'M'}${x} ${(mid - y).toFixed(1)}`; p2 += `${i ? 'L' : 'M'}${x} ${(mid + y).toFixed(1)}`;
    }
    let s = `<svg class="gy-abra" viewBox="0 0 600 ${jelol ? 178 : 168}" role="img" aria-label="Állóhullám-ábra">`;
    if (a.fal) {
      const fent = mid - A - 14, lent = mid + A + 14;
      if (a.cso) s += `<path d="M${x0} ${fent}H${x1}M${x0} ${lent}H${x1}" stroke="var(--muted)" stroke-width="3"/>`;
      [[x0, a.v[0], -1], [x1, a.v[1], 1]].forEach(([x, tip, ir]) => {
        if (tip === 'r') {
          s += `<rect x="${ir < 0 ? x - 10 : x}" y="${fent - 2}" width="10" height="${lent - fent + 4}" rx="2" fill="var(--muted)"/>`;
          if (!a.cso) for (let y = fent; y < lent; y += 12) s += `<path d="M${x + ir * 10} ${y}l${ir * 9} 9" stroke="var(--muted)" stroke-width="1.5"/>`;
        } else if (!a.cso) s += `<path d="M${x} ${fent}V${lent}" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 5"/>`;
      });
    }
    s += `<path d="${p1}" fill="none" stroke="var(--c)" stroke-width="3" stroke-linecap="round"/><path d="${p2}" fill="none" stroke="var(--c)" stroke-width="2" stroke-dasharray="6 5" opacity=".7"/>`;
    if (jelol) {
      for (let j = 0; j <= 4 * a.m + 2; j++) {
        const u = ((j * Math.PI) / 2 - o) / fr;
        if (u < -1e-9 || u > 1 + 1e-9) continue;
        const K = j % 2 === 0, x = (x0 + u * Lx).toFixed(1), c = K ? 'var(--bad)' : 'var(--accent)';
        s += `<circle cx="${x}" cy="${mid}" r="6" fill="${c}"/><text x="${x}" y="${mid + A + 34}" text-anchor="middle" font-size="15" font-weight="700" fill="${c}">${K ? 'K' : 'D'}</text>`;
      }
    }
    return s + '</svg>';
  }
  const abraHely = (k) => (k.abra ? `<div class="gy-abra-h" data-abra>${abraSvg(k.abra, false)}</div>` : '');
  const abraJelol = (el, k) => { const b = k.abra && el.querySelector('[data-abra]'); if (b) b.innerHTML = abraSvg(k.abra, true) + '<p class="gy-src">Piros K: csomópont · kék D: duzzadóhely</p>'; };
  const forras = (h, k) => `<span class="gy-src">Forrás: ${h.esc(k.forras)}</span>`;
  const billentyu = (h, fn) => { document.addEventListener('keydown', fn); h.onLeave(() => document.removeEventListener('keydown', fn)); };
  const hibaLista = (h, hibak) => hibak.length ? `<div class="tl hibak">${hibak.map((k) => { const t = h.tema(k.t); return `<a href="#/lecke/${k.t}"><b>${k.q.replace(/<[^>]+>/g, '')}</b><span>${t ? h.esc(t.id) : ''} →</span></a>`; }).join('')}</div>` : '';

  /* ——— Villámkvíz ——— */
  function kvizKor(el, o, h) {
    const { I } = h;
    const qs = o.lista;
    if (!qs.length) return urest(el, o, h);
    const hibak = [];
    let i = 0, pont = 0, kesz = false, vege = false, jelolt = new Set(), sor = [];
    const draw = () => {
      if (i >= qs.length) return osszegzes();
      const k = qs[i], t = h.tema(k.t);
      kesz = false; jelolt = new Set();
      el.style.setProperty('--c', t ? t.szin : '');
      let opts;
      if (k.tip === 'ih') { sor = [true, false]; opts = ['Igaz', 'Hamis']; }
      else { sor = shuffle(k.o.map((_, j) => j)); opts = sor.map((j) => k.o[j]); }
      const tobb = k.tip === 'mc' && k.a.length > 1;
      el.innerHTML = `${h.sessTop(o, i, qs.length)}
        <div class="q-card">${temaFej(h, k)}<h2 class="gy-q">${k.q}</h2>${abraHely(k)}${tobb ? '<p class="q-k">Több jó válasz is van. Jelöld be mindet, aztán ellenőrizd.</p>' : ''}
          <div class="q-opts${k.tip === 'ih' ? ' gy-ih' : ''}" role="group" aria-label="Válaszok">${opts.map((op, j) => `<button class="q-opt" data-o="${j}"><span class="n">${j + 1}</span><span class="o">${op}</span></button>`).join('')}</div>
          ${tobb ? '<button class="btn" data-ell style="align-self:flex-start">Ellenőrzés</button>' : ''}
          <div data-magy aria-live="polite" style="display:contents"></div></div>
        <p class="kbd no-print">1–${opts.length}: válasz${tobb ? ' (jelölés), Enter: ellenőrzés' : ''} · Enter: tovább · Esc: kilép</p>`;
      window.FIZ.render(el);
      el.querySelectorAll('[data-o]').forEach((b) => (b.onclick = () => valaszt(+b.dataset.o)));
      const ell = el.querySelector('[data-ell]');
      if (ell) ell.onclick = ellenoriz;
    };
    const joE = (k, j) => (k.tip === 'ih' ? sor[j] === k.a : k.a.includes(sor[j]));
    const valaszt = (j) => {
      if (kesz || vege) return;
      const k = qs[i];
      if (k.tip === 'mc' && k.a.length > 1) {
        jelolt.has(j) ? jelolt.delete(j) : jelolt.add(j);
        el.querySelector(`[data-o="${j}"]`).classList.toggle('sel', jelolt.has(j));
        return;
      }
      jelolt = new Set([j]);
      ellenoriz();
    };
    const ellenoriz = () => {
      if (kesz || vege || !jelolt.size) return;
      const k = qs[i];
      kesz = true;
      const n = sor.length;
      const jo = [...Array(n).keys()].every((j) => joE(k, j) === jelolt.has(j));
      if (jo) pont++; else hibak.push(k);
      jelol(k.id, jo ? 1 : 0);
      el.querySelectorAll('[data-o]').forEach((b) => {
        const j = +b.dataset.o;
        b.disabled = true;
        b.classList.remove('sel');
        b.classList.add(joE(k, j) ? 'jo' : jelolt.has(j) ? 'rossz' : 'halv');
      });
      const ell = el.querySelector('[data-ell]'); if (ell) ell.remove();
      abraJelol(el, k);
      const m = el.querySelector('[data-magy]');
      const ihSzo = k.tip === 'ih' ? ` Az állítás <b>${k.a ? 'igaz' : 'hamis'}</b>.` : '';
      m.innerHTML = `<div class="q-magy"><span class="v ${jo ? 'jo' : 'rossz'}">${jo ? 'Jó válasz.' : 'Nem ez volt.'}${ihSzo}</span><div class="tx gy-x">${k.x}</div>${forras(h, k)}</div>
        <button class="btn" data-next style="align-self:flex-end">${i < qs.length - 1 ? 'Tovább' : 'Eredmény'} ${I.arrow}</button>`;
      window.FIZ.render(m);
      const nb = el.querySelector('[data-next]');
      nb.onclick = tovabb;
      nb.focus({ preventScroll: true });
      nb.scrollIntoView({ block: 'nearest', behavior: window.FIZ.reduce ? 'auto' : 'smooth' });
    };
    const tovabb = () => { if (!kesz) return; i++; draw(); window.scrollTo(0, 0); };
    const osszegzes = () => {
      vege = true;
      const n = qs.length, hibatlan = pont === n;
      el.style.setProperty('--c', '');
      el.innerHTML = `${h.sessTop(o, n, n)}<div class="res">
        <p class="eyebrow">Kvíz vége</p>
        <div class="big" style="color:${hibatlan ? 'var(--ok)' : 'var(--fg)'}">${pont}<small> / ${n}</small></div>
        <p class="lead">${hibatlan ? 'Hibátlan. Jöhet a kifejtős.' : 'Ami nem ment, a következő körben elsőként jön vissza.'}</p>
        ${hibaLista(h, hibak)}
        <div class="row" style="justify-content:center"><button class="btn" data-again>Új kör</button><a class="btn ghost" href="#/gyakorlo/kifejtos">Kifejtős</a><a class="btn ghost" href="#/gyakorlo">Vissza</a></div></div>`;
      window.FIZ.render(el);
      if (hibatlan) FX.confetti(140);
    };
    billentyu(h, (e) => {
      if (e.key === 'Escape') { location.hash = o.vissza; return; }
      if (vege) return;
      const k = qs[i];
      if (!kesz && /^[1-5]$/.test(e.key) && +e.key <= sor.length) valaszt(+e.key - 1);
      else if (!kesz && e.key === 'Enter' && k.tip === 'mc' && k.a.length > 1) { e.preventDefault(); ellenoriz(); }
      else if (kesz && (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight')) {
        if (e.key !== 'ArrowRight' && e.target.closest && e.target.closest('button, a')) return;
        e.preventDefault(); tovabb();
      }
    });
    draw();
  }

  /* Mintaválasz + kipipálható kulcspontok + 0 / 0,5 / 1 pont (kifejtős, próba-ZH, Vonat 100) */
  function mintaMutat(h, m, k, ertekel) {
    m.innerHTML = `<div class="q-magy gy-minta"><span class="lab">Mintaválasz</span><div class="gy-v">${k.v}</div>${forras(h, k)}</div>
      <div class="gy-kulcs"><span class="lab">Ezekért jár a pont. Pipáld ki, ami benne volt a válaszodban:</span>
        ${k.kulcs.map((x, j) => `<button class="gy-k" data-k="${j}" aria-pressed="false"><i></i><span>${x}</span></button>`).join('')}</div>
      <div class="rate gy-rate"><button class="r0" data-r="0">Nem ment<small>0 pont</small></button><button class="r1" data-r="0.5">Félig<small>0,5 pont</small></button><button class="r2" data-r="1">Megvolt<small>1 pont</small></button></div>`;
    window.FIZ.render(m);
    m.querySelectorAll('[data-k]').forEach((b) => (b.onclick = () => {
      const on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', on);
      b.classList.toggle('on', on);
      /* javaslat a kipipált kulcspontok aránya alapján */
      const db = m.querySelectorAll('.gy-k.on').length, n = k.kulcs.length;
      const jav = db === n ? '1' : db ? '0.5' : '0';
      m.querySelectorAll('[data-r]').forEach((r) => r.classList.toggle('jav', r.dataset.r === jav));
    }));
    m.querySelectorAll('[data-r]').forEach((b) => (b.onclick = () => ertekel(+b.dataset.r)));
    m.querySelector('.gy-minta').scrollIntoView({ block: 'nearest', behavior: window.FIZ.reduce ? 'auto' : 'smooth' });
  }

  /* ——— Vonat 100: kvíz és kifejtős vegyesen, gépelés nélkül ——— */
  function vegyesKor(el, o, h) {
    const { I } = h;
    const qs = o.lista;
    if (!qs.length) return urest(el, o, h);
    const pontok = [];
    let i = 0, kesz = false, vege = false, jelolt = new Set(), sor = [];
    const draw = () => {
      if (i >= qs.length) return osszegzes();
      const k = qs[i], t = h.tema(k.t);
      kesz = false; jelolt = new Set();
      el.style.setProperty('--c', t ? t.szin : '');
      if (k.tip === 'ny') {
        el.innerHTML = `${h.sessTop(o, i, qs.length)}
          <div class="q-card">${temaFej(h, k)}<h2 class="gy-q">${k.q}</h2>
            <p class="q-k">Mondd el magadban, mi a válasz. Aztán nézd meg a mintát, és pontozd magad.</p>
            <button class="btn" data-mutat style="align-self:flex-start">Mintaválasz ${I.arrow}</button>
            <div data-minta style="display:contents"></div></div>
          <p class="kbd no-print">Enter: minta · 1, 2, 3: értékelés · Esc: kilép</p>`;
        window.FIZ.render(el);
        el.querySelector('[data-mutat]').onclick = mutat;
        return;
      }
      let opts;
      if (k.tip === 'ih') { sor = [true, false]; opts = ['Igaz', 'Hamis']; }
      else { sor = shuffle(k.o.map((_, j) => j)); opts = sor.map((j) => k.o[j]); }
      const tobb = k.tip === 'mc' && k.a.length > 1;
      el.innerHTML = `${h.sessTop(o, i, qs.length)}
        <div class="q-card">${temaFej(h, k)}<h2 class="gy-q">${k.q}</h2>${abraHely(k)}${tobb ? '<p class="q-k">Több jó válasz is van. Jelöld be mindet, aztán ellenőrizd.</p>' : ''}
          <div class="q-opts${k.tip === 'ih' ? ' gy-ih' : ''}" role="group" aria-label="Válaszok">${opts.map((op, j) => `<button class="q-opt" data-o="${j}"><span class="n">${j + 1}</span><span class="o">${op}</span></button>`).join('')}</div>
          ${tobb ? '<button class="btn" data-ell style="align-self:flex-start">Ellenőrzés</button>' : ''}
          <div data-magy aria-live="polite" style="display:contents"></div></div>
        <p class="kbd no-print">1–${opts.length}: válasz · Enter: tovább · Esc: kilép</p>`;
      window.FIZ.render(el);
      el.querySelectorAll('[data-o]').forEach((b) => (b.onclick = () => valaszt(+b.dataset.o)));
      const ell = el.querySelector('[data-ell]');
      if (ell) ell.onclick = ellenoriz;
    };
    const joE = (k, j) => (k.tip === 'ih' ? sor[j] === k.a : k.a.includes(sor[j]));
    const valaszt = (j) => {
      if (kesz || vege) return;
      const k = qs[i];
      if (k.tip === 'mc' && k.a.length > 1) {
        jelolt.has(j) ? jelolt.delete(j) : jelolt.add(j);
        el.querySelector(`[data-o="${j}"]`).classList.toggle('sel', jelolt.has(j));
        return;
      }
      jelolt = new Set([j]);
      ellenoriz();
    };
    const ellenoriz = () => {
      if (kesz || vege || !jelolt.size) return;
      const k = qs[i];
      kesz = true;
      const jo = [...Array(sor.length).keys()].every((j) => joE(k, j) === jelolt.has(j));
      jelol(k.id, jo ? 1 : 0);
      pontok.push({ k, p: jo ? 1 : 0 });
      el.querySelectorAll('[data-o]').forEach((b) => {
        const j = +b.dataset.o;
        b.disabled = true;
        b.classList.remove('sel');
        b.classList.add(joE(k, j) ? 'jo' : jelolt.has(j) ? 'rossz' : 'halv');
      });
      const ell = el.querySelector('[data-ell]'); if (ell) ell.remove();
      abraJelol(el, k);
      const m = el.querySelector('[data-magy]');
      const ihSzo = k.tip === 'ih' ? ` Az állítás <b>${k.a ? 'igaz' : 'hamis'}</b>.` : '';
      m.innerHTML = `<div class="q-magy"><span class="v ${jo ? 'jo' : 'rossz'}">${jo ? 'Jó válasz.' : 'Nem ez volt.'}${ihSzo}</span><div class="tx gy-x">${k.x}</div>${forras(h, k)}</div>
        <button class="btn" data-next style="align-self:flex-end">${i < qs.length - 1 ? 'Tovább' : 'Eredmény'} ${I.arrow}</button>`;
      window.FIZ.render(m);
      const nb = el.querySelector('[data-next]');
      nb.onclick = tovabb;
      nb.focus({ preventScroll: true });
      nb.scrollIntoView({ block: 'nearest', behavior: window.FIZ.reduce ? 'auto' : 'smooth' });
    };
    const mutat = () => {
      if (kesz || vege) return;
      kesz = true;
      el.querySelector('[data-mutat]').remove();
      mintaMutat(h, el.querySelector('[data-minta]'), qs[i], ertekel);
    };
    const ertekel = (p) => {
      if (!kesz || vege) return;
      const k = qs[i];
      jelol(k.id, p);
      pontok.push({ k, p });
      tovabb();
    };
    const tovabb = () => { if (!kesz) return; i++; draw(); window.scrollTo(0, 0); };
    const osszegzes = () => {
      vege = true;
      const n = qs.length, ossz = pontok.reduce((s, x) => s + x.p, 0), v = vonatStat();
      const jo = ossz === n;
      el.style.setProperty('--c', '');
      el.innerHTML = `${h.sessTop(o, n, n)}<div class="res">
        <p class="eyebrow">Kör vége</p>
        <div class="big" style="color:${jo ? 'var(--ok)' : 'var(--fg)'}">${fmt(ossz)}<small> / ${n}</small></div>
        <p class="lead">A ${v.n}-ból eddig ${v.lat} volt, ${v.megy} ment. ${v.lat < v.n ? 'A következő kör először a mostani hibákat hozza, aztán újakat.' : 'Mind megvolt egyszer. Most a hibák jönnek vissza.'}</p>
        ${hibaLista(h, pontok.filter((x) => x.p < 1).map((x) => x.k))}
        <div class="row" style="justify-content:center"><button class="btn" data-again>Következő ${VONAT_DB}</button><a class="btn ghost" href="#/gyakorlo">Vissza</a></div></div>`;
      window.FIZ.render(el);
      if (jo) FX.confetti(140);
    };
    billentyu(h, (e) => {
      if (e.key === 'Escape') { location.hash = o.vissza; return; }
      if (vege) return;
      const k = qs[i];
      if (k.tip === 'ny') {
        if (!kesz && e.key === 'Enter') { e.preventDefault(); mutat(); }
        else if (kesz && ['1', '2', '3'].includes(e.key)) ertekel([0, 0.5, 1][+e.key - 1]);
        return;
      }
      if (!kesz && /^[1-5]$/.test(e.key) && +e.key <= sor.length) valaszt(+e.key - 1);
      else if (!kesz && e.key === 'Enter' && k.tip === 'mc' && k.a.length > 1) { e.preventDefault(); ellenoriz(); }
      else if (kesz && (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight')) {
        if (e.key !== 'ArrowRight' && e.target.closest && e.target.closest('button, a')) return;
        e.preventDefault(); tovabb();
      }
    });
    draw();
  }

  /* ——— Kifejtős (és a próba-ZH ugyanígy, csak pontozva) ——— */
  function kifejtosKor(el, o, h) { kifejtos(el, o, h, false); }
  function zhKor(el, o, h) { kifejtos(el, o, h, true); }
  function kifejtos(el, o, h, zh) {
    const { esc, I } = h;
    const qs = o.lista;
    if (!qs.length) return urest(el, o, h);
    const pontok = [];
    let i = 0, lat = false, vege = false;
    const draw = () => {
      if (i >= qs.length) return osszegzes();
      const k = qs[i], t = h.tema(k.t);
      lat = false;
      el.style.setProperty('--c', t ? t.szin : '');
      el.innerHTML = `${h.sessTop(o, i, qs.length)}
        <div class="q-card">${temaFej(h, k)}<h2 class="gy-q">${k.q}</h2>
          <label class="gy-iras"><span>Írd le (vagy mondd ki hangosan), aztán nézd meg a mintát.</span>
            <textarea rows="4" placeholder="A válaszom…" data-iras></textarea></label>
          <button class="btn" data-mutat style="align-self:flex-start">Mintaválasz ${I.arrow}</button>
          <div data-minta style="display:contents"></div></div>
        <p class="kbd no-print">Ctrl+Enter: minta · 1, 2, 3: értékelés · Esc: kilép</p>`;
      window.FIZ.render(el);
      el.querySelector('[data-mutat]').onclick = mutat;
    };
    const mutat = () => {
      if (lat || vege) return;
      lat = true;
      const k = qs[i];
      el.querySelector('[data-mutat]').remove();
      const ta = el.querySelector('[data-iras]');
      ta.readOnly = true;
      mintaMutat(h, el.querySelector('[data-minta]'), k, ertekel);
    };
    const ertekel = (p) => {
      if (!lat || vege) return;
      const k = qs[i];
      jelol(k.id, p);
      pontok.push({ k, p });
      i++; draw(); window.scrollTo(0, 0);
    };
    const osszegzes = () => {
      vege = true;
      const ossz = pontok.reduce((s, x) => s + x.p, 0), n = qs.length;
      const db = [1, 0.5, 0].map((p) => pontok.filter((x) => x.p === p).length);
      if (zh) { G.zh.push({ p: ossz, t: Date.now() }); G.zh = G.zh.slice(-20); save(); }
      const jo = ossz === n;
      el.style.setProperty('--c', '');
      el.innerHTML = `${h.sessTop(o, n, n)}<div class="res">
        <p class="eyebrow">${zh ? 'Elméleti próba-ZH' : 'Kör vége'}</p>
        ${zh ? `<div class="big" style="color:${jo ? 'var(--ok)' : 'var(--fg)'}">${fmt(ossz)}<small> / ${n}</small></div>` : ''}
        <div class="trio"><div><b style="color:var(--ok)">${db[0]}</b><span>megvolt</span></div><div><b style="color:var(--fejben)">${db[1]}</b><span>félig</span></div><div><b style="color:var(--bad)">${db[2]}</b><span>nem ment</span></div></div>
        <p class="lead">${jo ? 'Mind megvolt.' : 'Ami nem ment, a következő körben elsőként jön vissza. A Hibáim kártyán is megtalálod.'}</p>
        ${hibaLista(h, pontok.filter((x) => x.p < 1).map((x) => x.k))}
        <div class="row" style="justify-content:center"><button class="btn" data-again>${zh ? 'Új próba' : 'Új kör'}</button><a class="btn ghost" href="#/gyakorlo">Vissza</a></div>
        ${zh ? '<p class="apro">Az elméleti rész 5 × 1 pont. A pontot magadnak adod: légy szigorú, a ZH-n a kulcspontokért jár.</p>' : ''}</div>`;
      window.FIZ.render(el);
      if (jo) FX.confetti(140);
    };
    billentyu(h, (e) => {
      if (e.key === 'Escape') { location.hash = o.vissza; return; }
      if (vege) return;
      const ir = e.target.closest && e.target.closest('textarea');
      if (!lat && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); mutat(); }
      else if (lat && !ir && ['1', '2', '3'].includes(e.key)) ertekel([0, 0.5, 1][+e.key - 1]);
    });
    draw();
  }

  /* ——— Párbaj ——— */
  function parbajKor(el, o, h) {
    const { esc, I } = h;
    const sets = o.lista;
    if (!sets.length) return urest(el, o, h);
    const sor = sets.flatMap((p) => shuffle(p.s.map((s, j) => ({ p, s, j }))));
    const hibak = [];
    let i = 0, kesz = false, vege = false, pont = 0;
    const draw = () => {
      if (i >= sor.length) return osszegzes();
      const { p, s } = sor[i], t = h.tema(p.t);
      kesz = false;
      el.style.setProperty('--c', t ? t.szin : '');
      el.innerHTML = `${h.sessTop(o, i, sor.length)}
        <div class="q-card">${temaFej(h, p)}<p class="q-k">Melyikre igaz?</p><h2 class="gy-q">${s[0]}</h2>
          <div class="gy-pb">${['a', 'b'].map((x, j) => `<button class="q-opt gy-old" data-pb="${x}"><span class="n">${j ? '→' : '←'}</span><span class="o"><b>${p[x][0]}</b><small>${p[x][1]}</small></span></button>`).join('')}</div>
          <div data-magy aria-live="polite" style="display:contents"></div></div>
        <p class="kbd no-print">← / →: oldal · Enter: tovább · Esc: kilép</p>`;
      window.FIZ.render(el);
      el.querySelectorAll('[data-pb]').forEach((b) => (b.onclick = () => valaszt(b.dataset.pb)));
    };
    const valaszt = (x) => {
      if (kesz || vege) return;
      kesz = true;
      const { p, s, j } = sor[i];
      const jo = s[1] === x;
      if (jo) pont++; else hibak.push(s[0]);
      jelol(p.id + '|' + j, jo ? 1 : 0);
      el.querySelectorAll('[data-pb]').forEach((b) => { b.disabled = true; b.classList.add(b.dataset.pb === s[1] ? 'jo' : b.dataset.pb === x ? 'rossz' : 'halv'); });
      const m = el.querySelector('[data-magy]');
      m.innerHTML = `<div class="q-magy"><span class="v ${jo ? 'jo' : 'rossz'}">${jo ? 'Jó oldal.' : 'A másik oldalra tartozik.'}</span>${s[2] ? `<div class="tx gy-x">${s[2]}</div>` : ''}${forras(h, p)}</div>
        <button class="btn" data-next style="align-self:flex-end">${i < sor.length - 1 ? 'Tovább' : 'Eredmény'} ${I.arrow}</button>`;
      window.FIZ.render(m);
      const nb = el.querySelector('[data-next]');
      nb.onclick = tovabb;
      nb.focus({ preventScroll: true });
    };
    const tovabb = () => { if (!kesz) return; i++; draw(); };
    const osszegzes = () => {
      vege = true;
      const n = sor.length;
      el.style.setProperty('--c', '');
      el.innerHTML = `${h.sessTop(o, n, n)}<div class="res">
        <p class="eyebrow">Párbaj vége</p>
        <div class="big" style="color:${pont === n ? 'var(--ok)' : 'var(--fg)'}">${pont}<small> / ${n}</small></div>
        ${hibak.length ? `<div class="tl hibak">${hibak.map((s) => `<a><b>${s}</b></a>`).join('')}</div>` : '<p class="lead">Mindet jó helyre küldted.</p>'}
        <div class="row" style="justify-content:center"><button class="btn" data-again>Új párbaj</button><a class="btn ghost" href="#/gyakorlo">Vissza</a></div></div>`;
      window.FIZ.render(el);
      if (pont === n) FX.confetti(120);
    };
    billentyu(h, (e) => {
      if (e.key === 'Escape') { location.hash = o.vissza; return; }
      if (vege) return;
      if (!kesz && (e.key === 'ArrowLeft' || e.key === '1')) valaszt('a');
      else if (!kesz && (e.key === 'ArrowRight' || e.key === '2')) valaszt('b');
      else if (kesz && (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight')) {
        if (e.key !== 'ArrowRight' && e.target.closest && e.target.closest('button, a')) return;
        e.preventDefault(); tovabb();
      }
    });
    draw();
  }

  window.FIZ_GYAK_VIEW = view;
})();
