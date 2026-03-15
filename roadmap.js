/* ─── PHASE SWITCHING ────────────────────────────────────────────────────────── */
function switchPhase(phaseId) {
  document.querySelectorAll('.mod-page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('phase-' + phaseId);
  if (target) {
    target.classList.add('active');
    document.getElementById('phaseMain').scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll('.mod-nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.phase === phaseId);
  });
}

// Sidebar nav clicks
document.querySelectorAll('.mod-nav-item').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    switchPhase(item.dataset.phase);
  });
});

// Load from URL hash
const hash = window.location.hash.replace('#', '');
if (hash) switchPhase(hash);
window.addEventListener('hashchange', () => {
  const h = window.location.hash.replace('#', '');
  if (h) switchPhase(h);
});

/* ─── SCROLL ANIMATIONS ──────────────────────────────────────────────────────── */
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.06 });

document.querySelectorAll(
  '.td-step, .info-card, .vdb-card, .apg-card, .fd-feat, .metric-card, ' +
  '.pb-phase, .ls-week, .cp-step, .bf-step, .cd-strategy, .pl-level'
).forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(18px)';
  el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
  obs.observe(el);
});
