/* Ábrák (window.GRAF): SVG-grafikon tengelyekkel, függvénygörbe, érintő, pont, aszimptota, terület,
   sokszög (trapéz, téglalap), forgástest-vázlat, valamint számegyenes és előjeltáblázat.
   Minden szín CSS-osztályból jön (k1…k6, ok, bad), így a világos / sötét mód magától követi.
   A levezetés lépései ugyanarra az ábrára rajzolnak: a lejátszó visszalépéskor reset()-el és újrajátssza. */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const reduce = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (tag, attrs = {}, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) if (v != null) n.setAttribute(k, v);
    if (parent) parent.appendChild(n);
    return n;
  };
  const fmt = (v) => {
    const r = Math.round(v * 1000) / 1000;
    return String(r).replace('-', '−');
  };
  /** „Szép” rácsköz: 1, 2, 5 × 10^k */
  const lepes = (span, cel = 8) => {
    const nyers = span / cel;
    const p = Math.pow(10, Math.floor(Math.log10(nyers)));
    const m = nyers / p;
    return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
  };

  const GRAF = (window.GRAF = {});

  /**
   * Új grafikon. o: { x: [min, max], y: [min, max], w?: 640, h?: 400, pi?: true (π-osztás az x-tengelyen) }
   */
  GRAF.make = function (host, o) {
    const W = o.w || 640, H = o.h || 400;
    const pad = { l: 34, r: 16, t: 14, b: 26 };
    let [x0, x1] = o.x, [y0, y1] = o.y;
    const sx = (x) => pad.l + ((x - x0) / (x1 - x0)) * (W - pad.l - pad.r);
    const sy = (y) => pad.t + ((y1 - y) / (y1 - y0)) * (H - pad.t - pad.b);
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'graf', role: 'img', 'aria-label': o.cim || 'Függvényábra' });
    host.replaceChildren(svg);
    const defs = el('defs', {}, svg);
    const clipId = 'gc' + Math.random().toString(36).slice(2, 8);
    const cp = el('clipPath', { id: clipId }, defs);
    el('rect', { x: pad.l, y: pad.t, width: W - pad.l - pad.r, height: H - pad.t - pad.b }, cp);
    const racs = el('g', { class: 'g-racs' }, svg);
    const reteg = el('g', { 'clip-path': `url(#${clipId})` }, svg);
    const felso = el('g', {}, svg);

    function tengelyek() {
      racs.replaceChildren();
      const dx = o.pi ? Math.PI / (x1 - x0 > 8 ? 2 : 6) : lepes(x1 - x0, W > 500 ? 10 : 7);
      const dy = lepes(y1 - y0, 7);
      for (let x = Math.ceil(x0 / dx) * dx; x <= x1 + 1e-9; x += dx) {
        if (Math.abs(x) < 1e-9) continue;
        el('line', { x1: sx(x), y1: pad.t, x2: sx(x), y2: H - pad.b, class: 'g-r' }, racs);
        const t = el('text', { x: sx(x), y: Math.min(H - pad.b + 16, Math.max(pad.t + 12, sy(0) + 16)), class: 'g-t', 'text-anchor': 'middle' }, racs);
        t.textContent = o.pi ? piFmt(x) : fmt(x);
      }
      for (let y = Math.ceil(y0 / dy) * dy; y <= y1 + 1e-9; y += dy) {
        if (Math.abs(y) < 1e-9) continue;
        el('line', { x1: pad.l, y1: sy(y), x2: W - pad.r, y2: sy(y), class: 'g-r' }, racs);
        const t = el('text', { x: Math.max(pad.l - 4, Math.min(W - pad.r - 4, sx(0) - 5)), y: sy(y) + 4, class: 'g-t', 'text-anchor': 'end' }, racs);
        t.textContent = fmt(y);
      }
      if (y0 <= 0 && y1 >= 0) el('line', { x1: pad.l, y1: sy(0), x2: W - pad.r + 6, y2: sy(0), class: 'g-ax', 'marker-end': '' }, racs);
      if (x0 <= 0 && x1 >= 0) el('line', { x1: sx(0), y1: H - pad.b, x2: sx(0), y2: pad.t - 6, class: 'g-ax' }, racs);
      if (y0 <= 0 && y1 >= 0) { const t = el('text', { x: W - pad.r, y: sy(0) - 6, class: 'g-t g-axn', 'text-anchor': 'end' }, racs); t.textContent = o.xn || 'x'; }
      if (x0 <= 0 && x1 >= 0) { const t = el('text', { x: sx(0) + 6, y: pad.t + 10, class: 'g-t g-axn' }, racs); t.textContent = o.yn || 'y'; }
    }
    const piFmt = (x) => {
      const k = Math.round((x / Math.PI) * 6);
      const g = (a, b) => (b ? g(b, a % b) : Math.abs(a));
      const d = g(k, 6) || 1;
      const p = k / d, q = 6 / d;
      const sz = p === 1 ? '' : p === -1 ? '−' : String(p).replace('-', '−');
      return q === 1 ? sz + 'π' : sz + 'π/' + q;
    };
    tengelyek();

    const elemek = {};
    const anim = (node, kind, ms = 900, delay = 0) => {
      if (reduce() || !G.animal) return;
      if (kind === 'draw') {
        const len = node.getTotalLength ? node.getTotalLength() : 1000;
        node.style.strokeDasharray = `${len} ${len}`;
        node.style.strokeDashoffset = len;
        node.getBoundingClientRect();
        node.style.transition = `stroke-dashoffset ${ms}ms cubic-bezier(.4,.1,.2,1) ${delay}ms`;
        node.style.strokeDashoffset = 0;
        setTimeout(() => { node.style.strokeDasharray = node.dataset.dash || ''; node.style.transition = ''; }, ms + delay + 50);
      } else if (kind === 'pop') {
        node.style.transformOrigin = 'center'; node.style.transformBox = 'fill-box';
        node.animate([{ transform: 'scale(0)', opacity: 0 }, { transform: 'scale(1.35)', opacity: 1, offset: 0.7 }, { transform: 'scale(1)', opacity: 1 }], { duration: 520, delay, easing: 'cubic-bezier(.2,.8,.2,1.2)', fill: 'backwards' });
      } else if (kind === 'fade') {
        node.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ms, delay, easing: 'ease-out', fill: 'backwards' });
      } else if (kind === 'sweep') {
        // balról jobbra „feltöltődik” (terület)
        const id = 'sw' + Math.random().toString(36).slice(2, 8);
        const c = el('clipPath', { id }, defs);
        const r = el('rect', { x: pad.l, y: 0, width: 0, height: H }, c);
        node.setAttribute('clip-path', `url(#${id})`);
        r.animate([{ width: '0px' }, { width: W + 'px' }], { duration: ms, delay, easing: 'cubic-bezier(.4,.1,.2,1)', fill: 'forwards' });
        setTimeout(() => { node.removeAttribute('clip-path'); c.remove(); }, ms + delay + 60);
      }
    };
    const tarol = (id, node) => { if (id) { if (elemek[id]) elemek[id].remove(); elemek[id] = node; } return node; };

    /** Mintavételezett útvonal; szakadásnál (NaN, nagy ugrás) új szakasz. */
    function ut(f, a, b, n = 600) {
      let d = '', toll = false, py = null;
      const lim = (y1 - y0) * 4;
      for (let i = 0; i <= n; i++) {
        const x = a + ((b - a) * i) / n;
        const y = f(x);
        if (!isFinite(y) || Math.abs(y) > 1e6) { toll = false; py = null; continue; }
        const yc = Math.max(y0 - lim, Math.min(y1 + lim, y));
        if (py !== null && Math.abs(yc - py) > (y1 - y0) * 1.5 && Math.sign(yc - (y0 + y1) / 2) !== Math.sign(py - (y0 + y1) / 2)) toll = false;
        d += (toll ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(yc).toFixed(1);
        toll = true; py = yc;
      }
      return d;
    }

    const G = {
      svg, sx, sy, animal: true, nezet: { x: [x0, x1], y: [y0, y1] },
      /** Függvénygörbe. f: JS-függvény. o: {k, id, anim, from, to, w, dash, ms} */
      fn(f, op = {}) {
        const p = el('path', { d: ut(f, op.from ?? x0, op.to ?? x1, op.n), class: `g-fn ${op.k || 'k1'}${op.dash ? ' g-dash' : ''}${op.halv ? ' g-halv' : ''}`, 'stroke-width': op.w }, reteg);
        if (op.dash) p.dataset.dash = '7 6';
        tarol(op.id, p);
        if (op.anim !== false) anim(p, 'draw', op.ms || 1100, op.delay || 0);
        return p;
      },
      /** Szakasz (vagy egyenes, ha végtelenre nyújtjuk). */
      vonal(xa, ya, xb, yb, op = {}) {
        const p = el('line', { x1: sx(xa), y1: sy(ya), x2: sx(xb), y2: sy(yb), class: `g-ln ${op.k || 'k2'}${op.dash ? ' g-dash' : ''}`, 'stroke-width': op.w }, reteg);
        if (op.dash) p.dataset.dash = '7 6';
        tarol(op.id, p);
        if (op.anim !== false) anim(p, 'draw', op.ms || 700, op.delay || 0);
        return p;
      },
      /** y = m·x + b egyenes a teljes nézeten. */
      egyenes(m, b, op = {}) { return G.vonal(x0 - 1, m * (x0 - 1) + b, x1 + 1, m * (x1 + 1) + b, op); },
      fugg(x, op = {}) { return G.vonal(x, y0 - 1, x, y1 + 1, { dash: true, k: 'g-asz', ...op }); },
      vizsz(y, op = {}) { return G.vonal(x0 - 1, y, x1 + 1, y, { dash: true, k: 'g-asz', ...op }); },
      /** Pont: o.ures = lyuk (üres karika), o.cimke = felirat */
      pont(x, y, op = {}) {
        const g = el('g', { class: `g-pt ${op.k || 'k2'}${op.ures ? ' ures' : ''}` }, felso);
        el('circle', { cx: sx(x), cy: sy(y), r: op.r || 5.5 }, g);
        if (op.cimke) {
          const t = el('text', { x: sx(x) + (op.dx ?? 9), y: sy(y) + (op.dy ?? -9), class: 'g-pl', 'text-anchor': op.anchor || 'start' }, g);
          t.textContent = op.cimke;
        }
        tarol(op.id, g);
        if (op.anim !== false) anim(g, 'pop', 0, op.delay || 0);
        return g;
      },
      szoveg(x, y, s, op = {}) {
        const t = el('text', { x: sx(x), y: sy(y), class: `g-pl ${op.k || ''}`, 'text-anchor': op.anchor || 'middle' }, felso);
        t.textContent = s;
        tarol(op.id, t);
        if (op.anim !== false) anim(t, 'fade', 500, op.delay || 0);
        return t;
      },
      /** Terület f és g között [a, b]-n (g alapból 0). */
      terulet(f, g, a, b, op = {}) {
        g = g || (() => 0);
        const n = 240;
        let d = '';
        for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n; d += (i ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(f(x)).toFixed(1); }
        for (let i = n; i >= 0; i--) { const x = a + ((b - a) * i) / n; d += 'L' + sx(x).toFixed(1) + ' ' + sy(g(x)).toFixed(1); }
        const p = el('path', { d: d + 'Z', class: `g-area ${op.k || 'k3'}` }, reteg);
        reteg.insertBefore(p, reteg.firstChild);
        tarol(op.id, p);
        if (op.anim !== false) anim(p, 'sweep', op.ms || 1200, op.delay || 0);
        return p;
      },
      /** Sokszög (trapéz, téglalap…) adatkoordinátákban: [[x,y], …] */
      sokszog(pts, op = {}) {
        const d = pts.map(([x, y], i) => (i ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(y).toFixed(1)).join('') + 'Z';
        const p = el('path', { d, class: `g-poly ${op.k || 'k4'}` }, reteg);
        tarol(op.id, p);
        if (op.anim !== false) anim(p, 'fade', 600, op.delay || 0);
        return p;
      },
      /** Forgástest-vázlat: f görbe tükörképe és ellipszis-szeletek [a, b]-n. */
      forgas(f, a, b, op = {}) {
        const g = el('g', { class: `g-rot ${op.k || 'k3'}` }, reteg);
        el('path', { d: ut(f, a, b, 200), class: 'g-fn' }, g);
        el('path', { d: ut((x) => -f(x), a, b, 200), class: 'g-fn' }, g);
        const n = op.n || 9;
        const ry = (y) => Math.abs(sy(y) - sy(0));
        for (let i = 0; i <= n; i++) {
          const x = a + ((b - a) * i) / n;
          const r = ry(f(x));
          const e = el('ellipse', { cx: sx(x), cy: sy(0), rx: Math.max(2, r * 0.22), ry: r, class: i === 0 || i === n ? 'g-rot-e szel' : 'g-rot-e' }, g);
          if (op.anim !== false) anim(e, 'fade', 400, (op.delay || 0) + 120 * i);
        }
        tarol(op.id, g);
        if (op.anim !== false) anim(g, 'fade', 500, op.delay || 0);
        return g;
      },
      torol(id) { if (elemek[id]) { elemek[id].remove(); delete elemek[id]; } },
      /** Minden rajz törlése (a tengelyek maradnak). */
      reset() { reteg.replaceChildren(); felso.replaceChildren(); for (const k in elemek) delete elemek[k]; },
      /** Új nézet (tengelyek újra), a rajzok törlődnek. */
      ujNezet(x, y) { [x0, x1] = x; [y0, y1] = y; G.nezet = { x, y }; G.reset(); tengelyek(); },
    };
    return G;
  };

  /**
   * Számegyenes több sorral (értelmezési tartomány: feltételenként egy sor, alul a metszet).
   * o: { min, max, sorok: [{ cimke (HTML/TeX szöveg), halmaz: [{a, b, ac, bc}] (a/b lehet ±Infinity; ac/bc = zárt-e),
   *      ki?: [pontok] (kizárt pontok) , k: 'k1' }], jelolt: [számok a tengelyen] }
   */
  GRAF.szamegyenes = function (host, o) {
    const W = Math.max(300, Math.min(640, host.clientWidth || 640)), sorH = 46, H = o.sorok.length * sorH + 30; // keskeny képernyőn 1:1 méret, hogy a felirat olvasható maradjon
    const pad = { l: 16, r: 16 };
    const sx = (x) => pad.l + ((x - o.min) / (o.max - o.min)) * (W - pad.l - pad.r);
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'szegy', role: 'img', 'aria-label': 'Számegyenes' });
    host.replaceChildren(svg);
    const sorG = [];
    o.sorok.forEach((s, i) => {
      const y = 18 + i * sorH;
      const g = el('g', { class: `sz-sor ${s.k || 'k1'}${s.metszet ? ' metszet' : ''}` }, svg);
      el('line', { x1: pad.l, y1: y + 12, x2: W - pad.r, y2: y + 12, class: 'sz-ax' }, g);
      for (const iv of s.halmaz || []) {
        const a = isFinite(iv.a) ? sx(iv.a) : pad.l - 2, b = isFinite(iv.b) ? sx(iv.b) : W - pad.r + 2;
        el('line', { x1: a, y1: y + 12, x2: b, y2: y + 12, class: 'sz-bar' }, g);
        if (isFinite(iv.a)) el('circle', { cx: a, cy: y + 12, r: 6, class: iv.ac ? 'sz-zart' : 'sz-nyilt' }, g);
        if (isFinite(iv.b)) el('circle', { cx: b, cy: y + 12, r: 6, class: iv.bc ? 'sz-zart' : 'sz-nyilt' }, g);
      }
      for (const p of s.ki || []) el('circle', { cx: sx(p), cy: y + 12, r: 6, class: 'sz-nyilt sz-ki' }, g);
      const t = el('text', { x: pad.l, y: y - 1, class: 'sz-cimke' }, g);
      t.textContent = s.cimke || '';
      sorG.push(g);
    });
    const ty = H - 8;
    for (const p of o.jelolt || []) {
      const t = el('text', { x: sx(p), y: ty, class: 'sz-szam', 'text-anchor': 'middle' }, svg);
      t.textContent = fmt(p);
      el('line', { x1: sx(p), y1: 10, x2: sx(p), y2: ty - 12, class: 'sz-jel' }, svg);
    }
    return {
      svg,
      /** i-edik sor megjelenítése animációval */
      mutat(i, animal = true) {
        sorG.forEach((g, j) => g.classList.toggle('rejt', j > i));
        const g = sorG[i];
        if (g && animal && !reduce()) g.animate([{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' });
      },
    };
  };
})();
