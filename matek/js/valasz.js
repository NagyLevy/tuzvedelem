/* Válaszmezők és ellenőrzés (window.VAL).
   Típusok: kif (kifejezés x-ben; primitiv: true → +C-ig egyezés), szam (szám, ±∞, „nincs”), halmaz (intervallumok),
   egyenesek (y = mx + b, több is, ;-vel), lista (számok ;-vel, vagy „nincs”), pontok ((x; y) párok).
   Az összevetés számszerű: bármely helyes alak elfogadott (5√x·cos 3x = 5x^(1/2)cos(3x)). */
(function () {
  'use strict';
  const M = window.M;
  const VAL = (window.VAL = {});
  const INF = /^(\+?(∞|inf|infinity|vegtelen|végtelen|plusz ?végtelen))$/i;
  const MINF = /^-(∞|inf|infinity|vegtelen|végtelen)$/i;
  const tiszta = (s) => String(s || '').trim().replace(/[−–]/g, '-').replace(/\s+/g, ' ');

  /** Szám beolvasása: „-1,5”, „2/3”, „sqrt(2)/2”, „pi/4”, „e^2”, „∞”, „nincs” */
  VAL.szam = function (s) {
    s = tiszta(s);
    if (!s) throw { msg: 'Üres' };
    const t = s.replace(/\s/g, '');
    if (INF.test(t)) return { v: Infinity, tex: '\\infty' };
    if (MINF.test(t)) return { v: -Infinity, tex: '-\\infty' };
    if (/^(nincs|nemlétezik|nemletezik|n\.?l\.?|-)$/i.test(t)) return { v: NaN, nincs: true, tex: '\\text{nincs}' };
    const e = M.parse(s);
    if (M.dep(e, 'x') || M.dep(e, 'n') || M.dep(e, 't')) throw { msg: 'Számot várok, nem kifejezést' };
    const v = M.ev(e, {});
    if (!isFinite(v)) throw { msg: 'Nem értelmezhető szám' };
    const tizedes = (s.match(/[.,](\d+)/) || [, ''])[1].length;
    return { v, tex: M.tex(M.simp(e)), tizedes };
  };

  /** Lista: „-1; 2”, „-1, 2” (vessző + szóköz), „nincs” */
  const darabol = (s) => {
    s = tiszta(s);
    if (/^(nincs|nincsen|üres|ures|∅|-)$/i.test(s)) return [];
    if (s.includes(';')) return s.split(';').map((x) => x.trim()).filter(Boolean);
    if (/,\s/.test(s)) return s.split(/,\s+/).map((x) => x.trim()).filter(Boolean);
    return [s];
  };

  /* ---------- Intervallumok ---------- */
  const vegpont = (s) => {
    s = s.trim();
    if (/^\+?(∞|inf|végtelen|vegtelen)$/i.test(s)) return Infinity;
    if (/^-(∞|inf|végtelen|vegtelen)$/i.test(s)) return -Infinity;
    return VAL.szam(s).v;
  };
  /** Halmaz beolvasása → { iv: [{a, b, ac, bc}], ki: [kizárt pontok] } */
  VAL.halmaz = function (s) {
    s = tiszta(s).replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/ℝ/g, 'R').replace(/\\/g, '\\');
    if (!s) throw { msg: 'Üres' };
    let m = s.match(/^I?R\s*(?:\\\s*\{(.*)\})?$/i) || s.match(/^I?R\s*(?:\\|-|minusz)\s*\{(.*)\}$/i);
    if (m) {
      const ki = m[1] ? darabol(m[1]).map(vegpont) : [];
      return { iv: [{ a: -Infinity, b: Infinity, ac: false, bc: false }], ki };
    }
    if (/^(üres|ures|∅|nincs)$/i.test(s)) return { iv: [], ki: [] };
    if (/x/.test(s)) return egyenlotlenseg(s);
    const reszek = s.split(/\s*(?:∪|\bU\b|\bu\b|\bés\b|\bvagy\b|\|)\s*/).filter(Boolean);
    const iv = reszek.map((r) => {
      r = r.trim();
      const bal = r[0], jobb = r[r.length - 1];
      if (!'[](' .includes(bal) || !'[])'.includes(jobb)) throw { msg: 'Intervallumot várok, pl. (-∞, 2] vagy [1, 3)' };
      const belso = r.slice(1, -1);
      const sep = belso.includes(';') ? ';' : ',';
      const [aS, bS, extra] = belso.split(sep);
      if (bS == null || extra != null) throw { msg: 'A két végpontot vesszővel válaszd el: [1, 3)' };
      return { a: vegpont(aS), b: vegpont(bS), ac: bal === '[', bc: jobb === ']' };
    });
    return { iv, ki: [] };
  };
  function egyenlotlenseg(s) {
    // „-2 <= x < 3”, „x > 1”, „x >= -1,5 és x < 3” (metszet)
    const feltetelek = s.split(/\s*(?:és|and|&|,\s)\s*/).filter(Boolean);
    let iv = [{ a: -Infinity, b: Infinity, ac: false, bc: false }];
    for (const f of feltetelek) {
      const r = f.replace(/\s/g, '');
      let m;
      let uj;
      if ((m = r.match(/^(.+?)(<=|<)x(<=|<)(.+)$/))) uj = { a: vegpont(m[1]), ac: m[2] === '<=', b: vegpont(m[4]), bc: m[3] === '<=' };
      else if ((m = r.match(/^(.+?)(>=|>)x(>=|>)(.+)$/))) uj = { b: vegpont(m[1]), bc: m[2] === '>=', a: vegpont(m[4]), ac: m[3] === '>=' };
      else if ((m = r.match(/^x(<=|<|>=|>)(.+)$/))) {
        const v = vegpont(m[2]);
        uj = m[1][0] === '<' ? { a: -Infinity, ac: false, b: v, bc: m[1] === '<=' } : { a: v, ac: m[1] === '>=', b: Infinity, bc: false };
      } else if ((m = r.match(/^x(!=|≠|<>)(.+)$/))) {
        return { iv, ki: [vegpont(m[2])] };
      } else throw { msg: `Nem értem: „${f}”` };
      iv = iv.map((x) => metsz(x, uj)).filter(Boolean);
    }
    return { iv, ki: [] };
  }
  const metsz = (x, y) => {
    let a = x.a, ac = x.ac, b = x.b, bc = x.bc;
    if (y.a > a || (y.a === a && !y.ac)) { a = y.a; ac = y.ac && (y.a !== x.a || x.ac); }
    if (y.b < b || (y.b === b && !y.bc)) { b = y.b; bc = y.bc && (y.b !== x.b || x.bc); }
    if (a > b || (a === b && !(ac && bc))) return null;
    return { a, b, ac, bc };
  };
  VAL.benne = (H, x) => !H.ki.some((p) => Math.abs(p - x) < 1e-9) && H.iv.some((i) => (x > i.a || (i.ac && Math.abs(x - i.a) < 1e-9)) && (x < i.b || (i.bc && Math.abs(x - i.b) < 1e-9)));
  /** laza: azok a pontok, ahol a végpont zártsága nem számít (pl. a szélsőérték helye a monotonitási intervallum végén). */
  VAL.halmazEgyezik = (A, B, laza = []) => {
    // a kerekítési hibával eltérő végpontokat (1/√2 és √2/2) egy pontnak vesszük
    const ps = [];
    const snap = (p) => {
      if (!isFinite(p)) return p;
      const q = ps.find((q) => Math.abs(q - p) <= 1e-9 * Math.max(1, Math.abs(p)));
      if (q !== undefined) return q;
      ps.push(p);
      return p;
    };
    const norm = (H) => ({ iv: H.iv.map((i) => ({ ...i, a: snap(i.a), b: snap(i.b) })), ki: H.ki.map(snap) });
    B = norm(B); A = norm(A);
    laza = laza.map(snap);
    const pontok = new Set([-1e6, 1e6]);
    for (const H of [A, B]) {
      H.iv.forEach((i) => { [i.a, i.b].forEach((p) => isFinite(p) && pontok.add(p)); });
      H.ki.forEach((p) => pontok.add(p));
    }
    const s = [...pontok].sort((a, b) => a - b);
    const proba = [];
    s.forEach((p, i) => { if (!laza.includes(p)) proba.push(p); proba.push(p - 1e-4, p + 1e-4); if (i) proba.push((p + s[i - 1]) / 2); });
    return proba.every((x) => VAL.benne(A, x) === VAL.benne(B, x));
  };
  /** Halmaz TeX-ben, a tanár jelölésével: (a, b), [a, b), ℝ \ {1, 2} */
  VAL.halmazTex = (H) => {
    const v = (x) => {
      if (x === Infinity) return '\\infty';
      if (x === -Infinity) return '-\\infty';
      try { return M.tex(M.E(M.Q.of(x))); } catch (e) { return M.fmt(x); }
    };
    if (!H.iv.length) return '\\emptyset';
    if (H.iv.length === 1 && H.iv[0].a === -Infinity && H.iv[0].b === Infinity) return H.ki.length ? `\\mathbb{R} \\setminus \\{${H.ki.map(v).join(',\\, ')}\\}` : '\\mathbb{R}';
    return H.iv.map((i) => `${i.ac ? '[' : '('}${v(i.a)},\\, ${v(i.b)}${i.bc ? ']' : ')'}`).join(' \\cup ');
  };

  /* ---------- Kifejezések összevetése ---------- */
  function mintapontok(spec) {
    const [a, b] = spec.tart || [-4, 4];
    const pts = [];
    for (let i = 0; i < 40 && pts.length < 14; i++) pts.push(a + ((b - a) * (i * 0.6180339887 % 1)));
    return pts;
  }
  function kifEgyezik(user, helyes, spec) {
    const fu = (x) => M.ev(user, { x, n: x, t: x, C: 0 });
    const fh = (x) => M.ev(helyes, { x, n: x, t: x, C: 0 });
    let db = 0, nan = 0, kul = null;
    for (const x of mintapontok(spec)) {
      const h = fh(x);
      if (!isFinite(h)) continue;
      const u = fu(x);
      if (!isFinite(u)) { nan++; continue; } // szűkebb értelmezési tartományú, de egyenlő alak (pl. ln x az ln|x| helyett) még jó
      if (spec.primitiv) {
        const d = u - h;
        if (kul === null) kul = d;
        else if (Math.abs(d - kul) > 1e-6 * Math.max(1, Math.abs(h))) return false;
      } else if (Math.abs(u - h) > 1e-7 * Math.max(1, Math.abs(h))) return false;
      db++;
    }
    return db >= 4 && nan <= db * 1.3;
  }

  /* ---------- Egy mező ellenőrzése ---------- */
  VAL.ellenoriz = function (spec, input) {
    const s = tiszta(input);
    if (!s) return { ok: false, ures: true, msg: 'Írd be a választ.' };
    try {
      switch (spec.tipus) {
        case 'kif': {
          const e = M.parse(s);
          const ok = kifEgyezik(e, spec.helyes, spec);
          let msg = '';
          if (ok && spec.primitiv && !M.vanC(e)) msg = 'Jó, de a végére kell a + c!';
          return { ok, msg, figy: !!msg };
        }
        case 'szam': {
          const u = VAL.szam(s);
          const h = spec.helyes;
          if (Number.isNaN(h)) return { ok: !!u.nincs };
          if (!isFinite(h)) return u.nincs ? { ok: false, msg: 'Valóban nem konvergens — de a tanár jelölésével a határérték ∞ vagy −∞. Melyik?' } : { ok: u.v === h };
          if (u.nincs || !isFinite(u.v)) return { ok: false };
          let tol = spec.tol ?? 1e-6 * Math.max(1, Math.abs(h));
          if (u.tizedes && spec.kerekit !== false) tol = Math.max(tol, 0.51 * Math.pow(10, -u.tizedes));
          const ok = Math.abs(u.v - h) <= tol;
          const msg = ok && u.tizedes && Math.abs(u.v - h) > 1e-9 ? 'Kerekítve jó.' : '';
          return { ok, msg };
        }
        case 'halmaz': {
          const H = VAL.halmaz(s);
          return { ok: VAL.halmazEgyezik(H, spec.helyes, spec.laza) };
        }
        case 'egyenesek': {
          const darabok = darabol(s).flatMap((x) => x.split(/\s+(?:és|vagy)\s+/));
          const u = darabok.map((d) => {
            const e = M.parse(d);
            const f = (x) => M.ev(e, { x });
            const b = f(0), m = f(1) - f(0);
            if (Math.abs(f(2) - (2 * m + b)) > 1e-7 * Math.max(1, Math.abs(b))) throw { msg: 'Ez nem egyenes (y = m·x + b alakot várok)' };
            return { m, b };
          });
          const h = spec.helyes.slice();
          if (u.length !== h.length) return { ok: false, msg: h.length > 1 ? `${h.length} egyenes a megoldás.` : '' };
          const ok = u.every((l) => { const i = h.findIndex((k) => Math.abs(k.m - l.m) < 1e-6 && Math.abs(k.b - l.b) < 1e-6); if (i < 0) return false; h.splice(i, 1); return true; });
          return { ok };
        }
        case 'lista': {
          const u = darabol(s).map((d) => VAL.szam(d).v);
          const h = spec.helyes.slice();
          if (u.length !== h.length) return { ok: false };
          const ok = u.every((v) => { const i = h.findIndex((k) => Math.abs(k - v) < (spec.tol || 1e-6)); if (i < 0) return false; h.splice(i, 1); return true; });
          return { ok };
        }
        case 'pontok': {
          const u = pontParse(s);
          const h = spec.helyes.slice();
          if (u.length !== h.length) return { ok: false };
          const tol = spec.tol || 1e-6;
          const ok = u.every(([x, y]) => { const i = h.findIndex(([a, b]) => Math.abs(a - x) < tol && Math.abs(b - y) < Math.max(tol, 1e-6 * Math.abs(b))); if (i < 0) return false; h.splice(i, 1); return true; });
          return { ok };
        }
      }
    } catch (e) {
      return { ok: false, hiba: true, msg: e.msg || String(e.message || e) };
    }
    return { ok: false };
  };
  function pontParse(s) {
    if (/^(nincs|nincsen|∅|-)$/i.test(s.trim())) return [];
    const out = [];
    let mely = 0, start = -1;
    for (let i = 0; i < s.length; i++) {
      if (s[i] === '(') { if (mely === 0) start = i + 1; mely++; }
      else if (s[i] === ')') {
        mely--;
        if (mely === 0) {
          const belso = s.slice(start, i);
          let m2 = 0, hol = -1;
          for (let j = 0; j < belso.length; j++) {
            if (belso[j] === '(') m2++; else if (belso[j] === ')') m2--;
            else if (m2 === 0 && (belso[j] === ';' || (belso[j] === ',' && /\s/.test(belso[j + 1] || '')))) { hol = j; break; }
          }
          // tizedespontos írásnál a sima vessző is elválaszt: (1,2) → x = 1, y = 2
          if (hol < 0 && (belso.match(/,/g) || []).length === 1) hol = belso.indexOf(',');
          if (hol < 0) throw { msg: 'Pontot így írj: (1, 2)' };
          out.push([VAL.szam(belso.slice(0, hol)).v, VAL.szam(belso.slice(hol + 1)).v]);
        }
      }
    }
    if (!out.length) throw { msg: 'Pontot így írj: (1, 2)' };
    return out;
  }

  /** Élő előnézet a beíráshoz (TeX vagy hibaüzenet). */
  VAL.elonezet = function (spec, input) {
    const s = tiszta(input);
    if (!s) return { tex: '' };
    try {
      switch (spec.tipus) {
        case 'kif': return { tex: M.tex(M.simp(M.parse(s))) };
        case 'szam': return { tex: VAL.szam(s).tex };
        case 'halmaz': return { tex: VAL.halmazTex(VAL.halmaz(s)) };
        case 'egyenesek': return { tex: darabol(s).map((d) => 'y = ' + M.tex(M.simp(M.parse(d)))).join(';\\quad ') };
        case 'lista': { const l = darabol(s); return { tex: l.length ? l.map((d) => VAL.szam(d).tex).join(';\\ ') : '\\text{nincs}' }; }
        case 'pontok': { const p = pontParse(s); return { tex: p.length ? p.map(([x, y]) => `(${M.fmt(x)};\\, ${M.fmt(y)})`).join(';\\ ') : '\\text{nincs}' }; }
      }
    } catch (e) { return { hiba: e.msg || 'Nem értem' }; }
    return { tex: '' };
  };

  const PLACE = {
    kif: 'pl. 3x^2 - sqrt(x) + 1/x',
    szam: 'pl. 2/3, -1.5, sqrt(3)/2, ∞',
    halmaz: 'pl. (-∞, 2] ∪ [3, 5)   vagy   R\\{1}',
    egyenesek: 'pl. y = 2x - 3   (több: ;-vel)',
    lista: 'pl. -1; 2   vagy   nincs',
    pontok: 'pl. (0, 1); (2, ln 5)',
  };
  const GOMBOK = {
    kif: ['√', '^', '/', '(', ')', 'π', 'e^(', 'ln(', 'sin(', 'cos(', 'tg(', 'arctg(', '+c'],
    szam: ['√', '/', 'π', 'e', 'ln(', '∞', '-∞', 'nincs'],
    halmaz: ['(', ')', '[', ']', ',', '∞', '-∞', '∪', 'R\\{'],
    egyenesek: ['y = ', 'x', '√', '/', ';'],
    lista: [';', '/', '√', 'π', 'nincs'],
    pontok: ['(', ';', ')', '√', 'ln(', 'e', 'nincs'],
  };

  /**
   * Válaszmező DOM-ja. spec: { tipus, nev (TeX), helyes, … }. Vissza: { el, input, ellenoriz() → eredmény, mutat(eredmény) }
   */
  VAL.mezo = function (spec, onEnter) {
    const T = window.LEV ? window.LEV.T : (s) => s;
    const wrap = document.createElement('div');
    wrap.className = 'vm';
    wrap.innerHTML = `
      <label class="vm-nev">${T(spec.nev || '')}${spec.utana ? ` <span class="vm-ut">${spec.utana}</span>` : ''}</label>
      <div class="vm-sor">
        <input class="vm-in" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${spec.place || (spec.tipus === 'kif' && spec.primitiv ? 'pl. x^3/3 - cos(x) + c' : PLACE[spec.tipus]) || ''}">
        <span class="vm-jel" aria-live="polite"></span>
      </div>
      <div class="vm-elo"></div>
      <div class="vm-gombok">${(GOMBOK[spec.tipus] || []).map((g) => `<button type="button" tabindex="-1" data-g="${g.replace(/"/g, '&quot;')}">${g.replace('(', '').replace('R\\{', 'ℝ∖{') || g}</button>`).join('')}</div>
      <div class="vm-msg"></div>`;
    const inp = wrap.querySelector('.vm-in');
    const elo = wrap.querySelector('.vm-elo');
    const jel = wrap.querySelector('.vm-jel');
    const msg = wrap.querySelector('.vm-msg');
    const frissit = () => {
      wrap.classList.remove('ok', 'rossz', 'figy');
      jel.textContent = ''; msg.textContent = '';
      const p = VAL.elonezet(spec, inp.value);
      elo.innerHTML = p.hiba ? `<span class="vm-hiba">${p.hiba}</span>` : p.tex ? '= ' + T(p.tex) : '';
    };
    inp.addEventListener('input', frissit);
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); onEnter && onEnter(); } });
    wrap.querySelector('.vm-gombok').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      let g = b.dataset.g;
      if (g === '√') g = 'sqrt(';
      const a = inp.selectionStart ?? inp.value.length, z = inp.selectionEnd ?? a;
      inp.value = inp.value.slice(0, a) + g + inp.value.slice(z);
      inp.focus();
      inp.setSelectionRange(a + g.length, a + g.length);
      frissit();
    });
    const ctl = {
      el: wrap, input: inp, spec,
      ellenoriz() { const r = VAL.ellenoriz(spec, inp.value); ctl.mutat(r); return r; },
      mutat(r) {
        wrap.classList.toggle('ok', !!r.ok && !r.figy);
        wrap.classList.toggle('figy', !!r.ok && !!r.figy);
        wrap.classList.toggle('rossz', !r.ok && !r.ures);
        jel.textContent = r.ures ? '' : r.ok ? '✓' : '✗';
        msg.innerHTML = r.msg ? r.msg : '';
        if (!r.ok && !r.ures && !r.hiba) wrap.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(-3px)' }, { transform: 'translateX(0)' }], { duration: 360 });
      },
      helyesMutat() {
        msg.innerHTML = 'Helyes válasz: ' + T(spec.tex || '');
      },
    };
    return ctl;
  };
})();
