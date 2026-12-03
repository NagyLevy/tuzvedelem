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
  const S = Object.assign({ seen: {}, wrong: [], best: 0, srs: {}, xp: 0, days: {}, story: {}, pb: {}, coachN: 0, g: {}, pir: { best: 0, n: 0 }, zh: [], kurzus: {}, rev: {} }, load());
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
  const NAVMAP = { leckek: 'kurzus', lecke: 'kurzus', sztori: 'kurzus', puska: 'kurzus', feladat: 'gyakorlas', grind: 'gyakorlas', zh: 'gyakorlas', piramis: 'gyakorlas', parbaj: 'gyakorlas', villam: 'gyakorlas', kartya: 'gyakorlas', szamok: 'gyakorlas', osszefoglalo: 'gyakorlas', tanar: 'gyakorlas' };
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
      szamok: viewNumbers, osszefoglalo: viewSummary, tanar: viewTeacher, atnezes: viewRevise, sync: () => viewSync(parts[1]), kurzus: () => (parts[1] != null ? viewKurzusLesson(parts[1]) : viewKurzus()),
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
        <div class="btn-row reveal"><a class="btn big-go" href="#/most">▶ Mit csináljak most?</a>${kurHas() ? '<a class="btn alt" href="#/kurzus">🎓 Kurzus</a>' : ''}<a class="btn alt" href="#/atnezes">🚆 Átnézés</a><a class="btn alt" href="#/tanar">🎯 Mit mondott a tanár?</a><a class="btn alt" href="#/piramis">🔺 Piramis</a></div>
        ${modeSwitch()}</section>
      ${kurBanner()}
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

  /* ---------- ZH-kurzus: tételenként animált videó + magyarázat + kérdések (data/kurzus/*.js) ---------- */
  const KUR = KV.kurzus || {};
  const KT = [];
  kGroups().forEach(({ t, xs }) => xs.forEach((i) => { KT[i] = t; }));
  const kLec = (i) => (KAJAK[i] ? KUR[KAJAK[i].ids[0]] || null : null);
  const kurHas = () => KAJAK.some((k, i) => kLec(i));
  const kurDone = (i) => !!(KAJAK[i] && S.kurzus[KAJAK[i].ids[0]]);
  /* Kettes-út: a kettes (31 / 60) legbiztosabb, legolcsóbb pontjai, fontossági sorrendben: a piramis (7 pont), amit „esélyesnek” mondott,
     ami tavaly is volt, az „5 db = 5 pont” felsorolások, a párosítósok. Kb. 1,5 óra. A teljes, 69 leckés kurzus kapcsolóval jön elő. */
  const KETTES = [63, 1, 6, 9, 5, 19, 48, 15, 18, 10, 41, 42, 61, 53, 55, 45, 23, 27, 16, 20, 13].filter((i) => KAJAK[i]);
  let KUT = '';
  try { KUT = localStorage.getItem('kv.kut') || ''; } catch (e) { /* nincs tárhely */ }
  const kOrder = () => (KUT === 'mind' || !KETTES.length ? KAJAK.map((k, i) => i) : KETTES);
  const kurN = () => kOrder().filter(kurDone).length;
  /* a következő még nem kész lecke az aktuális út sorrendjében (after: az a lecke, ami után keresünk) */
  const kurNext = (after) => {
    const o = kOrder(), f = (i) => kLec(i) && !kurDone(i), s0 = after == null ? 0 : o.indexOf(after) + 1;
    for (let j = s0; j < o.length; j++) if (f(o[j])) return o[j];
    const x = o.find(f);
    return x == null ? -1 : x;
  };
  /* a lecke kérdései: az aktuális mód (mag / lista) feladatai, legalább 4, a többit a tétel gyors feladataiból pótolja */
  const kurPool = (k) => {
    const base = kIds(k).map(task).filter(Boolean), ids = new Set(base.map((f) => f.id));
    const more = k.ids.filter((id) => !ids.has(id)).map(task).filter(Boolean).sort((a, b) => F.instant(b) - F.instant(a));
    return base.concat(more.slice(0, Math.max(0, 4 - base.length)));
  };
  const IC = {
    play: '<svg viewBox="0 0 24 24"><path d="M7 4.6v14.8a1 1 0 0 0 1.5.86l12-7.4a1 1 0 0 0 0-1.72l-12-7.4A1 1 0 0 0 7 4.6z"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><rect x="5.5" y="4" width="4.5" height="16" rx="1.2"/><rect x="14" y="4" width="4.5" height="16" rx="1.2"/></svg>',
    prev: '<svg viewBox="0 0 24 24"><rect x="5" y="5" width="2.6" height="14" rx="1"/><path d="M19 5.9v12.2a.9.9 0 0 1-1.4.75L9.3 12.75a.9.9 0 0 1 0-1.5l8.3-6.1A.9.9 0 0 1 19 5.9z"/></svg>',
    next: '<svg viewBox="0 0 24 24"><rect x="16.4" y="5" width="2.6" height="14" rx="1"/><path d="M5 5.9v12.2a.9.9 0 0 0 1.4.75l8.3-6.1a.9.9 0 0 0 0-1.5L6.4 5.15A.9.9 0 0 0 5 5.9z"/></svg>',
    von: '<svg viewBox="0 0 24 24"><path d="M4 9.2h3.6L12.4 5v14l-4.8-4.2H4z"/><path class="st" d="M15.6 9a4.2 4.2 0 0 1 0 6M18.2 6.4a8 8 0 0 1 0 11.2"/></svg>',
    voff: '<svg viewBox="0 0 24 24"><path d="M4 9.2h3.6L12.4 5v14l-4.8-4.2H4z"/><path class="st" d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',
    full: '<svg viewBox="0 0 24 24"><path class="st" d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    redo: '<svg viewBox="0 0 24 24"><path class="st" d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9M4.5 4.5V9H9"/></svg>',
  };
  /* inline szöveg (<b>, <i>, <br>) szavakra bontva, hogy szavanként animálható legyen */
  function wsplit(html) {
    let n = 0, b = 0, it = 0;
    return String(html || '').split(/(<br\s*\/?>|<\/?[bi]>)/i).map((p) => {
      const tg = p.toLowerCase();
      if (/^<br/.test(tg)) return '<br>';
      if (tg === '<b>' || tg === '</b>') { b += tg === '<b>' ? 1 : -1; return ''; }
      if (tg === '<i>' || tg === '</i>') { it += tg === '<i>' ? 1 : -1; return ''; }
      return p.split(/(\s+)/).map((w) => (w.trim() ? `<span class="w${b > 0 ? ' k' : ''}${it > 0 ? ' it' : ''}" style="--i:${n++}">${w}</span>` : w)).join('');
    }).join('');
  }
  const itemHTML = (x) => { const [a, s] = String(x).split('|'); return `<span class="it-a">${a}</span>${s ? `<span class="it-s">${s}</span>` : ''}`; };
  const SC_COL = { zh: '#ff9f0a', horog: '#bf5af2', def: '#0a84ff', vs: '#ff375f', nagy: '#64d2ff' };
  const estDur = (sc, sp) => Math.max(3.6, (String(sc.say || '').length / 14.5 + 0.8) / sp);
  function sceneHTML(sc, u, dur) {
    const n = (sc.items || []).length, head = sc.h && sc.t !== 'def' && sc.t !== 'zh' ? `<p class="sc-h">${sc.h}</p>` : '';
    const B = {
      cim: () => `<div class="sc-ico">${sc.ico || u.ico || '🎓'}</div><h2 class="sc-title">${wsplit(sc.h)}</h2>${sc.s ? `<p class="sc-sub">${sc.s}</p>` : ''}`,
      nagy: () => { const L = String(sc.v).replace(/<[^>]+>/g, '').length; return `<div class="sc-big${L > 22 ? ' xlong' : L > 9 ? ' long' : ''}"${/^\d{1,6}$/.test(String(sc.v).trim()) ? ` data-n="${String(sc.v).trim()}"` : ''}>${sc.v}</div>${sc.s ? `<p class="sc-sub">${sc.s}</p>` : ''}`; },
      lista: () => `${head}<ol class="sc-list${n > 4 ? ' two' : ''}${n > 6 ? ' many' : ''}">${sc.items.map((x, i) => `<li style="--i:${i}"><i>${i + 1}</i><span>${itemHTML(x)}</span></li>`).join('')}</ol>`,
      vs: () => `${head}<div class="sc-vs"><div class="vs-a"><b>${sc.a[0]}</b><span>${sc.a[1]}</span></div><div class="vs-x">VS</div><div class="vs-b"><b>${sc.b[0]}</b><span>${sc.b[1]}</span></div></div>`,
      lanc: () => `${head}<div class="sc-chain${n > 3 ? ' many' : ''}${n > 5 ? ' wrap' : ''}">${sc.items.map((x, i) => `${i ? `<em style="--i:${i}"><svg viewBox="0 0 24 24"><path class="st" d="M4 12h15M13 6l6 6-6 6"/></svg></em>` : ''}<div style="--i:${i}">${itemHTML(x)}</div>`).join('')}</div>`,
      reteg: () => `${head}<div class="sc-layers${sc.piramis ? ' pyr' : ''}">${sc.items.map((x, i) => `<div style="--i:${i};--w:${sc.piramis ? Math.round(30 + (70 * (i + 1)) / n) : 100}%;--m:${Math.round((i / Math.max(1, n - 1)) * 70)}%">${itemHTML(x)}</div>`).join('')}</div>${sc.s ? `<p class="sc-sub">${sc.s}</p>` : ''}`,
      def: () => `<p class="sc-tag">📖 ${sc.h}</p><blockquote class="sc-def">${wsplit(sc.v)}</blockquote>`,
      ikonok: () => `${head}<div class="sc-icons${n > 4 ? ' many' : ''}">${sc.items.map((x, i) => { const [e, l] = String(x).split('|'); return `<div style="--i:${i}"><span>${e}</span><b>${l || ''}</b></div>`; }).join('')}</div>`,
      zh: () => `<p class="sc-tag">📝 ${sc.h}</p><p class="sc-q">${wsplit(sc.v)}</p>${sc.s ? `<div class="sc-ans"><span>✓</span><div>${sc.s}</div></div>` : ''}`,
      horog: () => `<div class="sc-hook"><span class="hk-ic">🧠</span><p class="sc-tag">Így jegyezd meg</p><p class="hk-v">${sc.v}</p></div>`,
    }[sc.t];
    const inner = B ? B() : '', nw = (inner.match(/class="w[ "]/g) || []).length;
    const wd = nw ? Math.min(0.16, (dur * 0.5) / nw) : 0, st = n ? Math.min(1.15, (dur * 0.6) / n) : 0;
    return `<div class="sc t-${sc.t}" style="--dur:${dur.toFixed(2)}s;--st:${st.toFixed(2)}s;--wd:${wd.toFixed(3)}s">${inner}</div><i class="kp-sweep"></i>`;
  }
  /* karaoke-felirat: ha van legyártott hang, a szavak pontos kezdőidejével (ts), különben egyenletesen elosztva */
  const capHTML = (say, dur, ts, sp = 1) => { const ws = String(say || '').split(/\s+/).filter(Boolean), d = (dur * 0.9) / Math.max(1, ws.length); return ws.map((w, j) => `<span style="--d:${(ts && ts[j] != null ? ts[j] / sp : j * d).toFixed(2)}s">${esc(w)}</span>`).join(' '); };
  const huVoice = () => (TTS.ok ? speechSynthesis.getVoices().find((x) => /^hu/i.test(x.lang)) : null);
  /* felolvasás mondatonként (a hosszú megszólalásokat egyes böngészők félbevágják); a végén onend */
  function speakSeq(txt, sp, onend) {
    if (!TTS.ok) { if (onend) onend(); return; }
    speechSynthesis.cancel();
    const parts = String(txt).replace(/<[^>]+>/g, ' ').replace(/[→←·•|„”]/g, ' ').match(/[^.!?]+[.!?]*/g) || [String(txt)];
    const v = huVoice();
    parts.map((p) => p.trim()).filter(Boolean).forEach((p, j, arr) => {
      const ut = new SpeechSynthesisUtterance(p);
      ut.lang = 'hu-HU'; ut.rate = Math.min(2, 1.05 * sp);
      if (v) ut.voice = v;
      if (j === arr.length - 1 && onend) { ut.onend = onend; ut.onerror = onend; }
      speechSynthesis.speak(ut);
    });
  }
  /* előre legyártott neurális felolvasás (tools/hang.py → data/hang.js + hang/<lecke>/*.mp3, Noémi hangja).
     A szöveg hash-e mutatja, hogy a hang még a mostani szöveghez tartozik-e; ha nincs vagy elavult, a böngésző felolvasója jön. */
  const HANG = KV.hang || {};
  const sh = (s) => { let h = 5381; for (const c of String(s)) h = ((h * 33) ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
  const xText = (r) => r.h + '\n' + r.html;
  const clip = (u, kind, j, txt) => { const m = HANG[u.key] && (HANG[u.key][kind] || [])[j]; return m && m[0] === sh(txt) ? { src: `hang/${u.key}/${kind}${j}.mp3?h=${m[0]}`, dur: m[1], ws: m[2] } : null; };
  const AU = typeof Audio === 'function' ? new Audio() : null, PRE = typeof Audio === 'function' ? new Audio() : null;
  if (PRE) PRE.preload = 'auto';
  const canVoice = (u) => TTS.ok || !!(AU && HANG[u.key]);
  /* a kurzus hangja külön beállítás (alapból be), hogy a feladatoknál ne kapcsolja be a böngésző felolvasóját */
  const KVOICE = { on: (() => { try { return localStorage.getItem('kv.khang') !== '0'; } catch (e) { return true; } })(), set(v) { this.on = v; try { localStorage.setItem('kv.khang', v ? '1' : '0'); } catch (e) { /* nincs tárhely */ } } };
  function stopVoice() {
    if (AU) { AU.onended = AU.onerror = null; AU.pause(); }
    if (TTS.ok) speechSynthesis.cancel();
  }
  function playClip(c, sp, onend, onfail) {
    stopVoice();
    if (!AU) { onfail(); return; }
    let fired = false;
    const end = (ok) => { if (fired) return; fired = true; AU.onended = AU.onerror = null; (ok ? onend : onfail)(); };
    AU.onended = () => end(true);
    AU.onerror = () => end(false);
    AU.src = c.src;
    AU.defaultPlaybackRate = AU.playbackRate = sp;
    const pr = AU.play();
    if (pr && pr.catch) pr.catch((e) => { if (!e || e.name !== 'AbortError') end(false); });
  }
  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;

  /* a „videó”: jelenetek animálva, felirattal, felolvasással */
  function kPlayer(host, u, o) {
    const V = u.video, N = V.length;
    const CV = canVoice(u), cl1 = (j) => clip(u, 'v', j, V[j].say);
    let i = 0, playing = false, sp = 1, voice = CV && KVOICE.on, timer = null, fb = null, token = 0, ended = false;
    const total = V.reduce((a, sc, j) => a + (cl1(j) ? cl1(j).dur : estDur(sc, 1)) + 0.7, 0);
    host.innerHTML = `<div class="kp" style="--tc:${o.tc}">
      <div class="kp-stage" tabindex="0" aria-label="Lecke-videó">
        <div class="kp-bg"><i></i><i></i><i></i><b></b></div>
        <div class="kp-segs">${V.map(() => '<span><i></i></span>').join('')}</div>
        <div class="kp-brand">${u.ico} <span>${esc(u.cim)}</span></div>
        <div class="kp-scene"></div>
        <div class="kp-cap"><p></p></div>
        <div class="kp-over kp-start"><div class="ks-ic">${u.ico}</div><h3>${esc(u.cim)}</h3><p>${N} jelenet · kb. ${mmss(total)}</p>
          <div class="ks-btns">${CV ? `<button class="kp-go" data-v="1">${IC.play}<span>Lejátszás hanggal</span></button><button class="kp-go alt" data-v="0">Csak felirattal</button>` : `<button class="kp-go" data-v="0">${IC.play}<span>Lejátszás</span></button>`}</div></div>
        <div class="kp-over kp-end" hidden><div class="ks-ic">🎬</div><h3>Ennyi volt a videó!</h3><p>Most jön a részletes magyarázat, aztán a kérdések.</p>
          <div class="ks-btns"><button class="kp-go" data-a="tovabb"><span>Tovább: magyarázat</span> ▶</button><button class="kp-go alt" data-a="ujra">${IC.redo}<span>Újra</span></button></div></div>
      </div>
      <div class="kp-ctrl">
        <button data-a="prev" aria-label="Előző jelenet" title="Előző (←)">${IC.prev}</button>
        <button data-a="play" class="kp-pp" aria-label="Lejátszás / szünet" title="Lejátszás / szünet (szóköz)">${IC.play}</button>
        <button data-a="next" aria-label="Következő jelenet" title="Következő (→)">${IC.next}</button>
        <span class="kp-t">1 / ${N}</span><span class="kp-gap"></span>
        ${CV ? `<button data-a="voice" class="kp-voice" aria-label="Felolvasás be / ki" title="Felolvasás (M)">${voice ? IC.von : IC.voff}</button>` : ''}
        <button data-a="speed" class="kp-speed" title="Sebesség">1×</button>
        <button data-a="full" aria-label="Teljes képernyő" title="Teljes képernyő (F)">${IC.full}</button>
      </div></div>`;
    const kp = $('.kp', host), stage = $('.kp-stage', host), scene = $('.kp-scene', host), cap = $('.kp-cap p', host), segs = [...host.querySelectorAll('.kp-segs i')];
    const pp = $('.kp-pp', host), vb = $('.kp-voice', host);
    const stopV = stopVoice;
    const halt = () => { clearTimeout(timer); clearTimeout(fb); token++; stopV(); };
    function countTo(el, to, secs) {
      const from = to >= 1000 ? to - 72 : 0, t0 = performance.now(), my = token;
      const tick = (now) => { if (my !== token || !el.isConnected) { el.textContent = to; return; } const p = Math.min(1, (now - t0) / (secs * 1000)); el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }
    function fit() {
      const el = scene.firstElementChild;
      if (!el) return;
      el.style.transform = '';
      const H = scene.clientHeight, Wd = scene.clientWidth, h = el.scrollHeight, w = el.scrollWidth, r = Math.min(1, H / h, Wd / w);
      if (r >= 1) return;
      /* a túlméretes elemet a rács a tetejéhez igazítja (safe alignment), ezért a bal felső sarokból kicsinyítünk, és pontosan középre toljuk */
      const k = Math.max(0.5, r * 0.97);
      el.style.transformOrigin = '0 0';
      el.style.transform = `translate(${((Wd - w * k) / 2 - el.offsetLeft).toFixed(1)}px, ${((H - h * k) / 2 - el.offsetTop).toFixed(1)}px) scale(${k.toFixed(3)})`;
    }
    /* a kép a felirat fölötti helyre kerül: hosszú feliratnál (főleg telefonon) feljebb húzódik, és ha kell, kicsinyül */
    function layout() {
      scene.style.bottom = '';
      const def = parseFloat(getComputedStyle(scene).bottom) || 0, need = cap.offsetHeight + stage.clientHeight * 0.06;
      if (need > def) scene.style.bottom = need.toFixed(1) + 'px';
      fit();
    }
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(() => layout()) : null;
    if (ro) ro.observe(stage);
    function show(k) {
      halt();
      ended = false;
      $('.kp-end', host).hidden = true;
      i = Math.max(0, Math.min(N - 1, k));
      const sc = V[i], cl = voice ? cl1(i) : null, dur = cl ? cl.dur / sp : estDur(sc, sp);
      stage.style.setProperty('--sc', SC_COL[sc.t] || o.tc);
      stage.classList.toggle('paused', !playing);
      scene.innerHTML = sceneHTML(sc, u, dur);
      stage.scrollTop = stage.scrollLeft = 0; // a kilógó elemek miatt ne „görgessen el” a színpad (régi böngészők, overflow: clip nélkül)
      cap.innerHTML = capHTML(sc.say, dur, cl && cl.ws, sp);
      layout();
      cap.parentElement.classList.remove('cap-in'); void cap.offsetWidth; cap.parentElement.classList.add('cap-in');
      segs.forEach((s, j) => { s.style.transition = 'none'; s.style.width = j < i ? '100%' : '0%'; });
      $('.kp-t', host).textContent = `${i + 1} / ${N}`;
      const big = $('[data-n]', scene);
      if (big && playing) countTo(big, +big.dataset.n, Math.min(1.8, dur * 0.35));
      if (playing) run(sc, dur, cl);
      else segs[i].style.width = '0%';
    }
    function run(sc, dur, cl) {
      const my = token, seg = segs[i];
      void seg.offsetWidth;
      seg.style.transition = `width ${dur}s linear`; seg.style.width = '100%';
      let fired = false;
      const done = () => { if (fired || my !== token) return; fired = true; clearTimeout(fb); timer = setTimeout(() => { if (my === token) adv(); }, 700); };
      const robot = () => { clearTimeout(fb); if (my !== token) return; speakSeq(sc.say, sp, done); fb = setTimeout(done, estDur(sc, sp) * 1800 + 3500); }; // ha a felolvasó nem jelez vissza
      if (voice && cl) {
        playClip(cl, sp, done, robot);
        fb = setTimeout(done, dur * 1000 + 4000);
        const nc = i < N - 1 ? cl1(i + 1) : null; // a következő jelenet hangja előre betöltve
        if (PRE && nc && PRE.getAttribute('src') !== nc.src) PRE.src = nc.src;
      } else if (voice) robot();
      else timer = setTimeout(() => { if (my === token) adv(); }, dur * 1000 + 500);
    }
    function adv() { if (i < N - 1) show(i + 1); else finish(); }
    function finish() {
      halt();
      setPlay(false, true);
      ended = true;
      segs.forEach((s) => { s.style.transition = 'none'; s.style.width = '100%'; });
      $('.kp-end', host).hidden = false;
      if (o.onEnd) o.onEnd();
    }
    function setPlay(v, quiet) {
      playing = v;
      kp.classList.toggle('playing', v);
      if (v) kp.classList.add('started');
      pp.innerHTML = v ? IC.pause : IC.play;
      $('.kp-start', host).hidden = true;
      if (quiet) return;
      if (v) { if (ended) i = 0; show(i); }
      else { const s = segs[i], w = s ? getComputedStyle(s).width : 0; halt(); if (s) { s.style.transition = 'none'; s.style.width = w; } stage.classList.add('paused'); }
    }
    function setVoice(v) {
      voice = v && CV;
      KVOICE.set(voice);
      if (vb) vb.innerHTML = voice ? IC.von : IC.voff;
      if (voice && !HANG[u.key] && TTS.ok && !huVoice() && speechSynthesis.getVoices().length) FX.toast('Nincs magyar hang telepítve: a felolvasás idegen akcentussal szólhat. Felirattal is megy.');
      if (playing) show(i);
    }
    const full = () => {
      if (document.fullscreenElement) return document.exitFullscreen();
      if (kp.requestFullscreen) kp.requestFullscreen().catch(() => kp.classList.toggle('max'));
      else kp.classList.toggle('max');
    };
    const act = (a) => {
      if (a === 'play') setPlay(!playing);
      else if (a === 'prev') { if (ended) setPlay(true, true); show(i - 1); }
      else if (a === 'next') { if (i < N - 1) show(i + 1); else finish(); }
      else if (a === 'voice') setVoice(!voice);
      else if (a === 'speed') { sp = sp === 1 ? 1.25 : sp === 1.25 ? 1.5 : 1; $('.kp-speed', host).textContent = String(sp).replace('.', ',') + '×'; if (playing) show(i); }
      else if (a === 'full') full();
      else if (a === 'tovabb') { if (document.fullscreenElement) document.exitFullscreen(); kp.classList.remove('max'); if (o.next) o.next(); }
      else if (a === 'ujra') { $('.kp-end', host).hidden = true; ended = false; i = 0; setPlay(true); }
    };
    host.addEventListener('click', (e) => {
      const go = e.target.closest('[data-v]');
      if (go) { setVoice(go.dataset.v === '1'); i = 0; setPlay(true); stage.focus({ preventScroll: true }); return; }
      const b = e.target.closest('[data-a]');
      if (b) { act(b.dataset.a); return; }
      if (e.target.closest('.kp-scene, .kp-cap') && !ended) setPlay(!playing); // a képre koppintás = szünet / tovább
    });
    const onVis = () => { if (document.hidden && playing) setPlay(false); };
    document.addEventListener('visibilitychange', onVis);
    show(0);
    return {
      key(e) {
        if (e.key === ' ' || e.key === 'k' || e.key === 'K') { if ($('.kp-start', host).hidden) setPlay(!playing); else { setVoice(CV && KVOICE.on); setPlay(true); } return true; }
        if (e.key === 'ArrowLeft') { act('prev'); return true; }
        if (e.key === 'ArrowRight') { act('next'); return true; }
        if (e.key === 'f' || e.key === 'F') { full(); return true; }
        if ((e.key === 'm' || e.key === 'M') && CV) { act('voice'); return true; }
        return false;
      },
      stop() { halt(); if (ro) ro.disconnect(); document.removeEventListener('visibilitychange', onVis); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); },
    };
  }

  const kurBanner = () => {
    if (!kurHas()) return '';
    const nx = kurNext(), n = kurN();
    if (nx < 0) return '';
    const u = kLec(nx);
    return `<a class="next-card kur-banner" href="#/kurzus/${nx}" style="--tc:${(KT[nx] || {}).c || '#bf5af2'}"><div class="nc-ic">${u.ico}</div><div class="nc-body"><div class="nc-k">🎓 ${KUT === 'mind' ? 'ZH-kurzus' : 'Kettes-út'} · ${n} / ${kOrder().length} lecke kész</div><div class="nc-t">${esc(u.cim)}</div><div class="nc-why">Animált videó felolvasással, magyarázat, aztán rövid kérdések. Kb. ${u.perc} perc.</div></div><div class="nc-go" aria-hidden="true">▶</div></a>`;
  };
  /* #/kurzus — a térkép: Kettes-út (egy ösvény, fontossági sorrendben) vagy mind a 69 lecke fejezetenként */
  function viewKurzus() {
    if (!kurHas()) return empty('🛠️', 'A kurzus még készül', 'Addig a témánkénti leckék és a Tanár-grind megvannak.', '<div class="btn-row"><a class="btn" href="#/leckek">📚 Leckék</a><a class="btn alt" href="#/grind?k=all">🔥 Tanár-grind</a></div>');
    const ord = kOrder(), mind = KUT === 'mind', n = kurN(), tot = ord.length, nx = kurNext(), pct = Math.round((n / tot) * 100);
    const mins = ord.reduce((a, i) => a + (kLec(i) ? kLec(i).perc : 0), 0), ready = ord.filter((i) => kLec(i)).length;
    const node = (i, j) => {
      const u = kLec(i), d = kurDone(i), cur = i === nx, x = Math.round(Math.sin(j * 0.9 + 0.4) * 64), t = KT[i] || TEMAK[0];
      return `<div class="kn-row reveal"><a class="kn${d ? ' done' : ''}${cur ? ' cur' : ''}${u ? '' : ' soon'}" href="#/kurzus/${i}" style="--x:${x}${mind ? '' : `;--tc:${t.c}`}">
        <span class="kn-dot"><span class="kn-e">${u ? u.ico : '🛠️'}</span>${d ? '<em>✓</em>' : ''}${cur ? '<s>Kezdd itt</s>' : ''}</span>
        <span class="kn-t"><b>${esc(u ? u.cim : KAJAK[i].s)}</b><small>${mind ? `${i + 1}. lecke` : `${j + 1}. · ${t.g} ${esc(t.short)}`} · ${u ? `${u.perc} perc · ${kurPool(KAJAK[i]).length} kérdés` : 'készül'}${d ? ' · ✓ kész' : ''}</small></span></a></div>`;
    };
    const path = mind
      ? kGroups().map(({ t, xs }, gi) => { const d = xs.filter(kurDone).length; return `<section class="kur-ch" style="--tc:${t.c}">
        <div class="kur-ch-head reveal"><span class="kur-ch-n">${gi + 1}. fejezet · ${xs.length} lecke</span><h2>${t.g} ${esc(t.title)}</h2>
          <div class="kur-ch-bar"><i style="width:${Math.round((d / xs.length) * 100)}%"></i></div><span class="kur-ch-p">${d} / ${xs.length}</span></div>
        <div class="kur-path">${xs.map(node).join('')}</div></section>`; }).join('')
      : `<section class="kur-ch kur-k2" style="--tc:#bf5af2">
        <div class="kur-ch-head reveal"><span class="kur-ch-n">🎯 Kettes-út · ${tot} lecke · kb. ${fmt1(mins / 60)} óra</span><h2>A kettes 31 pont a 60-ból. Ezek adják a legbiztosabbakat.</h2>
          <div class="kur-ch-bar"><i style="width:${pct}%"></i></div><span class="kur-ch-p">${n} / ${tot}</span>
          <p class="kur-why">Fontossági sorrendben: a piramis (kapásból 7 pont), amit a tanár „esélyesnek” mondott, ami tavaly is volt, az „5 db = 5 pont” felsorolások és a párosítósok. Ha ezek mennek, a kettes megvan.</p></div>
        <div class="kur-path">${ord.map(node).join('')}</div></section>`;
    mount(`<div class="wrap kur">
      <section class="hero kur-hero"><p class="eyebrow">🎓 ZH-kurzus · ${mind ? `mind a ${tot} lecke` : 'Kettes-út'} · kb. ${fmt1(mins / 60)} óra${ready < tot ? ` · ${ready} kész a ${tot}-ből` : ''}</p>
        <h1 class="h-hero word-rise">${mind ? 'Tanuld meg, <span class="grad-text">amit kérdez.</span>' : 'Kettes, <span class="grad-text">vizsga nélkül.</span>'}</h1>
        <p class="lead reveal">${mind ? 'Minden, amiről a tanár mondta, hogy lesz' : `A ${tot} legbiztosabb pont`}, egy-egy rövid leckében: <b>animált videó felolvasással</b>, <b>könnyen emészthető magyarázat</b>, a végén <b>rövid kérdések</b>, amíg mind megy.</p>
        <div class="g-stats kur-stats reveal">${FX.ring(pct, `<span class="pct">${n}</span>`, true)}
          <div><div class="g-est">${n} <small>/ ${tot} lecke kész</small></div>
          <div class="g-sub">${nx >= 0 ? `Következik: <b>${esc(kLec(nx).cim)}</b>` : `<b>${mind ? 'Minden lecke kész!' : 'A Kettes-út kész!'}</b> Jöhet a ZH-szimuláció.`}</div></div></div>
        <div class="btn-row reveal">${nx >= 0 ? `<a class="btn big-go" href="#/kurzus/${nx}">▶ ${n ? 'Folytatás' : 'Kezdés'}</a>` : '<a class="btn big-go" href="#/zh">⏱️ ZH-szimuláció</a>'}<a class="btn alt" href="#/piramis">🔺 Piramis</a><a class="btn alt" href="#/zh">⏱️ ZH-szimuláció</a></div>
        <div class="seg km-seg kur-seg reveal" role="group" aria-label="Melyik út"><button data-kut=""${mind ? '' : ' class="on"'}>🎯 Kettes-út <small>${KETTES.length}</small></button><button data-kut="mind"${mind ? ' class="on"' : ''}>📚 Mind a ${KAJAK.length} <small>~${fmt1(KAJAK.reduce((a, k, i) => a + (kLec(i) ? kLec(i).perc : 0), 0) / 60)} óra</small></button></div></section>
      ${path}
      <p class="kur-old reveal">${mind ? '' : `Több időd van? <button class="linkish" data-kut="mind">📚 Mind a ${KAJAK.length} lecke</button> · `}<a href="#/leckek">📚 Témánkénti leckék</a> · <a href="#/tanar">🎯 A tanár listája</a></p>
    </div>`);
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-kut]');
    if (!b) return;
    KUT = b.dataset.kut;
    try { localStorage.setItem('kv.kut', KUT); } catch (er) { /* nincs tárhely */ }
    route();
  });

  /* #/kurzus/<i> — egy lecke: ① videó → ② magyarázat → ③ kérdések */
  function viewKurzusLesson(ix) {
    const i = +ix, k = KAJAK[i], u = kLec(i);
    if (!k) return viewKurzus();
    if (!u) return empty('🛠️', 'Ez a lecke még készül', esc(k.s), `<div class="btn-row"><a class="btn" href="#/grind?k=${i}&go=1">🔥 A feladatai most</a><a class="btn alt" href="#/kurzus">← Kurzus</a></div>`);
    const t = KT[i] || TEMAK[0], key = k.ids[0], pool = kurPool(k), ord = kOrder(), oi = ord.indexOf(i), prv = oi > 0 ? ord[oi - 1] : null, nxt = oi >= 0 && oi < ord.length - 1 ? ord[oi + 1] : null;
    let step = 0, player = null, keyH = null, seen = { 1: false, 2: false };
    setTone(t.c);
    const v = mount(`<div class="wrap kl" style="--tc:${t.c}">
      <div class="kl-top"><a class="kl-back" href="#/kurzus">← Kurzus</a><span class="kl-pos">${t.g} ${esc(t.short)} · ${oi >= 0 ? `${KUT === 'mind' ? '' : '🎯 Kettes-út · '}${oi + 1}. / ${ord.length}` : `${i + 1}. tétel`}</span>
        <span class="kl-nav">${prv != null ? `<a href="#/kurzus/${prv}" aria-label="Előző lecke">‹</a>` : ''}${nxt != null ? `<a href="#/kurzus/${nxt}" aria-label="Következő lecke">›</a>` : ''}</span></div>
      <header class="kl-head"><div class="kl-ico">${u.ico}</div><div class="kl-ht">
        <p class="kl-meta"><span>${k.ts ? `🎙️ felvétel ${esc(k.ts)}` : '📝 a ti listátokon'}</span><span>⏱ ${u.perc} perc</span><span>❓ ${pool.length} kérdés</span>${kurDone(i) ? '<span class="ok">✓ kész</span>' : ''}</p>
        <h1 class="kl-title">${esc(u.cim)}</h1><p class="kl-said">„${esc(k.s)}”</p></div></header>
      <nav class="kl-steps" aria-label="A lecke lépései">
        <button data-step="1"><b>1</b><span>Videó</span></button><i></i><button data-step="2"><b>2</b><span>Magyarázat</span></button><i></i><button data-step="3"><b>3</b><span>Kérdések</span></button></nav>
      <div class="kl-body" id="klBody"></div></div>`);
    const body = $('#klBody', v);
    function go(s, noScroll) {
      if (player) { player.stop(); player = null; }
      keyH = null;
      if (step) seen[step] = true;
      step = s;
      v.querySelectorAll('[data-step]').forEach((b) => { const n = +b.dataset.step; b.classList.toggle('on', n === s); b.classList.toggle('done', !!seen[n] && n !== s); });
      body.classList.remove('kl-in'); void body.offsetWidth; body.classList.add('kl-in');
      if (s === 1) {
        body.innerHTML = `<div id="kpHost"></div><p class="kl-tip">Tipp: <span class="kbd">Szóköz</span> szünet · <span class="kbd">←</span> <span class="kbd">→</span> jelenetek · koppints a képre a megállításhoz. <button class="linkish" id="klSkip">Kihagyom, jöhet a magyarázat ▶</button></p>`;
        player = kPlayer($('#kpHost', body), u, { tc: t.c, onEnd: () => { seen[1] = true; }, next: () => go(2) });
        keyH = (e) => player && player.key(e);
        $('#klSkip', body).addEventListener('click', () => go(2));
      }
      if (s === 2) explain();
      if (s === 3) quiz();
      FX.reveal(body);
      if (!noScroll) { const st = $('.kl-steps', v); window.scrollTo({ top: Math.max(0, st.getBoundingClientRect().top + window.scrollY - 70), behavior: 'smooth' }); }
    }
    function explain() {
      body.innerHTML = `<div class="kx">
        <div class="kx-one reveal"><span class="kx-lbl">⚡ A lényeg egy mondatban</span><p>${u.egy}</p></div>
        <div class="kx-parts">${u.reszek.map((r, j) => `<section class="kx-part reveal"><div class="kx-n">${j + 1}</div><div class="kx-c"><div class="kx-h"><h3>${esc(r.h)}</h3>${canVoice(u) ? `<button class="kx-say" data-say="${j}" aria-label="Felolvasás" title="Felolvasás">${IC.von}</button>` : ''}</div>${r.html}</div></section>`).join('')}</div>
        <div class="kx-duo"><div class="kx-card kx-has reveal"><span class="kx-lbl">💡 Hasonlat</span><p>${u.hasonlat}</p></div>
          <div class="kx-card kx-hook reveal"><span class="kx-lbl">🧠 Így jegyezd meg</span><p>${u.horog}</p></div></div>
        ${(u.csapdak || []).length ? `<div class="kx-card kx-trap reveal"><span class="kx-lbl">⚠️ Csapdák, amikbe a ZH-n bele lehet futni</span><ul>${u.csapdak.map((c) => `<li>${c}</li>`).join('')}</ul></div>` : ''}
        <div class="kx-zh reveal"><span class="kx-lbl">📝 Így kérdezheti a ZH-n</span><p class="kx-q">${u.zh.kerdes}</p>
          <p class="muted">Mondd el magadban vagy írd le, aztán nézd meg, mire jár a teljes pont.</p>
          <button class="btn alt" id="kxShow">👀 Mutasd a mintaválaszt</button><div class="kx-a" hidden>${u.zh.valasz}</div></div>
        <div class="btn-row"><button class="btn big-go" id="kxGo">Jöhetnek a kérdések ▶ <small>${pool.length} db</small></button><button class="btn alt" id="kxVid">${IC.redo} Videó újra</button></div></div>`;
      $('#kxShow', body).addEventListener('click', (e) => { const a = $('.kx-a', body); a.hidden = false; e.currentTarget.remove(); a.classList.add('pop-in'); });
      $('#kxGo', body).addEventListener('click', () => go(3));
      $('#kxVid', body).addEventListener('click', () => go(1));
      body.querySelectorAll('[data-say]').forEach((b) => b.addEventListener('click', () => {
        const on = b.classList.contains('on');
        body.querySelectorAll('[data-say].on').forEach((x) => x.classList.remove('on'));
        if (on) { stopVoice(); return; }
        const j = +b.dataset.say, r = u.reszek[j], off = () => b.classList.remove('on');
        const robot = () => speakSeq(r.h + '. ' + r.html.replace(/<\/(p|li|h\d)>/g, '. ').replace(/<[^>]+>/g, ' '), 1, off);
        b.classList.add('on');
        const c = clip(u, 'x', j, xText(r));
        if (c) playClip(c, 1, off, robot); else robot();
      }));
    }
    function quiz() {
      const q = pool.map((f) => ({ f, miss: 0 })), total = q.length;
      let cur = null, phase = 'ans', ctl = null, adv = null, firstOk = 0, done = 0, combo = 0;
      const bar = () => `<div class="kq-bar"><div class="track"><i style="width:${(done / total) * 100}%"></i></div><span class="streak">${combo >= 3 ? '🔥 ' + combo : ''}</span><span class="cnt">${done} / ${total} megy</span></div>`;
      function next() {
        clearTimeout(adv);
        phase = 'ans';
        if (!q.length) return finish();
        cur = q[0];
        const f = cur.f, inst = F.instant(f);
        body.innerHTML = `${bar()}<div class="qcard kq-card" style="--tc:${t.c}"><div class="qmeta"><span class="tag">${F.ICO && F.ICO[f.tip] ? F.ICO[f.tip] + ' ' : ''}${F.LBL[f.tip] || ''}</span>${cur.miss ? '<span class="tag multi">🔁 Még egyszer</span>' : ''}</div>
          <h2 class="qtext">${esc(f.q)}</h2><div class="task"></div>
          <div class="qfoot"><span class="hint">${hintFor(f)}</span><button class="btn sm" id="kqGo"${inst ? ' style="visibility:hidden"' : ''} disabled>Ellenőrzés</button></div></div>`;
        const b = $('#kqGo', body);
        ctl = F.mount($('.task', body), f, { ready: (x) => { if (phase === 'ans') b.disabled = !x; }, auto: check, submit: check });
        b.addEventListener('click', () => (phase === 'ans' ? check() : nextQ()));
      }
      function check() {
        if (phase !== 'ans') return;
        phase = 'fb';
        const r = ctl.show(), b = $('#kqGo', body);
        b.style.visibility = 'visible'; b.disabled = false; b.textContent = 'Tovább →';
        if (F.instant(cur.f) && r.ok) adv = setTimeout(nextQ, 800);
        else b.focus({ preventScroll: true });
        const fx = $('.fbx', body);
        if (fx) fx.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
      function nextQ() {
        clearTimeout(adv);
        if (phase !== 'fb') return;
        phase = 'done';
        const f = cur.f, r = ctl.result() || ctl.grade();
        record(f.id, r.ok);
        q.shift();
        if (r.ok) {
          done++; combo++;
          if (!cur.miss) firstOk++;
          S.g[f.id] = S.g[f.id] >= 1 ? 2 : 1;
          if (combo % 5 === 0) FX.toast(`🔥 ${combo} egymás után!`);
        } else { combo = 0; cur.miss++; S.g[f.id] = 0; q.splice(Math.min(q.length, 2), 0, cur); }
        save();
        const card = $('.qcard', body);
        if (card) { card.classList.add('out'); setTimeout(next, 190); } else next();
      }
      function finish() {
        phase = 'end';
        const first = !S.kurzus[key];
        S.kurzus[key] = { d: Date.now(), ok: firstOk, n: total };
        if (first) bump(true, 30);
        save();
        seen[3] = true;
        v.querySelectorAll('[data-step]').forEach((b) => b.classList.add('done'));
        FX.confetti(220);
        const nx = kurNext(i), n = kurN(), tot = kOrder().length, nu = nx >= 0 ? kLec(nx) : null;
        body.innerHTML = `<div class="kq-done"><div class="kd-burst"><span>🏆</span></div>
          <p class="eyebrow">Lecke kész${first ? ' · +30 XP' : ''}</p><h2 class="h-sec">${firstOk === total ? 'Hibátlan! 🔥' : 'Megvan!'}</h2>
          <p class="lead">${firstOk} / ${total} kérdés elsőre jó${firstOk < total ? ', a többit addig hoztuk vissza, amíg ment.' : '.'}</p>
          <div class="kd-prog"><div class="track"><i style="width:${Math.round((n / tot) * 100)}%"></i></div><span>${n} / ${tot} lecke kész${KUT === 'mind' ? '' : ' a Kettes-úton'}</span></div>
          ${nu ? `<a class="next-card kd-next" href="#/kurzus/${nx}" style="--tc:${(KT[nx] || t).c}"><div class="nc-ic">${nu.ico}</div><div class="nc-body"><div class="nc-k">Következő lecke · ${nu.perc} perc</div><div class="nc-t">${esc(nu.cim)}</div><div class="nc-why">${esc(KAJAK[nx].s)}</div></div><div class="nc-go" aria-hidden="true">▶</div></a>` : `<p class="lead"><b>${KUT === 'mind' ? 'Az összes lecke kész!' : 'A Kettes-út kész!'}</b> Most a ZH-szimuláció jön${KUT === 'mind' ? '' : ', utána, ha van még időd, a többi lecke'}.</p>`}
          <div class="btn-row">${nu ? '' : '<a class="btn big-go" href="#/zh">⏱️ ZH-szimuláció</a>'}<a class="btn alt" href="#/kurzus">🗺️ Térkép</a><button class="btn alt" id="kdRe">${IC.redo} Lecke újra</button></div></div>`;
        $('#kdRe', body).addEventListener('click', () => go(1));
      }
      keyH = (e) => {
        if (phase === 'end') return false;
        const typing = e.target.closest && e.target.closest('input, textarea');
        if (phase === 'ans' && !typing && ctl && ctl.key(e)) return true;
        if (phase === 'ans' && !typing && e.key === 'Enter' && !$('#kqGo', body).disabled && !F.instant(cur.f)) { check(); return true; }
        if (phase === 'fb' && !typing && (e.key === 'Enter' || e.key === 'ArrowRight')) { if (e.target.closest && e.target.closest('button') && e.key === 'Enter') return false; nextQ(); return true; }
        return false;
      };
      if (!q.length) { body.innerHTML = '<div class="empty"><div class="e">🤷</div><p>Ehhez a leckéhez nincs kérdés.</p></div>'; return; }
      next();
    }
    v.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => go(+b.dataset.step)));
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || !keyH) return;
      const el = e.target.closest ? e.target.closest('input, textarea, a, button') : null;
      if (step === 1 && el && (e.key === ' ' || e.key === 'Enter' || el.matches('input, textarea'))) return; // a fókuszált gomb maga kezeli
      if (keyH(e)) e.preventDefault();
    };
    document.addEventListener('keydown', onKey);
    cleanup = () => { document.removeEventListener('keydown', onKey); if (player) player.stop(); stopVoice(); };
    go(1, true);
  }

  /* ---------- 🚆 Átnézés: a ZH-kérdések kérdés → válasz kártyákon, vonatra. A sw.js miatt egy online megnyitás után net nélkül is megy. ---------- */
  const lsGet = (k) => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
  const lsSet = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) { /* nincs tárhely */ } };
  const revTask = (id) => BY_ID[id] || (PB[id] ? F.fromParbaj(PB[id]) : null);
  /* ami a kérdéshez a válasz előtt kell: a választható elemek (a sorrendnél ábécérendben, hogy ne árulja el) */
  const revQ = (f) => {
    const ul = (xs) => `<ul class="rv-o">${xs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
    if (f.tip === 'kk') return ul(f.o);
    if (f.tip === 'par') return '<p class="rv-ab">Mihez tartozik?</p>' + ul(f.p.map((p) => p[0]));
    if (f.tip === 'sor') return '<p class="rv-ab">Tedd sorba:</p>' + ul(f.o.slice().sort((a, b) => a.localeCompare(b, 'hu')));
    if (f.tip === 'abmn') return `<p class="rv-ab"><b>A</b> = ${esc(f.a[0])} · <b>B</b> = ${esc(f.b[0])} · mindkettő · egyik sem</p>` + ul(f.s.map((s) => s[0]));
    return '';
  };
  const revItems = (x) => kOrder().map((i) => {
    const k = KAJAK[i], u = kLec(i);
    const cards = (x ? k.ids : k.m || k.ids).map(revTask).filter(Boolean)
      .map((f) => ({ id: f.id, tag: `${F.ICO[f.tip]} ${F.LBL[f.tip]} · ${F.max(f)} p`, q: f.q, ex: revQ(f), a: F.answer(f), tip: '' }));
    if (u && u.zh) {
      const tip = (u.horog ? `<p class="rv-tip">🧠 ${u.horog}</p>` : '') + (u.csapdak && u.csapdak.length ? `<div class="rv-trap"><b>⚠️ Csapdák</b><ul>${u.csapdak.map((c) => `<li>${c}</li>`).join('')}</ul></div>` : '');
      const dup = cards.find((c) => F.clean(c.q) === F.clean(u.zh.kerdes));
      if (dup) dup.tip = tip;
      else cards.push({ id: 'L:' + k.ids[0], tag: '🎓 Kifejtve, ahogy a ZH-n írnád', q: u.zh.kerdes, ex: '', a: u.zh.valasz, tip });
    }
    return { i, k, u, cards };
  });
  const offBadge = (el) => {
    if (!el) return;
    if (location.protocol !== 'https:' || !('caches' in window)) { el.hidden = true; return; }
    caches.keys().then((ks) => {
      const ok = ks.some((k) => k.startsWith('kv-'));
      el.hidden = false;
      el.classList.toggle('ok', ok);
      el.textContent = ok ? '✅ Lementve: net nélkül is megnyílik' : '⏳ Mentés offline használatra…';
      if (!ok) setTimeout(() => el.isConnected && offBadge(el), 2500);
    }).catch(() => { el.hidden = true; });
  };
  function viewRevise() {
    const x = lsGet('kv.rvx') === '1', mind = KUT === 'mind', open = lsGet('kv.rvo') === '1';
    let flt = lsGet('kv.rvf');
    const items = revItems(x), all = items.reduce((a, it) => a + it.cards.length, 0);
    const other = revItems(!x).reduce((a, it) => a + it.cards.length, 0);
    const st = (id) => (S.rev[id] == null ? '' : S.rev[id] ? ' ok' : ' no');
    const card = (c) => `<article class="rv-card${st(c.id)}${open ? ' open' : ''}" data-id="${esc(c.id)}">
        <div class="rv-q" role="button" tabindex="0" aria-expanded="${open}"><span class="rv-tag">${c.tag}<i class="rv-st"></i></span><p class="rv-qt">${esc(c.q)}</p>${c.ex}<span class="rv-hint">Gondold végig, aztán koppints ▾</span></div>
        <div class="rv-a"${open ? '' : ' hidden'}><div class="rv-ans">${c.a}</div>${c.tip}
          <div class="rv-mark"><button class="rv-yes" data-rv="1">✓ Tudtam</button><button class="rv-not" data-rv="0">↺ Még nem</button></div></div></article>`;
    const sec = ({ i, k, u, cards }, j) => {
      const t = KT[i] || TEMAK[0];
      return `<section class="rv-sec" style="--tc:${t.c}"><div class="rv-head"><span class="rv-no">${j + 1}</span><div>
          <h2>${u ? `${u.ico} ${esc(u.cim)}` : esc(k.s)}</h2><p class="rv-said">${k.ts ? `🎙️ ${esc(k.ts)} ` : ''}${k.l ? '📝 ' : ''}${esc(k.s)}${k.href ? ` <a href="${k.href}">gyakorló ▸</a>` : ''}</p></div></div>
        ${cards.map(card).join('')}</section>`;
    };
    const v = mount(`<div class="wrap rv">
      <section class="hero rv-hero"><p class="eyebrow">🚆 Átnézés · ${mind ? `mind a ${KAJAK.length} dolog` : 'Kettes-út'} · ${all} kérdés</p>
        <h1 class="h-hero word-rise">Vonaton is: <span class="grad-text">kérdés, aztán válasz.</span></h1>
        <p class="lead reveal">A ZH-kérdések ${mind ? 'a tanár sorrendjében' : 'a Kettes-út sorrendjében, a legbiztosabb pontokkal kezdve'}. Gondold végig a választ, koppints, nézd meg, jelöld. Ami ↺, az a <a href="#/feladat?mode=hibak">Hibáim</a> közé is bekerül.</p>
        <p class="rv-off" id="rvOff" hidden></p>
        <p class="rv-sync reveal"><a class="chip" href="#/sync">📱 Haladás át a telefonra (QR)</a></p>
        <div class="seg km-seg reveal" role="group" aria-label="Melyik út"><button data-kut=""${mind ? '' : ' class="on"'}>🎯 Kettes-út <small>${KETTES.length}</small></button><button data-kut="mind"${mind ? ' class="on"' : ''}>📚 Mind a ${KAJAK.length}</button></div>
        <div class="seg km-seg reveal" role="group" aria-label="Mennyi kérdés"><button data-rvx=""${x ? '' : ' class="on"'}>⚡ A lényeg <small>${x ? other : all}</small></button><button data-rvx="1"${x ? ' class="on"' : ''}>📋 Bővebben <small>${x ? all : other}</small></button></div></section>
      <div class="rv-tools"><div class="seg rv-f" role="group" aria-label="Szűrés">${[['', 'Mind'], ['no', '↺ Még nem'], ['new', '⬜ Új']].map(([k, l]) => `<button data-rvf="${k}"${flt === k ? ' class="on"' : ''}>${l}</button>`).join('')}</div>
        <button class="chip${open ? ' on' : ''}" id="rvOpen" aria-pressed="${open}">${open ? '👁 Válaszok kinyitva' : '🙈 Válaszok rejtve'}</button></div>
      <div class="rv-bar"><div class="rv-prog"><i class="g"></i><i class="r"></i></div>
        <div class="rv-ctl"><span class="rv-cnt" id="rvCnt"></span><button class="chip" id="rvGo">⬇ Ahol tartok</button></div></div>
      <div id="rvList">${items.map(sec).join('')}</div>
      <p class="rv-empty" id="rvEmpty" hidden>Ebben a szűrésben nincs kérdés. 🎉</p>
      <details class="card rv-nem"><summary>🚫 Amit NEM kérdez (${NEM.length})</summary><ul>${NEM.map((n) => `<li>${esc(n)}</li>`).join('')}</ul></details>
      <p class="kur-old">Jelölések: <button class="linkish" id="rvReset">mind törlése</button> · <a href="#/tanar">🎯 A tanár teljes listája</a> · <a href="#/osszefoglalo">📄 Összefoglaló</a></p>
    </div>`);
    const cards = $$('.rv-card', v);
    const count = () => {
      let ok = 0, no = 0;
      cards.forEach((c) => { const s = S.rev[c.dataset.id]; if (s === 1) ok++; else if (s === 0) no++; });
      $('#rvCnt', v).innerHTML = `✓ <b>${ok}</b> · ↺ <b>${no}</b> · ⬜ <b>${cards.length - ok - no}</b>`;
      $('.rv-prog .g', v).style.width = (ok / cards.length) * 100 + '%';
      $('.rv-prog .r', v).style.width = (no / cards.length) * 100 + '%';
    };
    const shown = (c) => (flt === 'no' ? S.rev[c.dataset.id] === 0 : flt === 'new' ? S.rev[c.dataset.id] == null : true);
    const filter = () => {
      cards.forEach((c) => { c.hidden = !shown(c); });
      $$('.rv-sec', v).forEach((s) => { s.hidden = !$$('.rv-card', s).some((c) => !c.hidden); });
      $('#rvEmpty', v).hidden = cards.some((c) => !c.hidden);
      $$('[data-rvf]', v).forEach((b) => b.classList.toggle('on', b.dataset.rvf === flt));
    };
    const setOpen = (c, on) => { c.classList.toggle('open', on); $('.rv-a', c).hidden = !on; $('.rv-q', c).setAttribute('aria-expanded', on); };
    const go = (c) => c && c.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    v.addEventListener('click', (e) => {
      const q = e.target.closest('.rv-q'), m = e.target.closest('[data-rv]'), f = e.target.closest('[data-rvf]'), rx = e.target.closest('[data-rvx]');
      if (q) { const c = q.parentNode; setOpen(c, !c.classList.contains('open')); return; }
      if (m) {
        const c = m.closest('.rv-card'), id = c.dataset.id, ok = m.dataset.rv === '1';
        S.rev[id] = ok ? 1 : 0;
        if (revTask(id)) record(id, ok); else save();
        c.classList.remove('ok', 'no');
        c.classList.add(ok ? 'ok' : 'no');
        const nx = cards.slice(cards.indexOf(c) + 1).find(shown);
        if (!open) setOpen(c, false);
        count();
        filter();
        go(nx);
        return;
      }
      if (f) { flt = f.dataset.rvf; lsSet('kv.rvf', flt); filter(); return; }
      if (rx) { lsSet('kv.rvx', rx.dataset.rvx); route(); return; }
      if (e.target.closest('#rvOpen')) { lsSet('kv.rvo', open ? '' : '1'); route(); return; }
      if (e.target.closest('#rvGo')) { go(cards.find((c) => !c.hidden && S.rev[c.dataset.id] == null) || cards.find((c) => !c.hidden)); return; }
      if (e.target.closest('#rvReset') && confirm('Törlöd az összes ✓ / ↺ jelölést az átnézésben?')) { S.rev = {}; save(); route(); }
    });
    v.addEventListener('keydown', (e) => {
      const q = e.target.closest && e.target.closest('.rv-q');
      if (q && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); q.click(); }
    });
    count();
    filter();
    offBadge($('#rvOff', v));
  }

  /* ---------- 📱 Szinkron: a haladás átvitele gép ⇄ telefon, szerver nélkül: az állapot tömörítve egy linkben / QR-kódban (js/qr.js).
     Összefésül, nem felülír: mindenből a jobbik / újabb marad, így oda-vissza is lehet küldeni. ---------- */
  const SITE = 'https://nagylevy.github.io/tuzvedelem/kornyezetvedelem/';
  const syncBase = () => (location.protocol === 'https:' ? location.origin + location.pathname : SITE);
  const toMin = (t) => Math.round((t || 0) / 60000);
  const forIn = (o, fn) => Object.keys(o || {}).forEach((k) => fn(k, o[k]));
  /* tömör formátum; lite = ami a QR-ba mindenképp beleférjen: kész leckék, jelölések, hibák, grind-szintek */
  const syncPack = (lite) => {
    const o = { v: 1, k: {}, r: S.rev, w: S.wrong, p: [S.pir.best, S.pir.n], z: S.zh, x: S.xp, b: S.best, c: S.coachN, pb: S.pb };
    forIn(S.kurzus, (k, u) => { o.k[k] = [toMin(u.d), u.ok, u.n]; });
    if (lite) { o.g = {}; forIn(S.g, (k, g) => { if (g) o.g[k] = g; }); return o; }
    o.s = {};
    o.st = {};
    o.d = S.days;
    new Set([...Object.keys(S.seen), ...Object.keys(S.srs), ...Object.keys(S.g)]).forEach((id) => {
      const a = S.seen[id] || {}, r = S.srs[id];
      o.s[id] = [a.ok || 0, a.bad || 0, a.last || 0, r ? r.b : -1, r ? toMin(r.due) : 0, S.g[id] || 0];
    });
    forIn(S.story, (k, t) => { o.st[k] = toMin(t); });
    return o;
  };
  const b64u = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb64u = (s) => { const b = atob(s.replace(/-/g, '+').replace(/_/g, '/')), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
  const pipeTo = async (u8, t) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(t)).arrayBuffer());
  /* 'z' + deflate-raw (ha a böngésző tudja), különben 'j' + sima JSON */
  const syncEncode = async (o) => {
    const u8 = new TextEncoder().encode(JSON.stringify(o));
    if ('CompressionStream' in window) { try { return 'z' + b64u(await pipeTo(u8, new CompressionStream('deflate-raw'))); } catch (e) { /* régi böngésző */ } }
    return 'j' + b64u(u8);
  };
  const syncDecode = async (code) => {
    const u8 = unb64u(code.slice(1));
    const raw = code[0] === 'z' ? await pipeTo(u8, new DecompressionStream('deflate-raw')) : code[0] === 'j' ? u8 : null;
    const o = raw && JSON.parse(new TextDecoder().decode(raw));
    if (!o || o.v !== 1) throw new Error('rossz kód');
    return o;
  };
  const syncMerge = (o) => {
    const mx = (a, b) => Math.max(a || 0, b || 0);
    forIn(o.k, (k, [d, ok, n]) => { if (!S.kurzus[k]) S.kurzus[k] = { d: d * 60000, ok, n }; });
    forIn(o.r, (k, r) => { S.rev[k] = r; });
    forIn(o.g, (k, g) => { S.g[k] = mx(S.g[k], g); });
    forIn(o.s, (id, [ok, bad, last, b, due, g]) => {
      const a = S.seen[id];
      if (!a) S.seen[id] = { ok, bad, last };
      else { a.ok = mx(a.ok, ok); a.bad = mx(a.bad, bad); }
      if (b >= 0 && (!S.srs[id] || due * 60000 > S.srs[id].due)) S.srs[id] = { b, due: due * 60000 };
      if (g) S.g[id] = mx(S.g[id], g);
    });
    forIn(o.pb, (k, p) => { S.pb[k] = mx(S.pb[k], p); });
    forIn(o.st, (k, t) => { S.story[k] = mx(S.story[k], t * 60000); });
    forIn(o.d, (k, n) => { S.days[k] = mx(S.days[k], n); });
    S.wrong = [...new Set(S.wrong.concat(o.w || []))].filter((id) => task(id));
    if (o.p) { S.pir.best = mx(S.pir.best, o.p[0]); S.pir.n = mx(S.pir.n, o.p[1]); }
    const zk = new Set(S.zh.map((z) => z.d + '|' + z.p));
    (o.z || []).forEach((z) => { if (!zk.has(z.d + '|' + z.p)) S.zh.push(z); });
    S.xp = mx(S.xp, o.x);
    S.best = mx(S.best, o.b);
    S.coachN = mx(S.coachN, o.c);
    save();
  };
  const syncSum = (o) => [
    [Object.keys(o.k || {}).length, 'kész lecke'],
    [Object.keys(o.r || {}).length, '✓ / ↺ jelölés'],
    [(o.w || []).length, 'hiba'],
    [Object.keys(o.s || o.g || {}).length, o.s ? 'feladat haladása' : 'grind-szint'],
    [o.x || 0, 'XP'],
  ];
  const sumHTML = (rows) => `<div class="sy-sum">${rows.map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join('')}</div>`;
  const copyText = async (t) => {
    try { await navigator.clipboard.writeText(t); return true; } catch (e) { /* régi böngésző / file:// */ }
    const ta = document.createElement('textarea');
    ta.value = t;
    ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { /* nem megy */ }
    ta.remove();
    return ok;
  };

  function viewSync(code) {
    if (code && code !== 'ok') return viewSyncIn(code);
    const v = mount(`<div class="wrap sy">
      <section class="hero sy-hero"><p class="eyebrow">📱 Szinkron · gép ⇄ telefon, szerver nélkül</p>
        <h1 class="h-hero word-rise">Vidd át a <span class="grad-text">haladásod.</span></h1>
        <p class="lead reveal">Olvasd be a kódot a <b>telefon kamerájával</b>: megnyílik az oldal, és egy koppintással <b>összefésüli</b> a haladásodat. Semmi nem vész el, mindenből a jobbik marad, így vissza is küldheted.</p></section>
      <div class="sy-grid">
        <div class="card sy-card reveal"><h3 class="h-card">① Olvasd be a telefonnal</h3><div class="sy-qr" id="syQr" role="button" tabindex="0" aria-label="QR-kód nagyítása"><p class="muted">Készül…</p></div><p class="muted sy-cap" id="syCap"></p></div>
        <div class="card sy-card reveal"><h3 class="h-card">② Ez megy át</h3><div id="sySum">${sumHTML(syncSum(syncPack(false)))}</div>
          <div class="btn-row sy-btns"><button class="btn" id="syCopy" disabled>🔗 Link másolása</button>${navigator.share ? '<button class="btn alt" id="syShare" disabled>📤 Megosztás</button>' : ''}</div>
          <p class="sy-note"><b>Telefonról vissza a gépre:</b> a telefonon nyisd meg ezt az oldalt, nyomd meg a ${navigator.share ? '📤 Megosztást' : '🔗 Link másolását'}, küldd el magadnak (Messenger, e-mail), és a gépen nyisd meg a linket.</p>
          <p class="sy-note">⚠️ Abban a böngészőben nyisd meg, amiben tanulni szoktál: a haladás böngészőnként külön tárolódik.</p></div>
      </div>
      <details class="card sy-paste reveal"><summary>📋 Van egy linked vagy kódod? Illeszd be ide</summary>
        <textarea id="syIn" rows="3" placeholder="https://…#/sync/z…" spellcheck="false"></textarea><div class="btn-row"><button class="btn" id="syGo">📥 Átvétel</button></div></details>
    </div>`);
    let url = '';
    (async () => {
      const base = syncBase() + '#/sync/';
      url = base + (await syncEncode(syncPack(false)));
      let qr = window.QR ? QR.svg(url) : null, lite = false;
      if (!qr && window.QR) { lite = true; qr = QR.svg(base + (await syncEncode(syncPack(true)))); }
      if (!v.isConnected) return;
      $('#syQr', v).innerHTML = qr || '<p class="muted">Ehhez túl sok a haladásod: küldd át a linkkel.</p>';
      $('#syCap', v).textContent = lite ? 'A kódba a lényeg fért: kész leckék, ✓ / ↺ jelölések, hibák, grind-szintek. A teljes haladáshoz (az ismétlések időzítése is) küldd át a linket.' : qr ? 'Koppints rá a nagyításhoz. Ha nem olvassa be: küldd át a linket.' : '';
      $$('#syCopy, #syShare', v).forEach((b) => { b.disabled = false; b.dataset.url = url; });
    })();
    const zoom = () => { const q = $('#syQr', v); if (q.querySelector('svg')) q.classList.toggle('big'); };
    v.addEventListener('click', async (e) => {
      if (e.target.closest('#syQr')) zoom();
      else if (e.target.closest('#syCopy')) FX.toast((await copyText(url)) ? '🔗 A link a vágólapon: küldd el magadnak' : 'Nem sikerült másolni');
      else if (e.target.closest('#syShare')) { try { await navigator.share({ title: 'Környezetvédelem ZH — haladás', url }); } catch (er) { /* bezárta */ } }
      else if (e.target.closest('#syGo')) {
        const m = ($('#syIn', v).value || '').trim().match(/(?:#\/sync\/)?([zj][A-Za-z0-9_-]{8,})\s*$/);
        if (m) location.hash = '#/sync/' + m[1];
        else FX.toast('Ez nem szinkron-link');
      }
    });
    const onKey = (e) => {
      const q = $('#syQr', v);
      if (e.key === 'Escape' && q.classList.contains('big')) q.classList.remove('big');
      else if ((e.key === 'Enter' || e.key === ' ') && e.target === q) { e.preventDefault(); zoom(); }
    };
    document.addEventListener('keydown', onKey);
    cleanup = () => document.removeEventListener('keydown', onKey);
  }

  /* #/sync/<kód> — a telefon (vagy a gép) itt veszi át a másik eszköz haladását */
  function viewSyncIn(code) {
    const v = mount(`<div class="wrap sy"><section class="hero sy-hero"><p class="eyebrow">📱 Szinkron</p>
      <h1 class="h-hero">📥 Haladás <span class="grad-text">érkezett.</span></h1><div id="syBody"><p class="lead">Kicsomagolás…</p></div></section></div>`);
    const body = (h) => { if (v.isConnected) $('#syBody', v).innerHTML = h; };
    syncDecode(code).then((o) => {
      const inc = syncSum(o), here = syncSum(syncPack(false));
      body(`<p class="lead">Ez jött a másik eszközről. <b>Összefésülöm</b> az itteni haladásoddal: semmi nem vész el, mindenből a jobbik marad.</p>
        <div class="sy-cmp"><div><h3>Érkezik</h3>${sumHTML(inc)}</div><div><h3>Itt most</h3>${sumHTML(here)}</div></div>
        <div class="btn-row"><button class="btn big-go" id="syMerge">✅ Összefésülés</button><a class="btn alt" href="#/">Mégse</a></div>`);
      const b = $('#syMerge', v);
      if (b) b.addEventListener('click', () => {
        syncMerge(o);
        history.replaceState(null, '', location.pathname + location.search + '#/sync/ok');
        FX.toast('✅ Átvéve');
        body(`<p class="lead"><b>✅ Kész!</b> Most itt ennyi van:</p>${sumHTML(syncSum(syncPack(false)))}
          <div class="btn-row"><a class="btn big-go" href="#/atnezes">🚆 Átnézés</a><a class="btn alt" href="#/kurzus">🎓 Kurzus</a><a class="btn alt" href="#/most">▶ Most</a></div>`);
      });
    }).catch(() => body('<p class="lead">Ezt a kódot nem tudom kiolvasni: csonka a link, vagy túl régi a böngésző. Kérj újat: a másik eszközön nyisd meg a 📱 Szinkront.</p><div class="btn-row"><a class="btn" href="#/sync">📱 Szinkron</a></div>'));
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
    if (!z.past && z.days === 0 && z.h < 2) return { href: '#/atnezes', ic: '🚆', c: '#64d2ff', title: 'Utolsó átnézés: a ZH-kérdések', why: 'Már csak pár óra: most ne tanulj újat. Pörgesd át a kérdéseket a válaszokkal (net nélkül is megy), a piramissal kezdve.', perc: 20 };
    if (S.pir.best < 7 && T.hulladek) return { href: '#/piramis', ic: '🔺', c: '#30d158', title: 'Hulladék-piramis: 7 pont egy rajzért', why: 'A tanár szerint „kapásból 7 pont” — a ZH legolcsóbb pontjai. Építsd fel hibátlanul.', perc: 3 };
    const due = dueIds(), urgent = due.filter((id) => S.srs[id].b <= 1).length;
    if (urgent >= 4 || due.length >= 12) return { href: '#/feladat?mode=most', ic: '🔁', c: '#ff375f', title: `Ismétlés: ${Math.min(Math.max(due.length, 10), 12)} feladat`, why: 'Ezeket most kezded elfelejteni — ilyenkor a legolcsóbb visszahozni őket.', perc: 5 };
    const kc = kurHas() ? kurNext() : -1;
    if (kc >= 0) { const u = kLec(kc); return { href: '#/kurzus/' + kc, ic: u.ico, c: (KT[kc] || {}).c || '#bf5af2', title: `${KUT === 'mind' ? 'Kurzus' : 'Kettes-út'}: ${u.cim}`, why: `Animált videó felolvasással, magyarázat, aztán rövid kérdések, amíg megy. ${kurN()} / ${kOrder().length} lecke kész.`, perc: u.perc }; }
    const fresh = (!STRICT || !kurHas()) && TEMAK.slice().sort((a, b) => b.w - a.w || a.no - b.no).find((t) => L[t.id] && t.w >= 2 && !storyDone(t.id));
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
        ${kurHas() ? '<a class="chip" href="#/kurzus">🎓 Kurzus</a>' : ''}<a class="chip" href="#/atnezes">🚆 Átnézés</a><a class="chip" href="#/sync">📱 Szinkron</a>${STRICT ? '<a class="chip" href="#/grind?k=all">🔥 Tanár-grind</a>' : '<a class="chip" href="#/grind?zh=1">🎯 Grind</a>'}<a class="chip" href="#/piramis">🔺 Piramis</a><a class="chip" href="#/parbaj">⚔️ Párbaj</a><a class="chip" href="#/villam">⚡ Igaz/hamis</a><a class="chip" href="#/feladat?tip=fel&zh=1">✍️ Felsorolások</a><a class="chip" href="#/feladat?mode=most">🔁 Ismétlés (${due})</a><a class="chip" href="#/osszefoglalo">📄 Összefoglaló</a><a class="chip" href="#/zh">⏱️ ZH-szimuláció</a></div>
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
      ${kurHas() ? tile('#/kurzus', '🎓', '#bf5af2', KUT === 'mind' ? 'ZH-kurzus' : 'ZH-kurzus: Kettes-út', `${KUT === 'mind' ? `Mind a ${KAJAK.length} dolog, amit a tanár mondott` : `A legbiztosabb pontok ${KETTES.length} rövid leckében`}: animált videó felolvasással, magyarázat, aztán rövid kérdések, amíg megy.`, `${kurN()} / ${kOrder().length} lecke kész`) : ''}
      ${tile('#/atnezes', '🚆', '#64d2ff', 'Átnézés (vonatra)', 'A ZH-kérdések kérdés → válasz kártyákon: gondold végig, koppints, jelöld. Egyszer megnyitva net nélkül is megy.', `${Object.keys(S.rev).length} jelölve`)}
      ${tile('#/sync', '📱', '#5ac8fa', 'Szinkron gép ⇄ telefon', 'QR-kóddal vagy linkkel átviszi a haladásodat a másik eszközre. Összefésül, nem felülír.', 'QR')}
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

  /* offline: a sw.js eltárolja az oldalt (hang nélkül), így vonaton is megnyílik. file:// és http alatt nem kell. */
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { /* nincs offline */ });

  window.addEventListener('hashchange', route);
  route();
})();
