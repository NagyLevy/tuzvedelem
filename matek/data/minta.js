/* A négy mintavizsga (A–D) feladatlapja, szó szerint, a tanár PDF-jeiből (D:\matek):
   MSTM001_minta.A.pdf, MSTM001_minta.B.pdf, MSTM001_minta.C.pdf, D mintavizsga.pdf — mind a 32 szöveg a lapok képéről ellenőrizve.
   MAT.mintaLapok: [{ id, cim, forras, feladatok: [{ n (= a vizsga n. feladata), pont, s? (közös szöveg), reszek?: [{ j, s, megj? }] }] }]
   A szöveg HTML, a képletek $…$ között (TeX). A megoldásokat a generátorok adják: MAT.minta['A1'] … MAT.minta['D8'] (js/gen/*.js).
   Eltérés az eredetitől: az „IR” helyett ℝ; B 5(b)-ben f′(0.5) helyett f′(0,5), mert a sor többi száma tizedesvesszős;
   D 7-nél az eredetiben kétszer áll a „(12)” pontszám (szedési hiba), itt egyszer. */
(function () {
  'use strict';
  const MAT = (window.MAT = window.MAT || {});
  const t = String.raw;

  MAT.mintaLapok = [
    {
      id: 'A', cim: 'A feladatsor', forras: 'MSTM001_minta.A.pdf',
      feladatok: [
        { n: 1, pont: 12, reszek: [
          { j: 'a', s: t`Határozza meg a valós számok legbővebb részhalmazát, amelyen az $\displaystyle f(x)=\arcsin\frac{2x-3}{7}-\sqrt{4-3x}$ függvény értelmezhető!` },
          { j: 'b', s: t`Határozza meg az $f(x)=e^{2x-7}+5$ függvény inverzének hozzárendelési utasítását!` },
        ] },
        { n: 2, pont: 14, reszek: [
          { j: 'a', s: t`Határozza meg az $\displaystyle a_n=\frac{2^{2n+3}-5}{3^{n-1}-4^{n+2}}$ sorozat határértékét!` },
          { j: 'b', s: t`$\displaystyle\lim_{x\to1^-}\frac{x^2+3x-2}{x^2+3x-4}=$`, megj: 'Az indokláshoz ábrázolja a nevezőt!' },
          { j: 'c', s: t`Egy a $D_f=\mathbb{R}\setminus\{-1,\ 2\}$ halmazon értelmezett függvényről a következőket tudjuk.<br>$\displaystyle\lim_{x\to-\infty}f(x)=2$, $\displaystyle\lim_{x\to-1}f(x)=1$, $\displaystyle\lim_{x\to2^-}f(x)=-\infty$, $\displaystyle\lim_{x\to2^+}f(x)=\infty$, $\displaystyle\lim_{x\to\infty}f(x)=\infty$<br>Ábrázoljon egy ilyen tulajdonságokkal rendelkező függvényt!` },
        ] },
        { n: 3, pont: 12, s: 'Határozza meg az alábbi függvények deriváltját!', reszek: [
          { j: 'a', s: t`$f(x)=\sqrt[5]{x}\cdot\cos3x$` },
          { j: 'b', s: t`$\displaystyle g(x)=\frac{x^2-\ln x}{2^x}$` },
          { j: 'c', s: t`$h(x)=\sin^4(3-2x)$` },
        ] },
        { n: 4, pont: 14, s: t`Vizsgálja meg monotonitás és szélsőérték szempontjából az $\displaystyle f(x)=\frac{e^{-2x}}{x^2}$ függvényt!` },
        { n: 5, pont: 12, s: t`Határozza meg az $f(x)=x^3-3x^2-11x+8$ függvény $2x+y=1$ egyenessel párhuzamos érintőjének, vagy érintőinek egyenletét!` },
        { n: 6, pont: 10, reszek: [
          { j: 'a', s: t`$\displaystyle\int\frac{4x-\sqrt[3]{x}+3}{x^2}\,dx=$` },
          { j: 'b', s: t`$\displaystyle\int\limits_0^1 2^{3x-1}\,dx=$` },
        ] },
        { n: 7, pont: 12, reszek: [
          { j: 'a', s: t`$\displaystyle\int(3x+7)\cdot\cos x\,dx=$` },
          { j: 'b', s: t`$\displaystyle\int\frac{1}{x-(\sqrt[3]{x})^2}\,dx=$` },
        ] },
        { n: 8, pont: 14, reszek: [
          { j: 'a', s: t`Határozza meg azon test térfogatát, melyet úgy kapunk, hogy az $\displaystyle f(x)=\frac{2}{\sqrt[3]{2x-1}}$ függvény grafikonjának $[1,14]$ intervallumhoz tartozó ívét megforgatjuk az $x$-tengely körül!` },
          { j: 'b', s: t`Határozza meg az $\displaystyle\int\limits_0^{\textstyle\frac{\pi}{6}}\sin x\,dx$ integrál közelítő értékét egyszerű trapézformulával!` },
        ] },
      ],
    },
    {
      id: 'B', cim: 'B feladatsor', forras: 'MSTM001_minta.B.pdf',
      feladatok: [
        { n: 1, pont: 12, reszek: [
          { j: 'a', s: t`Határozza meg a valós számok legbővebb részhalmazát, amelyen az $\displaystyle f(x)=\ln(5x+6)+\arccos\frac{3x+2}{8}$ függvény értelmezhető!` },
          { j: 'b', s: t`Határozza meg az $f(x)=\log_5(4x+3)-2$ függvény inverzének hozzárendelési utasítását!` },
        ] },
        { n: 2, pont: 14, reszek: [
          { j: 'a', s: t`Határozza meg az $\displaystyle a_n=\frac{\sqrt{2n^3+4n-1}}{7n+10}$ sorozat határértékét!` },
          { j: 'b', s: t`$\displaystyle\lim_{x\to1}\frac{x^2-3x+2}{x^2+3x-4}=$` },
          { j: 'c', s: t`Egy a $D_f=\mathbb{R}\setminus\{-1\}$ halmazon értelmezett függvényről a következőket tudjuk.<br>$\displaystyle\lim_{x\to-\infty}f(x)=-2$, $\displaystyle\lim_{x\to-1^-}f(x)=\infty$, $\displaystyle\lim_{x\to-1^+}f(x)=0$, $\displaystyle\lim_{x\to2}f(x)=1$, $\displaystyle\lim_{x\to\infty}f(x)=-\infty$<br>Ábrázoljon egy ilyen tulajdonságokkal rendelkező függvényt!` },
        ] },
        { n: 3, pont: 12, s: 'Határozza meg az alábbi függvények deriváltját!', reszek: [
          { j: 'a', s: t`$\displaystyle f(x)=\frac{\operatorname{arctg}x}{\sqrt[3]{x}}$` },
          { j: 'b', s: t`$g(x)=\sin(x^2\cdot\ln x)$` },
          { j: 'c', s: t`$h(x)=\operatorname{tg}(5x-2)^4$` },
        ] },
        { n: 4, pont: 14, s: t`Vizsgálja meg konvexitás szempontjából az $\displaystyle f(x)=x^2-\frac{1}{x}$ függvényt!` },
        { n: 5, pont: 12, reszek: [
          { j: 'a', s: t`Írja fel az $f(x)=\sqrt{x-1}$ függvény $x_0=2$ körüli harmadfokú Taylor-polinomját!` },
          { j: 'b', s: t`Egy deriválható függvényről a következőket tudjuk.<br>$f(0)=33$, $f(0{,}5)=25$, $f(1)=19$, $f(1{,}5)=14$, $f(2)=10$<br>Határozza meg $f'(0{,}5)$ közelítő értékét a centrális séma, és $f'(2)$ közelítő értékét a visszalépő séma segítségével!` },
        ] },
        { n: 6, pont: 10, reszek: [
          { j: 'a', s: t`$\displaystyle\int\left(x^2-\frac{3}{\sqrt{x}}\right)^2dx=$` },
          { j: 'b', s: t`$\displaystyle\int\limits_{\textstyle-\frac{\pi}{6}}^{0}\sin(2x+\pi)\,dx=$` },
        ] },
        { n: 7, pont: 12, reszek: [
          { j: 'a', s: t`$\displaystyle\int(6x-7)\cdot\ln x\,dx=$` },
          { j: 'b', s: t`$\displaystyle\int\frac{e^x}{(e^x+2)^2}\,dx=$` },
        ] },
        { n: 8, pont: 14, reszek: [
          { j: 'a', s: t`Határozza meg az $\displaystyle f(x)=\frac{8}{x}$ és $\displaystyle g(x)=5-\frac{x}{2}$ függvények grafikonjai által közrezárt véges síkrész területét!` },
          { j: 'b', s: t`Határozza meg az $\displaystyle\int\limits_{-2}^{0}\left(\frac{1}{2}\right)^x dx$ integrál közelítő értékét egyszerű Simpson-formulával!` },
        ] },
      ],
    },
    {
      id: 'C', cim: 'C feladatsor', forras: 'MSTM001_minta.C.pdf',
      feladatok: [
        { n: 1, pont: 13, reszek: [
          { j: 'a', s: t`Határozza meg a valós számok legbővebb részhalmazát, amelyen az $\displaystyle f(x)=\frac{\sqrt{x^2-1}}{x+2}$ függvény értelmezhető!` },
          { j: 'b', s: t`Ábrázolja lineáris transzformációkkal az $f(x)=-2\sqrt{x+1}+4$ függvényt! Olvassa le az ábráról a függvény értékkészletét! Számolja ki a függvény zérushelyét!` },
        ] },
        { n: 2, pont: 13, reszek: [
          { j: 'a', s: t`Határozza meg az $\displaystyle a_n=\frac{1-3n}{2n^2+\sqrt{n^2+1}}$ sorozat határértékét!` },
          { j: 'b', s: t`$\displaystyle\lim_{x\to2^-}\frac{3x-5}{2^x-4}=$`, megj: 'Az indokláshoz ábrázolja a nevezőt!' },
        ] },
        { n: 3, pont: 12, s: 'Határozza meg az alábbi függvények deriváltját!', reszek: [
          { j: 'a', s: t`$\displaystyle f(x)=\frac{3}{\sqrt[3]{x\sqrt{x}}}$` },
          { j: 'b', s: t`$g(x)=e^{2x}\cdot(\operatorname{tg}x-\pi)$` },
          { j: 'c', s: t`$h(x)=\log_2^2x^2$` },
        ] },
        { n: 4, pont: 13, s: t`Vizsgálja meg monotonitás és szélsőérték szempontjából az $\displaystyle f(x)=\frac{x^2}{(x-1)^2}$ függvényt!` },
        { n: 5, pont: 13, s: t`Határozza meg az $f(x)=\sqrt{1-x}$ függvény $8x-2y=3$ egyenesre merőleges érintőjének egyenletét!` },
        { n: 6, pont: 10, reszek: [
          { j: 'a', s: t`$\displaystyle\int x\cdot\left(\frac{4}{x^2}-\frac{\sqrt[4]{x}}{3}\right)dx=$` },
          { j: 'b', s: t`$\displaystyle\int\limits_0^{\textstyle\frac{\pi}{6}}\cos\left(3x+\frac{\pi}{6}\right)dx=$` },
        ] },
        { n: 7, pont: 12, reszek: [
          { j: 'a', s: t`$\displaystyle\int3x\cdot\sin x\,dx=$` },
          { j: 'b', s: t`$\displaystyle\int e^x\cdot\sin e^x\,dx=$` },
        ] },
        { n: 8, pont: 14, reszek: [
          { j: 'a', s: t`Határozza meg az $f(x)=(x-1)^2-1$ és $\displaystyle g(x)=\frac{4}{9}-2x$ függvények grafikonjai által közrezárt véges síkrész területét! Készítsen ábrát!` },
          { j: 'b', s: t`Határozza meg az $\displaystyle\int\limits_1^3\frac{2}{x+4}\,dx$ integrál közelítő értékét egyszerű érintőformulával!` },
        ] },
      ],
    },
    {
      id: 'D', cim: 'D Mintavizsga', forras: 'D mintavizsga.pdf',
      feladatok: [
        { n: 1, pont: 12, reszek: [
          { j: 'a', s: t`Határozza meg a valós számok legbővebb részhalmazát, amelyen az $\displaystyle f(x)=\sqrt{6x+5}+\arcsin\frac{2x+3}{4}$ függvény értelmezhető!` },
          { j: 'b', s: t`Határozza meg az $f(x)=\sqrt[3]{3x+7}$ függvény inverzének hozzárendelési utasítását. Adja meg az inverz függvény legbővebb értelmezési tartományát és értékkészletét is!` },
        ] },
        { n: 2, pont: 14, reszek: [
          { j: 'a', s: t`Határozza meg az $\displaystyle a_n=\frac{3^{n+2}-2}{2^n+4^{n-1}}$ sorozat határértékét!` },
          { j: 'b', s: t`$\displaystyle\lim_{x\to1}\frac{x^2+2x-3}{x^2+4x-5}=$` },
          { j: 'c', s: t`Egy a $D_f=\mathbb{R}\setminus\{5\}$ halmazon értelmezett függvényről a következőket tudjuk.<br>$\displaystyle\lim_{x\to-\infty}f(x)=2$, $\displaystyle\lim_{x\to3}f(x)=0$, $\displaystyle\lim_{x\to5^-}f(x)=-\infty$, $\displaystyle\lim_{x\to5^+}f(x)=\infty$, $\displaystyle\lim_{x\to\infty}f(x)=0$<br>Ábrázoljon egy ilyen tulajdonságokkal rendelkező függvényt!` },
        ] },
        { n: 3, pont: 12, s: 'Határozza meg az alábbi függvények deriváltját!', reszek: [
          { j: 'a', s: t`$f(x)=3^x\cdot\sin6x$` },
          { j: 'b', s: t`$\displaystyle g(x)=\frac{\sqrt[5]{x}-x^3}{\ln x}$` },
          { j: 'c', s: t`$h(x)=\sin(2x+\pi)^4$` },
        ] },
        { n: 4, pont: 14, s: t`Vizsgálja meg konvexitás szempontjából az $f(x)=\ln(x^2+1)$ függvényt! Adja meg az inflexiós pont(ok) koordinátáit is!` },
        { n: 5, pont: 12, s: t`Határozza meg az $f(x)=x^3-3x^2-7x+5$ függvény $x+2y=1$ egyenesre merőleges érintőjének vagy érintőinek egyenletét!` },
        { n: 6, pont: 10, reszek: [
          { j: 'a', s: t`$\displaystyle\int x^2\cdot\left(4-\sqrt[6]{x}+\frac{2}{x^3}\right)dx=$` },
          { j: 'b', s: t`$\displaystyle\int\limits_1^2(6-4x)^4\,dx=$` },
        ] },
        { n: 7, pont: 12, reszek: [
          { j: 'a', s: t`$\displaystyle\int(x^2-7)\cdot\ln x\,dx=$` },
          { j: 'b', s: t`$\displaystyle\int\frac{1}{x+3\sqrt{x}}\,dx=$` },
        ] },
        { n: 8, pont: 14, reszek: [
          { j: 'a', s: t`Határozza meg azon test térfogatát, melyet úgy kapunk, hogy az $f(x)=\sqrt{x}+1$ függvény grafikonjának $[1,9]$ intervallumhoz tartozó ívét megforgatjuk az $x$-tengely körül!` },
          { j: 'b', s: t`Határozza meg az $\displaystyle\int\limits_{\textstyle\frac{\pi}{3}}^{\pi}\cos x\,dx$ integrál közelítő értékét egyszerű Simpson-formulával!` },
        ] },
      ],
    },
  ];
})();
