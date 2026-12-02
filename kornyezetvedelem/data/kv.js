/* Adatgyűjtő — minden téma-fájl (data/temak/*.js) egyetlen KV.add({...}) hívás. */
window.KV = {
  temak: [], leckek: {}, anim: {}, parbaj: [], feladat: [], kurzus: {},
  /* ZH-kurzus: egy lecke = egy tétel a tanár listájából (data/kajak.js), kulcs = a tétel első feladat-id-je */
  lec(u) { this.kurzus[u.key] = u; },
  add(d) {
    const t = d.tema;
    this.temak.push(t);
    if (d.lecke) this.leckek[t.id] = d.lecke;
    if (d.anim) this.anim[t.id] = d.anim;
    (d.parbaj || []).forEach(p => this.parbaj.push(p));
    (d.feladat || []).forEach(f => this.feladat.push(f));
  }
};
