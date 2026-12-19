/* Vraies voitures 3D (glTF) : portes qui s'ouvrent, vue intérieur.
   Modèles : Sketchfab, licence CC BY 4.0 (crédits dans le pied de page). */
import * as THREE from './three.module.js';
import { GLTFLoader } from './GLTFLoader.js';
import { MeshoptDecoder } from './meshopt_decoder.module.js';
import { ALT } from './scenes-alt.js';

const ease = t => t * t * (3 - 2 * t);
const COINS = ['FL', 'FR', 'RL', 'RR'];
const rx = c => new RegExp('(^|[_\\-])' + c + '([_\\-]|$)', 'i');

function voiture(fichier, o = {}) {
  return (s, p) => {
    const g = new THREE.Group(), L = 6.6;
    const cale = new THREE.Mesh(new THREE.BoxGeometry(L, 1.9, 2.8), new THREE.MeshBasicMaterial({ visible: false })); cale.position.y = .95; g.add(cale);
    const disque = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.8, .2, 80), new THREE.MeshPhysicalMaterial({ color: new THREE.Color(p.c), metalness: 1, roughness: .3 })); disque.position.y = -.12;
    const anneau = new THREE.Mesh(new THREE.TorusGeometry(4.55, .05, 10, 100), new THREE.MeshStandardMaterial({ color: new THREE.Color(p.e), emissive: new THREE.Color(p.e), emissiveIntensity: 1.2 })); anneau.rotation.x = Math.PI / 2; anneau.position.y = .0;
    const tourne = new THREE.Group(); const car = new THREE.Group(); tourne.add(car); g.add(disque, anneau, tourne);
    const etat = { ouvert: 0, cible: 0, vue: 0, vcible: 0, lacher: 0, yaw: 0, portes: [], toit: [] };
    const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
    /* indicateur pendant le téléchargement du modèle */
    const chargement = document.createElement('div'); chargement.setAttribute('role', 'status'); chargement.textContent = '3D…';
    chargement.style.cssText = 'position:absolute;inset-inline:0;top:46%;z-index:4;text-align:center;font:700 15px system-ui;pointer-events:none;opacity:.8';
    document.querySelector('.hero-3d')?.appendChild(chargement);
    loader.load(new URL('../../assets/voitures/modeles/' + fichier, import.meta.url).href, gltf => {
      const m = gltf.scene;
      const hors = []; m.traverse(n => { if (/^(Plane|ground|floor|shadow)([._]?\d*)$/i.test(n.name)) hors.push(n); }); hors.forEach(n => n.parent && n.parent.remove(n));
      if (o.peinture) m.traverse(n => { if (n.isMesh) { const ms = Array.isArray(n.material) ? n.material : [n.material]; ms.forEach(x => { if (/^bmw7g70_body(_twotone)?$/.test(x.name) || /^bodypaint$/i.test(x.name)) { x.color.set(o.peinture); x.metalness = .7; x.roughness = .28; if ('clearcoat' in x) x.clearcoat = 1; } }); } });
      m.updateMatrixWorld(true);
      const B0 = new THREE.Box3().setFromObject(m), S0 = B0.getSize(new THREE.Vector3()), long = Math.max(S0.x, S0.z);
      const sols = []; m.traverse(n => { if (n.isMesh) { const s = new THREE.Box3().setFromObject(n).getSize(new THREE.Vector3()); if (s.y < .04 * long && Math.max(s.x, s.z) > .7 * long) sols.push(n); } });
      sols.forEach(n => n.parent && n.parent.remove(n));
      if (o.roues) {
        const prem = n => /^bmw7g70_(tire|wheel)/i.test(n.name) && !(n.parent && /^bmw7g70_(tire|wheel)/i.test(n.parent.name));
        const ns = []; m.traverse(n => { if (prem(n)) ns.push(n); });
        const W = new THREE.Group(); m.add(W); ns.forEach(n => W.attach(n));
        const bw = new THREE.Box3().setFromObject(W), c = bw.getCenter(new THREE.Vector3());
        m.updateMatrixWorld(true);
        const Bc = new THREE.Box3().setFromObject(m), Sc = Bc.getSize(new THREE.Vector3()), cc = Bc.getCenter(new THREE.Vector3());
        const ax = Sc.x >= Sc.z ? 'x' : 'z', la = ax === 'x' ? 'z' : 'x';
        const L1 = Sc[ax], Wd = Sc[la];
        const pos = []; [[.335, 1], [.335, -1], [-(.5 - .205), 1], [-(.5 - .205), -1]].forEach(([f, sd]) => pos.push([f * L1, sd * .405 * Wd]));
        const cl = [W, W.clone(true), W.clone(true), W.clone(true)]; cl.forEach(q => q !== W && m.add(q));
        cl.forEach((q, i) => { const t = new THREE.Vector3(); t[ax] = cc[ax] + pos[i][0] - c[ax]; t[la] = cc[la] + pos[i][1] - c[la]; t.y = o.hRoue * (bw.max.y - bw.min.y); q.position.add(t); if (pos[i][1] < 0) q.rotation.y += Math.PI; });
        m.updateMatrixWorld(true);
      }
      m.traverse(n => { if (!n.isMesh) return; (Array.isArray(n.material) ? n.material : [n.material]).forEach(x => {
        const nm = (x.name || '') + ' ' + n.name;
        if (/tire|tyre/i.test(nm)) { x.color.set('#0e0e10'); x.roughness = .9; x.metalness = 0; }
        else if (/wheel.*gray|rim/i.test(nm)) { x.color.set('#b9bec6'); x.metalness = .9; x.roughness = .3; }
        else if (/glass/i.test(nm) && o.teintes) { x.color.set('#0a121c'); x.transparent = true; x.opacity = .38; x.roughness = .05; x.metalness = .2; }
        else if (/leather/i.test(nm) && o.teintes) { x.color.set('#7a4a2c'); x.roughness = .55; }
        else if (/fabric|alcantara/i.test(nm) && o.teintes) { x.color.set('#cfc6b8'); x.roughness = .8; }
        else if (/carpet/i.test(nm) && o.teintes) { x.color.set('#26262a'); x.roughness = .95; }
        else if (/int_plastic|dinamic|steer/i.test(nm) && o.teintes) { x.color.set('#1b1b1f'); x.roughness = .6; }
        else if (/chrome/i.test(nm) && o.teintes) { x.color.set('#d6d9de'); x.metalness = 1; x.roughness = .15; }
      }); });
      const iso = new THREE.Group(); const root = new THREE.Group(); root.add(m); iso.add(root);
      const box = n => { n.updateWorldMatrix(true, true); return new THREE.Box3().setFromObject(n); };
      let b = box(root), sz = b.getSize(new THREE.Vector3());
      if (sz.z > sz.x) { root.rotation.y = Math.PI / 2; root.updateMatrixWorld(true); }
      /* avant de la voiture = côté du capot */
      let cap = null, arr = null; m.traverse(n => { if (!cap && /hood|bonnet/i.test(n.name)) cap = n; if (!arr && /trunk|tailgate|boot/i.test(n.name)) arr = n; });
      if (cap && arr) { const a = box(cap).getCenter(new THREE.Vector3()), z = box(arr).getCenter(new THREE.Vector3()); if (a.x < z.x) { root.rotation.y += Math.PI; root.updateMatrixWorld(true); } }
      b = box(root); sz = b.getSize(new THREE.Vector3()); const c0 = b.getCenter(new THREE.Vector3());
      const k = L / sz.x; root.scale.setScalar(k); root.position.set(-c0.x * k, -b.min.y * k, -c0.z * k); iso.updateMatrixWorld(true);
      /* portes : un pivot par porte, charnière au bord avant, côté extérieur */
      const ok = n => /door/i.test(n.name) && !/handle|mirror/i.test(n.name);
      COINS.forEach(c => {
        const noeuds = []; m.traverse(n => { if (ok(n) && rx(c).test(n.name) && !(n.parent && ok(n.parent) && rx(c).test(n.parent.name))) noeuds.push(n); });
        if (!noeuds.length) return;
        const bb = new THREE.Box3(); noeuds.forEach(n => bb.union(box(n)));
        const ctr = bb.getCenter(new THREE.Vector3()), cote = ctr.z >= 0 ? 1 : -1;
        const piv = new THREE.Group(); piv.position.set(bb.max.x, ctr.y, cote > 0 ? bb.max.z : bb.min.z); iso.add(piv); piv.updateMatrixWorld(true);
        noeuds.forEach(n => piv.attach(n));
        etat.portes.push({ piv, cote, ang: (c[0] === 'F' ? 66 : 58) * Math.PI / 180 });
      });
      while (iso.children.length) car.add(iso.children[0]);
      m.traverse(n => { if (/roof|sunroof|headliner/i.test(n.name) && !/glass/i.test(n.name) || /sunroof/i.test(n.name)) etat.toit.push(n); });
      etat.pret = true; chargement.remove(); etat.nPortes = etat.portes.length;
    }, e => { if (e.total) chargement.textContent = '3D ' + Math.round(e.loaded / e.total * 100) + ' %'; }, () => { chargement.textContent = '3D —'; });
    const api = {
      group: g, etat,
      actions: o.galerie ? [{ id: 'int', label: 'Voir l\u2019intérieur', run() { return 'galerie'; } }] : [
        { id: 'portes', label: 'Ouvrir les portes', alt: 'Fermer les portes', run(b) { etat.cible = etat.cible ? 0 : 1; return etat.cible; } },
        { id: 'int', label: 'Voir l\u2019intérieur', alt: 'Vue extérieure', run() { etat.vcible = etat.vcible ? 0 : 1; if (etat.vcible) etat.cible = 1; else etat.cible = 0; return etat.vcible; } }
      ],
      galerie: o.galerie,
      drag(dx) { etat.yaw += dx * .008; },
      anime(t) {
        etat.ouvert += (etat.cible - etat.ouvert) * .07; etat.vue += (etat.vcible - etat.vue) * .06;
        const e = ease(Math.min(1, Math.max(0, etat.ouvert))), v = ease(Math.min(1, Math.max(0, etat.vue)));
        etat.portes.forEach(d => d.piv.rotation.y = d.cote * d.ang * e);
        etat.toit.forEach(n => n.visible = v < .5);
        const auto = (1 - v) * (t * .3);
        tourne.rotation.y = auto + etat.yaw * (1 - v) + v * (-.15);
        tourne.rotation.x = v * .62;
        const sc = 1 + v * .45; tourne.scale.setScalar(sc); tourne.position.y = v * -.4;
        anneau.material.emissiveIntensity = 1 + Math.sin(t * 2) * .3;
      }
    };
    return api;
  };
}
ALT.voiture[1] = voiture('bmw-serie7.glb', { peinture: '#101a2e', roues: true, hRoue: .45, teintes: true });
ALT.voiture[2] = voiture('audi-a8.glb', { galerie: ['audi-volant.jpg', 'audi-tableau.jpg', 'audi-porte.jpg'].map(f => new URL('../../assets/voitures/interieur/' + f, import.meta.url).href) });
ALT.voiture[3] = voiture('mercedes-g.glb');
