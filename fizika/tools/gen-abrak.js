// Ábrás állóhullám-kérdések generálása → fizika/data/gyakorlo/10-abrak.js
// v: bal+jobb vég: r = rögzített (húrnál befogott, sípnál zárt), s = szabad (sípnál nyitott). m: rezgési mód (1 = alaphang).
const fs = require('fs');
const out = process.argv[2];

const L = 1.2; // példa hossz, m
const num = (x) => (Math.round(x * 1000) / 1000).toString().replace('.', '{,}');
const seq = (v, m) => {
  // K/D sorrend balról jobbra
  const s = [];
  if (v === 'rr') for (let i = 0; i <= 2 * m; i++) s.push(i % 2 ? 'D' : 'K');
  if (v === 'ss') for (let i = 0; i <= 2 * m; i++) s.push(i % 2 ? 'K' : 'D');
  if (v === 'rs') for (let i = 0; i < 2 * m; i++) s.push(i % 2 ? 'D' : 'K');
  if (v === 'sr') for (let i = 0; i < 2 * m; i++) s.push(i % 2 ? 'K' : 'D');
  return s;
};
const egyveg = (v) => v === 'rs' || v === 'sr';
const lam = (v, m) => (egyveg(v) ? (4 * L) / (2 * m - 1) : (2 * L) / m); // hullámhossz
const lamTex = (v, m) => (egyveg(v) ? (2 * m - 1 === 1 ? '4l' : `\\frac{4l}{${2 * m - 1}}`) : m === 1 ? '2l' : `\\frac{2l}{${m}}`);
const feltetel = (v, m) => {
  if (!egyveg(v)) return m === 1 ? 'l = \\frac{\\lambda}{2}' : `l = ${m}\\cdot\\frac{\\lambda}{2}`;
  const n = m - 1;
  return n === 0 ? 'l = \\frac{\\lambda}{4}' : n === 1 ? 'l = \\frac{\\lambda}{2} + \\frac{\\lambda}{4}' : `l = ${n}\\cdot\\frac{\\lambda}{2} + \\frac{\\lambda}{4}`;
};
const nev = (v, cso) => {
  if (cso) return v === 'ss' ? 'nyitott síp (mindkét vége nyitott)' : v === 'rr' ? 'mindkét végén zárt cső' : 'zárt síp (egyik vége zárt, a másik nyitott)';
  return v === 'rr' ? 'mindkét végén rögzített húr' : v === 'ss' ? 'mindkét végén szabad rúd' : 'egyik végén befogott, másik végén szabad rúd';
};
const tema = (cso) => (cso ? '9' : '8');
const forras = (cso) => (cso ? '9-Hangtan diasor (nyitott és zárt síp); 8-Hullámtan (állóhullám-feltételek)' : '8-Hullámtan diasor (állóhullám: csomópont, duzzadóhely, végfeltételek)') + '. Ábra: saját szemléltetés';
const targy = (cso, fal, v) => (cso ? (fal ? 'Egy síp állóhullámát látod (a vonal a részecskék legnagyobb kitérése).' : 'Egy síp állóhullámát látod. A síp végeit szándékosan nem rajzoltuk le.') : (fal ? (v === 'rr' ? 'Egy húron kialakult állóhullámot látod.' : 'Egy rúd állóhullámát látod (befogott vég: fal, szabad vég: szaggatott vonal).') : 'Egy rúd (húr) állóhullámát látod. A végeket szándékosan nem rajzoltuk le.'));

const magyaraz = (v, m, cso) => {
  const s = seq(v, m), K = s.filter((x) => x === 'K').length, D = s.length - K;
  const fel = egyveg(v) ? (m === 1 ? 'egy negyed hullám' : `${m - 1} félhullám + egy negyed`) : `${m} félhullám`;
  let f = '';
  if (cso && v === 'ss') f = ` Frekvencia: $f_${m} = ${m === 1 ? '' : m + '\\cdot'}\\frac{c}{2l}${m === 1 ? '' : ' = ' + m + 'f_1'}$${m === 1 ? ' (alaphang)' : ` (${m - 1}. felhang)`}.`;
  if (cso && egyveg(v)) f = ` Frekvencia: $f = ${2 * m - 1 === 1 ? '' : 2 * m - 1 + '\\cdot'}\\frac{c}{4l}${m === 1 ? '' : ' = ' + (2 * m - 1) + 'f_1'}$${m === 1 ? ' (alaphang)' : ` (${m - 1}. felhang)`}.`;
  return `${nev(v, cso).replace(/^./, (c) => c.toUpperCase())}. ${cso ? 'Zárt' : 'Rögzített'} végen mindig csomópont, ${cso ? 'nyitott' : 'szabad'} végen mindig duzzadóhely van. Balról jobbra: <b>${s.join('–')}</b>, vagyis ${K} csomópont és ${D} duzzadóhely, ${fel}. Feltétel: $${feltetel(v, m)}$, ebből $\\lambda = ${lamTex(v, m)}$.${f}`;
};

const items = [];
let nn = { 8: 0, 9: 0 };
const push = (v, m, cso, fal, kerdes, o, a) => {
  const t = tema(cso);
  nn[t]++;
  items.push({ id: `${t}-ab${String(nn[t]).padStart(2, '0')}`, t, tip: 'mc', abra: { v, m, cso, fal }, forras: forras(cso), q: `${targy(cso, fal, v)} ${kerdes}`, o, a: [a], x: magyaraz(v, m, cso) });
};
const szamok = (jo, tobbi) => {
  const set = [jo, ...tobbi.filter((x) => x !== jo && x >= 0)];
  return [...new Set(set)].slice(0, 4).map(String);
};
const K = (v, m) => seq(v, m).filter((x) => x === 'K').length;
const D = (v, m) => seq(v, m).filter((x) => x === 'D').length;

const qK = (v, m, cso, fal = true) => push(v, m, cso, fal, 'Hány csomópont van rajta (a végeket is számolva)?', szamok(K(v, m), [K(v, m) - 1, K(v, m) + 1, D(v, m), 2 * m]), 0);
const qD = (v, m, cso, fal = true) => push(v, m, cso, fal, 'Hány duzzadóhely van rajta (a végeket is számolva)?', szamok(D(v, m), [D(v, m) + 1, D(v, m) - 1, K(v, m), 2 * m]), 0);
const qVeg = (v, m, cso) => {
  const opts = cso
    ? ['Mindkét vége nyitott', 'Egyik vége zárt, a másik nyitott', 'Mindkét vége zárt']
    : ['Mindkét vége rögzített', 'Egyik vége rögzített, a másik szabad', 'Mindkét vége szabad'];
  const jo = v === (cso ? 'ss' : 'rr') ? 0 : egyveg(v) ? 1 : 2;
  push(v, m, cso, false, cso ? 'Milyen ez a síp?' : 'Milyenek a végei?', opts, jo);
};
const qFel = (v, m, cso, fal = true) => {
  const jo = feltetel(v, m);
  const alt = egyveg(v)
    ? [`l = ${m}\\cdot\\frac{\\lambda}{2}`, `l = ${2 * m - 1}\\cdot\\frac{\\lambda}{2}`, `l = ${m}\\cdot\\frac{\\lambda}{4}`]
    : [m === 1 ? 'l = \\frac{\\lambda}{4}' : `l = ${m - 1}\\cdot\\frac{\\lambda}{2} + \\frac{\\lambda}{4}`, `l = ${m}\\cdot\\lambda`, m === 1 ? 'l = 2\\cdot\\lambda' : `l = ${m + 1}\\cdot\\frac{\\lambda}{2}`];
  const szep = (x) => x.replace(/(= |\+ )1\\cdot/g, '$1');
  push(v, m, cso, fal, 'Melyik feltétel írja le?', [...new Set([jo, ...alt].map(szep))].slice(0, 4).map((x) => `$${x}$`), 0);
};
const qLam = (v, m, cso, fal = true) => {
  const jo = lam(v, m);
  const alt = [(2 * L) / (m + 1), L / m, egyveg(v) ? (2 * L) / m : (4 * L) / (2 * m - 1), 2 * L * m, (4 * L) / m];
  const o = [jo, ...alt].map((x) => Math.round(x * 1000) / 1000);
  const uniq = [...new Set(o)].slice(0, 4).map((x) => `$${num(x)}$ m`);
  push(v, m, cso, fal, `A hossza $l = ${num(L)}$ m. Mekkora a hullámhossz?`, uniq, 0);
};
const qFrek = (v, m, cso) => {
  // sípok: hányszorosa az alaphangnak
  const jo = v === 'ss' ? m : 2 * m - 1;
  const alt = v === 'ss' ? [2 * m - 1, m + 1, 2 * m] : [m, 2 * m, m + 1];
  const o = [...new Set([jo, ...alt.filter((x) => x > 0)])].slice(0, 4).map((x) => (x === 1 ? '$f_1$ (ez az alaphang)' : `$${x}f_1$`));
  push(v, m, cso, true, 'Az alaphang frekvenciája $f_1$. Mekkora ennek a rezgésnek a frekvenciája?', o, 0);
};

// húr / rúd (8)
qK('rr', 1, false); qLam('rr', 1, false);
qD('rr', 2, false); qFel('rr', 2, false);
qK('rr', 3, false); qD('rr', 3, false); qLam('rr', 3, false);
qFel('rr', 4, false);
qVeg('rr', 3, false); qVeg('rs', 2, false); qVeg('ss', 2, false);
qFel('rs', 2, false); qK('sr', 3, false);
// sípok (9)
qVeg('ss', 1, true); qLam('ss', 1, true); qFel('ss', 1, true);
qK('ss', 2, true); qFrek('ss', 2, true);
qD('ss', 3, true); qFel('ss', 3, true); qFrek('ss', 3, true);
qVeg('rs', 1, true); qLam('rs', 1, true);
qK('sr', 2, true); qFrek('sr', 2, true); qVeg('sr', 2, true);
qD('rs', 3, true); qFel('rs', 3, true); qFrek('rs', 3, true); qLam('sr', 3, true);
qVeg('ss', 2, true);

const js = `/* Elmélet gyakorló — ábrás állóhullám-kérdések (generálva: húr, rúd, nyitott és zárt síp).
   abra: { v: bal+jobb vég (r = rögzített/zárt, s = szabad/nyitott), m: rezgési mód (1 = alaphang), cso: síp-e, fal: látszanak-e a végek }.
   A tartalom a diák állóhullám- és síp-feltételeiből jön; maga a rajz saját szemléltetés. */
window.FIZ_GYAK = (window.FIZ_GYAK || []).concat(${JSON.stringify(items, null, 1).replace(/\n\s*/g, ' ')
  .replace(/\} \{/g, '},\n  {').replace(/^\[ /, '[\n  ').replace(/ \]$/, '\n]')});
`;
fs.writeFileSync(out, js);
console.log(items.length, 'kérdés');
for (const k of items) console.log(k.id, k.abra.v, k.abra.m, k.abra.cso ? 'síp' : 'húr', '|', k.q.slice(-60), '|', k.o.join(' / '));
