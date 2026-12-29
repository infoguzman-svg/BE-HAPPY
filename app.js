// Carga los textos desde content.json. Para cambiar la web, edita content.json (no este archivo).
const get = (o, p) => p.split('.').reduce((a, k) => (a ? a[k] : undefined), o);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Colores de las franjas del logo, en orden.
const franjas = ['#ef4b4b','#f7a21b','#fcd23c','#3fb24a','#20b7b0','#2f7fd8','#8a4fc9','#ee5fa7'];
const PAGINA = '#17213a';

// Textos de ejemplo que aún no se completan no se muestran en la web.
const esEjemplo = s => !s || /editar horario|\(reemplazar|nombre del apoderado/i.test(s);

// Los emojis de content.json no se muestran: en algunos equipos se ven como letras o cuadros.
const limpio = s => String(s ?? '').replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{FE0F}\u{200D}]/gu, '').replace(/\s{2,}/g, ' ').trim();

// Elige texto oscuro o blanco para cada color de nivel, oscureciendo el color si hace falta para que se lea bien.
const lum = hex => { const v = hex.replace('#','').match(/../g).map(h => parseInt(h,16)/255).map(c => c <= .03928 ? c/12.92 : ((c+.055)/1.055)**2.4); return .2126*v[0]+.7152*v[1]+.0722*v[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
const darken = (hex, f) => '#' + hex.replace('#','').match(/../g).map(h => Math.round(parseInt(h,16) * f).toString(16).padStart(2,'0')).join('');
function legible(color){
  let c = /^#[0-9a-f]{6}$/i.test(color || '') ? color : '#2f7fd8';
  if (ratio(c, PAGINA) >= 4.5 && ratio(c, PAGINA) > ratio(c, '#ffffff')) return { c, t: PAGINA };
  while (ratio(c, '#ffffff') < 4.5) c = darken(c, .94);
  return { c, t:'#ffffff' };
}
// Un ícono de color sobre la página azul noche debe verse: aclara si es muy oscuro.
const sobrePagina = c => ratio(c, PAGINA) >= 3 ? c : '#fcd23c';

fetch('content.json', { cache: 'no-store' })
  .then(r => r.json())
  .then(d => {
    document.querySelectorAll('[data-c]').forEach(el => {
      const v = limpio(get(d, el.dataset.c));
      if (v) { el.textContent = v; el.hidden = false; }
    });

    // Fotos de la portada: cuelgan de un cordel con perritos de ropa.
    const portada = (d.portada_fotos || []).filter(f => f && f.foto).slice(0, 3);
    if (portada.length) {
      const caja = document.getElementById('portada-fotos'), aviso = caja && caja.querySelector('.aviso');
      if (caja) caja.querySelectorAll('figure').forEach(f => f.remove());
      if (aviso) aviso.insertAdjacentHTML('beforebegin', portada.map((f, i) =>
        `<figure class="colgada c${i + 1}"><span class="pinza"></span><span class="print"><img src="${esc(f.foto)}" alt="${esc(f.descripcion || f.texto)}" width="456" height="642"${i ? ' loading="lazy"' : ''}></span>${f.texto ? `<figcaption>${esc(limpio(f.texto))}</figcaption>` : ''}</figure>`).join(''));
    }
    // Video de fondo opcional (por ejemplo, uno hecho con Acedata): "portada_video": "fotos/patio.mp4"
    if (d.portada_video && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const h = document.getElementById('inicio');
      h.insertAdjacentHTML('afterbegin', `<video class="hero-video" src="${esc(d.portada_video)}" autoplay muted loop playsinline aria-hidden="true"></video>`);
      h.classList.add('con-video');
    }
    const qs = d.quienes_somos || {};
    if (qs.foto) document.querySelector('#nos-foto img').src = qs.foto;
    if (qs.foto_texto) document.querySelector('#nos-foto img').alt = qs.foto_texto;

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

    // Quiénes somos: lo que más nos importa, escrito en la página.
    document.getElementById('destacados').innerHTML = (qs.destacados || []).map((x, i) =>
      `<li class="rv" style="--c:${franjas[[0, 3, 7, 5][i % 4]]};--rot:${i % 2 ? 1.5 : -1.5}deg">
        <span class="ico" aria-hidden="true"><svg><use href="#d-${i % 4}"/></svg></span><h3>${esc(limpio(x.titulo))}</h3><p>${esc(limpio(x.texto))}</p></li>`).join('');

    // Niveles: una pestaña de color por nivel, como el índice del álbum.
    const niveles = d.niveles || [];
    document.getElementById('niveles-list').innerHTML = niveles.map((n, k) => {
      const { c: bg, t } = legible(n.color);
      const hora = esEjemplo(n.horario) ? '' : `<p class="hora">${esc(n.horario)}</p>`;
      return `<li class="nivel rv" style="--c:${bg};--t:${t};--k:${k % 4}"><span class="tab" aria-hidden="true">${esc((n.nombre || '?')[0])}</span>
        <h3>${esc(n.nombre)}</h3><p class="edad">${esc(n.edad)}</p>${hora}</li>`;
    }).join('');

    // Celebraciones: se dibujan al tiro con su primera foto; luego se cuentan las fotos que sí están subidas
    // y, si una celebración no tiene ninguna, se usa su imagen de respaldo.
    const existe = src => fetch(src, { method: 'HEAD' }).then(r => r.ok).catch(() => false);
    const giros = [-3, 2.5, -1.5, 3, -2.5, 1.5];
    const gal = (d.galeria || []).map(g => {
      const fotos = g.fotos && g.fotos.length ? g.fotos : (g.foto ? [g.foto] : []);
      return { titulo: limpio(g.titulo), todas: fotos, respaldo: g.respaldo || 'logo.svg', fotos: fotos.length ? [fotos[0]] : [g.respaldo || 'logo.svg'] };
    });
    const lista = document.getElementById('galeria-list');
    const pintar = (g, i) => {
      const varias = g.fotos.length > 1;
      return `<button class="foto${varias ? ' stack' : ''}" data-i="${i}" style="--rot:${giros[i % giros.length]}deg;--pin:${franjas[(i * 3) % franjas.length]}" aria-label="Ver ${varias ? g.fotos.length + ' fotos' : 'la foto'}: ${esc(g.titulo)}">
        <span class="mount"><span class="print pile"><img src="${esc(g.fotos[0])}" alt="" decoding="async" width="456" height="524" onerror="this.onerror=null;this.src='${esc(g.respaldo)}'"></span></span>
        <span class="cap">${esc(g.titulo)}</span>${varias ? `<span class="cnt">${g.fotos.length} fotos</span>` : ''}</button>`;
    };
    lista.innerHTML = gal.map(pintar).join('');
    initVisor(gal);
    gal.forEach(async (g, i) => {
      const ok = (await Promise.all(g.todas.map(existe))).map((e, k) => e ? g.todas[k] : null).filter(Boolean);
      // Si no se pudo confirmar ninguna, se deja la que ya está (si esa falla, la imagen misma pone el respaldo).
      if (!ok.length) return;
      const nuevas = ok;
      if (nuevas.join() === g.fotos.join()) return;
      g.fotos = nuevas;
      const viejo = lista.querySelector(`[data-i="${i}"]`);
      if (viejo) viejo.outerHTML = pintar(g, i);
    });

    // Testimonios: solo los reales; si no hay, la sección se oculta.
    const t = (d.testimonios || []).filter(x => !esEjemplo(x.texto));
    document.getElementById('testimonios').hidden = t.length === 0;
    document.querySelectorAll('[data-if-testimonios]').forEach(a => a.hidden = t.length === 0);
    document.getElementById('testimonios-list').innerHTML = t.map((x, i) =>
      `<figure class="testimonio" style="--c:${sobrePagina(franjas[(i * 3) % franjas.length])}"><blockquote>${esc(x.texto)}</blockquote>${esEjemplo(x.autor) ? '' : `<figcaption>${esc(x.autor)}</figcaption>`}</figure>`).join('');
    revelar();
  })
  .catch(err => console.error('No se pudo leer content.json', err));

document.getElementById('year').textContent = new Date().getFullYear();

// Menú móvil
const btn = document.querySelector('.menu-btn'), links = document.getElementById('links');
const cerrarMenu = () => { links.classList.remove('open'); btn.setAttribute('aria-expanded', false); btn.setAttribute('aria-label', 'Abrir menú'); };
btn.addEventListener('click', () => { const o = links.classList.toggle('open'); btn.setAttribute('aria-expanded', o); btn.setAttribute('aria-label', o ? 'Cerrar menú' : 'Abrir menú'); });
links.addEventListener('click', e => { if (e.target.tagName === 'A') cerrarMenu(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && links.classList.contains('open')) { cerrarMenu(); btn.focus(); } });

// El logo siempre lleva al comienzo de la página
document.querySelector('.brand').addEventListener('click', e => {
  e.preventDefault(); cerrarMenu();
  scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  history.replaceState(null, '', location.pathname + location.search);
});

// Sombra en la barra y botón flotante de WhatsApp al bajar
const nav = document.getElementById('nav'), flot = document.querySelector('.wa-float'), hero = document.getElementById('inicio');
const onScroll = () => {
  nav.classList.toggle('scrolled', scrollY > 8);
  const pasado = hero.getBoundingClientRect().bottom < 0;
  const enContacto = document.getElementById('contacto').getBoundingClientRect().top < innerHeight * .6;
  flot.classList.toggle('show', pasado && !enContacto);
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

// Visor: al tocar una celebración el álbum se abre en una página con todas sus fotos.
function initVisor(gal) {
  if (!gal.length) return;
  const v = document.createElement('div');
  v.className = 'visor'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-label', 'Fotos');
  const ico = id => `<svg class="i" aria-hidden="true"><use href="#${id}"/></svg>`;
  v.innerHTML = `<div class="visor-page"><h2 class="visor-title"></h2><div class="visor-track"></div><p class="visor-count" aria-live="polite"></p></div>
    <button class="visor-btn visor-close" aria-label="Cerrar">${ico('i-close')}</button>
    <button class="visor-btn visor-prev" aria-label="Fotos anteriores">${ico('i-back')}</button>
    <button class="visor-btn visor-next" aria-label="Fotos siguientes">${ico('i-next')}</button>
    <div class="zoom" hidden><img alt="">
      <button class="visor-btn zoom-close" aria-label="Cerrar foto ampliada">${ico('i-close')}</button>
      <button class="visor-btn zoom-prev" aria-label="Foto anterior">${ico('i-back')}</button>
      <button class="visor-btn zoom-next" aria-label="Foto siguiente">${ico('i-next')}</button></div>`;
  document.body.appendChild(v);
  const track = v.querySelector('.visor-track'), count = v.querySelector('.visor-count'), title = v.querySelector('.visor-title');
  const prev = v.querySelector('.visor-prev'), next = v.querySelector('.visor-next');
  const zoom = v.querySelector('.zoom'), zImg = zoom.querySelector('img');
  const zPrev = zoom.querySelector('.zoom-prev'), zNext = zoom.querySelector('.zoom-next');
  let n = 0, origen = null, fotos = [], zi = -1;
  // Foto ampliada: al tocar una foto del visor se ve en grande; se cierra con la X, Esc o tocando fuera.
  const zShow = i => {
    zi = (i + n) % n; zImg.src = fotos[zi];
    zImg.alt = track.children[zi].querySelector('img').alt;
    zPrev.hidden = zNext.hidden = n < 2;
  };
  // Ajusta la foto al máximo que cabe en pantalla, aunque el archivo sea más chico.
  const zFit = () => {
    if (zoom.hidden || !zImg.naturalWidth) return;
    const cs = getComputedStyle(zoom), pi = parseFloat(getComputedStyle(zImg).paddingLeft) * 2;
    const w = zoom.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - pi;
    const h = zoom.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - pi;
    const k = Math.min(w / zImg.naturalWidth, h / zImg.naturalHeight);
    zImg.style.width = Math.floor(zImg.naturalWidth * k + pi) + 'px';
  };
  zImg.addEventListener('load', zFit);
  addEventListener('resize', zFit);
  const zOpen = i => { zShow(i); zoom.hidden = false; zFit(); zoom.querySelector('.zoom-close').focus(); };
  const zClose = () => {
    if (zoom.hidden) return; zoom.hidden = true;
    const b = track.children[zi] && track.children[zi].querySelector('.visor-ver'); b && b.focus();
  };
  const paso = () => (track.firstElementChild ? track.firstElementChild.getBoundingClientRect().width : track.clientWidth) || 1;
  const porVista = () => Math.max(1, Math.round(track.clientWidth / paso()));
  const idx = () => Math.round(track.scrollLeft / paso());
  const go = i => track.scrollTo({ left: Math.max(0, Math.min(n - porVista(), i)) * paso(), behavior: 'smooth' });
  const upd = () => {
    const pv = porVista(), i = idx();
    count.textContent = n > pv ? `${i + 1}${pv > 1 ? '–' + Math.min(n, i + pv) : ''} de ${n}` : (n > 1 ? n + ' fotos' : '');
    prev.hidden = next.hidden = n <= pv;
    prev.disabled = i <= 0; next.disabled = i + pv >= n;
  };
  const close = () => { zoom.hidden = true; v.classList.remove('open'); document.body.style.overflow = ''; origen && origen.focus(); };
  const open = (g, el) => {
    origen = el; n = g.fotos.length; fotos = g.fotos;
    v.setAttribute('aria-label', 'Fotos: ' + g.titulo);
    title.textContent = g.titulo;
    track.classList.toggle('sola', n === 1);
    track.innerHTML = g.fotos.map((s, k) => `<figure class="mount visor-slide" style="--rot:${k % 2 ? 1.5 : -1.5}deg"><button class="visor-ver" data-k="${k}" aria-label="Agrandar foto ${k + 1} de ${n}"><span class="print"><img src="${esc(s)}" alt="${esc(g.titulo)}, foto ${k + 1} de ${n}"></span></button></figure>`).join('');
    v.classList.add('open'); document.body.style.overflow = 'hidden';
    track.scrollLeft = 0; upd(); v.querySelector('.visor-close').focus();
  };
  document.getElementById('galeria-list').addEventListener('click', e => {
    const f = e.target.closest('.foto'); if (f) open(gal[+f.dataset.i], f);
  });
  track.addEventListener('scroll', upd, { passive: true });
  track.addEventListener('click', e => { const b = e.target.closest('.visor-ver'); if (b) zOpen(+b.dataset.k); });
  zoom.querySelector('.zoom-close').onclick = zClose;
  zPrev.onclick = () => zShow(zi - 1);
  zNext.onclick = () => zShow(zi + 1);
  zoom.addEventListener('click', e => { if (e.target === zoom) zClose(); });
  addEventListener('resize', () => v.classList.contains('open') && upd());
  v.querySelector('.visor-close').onclick = close;
  prev.onclick = () => go(idx() - porVista());
  next.onclick = () => go(idx() + porVista());
  v.addEventListener('click', e => { if (e.target === v) close(); });
  addEventListener('keydown', e => {
    if (!v.classList.contains('open')) return;
    const z = !zoom.hidden;
    if (e.key === 'Escape') z ? zClose() : close();
    if (e.key === 'ArrowRight') z ? zShow(zi + 1) : go(idx() + porVista());
    if (e.key === 'ArrowLeft') z ? zShow(zi - 1) : go(idx() - porVista());
    if (e.key === 'Tab') { // mantiene el foco dentro del visor (o de la foto ampliada)
      const b = [...(z ? zoom : v).querySelectorAll('button:not([hidden]):not([disabled])')].filter(x => z || !zoom.contains(x));
      const i = b.indexOf(document.activeElement);
      e.preventDefault(); b[(i + (e.shiftKey ? -1 : 1) + b.length) % b.length].focus();
    }
  });
}

// Movimiento: los recortes aparecen al bajar y el cielo de la portada sigue al mouse.
const moverse = matchMedia('(prefers-reduced-motion: reduce)');
let obs;
function revelar() {
  if (moverse.matches || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('anim');
  obs = obs || new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visto'); obs.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.rv:not(.visto)').forEach(el => obs.observe(el));
}
revelar();
moverse.addEventListener('change', () => {
  if (moverse.matches) { document.documentElement.classList.remove('anim'); document.querySelectorAll('.rv').forEach(el => el.classList.add('visto')); }
});
hero.addEventListener('pointermove', e => {
  if (moverse.matches || e.pointerType !== 'mouse') return;
  const r = hero.getBoundingClientRect();
  hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3));
  hero.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3));
});
hero.addEventListener('pointerleave', () => { hero.style.setProperty('--mx', 0); hero.style.setProperty('--my', 0); });

// Portada: burbujas y música
{
// Burbujas que suben por toda la pantalla; al tocarlas se revientan.
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const cajaB = document.getElementById('burbujas');
function burbuja(inicial) {
  if (quieto.matches || document.hidden) return;
  const b = document.createElement('span');
  const t = Math.random() < .25 ? 90 + Math.random() * 70 : 18 + Math.random() * 46;
  const dur = 9 + Math.random() * 10;
  b.className = 'burbuja';
  b.style.cssText = `left:${Math.random() * 100}vw;width:${t}px;height:${t}px;animation-duration:${dur}s;` +
    (inicial ? `animation-delay:-${Math.random() * dur}s;` : '');
  b.innerHTML = `<i style="animation-duration:${1.6 + Math.random() * 2}s"></i>`;
  b.addEventListener('pointerdown', () => { b.classList.add('pop'); setTimeout(() => b.remove(), 260); });
  b.addEventListener('animationend', e => { if (e.animationName === 'sube') b.remove(); });
  cajaB.appendChild(b);
}
for (let i = 0; i < 14; i++) burbuja(true);
setInterval(() => { if (cajaB.children.length < 22) burbuja(false); }, 900);

// Música: los navegadores no dejan que suene sola, así que se enciende con el botón.
const btnM = document.getElementById('musica'), audio = document.getElementById('audio');
btnM.addEventListener('click', () => {
  if (audio.paused) { audio.volume = .6; audio.play(); btnM.setAttribute('aria-pressed', 'true'); btnM.querySelector('span').textContent = 'Pausar música'; }
  else { audio.pause(); btnM.setAttribute('aria-pressed', 'false'); btnM.querySelector('span').textContent = 'Poner música'; }
});
}
