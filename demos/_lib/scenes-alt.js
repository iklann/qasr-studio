/* Objets 3D alternatifs : ALT[secteur][style] pour les versions 2 et 3.
   La version 1 de chaque métier garde son objet d'origine (scenes.js). */
import * as THREE from './three.module.js';
const col = c => new THREE.Color(c);
const mat = (c, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color: col(c), roughness: .5, metalness: 0, envMapIntensity: 1 }, o));
const cer = (c, s) => mat(c, s === 2 ? { roughness: .16, clearcoat: 1, clearcoatRoughness: .08 } : s === 3 ? { roughness: .42, clearcoat: .3, sheen: 1, sheenColor: col('#fff') } : { roughness: .6 });
const met = (c, s) => mat(c, { metalness: 1, roughness: s === 2 ? .16 : .3 });
const verre = () => mat('#ffffff', { roughness: .05, transmission: .0, transparent: true, opacity: .28, clearcoat: 1 });
const lathe = (pts, seg = 64) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg);
const M = (geo, m) => { const x = new THREE.Mesh(geo, m); x.castShadow = x.receiveShadow = true; return x; };
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
const G = (...c) => { const g = new THREE.Group(); c.forEach(o => g.add(o)); return g; };
const toupie = (g, v = .4) => (t) => { g.rotation.y = t * v; };
const sh = (pts) => { const s = new THREE.Shape(); pts.forEach((p, i) => i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])); s.closePath(); return s; };
const ext = (s, d, b = .06) => new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 4, curveSegments: 24 });

const ALT = {
/* ---------- restaurant : 2 cloche de service · 3 théière marocaine ---------- */
restaurant: {
  2(s, p) {
    const plat = M(lathe([[0,0],[2.4,0],[2.6,.1],[2.7,.22],[2.4,.12],[0,.06]]), cer(p.b, s));
    const cl = M(lathe([[2.1,.1],[2.1,.3],[1.9,1.2],[1.2,2.0],[.5,2.4],[0,2.5]]), met('#d8dce2', s));
    const poignee = M(new THREE.SphereGeometry(.22, 24, 16), met(p.c, s)); poignee.position.y = 2.62;
    const tige = M(new THREE.CylinderGeometry(.07, .12, .24, 16), met(p.c, s)); tige.position.y = 2.46;
    const g = G(plat, cl, poignee, tige); const haut = G(cl, poignee, tige); g.add(haut);
    return { group: g, anime(t) { g.rotation.y = t * .35; haut.position.y = .15 + Math.max(0, Math.sin(t * .9)) * .55; haut.rotation.z = Math.max(0, Math.sin(t * .9)) * .14; } };
  },
  3(s, p) {
    const corps = M(lathe([[0,0],[1.2,0],[1.45,.4],[1.35,1.1],[1.0,1.5],[.7,1.62],[0,1.62]]), met(p.e, s));
    const col2 = M(lathe([[.7,1.6],[.55,1.9],[.45,2.2],[.6,2.4],[0,2.4]]), met(p.e, s));
    const couv = M(lathe([[.62,2.4],[.5,2.55],[.14,2.65],[.1,2.85],[0,2.9]]), met(p.c, s));
    const bec = M(new THREE.CylinderGeometry(.08, .22, 2.0, 20), met(p.e, s)); bec.position.set(1.7, 1.35, 0); bec.rotation.z = -.95;
    const anse = M(new THREE.TorusGeometry(.7, .07, 14, 36, Math.PI), met(p.c, s)); anse.position.set(-1.2, 1.3, 0); anse.rotation.z = Math.PI / 2 + .1;
    const bague = M(new THREE.TorusGeometry(1.4, .06, 12, 64), met(p.c, s)); bague.rotation.x = Math.PI / 2; bague.position.y = .45;
    const g = G(corps, col2, couv, bec, anse, bague); return { group: g, anime: toupie(g, .4) };
  }
},
/* ---------- café : 2 cafetière moka · 3 verre glacé ---------- */
cafe: {
  2(s, p) {
    const bas = M(lathe([[0,0],[.95,0],[1.25,.2],[1.5,1.25],[1.5,1.4],[0,1.4]]), met('#c8ccd2', s));
    const mil = M(new THREE.CylinderGeometry(1.0, 1.0, .25, 32), met(p.c, s)); mil.position.y = 1.5;
    const haut = M(lathe([[1.5,1.6],[1.55,2.7],[1.2,3.4],[0,3.55],[0,1.6]]), met('#c8ccd2', s));
    const bec = M(new THREE.SphereGeometry(.28, 16, 12), met('#c8ccd2', s)); bec.position.set(0, 3.55, 0); bec.scale.set(1, .6, 1);
    const anse = M(new THREE.BoxGeometry(1.1, .22, .34), mat(p.c, { roughness: .4 })); anse.position.set(1.95, 2.6, 0); anse.rotation.z = -.35;
    const pomme = M(new THREE.SphereGeometry(.2, 16, 12), mat(p.c)); pomme.position.set(0, 3.82, 0);
    const g = G(bas, mil, haut, bec, anse, pomme); g.userData.v = 0;
    return { group: g, anime: toupie(g, .4) };
  },
  3(s, p) {
    const v = M(lathe([[.8,0],[1.15,.05],[1.25,3.0],[1.2,3.05],[1.1,3.0],[1.0,.2],[.8,.15]]), verre());
    const lait = M(new THREE.CylinderGeometry(1.02, .9, 1.2, 40), mat(p.d, { roughness: .35 })); lait.position.y = .85;
    const caf = M(new THREE.CylinderGeometry(1.1, 1.02, 1.1, 40), mat(p.c, { roughness: .2, clearcoat: 1 })); caf.position.y = 2.0;
    const glaces = []; for (let i = 0; i < 4; i++) { const c = M(new THREE.BoxGeometry(.6, .6, .6), mat('#ffffff', { transparent: true, opacity: .55, roughness: .1, clearcoat: 1 })); c.position.set(Math.cos(i * 1.9) * .45, 2.4 + (i % 2) * .15, Math.sin(i * 1.9) * .45); c.rotation.set(i, i * 2, i); glaces.push(c); }
    const paille = M(new THREE.CylinderGeometry(.07, .07, 3.4, 12), mat(p.a, { roughness: .4 })); paille.position.set(.35, 2.2, 0); paille.rotation.z = -.18;
    const g = G(lait, caf, v, paille, ...glaces); return { group: g, anime(t) { g.rotation.y = t * .4; glaces.forEach((c, i) => c.position.y = 2.4 + (i % 2) * .15 + Math.sin(t * 1.4 + i) * .06); } };
  }
},
/* ---------- pâtisserie : 2 donut glacé · 3 cupcake ---------- */
patisserie: {
  2(s, p) {
    const pate = M(new THREE.TorusGeometry(1.5, .78, 32, 80), mat('#d9a066', { roughness: .6 }));
    const gla = M(new THREE.TorusGeometry(1.5, .8, 32, 80, Math.PI * 2), mat(p.a, { roughness: .25, clearcoat: 1 })); gla.scale.set(1, 1, .58); gla.position.y = .22;
    const vermi = []; const cs = [p.b, p.d, '#ffffff', p.e];
    for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 1.5 + Math.cos(i * 1.7) * .5; const v = M(new THREE.CapsuleGeometry(.05, .2, 4, 8), mat(cs[i % 4])); v.position.set(Math.cos(a) * r, .62 + Math.abs(Math.sin(i * 3.1)) * .05, Math.sin(a) * r * 1.0); v.rotation.set(Math.PI / 2, 0, i); v.position.y = .4 + .2 * (1 - Math.abs(r - 1.5) / .6); vermi.push(v); }
    pate.rotation.x = gla.rotation.x = Math.PI / 2; gla.position.y = .18; pate.position.y = 0;
    const g = G(pate, gla, ...vermi); g.rotation.x = -.5;
    const wrap = G(g); return { group: wrap, anime(t) { g.rotation.z = t * .5; wrap.position.y = Math.sin(t * 1.2) * .08; } };
  },
  3(s, p) {
    const papier = M(new THREE.CylinderGeometry(1.35, .95, 1.3, 40, 1, true), mat(p.b, { roughness: .6, side: THREE.DoubleSide })); papier.position.y = .65;
    const fond = M(new THREE.CylinderGeometry(.95, .95, .05, 32), mat(p.b)); fond.position.y = .03;
    const gato = M(new THREE.CylinderGeometry(1.3, 1.25, .5, 40), mat('#d7a76a', { roughness: .7 })); gato.position.y = 1.3;
    const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([Math.max(.02, (1.5 - u * 1.45) * (1 + .12 * Math.sin(u * 22))), 1.5 + u * 1.5]); }
    const creme = M(lathe(pts, 48), mat(p.a, { roughness: .3, clearcoat: .6 }));
    const cer1 = M(new THREE.SphereGeometry(.26, 24, 16), mat('#b3122b', { roughness: .15, clearcoat: 1 })); cer1.position.set(0, 3.1, 0);
    const g = G(papier, fond, gato, creme, cer1); return { group: g, anime: toupie(g, .45) };
  }
},
/* ---------- coiffure : 2 poteau de barbier · 3 sèche-cheveux ---------- */
coiffure: {
  2(s, p) {
    const c = document.createElement('canvas'); c.width = 64; c.height = 256; const x = c.getContext('2d');
    const cols = [p.a, '#ffffff', p.d, '#ffffff'];
    for (let i = 0; i < 16; i++) { x.fillStyle = cols[i % 4]; x.beginPath(); x.moveTo(0, i * 32 - 32); x.lineTo(64, i * 32); x.lineTo(64, i * 32 + 16); x.lineTo(0, i * 32 - 16); x.fill(); }
    const tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(2, 1.5); tex.colorSpace = THREE.SRGBColorSpace;
    const verreCyl = M(new THREE.CylinderGeometry(.85, .85, 3.6, 48), mat('#ffffff', { map: tex, roughness: .1, clearcoat: 1 }));
    verreCyl.position.y = 2.3;
    const hautB = M(new THREE.SphereGeometry(.88, 32, 16, 0, 6.3, 0, 1.57), met(p.c, s)); hautB.position.y = 4.1;
    const hautC = M(new THREE.CylinderGeometry(.92, .92, .35, 32), met(p.c, s)); hautC.position.y = 4.1;
    const basC = M(new THREE.CylinderGeometry(.92, 1.0, .35, 32), met(p.c, s)); basC.position.y = .45;
    const pied = M(new THREE.CylinderGeometry(1.15, 1.3, .3, 32), met(p.c, s)); pied.position.y = .15;
    const pom = M(new THREE.SphereGeometry(.22, 16, 12), met(p.e, s)); pom.position.y = 5.1;
    const g = G(verreCyl, hautB, hautC, basC, pied, pom);
    return { group: g, anime(t) { g.rotation.y = t * .3; tex.offset.y = -t * .2; } };
  },
  3(s, p) {
    const corps = M(lathe([[0,0],[.8,0],[1.2,.5],[1.35,1.4],[1.1,2.2],[.6,2.5],[0,2.55]]), cer(p.a, s));
    corps.rotation.z = Math.PI / 2; corps.position.set(0, 2.3, 0);
    const buse = M(new THREE.CylinderGeometry(1.1, 1.3, .5, 32, 1, true), met(p.c, s)); buse.rotation.z = Math.PI / 2; buse.position.set(1.8, 2.3, 0);
    const grille = M(new THREE.CylinderGeometry(1.2, 1.2, .08, 32), mat('#222', { roughness: .6 })); grille.rotation.z = Math.PI / 2; grille.position.set(-1.35, 2.3, 0);
    const manche = M(new THREE.CylinderGeometry(.34, .3, 2.1, 20), cer(p.b, s)); manche.position.set(.2, .95, 0); manche.rotation.z = .12;
    const bouton = M(new THREE.BoxGeometry(.3, .16, .22), met(p.c, s)); bouton.position.set(.15, 1.95, .5);
    const g = G(corps, buse, grille, manche, bouton);
    return { group: g, anime(t) { g.rotation.y = t * .4; g.rotation.z = Math.sin(t * 1.3) * .05; } };
  }
},
/* ---------- voiture : 2 clé de voiture · 3 repère de localisation ---------- */
voiture: {
  2(s, p) {
    const fob = M(ext(sh([[-1,-1.5],[1,-1.5],[1.3,-.2],[1.0,1.6],[-1,1.6],[-1.3,-.2]]), .5, .18), mat(p.a, { roughness: .25, clearcoat: 1 }));
    const bouton = (y, c) => { const b = M(new THREE.CylinderGeometry(.34, .34, .12, 28), mat(c, { roughness: .3 })); b.rotation.x = Math.PI / 2; b.position.set(0, y, .62); return b; };
    const logo = M(new THREE.TorusGeometry(.42, .08, 12, 40), met('#e7e2d4', s)); logo.position.set(0, .45, .66);
    const anneau = M(new THREE.TorusGeometry(.45, .09, 14, 40), met('#d8dce2', s)); anneau.position.set(0, 2.1, .25);
    const lame = M(new THREE.BoxGeometry(.42, 2.6, .14), met('#c9ced4', s)); lame.position.set(0, -2.9, .25);
    const g = G(fob, bouton(-.7, p.c), logo, anneau, lame); g.rotation.x = -.15;
    const w = G(g); return { group: w, anime(t) { w.rotation.y = Math.sin(t * .8) * .7; w.position.y = Math.sin(t * 1.2) * .1; } };
  },
  3(s, p) {
    const tete = M(new THREE.SphereGeometry(1.35, 48, 32), mat(p.a, { roughness: .25, clearcoat: 1 })); tete.position.y = 3.0;
    const pointe = M(new THREE.ConeGeometry(1.0, 2.2, 40), mat(p.a, { roughness: .25, clearcoat: 1 })); pointe.rotation.x = Math.PI; pointe.position.y = 1.15; pointe.scale.set(1.0, 1, 1);
    const trou = M(new THREE.SphereGeometry(.55, 32, 20), mat('#ffffff', { roughness: .3 })); trou.position.set(0, 3.05, .95); trou.scale.z = .55;
    const pin = G(tete, pointe, trou);
    const sol = M(new THREE.CylinderGeometry(2.5, 2.5, .12, 56), mat(p.c, { roughness: .6 })); sol.position.y = -.05;
    const bande = M(new THREE.TorusGeometry(1.55, .06, 8, 80), mat('#ffffff')); bande.rotation.x = Math.PI / 2; bande.position.y = .08;
    const onde = M(new THREE.TorusGeometry(1, .05, 8, 80), new THREE.MeshBasicMaterial({ color: col(p.a), transparent: true, opacity: .5 })); onde.rotation.x = Math.PI / 2; onde.position.y = .1;
    const g = G(pin, sol, bande, onde);
    return { group: g, anime(t) { g.rotation.y = t * .3; pin.position.y = Math.sin(t * 1.8) * .18 + .2; const u = (t * .5) % 1; onde.scale.setScalar(1 + u * 1.2); onde.material.opacity = (1 - u) * .5; } };
  }
},
/* ---------- dentaire : 2 brosse à dents · 3 tube de dentifrice ---------- */
dentaire: {
  2(s, p) {
    const manche = M(ext(sh([[-.28,-2.8],[.28,-2.8],[.38,1.4],[.2,2.2],[-.2,2.2],[-.38,1.4]]), .34, .1), mat(p.a, { roughness: .3, clearcoat: .8 }));
    manche.position.z = -.17;
    const tete = M(ext(sh([[-.42,2.3],[.42,2.3],[.42,3.9],[-.42,3.9]]), .3, .1), mat('#ffffff', { roughness: .3, clearcoat: .8 })); tete.position.z = -.15;
    const poils = []; for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) { const b = M(new THREE.CylinderGeometry(.06, .08, .5, 8), mat(r % 2 ? p.d : '#ffffff', { roughness: .8 })); b.rotation.x = Math.PI / 2; b.position.set((c - 1) * .24, 2.55 + r * .26, .42); poils.push(b); }
    const g = G(manche, tete, ...poils); g.rotation.z = .35;
    const w = G(g); return { group: w, anime(t) { w.rotation.y = t * .5; w.position.y = Math.sin(t * 1.3) * .1; } };
  },
  3(s, p) {
    const tube = M(lathe([[0,.15],[1.0,.15],[1.2,.3],[1.1,1.6],[.7,3.0],[.3,3.4],[.3,3.9],[0,3.9]]), mat(p.a, { roughness: .3, clearcoat: .8 }));
    tube.scale.set(1, 1, .55);
    const bande = M(new THREE.CylinderGeometry(.66, 1.15, .7, 40), mat(p.d, { roughness: .3, clearcoat: .8 })); bande.scale.z = .55; bande.position.y = 1.0;
    const bouchon = M(new THREE.CylinderGeometry(.45, .5, .9, 32), mat('#ffffff', { roughness: .25, clearcoat: 1 })); bouchon.position.y = 4.2;
    const pate = M(new THREE.TorusKnotGeometry(.5, .14, 80, 12, 2, 3), mat('#ffffff', { roughness: .4 })); pate.position.set(1.9, 1.0, 0); pate.scale.setScalar(.7);
    const g = G(tube, bande, bouchon, pate); return { group: g, anime(t) { g.rotation.y = t * .4; g.position.y = Math.sin(t * 1.2) * .08; } };
  }
},
/* ---------- sport : 2 kettlebell · 3 gant de boxe ---------- */
sport: {
  2(s, p) {
    const bille = M(new THREE.SphereGeometry(1.6, 56, 40), mat(p.a, { metalness: .7, roughness: .3, clearcoat: .5 }));
    const anse = M(new THREE.TorusGeometry(1.0, .28, 20, 60, Math.PI * 1.15), mat(p.a, { metalness: .7, roughness: .3 })); anse.rotation.z = -.2 + Math.PI / 2 * .0; anse.position.y = 1.45; anse.rotation.z = Math.PI * -.075 + 0;
    anse.rotation.set(0, 0, -Math.PI * .075 - .0); anse.rotation.z = (Math.PI - Math.PI * 1.15) / 2;
    const pl = M(new THREE.CylinderGeometry(.95, 1.1, .2, 40), met(p.c, s)); pl.position.y = -1.55;
    const sticker = M(new THREE.CircleGeometry(.6, 32), mat(p.b, { roughness: .4 })); sticker.position.set(0, .0, 1.58);
    const g = G(bille, anse, pl, sticker); return { group: g, anime: toupie(g, .5) };
  },
  3(s, p) {
    const paume = M(new THREE.SphereGeometry(1.5, 48, 32), mat(p.a, { roughness: .3, clearcoat: .7 })); paume.scale.set(1, 1.15, .95); paume.position.y = 1.7;
    const doigts = M(new THREE.SphereGeometry(1.25, 40, 28), mat(p.a, { roughness: .3, clearcoat: .7 })); doigts.scale.set(1.05, .8, .95); doigts.position.set(.1, 2.7, .05);
    const pouce = M(new THREE.CapsuleGeometry(.42, .7, 8, 16), mat(p.a, { roughness: .3, clearcoat: .7 })); pouce.position.set(-1.35, 1.7, .55); pouce.rotation.z = .5;
    const poignet = M(new THREE.CylinderGeometry(1.0, 1.1, 1.2, 36), mat(p.b, { roughness: .6 })); poignet.position.y = .1;
    const bande = M(new THREE.TorusGeometry(1.08, .09, 12, 48), mat(p.d, { roughness: .4 })); bande.rotation.x = Math.PI / 2; bande.position.y = .55;
    const g = G(paume, doigts, pouce, poignet, bande); g.rotation.z = -.12;
    const w = G(g); return { group: w, anime(t) { w.rotation.y = t * .45; g.position.y = Math.abs(Math.sin(t * 1.6)) * .22; } };
  }
},
/* ---------- riad : 2 porte en arc · 3 étoile de zellige ---------- */
riad: {
  2(s, p) {
    const arc = new THREE.Shape(); arc.moveTo(-2.2, 0); arc.lineTo(2.2, 0); arc.lineTo(2.2, 3.4); arc.absarc(0, 3.4, 2.2, 0, Math.PI, false); arc.lineTo(-2.2, 0);
    const trou = new THREE.Path(); trou.moveTo(-1.45, 0); trou.lineTo(-1.45, 3.2); trou.absarc(0, 3.2, 1.45, Math.PI, 0, true); trou.lineTo(1.45, 0); trou.lineTo(-1.45, 0); arc.holes.push(trou);
    const cadre = M(ext(arc, .5, .05), mat(p.a, { roughness: .45 })); cadre.position.z = -.25;
    const fond = M(new THREE.PlaneGeometry(2.9, 5.0), mat(p.e, { emissive: col(p.e), emissiveIntensity: .8, roughness: 1 })); fond.position.set(0, 2.5, -.2);
    const tuiles = []; for (let i = 0; i < 9; i++) { const t = M(new THREE.BoxGeometry(.32, .32, .1), mat(i % 2 ? p.d : p.c, { roughness: .2, clearcoat: 1 })); const a = Math.PI * (i / 8); t.position.set(-Math.cos(a) * 1.85, 3.4 + Math.sin(a) * 1.85, .3); t.rotation.z = a; tuiles.push(t); }
    const seuil = M(new THREE.BoxGeometry(5.0, .25, 1.2), mat(p.c, { roughness: .6 })); seuil.position.set(0, -.1, .1);
    const g = G(cadre, fond, seuil, ...tuiles); return { group: g, anime(t) { g.rotation.y = Math.sin(t * .6) * .6; } };
  },
  3(s, p) {
    const pts = []; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 - Math.PI / 2, r = i % 2 ? 1.5 : 3; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
    const etoile = M(ext(sh(pts), .5, .08), mat(p.a, { roughness: .2, clearcoat: 1 }));
    const pts2 = []; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 - Math.PI / 2 + Math.PI / 8, r = i % 2 ? 1.0 : 2.0; pts2.push([Math.cos(a) * r, Math.sin(a) * r]); }
    const etoile2 = M(ext(sh(pts2), .5, .05), mat(p.d, { roughness: .2, clearcoat: 1 })); etoile2.position.z = .35;
    const centre = M(new THREE.CylinderGeometry(.5, .5, .5, 32), met(p.e, s)); centre.rotation.x = Math.PI / 2; centre.position.z = .8;
    const bord = M(new THREE.TorusGeometry(3.4, .1, 12, 80), met(p.e, s)); bord.position.z = .2;
    const g = G(etoile, etoile2, centre, bord); g.position.y = 3.2; const w = G(g);
    return { group: w, anime(t) { g.rotation.z = t * .25; w.rotation.y = Math.sin(t * .6) * .7; } };
  }
},
/* ---------- immobilier : 2 immeuble · 3 panneau à vendre ---------- */
immobilier: {
  2(s, p) {
    const g = new THREE.Group();
    const tours = [[0, 4.6, 1.6, 1.6], [-1.9, 3.2, 1.4, 1.4], [1.9, 2.6, 1.4, 1.4]];
    tours.forEach(([x, h, w, d], k) => {
      const b = M(new THREE.BoxGeometry(w, h, d), mat(k ? p.b : p.a, { roughness: .4, clearcoat: .3 })); b.position.set(x, h / 2, 0); g.add(b);
      for (let r = 0; r < Math.floor(h / .75); r++) for (let c = -1; c <= 1; c += 2) { const f = M(new THREE.BoxGeometry(.3, .3, .06), mat(p.e, { emissive: col(p.e), emissiveIntensity: (r + c + k) % 3 ? .15 : .9 })); f.position.set(x + c * w * .22, .6 + r * .75, d / 2 + .03); g.add(f); }
    });
    const sol = M(new THREE.CylinderGeometry(3.6, 3.6, .2, 56), mat(p.c, { roughness: .7 })); sol.position.y = -.1; g.add(sol);
    return { group: g, anime: toupie(g, .35) };
  },
  3(s, p) {
    const poteau = M(new THREE.CylinderGeometry(.12, .12, 4.6, 16), mat(p.c, { roughness: .5 })); poteau.position.y = 2.3;
    const bras = M(new THREE.BoxGeometry(2.6, .12, .12), mat(p.c)); bras.position.set(1.3, 4.4, 0);
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 320; const x = cv.getContext('2d');
    x.fillStyle = p.a; x.fillRect(0, 0, 512, 320); x.fillStyle = '#fff'; x.font = '700 92px sans-serif'; x.textAlign = 'center'; x.fillText('À VENDRE', 256, 150); x.font = '500 46px sans-serif'; x.fillText('Visite sur rendez-vous', 256, 230);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    const planche = M(new THREE.BoxGeometry(2.6, 1.7, .1), [mat(p.a), mat(p.a), mat(p.a), mat(p.a), mat('#fff', { map: tex }), mat(p.a)]); planche.position.set(1.3, 3.5, 0);
    const base = M(new THREE.CylinderGeometry(1.2, 1.4, .2, 32), mat(p.b, { roughness: .6 })); base.position.y = .1;
    const clef = M(new THREE.TorusGeometry(.18, .05, 10, 24), met(p.e, s)); clef.position.set(.8, 2.55, .1);
    const g = G(poteau, bras, planche, base, clef); g.position.x = -1.3;
    const w = G(g); return { group: w, anime(t) { w.rotation.y = Math.sin(t * .6) * .8; planche.rotation.z = Math.sin(t * 1.5) * .02; } };
  }
},
/* ---------- fleuriste : 2 vase de tulipes · 3 plante en pot ---------- */
fleuriste: {
  2(s, p) {
    const vase = M(lathe([[0,0],[.9,0],[1.2,.8],[.7,2.0],[.5,2.6],[.7,2.8],[.55,2.8],[.4,2.6],[0,2.6]]), cer(p.b, s));
    const tiges = []; const fleurs = [];
    [[-.3, -.1, -.38], [.25, .0, .15], [.05, .15, .0]].forEach(([x, z, r], i) => {
      const t = M(new THREE.CylinderGeometry(.05, .05, 2.6, 8), mat('#4d7a3a')); t.position.set(x * 1.4, 3.7, z); t.rotation.z = r * .5; tiges.push(t);
      const f = M(lathe([[0,0],[.35,.1],[.5,.5],[.38,1.0],[.2,1.1],[0,1.1]], 24), mat(i === 1 ? p.d : p.a, { roughness: .35, clearcoat: .4 })); f.position.set(x * 1.4 + r * 1.3, 4.95 + i * .1, z); f.rotation.z = -r * .6; fleurs.push(f);
    });
    const feuille = M(new THREE.SphereGeometry(.5, 16, 12), mat('#4d7a3a')); feuille.scale.set(.2, 1.4, .6); feuille.position.set(.45, 3.2, .1); feuille.rotation.z = -.6;
    const g = G(vase, ...tiges, ...fleurs, feuille); return { group: g, anime(t) { g.rotation.y = t * .35; fleurs.forEach((f, i) => f.rotation.x = Math.sin(t + i) * .08); } };
  },
  3(s, p) {
    const pot = M(lathe([[0,0],[.9,0],[1.25,1.5],[1.35,1.55],[1.35,1.8],[1.2,1.8],[0,1.6]]), cer(p.d, s));
    const terre = M(new THREE.CylinderGeometry(1.15, 1.15, .1, 32), mat('#4a3425')); terre.position.y = 1.68;
    const feuilles = []; const vert = ['#4f8a4a', '#5da05a', '#3f7a3f'];
    for (let i = 0; i < 9; i++) { const a = i * 2.4, tilt = .55 + (i % 3) * .22, h = 2.4 + (i % 3) * .5;
      const lf = M(new THREE.SphereGeometry(.6, 20, 14), mat(vert[i % 3], { roughness: .45, clearcoat: .3 })); lf.scale.set(.22, 1.0 + (i % 3) * .15, .7);
      const arm = new THREE.Group(); arm.rotation.y = a; lf.position.set(0, h * .45 + .9, .1); lf.rotation.x = 0; const piv = new THREE.Group(); piv.add(lf); piv.rotation.z = tilt; piv.position.y = 1.7; arm.add(piv); feuilles.push(arm); }
    const g = G(pot, terre, ...feuilles); return { group: g, anime(t) { g.rotation.y = t * .3; feuilles.forEach((f, i) => f.children[0].rotation.z = .55 + (i % 3) * .22 + Math.sin(t * 1.2 + i) * .04); } };
  }
}
};
export { ALT };

/* --- corrections : sèche-cheveux, chronomètre, immeuble, plante --- */
ALT.coiffure[3] = (s, p) => {
  const corps = M(new THREE.CylinderGeometry(1.1, 1.1, 2.6, 40), cer(p.a, s)); corps.rotation.z = Math.PI / 2; corps.position.set(0, 2.6, 0);
  const arriere = M(new THREE.SphereGeometry(1.1, 32, 20, 0, 6.3, 0, 1.57), cer(p.a, s)); arriere.rotation.z = Math.PI / 2; arriere.position.set(-1.3, 2.6, 0);
  const buse = M(new THREE.CylinderGeometry(.85, 1.3, 1.1, 40), met(p.c, s)); buse.rotation.z = Math.PI / 2; buse.position.set(1.85, 2.6, 0);
  const grille = M(new THREE.TorusGeometry(.8, .06, 10, 40), mat('#222')); grille.rotation.y = Math.PI / 2; grille.position.set(2.42, 2.6, 0);
  const manche = M(new THREE.CylinderGeometry(.36, .3, 2.2, 24), cer(p.b, s)); manche.position.set(-.1, 1.0, 0); manche.rotation.z = .18;
  const bouton = M(new THREE.BoxGeometry(.4, .18, .26), met(p.c, s)); bouton.position.set(.2, 3.7, 0);
  const g = G(corps, arriere, buse, grille, manche, bouton);
  return { group: g, anime(t) { g.rotation.y = t * .4; g.rotation.z = Math.sin(t * 1.3) * .04; } };
};
ALT.sport[3] = (s, p) => {
  const anneau = M(new THREE.TorusGeometry(2.0, .32, 24, 64), met(p.c, s)); anneau.position.y = 2.2;
  const face = M(new THREE.CylinderGeometry(1.85, 1.85, .25, 56), mat('#fbfaf6', { roughness: .3, clearcoat: .6 })); face.rotation.x = Math.PI / 2; face.position.y = 2.2;
  const marques = []; for (let i = 0; i < 12; i++) { const m = M(new THREE.BoxGeometry(.08, i % 3 ? .18 : .34, .05), mat(p.c)); const a = i / 12 * 6.283; m.position.set(Math.sin(a) * 1.55, 2.2 + Math.cos(a) * 1.55, .17); m.rotation.z = -a; marques.push(m); }
  const aig = M(new THREE.BoxGeometry(.09, 1.3, .06), mat(p.a)); aig.geometry.translate(0, .55, 0); aig.position.set(0, 2.2, .2);
  const col2 = M(new THREE.CylinderGeometry(.35, .4, .5, 24), met(p.c, s)); col2.position.y = 4.55;
  const bout = M(new THREE.CylinderGeometry(.22, .22, .3, 24), met(p.a, s)); bout.position.y = 4.95;
  const g = G(anneau, face, aig, col2, bout, ...marques);
  return { group: g, anime(t) { aig.rotation.z = -t * 1.2; g.rotation.y = Math.sin(t * .6) * .55; } };
};
ALT.immobilier[2] = (s, p) => {
  const g = new THREE.Group();
  [[0, 4.8, 1.7, 1.7, p.a], [-1.95, 3.3, 1.5, 1.5, p.b], [1.95, 2.5, 1.5, 1.5, p.d]].forEach(([x, h, w, d, c]) => {
    g.add(at(M(new THREE.BoxGeometry(w, h, d), mat(c, { roughness: .45, clearcoat: .3 })), x, h / 2, 0));
    for (let r = 0; r < Math.floor((h - .4) / .8); r++) for (let k = -1; k <= 1; k += 2) {
      const lit = (r * 3 + k + x * 2 | 0) % 3 === 0;
      const f = M(new THREE.BoxGeometry(.42, .46, .06), mat(lit ? p.e : '#243447', { emissive: col(lit ? p.e : '#000000'), emissiveIntensity: lit ? 1 : 0, roughness: .2, clearcoat: 1 }));
      g.add(at(f, x + k * w * .24, .75 + r * .8, d / 2 + .02));
      g.add(at(M(f.geometry.clone(), f.material), x + k * w * .24, .75 + r * .8, -d / 2 - .02));
    }
  });
  g.add(at(M(new THREE.CylinderGeometry(3.7, 3.7, .2, 56), mat(p.c, { roughness: .7 })), 0, -.1, 0));
  return { group: g, anime: toupie(g, .35) };
};
ALT.fleuriste[3] = (s, p) => {
  const pot = M(lathe([[0,0],[.9,0],[1.25,1.5],[1.35,1.55],[1.35,1.8],[1.2,1.8],[0,1.6]]), cer(p.d, s));
  const terre = M(new THREE.CylinderGeometry(1.15, 1.15, .1, 32), mat('#4a3425')); terre.position.y = 1.68;
  const vert = ['#4f8a4a', '#5da05a', '#3f7a3f']; const bras = [];
  for (let i = 0; i < 9; i++) {
    const L = 1.6 + (i % 3) * .5;
    const tige = M(new THREE.CylinderGeometry(.04, .05, L, 8), mat('#3f6e3a')); tige.position.y = L / 2;
    const lf = M(new THREE.SphereGeometry(.5, 20, 14), mat(vert[i % 3], { roughness: .45, clearcoat: .3 })); lf.scale.set(.9, 1.5, .16); lf.position.y = L + .55;
    const a = new THREE.Group(); a.add(tige, lf);
    const piv = new THREE.Group(); piv.add(a); piv.rotation.z = .25 + (i % 3) * .28; piv.position.y = 1.7;
    const root = new THREE.Group(); root.add(piv); root.rotation.y = i * 2.4; bras.push([piv, .25 + (i % 3) * .28]); root.userData.p = piv; bras[bras.length - 1].push(root);
  }
  const g = G(pot, terre, ...bras.map(b => b[2]));
  return { group: g, anime(t) { g.rotation.y = t * .3; bras.forEach(([pv, b0], i) => pv.rotation.z = b0 + Math.sin(t * 1.2 + i) * .035); } };
};

/* --- voitures : showroom 3D avec la vraie photo du modèle --- */
function showroom(fichier, cutout, ratio) {
  return (s, p) => {
    const g = new THREE.Group(), W = 6.4;
    const url = new URL('../../assets/voitures/' + fichier, import.meta.url).href;
    const plan = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false, side: THREE.DoubleSide, opacity: 0 }));
    plan.scale.set(W, W / ratio, 1); plan.position.y = W / ratio / 2 + .35;
    const refl = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false, opacity: 0, side: THREE.DoubleSide }));
    refl.scale.set(W, -W / ratio, 1); refl.position.y = -W / ratio / 2 + .3;
    const place = (tex, w, h) => {
      tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
      const r = w / h; plan.scale.set(W, W / r, 1); plan.position.y = W / r / 2 + .35; refl.scale.set(W, -W / r, 1); refl.position.y = -W / r / 2 + .3;
      plan.material.map = tex; refl.material.map = tex; plan.material.needsUpdate = refl.material.needsUpdate = true; plan.material.opacity = 1; refl.material.opacity = cutout ? .16 : 0; refl.visible = !!cutout;
    };
    new THREE.TextureLoader().load(url, t => {
      if (cutout) return place(t, t.image.width, t.image.height);
      const im = t.image, cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; const x = cv.getContext('2d'), r = Math.min(cv.width, cv.height) * .05;
      x.beginPath(); x.roundRect(0, 0, cv.width, cv.height, r); x.clip(); x.drawImage(im, 0, 0);
      const t2 = new THREE.CanvasTexture(cv); place(t2, cv.width, cv.height);
    });
    const disque = M(new THREE.CylinderGeometry(4.2, 4.4, .22, 80), met(p.c, s)); disque.position.y = -.1;
    const anneau = M(new THREE.TorusGeometry(4.15, .05, 10, 100), mat(p.e, { emissive: col(p.e), emissiveIntensity: 1.2 })); anneau.rotation.x = Math.PI / 2; anneau.position.y = .02;
    const ombre = new THREE.Mesh(new THREE.CircleGeometry(3.4, 48), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .25 })); ombre.rotation.x = -Math.PI / 2; ombre.position.y = .03; ombre.scale.set(1, .35, 1);
    const car = new THREE.Group(); car.add(plan); if (cutout) car.add(refl);
    g.add(disque, anneau, ombre, car);
    return { group: g, anime(t) { car.rotation.y = Math.sin(t * .55) * .45; car.position.y = Math.sin(t * 1.1) * .05; anneau.material.emissiveIntensity = 1 + Math.sin(t * 2) * .3; } };
  };
}
ALT.voiture[2] = showroom('audi-a8.jpg', false, 1.9);
ALT.voiture[3] = showroom('mercedes-g.png', true, 1.89);
ALT.voiture[1] = showroom('bmw-serie7.jpg', false, 1.78);
