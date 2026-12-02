/* Feladatmotor — a tanár ZH-feladattípusai egységes felülettel.
   KVF.mount(el, f, o) → ctl
     o: { exam, st (visszatöltendő állapot), ready(bool), auto(), submit(), regrade(r) }
     ctl.grade() → { pts, max, ok }      ctl.show(r, mode) → kirajzolja a megoldást ('gyak' | 'ertekel')
   Típusok: ih (igaz–hamis), kk (kakukktojás), fel (felsorolás), fog (fogalom saját szavakkal),
            par (párosítás), sor (sorrend), abmn (melyikre igaz: A / B / mindkettő / egyik sem). */
(function () {
  'use strict';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* keverés úgy, hogy ne a helyes sorrend jöjjön ki */
  const mix = (a) => { if (a.length < 2) return a.slice(); let b; do { b = shuffle(a); } while (b.every((x, i) => x === a[i])); return b; };
  const $ = (s, r) => r.querySelector(s);
  const $$ = (s, r) => [...r.querySelectorAll(s)];
  /* ékezet- és kisbetű-független összevetés: karakterenként, így az indexek az eredeti szöveggel egyeznek */
  const base = (c) => c.normalize('NFD').charAt(0).toLowerCase();
  const norm = (s) => [...String(s || '')].map(base).join('');
  const clean = (s) => norm(String(s || '').replace(/[₀-₉]/g, (c) => c.charCodeAt(0) - 0x2080)).replace(/[^a-z0-9]+/g, ' ').trim();
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  const LBL = { ih: 'Igaz vagy hamis', kk: 'Kakukktojás', fel: 'Felsorolás', fog: 'Fogalom', par: 'Párosítás', sor: 'Sorrend', abmn: 'Melyikre igaz?' };
  const ICO = { ih: '⚖️', kk: '🥚', fel: '✍️', fog: '💬', par: '🔗', sor: '🔢', abmn: '⚔️' };
  const ABMN = { a: 'A', b: 'B', m: 'Mindkettő', n: 'Egyik sem' };

  /* a mintaválaszban a kulcsgondolatok kiemelése (talált = zöld, hiányzó = narancs), egész szóra kiterjesztve */
  function markV(f, hit) {
    const ch = [...f.v], nv = ch.map(base).join(''), m = ch.map(() => -1);
    f.k.forEach((g, gi) => g.forEach((k) => {
      const nk = norm(k);
      if (!nk) return;
      let p = nv.indexOf(nk);
      while (p >= 0) { for (let j = p; j < p + nk.length; j++) if (m[j] < 0) m[j] = gi; p = nv.indexOf(nk, p + nk.length); }
    }));
    const word = (c) => /[\p{L}\p{N}-]/u.test(c);
    for (let j = 0; j < ch.length; j++) if (m[j] >= 0) {
      let a = j; while (a > 0 && m[a - 1] < 0 && word(ch[a - 1])) m[--a] = m[j];
      let b = j; while (b < ch.length - 1 && m[b + 1] < 0 && word(ch[b + 1])) m[++b] = m[j];
      j = b;
    }
    let out = '', cur = -1, buf = '';
    const flush = () => { if (buf) out += cur < 0 ? esc(buf) : `<mark class="${hit && hit[cur] ? 'on' : 'off'}">${esc(buf)}</mark>`; buf = ''; };
    ch.forEach((c, j) => { if (m[j] !== cur) { flush(); cur = m[j]; } buf += c; });
    flush();
    return out;
  }

  const TY = {};

  /* ---------- Igaz vagy hamis ---------- */
  TY.ih = {
    instant: true,
    max: () => 1,
    html: () => `<div class="ih-btns"><button class="ihb ih-i" data-v="1"><b>Igaz</b><span class="kbd">I</span></button><button class="ihb ih-h" data-v="0"><b>Hamis</b><span class="kbd">H</span></button></div>`,
    bind(el, f, st, o) {
      const mark = () => $$('.ihb', el).forEach((x) => x.classList.toggle('sel', st.v != null && (x.dataset.v === '1') === st.v));
      $$('.ihb', el).forEach((b) => b.addEventListener('click', () => {
        if (st.locked) return;
        st.v = b.dataset.v === '1';
        mark();
        o.ready(true);
        if (!o.exam) o.auto();
      }));
      mark();
      o.ready(st.v != null);
    },
    key(e, el) {
      const k = e.key.toLowerCase();
      if (k === 'i' || k === '1') { $('.ih-i', el).click(); return true; }
      if (k === 'h' || k === '2') { $('.ih-h', el).click(); return true; }
      return false;
    },
    grade: (f, st) => { const ok = st.v === f.a; return { pts: ok ? 1 : 0, max: 1, ok }; },
    show(el, f, st) {
      $$('.ihb', el).forEach((b) => {
        const v = b.dataset.v === '1';
        b.disabled = true;
        b.classList.remove('sel', 'ok', 'no', 'miss', 'dim');
        b.classList.add(v === f.a ? (st.v === v ? 'ok' : 'miss') : st.v === v ? 'no' : 'dim');
      });
      return `<p><b>${f.a ? 'Igaz.' : 'Hamis.'}</b> ${esc(f.x || '')}</p>`;
    },
    answer: (f) => `<b>${f.a ? 'Igaz' : 'Hamis'}.</b> ${esc(f.x || '')}`,
  };

  /* ---------- Kakukktojás: 4 jó + 1 oda nem illő ---------- */
  TY.kk = {
    instant: true,
    max: () => 1,
    html(f, st) {
      st.ord = st.ord || shuffle(f.o.map((_, i) => i));
      return `<div class="opts">${st.ord.map((k, j) => `<button class="opt" data-k="${k}"><span class="L">${j + 1}</span><span>${esc(f.o[k])}</span></button>`).join('')}</div>`;
    },
    bind(el, f, st, o) {
      const mark = () => $$('.opt', el).forEach((x) => x.classList.toggle('sel', +x.dataset.k === st.v));
      $$('.opt', el).forEach((b) => b.addEventListener('click', () => {
        if (st.locked) return;
        st.v = +b.dataset.k;
        mark();
        o.ready(true);
        if (!o.exam) o.auto();
      }));
      mark();
      o.ready(st.v != null);
    },
    key(e, el) {
      const n = '123456789'.indexOf(e.key), b = $$('.opt', el)[n];
      if (n >= 0 && b) { b.click(); return true; }
      return false;
    },
    grade: (f, st) => { const ok = st.v === f.a; return { pts: ok ? 1 : 0, max: 1, ok }; },
    show(el, f, st) {
      $$('.opt', el).forEach((b) => {
        const k = +b.dataset.k;
        b.disabled = true;
        b.classList.remove('sel', 'ok', 'no', 'miss', 'dim');
        b.classList.add(k === f.a ? (st.v === k ? 'ok' : 'miss') : st.v === k ? 'no' : 'dim');
      });
      return `<p><b>A kakukktojás: ${esc(f.o[f.a])}</b></p>${f.x ? `<p>${esc(f.x)}</p>` : ''}`;
    },
    answer: (f) => `Kakukktojás: <b>${esc(f.o[f.a])}</b>${f.x ? ` — ${esc(f.x)}` : ''}`,
  };

  /* ---------- Felsorolás: n mező, kulcsszavas javítás, „ez is jó volt” felülbírálással ---------- */
  // A zárójeles rövidítés pontosan beírva is jó: „CO”, „NOx”, „PM10”.
  const abbr = (v) => ((v.match(/\(([^)]*)\)/) || [])[1] || '').split(/[,;]/).map(clean).filter((x) => x.length >= 2);
  function felMatch(f, st) {
    const used = new Set();
    st.hits = (st.vals || []).map((v, i) => {
      const t = clean(v);
      if (t.length < 2) return -1;
      const j = f.lista.findIndex((l, x) => !used.has(x) && (l.k.some((k) => clean(k) && t.includes(clean(k))) || (t.length >= 5 && clean(l.v).includes(t)) || abbr(l.v).includes(t)));
      if (j >= 0) used.add(j);
      return j;
    });
    st.acc = st.acc || [];
    return st.hits.filter((j, i) => j >= 0 || st.acc.includes(i)).length;
  }
  TY.fel = {
    max: (f) => f.n,
    html(f, st) {
      st.vals = st.vals || Array(f.n).fill('');
      return `<p class="ans-hint">Írj ${f.n} elemet — elég a lényeg, egy-két kulcsszó.${f.lista.length > f.n ? ` A dián ${f.lista.length} van, bármelyik jó.` : ''}</p>
        <div class="fel-ins">${st.vals.map((v, i) => `<div class="fel-row"><span class="fel-n">${i + 1}.</span><input class="fel-in" data-i="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="${i < f.n - 1 ? 'next' : 'done'}" value="${esc(v)}" aria-label="${i + 1}. elem"><span class="fel-m"></span></div>`).join('')}</div>`;
    },
    bind(el, f, st, o) {
      const ins = $$('.fel-in', el);
      ins.forEach((inp, i) => {
        inp.addEventListener('input', () => { st.vals[i] = inp.value; });
        inp.addEventListener('keydown', (e) => {
          if (e.key !== 'Enter') return;
          e.preventDefault(); e.stopPropagation();
          if (ins[i + 1]) ins[i + 1].focus(); else o.submit();
        });
      });
      o.ready(true);
      if (fine && !o.exam && !o.noFocus) setTimeout(() => ins[0] && ins[0].focus({ preventScroll: true }), 80);
    },
    grade(f, st) { const pts = Math.min(f.n, felMatch(f, st)); return { pts, max: f.n, ok: pts >= f.n }; },
    adj(f, st, v) { st.acc = st.acc || []; if (!st.acc.includes(+v)) st.acc.push(+v); },
    show(el, f, st) {
      felMatch(f, st);
      $$('.fel-row', el).forEach((row, i) => {
        const inp = $('.fel-in', row), j = st.hits[i], acc = (st.acc || []).includes(i), empty = !clean(st.vals[i]);
        inp.disabled = true;
        row.classList.remove('ok', 'no');
        row.classList.add(j >= 0 || acc ? 'ok' : 'no');
        $('.fel-m', row).innerHTML = j >= 0 ? `✓ <small>${esc(f.lista[j].v)}</small>` : acc ? '✓ <small>elfogadva</small>' : empty ? '✕ <small>üres</small>' : `✕ <button class="mini" data-adj="${i}" title="Ha szerinted ez is jó volt (pl. elírás miatt nem ismerte fel)">Ez is jó volt</button>`;
      });
      const used = new Set(st.hits.filter((j) => j >= 0));
      return `<div class="fel-all"><div class="k">${f.lista.length > f.n ? `A teljes lista a dián (${f.lista.length} db, ebből válogathattál)` : 'A helyes lista'}</div>
        <ul>${f.lista.map((l, j) => `<li class="${used.has(j) ? 'hit' : ''}">${esc(l.v)}</li>`).join('')}</ul></div>${f.x ? `<p>${esc(f.x)}</p>` : ''}`;
    },
    answer: (f) => `<ul class="ans-list">${f.lista.map((l) => `<li>${esc(l.v)}</li>`).join('')}</ul>`,
  };

  /* ---------- Fogalom saját szavakkal: kulcsgondolat-keresés + önértékelés ---------- */
  TY.fog = {
    max: () => 2,
    html: (f, st) => `<textarea class="fog-in" rows="4" placeholder="Írd le a saját szavaiddal… (vagy mondd ki fejben, és nyomd meg az Ellenőrzést)">${esc(st.txt || '')}</textarea>`,
    bind(el, f, st, o) {
      const ta = $('.fog-in', el);
      ta.addEventListener('input', () => { st.txt = ta.value; });
      ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); e.stopPropagation(); o.submit(); } });
      o.ready(true);
      if (fine && !o.exam && !o.noFocus) setTimeout(() => ta.focus({ preventScroll: true }), 80);
    },
    grade(f, st) {
      const t = clean(st.txt);
      st.hit = f.k.map((g) => g.some((k) => clean(k) && t.includes(clean(k))));
      const n = st.hit.filter(Boolean).length, q = n / f.k.length;
      st.auto = !t ? 0 : q >= 0.75 ? 2 : q >= 0.4 ? 1 : 0;
      const pts = st.self != null ? st.self : st.auto;
      return { pts, max: 2, ok: pts === 2, self: true };
    },
    adj(f, st, v) { st.self = +v; },
    show(el, f, st) {
      $('.fog-in', el).disabled = true;
      const typed = !!clean(st.txt), p = st.self != null ? st.self : st.auto;
      return `<div class="fog-model"><div class="k">Mintaválasz${typed ? ' · zöld = benne volt a válaszodban, narancs = hiányzott' : ' · a kiemelt részek a kulcsgondolatok'}</div><p>${markV(f, typed ? st.hit : null)}</p></div>
        ${f.x ? `<p class="muted">💡 ${esc(f.x)}</p>` : ''}
        <div class="self"><span>${typed ? `A gép ${st.auto}/2 pontot adna. ` : ''}Te mennyit adnál magadnak?</span>
          <div class="self-b">${[[2, '✓ Tudtam'], [1, '½ Részben'], [0, '✕ Nem tudtam']].map(([v, l]) => `<button class="mini${p === v ? ' on' : ''}" data-adj="${v}">${l}</button>`).join('')}</div></div>`;
    },
    answer: (f) => esc(f.v),
  };

  /* ---------- Párosítás: sor kijelölése → hozzá illő szöveg a készletből ---------- */
  TY.par = {
    max: (f) => f.p.length,
    html(f, st) {
      st.ord = st.ord || mix(f.p.map((_, i) => i));
      st.m = st.m || f.p.map(() => -1);
      if (st.act == null) st.act = 0;
      return `<p class="ans-hint">Koppints egy sorra, aztán lent a hozzá illő szövegre. A betett szövegre koppintva kiveszed.</p>
        <div class="par-rows">${f.p.map((p, i) => `<div class="par-row" data-i="${i}"><div class="par-l"><span class="par-n">${i + 1}</span><span>${esc(p[0])}</span></div><div class="par-slot"></div></div>`).join('')}</div>
        <div class="par-pool">${st.ord.map((j) => `<button class="par-c" data-j="${j}">${esc(f.p[j][1])}</button>`).join('')}</div>`;
    },
    bind(el, f, st, o) {
      const paint = () => {
        $$('.par-row', el).forEach((r, i) => {
          r.classList.toggle('act', i === st.act && !st.locked);
          const j = st.m[i];
          $('.par-slot', r).innerHTML = j >= 0 ? `<button class="par-c in" data-j="${j}">${esc(f.p[j][1])}</button>` : '<span class="par-empty">ide jön a párja…</span>';
        });
        $$('.par-pool .par-c', el).forEach((b) => (b.hidden = st.m.includes(+b.dataset.j)));
        o.ready(st.m.every((j) => j >= 0));
      };
      el.addEventListener('click', (e) => {
        if (st.locked) return;
        const c = e.target.closest('.par-c'), row = e.target.closest('.par-row');
        if (c && c.classList.contains('in')) { const i = st.m.indexOf(+c.dataset.j); st.m[i] = -1; st.act = i; return paint(); }
        if (c) {
          let i = st.act;
          if (i == null || i < 0 || st.m[i] >= 0) i = st.m.indexOf(-1);
          if (i < 0) return;
          st.m[i] = +c.dataset.j;
          const after = st.m.findIndex((j, k) => k > i && j < 0);
          st.act = after >= 0 ? after : st.m.indexOf(-1);
          return paint();
        }
        if (row) { st.act = +row.dataset.i; paint(); }
      });
      paint();
    },
    grade(f, st) { const pts = st.m.filter((j, i) => j === i).length; return { pts, max: f.p.length, ok: pts === f.p.length }; },
    show(el, f, st) {
      $$('.par-row', el).forEach((r, i) => {
        const ok = st.m[i] === i;
        r.classList.remove('act', 'ok', 'no');
        r.classList.add(ok ? 'ok' : 'no');
        const j = st.m[i];
        $('.par-slot', r).innerHTML = `<div class="par-c in">${j >= 0 ? esc(f.p[j][1]) : '—'}</div>${ok ? '' : `<div class="par-fix">✓ ${esc(f.p[i][1])}</div>`}`;
      });
      $('.par-pool', el).hidden = true;
      $('.ans-hint', el).hidden = true;
      return f.x ? `<p>${esc(f.x)}</p>` : '';
    },
    answer: (f) => `<ul class="ans-list">${f.p.map((p) => `<li><b>${esc(p[0])}</b> → ${esc(p[1])}</li>`).join('')}</ul>`,
  };

  /* ---------- Sorrend: koppintsd sorban ---------- */
  TY.sor = {
    max: (f) => f.o.length,
    html(f, st) {
      st.ord = st.ord || mix(f.o.map((_, i) => i));
      st.seq = st.seq || [];
      return `<p class="ans-hint">${esc(f.hint || 'Koppintsd sorban az elemeket, az elsővel kezdve. Ha rosszul raktad, koppints rá, és visszakerül.')}</p><ol class="sor-seq"></ol><div class="sor-pool"></div>`;
    },
    bind(el, f, st, o) {
      const paint = () => {
        $('.sor-seq', el).innerHTML = f.o.map((_, i) => (st.seq[i] != null ? `<li><button class="sor-c in" data-k="${st.seq[i]}"><span class="sn">${i + 1}.</span>${esc(f.o[st.seq[i]])}</button></li>` : `<li class="empty"><span class="sn">${i + 1}.</span></li>`)).join('');
        $('.sor-pool', el).innerHTML = st.ord.filter((k) => !st.seq.includes(k)).map((k) => `<button class="sor-c" data-k="${k}">${esc(f.o[k])}</button>`).join('');
        o.ready(st.seq.length === f.o.length);
      };
      el.addEventListener('click', (e) => {
        if (st.locked) return;
        const c = e.target.closest('.sor-c');
        if (!c) return;
        const k = +c.dataset.k;
        if (c.classList.contains('in')) st.seq.splice(st.seq.indexOf(k), 1); else st.seq.push(k);
        paint();
      });
      paint();
    },
    grade(f, st) { const pts = st.seq.filter((k, i) => k === i).length; return { pts, max: f.o.length, ok: pts === f.o.length }; },
    show(el, f, st) {
      $('.sor-seq', el).innerHTML = f.o.map((_, i) => { const k = st.seq[i]; return `<li class="${k === i ? 'ok' : 'no'}"><div class="sor-c in"><span class="sn">${i + 1}.</span>${k != null ? esc(f.o[k]) : '—'}</div></li>`; }).join('');
      $('.sor-pool', el).hidden = true;
      $('.ans-hint', el).hidden = true;
      const all = st.seq.every((k, i) => k === i) && st.seq.length === f.o.length;
      return `${all ? '' : `<div class="fel-all"><div class="k">Helyes sorrend</div><ol>${f.o.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></div>`}${f.x ? `<p>${esc(f.x)}</p>` : ''}`;
    },
    answer: (f) => `<ol class="ans-list">${f.o.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>`,
  };

  /* ---------- Melyikre igaz? A / B / mindkettő / egyik sem (a párbajokból) ---------- */
  TY.abmn = {
    max: (f) => f.s.length,
    html: (f) => `<div class="abmn-key"><div><b class="ka">A</b> <span><b>${esc(f.a[0])}</b> — ${esc(f.a[1])}</span></div><div><b class="kb">B</b> <span><b>${esc(f.b[0])}</b> — ${esc(f.b[1])}</span></div></div>
      <div class="abmn-rows">${f.s.map((s, i) => `<div class="abmn-row" data-i="${i}"><div class="abmn-t"><span class="par-n">${i + 1}</span>${esc(s[0])}</div><div class="abmn-btns">${'abmn'.split('').map((c) => `<button data-c="${c}">${ABMN[c]}</button>`).join('')}</div><div class="abmn-why"></div></div>`).join('')}</div>`,
    bind(el, f, st, o) {
      st.v = st.v || [];
      const paint = () => {
        $$('.abmn-row', el).forEach((r, i) => $$('.abmn-btns button', r).forEach((b) => b.classList.toggle('sel', st.v[i] === b.dataset.c)));
        o.ready(f.s.every((_, k) => st.v[k]));
      };
      el.addEventListener('click', (e) => {
        const b = e.target.closest('.abmn-btns button');
        if (!b || st.locked) return;
        st.v[+b.closest('.abmn-row').dataset.i] = b.dataset.c;
        paint();
      });
      paint();
    },
    grade(f, st) { const pts = f.s.filter((s, i) => st.v[i] === s[1]).length; return { pts, max: f.s.length, ok: pts === f.s.length }; },
    show(el, f, st) {
      $$('.abmn-row', el).forEach((r, i) => {
        const good = f.s[i][1], ok = st.v[i] === good;
        r.classList.add(ok ? 'ok' : 'no');
        $$('.abmn-btns button', r).forEach((b) => { b.disabled = true; b.classList.remove('sel'); const c = b.dataset.c; b.classList.add(c === good ? (ok ? 'ok' : 'miss') : st.v[i] === c ? 'no' : 'dim'); });
        if (!ok && f.s[i][2]) $('.abmn-why', r).textContent = f.s[i][2];
      });
      return '';
    },
    answer: (f) => `<ul class="ans-list">${f.s.map((s) => `<li>${esc(s[0])} → <b>${s[1] === 'a' ? esc(f.a[0]) : s[1] === 'b' ? esc(f.b[0]) : ABMN[s[1]].toLowerCase()}</b></li>`).join('')}</ul>`,
  };

  const head = (r, mode) => {
    if (r.self && mode !== 'ertekel') return r.ok ? '✓ Ez megvan!' : r.pts ? '◐ Részben megvan' : '✕ Ezt még tanuld meg';
    if (r.max === 1) return r.ok ? '✓ Helyes!' : '✕ Nem egészen.';
    return r.ok ? `✓ Hibátlan — ${r.pts} / ${r.max} pont` : r.pts ? `◐ Részben: ${r.pts} / ${r.max} pont` : `✕ 0 / ${r.max} pont`;
  };

  function mount(el, f, o) {
    o = o || {};
    const ty = TY[f.tip], st = o.st || {};
    el.innerHTML = `<div class="ans ans-${f.tip}">${ty.html(f, st)}</div><div class="fbx"></div>`;
    const ans = $('.ans', el), fbx = $('.fbx', el);
    let r = null, mode = 'gyak';
    const noop = () => {};
    ty.bind(ans, f, st, { exam: !!o.exam, noFocus: !!o.noFocus, ready: o.ready || noop, auto: () => (o.auto || noop)(), submit: () => (o.submit || noop)() });
    const paint = () => {
      const body = ty.show(ans, f, st, r);
      fbx.innerHTML = `<div class="fb ${r.ok ? 'ok' : r.pts ? 'part' : 'no'}"><div class="h">${head(r, mode)}</div>${body}</div>`;
    };
    el.addEventListener('click', (e) => {
      const t = e.target.closest('[data-adj]');
      if (!t || !st.locked || !ty.adj) return;
      ty.adj(f, st, t.dataset.adj);
      r = ty.grade(f, st);
      paint();
      if (o.regrade) o.regrade(r);
    });
    return {
      f, st,
      grade: () => (r = ty.grade(f, st)),
      result: () => r,
      show(rr, m) { r = rr || ty.grade(f, st); mode = m || 'gyak'; st.locked = true; paint(); return r; },
      key: (e) => (!st.locked && ty.key ? ty.key(e, ans, st) : false),
    };
  }

  /* párbajból „melyikre igaz” feladat (k állítással) */
  const fromParbaj = (p, k) => ({ id: p.id, t: p.t, tip: 'abmn', q: `Melyikre igaz: ${p.a[0]}, ${p.b[0]}, mindkettőre vagy egyikre sem?`, a: p.a, b: p.b, s: k ? shuffle(p.s).slice(0, k) : p.s, zh: p.zh, f: p.f });

  window.KVF = { TY, LBL, ICO, mount, fromParbaj, esc, shuffle, clean, max: (f) => TY[f.tip].max(f), answer: (f) => TY[f.tip].answer(f), instant: (f) => !!TY[f.tip].instant };
})();
