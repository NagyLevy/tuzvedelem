/* Környezetvédelem — ZH-gyakorló. Hash-router, nézetek, haladás (localStorage).
   Adatok: data/temak/*.js (KV.add), feladatmotor: js/feladat.js (KVF), animációs segédek: js/fx.js (FX). */
(function () {
  'use strict';
  const FX = window.FX, KV = window.KV, F = window.KVF;
  const esc = F.esc, shuffle = F.shuffle;
  const TEMAK = KV.temak.slice().sort((a, b) => a.no - b.no);
  const T = Object.fromEntries(TEMAK.map((t) => [t.id, t]));
  const L = KV.leckek, ANIM = KV.anim;
  /* Mennyit kérdezzen (data/kajak.js — amiről a tanár kifejezetten mondta, hogy lesz: 🎙️ hangfelvétel + 📝 a csütörtöki
     csoport 11.26-i listája). Fokozatok (localStorage kv.mind): '' = ⚡ mag (alapból, tételenként 1–2 feladat),
     'lista' = 📋 a lista minden feladata, '1' = 📚 a teljes anyag. */
  const KAJAK = KV.kajak || [];
  let LV = '';
  try { LV = localStorage.getItem('kv.mind') || ''; } catch (e) { /* nincs tárhely */ }
  const LEVEL = !KAJAK.length || LV === '1' ? 'mind' : LV === 'lista' ? 'lista' : 'mag';
  const STRICT = LEVEL !== 'mind';
  const KOF = {}, MAG = new Set();
  KAJAK.forEach((k, i) => { k.ids.forEach((id) => { if (!(id in KOF)) KOF[id] = i; }); (k.m || k.ids).forEach((id) => MAG.add(id)); });
  const inList = (id) => id in KOF;
  const active = (id) => (LEVEL === 'mind' ? true : LEVEL === 'lista' ? inList(id) : MAG.has(id));
  const kIds = (k) => (LEVEL === 'mag' ? k.m || k.ids : k.ids);
  const ALLPB = KV.parbaj.filter((p) => T[p.t]);
  const PARBAJ = ALLPB.filter((p) => active(p.id));
  const PB = Object.fromEntries(ALLPB.map((p) => [p.id, p]));
  const ALL = KV.feladat.filter((f) => T[f.t] && F.TY[f.tip]);
  const BANK = ALL.filter((f) => active(f.id));
  const BY_ID = Object.fromEntries(ALL.map((f) => [f.id, f]));
  /* szigorú módban a lista minden feladata „kiemelt”; ami csak a 11.26-i listán szerepelt (nincs időbélyege), az 📝 jelet kap */
  if (STRICT) [...ALL, ...ALLPB].forEach((x) => { if (!x.zh && inList(x.id)) x.zh = '📝'; });
  /* a ZH-szimuláció mindig a teljes listából húz (a magból nem jönne ki 60 pont), a mag háromszoros eséllyel */
  const EXAM = STRICT ? ALL.filter((f) => inList(f.id)) : BANK;
  const EXAM_PB = STRICT ? ALLPB.filter((p) => inList(p.id)) : PARBAJ;
  const task = (id) => BY_ID[id] || (PB[id] ? F.fromParbaj(PB[id], 5) : null);
  const app = document.getElementById('app');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const W = (t) => (T[t] ? T[t].w : 1);

  /* ---------- A ZH ---------- */
  const ZH_AT = new Date(2026, 11, 3, 17, 20); // csütörtöki csoport
  const CUTS = [31, 39, 47, 54]; // 60 pontból: 51% → 2, 65% → 3, 77% → 4, 89% → 5 (felfelé kerekítve)
  const GRADE_W = ['', 'elégtelen', 'elégséges', 'közepes', 'jó', 'jeles'];
  const GC = ['', '#ff453a', '#ff9f0a', '#0a84ff', '#30d158', '#bf5af2'];
  const grade60 = (p) => 1 + CUTS.filter((c) => p >= c).length;
  const fmt1 = (x) => (Math.round(x * 10) / 10).toString().replace('.', ',');
  function zhInfo() {
    const ms = ZH_AT - Date.now();
    if (ms <= 0) return { past: true, txt: 'A ZH lezajlott', short: 'ZH után' };
    const d0 = new Date(new Date().toDateString()), d1 = new Date(ZH_AT.toDateString());
    const days = Math.round((d1 - d0) / 864e5), h = Math.floor(ms / 36e5), m = Math.floor((ms % 36e5) / 6e4);
    const txt = days >= 2 ? `${days} nap múlva ZH (dec. 3., 17:20)` : days === 1 ? `Holnap 17:20-kor ZH · még ${h} óra` : `Ma 17:20-kor ZH · még ${h} óra ${m} perc`;
    return { past: false, ms, days, h, m, txt, short: days >= 1 ? (days === 1 ? 'Holnap ZH' : `${days} nap`) : `${h} ó ${m} p` };
  }

  /* ---------- A hulladék-piramis (11. előadás, o. 67) — a ZH-n le kell rajzolni: 7 pont ---------- */
  const PIR = [
    ['Hulladékmegelőzés', 'Ne is keletkezzen hulladék — már a terméktervezésnél.'],
    ['Hulladékcsökkentés', 'Ha keletkezik, legyen belőle kevesebb (Reduce).'],
    ['Újrahasznosítás', 'A terméket/anyagot újra hasznosítjuk.'],
    ['Anyag-újrafeldolgozás', 'Az anyagából új termék készül.'],
    ['Energiavisszanyeréssel járó égetés', 'Elégetjük, de legalább energiát nyerünk belőle.'],
    ['Energiavisszanyerés nélküli égetés', 'Csak eltüntetjük: energia sem lesz belőle.'],
    ['Hulladéklerakás', 'A legkevésbé kívánatos: lerakjuk, ott marad.'],
  ];
  const PIR_SZAK = [[0, 0, 'Tervezési és gyártási szakasz'], [1, 1, 'Gyártási, elosztási és használati szakasz'], [2, 6, 'Használat utáni stádium']];
  const PIR_K = [['megel'], ['csokk'], ['ujrahasznosit'], ['feldolg'], ['visszanyeres', 'energiaval', 'energiaval jaro', 'jaro'], ['nelkul'], ['lerak']];

  /* ---------- Haladás ---------- */
  const KEY = 'kv.v1';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const S = Object.assign({ seen: {}, wrong: [], best: 0, srs: {}, xp: 0, days: {}, story: {}, pb: {}, coachN: 0, g: {}, pir: { best: 0, n: 0 }, zh: [] }, load());
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* privát mód */ } };
  const today = () => new Date().toLocaleDateString('sv');
  const bump = (ok, xp) => {
    S.days[today()] = (S.days[today()] || 0) + 1;
    if (!ok) return;
    const before = S.xp;
    S.xp += xp;
    if (Math.floor(S.xp / 250) > Math.floor(before / 250)) setTimeout(() => FX.toast(`⚡ ${S.xp} XP — így tovább!`), 500);
  };
  /* ismétlés a felejtés pillanatában: rossz → 2 perc, jó → 10 perc, 1 óra, 5 óra, 1 nap, 3 nap */
  const IV = [2, 10, 60, 300, 1440, 4320].map((m) => m * 60000);
  const record = (id, ok) => {
    const s = S.seen[id] || (S.seen[id] = { ok: 0, bad: 0 });
    const first = !s.ok && !s.bad;
    ok ? s.ok++ : s.bad++;
    s.last = ok ? 1 : 0;
    const i = S.wrong.indexOf(id);
    if (ok && i >= 0) S.wrong.splice(i, 1);
    if (!ok && i < 0) S.wrong.push(id);
    const r = S.srs[id] || { b: 0 };
    r.b = !ok ? 0 : first ? 2 : Math.min(r.b + 1, IV.length - 1);
    r.due = Date.now() + IV[r.b];
    S.srs[id] = r;
    bump(ok, 10);
    save();
  };
  const dueIds = () => { const now = Date.now(); return Object.keys(S.srs).filter((id) => task(id) && active(id) && S.srs[id].due <= now).sort((a, b) => S.srs[a].due - S.srs[b].due); };
  const dayStreak = () => {
    const d = new Date();
    if (!S.days[today()]) d.setDate(d.getDate() - 1);
    let n = 0;
    while (S.days[d.toLocaleDateString('sv')]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  };
  const topicTasks = (t) => BANK.filter((f) => f.t === t);
  const wrongN = () => S.wrong.filter(active).length;
  const known = (f) => !!(S.seen[f.id] && S.seen[f.id].last);
  const mastery = (fs) => (fs.length ? Math.round((fs.filter(known).length / fs.length) * 100) : 0);
  const stats = () => {
    const seen = Object.values(S.seen);
    const ok = seen.reduce((a, s) => a + s.ok, 0), all = seen.reduce((a, s) => a + s.ok + s.bad, 0);
    return { acc: all ? Math.round((ok / all) * 100) : 0, known: BANK.filter(known).length, all };
  };
  /* a tanár által kiemelt (🎯) feladatok */
  const ZHF = BANK.filter((f) => f.zh);
  const tsSec = (ts) => { const m = String(ts || '').match(/(\d+):(\d+)/); return m ? +m[1] * 60 + +m[2] : -1; };

  /* ---------- Router ---------- */
  const setTone = (c) => document.documentElement.style.setProperty('--tc', c || '#1fa971');
  const parse = () => {
    const h = location.hash.replace(/^#\/?/, '');
    const [path, qs] = h.split('?');
    return { parts: path.split('/').filter(Boolean).map(decodeURIComponent), params: Object.fromEntries(new URLSearchParams(qs || '')) };
  };
  let cleanup = null;
  const NAVMAP = { lecke: 'leckek', sztori: 'leckek', puska: 'leckek', feladat: 'gyakorlas', grind: 'gyakorlas', zh: 'gyakorlas', piramis: 'gyakorlas', parbaj: 'gyakorlas', villam: 'gyakorlas', kartya: 'gyakorlas', szamok: 'gyakorlas', osszefoglalo: 'gyakorlas' };
  const route = () => {
    if (cleanup) { cleanup(); cleanup = null; }
    TTS.stop();
    const { parts, params } = parse();
    const page = parts[0] || 'home';
    $$('[data-nav]').forEach((a) => a.classList.toggle('on', a.dataset.nav === page || NAVMAP[page] === a.dataset.nav));
    setTone(null);
    const views = {
      home: viewHome, most: viewCoach, leckek: viewLessons, lecke: () => viewLesson(parts[1]), sztori: () => viewStory(parts[1]), puska: () => viewPuska(parts[1]),
      gyakorlas: viewPractice, feladat: () => viewSet(params), grind: () => viewGrind(params), zh: () => viewExam(params), piramis: viewPyramid,
      parbaj: () => (parts[1] ? viewDuel(parts[1]) : viewDuelList()), villam: () => viewSwipe(params), kartya: () => viewFlash(params),
      szamok: viewNumbers, osszefoglalo: viewSummary, tanar: viewTeacher,
    };
    (views[page] || viewHome)();
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    app.querySelectorAll('.view').forEach((v) => { FX.words(v); FX.reveal(v); FX.rings(v); });
  };
  const mount = (html) => { app.innerHTML = `<div class="view">${html}</div>`; return app.firstElementChild; };
  const empty = (e, h, p, btn) => mount(`<div class="wrap"><div class="empty"><div class="e">${e}</div><h2>${h}</h2><p>${p}</p>${btn || ''}</div></div>`);

  /* ---------- Közös darabok ---------- */
  const wDots = (w) => `<span class="wdots" title="ZH-súly a tanár szerint">${[1, 2, 3].map((i) => `<i class="${i <= w ? 'on' : ''}"></i>`).join('')}</span>`;
  function topicCard(t, href) {
    const fs = topicTasks(t.id), m = mastery(fs), l = L[t.id], z = fs.filter((f) => f.zh).length;
    return `<a class="topic reveal${STRICT && !fs.length ? ' off' : ''}" href="${href || '#/lecke/' + t.id}" style="--tc:${t.c}">
      ${FX.ring(m, `<span class="pct">${m}%</span>`)}
      <div class="meta"><div class="no">${t.no}. ${l ? `lecke · ~${l.perc} perc` : 'téma'} ${wDots(t.w)}</div><div class="ttl">${t.g} ${esc(t.title)}</div>
      <div class="sub">${STRICT ? (fs.length ? `<b class="zhc">🎯 ${fs.length} feladat</b> abból, amit a tanár mondott` : '🚫 a tanár szerint ebből nem kérdez') : `${fs.length} feladat${z ? ` · <b class="zhc">🎯 ${z} tanár-kiemelt</b>` : ''}`}</div></div></a>`;
  }
  /* szigorú módban a témák, amelyekből nem kérdez, a lista végére kerülnek */
  const tOrder = () => (STRICT ? TEMAK.slice().sort((a, b) => !topicTasks(a.id).length - !topicTasks(b.id).length) : TEMAK);
  const typeCounts = (fs) => Object.keys(F.LBL).map((k) => [k, fs.filter((f) => f.tip === k).length]).filter(([, n]) => n);
  const zhTag = (z) => (z && z !== '📝' ? `<span class="tag zh" title="A tanár a felvételen ${esc(z)}-nál említette">🎯 tanár · ${esc(z)}</span>` : '');
  /* honnan tudjuk, hogy lesz: 🎙️ felvétel (időbélyeg) és/vagy 📝 a ti 11.26-i listátok */
  const srcTag = (k) => `${k.ts ? `<span class="tag zh" title="A tanár a hangfelvételen ${esc(k.ts)}-nál mondta">🎙️ ${esc(k.ts)}</span>` : ''}${k.l ? '<span class="tag zh" title="Szerepel a csütörtöki csoport 11.26-i ZH-listájában">📝 11.26-i lista</span>' : ''}`;
  const kTag = (f) => (STRICT && KAJAK[KOF[f.id]] ? srcTag(KAJAK[KOF[f.id]]) : zhTag(f.zh));
  const metaTags = (f) => { const t = T[f.t] || {}; return `<span class="tag">${t.g || ''} ${esc(t.short || '')}</span><span class="tag grey">${F.ICO[f.tip]} ${F.LBL[f.tip]}${f.tip === 'fel' ? ` · ${f.n} db` : ''}</span>${kTag(f)}${f.f ? `<span class="tag grey src">${esc(f.f)}</span>` : ''}`; };
  /* módváltó: ⚡ mag → 📋 a teljes lista → 📚 minden */
  const LVN = { mag: MAG.size, lista: Object.keys(KOF).length, mind: ALL.length + ALLPB.length };
  const LVD = {
    mag: `<b>⚡ Mag: ${LVN.mag} feladat.</b> A tanár ${KAJAK.length} dolgot mondott, hogy lesz (🎙️ felvétel, 📝 a ti 11.26-i listátok); mindegyikhez 1–2 feladat, ami a legtöbbet lefedi belőle. Ez a minimum holnapra.`,
    lista: `<b>📋 A teljes lista: ${LVN.lista} feladat.</b> Ugyanaz a ${KAJAK.length} dolog, amit a tanár mondott, csak több kérdéssel és más formákban is.`,
    mind: `<b>📚 Minden: ${LVN.mind} feladat.</b> A teljes anyag a diák alapján — benne sok olyan is, amit a tanár nem említett.`,
  };
  const modeSwitch = () => (KAJAK.length ? `<div class="kmode reveal"><p class="km-t">${LVD[LEVEL]}</p><div class="seg km-seg" role="group" aria-label="Mennyit kérdezzen">${[['mag', '', '⚡ Mag'], ['lista', 'lista', '📋 Lista'], ['mind', '1', '📚 Minden']].map(([k, v, l]) => `<button data-kmode="${v}" class="${LEVEL === k ? 'on' : ''}" aria-pressed="${LEVEL === k}">${l} <small>${LVN[k]}</small></button>`).join('')}</div></div>` : '');
  const modeSwitchBtn = () => (STRICT ? '<button class="btn alt" data-kmode="1">📚 Teljes anyag</button>' : '');
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-kmode]');
    if (!b || b.classList.contains('on')) return;
    try { if (b.dataset.kmode) localStorage.setItem('kv.mind', b.dataset.kmode); else localStorage.removeItem('kv.mind'); } catch (err) { /* nincs tárhely */ }
    location.reload();
  });
  const hintFor = (f) => ({ ih: '<span class="kbd">I</span> igaz · <span class="kbd">H</span> hamis', kk: '<span class="kbd">1</span>–<span class="kbd">5</span> választás', fel: '<span class="kbd">Enter</span> → következő mező', fog: '<span class="kbd">Ctrl</span>+<span class="kbd">Enter</span> ellenőrzés', par: 'Sor → párja', sor: 'Koppintsd sorban', abmn: 'Minden sorhoz egy válasz' }[f.tip] || '');

  /* ---------- Kezdőlap ---------- */
  function viewHome() {
    const st = stats(), z = zhInfo(), best = S.zh.length ? Math.max(...S.zh.map((x) => x.p)) : null;
    const next = TEMAK.slice().sort((a, b) => b.w - a.w || a.no - b.no).find((t) => topicTasks(t.id).length && mastery(topicTasks(t.id)) < 60) || TEMAK[0];
    mount(`<div class="wrap">
      <section class="hero"><p class="eyebrow">Környezetvédelem · AJNB_KMTM002 · ${esc(z.txt)}</p>
        <h1 class="h-hero word-rise">Holnap <span class="grad-text">ZH.</span> Ma megtanulod.</h1>
        <p class="lead reveal">${STRICT ? `Csak az jön, amiről a tanár <b>kifejezetten mondta, hogy lesz</b> — a hangfelvétel és a ti 11.26-i listátok alapján, abban a formában, ahogy kérdezi: <b>igaz–hamis, párosítás, felsorolás, fogalom saját szavakkal</b> és a <b>hulladék-piramis (7 pont)</b>.` : `Pontosan arra gyakorolsz, amit a tanár a felvételen mondott: <b>igaz–hamis, párosítás, felsorolás, kakukktojás, fogalom saját szavakkal</b> és a <b>hulladék-piramis (7 pont)</b>. ${BANK.length} feladat, ebből <b>${ZHF.length} 🎯 tanár-kiemelt</b>.`}</p>
        <div class="btn-row reveal"><a class="btn big-go" href="#/most">▶ Mit csináljak most?</a><a class="btn alt" href="#/tanar">🎯 Mit mondott a tanár?</a><a class="btn alt" href="#/piramis">🔺 Piramis</a></div>
        ${modeSwitch()}</section>
      <div class="stats">
        <div class="stat reveal"><div class="v" data-count="${st.known}">${st.known}</div><div class="l">feladat megy (${BANK.length}-ból)</div></div>
        <div class="stat reveal"><div class="v" data-count="${st.acc}%">${st.acc}%</div><div class="l">pontosság eddig</div></div>
        <div class="stat reveal"><div class="v" data-count="${wrongN()}">${wrongN()}</div><div class="l">hibás feladat vár rád</div></div>
        <div class="stat reveal"><div class="v">${best == null ? '–' : fmt1(best)}</div><div class="l">legjobb ZH-szimuláció (/60)</div></div>
      </div>
      <div class="zh-format reveal"><h3 class="h-card">📋 A ZH (a tanár szerint)</h3>
        <div class="zf-grid"><div><b>60 pont</b><span>max. 12 pluszpont jöhet hozzá</span></div><div><b>⚖️ Igaz–hamis</b><span>konferenciák, alapelvek, NKP, eszközök</span></div><div><b>🔗 Párosítás</b><span>légkörrétegek, szmogok, törvények, díjak · „A, B, mindkettő, egyik sem”</span></div><div><b>✍️ Felsorolás</b><span>„ha mind az ötöt eltaláljátok, 5 pont” · kakukktojás</span></div><div><b>💬 Fogalom</b><span>saját szavakkal, „az a lényeg, hogy értsétek”</span></div><div><b>🔺 Piramis</b><span>hulladék-hierarchia rajza = „kapásból 7 pont”</span></div></div>
        <div class="zf-cuts">${CUTS.map((c, i) => `<span style="--gc:${GC[i + 2]}"><b>${i + 2}</b> ${c}+ pont</span>`).join('')}</div></div>
      <div class="sec-head"><h2 class="h-sec reveal">Témakörök</h2><p class="lead reveal">A pöttyök a ZH-súlyt mutatják (mennyit beszélt róla a tanár), a gyűrű, hogy a feladatok hány százaléka megy.</p></div>
      <div class="grid grid-2">${tOrder().map((t) => topicCard(t)).join('')}</div>
      <div class="sec"><div class="sec-head"><h2 class="h-sec reveal">Gyors indítás</h2></div>${modeTiles()}</div>
      <div class="btn-row reveal" style="justify-content:center"><a class="btn tc" href="#/lecke/${next.id}">Folytasd: ${next.g} ${esc(next.short)} →</a></div>
    </div>`);
  }

  /* ---------- Mit mondott a tanár? ---------- */
  const NEM = ['évszámok — az egyetlen kivétel: 1972, Stockholm (a ti 11.26-i listátok szerint)', 'további egyezmények, „szép ügyletek” (csak a kiemeltek)', 'kémiai anyagok részletei', 'talajtisztítási eljárások', 'a fenntarthatóság mellékfogalmai („csak érdekesség”)', 'az SDG-célok pontos nevei (csak az, hogy 17 van)', 'a hulladékgazdálkodási alapelvek kifejtése (csak felsorolás)', 'a biodiverzitásról és a közlekedésről külön kérdést nem mondott (a közúti zaj a Zaj témában van)'];
  /* az osztálycsoportban keringő válaszsor 5 szintes (EU-s) piramist rajzol — a tanár diáján 7 szint van */
  const PIR_WARN = '<div class="card reveal pir-warn"><h3 class="h-card">⚠️ Vigyázz a csoportban kapott válaszsorral!</h3><p>Az osztálycsoportba feltett válaszsorban <b>5 szintes</b> hulladék-piramis van (az EU-s hulladékhierarchia). A tanár diáján (11. előadás, o. 67) <b>7 szint</b> van, és azt kéri: „kapásból 7 pont”. A ZH-n a <b>7 szintest</b> rajzold!</p><p class="muted">A válaszsor hulladékos része a készítője szerint is „általános tudásból” van. A többi része nagyjából egyezik a diákkal.</p></div>';
  const kSrc = (k) => (k.ts && k.l ? '🎙️ + 📝 mindkét forrásban' : k.ts ? '🎙️ hangfelvétel' : '📝 a ti 11.26-i listátok');
  /* a tanár sorrendje, egymás utáni azonos témák egy csoportban (a téma a tétel feladatainak többsége szerint) */
  function kGroups() {
    const grp = [];
    KAJAK.forEach((k, i) => {
      const c = {};
      k.ids.forEach((id) => { const f = task(id); if (f) c[f.t] = (c[f.t] || 0) + 1; });
      const t = T[Object.keys(c).sort((x, y) => c[y] - c[x])[0]] || TEMAK[0], g = grp[grp.length - 1];
      if (g && g.t === t) g.xs.push(i); else grp.push({ t, xs: [i] });
    });
    return grp;
  }
  /* egy tétel „kipipálva”, ha (az aktuális módban) minden feladata megy a grindben */
  const kDone = (k) => kIds(k).every((id) => S.g[id] >= 2);
  const kPart = (k) => kIds(k).filter((id) => S.g[id] >= 2).length;
  function viewTeacher() {
    const grp = kGroups();
    const cnt = (ids) => ids.map(task).filter(Boolean).length;
    const total = KAJAK.reduce((a, k) => a + cnt(kIds(k)), 0);
    const row = (i) => {
      const k = KAJAK[i], n = cnt(kIds(k)), more = LEVEL === 'mag' ? cnt(k.ids) - n : 0;
      const extra = (more > 0 ? `<a class="chip" href="#/feladat?k=${i}&x=1">+${more} még ebből</a>` : '') + (k.href ? `<a class="chip" href="${k.href}">🔺 Piramis-gyakorló</a>` : '');
      return `<a class="tline reveal${k.ts && k.l ? ' both' : ''}" href="#/feladat?k=${i}"><span class="ts">${k.ts ? esc(k.ts) : '📝'}</span><span class="tx">${esc(k.s)}<span class="ksrc">${kSrc(k)}</span></span><span class="tn">${n} feladat ▶</span></a>${extra ? `<div class="kmore">${extra}</div>` : ''}`;
    };
    mount(`<div class="wrap tanar">
      <section class="hero"><p class="eyebrow">ZH-iránytű · 🎙️ hangfelvétel (52 perc) + 📝 a ti 11.26-i listátok</p>
        <h1 class="h-hero word-rise">Ezt mondta, <span class="grad-text">ezt kérdezi.</span></h1>
        <p class="lead reveal"><b>${KAJAK.length} dolog</b>, amiről a tanár kifejezetten mondta, hogy lesz, az ő sorrendjében. 🎙️ = a hangfelvételen mondta (időbélyeggel), 📝 = rajta van a csütörtöki csoport 11.26-i listáján. Ami mindkettőben szerepel, az a legbiztosabb. Koppints egy sorra: pont arról jön feladat.</p>
        <div class="btn-row reveal"><a class="btn big-go" href="#/grind?k=all">🔥 Tanár-grind <small>${KAJAK.filter(kDone).length}/${KAJAK.length} ✓</small></a><a class="btn alt" href="#/feladat?k=all">▶ Végig sorban (${total})</a><a class="btn alt" href="#/zh">⏱️ ZH-szimuláció</a><a class="btn alt" href="#/piramis">🔺 Piramis</a></div>
        ${modeSwitch()}</section>
      <div class="card reveal nem"><h3 class="h-card">🚫 Amit NEM kérdez</h3><ul>${NEM.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
      ${PIR_WARN}
      ${grp.map(({ t, xs }) => `<section class="sec t-sec" style="--tc:${t.c}"><div class="sec-head"><h2 class="h-sec reveal">${t.g} ${esc(t.title)}</h2></div>
        <div class="tlist">${xs.map(row).join('')}</div></section>`).join('')}
    </div>`);
  }

  /* ---------- Leckék ---------- */
  function viewLessons() {
    mount(`<div class="wrap">
      <section class="hero"><p class="eyebrow">${TEMAK.length} lecke · a diák alapján</p>
        <h1 class="h-hero word-rise">Nem voltál órán? <span class="grad-text">Semmi baj.</span></h1>
        <p class="lead reveal">Minden lecke: egy mondatos lényeg → 🎯 mit mondott róla a tanár → animált ábrák → fogalomkártyák → számok → csapdák → mini-kvíz. A sorrend a ZH-súly szerint is mehet: a hulladék, a szabályozás, a bevezetés és a globális problémák a legfontosabbak.</p>
        <div class="btn-row reveal"><a class="btn tc focus-btn" href="#/sztori/${(TEMAK.find((t) => t.id === 'hulladek') || TEMAK[0]).id}">▶ Fókusz mód <small>egyszerre egy dolog, animálva, közben kérdésekkel</small></a></div></section>
      <div class="grid grid-2">${tOrder().map((t) => topicCard(t)).join('')}</div></div>`);
  }

  function viewLesson(id) {
    const t = T[id], l = L[id];
    if (!t) return viewLessons();
    setTone(t.c);
    const idx = TEMAK.indexOf(t), prev = TEMAK[idx - 1], next = TEMAK[idx + 1];
    const fs = topicTasks(id), anims = ANIM[id] || [], tc = typeCounts(fs);
    if (!l) return empty(t.g, esc(t.title), `Ehhez a témához még nincs lecke, de ${fs.length} feladattal gyakorolhatsz.`, `<a class="btn tc" href="#/feladat?t=${id}">Gyakorlás</a>`);
    const v = mount(`<div class="wrap">
      <section class="lesson-hero"><div class="big-ico">${t.g}</div>
        <p class="eyebrow">${t.no}. lecke · ~${l.perc} perc · ZH-súly ${wDots(t.w)}</p>
        <h1 class="h-hero word-rise">${esc(t.title)}</h1>
        <p class="lead reveal">${esc(t.lead)}</p>
        <div class="btn-row reveal"><a class="btn tc focus-btn" href="#/sztori/${id}">▶ Fókusz mód <small>kártyánként, animálva</small></a><a class="btn alt" href="#/puska/${id}">📋 Puska</a></div>
        <div class="one-liner reveal" id="lenyeg">${l.egyMondat}</div></section>
      <div class="toc"><div class="seg">
        <button data-go="lenyeg">Lényeg</button>${(t.tanar || []).length ? '<button data-go="tanar">🎯 Tanár</button>' : ''}${anims.length ? '<button data-go="videok">Ábrák</button>' : ''}<button data-go="kartyak">Kártyák</button>${l.szamok && l.szamok.length ? '<button data-go="szamok">Számok</button>' : ''}<button data-go="csapdak">Csapdák</button><button data-go="feladatok">Feladatok</button><button data-go="minikviz">Kvíz</button></div></div>
      ${(t.tanar || []).length ? `<section class="sec" id="tanar"><div class="sec-head"><h2 class="h-sec reveal">🎯 A tanár szerint ebből jöhet</h2><p class="lead reveal">A ZH előtti órán diánként mondta meg. (Időbélyeg: a hangfelvételen.)</p></div>
        <div class="tlist">${t.tanar.map((x) => `<div class="tline reveal"><span class="ts">${esc(x.ts)}</span><span class="tx">${esc(x.s)}</span></div>`).join('')}</div></section>` : ''}
      ${anims.length ? `<section class="sec" id="videok"><div class="sec-head"><h2 class="h-sec reveal">🎬 Nézd meg mozgásban</h2><p class="lead reveal">Magától lejátszódó ábrák. Bármelyik lépésre rákattinthatsz, a ↻ újraindítja.</p></div>
        <div class="anims">${anims.map(animBlock).join('')}</div></section>` : ''}
      <section class="sec" id="kartyak"><div class="sec-head"><h2 class="h-sec reveal">Amit érteni kell</h2></div>
        <div class="grid grid-2">${l.kartyak.map((k) => `<article class="concept reveal${k.zh ? ' is-zh' : ''}">${k.k || k.zh ? `<div class="k">${k.k ? esc(k.k) : ''}${k.zh ? ` <span class="zhk">🎯 ${esc(k.zh)}</span>` : ''}</div>` : ''}<h3 class="h-card">${k.cim}</h3>${k.html}${k.hasonlat ? `<div class="analogy">${k.hasonlat}</div>` : ''}</article>`).join('')}</div></section>
      ${l.szamok && l.szamok.length ? `<section class="sec" id="szamok"><div class="sec-head"><h2 class="h-sec reveal">🔢 Számok, évszámok</h2></div>
        <div class="numbers">${l.szamok.map((n) => `<div class="num reveal"><div class="v">${esc(n.v)}</div><div class="l">${n.l}</div></div>`).join('')}</div></section>` : ''}
      ${(l.csapdak || []).length ? `<section class="sec" id="csapdak"><div class="sec-head"><h2 class="h-sec reveal">⚠️ Csapdák</h2><p class="lead reveal">Itt szoktak elcsúszni a válaszok.</p></div>
        <div class="grid">${l.csapdak.map((c) => `<div class="trap reveal"><i>!</i><div>${c}</div></div>`).join('')}</div></section>` : ''}
      <section class="sec" id="feladatok"><div class="sec-head"><h2 class="h-sec reveal">✏️ Feladatok ebből a témából</h2><p class="lead reveal">${STRICT ? (fs.length ? `${fs.length} feladat abból, amit a tanár mondott, hogy lesz. Válassz formát:` : 'A tanár ebből a témából nem mondott ZH-kérdést, ezért itt most nincs feladat. A leckét elég átolvasni.') : `${fs.length} feladat, ebből ${fs.filter((f) => f.zh).length} 🎯 tanár-kiemelt. Válassz formát:`}</p></div>
        <div class="tchips reveal"><a class="chip on" style="--tc:${t.c}" href="#/feladat?t=${id}&zh=1">🎯 Csak a kiemeltek</a><a class="chip" href="#/feladat?t=${id}">Mind (${fs.length})</a>${tc.map(([k, n]) => `<a class="chip" href="#/feladat?t=${id}&tip=${k}">${F.ICO[k]} ${F.LBL[k]} (${n})</a>`).join('')}${PARBAJ.some((p) => p.t === id) ? `<a class="chip" href="#/parbaj?t=${id}">⚔️ Párbaj (${PARBAJ.filter((p) => p.t === id).length})</a>` : ''}${id === 'hulladek' ? '<a class="chip" href="#/piramis">🔺 Piramis (7 pont)</a>' : ''}</div></section>
      <section class="sec" id="minikviz"><div class="sec-head"><h2 class="h-sec reveal">Mini-kvíz</h2><p class="lead reveal">3 feladat a leckéből.</p></div><div id="inlineQuiz"></div></section>
      <div class="lesson-nav">${prev ? `<a class="btn alt" href="#/lecke/${prev.id}">← ${esc(prev.short)}</a>` : '<span></span>'}
        <a class="btn tc" href="#/grind?t=${id}">🔥 Grind: az egész téma</a>${next ? `<a class="btn alt" href="#/lecke/${next.id}">${esc(next.short)} →</a>` : '<span></span>'}</div></div>`);
    $$('[data-go]', v).forEach((b) => b.addEventListener('click', () => {
      const el = document.getElementById(b.dataset.go);
      window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 120, behavior: 'smooth' });
    }));
    const stops = $$('.anim', v).map((el, i) => animPlayer(el, anims[i]));
    cleanup = () => stops.forEach((f) => f());
    const mini = (l.mini || []).filter(active).map(task).filter(Boolean);
    const pool = mini.length >= 3 ? mini.slice(0, 3) : mini.concat(shuffle(fs.filter((f) => !mini.includes(f))).slice(0, 3 - mini.length));
    if (pool.length) runSet($('#inlineQuiz', v), pool, { inline: true, title: 'Mini-kvíz' });
    else { $('#minikviz', v).remove(); const kb = $('[data-go="minikviz"]', v); if (kb) kb.remove(); }
  }

  /* ---------- Animált ábra: piramis | lanc | nyil ---------- */
  function animBlock(a) {
    const n = a.lepesek.length;
    const step = (st, i) => {
      if (a.tipus === 'piramis') return `<div class="st" style="--w:${Math.round(38 + (62 * i) / Math.max(1, n - 1))}%"><b>${st.t}</b>${st.s ? `<span>${st.s}</span>` : ''}</div>`;
      if (a.tipus === 'nyil') return `<div class="st"><span class="from">${st.from || ''}</span><span class="arr"><em>${st.via || ''}</em></span><span class="to"><b>${st.t}</b>${st.s ? `<span>${st.s}</span>` : ''}</span></div>`;
      return `<div class="st"><div class="dot">${i + 1}</div><div><b>${st.t}</b>${st.s ? `<span>${st.s}</span>` : ''}</div></div>`;
    };
    return `<div class="anim reveal"><div class="anim-head"><h3 class="h-card">${a.cim}</h3>
      <div class="anim-ctl"><button class="ab play" aria-label="Lejátszás">▶</button><button class="ab redo" aria-label="Újra">↻</button></div></div>
      <div class="anim-cap"><span class="n"></span><p></p></div><div class="anim-bar"><i></i></div>
      <div class="anim-stage t-${a.tipus || 'lanc'}">${a.lepesek.map(step).join('')}</div></div>`;
  }
  function animPlayer(el, a, onCap) {
    const sts = $$('.st', el), n = sts.length, cap = $('.anim-cap p', el), num = $('.anim-cap .n', el), bar = $('.anim-bar i', el), btn = $('.play', el);
    let i = -1, timer = null;
    const show = (k) => {
      i = k;
      sts.forEach((s, j) => { s.classList.toggle('in', j <= k); s.classList.toggle('cur', j === k); });
      cap.classList.remove('fade'); void cap.offsetWidth; cap.classList.add('fade');
      cap.innerHTML = k < 0 ? (a.intro || 'Nyomd meg a ▶ gombot.') : a.lepesek[k].c;
      num.textContent = k < 0 ? '' : `${k + 1}/${n}`;
      if (onCap && k >= 0) onCap(a.lepesek[k].c);
      bar.style.width = ((k + 1) / n) * 100 + '%';
    };
    const stop = () => { clearTimeout(timer); timer = null; btn.textContent = '▶'; };
    const wait = (k) => { const sp = onCap && TTS.on; return Math.min(sp ? 11000 : 7500, Math.max(2600, (a.lepesek[k].c || '').replace(/<[^>]+>/g, '').length * (sp ? 82 : 65))); };
    const tick = () => { if (i >= n - 1) return stop(); show(i + 1); timer = setTimeout(tick, wait(i)); };
    const play = () => { if (i >= n - 1) show(-1); btn.textContent = '❚❚'; timer = setTimeout(tick, 350); };
    btn.addEventListener('click', () => (timer ? stop() : play()));
    $('.redo', el).addEventListener('click', () => { stop(); show(-1); play(); });
    sts.forEach((s, j) => s.addEventListener('click', () => { stop(); show(j); }));
    show(-1);
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { io.disconnect(); if (i < 0 && !timer) play(); } }, { threshold: 0.55 });
    io.observe(el);
    return () => { stop(); io.disconnect(); };
  }

  /* ---------- Puska: a téma minden feladata megoldással, típusonként ---------- */
  function puskaHTML(id, onlyZh) {
    const fs = topicTasks(id).filter((f) => !onlyZh || f.zh);
    const blk = (tip, title, fn) => { const xs = fs.filter((f) => f.tip === tip); return xs.length ? `<div class="pk-blk"><h3 class="h-card">${F.ICO[tip]} ${title}</h3>${xs.map(fn).join('')}</div>` : ''; };
    const z = (f) => (f.zh ? ' <span class="zhk">🎯</span>' : '');
    return blk('fel', 'Felsorolások', (f) => `<div class="pk"><div class="pk-q">${esc(f.q)}${z(f)}</div>${F.answer(f)}</div>`)
      + blk('fog', 'Fogalmak', (f) => `<div class="pk"><div class="pk-q">${esc(f.q)}${z(f)}</div><p>${F.answer(f)}</p></div>`)
      + blk('par', 'Párosítások', (f) => `<div class="pk"><div class="pk-q">${esc(f.q)}${z(f)}</div>${F.answer(f)}</div>`)
      + blk('sor', 'Sorrendek', (f) => `<div class="pk"><div class="pk-q">${esc(f.q)}${z(f)}</div>${F.answer(f)}</div>`)
      + blk('kk', 'Kakukktojások', (f) => `<div class="pk"><div class="pk-q">${esc(f.q)}${z(f)}</div><p>${F.answer(f)}</p></div>`)
      + (fs.some((f) => f.tip === 'ih') ? `<div class="pk-blk"><h3 class="h-card">⚖️ Igaz–hamis állítások</h3><div class="pk-ih">${fs.filter((f) => f.tip === 'ih').map((f) => `<div class="pk ${f.a ? 'i' : 'h'}"><b>${f.a ? 'IGAZ' : 'HAMIS'}</b><span>${esc(f.q)}${z(f)}${!f.a && f.x ? `<em>→ ${esc(f.x)}</em>` : ''}</span></div>`).join('')}</div></div>` : '');
  }
  function viewPuska(id) {
    const t = T[id];
    if (!t) return viewLessons();
    setTone(t.c);
    const v = mount(`<div class="wrap puska"><section class="hero"><p class="eyebrow">Puska · ${t.g} ${esc(t.title)}</p>
      <h1 class="h-hero word-rise">Minden megoldás <span class="grad-text">egy helyen.</span></h1>
      <p class="lead reveal">Olvasd át egyszer, mint egy puskát, aztán gyakorolj. A 🎯 a tanár által kiemelt feladat.</p>
      <div class="btn-row reveal"><button class="btn alt" id="pkZh">🎯 Csak a kiemeltek</button><button class="btn alt" id="printBtn">🖨️ Nyomtatás</button><a class="btn tc" href="#/feladat?t=${id}&zh=1">Gyakorlás ▶</a></div></section>
      <div id="pkBody">${puskaHTML(id)}</div></div>`);
    let only = false;
    $('#pkZh', v).addEventListener('click', (e) => { only = !only; e.currentTarget.classList.toggle('on', only); $('#pkBody', v).innerHTML = puskaHTML(id, only); });
    $('#printBtn', v).addEventListener('click', () => window.print());
  }

  /* ---------- Fókusz mód: egy lecke diákra bontva, közben gyors feladatok ---------- */
  function storySlides(id) {
    const t = T[id], l = L[id], anims = ANIM[id] || [];
    const qs = shuffle(topicTasks(id).filter((f) => F.instant(f))).sort((a, b) => !!b.zh - !!a.zh);
    const slides = [{ kind: 'intro' }];
    if ((t.tanar || []).length) slides.push({ kind: 'tanar' });
    if (qs.length > 3) slides.push({ kind: 'q', f: qs.shift(), pre: true });
    anims.forEach((a) => slides.push({ kind: 'anim', a }));
    l.kartyak.forEach((k, i) => {
      slides.push({ kind: 'card', k });
      if (i % 2 === 1 && qs.length) slides.push({ kind: 'q', f: qs.shift() });
    });
    if (l.szamok && l.szamok.length) slides.push({ kind: 'nums' });
    if ((l.csapdak || []).length) slides.push({ kind: 'traps' });
    qs.slice(0, 2).forEach((f) => slides.push({ kind: 'q', f }));
    slides.push({ kind: 'end' });
    return slides;
  }
  function storyHTML(sl, t, l) {
    const nextT = TEMAK[TEMAK.indexOf(t) + 1];
    switch (sl.kind) {
      case 'intro': return `<div class="s-intro"><div class="s-emoji">${t.g}</div><p class="eyebrow">${t.no}. lecke · fókusz mód</p><h1>${esc(t.title)}</h1><div class="beat s-one"><b>Egy mondatban:</b> ${l.egyMondat}</div></div>`;
      case 'tanar': return `<div class="s-card"><div class="k">Erre figyelj</div><h2>🎯 A tanár szerint ebből jöhet</h2><div class="s-traps">${t.tanar.map((x) => `<div class="beat trap zht"><i>${esc(x.ts)}</i><div>${esc(x.s)}</div></div>`).join('')}</div></div>`;
      case 'anim': return animBlock(sl.a).replace('anim reveal', 'anim');
      case 'card': return `<div class="s-card">${sl.k.k || sl.k.zh ? `<div class="k">${sl.k.k ? esc(sl.k.k) : ''}${sl.k.zh ? ` · 🎯 a tanár említette` : ''}</div>` : ''}<h2>${sl.k.cim}</h2><div class="s-body">${sl.k.html}</div>${sl.k.hasonlat ? `<div class="analogy beat">${sl.k.hasonlat}</div>` : ''}</div>`;
      case 'nums': return `<div class="s-card"><div class="k">Magold be</div><h2>🔢 Számok</h2><div class="s-nums">${l.szamok.map((n) => `<div class="beat s-num"><div class="v">${esc(n.v)}</div><div class="l">${n.l}</div></div>`).join('')}</div></div>`;
      case 'traps': return `<div class="s-card"><div class="k">Itt szoktak elcsúszni</div><h2>⚠️ Csapdák</h2><div class="s-traps">${l.csapdak.map((c) => `<div class="beat trap"><i>!</i><div>${c}</div></div>`).join('')}</div></div>`;
      case 'q': return `<div class="s-card s-q"><div class="k">${sl.pre ? 'Tippelj! Nem baj, ha még nem tudod' : 'Gyors kérdés'} · ${F.LBL[sl.f.tip]}${sl.f.zh ? ' · 🎯' : ''}</div><h2>${esc(sl.f.q)}</h2><div class="s-task"></div></div>`;
      default: return `<div class="s-intro"><div class="s-emoji">🎉</div><h1>Kész a lecke!</h1><p class="lead">Most rögzítsd: gyakorold a tanár által kiemelt feladatokat.</p>
        <div class="btn-row"><a class="btn tc" href="#/feladat?t=${t.id}&zh=1">🎯 Kiemelt feladatok</a><a class="btn alt" href="#/most">▶ Mit csináljak most?</a>${nextT ? `<a class="btn alt" href="#/sztori/${nextT.id}">Következő: ${esc(nextT.short)} ▶</a>` : ''}</div></div>`;
    }
  }
  function viewStory(id) {
    const t = T[id], l = L[id];
    if (!t || !l) return viewLessons();
    setTone(t.c);
    const slides = storySlides(id);
    mount('');
    const v = document.createElement('div');
    v.className = 'story';
    v.style.setProperty('--tc', t.c);
    v.innerHTML = `<div class="s-top"><div class="s-segs">${slides.map(() => '<span><i></i></span>').join('')}</div>
        <div class="s-bar"><span>${t.g} ${esc(t.short)}</span><span class="s-tools">${ttsBtn('s-x')}<a class="s-x" href="#/lecke/${id}" aria-label="Bezárás">✕</a></span></div></div>
      <div class="s-stage" id="sStage"></div>
      <div class="s-bot"><button class="btn alt s-prev" aria-label="Vissza">‹</button><span class="s-hint">Koppints bárhová · <span class="kbd">Szóköz</span></span><button class="btn tc s-next">Tovább ›</button></div>`;
    document.body.appendChild(v);
    const stage = $('#sStage', v), segs = $$('.s-segs i', v), nextBtn = $('.s-next', v);
    let si = 0, bi = 0, beats = [], stopAnim = null, answered = false, spoken = null, ctl = null;
    const speakSlide = () => {
      const sl = slides[si];
      if (!TTS.on || sl.kind === 'anim') return;
      const h = $('.s-slide h1, .s-slide h2', stage);
      let txt = h ? h.textContent : '';
      if (sl.kind === 'intro' && beats[0]) { txt += '. ' + beats[0].textContent; spoken = beats[0]; }
      if (sl.kind === 'q' && sl.f.tip === 'kk') txt += '. ' + sl.f.o.join('. ');
      TTS.say(txt);
    };
    const paint = () => {
      segs.forEach((g, i) => (g.style.width = i < si ? '100%' : i > si ? '0%' : `${beats.length ? Math.round(((bi + 1) / (beats.length + 1)) * 100) : 100}%`));
      beats.forEach((b, i) => { b.classList.toggle('on', i <= bi - 1); b.classList.toggle('now', i === bi - 1); });
      const cur = beats[bi - 1];
      if (cur && cur !== spoken) { spoken = cur; TTS.say(cur.innerHTML); }
      if (cur) {
        const r = cur.getBoundingClientRect(), sr = stage.getBoundingClientRect();
        if (r.bottom > sr.bottom - 20) stage.scrollBy({ top: r.bottom - sr.bottom + 60, behavior: 'smooth' });
      }
      const sl = slides[si];
      nextBtn.textContent = si === slides.length - 1 ? 'Bezárás' : sl.kind === 'q' && !answered ? 'Kihagyom ›' : 'Tovább ›';
    };
    const render = (dir, atEnd) => {
      if (stopAnim) { stopAnim(); stopAnim = null; }
      const sl = slides[si];
      answered = false; ctl = null;
      stage.innerHTML = `<div class="s-slide ${dir < 0 ? 'back' : ''}">${storyHTML(sl, t, l)}</div>`;
      stage.scrollTop = 0;
      const body = $('.s-body', stage);
      beats = $$('.beat', stage);
      if (body) {
        const fromBody = [];
        [...body.children].forEach((c) => (/^(UL|OL)$/.test(c.tagName) ? fromBody.push(...c.children) : fromBody.push(c)));
        fromBody.forEach((b) => b.classList.add('beat'));
        beats = [...fromBody, ...beats];
      }
      if (sl.kind === 'anim') stopAnim = animPlayer($('.anim', stage), sl.a, (c) => TTS.say(c));
      if (sl.kind === 'q') {
        ctl = F.mount($('.s-task', stage), sl.f, { auto: () => { if (answered) return; answered = true; const r = ctl.show(); record(sl.f.id, r.ok); if (r.ok) FX.confetti(50); paint(); } });
      }
      if (sl.kind === 'end') { FX.confetti(160); S.story[id] = Date.now(); save(); }
      bi = atEnd ? beats.length : sl.kind === 'intro' ? 1 : 0;
      spoken = sl.kind === 'intro' ? beats[0] : atEnd ? beats[beats.length - 1] : null;
      paint();
      speakSlide();
    };
    const next = () => {
      if (bi < beats.length) { bi++; return paint(); }
      if (si < slides.length - 1) { si++; render(1); } else location.hash = `#/lecke/${id}`;
    };
    const prev = () => {
      if (bi > (slides[si].kind === 'intro' ? 1 : 0)) { bi--; return paint(); }
      if (si > 0) { si--; render(-1, true); }
    };
    nextBtn.addEventListener('click', (e) => { e.stopPropagation(); next(); });
    $('.s-prev', v).addEventListener('click', (e) => { e.stopPropagation(); prev(); });
    stage.addEventListener('click', (e) => { if (!e.target.closest('a, button, .anim, .s-task')) next(); });
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (ctl && !answered && ctl.key(e)) { e.preventDefault(); return; }
      if (e.key === ' ' || e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); next(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
      else if (e.key === 'Escape') location.hash = `#/lecke/${id}`;
    };
    document.addEventListener('keydown', onKey);
    document.documentElement.classList.add('story-open');
    bindTts(v, speakSlide);
    cleanup = () => { document.removeEventListener('keydown', onKey); document.documentElement.classList.remove('story-open'); if (stopAnim) stopAnim(); TTS.stop(); v.remove(); };
    render(1);
  }

  /* ---------- Hangos mód (a böngésző magyar felolvasója) ---------- */
  const TTS = {
    ok: 'speechSynthesis' in window,
    on: (() => { try { return localStorage.getItem('kv.tts') === '1'; } catch (e) { return false; } })(),
    set(v) { this.on = v; try { localStorage.setItem('kv.tts', v ? '1' : '0'); } catch (e) { /* nincs tárhely */ } if (!v) this.stop(); },
    stop() { if (this.ok) speechSynthesis.cancel(); },
    say(html) {
      if (!this.on || !this.ok) return;
      const txt = String(html).replace(/<[^>]+>/g, ' ').replace(/[→←·•|]/g, ', ').replace(/\s+/g, ' ').trim();
      if (!txt) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(txt);
      u.lang = 'hu-HU';
      u.rate = 1.05;
      const hu = speechSynthesis.getVoices().find((x) => /^hu/i.test(x.lang));
      if (hu) u.voice = hu;
      speechSynthesis.speak(u);
    },
  };
  const ttsBtn = (cls) => (TTS.ok ? `<button class="${cls || 'x'} tts-btn${TTS.on ? ' on' : ''}" aria-label="Hangos mód" title="Hangos mód: felolvassa a szöveget">🔊</button>` : '');
  const bindTts = (root, onOn) => {
    const b = $('.tts-btn', root);
    if (b) b.addEventListener('click', (e) => { e.stopPropagation(); TTS.set(!TTS.on); b.classList.toggle('on', TTS.on); if (TTS.on && onOn) onOn(); });
  };

  /* húzás balra / jobbra (egér és érintés) */
  function swipe(card, onPick) {
    let x0 = null, dx = 0;
    const set = (x, anim) => {
      card.style.transition = anim ? '' : 'none';
      card.style.transform = x ? `translateX(${x}px) rotate(${x / 18}deg)` : '';
      card.dataset.lean = x < -40 ? 'a' : x > 40 ? 'b' : '';
    };
    card.addEventListener('pointerdown', (e) => { if (e.button > 0 || e.target.closest('button, a')) return; x0 = e.clientX; dx = 0; card.setPointerCapture(e.pointerId); });
    card.addEventListener('pointermove', (e) => { if (x0 !== null) { dx = e.clientX - x0; set(dx); } });
    const end = () => { if (x0 === null) return; x0 = null; if (Math.abs(dx) > Math.min(110, card.offsetWidth * 0.28)) onPick(dx < 0 ? 'a' : 'b'); else set(0, true); };
    card.addEventListener('pointerup', end);
    card.addEventListener('pointercancel', end);
  }

  /* ---------- Feladatsor-futtató (gyakorlás: azonnali visszajelzés) ---------- */
  function runSet(root, pool, o = {}) {
    let i = 0, sum = 0, max = 0, streak = 0, ctl = null, phase = 'ans', adv = null;
    const res = [], inline = !!o.inline;
    const bar = () => (inline ? '' : `<div class="qbar"><a class="x" href="${o.back || '#/gyakorlas'}" aria-label="Kilépés">✕</a><div class="track"><i style="width:${(i / pool.length) * 100}%"></i></div><span class="streak" id="streak">${streak >= 2 ? '🔥 ' + streak : ''}</span><span class="cnt">${i + 1} / ${pool.length}</span></div>`);
    function render() {
      const f = pool[i], t = T[f.t] || {}, inst = F.instant(f);
      phase = 'ans';
      if (!inline) setTone(t.c);
      root.innerHTML = `${bar()}<div class="qcard" style="--tc:${t.c || 'var(--accent)'}">
        <div class="qmeta">${metaTags(f)}${inline ? `<span class="tag grey">${i + 1} / ${pool.length}</span>` : ''}</div>
        <h2 class="qtext">${esc(f.q)}</h2><div class="task"></div>
        <div class="qfoot"><span class="hint">${hintFor(f)}</span><button class="btn sm" id="actBtn"${inst ? ' style="visibility:hidden"' : ''} disabled>Ellenőrzés</button></div></div>`;
      const act = $('#actBtn', root);
      ctl = F.mount($('.task', root), f, { noFocus: inline, ready: (b) => { if (phase === 'ans') act.disabled = !b; }, auto: check, submit: check, regrade: (r) => { if (phase === 'fb') act.textContent = i + 1 < pool.length ? 'Tovább →' : 'Eredmény'; } });
      act.addEventListener('click', () => (phase === 'ans' ? check() : nextQ()));
    }
    function check() {
      if (phase !== 'ans') return;
      phase = 'fb';
      const r = ctl.show();
      const act = $('#actBtn', root);
      act.style.visibility = 'visible'; act.disabled = false;
      act.textContent = i + 1 < pool.length ? 'Tovább →' : 'Eredmény';
      if (r.ok) { streak++; if (streak > S.best) S.best = streak; } else streak = 0;
      const sk = $('#streak', root);
      if (sk) { sk.textContent = streak >= 2 ? '🔥 ' + streak : ''; sk.classList.add('pop'); setTimeout(() => sk.classList.remove('pop'), 300); }
      if (r.ok && streak > 0 && streak % 5 === 0) { FX.confetti(); FX.toast(`🔥 ${streak} hibátlan egymás után!`); }
      if (!inline || document.activeElement === document.body) act.focus({ preventScroll: true });
      const fb = $('.fbx', root);
      if (fb) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    function nextQ() {
      clearTimeout(adv);
      const f = pool[i], r = ctl.result() || ctl.grade();
      record(f.id, r.ok);
      res.push({ f, r });
      sum += r.pts; max += r.max;
      const card = $('.qcard', root);
      const go = () => { i++; i < pool.length ? render() : finish(); if (!inline) window.scrollTo({ top: 0, behavior: 'smooth' }); };
      if (card) { card.classList.add('out'); setTimeout(go, 200); } else go();
    }
    function finish() {
      phase = 'end';
      const pct = max ? Math.round((sum / max) * 100) : 0, wrongs = res.filter((x) => !x.r.ok);
      if (pct >= 80) FX.confetti(180);
      if (inline) {
        root.innerHTML = `<div class="card" style="text-align:center"><div class="grade tc-text">${sum} / ${max} pont</div>
          <p class="lead">${pct === 100 ? 'Hibátlan! Jöhet a teljes téma.' : 'A hibásak bekerültek a „Hibáim” közé, és hamarosan visszajönnek.'}</p>
          <div class="btn-row"><a class="btn tc" href="#/feladat?t=${pool[0] ? pool[0].t : ''}&zh=1">🎯 Kiemelt feladatok</a></div></div>`;
        return;
      }
      setTone(pct >= 75 ? '#30d158' : pct >= 50 ? '#ff9f0a' : '#ff453a');
      root.innerHTML = `<div class="result"><p class="eyebrow">${esc(o.title || 'Feladatsor')} · kész</p>
        ${FX.ring(pct, `<span class="pct">${pct}%</span>`, true)}
        <div class="grade">${sum} / ${max} pont</div>
        <p class="lead">${pct >= 80 ? 'Ez nagyon megy. 🔥' : pct >= 50 ? 'Jó úton vagy — a hibákat nézd át alább.' : 'Nézd át a leckét vagy a puskát, aztán jöhet újra.'}</p>
        <div class="btn-row"><a class="btn" href="#/most">▶ Mit csináljak most?</a><button class="btn alt" id="again">Újra</button><a class="btn alt" href="#/feladat?mode=hibak">Hibáim (${wrongN()})</a></div>
        ${wrongs.length ? `<div class="wrong-list"><h3 class="h-card">Ezeket nézd át</h3>${wrongs.map(({ f, r }) => `<div class="card"><div class="q">${esc(f.q)} <span class="muted">· ${r.pts}/${r.max}</span></div><div class="a">${F.answer(f)}</div></div>`).join('')}</div>` : ''}</div>`;
      FX.rings(root);
      $('#again', root).addEventListener('click', route);
    }
    const onKey = (e) => {
      if (!root.isConnected) return document.removeEventListener('keydown', onKey);
      if (e.metaKey || e.ctrlKey || e.altKey || phase === 'end') return;
      if (inline && !root.contains(document.activeElement) && document.activeElement !== document.body) return;
      const typing = e.target.closest && e.target.closest('input, textarea');
      if (phase === 'ans') {
        if (typing) return;
        if (ctl && ctl.key(e)) { e.preventDefault(); return; }
        if (e.key === 'Enter' && !$('#actBtn', root).disabled && !F.instant(pool[i])) { e.preventDefault(); check(); }
      } else if (phase === 'fb' && !typing && (e.key === 'Enter' || e.key === 'ArrowRight' || e.key === ' ')) {
        if (e.target.closest && e.target.closest('button') && e.key !== 'ArrowRight') return; // a fókuszált gomb maga kezeli
        e.preventDefault(); nextQ();
      }
    };
    document.addEventListener('keydown', onKey);
    if (!inline) cleanup = () => { document.removeEventListener('keydown', onKey); clearTimeout(adv); };
    if (!pool.length) { root.innerHTML = '<div class="empty"><div class="e">🤷</div><p>Nincs feladat ebben a válogatásban.</p></div>'; return; }
    render();
  }

  /* sorrend: témák ZH-súly szerint összefésülve, témán belül előbb a tanár-kiemeltek, a még nem tudottak */
  function weave(fs) {
    const by = {}, out = [];
    fs.forEach((f) => (by[f.t] = by[f.t] || []).push(f));
    Object.entries(by).forEach(([t, xs]) => {
      xs = shuffle(xs).sort((a, b) => !!b.zh - !!a.zh || known(a) - known(b));
      xs.forEach((f, i) => out.push({ f, key: (i + Math.random() * 0.5) / Math.max(0.5, W(t)) }));
    });
    return out.sort((a, b) => a.key - b.key).map((x) => x.f);
  }

  function viewSet(p) {
    let pool, title = 'Feladatsor', back = '#/gyakorlas';
    const t0 = p.t && T[p.t] ? T[p.t] : null;
    if (p.mode === 'hibak') {
      pool = shuffle(S.wrong.filter(active).map(task).filter(Boolean));
      title = 'Hibáim';
      if (!pool.length) return empty('🎉', 'Nincs hibás feladatod!', 'Vagy még nem gyakoroltál, vagy mindent kijavítottál.', '<a class="btn" href="#/grind?zh=1">🎯 Grind</a>');
    } else if (p.mode === 'most') {
      pool = dueIds().slice(0, 12).map(task);
      const add = (xs) => { for (const f of xs) { if (pool.length >= 10) break; if (f && !pool.includes(f)) pool.push(f); } };
      add(shuffle(S.wrong.filter(active).map(task)));
      add(weave(ZHF.filter((f) => !S.seen[f.id])));
      add(weave(BANK.filter((f) => !S.seen[f.id])));
      title = 'Ismétlés';
    } else if (p.k === 'all') {
      /* végig a listán, a tanár sorrendjében */
      pool = KAJAK.flatMap((k) => (p.x ? k.ids : kIds(k))).map(task).filter(Boolean);
      title = p.x ? '📋 A teljes lista sorban' : '🎯 Amit mondott — sorban';
      back = '#/tanar';
      p.n = p.n || pool.length;
    } else if (p.k != null && KAJAK[+p.k]) {
      const k = KAJAK[+p.k];
      pool = (p.x ? k.ids : kIds(k)).map(task).filter(Boolean);
      title = `${k.ts ? '🎙️ ' + k.ts : '📝'} · ${k.s.length > 48 ? k.s.slice(0, 46).replace(/\s+\S*$/, '') + '…' : k.s}`;
      back = '#/tanar';
      p.n = p.n || pool.length;
    } else {
      pool = BANK.filter((f) => (!t0 || f.t === t0.id) && (!p.tip || f.tip === p.tip) && (!p.zh || f.zh));
      /* teljes módban, ha a témában nincs kiemelt feladat, jöjjön mind */
      if (!pool.length && p.zh && !STRICT) pool = BANK.filter((f) => (!t0 || f.t === t0.id) && (!p.tip || f.tip === p.tip));
      if (p.ts) { const s = tsSec(p.ts); pool = pool.filter((f) => f.zh && tsSec(f.zh) >= 0 && Math.abs(tsSec(f.zh) - s) <= 45); title = `🎯 A tanár ${p.ts}-nál`; back = '#/tanar'; }
      if (p.tip === 'abmn') pool = PARBAJ.filter((x) => !t0 || x.t === t0.id).map((x) => F.fromParbaj(x, 5));
      pool = t0 ? shuffle(pool).sort((a, b) => !!b.zh - !!a.zh || known(a) - known(b)) : weave(pool);
      title = p.ts ? title : [t0 ? t0.short : '', p.tip ? F.LBL[p.tip] : '', p.zh ? '🎯 kiemeltek' : ''].filter(Boolean).join(' · ') || 'Vegyes';
      if (t0) { setTone(t0.c); back = '#/lecke/' + t0.id; }
    }
    pool = pool.slice(0, +p.n || 15);
    if (!pool.length && !STRICT) return empty('🤷', 'Itt nincs feladat', 'Ehhez a szűréshez nem tartozik feladat.', '<a class="btn" href="#/gyakorlas">Gyakorlás</a>');
    if (!pool.length) return empty('🚫', 'Ebből nem kérdez', 'A tanár sem a felvételen, sem a ti 11.26-i listátokon nem mondott ebből ZH-kérdést, ezért itt nincs feladat. A „📚 Teljes anyag” módban mégis gyakorolhatod.', `<div class="btn-row" style="justify-content:center"><a class="btn" href="#/tanar">🎯 Mit mondott a tanár?</a>${modeSwitchBtn()}</div>`);
    const v = mount('<div class="quiz" id="quizRoot"></div>');
    runSet($('#quizRoot', v), pool, { title, back });
  }

  /* ---------- Grind: minden feladat, amíg mind „megy” (kétszer egymás után hibátlan) ---------- */
  const gStats = (pool) => { let m = 0, h = 0; pool.forEach((f) => { const l = S.g[f.id]; if (l >= 2) m++; else if (l === 1) h++; }); return { m, h, n: pool.length }; };
  /* becsült ZH-pont: a tudott rész arányában a 60-ból (a fél-tudott fél pontot ér) */
  const gEst = (pool) => { const { m, h, n } = gStats(pool); return n ? (60 * (m + h / 2)) / n : 0; };
  /* Tanár-grind kezdőképe: a lista kipipálós állapottal, tételenként indítható */
  function grindTanarIntro(pool, q) {
    const st = gStats(pool), done = KAJAK.filter(kDone).length, pct = Math.round((done / KAJAK.length) * 100);
    const nx = KAJAK.findIndex((k) => !kDone(k));
    mount(`<div class="wrap grind"><section class="hero"><p class="eyebrow">Tanár-grind · ${KAJAK.length} dolog · ${st.n} feladat · ${{ mag: '⚡ mag', lista: '📋 teljes lista', mind: '📚 minden' }[LEVEL]}</p>
        <h1 class="h-hero word-rise">Amit mondott, <span class="grad-text">amíg megy.</span></h1>
        <p class="lead reveal">Végig a tanár listáján, az ő sorrendjében. Egyszerre 7 feladat van játékban: amit rontasz, 3 feladat múlva visszajön, ami kétszer egymás után hibátlan, az kiesik. Ha egy dolog minden feladata megy, kipipálódik.</p>
        <div class="g-stats reveal">${FX.ring(pct, `<span class="pct">${done}</span>`, true)}
          <div><div class="g-est">${done} <small>/ ${KAJAK.length} dolog kipipálva</small></div>
          <div class="g-sub">Feladat megy: <b>${st.m}</b> / ${st.n}${st.h ? ` · félig: ${st.h}` : ''}${nx >= 0 ? `<br>Következik: <b>${esc(KAJAK[nx].s)}</b>` : '<br><b>Mind megy!</b> Jöhet a ZH-szimuláció.'}</div></div></div>
        <div class="btn-row reveal"><a class="btn big-go" href="${q('go=1')}">🔥 ${st.m || st.h ? 'Folytatás' : 'Indulás'}</a><a class="btn alt" href="#/tanar">🎯 A lista</a><a class="btn alt" href="#/zh">⏱️ ZH-szimuláció</a></div>
        ${modeSwitch()}</section>
      <section class="sec"><div class="sec-head"><h2 class="h-sec reveal">Csak egy dolog?</h2><p class="lead reveal">Koppints rá: csak annak a feladatai jönnek, amíg mind megy.</p></div>
        ${kGroups().map(({ t, xs }) => `<div class="numgroup" style="--tc:${t.c}"><h3 class="reveal">${t.g} ${esc(t.title)}</h3><div class="kchk">${xs.map((i) => { const k = KAJAK[i], n = kIds(k).length, m = kPart(k); return `<a class="kc reveal${m >= n ? ' ok' : m ? ' half' : ''}" href="#/grind?k=${i}&go=1"><i>${m >= n ? '✓' : ''}</i><span class="kc-s">${k.ts ? `<b>${esc(k.ts)}</b>` : '<b>📝</b>'}${esc(k.s)}</span><span class="kc-n">${m}/${n}</span></a>`; }).join('')}</div></div>`).join('')}</section></div>`);
  }
  function viewGrind(p) {
    /* Tanár-grind: ?k=all — a tanár listája az ő sorrendjében; ?k=<i> — egyetlen tétel */
    const tanar = p.k != null && KAJAK.length > 0, kOne = tanar && p.k !== 'all' && KAJAK[+p.k] ? +p.k : null;
    const t0 = !tanar && p.t && T[p.t] ? T[p.t] : null, zh = !tanar && !!p.zh;
    const kTasks = (k) => kIds(k).map(task).filter(Boolean);
    const pool = tanar ? (kOne !== null ? kTasks(KAJAK[kOne]) : KAJAK.flatMap(kTasks)) : BANK.filter((f) => (!t0 || f.t === t0.id) && (!zh || f.zh));
    setTone(t0 ? t0.c : '#ff453a');
    const q = (extra) => (tanar ? (extra ? `#/grind?k=${kOne !== null ? kOne : 'all'}&${extra}` : '#/grind?k=all') : '#/grind?' + [t0 ? 't=' + t0.id : '', zh ? 'zh=1' : '', extra || ''].filter(Boolean).join('&'));
    if (!p.go && tanar) return grindTanarIntro(pool, q);
    if (!p.go) {
      const st = gStats(pool), pct = st.n ? Math.round((st.m / st.n) * 100) : 0, e = gEst(BANK.filter((f) => f.zh)), g = grade60(e);
      const topics = TEMAK.map((t) => ({ t, ...gStats(pool.filter((f) => f.t === t.id)) })).filter((x) => x.n);
      mount(`<div class="wrap grind"><section class="hero"><p class="eyebrow">Grind · ${t0 ? `${t0.g} ${esc(t0.short)} · ` : ''}${zh ? '🎯 csak a tanár-kiemeltek · ' : ''}${st.n} feladat</p>
        <h1 class="h-hero word-rise">Darálj, amíg <span class="grad-text">megy.</span></h1>
        <p class="lead reveal">Vegyesen jön minden ZH-feladattípus. Amit rontasz, 3 feladat múlva visszajön. Ami kétszer egymás után hibátlan, az kiesik. A tanár által kiemeltek jönnek elöl.</p>
        <div class="g-stats reveal">${FX.ring(pct, `<span class="pct">${pct}%</span>`, true)}
          <div><div class="g-est">${fmt1(e)} <small>/ 60 pont</small></div><span class="g-grade" style="--gc:${GC[g]}">${g} · ${GRADE_W[g]}</span>
          <div class="g-sub">Durva becslés a tanár-kiemelt feladatok alapján. Megy: <b>${st.m}</b> / ${st.n}${st.h ? ` · félig: ${st.h}` : ''}</div></div></div>
        <div class="btn-row reveal"><a class="btn big-go" href="${q('go=1')}">🔥 ${st.m || st.h ? 'Folytatás' : 'Indulás'}</a>${zh ? `<a class="btn alt" href="#/grind${t0 ? '?t=' + t0.id : ''}">Minden feladat</a>` : `<a class="btn alt" href="#/grind?zh=1${t0 ? '&t=' + t0.id : ''}">🎯 Csak a kiemeltek</a>`}${t0 ? `<a class="btn alt" href="#/grind${zh ? '?zh=1' : ''}">Minden téma</a>` : ''}</div></section>
        <section class="sec"><div class="sec-head"><h2 class="h-sec reveal">Csak egy téma?</h2></div>
          <div class="tbars">${topics.map(({ t, m, n }) => `<a class="tbar reveal" href="#/grind?go=1&t=${t.id}${zh ? '&zh=1' : ''}" style="--tc:${t.c}"><span class="tb-n">${t.g} ${esc(t.short)}</span><span class="tb-track"><i style="--w:${Math.round((m / n) * 100)}%"></i></span><span class="tb-p">${m}/${n}</span></a>`).join('')}</div></section></div>`);
      return;
    }
    const order = tanar ? pool : weave(pool), act = [], later = [];
    let step = 0, cur = null, last = null, combo = 0, rN = 0, rOk = 0, rNew = 0, adv = null, roundOn = false, phase = 'ans', ctl = null;
    const v = mount('<div class="quiz grind-run" id="gRoot"></div>'), root = $('#gRoot', v);
    const inQ = (f) => act.some((x) => x.f === f) || later.some((x) => x.f === f);
    const place = (x, list, due) => { [act, later].forEach((l) => { const i = l.indexOf(x); if (i >= 0) l.splice(i, 1); }); x.due = due; if (list) list.push(x); };
    const pick = () => {
      const all = [...act, ...later], cand = all.length > 1 ? all.filter((x) => x.f !== last) : all;
      const due = cand.filter((x) => x.due <= step).sort((a, b) => a.due - b.due)[0];
      if (due) return due;
      if (act.length < 7) { const f = order.find((f) => !(S.g[f.id] >= 2) && !inQ(f)); if (f) { const x = { f, due: step }; act.push(x); return x; } }
      return cand.sort((a, b) => a.due - b.due)[0] || null;
    };
    const lvOf = (id) => (S.g[id] !== undefined ? S.g[id] : S.seen[id] && S.seen[id].last ? 1 : undefined);
    const bar = () => { const st = gStats(pool); return `<div class="qbar"><a class="x" href="${q()}" aria-label="Kilépés">✕</a><div class="track"><i id="gTrack" style="width:${(st.m / st.n) * 100}%"></i></div><span class="streak" id="gCombo">${combo >= 3 ? '🔥 ' + combo : ''}</span><span class="cnt" id="gN">${st.m} / ${st.n} megy</span></div>`; };
    function next() {
      clearTimeout(adv);
      roundOn = false; phase = 'ans';
      cur = pick();
      if (!cur) return allDone();
      const f = cur.f, t = T[f.t] || {}, lv = lvOf(f.id), inst = F.instant(f);
      setTone(t.c);
      root.innerHTML = `${bar()}<div class="qcard" style="--tc:${t.c}">
        <div class="qmeta">${metaTags(f)}${lv === 0 ? '<span class="tag multi">🔁 Visszajött</span>' : lv === 1 ? '<span class="tag grey">Még egyszer, és megy</span>' : ''}</div>
        ${tanar && KAJAK[KOF[f.id]] ? `<div class="kctx">🎯 ${esc(KAJAK[KOF[f.id]].s)}</div>` : ''}<h2 class="qtext">${esc(f.q)}</h2><div class="task"></div>
        <div class="qfoot"><span class="hint">${hintFor(f)}</span><button class="btn sm" id="gGo"${inst ? ' style="visibility:hidden"' : ''} disabled>Ellenőrzés</button></div></div>`;
      const b = $('#gGo', root);
      ctl = F.mount($('.task', root), f, { ready: (x) => { if (phase === 'ans') b.disabled = !x; }, auto: check, submit: check });
      b.addEventListener('click', () => (phase === 'ans' ? check() : go()));
      last = f;
    }
    function check() {
      if (phase !== 'ans') return;
      phase = 'fb';
      const r = ctl.show(), b = $('#gGo', root);
      b.style.visibility = 'visible'; b.disabled = false; b.textContent = 'Tovább →';
      if (F.instant(cur.f) && r.ok) adv = setTimeout(go, 750);
      else b.focus({ preventScroll: true });
    }
    function go() {
      clearTimeout(adv);
      if (phase !== 'fb') return;
      phase = 'done';
      const f = cur.f, r = ctl.result(), lv = lvOf(f.id);
      record(f.id, r.ok);
      rN++; step++;
      if (r.ok) {
        rOk++; combo++;
        if (lv === 1) {
          S.g[f.id] = 2; place(cur, null); rNew++;
          const k = tanar && KAJAK[KOF[f.id]];
          if (k && kDone(k)) FX.toast(`✅ Kipipálva: ${k.s.length > 60 ? k.s.slice(0, 58).replace(/\s+\S*$/, '') + '…' : k.s}`);
        }
        else if (lv === undefined) { S.g[f.id] = 1; place(cur, later, step + 25); }
        else { S.g[f.id] = 1; place(cur, act, step + 7); }
        if (combo % 10 === 0) FX.toast(`🔥 ${combo} egymás után!`);
      } else { combo = 0; S.g[f.id] = 0; place(cur, act, step + 3); }
      save();
      if (rN % 20 === 0) return roundScreen();
      next();
    }
    function roundScreen() {
      roundOn = true;
      const st = gStats(pool);
      if (rOk >= 16) FX.confetti(150);
      root.innerHTML = `${bar()}<div class="qcard g-round"><p class="eyebrow">${rN / 20}. kör kész · ${rOk} / 20 hibátlan</p>
        ${FX.ring(Math.round((rOk / 20) * 100), `<span class="pct">${rOk}/20</span>`)}
        <p class="g-sub">Ebben a körben <b>+${rNew}</b> feladat lett „megy”. Összesen ${st.m} / ${st.n}.</p>
        <p class="muted">Igyál egy kortyot, nyújtózz egyet. Aztán jöhet a következő 20.</p>
        <div class="btn-row"><button class="btn big-go" id="gNext">Következő kör ▶</button><a class="btn alt" href="${q()}">Szünet</a></div></div>`;
      FX.rings(root);
      $('#gNext', root).addEventListener('click', next);
      rOk = 0; rNew = 0;
    }
    function allDone() {
      roundOn = true;
      FX.confetti(220);
      const nx = kOne !== null ? KAJAK.findIndex((k) => !kDone(k)) : -1;
      root.innerHTML = `${bar()}<div class="qcard g-round"><div class="s-emoji">🏆</div><h2 class="qtext">${kOne !== null ? 'Ez a dolog megy!' : tanar ? `Mind a ${KAJAK.length} dolog megy!` : 'Minden feladat megy!'}</h2>
        <p class="muted">${nx >= 0 ? `Következik: ${esc(KAJAK[nx].s)}` : 'ZH előtt egy gyors átismétlés: mindegyik még egyszer, egy jó válasz elég.'}</p>
        <div class="btn-row">${nx >= 0 ? `<a class="btn big-go" id="gNx" href="#/grind?k=${nx}&go=1">Következő dolog ▶</a>` : '<button class="btn big-go" id="gRe">🔁 Átismétlés</button>'}<a class="btn alt" href="${tanar ? '#/grind?k=all' : '#/zh'}">${tanar ? '🎯 A lista' : '⏱️ ZH-szimuláció'}</a></div></div>`;
      const re = $('#gRe', root);
      if (re) re.addEventListener('click', () => { pool.forEach((f) => { if (S.g[f.id] >= 2) S.g[f.id] = 1; }); save(); route(); });
    }
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const typing = e.target.closest && e.target.closest('input, textarea');
      if (roundOn) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const b = $('#gNext, #gRe, #gNx', root); if (b) b.click(); } return; }
      if (phase === 'ans' && !typing && ctl && ctl.key(e)) { e.preventDefault(); return; }
      if (phase === 'ans' && !typing && e.key === 'Enter' && !$('#gGo', root).disabled && !F.instant(cur.f)) { e.preventDefault(); check(); }
      else if (phase === 'fb' && !typing && (e.key === 'Enter' || e.key === 'ArrowRight')) { if (e.target.closest && e.target.closest('button') && e.key === 'Enter') return; e.preventDefault(); go(); }
    };
    document.addEventListener('keydown', onKey);
    cleanup = () => { document.removeEventListener('keydown', onKey); clearTimeout(adv); };
    next();
  }

  /* ---------- ZH-szimuláció: 60 pont, a tanár formátumában, javítás a végén ---------- */
  function pickW(fs, k, used) {
    const out = [], cand = fs.filter((f) => !used.has(f.id));
    for (let n = 0; n < k && cand.length; n++) {
      const ws = cand.map((f) => W(f.t) * ((STRICT ? MAG.has(f.id) : f.zh) ? 3 : 1) + 0.05), tot = ws.reduce((a, b) => a + b, 0);
      let r = Math.random() * tot, i = 0;
      while (r > ws[i] && i < cand.length - 1) { r -= ws[i]; i++; }
      const f = cand.splice(i, 1)[0];
      if (out.some((x) => x.t === f.t) && cand.some((x) => !out.some((y) => y.t === x.t)) && Math.random() < 0.6) { cand.push(f); n--; continue; }
      out.push(f); used.add(f.id);
    }
    return out;
  }
  const PIR_TASK = { id: 'pir-sor', t: 'hulladek', tip: 'sor', q: 'Rajzolja le a hulladék-piramist! Állítsa sorba a szinteket fentről (legkívánatosabb) lefelé (legkevésbé kívánatos)!', o: PIR.map((x) => x[0]), f: 'o. 67', zh: '45:43', pont: 7 };
  function buildExam() {
    const used = new Set(), by = (tip) => EXAM.filter((f) => f.tip === tip);
    const items = [];
    if (T.hulladek) items.push(PIR_TASK);
    pickW(by('fel').filter((f) => f.n >= 3), 4, used).forEach((f) => items.push(f));
    pickW(by('par'), 2, used).forEach((f) => items.push(f));
    const pbs = shuffle(EXAM_PB).sort((a, b) => (STRICT ? MAG.has(b.id) - MAG.has(a.id) : !!b.zh - !!a.zh));
    if (pbs.length) items.push({ ...F.fromParbaj(pbs[0], 4), q: `Melyikre igaz? A: ${pbs[0].a[0]} · B: ${pbs[0].b[0]} · mindkettő · egyik sem` });
    pickW(by('fog'), 3, used).forEach((f) => items.push(f));
    pickW(by('kk'), 2, used).forEach((f) => items.push(f));
    const pts = () => items.reduce((a, f) => a + (f.pont || F.max(f)), 0);
    const ihs = pickW(by('ih'), 40, used);
    while (pts() < 60 && ihs.length) items.push(ihs.shift());
    /* ha túllógna, igaz–hamisból (végső esetben kakukktojásból) veszünk el */
    while (pts() > 60) { const f = items.find((x) => x.tip === 'ih') || items.find((x) => x.tip === 'kk'); if (!f) break; items.splice(items.indexOf(f), 1); }
    /* a ZH-n jellemzően blokkokban jönnek: előbb igaz-hamis, aztán a többi */
    const ordr = { ih: 0, kk: 1, abmn: 2, par: 3, fel: 4, fog: 5, sor: 6 };
    return items.sort((a, b) => ordr[a.tip] - ordr[b.tip]);
  }
  function viewExam(p) {
    setTone('#ff9f0a');
    if (!p.go) {
      const hist = S.zh.slice(-5).reverse();
      mount(`<div class="wrap"><section class="hero"><p class="eyebrow">ZH-szimuláció · 60 pont · a tanár formátumában</p>
        <h1 class="h-hero word-rise">Főpróba, <span class="grad-text">élesben.</span></h1>
        <p class="lead reveal">Hulladék-piramis (7 p) · felsorolások · párosítások · „melyikre igaz: A, B, mindkettő, egyik sem” · fogalmak saját szavakkal · kakukktojás · igaz–hamis. A témák a tanár súlyozása szerint, a kiemeltek háromszoros eséllyel. Közben nincs visszajelzés: a javítás a beadás után jön, a fogalmakat te pontozod a mintaválasz alapján.</p>
        <div class="zf-cuts reveal">${CUTS.map((c, i) => `<span style="--gc:${GC[i + 2]}"><b>${i + 2}</b> ${c}+ pont</span>`).join('')}</div>
        <div class="btn-row reveal"><a class="btn big-go" href="#/zh?go=1">⏱️ Indítás</a><a class="btn alt" href="#/piramis">🔺 Előbb a piramis</a></div></section>
        ${hist.length ? `<section class="sec"><div class="sec-head"><h2 class="h-sec reveal">Eddigi próbáid</h2></div><div class="tbars">${hist.map((x) => `<div class="tbar reveal" style="--tc:${GC[grade60(x.p)]}"><span class="tb-n">${esc(x.d)}</span><span class="tb-track"><i style="--w:${Math.round((x.p / 60) * 100)}%"></i></span><span class="tb-p">${fmt1(x.p)} p · ${grade60(x.p)}</span></div>`).join('')}</div></section>` : ''}</div>`);
      return;
    }
    const items = buildExam(), sts = items.map(() => ({})), t0 = Date.now();
    let i = 0, timer = null;
    const total = items.reduce((a, f) => a + (f.pont || F.max(f)), 0);
    const v = mount('<div class="quiz exam" id="xRoot"></div>'), root = $('#xRoot', v);
    const clock = () => { const s = ((Date.now() - t0) / 1000) | 0; return `${String((s / 60) | 0).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
    const filled = (k) => { const s = sts[k]; return Array.isArray(s.v) ? s.v.some(Boolean) : s.v != null || !!(s.vals && s.vals.some((x) => x && x.trim())) || !!(s.txt && s.txt.trim()) || !!(s.m && s.m.some((x) => x >= 0)) || !!(s.seq && s.seq.length); };
    function render() {
      const f = items[i], t = T[f.t] || {};
      root.innerHTML = `<div class="qbar"><a class="x" href="#/zh" aria-label="Kilépés">✕</a><div class="xdots">${items.map((_, k) => `<button class="xd${k === i ? ' cur' : ''}${filled(k) ? ' done' : ''}" data-k="${k}" aria-label="${k + 1}. feladat"></button>`).join('')}</div><span class="cnt" id="xClock">⏱ ${clock()}</span></div>
        <div class="qcard" style="--tc:${t.c}"><div class="qmeta"><span class="tag">${i + 1}. feladat</span><span class="tag grey">${F.ICO[f.tip]} ${F.LBL[f.tip]}</span><span class="tag grey">${f.pont || F.max(f)} pont</span></div>
          <h2 class="qtext">${esc(f.q)}</h2><div class="task"></div>
          <div class="qfoot"><button class="btn sm alt" id="xPrev"${i ? '' : ' disabled'}>← Előző</button><span class="hint">${i + 1} / ${items.length} · összesen ${total} pont</span>${i < items.length - 1 ? '<button class="btn sm" id="xNext">Következő →</button>' : '<button class="btn sm big-go" id="xEnd">Beadás ✓</button>'}</div></div>`;
      F.mount($('.task', root), f, { exam: true, st: sts[i], ready: () => {}, submit: () => {} });
      $$('.xd', root).forEach((b) => b.addEventListener('click', () => { i = +b.dataset.k; render(); }));
      $('#xPrev', root).addEventListener('click', () => { if (i) { i--; render(); } });
      const nx = $('#xNext', root); if (nx) nx.addEventListener('click', () => { i++; render(); window.scrollTo({ top: 0 }); });
      const en = $('#xEnd', root); if (en) en.addEventListener('click', submit);
    }
    function submit() {
      const open = items.filter((_, k) => !filled(k)).length;
      if (open && !window.confirm(`${open} feladat üres maradt. Beadod így?`)) return;
      clearInterval(timer);
      const time = clock();
      const res = items.map(() => null);
      const sum = () => res.reduce((a, r, k) => a + (r ? (items[k].pont ? (r.pts / r.max) * items[k].pont : r.pts) : 0), 0);
      root.innerHTML = `<div class="result exam-res"><p class="eyebrow">ZH-szimuláció · kész · ${time}</p><div id="xScore"></div>
        <p class="lead">A fogalmaknál a gép a kulcsszavak alapján javasol pontot — nézd meg a mintaválaszt, és ha kell, módosítsd. Felsorolásnál az „Ez is jó volt” gombbal elfogadhatod, amit a gép nem ismert fel.</p>
        <div class="btn-row"><button class="btn tc" id="xSave">✓ Kész, mentés</button><a class="btn alt" href="#/zh?go=1&r=${Date.now()}">Új szimuláció</a></div></div>
        <div class="xrev">${items.map((f, k) => `<div class="qcard xr" id="xr${k}" style="--tc:${(T[f.t] || {}).c}"><div class="qmeta"><span class="tag">${k + 1}.</span><span class="tag grey">${F.ICO[f.tip]} ${F.LBL[f.tip]}</span>${zhTag(f.zh)}<span class="tag xp" id="xp${k}"></span></div><h2 class="qtext">${esc(f.q)}</h2><div class="task"></div></div>`).join('')}</div>`;
      const score = () => {
        const s = sum(), g = grade60(s);
        $('#xScore', root).innerHTML = `${FX.ring(Math.round((s / 60) * 100), `<span class="pct">${fmt1(s)}</span>`, true)}<div class="grade">${g} · ${GRADE_W[g]}</div><p class="muted">${fmt1(s)} / 60 pont · ${Math.round((s / 60) * 100)}%</p>`;
        FX.rings(root);
        res.forEach((r, k) => { const f = items[k], el = $('#xp' + k, root); if (el && r) el.textContent = `${fmt1(f.pont ? (r.pts / r.max) * f.pont : r.pts)} / ${f.pont || r.max} p`; });
      };
      items.forEach((f, k) => {
        const ctl = F.mount($(`#xr${k} .task`, root), f, { exam: true, st: sts[k], regrade: (r) => { res[k] = r; score(); } });
        res[k] = ctl.show(null, 'ertekel');
        if (f.id !== 'pir-sor' && !(f.tip === 'abmn')) record(f.id, res[k].ok);
      });
      score();
      let saved = false;
      const keep = () => { if (saved) return; saved = true; const s = sum(); S.zh.push({ d: new Date().toLocaleString('hu-HU', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }), p: Math.round(s * 10) / 10 }); save(); if (grade60(s) >= 4) FX.confetti(200); };
      $('#xSave', root).addEventListener('click', () => { keep(); FX.toast('✓ Elmentve'); location.hash = '#/zh'; });
      cleanup = keep;
      window.scrollTo({ top: 0 });
    }
    timer = setInterval(() => { const c = $('#xClock', root); if (c) c.textContent = '⏱ ' + clock(); }, 1000);
    cleanup = () => clearInterval(timer);
    render();
  }

  /* ---------- Hulladék-piramis (7 pont) ---------- */
  function pirSVG(levels, o = {}) {
    /* piramis, mint a dián: csúcsán a megelőzés, alján a lerakás. HTML-sávok trapéz-kivágással, hogy telefonon is olvasható maradjon */
    const n = 7, T0 = 27;
    const lv = PIR.map((_, k) => {
      const a = T0 * (1 - k / n), b = T0 * (1 - (k + 1) / n), x = levels[k];
      const cls = x == null ? 'empty' : x.cls || 'on';
      return `<div class="pl ${cls}" data-k="${k}" style="grid-row:${k + 1};--a:${a.toFixed(2)}%;--b:${b.toFixed(2)}%;--p:${((a + b) / 2).toFixed(2)}%;--d:${k * 70}ms"><span>${x && x.t ? esc(x.t) : x ? '' : `${k + 1}. ?`}</span></div>`;
    }).join('');
    const szak = o.szak ? PIR_SZAK.map(([a, b, t], j) => `<div class="pz pz${j}${o.szak === 'res' ? ' res' : ''}" style="grid-row:${a + 1} / ${b + 2}"><span>${esc(t)}</span></div>`).join('') : '';
    return `<div class="pyr${o.szak ? ' has-szak' : ''}" role="img" aria-label="Hulladék-piramis">
      ${o.arrows ? '<div class="pyr-ar">▲ legkívánatosabb</div>' : ''}<div class="pyr-grid">${szak}${lv}</div>${o.arrows ? '<div class="pyr-ar">▼ legkevésbé kívánatos</div>' : ''}
      ${o.szak === true ? `<div class="pyr-leg">${PIR_SZAK.map(([a, b, t], j) => `<span class="pz${j}"><b>${a === b ? a + 1 : `${a + 1}–${b + 1}`}. szint:</b> ${esc(t)}</span>`).join('')}</div>` : ''}</div>`;
  }
  function viewPyramid() {
    const t = T.hulladek || { c: '#30d158' };
    setTone(t.c);
    const v = mount(`<div class="wrap pir">
      <section class="hero"><p class="eyebrow">🎯 A tanár: „ezt lerajzoljátok, helyes sorrendben — kapásból 7 pont” [45:43]</p>
        <h1 class="h-hero word-rise">A hulladék-<span class="grad-text">piramis.</span></h1>
        <p class="lead reveal">7 szint = 7 pont (11. előadás, o. 67). Fent a legkívánatosabb (megelőzés), lent a legkevésbé (lerakás). Nézd meg, építsd fel, aztán rajzold le papírra.</p>
        <div class="seg reveal" id="pirSeg"><button data-m="nezd" class="on">👀 Nézd meg</button><button data-m="epit">🧱 Építsd fel</button><button data-m="hiany">❓ Mi hiányzik?</button><button data-m="papir">✏️ Papíron</button></div></section>
      <div class="pir-stage card" id="pirStage"></div>
      ${PIR_WARN}
      <div class="card reveal pir-tip"><h3 class="h-card">💡 Hogy jegyezd meg</h3>
        <p>Fentről lefelé egyre „rosszabb” a hulladék sorsa: <b>ne legyen</b> (megelőzés) → <b>legyen kevesebb</b> (csökkentés) → <b>használd újra</b> (újrahasznosítás) → <b>dolgozd fel az anyagát</b> (anyag-újrafeldolgozás) → <b>égesd, de nyerj energiát</b> → <b>égesd energia nélkül</b> → <b>rakd le</b> (lerakás).</p>
        <p>Az oldalán a dián a szakaszok: a csúcs a <b>tervezési és gyártási</b> szakasz, a 2. szint a <b>gyártási, elosztási és használati</b> szakasz, a 3–7. szint a <b>használat utáni stádium</b>.</p>
        <p class="muted">A két égetés: előbb az energiavisszanyeréssel járó (abból legalább energia lesz), alatta az energiavisszanyerés nélküli.</p></div></div>`);
    const stage = $('#pirStage', v);
    let stopFn = null;
    const modes = {
      nezd() {
        let k = -1, tm = null;
        const draw = () => {
          stage.innerHTML = `${pirSVG(PIR.map((x, j) => (j <= k ? { t: x[0], cls: j === k ? 'cur' : 'on' } : { cls: 'ghost' })), { szak: k >= 6 || 'res', arrows: true })}
            <div class="pir-cap">${k < 0 ? 'Fentről lefelé épül fel, szintenként.' : `<b>${k + 1}. ${esc(PIR[k][0])}</b> — ${esc(PIR[k][1])}`}</div>
            <div class="btn-row"><button class="btn sm alt" id="pRe">↻ Újra</button><button class="btn sm tc" id="pGo">Építsd fel te →</button></div>`;
          $('#pRe', stage).addEventListener('click', () => { clearTimeout(tm); k = -1; draw(); tick(); });
          $('#pGo', stage).addEventListener('click', () => sel('epit'));
          if (k >= 0) TTS.say(`${PIR[k][0]}. ${PIR[k][1]}`);
        };
        const tick = () => { tm = setTimeout(() => { if (k < 6) { k++; draw(); tick(); } }, k < 0 ? 600 : 2200); };
        draw(); tick();
        return () => clearTimeout(tm);
      },
      epit() {
        const order = shuffle(PIR.map((_, j) => j));
        let k = 0, miss = 0;
        const placed = [];
        const draw = (flash) => {
          stage.innerHTML = `<p class="pir-ask">${k < 7 ? `Melyik a(z) <b>${k + 1}.</b> szint fentről?` : ''}</p>
            ${pirSVG(PIR.map((x, j) => (j < k ? { t: x[0], cls: j === k - 1 && flash === 'ok' ? 'cur' : 'on' } : null)), { szak: k >= 7 || 'res', arrows: true })}
            <div class="pir-pool">${order.filter((j) => !placed.includes(j)).map((j) => `<button class="sor-c" data-j="${j}">${esc(PIR[j][0])}</button>`).join('')}</div>
            <div class="pir-cap" id="pCap"></div>`;
          $$('.pir-pool .sor-c', stage).forEach((b) => b.addEventListener('click', () => {
            const j = +b.dataset.j;
            if (j === k) { placed.push(j); k++; draw('ok'); if (k === 7) done(); }
            else { miss++; b.classList.add('shake', 'no'); setTimeout(() => b.classList.remove('shake', 'no'), 500); $('#pCap', stage).innerHTML = `✕ Nem ez. A(z) ${esc(PIR[j][0])} a(z) ${j + 1}. szint.`; }
          }));
        };
        const done = () => {
          const pts = Math.max(0, 7 - miss);
          S.pir.n++; S.pir.best = Math.max(S.pir.best, pts); bump(pts === 7, 30); save();
          if (pts === 7) FX.confetti(200);
          $('#pCap', stage).innerHTML = `<div class="grade tc-text">${pts} / 7 pont</div><p>${pts === 7 ? 'Hibátlan — ezt a ZH-n is lerajzolod!' : `${miss} rossz próbálkozás. Még egyszer, amíg hibátlan nem lesz!`}</p><div class="btn-row"><button class="btn tc" id="pAgain">Újra</button><button class="btn alt" id="pPap">✏️ Most papíron</button></div>`;
          $('#pAgain', stage).addEventListener('click', () => sel('epit'));
          $('#pPap', stage).addEventListener('click', () => sel('papir'));
        };
        draw();
      },
      hiany() {
        const hide = shuffle([0, 1, 2, 3, 4, 5, 6]).slice(0, 2).sort((a, b) => a - b);
        stage.innerHTML = `<p class="pir-ask">Két szint hiányzik. Írd be őket!</p>${pirSVG(PIR.map((x, j) => (hide.includes(j) ? null : { t: x[0], cls: 'on' })), { arrows: true })}
          <div class="fel-ins">${hide.map((j) => `<div class="fel-row"><span class="fel-n">${j + 1}.</span><input class="fel-in" data-j="${j}" autocomplete="off" spellcheck="false"><span class="fel-m"></span></div>`).join('')}</div>
          <div class="btn-row"><button class="btn tc" id="pChk">Ellenőrzés</button></div>`;
        const ins = $$('.fel-in', stage);
        ins.forEach((inp, x) => inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); if (ins[x + 1]) ins[x + 1].focus(); else $('#pChk', stage).click(); } }));
        $('#pChk', stage).addEventListener('click', (e) => {
          let ok = 0;
          ins.forEach((inp) => {
            const j = +inp.dataset.j, val = F.clean(inp.value), good = PIR_K[j].some((k) => val.includes(k)) && !(j === 4 && val.includes('nelkul'));
            if (good) ok++;
            inp.disabled = true;
            inp.parentElement.classList.add(good ? 'ok' : 'no');
            inp.parentElement.querySelector('.fel-m').innerHTML = good ? '✓' : `✕ <small>${esc(PIR[j][0])}</small>`;
          });
          bump(ok === 2, 10); save();
          if (ok === 2) FX.confetti(90);
          e.currentTarget.textContent = 'Még egy ↻';
          e.currentTarget.replaceWith(e.currentTarget.cloneNode(true));
          $('#pChk', stage).addEventListener('click', () => sel('hiany'));
          $('.pyr', stage).outerHTML = pirSVG(PIR.map((x, j) => ({ t: x[0], cls: hide.includes(j) ? 'cur' : 'on' })), { arrows: true });
        });
      },
      papir() {
        stage.innerHTML = `<div class="pir-paper"><div class="pp-n">✏️</div><h3 class="h-card">Vegyél elő egy papírt, és rajzold le a piramist mind a 7 szinttel.</h3>
          <p class="muted">Háromszög, 7 vízszintes sávra osztva. Fentről lefelé írd be a szinteket. Ha megy, írd mellé a szakaszokat is.</p>
          <div class="btn-row"><button class="btn tc" id="pShow">Megvan — mutasd a megoldást</button></div></div>`;
        $('#pShow', stage).addEventListener('click', () => {
          stage.innerHTML = `${pirSVG(PIR.map((x) => ({ t: x[0], cls: 'on' })), { szak: true, arrows: true })}
            <p class="pir-ask">Hány szintet írtál be jó helyre?</p><div class="pir-self">${[7, 6, 5, 4, 3, 2, 1, 0].map((n) => `<button class="mini" data-n="${n}">${n}</button>`).join('')}</div><div class="pir-cap" id="pCap"></div>`;
          $$('.pir-self .mini', stage).forEach((b) => b.addEventListener('click', () => {
            const n = +b.dataset.n;
            S.pir.n++; S.pir.best = Math.max(S.pir.best, n); bump(n === 7, 30); save();
            if (n === 7) FX.confetti(200);
            $('#pCap', stage).innerHTML = `<div class="grade tc-text">${n} / 7 pont</div><div class="btn-row"><button class="btn alt" id="pAgain">${n === 7 ? 'Még egyszer, biztos ami biztos' : 'Újra'}</button></div>`;
            $('#pAgain', stage).addEventListener('click', () => sel('papir'));
          }));
        });
      },
    };
    const sel = (m) => {
      if (stopFn) { stopFn(); stopFn = null; }
      TTS.stop();
      $$('#pirSeg button', v).forEach((b) => b.classList.toggle('on', b.dataset.m === m));
      stopFn = modes[m]() || null;
    };
    $$('#pirSeg button', v).forEach((b) => b.addEventListener('click', () => sel(b.dataset.m)));
    cleanup = () => { if (stopFn) stopFn(); TTS.stop(); };
    sel('nezd');
  }

  /* ---------- Párbaj: A / B / mindkettő / egyik sem ---------- */
  function viewDuelList(p) {
    const t0 = (p || parse().params).t;
    const groups = TEMAK.filter((t) => !t0 || t.id === t0).map((t) => ({ t, ps: PARBAJ.filter((x) => x.t === t.id) })).filter((g) => g.ps.length);
    if (!PARBAJ.length) return empty('⚔️', 'Még nincs párbaj', 'Hamarosan.');
    mount(`<div class="wrap"><section class="hero"><p class="eyebrow">Párbaj · ${PARBAJ.length} összekeverhető pár</p>
      <h1 class="h-hero word-rise">Melyikre <span class="grad-text">igaz?</span></h1>
      <p class="lead reveal">A tanár tavalyi feladata: „betétdíj vagy termékdíj — melyikre igaz, mindkettőre, vagy egyikre sem?” Húzd az állítást balra (A) vagy jobbra (B), vagy nyomd a <b>Mindkettő</b> / <b>Egyik sem</b> gombot. Billentyű: <span class="kbd">←</span> <span class="kbd">→</span> <span class="kbd">↑</span> <span class="kbd">↓</span></p>
      <div class="btn-row reveal"><a class="btn tc" href="#/parbaj/${shuffle(PARBAJ.filter((x) => !t0 || x.t === t0))[0].id}">⚔️ Véletlen párbaj</a>${t0 ? '<a class="btn alt" href="#/parbaj">Minden téma</a>' : ''}</div></section>
      ${groups.map(({ t, ps }) => `<div class="numgroup" style="--tc:${t.c}"><h3 class="reveal">${t.g} ${esc(t.title)}</h3><div class="pb-grid">${ps.map((x) => `<a class="pb-tile reveal" href="#/parbaj/${x.id}"><b>${esc(x.a[0])}</b><span>vs.</span><b>${esc(x.b[0])}</b>${x.zh ? '<i class="zhk">🎯</i>' : ''}${S.pb[x.id] != null ? `<em>${S.pb[x.id]}%</em>` : ''}</a>`).join('')}</div></div>`).join('')}</div>`);
  }
  function viewDuel(id) {
    const P = PB[id];
    if (!P) return viewDuelList();
    const t = T[P.t];
    setTone(t.c);
    const items = shuffle(P.s), NAME = { a: P.a[0], b: P.b[0], m: 'mindkettő', n: 'egyik sem' };
    let i = -1, score = 0, combo = 0, wait = false;
    const v = mount(`<div class="duel" style="--tc:${t.c}">
      <div class="qbar"><a class="x" href="#/parbaj" aria-label="Kilépés">✕</a><div class="track"><i id="dTrack"></i></div>${ttsBtn()}<span class="streak" id="dCombo"></span><span class="cnt" id="dCnt">${items.length} állítás</span></div>
      <div class="duel-sides"><button class="side side-a" data-s="a"><b>← ${esc(P.a[0])}</b><span>${esc(P.a[1])}</span></button><div class="vs">VS</div><button class="side side-b" data-s="b"><b>${esc(P.b[0])} →</b><span>${esc(P.b[1])}</span></button></div>
      <div class="duel-stage" id="dStage"><div class="sw-card done"><div class="sw-k">${t.g} ${esc(t.short)} · párbaj${P.zh ? ` · 🎯 ${esc(P.zh)}` : ''}</div><div class="sw-t">${esc(P.a[0])} <i class="vs-i">vs.</i> ${esc(P.b[0])}</div>
        <p class="muted">Olvasd el fent a két oldalt. Utána jön ${items.length} állítás: melyikre igaz?</p><div class="btn-row"><button class="btn tc" id="dStart">Kezdjük ▶</button></div></div></div>
      <div class="duel-mn"><button class="side side-m" data-s="m"><b>↑ Mindkettő</b></button><button class="side side-n" data-s="n"><b>↓ Egyik sem</b></button></div>
      <p class="duel-hint">Húzd a kártyát, vagy koppints a jó válaszra · <span class="kbd">←</span> <span class="kbd">→</span> <span class="kbd">↑</span> <span class="kbd">↓</span></p></div>`);
    const stage = $('#dStage', v);
    const next = () => {
      i++; wait = false;
      $('#dTrack', v).style.width = (i / items.length) * 100 + '%';
      if (i >= items.length) return done();
      $('#dCnt', v).textContent = `${i + 1} / ${items.length}`;
      stage.innerHTML = `<div class="sw-card" id="dCard"><div class="sw-k">Melyikre igaz?</div><div class="sw-t">${esc(items[i][0])}</div><div class="sw-fb"></div></div>`;
      swipe($('#dCard', v), pick);
      TTS.say(items[i][0]);
    };
    const pick = (side) => {
      if (i < 0 || wait) return next();
      if (i >= items.length) return;
      const [, good, why] = items[i], ok = side === good, card = $('#dCard', v), sideEl = $('.side-' + good, v);
      sideEl.classList.remove('hit'); void sideEl.offsetWidth; sideEl.classList.add('hit');
      bump(ok, 5);
      if (ok) { score++; combo++; card.classList.add('fly-' + (side === 'm' || side === 'n' ? 'u' : side)); setTimeout(next, 360); }
      else {
        combo = 0; wait = true;
        card.style.transform = '';
        card.classList.add('wrong');
        $('.sw-fb', card).innerHTML = `<b>✕ A helyes: ${esc(good === 'a' || good === 'b' ? `„${NAME[good]}”` : NAME[good])}</b>${why ? `<p>${esc(why)}</p>` : ''}<button class="btn sm tc" id="dGo">Értem, tovább →</button>`;
        $('#dGo', v).addEventListener('click', (e) => { e.stopPropagation(); next(); });
        TTS.say(`Nem. A helyes: ${NAME[good]}. ${why || ''}`);
      }
      $('#dCombo', v).textContent = combo >= 2 ? '🔥 ' + combo : '';
      save();
    };
    const done = () => {
      const pct = Math.round((score / items.length) * 100), same = PARBAJ.filter((x) => x.t === P.t), nextP = same[(same.indexOf(P) + 1) % same.length];
      S.pb[P.id] = Math.max(S.pb[P.id] || 0, pct);
      record(P.id, pct === 100);
      if (pct >= 80) FX.confetti(140);
      $('#dCnt', v).textContent = 'kész';
      $('.duel-hint', v).style.visibility = 'hidden';
      stage.innerHTML = `<div class="sw-card done">${FX.ring(pct, `<span class="pct">${pct}%</span>`)}<div class="sw-t">${score} / ${items.length}</div>
        <p class="muted">${pct === 100 ? 'Hibátlan — ezt már nem kevered!' : 'Ahol tévedtél, olvasd el még egyszer a két oldalt fent.'}</p>
        <div class="btn-row"><a class="btn tc" href="#/most">▶ Mit csináljak most?</a>${nextP !== P ? `<a class="btn alt" href="#/parbaj/${nextP.id}">Következő párbaj</a>` : ''}<button class="btn alt" id="dAgain">Újra</button></div></div>`;
      FX.rings(stage);
      $('#dAgain', v).addEventListener('click', route);
    };
    $('#dStart', v).addEventListener('click', next);
    $$('.side', v).forEach((b) => b.addEventListener('click', () => pick(b.dataset.s)));
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = { ArrowLeft: 'a', ArrowRight: 'b', ArrowUp: 'm', ArrowDown: 'n' }[e.key];
      if (k) { e.preventDefault(); pick(k); }
      else if ((e.key === 'Enter' || e.key === ' ') && (i < 0 || wait)) { e.preventDefault(); next(); }
    };
    document.addEventListener('keydown', onKey);
    cleanup = () => { document.removeEventListener('keydown', onKey); TTS.stop(); };
    bindTts(v, () => { if (i >= 0 && i < items.length) TTS.say(items[i][0]); });
  }

  /* ---------- Igaz vagy hamis villám ---------- */
  function viewSwipe(p) {
    const t0 = p.t && T[p.t] ? T[p.t] : null, c0 = t0 ? t0.c : '#30d158', zh = !!p.zh;
    setTone(c0);
    const src = BANK.filter((f) => f.tip === 'ih' && (!t0 || f.t === t0.id) && (!zh || f.zh));
    const items = weave(src).slice(0, 20);
    let i = -1, score = 0, combo = 0, wait = false;
    const miss = [];
    const v = mount(`<div class="duel swipe" style="--tc:${c0}">
      <div class="qbar"><a class="x" href="#/gyakorlas" aria-label="Kilépés">✕</a><div class="track"><i id="vTrack"></i></div>${ttsBtn()}<span class="streak" id="vCombo"></span><span class="cnt" id="vCnt"></span></div>
      <div class="sw-head"><h1>⚡ Igaz vagy hamis?${t0 ? ` <small>${t0.g} ${esc(t0.short)}</small>` : ''}</h1><p>Húzd <b>jobbra</b>, ha igaz, <b>balra</b>, ha hamis.</p></div>
      <div class="duel-stage" id="vStage"></div>
      <div class="sw-btns" id="vBtns"><button class="btn no-btn" id="vNo">✕ Hamis</button><button class="btn yes-btn" id="vYes">Igaz ✓</button></div></div>`);
    const stage = $('#vStage', v);
    const next = () => {
      i++; wait = false;
      $('#vTrack', v).style.width = (i / items.length) * 100 + '%';
      if (i >= items.length) return done();
      $('#vCnt', v).textContent = `${i + 1} / ${items.length}`;
      const f = items[i], t = T[f.t] || {};
      stage.innerHTML = `<div class="sw-card" id="vCard"><div class="sw-k">${t.g || ''} ${esc(t.short || '')}${f.zh ? ' · 🎯' : ''}</div><div class="sw-t">${esc(f.q)}</div><div class="sw-fb"></div></div>`;
      swipe($('#vCard', v), (s) => pick(s === 'b'));
      TTS.say(f.q);
    };
    const pick = (yes) => {
      if (wait) return next();
      if (i < 0 || i >= items.length) return;
      const f = items[i], ok = yes === f.a, card = $('#vCard', v);
      record(f.id, ok);
      if (ok) {
        score++; combo++;
        card.classList.add(yes ? 'fly-b' : 'fly-a');
        setTimeout(next, 330);
        if (combo % 10 === 0) { FX.confetti(90); FX.toast(`🔥 ${combo} egymás után!`); }
      } else {
        combo = 0; wait = true; miss.push(f);
        card.style.transform = '';
        card.classList.add('wrong');
        $('.sw-fb', card).innerHTML = `<b>✕ Ez ${f.a ? 'igaz' : 'hamis'}.</b>${f.x ? `<p>${esc(f.x)}</p>` : ''}<button class="btn sm tc" id="vGo">Értem, tovább →</button>`;
        $('#vGo', v).addEventListener('click', (e) => { e.stopPropagation(); next(); });
        TTS.say(`Nem. Ez ${f.a ? 'igaz' : 'hamis'}. ${f.x || ''}`);
      }
      $('#vCombo', v).textContent = combo >= 2 ? '🔥 ' + combo : '';
    };
    const done = () => {
      const pct = items.length ? Math.round((score / items.length) * 100) : 0;
      if (pct >= 80) FX.confetti(150);
      $('#vBtns', v).style.display = 'none';
      $('#vCnt', v).textContent = 'kész';
      stage.innerHTML = `<div class="sw-card done">${FX.ring(pct, `<span class="pct">${pct}%</span>`)}<div class="sw-t">${score} / ${items.length}</div>
        <div class="btn-row"><a class="btn tc" href="#/most">▶ Mit csináljak most?</a><button class="btn alt" id="vAgain">Még 20 ⚡</button></div>
        ${miss.length ? `<div class="sw-miss"><h3 class="h-card">Ezeket nézd át</h3>${miss.map((f) => `<div><span>${esc(f.q)}</span><b>${f.a ? 'IGAZ' : 'HAMIS'}${f.x ? ' — ' + esc(f.x) : ''}</b></div>`).join('')}</div>` : ''}</div>`;
      FX.rings(stage);
      $('#vAgain', v).addEventListener('click', route);
    };
    $('#vNo', v).addEventListener('click', () => pick(false));
    $('#vYes', v).addEventListener('click', () => pick(true));
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === 'arrowleft' || k === 'h') { e.preventDefault(); pick(false); }
      else if (k === 'arrowright' || k === 'i') { e.preventDefault(); pick(true); }
      else if ((k === 'enter' || k === ' ') && wait) { e.preventDefault(); next(); }
    };
    document.addEventListener('keydown', onKey);
    cleanup = () => { document.removeEventListener('keydown', onKey); TTS.stop(); };
    bindTts(v, () => { const f = items[i]; if (f) TTS.say(f.q); });
    if (!items.length) { stage.innerHTML = '<div class="empty"><div class="e">🤷</div><p>Nincs állítás ebben a válogatásban.</p></div>'; return; }
    next();
  }

  /* ---------- Villámkártyák: fogalomkártyák, fogalmak, felsorolások, számok ---------- */
  function deckFor(tid, zh) {
    const cards = [];
    TEMAK.filter((t) => !tid || t.id === tid).forEach((t) => {
      const l = L[t.id];
      BANK.filter((f) => f.t === t.id && (f.tip === 'fog' || f.tip === 'fel') && (!zh || f.zh)).forEach((f) => cards.push({ t: t.id, front: esc(f.q), back: f.tip === 'fog' ? `<p>${esc(f.v)}</p>` : F.answer(f), x: '', zh: f.zh }));
      if (l && !zh && !STRICT) {
        l.kartyak.forEach((k) => cards.push({ t: t.id, front: k.cim, back: k.html, x: k.hasonlat || '', zh: k.zh }));
        (l.szamok || []).forEach((n) => cards.push({ t: t.id, front: n.l.replace(/<[^>]+>/g, '') + ' — mi a szám / évszám?', back: `<div class="big" style="font-size:44px;font-weight:800;color:${t.c}">${esc(n.v)}</div>`, x: '' }));
      }
    });
    return cards;
  }
  function viewFlash(p) {
    const tid = p.t && T[p.t] ? p.t : '', zh = !!p.zh;
    const deck = shuffle(deckFor(tid, zh)).sort((a, b) => !!b.zh - !!a.zh);
    const q = (t, z) => '#/kartya?' + [t ? 't=' + t : '', z ? 'zh=1' : ''].filter(Boolean).join('&');
    const v = mount(`<div class="wrap"><section class="hero" style="padding-bottom:8px"><p class="eyebrow">Villámkártyák · ${deck.length} kártya</p><h1 class="h-sec word-rise">Fordítsd meg, mondd ki, <span class="grad-text">tudtad-e.</span></h1>
      <div class="chips reveal" style="margin-top:18px"><a class="chip${zh ? ' on' : ''}" href="${q(tid, !zh)}">🎯 Csak fogalmak + felsorolások (kiemelt)</a><a class="chip${tid ? '' : ' on'}" href="${q('', zh)}">Mind</a>${TEMAK.map((t) => `<a class="chip${tid === t.id ? ' on' : ''}" href="${q(t.id, zh)}" style="--tc:${t.c}">${t.g} ${esc(t.short)}</a>`).join('')}</div></section>
      <div class="flash-wrap" id="fw"></div></div>`);
    const fw = $('#fw', v), total = deck.length;
    let flipped = false, knownN = 0;
    const show = () => {
      if (!deck.length) { fw.innerHTML = `<div class="empty"><div class="e">🏁</div><h2>Végeztél a paklival!</h2><p>${knownN} kártyát tudtál elsőre.</p><div class="btn-row"><a class="btn" href="#/grind?zh=1">🎯 Jöhet a grind</a></div></div>`; FX.confetti(); return; }
      const c = deck[0], t = T[c.t];
      setTone(t.c);
      flipped = false;
      fw.innerHTML = `<div class="qbar"><div class="track"><i style="width:${((total - deck.length) / total) * 100}%"></i></div><span class="cnt">${total - deck.length + 1} / ${total}</span></div>
        <div class="flash enter" id="fc"><div class="face front"><span class="k">${t.g} ${esc(t.short)}${c.zh ? ' · 🎯' : ''}</span><div class="q">${c.front}</div><div class="turn">Kattints vagy <span class="kbd">Szóköz</span> a fordításhoz</div></div>
        <div class="face back"><span class="k">${t.g} ${esc(t.short)}</span><div class="a">${c.back}</div>${c.x ? `<div class="x">💡 ${c.x}</div>` : ''}</div></div>
        <div class="flash-acts"><button class="btn no" id="fNo">✕ Nem tudtam <span class="kbd" style="color:#fff;border-color:#fff8">←</span></button><button class="btn ok" id="fOk">✓ Tudtam <span class="kbd" style="color:#fff;border-color:#fff8">→</span></button></div>`;
      $('#fc', fw).addEventListener('click', flip);
      $('#fc', fw).addEventListener('animationend', (e) => e.currentTarget.classList.remove('enter'), { once: true });
      $('#fNo', fw).addEventListener('click', () => answer(false));
      $('#fOk', fw).addEventListener('click', () => answer(true));
    };
    const flip = () => { flipped = !flipped; $('#fc', fw).classList.toggle('flip', flipped); };
    const answer = (ok) => { const c = deck.shift(); bump(ok, 3); if (ok) knownN++; else deck.splice(Math.min(3, deck.length), 0, c); save(); show(); };
    const onKey = (e) => {
      if (!fw.isConnected || !deck.length) return;
      if (e.key === ' ') { e.preventDefault(); flip(); } else if (e.key === 'ArrowRight') answer(true); else if (e.key === 'ArrowLeft') answer(false);
    };
    document.addEventListener('keydown', onKey);
    cleanup = () => document.removeEventListener('keydown', onKey);
    if (!total) fw.innerHTML = '<div class="empty"><div class="e">🃏</div><p>Ehhez a válogatáshoz nincs kártya.</p></div>';
    else show();
  }

  /* ---------- Számok + idővonal ---------- */
  const YEAR = /^(1[89]\d\d|20\d\d)\b/;
  function timelineHTML() {
    const ev = [];
    TEMAK.forEach((t) => ((L[t.id] || {}).szamok || []).forEach((n) => { const m = String(n.v).match(YEAR); if (m) ev.push({ y: +m[1], v: n.v, l: n.l, t }); }));
    ev.sort((a, b) => a.y - b.y);
    if (!ev.length) return '';
    return `<section class="sec"><div class="sec-head"><h2 class="h-sec reveal">📅 Idővonal</h2><p class="lead reveal">Minden évszám a diákról, időrendben, témától függetlenül.</p></div>
      <div class="tline-y">${ev.map((e) => `<div class="ty reveal" style="--tc:${e.t.c}"><div class="ty-y">${esc(e.v)}</div><div class="ty-l">${e.l} <span class="muted">· ${e.t.g} ${esc(e.t.short)}</span></div></div>`).join('')}</div></section>`;
  }
  function viewNumbers() {
    mount(`<div class="wrap"><section class="hero"><p class="eyebrow">Számok és évszámok</p><h1 class="h-hero word-rise">Évek, törvények, <span class="grad-text">számok.</span></h1>
      <div class="btn-row reveal"><a class="btn" href="#/kartya">Kikérdezés kártyákkal</a><a class="btn alt" href="#/osszefoglalo">📄 Összefoglaló</a></div></section>
      ${KAJAK.length ? '<div class="card reveal pir-warn"><h3 class="h-card">📝 A ti 11.26-i listátok szerint</h3><p>Évszámot <b>nem kérdez</b>, egyetlen kivétel: <b>1972, Stockholm</b> (ENSZ-konferencia az emberi környezetről). Ez az oldal csak háttér, hogy el tudd helyezni a dolgokat.</p></div>' : ''}
      ${timelineHTML()}
      ${TEMAK.filter((t) => L[t.id] && (L[t.id].szamok || []).length).map((t) => `<div class="numgroup" style="--tc:${t.c}"><h3 class="reveal">${t.g} ${esc(t.title)}</h3>
        <div class="numbers">${L[t.id].szamok.map((n) => `<div class="num reveal"><div class="v">${esc(n.v)}</div><div class="l">${n.l}</div></div>`).join('')}</div></div>`).join('')}</div>`);
  }

  /* ---------- Összefoglaló: a ZH előtti utolsó átnézéshez, nyomtatható ---------- */
  function viewSummary() {
    const v = mount(`<div class="wrap summary">
      <section class="hero"><p class="eyebrow">Utolsó átnézés · ZH előtt</p><h1 class="h-hero word-rise">Minden, ami kell, <span class="grad-text">egy helyen.</span></h1>
        <p class="lead reveal">Témánként: a lényeg, mit mondott a tanár, a 🎯 felsorolások és fogalmak megoldással, a számok, a csapdák és az összekeverhető párok. A ZH-súly szerinti sorrendben.</p>
        <div class="btn-row reveal"><button class="btn alt" id="printBtn">🖨️ Nyomtatás / PDF</button><a class="btn tc" href="#/zh">⏱️ ZH-szimuláció</a></div>
        <div class="chips reveal sum-nav">${TEMAK.map((t) => `<button class="chip" data-go="sum-${t.id}" style="--tc:${t.c}">${t.g} ${esc(t.short)}</button>`).join('')}</div></section>
      <section class="sum-topic" style="--tc:#30d158"><h2 class="reveal">🔺 Hulladék-piramis (7 pont)</h2><ol class="sum-pir reveal">${PIR.map((x) => `<li><b>${esc(x[0])}</b></li>`).join('')}</ol></section>
      ${TEMAK.slice().sort((a, b) => b.w - a.w || a.no - b.no).map((t) => { const l = L[t.id] || {}, zf = BANK.filter((f) => f.t === t.id && f.zh); return `<section class="sum-topic" id="sum-${t.id}" style="--tc:${t.c}">
        <h2 class="reveal">${t.g} <span>${t.no}.</span> ${esc(t.title)} ${wDots(t.w)}</h2>
        ${l.egyMondat ? `<div class="sum-one reveal">${l.egyMondat}</div>` : ''}
        ${(t.tanar || []).length ? `<ul class="sum-tanar reveal">${t.tanar.map((x) => `<li><b>🎯</b> ${esc(x.s)}</li>`).join('')}</ul>` : ''}
        ${zf.filter((f) => f.tip === 'fel').map((f) => `<div class="sum-fel reveal"><b>${esc(f.q)}</b>${F.answer(f)}</div>`).join('')}
        ${zf.filter((f) => f.tip === 'fog').map((f) => `<div class="sum-fog reveal"><b>${esc(f.q)}</b><p>${esc(f.v)}</p></div>`).join('')}
        ${(l.szamok || []).length ? `<div class="sum-nums reveal">${l.szamok.map((n) => `<span><b>${esc(n.v)}</b> ${n.l}</span>`).join('')}</div>` : ''}
        ${(l.csapdak || []).length ? `<ul class="sum-traps reveal">${l.csapdak.map((c) => `<li>${c}</li>`).join('')}</ul>` : ''}
        ${PARBAJ.filter((x) => x.t === t.id).map((x) => `<div class="sum-pair reveal"><div><b>${esc(x.a[0])}</b>${esc(x.a[1])}</div><i>vs.</i><div><b>${esc(x.b[0])}</b>${esc(x.b[1])}</div></div>`).join('')}
      </section>`; }).join('')}
      <div class="btn-row"><a class="btn tc" href="#/most">▶ Mit csináljak most?</a></div></div>`);
    $('#printBtn', v).addEventListener('click', () => window.print());
    $$('[data-go]', v).forEach((b) => b.addEventListener('click', () => document.getElementById(b.dataset.go).scrollIntoView({ behavior: 'smooth', block: 'start' })));
  }

  /* ---------- Mit csináljak most? ---------- */
  const storyDone = (id) => !!S.story[id] || mastery(topicTasks(id)) >= 70;
  function coachPick() {
    const z = zhInfo();
    if (!z.past && z.days === 0 && z.h < 2) return { href: '#/osszefoglalo', ic: '📄', c: '#64d2ff', title: 'Utolsó átnézés: összefoglaló', why: 'Már csak pár óra: most ne tanulj újat. Olvasd át a 🎯 felsorolásokat, fogalmakat és a piramist.', perc: 20 };
    if (S.pir.best < 7 && T.hulladek) return { href: '#/piramis', ic: '🔺', c: '#30d158', title: 'Hulladék-piramis: 7 pont egy rajzért', why: 'A tanár szerint „kapásból 7 pont” — a ZH legolcsóbb pontjai. Építsd fel hibátlanul.', perc: 3 };
    const due = dueIds(), urgent = due.filter((id) => S.srs[id].b <= 1).length;
    if (urgent >= 4 || due.length >= 12) return { href: '#/feladat?mode=most', ic: '🔁', c: '#ff375f', title: `Ismétlés: ${Math.min(Math.max(due.length, 10), 12)} feladat`, why: 'Ezeket most kezded elfelejteni — ilyenkor a legolcsóbb visszahozni őket.', perc: 5 };
    const fresh = TEMAK.slice().sort((a, b) => b.w - a.w || a.no - b.no).find((t) => L[t.id] && t.w >= 2 && !storyDone(t.id));
    if (fresh) return { href: '#/sztori/' + fresh.id, ic: fresh.g, c: fresh.c, title: `${fresh.no}. lecke fókusz módban: ${fresh.short}`, why: `ZH-súly ${'●'.repeat(fresh.w)}. Kártyánként, animálva, közben kérdésekkel — utána jönnek a kiemelt feladatok.`, perc: L[fresh.id].perc };
    const kn = STRICT ? KAJAK.findIndex((k) => !kDone(k)) : -1;
    if (kn >= 0) return { href: '#/grind?k=all', ic: '🔥', c: '#ff453a', title: `Tanár-grind: ${KAJAK.filter(kDone).length} / ${KAJAK.length} kipipálva`, why: `Csak amit a tanár mondott, az ő sorrendjében. Következik: ${KAJAK[kn].s}`, perc: 15 };
    const ws = TEMAK.filter((t) => topicTasks(t.id).some((f) => f.zh)).map((t) => ({ t, m: mastery(topicTasks(t.id).filter((f) => f.zh)) })).sort((a, b) => (a.m - 15 * a.t.w) - (b.m - 15 * b.t.w));
    const weak = ws[0];
    if (!weak || weak.m >= 85) return { href: '#/zh', ic: '⏱️', c: '#ff9f0a', title: 'ZH-szimuláció (60 pont)', why: 'A kiemelt feladatok mennek — jöhet a főpróba, valódi ponthatárral.', perc: 30 };
    const t = weak.t, why = `Tanár-kiemelt feladatokból itt állsz a leggyengébben (${weak.m}%), súlyhoz mérten. Váltogatjuk a formát.`;
    const kind = S.coachN % 4, pbs = PARBAJ.filter((x) => x.t === t.id);
    if (kind === 1 && pbs.length) { const x = pbs.slice().sort((a, b) => (S.pb[a.id] || 0) - (S.pb[b.id] || 0))[0]; return { href: '#/parbaj/' + x.id, ic: '⚔️', c: t.c, title: `Párbaj: ${x.a[0]} vs. ${x.b[0]}`, why, perc: 2 }; }
    if (kind === 2) return { href: `#/feladat?t=${t.id}&tip=fel`, ic: '✍️', c: t.c, title: `Felsorolások: ${t.short}`, why, perc: 5 };
    if (kind === 3) return { href: `#/villam?t=${t.id}`, ic: '⚡', c: t.c, title: `Igaz vagy hamis: ${t.short}`, why, perc: 2 };
    return { href: `#/feladat?t=${t.id}&zh=1&n=10`, ic: t.g, c: t.c, title: `🎯 10 kiemelt feladat: ${t.short}`, why, perc: 6 };
  }
  function viewCoach() {
    const p = coachPick(), due = dueIds().length, todayN = S.days[today()] || 0, goal = 120, z = zhInfo();
    const topics = TEMAK.map((t) => ({ t, m: mastery(topicTasks(t.id)) })).sort((a, b) => a.m - b.m);
    const v = mount(`<div class="wrap coach">
      <section class="hero"><p class="eyebrow">${esc(z.txt)} · 🔥 ${dayStreak()} napos sorozat · ⚡ ${S.xp} XP</p>
        <h1 class="h-hero word-rise">Mit csináljak <span class="grad-text">most?</span></h1>
        <p class="lead reveal">Nem kell döntened. Ez a legjobb következő lépés a válaszaid és a tanár súlyozása alapján — ha kész, gyere vissza ide.</p></section>
      <a class="next-card" href="${p.href}" id="goNext" style="--tc:${p.c}"><div class="nc-ic">${p.ic}</div>
        <div class="nc-body"><div class="nc-k">Most ezt · kb. ${p.perc} perc</div><div class="nc-t">${esc(p.title)}</div><div class="nc-why">${esc(p.why)}</div></div><div class="nc-go" aria-hidden="true">▶</div></a>
      <div class="coach-alt reveal"><span>Inkább mást?</span>
        ${STRICT ? '<a class="chip" href="#/grind?k=all">🔥 Tanár-grind</a>' : '<a class="chip" href="#/grind?zh=1">🎯 Grind</a>'}<a class="chip" href="#/piramis">🔺 Piramis</a><a class="chip" href="#/parbaj">⚔️ Párbaj</a><a class="chip" href="#/villam">⚡ Igaz/hamis</a><a class="chip" href="#/feladat?tip=fel&zh=1">✍️ Felsorolások</a><a class="chip" href="#/feladat?mode=most">🔁 Ismétlés (${due})</a><a class="chip" href="#/osszefoglalo">📄 Összefoglaló</a><a class="chip" href="#/zh">⏱️ ZH-szimuláció</a></div>
      <div class="grid grid-2 coach-stats">
        <div class="card reveal"><h3 class="h-card">Mai adag</h3>${FX.ring(Math.min(100, Math.round((todayN / goal) * 100)), `<span class="pct">${todayN}</span>`)}<p class="muted">válasz ma · cél: ${goal}</p></div>
        <div class="card reveal"><h3 class="h-card">Ismétlésre vár</h3><div class="big-n">${due}</div><p class="muted">A rossz válaszokat 2 perc múlva, a jókat egyre ritkábban hozza vissza.</p></div></div>
      <section class="sec"><div class="sec-head"><h2 class="h-sec reveal">Témáid, a leggyengébbtől</h2><p class="lead reveal">Koppints egy témára: 10 tanár-kiemelt feladat belőle.</p></div>
        <div class="tbars">${topics.map(({ t, m }) => `<a class="tbar reveal" href="#/feladat?t=${t.id}&zh=1&n=10" style="--tc:${t.c}"><span class="tb-n">${t.g} ${esc(t.short)} ${wDots(t.w)}${storyDone(t.id) ? '' : '<em>új</em>'}</span><span class="tb-track"><i style="--w:${m}%"></i></span><span class="tb-p">${m}%</span></a>`).join('')}</div></section></div>`);
    $('#goNext', v).addEventListener('click', () => { S.coachN++; save(); });
  }

  /* ---------- Gyakorlás menü ---------- */
  function modeTiles() {
    const tile = (href, ic, mc, t, d, n) => `<a class="mode reveal" href="${href}" style="--mc:${mc}"><div class="ic">${ic}</div><div class="t">${t}</div><div class="d">${d}</div><div class="n">${n}</div></a>`;
    const cnt = (tip) => BANK.filter((f) => f.tip === tip).length;
    return `<div class="grid grid-3">
      ${STRICT ? tile('#/grind?k=all', '🔥', '#ff453a', 'Tanár-grind', `A tanár ${KAJAK.length} dolga az ő sorrendjében, amíg mind megy. Amit rontasz, visszajön, ami kétszer jó, kiesik. A kész dolgok kipipálódnak.`, `${KAJAK.filter(kDone).length} / ${KAJAK.length} kipipálva`) : ''}
      ${STRICT ? '' : tile('#/grind?zh=1', '🎯', '#ff453a', 'Grind — a tanár kiemeltjei', 'Vegyesen minden ZH-feladattípus abból, amit a tanár említett. Amit rontasz, visszajön; ami kétszer megy, kiesik.', `${gStats(ZHF).m} / ${ZHF.length} megy`)}
      ${tile('#/zh', '⏱️', '#ff9f0a', 'ZH-szimuláció', '60 pont a tanár formátumában: piramis, felsorolás, párosítás, fogalom, igaz–hamis. Javítás és jegy a végén.', S.zh.length ? `legjobb: ${fmt1(Math.max(...S.zh.map((x) => x.p)))} / 60` : 'Főpróba')}
      ${tile('#/piramis', '🔺', '#30d158', 'Hulladék-piramis', 'A ZH-n le kell rajzolni: 7 szint, 7 pont. Nézd meg, építsd fel, pótold a hiányzót, rajzold le.', S.pir.best ? `legjobb: ${S.pir.best} / 7` : '7 pont')}
      ${tile('#/most', '🧭', '#ff375f', 'Mit csináljak most?', 'Nem kell döntened: megmondja a legjobb következő 5 percet.', 'Edző')}
      ${tile('#/feladat?tip=fel&zh=1', '✍️', '#0a84ff', 'Felsorolások', '„Soroljon fel 5-öt” — írd be, a gép kulcsszavak alapján javít. Elírásnál felülbírálhatod.', `${cnt('fel')} lista`)}
      ${tile('#/feladat?tip=fog&zh=1', '💬', '#5ac8fa', 'Fogalmak saját szavakkal', 'Írd le, aztán vesd össze a mintaválasszal: a kulcsgondolatok kiemelve.', `${cnt('fog')} fogalom`)}
      ${tile('#/parbaj', '⚔️', '#bf5af2', 'Párbaj: A, B, mindkettő, egyik sem', 'A tanár tavalyi feladattípusa (betétdíj vs. termékdíj). Húzd a jó oldalra!', `${PARBAJ.length} pár`)}
      ${tile('#/feladat?tip=par', '🔗', '#64d2ff', 'Párosítás', 'Légkörrétegek, szmogok, törvények ↔ céljuk, díjak, fogalmak ↔ definíciók.', `${cnt('par')} feladat`)}
      ${tile('#/villam?zh=1', '⚡', '#30d158', 'Igaz vagy hamis?', 'Villámgyors lapozás: jobbra igaz, balra hamis.', `${cnt('ih')} állítás`)}
      ${tile('#/feladat?tip=kk', '🥚', '#ffd60a', 'Kakukktojás', '4 jó + 1 oda nem illő — a tanár felsorolás-variánsa.', `${cnt('kk')} feladat`)}
      ${tile('#/feladat?mode=hibak', '🎯', '#ff375f', 'Hibáim', 'Csak amit elrontottál. Ha hibátlan, kikerül.', `${wrongN()} vár rád`)}
      ${tile('#/kartya?zh=1', '🃏', '#30d158', 'Villámkártyák', STRICT ? 'A fogalmak és felsorolások megfordítható kártyákon.' : 'Fogalmak, felsorolások, számok megfordítható kártyákon.', 'Szóköz = fordítás')}
      ${tile('#/szamok', '🔢', '#bf5af2', 'Számok + idővonal', STRICT ? 'Csak háttér: évszámot nem kérdez, egyedül 1972-t (Stockholm).' : 'Konferenciák, egyezmények, törvények, évszámok időrendben.', 'Évek')}
      ${tile('#/tanar', '🎙️', '#ff9f0a', 'Mit mondott a tanár?', 'Amiről kifejezetten mondta, hogy lesz: a hangfelvétel és a ti 11.26-i listátok, sorban, mindegyikhez a feladatai.', KAJAK.length ? `${KAJAK.length} dolog` : `${TEMAK.reduce((a, t) => a + (t.tanar || []).length, 0)} utalás`)}
      ${tile('#/osszefoglalo', '📄', '#64d2ff', 'Összefoglaló', 'Lényeg, kiemelt felsorolások és fogalmak, számok, csapdák — a ZH előtti átnézéshez. Nyomtatható.', 'ZH előtt')}
    </div>`;
  }
  function viewPractice() {
    mount(`<div class="wrap">
      <section class="hero"><p class="eyebrow">Gyakorlás · ${BANK.length} feladat · ${PARBAJ.length} párbaj</p><h1 class="h-hero word-rise">Válassz <span class="grad-text">módot.</span></h1>
        <p class="lead reveal">Billentyűk: <span class="kbd">I</span>/<span class="kbd">H</span> igaz–hamis · <span class="kbd">1</span>–<span class="kbd">5</span> választás · <span class="kbd">Enter</span> ellenőrzés / tovább.</p>
        ${modeSwitch()}</section>
      ${modeTiles()}
      <section class="sec"><div class="sec-head"><h2 class="h-sec reveal">Témakörönként</h2><p class="lead reveal">Koppints: a téma tanár-kiemelt feladatai jönnek. A leckében típus szerint is választhatsz.</p></div>
        <div class="grid grid-2">${tOrder().map((t) => topicCard(t, `#/feladat?t=${t.id}&zh=1`)).join('')}</div></section></div>`);
  }

  /* ---------- Téma (sötét / világos) ---------- */
  const themeBtn = document.getElementById('themeBtn');
  try { const th = localStorage.getItem('kv.theme'); if (th) document.documentElement.dataset.theme = th; } catch (e) { /* nincs tárhely */ }
  themeBtn.addEventListener('click', () => {
    const dark = document.documentElement.dataset.theme ? document.documentElement.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('kv.theme', document.documentElement.dataset.theme); } catch (e) { /* nincs tárhely */ }
  });

  /* visszaszámláló a fejlécben */
  const pill = document.getElementById('zhPill');
  const tickPill = () => { if (!pill) return; const z = zhInfo(); pill.hidden = z.past; pill.textContent = '⏱ ' + z.short; pill.title = z.txt; };
  tickPill();
  setInterval(tickPill, 30000);

  window.addEventListener('hashchange', route);
  route();
})();
