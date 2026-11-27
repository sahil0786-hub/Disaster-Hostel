
const phone = '918794889312'; document.querySelectorAll('.room-enquiry').forEach(btn => { const room = btn.dataset.room; const msg = `Hello, I am interested in the ${room} room at Disasters Hostel. Please share availability.`; btn.href = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`; btn.target = '_blank'; btn.rel = 'noopener'; });
const menu = document.getElementById('menuBtn'), links = document.getElementById('navLinks'); menu.addEventListener('click', () => links.classList.toggle('open')); links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open'))); document.getElementById('year').textContent = new Date().getFullYear();
const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) } }), { threshold: .12 }); document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Gallery lightbox: click a photo, navigate with arrows or keyboard, close with Esc.
(() => {
  const galleryButtons = [...document.querySelectorAll('.moment')];
  const lightbox = document.getElementById('galleryLightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  if (!galleryButtons.length || !lightbox || !lightboxImage) return;
  let currentIndex = 0;
  const show = (index) => {
    currentIndex = (index + galleryButtons.length) % galleryButtons.length;
    lightboxImage.src = galleryButtons[currentIndex].dataset.full || galleryButtons[currentIndex].querySelector('img').src;
    lightboxImage.alt = galleryButtons[currentIndex].querySelector('img').alt || 'Hostel gallery image';
  };
  const open = (index) => { show(index); lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; };
  const close = () => { lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; };
  galleryButtons.forEach((button, index) => button.addEventListener('click', () => open(index)));
  document.getElementById('lightboxClose')?.addEventListener('click', close);
  document.getElementById('lightboxPrev')?.addEventListener('click', () => show(currentIndex - 1));
  document.getElementById('lightboxNext')?.addEventListener('click', () => show(currentIndex + 1));
  lightbox.addEventListener('click', event => { if (event.target === lightbox) close(); });
  document.addEventListener('keydown', event => {
    if (!lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') show(currentIndex - 1);
    if (event.key === 'ArrowRight') show(currentIndex + 1);
  });
})();
