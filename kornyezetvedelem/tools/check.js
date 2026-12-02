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
console.log('\nÖsszesen: ' + KV.temak.length + ' téma, ' + KV.feladat.length + ' feladat, ' + KV.parbaj.length + ' párbaj — ' + err + ' hiba, ' + warn + ' figyelmeztetés');
process.exit(err ? 1 : 0);
