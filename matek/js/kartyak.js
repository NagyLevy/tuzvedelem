/* Villámkártyák nézet (#/kartyak): deriválási és integrálási szabályok, képletek a data/kartyak.js-ből.
   Haladás: localStorage 'mat.kartya' = { b: { <id>: 0…3 } (doboz), sz: 'mind'|'d'|'i', ford: bool }.
   Egy kártya 3 „Tudom” után begyakorolt; a „Még nem” visszateszi a 0. dobozba, és pár kártya múlva újra jön.
   SAJÁT: nincs forrás — a felület szövegei saját szövegek. */
(function () {
  'use strict';
  const { LEV } = window;
  const KEY = 'mat.kartya';
  const KESZ = 3;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  let S = { b: {}, sz: 'mind', ford: false };
  const tolt = () => { try { S = Object.assign({ b: {}, sz: 'mind', ford: false }, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {} };
  const ment = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const doboz = (k) => S.b[k.id] || 0;
  const keveres = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pakli = () => window.KARTYAK.filter((k) => S.sz === 'mind' || k.t === S.sz);

  /** host: üres elem; o.toast(s); vissza: leállító függvény (billentyűfigyelő levétele). */
  function mount(host, o = {}) {
    tolt();
    let sor = [], akt = null, fordult = false, kor = { jo: 0, rossz: 0, latott: new Set() };

    function ujKor(csakHianyzo) {
      const p = pakli();
      let l = p.filter((k) => doboz(k) < KESZ);
      if (!l.length || csakHianyzo === false) l = p.slice();
      // előre a gyengébbek, dobozon belül véletlen sorrend
      sor = keveres(l).sort((a, b) => doboz(a) - doboz(b));
      kor = { jo: 0, rossz: 0, latott: new Set() };
      kovetkezo();
    }
    function kovetkezo() {
      akt = sor.shift() || null;
      fordult = false;
      rajzol();
    }
    function valasz(tudom) {
      if (!akt || !fordult) return;
      kor.latott.add(akt.id);
      if (tudom) { S.b[akt.id] = Math.min(KESZ, doboz(akt) + 1); kor.jo++; if (S.b[akt.id] === KESZ && o.toast) o.toast('Begyakorolva ✓'); }
      else { S.b[akt.id] = 0; kor.rossz++; sor.splice(Math.min(3, sor.length), 0, akt); }
      ment();
      kovetkezo();
    }
    const fordit = () => { if (!akt) return; fordult = !fordult; const c = host.querySelector('.ka-kartya'); if (c) c.classList.toggle('fordult', fordult); const g = host.querySelector('.ka-gombok'); if (g) g.classList.toggle('on', fordult); };

    function statisztika() {
      const p = pakli();
      const kesz = p.filter((k) => doboz(k) >= KESZ).length;
      return { n: p.length, kesz, pct: p.length ? Math.round((kesz / p.length) * 100) : 0 };
    }

    function rajzol() {
      const st = statisztika();
      const fej = `
        <div class="ka-vezer">
          <div class="row ka-szuro" role="group" aria-label="Témakör">
            ${[['mind', 'Mind'], ['d', 'Deriválás'], ['i', 'Integrálás']].map(([v, c]) => `<button class="chip${S.sz === v ? ' on' : ''}" data-ka="sz" data-v="${v}" aria-pressed="${S.sz === v}">${c}</button>`).join('')}
            <button class="chip${S.ford ? ' on' : ''}" data-ka="ford" aria-pressed="${S.ford}" title="A táblázatos képleteknél a választ mutatja, a függvényt kérdezi">⇄ Fordítva</button>
          </div>
          <div class="ka-hal"><div class="ka-sav"><i style="width:${st.pct}%"></i></div><span class="small muted">${st.kesz} / ${st.n} begyakorolva</span></div>
        </div>`;
      if (!akt) {
        const mind = st.kesz >= st.n;
        host.innerHTML = fej + `
          <div class="card ka-vege">
            <p class="eyebrow">${kor.latott.size ? 'Kör vége' : 'Kész'}</p>
            <h2 class="h2">${mind ? 'Mindet tudod.' : 'Ügyes vagy.'}</h2>
            ${kor.latott.size ? `<p class="muted">${kor.jo} tudom · ${kor.rossz} még nem</p>` : ''}
            <div class="row">
              ${mind ? '' : '<button class="btn" data-ka="uj">Tovább a nem tudottakkal</button>'}
              <button class="btn ${mind ? '' : 'ghost'}" data-ka="mind">Az egész pakli újra</button>
              ${mind ? '<button class="btn ghost" data-ka="nulla">Haladás törlése</button>' : ''}
            </div>
          </div>`;
        return;
      }
      const ford = S.ford && akt.fe;
      const elol = ford ? akt.fe : akt.e;
      const hatul = ford ? akt.fh : akt.h;
      const db = doboz(akt);
      host.innerHTML = fej + `
        <div class="ka-szin">
          <button class="ka-kartya${fordult ? ' fordult' : ''}" data-ka="fordit" aria-label="Kártya megfordítása (szóköz)">
            <div class="ka-lap ka-elol">
              <div class="ka-fejl"><span class="pill c">${esc(akt.cs)}</span><span class="ka-pottyok" aria-label="${db} / ${KESZ}">${Array.from({ length: KESZ }, (_, i) => `<i class="${i < db ? 'on' : ''}"></i>`).join('')}</span></div>
              <div class="ka-kerdes"><div>${LEV.H(elol)}</div></div>
              <p class="ka-tipp small muted">Gondold végig, aztán fordítsd meg · szóköz</p>
            </div>
            <div class="ka-lap ka-hatul">
              <div class="ka-fejl"><span class="pill c">${esc(akt.cs)}</span></div>
              <div class="ka-valasz">${LEV.T(hatul, true)}</div>
              ${akt.m ? `<p class="ka-megj">${LEV.H(akt.m)}</p>` : ''}
              <p class="kl-forras"><b>Forrás:</b> ${esc(akt.f)}</p>
            </div>
          </button>
          <div class="ka-gombok${fordult ? ' on' : ''}">
            <button class="btn ghost ka-nem" data-ka="nem">← Még nem</button>
            <button class="btn ok ka-igen" data-ka="igen">Tudom →</button>
          </div>
          <p class="small muted ka-maradt">Ebben a körben még ${sor.length + 1} kártya</p>
        </div>`;
    }

    host.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ka]');
      if (!b) return;
      const a = b.dataset.ka;
      if (a === 'fordit') fordit();
      else if (a === 'igen') valasz(true);
      else if (a === 'nem') valasz(false);
      else if (a === 'sz') { S.sz = b.dataset.v; ment(); ujKor(); }
      else if (a === 'ford') { S.ford = !S.ford; ment(); rajzol(); }
      else if (a === 'uj') ujKor();
      else if (a === 'mind') ujKor(false);
      else if (a === 'nulla') { S.b = {}; ment(); ujKor(); }
    });
    const bill = (e) => {
      if (e.target.closest && e.target.closest('input, textarea, [contenteditable]')) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === ' ' || e.key === 'Enter') { if (e.target.closest && e.target.closest('button:not(.ka-kartya)')) return; e.preventDefault(); fordit(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); fordult ? valasz(true) : fordit(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); fordult ? valasz(false) : fordit(); }
    };
    document.addEventListener('keydown', bill);
    ujKor();
    return () => document.removeEventListener('keydown', bill);
  }

  window.KARTYA = { mount, osszes: () => window.KARTYAK.length };
})();
