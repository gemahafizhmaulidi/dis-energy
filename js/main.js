// DIS ENERGY CNG — main.js

// mobile menu
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
if (burger && menu) {
  burger.addEventListener('click', () => menu.classList.toggle('open'));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
}

// navbar shadow
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar && navbar.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

// reveal on scroll
const revealEls = [...document.querySelectorAll('.reveal')];
function checkReveal() {
  const vh = window.innerHeight;
  revealEls.forEach(el => {
    if (el.classList.contains('in')) return;
    const r = el.getBoundingClientRect();
    if (r.top < vh - 40 && r.bottom > 0) el.classList.add('in');
  });
}
['scroll', 'resize', 'load'].forEach(ev => window.addEventListener(ev, checkReveal, { passive: true }));
checkReveal();

// gallery lightbox
const lightbox = document.getElementById('lightbox');
if (lightbox) {
  const lbImg = lightbox.querySelector('img');
  document.querySelectorAll('.g-item img').forEach(img => {
    img.parentElement.addEventListener('click', () => {
      lbImg.src = img.src;
      lightbox.classList.add('open');
    });
  });
  lightbox.addEventListener('click', () => lightbox.classList.remove('open'));
}

// contact form -> WhatsApp
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const msg = `Halo DIS Energy CNG, saya ${d.get('nama')} dari ${d.get('perusahaan') || '-'}.%0A` +
      `Kebutuhan: ${d.get('kebutuhan')}%0A` +
      `Pesan: ${d.get('pesan')}%0A` +
      `Kontak: ${d.get('telepon')}`;
    window.open(`https://wa.me/6281281210809?text=${msg}`, '_blank');
  });
}

// footer year
const yr = document.getElementById('year');
if (yr) yr.textContent = new Date().getFullYear();
