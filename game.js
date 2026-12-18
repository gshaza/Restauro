// Restauro : boucle de jeu, économie, progression, musée.
{
const OBJ = window.RESTAURO_OBJECTS, byId = id => OBJ.find(o => o.id === id);
const S = 512;
const LAYERS = ['chips', 'rust', 'tarnish', 'grease', 'dirt', 'dust']; // de bas en haut
const LNAME = { dirt: 'Boue', rust: 'Rouille', chips: 'Peinture', tarnish: 'Ternissure', grease: 'Graisse', dust: 'Poussière', foam: 'Mousse' };
const LCOL = { dirt: '#6b5a3c', rust: '#a8571e', chips: '#9aa3ab', tarnish: '#7f8a6a', grease: '#2e2a22', dust: '#cfc8ba', foam: '#bfe3f7' };
const TOOLS = [
  { id: 'blower', name: 'Soufflette', base: true, r: 62, eff: { dust: .45 }, snd: [700, .8], col: '#8fd0ff', help: 'Soufflette : chasse la poussière d\'un geste large.' },
  { id: 'brush', name: 'Brosse', base: true, r: 30, eff: { dirt: .5, dust: .3 }, snd: [900, 1], col: '#c8a46a' },
  { id: 'foam', name: 'Mousse', base: true, r: 36, eff: {}, snd: [300, .5], col: '#ffffff', help: 'Mousse : étale-la sur la graisse, elle la dissout toute seule. Rince ensuite au spray.' },
  { id: 'spray', name: 'Spray d\'eau', base: true, r: 42, eff: { foam: .55, dirt: .12, dust: .3 }, snd: [3800, .7], col: '#5cc8ff', help: 'Spray : rince la mousse et la saleté dissoute.' },
  { id: 'sander', name: 'Ponceuse', base: true, r: 24, eff: { rust: .2, dirt: .15 }, snd: [1100, .8], col: '#d9a740' },
  { id: 'paint', name: 'Pinceau', base: true, r: 20, eff: { chips: .32 }, snd: [500, .4], col: '#c33b2e' },
  { id: 'cloth', name: 'Chiffon', base: true, r: 38, eff: { tarnish: .13, dust: .2 }, snd: [1500, .5], col: '#e8e0d0' },
  { id: 'karcher', name: 'Karcher', base: false, lvl: 2, cost: 250, r: 54, eff: { dirt: 1, foam: 1, dust: .8, grease: .12 }, snd: [400, 1.5], col: '#f0c330' },
  { id: 'airbrush', name: 'Aérographe', base: false, lvl: 3, cost: 450, r: 44, eff: { chips: .7 }, snd: [3200, .6], col: '#5cc8ff' },
  { id: 'orbital', name: 'Ponceuse orbitale', base: false, lvl: 4, cost: 650, r: 40, eff: { rust: .42, dirt: .3 }, snd: [900, .9], col: '#ff8a3d' },
  { id: 'polisher', name: 'Polisseuse', base: false, lvl: 5, cost: 900, r: 54, eff: { tarnish: .4 }, snd: [1100, 1], col: '#b0e0a0' },
];
const SETS = [
  { name: 'Le port', ids: ['plaque', 'lantern', 'compass', 'bell', 'helmet'], bonus: 'Outils 15 % plus efficaces', key: 'tool' },
  { name: 'La maison', ids: ['jug', 'teapot', 'iron', 'grinder', 'clock', 'can'], bonus: 'Visiteurs +30 %', key: 'visit' },
  { name: 'Petits trésors', ids: ['coin', 'watch', 'medal', 'tin'], bonus: 'XP +25 %', key: 'xp' },
  { name: 'Enfance', ids: ['car', 'robot', 'loco'], bonus: 'Ventes +15 %', key: 'sell' },
  { name: 'Son et image', ids: ['radio', 'phone', 'camera', 'microphone', 'gramophone'], bonus: 'Commandes +25 %', key: 'order' },
  { name: 'Le grand large', ids: ['wheel', 'foghorn', 'fresnel'], bonus: 'Pourboires x1,5', key: 'visit2' },
  { name: 'Le salon des Morel', ids: ['lamp', 'sewing', 'accordion', 'tv'], bonus: 'XP +20 %', key: 'xp2' },
  { name: 'Les années yé-yé', ids: ['typewriter', 'guitar', 'scooter', 'jukebox'], bonus: 'Ventes +15 %', key: 'sell2' },
];
const CLIENTS = ['Mme Rose', 'M. Kervella', 'Le Musée de la Marine', 'Odette, antiquaire', 'Un collectionneur pressé', 'Le café du port', 'Mlle Le Bihan', 'M. Morel'];
const STAR_MULT = [1, 1, 1.5, 2.2];
const TIER_LVL = [1, 3, 5, 8];
const xpNeed = l => Math.round(40 * Math.pow(l, 1.5));

// ---------- état ----------
const KEY = 'restauro-v3';
const fresh = () => ({ coins: 60, xp: 0, lvl: 1, tools: { blower: 1, brush: 1, foam: 1, spray: 1, sander: 1, paint: 1, cloth: 1 }, inv: [], museum: {}, orders: [], offers: [], job: null, lastSeen: Date.now(), tip: 0, pend: 0, seen: {}, firstFree: true, opt: { sound: true, vib: true } });
let st = fresh();
function load() { try { const s = JSON.parse(localStorage.getItem(KEY) || localStorage.getItem('restauro-v2') || 'null'); if (s) { st = Object.assign(fresh(), s); st.tools = Object.assign(fresh().tools, s.tools); if (st.job && !Array.isArray(st.job.saved)) { delete st.job.saved; delete st.job.init; } } } catch (e) {} }
function save() { st.lastSeen = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
load();
const hot = window.claude?.hot;
if (hot?.data?.st) st = Object.assign(fresh(), hot.data.st);
hot?.snapshot?.(() => ({ st }));

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => Math.floor(n).toLocaleString('fr-FR');
const stars = n => '★'.repeat(n) + '<span style="opacity:.25">' + '★'.repeat(3 - n) + '</span>';
let toastT;
function toast(t) { const e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 2400); }
const setDone = k => SETS.find(s => s.key === k && s.ids.every(id => st.museum[id]));
const bonus = k => {
  const m = (key, v) => setDone(key) ? v : 1;
  if (k === 'sell') return m('sell', 1.15) * m('sell2', 1.15);
  if (k === 'visit') return m('visit', 1.3) * m('visit2', 1.5);
  if (k === 'xp') return m('xp', 1.25) * m('xp2', 1.2);
  return m(k, { tool: 1.15, order: 1.25 }[k] || 1);
};

// ---------- hasard reproductible ----------
const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// ---------- génération d'une instance sale (recto + verso) ----------
function mk(n = S) { const c = document.createElement('canvas'); c.width = c.height = n; return c; }
function blobs(c, r, cols, n, rmin, rmax, a) {
  const x = c.getContext('2d');
  for (let i = 0; i < n; i++) {
    const px = r() * S, py = r() * S, rad = rmin + r() * (rmax - rmin), col = cols[(r() * cols.length) | 0];
    const g = x.createRadialGradient(px, py, 0, px, py, rad);
    g.addColorStop(0, col + a); g.addColorStop(.7, col + a); g.addColorStop(1, col + '00');
    x.fillStyle = g; x.beginPath(); x.arc(px, py, rad, 0, 7); x.fill();
  }
}
function clip(c, mask) { const x = c.getContext('2d'); x.globalCompositeOperation = 'destination-in'; x.drawImage(mask, 0, 0); x.globalCompositeOperation = 'source-over'; }
// champs de bruit partagés (256 x 256, répétables), calculés une seule fois
const NR = 256;
const FIELDS = (() => {
  const mkField = (seed, base) => {
    const r = rng(seed), lat = [];
    const out = new Float32Array(NR * NR);
    const octs = [[base, .5], [base * 2, .27], [base * 4, .15], [base * 8, .08]];
    for (const [f] of octs) { const g = new Float32Array(f * f); for (let i = 0; i < g.length; i++) g[i] = r(); lat.push(g); }
    const sm = t => t * t * (3 - 2 * t);
    for (let y = 0; y < NR; y++) for (let x = 0; x < NR; x++) {
      let v = 0;
      octs.forEach(([f, a], o) => {
        const g = lat[o], fx = x / NR * f, fy = y / NR * f, xi = Math.floor(fx), yi = Math.floor(fy), tx = sm(fx - xi), ty = sm(fy - yi);
        const x0 = xi % f, x1 = (xi + 1) % f, y0 = yi % f, y1 = (yi + 1) % f;
        const a0 = g[y0 * f + x0] + (g[y0 * f + x1] - g[y0 * f + x0]) * tx, a1 = g[y1 * f + x0] + (g[y1 * f + x1] - g[y1 * f + x0]) * tx;
        v += (a0 + (a1 - a0) * ty) * a;
      });
      out[y * NR + x] = v;
    }
    return out;
  };
  return [mkField(11, 4), mkField(23, 6), mkField(37, 16)];
})();
const sstep = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const mixc = (c1, c2, t) => [c1[0] + (c2[0] - c1[0]) * t, c1[1] + (c2[1] - c1[1]) * t, c1[2] + (c2[2] - c1[2]) * t];
// peint une couche de saleté à partir des bruits ; fn(n1, n2, n3, edge, top) -> [r, g, b, a] (a de 0 à 1)
function paintLayer(target, mask, r, fn) {
  const sm = mk(NR), sx = sm.getContext('2d', { willReadFrequently: true });
  // profondeur dans l'objet (masque flouté) : faible près des bords
  const bl = mk(NR), bx = bl.getContext('2d', { willReadFrequently: true });
  bx.filter = 'blur(7px)'; bx.drawImage(mask, 0, 0, NR, NR); bx.filter = 'none';
  const depth = bx.getImageData(0, 0, NR, NR).data;
  const img = sx.createImageData(NR, NR), d = img.data;
  const ox = (r() * NR) | 0, oy = (r() * NR) | 0, ox2 = (r() * NR) | 0, oy2 = (r() * NR) | 0;
  const [F1, F2, F3] = FIELDS;
  for (let y = 0; y < NR; y++) for (let x = 0; x < NR; x++) {
    const i = y * NR + x;
    const n1 = F1[((y + oy) & 255) * NR + ((x + ox) & 255)], n2 = F2[((y + oy2) & 255) * NR + ((x + ox2) & 255)], n3 = F3[((y + ox) & 255) * NR + ((x + oy2) & 255)];
    const edge = 1 - depth[i * 4 + 3] / 255;
    const c = fn(n1, n2, n3, edge, y / NR);
    d[i * 4] = c[0]; d[i * 4 + 1] = c[1]; d[i * 4 + 2] = c[2]; d[i * 4 + 3] = Math.max(0, Math.min(1, c[3])) * 255;
  }
  sx.putImageData(img, 0, 0);
  const tx = target.getContext('2d'); tx.imageSmoothingQuality = 'high'; tx.drawImage(sm, 0, 0, S, S);
}
// ---------- finition : contour, volume et reflet sur chaque objet ----------
const POL = {};
let grainC = null;
const GRAIN = () => { if (grainC) return grainC; grainC = mk(); const g = grainC.getContext('2d'), d = g.createImageData(S, S); let k = 12345; for (let i = 0; i < d.data.length; i += 4) { k = (k * 1103515245 + 12345) & 0x7fffffff; const v = (k >> 16) & 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); return grainC; };
function polished(o, back) {
  const key = o.id + (back ? ':b' : ':f'); if (POL[key]) return POL[key];
  const raw = mk(); (back ? o.back : o.draw)(raw.getContext('2d'));
  const sil = mk(), sx = sil.getContext('2d'); sx.drawImage(raw, 0, 0); sx.globalCompositeOperation = 'source-in'; sx.fillStyle = '#2a211c'; sx.fillRect(0, 0, S, S);
  const out = mk(), x = out.getContext('2d');
  // contour sombre
  x.globalAlpha = .55; for (let a = 0; a < 8; a++) x.drawImage(sil, Math.cos(a * Math.PI / 4) * 3, Math.sin(a * Math.PI / 4) * 3);
  x.globalAlpha = 1; x.drawImage(raw, 0, 0);
  // volume : lumière en haut à gauche, ombre en bas à droite
  x.globalCompositeOperation = 'source-atop';
  let g = x.createLinearGradient(60, 40, 460, 480); g.addColorStop(0, 'rgba(255,250,235,.16)'); g.addColorStop(.45, 'rgba(255,255,255,0)'); g.addColorStop(.7, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(30,15,5,.22)');
  x.fillStyle = g; x.fillRect(0, 0, S, S);
  // liseré de lumière : le bord haut-gauche de la silhouette
  const rim = mk(), rx = rim.getContext('2d'); rx.drawImage(sil, 0, 0); rx.globalCompositeOperation = 'destination-out'; rx.drawImage(sil, 4, 4); rx.globalCompositeOperation = 'source-in'; rx.fillStyle = 'rgba(255,255,255,.45)'; rx.fillRect(0, 0, S, S);
  x.drawImage(rim, 0, 0);
  // ombre de contact en bas (occlusion) et grain fin de la matière
  const ao = mk(), ax = ao.getContext('2d'); ax.filter = 'blur(10px)'; ax.drawImage(sil, 0, -14); ax.filter = 'none'; ax.globalCompositeOperation = 'source-out'; ax.fillStyle = 'rgba(20,10,5,.28)'; ax.fillRect(0, 0, S, S);
  x.drawImage(ao, 0, 0);
  x.globalAlpha = .07; x.drawImage(GRAIN(), 0, 0); x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
  return (POL[key] = out);
}
function makeSide(o, r, back, hasFind) {
  const clean = mk(), mask = mk(), L = {};
  clean.getContext('2d').drawImage(polished(o, back), 0, 0);
  const m = mask.getContext('2d'); m.drawImage(clean, 0, 0); m.globalCompositeOperation = 'source-in'; m.fillStyle = '#000'; m.fillRect(0, 0, S, S); m.globalCompositeOperation = 'source-over';
  const amt = k => o.layers[k] ? Math.min(1, o.layers[k] * (.8 + r() * .4)) : 0;
  for (const k of LAYERS) L[k] = mk();
  let a;
  if ((a = amt('chips'))) {
    const th = .74 - .1 * a, base = o.chip.match(/\w\w/g).map(h => parseInt(h, 16));
    paintLayer(L.chips, mask, r, (n1, n2, n3, e) => {
      const v = n3 * .7 + n1 * .3 + e * .12;
      if (v < th) return [0, 0, 0, 0];
      const rim = v < th + .025;
      const c = rim ? mixc(base, [40, 34, 30], .55) : mixc(base, [255, 255, 255], (n2 - .5) * .3 + .05);
      return [c[0], c[1], c[2], 1];
    });
    clip(L.chips, mask);
  }
  if ((a = amt('rust'))) {
    const th = 1.02 - .42 * a;
    paintLayer(L.rust, mask, r, (n1, n2, n3, e) => {
      const v = n1 * .55 + e * .7 + n3 * .25;
      const al = sstep(th, th + .14, v);
      if (!al) return [0, 0, 0, 0];
      let c = mixc([168, 87, 30], [110, 52, 18], sstep(.35, .7, n2));
      if (n3 > .62) c = mixc(c, [70, 32, 12], .6);
      if (n3 < .38) c = mixc(c, [200, 128, 60], .5);
      return [c[0], c[1], c[2], al * .96];
    });
    const x = L.rust.getContext('2d');
    for (let i = 0; i < 1400 * a; i++) { const px = r() * S, py = r() * S; x.fillStyle = r() < .5 ? 'rgba(60,26,8,.8)' : 'rgba(205,135,70,.7)'; x.fillRect(px, py, 1 + r() * 2.5, 1 + r() * 2.5); }
    x.globalCompositeOperation = 'destination-in'; x.drawImage(L.rust, 0, 0); x.globalCompositeOperation = 'source-over';
    clip(L.rust, mask);
  }
  if ((a = amt('tarnish'))) {
    paintLayer(L.tarnish, mask, r, (n1, n2, n3, e) => {
      let c = mixc([92, 110, 86], [136, 132, 102], n1);
      if (n2 > .66) c = mixc(c, [80, 160, 140], sstep(.66, .8, n2) * .8);
      return [c[0], c[1], c[2], (.45 + .4 * n1 + e * .2) * a];
    });
    clip(L.tarnish, mask);
  }
  if ((a = amt('grease'))) {
    const th = .78 - .3 * a;
    paintLayer(L.grease, mask, r, (n1, n2, n3, e, top) => {
      const v = n2 * .75 + top * .25 + n3 * .15;
      const al = sstep(th, th + .1, v);
      if (!al) return [0, 0, 0, 0];
      let c = mixc([46, 40, 32], [28, 24, 20], n1);
      const gloss = Math.abs(n3 - .5) < .02 ? 1 : 0;
      if (gloss) c = [150, 140, 120];
      return [c[0], c[1], c[2], al * .93];
    });
    clip(L.grease, mask);
  }
  if ((a = amt('dirt'))) {
    const th = .82 - .38 * a;
    paintLayer(L.dirt, mask, r, (n1, n2, n3, e, top) => {
      const v = n1 * .7 + top * .35 + e * .15 + n3 * .1;
      const al = sstep(th, th + .08, v);
      if (!al) return [0, 0, 0, 0];
      let c = mixc([122, 104, 72], [74, 60, 40], sstep(.3, .7, n2));
      if (n3 > .64) c = mixc(c, [52, 42, 28], .7);
      if (Math.abs(n3 - .45) < .012) c = [44, 34, 22]; // fissures sèches
      return [c[0], c[1], c[2], al];
    });
    const x = L.dirt.getContext('2d');
    for (let i = 0; i < 1200; i++) { x.fillStyle = r() < .5 ? 'rgba(50,40,26,.9)' : 'rgba(150,132,96,.9)'; x.beginPath(); x.arc(r() * S, r() * S, .8 + r() * 2.2, 0, 7); x.fill(); }
    x.globalCompositeOperation = 'destination-in'; x.drawImage(L.dirt, 0, 0); x.globalCompositeOperation = 'source-over';
    clip(L.dirt, mask);
  }
  if ((a = amt('dust'))) {
    paintLayer(L.dust, mask, r, (n1, n2, n3, e, top) => {
      const c = mixc([214, 207, 194], [178, 170, 156], n2 * .8 + n3 * .2);
      return [c[0], c[1], c[2], (.48 + .3 * n1 + (1 - top) * .22) * (.6 + .4 * a)];
    });
    const x = L.dust.getContext('2d');
    for (let i = 0; i < 700; i++) { x.fillStyle = r() < .6 ? 'rgba(240,236,228,.8)' : 'rgba(150,142,128,.6)'; x.fillRect(r() * S, r() * S, 1 + r() * 2, 1 + r() * 2); }
    // une trace de doigt dans la poussière
    x.globalCompositeOperation = 'destination-out'; x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 10; x.lineCap = 'round';
    const fx0 = 140 + r() * 200, fy0 = 160 + r() * 160; x.beginPath(); x.moveTo(fx0, fy0); x.quadraticCurveTo(fx0 + 40, fy0 + 10, fx0 + 70, fy0 + 40); x.stroke();
    x.globalCompositeOperation = 'source-over';
    clip(L.dust, mask);
  }
  const foam = mk();
  let fx = 256, fy = 256; const md = m.getImageData(0, 0, S, S).data;
  for (let t = 0; t < 200; t++) { const x = 60 + r() * 392 | 0, y = 60 + r() * 392 | 0; if (md[(y * S + x) * 4 + 3] > 200) { fx = x; fy = y; break; } }
  return { clean, mask, L, foam, find: hasFind ? { x: fx, y: fy, found: false } : null };
}
function makeInstance(o, seed, frontOnly) {
  const r = rng(seed * 7919 + 13), findBack = r() < .5;
  const front = makeSide(o, r, false, !findBack);
  return { sides: [front, frontOnly ? front : makeSide(o, r, true, findBack)], cur: 0 };
}
function composite(inst, size, side = 0) {
  const sd = inst.sides[side], c = mk(size), x = c.getContext('2d'); x.scale(size / S, size / S);
  x.drawImage(sd.clean, 0, 0); for (const k of LAYERS) x.drawImage(sd.L[k], 0, 0);
  return c;
}
function thumb(canvas, id) { const x = canvas.getContext('2d'); x.clearRect(0, 0, canvas.width, canvas.height); x.save(); x.imageSmoothingQuality = 'high'; x.drawImage(polished(byId(id)), 0, 0, canvas.width, canvas.height); x.restore(); }

// ---------- audio ----------
const snd = {
  ac: null,
  init() {
    if (this.ac) { this.ac.resume?.(); return; }
    try {
      const ac = this.ac = new (window.AudioContext || window.webkitAudioContext)();
      const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.nb = b; const s = ac.createBufferSource(); s.buffer = b; s.loop = true;
      this.f = ac.createBiquadFilter(); this.f.type = 'bandpass'; this.f.Q.value = 1.2;
      this.g = ac.createGain(); this.g.gain.value = 0;
      // modulation d'amplitude (le « grain » régulier d'un patin de ponceuse)
      this.am = ac.createGain(); this.am.gain.value = 1; this.lfo = ac.createOscillator(); this.lfo.frequency.value = 14; this.lfoG = ac.createGain(); this.lfoG.gain.value = 0; this.lfo.connect(this.lfoG).connect(this.am.gain); this.lfo.start();
      this.f2 = ac.createBiquadFilter(); this.f2.type = 'lowpass'; this.f2.frequency.value = 6000;
      s.connect(this.f).connect(this.f2).connect(this.am).connect(this.g).connect(ac.destination); s.start();
      // moteur des outils électriques : dent de scie filtrée
      // moteur : bourdonnement doux (triangle + harmonique), filtré bas, sans dent de scie criarde
      this.mo = ac.createOscillator(); this.mo.type = 'triangle'; this.mo.frequency.value = 100;
      this.mo2 = ac.createOscillator(); this.mo2.type = 'sine'; this.mo2.frequency.value = 200;
      this.mf = ac.createBiquadFilter(); this.mf.type = 'lowpass'; this.mf.frequency.value = 380; this.mf.Q.value = .5;
      this.mg = ac.createGain(); this.mg.gain.value = 0;
      const m2g = ac.createGain(); m2g.gain.value = .35; this.mo2.connect(m2g).connect(this.mf);
      this.mo.connect(this.mf).connect(this.mg).connect(ac.destination); this.mo.start(); this.mo2.start();
    } catch (e) {}
  },
  set(v, hz) { if (!this.ac) return; if (st.opt?.sound === false) v = 0; const t = this.ac.currentTime; this.g.gain.setTargetAtTime(v, t, .04); this.f.frequency.setTargetAtTime(hz, t, .05); if (!v) this.mg.gain.setTargetAtTime(0, t, .06); },
  // un son par outil : type de filtre, moteur, bulles, grincement
  VOICE: {
    blower: { ft: 'lowpass', q: .7 }, brush: { ft: 'bandpass', q: 1.4, wob: 14 }, foam: { ft: 'lowpass', q: .7, pops: .5 },
    spray: { ft: 'highpass', q: .7 }, sander: { ft: 'bandpass', q: .7, motor: 92, am: 16, lp: 1800 }, paint: { ft: 'lowpass', q: .8 },
    cloth: { ft: 'bandpass', q: 3, squeak: .06 }, karcher: { ft: 'highpass', q: .8, motor: 62 }, airbrush: { ft: 'highpass', q: .7 },
    orbital: { ft: 'bandpass', q: .6, motor: 120, am: 22, lp: 1500 }, polisher: { ft: 'lowpass', q: .7, motor: 70, am: 6, lp: 900 },
  },
  tool(id, v, hz, active) {
    if (!this.ac) return; const vc = this.VOICE[id] || {}, t = this.ac.currentTime, off = st.opt?.sound === false;
    if (this.f.type !== vc.ft) this.f.type = vc.ft || 'bandpass'; this.f.Q.value = vc.q || 1.2;
    this.f2.frequency.setTargetAtTime(vc.lp || 6000, t, .05); this.lfo.frequency.setTargetAtTime(vc.am || 14, t, .05); this.lfoG.gain.setTargetAtTime(vc.am ? .45 : 0, t, .05);
    if (vc.wob) v *= .7 + .3 * Math.sin(t * vc.wob * 6.28);
    this.set(v, hz);
    if (vc.motor && !off) { const mf = vc.motor * (active ? .94 : 1) + Math.random() * 1.5; this.mo.frequency.setTargetAtTime(mf, t, .12); this.mo2.frequency.setTargetAtTime(mf * 2.01, t, .12); this.mg.gain.setTargetAtTime(active ? .11 : .07, t, .08); } else this.mg.gain.setTargetAtTime(0, t, .06);
    if (off || !active) return;
    if (vc.pops && Math.random() < vc.pops) this.blip(500 + Math.random() * 1100, .025, 'sine', .05);
    if (vc.squeak && Math.random() < vc.squeak) this.blip(1800 + Math.random() * 900, .09, 'triangle', .025, 1.3);
  },
  blip(f, dur, type, vol, slide = .6) {
    const t = this.ac.currentTime, o = this.ac.createOscillator(), g = this.ac.createGain(); o.type = type;
    o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * slide, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g).connect(this.ac.destination); o.start(t); o.stop(t + dur + .02);
  },
  notes(n, type = 'sine', vol = .2) {
    if (!this.ac || st.opt?.sound === false) return; const t = this.ac.currentTime;
    n.forEach((f, i) => { const o = this.ac.createOscillator(), g = this.ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.0001, t + i * .08); g.gain.exponentialRampToValueAtTime(vol, t + i * .08 + .02); g.gain.exponentialRampToValueAtTime(.0001, t + i * .08 + .5); o.connect(g).connect(this.ac.destination); o.start(t + i * .08); o.stop(t + i * .08 + .55); });
  },
  coin() { this.notes([988, 1319], 'square', .05); this.blip(2637, .25, 'sine', .03, 1); },
  // petit clic de bois pour l'interface
  ui() { if (!this.ac || st.opt?.sound === false) return; this.blip(900, .05, 'sine', .05, .5); const t = this.ac.currentTime, n = this.ac.createBufferSource(), f = this.ac.createBiquadFilter(), g = this.ac.createGain(); n.buffer = this.nb; f.type = 'bandpass'; f.frequency.value = 2400; f.Q.value = 3; g.gain.setValueAtTime(.08, t); g.gain.exponentialRampToValueAtTime(.0001, t + .04); n.connect(f).connect(g).connect(this.ac.destination); n.start(t); n.stop(t + .05); },
  // jingle de fin : arpège avec harmoniques de cloche
  fanfare() { if (!this.ac || st.opt?.sound === false) return; [523, 659, 784, 1047, 1319].forEach((f, i) => setTimeout(() => { this.blip(f, .6, 'triangle', .09, 1); this.blip(f * 2.76, .35, 'sine', .02, 1); }, i * 90)); setTimeout(() => this.blip(1568, 1.2, 'sine', .06, 1), 480); },
  // ambiance d'atelier : souffle de la pièce, horloge, mouettes au loin
  amb() {
    if (!this.ac || this.ag) return; const ac = this.ac;
    const n = ac.createBufferSource(); n.buffer = this.nb; n.loop = true; const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 260; this.ag = ac.createGain(); this.ag.gain.value = 0;
    n.connect(f).connect(this.ag).connect(ac.destination); n.start();
    let tick = 0;
    setInterval(() => {
      const on = st.opt?.sound !== false && st.opt?.amb !== false && $('game').classList.contains('on') && !document.hidden;
      this.ag.gain.setTargetAtTime(on ? .035 : 0, ac.currentTime, .5); if (!on) return;
      if (view === 'atelier' && ++tick % 2 === 0) this.blip(tick % 4 ? 2100 : 1800, .03, 'square', .006, .8);
      if (Math.random() < .045) this.gull();
    }, 500);
  },
  gull() {
    const ac = this.ac, t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = 'sawtooth';
    const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = 4;
    for (let k = 0; k < 3; k++) { const s = t + k * .28; o.frequency.setValueAtTime(1100, s); o.frequency.linearRampToValueAtTime(1650, s + .08); o.frequency.linearRampToValueAtTime(1000, s + .22); g.gain.setValueAtTime(.0001, s); g.gain.linearRampToValueAtTime(.012, s + .05); g.gain.linearRampToValueAtTime(.0001, s + .24); }
    o.connect(f).connect(g).connect(ac.destination); o.start(t); o.stop(t + 1);
  },
};
const buzz = p => { if (st.opt?.vib === false) return; try { navigator.vibrate?.(p); } catch (e) {} };

// ---------- navigation ----------
let view = 'atelier';
function go(v) {
  view = v;
  document.querySelectorAll('.view').forEach(e => e.classList.toggle('on', e.id === 'v-' + v));
  document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('on', b.dataset.go === v));
  render();
}
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) { snd.init(); go(b.dataset.go); } });
document.addEventListener('pointerdown', e => { const b = e.target.closest('button, [data-expose]'); if (b && !b.disabled && !b.closest('#toolbar') && !b.closest('#sets')) snd.ui(); });

// ---------- progression ----------
function addXp(n) {
  st.xp += n; let up = false;
  while (st.xp >= xpNeed(st.lvl)) { st.xp -= xpNeed(st.lvl); st.lvl++; up = true; }
  if (up) {
    const unl = [];
    TOOLS.forEach(t => { if (!t.base && t.lvl === st.lvl) unl.push(t.name); });
    TIER_LVL.forEach((l, i) => { if (l === st.lvl) unl.push(OBJ.filter(o => o.tier === i).map(o => o.name).join(', ')); });
    setTimeout(() => modal(`<h2>Niveau ${st.lvl} !</h2><p>Ton atelier gagne en renommée.</p>${unl.length ? '<p><b>Nouveau :</b> ' + esc(unl.join(' · ')) + '</p>' : ''}<div class="btns"><button class="big" data-close>Super</button></div>`), 400);
    snd.notes([523, 659, 784, 1046, 1319]);
  }
}
let shownCoins = null, coinAnim = 0;
function tickCoins() {
  if (shownCoins === null || Math.abs(st.coins - shownCoins) < 1) { shownCoins = st.coins; $('coins').textContent = fmt(st.coins); return; }
  if (coinAnim) return;
  const el = $('coins'), up = st.coins > shownCoins; el.classList.add(up ? 'gainC' : 'lossC');
  const step = () => {
    const d = st.coins - shownCoins; shownCoins += Math.abs(d) < 1 ? d : d * .18 + Math.sign(d);
    $('coins').textContent = fmt(shownCoins);
    if (Math.abs(st.coins - shownCoins) >= 1) { if (up && snd.ac && st.opt?.sound !== false && Math.random() < .3) snd.blip(1500 + Math.random() * 400, .03, 'square', .015); coinAnim = requestAnimationFrame(step); }
    else { shownCoins = st.coins; $('coins').textContent = fmt(st.coins); coinAnim = 0; setTimeout(() => el.classList.remove('gainC', 'lossC'), 250); }
  };
  coinAnim = requestAnimationFrame(step);
}
function hudTop() {
  $('lvlN').textContent = st.lvl; $('xpBar').style.width = Math.min(100, st.xp / xpNeed(st.lvl) * 100) + '%';
  tickCoins();
  $('ordDot').classList.toggle('on', st.orders.some(o => st.inv.some(i => i.id === o.id && i.stars >= o.min)));
}

// ---------- offres de la brocante ----------
function unlockedObjs() { return OBJ.filter(o => TIER_LVL[o.tier] <= st.lvl); }
function newOffer() {
  // jamais deux fois le même objet en même temps, et priorité aux objets jamais restaurés
  const taken = new Set([...st.offers.map(f => f.id), st.daily?.offer?.id, st.job?.id]);
  let list = unlockedObjs().filter(o => !taken.has(o.id)); if (!list.length) list = unlockedObjs();
  const w = list.map(o => (st.seen['obj-' + o.id] ? 1 : 3) * (st.museum[o.id] ? .6 : 1)), tot = w.reduce((a, b) => a + b, 0);
  let k = Math.random() * tot, o = list[0]; for (let i = 0; i < list.length; i++) { k -= w[i]; if (k <= 0) { o = list[i]; break; } }
  const r = Math.random(), s = r < .55 ? 1 : r < .87 ? 2 : 3;
  return { id: o.id, stars: s, seed: (Math.random() * 1e9) | 0, price: Math.round(o.price * STAR_MULT[s]) };
}
const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
function daily() {
  if (st.daily?.day === today()) return st.daily;
  const list = unlockedObjs(), fresh1 = list.filter(o => !st.museum[o.id] && !st.seen['obj-' + o.id]), pool = fresh1.length ? fresh1 : list;
  const o = pool[Math.floor(Math.random() * pool.length)];
  return (st.daily = { day: today(), bought: false, offer: { id: o.id, stars: 3, seed: (Math.random() * 1e9) | 0, price: Math.round(o.price * STAR_MULT[3] * .75) } });
}
function fillOffers() { const seen = new Set([st.daily?.offer?.id]); st.offers = st.offers.filter(f => !seen.has(f.id) && seen.add(f.id)); while (st.offers.length < 4) st.offers.push(newOffer()); }
function newOrder() {
  const list = unlockedObjs(), o = list[Math.floor(Math.random() * list.length)];
  const min = Math.random() < .6 ? 1 : 2;
  return { id: o.id, min, who: CLIENTS[Math.floor(Math.random() * CLIENTS.length)], pay: Math.round(o.price * STAR_MULT[min] * 2.6) };
}
function fillOrders() { while (st.orders.length < 3) st.orders.push(newOrder()); }
const sellPrice = it => Math.round(byId(it.id).price * STAR_MULT[it.stars] * 1.9 * (it.mark ? 1.5 : 1) * bonus('sell'));

// ---------- rendus des vues ----------
function render() {
  hudTop();
  if (view === 'brocante') renderShop();
  if (view === 'reserve') renderReserve();
  if (view === 'musee') renderMuseum();
  if (view === 'outils') renderTools();
  if (view === 'atelier') {
    $('empty').style.display = st.job ? 'none' : 'block'; $('flipBtn').style.display = st.job ? '' : 'none';
    if (st.job) renderToolbar(); else { $('jobName').textContent = 'Ton atelier'; $('jobStars').textContent = ''; $('layerChips').innerHTML = ''; $('toolbar').innerHTML = ''; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); }
    requestAnimationFrame(resize);
  }
}
function renderShop() {
  const dl = daily(), dO = byId(dl.offer.id); fillOffers();
  const tmr = new Date(); tmr.setHours(24, 0, 0, 0); const hl = Math.ceil((tmr - Date.now()) / 3600000);
  $('daily').innerHTML = `<canvas width="240" height="240" data-doff></canvas><div class="dInfo"><span class="dTag">Arrivage du jour</span><b>${esc(dO.name)}</b><span class="stars">${stars(3)}</span><small>${esc(dO.era)} · ${st.seen['obj-' + dO.id] ? 'déjà restauré' : 'jamais restauré'}</small>${dl.bought ? `<button class="big small" disabled>Déjà acheté · revient dans ${hl} h</button>` : `<button class="big small" data-daily ${st.coins < dl.offer.price || st.job ? 'disabled' : ''}>${st.job ? 'Établi occupé' : 'Acheter ' + fmt(dl.offer.price)} <s>${fmt(dl.offer.price / .75)}</s></button>`}</div>`;
  { const c = $('daily').querySelector('canvas'), di = makeInstance(dO, dl.offer.seed, true); c.getContext('2d').drawImage(composite(di, 240), 0, 0); if (dl.bought) c.style.opacity = .45; }
  $('offers').innerHTML = st.offers.map((f, i) => {
    const o = byId(f.id), free = st.firstFree && i === 0;
    return `<div class="card"><canvas width="240" height="240" data-off="${i}"></canvas><b>${esc(o.name)}</b><span class="stars">${stars(f.stars)}</span><small>${esc(o.era)}</small><button class="big small" data-buy="${i}" ${(!free && st.coins < f.price) || st.job ? 'disabled' : ''}>${st.job ? 'Établi occupé' : free ? 'Offert !' : 'Acheter ' + fmt(f.price)}</button></div>`;
  }).join('');
  $('offers').querySelectorAll('canvas').forEach(c => {
    const f = st.offers[+c.dataset.off], inst = makeInstance(byId(f.id), f.seed, true);
    c.getContext('2d').drawImage(composite(inst, 240), 0, 0);
  });
  const locked = OBJ.filter(o => TIER_LVL[o.tier] > st.lvl);
  if (locked.length) $('offers').insertAdjacentHTML('beforeend', `<div class="card" style="opacity:.6;justify-content:center;text-align:center"><b>${locked.length} objets rares</b><small>Monte de niveau pour les trouver : prochain palier au niveau ${Math.min(...locked.map(o => TIER_LVL[o.tier]))}</small></div>`);
  $('reroll').disabled = st.coins < 10;
}
$('offers').addEventListener('click', e => {
  const b = e.target.closest('[data-buy]'); if (!b || b.disabled) return;
  const i = +b.dataset.buy, f = st.offers[i], free = st.firstFree && i === 0;
  if (!free) st.coins -= f.price; st.firstFree = false;
  st.offers.splice(i, 1); fillOffers();
  startJob(f); snd.coin(); go('atelier');
});
$('daily').addEventListener('click', e => {
  const b = e.target.closest('[data-daily]'); if (!b || b.disabled) return; const dl = daily();
  st.coins -= dl.offer.price; dl.bought = true; startJob(dl.offer); snd.coin(); go('atelier');
});
$('reroll').onclick = () => { if (st.coins < 10) return; st.coins -= 10; st.offers = []; save(); render(); };

function renderReserve() {
  fillOrders();
  $('orders').innerHTML = st.orders.map((o, i) => {
    const ob = byId(o.id), has = st.inv.findIndex(it => it.id === o.id && it.stars >= o.min);
    return `<div class="row"><canvas width="128" height="128" data-th="${o.id}"></canvas><div class="txt"><b>${esc(o.who)}</b><small>cherche : ${esc(ob.name)} ${stars(o.min)} ou mieux</small><small>Paie <b>${fmt(o.pay * bonus('order'))}</b> pièces</small></div><div class="acts"><button class="main" data-deliver="${i}" ${has < 0 ? 'disabled' : ''}>Livrer</button><button data-skip="${i}">Refuser</button></div></div>`;
  }).join('');
  $('inv').innerHTML = st.inv.length ? st.inv.map((it, i) => {
    const o = byId(it.id);
    return `<div class="row"><canvas width="128" height="128" data-th="${it.id}"></canvas><div class="txt"><b>${esc(o.name)}</b><span class="stars">${stars(it.stars)}${it.mark ? ' · trouvaille' : ''}</span><small>Vente : ${fmt(sellPrice(it))} pièces</small></div><div class="acts"><button class="main" data-sell="${i}">Vendre</button><button data-show="${i}">${st.museum[it.id] ? 'Remplacer au musée' : 'Exposer'}</button></div></div>`;
  }).join('') : '<p class="none">Aucun objet en réserve pour l\'instant.</p>';
  document.querySelectorAll('#v-reserve [data-th]').forEach(c => thumb(c, c.dataset.th));
}
$('v-reserve').addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t || t.disabled) return;
  if (t.dataset.deliver != null) {
    const o = st.orders[+t.dataset.deliver], k = st.inv.findIndex(it => it.id === o.id && it.stars >= o.min);
    if (k < 0) return;
    st.inv.splice(k, 1); const pay = Math.round(o.pay * bonus('order')); st.coins += pay; st.orders.splice(+t.dataset.deliver, 1);
    addXp(Math.round(o.pay / 6)); snd.coin(); toast(o.who + ' est ravi·e !  +' + fmt(pay));
  } else if (t.dataset.skip != null) { st.orders.splice(+t.dataset.skip, 1); }
  else if (t.dataset.sell != null) { const it = st.inv.splice(+t.dataset.sell, 1)[0], p = sellPrice(it); st.coins += p; snd.coin(); toast('Vendu !  +' + fmt(p)); }
  else if (t.dataset.show != null) {
    const it = st.inv.splice(+t.dataset.show, 1)[0], old = st.museum[it.id];
    if (old) st.inv.push(old);
    st.museum[it.id] = it; snd.notes([659, 880]); toast(byId(it.id).name + ' exposé au musée');
    const s = SETS.find(x => x.ids.includes(it.id) && x.ids.every(id => st.museum[id]));
    if (s && !st.seen['set-' + s.name]) { st.seen['set-' + s.name] = 1; setTimeout(() => modal(`<h2>Collection complète</h2><p><b>${esc(s.name)}</b></p><p>Bonus permanent : ${esc(s.bonus)}</p><div class="btns"><button class="big" data-close>Génial</button></div>`), 300); }
  }
  save(); render();
});

const visitRate = () => Object.values(st.museum).reduce((a, it) => a + byId(it.id).price * STAR_MULT[it.stars] * (it.mark ? 1.5 : 1), 0) * .03 * bonus('visit'); // pièces par minute
let musTab = 0;
function renderMuseum() {
  const n = Object.keys(st.museum).length, nf = OBJ.filter(o => st.seen['find-' + o.id]).length;
  $('visitors').innerHTML = `<b>${n}</b>/${OBJ.length} exposés · ${visitRate().toFixed(1).replace('.', ',')} pièces/min`;
  $('collect').innerHTML = st.pend >= 1 ? '+' + fmt(st.pend) : '0'; $('collect').disabled = st.pend < 1;
  $('carnetN').textContent = nf + '/' + OBJ.length;
  musTab = Math.min(musTab, SETS.length - 1);
  $('sets').innerHTML = SETS.map((set, i) => {
    const have = set.ids.filter(id => st.museum[id]).length, done = have === set.ids.length, ready = set.ids.some(id => !st.museum[id] && st.inv.some(x => x.id === id));
    return `<button class="mtab${i === musTab ? ' on' : ''}${done ? ' done' : ''}" data-tab="${i}">${esc(set.name)} <small>${done ? '✓' : have + '/' + set.ids.length}</small>${ready ? '<i class="dot"></i>' : ''}</button>`;
  }).join('');
  const set = SETS[musTab], have = set.ids.filter(id => st.museum[id]).length, done = have === set.ids.length;
  $('halls').innerHTML = `<div class="cabinet">${set.ids.map(id => {
      const it = st.museum[id], o = byId(id), lock = TIER_LVL[o.tier] > st.lvl, inRes = st.inv.findIndex(x => x.id === id);
      let label = '', cls = '', act = '';
      if (it) label = esc(o.name);
      else if (inRes >= 0) { cls = ' ready'; act = `<span class="expo" data-expose="${inRes}">Exposer</span>`; label = esc(o.name); }
      else if (lock) { cls = ' emptyS'; label = 'Niveau ' + TIER_LVL[o.tier]; }
      else { cls = ' emptyS'; label = '?'; }
      return `<button class="cell${cls}" data-story="${it ? id : ''}" ${it || inRes >= 0 ? '' : 'aria-disabled="true"'}><canvas width="300" height="300" data-th="${id}"></canvas>${act}<span class="tag2">${label}</span></button>`;
    }).join('')}</div>
    <p class="bonusL${done ? ' on' : ''}">${done ? '✓ Bonus actif : ' : 'Collection complète = '}${esc(set.bonus)}</p>`;
  document.querySelectorAll('#halls [data-th]').forEach(c => thumb(c, c.dataset.th));
}
$('sets').addEventListener('click', e => { const t = e.target.closest('[data-tab]'); if (!t) return; musTab = +t.dataset.tab; snd.notes([700], 'triangle', .06); renderMuseum(); t.scrollIntoView?.({ inline: 'center', block: 'nearest', behavior: 'smooth' }); });
$('carnet').addEventListener('click', e => {
  modal(`<h2>Carnet des trouvailles</h2><p class="muted">Chaque objet cache un souvenir sous la saleté. Nettoie partout pour le découvrir : il multiplie aussi la valeur de l'objet.</p><div class="pages">${OBJ.map(o => st.seen['find-' + o.id] ? `<div class="page"><b>${esc(o.name)}</b><span>${esc(o.find)}</span></div>` : `<div class="page lockP"><b>${st.seen['obj-' + o.id] ? esc(o.name) : '???'}</b><span>${st.seen['obj-' + o.id] ? 'Trouvaille manquée : restaure-le à nouveau.' : 'Objet jamais restauré.'}</span></div>`).join('')}</div><div class="btns"><button class="big" data-close>Fermer</button></div>`);
});
$('halls').addEventListener('click', e => {
  const ex = e.target.closest('[data-expose]');
  if (ex) {
    const it = st.inv.splice(+ex.dataset.expose, 1)[0]; if (!it) return;
    st.museum[it.id] = it; snd.notes([659, 880]); toast(byId(it.id).name + ' exposé au musée');
    const s2 = SETS.find(x => x.ids.includes(it.id) && x.ids.every(id => st.museum[id]));
    if (s2 && !st.seen['set-' + s2.name]) { st.seen['set-' + s2.name] = 1; setTimeout(() => modal(`<h2>Collection complète</h2><p><b>${esc(s2.name)}</b></p><p>Bonus permanent : ${esc(s2.bonus)}</p><div class="btns"><button class="big" data-close>Génial</button></div>`), 300); }
    save(); render(); return;
  }
  const b = e.target.closest('[data-story]'); if (!b || !b.dataset.story) return;
  const o = byId(b.dataset.story), it = st.museum[o.id];
  modal(`<canvas id="storyC" width="400" height="400" style="width:180px;height:180px"></canvas><h2>${esc(o.name)}</h2><p class="stars">${stars(it.stars)}</p><p><i>${esc(o.era)}</i></p><p class="story">${esc(o.story)}</p>${it.mark ? '<p><b>Trouvaille :</b> ' + esc(o.find) + '</p>' : ''}<div class="btns"><button class="big" data-close>Fermer</button></div>`);
  thumb($('storyC'), o.id);
});
$('collect').onclick = () => { if (st.pend < 1) return; const g = Math.floor(st.pend); st.coins += g; st.pend -= g; snd.coin(); toast('Pourboires des visiteurs  +' + fmt(g)); save(); render(); };

const upCost = t => Math.round((t.base ? 60 : t.cost * .5) * Math.pow(st.tools[t.id], 2));
function renderTools() {
  $('toolShop').innerHTML = TOOLS.map(t => {
    const l = st.tools[t.id], lockLvl = !t.base && st.lvl < t.lvl;
    const what = t.id === 'foam' ? 'Graisse (avec rinçage)' : Object.keys(t.eff).map(k => LNAME[k]).join(', ');
    let act;
    if (lockLvl) act = `<button disabled>Niveau ${t.lvl}</button>`;
    else if (!l) act = `<button class="main" data-tbuy="${t.id}" ${st.coins < t.cost ? 'disabled' : ''}>Acheter ${fmt(t.cost)}</button>`;
    else if (l >= 3) act = `<button disabled>Maximum</button>`;
    else act = `<button class="main" data-tup="${t.id}" ${st.coins < upCost(t) ? 'disabled' : ''}>Améliorer ${fmt(upCost(t))}</button>`;
    return `<div class="row"><canvas width="128" height="128" data-tool="${t.id}"></canvas><div class="txt"><b>${esc(t.name)}${l ? ' · niv. ' + l : ''}</b><small>${esc(what)}${t.base ? '' : ' · outil pro'}</small></div><div class="acts">${act}</div></div>`;
  }).join('');
  document.querySelectorAll('#toolShop [data-tool]').forEach(c => toolIcon(c, c.dataset.tool));
}
$('toolShop').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  const id = b.dataset.tbuy || b.dataset.tup, t = TOOLS.find(x => x.id === id);
  if (b.dataset.tbuy) { st.coins -= t.cost; st.tools[id] = 1; toast(t.name + ' acheté !'); }
  else { st.coins -= upCost(t); st.tools[id]++; toast(t.name + ' niveau ' + st.tools[id]); }
  snd.notes([523, 784]); save(); render();
});
// ---------- outils dessinés : tête de l'outil à l'origine, corps vers +x ----------
function lg(x, y0, y1, a, b) { const g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; }
function rr(x, X, Y, W, H, R, fill, stroke) { x.beginPath(); x.roundRect(X, Y, W, H, R); x.fillStyle = fill; x.fill(); if (stroke) { x.strokeStyle = stroke; x.lineWidth = 2; x.stroke(); } }
const OUT = '#2a211c';
function drawTool(x, id, t = 0, act = 0) {
  x.save(); x.lineJoin = 'round'; x.lineCap = 'round';
  const j = act ? Math.sin(t * 60) * 1.4 * act : 0;
  if (id === 'brush') {
    x.rotate(Math.sin(t * 22) * .08 * act);
    rr(x, 20, -7, 70, 14, 7, lg(x, -7, 7, '#d29a62', '#8a5a35'), OUT);
    rr(x, -16, -14, 40, 28, 8, lg(x, -14, 14, '#c58a52', '#7a4a28'), OUT);
    x.fillStyle = '#5a3a22'; for (const yy of [-6, 0, 6]) for (const xx of [-8, 0, 8, 16]) { x.beginPath(); x.arc(xx, yy, 1.6, 0, 7); x.fill(); }
    x.strokeStyle = '#e8d29a'; x.lineWidth = 2.4; for (let i = 0; i < 9; i++) { const xx = -13 + i * 4.2; x.beginPath(); x.moveTo(xx, 14); x.lineTo(xx + Math.sin(t * 30 + i) * act * 2, 25); x.stroke(); }
    x.strokeStyle = '#b89a5a'; x.lineWidth = 1; for (let i = 0; i < 9; i++) { const xx = -11 + i * 4.2; x.beginPath(); x.moveTo(xx, 15); x.lineTo(xx, 24); x.stroke(); }
  } else if (id === 'paint') {
    rr(x, 30, -4.5, 62, 9, 4.5, lg(x, -5, 5, '#e2b27a', '#9a6a3c'), OUT);
    rr(x, 12, -6, 22, 12, 2, lg(x, -6, 6, '#e8eef2', '#8a959e'), OUT);
    x.beginPath(); x.moveTo(13, -6); x.quadraticCurveTo(-4, -6, -10, 0); x.quadraticCurveTo(-4, 6, 13, 6); x.closePath(); x.fillStyle = '#4a3a2a'; x.fill(); x.strokeStyle = OUT; x.lineWidth = 2; x.stroke();
    x.beginPath(); x.moveTo(2, -5); x.quadraticCurveTo(-5, -4, -10, 0); x.quadraticCurveTo(-5, 4, 2, 5); x.closePath(); x.fillStyle = '#c33b2e'; x.fill();
  } else if (id === 'sander' || id === 'orbital') {
    x.translate(j, -j * .6);
    if (id === 'sander') {
      rr(x, -22, 6, 44, 8, 2, '#b8a27a', OUT);
      rr(x, -24, -10, 48, 18, 6, lg(x, -10, 8, '#f2c24a', '#c08a1a'), OUT);
      x.beginPath(); x.moveTo(-10, -10); x.quadraticCurveTo(0, -34, 30, -26); x.lineTo(62, -14); x.lineWidth = 11; x.strokeStyle = OUT; x.stroke(); x.lineWidth = 7; x.strokeStyle = '#3a3a40'; x.stroke();
      x.fillStyle = '#e04a2a'; x.beginPath(); x.arc(14, -1, 3.5, 0, 7); x.fill();
    } else {
      rr(x, -26, 6, 52, 9, 4, '#8a8f96', OUT);
      x.save(); x.translate(0, 10); x.rotate(t * 30 * act); x.strokeStyle = 'rgba(255,255,255,.4)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(-20, 0); x.lineTo(20, 0); x.stroke(); x.restore();
      x.beginPath(); x.moveTo(-22, 6); x.quadraticCurveTo(-20, -24, 6, -26); x.quadraticCurveTo(26, -24, 24, 6); x.closePath(); x.fillStyle = lg(x, -26, 6, '#ffa25a', '#d0581a'); x.fill(); x.strokeStyle = OUT; x.lineWidth = 2; x.stroke();
      rr(x, 18, -20, 60, 13, 6, lg(x, -20, -7, '#4a4a52', '#26262c'), OUT);
      x.fillStyle = '#26262c'; x.beginPath(); x.arc(0, -10, 7, 0, 7); x.fill(); x.fillStyle = '#ffd27a'; x.fillRect(-12, -2, 22, 3);
    }
  } else if (id === 'polisher') {
    x.translate(j * .5, 0);
    x.save(); x.translate(0, 8); x.scale(1, .35); x.beginPath(); x.arc(0, 0, 30, 0, 7); x.fillStyle = '#f4efe4'; x.fill(); x.strokeStyle = OUT; x.lineWidth = 3; x.stroke();
    x.rotate(t * 25 * act); x.strokeStyle = '#d9cfbd'; x.lineWidth = 2; for (let i = 0; i < 6; i++) { x.rotate(1.05); x.beginPath(); x.moveTo(6, 0); x.lineTo(26, 0); x.stroke(); } x.restore();
    x.beginPath(); x.moveTo(-18, 6); x.lineTo(-14, -16); x.lineTo(14, -16); x.lineTo(18, 6); x.closePath(); x.fillStyle = lg(x, -16, 6, '#8fd08a', '#3f8a4f'); x.fill(); x.strokeStyle = OUT; x.lineWidth = 2; x.stroke();
    rr(x, -4, -26, 84, 14, 7, lg(x, -26, -12, '#4a4a52', '#26262c'), OUT);
  } else if (id === 'cloth') {
    x.rotate(Math.sin(t * 14) * .12 * act);
    x.beginPath(); x.moveTo(-20, 10); x.bezierCurveTo(-28, -6, -12, -22, 4, -16); x.bezierCurveTo(18, -30, 44, -18, 40, -2); x.bezierCurveTo(52, 10, 30, 22, 16, 16); x.bezierCurveTo(4, 26, -14, 22, -20, 10); x.closePath();
    x.fillStyle = lg(x, -24, 22, '#fbf3e2', '#d8c9ae'); x.fill(); x.strokeStyle = OUT; x.lineWidth = 2; x.stroke();
    x.strokeStyle = 'rgba(140,120,90,.55)'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(-8, -4); x.quadraticCurveTo(6, 2, 4, 14); x.moveTo(14, -12); x.quadraticCurveTo(26, -2, 24, 10); x.stroke();
    x.strokeStyle = '#c33b2e'; x.lineWidth = 2; x.setLineDash([4, 3]); x.beginPath(); x.moveTo(-18, 12); x.bezierCurveTo(-8, 22, 8, 22, 16, 16); x.stroke(); x.setLineDash([]);
  } else if (id === 'spray') {
    if (act) { x.fillStyle = 'rgba(120,200,255,.35)'; x.beginPath(); x.moveTo(-6, -2); x.lineTo(-40, -22); x.lineTo(-40, 18); x.closePath(); x.fill(); x.fillStyle = '#9fdcff'; for (let i = 0; i < 8; i++) { const k = (t * 3 + i / 8) % 1; x.beginPath(); x.arc(-6 - k * 34, (i % 3 - 1) * k * 16, 1.8, 0, 7); x.fill(); } }
    rr(x, -6, -6, 16, 10, 2, '#2b3a34', OUT);
    x.beginPath(); x.moveTo(8, -8); x.lineTo(30, -8); x.lineTo(34, 12); x.lineTo(12, 6); x.closePath(); x.fillStyle = '#3a4a44'; x.fill(); x.strokeStyle = OUT; x.lineWidth = 2; x.stroke();
    x.beginPath(); x.moveTo(14, 4); x.quadraticCurveTo(10 - act * 3, 18, 18, 24); x.lineWidth = 5; x.strokeStyle = '#2b3a34'; x.stroke();
    x.beginPath(); x.moveTo(26, 8); x.lineTo(62, 8); x.quadraticCurveTo(84, 8, 86, 0); x.lineTo(86, -6); x.quadraticCurveTo(84, -16, 62, -16); x.lineTo(30, -12); x.closePath();
    x.save(); x.translate(30, 0); x.rotate(Math.PI / 2); x.restore();
    x.fillStyle = lg(x, -16, 8, 'rgba(160,220,255,.95)', 'rgba(60,160,220,.95)'); x.fill(); x.strokeStyle = OUT; x.lineWidth = 2; x.stroke();
    x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(40, -12, 30, 4);
    x.fillStyle = '#2f8f6b'; x.fillRect(48, -4, 18, 8);
  } else if (id === 'foam') {
    if (act) { x.fillStyle = '#fff'; x.strokeStyle = '#b8cfe0'; x.lineWidth = 1.2; for (let i = 0; i < 7; i++) { const k = (t * 1.6 + i / 7) % 1, r = 3 + (i % 3) * 2; x.beginPath(); x.arc(-8 - k * 26, Math.sin(i * 2.1) * k * 14, r * (1 - k * .3), 0, 7); x.fill(); x.stroke(); } }
    rr(x, -6, -5, 12, 9, 2, '#e8eef2', OUT);
    rr(x, 4, -12, 14, 22, 3, '#1d6b42', OUT);
    rr(x, 16, -16, 66, 32, 8, lg(x, -16, 16, '#4cc28a', '#1f7a4c'), OUT);
    x.fillStyle = '#fffdf8'; x.beginPath(); x.roundRect(32, -9, 36, 18, 4); x.fill();
    x.fillStyle = '#2f8f6b'; x.font = '700 9px Nunito, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('MOUSSE', 50, 0.5);
    x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(20, -13, 58, 4);
  } else if (id === 'blower') {
    if (act) { x.strokeStyle = 'rgba(143,208,255,.8)'; x.lineWidth = 2; for (let i = 0; i < 4; i++) { const k = (t * 4 + i / 4) % 1; x.beginPath(); x.moveTo(-8 - k * 30, (i - 1.5) * 6 * (1 + k)); x.lineTo(-16 - k * 30, (i - 1.5) * 6 * (1 + k)); x.stroke(); } }
    rr(x, -6, -4, 40, 8, 3, lg(x, -4, 4, '#dfe5ea', '#7d8890'), OUT);
    rr(x, 30, -16, 40, 26, 10, lg(x, -16, 10, '#5a8fd0', '#2a5a98'), OUT);
    x.beginPath(); x.moveTo(52, 8); x.lineTo(58, 36); x.lineTo(70, 36); x.lineTo(66, 8); x.closePath(); x.fillStyle = '#2a3a50'; x.fill(); x.strokeStyle = OUT; x.lineWidth = 2; x.stroke();
    rr(x, 42, 10, 6, 12 - act * 3, 2, '#e0a92e', OUT);
  } else if (id === 'karcher') {
    if (act) { x.strokeStyle = 'rgba(120,200,255,.85)'; x.lineWidth = 3; x.beginPath(); x.moveTo(-4, 0); x.lineTo(-38, Math.sin(t * 40) * 3); x.stroke(); x.fillStyle = '#bfe8ff'; for (let i = 0; i < 6; i++) { const k = (t * 5 + i / 6) % 1; x.beginPath(); x.arc(-10 - k * 30, (i % 2 ? 1 : -1) * k * 10, 2, 0, 7); x.fill(); } }
    rr(x, -4, -3, 56, 6, 3, lg(x, -3, 3, '#c8ced4', '#6a737a'), OUT);
    rr(x, -8, -5, 8, 10, 2, '#2b2b30', OUT);
    rr(x, 48, -12, 40, 20, 6, lg(x, -12, 8, '#ffd84a', '#d8a010'), OUT);
    x.beginPath(); x.moveTo(60, 8); x.lineTo(56, 34); x.lineTo(68, 34); x.lineTo(74, 8); x.closePath(); x.fillStyle = '#2b2b30'; x.fill(); x.strokeStyle = OUT; x.lineWidth = 2; x.stroke();
    x.fillStyle = '#2b2b30'; x.fillRect(56, -6, 26, 4);
  } else if (id === 'airbrush') {
    if (act) { x.fillStyle = 'rgba(92,200,255,.45)'; x.beginPath(); x.moveTo(-4, 0); x.lineTo(-22, -9); x.lineTo(-22, 9); x.closePath(); x.fill(); }
    x.beginPath(); x.moveTo(-6, 0); x.lineTo(10, -5); x.lineTo(70, -6); x.quadraticCurveTo(80, 0, 70, 6); x.lineTo(10, 5); x.closePath();
    x.fillStyle = lg(x, -6, 6, '#eef2f5', '#8a959e'); x.fill(); x.strokeStyle = OUT; x.lineWidth = 2; x.stroke();
    x.beginPath(); x.moveTo(22, -6); x.lineTo(18, -22); x.lineTo(34, -22); x.lineTo(30, -6); x.closePath(); x.fillStyle = '#5cc8ff'; x.fill(); x.strokeStyle = OUT; x.stroke();
    rr(x, 36, -10, 8, 5 - act * 2, 2, '#2b3a34');
    x.strokeStyle = '#3a3a40'; x.lineWidth = 3; x.beginPath(); x.moveTo(78, 0); x.quadraticCurveTo(92, 6, 96, 20); x.stroke();
  }
  x.restore();
}
function toolIcon(c, id) {
  const x = c.getContext('2d'), s = c.width; x.clearRect(0, 0, s, s); x.save(); x.scale(s / 64, s / 64);
  x.translate(12, 50); x.rotate(-.65); x.scale(.6, .6); drawTool(x, id); x.restore();
}

// ---------- établi ----------
let toolAct = 0, lastMove = 0;
let inst = null, before = null, tool = 'brush', vw = { x: 0, y: 0, s: 1, z: 1, px: 0, py: 0 }, dpr = 1, parts = [], shine = -1, left = {}, sideLeft = [{}, {}], finishing = false, flip = -1;
const cv = $('cv'), ctx = cv.getContext('2d');
const probe = mk(64), pctx = probe.getContext('2d', { willReadFrequently: true });
const side = () => inst.sides[inst.cur];
function startJob(f) {
  st.job = { id: f.id, stars: f.stars, seed: f.seed, t0: Date.now() };
  openJob(); save();
}
function openJob() {
  const o = byId(st.job.id);
  inst = makeInstance(o, st.job.seed); finishing = false; shine = -1; parts = []; flip = -1;
  const sv = st.job.saved;
  if (sv && Array.isArray(sv)) {
    sv.forEach((sideSave, si) => {
      const sd = inst.sides[si]; if (!sideSave) return;
      for (const k of [...LAYERS, 'foam']) {
        const target = k === 'foam' ? sd.foam : sd.L[k];
        if (sideSave[k] === 0) { target.getContext('2d').clearRect(0, 0, S, S); continue; }
        if (!sideSave[k]) continue;
        const im = new Image(); im.onload = () => { const x = target.getContext('2d'); x.clearRect(0, 0, S, S); x.drawImage(im, 0, 0); measure(); }; im.src = sideSave[k];
      }
      if (sideSave.found && sd.find) sd.find.found = true;
    });
  }
  before = composite(makeInstance(o, st.job.seed, true), S, 0);
  vw.z = 1; vw.px = 0; vw.py = 0;
  $('jobName').textContent = o.name; $('jobStars').innerHTML = `<span class="stars">${stars(st.job.stars)}</span>`;
  measure();
  const top = topLayer();
  tool = bestTool(top) || 'brush';
  renderToolbar();
  tip(!st.seen.tut1 ? 'Frotte du doigt pour nettoyer. Pince avec deux doigts pour zoomer. N\'oublie pas le verso !' : '');
}
function bestTool(k) {
  if (!k) return null;
  if (k === 'grease') return 'foam';
  if (k === 'foam') return st.tools.karcher ? 'karcher' : 'spray';
  return TOOLS.find(t => t.eff[k] && st.tools[t.id] && !t.base)?.id || TOOLS.find(t => t.eff[k] && st.tools[t.id])?.id;
}
function saveJob() {
  if (!st.job || !inst || finishing) return;
  try {
    st.job.saved = inst.sides.map((sd, si) => {
      const o = {};
      for (const k of LAYERS) o[k] = (sideLeft[si][k] || 0) > 0 ? sd.L[k].toDataURL('image/webp', .6) : 0;
      o.foam = (sideLeft[si].foam || 0) > 0 ? sd.foam.toDataURL('image/webp', .6) : 0;
      o.found = !!sd.find?.found; return o;
    });
    save();
  } catch (e) {}
}
let tipT;
function tip(t) { $('tipBox').textContent = t; clearTimeout(tipT); if (t) tipT = setTimeout(() => { $('tipBox').textContent = ''; }, 6500); }
// couche du dessus restante sur la face visible
function topLayer() {
  const sl = sideLeft[inst.cur];
  if ((sl.foam || 0) > .03 && (sl.grease || 0) <= .03) return 'foam';
  return LAYERS.slice().reverse().find(k => (sl[k] || 0) > .03) || ((sl.foam || 0) > .03 ? 'foam' : null);
}
function recTools() {
  const o = byId(st.job.id), out = [];
  for (const k of LAYERS.slice().reverse()) if (o.layers[k]) { out.push(bestTool(k)); if (k === 'grease') out.push(bestTool('foam')); }
  return [...new Set(out.filter(Boolean))];
}
function renderToolbar() {
  const o = st.job && byId(st.job.id); if (!o || !inst) return;
  const top = topLayer(), hint = bestTool(top), rec = recTools();
  const owned = TOOLS.filter(t => st.tools[t.id]);
  const btn = t => `<button data-t="${t.id}" class="${t.id === tool ? 'on' : ''}${hint === t.id && t.id !== tool ? ' hint' : ''}${rec.includes(t.id) ? ' rec' : ''}"><canvas width="68" height="68" data-tool="${t.id}"></canvas>${esc(t.name)}</button>`;
  $('toolbar').innerHTML = owned.filter(t => rec.includes(t.id)).map(btn).join('') + '<span class="sep"></span>' + owned.filter(t => !rec.includes(t.id)).map(btn).join('');
  $('toolbar').querySelectorAll('[data-tool]').forEach(c => toolIcon(c, c.dataset.tool));
  const sl = sideLeft[inst.cur], init = st.job.init?.[inst.cur] || {};
  const ks = LAYERS.slice().reverse().filter(k => (init[k] || 0) > 0);
  if ((sl.foam || 0) > .01) ks.push('foam');
  $('layerChips').innerHTML = '<span class="lbl">Recommandés</span>' + ks.map(k => {
    const ok = (sl[k] || 0) <= .03, p = Math.round(Math.max(0, 1 - (sl[k] || 0) / (init[k] || 1)) * 100), t = bestTool(k), tn = TOOLS.find(x => x.id === t)?.name || '';
    const state = k === 'foam' ? (ok ? 'rincée ✓' : 'à rincer') : k === 'grease' && !ok ? 'puis rincer · ' + Math.min(99, p) + ' %' : ok ? '✓' : Math.min(99, p) + ' %';
    return `<button class="chip${ok ? ' ok' : ''}${t === tool ? ' cur' : ''}" data-t="${t}"><canvas width="52" height="52" data-tool="${t}"></canvas><span>${esc(tn)}<small>${LNAME[k]} ${state}</small></span></button>`;
  }).join('');
  $('layerChips').querySelectorAll('[data-tool]').forEach(c => toolIcon(c, c.dataset.tool));
  const other = 1 - inst.cur, od = sideDone(other);
  $('flipBtn').innerHTML = `<b>${inst.cur ? 'Verso' : 'Recto'}</b>Retourner${od ? ' ✓' : ''}`;
  $('flipBtn').classList.toggle('done', od);
}
$('layerChips').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b) return; tool = b.dataset.t; renderToolbar(); snd.notes([700], 'triangle', .08); const t = TOOLS.find(x => x.id === tool); if (t.help && !st.seen['help-' + tool]) { st.seen['help-' + tool] = 1; tip(t.help); } });
$('toolbar').addEventListener('click', e => {
  const b = e.target.closest('[data-t]'); if (!b) return; tool = b.dataset.t; renderToolbar(); snd.notes([700], 'triangle', .08);
  const t = TOOLS.find(x => x.id === tool); if (t.help && !st.seen['help-' + tool]) { st.seen['help-' + tool] = 1; tip(t.help); }
});
$('flipBtn').onclick = () => { if (!inst || finishing || flip >= 0) return; flip = 0; snd.notes([440, 660], 'triangle', .08); buzz(10); };
function frac(c, mc) {
  pctx.clearRect(0, 0, 64, 64); pctx.drawImage(c, 0, 0, 64, 64);
  const d = pctx.getImageData(0, 0, 64, 64).data; let n = 0;
  for (let i = 3; i < d.length; i += 4) if (d[i] > 40) n++;
  return n / mc;
}
const sideDone = si => [...LAYERS, 'foam'].every(k => (sideLeft[si][k] || 0) <= .03);
let lastChips = '';
function measure() {
  if (!inst || !st.job) return;
  const o = byId(st.job.id);
  inst.sides.forEach((sd, si) => {
    if (!sd.mc64) { pctx.clearRect(0, 0, 64, 64); pctx.drawImage(sd.mask, 0, 0, 64, 64); const d = pctx.getImageData(0, 0, 64, 64).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 128) n++; sd.mc64 = n || 1; }
    for (const k of LAYERS) sideLeft[si][k] = o.layers[k] ? frac(sd.L[k], sd.mc64) : 0;
    sideLeft[si].foam = frac(sd.foam, sd.mc64);
  });
  if (!st.job.init) st.job.init = sideLeft.map(x => ({ ...x }));
  for (const k of [...LAYERS, 'foam']) left[k] = (sideLeft[0][k] + sideLeft[1][k]) / 2;
  // trouvaille : découverte quand plus rien ne la recouvre
  inst.sides.forEach((sd, si) => {
    if (!sd.find || sd.find.found || si !== inst.cur) return;
    const { x, y } = sd.find; let cover = 0;
    for (const k of LAYERS) if (k !== 'chips') cover += sd.L[k].getContext('2d').getImageData(x, y, 1, 1).data[3];
    if (cover < 30) { sd.find.found = true; foundFx(sd); }
  });
  const sl = sideLeft[inst.cur], sd0 = inst.sides[inst.cur];
  sd0.doneK = sd0.doneK || {};
  LAYERS.forEach((k, i) => {
    const was = sd0.doneK[k], now = (sl[k] || 0) <= .03 && byId(st.job.id).layers[k] && (st.job.init?.[inst.cur]?.[k] || 0) > .03;
    if (now && !was && sd0.doneK.ready) layerDoneFx(sd0, k, i);
    sd0.doneK[k] = now;
  });
  sd0.doneK.ready = true;
  { const tot = LAYERS.reduce((a, k) => a + (st.job.init?.[inst.cur]?.[k] || 0), 0), cur = LAYERS.reduce((a, k) => a + (sl[k] || 0), 0), step = tot ? Math.floor((1 - cur / tot) * 10) : 0;
    if (sd0.step != null && step > sd0.step && step < 10) snd.blip(523 * Math.pow(2, step / 12 * 2), .18, 'sine', .05, 1); sd0.step = step; }
  if ((sl.grease || 0) > .03 && !st.seen.tutGrease) { st.seen.tutGrease = 1; tip('De la graisse ! Étale la mousse, laisse-la agir, puis rince au spray.'); }
  const sig = inst.cur + ':' + [...LAYERS, 'foam'].map(k => (sl[k] || 0) <= .03 ? 1 : Math.round(sl[k] * 20)).join() + sideDone(1 - inst.cur);
  if (sig !== lastChips) {
    if (lastChips && sideDone(inst.cur) && !sideDone(1 - inst.cur) && !lastChips.endsWith('done' + inst.cur)) { tip(inst.cur ? 'Verso terminé ! Retourne l\'objet.' : 'Recto terminé ! Retourne l\'objet pour nettoyer le verso.'); snd.notes([784, 988], 'sine', .15); }
    lastChips = sig + (sideDone(inst.cur) ? 'done' + inst.cur : ''); renderToolbar();
  }
  if (!finishing && sideDone(0) && sideDone(1)) finish();
}
function layerDoneFx(sd, k, i) {
  snd.notes([659 * Math.pow(2, i / 12 * 2), 988 * Math.pow(2, i / 12 * 2)], 'triangle', .1); buzz(15);
  parts.push({ x: 256, y: 230, vx: 0, vy: -50, l: 1.6, g: 0, txt: LNAME[k] + ' ✓', c: '#fff6dc' });
  if (!sd.md) sd.md = sd.mask.getContext('2d').getImageData(0, 0, S, S).data;
  for (let n = 0, tries = 0; n < 26 && tries < 400; tries++) { const x = Math.random() * S | 0, y = Math.random() * S | 0; if (sd.md[(y * S + x) * 4 + 3] > 200) { n++; parts.push({ x, y, vx: 0, vy: -6, l: .5 + Math.random() * .5, r: 6 + Math.random() * 10, c: '#fff', g: 0, star: true }); } }
}
function foundFx(sd) {
  const o = byId(st.job.id);
  snd.notes([880, 1175, 1568], 'triangle', .15); buzz([20, 30, 20]);
  toast('Trouvaille : ' + o.find + ' ! Valeur ×1,5');
  for (let i = 0; i < 30; i++) parts.push({ x: sd.find.x, y: sd.find.y, vx: (Math.random() - .5) * 400, vy: (Math.random() - .5) * 400, l: 1.2, r: 3 + Math.random() * 3, c: '#f6c94c', g: 0 });
}
function finish() {
  finishing = true; st.seen.tut1 = 1;
  if (inst.cur !== 0) inst.cur = 0;
  for (const sd of inst.sides) { for (const k of LAYERS) sd.L[k].getContext('2d').clearRect(0, 0, S, S); sd.foam.getContext('2d').clearRect(0, 0, S, S); }
  shine = 0; snd.fanfare(); buzz([30, 50, 30]);
  const CC = ['#d9672a', '#2f8f6b', '#e0a92e', '#4a90c8', '#c33b2e', '#fff6e6'];
  for (let i = 0; i < 90; i++) parts.push({ x: 256 + (Math.random() - .5) * 120, y: 300, vx: (Math.random() - .5) * 700, vy: -300 - Math.random() * 500, l: 2.2 + Math.random(), r: 4 + Math.random() * 4, c: CC[i % CC.length], g: 700, conf: true, a: Math.random() * 6, va: (Math.random() - .5) * 14 });
  const o = byId(st.job.id), it = { id: o.id, stars: st.job.stars, mark: inst.sides.some(sd => sd.find?.found) };
  const xp = Math.round((o.price * STAR_MULT[it.stars] / 2 + 10) * bonus('xp'));
  const firstTime = !st.seen['obj-' + o.id]; st.seen['obj-' + o.id] = 1;
  const newFind = it.mark && !st.seen['find-' + o.id]; if (it.mark) st.seen['find-' + o.id] = 1;
  st.inv.push(it); st.job = null; save();
  setTimeout(() => {
    modal(`<h2>Restauré !</h2><p>${esc(o.name)} <span class="stars">${stars(it.stars)}</span></p><canvas id="ba" width="600" height="600" aria-label="Avant et après : glisse pour comparer"></canvas><p class="muted">Glisse sur l'image pour comparer avant et après</p>${it.mark ? `<p><b>Trouvaille :</b> ${esc(o.find)}${newFind ? ' <span class="newF">Nouvelle page du carnet !</span>' : ''}</p>` : ''}${firstTime ? `<p class="story"><i>${esc(o.era)}.</i> ${esc(o.story)}</p>` : ''}<div class="gain"><span>+${xp} XP</span><span>Valeur ${fmt(sellPrice(it))}</span></div><div class="btns"><button class="big" id="bSell">Vendre ${fmt(sellPrice(it))}</button><button id="bShow">${st.museum[o.id] ? 'Remplacer au musée' : 'Exposer au musée'}</button><button id="bKeep">Garder en réserve</button></div>`);
    baSlider(o);
    const close = () => { closeModal(); addXp(xp); save(); render(); };
    $('bSell').onclick = () => { const i = st.inv.indexOf(it); st.inv.splice(i, 1); const p = sellPrice(it); st.coins += p; snd.coin(); toast('Vendu !  +' + fmt(p)); save(); close(); };
    $('bShow').onclick = () => { const i = st.inv.indexOf(it); st.inv.splice(i, 1); const old = st.museum[it.id]; if (old) st.inv.push(old); st.museum[it.id] = it; save(); close(); go('musee'); };
    $('bKeep').onclick = () => { close(); go('reserve'); };
  }, 1500);
}
function baSlider(o) {
  const c = $('ba'), x = c.getContext('2d'); let split = .5;
  const after = mk(); after.getContext('2d').drawImage(polished(o), 0, 0);
  const draw = () => {
    const w = c.width; x.clearRect(0, 0, w, w); x.fillStyle = '#efe6d6'; x.fillRect(0, 0, w, w);
    x.drawImage(after, 0, 0, w, w);
    x.save(); x.beginPath(); x.rect(0, 0, w * split, w); x.clip(); x.fillStyle = '#efe6d6'; x.fillRect(0, 0, w, w); x.drawImage(before, 0, 0, w, w); x.restore();
    x.fillStyle = '#2b3a34'; x.fillRect(w * split - 2, 0, 4, w);
    x.beginPath(); x.arc(w * split, w / 2, 18, 0, 7); x.fill();
    x.font = '800 26px Nunito'; x.fillStyle = '#2b3a34'; x.textAlign = 'left'; x.fillText('Avant', 14, 36); x.textAlign = 'right'; x.fillText('Après', w - 14, 36);
  };
  const mv = e => { const r = c.getBoundingClientRect(); split = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); draw(); };
  c.addEventListener('pointerdown', e => { c.setPointerCapture(e.pointerId); mv(e); });
  c.addEventListener('pointermove', e => { if (e.buttons || e.pointerType === 'touch') mv(e); });
  let t = 0; const intro = () => { if (t > 1) return; t += .02; split = .5 + Math.sin(t * Math.PI * 2) * .4; draw(); requestAnimationFrame(intro); }; intro();
}

// ---------- interaction : frotter, zoomer ----------
function resize() {
  dpr = Math.min(devicePixelRatio || 1, 2);
  const r = cv.getBoundingClientRect(); if (!r.width) return;
  cv.width = r.width * dpr; cv.height = r.height * dpr;
  vw.s = Math.min(r.width, r.height) * .98 / S; vw.w = r.width; vw.h = r.height;
  drawWorkshop();
}
function drawWorkshop() {
  const c = $('bgc'), w = vw.w, h = vw.h; if (!w) return;
  c.width = w * dpr; c.height = h * dpr; const x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0);
  const bench = h / 2 + (470 - 256) * vw.s - 4;
  // mur en planches
  x.fillStyle = '#e6d5b8'; x.fillRect(0, 0, w, bench);
  for (let px = 0; px < w; px += 46) { x.fillStyle = px / 46 % 2 ? '#e1cfb0' : '#e9dabf'; x.fillRect(px, 0, 44, bench); x.fillStyle = '#cdb893'; x.fillRect(px + 44, 0, 2, bench); }
  // fenêtre et lumière
  const wx = w * .06, wy = h * .06, ww = Math.min(110, w * .26), wh = ww * 1.15;
  x.fillStyle = '#bfe3f2'; x.fillRect(wx, wy, ww, wh); x.fillStyle = '#e8f6ff'; x.fillRect(wx, wy, ww, wh * .45);
  x.fillStyle = '#7fb07a'; x.beginPath(); x.ellipse(wx + ww * .3, wy + wh, ww * .5, wh * .3, 0, Math.PI, 0); x.fill();
  x.strokeStyle = '#8a5a35'; x.lineWidth = 6; x.strokeRect(wx, wy, ww, wh); x.lineWidth = 3; x.beginPath(); x.moveTo(wx + ww / 2, wy); x.lineTo(wx + ww / 2, wy + wh); x.moveTo(wx, wy + wh / 2); x.lineTo(wx + ww, wy + wh / 2); x.stroke();
  const lg = x.createLinearGradient(wx, wy, wx + ww * 2.5, bench); lg.addColorStop(0, 'rgba(255,248,220,.55)'); lg.addColorStop(1, 'rgba(255,248,220,0)');
  x.fillStyle = lg; x.beginPath(); x.moveTo(wx + ww, wy); x.lineTo(wx + ww * 3.2, bench); x.lineTo(wx + ww * 1.2, bench); x.lineTo(wx, wy + wh); x.closePath(); x.fill();
  // panneau perforé avec outils
  const px0 = w * .56, py0 = h * .05, pw = w * .4, ph = Math.min(h * .3, pw * .8);
  x.fillStyle = '#c9a06e'; x.fillRect(px0, py0, pw, ph); x.fillStyle = '#a77d4f';
  for (let yy = py0 + 8; yy < py0 + ph - 4; yy += 12) for (let xx = px0 + 8; xx < px0 + pw - 4; xx += 12) { x.beginPath(); x.arc(xx, yy, 1.6, 0, 7); x.fill(); }
  x.lineCap = 'round';
  const tl = (fn) => { x.save(); fn(); x.restore(); };
  tl(() => { x.translate(px0 + pw * .15, py0 + ph * .2); x.fillStyle = '#5a6268'; x.fillRect(-12, 0, 24, 10); x.fillStyle = '#8a5a35'; x.fillRect(-3, 10, 6, ph * .55); });
  tl(() => { x.translate(px0 + pw * .38, py0 + ph * .15); x.strokeStyle = '#7a8288'; x.lineWidth = 7; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, ph * .6); x.stroke(); x.beginPath(); x.arc(0, 0, 9, 0, 7); x.lineWidth = 5; x.stroke(); });
  tl(() => { x.translate(px0 + pw * .6, py0 + ph * .15); x.fillStyle = '#c33b2e'; x.fillRect(-5, ph * .3, 10, ph * .35); x.strokeStyle = '#7a8288'; x.lineWidth = 4; x.beginPath(); x.moveTo(-3, ph * .3); x.lineTo(-6, 0); x.moveTo(3, ph * .3); x.lineTo(6, 0); x.stroke(); });
  tl(() => { x.translate(px0 + pw * .83, py0 + ph * .12); x.fillStyle = '#8a5a35'; x.fillRect(-4, 0, 8, ph * .25); x.fillStyle = '#9aa3ab'; x.beginPath(); x.moveTo(-4, ph * .25); x.lineTo(14, ph * .25); x.lineTo(14, ph * .75); x.lineTo(-4, ph * .7); x.fill(); });
  // étagère avec pots
  const sy = py0 + ph + h * .05;
  x.fillStyle = '#8a5a35'; x.fillRect(px0 - 6, sy, pw + 12, 7);
  [['#d9672a', 22, 26], ['#2f8f6b', 18, 34], ['#e0a92e', 26, 20], ['#5c7cc8', 16, 28]].forEach(([col, jw, jh], i) => { const jx = px0 + 6 + i * (pw / 4); x.fillStyle = col; x.fillRect(jx, sy - jh, jw, jh); x.fillStyle = '#fff8'; x.fillRect(jx + 3, sy - jh + 6, jw - 6, 6); });
  // établi
  const bg = x.createLinearGradient(0, bench, 0, h); bg.addColorStop(0, '#c08a58'); bg.addColorStop(.12, '#a8754a'); bg.addColorStop(1, '#7a5032');
  x.fillStyle = bg; x.fillRect(0, bench, w, h - bench);
  x.fillStyle = '#d9a774'; x.fillRect(0, bench, w, 3);
  x.strokeStyle = 'rgba(90,56,30,.35)'; x.lineWidth = 1.5;
  for (let i = 0; i < 6; i++) { const yy = bench + 10 + i * (h - bench) / 6; x.beginPath(); x.moveTo(0, yy); x.bezierCurveTo(w * .3, yy - 4, w * .6, yy + 5, w, yy); x.stroke(); }
  // halo doux au centre pour détacher l'objet
  const rg = x.createRadialGradient(w / 2, h * .45, 10, w / 2, h * .45, Math.max(w, h) * .6); rg.addColorStop(0, 'rgba(255,250,236,.55)'); rg.addColorStop(1, 'rgba(60,40,20,.18)');
  x.fillStyle = rg; x.fillRect(0, 0, w, h);
}
const ro = new ResizeObserver(resize); ro.observe(cv);
const scale = () => vw.s * vw.z;
const origin = () => [vw.w / 2 - S * scale() / 2 + vw.px, vw.h / 2 - S * scale() / 2 + vw.py];
const toLocal = (cx, cy) => { const r = cv.getBoundingClientRect(), [ox, oy] = origin(); return [(cx - r.left - ox) / scale(), (cy - r.top - oy) / scale()]; };
const ptr = new Map(); let pinch = null, down = null, lastMeasure = 0;
function erase(layer, x0, y0, x1, y1, R, str) {
  const lx = layer.getContext('2d'), dist = Math.hypot(x1 - x0, y1 - y0), steps = Math.max(1, Math.ceil(dist / (R * .3)));
  lx.globalCompositeOperation = 'destination-out'; let hit = 0;
  for (let i = 1; i <= steps; i++) {
    const x = x0 + (x1 - x0) * i / steps, y = y0 + (y1 - y0) * i / steps;
    const g = lx.createRadialGradient(x, y, 0, x, y, R);
    g.addColorStop(0, `rgba(0,0,0,${str})`); g.addColorStop(.6, `rgba(0,0,0,${str * .7})`); g.addColorStop(1, 'rgba(0,0,0,0)');
    lx.fillStyle = g; lx.beginPath(); lx.arc(x, y, R, 0, 7); lx.fill();
    if (x >= 0 && y >= 0 && x < S && y < S && lx.getImageData(x | 0, y | 0, 1, 1).data[3] > 20) hit++;
  }
  lx.globalCompositeOperation = 'source-over';
  return hit;
}
function foamStamp(sd, x0, y0, x1, y1, R) {
  const fx = sd.foam.getContext('2d'), dist = Math.hypot(x1 - x0, y1 - y0), steps = Math.max(1, Math.ceil(dist / (R * .5)));
  let hit = 0;
  for (let i = 1; i <= steps; i++) {
    const x = x0 + (x1 - x0) * i / steps, y = y0 + (y1 - y0) * i / steps;
    for (let b = 0; b < 9; b++) {
      const a = Math.random() * 6.28, d = Math.sqrt(Math.random()) * R, bx = x + Math.cos(a) * d, by = y + Math.sin(a) * d, br = 3 + Math.random() * R * .28;
      fx.fillStyle = 'rgba(255,255,255,.92)'; fx.beginPath(); fx.arc(bx, by, br, 0, 7); fx.fill();
      fx.strokeStyle = 'rgba(160,190,215,.7)'; fx.lineWidth = 1.5; fx.stroke();
      fx.fillStyle = 'rgba(200,225,245,.8)'; fx.beginPath(); fx.arc(bx - br * .35, by - br * .35, br * .25, 0, 7); fx.fill();
    }
    if (x >= 0 && y >= 0 && x < S && y < S && sd.mask.getContext('2d').getImageData(x | 0, y | 0, 1, 1).data[3] > 100) hit++;
  }
  clip(sd.foam, sd.mask);
  return hit;
}
function scrub(x0, y0, x1, y1) {
  const t = TOOLS.find(q => q.id === tool), lv = st.tools[tool] || 1, R = t.r * (1 + .2 * (lv - 1)), mult = (1 + .3 * (lv - 1)) * bonus('tool'), sd = side(), sl = sideLeft[inst.cur];
  let hit = 0, topHit = null;
  if (tool === 'foam') { hit = foamStamp(sd, x0, y0, x1, y1, R); topHit = 'foam'; }
  else {
    if (t.eff.foam && (sl.foam || 0) > 0) { const h = erase(sd.foam, x0, y0, x1, y1, R, Math.min(1, t.eff.foam * mult)); if (h) { topHit = 'water'; hit += h; } }
    for (const k of LAYERS.slice().reverse()) if (t.eff[k] && (sl[k] || 0) > 0) { const h = erase(sd.L[k], x0, y0, x1, y1, R, Math.min(1, t.eff[k] * mult)); if (h && !topHit) topHit = k; hit += h; }
  }
  const water = tool === 'spray' || tool === 'karcher';
  if (hit && topHit !== 'foam' && Math.random() < .14) parts.push({ x: x1 + (Math.random() - .5) * R * 1.4, y: y1 + (Math.random() - .5) * R * 1.4, vx: 0, vy: -10, l: .7, r: 7 + Math.random() * 6, c: '#fff', g: 0, star: true });
  if (hit && Math.random() < .9) {
    const n = Math.min(water ? 10 : 6, 1 + hit);
    for (let i = 0; i < n; i++) {
      if (topHit === 'foam') { parts.push({ x: x1 + (Math.random() - .5) * R * 1.6, y: y1 + (Math.random() - .5) * R * 1.6, vx: (Math.random() - .5) * 40, vy: -20 - Math.random() * 40, l: .8, r: 2 + Math.random() * 4, c: '#ffffff', g: -20, ring: true }); continue; }
      if (topHit === 'dust') { parts.push({ x: x1 + (Math.random() - .5) * R, y: y1 + (Math.random() - .5) * R, vx: (x1 - x0) * 4 + (Math.random() - .5) * 120, vy: -Math.random() * 80, l: 1.4, r: 6 + Math.random() * 10, c: 'rgba(210,204,192,.5)', g: -30, puff: true }); continue; }
      parts.push({
        x: x1 + (Math.random() - .5) * R, y: y1 + (Math.random() - .5) * R, vx: (Math.random() - .5) * 260 + (x1 - x0) * 3, vy: -Math.random() * 200 - 40, l: 1, g: 600,
        r: topHit === 'dirt' || topHit === 'grease' ? 3 + Math.random() * 5 : 1.5 + Math.random() * 2,
        c: water ? '#9fd4f5' : topHit === 'dirt' ? ['#5a4a32', '#7a6a4a', '#3b3022'][(Math.random() * 3) | 0] : topHit === 'grease' ? '#2e2a22' : topHit === 'rust' ? (Math.random() < .5 ? '#ffd27a' : '#c27b3a') : topHit === 'chips' ? t.col : '#ffffff',
        spark: topHit === 'rust'
      });
    }
  }
  return hit;
}
cv.addEventListener('pointerdown', e => {
  if (!inst || finishing || !st.job) return; snd.init(); cv.setPointerCapture(e.pointerId);
  ptr.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (ptr.size === 2) { const [a, b] = [...ptr.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: vw.z, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, px: vw.px, py: vw.py }; down = null; snd.set(0, 800); }
  else if (ptr.size === 1 && flip < 0) { down = toLocal(e.clientX, e.clientY); scrub(...down, ...down); }
});
cv.addEventListener('pointermove', e => {
  const p = ptr.get(e.pointerId); if (!p) return; p.x = e.clientX; p.y = e.clientY;
  if (pinch && ptr.size >= 2) {
    const [a, b] = [...ptr.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
    vw.z = Math.max(1, Math.min(3.5, pinch.z * d / pinch.d));
    vw.px = pinch.px + (a.x + b.x) / 2 - pinch.mx; vw.py = pinch.py + (a.y + b.y) / 2 - pinch.my;
    const lim = S * scale() / 2; vw.px = Math.max(-lim, Math.min(lim, vw.px)); vw.py = Math.max(-lim, Math.min(lim, vw.py));
    if (vw.z === 1) { vw.px = 0; vw.py = 0; }
    return;
  }
  if (!down || finishing || flip >= 0) return;
  const q = toLocal(e.clientX, e.clientY), hit = scrub(...down, ...q), sp = Math.hypot(q[0] - down[0], q[1] - down[1]);
  if (sp > .5) lastMove = performance.now();
  const t = TOOLS.find(x => x.id === tool);
  snd.tool(tool, hit ? Math.min(.25, (.05 + sp / 200) * t.snd[1]) : (['spray', 'blower', 'airbrush', 'karcher'].includes(tool) ? .05 : .015), t.snd[0] + sp * (snd.VOICE[tool]?.motor ? 2 : 8), hit);
  if (hit && Math.random() < .12) buzz(8);
  down = q;
  const now = performance.now(); if (now - lastMeasure > 220) { lastMeasure = now; measure(); }
});
const up = e => { ptr.delete(e.pointerId); if (ptr.size < 2) pinch = null; if (!ptr.size) { down = null; snd.set(0, 800); if (inst && !finishing) { measure(); saveJob(); } } };
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
let lastTap = 0;
cv.addEventListener('pointerdown', e => { const n = performance.now(); if (n - lastTap < 280 && vw.z > 1) { vw.z = 1; vw.px = vw.py = 0; } lastTap = n; });

// ---------- boucle de dessin ----------
let lastT = performance.now(), foamT = 0;
function frame(now) {
  const dt = Math.min((now - lastT) / 1000, .05); lastT = now;
  st.pend += visitRate() * dt / 60;
  // la mousse dissout la graisse (et un peu la boue) sous elle
  foamT += dt;
  if (inst && st.job && foamT > .12) {
    foamT = 0; let any = false;
    inst.sides.forEach((sd, si) => {
      if ((sideLeft[si].foam || 0) < .005) return;
      for (const [k, a] of [['grease', .09], ['dirt', .03]]) { if (!(sideLeft[si][k] > 0)) continue; const x = sd.L[k].getContext('2d'); x.globalCompositeOperation = 'destination-out'; x.globalAlpha = a; x.drawImage(sd.foam, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; any = true; }
    });
    if (any && !down && now - lastMeasure > 500) { lastMeasure = now; measure(); }
  }
  if (view === 'atelier' && inst && (st.job || finishing)) {
    const w = cv.width / dpr, h = cv.height / dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
    const [ox, oy] = origin(); ctx.save(); ctx.translate(ox, oy); ctx.scale(scale(), scale());
    let sx = 1;
    if (flip >= 0) { flip += dt * 2.4; if (flip >= .5 && !inst.swapped) { inst.cur = 1 - inst.cur; inst.swapped = true; lastChips = ''; measure(); } if (flip >= 1) { flip = -1; inst.swapped = false; } sx = flip < 0 ? 1 : Math.max(.02, Math.abs(Math.cos(flip * Math.PI))); }
    ctx.fillStyle = 'rgba(80,60,40,.18)'; ctx.beginPath(); ctx.ellipse(S / 2, 470, 200 * sx, 18, 0, 0, 7); ctx.fill();
    ctx.translate(S / 2, 0); ctx.scale(sx, 1); ctx.translate(-S / 2, 0);
    const sd = side();
    ctx.drawImage(sd.clean, 0, 0); for (const k of LAYERS) ctx.drawImage(sd.L[k], 0, 0); ctx.drawImage(sd.foam, 0, 0);
    if (sd.find?.found && !finishing) { const p = .5 + Math.sin(now / 200) * .5; ctx.strokeStyle = `rgba(230,170,40,${.4 + p * .5})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(sd.find.x, sd.find.y, 10 + p * 6, 0, 7); ctx.stroke(); }
    if (shine >= 0) {
      shine += dt * .9; const x = -200 + shine * (S + 400), sc = mk(), sx2 = sc.getContext('2d');
      const g = sx2.createLinearGradient(x - 90, 0, x + 90, 0); g.addColorStop(0, '#ffffff00'); g.addColorStop(.5, '#ffffffcc'); g.addColorStop(1, '#ffffff00');
      sx2.fillStyle = g; sx2.fillRect(0, 0, S, S); sx2.globalCompositeOperation = 'destination-in'; sx2.drawImage(sd.mask, 0, 0); ctx.drawImage(sc, 0, 0);
      if (shine > 1.6) shine = -1;
    }
    for (const p of parts) {
      p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.l -= dt * (p.spark ? 2.5 : p.conf ? .9 : p.txt ? .7 : 1.4); ctx.globalAlpha = Math.max(0, Math.min(1, p.l));
      if (p.star) { const k = Math.sin(Math.min(1, p.l / .7) * Math.PI) * p.r; ctx.fillStyle = p.c; ctx.beginPath(); ctx.moveTo(p.x, p.y - k); ctx.quadraticCurveTo(p.x, p.y, p.x + k, p.y); ctx.quadraticCurveTo(p.x, p.y, p.x, p.y + k); ctx.quadraticCurveTo(p.x, p.y, p.x - k, p.y); ctx.quadraticCurveTo(p.x, p.y, p.x, p.y - k); ctx.fill(); }
      else if (p.txt) { ctx.save(); ctx.globalAlpha = Math.min(1, p.l * 1.5); ctx.translate(p.x, p.y); ctx.scale(1 / vw.z, 1 / vw.z); ctx.font = '800 34px Nunito, sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 7; ctx.strokeStyle = '#2b3a34'; ctx.strokeText(p.txt, 0, 0); ctx.fillStyle = p.c; ctx.fillText(p.txt, 0, 0); ctx.restore(); }
      else if (p.conf) { p.vx *= .985; p.a += p.va * dt; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.scale(1, Math.abs(Math.sin(p.a * 1.7)) + .2); ctx.fillStyle = p.c; ctx.fillRect(-p.r, -p.r * .6, p.r * 2, p.r * 1.2); ctx.restore(); }
      else if (p.ring) { ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (1.6 - p.l), 0, 7); ctx.stroke(); }
      else if (p.puff) { ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (2 - p.l * .6), 0, 7); ctx.fill(); }
      else { ctx.fillStyle = p.c; if (p.spark) ctx.fillRect(p.x, p.y, p.r * 2.5, p.r); else { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); } }
    }
    ctx.globalAlpha = 1; parts = parts.filter(p => p.l > 0);
    if (down && !finishing) {
      const t = TOOLS.find(q => q.id === tool), lv = st.tools[tool] || 1; ctx.strokeStyle = 'rgba(43,58,52,.45)'; ctx.lineWidth = 2.5 / vw.z; ctx.setLineDash([6 / vw.z, 5 / vw.z]); ctx.beginPath(); ctx.arc(down[0], down[1], t.r * (1 + .2 * (lv - 1)), 0, 7); ctx.stroke(); ctx.setLineDash([]);
      toolAct += ((performance.now() - lastMove < 90 ? 1 : 0) - toolAct) * .25;
      ctx.save(); ctx.translate(down[0], down[1]); ctx.rotate(-.7); ctx.scale(1.5 / vw.z, 1.5 / vw.z); ctx.shadowColor = 'rgba(0,0,0,.3)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 6; drawTool(ctx, tool, now / 1000, toolAct); ctx.restore();
    }
    ctx.restore();
  }
  requestAnimationFrame(frame);
}

// ---------- fenêtres ----------
function modal(html) { $('modal').querySelector('.box').innerHTML = html; $('modal').classList.add('on'); }
function closeModal() { $('modal').classList.remove('on'); if (finishing && !st.job) { inst = null; finishing = false; } }
$('modal').addEventListener('click', e => { if (e.target.closest('[data-close]')) { closeModal(); render(); } });

// ---------- écran d'accueil : la façade de l'atelier ----------
const title = { base: null, w: 0, h: 0, d: 1, t: 0, running: false };
function menuArt() {
  const c = $('menuArt'), r = c.getBoundingClientRect(); if (!r.width) return;
  const d = Math.min(devicePixelRatio || 1, 2); c.width = r.width * d; c.height = r.height * d;
  title.w = r.width; title.h = r.height; title.d = d;
  const W = r.width, H = r.height, b = document.createElement('canvas'); b.width = W * d; b.height = H * d;
  const x = b.getContext('2d'); x.scale(d, d);
  const street = H * .87, signY = H * .25, awnY = H * .37;
  // mur de la façade : planches vertes, lumière douce du haut
  let g = x.createLinearGradient(0, 0, 0, street); g.addColorStop(0, '#3a8070'); g.addColorStop(1, '#265a50'); x.fillStyle = g; x.fillRect(0, 0, W, street);
  for (let xx = 0; xx < W; xx += 22) { x.fillStyle = 'rgba(0,0,0,.10)'; x.fillRect(xx, 0, 2, street); x.fillStyle = 'rgba(255,255,255,.05)'; x.fillRect(xx + 2, 0, 2, street); }
  // corniche
  x.fillStyle = '#e8dcc2'; x.fillRect(0, H * .02, W, 10); x.fillStyle = '#cdbf9f'; x.fillRect(0, H * .02 + 10, W, 4);
  for (let xx = 6; xx < W; xx += 18) { x.fillStyle = '#e8dcc2'; x.fillRect(xx, H * .02 + 14, 8, 7); }
  // pilastres
  const pw = Math.max(14, W * .045);
  for (const px of [0, W - pw]) { x.fillStyle = '#1f4a41'; x.fillRect(px, signY - 8, pw, street - signY + 8); x.fillStyle = 'rgba(255,255,255,.08)'; x.fillRect(px + 3, signY - 8, 3, street - signY + 8); x.fillStyle = '#e0a92e'; x.fillRect(px, signY - 10, pw, 4); }
  // enseigne peinte
  const sx = pw + 10, sw = W - 2 * sx, sh = Math.min(56, H * .07);
  x.fillStyle = '#163a33'; x.beginPath(); x.roundRect(sx, signY, sw, sh, 6); x.fill();
  x.strokeStyle = '#e0a92e'; x.lineWidth = 2; x.beginPath(); x.roundRect(sx + 5, signY + 5, sw - 10, sh - 10, 4); x.stroke();
  x.fillStyle = '#f3d98a'; x.font = `700 ${Math.round(Math.min(24, W * .058, sh * .45))}px Fraunces, serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText('Atelier de restauration', W / 2, signY + sh / 2 + 1);
  x.fillStyle = '#e0a92e'; for (const px of [sx + 14, sx + sw - 14]) { x.beginPath(); x.arc(px, signY + sh / 2, 3, 0, 7); x.fill(); }
  // vitrine
  const vx = pw + 10, vy = awnY + 14, vw = (W - 2 * pw) * .66, vh = street - 22 - vy;
  g = x.createLinearGradient(0, vy, 0, vy + vh); g.addColorStop(0, '#fff0c8'); g.addColorStop(1, '#f0bd6a'); x.fillStyle = g; x.fillRect(vx, vy, vw, vh);
  // lampe intérieure
  g = x.createRadialGradient(vx + vw / 2, vy + 10, 0, vx + vw / 2, vy + 10, vw * .8); g.addColorStop(0, 'rgba(255,255,240,.7)'); g.addColorStop(1, 'rgba(255,255,240,0)'); x.fillStyle = g; x.fillRect(vx, vy, vw, vh);
  // fond de boutique : étagères murales
  x.fillStyle = 'rgba(138,90,53,.18)'; for (let yy = vy + 20; yy < vy + vh; yy += 26) x.fillRect(vx, yy, vw, 1);
  const shelves = [vy + vh * .34, vy + vh * .66, vy + vh * .97];
  const sz = Math.min(vh * .33, vw * .36);
  const put = (id, cx, by, s) => { const o = byId(id); if (!o) return; x.save(); x.shadowColor = 'rgba(80,40,10,.35)'; x.shadowBlur = 6; x.shadowOffsetY = 3; x.drawImage(polished(o), cx - s / 2, by - s * .92, s, s); x.restore(); };
  const rows = [['clock', 'gramophone', 'robot'], ['camera', 'phone', 'radio'], ['lantern', 'typewriter', 'teapot']];
  rows.forEach((row, i) => row.forEach((id, j) => put(id, vx + vw * (.18 + j * .32), shelves[i], sz * (j === 1 ? 1.05 : .92))));
  x.fillStyle = '#8a5a35'; for (const yy of shelves) { x.fillRect(vx, yy - 2, vw, 6); x.fillStyle = '#6e4628'; x.fillRect(vx, yy + 4, vw, 2); x.fillStyle = '#8a5a35'; }
  // lettrage doré sur la vitre
  // reflet sur la vitre
  x.fillStyle = 'rgba(255,255,255,.16)'; x.beginPath(); x.moveTo(vx, vy); x.lineTo(vx + vw * .34, vy); x.lineTo(vx + vw * .08, vy + vh); x.lineTo(vx, vy + vh); x.fill();
  x.fillStyle = 'rgba(255,255,255,.10)'; x.beginPath(); x.moveTo(vx + vw * .44, vy); x.lineTo(vx + vw * .52, vy); x.lineTo(vx + vw * .26, vy + vh); x.lineTo(vx + vw * .18, vy + vh); x.fill();
  x.strokeStyle = '#163a33'; x.lineWidth = 8; x.strokeRect(vx, vy, vw, vh);
  // soubassement
  x.fillStyle = '#1f4a41'; x.fillRect(vx - 4, street - 22, vw + 8, 22); x.strokeStyle = '#e0a92e'; x.lineWidth = 1.5; x.strokeRect(vx + 4, street - 18, vw - 8, 14);
  x.fillStyle = '#f3d98a'; x.font = `italic 700 ${Math.round(Math.min(11, vw * .05))}px Fraunces, serif`; x.fillText('depuis 1952 · Port-Marin', vx + vw / 2, street - 10);
  // porte vitrée
  const dx = vx + vw + 12, dw = W - pw - 10 - dx, dy = vy, dh = street - dy;
  x.fillStyle = '#163a33'; x.fillRect(dx, dy, dw, dh);
  g = x.createLinearGradient(0, dy, 0, dy + dh * .55); g.addColorStop(0, '#fff0c8'); g.addColorStop(1, '#f0b45c'); x.fillStyle = g; x.fillRect(dx + 7, dy + 7, dw - 14, dh * .5);
  x.fillStyle = 'rgba(255,255,255,.18)'; x.fillRect(dx + 9, dy + 9, (dw - 18) * .35, dh * .5 - 4);
  x.strokeStyle = '#0f2a25'; x.lineWidth = 2; x.strokeRect(dx + 7, dy + dh * .6, dw - 14, dh * .3);
  x.fillStyle = '#e0a92e'; x.beginPath(); x.arc(dx + dw - 12, dy + dh * .56, 4, 0, 7); x.fill();
  // pancarte OUVERT
  const pY = dy + dh * .28; x.strokeStyle = '#2b3a34'; x.lineWidth = 1; x.beginPath(); x.moveTo(dx + dw / 2, dy + 12); x.lineTo(dx + 14, pY); x.moveTo(dx + dw / 2, dy + 12); x.lineTo(dx + dw - 14, pY); x.stroke();
  x.fillStyle = '#fffdf8'; x.beginPath(); x.roundRect(dx + 10, pY, dw - 20, 20, 4); x.fill(); x.fillStyle = '#2f8f6b'; x.font = `800 ${Math.round(Math.min(12, dw * .17))}px Nunito`; x.fillText('OUVERT', dx + dw / 2, pY + 11);
  // halo chaud de la vitrine sur le trottoir
  g = x.createLinearGradient(0, street, 0, H); g.addColorStop(0, '#d6c6a6'); g.addColorStop(1, '#b3a387'); x.fillStyle = g; x.fillRect(0, street, W, H - street);
  x.fillStyle = '#a3927a'; x.fillRect(0, street, W, 5);
  x.strokeStyle = 'rgba(120,100,70,.35)'; x.lineWidth = 1.2;
  for (let yy = street + 10, row = 0; yy < H; yy += 13, row++) for (let xx = (row % 2) * 13 - 13; xx < W; xx += 26) { x.beginPath(); x.roundRect(xx + 1, yy, 24, 11, 4); x.stroke(); }
  g = x.createRadialGradient(vx + vw / 2, street, 0, vx + vw / 2, street, vw * .7); g.addColorStop(0, 'rgba(255,214,140,.45)'); g.addColorStop(1, 'rgba(255,214,140,0)'); x.fillStyle = g; x.fillRect(0, street, W, H - street);
  // plante en pot près de la porte
  const px = dx + dw / 2, py = street + 4;
  x.fillStyle = '#3f8a4f'; for (let i = 0; i < 7; i++) { x.beginPath(); x.ellipse(px + (i - 3) * 5, py - 22 - Math.abs(i - 3) * -2, 5, 13, (i - 3) * .35, 0, 7); x.fill(); }
  x.fillStyle = '#c46b3c'; x.beginPath(); x.moveTo(px - 13, py - 14); x.lineTo(px + 13, py - 14); x.lineTo(px + 10, py + 8); x.lineTo(px - 10, py + 8); x.fill();
  title.base = b; title.awning = { x: vx - 6, w: vw + 12, y: awnY + 8 }; title.vitre = { vx, vy, vw, vh };
  title.lamps = [pw + 18, W - pw - 18].map(lx => ({ x: lx, y: signY - 26 }));
  title.glints = rows.flatMap((row, i) => row.map((id, j) => ({ x: vx + vw * (.18 + j * .32), y: shelves[i] - sz * .5 })));
  title.hang = { x: W - pw - 4, y: awnY - 20 };
  if (!title.running) { title.running = true; requestAnimationFrame(menuLoop); }
}
function menuLoop(now) {
  if (!$('menu').classList.contains('on')) { title.running = false; return; }
  const c = $('menuArt'), x = c.getContext('2d'), { w: W, d } = title, t = now / 1000;
  x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(title.base, 0, 0); x.setTransform(d, 0, 0, d, 0, 0);
  // appliques murales
  for (const [i, l] of title.lamps.entries()) {
    const f = .85 + .15 * Math.sin(t * 3 + i * 2) * Math.sin(t * 7.3 + i);
    const lg = x.createRadialGradient(l.x, l.y + 8, 0, l.x, l.y + 8, 46); lg.addColorStop(0, `rgba(255,220,140,${.55 * f})`); lg.addColorStop(1, 'rgba(255,220,140,0)'); x.fillStyle = lg; x.beginPath(); x.arc(l.x, l.y + 8, 46, 0, 7); x.fill();
    x.fillStyle = '#2b3a34'; x.fillRect(l.x - 2, l.y - 6, 4, 8); x.beginPath(); x.moveTo(l.x - 9, l.y + 2); x.lineTo(l.x + 9, l.y + 2); x.lineTo(l.x + 6, l.y - 4); x.lineTo(l.x - 6, l.y - 4); x.fill();
    x.fillStyle = `rgba(255,236,170,${f})`; x.beginPath(); x.arc(l.x, l.y + 8, 5, 0, 7); x.fill();
  }
  // store rayé qui ondule
  const a = title.awning, n = Math.max(8, Math.round(a.w / 26)), sw = a.w / n;
  x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(a.x, a.y + 4, a.w, 10);
  for (let i = 0; i < n; i++) { x.fillStyle = i % 2 ? '#fff6e6' : '#d9672a'; x.beginPath(); x.moveTo(a.x + i * sw, a.y - 26); x.lineTo(a.x + (i + 1) * sw, a.y - 26); x.lineTo(a.x + (i + 1) * sw + 1, a.y); const wob = Math.sin(t * 1.8 + i * .6) * 1.6; x.quadraticCurveTo(a.x + (i + .5) * sw, a.y + 11 + wob, a.x + i * sw + 1, a.y); x.fill(); }
  x.fillStyle = '#163a33'; x.fillRect(a.x - 2, a.y - 30, a.w + 4, 5);
  // poussières dorées dans la vitrine
  const v = title.vitre; x.fillStyle = '#fff';
  for (let i = 0; i < 18; i++) { const px = v.vx + ((i * 53 + t * 5 * (1 + i % 3)) % v.vw), py = v.vy + ((i * 37 + Math.sin(t + i) * 10 + t * 4) % v.vh); x.globalAlpha = .25 + .25 * Math.sin(t * 2 + i); x.beginPath(); x.arc(px, py, 1.3, 0, 7); x.fill(); }
  // éclat qui passe sur un objet en vitrine
  const gi = Math.floor(t / 1.6) % title.glints.length, gp = (t % 1.6) / 1.6, gl = title.glints[(gi * 5) % title.glints.length];
  if (gp < .5) { const s = Math.sin(gp / .5 * Math.PI) * 9; x.globalAlpha = .9; x.fillStyle = '#fff'; x.beginPath(); x.moveTo(gl.x, gl.y - s); x.lineTo(gl.x + s * .25, gl.y); x.lineTo(gl.x, gl.y + s); x.lineTo(gl.x - s * .25, gl.y); x.fill(); x.beginPath(); x.moveTo(gl.x - s, gl.y); x.lineTo(gl.x, gl.y + s * .25); x.lineTo(gl.x + s, gl.y); x.lineTo(gl.x, gl.y - s * .25); x.fill(); }
  x.globalAlpha = 1;
  // enseigne suspendue (une clé) qui se balance
  const sg = title.hang, ang = Math.sin(t * 1.3) * .07;
  x.strokeStyle = '#163a33'; x.lineWidth = 3; x.beginPath(); x.moveTo(sg.x, sg.y); x.lineTo(sg.x - 44, sg.y); x.stroke();
  x.save(); x.translate(sg.x - 24, sg.y); x.rotate(ang);
  x.strokeStyle = '#163a33'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(-12, 0); x.lineTo(-12, 9); x.moveTo(12, 0); x.lineTo(12, 9); x.stroke();
  x.fillStyle = '#e0a92e'; x.beginPath(); x.arc(0, 26, 17, 0, 7); x.fill(); x.strokeStyle = '#a77a18'; x.lineWidth = 2; x.stroke();
  x.fillStyle = '#163a33'; x.beginPath(); x.arc(-4, 22, 5, 0, 7); x.fill(); x.fillRect(-1, 22, 12, 3); x.fillRect(7, 25, 3, 5);
  x.restore();
  requestAnimationFrame(menuLoop);
}
function enterGame() {
  if ($('game').classList.contains('on')) return;
  snd.init(); snd.amb();
  $('menu').classList.remove('on'); $('game').classList.add('on');
  const away = Math.min((Date.now() - st.lastSeen) / 60000, 180);
  if (away > 1 && visitRate() > 0) { const g = visitRate() * away; st.pend += g; toast('Les visiteurs ont laissé ' + fmt(g) + ' pièces de pourboire'); }
  if (st.job) openJob();
  go('atelier');
  if (st.seen.intro && st.lastDay !== today()) {
    const y = new Date(); y.setDate(y.getDate() - 1); const yd = y.getFullYear() + '-' + (y.getMonth() + 1) + '-' + y.getDate();
    st.streak = st.lastDay === yd ? Math.min((st.streak || 1) + 1, 7) : 1; st.lastDay = today();
    const gift = 15 + 15 * st.streak + st.lvl * 5;
    modal(`<h2>Le courrier du jour</h2><p>Un habitant a glissé une enveloppe sous la porte de l'atelier.</p><div class="streak">${[1, 2, 3, 4, 5, 6, 7].map(i => `<span class="${i <= st.streak ? 'on' : ''}">${i}</span>`).join('')}</div><p class="muted">${st.streak} jour${st.streak > 1 ? 's' : ''} de suite. Reviens demain pour une plus grosse enveloppe.</p><div class="btns"><button class="big" id="bGift">Ouvrir : +${fmt(gift)} pièces</button></div>`);
    $('bGift').onclick = () => { st.coins += gift; snd.coin(); closeModal(); save(); render(); };
  } else if (!st.lastDay) { st.lastDay = today(); st.streak = 1; }
  if (!st.seen.intro) { st.seen.intro = 1; modal(`<h2>Bienvenue à Port-Marin</h2><p>Tu reprends le vieil atelier de restauration du village. Chaque objet oublié cache une histoire, et parfois une trouvaille.</p><p>Commence par la brocante : le premier objet est offert.</p><div class="btns"><button class="big" data-go="brocante" data-close>Aller à la brocante</button></div>`); }
  save();
}
$('menu').addEventListener('click', enterGame);
$('menuBtn').onclick = () => {
  const o = st.opt || (st.opt = { sound: true, vib: true });
  modal(`<h2>Réglages</h2><div class="opts"><label><span>Son</span><input type="checkbox" id="optSound" ${o.sound !== false ? 'checked' : ''}></label><label><span>Ambiance de l'atelier</span><input type="checkbox" id="optAmb" ${o.amb !== false ? 'checked' : ''}></label><label><span>Vibrations</span><input type="checkbox" id="optVib" ${o.vib !== false ? 'checked' : ''}></label></div><div class="btns"><button class="big" data-close>Fermer</button><button id="toTitle">Écran d'accueil</button><button id="askReset" class="danger">Recommencer la partie</button></div>`);
  $('optAmb').onchange = e => { o.amb = e.target.checked; save(); };
  $('optSound').onchange = e => { o.sound = e.target.checked; if (!o.sound) snd.set(0, 800); save(); };
  $('optVib').onchange = e => { o.vib = e.target.checked; save(); };
  $('toTitle').onclick = () => { closeModal(); saveJob(); save(); $('game').classList.remove('on'); $('menu').classList.add('on'); title.running = false; requestAnimationFrame(menuArt); };
  $('askReset').onclick = () => modal(`<h2>Recommencer ?</h2><p>Tout sera effacé : pièces, objets, musée et niveau. C'est définitif.</p><div class="btns"><button class="danger big" id="yesReset">Tout effacer et recommencer</button><button data-close>Annuler</button></div>`);
};
document.addEventListener('click', e => { if (e.target.id === 'yesReset') { st = fresh(); inst = null; save(); closeModal(); $('game').classList.remove('on'); $('menu').classList.add('on'); title.running = false; requestAnimationFrame(menuArt); } });
addEventListener('pagehide', () => { saveJob(); save(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { saveJob(); save(); } });
setInterval(() => { if (view === 'musee' && $('game').classList.contains('on')) { $('collect').textContent = st.pend >= 1 ? '+' + fmt(st.pend) : '0'; $('collect').disabled = st.pend < 1; } hudTop(); }, 1000);
(document.fonts?.ready || Promise.resolve()).then(() => { menuArt(); });
addEventListener('resize', () => { if ($('menu').classList.contains('on')) menuArt(); });
requestAnimationFrame(frame);
}
