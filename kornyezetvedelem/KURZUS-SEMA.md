# ZH-kurzus: a leckék adatformátuma és írási szabályai

A kurzus (`#/kurzus`) a tanár listájának (data/kajak.js, 69 tétel) minden tételéhez egy leckét ad. Egy lecke három lépésből áll:

1. **Videó**: animált jelenetek felirattal és felolvasással (Web Speech, magyar hang). A jelenetet a lejátszó animálja, a tartalmat te adod.
2. **Magyarázat**: részletes, de könnyen emészthető szöveg kártyákon, hasonlattal, emlékeztetővel, csapdákkal és egy ZH-mintakérdéssel.
3. **Kérdések**: a tétel feladatai a feladatbankból. Ezeket NEM te írod, a lejátszó magától hozza.

A leckék a `data/kurzus/*.js` fájlokban vannak, fájlonként több `KV.lec({...})` hívással. Ellenőrzés: `node tools/check.js` (a végén „kurzus N / 69 lecke … 0 hiba” sornak kell lennie).

## Egy lecke

```js
KV.lec({
  key: 'al-ih01',      // a kajak-tétel ELSŐ id-je (a bemenetben „key: '…'”)
  cim: 'Stockholm, 1972: a nagy fordulat', // max ~40 karakter, figyelemfelkeltő
  ico: '🌍',            // egy emoji (zászló-emojit NE: Windowson betűkként jelenik meg)
  perc: 4,             // becsült idő percben (1–15)
  egy: '…',            // A LÉNYEG EGY MONDATBAN (<b>, <i> lehet)
  video: [ /* 6–10 jelenet, lásd lent */ ],
  reszek: [ { h: 'Cím', html: '<p>…</p><ul><li>…</li></ul>' }, /* 3–5 db */ ],
  hasonlat: '…',       // hétköznapi hasonlat, ami megérteti (<b>, <i>)
  horog: '…',          // emlékeztető, „így jegyezd meg” (<b>, <i>)
  zh: { kerdes: 'Ahogy a ZH-n kérdezheti', valasz: '<p>Mintaválasz, amire max pont jár</p>' },
  csapdak: [ '…', '…' ] // 2–4 tipikus hiba / igaz–hamis csapda (<b>, <i>)
});
```

## Jelenettípusok (video)

Minden jelenetnek kötelező a `say`: a felolvasott és feliratként megjelenő szöveg. **Ebben nincs HTML**, legfeljebb ~300 karakter, 1–3 természetes, beszélt mondat. A `h`, `v`, `s` mezőkben és az elemekben csak `<b>`, `<i>`, `<br>` lehet. Listaszerű jelenetben legfeljebb 8 elem.

| t | mezők | mire jó | animáció |
|---|---|---|---|
| `cim` | `h`, `s?`, `ico?` | nyitókép | nagy cím beúszik, emoji pattan |
| `nagy` | `v`, `s?` | egy szám / szó / tény óriásban | a `v` óriási, gradiens, alatta `s` |
| `lista` | `h`, `items` | felsorolás (a ZH-n „Sorolja fel…”) | az elemek egyesével, számozva csúsznak be; egy elem lehet `'Fő szöveg\|kisebb magyarázat'` |
| `vs` | `a: [cím, leírás]`, `b: [cím, leírás]` | két fogalom szembeállítása | két kártya, középen VS villan |
| `lanc` | `items` | ok → okozat, folyamat, sorrend | elemek nyilakkal egymás után |
| `reteg` | `items`, `s?`, `piramis?` | rétegek, szintek, hierarchia; az ELSŐ elem van felül | sávok felülről lefelé; `piramis: true` esetén piramisforma |
| `def` | `h`, `v` | definíció, szó szerinti dia-mondat | a `v` szavanként jelenik meg, a `<b>` kulcsszavak kiemelve |
| `ikonok` | `items: ['emoji\|felirat', …]` | példák, típusok rácsban | csempék pattannak be |
| `zh` | `h`, `v`, `s?` | „Így kérdezi a ZH-n” | kérdés, majd késleltetve a válasz (`s`) |
| `horog` | `v` | záró emlékeztető | ragyogó kártya |

Ajánlott ív: `cim` → a lényeg (`nagy` / `def`) → a részletek (`lista` / `vs` / `lanc` / `reteg` / `ikonok`) → `zh` → `horog`. Minden MAG-feladat tartalma legyen benne a videóban is.

## Írási szabályok

- **Magyarul, tegezve**, barátságosan, de pontosan, mint egy jó évfolyamtárs, aki elmagyarázza. Rövid mondatok, rövid bekezdések (≤ 3 mondat), a kulcsszavak `<b>`-vel.
- **A dia a mérce.** A ZH-t a diák szerint javítják, ezért a definíciókat és a felsorolásokat a dia szóhasználatával add meg (a bemenet válaszai és a `_munka/jegyzet/*.md` jegyzet alapján). Ha egyszerűsítesz, előbb jöjjön a pontos változat, utána az, hogy „magyarul: …”.
- **Minden feladatot taníts meg.** A bemenetben a tételhez tartozó összes feladat ott van megoldással. A `reszek` és a `video` együtt fedje le mindegyik válaszát, mert a lecke végén ezekből kérdez. A hamis igaz–hamis állításokból csapda lesz (`csapdak`).
- **Csak ZH-anyag.** Ne bővíts olyan tényekkel, amiket a tanár nem kér. Évszámot NE taníts bemagolandóként (egyetlen kivétel: **1972, Stockholm**); ha háttérként kell, írd körül („húsz évvel később”). Más számot (dB, %, fokozat, darabszám) igen, ha a feladat kéri.
- **A felolvasott szöveg (`say`)** beszélt nyelv: ne legyen benne rövidítés, képlet vagy jel (pl. → például, kb. → körülbelül, dB → decibel, SO₂ → kén-dioxid, % → százalék, CO₂ → szén-dioxid), és ne legyen benne zárójel.
- **egy**: egyetlen mondat, ami a ZH-n is megállná a helyét.
- **reszek**: 3–5 kártya, logikus sorrendben (mi ez → hogyan működik / miből áll → mire figyelj). Egy kártya kb. 40–120 szó. Engedett tagek: `p`, `ul`, `ol`, `li`, `b`, `i`, `em`, `strong`, `br`.
- **hasonlat**: egy hétköznapi kép (társasház, konyha, futball, telefon…), ami miatt „kattan”.
- **horog**: rövid, ütős emlékeztető: betűszó, rím, kép, számkapocs. Ne legyen erőltetett.
- **zh.kerdes**: úgy fogalmazd, ahogy a tanár kérdezné („Sorolja fel…”, „Mit jelent…”, „Igaz vagy hamis?…”). **zh.valasz**: a teljes pontszámot érő mintaválasz.
- **JS-szintaxis**: egyszeres idézőjeles stringek; a szövegben az idézet „így” legyen, aposztróf nélkül. Fájlonként egy fejléckomment, aztán a `KV.lec` hívások a tételek sorrendjében.

## Mintalecke (tétel #1)

```js
KV.lec({
  key: 'al-ih01',
  cim: 'Stockholm, 1972: a nagy fordulat',
  ico: '🌍',
  perc: 4,
  egy: '<b>1972-ben Stockholmban</b> volt az ENSZ konferenciája az emberi környezetről: kimondta, hogy a szennyezés <b>nem áll meg az országhatárnál</b>, ezért a környezet <b>globális felelősség</b>.',
  video: [
    { t: 'cim', ico: '🌍', h: 'Stockholm, 1972', s: 'ENSZ Konferencia az Emberi Környezetről', say: 'Ez az egyetlen évszám, amit a ZH-n tudnod kell: ezerkilencszázhetvenkettő, Stockholm.' },
    { t: 'nagy', v: '1972', s: 'az EGYETLEN évszám, amit kérdez', say: 'A tanár kifejezetten mondta, hogy évszámot nem kérdez, egyedül ezt. Ekkor rendezte meg az ENSZ Svédország fővárosában, Stockholmban a konferenciát az emberi környezetről.' },
    { t: 'def', h: 'A kulcsmondat, szó szerint a diáról', v: 'Egy államon belüli tevékenység <b>nem állhat ellentétben</b> más állam vagy annak lakosainak <b>érdekével</b>.', say: 'Ezt a mondatot jegyezd meg szó szerint: egy államon belüli tevékenység nem állhat ellentétben más állam vagy annak lakosainak érdekével.' },
    { t: 'lanc', items: ['🏭 szennyezés az egyik országban', '🌬️ átviszi a szél, a folyó', '🏠 kárt okoz a szomszédban'], say: 'Miért kellett ez? Mert a szennyezés nem ismeri az országhatárokat. Ami az egyik országban a levegőbe vagy a folyóba kerül, az a szomszédnál okoz kárt.' },
    { t: 'vs', a: ['❌ Belpolitikai ügy', 'minden ország maga dönt, a többieknek semmi köze hozzá'], b: ['✅ Globális felelősség', 'a környezet közös ügy, mindenki felel érte'], say: 'Ezért mondta ki Stockholm, hogy a környezetszennyezés nem lehet csak a belpolitika ügye. A környezet globális felelősség.' },
    { t: 'lista', h: 'Mit tett még a konferencia?', items: ['Kimondta a <b>globális felelősséget</b>|és hozzárendelte a megvalósítás eszközeit is', 'Jogi és gazdasági javaslatokat tett', 'Külön <b>akcióprogram</b>|a pedagógiai, tájékoztatási, szociális és kulturális problémákra'], say: 'Nem állt meg a szép szavaknál: hozzárendelte a megvalósítás eszközeit, jogi és gazdasági javaslatokat tett, és külön akcióprogramot adott a pedagógiai, tájékoztatási, szociális és kulturális problémákra.' },
    { t: 'nagy', v: '🚫 szocialista országok', s: 'diplomáciai bonyodalmak miatt NEM vettek részt', say: 'Kedvelt igaz–hamis csapda: a szocialista országok diplomáciai bonyodalmak miatt nem vettek részt a konferencián.' },
    { t: 'zh', h: 'Így kérdezi a ZH-n', v: 'Igaz vagy hamis? A Stockholmi Konferencia szerint a környezetszennyezés elsősorban az egyes országok belpolitikai ügye.', s: '<b>HAMIS</b>: épp ellenkezőleg, globális felelősség.', say: 'Igaz vagy hamis? A Stockholmi Konferencia szerint a környezetszennyezés elsősorban belpolitikai ügy. Hamis! Épp az ellenkezőjét mondta ki.' },
    { t: 'horog', v: '<b>4 S</b>: <b>S</b>tockholm · a <b>S</b>zél átviszi a határon · a <b>S</b>zomszéd érdeke is számít · a <b>S</b>zocialisták távol maradtak', say: 'Így jegyezd meg, négy S: Stockholm, a szél átviszi a határon, a szomszéd érdeke is számít, a szocialisták távol maradtak.' }
  ],
  reszek: [
    { h: 'Mi volt ez?', html: '<p><b>1972</b>-ben, <b>Stockholmban</b> (Svédország) rendezte meg az ENSZ a <b>Konferenciát az Emberi Környezetről</b>. Ezzel kezdődik a nemzetközi környezetvédelem harmadik korszaka.</p><p>Ez az <b>egyetlen évszám</b>, amit a tanár kérdez, és igaz–hamis állításokkal teszi.</p>' },
    { h: 'A kulcsmondat', html: '<p>A konferencia kimondta:</p><p><b>„…egy államon belüli tevékenység nem állhat ellentétben más állam vagy annak lakosainak érdekével.”</b></p><p>Magyarul: amit egy ország a saját területén csinál, az sem árthat a szomszédnak. Az ok egyszerű: <b>a környezetszennyezés nem ismeri az országhatárokat</b>, ezért <b>nem lehet csak a belpolitika ügye</b>.</p>' },
    { h: 'Mit vállalt?', html: '<ul><li>Kimondta a <b>globális felelősséget</b>, és <b>hozzárendelte a megvalósítás eszközeit</b> is, tehát nem csak elvi nyilatkozat volt.</li><li><b>Jogi és gazdasági javaslatokat</b> tett.</li><li>Ezek mellett <b>külön akcióprogramot</b> fogalmazott meg a környezetvédelem <b>pedagógiai, tájékoztatási, szociális és kulturális</b> problémái számára.</li></ul>' },
    { h: 'Ki nem volt ott?', html: '<p>A <b>szocialista országok nem vettek részt</b>, diplomáciai bonyodalmak miatt. Ha a ZH-n azt olvasod, hogy „teljes létszámban részt vettek”, az <b>hamis</b>.</p>' }
  ],
  hasonlat: 'Olyan, mint egy <b>társasház</b>: ha valaki a saját lakásában füstöl, a füst az egész lépcsőházat elönti. Hiába az ő lakása, a <b>szomszédok érdeke is számít</b>.',
  horog: '<b>4 S</b>: <b>S</b>tockholm · a <b>S</b>zél átviszi a határon · a <b>S</b>zomszéd érdeke is számít · a <b>S</b>zocialisták távol maradtak.',
  zh: { kerdes: 'Mit mondott ki az 1972-es Stockholmi Konferencia?', valasz: '<p>Az ENSZ Konferencia az Emberi Környezetről (1972, Stockholm) kimondta, hogy <b>egy államon belüli tevékenység nem állhat ellentétben más állam vagy annak lakosainak érdekével</b>: a környezetszennyezés nem ismeri az országhatárokat, így nem lehet csak belpolitikai ügy. Kimondta a <b>globális felelősséget</b>, és hozzárendelte a megvalósítás eszközeit. A jogi és gazdasági javaslatok mellett külön akcióprogramot adott a környezetvédelem pedagógiai, tájékoztatási, szociális és kulturális problémáira. A szocialista országok nem vettek részt.</p>' },
  csapdak: [
    '„A szennyezés elsősorban belpolitikai ügy”: <b>HAMIS</b>, épp ezt cáfolta.',
    '„A szocialista országok is részt vettek”: <b>HAMIS</b>, diplomáciai bonyodalmak miatt távol maradtak.',
    '„Csak jogi javaslatokat tett, eszközt nem rendelt hozzá”: <b>HAMIS</b>, a megvalósítás eszközeit is hozzárendelte, és akcióprogramot is adott.',
    'Ne keverd a <b>riói</b> konferenciával (Agenda 21, fenntartható fejlődés): az húsz évvel később volt.'
  ]
});
```
