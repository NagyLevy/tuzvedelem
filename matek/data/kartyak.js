/* Villámkártyák: deriválási és integrálási szabályok, képletek (window.KARTYAK).
   A képletek a Képletlap kártyáiról (js/app.js, KL) jönnek: csak ami a tananyagban van, a tanár jelölésével.
   Mezők: id (állandó, a haladás kulcsa), t ('d' deriválás | 'i' integrálás), cs (csoport),
          e (előlap, HTML $TeX$-hel), h (hátlap, TeX, kiemelve), m? (megjegyzés a hátlapon, HTML),
          fe? / fh? (fordított kártya: előlap HTML, hátlap TeX — csak a táblázatos képleteknél), f (forrás).
   SAJÁT: nincs forrás — a kérdések megfogalmazása (előlapok) és a szabályok rövid nevei saját szövegek; a képletek a forrásból. */
(function () {
  'use strict';
  const tex = String.raw;
  const K = [];

  /* ---------- Deriválás: elemi függvények ---------- */
  const F_DER = '7. hét Függvénytan-differenciálszámítás (2. rész), 4–5. o.';
  [
    ['c', 'c', '0'], ['xn', 'x^n', 'nx^{n-1}'], ['xmn', 'x^{-n}', '-nx^{-n-1}'], ['1x', tex`\frac{1}{x}`, tex`-\frac{1}{x^2}`],
    ['gyok', tex`\sqrt{x}`, tex`\frac{1}{2\sqrt{x}}`], ['ngyok', tex`\sqrt[n]{x}`, tex`\frac{1}{n\cdot\sqrt[n]{x^{n-1}}}`], ['xa', tex`x^\alpha`, tex`\alpha x^{\alpha-1}`],
    ['ex', 'e^x', 'e^x'], ['ax', 'a^x', tex`a^x\cdot\ln a`], ['ln', tex`\ln x`, tex`\frac{1}{x}`], ['log', tex`\log_a x`, tex`\frac{1}{x\cdot\ln a}`],
    ['sin', tex`\sin x`, tex`\cos x`], ['cos', tex`\cos x`, tex`-\sin x`], ['tg', tex`\operatorname{tg}x`, tex`\frac{1}{\cos^2x}`], ['ctg', tex`\operatorname{ctg}x`, tex`-\frac{1}{\sin^2x}`],
    ['arcsin', tex`\arcsin x`, tex`\frac{1}{\sqrt{1-x^2}}`], ['arccos', tex`\arccos x`, tex`-\frac{1}{\sqrt{1-x^2}}`],
    ['arctg', tex`\operatorname{arctg}x`, tex`\frac{1}{1+x^2}`], ['arcctg', tex`\operatorname{arcctg}x`, tex`-\frac{1}{1+x^2}`],
  ].forEach(([id, f, d]) => K.push({
    id: 'd-' + id, t: 'd', cs: 'Elemi deriváltak',
    e: `$\\left(${f}\\right)'=\\;?$`, h: `\\left(${f}\\right)'=${d}`,
    fe: `Minek a deriváltja: $${d}$?`, fh: `\\left(${f}\\right)'=${d}`,
    f: F_DER,
  }));

  /* ---------- Deriválás: szabályok ---------- */
  const F_SZAB = 'Gyakorlat_8.hét_megoldás, 1–2. o.; 8. hét Függvénytan-differenciálszámítás 3. lecke, 1–2. és 7–9. o.';
  [
    ['konst', 'Konstansszoros szabály', tex`(c\cdot f(x))'`, tex`(c\cdot f(x))'=c\cdot f'(x)`],
    ['osszeg', 'Összeg deriváltja', tex`(f+g)'`, tex`(f+g)'=f'+g'`],
    ['szorzat', 'Szorzatszabály', tex`(g\cdot h)'`, tex`(g\cdot h)'=g'\cdot h+g\cdot h'`],
    ['harom', 'Három tényező szorzata', tex`(fgh)'`, tex`(fgh)'=f'gh+fg'h+fgh'`],
    ['hanyados', 'Hányadosszabály', tex`\left(\frac{g}{h}\right)'`, tex`\left(\frac{g}{h}\right)'=\frac{g'\cdot h-g\cdot h'}{h^2}`],
    ['reciprok', 'Reciprok deriváltja', tex`\left(\frac{1}{g}\right)'`, tex`\left(\frac{1}{g}\right)'=-\frac{g'}{g^2}`],
  ].forEach(([id, nev, bal, kep]) => K.push({ id: 'd-sz-' + id, t: 'd', cs: 'Deriválási szabályok', e: `<b>${nev}</b><br>$${bal}=\\;?$`, h: kep, f: F_SZAB }));
  K.push({
    id: 'd-sz-lanc', t: 'd', cs: 'Deriválási szabályok',
    e: tex`<b>Láncszabály</b><br>$(g(f(x)))'=\;?$`, h: tex`(g(f(x)))'=g'(f(x))\cdot f'(x)`,
    m: '„A külső függvény deriváltjában a változó helyére a belső függvényt helyettesítjük, majd ezt még megszorozzuk a belső függvény deriváltjával.”',
    f: F_SZAB,
  });
  K.push({
    id: 'd-sz-lanc3', t: 'd', cs: 'Deriválási szabályok',
    e: tex`<b>Többszörös lánc</b><br>$(h(g(f(x))))'=\;?$`, h: tex`\begin{aligned}&(h(g(f(x))))'=\\&=h'(g(f(x)))\cdot g'(f(x))\cdot f'(x)\end{aligned}`,
    f: F_SZAB,
  });

  /* ---------- Deriválás: alkalmazások ---------- */
  const F_ERI = 'Gyakorlat (érintő, LHospital, Taylor) megoldás, 1., 4. és 5. feladat; 10. hét Függvénytan-differenciálszámítás 6. lecke, 2–3. o.';
  K.push({ id: 'd-erinto', t: 'd', cs: 'Alkalmazások', e: tex`Az $f$ érintőjének egyenlete az $x_0$ pontban?`, h: tex`y=f'(x_0)(x-x_0)+f(x_0)`, f: F_ERI });
  K.push({
    id: 'd-erinto-par', t: 'd', cs: 'Alkalmazások', e: 'Párhuzamos érintő: mekkora a meredeksége?', h: tex`m_e=m_g`,
    m: 'Ugyanaz a meredeksége, mint az egyenesé. Az egyenest $y$-ra rendezzük: a meredekség az $x$ együtthatója.', f: F_ERI,
  });
  K.push({
    id: 'd-erinto-mer', t: 'd', cs: 'Alkalmazások', e: 'Merőleges érintő: mi a feltétel a meredekségekre?', h: tex`m_g\cdot m_e=-1`,
    m: '$m_g$ az egyenes, $m_e$ az érintő meredeksége.', f: F_ERI,
  });
  const F_TAY = '10. hét Függvénytan-differenciálszámítás 6. lecke, 11. o.; Gyakorlat (érintő, LHospital, Taylor) megoldás, 9. feladat';
  K.push({
    id: 'd-taylor', t: 'd', cs: 'Alkalmazások', e: tex`Az $f$ $n$-edfokú Taylor-polinomja az $a$ körül: $T_nf(x)=\;?$`,
    h: tex`\begin{aligned}T_nf(x)={}&f(a)+\frac{1}{1!}f'(a)\cdot(x-a)\\&+\frac{1}{2!}f''(a)\cdot(x-a)^2+\dots\\&+\frac{1}{n!}f^{(n)}(a)\cdot(x-a)^n\end{aligned}`,
    m: 'A vizsgán „$x_0$ körüli” Taylor-polinom: $a=x_0$.', f: F_TAY,
  });
  K.push({ id: 'd-maclaurin', t: 'd', cs: 'Alkalmazások', e: tex`Maclaurin-polinom ($a=0$): $M_nf(x)=\;?$`, h: tex`M_nf(x)=f(0)+\frac{1}{1!}f'(0)\cdot x+\dots`, f: F_TAY });
  const F_NUM = '10. hét Függvénytan-differenciálszámítás 6. lecke, 28–29. o.';
  [
    ['elore', 'Előrelépő séma', tex`f'(x_k)\approx\frac{f_{k+1}-f_k}{h}`],
    ['vissza', 'Visszalépő séma', tex`f'(x_k)\approx\frac{f_k-f_{k-1}}{h}`],
    ['centr', 'Centrális séma', tex`f'(x_k)\approx\frac{f_{k+1}-f_{k-1}}{2h}`],
  ].forEach(([id, nev, kep]) => K.push({ id: 'd-num-' + id, t: 'd', cs: 'Numerikus derivált', e: `<b>${nev}</b><br>$f'(x_k)\\approx\\;?$`, h: kep, m: '$f_k=f(x_k)$, $h$ a lépésköz.', f: F_NUM }));
  const F_MON = '8. hét Függvénytan-differenciálszámítás 3. lecke, 18–21. o.; 9. hét Függvénytan-differenciálszámítás 4. lecke, 1–2. o.';
  [
    ['no', tex`$f'(x)>0$: mit csinál $f$?`, tex`\text{nő}\ \uparrow`],
    ['csokken', tex`$f'(x)<0$: mit csinál $f$?`, tex`\text{csökken}\ \downarrow`],
    ['konvex', tex`$f''(x)>0$: milyen $f$?`, tex`\text{konvex}\ \smile`],
    ['konkav', tex`$f''(x)<0$: milyen $f$?`, tex`\text{konkáv}\ \frown`],
    ['szelso', 'A szélsőérték szükséges feltétele?', tex`f'(x_0)=0`],
    ['inflexio', 'Az inflexió szükséges feltétele?', tex`f''(c)=0`],
  ].forEach(([id, e, h]) => K.push({ id: 'd-mon-' + id, t: 'd', cs: 'Monotonitás, konvexitás', e, h, f: F_MON }));

  /* ---------- Integrálás: alapintegrálok ---------- */
  const F_INT = '11. hét Integrálszámítás 1. lecke, 3–4. o.';
  [
    ['k', 'k', 'kx+c'], ['xa', tex`x^\alpha`, tex`\frac{x^{\alpha+1}}{\alpha+1}+c`, tex`$\alpha\in\mathbb{R}\setminus\{-1\}$.`], ['1x', tex`\frac{1}{x}`, tex`\ln|x|+c`],
    ['ex', 'e^x', 'e^x+c'], ['ax', 'a^x', tex`\frac{a^x}{\ln a}+c`], ['sin', tex`\sin x`, tex`-\cos x+c`], ['cos', tex`\cos x`, tex`\sin x+c`],
    ['cos2', tex`\frac{1}{\cos^2x}`, tex`\operatorname{tg}x+c`], ['sin2', tex`\frac{1}{\sin^2x}`, tex`-\operatorname{ctg}x+c`],
    ['arcsin', tex`\frac{1}{\sqrt{1-x^2}}`, tex`\arcsin x+c`], ['arctg', tex`\frac{1}{1+x^2}`, tex`\operatorname{arctg}x+c`],
  ].forEach(([id, f, F, m]) => K.push({
    id: 'i-' + id, t: 'i', cs: 'Alapintegrálok',
    e: `$\\displaystyle\\int ${f}\\,dx=\\;?$`, h: `\\int ${f}\\,dx=${F}`, m,
    fe: `Minek az integrálja: $${F}$?`, fh: `\\int ${f}\\,dx=${F}`,
    f: F_INT,
  }));
  K.push({ id: 'i-konst', t: 'i', cs: 'Alapintegrálok', e: tex`<b>Konstansszoros</b><br>$\displaystyle\int k\cdot f(x)\,dx=\;?$`, h: tex`\int k\cdot f(x)\,dx=k\cdot\int f(x)\,dx`, f: F_INT });
  K.push({ id: 'i-osszeg', t: 'i', cs: 'Alapintegrálok', e: tex`<b>Összeg integrálja</b><br>$\displaystyle\int(f(x)+g(x))\,dx=\;?$`, h: tex`\begin{aligned}&\int(f(x)+g(x))\,dx=\\&=\int f(x)\,dx+\int g(x)\,dx\end{aligned}`, f: F_INT });

  /* ---------- Integrálás: módszerek ---------- */
  K.push({ id: 'i-nl', t: 'i', cs: 'Integrálási módszerek', e: tex`<b>Newton–Leibniz-formula</b><br>$\displaystyle\int_a^b f(x)\,dx=\;?$`, h: tex`\int_a^b f(x)\,dx=F(b)-F(a)=\big[F(x)\big]_a^b`, f: '11. hét Integrálszámítás 1. lecke, 18. o.' });
  K.push({
    id: 'i-lin', t: 'i', cs: 'Integrálási módszerek', e: tex`<b>Lineáris belső függvény</b><br>$\displaystyle\int f(ax+b)\,dx=\;?$`, h: tex`\int f(ax+b)\,dx=\frac{F(ax+b)}{a}+c`,
    m: '$a,b\\in\\mathbb{R}$, $a\\neq0$.', f: '12. hét Integrálszámítás 2. lecke, 1. o.; Integrálás 2 gyakorlat megoldás, 1. feladat',
  });
  const F_PAR = '12. hét Integrálszámítás 2. lecke, 4. o.; Integrálás 2 gyakorlat megoldás, 7. feladat';
  K.push({ id: 'i-parc', t: 'i', cs: 'Integrálási módszerek', e: tex`<b>Parciális integrálás</b><br>$\displaystyle\int u(x)\cdot v'(x)\,dx=\;?$`, h: tex`\begin{aligned}&\int u(x)\cdot v'(x)\,dx=\\&=u(x)\cdot v(x)-\int u'(x)\cdot v(x)\,dx\end{aligned}`, f: F_PAR });
  // SAJÁT: nincs forrás (a két választás megfogalmazása; a választás a megoldott feladatokból)
  K.push({ id: 'i-parc-u1', t: 'i', cs: 'Integrálási módszerek', e: 'Parciális integrálás: polinom · $a^x$, $e^x$, $\\sin x$, $\\cos x$. Mi legyen $u$?', h: tex`u=\text{a polinom}`, f: F_PAR });
  K.push({ id: 'i-parc-u2', t: 'i', cs: 'Integrálási módszerek', e: 'Parciális integrálás: polinom · $\\ln x$. Mi legyen $u$?', h: tex`u=\ln x`, f: F_PAR });
  K.push({ id: 'i-helyett', t: 'i', cs: 'Integrálási módszerek', e: tex`<b>Helyettesítés</b><br>$\displaystyle\int f(g(x))\cdot g'(x)\,dx=\;?$`, h: tex`\int f(g(x))\cdot g'(x)\,dx=F(g(x))+c`, f: '12. hét Integrálszámítás 2. lecke, 11. o.' });

  /* ---------- Integrálás: alkalmazások ---------- */
  const F_TER = '13. hét Integrálszámítás 3. lecke, 1–3. o.; Integrál 1 gyakorlatmegoldás, 10. feladat';
  K.push({
    id: 'i-terulet', t: 'i', cs: 'Alkalmazások', e: tex`Az $f$ és a $g$ közti terület $[a,b]$-n: $T=\;?$`, h: tex`T=\left|\int_a^b f(x)-g(x)\,dx\right|`,
    m: 'Ha $f(x)\\ge g(x)$: „a nem kisebb függvényből kivonjuk a nem nagyobbat”.', f: F_TER,
  });
  K.push({ id: 'i-terulet-alatt', t: 'i', cs: 'Alkalmazások', e: 'Az $x$-tengely alatti rész területe?', h: tex`T=(-1)\cdot\int_a^b f(x)\,dx`, m: 'Az integrál $(-1)$-szerese.', f: F_TER });
  K.push({
    id: 'i-forgas', t: 'i', cs: 'Alkalmazások', e: 'Forgástest térfogata ($x$-tengely körül, $[a,b]$-n): $V=\\;?$', h: tex`V=\pi\int_a^b f^2(x)\,dx`,
    f: '13. hét Integrálszámítás 3. lecke, 4. o.',
  });
  const F_NI = '13. hét Numerikus integral, 1–2. o.';
  [
    ['erinto', 'Érintőformula (középpont szabály, téglalap módszer)', tex`I_0(f)=f\left(\frac{a+b}{2}\right)(b-a)`, '$I_0(f)'],
    ['trapez', 'Trapézformula', tex`I_1(f)=\frac{f(a)+f(b)}{2}(b-a)`, '$I_1(f)'],
    ['simpson', 'Simpson-formula', tex`I_2(f)=\frac{f(a)+4f\left(\frac{a+b}{2}\right)+f(b)}{6}(b-a)`, '$I_2(f)'],
  ].forEach(([id, nev, kep, bal]) => K.push({ id: 'i-num-' + id, t: 'i', cs: 'Numerikus integrálás', e: `<b>${nev}</b><br>${bal}=\\;?$`, h: kep, f: F_NI }));
  K.push({
    id: 'i-num-pontos', t: 'i', cs: 'Numerikus integrálás', e: 'Hányadfokú polinomig pontos az érintő-, a trapéz- és a Simpson-formula?',
    h: tex`\text{érintő, trapéz: elsőfokúig}\quad\text{Simpson: harmadfokúig}`, f: F_NI,
  });

  window.KARTYAK = K;
})();
