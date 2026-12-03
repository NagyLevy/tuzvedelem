# Claude-nak — Környezetvédelem ZH-gyakorló (átadás)

Statikus oldal, build nélkül: `index.html` dupla kattintással (file://) is fut. Klasszikus `<script>`-ek, `?v=N` cache-busting — **ha bármit módosítasz, emeld a `?v=` számot az index.html-ben mindenhol.**

## A kurzus és a ZH
- Környezetvédelem, AJNB_KMTM002, Dr. Schmeller Dalma (SZE). A felhasználó a **csütörtöki csoport**: ZH **2026-12-03 17:20** (`ZH_AT` az app.js-ben).
- 60 pont, ponthatárok: 31 (2), 39 (3), 47 (4), 54 (5) — `CUTS`. Max. 12 pluszpont.
- Forrás-prioritás: **1. a tanár hangfelvétele** (mi lesz a ZH-ban) → `D:\Kornyvedelem\_munka\ZH-iranytu.md`; **2. a diasorok** (számozott PDF-ek + `06_A biodiverzitás védelme.pptx`) → jegyzetek: `_munka\jegyzet\*.md`, nyers szöveg: `_munka\szoveg_utf8\*.txt`; 3. a 4 számozatlan könyv-PDF csak kiegészítés.
- **Második forrás (a felvétellel egyenrangú):** a csütörtöki csoport saját 11.26-i órai ZH-listája (`D:\Környezetvédelem-2026.11.26.txt`, osztálycsoportból). Szabály belőle: évszámot nem kérdez, csak 1972-t (Stockholm).
- Osztálycsoportos válaszsor (`D:\Kornyezetvedelem_ZH_valaszok.docx`): nagyjából egyezik a diákkal, DE a hulladék-piramisa 5 szintes (EU) — a tanár diáján (o. 67) 7 szint van. A hulladékos része „általános tudásból” készült. Nem forrás, csak összevetésre.
- A ZH feladattípusai (a tanár szerint): igaz–hamis, párosítás (köztük „A / B / mindkettő / egyik sem”, pl. betétdíj vs. termékdíj), felsorolás (5 elem = 5 pont; 4 jó + 1 kakukktojás), fogalom saját szavakkal, **hulladék-piramis rajza = 7 pont**.

## Fájlok
```
index.html            nav: Áttekintés / ▶ Most / 🎓 Kurzus / Gyakorlás / 🚆 Átnézés (a 🎯 Tanár a gyakorlás-csempéről és a láblécből); fejlécben ZH-visszaszámláló
sw.js                 service worker (csak https-en regisztrál): az index.html összes src/href fájlja offline, a hang/ nem. Tár neve `kv-vN` — a ?v=-vel együtt emeld!
css/kv.css            a Jog-oldal dizájnja zöld–türkiz–kék színekkel; a végén a KV-specifikus részek (feladatmotor, piramis, ZH-sim)
data/kv.js            window.KV gyűjtő: KV.add({tema, lecke, anim, parbaj, feladat})
data/temak/NN-id.js   10 téma, egy fájl = egy KV.add(...) — séma: ADAT-SEMA.md
js/qr.js              saját QR-kód készítő (függőség nélkül; bájt mód, L/M, 1–40. verzió): QR.svg(szöveg). Független Python-dekóderrel ellenőrizve
js/fx.js              animációs segédek (reveal, words, ring, toast, confetti) — a Jog-oldalból
js/feladat.js         window.KVF feladatmotor: ih, kk, fel, fog, par, sor, abmn — mount(el, f, o) → ctl
js/app.js             router + minden nézet
data/kajak.js         KV.kajak: „csak amit kajak mondott” — 69 tétel {ts?, l?:1, s, m, ids, href?}; ts = felvétel, l = 11.26-i lista,
                      ids = a tétel összes feladata (296), m = a MAG (tételenként 1–2, összesen 85)
tools/check.js        adat-ellenőrző: `node tools/check.js` (0 hiba kell; a kajak.js id-it és m ⊆ ids-t, a kurzust és a hangok frissességét is nézi)
ADAT-SEMA.md          a tartalom-fájlok sémája (a tartalom-ügynököknek írva)
data/kurzus/A–E.js    ZH-kurzus: KV.lec({key, cim, ico, perc, video:[jelenetek], egy, reszek, hasonlat, horog, zh, csapdak}) — kajak-tételenként
                      egy lecke, kulcs = a tétel ids[0]-ja. Séma, jelenettípusok, írási szabályok: KURZUS-SEMA.md
css/kurzus.css        a kurzus térképe, leckeoldala és a „videó”-lejátszó (container query: cqmin)
css/atnez.css         a 🚆 Átnézés oldal (kérdés → válasz kártyák)
data/hang.js          KV.hang = {lecke: {v: [[hash, mp, [szó-kezdőidők]]…], x: [[hash, mp]…]}} — GENERÁLT (tools/hang.py)
hang/<lecke>/v<n>.mp3 a videó-jelenetek felolvasása, x<n>.mp3 a magyarázat-részeké (Noémi, edge-tts, +5%)
tools/hang-dump.js    a felolvasandó szövegek JSON-ban; tools/hang.py legyártja a hiányzó / elavult (hash) klipeket
```
Témák és id-előtagok: alap `al`, glob `gl`, levego `le`, viz `vi`, talaj `ta`, zaj `za`, biodiv `bi`, szab `sz`, kozl `ko`, hulladek `hu`. `w` = ZH-súly 0–3 (a tanár mennyit beszélt róla), `zh: 'pp:mm'` = a felvétel időbélyege, ahol a tanár ezt említette (🎯).

## Mennyit kérdez? (app.js eleje: LEVEL)
localStorage `kv.mind`: nincs = **⚡ mag** (alapból, `m`-ek, 85), `'lista'` = **📋 a teljes lista** (`ids`, 296), `'1'` = **📚 minden** (886). A `BANK`/`PARBAJ` már a szűrt halmaz, így minden nézet automatikusan követi; `BY_ID`/`PB` a teljes, hogy a `task(id)` mindig működjön. Szigorú módban a lista időbélyeg nélküli feladatai `zh: '📝'`-t kapnak (mind „kiemelt”). A ZH-szimuláció szigorú módban is a teljes listából húz (`EXAM`), a mag háromszoros eséllyel — a magból nem jönne ki 60 pont. Kapcsoló: `modeSwitch()` (kezdőlap, gyakorlás, tanár), `[data-kmode]` kattintás → localStorage + reload.

## Nézetek (hash-router, app.js)
- `#/` kezdőlap (ZH-formátum, ponthatárok, témák súllyal), `#/most` edző (következő legjobb lépés: utolsó 2 órában összefoglaló → piramis, ha még nem 7/7 → esedékes ismétlés → nagy súlyú, még nem látott lecke fókusz módban → leggyengébb téma váltakozó formában → ZH-sim).
- `#/tanar` a `KV.kajak` tételei a tanár sorrendjében (🎙️ / 📝 / mindkettő), soronként `#/feladat?k=<i>` (a módnak megfelelő feladatok), `&x=1` = a tétel összes feladata, `#/feladat?k=all` = végig sorban. NEM-lista + figyelmeztetés a válaszsor 5 szintes piramisáról (`PIR_WARN`, a piramis-oldalon is). A régi `#/feladat?t=..&ts=..` (±45 mp) is működik.
- `#/kurzus` **ZH-kurzus**: alapból a **Kettes-út** (`KETTES` az app.js-ben: 21 kajak-index fontossági sorrendben, a kettes 31 pontjához — a felhasználónak a kettes is elég, csak ne kelljen vizsgáznia), kapcsolóval (`kv.kut = 'mind'`) mind a 69 lecke fejezetenként. `kOrder()` adja az aktuális sorrendet; `kurNext(after)` a következő kész-nem-lévő lecke ebben a sorrendben. `#/kurzus/<kajak-index>` egy lecke: ① videó (`kPlayer`: animált jelenetek, karaoke-felirat, előre legyártott Noémi-hang, ha nincs vagy elavult → böngésző-felolvasó; `kv.khang` = hang be/ki, külön a feladatok `kv.tts`-étől) → ② magyarázat (🔊 részenként) → ③ rövid kérdések grind-szerűen (`kurPool`), a végén `S.kurzus[key] = {d, ok, n}` + 30 XP. Ha egy lecke `say`/`reszek` szövegét módosítod: `node tools/hang-dump.js > ki.json && python tools/hang.py ki.json` (csak a változottat gyártja újra).
- `#/atnezes` **🚆 Átnézés (vonatra)**: a ZH-kérdések kérdés → válasz kártyákon, a `kOrder()` sorrendjében (Kettes-út / mind, ugyanaz a `kv.kut`). Tételenként a mag (`m`) feladatai, „Bővebben” (`kv.rvx`) = a tétel összes (`ids`), plusz a lecke `zh.kerdes`/`zh.valasz`-a „🎓 Kifejtve” kártyán (ha nem egyezik egy feladat kérdésével) a `horog`-gal és a `csapdak`-kal. A válasz előtt a választható elemek látszanak (`revQ`: kakukktojás opciói, párosítás bal oldala, sorrend ábécérendben, párbaj állításai). ✓ Tudtam / ↺ Még nem → `S.rev[id]` + `record()` (a ↺ a Hibáimba kerül); szűrő `kv.rvf`, „válaszok kinyitva” `kv.rvo`. Az utolsó 2 órában az edző ide küld.
- `#/sync` **📱 Szinkron gép ⇄ telefon** (fejlécben a telefon-ikon): szerver nincs, az állapot tömörítve (`syncPack` tömör JSON → deflate-raw → base64url, előtag `z`; ha nincs CompressionStream: `j` + sima JSON) a linkben: `<élő oldal>#/sync/<kód>`. A gépen QR-kód (ha a teljes nem fér bele, a QR-ba a `lite` változat: kész leckék, jelölések, hibák, grind-szintek; a link mindig a teljes), link másolása / megosztás, beillesztő mező. `#/sync/<kód>` = átvétel: `syncMerge` összefésül (max / unió / újabb ismétlés-időpont, a jelöléseknél az érkező nyer), utána a hash `#/sync/ok` lesz. A `syncPack` formátumán (v: 1) ne változtass visszafelé nem kompatibilisen.
- `#/leckek`, `#/lecke/:id` (lényeg, 🎯 tanár-blokk, animált ábrák, kártyák, számok, csapdák, feladat-chipek típusonként, mini-kvíz), `#/sztori/:id` fókusz mód, `#/puska/:id` minden megoldás típusonként (nyomtatható).
- `#/grind?k=all` **Tanár-grind**: a `KV.kajak` tételei a tanár sorrendjében (nem `weave`), a kártyán a tétel szövege (`.kctx`); egy tétel kipipálva, ha minden (módnak megfelelő) feladata `S.g >= 2` (`kDone`) — ilyenkor toast. Kezdőkép: kipipálós lista témánként (`kGroups()`), `#/grind?k=<i>&go=1` = csak egy tétel, a végén „Következő dolog ▶”. Szigorú módban ez az első gyakorlás-csempe, és az edző is ezt ajánlja (a piramis és az esedékes ismétlés után).
- `#/gyakorlas` menü; `#/feladat?t=&tip=&zh=1&n=&mode=hibak|most` feladatsor azonnali visszajelzéssel; `#/grind?zh=1&t=` darálás (2× egymás után jó = megy), 60-pontos becsléssel.
- `#/zh` ZH-szimuláció: piramis (7) + 4 felsorolás + 2 párosítás + 1 „melyikre igaz” + 3 fogalom (2-2 p) + 2 kakukktojás + igaz–hamis 60 pontig. Témák `w` szerint, a 🎯 háromszoros eséllyel. Javítás a végén: fogalomnál önértékelés, felsorolásnál „Ez is jó volt”. Az eredmény `S.zh`-ba mentődik.
- `#/piramis` hulladék-piramis (11. ea., o. 67 képe alapján: SZABÁLYOS piramis, fent a megelőzés): Nézd meg / Építsd fel / Mi hiányzik? / Papíron. `PIR` és `PIR_SZAK` konstans az app.js-ben.
- `#/parbaj`, `#/parbaj/:id` (← A, → B, ↑ mindkettő, ↓ egyik sem), `#/villam` igaz–hamis swipe, `#/kartya` villámkártyák, `#/szamok` számok + idővonal, `#/osszefoglalo` egyoldalas átnézés (nyomtatható).

## Feladatmotor (js/feladat.js)
`KVF.mount(el, f, { exam, st, noFocus, ready(bool), auto(), submit(), regrade(r) })` → `{ grade(), result(), show(r, 'gyak'|'ertekel'), key(e) }`. `st` állapot visszaadható (ZH-sim navigáció). Pontozás: ih/kk 1, fel n, fog 2 (kulcsszó-arány ≥ .75 → 2, ≥ .4 → 1, önértékeléssel felülírható), par párok száma, sor elemek száma, abmn állítások száma. Ékezet- és kisbetű-független egyeztetés (`clean`, az alsó indexes számjegyeket is átírja: CO₂ → co2). Felsorolásnál egy elem jó, ha (1) bármelyik `k` kulcsszó benne van a beírt szövegben, vagy (2) a legalább 5 betűs beírás része a `v`-nek, vagy (3) pontosan a `v` zárójeles rövidítése (pl. „CO”, „NOx”). A lista sorrendjében keres, és egy elemet csak egyszer számol: ha egy kulcsszó egy korábbi elem szövegébe is beleillik, a check.js figyelmeztet.

## Haladás
localStorage `kv.v1` (`seen`, `wrong`, `srs`, `g` grind-szintek, `pb` párbaj %, `pir` piramis legjobb, `zh` szimuláció-eredmények, `kurzus` kész leckék, `xp`, `days`), `kv.tts`, `kv.theme`, `kv.kut` (kurzus-út), `kv.khang` (kurzus-hang), `kv.rvx` / `kv.rvo` / `kv.rvf` (átnézés: bővebben / kinyitva / szűrő); `S.rev` az átnézés jelölései. SRS: rossz → 2 perc, jó → 10 p, 1 ó, 5 ó, 1 nap, 3 nap.

## Ellenőrzés módosítás után
```
node --check js/app.js && node --check js/feladat.js && node tools/check.js
```
Böngészőben: konzol hiba nélkül, mobil (375 px) és sötét mód is.
