# Matek 1 gyakorló: kézikönyv Claude-nak

SZE Matematika 1 (MSTM001) vizsgagyakorló. Végtelen, véletlen számokkal generált vizsgafeladat, lépésenként animált levezetéssel. Minden lépésnél látszik, **miért annyi, amennyi**.

- Hely: `D:\tuzvedelem\matek\`, git-ág: `matek-gyakorlo`.
- Minta: a tuzvedelem repó villamosságtan-projektje (generátorok + animált levezetés).
- Dizájn: Apple-prémium, magyar, ADHD-barát (rövid mondatok, egy gondolat egy sor).
- Statikus oldal, nincs build. Sima `<script>`-ek, hash-router, `file://`-ról is fut.
- Helyi szerver: <http://localhost:8765/matek/> (a `D:\tuzvedelem` gyökeret szolgálja ki). Ha nem fut: `python -m http.server 8766 --directory D:/tuzvedelem`.
- Egy feladat címe: `#/f/<tipus-id>?s=<seed>`, például `http://localhost:8765/matek/#/f/deriv?s=abc12`.

## 1. Szabályok (kötelező)

1. **Lukács-stílus, szó szerint.** A tulajdonos szavaival: „minden egyes dolog Lukács mintára legyen, de kajak”.
   - Minden feladatszöveg, megoldásmondat, lépéssorrend és jelölés Lukács Antal gyakorlat-megoldásait követi.
   - A gyakorlat stílusa erősebb az előadásénál.
   - A tanár mondatait szó szerint vesszük át. Csak a konkrét függvény és a számok változnak.
   - Ahol nincs forrás, ne találj ki új stílust. Írd a legegyszerűbb, a többi megoldással egyező formában. A kódban jelöld így: `// SAJÁT: nincs forrás`. A jelentésedben is írd meg.
2. **Nem találunk ki tartalmat.** A saját számolást jelöljük.
3. **A tanár elírásait nem másoljuk** (lásd 5. pont).
4. **Git.**
   - Commitot csak a fő munkamenet csinál.
   - Push és merge a main ágra csak a tulajdonos kifejezett kérésére.
   - Párhuzamos munkamenet: ne commitolj, ne válts ágat, csak a saját fájljaidhoz nyúlj.
5. **Cache.** Módosított fájlnál emelni kell a `?v=` számot az `index.html`-ben. Ezt a fő munkamenet csinálja.
6. **Teszt.** Node-ban és böngészőben is. 375 px és asztali szélesség, világos és sötét mód.
7. **Magyar szöveg, rövid mondatok.**

## 2. Források

| Hol | Mi |
|---|---|
| `D:\matek\*.pdf` | Az eredeti anyagok: 7–13. hét leckék, gyakorlatok, megoldások, mintavizsgák A–D |
| `D:\matek\_munka\_pdf\*.txt` | Szövegkivonat. **A képletek benne megbízhatatlanok!** |
| `D:\matek\_munka\*.md` | Kivonatok oldalszámmal: `07-…` (határérték), `08-09-…` (deriválás, függvényvizsgálat), `10-…` (érintő, Taylor, L'Hospital, numerikus derivált), `11-13-…` (integrálás) |
| `D:\matek\_munka\_img\` | Renderelt oldalak (mintavizsgák, `gy8m`) |

**Képlet ellenőrzése a PDF képéből.** A Read eszköz nem jelenít meg PDF-et. Rendereld PNG-be, és azt olvasd be:

```
python D:\tuzvedelem\matek\tools\_tmp\render.py "<pdf>" <kimeneti-mappa> <oldal-tól>-<ig> [méretarány]
```

- Python `-I` nélkül fusson, különben nem látja a pypdfium2-t.
- Rövid kimeneti útvonalat adj meg (a Win32 hosszkorlát miatt).

**Ami nincs meg:** az 1–6. hét anyaga (értelmezési tartomány, inverz függvény, transzformációk, sorozatok elmélete). Ezekhez csak a mintavizsgák feladatszövege és a 7. heti gyakorlat T9 típusa (értelmezési tartomány a határértékek előtt) van.

## 3. Felépítés

Betöltési sorrend (`index.html`):

KaTeX → `mat.js` → `graf.js` → `lev.js` → `valasz.js` → `deriv.js` → `tipusok.js` → `gen/*.js` → `app.js`

Globális objektumok: `M`, `GRAF`, `LEV`, `VAL`, `DER`, `MAT`.

### 3.1 Ki melyik fájlhoz nyúlhat (párhuzamos fázis)

| Fájl | Gazda |
|---|---|
| `js/mat.js`, `js/deriv.js`, `js/lev.js`, `js/graf.js`, `js/valasz.js`, `js/tipusok.js`, `css/matek.css`, `index.html`, `tools/load.mjs`, `Claude-nak.md` | fő munkamenet |
| `js/deriv.js` (új motor), `js/gen/derival.js` | 3. feladat agentjei (motor, generátor) |
| `js/gen/fuggveny.js` | 1. feladat |
| `js/gen/hatarertek.js` | 2. feladat |
| `js/gen/vizsgalat.js` | 4. feladat: `monoton` (A4, C4) |
| `js/gen/konvex.js` | 4. feladat: `konvex` (B4, D4) |
| `js/gen/erinto.js` | 5. feladat: `erinto` (A5, C5, D5) |
| `js/gen/taylor.js` | 5. feladat: `taylor`, `numder` (B5) |
| `js/gen/integral.js` | 6. feladat: `alapint`, `hatarozott` (A6–D6) |
| `js/gen/integral7.js` | 7. feladat: `parcialis`, `helyett` (A7–D7) |
| `js/gen/alkalmazas.js` | 8. feladat (a): `terulet`, `terfogat`; az A8–D8 összefűzése |
| `js/gen/numint.js` | 8. feladat (b): `numint`; `MAT.numintMinta = {A, B, C, D}` |
| `js/app.js`, `data/minta.js`, `css/nezet.css` | nézetek |
| `tools/check/<sajat>.mjs` | mindenki a sajátját |

- A szkript-címkék már benne vannak az `index.html`-ben, minden új fájlhoz.
- Ha egy közös fájlba kellene írnod, ne írj bele. Csinálj helyi segédfüggvényt a saját fájlodban, vagy írj üzenetet a fő munkamenetnek.

### 3.2 `M` (mat.js): számok, kifejezésfa, TeX

**Véletlen**

- `M.rng(seed)` → `r`.
- `r.int(lo, hi)`, `r.nz(lo, hi)` (nem nulla), `r.pick(tömb)`, `r.sign()`, `r.chance(p)`, `r.shuffle(tömb)`.

**Racionális szám**

- `M.Q(p, q)` → `{p, q}`.
- Műveletek: `Q.add`, `sub`, `mul`, `div`, `neg`, `pow`, `val`, `eq`, `isInt`, `tex`.

**Kifejezésfa csúcsai**

| Csúcs | Jelentés |
|---|---|
| `n{p,q}` | szám |
| `v{n}` | változó |
| `c{n:'pi'\|'e'}` | állandó |
| `'+'{a:[…]}` | összeg |
| `'*'{a:[…]}` | szorzat |
| `'/'{a,b}` | tört |
| `'^'{a,b,gy?}` | hatvány; `gy` = gyökként írjuk |
| `'-'{a}` | ellentett |
| `f{n,a,b?}` | függvény; `b` a log alapja |

**Konstruktorok**

- `M.n(p, q)`, `M.x()`, `M.v('t')`, `M.PI`, `M.EU`.
- `M.add(…)`, `M.mul(…)`, `M.div(a, b)`, `M.pow(a, b)`, `M.neg(a)`, `M.sub(a, b)`.
- Gyök: `M.sqrt(a)`, `M.root(a, n, k)` (például `M.root(x, 3, 2)` = ∛(x²)).
- Függvények: `M.fn(név, a)`, `M.sin`, `M.cos`, `M.tg`, `M.ctg`, `M.ln`, `M.lg`, `M.arcsin`, `M.arccos`, `M.arctg`, `M.abs`, `M.log(alap, a)`.
- `M.lin(a, b)` = ax + b, `M.lin2(b, a)` = b + ax, `M.poly([együtthatók])`.

**Jelzők a csúcson (kiírás)**

| Jelző | Hatás |
|---|---|
| `k` | szín: `'k1'`…`'k6'` |
| `par` | mindig zárójelben |
| `rov` | a vizsgalap rövid írása: tg(5x−2)⁴, log₂² x² |
| `hatv` | (sin(3−2x))⁴ alak a sin⁴(3−2x) helyett |
| `hh` | (2ˣ)² kiírva 2^{2x} |
| `kiem` | kiemelt alak szorzópont nélkül: 3ˣ(ln 3·cos x − sin x) |

**Kiírás**

- `M.tex(e)`: a feladatszöveg írásmódja (cos 3x).
- `M.texL(e)`: a levezetés írásmódja. Az argumentum zárójelben van: cos(3x), arctg(x²). Kivétel: sin x, ln 3, arctg √x.
- `M.texK(e)`: kitevő-írásmód.
- Kitevő: törtkitevő perjellel (`x^{1/3}`), számolás közben zárójellel (`x^{(7/3 - 1)}`). Együttható: `\frac73`.
- `M.kk('k1', tex)`: színezett TeX-darab.

**Számolás**

- `M.simp(e)`.
- Derivált: `M.d(e)` (egyszerűsítve), `M.dNyers(e)`.
- Kiértékelés: `M.ev(e, x)`, `M.f(e)` → JS-függvény.
- `M.parse(str)`: a diák beírása.
- Numerikus: `M.numDeriv(f, x)`, `M.numInt(f, a, b)` (Simpson).
- Számkiírás: `M.fmt(x, d)` (tizedespont), `M.fmtT`, `M.kozel`.
- `M.dep(e, 'x')`: függ-e x-től.

### 3.3 `DER` (deriv.js): Lukács-féle deriválás

- `DER.d(e)` → egyszerűsített derivált (fa). Stabil.
- `DER.levezet(e, {nev: 'f'})` → `{f, d, szep, lepesek}`: a [GY8M] menetével írt lépések.
- `M.szep(e)` → gyökös, törtes „szép” alak.

### 3.4 `MAT` (tipusok.js): feladattípusok

- `MAT.tipus({id, vf, resz, nev, rovid, het, pont, leiras, gen})`: regisztrál egy típust.
  - `vf`: a vizsgafeladat sorszáma (1–8).
  - `resz`: `'a'`, `'b'`, `'c'` vagy `null` (az egész feladat).
  - `gen(r)` → feladat (`F`).
- `F` mezői:
  - `cim?`;
  - `szoveg` (HTML, benne `$TeX$`);
  - `valaszok: [spec]`;
  - `tipp?`;
  - `lepesek: [lépés]`;
  - `graf?: {x:[a,b], y:[c,d], pi?}`;
  - `alap?: (G) => void`;
  - `csalad?`.
- `MAT.nezet(fs, a, b, o)` → `{x, y}` ábranézet. `MAT.tartomany(f)`.
- `MAT.minta['A1'] = () => F`: az A mintavizsga 1. feladata a generátorod kódjával, minden részével.
  - Kulcsok: `'A1'`…`'D8'`.
  - A saját feladatod (VF) mind a négy mintáját add meg.

**Típus-azonosítók**

| VF | id | Rész | Tartalom |
|---|---|---|---|
| 1 | `ertelm` | a | értelmezési tartomány |
| 1 | `inverz` | b | inverz függvény (értelmezési tartomány, értékkészlet) |
| 1 | `transzf` | b | lineáris transzformációk |
| 2 | `sorozat` | a | sorozat határértéke |
| 2 | `fvhatar` | b | függvény határértéke |
| 2 | `vazlat` | c | vázlat határértékekből |
| 3 | `deriv` | – | (a), (b), (c) egyben |
| 4 | `monoton` | – | monotonitás, szélsőérték |
| 4 | `konvex` | – | konvexitás, inflexió |
| 5 | `erinto` | – | érintő |
| 5 | `taylor` | a | Taylor-polinom |
| 5 | `numder` | b | numerikus derivált |
| 6 | `alapint` | a | határozatlan integrál |
| 6 | `hatarozott` | b | határozott integrál |
| 7 | `parcialis` | a | parciális integrálás |
| 7 | `helyett` | b | helyettesítéses integrálás |
| 8 | `terulet` | a | terület |
| 8 | `terfogat` | a | forgástest térfogata |
| 8 | `numint` | b | numerikus integrálás |

### 3.5 `VAL` (valasz.js): válaszmezők

| `tipus` | Mezők |
|---|---|
| `'kif'` | `nev` (TeX), `helyes` (fa), `tex?` (a helyes alak TeX-je), `tart?: [a,b]` (mintavétel), `primitiv?: true` („+ c”-t vár) |
| `'szam'` | `nev`, `helyes` (szám; `NaN` = „nincs”; ±`Infinity`), `tol?`, `kerekit?` |
| `'halmaz'` | `nev`, `helyes: {iv:[{a,b,ac,bc}], ki:[…]}`. `VAL.halmaz(str)` beolvas, `VAL.halmazTex(H)` kiír |
| `'egyenesek'` | `nev`, `helyes: [{m, b}]` |
| `'lista'` | `nev`, `helyes: [számok]`, `tol?` |
| `'pontok'` | `nev`, `helyes: [[x, y]]`, `tol?` |

- `VAL.ellenoriz(spec, 'beírt szöveg')` → `{ok, msg}`. Ezzel tesztelhető a helyes válasz.
- `valaszok: []` megengedett a rajzos feladatnál. Ilyenkor csak a levezetés van.

### 3.6 `LEV` (lev.js): a levezetés lépései

Egy lépés mezői:

| Mező | Tartalom |
|---|---|
| `cim` | a lépés címe (HTML, `$TeX$`) |
| `csoport?` | csoportfej, például `'(a)'` |
| `miert?` | HTML: a tanár bevezető mondatai |
| `sorok?` | lista; elemei TeX-sorok vagy `{sz: 'HTML $TeX$'}` mondatok (lásd lent) |
| `eredmeny?` | kiemelt eredmény (TeX) |
| `chip?` | rövid eredmény csak a lépés fejlécében (TeX) |
| `megj?` | megjegyzés (HTML) |
| `tabla?` | előjeltáblázat |
| `szegy?` | számegyenes: `{spec, sor}` |
| `abra?` | `(G, animal) => void` |
| `graf?` | `{x, y, pi?}`: új ábranézet ettől a lépéstől |
| `alap?` | `(G) => void`: az új nézet alapábrája |
| `szabaly?` | TeX-doboz. Deriválásnál nem használjuk. |

**A `sorok` elemei**

- A TeX-sor kiemelt képletsor. Ha `=`-vel kezdődik, folytatósor (behúzva).
- A `{sz: '…'}` elem a tanár mondata a képletek között. A Lukács-megoldás így váltakozik: mondat, képlet, mondat, képlet.

**Táblázat** (`tabla`): `{fej: [TeX…], sorok: [{nev: TeX, c: [cellák]}]}`.

- Cellák: `'+'`, `'-'`, `'0'`, `'x'` (= X, nincs értelmezve), `'fel'` (↑), `'le'` (↓), `'cx'` (⌣), `'cv'` (⌢).
- Bármi más TeX-ként jelenik meg, például `'\\text{lok. min.}'`.

**Színek.** `k1` kék (f), `k2` narancs (f′), `k3`…`k6` egyéb. Rámutatáskor minden lépésben felvillan ugyanaz a szín.

### 3.7 `GRAF` (graf.js): ábrák

- `GRAF.make(host, {x, y, w?, h?, pi?})` → `G`.
- `G` metódusai:
  - `G.fn(f, {k, id, anim, ms, delay, from, to, w, dash})`;
  - `G.vonal(xa, ya, xb, yb, op)`, `G.egyenes(m, b, op)`, `G.fugg(x)`, `G.vizsz(y)`;
  - `G.pont(x, y, {k, ures, cimke, id})`, `G.szoveg(x, y, s, {k, anchor, id})`;
  - `G.terulet(f, g, a, b, op)`, `G.sokszog(pts, op)`, `G.forgas(f, a, b, op)`;
  - `G.torol(id)`, `G.reset()`, `G.ujNezet(x, y)`;
  - `G.animal` jelző.
- `GRAF.szamegyenes(host, {min, max, sorok:[{cimke, halmaz:[{a,b,ac,bc}], ki, k, metszet}], jelolt})` → `{svg, mutat(i, animal)}`.

## 4. Lukács jelölése és mondatai

**Jelölés**

- Függvénynevek: tg, ctg, arctg.
- Tizedespont: 0.4375.
- Intervallum: (a, b), [a, b). Pont: P₁(4, 2). Integrálási állandó: + c.
- Törtkitevő perjellel: x^{1/3}. Számolás közben zárójellel: x^{(7/3−1)}. Együttható törtvonallal: \frac73.
- A levezetésben a függvény argumentuma zárójelben van: cos(3x), arctg(x²), ln(y³). Kivétel: sin x, ln 3, arctg √x.
- Szorzópont (`\cdot`) kell két nem szám tényező közé: 3ˣ·cos x. Nem kell ilyenkor: 2x, 3 sin x.
- Egy hosszú képletsor `=` jellel ér véget, a következő sor `=` jellel kezdődik.

**Mondatok**

- A tanár mondatait szó szerint vesszük. Helyesírási elírást javítunk (Alkítsuk → Alakítsuk, lakban → alakban).
- Ragot nem teszünk képlet után (√x-et, arctg(x²)-tel). Helyette kettőspont: „Nézzük az elsőt: $(\sqrt x)'$.” Vagy szerepnév: „a második tényező deriváltja”.
- Névelő függvénybetű előtt:
  - „az”: f, F, l, m, n, r, s (és x, i, o, u);
  - „a”: g, h, k, p, q, v, t.

**A tanár ismert elírásai (nem másoljuk)**

- [GY8M] 7.: „1 − 3ln²y” helyesen „1 − ln²y”.
- [GY8M] 16.: „−6·2ˣ” a kiemelés után hibás.
- [GY8M] 19.: P₁(0, 4) helyesen P₁(0, −4).
- [GYFM]: az egyik táblázatban fel van cserélve a ⌢ és a ⌣ (a `08-09-…md` ⚠ jelölése).
- A kivonatokban ⚠ jelöli a többit.

## 5. A mintavizsgák feladatai (képről ellenőrizve)

**A**

1. (a) Df: arcsin((2x−3)/7) − √(4−3x). (b) Az e^{2x−7}+5 inverze (12 p).
2. Határérték (14 p).
   - (a) (2^{2n+3}−5)/(3^{n−1}−4^{n+2}).
   - (b) lim_{x→1⁻} (x²+3x−2)/(x²+3x−4), „Az indokláshoz ábrázolja a nevezőt!”.
   - (c) D_f = ℝ\{−1, 2}, lim_{−∞}=2, lim_{x→−1}=1, lim_{2⁻}=−∞, lim_{2⁺}=∞, lim_{∞}=∞. „Ábrázoljon egy ilyen tulajdonságokkal rendelkező függvényt!”
3. Deriválás (12 p): (a) ⁵√x·cos 3x, (b) (x² − ln x)/2ˣ, (c) sin⁴(3−2x).
4. Az e^{−2x}/x² monotonitása, szélsőértéke (14 p).
5. Az x³−3x²−11x+8 érintője vagy érintői, párhuzamosan a 2x+y=1 egyenessel. „érintőjének, vagy érintőinek egyenletét” (12 p).
6. Integrál (10 p): (a) ∫(4x−∛x+3)/x² dx, (b) ∫₀¹ 2^{3x−1} dx.
7. Integrál (12 p): (a) ∫(3x+7) cos x dx, (b) ∫1/(x−(∛x)²) dx.
8. (a) A 2/∛(2x−1) forgástestének térfogata [1, 14]-en. (b) ∫₀^{π/6} sin x dx trapézformulával (14 p).

**B**

1. (a) Df: ln(5x+6) + arccos((3x+2)/8). (b) A log₅(4x+3)−2 inverze.
2. Határérték.
   - (a) √(2n³+4n−1)/(7n+10).
   - (b) lim_{x→1} (x²−3x+2)/(x²+3x−4).
   - (c) D_f = ℝ\{−1}, lim_{−∞}=−2, lim_{−1⁻}=∞, lim_{−1⁺}=0, lim_{x→2}=1, lim_{∞}=−∞.
3. Deriválás: (a) arctg x/∛x, (b) sin(x²·ln x), (c) tg(5x−2)⁴.
4. Az x²−1/x konvexitása.
5. (a) A √(x−1) harmadfokú Taylor-polinomja (T₃) az x₀=2 körül. (b) f(0)=33, f(0.5)=25, f(1)=19, f(1.5)=14, f(2)=10. f′(0.5) centrális sémával, f′(2) visszalépő sémával.
6. Integrál: (a) ∫(x²−3/√x)² dx, (b) ∫_{−π/6}^0 sin(2x+π) dx.
7. Integrál: (a) ∫(6x−7) ln x dx, (b) ∫eˣ/(eˣ+2)² dx.
8. (a) A 8/x és az 5−x/2 közti terület. (b) ∫_{−2}^0 (1/2)ˣ dx Simpson-formulával.

**C**

1. (a) Df: √(x²−1)/(x+2). (b) „Ábrázolja lineáris transzformációkkal az f(x) = −2√(x+1) + 4 függvényt! Olvassa le az ábráról a függvény értékkészletét! Számolja ki a függvény zérushelyét!” (13 p)
2. Határérték (13 p): (a) (1−3n)/(2n²+√(n²+1)). (b) lim_{x→2⁻} (3x−5)/(2ˣ−4), „Az indokláshoz ábrázolja a nevezőt!”.
3. Deriválás: (a) 3/∛(x√x), (b) e^{2x}·(tg x − π), (c) log₂² x².
4. Az x²/(x−1)² monotonitása (13 p).
5. A √(1−x) érintője, merőlegesen a 8x−2y=3 egyenesre (13 p).
6. Integrál: (a) ∫x(4/x² − ⁴√x/3) dx, (b) ∫₀^{π/6} cos(3x+π/6) dx.
7. Integrál: (a) ∫3x·sin x dx, (b) ∫eˣ·sin eˣ dx.
8. (a) A (x−1)²−1 és a 4/9−2x közti terület, „Készítsen ábrát!”. (b) ∫₁³ 2/(x+4) dx érintőformulával.

**D**

1. (a) Df: √(6x+5) + arcsin((2x+3)/4). (b) A ∛(3x+7) inverze, „Adja meg az inverz függvény legbővebb értelmezési tartományát és értékkészletét is!” (12 p)
2. Határérték (14 p).
   - (a) (3^{n+2}−2)/(2ⁿ+4^{n−1}).
   - (b) lim_{x→1} (x²+2x−3)/(x²+4x−5).
   - (c) D_f = ℝ\{5}, lim_{−∞}=2, lim_{x→3}=0, lim_{5⁻}=−∞, lim_{5⁺}=∞, lim_{∞}=0.
3. Deriválás: (a) 3ˣ·sin 6x, (b) (⁵√x − x³)/ln x, (c) sin(2x+π)⁴.
4. Az ln(x²+1) konvexitása, „Adja meg az inflexiós pont(ok) koordinátáit is!” (14 p)
5. Az x³−3x²−7x+5 érintője, merőlegesen az x+2y=1 egyenesre (12 p).
6. Integrál: (a) ∫x²(4−⁶√x+2/x³) dx, (b) ∫₁² (6−4x)⁴ dx.
7. Integrál: (a) ∫(x²−7) ln x dx, (b) ∫1/(x+3√x) dx.
8. (a) A √x+1 forgástestének térfogata [1, 9]-en. (b) ∫_{π/3}^{π} cos x dx Simpson-formulával.

## 6. Tesztelés

**Node**

- Betöltő: `tools/load.mjs` → `betolt(['js/mat.js', 'js/deriv.js', 'js/tipusok.js', 'js/gen/<sajat>.js'])` → ctx. A `valasz.js` is betölthető; a DOM-osak (`graf`, `lev`, `app`) nem.
- KaTeX: `createRequire('file:///D:/tuzvedelem/matek/tools/')('katex')`.
- Saját ellenőrző: `tools/check/<sajat>.mjs`. Futtatás a `tools` mappából: `node check/<sajat>.mjs`.
- Mit nézzen az ellenőrző, legalább 300 seedre:
  - nem dob hibát;
  - minden TeX hibátlanul renderel `throwOnError: true` mellett: `sorok`, `eredmeny`, `chip`, és a `$…$` a `cim`, `miert`, `sz`, `megj`, `szoveg` mezőkben;
  - nincs NaN, Infinity vagy `undefined` a szövegben;
  - a helyes válasz független számolással egyezik;
  - `VAL.ellenoriz(spec, <helyes alak szövegként>)` → `ok`.

**Böngésző**

- Cím: <http://localhost:8765/matek/#/f/<id>?s=<seed>>.
- Nézd meg 375 px-en és asztalin, világos és sötét módban.
- A konzolban ne legyen hiba.

## 7. Haladás, napi cél, kereső (`js/meno.js`, `css/meno.css`)

// SAJÁT: nincs forrás — ez a réteg csak kényelmi, a tananyaghoz nem nyúl.

- Globális: `MENO`. A `mat.v1` haladást olvassa, saját kulcsa a `mat.meno` (`{ cel }`, napi cél, alap: 5).
- Begyakorolva: egy típus három jó megoldás után (`MENO.szint(id)` 0…3). A három pötty ezt mutatja.
- `MENO.esemeny(id, ok)`: az `app.js` `jelol` hívja mentés után; visszaad egy rövid üzenetet (napi cél, begyakorlás, sorozat) vagy üreset.
- `MENO.ajanlott()`: a leggyengébb típus. Ezt kínálja a kezdőlap „Ma” sávja és a „Folytatás” gomb.
- Felugrók: `data-meno="panel"` (haladás) és `data-meno="kereso"` (Ctrl+K vagy `/`).
- Telefonon (≤ 760 px) a menü alsó fülsor; a felső sávban csak a márka, a haladás-chip, a kereső és a téma marad.
- Lapváltás: View Transitions, ahol van. Az `app.js` `route()` 450 ms után átugorja, ha a böngésző nem rajzol, és egy hash-t csak egyszer rajzol ki.
- A nap helyi idő szerint vált (`MENO.nap()`), nem UTC szerint.

## 8. Villámkártyák (`#/kartyak`: `data/kartyak.js`, `js/kartyak.js`, `css/kartyak.css`)

// SAJÁT: nincs forrás — a kérdések megfogalmazása és a felület szövegei saját szövegek; a képletek a Képletlapról (`js/app.js`, `KL`), ugyanazzal a forrásmegjelöléssel.

- Adat: `window.KARTYAK` = `[{id, t: 'd'|'i', cs, e, h, m?, fe?, fh?, f}]`. Az `id` állandó (ez a haladás kulcsa), ne nevezd át.
  - `e` előlap (HTML, `$TeX$`), `h` hátlap (TeX, kiemelve), `m` megjegyzés, `f` forrás.
  - `fe`/`fh`: fordított kártya (a választ mutatja, a függvényt kérdezi). Csak az elemi deriváltaknál és az alapintegráloknál.
- Ha a Képletlapra új képlet kerül, ide is vegyél fel kártyát ugyanazzal a forrással.
- Nézet: `KARTYA.mount(host, {toast})` → leállító függvény. Haladás: `localStorage 'mat.kartya'` = `{b: {id: 0…3}, sz, ford}`; 3 „Tudom” után begyakorolt, a „Még nem” 0-ra állít, és 3 kártya múlva újra jön.
- Billentyűk: szóköz/Enter fordít, → tudom, ← még nem.
- Ellenőrző: `node check/kartyak.mjs` (a `tools` mappából): minden TeX renderel, egyedi id, minden mező megvan.
