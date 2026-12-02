# Adatséma — Környezetvédelem ZH-gyakorló

Egy téma = egy fájl: `oldal/data/temak/<NN>-<id>.js`. Sima `<script>`, build nincs. A fájl egyetlen hívás:

```js
KV.add({
  tema:    { ... },      // 1 db
  lecke:   { ... },      // 1 db
  anim:    [ ... ],      // 1–4 animált ábra
  parbaj:  [ ... ],      // összekeverhető párok (A / B / mindkettő / egyik sem)
  feladat: [ ... ]       // a feladatbank (a ZH feladattípusai)
});
```

JS-string szabályok: egyszeres idézőjel `'…'`, a szövegben lévő aposztrófot kerüld (használj „…” magyar idézőjelet). HTML csak ahol jelölve (`html`, `egyMondat`, `c`, `csapdak`): `<b>`, `<i>`, `<ul><li>`, `<br>`. Minden más mező SIMA SZÖVEG (nem HTML, a motor escape-eli). `node --check` hibátlan legyen.

## A tanár ZH-ja (hangfelvétel alapján) — ehhez igazodik minden
- 60 pont. Feladattípusok: **igaz–hamis**, **párosítás** (köztük: „melyikre igaz: A, B, mindkettő, egyik sem”), **felsorolás** (5 elem = 5 pont; vagy 4 jó + 1 kakukktojás), **fogalom saját szavakkal**, **rajzolás: hulladék-piramis (7 pont)**.
- A tanár által kiemelt dolgok listája: `D:\Kornyvedelem\_munka\ZH-iranytu.md` — **ezt olvasd el először**. Ami ott szerepel, az `zh: '[pp:mm]'` jelölést kap (a felvétel időbélyege), és ezekből legyen a legtöbb feladat, több formában is.
- Amit a tanár szerint NEM kérdez (kémiai részletek, eljárások, egyéb egyezmények, SDG-nevek), abból legfeljebb 1-2 könnyű igaz-hamis legyen, vagy semmi.

## Forrás-szabály (szigorú)
- **Csak a diák tartalma.** Forrás: a téma jegyzete `D:\Kornyvedelem\_munka\jegyzet\*.md` (oldalszámokkal), kétség esetén a diák szövege `D:\Kornyvedelem\_munka\szoveg_utf8\*.txt` vagy az eredeti PDF (Read, pages). Az ajánlott irodalom (A_kornyezetvedelem_alapjai_2012.pdf stb.) csak kiegészítés, ne onnan dolgozz.
- Minden feladatnak legyen `f: 'o. 12'` (forrásoldal; pptx-nél `'dia 12'`).
- Saját hasonlat/magyarázat megengedett a megértéshez, de tényt ne találj ki. Ha a dián ellentmondás van, a magyarázatban jelezd.
- Nyelv: magyar, egyszerű, rövid mondatok, laikusnak érthető, de pontos. A felhasználó ADHD-s: rövid adagok.

## tema
```js
tema: { id: 'hulladek', no: 10, title: 'Hulladékgazdálkodás', short: 'Hulladék', g: '♻️', c: '#30d158',
        lead: 'Egy rövid mondat: miről szól a téma.',
        w: 3,                     // ZH-súly 0–3 (a tanár mennyit beszélt róla): ezt a vezérlő adja meg a feladatleírásban
        tanar: [                  // „🎯 A tanár szerint” — a ZH-iranytu.md idevágó sorai, a te szavaiddal, rövid
          { ts: '45:43', s: 'A hulladék-piramist le kell rajzolni helyes sorrendben — 7 pont.' }
        ] }
```

## lecke (mint a Jog-oldalon)
```js
lecke: { id: 'hulladek', perc: 8,
  egyMondat: 'Az egész téma egy mondatban (HTML, <b> kiemelés).',
  kartyak: [ { k: 'címke', cim: 'Kártya címe', html: '<ul><li>…</li></ul>', hasonlat: 'opcionális, egy mondat', zh: '45:43' } ],
  szamok:  [ { v: '2012', l: 'CLXXXV. törvény a hulladékról' } ],   // v rövid (szám/évszám elöl), l lehet HTML
  csapdak: [ 'Tipikus beugrató, HTML' ],
  mini:    [ 'hu-ih01', 'hu-fel02', 'hu-kk01' ]                       // 3 feladat-id a lecke végi mini-kvízhez
}
```
- 8–16 kártya, a dia sorrendjében. A ZH-ra kiemelt fogalmak kártyája kapjon `zh` mezőt. Definíciót a dia szövegéhez közel írj.

## anim (animált ábra a leckében; ugyanaz, mint a Jog-oldalon)
```js
{ cim: 'A hulladék-hierarchia', tipus: 'piramis' | 'lanc' | 'nyil', intro: 'opcionális',
  lepesek: [ { t: 'Felirat', s: 'kis alcím', c: 'Narráció HTML-lel (ezt olvassa a néző).' } ] }
```
- `piramis`: fentről lefelé szélesedik (az első lépés a csúcs). `lanc`: számozott folyamat. `nyil`: `{from, via, t, s, c}`.

## parbaj (összekeverhető pár — a tanár „betétdíj vs. termékdíj” feladata)
```js
{ id: 'hu-pb01', t: 'hulladek', a: ['Újrahasználat', 'ugyanarra a célra újra használjuk, feldolgozás nélkül'],
                                b: ['Újrahasznosítás', 'anyagát feldolgozzuk, új termék lesz belőle'],
  s: [ ['Az üveges üdítőt kimosva újra megtöltik.', 'a', 'miért (1 mondat)'],
       ['Mindkettő a lerakásnál kívánatosabb.', 'm', '…'],    // m = mindkettőre igaz
       ['Ez a hulladék ártalmatlanítása.', 'n', '…'] ],      // n = egyikre sem
  zh: '22:33' }
```
- 6–10 állítás páronként; legyen köztük `m` és `n` is, ha értelmes.

## feladat — a feladatbank. Közös mezők: `{ id, t, tip, f, zh? }`
`id` formája: `<téma-előtag>-<tip><nn>` (pl. `hu-ih07`). Előtagok: alap `al`, glob `gl`, levego `le`, viz `vi`, talaj `ta`, zaj `za`, biodiv `bi`, szab `sz`, kozl `ko`, hulladek `hu`.

### `ih` — igaz vagy hamis
```js
{ id: 'hu-ih01', t: 'hulladek', tip: 'ih', q: 'A hulladéklerakás a hulladék-hierarchia legkevésbé kívánatos szintje.', a: true,
  x: 'Magyarázat 1–2 mondat. Hamis állításnál: mi a helyes.', f: 'o. 46', zh: '46:00' }
```
- A hamis állítás legyen tipikus beugrató (felcserélt évszám, felcserélt fogalom, rossz sorrend), ne nevetséges. Kb. fele-fele igaz/hamis.

### `fel` — felsorolás („Soroljon fel 5 …”), automatikus javítással
```js
{ id: 'hu-fel01', t: 'hulladek', tip: 'fel', q: 'Soroljon fel 3 hasznosítási módot!', n: 3,
  lista: [ { v: 'Komposztálás', k: ['komposzt'] },
           { v: 'Biogáz-előállítás', k: ['biogáz'] },
           { v: 'Energetikai hasznosítás (égetés)', k: ['energet', 'éget'] } ],
  x: 'opcionális', f: 'o. 88', zh: '51:14' }
```
- `lista`: a dián szereplő TELJES lista (ebből „válogathat” a diák). `n`: ahányat kérni kell (a tanár szerint jellemzően 3 vagy 5).
- `k`: kulcsszó-töredékek KISBETŰVEL, ékezettel; a motor ékezet nélkül is egyeztet, és ha a beírt szöveg bármelyik töredéket tartalmazza, elfogadja. Legyenek elég megengedők (szótő!), de ne fedjék át egymást két listaelem között.

### `kk` — kakukktojás (4 jó + 1 nem odaillő)
```js
{ id: 'gl-kk01', t: 'glob', tip: 'kk', q: 'Melyik NEM tartozik az ökológiai lábnyom 5 kulcsterülete közé?',
  o: ['…', '…', '…', '…', '…'], a: 3, x: 'Miért az a kakukktojás.', f: 'o. 40', zh: '05:28' }
```
- `a` = a kakukktojás indexe az `o`-ban (a motor keveri az opciókat). A kakukktojás legyen hihető.

### `fog` — fogalom saját szavakkal (önértékelés + kulcsszavak)
```js
{ id: 'al-fog01', t: 'alap', tip: 'fog', q: 'Mit jelent a környezetszennyezés?',
  v: 'Mintaválasz: a dia definíciója, 1–3 mondat.',
  k: [ ['határérték', 'határ'], ['kibocsát'], ['anyag', 'energia'] ],   // kulcsgondolatok: mindegyik egy töredék-lista; ezt keresi a motor a válaszban
  x: 'opcionális: mire figyelj, mit szoktak kihagyni', f: 'o. 15', zh: '02:41' }
```
- 2–5 kulcsgondolat; mindegyik töredék-lista kisbetűs, ékezetes, szótő.

### `par` — párosítás (4–6 pár)
```js
{ id: 'le-par01', t: 'levego', tip: 'par', q: 'Párosítsa a légköri réteget a jellemzőjével!',
  p: [ ['Troposzféra', 'átlagosan kb. 11 km-ig tart, itt zajlik az időjárás'],
       ['Sztratoszféra', '…'], ['Mezoszféra', '…'], ['Termoszféra', '…'] ],
  f: 'o. 8', zh: '07:55' }
```
- A jobb oldali szövegek egyértelműen csak egy bal elemhez illjenek. A motor keveri a jobb oldalt.

### `sor` — sorrend (pl. hulladék-piramis, folyamatlépések)
```js
{ id: 'hu-sor01', t: 'hulladek', tip: 'sor', q: 'Állítsa sorba a hulladék-hierarchiát a legkívánatosabbtól!',
  o: ['Megelőzés', 'Újrahasználatra előkészítés', 'Újrahasznosítás', 'Egyéb hasznosítás (pl. energetikai)', 'Ártalmatlanítás (lerakás)'],
  x: 'opcionális', f: 'o. 45', zh: '45:43' }
```
- `o` a HELYES sorrendben. Csak ott használd, ahol a dián valódi sorrend van.

## Mennyiség (a feladatleírás téma szerint pontosít)
- `w: 3` téma: ~40 ih, ~12 fel, ~6 kk, ~12 fog, ~6 par, 2–3 sor, 6–8 parbaj, 3–4 anim.
- `w: 2` téma: ~30 ih, ~8 fel, ~4 kk, ~8 fog, ~4 par, 4–6 parbaj, 2–3 anim.
- `w: 1` téma: ~20 ih, ~5 fel, ~3 kk, ~5 fog, ~2 par, 3–4 parbaj, 1–2 anim.
- Inkább kevesebb, de hibátlan. Ne legyen két feladat ugyanarról ugyanabban a formában.

## Ellenőrzés a végén
```
node --check "D:\Kornyvedelem\oldal\data\temak\<fájl>.js"
node "D:\Kornyvedelem\oldal\tools\check.js"
```
(a check.js megnézi: egyedi id-k, kötelező mezők, `kk.a` és `par`/`sor` érvényes, `mini` id-k léteznek, nincs HTML a sima szöveges mezőkben). A node elérhető a PATH-on.
