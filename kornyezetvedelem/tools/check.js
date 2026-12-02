// Adat-ellenőrző: node tools/check.js  (a data/temak/*.js fájlokat tölti be)
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'data', 'kv.js'), 'utf8'), ctx, { filename: 'kv.js' });
const dir = path.join(root, 'data', 'temak');
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort() : [];
let err = 0, warn = 0;
const E = (m) => { err++; console.log('  HIBA  ' + m); };
const W = (m) => { warn++; console.log('  figy. ' + m); };
for (const f of files) {
  try { vm.runInContext('var KV = window.KV;\n' + fs.readFileSync(path.join(dir, f), 'utf8'), ctx, { filename: f }); }
  catch (e) { E(f + ': ' + e.message); }
}
const KV = ctx.window.KV;
const PFX = { alap: 'al', glob: 'gl', levego: 'le', viz: 'vi', talaj: 'ta', zaj: 'za', biodiv: 'bi', szab: 'sz', kozl: 'ko', hulladek: 'hu' };
const TIPS = ['ih', 'fel', 'kk', 'fog', 'par', 'sor'];
const html = s => typeof s === 'string' && /<\/?[a-z][^>]*>/i.test(s);
const str = s => typeof s === 'string' && s.trim().length > 0;
const zhOk = z => z === undefined || /^\d{1,2}:\d{2}/.test(z);
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const ids = new Set(), temaIds = new Set();

for (const t of KV.temak) {
  for (const k of ['id', 'title', 'short', 'g', 'c', 'lead']) if (!str(t[k])) E((t.id || '?') + ': tema.' + k + ' hiányzik');
  if (typeof t.no !== 'number') E(t.id + ': tema.no nem szám');
  if (![0, 1, 2, 3].includes(t.w)) E(t.id + ': tema.w 0–3 legyen');
  if (!PFX[t.id]) E('ismeretlen téma-id: ' + t.id);
  if (temaIds.has(t.id)) E('dupla téma: ' + t.id); temaIds.add(t.id);
  (t.tanar || []).forEach((x, i) => { if (!str(x.s) || !zhOk(x.ts)) E(t.id + ': tanar[' + i + '] hibás'); if (html(x.s)) W(t.id + ': tanar[' + i + '] HTML'); });
}

for (const f of KV.feladat) {
  const id = f.id || '(nincs id)';
  if (ids.has(id)) E('dupla id: ' + id); ids.add(id);
  if (!temaIds.has(f.t)) E(id + ': ismeretlen t=' + f.t);
  else if (!id.startsWith(PFX[f.t] + '-' + f.tip)) W(id + ': az id előtagja nem ' + PFX[f.t] + '-' + f.tip);
  if (!TIPS.includes(f.tip)) { E(id + ': ismeretlen tip ' + f.tip); continue; }
  if (!str(f.f)) W(id + ': nincs forrás (f)');
  if (!zhOk(f.zh)) E(id + ': zh formátum');
  if (!str(f.q)) E(id + ': nincs q');
  for (const k of ['q', 'x', 'v']) if (html(f[k])) E(id + '.' + k + ': HTML sima szövegben');
  if (f.tip === 'ih') { if (typeof f.a !== 'boolean') E(id + ': a nem boolean'); if (!str(f.x)) W(id + ': nincs magyarázat'); }
  if (f.tip === 'fel') {
    if (!Array.isArray(f.lista) || !f.lista.length) { E(id + ': nincs lista'); continue; }
    if (!(f.n >= 1 && f.n <= f.lista.length)) E(id + ': n=' + f.n + ' > lista ' + f.lista.length);
    f.lista.forEach((l, i) => {
      if (!str(l.v)) E(id + ': lista[' + i + '].v'); if (html(l.v)) E(id + ': lista[' + i + '].v HTML');
      if (!Array.isArray(l.k) || !l.k.length || !l.k.every(str)) E(id + ': lista[' + i + '].k');
      else l.k.forEach(k => {
        if (k !== k.toLowerCase()) W(id + ': kulcsszó nem kisbetűs: ' + k);
        f.lista.forEach((m, j) => { if (j !== i && norm(m.v).includes(norm(k))) W(id + ': „' + k + '” (' + i + '. elem) erre is illik: ' + m.v); });
      });
    });
  }
  if (f.tip === 'kk') { if (!Array.isArray(f.o) || f.o.length < 4) E(id + ': o < 4'); else if (!(f.a >= 0 && f.a < f.o.length)) E(id + ': a index'); if ((f.o || []).some(html)) E(id + ': o HTML'); }
  if (f.tip === 'fog') { if (!str(f.v)) E(id + ': nincs v'); if (!Array.isArray(f.k) || !f.k.length || !f.k.every(a => Array.isArray(a) && a.length && a.every(str))) E(id + ': k [[..],[..]] formájú legyen'); }
  if (f.tip === 'par') {
    if (!Array.isArray(f.p) || f.p.length < 3 || f.p.length > 8) E(id + ': p 3–8 pár');
    else {
      const L = new Set(f.p.map(x => x[0])), R = new Set(f.p.map(x => x[1]));
      if (L.size !== f.p.length || R.size !== f.p.length) E(id + ': ismétlődő pár-elem');
      if (f.p.some(x => !str(x[0]) || !str(x[1]) || html(x[0]) || html(x[1]))) E(id + ': hibás pár');
    }
  }
  if (f.tip === 'sor') { if (!Array.isArray(f.o) || f.o.length < 3) E(id + ': o < 3'); if ((f.o || []).some(html)) E(id + ': o HTML'); }
}

for (const p of KV.parbaj) {
  const id = p.id || '(nincs id)';
  if (ids.has(id)) E('dupla id: ' + id); ids.add(id);
  if (!temaIds.has(p.t)) E(id + ': ismeretlen t');
  if (!Array.isArray(p.a) || p.a.length !== 2 || !Array.isArray(p.b) || p.b.length !== 2) E(id + ': a/b [név, lényeg]');
  if (!Array.isArray(p.s) || p.s.length < 3) E(id + ': kevés állítás');
  else p.s.forEach((s, i) => { if (!str(s[0]) || !['a', 'b', 'm', 'n'].includes(s[1])) E(id + '.s[' + i + ']'); if (s.some(html)) E(id + '.s[' + i + '] HTML'); });
  if (!zhOk(p.zh)) E(id + ': zh formátum');
}

console.log('');
for (const t of KV.temak) {
  const l = KV.leckek[t.id];
  if (!l) { E(t.id + ': nincs lecke'); continue; }
  if (l.id !== t.id) E(t.id + ': lecke.id eltér');
  if (!str(l.egyMondat)) E(t.id + ': nincs egyMondat');
  if (!Array.isArray(l.kartyak) || l.kartyak.length < 4) E(t.id + ': kevés kártya');
  else l.kartyak.forEach((k, i) => { if (!str(k.cim) || !str(k.html)) E(t.id + ': kártya ' + i); if (!zhOk(k.zh)) E(t.id + ': kártya ' + i + ' zh'); });
  (l.mini || []).forEach(m => { if (!ids.has(m)) E(t.id + ': mini id nem létezik: ' + m); });
  (l.szamok || []).forEach((s, i) => { if (!str(s.v) || !str(s.l)) E(t.id + ': szamok[' + i + ']'); });
  const an = KV.anim[t.id] || [];
  an.forEach((a, i) => {
    if (!['piramis', 'lanc', 'nyil'].includes(a.tipus)) E(t.id + ': anim[' + i + '].tipus');
    if (!Array.isArray(a.lepesek) || a.lepesek.length < 2) E(t.id + ': anim[' + i + '] kevés lépés');
    else a.lepesek.forEach((s, j) => { if (!str(s.t) || !str(s.c)) E(t.id + ': anim[' + i + '].lepesek[' + j + ']'); });
  });
  const cnt = {}; KV.feladat.filter(f => f.t === t.id).forEach(f => cnt[f.tip] = (cnt[f.tip] || 0) + 1);
  const zh = KV.feladat.filter(f => f.t === t.id && f.zh).length;
  console.log('  ' + t.id.padEnd(9) + ' ' + TIPS.map(k => k + ':' + (cnt[k] || 0)).join(' ') + ' | parbaj:' + KV.parbaj.filter(p => p.t === t.id).length + ' anim:' + an.length + ' kártya:' + (l.kartyak || []).length + ' | zh-jelölt:' + zh);
}
// A szigorú lista (data/kajak.js): minden id létezzen, ne legyen benne kétszer
const kp = path.join(root, 'data', 'kajak.js');
if (fs.existsSync(kp)) {
  try { vm.runInContext('var KV = window.KV;\n' + fs.readFileSync(kp, 'utf8'), ctx, { filename: 'kajak.js' }); } catch (e) { E('kajak.js: ' + e.message); }
  const seenK = new Set(); let nk = 0, nm = 0;
  (KV.kajak || []).forEach((k, i) => {
    if (!str(k.s) || (k.ts !== undefined && !zhOk(k.ts)) || (!k.ts && !k.l)) E('kajak[' + i + ']: s / ts / l hibás');
    if (html(k.s)) W('kajak[' + i + ']: HTML');
    if (!(k.m || []).length) W('kajak[' + i + ']: nincs mag (m)');
    (k.m || []).forEach(id => { if (!(k.ids || []).includes(id)) E('kajak[' + i + ']: m-ben olyan id, ami nincs az ids-ben: ' + id); nm++; });
    (k.ids || []).forEach(id => { if (!ids.has(id)) E('kajak[' + i + ']: nem létező id: ' + id); if (seenK.has(id)) W('kajak: kétszer szerepel: ' + id); seenK.add(id); nk++; });
  });
  console.log('  kajak     ' + (KV.kajak || []).length + ' tétel, ' + nk + ' elem (' + KV.feladat.filter(f => seenK.has(f.id)).length + ' feladat + ' + KV.parbaj.filter(p => seenK.has(p.id)).length + ' párbaj), ebből mag: ' + nm);
}
// ZH-kurzus (data/kurzus/*.js): minden lecke egy kajak-tételhez tartozik, a jelenetek sémája szerint
const kdir = path.join(root, 'data', 'kurzus');
if (fs.existsSync(kdir)) {
  for (const f of fs.readdirSync(kdir).filter(f => f.endsWith('.js')).sort()) {
    try { vm.runInContext('var KV = window.KV;\n' + fs.readFileSync(path.join(kdir, f), 'utf8'), ctx, { filename: f }); } catch (e) { E('kurzus/' + f + ': ' + e.message); }
  }
  const keys = new Map((KV.kajak || []).map((k, i) => [k.ids[0], i]));
  const SC = { cim: ['h'], nagy: ['v'], lista: ['h', 'items'], vs: ['a', 'b'], lanc: ['items'], reteg: ['items'], def: ['h', 'v'], ikonok: ['items'], zh: ['h', 'v'], horog: ['v'] };
  const tags = s => (String(s).match(/<\/?([a-z0-9]+)/gi) || []).map(t => t.replace(/[<\/]/g, '').toLowerCase());
  const okTags = (s, allow) => tags(s).every(t => allow.includes(t));
  const INL = ['b', 'i', 'br'], BLK = ['b', 'i', 'br', 'p', 'ul', 'ol', 'li', 'em', 'strong'];
  let nl = 0, ns = 0, words = 0;
  for (const [key, u] of Object.entries(KV.kurzus || {})) {
    const L = 'kurzus ' + key;
    nl++;
    if (!keys.has(key)) E(L + ': nincs ilyen kajak-tétel (a kulcs a tétel ELSŐ id-je legyen)');
    for (const k of ['cim', 'ico', 'egy', 'hasonlat', 'horog']) if (!str(u[k])) E(L + ': ' + k + ' hiányzik');
    if (!(u.perc >= 1 && u.perc <= 15)) W(L + ': perc 1–15');
    if (str(u.cim) && u.cim.length > 48) W(L + ': túl hosszú cím (' + u.cim.length + ')');
    if (str(u.egy) && !okTags(u.egy, INL)) E(L + '.egy: csak <b>, <i>, <br>');
    for (const k of ['hasonlat', 'horog']) if (str(u[k]) && !okTags(u[k], INL)) E(L + '.' + k + ': csak <b>, <i>, <br>');
    if (!Array.isArray(u.video) || u.video.length < 4 || u.video.length > 12) E(L + ': video 4–12 jelenet');
    (u.video || []).forEach((sc, i) => {
      ns++;
      const P = L + '.video[' + i + ']';
      if (!SC[sc.t]) { E(P + ': ismeretlen t=' + sc.t); return; }
      SC[sc.t].forEach(k => { if (sc[k] === undefined || sc[k] === '' || (Array.isArray(sc[k]) && !sc[k].length)) E(P + ' (' + sc.t + '): ' + k + ' hiányzik'); });
      if (!str(sc.say)) E(P + ': say (narráció) hiányzik');
      else { if (html(sc.say)) E(P + '.say: HTML nem lehet'); if (sc.say.length > 320) W(P + '.say túl hosszú (' + sc.say.length + ')'); words += sc.say.split(/\s+/).length; }
      if (['lista', 'lanc', 'reteg', 'ikonok'].includes(sc.t) && Array.isArray(sc.items)) {
        if (sc.items.length > 8) E(P + ': max 8 elem');
        if (sc.t === 'ikonok' && !sc.items.every(x => /\|/.test(x))) E(P + ': ikonok elem formája „emoji|felirat”');
        sc.items.forEach(x => { if (!str(x)) E(P + ': üres elem'); else if (!okTags(x, INL)) E(P + ': elemben csak <b>, <i>'); });
      }
      if (sc.t === 'vs' && !(Array.isArray(sc.a) && Array.isArray(sc.b) && sc.a.length === 2 && sc.b.length === 2)) E(P + ': vs a/b = [cím, leírás]');
      for (const k of ['h', 'v', 's']) if (typeof sc[k] === 'string' && !okTags(sc[k], INL)) E(P + '.' + k + ': csak <b>, <i>, <br>');
    });
    if (!Array.isArray(u.reszek) || u.reszek.length < 2) E(L + ': reszek legalább 2');
    (u.reszek || []).forEach((r, i) => { if (!str(r.h) || !str(r.html)) E(L + '.reszek[' + i + ']: h / html'); else { if (!okTags(r.html, BLK)) E(L + '.reszek[' + i + ']: nem engedett HTML-tag'); words += r.html.replace(/<[^>]+>/g, ' ').split(/\s+/).length; } });
    if (/[\u{1F1E6}-\u{1F1FF}]/u.test(JSON.stringify(u))) E(L + ': zászló-emoji Windowson betűkként jelenik meg, használj mást (🌍, 🏛️, 📜…)');
    if (!u.zh || !str(u.zh.kerdes) || !str(u.zh.valasz)) E(L + ': zh {kerdes, valasz} hiányzik');
    else if (!okTags(u.zh.valasz, BLK)) E(L + '.zh.valasz: nem engedett HTML-tag');
    if (!Array.isArray(u.csapdak) || !u.csapdak.length) W(L + ': nincs csapda');
    (u.csapdak || []).forEach((c, i) => { if (!okTags(c, INL)) E(L + '.csapdak[' + i + ']: csak <b>, <i>'); });
  }
  console.log('  kurzus    ' + nl + ' / ' + (KV.kajak || []).length + ' lecke, ' + ns + ' jelenet, ~' + words + ' szó');
  // felolvasás (tools/hang.py): melyik jelenethez van a mostani szövegéhez tartozó hangfájl
  const hf = path.join(root, 'data', 'hang.js');
  if (fs.existsSync(hf)) {
    vm.runInContext(fs.readFileSync(hf, 'utf8'), ctx, { filename: 'hang.js' });
    const sh = (s) => { let h = 5381; for (const c of String(s)) h = ((h * 33) ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
    const H = KV.hang || {}, ok = (m, t, f) => m && m[0] === sh(t) && fs.existsSync(f);
    let hv = 0, hx = 0, nx = 0;
    for (const u of Object.values(KV.kurzus || {})) {
      const m = H[u.key] || {}, d = path.join(root, 'hang', u.key);
      u.video.forEach((sc, j) => { if (ok((m.v || [])[j], sc.say || '', path.join(d, 'v' + j + '.mp3'))) hv++; });
      (u.reszek || []).forEach((r, j) => { nx++; if (ok((m.x || [])[j], r.h + '\n' + r.html, path.join(d, 'x' + j + '.mp3'))) hx++; });
    }
    const msg = 'hang      videó ' + hv + ' / ' + ns + ', magyarázat ' + hx + ' / ' + nx + ' klip naprakész (Noémi)';
    if (hv < ns || hx < nx) W(msg + ': futtasd a tools/hang.py-t'); else console.log('  ' + msg);
  }
}
console.log('\nÖsszesen: ' + KV.temak.length + ' téma, ' + KV.feladat.length + ' feladat, ' + KV.parbaj.length + ' párbaj — ' + err + ' hiba, ' + warn + ' figyelmeztetés');
process.exit(err ? 1 : 0);
