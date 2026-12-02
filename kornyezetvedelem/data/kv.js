/* Adatgyűjtő — minden téma-fájl (data/temak/*.js) egyetlen KV.add({...}) hívás. */
window.KV = {
  temak: [], leckek: {}, anim: {}, parbaj: [], feladat: [],
  add(d) {
    const t = d.tema;
    this.temak.push(t);
    if (d.lecke) this.leckek[t.id] = d.lecke;
    if (d.anim) this.anim[t.id] = d.anim;
    (d.parbaj || []).forEach(p => this.parbaj.push(p));
    (d.feladat || []).forEach(f => this.feladat.push(f));
  }
};
