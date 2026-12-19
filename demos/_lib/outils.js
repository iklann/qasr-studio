/* Menu digital et carte de visite : window.DEMO = { s: secteur, o: 'menu' | 'carte' } */
import { SECTEURS, theme } from './data.js';
import './data2.js';
import { LANG, UI, traduire, selecteur } from './i18n.js';

const { s: sid, o } = window.DEMO;
const S = traduire(SECTEURS.find(x => x.id === sid));
const u = UI[LANG], V = S.v[0];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const T = theme(S.hues[0], o === 'menu' ? 1 : 2);
const r = document.documentElement;
r.lang = LANG; r.dir = LANG === 'ar' ? 'rtl' : 'ltr';
for (const k of ['bg', 'bg2', 'ink', 'mute', 'acc', 'line', 'onAcc']) r.style.setProperty('--' + k, T[k]);
document.title = `${V.nom} — ${o === 'menu' ? u.menu : u.carteV} · Qasr Studio`;
const photo = i => `../../../assets/photos/${sid}-${i}.webp`;
const qr = `<figure class="qr"><img src="../../../assets/qr/${sid}.svg" alt="QR" width="180" height="180"><figcaption>${u.partager}</figcaption></figure>`;
const tel = S.infos[2][1].replace(/\s*\(.*\)/, '');

const menu = () => `
  <header class="tete" style="background-image:linear-gradient(transparent 30%,rgba(0,0,0,.75)),url('${photo(1)}')"><div><h1>${esc(V.nom)}</h1><p>${esc(S.carteSous)}</p></div></header>
  <main>
    <h2>${esc(S.carte)}</h2>
    ${S.items.map((it, i) => `<article class="plat" style="--i:${i}"><img src="${photo(i + 1)}" alt="" loading="lazy" width="96" height="96"><div><h3>${esc(it[0])}</h3><p>${esc(it[1])}</p><b>${esc(it[2])}</b></div></article>`).join('')}
    <dl>${S.infos.map(x => `<div><dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd></div>`).join('')}</dl>
    ${qr}
  </main>`;

const carte = () => `
  <main class="visite">
    <div class="carton">
      <img class="couv" src="${photo(1)}" alt="">
      <img class="rond" src="${photo(2)}" alt="">
      <h1>${esc(V.nom)}</h1><p class="metier">${esc(S.label)}</p><p>${esc(V.titre)}</p>
      <div class="boutons">
        <button type="button" data-fictif>${u.appeler}</button>
        <button type="button" data-fictif>${u.whatsapp}</button>
        <button type="button" class="plein" id="vcf">${u.enregistrer}</button>
      </div>
      <p class="note" role="status" id="note"></p>
      <dl>${S.infos.map(x => `<div><dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd></div>`).join('')}</dl>
      ${qr}
    </div>
  </main>`;

document.body.className = o;
document.body.innerHTML = `<div class="haut"><a href="../2/">${LANG === 'ar' ? '→' : '←'} ${u.retour}</a></div>${o === 'menu' ? menu() : carte()}<footer>${u.bandeau}<br>${u.photos}</footer>`;
document.querySelector('.haut').appendChild(selecteur());

document.querySelectorAll('[data-fictif]').forEach(b => b.onclick = () => { document.getElementById('note').textContent = u.fictifTel; });
const v = document.getElementById('vcf');
if (v) v.onclick = () => {
  const txt = ['BEGIN:VCARD', 'VERSION:3.0', `FN:${V.nom} (démo)`, `ORG:${V.nom}`, `TEL;TYPE=WORK:${tel.replace(/\s/g, '')}`, `ADR;TYPE=WORK:;;${S.infos[1][1]};;;;`, `NOTE:${u.fictifTel}`, 'END:VCARD'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/vcard' })); a.download = sid + '-demo.vcf'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
