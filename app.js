// Carga los textos desde content.json. Para cambiar la web, edita content.json (no este archivo).
const get = (o, p) => p.split('.').reduce((a, k) => (a ? a[k] : undefined), o);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rainbow = ['#ef4b4b','#2f7fd8','#3fb24a','#ee5fa7','#8a4fc9','#f7a21b','#20b7b0'];

// Textos de ejemplo que aún no se completan no se muestran en la web.
const esEjemplo = s => !s || /editar horario|\(reemplazar|nombre del apoderado/i.test(s);

// Íconos dibujados según el emoji que venga en content.json.
const iconoDe = e => ({'🎨':'i-paint','🖍️':'i-paint','🌳':'i-tree','🌲':'i-tree','🌿':'i-tree','💛':'i-heart','❤️':'i-heart','💕':'i-heart','🎉':'i-party','🎈':'i-party','🎂':'i-party'})[String(e || '').trim()] || 'i-star';

// Elige texto blanco u oscuro para cada color de nivel, oscureciendo el color si hace falta para que se lea bien.
const lum = hex => { const v = hex.replace('#','').match(/../g).map(h => parseInt(h,16)/255).map(c => c <= .03928 ? c/12.92 : ((c+.055)/1.055)**2.4); return .2126*v[0]+.7152*v[1]+.0722*v[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
const darken = (hex, f) => '#' + hex.replace('#','').match(/../g).map(h => Math.round(parseInt(h,16) * f).toString(16).padStart(2,'0')).join('');
function legible(color){
  let c = /^#[0-9a-f]{6}$/i.test(color || '') ? color : '#2f7fd8';
  if (ratio(c, '#23223a') >= 4.5 && ratio(c, '#23223a') > ratio(c, '#ffffff')) return { c, t:'#23223a' };
  while (ratio(c, '#ffffff') < 4.5) c = darken(c, .94);
  return { c, t:'#ffffff' };
}

fetch('content.json', { cache: 'no-store' })
  .then(r => r.json())
  .then(d => {
    document.querySelectorAll('[data-c]').forEach(el => {
      const v = get(d, el.dataset.c);
      if (v) el.textContent = v;
    });
    if (d.aviso) document.querySelector('.aviso').hidden = false;

    const c = d.contacto || {};
    const wa = `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(c.mensaje_whatsapp || '')}`;
    document.querySelectorAll('[data-wa]').forEach(a => a.href = wa);
    document.querySelectorAll('[data-ig]').forEach(a => a.href = `https://instagram.com/${c.instagram}`);
    document.getElementById('wa-num').textContent = '+' + String(c.whatsapp).replace(/^(\d{2})(\d)(\d{4})(\d{4})$/, '$1 $2 $3 $4');
    document.getElementById('ig-user').textContent = '@' + c.instagram;
    document.getElementById('ig-user2').textContent = '@' + c.instagram;
    document.getElementById('dir').textContent = c.direccion || '';
    if (c.email) {
      document.getElementById('email-row').hidden = false;
      const e = document.getElementById('email'); e.textContent = c.email; e.href = 'mailto:' + c.email;
    }
    const q = encodeURIComponent(c.direccion || 'Vitacura, Santiago');
    document.getElementById('mapa').src = `https://maps.google.com/maps?q=${q}&z=16&output=embed`;
    document.getElementById('mapa-link').href = `https://www.google.com/maps/search/?api=1&query=${q}`;

    // Quiénes somos
    document.getElementById('destacados').innerHTML = (d.quienes_somos?.destacados || []).map((x, i) =>
      `<li><span class="badge" style="--c:${rainbow[i % rainbow.length]};--rot:${i % 2 ? 4 : -4}deg"><svg aria-hidden="true"><use href="#${iconoDe(x.icono)}"/></svg></span>
        <h3>${esc(x.titulo)}</h3><p>${esc(x.texto)}</p></li>`).join('');

    // Niveles: cada uno es una barra del logo, más alta a medida que los niños crecen.
    const niveles = d.niveles || [];
    const lista = document.getElementById('niveles-list');
    lista.style.setProperty('--n', Math.min(niveles.length, 4) || 1);
    lista.innerHTML = niveles.map((n, k) => {
      const { c: bg, t } = legible(n.color);
      const hora = esEjemplo(n.horario) ? '' : `<p class="hora">${esc(n.horario)}</p>`;
      return `<li class="nivel" style="--c:${bg};--t:${t};--k:${k}"><span class="letra" aria-hidden="true">${esc((n.nombre || '?')[0])}</span>
        <h3>${esc(n.nombre)}</h3><p class="edad">${esc(n.edad)}</p>${hora}</li>`;
    }).join('');

    // Actividades: se saltan las fotos que aún no se suben; si no hay ninguna se usa la imagen de respaldo.
    const existe = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(true); i.onerror = () => ok(false); i.src = src; });
    Promise.all((d.galeria || []).map(async g => {
      const fotos = g.fotos && g.fotos.length ? g.fotos : (g.foto ? [g.foto] : []);
      const ok = (await Promise.all(fotos.map(existe))).map((e, k) => e ? fotos[k] : null).filter(Boolean);
      return { titulo: g.titulo, fotos: ok.length ? ok : [g.respaldo || 'logo.svg'] };
    })).then(gal => {
      document.getElementById('galeria-list').innerHTML = gal.map((g, i) =>
        `<button class="foto" data-i="${i}" aria-label="Ver fotos: ${esc(g.titulo)}"><img src="${esc(g.fotos[0])}" alt="" loading="lazy">
          ${g.fotos.length > 1 ? `<span class="cnt">${g.fotos.length} fotos</span>` : ''}<span class="cap">${esc(g.titulo)}</span></button>`).join('');
      initVisor(gal);
    });

    // Testimonios: solo los reales; si no hay, la sección se oculta.
    const t = (d.testimonios || []).filter(x => !esEjemplo(x.texto));
    document.getElementById('testimonios').hidden = t.length === 0;
    document.querySelectorAll('[data-if-testimonios]').forEach(a => a.hidden = t.length === 0);
    document.getElementById('testimonios-list').innerHTML = t.map((x, i) =>
      `<figure class="testimonio" style="--c:${rainbow[i % rainbow.length]}"><blockquote>${esc(x.texto)}</blockquote>${esEjemplo(x.autor) ? '' : `<figcaption>${esc(x.autor)}</figcaption>`}</figure>`).join('');
  })
  .catch(err => console.error('No se pudo leer content.json', err));

document.getElementById('year').textContent = new Date().getFullYear();

// Menú móvil
const btn = document.querySelector('.menu-btn'), links = document.getElementById('links');
btn.addEventListener('click', () => { const o = links.classList.toggle('open'); btn.setAttribute('aria-expanded', o); btn.setAttribute('aria-label', o ? 'Cerrar menú' : 'Abrir menú'); });
links.addEventListener('click', e => { if (e.target.tagName === 'A') { links.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });

// Sombra en la barra y botón flotante de WhatsApp al bajar
const nav = document.getElementById('nav'), flot = document.querySelector('.wa-float'), hero = document.getElementById('inicio');
const onScroll = () => {
  nav.classList.toggle('scrolled', scrollY > 8);
  const pasado = hero.getBoundingClientRect().bottom < 0;
  const enContacto = document.getElementById('contacto').getBoundingClientRect().top < innerHeight * .6;
  flot.classList.toggle('show', pasado && !enContacto);
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

// Visor: al tocar una actividad se abren sus fotos en grande y se deslizan hacia los lados.
function initVisor(gal) {
  if (!gal.length) return;
  const v = document.createElement('div');
  v.className = 'visor'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-label', 'Fotos');
  v.innerHTML = `<div class="visor-count"></div><div class="visor-track"></div>
    <button class="visor-btn visor-close" aria-label="Cerrar">✕</button>
    <button class="visor-btn visor-prev" aria-label="Foto anterior">‹</button>
    <button class="visor-btn visor-next" aria-label="Foto siguiente">›</button>`;
  document.body.appendChild(v);
  const track = v.querySelector('.visor-track'), count = v.querySelector('.visor-count');
  let n = 0, origen = null;
  const idx = () => Math.round(track.scrollLeft / track.clientWidth);
  const go = i => track.scrollTo({ left: Math.max(0, Math.min(n - 1, i)) * track.clientWidth, behavior: 'smooth' });
  const upd = () => count.textContent = n > 1 ? (idx() + 1) + ' / ' + n : '';
  const close = () => { v.classList.remove('open'); document.body.style.overflow = ''; origen && origen.focus(); };
  const open = (g, el) => {
    origen = el; n = g.fotos.length;
    track.innerHTML = g.fotos.map(s => `<figure class="visor-slide"><img src="${esc(s)}" alt="${esc(g.titulo)}"><figcaption>${esc(g.titulo)}</figcaption></figure>`).join('');
    v.classList.add('open'); document.body.style.overflow = 'hidden';
    v.querySelectorAll('.visor-prev,.visor-next').forEach(b => b.hidden = n < 2);
    track.scrollLeft = 0; upd(); v.querySelector('.visor-close').focus();
  };
  document.getElementById('galeria-list').addEventListener('click', e => {
    const f = e.target.closest('.foto'); if (f) open(gal[+f.dataset.i], f);
  });
  track.addEventListener('scroll', upd, { passive: true });
  v.querySelector('.visor-close').onclick = close;
  v.querySelector('.visor-prev').onclick = () => go(idx() - 1);
  v.querySelector('.visor-next').onclick = () => go(idx() + 1);
  v.addEventListener('click', e => { if (e.target === v || e.target.classList.contains('visor-slide')) close(); });
  addEventListener('keydown', e => {
    if (!v.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') go(idx() + 1);
    if (e.key === 'ArrowLeft') go(idx() - 1);
  });
}
