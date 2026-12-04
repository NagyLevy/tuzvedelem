/* Feladattípus-nyilvántartás (window.MAT).
   A vizsga 8 feladata (VF) a négy mintavizsga (A–D) szerkezetét követi; minden VF-hez több generátor (tipus) tartozik.
   tipus: { id, vf, nev, rovid, het (tematika hete), pont, leiras, gen(rng) → feladat }
   feladat: { szoveg (HTML, $TeX$), valaszok: [VAL-spec], lepesek: [LEV-lépés], graf?: {x, y, pi}, alap?: (G) => void, tipp? } */
(function () {
  'use strict';
  const MAT = (window.MAT = window.MAT || {});
  MAT.VF = [
    { n: 1, cim: 'Függvények', al: 'Értelmezési tartomány, inverz, transzformáció', pont: '12–13', het: '1–3.', c: '#2997FF' },
    { n: 2, cim: 'Határérték', al: 'Sorozat, függvény, vázlat határértékekből', pont: '13–14', het: '7.', c: '#30D158' },
    { n: 3, cim: 'Deriválás', al: 'Szorzat, hányados, láncszabály', pont: '12', het: '7–8.', c: '#FF9F0A' },
    { n: 4, cim: 'Függvényvizsgálat', al: 'Monotonitás, szélsőérték, konvexitás', pont: '13–14', het: '8–9.', c: '#BF5AF2' },
    { n: 5, cim: 'Érintő és Taylor', al: 'Párhuzamos / merőleges érintő, Taylor-polinom, numerikus derivált', pont: '12–13', het: '10.', c: '#64D2FF' },
    { n: 6, cim: 'Alapintegrálok', al: 'Határozatlan integrál, f(ax+b), Newton–Leibniz', pont: '10', het: '11.', c: '#FF375F' },
    { n: 7, cim: 'Integrálási módszerek', al: 'Parciális integrálás, helyettesítés', pont: '12', het: '12.', c: '#FFD60A' },
    { n: 8, cim: 'Az integrál alkalmazása', al: 'Terület, forgástest, numerikus integrálás', pont: '14', het: '13.', c: '#5E5CE6' },
  ];
  MAT.tipusok = [];
  MAT.byId = {};
  /** Mintavizsga-feladatok: MAT.minta['A1'] = () => feladat (a generátor kódjával, minden részével). */
  MAT.minta = MAT.minta || {};
  MAT.tipus = (t) => { MAT.tipusok.push(t); MAT.byId[t.id] = t; return t; };
  MAT.vf = (n) => MAT.VF.find((v) => v.n === n);
  MAT.vfTipusok = (n) => MAT.tipusok.filter((t) => t.vf === n);

  /** Feladat előállítása seedből (ugyanaz a seed → ugyanaz a feladat). */
  MAT.general = (id, seed) => {
    const t = MAT.byId[id];
    if (!t) return null;
    const rng = window.M.rng(id + ':' + seed);
    const f = t.gen(rng);
    f.id = id; f.seed = seed; f.tipus = t;
    return f;
  };

  /**
   * Ábra-nézet: x-tartomány adott, y a görbék mintavételéből (szélső 6–94% percentilis, kis ráhagyással).
   * fs: JS-függvények. Vissza: { x: [a, b], y: [c, d] }
   */
  MAT.nezet = (fs, a, b, o = {}) => {
    const ys = [];
    for (const f of fs) for (let i = 0; i <= 300; i++) { const y = f(a + ((b - a) * i) / 300); if (isFinite(y) && Math.abs(y) < 1e6) ys.push(y); }
    ys.sort((p, q) => p - q);
    if (!ys.length) return { x: [a, b], y: [-5, 5] };
    const q = (p) => ys[Math.min(ys.length - 1, Math.max(0, Math.round((ys.length - 1) * p)))];
    let lo = q(o.p ?? 0.04), hi = q(1 - (o.p ?? 0.04));
    // robusztus: a felrobbanó részek (tg, 1/x) ne nyomják össze a lényeget
    const q1 = q(0.2), q3 = q(0.8), iq = Math.max(q3 - q1, 1);
    lo = Math.max(lo, q1 - 2.2 * iq); hi = Math.min(hi, q3 + 2.2 * iq);
    if (o.nulla !== false) { lo = Math.min(lo, 0); hi = Math.max(hi, 0); }
    if (hi - lo < 1) { hi += 0.5; lo -= 0.5; }
    const r = (hi - lo) * 0.12;
    return { x: [a, b], y: [lo - r, hi + r] };
  };

  /** Pozitív-e a természetes tartomány (gyök, ln miatt)? Mintavételből dönt. */
  MAT.tartomany = (f) => {
    let neg = 0, poz = 0;
    for (let i = 1; i <= 40; i++) { if (isFinite(f(-i / 10))) neg++; if (isFinite(f(i / 10))) poz++; }
    return neg < 20 ? [0, Math.max(3, 4)] : [-3.2, 3.2];
  };
})();
