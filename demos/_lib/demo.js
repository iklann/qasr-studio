import { SECTEURS, theme } from './data.js';
import './data2.js';
import { LANG, UI, traduire, selecteur } from './i18n.js';
import { estPhoto, couleurs, hero, animer } from './photo.js';

const { s: sid, v: vi } = window.DEMO;
const S = await traduire(SECTEURS.find(x => x.id === sid));
const u = UI[LANG];
const photo = estPhoto(sid, vi);
document.documentElement.lang = LANG;
document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
const V = S.v[vi - 1];
const T = theme(S.hues[vi - 1], vi);
if (photo) Object.assign(T, couleurs(S.hues[vi - 1], vi));
if (photo) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '../../_lib/photo.css'; await new Promise(r => { l.onload = l.onerror = r; document.head.appendChild(l); }); }
else { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '../../_lib/photo.css'; document.head.appendChild(l); }
const ville = S.infos[1][1].split(/[,،]/).pop().trim();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---- thème ---- */
const root = document.documentElement.style;
Object.entries({ bg: T.bg, bg2: T.bg2, ink: T.ink, mute: T.mute, acc: T.acc, acc2: T.acc2, line: T.line, onAcc: T.onAcc }).forEach(([k, v]) => root.setProperty('--' + k, v));
root.setProperty('--display', `"${T.fonts[0]}", Georgia, serif`);
root.setProperty('--body', `"${T.fonts[1]}", system-ui, sans-serif`);
if (vi === 3) { root.setProperty('--display', `"${T.fonts[0]}", system-ui, sans-serif`); }
root.setProperty('--r', vi === 1 ? '6px' : vi === 2 ? '0px' : '999px');
root.setProperty('--rc', vi === 1 ? '16px' : vi === 2 ? '0px' : '32px');
document.body.classList.add(photo ? 'p' + vi : 'l' + T.layout);
if (S.neuf && !photo) document.body.classList.add('neuf');
document.title = `${V.nom} — ${S.label} · démonstration Qasr Studio`;
document.querySelector('meta[name=theme-color]')?.setAttribute('content', T.bg);

/* ---- structure ---- */
const lead = V.about.split('. ')[0].replace(/\.$/, '') + '.';
document.body.innerHTML = `
<div class="demo"><span>${u.bandeau}</span><a href="../../../index.html#realisations">${u.autres}</a></div>
<header class="bar">
  <a class="brand" href="#haut">${esc(V.nom)}</a>
  <nav><a href="#carte">${esc(S.carte)}</a><a href="#propos">${u.propos}</a><a href="#contact">${u.contact}</a></nav>
  <a class="btn plein" href="#contact">${esc(S.cta)}</a>
</header>
<main id="haut">
  ${photo ? hero({ S, V, v: vi, lead, ville, esc }) : `<div class="hero">
    <div class="hero-txt">
      <h1>${esc(V.titre)}</h1>
      <p class="lead">${esc(lead)}</p>
      <div class="acts"><a class="btn plein" href="#contact">${esc(S.cta)}</a><a class="btn" href="#carte">${esc(S.carte)}</a></div>
      <p class="ou">${esc(S.label)} · ${esc(ville)}</p>
    </div>
    <div class="hero-3d">
      <div class="decor" aria-hidden="true"><b>${esc(S.label.split(' ')[0].toUpperCase())}</b><i></i><i></i><i></i></div>
      <canvas id="c" aria-label="3D : ${esc(S.label)}" role="img"></canvas>
      ${S.points.map(p => `<span class="puce">${esc(p[0])}</span>`).join('')}
    </div>
  </div>`}

  <section class="points"><div class="in">
    ${S.points.map(p => `<div class="pt monte"><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p></div>`).join('')}
  </div></section>

  <section class="carte" id="carte"><div class="in">
    <div class="th monte"><h2>${esc(S.carte)}</h2><p>${esc(S.carteSous)}</p></div>
    <div class="liste">
      ${S.items.map(i => `<article class="art monte"><div class="tete"><h3><span>${esc(i[0])}</span></h3><span class="px">${esc(i[2])}</span></div><p>${esc(i[1])}</p></article>`).join('')}
    </div>
  </div></section>

  <section class="propos" id="propos"><div class="in">
    <p class="texte monte">${esc(V.about)}</p>
    <dl class="infos monte">${S.infos.map(i => `<div><dt>${esc(i[0])}</dt><dd>${esc(i[1])}</dd></div>`).join('')}</dl>
  </div></section>

  <section class="contact" id="contact"><div class="in">
    <div class="th monte"><h2>${esc(S.cta)}</h2><p>${u.dire}</p></div>
    <form id="f" novalidate class="monte">
      <div class="rang">
        <div><label for="nom">${u.nom}</label><input id="nom" autocomplete="name" placeholder="${u.nomPh}"><div class="err" id="e-nom"></div></div>
        <div><label for="tel">${u.tel}</label><input id="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="06 12 34 56 78"><div class="err" id="e-tel"></div></div>
      </div>
      <div class="rang">
        <div><label for="q">${esc(S.champ[0])}</label><input id="q" placeholder="${esc(S.champ[1])}"></div>
        <div><label for="ch">${esc(S.choix[0])}</label><select id="ch">${S.choix[1].map(o => `<option>${esc(o)}</option>`).join('')}</select></div>
      </div>
      <div><label for="msg">${u.mot}</label><textarea id="msg"></textarea></div>
      <button class="btn plein" type="submit">${esc(S.cta)}</button>
    </form>
  </div></section>
</main>
<footer><div class="in"><span>© ${esc(V.nom)} — ${u.fictif}</span>${photo ? `<span class="credits">${u.photos}</span>` : ''}${S.credits?`<span class="credits">${esc(S.credits)}</span>`:''}<span>${u.concu} <a href="../../../index.html">Qasr Studio</a></span></div></footer>`;

document.querySelector('.bar nav').after(selecteur());
/* accès au menu digital ou à la carte de visite */
{ const menu = ['restaurant', 'cafe', 'patisserie', 'traiteur'].includes(sid);
  const l = document.createElement('a'); l.className = 'lien-outil'; l.href = menu ? '../menu/' : '../carte/';
  l.textContent = menu ? u.menu : u.carteV;
  l.style.cssText = 'position:fixed;z-index:80;bottom:14px;inset-inline-end:14px;padding:12px 18px;border-radius:999px;background:var(--acc);color:var(--onAcc);font:700 13px system-ui,sans-serif;text-decoration:none;box-shadow:0 10px 26px rgba(0,0,0,.3)';
  document.body.appendChild(l); }

/* ---- formulaire (démonstration : rien n'est envoyé) ---- */
const f = document.getElementById('f');
f.addEventListener('submit', e => {
  e.preventDefault();
  const nom = f.nom.value.trim(), tel = f.tel.value.replace(/[\s.\-()]/g, '');
  const bad = { nom: nom ? '' : u.errNom, tel: /^(\+212|00212|0)[5-7]\d{8}$/.test(tel) ? '' : u.errTel };
  for (const k in bad) document.getElementById('e-' + k).textContent = bad[k];
  if (bad.nom || bad.tel) return;
  const m = document.createElement('div'); m.className = 'merci'; m.setAttribute('role', 'status'); m.tabIndex = -1;
  m.innerHTML = `<h3>${u.merci} ${esc(nom.split(' ')[0])}.</h3>
    <p>${u.voici} ${esc(V.nom)} : ${esc(S.choix[0].toLowerCase())} « ${esc(f.ch.value)} », ${esc(S.champ[0].toLowerCase())} « ${esc(f.q.value || u.nonPrecise)} », ${u.rappeler} ${esc(f.tel.value)}.</p>
    <p>${u.demo}</p>`;
  f.replaceWith(m); m.focus();
});

/* ---- apparition douce ---- */
const io = new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vu'); o.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.monte').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 70 + 'ms'; io.observe(el); });

/* ---- 3D ---- */
async function lancer3D() {
const neuf = !!S.neuf;
const [THREE, { RoomEnvironment }, fabrique] = await Promise.all([import('./three.module.js'), import('./RoomEnvironment.js'),
  neuf ? import('./scenes-new.js').then(m => m.NEW) : Promise.all([import('./scenes.js'), import('./scenes-alt.js'), sid === 'voiture' ? import('./voiture3d.js') : null]).then(([a, b]) => ({ [S.scene]: { [vi]: (b.ALT[S.scene] && b.ALT[S.scene][vi]) || a.SCENES[S.scene] } }))]);
const canvas = document.getElementById('c');
let R;
try { R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { R = null; }
if (R) {
  R.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.5 : 2));
  R.toneMapping = THREE.ACESFilmicToneMapping;
  R.toneMappingExposure = vi === 2 ? .95 : 1.05;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(R);
  scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
  scene.environmentIntensity = vi === 2 ? .75 : 1;
  const cle = new THREE.DirectionalLight(0xfff0dc, 2.3); cle.position.set(4, 6, 5); scene.add(cle);
  const bord = new THREE.DirectionalLight(new THREE.Color(T.acc2), 1.6); bord.position.set(-6, 2, -4); scene.add(bord);
  scene.add(new THREE.HemisphereLight(0xffffff, new THREE.Color(T.bg2), .5));

  const obj = fabrique[S.scene][vi](vi, Object.assign({}, T.scene, S.fixe || {}));
  obj.anime(0);
  const boite = new THREE.Box3().setFromObject(obj.group), taille = boite.getSize(new THREE.Vector3()), centre = boite.getCenter(new THREE.Vector3());
  const hMax = T.layout === 2 ? 3.7 : 5.4, lMax = T.layout === 2 ? 6.2 : 6.6;
  const k = Math.min(hMax / taille.y, lMax / taille.x);
  const porte = new THREE.Group(); porte.add(obj.group);
  porte.scale.setScalar(k); porte.position.set(-centre.x * k, -centre.y * k, -centre.z * k);
  const pivot = new THREE.Group(); pivot.add(porte); scene.add(pivot);
  if (T.layout === 2) pivot.position.y = 2.95;

  /* boutons et glisser-déposer pour les objets interactifs (voitures) */
  if (obj.actions) {
    obj.actions.forEach(a => { if (a.id === 'portes') { a.label = u.ouvrir; a.alt = u.fermer; } else { a.label = u.interieur; a.alt = u.exterieur; } });
    const bar = document.createElement('div'); bar.className = 'vbar';
    obj.actions.forEach(a => { const b = document.createElement('button'); b.type = 'button'; b.textContent = a.label;
      b.addEventListener('click', () => { const r = a.run(); if (r === 'galerie') return galerie(obj.galerie); b.textContent = r ? (a.alt || a.label) : a.label; b.setAttribute('aria-pressed', !!r); if (a.id === 'int') { const o2 = bar.querySelector('[data-id=portes]'); if (o2) o2.textContent = r ? u.fermer : u.ouvrir; } if (a.id === 'portes') { const o3 = bar.querySelector('[data-id=int]'); if (o3 && !r) { o3.textContent = u.interieur; } } });
      b.dataset.id = a.id; bar.appendChild(b); });
    canvas.parentElement.appendChild(bar);
    let dr = null; canvas.style.touchAction = 'pan-y'; canvas.style.cursor = 'grab';
    canvas.addEventListener('pointerdown', e => { dr = e.clientX; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing'; });
    canvas.addEventListener('pointermove', e => { if (dr !== null) { obj.drag && obj.drag(e.clientX - dr); dr = e.clientX; } });
    const fin = () => { dr = null; canvas.style.cursor = 'grab'; }; canvas.addEventListener('pointerup', fin); canvas.addEventListener('pointercancel', fin);
  }
  function galerie(urls) {
    const d = document.createElement('div'); d.className = 'galerie'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Intérieur');
    d.innerHTML = '<button type="button" aria-label="Fermer">×</button><div class="piste">' + urls.map(u => '<img src="' + u + '" alt="Intérieur du véhicule" loading="lazy">').join('') + '</div>';
    d.addEventListener('click', e => { if (e.target === d || e.target.tagName === 'BUTTON') d.remove(); });
    document.body.appendChild(d); d.querySelector('button').focus();
  }
  /* particules douces derrière l'objet */
  const flot = []; const couleurs = [T.acc, T.acc2, '#ffffff'];
  for (let i = 0; i < 46; i++) {
    const forme = i % 3 ? new THREE.IcosahedronGeometry(.1 + Math.random() * .16, 0) : new THREE.TorusGeometry(.16 + Math.random() * .1, .035, 8, 24);
    const p = new THREE.Mesh(forme, new THREE.MeshBasicMaterial({ color: new THREE.Color(couleurs[i % 3]), transparent: true, opacity: .2 + Math.random() * .35 }));
    p.userData = { x: (Math.random() - .5) * 15, y: (Math.random() - .35) * 8 + (T.layout === 2 ? 2 : 0), z: -2 - Math.random() * 6, v: .15 + Math.random() * .4, ph: Math.random() * 6.28 };
    p.position.set(p.userData.x, p.userData.y, p.userData.z); scene.add(p); flot.push(p);
  }
  const cam = new THREE.PerspectiveCamera(30, 1, .1, 100);
  const placer = () => {
    const w = canvas.clientWidth || 600, h = canvas.clientHeight || 600;
    R.setSize(w, h, false); cam.aspect = w / h;
    const z = Math.min(28, Math.max(T.layout === 2 ? 15 : 10.6, 14.2 / cam.aspect));
    cam.position.set(0, .7, S.neuf && T.layout === 3 ? z + 3.2 : z); cam.updateProjectionMatrix();
  };
  new ResizeObserver(placer).observe(canvas); placer();

  let px = 0, py = 0, tx = 0, ty = 0;
  addEventListener('pointermove', e => { tx = (e.clientX / innerWidth - .5); ty = (e.clientY / innerHeight - .5); }, { passive: true });

  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = true;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(canvas);
  const dessiner = t => {
    px += (tx - px) * .05; py += (ty - py) * .05;
    cam.position.x = px * 1.6; cam.position.y = .7 - py * .9; cam.lookAt(0, T.layout === 2 ? 1.0 : S.neuf && T.layout === 3 ? -.5 : .2, 0);
    flot.forEach(p => { const d = p.userData; p.position.y = d.y + Math.sin(t * d.v + d.ph) * .5; p.position.x = d.x + Math.cos(t * d.v * .7 + d.ph) * .3; p.rotation.x = t * d.v; p.rotation.y = t * d.v * .8; });
    obj.anime(t); R.render(scene, cam);
  };
  if (reduit) { dessiner(2.2); window.__pret = true; }
  else {
    const t0 = performance.now();
    const boucle = () => { if (visible) dessiner((performance.now() - t0) / 1000 + 1.2); window.__pret = true; requestAnimationFrame(boucle); };
    boucle();
  }
} else {
  document.querySelector('.hero-3d').style.display = 'none';
  window.__pret = true;
}
}
if (photo) { animer(); window.__pret = true; }
else lancer3D();
