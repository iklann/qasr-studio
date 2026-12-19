/* Versions 2 et 3 : grande photo réelle qui suit le curseur, le doigt et le défilement. */
export const estPhoto = (secteur, v) => v > 1 && secteur !== 'voiture';
const hsl = (h, s, l, a = 1) => `hsl(${h} ${s}% ${l}% / ${a})`;
export function couleurs(h, v) {
  return v === 2
    ? { bg: hsl(h, 76, 36), bg2: hsl(h, 78, 29), ink: '#ffffff', mute: 'rgba(255,255,255,.86)', acc: '#ffffff', acc2: hsl(h + 40, 90, 68), line: 'rgba(255,255,255,.28)', onAcc: hsl(h, 80, 24) }
    : { bg: hsl(h, 55, 8), bg2: hsl(h, 48, 12), ink: '#f3f6ff', mute: 'rgba(232,238,255,.74)', acc: hsl(h, 92, 72), acc2: hsl(h + 30, 90, 66), line: 'rgba(255,255,255,.14)', onAcc: hsl(h, 60, 9) };
}
export function hero({ S, V, v, lead, ville, esc }) {
  const src = `../../../assets/photos/${S.id}-${v}.webp`;
  const img = `<img src="${src}" alt="${esc(S.label)}" fetchpriority="high" decoding="async">`;
  const actes = `<div class="acts"><a class="btn plein" href="#contact">${esc(S.cta)}</a><a class="btn" href="#carte">${esc(S.carte)}</a></div>`;
  if (v === 2) {
    const bande = S.items.map(i => `<span>${esc(i[0])}</span><i>✦</i>`).join('');
    return `<div class="hero ph ph2">
      <h1 class="geant">${esc(V.titre)}</h1>
      <div class="scene">
        <figure class="cadre">${img}</figure>
        ${S.points.map((p, i) => `<span class="colle c${i}" style="--z:${(i + 1) * 22}">${esc(p[0])}</span>`).join('')}
      </div>
      <p class="lead">${esc(lead)}</p>${actes}<p class="ou">${esc(S.label)} · ${esc(ville)}</p>
    </div><div class="bande" aria-hidden="true"><div>${bande}${bande}</div></div>`;
  }
  return `<div class="hero ph ph3">
    <div class="ondes" aria-hidden="true">${Array.from({ length: 36 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>
    <p class="badge">${esc(S.label)} · ${esc(ville)}</p>
    <h1>${esc(V.titre)}</h1><p class="lead">${esc(lead)}</p>${actes}
    <div class="scene">
      <figure class="cadre">${img}<span class="halo"></span></figure>
      ${S.items.slice(0, 2).map((it, i) => `<div class="fiche f${i}" style="--z:${36 + i * 22}"><b>${esc(it[0])}</b><em>${esc(it[2])}</em></div>`).join('')}
    </div>
  </div>`;
}
export function animer() {
  const h = document.querySelector('.hero.ph'); if (!h) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let tx = 0, ty = 0, x = 0, y = 0, dernier = 0;
  const viser = (cx, cy) => { tx = cx / innerWidth - .5; ty = cy / innerHeight - .5; dernier = performance.now(); };
  addEventListener('pointermove', e => viser(e.clientX, e.clientY), { passive: true });
  addEventListener('touchmove', e => viser(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  addEventListener('deviceorientation', e => { if (e.gamma == null) return; tx = Math.max(-.5, Math.min(.5, e.gamma / 50)); ty = Math.max(-.5, Math.min(.5, (e.beta - 45) / 60)); dernier = performance.now(); }, { passive: true });
  let bague = null;
  if (matchMedia('(pointer: fine)').matches) { bague = document.createElement('div'); bague.className = 'bague'; document.body.appendChild(bague); }
  let cx = -100, cy = -100, mx = -100, my = -100;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; if (bague) bague.classList.toggle('sur', !!e.target.closest('a,button,.cadre')); }, { passive: true });
  const pas = t => {
    // sans geste récent, l'image bouge doucement toute seule
    if (t - dernier > 2500) { tx = Math.sin(t / 1900) * .28; ty = Math.cos(t / 2400) * .18; }
    x += (tx - x) * .07; y += (ty - y) * .07;
    h.style.setProperty('--mx', x.toFixed(4)); h.style.setProperty('--my', y.toFixed(4));
    h.style.setProperty('--sc', Math.min(1, scrollY / innerHeight).toFixed(3));
    if (bague) { cx += (mx - cx) * .18; cy += (my - cy) * .18; bague.style.transform = `translate(${cx}px,${cy}px)`; }
    requestAnimationFrame(pas);
  };
  requestAnimationFrame(pas);
}
