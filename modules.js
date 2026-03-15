/* ─── MODULE SWITCHING ───────────────────────────────────────────────────────── */
function switchModule(modId) {
  // Update pages
  document.querySelectorAll('.mod-page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('mod-' + modId);
  if (target) {
    target.classList.add('active');
    document.getElementById('modMain').scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Update sidebar
  document.querySelectorAll('.mod-nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.mod === modId);
  });
}

// Sidebar clicks
document.querySelectorAll('.mod-nav-item').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    switchModule(item.dataset.mod);
  });
});

// Check URL hash on load
const hash = window.location.hash.replace('#', '');
if (hash) switchModule(hash);

// Handle hash from main page links
window.addEventListener('hashchange', () => {
  const h = window.location.hash.replace('#', '');
  if (h) switchModule(h);
});

/* ─── ANIMATE BARS ON VISIBILITY ────────────────────────────────────────────── */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.animationPlayState = 'running';
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.prob-fill, .market-bar').forEach(el => {
  el.style.animationPlayState = 'paused';
  io.observe(el);
});

/* ─── SCROLL ANIMATE ─────────────────────────────────────────────────────────── */
const fadeObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
      fadeObs.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.info-card, .pat-card, .pipe-step, .rl-step, .asm-service').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
  fadeObs.observe(el);
});
