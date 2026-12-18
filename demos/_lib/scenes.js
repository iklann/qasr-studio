/* Dix scènes 3D procédurales, une par secteur.
   Chaque fabrique reçoit (THREE, style, pal) et renvoie { group, anime(t) }.
   style : 1 = clair / mat, 2 = sombre / brillant, 3 = pastel / satiné  */
import * as THREE from './three.module.js';

const col = c => new THREE.Color(c);
const mat = (c, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign(
  { color: col(c), roughness: .5, metalness: 0, clearcoat: 0, envMapIntensity: 1 }, o));

/* matériau « céramique » dont l'aspect change avec le style */
const ceramique = (c, s) => mat(c, s === 2
  ? { roughness: .16, clearcoat: 1, clearcoatRoughness: .08 }
  : s === 3 ? { roughness: .42, clearcoat: .3, sheen: 1, sheenColor: col('#ffffff') }
            : { roughness: .62 });
const metal = (c, s) => mat(c, { metalness: 1, roughness: s === 2 ? .18 : .34 });

function lathe(pts, seg = 64) {
  return new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg);
}
function ombre(m) { m.castShadow = true; m.receiveShadow = true; return m; }

/* ------------------------------------------------------------ */
export const SCENES = {

  /* 1. restaurant : un tajine */
  restaurant(s, p) {
    const g = new THREE.Group();
    const base = ombre(new THREE.Mesh(lathe([[0,0],[1.5,0],[1.62,.08],[1.72,.32],[1.72,.52],[1.64,.6],[0,.6]]), ceramique(p.d, s)));
    const couvercle = ombre(new THREE.Mesh(lathe([[1.62,.58],[1.5,.62],[1.2,1.2],[.72,2.0],[.34,2.55],[.2,2.62],[.16,2.8],[.26,2.95],[.26,3.05],[.1,3.1],[0,3.1]]), ceramique(p.a, s)));
    couvercle.position.y = .02;
    const anneau = ombre(new THREE.Mesh(new THREE.TorusGeometry(1.66, .06, 16, 96), metal(p.c, s)));
    anneau.rotation.x = Math.PI / 2; anneau.position.y = .6;
    const plat = ombre(new THREE.Mesh(lathe([[0,-.02],[2.3,-.02],[2.5,.06],[2.62,.2],[2.4,.12],[0,.04]]), ceramique(p.b, s)));
    plat.position.y = -.06;
    g.add(plat, base, couvercle, anneau);
    /* vapeur */
    const vap = [];
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(.12 + Math.random() * .08, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }));
      m.userData = { ph: i / 16, x: (Math.random() - .5) * .4, z: (Math.random() - .5) * .4 };
      g.add(m); vap.push(m);
    }
    g.position.y = -1.4;
    return { group: g, anime(t) {
      g.rotation.y = t * .35;
      vap.forEach(m => { const u = (t * .22 + m.userData.ph) % 1;
        m.position.set(m.userData.x + Math.sin(u * 6) * .18, 3.2 + u * 2.4, m.userData.z);
        m.material.opacity = Math.sin(u * Math.PI) * .22; m.scale.setScalar(.6 + u * 1.8); });
    } };
  },

  /* 2. café : tasse, soucoupe, grains qui flottent */
  cafe(s, p) {
    const g = new THREE.Group();
    const tasse = ombre(new THREE.Mesh(lathe([[0,0],[.9,0],[1.1,.15],[1.5,1.5],[1.46,1.56],[1.38,1.5],[1.05,.28],[0,.28]]), ceramique(p.a, s)));
    const cafe = new THREE.Mesh(new THREE.CircleGeometry(1.36, 64), mat(p.c, { roughness: .1, clearcoat: 1 }));
    cafe.rotation.x = -Math.PI / 2; cafe.position.y = 1.32;
    const mousse = new THREE.Mesh(new THREE.CircleGeometry(1.2, 64), mat(p.d, { roughness: .6 }));
    mousse.rotation.x = -Math.PI / 2; mousse.position.y = 1.325;
    const anse = ombre(new THREE.Mesh(new THREE.TorusGeometry(.5, .11, 16, 48, Math.PI * 1.25), ceramique(p.a, s)));
    anse.position.set(1.45, .9, 0); anse.rotation.z = -Math.PI / 2 - .6;
    const sou = ombre(new THREE.Mesh(lathe([[0,-.05],[1.9,-.05],[2.3,.12],[2.4,.2],[2.3,.18],[0,.1]]), ceramique(p.b, s)));
    g.add(sou, tasse, cafe, mousse, anse);
    const grains = [];
    const gg = new THREE.SphereGeometry(.16, 14, 10); gg.scale(1, .68, .7);
    for (let i = 0; i < 26; i++) {
      const m = new THREE.Mesh(gg, mat(p.c, { roughness: .45, clearcoat: .4 }));
      m.userData = { r: 2.2 + Math.random() * 1.6, a: Math.random() * 6.28, h: Math.random() * 3.4, v: .12 + Math.random() * .22, s: .6 + Math.random() * .8 };
      g.add(m); grains.push(m);
    }
    g.position.y = -1.1;
    return { group: g, anime(t) {
      g.rotation.y = t * .22;
      grains.forEach(m => { const d = m.userData; const a = d.a + t * d.v;
        m.position.set(Math.cos(a) * d.r, .6 + d.h + Math.sin(t * .8 + d.a) * .3, Math.sin(a) * d.r);
        m.rotation.set(t * d.s, t * d.s * .7, 0); });
    } };
  },

  /* 3. pâtisserie : gâteau à étages, cerise, macarons */
  patisserie(s, p) {
    const g = new THREE.Group();
    const etage = (r, h, y, c) => { const m = ombre(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 72), mat(c, { roughness: s === 2 ? .3 : .6, clearcoat: s === 2 ? .6 : .1 }))); m.position.y = y; return m; };
    g.add(etage(1.9, .8, .4, p.a), etage(1.45, .75, 1.17, p.b), etage(1.0, .7, 1.9, p.a));
    [0.8, 1.56].forEach((y, i) => { const r = [1.9, 1.45][i] + .02;
      const t = new THREE.Mesh(new THREE.TorusGeometry(r, .06, 12, 96), mat(p.c, { roughness: .35 })); t.rotation.x = Math.PI / 2; t.position.y = y; g.add(t); });
    const cerise = ombre(new THREE.Mesh(new THREE.SphereGeometry(.32, 32, 24), mat(p.d, { roughness: .12, clearcoat: 1 })));
    cerise.position.y = 2.5; g.add(cerise);
    const tige = new THREE.Mesh(new THREE.TorusGeometry(.2, .018, 8, 24, Math.PI), mat('#4a6b32'));
    tige.position.set(.08, 2.78, 0); tige.rotation.z = -.5; g.add(tige);
    const nappe = new THREE.Mesh(new THREE.TorusGeometry(1.0, .09, 12, 72), mat(p.c, { roughness: .3 })); nappe.rotation.x = Math.PI / 2; nappe.position.y = 2.26; g.add(nappe);
    const plat = ombre(new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.5, .14, 72), metal(p.e, s))); plat.position.y = -.07; g.add(plat);
    const macs = [];
    const cols = [p.a, p.b, p.d, p.c];
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Group();
      const top = new THREE.Mesh(new THREE.SphereGeometry(.34, 24, 12, 0, 6.28, 0, 1.2), mat(cols[i], { roughness: .5 })); top.position.y = .05;
      const bot = top.clone(); bot.rotation.x = Math.PI; bot.position.y = -.05;
      const crème = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .1, 24), mat('#fff6e4')); 
      m.add(top, bot, crème); m.position.set(Math.cos(i * 1.57) * 2.0, .14 + .34, Math.sin(i * 1.57) * 2.0); g.add(m); macs.push(m);
    }
    g.position.y = -1.5;
    return { group: g, anime(t) { g.rotation.y = t * .3; cerise.position.y = 2.5 + Math.sin(t * 1.4) * .03;
      macs.forEach((m, i) => { m.rotation.z = Math.sin(t * .9 + i) * .08; }); } };
  },

  /* 4. coiffure : ciseaux + miroir */
  coiffure(s, p) {
    const g = new THREE.Group();
    const lame = () => { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(.22, 0); sh.lineTo(.12, 3.6); sh.lineTo(0, 3.9); sh.lineTo(-.06, 3.6); sh.closePath();
      return new THREE.ExtrudeGeometry(sh, { depth: .09, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 2 }); };
    const anneauG = new THREE.TorusGeometry(.5, .11, 16, 48);
    const m1 = new THREE.Group(), m2 = new THREE.Group();
    const lm = metal(p.c, s);
    const l1 = ombre(new THREE.Mesh(lame(), lm)); l1.position.set(-.1, 0, 0);
    const a1 = ombre(new THREE.Mesh(anneauG, mat(p.a, { metalness: .9, roughness: .25 }))); a1.position.set(-.35, -.55, .04); a1.scale.set(.9, 1.2, 1);
    m1.add(l1, a1);
    const l2 = ombre(new THREE.Mesh(lame(), lm)); l2.scale.x = -1; l2.position.set(.1, 0, .13);
    const a2 = ombre(new THREE.Mesh(anneauG, mat(p.a, { metalness: .9, roughness: .25 }))); a2.position.set(.35, -.55, .17); a2.scale.set(.9, 1.2, 1);
    m2.add(l2, a2);
    const vis = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .4, 20), metal(p.e, s)); vis.rotation.x = Math.PI / 2; vis.position.set(0, .2, .07);
    const cise = new THREE.Group(); cise.add(m1, m2, vis); cise.position.y = -.9; cise.rotation.z = .35;
    g.add(cise);
    /* miroir derrière */
    const mir = ombre(new THREE.Mesh(new THREE.TorusGeometry(2.3, .1, 20, 96), metal(p.e, s))); mir.scale.set(.8, 1, 1); mir.position.set(0, 1.1, -.9); g.add(mir);
    const glace = new THREE.Mesh(new THREE.CircleGeometry(2.3, 64), mat(p.b, { metalness: .9, roughness: .08, transparent: true, opacity: .55 }));
    glace.scale.set(.8, 1, 1); glace.position.set(0, 1.1, -.95); g.add(glace);
    g.position.y = -.2;
    return { group: g, anime(t) { g.rotation.y = Math.sin(t * .4) * .5;
      const o = .16 + (Math.sin(t * 1.5) * .5 + .5) * .38; m1.rotation.z = -o; m2.rotation.z = o; } };
  },

  /* 5. location de voitures */
  voiture(s, p) {
    const g = new THREE.Group();
    const peinture = mat(p.a, { metalness: s === 2 ? .8 : .5, roughness: s === 2 ? .22 : .34, clearcoat: 1, clearcoatRoughness: .1 });
    const rr = (w, h, r) => { const x = -w / 2, sh = new THREE.Shape(); sh.moveTo(x + r, 0); sh.lineTo(x + w - r, 0);
      sh.quadraticCurveTo(x + w, 0, x + w, r); sh.lineTo(x + w, h - r); sh.quadraticCurveTo(x + w, h, x + w - r, h);
      sh.lineTo(x + r, h); sh.quadraticCurveTo(x, h, x, h - r); sh.lineTo(x, r); sh.quadraticCurveTo(x, 0, x + r, 0); return sh; };
    const ex = (sh, d, b) => new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 5, curveSegments: 18 });
    const bas = ombre(new THREE.Mesh(ex(rr(5.2, .9, .32), 1.6, .12), peinture)); bas.position.set(0, .45, -.8); g.add(bas);
    const cab = new THREE.Shape(); cab.moveTo(-1.6, 0); cab.lineTo(1.5, 0); cab.quadraticCurveTo(1.32, .5, .72, .82);
    cab.lineTo(-.7, .86); cab.quadraticCurveTo(-1.3, .7, -1.6, 0);
    const cabine = ombre(new THREE.Mesh(ex(cab, 1.34, .1), peinture)); cabine.position.set(-.1, 1.35, -.67); g.add(cabine);
    const verre = mat('#0e1620', { metalness: .9, roughness: .06, clearcoat: 1 });
    const v2 = new THREE.Shape(); v2.moveTo(-1.35, .08); v2.lineTo(1.25, .08); v2.quadraticCurveTo(1.08, .46, .6, .68);
    v2.lineTo(-.6, .7); v2.quadraticCurveTo(-1.05, .58, -1.35, .08);
    const vit = new THREE.Mesh(new THREE.ExtrudeGeometry(v2, { depth: 1.64, bevelEnabled: false }), verre); vit.position.set(-.1, 1.37, -.82); g.add(vit);
    const pneu = mat('#15171a', { roughness: .85 }), jante = metal('#dfe3e8', s), roues = [];
    [[-1.65, .8], [1.65, .8], [-1.65, -.8], [1.65, -.8]].forEach(([x, z]) => {
      const r = new THREE.Group();
      const t = ombre(new THREE.Mesh(new THREE.CylinderGeometry(.52, .52, .34, 40), pneu)); t.rotation.x = Math.PI / 2; r.add(t);
      const j = new THREE.Mesh(new THREE.CylinderGeometry(.34, .34, .36, 28), jante); j.rotation.x = Math.PI / 2; r.add(j);
      for (let k = 0; k < 5; k++) [.19, -.19].forEach(zz => { const b = new THREE.Mesh(new THREE.BoxGeometry(.6, .07, .05), jante); b.rotation.z = k * 1.2566; b.position.z = zz; r.add(b); });
      r.position.set(x, .52, z); g.add(r); roues.push(r);
    });
    const phare = mat('#fff7d6', { emissive: col('#fff1b8'), emissiveIntensity: 1.8 });
    [-.55, .55].forEach(z => { const f = new THREE.Mesh(new THREE.SphereGeometry(.17, 16, 12), phare); f.scale.set(.5, .8, 1.5); f.position.set(2.74, .95, z); g.add(f); });
    const feu = mat('#ff3b3b', { emissive: col('#ff2a2a'), emissiveIntensity: 1.2 });
    [-.55, .55].forEach(z => { const f = new THREE.Mesh(new THREE.BoxGeometry(.07, .16, .42), feu); f.position.set(-2.74, 1.0, z); g.add(f); });
    const ombreSol = new THREE.Mesh(new THREE.CircleGeometry(3.5, 48), new THREE.MeshBasicMaterial({ color: col(p.c), transparent: true, opacity: .16 }));
    ombreSol.rotation.x = -Math.PI / 2; ombreSol.position.y = .01; ombreSol.scale.set(1, .5, 1); g.add(ombreSol);
    return { group: g, anime(t) { g.rotation.y = t * .35 + .5; roues.forEach(r => r.rotation.z = -t * 2.4); } };
  },

  /* 6. cabinet dentaire : une molaire */
  dentaire(s, p) {
    const g = new THREE.Group();
    const email = mat(p.a, { roughness: s === 2 ? .14 : .3, clearcoat: 1, clearcoatRoughness: .12, sheen: .5, sheenColor: col('#ffffff') });
    const geo = new THREE.SphereGeometry(1.3, 72, 52);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const a = Math.atan2(z, x);
      if (y > 0) y += .2 * Math.cos(2 * a) * Math.pow(y / 1.3, 2);
      else { const k = 1 + (y / 1.3) * .3; x *= k; z *= k; }
      pos.setXYZ(i, x * 1.12, y * .95, z * .92);
    }
    geo.computeVertexNormals();
    const couronne = ombre(new THREE.Mesh(geo, email)); couronne.position.y = 1.9; g.add(couronne);
    const racineMat = mat(p.b, { roughness: .42, clearcoat: .2 });
    [-1, 1].forEach(sd => {
      const r = ombre(new THREE.Mesh(new THREE.ConeGeometry(.5, 2.2, 36), racineMat));
      r.rotation.x = Math.PI; r.rotation.z = sd * .1; r.position.set(sd * .6, .95, 0); g.add(r);
    });
    const bril = [];
    for (let i = 0; i < 7; i++) {
      const e = new THREE.Mesh(new THREE.OctahedronGeometry(.09 + Math.random() * .06), new THREE.MeshBasicMaterial({ color: col(p.c), transparent: true, opacity: 0 }));
      e.userData = { a: Math.random() * 6.28, r: 2.0 + Math.random() * .8, h: .4 + Math.random() * 3, ph: Math.random() };
      g.add(e); bril.push(e);
    }
    return { group: g, anime(t) { g.rotation.y = t * .4; couronne.position.y = 1.9 + Math.sin(t * 1.1) * .05;
      bril.forEach(e => { const d = e.userData, u = (t * .3 + d.ph) % 1;
        e.position.set(Math.cos(d.a + t * .3) * d.r, d.h, Math.sin(d.a + t * .3) * d.r);
        e.material.opacity = Math.sin(u * Math.PI) * .9; e.rotation.y = t * 2; }); } };
  },

  /* 7. salle de sport : haltère */
  sport(s, p) {
    const g = new THREE.Group();
    const barre = ombre(new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, 5.4, 32), metal(p.c, s))); barre.rotation.z = Math.PI / 2; g.add(barre);
    const grip = ombre(new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, 1.9, 32), mat('#1a1c1f', { roughness: .85 }))); grip.rotation.z = Math.PI / 2; g.add(grip);
    [-1, 1].forEach(sd => {
      [[1.18, 2.3, .22, p.a], [1.0, 1.9, .2, p.b], [.78, 1.55, .18, p.a]].forEach(([x, r, e, c], i) => {
        const d = ombre(new THREE.Mesh(new THREE.CylinderGeometry(r * .62, r * .62, e, 64), mat(c, { roughness: s === 2 ? .25 : .5, metalness: s === 2 ? .6 : .2, clearcoat: .5 })));
        d.rotation.z = Math.PI / 2; d.position.x = sd * (.95 + i * .26 + x * .1); g.add(d);
      });
      const bouchon = ombre(new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .22, 32), metal(p.e, s))); bouchon.rotation.z = Math.PI / 2; bouchon.position.x = sd * 2.2; g.add(bouchon);
    });
    g.rotation.z = .35; g.position.y = -.1;
    return { group: g, anime(t) { g.rotation.y = t * .5; g.rotation.z = .35 + Math.sin(t * 1.2) * .05; g.position.y = -.1 + Math.sin(t * 1.2) * .12; } };
  },

  /* 8. riad / hôtel : un fanous (lanterne) */
  riad(s, p) {
    const g = new THREE.Group();
    const cadre = metal(p.c, s);
    const verre = new THREE.MeshPhysicalMaterial({ color: col(p.a), emissive: col(p.a), emissiveIntensity: .8, transmission: 0, transparent: true, opacity: .8, roughness: .2 });
    const corps = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 2.5, 8, 1, true), verre); corps.position.y = 1.5; g.add(corps);
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + Math.PI / 8;
      const b = ombre(new THREE.Mesh(new THREE.BoxGeometry(.1, 2.6, .1), cadre)); b.position.set(Math.cos(a) * 1.3, 1.5, Math.sin(a) * 1.3); b.rotation.y = -a; g.add(b); }
    [.2, 2.8].forEach(y => { const r = ombre(new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.34, .2, 8), cadre)); r.position.y = y; r.rotation.y = Math.PI / 8; g.add(r); });
    const toit = ombre(new THREE.Mesh(lathe([[1.4,0],[1.05,.35],[.55,.8],[.25,1.3],[.18,1.5],[.3,1.58],[.12,1.7],[0,1.72]], 8), cadre)); toit.position.y = 2.88; toit.rotation.y = Math.PI / 8; g.add(toit);
    const base = ombre(new THREE.Mesh(lathe([[0,0],[1.1,0],[1.2,.1],[.7,.25],[.3,.6],[0,.7]], 8), cadre)); base.rotation.y = Math.PI / 8; g.add(base);
    const lumiere = new THREE.PointLight(col(p.b), 6, 9); lumiere.position.y = 1.5; g.add(lumiere);
    const flamme = new THREE.Mesh(new THREE.SphereGeometry(.28, 24, 20), new THREE.MeshBasicMaterial({ color: col(p.b) })); flamme.position.y = 1.4; flamme.scale.y = 1.4; g.add(flamme);
    /* motif étoilé : fines barres horizontales */
    for (let k = 0; k < 3; k++) { const rr = new THREE.Mesh(new THREE.TorusGeometry(1.24, .035, 8, 8), cadre); rr.rotation.x = Math.PI / 2; rr.rotation.z = Math.PI / 8; rr.position.y = 0.9 + k * .65; g.add(rr); }
    g.position.y = -1.7;
    return { group: g, anime(t) { g.rotation.y = t * .3; g.position.y = -1.7 + Math.sin(t * .9) * .08;
      lumiere.intensity = 5.5 + Math.sin(t * 7) * .4 + Math.sin(t * 3.1) * .5; flamme.scale.y = 1.4 + Math.sin(t * 8) * .06; } };
  },

  /* 9. immobilier : maison + clé */
  immobilier(s, p) {
    const g = new THREE.Group();
    const mur = ombre(new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.9, 2.5), mat(p.a, { roughness: .55 }))); mur.position.y = .95; g.add(mur);
    const toitS = new THREE.Shape(); toitS.moveTo(-2.1, 0); toitS.lineTo(0, 1.5); toitS.lineTo(2.1, 0); toitS.closePath();
    const toit = ombre(new THREE.Mesh(new THREE.ExtrudeGeometry(toitS, { depth: 2.9, bevelEnabled: true, bevelSize: .04, bevelThickness: .04 }), mat(p.d, { roughness: .4, clearcoat: .3 })));
    toit.position.set(0, 1.9, -1.45); g.add(toit);
    const porte = ombre(new THREE.Mesh(new THREE.BoxGeometry(.7, 1.2, .1), mat(p.c, { roughness: .4 }))); porte.position.set(0, .6, 1.27); g.add(porte);
    const fen = mat('#bfe3ff', { metalness: .6, roughness: .08, emissive: col('#ffe6a8'), emissiveIntensity: s === 2 ? .8 : .25 });
    [[-1.0, 1.1], [1.0, 1.1]].forEach(([x, y]) => { const f = new THREE.Mesh(new THREE.BoxGeometry(.7, .7, .1), fen); f.position.set(x, y, 1.27); g.add(f); });
    const chem = ombre(new THREE.Mesh(new THREE.BoxGeometry(.4, 1.1, .4), mat(p.b))); chem.position.set(1.1, 2.6, -.4); g.add(chem);
    const sol = ombre(new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.3, .2, 64), mat(p.d, { roughness: .8 }))); sol.position.y = -.1; g.add(sol);
    /* clé flottante */
    const cle = new THREE.Group();
    const tete = ombre(new THREE.Mesh(new THREE.TorusGeometry(.38, .1, 16, 40), metal(p.e, s)));
    const tige = ombre(new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, 1.5, 16), metal(p.e, s))); tige.position.y = -.95;
    const d1 = ombre(new THREE.Mesh(new THREE.BoxGeometry(.3, .16, .1), metal(p.e, s))); d1.position.set(.18, -1.4, 0);
    const d2 = d1.clone(); d2.position.set(.15, -1.08, 0);
    cle.add(tete, tige, d1, d2); cle.position.set(2.6, 2.4, 1.2); cle.scale.setScalar(.8); cle.rotation.z = .5; g.add(cle);
    g.position.y = -1.5;
    return { group: g, anime(t) { g.rotation.y = t * .3 - .4; cle.position.y = 2.4 + Math.sin(t * 1.3) * .16; cle.rotation.y = t * 1.1; } };
  },

  /* 10. fleuriste : une fleur */
  fleuriste(s, p) {
    const g = new THREE.Group();
    const tige = ombre(new THREE.Mesh(new THREE.CylinderGeometry(.07, .1, 3.4, 16), mat('#4f7a3d', { roughness: .6 }))); tige.position.y = -.3; g.add(tige);
    [[.9, -1.1, 1], [-.9, -.7, -1]].forEach(([x, y, d]) => {
      const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.quadraticCurveTo(.7 * d, .5, 1.5 * d, .1); sh.quadraticCurveTo(.7 * d, -.35, 0, 0);
      const f = ombre(new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .04, bevelEnabled: false }), mat('#5d8c45', { roughness: .55, side: THREE.DoubleSide })));
      f.position.set(.05 * d, y, 0); f.rotation.z = .45 * d; g.add(f); });
    const tete = new THREE.Group(); tete.position.y = 1.5;
    const forme = new THREE.SphereGeometry(.6, 24, 16); forme.scale(1, .22, 1.5); forme.translate(0, 0, .85);
    const couches = [[9, .35, p.a, .0], [9, .55, p.d, .35], [7, .75, p.a, .2]];
    couches.forEach(([n, tilt, c, off], k) => { for (let i = 0; i < n; i++) {
      const pet = ombre(new THREE.Mesh(forme, mat(c, { roughness: s === 2 ? .35 : .55, sheen: 1, sheenColor: col('#ffffff'), side: THREE.DoubleSide })));
      pet.rotation.y = i * (6.2832 / n) + off; pet.rotation.x = 0; pet.rotation.order = 'YXZ'; pet.rotation.x = -tilt - k * .05;
      pet.scale.setScalar(1 - k * .18); tete.add(pet); } });
    const coeur = ombre(new THREE.Mesh(new THREE.SphereGeometry(.34, 24, 18), mat(p.c, { roughness: .6 }))); coeur.position.y = .04; tete.add(coeur);
    tete.rotation.x = -.5; g.add(tete);
    const pet = [];
    for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(.2, 12), mat(i % 2 ? p.a : p.b, { side: THREE.DoubleSide, roughness: .6 }));
      m.scale.set(1, 1.5, 1); m.userData = { a: Math.random() * 6.28, r: 1.8 + Math.random() * 1.6, v: .3 + Math.random() * .4, ph: Math.random() }; g.add(m); pet.push(m); }
    g.position.y = -.9;
    return { group: g, anime(t) { g.rotation.y = t * .35; tete.rotation.z = Math.sin(t * .8) * .06;
      pet.forEach(m => { const d = m.userData; const u = (t * d.v * .4 + d.ph) % 1;
        m.position.set(Math.cos(d.a + t * .25) * d.r, 3.6 - u * 5, Math.sin(d.a + t * .25) * d.r);
        m.rotation.set(t * d.v * 3, t * d.v * 2, 0); m.material.opacity = 1; }); } };
  }
};
