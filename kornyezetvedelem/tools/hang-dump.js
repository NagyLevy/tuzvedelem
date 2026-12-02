// A kurzus felolvasandó szövegei JSON-ban a hanggenerátornak (tools/hang.py): node tools/hang-dump.js > ki.json
// Sorrend: előbb a Kettes-út leckéi (az app.js KETTES-listája szerint), aztán a többi.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
const run = (f) => vm.runInContext('var KV = window.KV;\n' + fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
run('data/kv.js'); run('data/kajak.js');
const kdir = path.join(root, 'data', 'kurzus');
fs.readdirSync(kdir).filter((f) => f.endsWith('.js')).sort().forEach((f) => run('data/kurzus/' + f));
const KV = ctx.window.KV, KAJAK = KV.kajak || [], KUR = KV.kurzus || {};
const m = fs.readFileSync(path.join(root, 'js', 'app.js'), 'utf8').match(/const KETTES = \[([\d,\s]+)\]/);
const kettes = m ? m[1].split(',').map(Number) : [];
const order = kettes.concat(KAJAK.map((k, i) => i).filter((i) => !kettes.includes(i)));
const out = [];
for (const i of order) {
  const k = KAJAK[i], u = k && KUR[k.ids[0]];
  if (!u) continue;
  out.push({
    key: u.key,
    v: u.video.map((sc) => String(sc.say || '')),
    // ugyanaz a szöveg, amit az app a magyarázat 🔊 gombjánál ellenőriz (xText az app.js-ben)
    x: (u.reszek || []).map((r) => r.h + '\n' + r.html),
  });
}
process.stdout.write(JSON.stringify(out));
