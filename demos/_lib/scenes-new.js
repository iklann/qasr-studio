/* 30 objets 3D pour les nouveaux secteurs : NEW[secteur][version] */
import * as THREE from './three.module.js';
const col = c => new THREE.Color(c);
const mat = (c, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color: col(c), roughness: .45, clearcoat: .4 }, o));
const met = c => mat(c, { metalness: 1, roughness: .22 });
const glo = (c, i = 1) => mat(c, { emissive: col(c), emissiveIntensity: i });
const M = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); return o; };
const Box = (w, h, d, m, x, y, z) => M(new THREE.BoxGeometry(w, h, d), m, x, y, z);
const Cyl = (a, b, h, m, x, y, z, n = 40) => M(new THREE.CylinderGeometry(a, b, h, n), m, x, y, z);
const Sph = (r, m, x, y, z) => M(new THREE.SphereGeometry(r, 32, 22), m, x, y, z);
const Tor = (r, t, m, x, y, z, arc) => M(new THREE.TorusGeometry(r, t, 16, 64, arc || Math.PI * 2), m, x, y, z);
const lathe = (pts, m, x, y, z) => M(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), 48), m, x, y, z);
const G = (...c) => { const g = new THREE.Group(); c.flat().forEach(o => g.add(o)); return g; };
const rot = (o, x = 0, y = 0, z = 0) => { o.rotation.set(x, y, z); return o; };
const n = k => Array.from({ length: k }, (_, i) => i);
const spin = (g, v = .35) => ({ group: g, anime: t => { g.rotation.y = t * v; } });
const swing = (g, a = .6, fn) => ({ group: g, anime: t => { g.rotation.y = Math.sin(t * .55) * a; fn && fn(t); } });
const toile = (w, h, dessin) => { const c = document.createElement('canvas'); c.width = w; c.height = h; dessin(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const texte = (txt, fond, encre, w = 256, h = 256, taille = 150) => mat('#ffffff', { map: toile(w, h, x => {
  x.fillStyle = fond; x.fillRect(0, 0, w, h); x.fillStyle = encre; x.font = `700 ${taille}px sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, w / 2, h / 2);
}) });

export const NEW = {
btp: {
  1(s, p) { /* immeuble qui se construit */
    const et = n(5).map(() => G(Box(3.2, .18, 2.2, mat(p.b), 0, 0, 0), Box(2.9, .62, 1.9, mat(p.a), 0, .4, 0), n(4).map(k => Box(.4, .38, .04, glo('#ffe7a8', .5), -1 + k * .68, .4, .97))));
    et.forEach((e, i) => e.position.y = i * .85);
    const g = G(et, Box(4.6, .3, 3.4, mat(p.c), 0, -.2, 0));
    return swing(g, .7, t => et.forEach((e, i) => { const u = Math.min(1, Math.max(0, ((t * .45 + 2) % 4) * 2.2 - i)); e.position.y = i * .85 + (1 - u) * 2.5; e.visible = u > 0; }));
  },
  2(s, p) { /* grue */
    const j = mat(p.a);
    const mast = n(8).map(i => G(Box(.6, .06, .6, j, 0, i * .55, 0), rot(Box(.07, .78, .07, j, 0, i * .55 + .27, .28), 0, 0, i % 2 ? .75 : -.75), Box(.08, .58, .08, j, .28, i * .55 + .27, .28), Box(.08, .58, .08, j, -.28, i * .55 + .27, .28), Box(.08, .58, .08, j, 0, i * .55 + .27, -.28)));
    const fleche = G(Box(4.6, .22, .3, j, 1.2, 0, 0), Box(.8, .6, .6, mat(p.c), -1.2, -.2, 0), Box(.6, .5, .5, mat(p.b), 0, .35, 0));
    const cable = Box(.04, 1.6, .04, mat('#333333'), 2.8, -.85, 0), charge = Box(.9, .6, .7, mat(p.d), 2.8, -1.9, 0); fleche.add(cable, charge); fleche.position.y = 4.5;
    const g = G(mast, fleche, Cyl(1.5, 1.7, .3, mat(p.c), 0, -.15, 0));
    return { group: g, anime: t => { fleche.rotation.y = Math.sin(t * .5) * 1.1; charge.position.y = -1.9 + Math.sin(t) * .35; cable.scale.y = 1 - Math.sin(t) * .2; } };
  },
  3(s, p) { /* maquette d'architecte */
    const v = mat('#6fb7d8', { metalness: .7, roughness: .1 });
    const g = G(Box(5.4, .15, 3.8, mat('#f4f1ea'), 0, 0, 0), Box(2.6, 1.0, 1.8, mat('#ffffff'), -.6, .6, -.2), Box(2.0, .9, 1.5, mat(p.a), .2, 1.55, -.2), Box(2.4, .12, 1.9, mat(p.c), .2, 2.06, -.2),
      Box(1.4, .55, .05, v, -.8, .65, .72), Box(1.5, .5, .05, v, .2, 1.6, .58), Box(1.2, .06, 1.0, mat('#4bbbd0', { roughness: .05 }), 1.7, .12, .9),
      n(5).map(i => G(Cyl(.05, .05, .4, mat('#6b4a2b'), 1.9 - i * .06, .28, -1.5 + i * .45), Sph(.24, mat('#5d9b57'), 1.9 - i * .06, .65, -1.5 + i * .45))));
    return spin(g, .3);
  }
},
mariage: {
  1(s, p) { /* alliances */
    const a = Tor(1.5, .2, met('#e3bd6a'), -.8, 1.7, 0), b = rot(Tor(1.5, .2, met('#e8e6e2'), .9, 1.7, 0), 0, 1.1, 0);
    const d = M(new THREE.OctahedronGeometry(.42, 0), mat('#dff6ff', { metalness: .6, roughness: .02, flatShading: true }), -.8, 3.45, 0);
    const g = G(a, b, d);
    return { group: g, anime: t => { g.rotation.y = t * .45; d.rotation.y = t * 1.6; a.rotation.y = Math.sin(t * .7) * .25; } };
  },
  2(s, p) { /* lustre */
    const or = met('#dcb466'), bras = [], cr = [];
    n(8).forEach(i => { const a = i / 8 * 6.283, x = Math.cos(a), z = Math.sin(a);
      bras.push(rot(Tor(1.0, .05, or, x, 2.4, z, Math.PI), Math.PI, -a, 0), Cyl(.07, .07, .5, mat('#fff8ea'), x * 2, 2.7, z * 2), Sph(.11, glo('#ffcc66', 2.2), x * 2, 3.05, z * 2));
      n(3).forEach(k => cr.push(M(new THREE.OctahedronGeometry(.13 + (k === 2 ? .06 : 0)), mat('#ffffff', { transparent: true, opacity: .75, metalness: .4, roughness: .02 }), x * (2 - k * .5), 1.7 - k * .55, z * (2 - k * .5)))); });
    const g = G(Cyl(.06, .06, 2.2, or, 0, 3.6, 0), lathe([[0,0],[.45,.3],[.2,.7],[.35,1.1],[0,1.3]], or, 0, 1.7, 0), rot(Tor(2, .06, or, 0, 2.4, 0), Math.PI / 2), bras, cr);
    return { group: g, anime: t => { g.rotation.y = t * .3; cr.forEach((c, i) => c.rotation.y = t + i); } };
  },
  3(s, p) { /* arche fleurie */
    const fl = n(34).map(i => { const a = Math.PI * i / 33; return M(new THREE.IcosahedronGeometry(.26 + (i % 3) * .08, 1), mat([p.a, '#ffffff', p.d, '#f5c6d0'][i % 4], { roughness: .8 }), Math.cos(a) * 2, 2.4 + Math.sin(a) * 2, (i % 2 ? .12 : -.12)); });
    const or = met('#d9b876');
    const g = G(Tor(2, .09, or, 0, 2.4, 0, Math.PI), Cyl(.09, .09, 2.4, or, -2, 1.2, 0), Cyl(.09, .09, 2.4, or, 2, 1.2, 0), fl,
      n(4).map(k => M(new THREE.IcosahedronGeometry(.3, 1), mat(p.a), k < 2 ? -2 : 2, .3 + (k % 2) * .5, .15)), Cyl(2.9, 3.0, .2, mat('#f3ece2'), 0, -.1, 0));
    return swing(g, .7, t => fl.forEach((f, i) => f.scale.setScalar(1 + Math.sin(t * 1.5 + i) * .08)));
  }
},
traiteur: {
  1(s, p) { /* sinia et thé */
    const arg = met('#d8d5cc');
    const verres = n(5).map(i => { const a = -1.2 + i * .6 + Math.PI / 2, x = Math.cos(a) * 1.7, z = Math.sin(a) * 1.7; return G(Cyl(.24, .17, .6, mat('#ffffff', { transparent: true, opacity: .35 }), x, .45, z), Cyl(.19, .15, .38, mat('#b9791d', { transparent: true, opacity: .85 }), x, .36, z), rot(Tor(.24, .025, met(p.e), x, .72, z), Math.PI / 2)); });
    const theiere = G(lathe([[0,0],[.55,0],[.85,.35],[.75,.9],[.4,1.15],[.25,1.35],[.34,1.55],[.08,1.75],[0,1.75]], arg, 0, 0, 0), rot(Cyl(.05, .13, 1.1, arg, .95, .85, 0), 0, 0, -.85), rot(Tor(.45, .05, arg, -.75, .75, 0, Math.PI), 0, 0, Math.PI / 2)); theiere.position.set(0, .15, -.5);
    return spin(G(Cyl(2.5, 2.5, .12, arg, 0, 0, 0, 64), rot(Tor(2.5, .1, arg, 0, .08, 0), Math.PI / 2), theiere, verres));
  },
  2(s, p) { /* présentoir à étages */
    const or = met('#d9b876');
    const g = G(Cyl(.07, .07, 3.8, or, 0, 1.9, 0), Sph(.18, or, 0, 3.9, 0));
    [[2.2, .1], [1.55, 1.55], [.95, 2.9]].forEach(([r, y], k) => { g.add(Cyl(r, r * .9, .1, mat('#fbf8f2'), 0, y, 0), rot(Tor(r, .045, or, 0, y + .06, 0), Math.PI / 2));
      const q = 9 - k * 3; n(q).forEach(i => { const a = i / q * 6.283 + k; g.add(Cyl(.26, .22, .24, mat([p.a, '#e8b96a', p.d][i % 3]), Math.cos(a) * r * .72, y + .2, Math.sin(a) * r * .72, 24), Sph(.12, mat(i % 2 ? '#c4233f' : '#7ba843'), Math.cos(a) * r * .72, y + .4, Math.sin(a) * r * .72)); }); });
    return spin(g);
  },
  3(s, p) { /* chauffe-plat ouvert */
    const inox = met('#d5d9de');
    const couv = G(rot(M(new THREE.CylinderGeometry(1.15, 1.15, 3.4, 40, 1, true, 0, Math.PI), mat('#d5d9de', { metalness: 1, roughness: .22, side: THREE.DoubleSide })), 0, 0, Math.PI / 2), Box(.9, .12, .12, met('#d9b876'), 0, 1.2, 0)); couv.position.set(0, 0, 1.15);
    const charn = G(couv); charn.position.set(0, 1.5, -1.15);
    const plats = n(22).map(i => Sph(.24, mat(['#c96f2e', '#8a4b22', '#d9a441', '#6f8f3a'][i % 4]), -1.4 + (i % 8) * .4, 1.55, -.6 + Math.floor(i / 8) * .55));
    const g = G(Box(3.4, .8, 2.3, inox, 0, 1.1, 0), plats, charn, [[-1.5, 1], [1.5, 1], [-1.5, -1], [1.5, -1]].map(([x, z]) => Cyl(.09, .07, .8, met('#d9b876'), x, .3, z)), Sph(.2, glo('#ff8a2a', 2), 0, .3, 0));
    return swing(g, .6, t => { charn.rotation.x = -(.75 + Math.sin(t * .9) * .45); });
  }
},
ecole: {
  1(s, p) { /* livres et toque */
    const livres = [p.a, p.d, '#f2b134', p.c].map((c, i) => rot(G(Box(3 - i * .25, .55, 2.2 - i * .12, mat(c)), Box(2.9 - i * .25, .4, 2.1 - i * .12, mat('#fbf6e9'), .1, 0, .08)), 0, (i % 2 ? .22 : -.16), 0));
    livres.forEach((l, i) => l.position.y = i * .58);
    const toque = G(Cyl(.8, .75, .5, mat('#1d2233'), 0, 0, 0), Box(2.4, .1, 2.4, mat('#1d2233'), 0, .3, 0), Sph(.11, mat('#e8b030'), 0, .42, 0), Cyl(.02, .02, .8, mat('#e8b030'), 1.1, -.1, .9), Cyl(.05, .14, .35, mat('#e8b030'), 1.1, -.6, .9)); toque.position.y = 2.95;
    const g = G(livres, toque);
    return { group: g, anime: t => { g.rotation.y = t * .35; toque.position.y = 2.95 + Math.sin(t * 1.4) * .25; toque.rotation.y = t * .5; } };
  },
  2(s, p) { /* cubes à lettres */
    const d = [['A', p.a, -1.25, .6], ['B', p.d, .05, .6], ['C', '#f2b134', 1.35, .6], ['أ', '#3aa76d', -.6, 1.85], ['1', p.c, .7, 1.85], ['ب', p.a, .05, 3.1]];
    const cubes = d.map(([l, c, x, y], i) => rot(Box(1.15, 1.15, 1.15, texte(l, c, '#ffffff'), x, y, 0), 0, (i % 3 - 1) * .3, 0));
    const g = G(cubes, Cyl(2.8, 2.9, .2, mat(p.b), 0, -.1, 0));
    return swing(g, .5, t => { cubes[5].rotation.y = t; cubes[5].position.y = 3.2 + Math.sin(t * 1.5) * .18; });
  },
  3(s, p) { /* crayon-fusée */
    const fusee = G(Cyl(.75, .75, 2.8, mat('#f6c443', { flatShading: true }), 0, 2.2, 0, 6), Cyl(.24, .75, .8, mat('#e8c9a0'), 0, 4.0, 0, 6), M(new THREE.ConeGeometry(.24, .42, 6), mat(p.c), 0, 4.6, 0), Cyl(.77, .77, .35, met('#c9ced4'), 0, .65, 0, 24), Cyl(.72, .72, .45, mat('#e8788c'), 0, .25, 0, 24), Sph(.38, glo('#bfe6ff', .4), 0, 2.6, .55), n(3).map(i => { const a = i / 3 * 6.283; return rot(Box(.12, 1.1, .9, mat(p.a), Math.sin(a) * .95, .8, Math.cos(a) * .95), 0, a, 0); }));
    const flam = n(3).map(i => rot(M(new THREE.ConeGeometry(.45 - i * .12, 1.2, 24), glo(['#ff7a1a', '#ffb02e', '#ffe36e'][i], 1.6), 0, -.55 + i * .12, 0), Math.PI));
    const etoiles = n(14).map(i => M(new THREE.OctahedronGeometry(.13), glo('#ffd966', 1.2), Math.cos(i * 2.4) * 2.2, (i * .37) % 5, Math.sin(i * 2.4) * 2.2));
    const g = G(fusee, flam, etoiles);
    return { group: g, anime: t => { g.rotation.y = t * .4; fusee.position.y = Math.sin(t * 2) * .12; flam.forEach((f, i) => f.scale.y = 1 + Math.sin(t * 14 + i) * .25); } };
  }
},
voyage: {
  1(s, p) { /* globe et avion */
    const terre = Sph(1.9, mat('#3f8fd0', { roughness: .35 }), 0, 0, 0);
    n(90).forEach(i => { const y = 1 - 2 * (i + .5) / 90, r = Math.sqrt(1 - y * y), a = i * 2.39996; if (Math.sin(a * 1.3) + Math.cos(y * 5) > .2) terre.add(Sph(.3, mat('#6dbb6a', { roughness: .7 }), Math.cos(a) * r * 1.68, y * 1.68, Math.sin(a) * r * 1.68)); });
    const avion = G(rot(M(new THREE.CapsuleGeometry(.17, .9, 8, 16), mat('#ffffff')), 0, 0, Math.PI / 2), Box(.34, .06, 1.6, mat(p.a), 0, 0, 0), Box(.22, .05, .7, mat(p.a), -.5, 0, 0), Box(.24, .45, .06, mat(p.d), -.52, .24, 0)); avion.position.set(0, 0, 2.7);
    const orbite = G(avion), incl = rot(G(orbite), 0, 0, .35);
    const g = G(terre, incl, rot(Tor(2.7, .012, mat('#ffffff', { transparent: true, opacity: .5 }), 0, 0, 0), Math.PI / 2, .35));
    return { group: g, anime: t => { terre.rotation.y = t * .25; orbite.rotation.y = t * .9 - .6; } };
  },
  2(s, p) { /* valise */
    const g = G(Box(3.0, 2.3, 1.1, mat(p.a, { roughness: .3 }), 0, 1.45, 0), n(4).map(i => Box(.14, 2.34, 1.16, mat(p.c), -1.05 + i * .7, 1.45, 0)), Tor(.55, .09, met('#c9ced4'), 0, 2.65, 0, Math.PI), [-1.1, 1.1].map(x => Sph(.2, mat('#222222'), x, .18, 0)),
      rot(Cyl(.42, .42, .04, texte('✈', '#ffffff', '#1c4f8a'), -.7, 1.8, .6), Math.PI / 2, 0, .2), rot(Box(.9, .5, .03, texte('MAR', '#f2b134', '#3a2200', 256, 128, 90), .6, 1.0, .6), 0, 0, -.18));
    const chapeau = G(Cyl(1.0, 1.0, .08, mat('#e3c189'), 0, 0, 0), Sph(.55, mat('#e3c189'), 0, .1, 0), rot(Tor(.55, .07, mat(p.d), 0, .14, 0), Math.PI / 2)); chapeau.position.set(.6, 3.45, 0); g.add(chapeau);
    return swing(g, .8, t => { chapeau.position.y = 3.45 + Math.sin(t * 1.6) * .15; });
  },
  3(s, p) { /* montgolfière */
    const fus = n(12).map(i => M(new THREE.SphereGeometry(1.8, 8, 24, i / 12 * 6.283, 6.283 / 12), mat(i % 2 ? p.a : '#fff3df', { side: THREE.DoubleSide }), 0, 3.3, 0));
    const ballon = G(fus, lathe([[.45,0],[.9,.45],[1.35,.85]], mat(p.d, { side: THREE.DoubleSide }), 0, 1.35, 0), Box(.8, .6, .8, mat('#9a6b3f', { roughness: .8 }), 0, .3, 0), [[-.35, .35], [.35, .35], [-.35, -.35], [.35, -.35]].map(([x, z]) => Cyl(.02, .02, .85, mat('#5a4030'), x, 1.0, z)), Sph(.16, glo('#ff9a2a', 2), 0, 1.0, 0));
    const nuages = n(5).map(() => G(n(3).map(k => Sph(.3 - k * .05, mat('#ffffff', { roughness: 1 }), k * .32, (k % 2) * .12, 0))));
    const tout = G(ballon, nuages);
    return { group: tout, anime: t => { ballon.position.y = Math.sin(t) * .25; ballon.rotation.y = t * .3; nuages.forEach((c, i) => { const a = t * .25 + i * 1.26; c.position.set(Math.cos(a) * 2.6, .6 + i * .8, Math.sin(a) * 2.6); }); } };
  }
},
spa: {
  1(s, p) { /* galets et bougie */
    const pierres = [[1.6, .3], [1.2, .85], [.85, 1.32], [.55, 1.7]].map(([r, y], i) => { const m = Sph(r, mat(['#6f6a66', '#8d8781', '#5d5955', '#a39d96'][i], { roughness: .55 }), 0, y, 0); m.scale.y = .32; return m; });
    const feuille = Sph(.5, mat('#5f9a5a'), .3, 1.97, 0); feuille.scale.set(1.3, .1, .6);
    const flamme = M(new THREE.ConeGeometry(.12, .4, 16), glo('#ffb03a', 2.4), 2.1, 1.25, .5);
    const g = G(pierres, feuille, Cyl(.38, .38, .9, mat('#fbf3e4'), 2.1, .5, .5), flamme, Cyl(3.0, 3.1, .12, mat(p.b), .3, -.05, 0));
    return swing(g, .5, t => { flamme.scale.y = 1 + Math.sin(t * 9) * .18; feuille.rotation.y = .5 + Math.sin(t) * .2; });
  },
  2(s, p) { /* lotus */
    const couches = [[10, 2.0, 1.2], [8, 1.55, .8], [6, 1.05, .4]].map(([q, L, ang], k) => n(q).map(i => { const pet = Sph(.5, mat([p.a, '#f7cfe0', '#ffffff'][k], { sheen: 1 }), 0, L * .5, 0); pet.scale.set(.85, L, .18); const piv = rot(G(pet), ang); const r = rot(G(piv), 0, i / q * 6.283 + k * .3); return { r, piv, ang }; }));
    const eau = Cyl(3.0, 3.0, .08, mat('#9fd8d2', { transparent: true, opacity: .55, roughness: .05 }), 0, 0, 0, 64);
    const g = G(couches.flat().map(o => o.r), Cyl(.4, .25, .35, mat('#f2c14e'), 0, .35, 0), eau);
    return { group: g, anime: t => { g.rotation.y = t * .25; couches.flat().forEach(o => o.piv.rotation.x = o.ang * (1 + Math.sin(t * .8) * .14)); } };
  },
  3(s, p) { /* flacons d'huile */
    const flacon = (x, z, c, h) => G(lathe([[0,0],[.62,0],[.68,.12],[.68,h],[.55,h+.25],[.22,h+.4],[.22,h+.62],[0,h+.62]], mat(c, { transparent: true, opacity: .72, roughness: .06 }), x, 0, z), Cyl(.28, .28, .4, met('#d9b876'), x, h + .8, z), Cyl(.695, .695, .7, mat('#fbf6ea'), x, h * .45, z));
    const roses = n(9).map(i => Sph(.2, mat(i % 2 ? '#e4677f' : '#f4a9b8'), Math.cos(i * 1.9) * 2, .12, Math.sin(i * 1.9) * 1.5));
    const petales = n(8).map(() => { const o = Sph(.14, mat('#e4677f'), 0, 0, 0); o.scale.set(1, .25, .7); return o; });
    const g = G(flacon(-1.15, 0, '#d9a23a', 2.0), flacon(.35, -.4, '#c4607a', 2.7), flacon(1.55, .45, '#5d9b72', 1.5), roses, petales, Cyl(2.7, 2.8, .12, mat('#efe6da'), 0, -.07, 0));
    return swing(g, .55, t => petales.forEach((o, i) => { const u = (t * .2 + i / 8) % 1; o.position.set(Math.sin(i * 2.2 + u * 3) * 1.8, 4.2 - u * 4, Math.cos(i * 1.7) * 1.2); o.rotation.z = u * 6; }));
  }
},
autoecole: {
  1(s, p) { /* feu tricolore */
    const lampes = ['#ff3b30', '#ffb800', '#2ecc55'].map((c, i) => Sph(.42, glo(c, .1), 0, 4.35 - i * 1.0, .42));
    const g = G(Box(1.5, 3.3, .9, mat('#1f2430'), 0, 3.35, 0), lampes, n(3).map(i => Tor(.48, .07, mat('#111111'), 0, 4.4 - i * 1.0, .5, Math.PI)), Cyl(.14, .14, 1.8, met('#8a9099'), 0, .9, 0), Cyl(1.0, 1.15, .2, mat(p.c), 0, 0, 0));
    return swing(g, .6, t => { const k = Math.floor(t * .9) % 3; lampes.forEach((l, i) => l.material.emissiveIntensity = i === 2 - k ? 1.8 : .08); });
  },
  2(s, p) { /* volant */
    const noir = mat('#2a2c33');
    const roue = G(Tor(2.0, .26, mat('#1c1d22', { roughness: .65 })), rot(Tor(2.0, .275, mat(p.a), 0, 0, 0, .5), 0, 0, 1.32), rot(Cyl(.6, .6, .35, noir, 0, 0, 0), Math.PI / 2), Box(3.6, .34, .18, noir, 0, .05, 0), Box(.34, 1.8, .18, noir, 0, -1.0, 0), rot(Cyl(.3, .3, .06, met('#d5d9de'), 0, 0, .2), Math.PI / 2));
    roue.position.y = 2.2; const g = G(roue);
    return { group: g, anime: t => { roue.rotation.z = Math.sin(t * .9) * .9; g.rotation.y = Math.sin(t * .4) * .4; } };
  },
  3(s, p) { /* cônes et panneau L */
    const cone = (x, z) => G(Box(.9, .1, .9, mat('#222222'), x, .05, z), M(new THREE.ConeGeometry(.36, 1.4, 32), mat('#ff6a1a'), x, .8, z), Cyl(.17, .22, .2, mat('#ffffff'), x, .78, z));
    const L = G(Box(1.9, 1.9, .12, mat('#ffffff'), 0, 0, 0), M(new THREE.PlaneGeometry(1.7, 1.7), texte('L', '#ffffff', '#d81e2c', 256, 256, 210), 0, 0, .075)); L.position.set(0, 2.8, 0);
    const g = G(cone(-2, .6), cone(-.7, 1.4), cone(.7, 1.4), cone(2, .6), L, Cyl(.08, .08, 1.9, met('#8a9099'), 0, .95, 0), Cyl(3.1, 3.2, .1, mat('#4a4f57', { roughness: .9 }), 0, -.05, 0), n(10).map(i => rot(Box(.4, .03, .12, mat('#ffffff'), Math.cos(i * .628) * 2.7, .02, Math.sin(i * .628) * 2.7), 0, -i * .628 + Math.PI / 2, 0)));
    return swing(g, .7, t => { L.rotation.y = Math.sin(t * 1.3) * .5; });
  }
},
menuiserie: {
  1(s, p) { /* fenêtre qui s'ouvre */
    const alu = met('#3b414b'), vitre = mat('#9fd2ee', { transparent: true, opacity: .35, roughness: .02, metalness: .3 });
    const battant = sens => { const c = G(Box(1.6, .14, .14, alu, -sens * .8, 1.5, 0), Box(1.6, .14, .14, alu, -sens * .8, -1.5, 0), Box(.14, 3.1, .14, alu, 0, 0, 0), Box(.14, 3.1, .14, alu, -sens * 1.6, 0, 0), Box(1.5, 2.9, .03, vitre, -sens * .8, 0, 0), Box(.08, .4, .12, met('#e8e8e8'), -sens * 1.45, 0, .12)); c.position.set(sens * 1.65, 2, 0); return c; };
    const a = battant(-1), b = battant(1), bois = mat(p.a);
    const g = G(Box(3.6, .22, .4, bois, 0, 3.66, 0), Box(3.6, .22, .4, bois, 0, .34, 0), Box(.22, 3.5, .4, bois, -1.78, 2, 0), Box(.22, 3.5, .4, bois, 1.78, 2, 0), a, b);
    return swing(g, .45, t => { const o = (Math.sin(t * .9) + 1) * .6; a.rotation.y = -o; b.rotation.y = o; });
  },
  2(s, p) { /* porte en bois */
    const porte = G(Box(2.2, 3.8, .2, mat('#8a5a32', { roughness: .5 }), 1.1, 0, 0), [1.0, -.1, -1.2].map(y => Box(1.6, .85, .08, mat('#a8713f'), 1.1, y, .12)), Sph(.13, met('#d9b876'), 1.95, -.1, .28)); porte.position.set(-1.1, 2.0, 0);
    const c = mat(p.c);
    const g = G(Box(2.6, .25, .45, c, 0, 4.05, 0), Box(.22, 4.0, .45, c, -1.25, 2, 0), Box(.22, 4.0, .45, c, 1.25, 2, 0), M(new THREE.PlaneGeometry(2.25, 3.85), glo('#ffe3a8', .7), 0, 2.0, -.2), porte, Box(3.2, .14, 1.4, mat(p.b), 0, 0, .3));
    return swing(g, .4, t => { porte.rotation.y = -(Math.sin(t * .8) + 1) * .65; });
  },
  3(s, p) { /* chaise et table */
    const bois = mat('#b07b45', { roughness: .45 });
    const chaise = G(Box(1.7, .18, 1.6, bois, 0, 1.6, 0), Box(1.55, .2, 1.45, mat(p.a, { roughness: .9 }), 0, 1.78, 0), [[-.7, .65], [.7, .65], [-.7, -.65], [.7, -.65]].map(([x, z]) => Cyl(.09, .06, 1.6, bois, x, .8, z)), [-.7, .7].map(x => Cyl(.09, .09, 2.0, bois, x, 2.6, -.68)), [3.45, 2.9].map(y => Box(1.55, .3, .12, bois, 0, y, -.68)));
    chaise.position.x = -.9;
    const table = G(Cyl(.95, .95, .14, bois, 0, 1.75, 0), Cyl(.1, .14, 1.7, bois, 0, .9, 0), Cyl(.6, .65, .1, bois, 0, .05, 0), lathe([[0,0],[.22,0],[.3,.35],[.14,.6],[.2,.72]], mat(p.d), 0, 1.82, 0)); table.position.set(1.4, 0, .3);
    return spin(G(chaise, table));
  }
},
avocat: {
  1(s, p) { /* balance */
    const or = met('#d4ad5c');
    const plateau = x => { const g = G(Cyl(.85, .65, .14, or, 0, -1.55, 0), [0, 2.09, 4.18].map(a => rot(Cyl(.015, .015, 1.7, or, Math.cos(a) * .38, -.75, Math.sin(a) * .38), -Math.sin(a) * .46, 0, Math.cos(a) * .46))); g.position.x = x; return g; };
    const a = plateau(-2.1), b = plateau(2.1), fleau = Box(4.4, .14, .14, or, 0, 0, 0), haut = G(fleau, a, b); haut.position.y = 3.4;
    const g = G(haut, Cyl(.11, .15, 3.4, or, 0, 1.7, 0), Sph(.24, or, 0, 3.65, 0), Cyl(1.0, 1.25, .28, mat(p.c), 0, 0, 0));
    return swing(g, .45, t => { const k = Math.sin(t * .9) * .16; fleau.rotation.z = k; a.position.y = -Math.sin(k) * 2.1; b.position.y = Math.sin(k) * 2.1; });
  },
  2(s, p) { /* marteau de juge */
    const bois = mat('#7a4526', { roughness: .3, clearcoat: 1 }), or = met('#d4ad5c');
    const tete = rot(G(Cyl(.62, .62, 1.9, bois, 0, 0, 0), [-.75, .75].map(y => Cyl(.68, .68, .16, or, 0, y, 0))), 0, 0, Math.PI / 2);
    const mar = G(tete, Cyl(.16, .2, 2.8, bois, 0, -1.9, 0), Sph(.24, bois, 0, -3.3, 0));
    const piv = G(mar); mar.position.y = 3.3; piv.position.set(0, .2, 0);
    const bras = rot(G(piv), 0, 0, 0);
    bras.position.set(2.4, .5, 0); mar.position.y = 0; tete.position.x = 0;
    mar.rotation.z = Math.PI / 2; mar.position.x = -2.4;
    const g = G(bras, Cyl(1.3, 1.45, .45, bois, 0, .25, 0), Cyl(.9, .9, .12, or, 0, .52, 0));
    return { group: g, anime: t => { const u = (t * .55) % 1; piv.rotation.z = u < .7 ? -Math.sin(u / .7 * Math.PI / 2) * .8 : -.8 * (1 - (u - .7) / .3); g.rotation.y = Math.sin(t * .4) * .5; } };
  },
  3(s, p) { /* colonne et dossiers */
    const marbre = mat('#eee9df', { roughness: .3 });
    const col1 = G(Cyl(.8, .9, 3.0, marbre, 0, 2.0, 0, 20), n(14).map(i => Cyl(.075, .085, 3.0, marbre, Math.cos(i / 14 * 6.283) * .84, 2.0, Math.sin(i / 14 * 6.283) * .84, 10)), Box(2.2, .3, 2.2, marbre, 0, 3.7, 0), Box(2.4, .25, 2.4, marbre, 0, .35, 0), Box(2.8, .25, 2.8, marbre, 0, .1, 0), [-.85, .85].map(x => Tor(.28, .11, marbre, x, 3.42, .85)));
    const dos = n(4).map(i => rot(G(Box(1.6, .3, 1.15, mat([p.a, p.c, p.d, p.a][i])), Box(1.5, .2, 1.05, mat('#fbf6e9'), .07, 0, .07)), 0, i * .45, 0)); dos.forEach((d, i) => d.position.set(2.3, .15 + i * .32, .3));
    const sceau = rot(Cyl(.5, .5, .14, met('#d4ad5c'), 0, 4.6, 0), Math.PI / 2);
    return swing(G(col1, dos, sceau), .6, t => { sceau.rotation.z = t; sceau.position.y = 4.6 + Math.sin(t * 1.4) * .12; });
  }
},
photo: {
  1(s, p) { /* appareil photo */
    const cuir = mat('#23242a', { roughness: .7 }), inox = met('#cfd3d8');
    const flash = Box(.5, .25, .2, glo('#ffffff', 0), 1.3, 2.85, .55);
    const g = G(Box(4.0, 2.2, 1.3, cuir, 0, 1.4, 0), Box(4.04, .55, 1.34, mat(p.a), 0, 2.45, 0), Box(1.1, .5, 1.0, inox, -.2, 2.95, 0), Cyl(.25, .25, .25, met(p.d), 1.4, 2.85, -.2), flash,
      [[1.15, .5, inox, .9], [1.0, .5, cuir, 1.2], [.86, .2, inox, 1.5]].map(([r, h, m, z]) => rot(Cyl(r, r, h, m, -.2, 1.35, z), Math.PI / 2)), Sph(.68, mat('#14233c', { metalness: .9, roughness: .02 }), -.2, 1.35, 1.35), Sph(.14, glo('#8fd0ff', .8), -.45, 1.6, 1.98));
    return swing(g, .7, t => { flash.material.emissiveIntensity = (t % 2.4) < .12 ? 3 : 0; });
  },
  2(s, p) { /* bobine de film */
    const inox = met('#c3c8cf');
    const flasque = z => G(Tor(1.9, .12, inox, 0, 0, z), rot(Cyl(.55, .55, .12, inox, 0, 0, z), Math.PI / 2), n(5).map(i => { const a = i / 5 * 6.283; return rot(Box(1.4, .5, .1, inox, Math.cos(a) * 1.2, Math.sin(a) * 1.2, z), 0, 0, a); }));
    const bobine = G(flasque(.4), flasque(-.4), rot(Cyl(1.25, 1.25, .66, mat('#1b1612', { roughness: .35 }), 0, 0, 0), Math.PI / 2)); bobine.position.y = 2.2;
    const film = n(16).map(i => G(Box(.42, .7, .05, mat('#211a14'), 0, 0, 0), Box(.3, .42, .06, glo([p.a, p.d, '#f2b134'][i % 3], .45), 0, 0, 0)));
    film.forEach((f, i) => f.position.set(i * .46 - 1.6, .2, .2));
    const g = G(bobine, film);
    return { group: g, anime: t => { bobine.rotation.z = -t; g.rotation.y = Math.sin(t * .4) * .45; film.forEach((f, i) => { const x = ((i * .46 + t * .6) % 7.36) - 1.6; f.position.set(x, .15 + Math.max(0, x - 2) * .1 + Math.sin(x * 1.3) * .12, .2); f.rotation.z = Math.sin(x * 1.3) * .12; }); } };
  },
  3(s, p) { /* éventail de tirages */
    const tirage = (i, c) => mat('#ffffff', { side: THREE.DoubleSide, roughness: .7, map: toile(300, 360, x => {
      x.fillStyle = '#fff'; x.fillRect(0, 0, 300, 360);
      const d = x.createLinearGradient(0, 20, 0, 280); d.addColorStop(0, c); d.addColorStop(1, '#ffe2bd'); x.fillStyle = d; x.fillRect(20, 20, 260, 260); x.fillStyle = '#fff4d6'; x.beginPath(); x.arc(90 + i * 30, 100, 32, 0, 7); x.fill();
      x.fillStyle = '#33465a'; x.beginPath(); x.moveTo(20, 280); x.lineTo(110 + i * 20, 160); x.lineTo(200, 250); x.lineTo(240, 200); x.lineTo(280, 240); x.lineTo(280, 280); x.fill(); }) });
    const cartes = [p.a, p.d, '#4aa3c8', '#7c6bd6', '#e8794a'].map((c, i) => { const piv = G(M(new THREE.PlaneGeometry(2.2, 2.64), tirage(i, c), 0, 1.5, 0)); piv.position.z = i * .09; piv.rotation.z = (2 - i) * .3; return piv; });
    const g = G(cartes);
    return swing(g, .45, t => cartes.forEach((c, i) => c.rotation.z = (2 - i) * (.3 + Math.sin(t * .8) * .09)));
  }
}
};
