/* =========================================================
   DULYMBA · Interacciones
   ========================================================= */
document.documentElement.classList.add('js');
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const reduceMotion = motionPreference.matches;
const heroVideo = $('.hero-media video');
if (heroVideo) {
  const syncHeroVideo = () => {
    if (motionPreference.matches) heroVideo.pause();
    else heroVideo.play().catch(() => {});
  };
  syncHeroVideo();
  motionPreference.addEventListener?.('change', syncHeroVideo);
}

/* ---------- Datos del portafolio (editar aquí para agregar proyectos reales) ---------- */
const CATS = { man: 'Mantenimiento', pro: 'Proyecto ejecutivo', sen: 'Señalamiento vial', con: 'Consultoría' };
const PROJECTS = [
  { c: 'man', img: 'p-fachada.jpg', w: 896, h: 1200, title: 'Rehabilitación de fachada en edificio habitacional',
    desc: 'Recuperación integral de fachada: reparación de aplanados, sellado de grietas y pintura con acabado de larga duración.',
    scope: ['Andamiaje y protección perimetral', 'Reparación de aplanados y resanes', 'Pintura vinílica y elastomérica'] },
  { c: 'pro', img: 'p-casa-render.jpg', w: 1264, h: 848, title: 'Proyecto ejecutivo de casa habitación',
    desc: 'Desarrollo completo de una vivienda de dos niveles: desde el anteproyecto hasta los planos constructivos y la visualización 3D.',
    scope: ['Planos arquitectónicos y constructivos', 'Instalaciones hidrosanitarias y eléctricas', 'Renders fotorrealistas'] },
  { c: 'sen', img: 'p-senal-horizontal.jpg', w: 1264, h: 848, title: 'Señalamiento horizontal en vialidad urbana',
    desc: 'Balizamiento nocturno de carriles para minimizar la afectación al tránsito, con pintura de alta reflectancia.',
    scope: ['Trazo y pintura de rayas', 'Dispositivos de protección de obra', 'Trabajo en horario nocturno'] },
  { c: 'sen', img: 'p-senal-vertical.jpg', w: 896, h: 1200, title: 'Instalación de señalamiento vertical carretero',
    desc: 'Suministro e instalación de señales informativas en carretera, con cimentación y estructura de soporte.',
    scope: ['Cimentación y postes galvanizados', 'Montaje de tableros', 'Cumplimiento de normativa vial'] },
  { c: 'man', img: 'p-impermeabilizacion.jpg', w: 896, h: 1200, title: 'Impermeabilización de azotea',
    desc: 'Preparación de superficie y aplicación de sistema impermeable para proteger el inmueble durante la temporada de lluvias.',
    scope: ['Limpieza y resane de superficie', 'Sellado de juntas y chaflanes', 'Sistema elastomérico con refuerzo'] },
  { c: 'sen', img: 'p-estacionamiento.jpg', w: 1264, h: 848, title: 'Balizamiento de estacionamiento corporativo',
    desc: 'Ordenamiento de cajones, flechas de circulación y pasos peatonales para un estacionamiento más seguro y eficiente.',
    scope: ['Diseño de circulaciones', 'Cajones, flechas y cruces peatonales', 'Señalética complementaria'] },
  { c: 'pro', img: 'p-interior.jpg', w: 1264, h: 848, title: 'Remodelación y visualización de interiores',
    desc: 'Rediseño de áreas sociales con propuesta de materiales, iluminación y mobiliario, presentada en visualización digital.',
    scope: ['Levantamiento y propuesta', 'Selección de acabados', 'Visualización arquitectónica digital'] },
  { c: 'con', img: 'p-consultoria.jpg', w: 1264, h: 848, title: 'Administración y control de obra',
    desc: 'Seguimiento puntual de avances, tiempos y costos, con reportes periódicos para el cliente.',
    scope: ['Programa de obra y ruta crítica', 'Control de estimaciones', 'Reportes de avance'] },
  { c: 'con', img: 'planos.jpg', w: 1264, h: 848, title: 'Control documental e integración de expedientes',
    desc: 'Organización y revisión de la documentación técnica del proyecto para entregas ordenadas y auditables.',
    scope: ['Revisión de planos y especificaciones', 'Integración de expediente técnico', 'Bitácora y cierre documental'] },
];

/* ---------- Galería ---------- */
const gallery = $('#gallery');
gallery.innerHTML = PROJECTS.map((p, i) => `
  <li class="g-item is-visible" data-c="${p.c}">
    <button class="g-btn" type="button" data-i="${i}" aria-label="Ver proyecto: ${p.title}">
      <img src="assets/img/${p.img}" alt="${p.title}" width="${p.w}" height="${p.h}" loading="lazy" decoding="async">
      <span class="g-cap"><span><small>${CATS[p.c]}</small><b>${p.title}</b></span><i class="ph ph-arrow-up-right" aria-hidden="true"></i></span>
    </button>
  </li>`).join('');

// contadores en filtros
$$('#filters button').forEach(b => {
  const f = b.dataset.f;
  b.querySelector('sup').textContent = f === 'all' ? PROJECTS.length : PROJECTS.filter(p => p.c === f).length;
});

let visible = PROJECTS.map((_, i) => i);
$$('#filters button').forEach(b => b.addEventListener('click', () => {
  if (b.classList.contains('on')) return;
  const f = b.dataset.f;
  const apply = () => {
    $$('#filters button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    visible = [];
    $$('.g-item').forEach((li, i) => {
      const show = f === 'all' || li.dataset.c === f;
      if (li.filterTimer) clearTimeout(li.filterTimer);
      if (show) {
        li.hidden = false;
        if (reduceMotion) li.classList.add('is-visible');
        else {
          li.classList.remove('is-visible');
          li.filterTimer = setTimeout(() => { li.classList.add('is-visible'); }, 20);
        }
        visible.push(i);
      } else {
        li.classList.remove('is-visible');
        li.filterTimer = setTimeout(() => { li.hidden = true; }, 200);
      }
    });
  };
  apply();
}));

/* ---------- Pausa accesible del marquee ---------- */
const marquee = $('.marquee'), marqueeTrack = $('.marquee-track'), marqueeToggle = $('.marquee-toggle');
function syncMarqueeMotion() {
  const reduced = motionPreference.matches;
  marqueeToggle.hidden = reduced;
  marqueeToggle.tabIndex = reduced ? -1 : 0;
  marqueeTrack.classList.toggle('user-paused', marqueeToggle.getAttribute('aria-pressed') === 'true');
}
marqueeToggle.addEventListener('click', () => {
  const paused = marqueeToggle.getAttribute('aria-pressed') !== 'true';
  marqueeToggle.setAttribute('aria-pressed', String(paused));
  marqueeToggle.textContent = paused ? 'Reanudar animación' : 'Pausar animación';
  syncMarqueeMotion();
});
motionPreference.addEventListener?.('change', syncMarqueeMotion);
syncMarqueeMotion();

/* ---------- Lightbox ---------- */
const lb = $('#lb'), lbImg = $('#lb-img');
let cur = 0, lastFocus = null;
function show(i, dir = 0) {
  cur = i;
  const p = PROJECTS[i];
  const set = () => {
    lbImg.src = `assets/img/${p.img}`;
    lbImg.alt = p.title;
    $('#lb-cat').textContent = CATS[p.c];
    $('#lb-title').textContent = p.title;
    $('#lb-desc').textContent = p.desc;
    $('#lb-scope').innerHTML = p.scope.map(s => `<li>${s}</li>`).join('');
    const pos = visible.indexOf(i);
    $('#lb-count').textContent = `${String(pos + 1).padStart(2, '0')} / ${String(visible.length).padStart(2, '0')}`;
    lbImg.classList.remove('swap');
  };
  if (dir && !reduceMotion) { lbImg.classList.add('swap'); setTimeout(set, 180); } else set();
}
function step(d) {
  const pos = visible.indexOf(cur);
  show(visible[(pos + d + visible.length) % visible.length], d);
}
gallery.addEventListener('click', e => {
  const btn = e.target.closest('.g-btn');
  if (!btn) return;
  lastFocus = btn;
  show(+btn.dataset.i);
  lb.showModal();
  document.body.style.overflow = 'hidden';
});
$('#lb-close').addEventListener('click', () => lb.close());
$('#lb-prev').addEventListener('click', () => step(-1));
$('#lb-next').addEventListener('click', () => step(1));
$('#lb-cta').addEventListener('click', () => {
  const p = PROJECTS[cur];
  const map = { man: 'Mantenimiento', pro: 'Proyecto ejecutivo', sen: 'Señalamiento vial', con: 'Consultoría' };
  const r = $(`input[name="servicio"][value="${map[p.c]}"]`); if (r) r.checked = true;
  const msg = $('#f-msg'); if (!msg.value) msg.value = `Me interesa un proyecto similar a: ${p.title}.`;
  lb.close();
});
lb.addEventListener('close', () => { document.body.style.overflow = ''; lastFocus && lastFocus.focus({ preventScroll: true }); });
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); }); // clic en el fondo
lb.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
});
// gestos táctiles
let tx = null;
lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', e => {
  if (tx === null) return;
  const dx = e.changedTouches[0].clientX - tx;
  if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  tx = null;
});

/* ---------- Header, progreso y menú ---------- */
const hd = $('#hd'), bar = $('#progress'), burger = $('#burger'), menu = $('#menu');
let lastY = scrollY, ticking = false;
function onScroll() {
  const y = scrollY;
  hd.classList.toggle('scrolled', y > 20);
  const menuOpen = menu.classList.contains('open');
  hd.classList.toggle('hide', !menuOpen && y > 400 && y > lastY + 4);
  if (y < lastY - 4) hd.classList.remove('hide');
  lastY = y;
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  updateSteps();
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });

function toggleMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}
burger.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
$$('#menu a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { toggleMenu(false); burger.focus(); } });
document.addEventListener('click', e => { if (menu.classList.contains('open') && !e.target.closest('.nav')) toggleMenu(false); });

// enlace activo según la sección visible
const links = $$('#menu a');
const spy = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
['nosotros', 'servicios', 'proyectos', 'proceso', 'clientes', 'faq', 'contacto'].forEach(id => { const s = document.getElementById(id); s && spy.observe(s); });

/* ---------- Banda de servicios → resalta la tarjeta ---------- */
$$('[data-jump]').forEach(a => a.addEventListener('click', e => {
  const card = document.getElementById('svc-' + a.dataset.jump);
  if (!card) return;
  e.preventDefault();
  card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  card.classList.remove('flash'); void card.offsetWidth; card.classList.add('flash', 'open');
}));
// en pantallas táctiles, tocar una tarjeta de servicio muestra su detalle
$$('.svc').forEach(s => s.addEventListener('click', () => s.classList.toggle('open')));

/* ---------- Revelado al hacer scroll ---------- */
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
}), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
// escalonado dentro de cada grupo
$$('.values, .svc-grid, .steps, .sector-cards, .faq-list, .info').forEach(g => $$('.rv', g).forEach((el, i) => el.style.setProperty('--d', `${i * 0.08}s`)));
$$('.rv').forEach(el => io.observe(el));

/* ---------- Proceso: línea de progreso ---------- */
const steps = $('#steps'), stepItems = $$('#steps li');
function updateSteps() {
  if (!steps) return;
  const r = steps.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (innerHeight * 0.7 - r.top) / (r.height + innerHeight * 0.1)));
  steps.style.setProperty('--p', p.toFixed(3));
  stepItems.forEach((li, i) => li.classList.toggle('lit', p >= (i / (stepItems.length - 1)) * 0.92 + 0.02));
}
updateSteps();

/* ---------- Contadores ---------- */
const facts = $('.facts');
if (facts) {
  const factsObserver = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    const values = $$('dd', facts).map(el => {
      const finalText = el.textContent.trim();
      el.setAttribute('aria-label', finalText);
      return { el, finalText };
    });
    factsObserver.unobserve(facts);
    if (motionPreference.matches) return;

    const duration = 1400;
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZÁÉÍÓÚÜÑ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyzáéíóúüñ';
    const randomCharacter = character => {
      if (/\d/.test(character)) return String(Math.floor(Math.random() * 10));
      if (/[A-ZÁÉÍÓÚÜÑ]/.test(character)) return uppercase[Math.floor(Math.random() * uppercase.length)];
      if (/[a-záéíóúüñ]/.test(character)) return lowercase[Math.floor(Math.random() * lowercase.length)];
      return character;
    };
    values.forEach(({ el, finalText }) => {
      let startTime = null;
      let previousTime = 0;
      const animate = now => {
        if (motionPreference.matches) {
          el.textContent = finalText;
          return;
        }
        if (startTime === null) startTime = now;
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const interval = 30 + progress * 120;
        if (elapsed - previousTime >= interval || progress === 1) {
          previousTime = elapsed;
          const settled = Math.floor(progress * finalText.length);
          el.textContent = [...finalText].map((character, index) => {
            if (/\s|[^\p{L}\d]/u.test(character) || index < settled) return character;
            return randomCharacter(character);
          }).join('');
        }
        if (progress < 1) requestAnimationFrame(animate);
        else el.textContent = finalText;
      };
      requestAnimationFrame(animate);
    });
  }), { threshold: .6 });
  factsObserver.observe(facts);
}

/* ---------- Formulario ---------- */
const form = $('#form');
const fields = ['#f-name', '#f-mail', '#f-tel', '#f-msg'].map(s => $(s));
function check(input) {
  let ok = input.checkValidity();
  if (input.id === 'f-tel') ok = ok && input.value.replace(/\D/g, '').length >= 10;
  input.closest('.field').classList.toggle('invalid', !ok);
  input.setAttribute('aria-invalid', !ok);
  return ok;
}
fields.forEach(f => {
  const err = f.closest('.field').querySelector('.err');
  if (err) { err.id = f.id + '-err'; f.setAttribute('aria-describedby', err.id); }
  f.addEventListener('blur', () => { if (f.value) check(f); });
  f.addEventListener('input', () => { if (f.closest('.field').classList.contains('invalid')) check(f); });
});
function collect() {
  const bad = fields.filter(f => !check(f));
  if (bad.length) { bad[0].focus(); return null; }
  const d = new FormData(form);
  return {
    servicio: d.get('servicio'),
    body: `Nombre: ${d.get('nombre')}\n${d.get('empresa') ? 'Empresa: ' + d.get('empresa') + '\n' : ''}Correo: ${d.get('correo')}\nTeléfono: ${d.get('telefono')}\nServicio: ${d.get('servicio')}\n\n${d.get('mensaje')}`
  };
}
function done() { const ok = $('#form-ok'); ok.hidden = false; setTimeout(() => ok.hidden = true, 8000); }
form.addEventListener('submit', e => {
  e.preventDefault();
  const r = collect(); if (!r) return;
  done();
  location.href = `mailto:dulymba@hotmail.com?subject=${encodeURIComponent('Solicitud de cotización · ' + r.servicio)}&body=${encodeURIComponent(r.body)}`;
});
$('#send-wa').addEventListener('click', () => {
  const r = collect(); if (!r) return;
  done();
  window.open(`https://wa.me/525539178887?text=${encodeURIComponent('Hola, me gustaría solicitar una cotización.\n\n' + r.body)}`, '_blank', 'noopener');
});

$('#yr').textContent = new Date().getFullYear();
