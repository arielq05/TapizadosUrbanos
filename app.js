// ======= Config fácil de editar =======
const CONFIG = {
  businessName: "Tapizados Urbanos",
  tagline: "50 años de experiencia en sillones y retapizados",
  phoneNice: "+54 9 11 5803-6556",
  whatsappDigits: "5491158036556",
  email: "ariel.quispe2005@gmail.com",
  address: "Ciudadela, Buenos Aires, Argentina",
  instagram: "", // pegalo cuando lo tengas
  formspreeId: "", // 👉 Pegá acá tu ID de Formspree (p. ej. f/abcd1234). Si queda vacío, se oculta el botón.
  currency: "ARS",
  area: "AMBA (Área Metropolitana de Buenos Aires)",
  hours: [
    ["Lun–Vie", "9:00–19:00"],
    ["Sábado", "9:00–13:00"],
    ["Domingo", "Cerrado"]
  ]
};

// ======= Helpers =======
const $ = s => document.querySelector(s);
const esc = s => encodeURIComponent(s);
const waLink = (text) => `https://wa.me/${CONFIG.whatsappDigits}?text=${esc(text)}`;
const mailLink = (subject, body) => `mailto:${CONFIG.email}?subject=${esc(subject)}&body=${esc(body)}`;
const formatCurrency = (n) => new Intl.NumberFormat('es-AR', { style: 'currency', currency: CONFIG.currency || 'ARS', maximumFractionDigits: 0 }).format(n);

// ======= Populate branding & contact =======
function hydrate() {
  $("#bizName").textContent = CONFIG.businessName;
  $("#bizName2").textContent = CONFIG.businessName;
  $("#bizTag").textContent = CONFIG.tagline;
  $("#zone").textContent = CONFIG.area;
  $("#year").textContent = new Date().getFullYear();

  // CTA links
  const prefill = `Hola, quiero un presupuesto. Nombre: ____. Barrio: ____. Servicio: ____. Detalle: ____.`;
  $("#ctaTop").href = $("#ctaHero").href = $("#floatingWa").href = waLink(prefill);
  $("#btnEnviarFotos").href = waLink("Te envío fotos para cotizar.");

  // Contact
  const phoneA = $("#contactPhone");
  phoneA.textContent = CONFIG.phoneNice || "—";
  phoneA.href = CONFIG.whatsappDigits ? waLink("Hola") : "#";

  const mailA = $("#contactEmail");
  mailA.textContent = CONFIG.email || "—";
  mailA.href = CONFIG.email ? `mailto:${CONFIG.email}` : "#";

  // Hours
  $("#hours").textContent = CONFIG.hours.map(h => `${h[0]} ${h[1]}`).join(" · ");

  // Map
  const q = esc(CONFIG.address || "Buenos Aires, Argentina");
  $("#mapEmbed").src = `https://www.google.com/maps?q=${q}&output=embed`;

  // Menu on mobile
  $("#hamb").addEventListener('click', () => $("#menu").classList.toggle('show'));
  document.querySelectorAll('.menu a').forEach(a => a.addEventListener('click', () => $("#menu").classList.remove('show')));
}

// ======= Gallery placeholders -> give subtle pattern =======
function pattern(i) {
  const c1 = ["#162031", "#17253b", "#142237"][i%3];
  const c2 = ["#0f1726", "#101b2e", "#0e1624"][i%3];
  return `linear-gradient(135deg, ${c1}, ${c2})`;
}
function initGallery() {
  const items = document.querySelectorAll('.ph');
  items.forEach((el, i) => {
    el.style.backgroundImage = pattern(i);
    const src = el.dataset.src;
    const open = () => {
      const lb = $("#lightbox");
      const img = $("#lbImg");
      if (src) { img.src = src; } else {
        const ph = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='900'><rect width='100%' height='100%' fill='%230f1726'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='white' font-family='Arial' font-size='48'>Foto del trabajo</text></svg>`)} `;
        img.src = ph;
      }
      lb.showModal();
    };
    el.addEventListener('click', open);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') open(); });
  });
  $("#lbClose").addEventListener('click', () => $("#lightbox").close());
}

// ======= Before/After slider =======
function initBeforeAfter() {
  const ba = document.querySelector('.ba');
  if (!ba) return;
  const before = ba.querySelector('.before');
  const divider = ba.querySelector('.divider');
  const range = ba.querySelector('input[type=range]');
  const update = () => {
    const v = range.value;
    before.style.clipPath = `inset(0 ${100 - v}% 0 0)`;
    divider.style.left = `${v}%`;
  };
  range.addEventListener('input', update);
  update();
}

// ======= Testimonials slider =======
function initSlider() {
  const slides = $("#slides");
  const dots = $("#dots");
  const count = slides.children.length;
  let i = 0; let timer;
  const set = (n) => {
    i = (n + count) % count;
    slides.style.transform = `translateX(-${i*100}%)`;
    [...dots.children].forEach((d, k) => d.classList.toggle('active', k===i));
  };
  for (let k=0;k<count;k++) {
    const d = document.createElement('div'); d.className = 'dot'; d.addEventListener('click', () => { set(k); reset(); }); dots.appendChild(d);
  }
  set(0);
  const tick = () => { set(i+1); };
  const reset = () => { clearInterval(timer); timer = setInterval(tick, 4800); };
  reset();
}

// ======= Catalog =======
const PRODUCTS = [
  { id: 'sofa2', name: 'Sofá 2 cuerpos', priceFrom: 250000, badge: 'Hecho a medida', img: '', desc: 'Sillón cómodo para 2 personas. Estructura reforzada, espumas de alta densidad.' },
  { id: 'sofa3', name: 'Sofá 3 cuerpos', priceFrom: 330000, badge: 'Más vendido', img: '', desc: 'Ideal living familiar. Retapizado o fabricación a medida según espacio.' },
  { id: 'rinconero', name: 'Rinconero en L', priceFrom: 520000, badge: 'A medida', img: '', desc: 'Diseño en L para optimizar esquinas. Módulos personalizables.' },
  { id: 'butaca', name: 'Butaca individual', priceFrom: 160000, badge: '', img: '', desc: 'Perfecta para lectura o dormitorio. Opciones con apoyabrazos.' },
  { id: 'chester', name: 'Chesterfield', priceFrom: 780000, badge: 'Premium', img: '', desc: 'Clásico capitoné. Trabajo artesanal en botones y costuras.' },
  { id: 'puff', name: 'Puff/banqueta', priceFrom: 90000, badge: '', img: '', desc: 'Complemento versátil. Varias medidas y tapizados.' }
];
function renderCatalog(list = PRODUCTS) {
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  grid.innerHTML = '';
  list.forEach(p => {
    const card = document.createElement('article');
    card.className = 'product-card';
    const thumb = document.createElement('div'); thumb.className = 'thumb'; thumb.style.background = 'linear-gradient(135deg,#162031,#0f1726)';
    if (p.img) thumb.style.backgroundImage = `url(${p.img})`;
    const body = document.createElement('div'); body.className = 'body';
    const h4 = document.createElement('h4'); h4.textContent = p.name; body.appendChild(h4);
    if (p.badge) { const b = document.createElement('span'); b.className = 'badge'; b.textContent = p.badge; body.appendChild(b); }
    const price = document.createElement('div'); price.className = 'price'; price.textContent = `Desde ${formatCurrency(p.priceFrom)}`; body.appendChild(price);
    const btn = document.createElement('button'); btn.className = 'btn secondary'; btn.textContent = 'Ver detalles'; btn.addEventListener('click', () => openProduct(p)); body.appendChild(btn);
    card.appendChild(thumb); card.appendChild(body); grid.appendChild(card);
  });
}
function openProduct(p) {
  const m = document.getElementById('prodModal');
  document.getElementById('pmTitle').textContent = p.name;
  const badge = document.getElementById('pmBadge');
  badge.textContent = p.badge || ''; badge.style.display = p.badge ? 'inline-block' : 'none';
  document.getElementById('pmDesc').textContent = p.desc || '';
  document.getElementById('pmPrice').textContent = `Desde ${formatCurrency(p.priceFrom)}`;
  const img = document.getElementById('pmImg');
  img.style.background = p.img ? `center/cover no-repeat url(${p.img})` : 'linear-gradient(135deg,#162031,#0f1726)';
  const waText = `Hola, quiero consultar por ${p.name}. ¿Me pasan un presupuesto?`;
  document.getElementById('pmWa').href = waLink(waText);
  m.showModal();
  document.getElementById('pmClose').onclick = () => m.close();
}
function initCatalog() {
  renderCatalog();
  const s = document.getElementById('searchProd');
  if (s) s.addEventListener('input', () => {
    const q = s.value.toLowerCase();
    const filtered = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || (p.desc||'').toLowerCase().includes(q));
    renderCatalog(filtered);
  });
}

// ======= Form actions =======
function initForm() {
  const f = $("#budgetForm");
  const msg = $("#formMsg");
  const btnForm = $("#sendForm");
  if (!f) return;
  if (!CONFIG.formspreeId && btnForm) btnForm.style.display = 'none';
  const getData = () => ({
    name: f.name.value.trim(),
    phone: f.phone.value.trim(),
    service: f.service.value,
    detail: f.message.value.trim()
  });
  const validate = (d) => {
    if (!d.name || !d.phone || !d.service) return "Por favor, completá nombre, teléfono y servicio.";
    return "";
  };
  const buildBody = (d) => `Solicitud de presupuesto\n\nNombre: ${d.name}\nTel: ${d.phone}\nServicio: ${d.service}\nDetalle: ${d.detail || '-'}\n\nZona: ${CONFIG.area}`;

  $("#sendWa").addEventListener('click', () => {
    const d = getData(); const err = validate(d);
    if (err) { msg.textContent = err; msg.style.color = 'var(--danger)'; return; }
    const text = `Hola, quiero un presupuesto.%0A%0A${encodeURIComponent(buildBody(d)).replace(/%20/g,' ')}`;
    window.open(`https://wa.me/${CONFIG.whatsappDigits}?text=${text}`, '_blank');
    msg.textContent = 'Abrimos WhatsApp en una nueva pestaña. Adjuntá fotos allí.'; msg.style.color = 'var(--muted)';
  });

  $("#sendMail").addEventListener('click', () => {
    const d = getData(); const err = validate(d);
    if (err) { msg.textContent = err; msg.style.color = 'var(--danger)'; return; }
    if (!CONFIG.email) { msg.textContent = 'No hay email configurado. Usá WhatsApp.'; msg.style.color = 'var(--danger)'; return; }
    const subject = `Presupuesto — ${d.service} — ${d.name}`;
    const body = buildBody(d);
    window.location.href = mailLink(subject, body);
  });

  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const d = getData(); const err = validate(d);
    if (err) { msg.textContent = err; msg.style.color = 'var(--danger)'; return; }
    if (!CONFIG.formspreeId) { msg.textContent = 'Para enviar por formulario, configurá CONFIG.formspreeId.'; msg.style.color = 'var(--danger)'; return; }
    try {
      const fd = new FormData();
      fd.append('Nombre', d.name);
      fd.append('Teléfono', d.phone);
      fd.append('Servicio', d.service);
      fd.append('Detalle', d.detail || '-');
      fd.append('_subject', `Presupuesto — ${d.service} — ${d.name}`);
      const res = await fetch(`https://formspree.io/f/${CONFIG.formspreeId}`, { method: 'POST', body: fd, headers: { 'Accept': 'application/json' } });
      if (res.ok) { msg.textContent = '¡Listo! Te respondemos en el día.'; msg.style.color = 'var(--ok)'; f.reset(); }
      else { msg.textContent = 'No pudimos enviar. Probá WhatsApp o Email.'; msg.style.color = 'var(--danger)'; }
    } catch (err) {
      msg.textContent = 'Error de conexión. Probá WhatsApp o Email.'; msg.style.color = 'var(--danger)';
    }
  });
}

// ======= Smooth scroll for anchor links =======
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return; const id = a.getAttribute('href'); if (id.length <= 1) return;
  const el = document.querySelector(id);
  if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
});

// ======= Init all =======
window.addEventListener('DOMContentLoaded', () => {
  hydrate();
  initGallery();
  initBeforeAfter();
  initSlider();
  initCatalog();
  initForm();
});
