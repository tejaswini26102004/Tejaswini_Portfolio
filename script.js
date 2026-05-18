const hamburger    = document.getElementById('hamburger');
const mobileMenu   = document.getElementById('mobileMenu');
const menuOverlay  = document.getElementById('menuOverlay');
const menuCloseBtn = document.getElementById('menuCloseBtn');

function openMobile() {
  hamburger.classList.add('open');
  mobileMenu.classList.add('open');
  menuOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMobile() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  menuOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  mobileMenu.classList.contains('open') ? closeMobile() : openMobile();
});

menuCloseBtn.addEventListener('click', closeMobile);
menuOverlay.addEventListener('click', closeMobile);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

document.querySelectorAll('#hero .fade-up').forEach(el => {
  setTimeout(() => el.classList.add('visible'), 100);
});

const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

const isDesktop = () => window.innerWidth > 700;

const heroBgText  = document.querySelector('.hero-bg-text');
const polaroids   = document.querySelector('.polaroid-stack');
const allSections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  if (!isDesktop()) return;

  const scrollY = window.scrollY;

  if (heroBgText) {
    heroBgText.style.transform = `translateX(-50%) translateY(${scrollY * 0.18}px)`;
  }

  if (polaroids) {
    polaroids.style.transform = `translateY(${scrollY * 0.10}px)`;
  }

  allSections.forEach((section, i) => {
    const direction = i % 2 === 0 ? 1 : -1;
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const offset = (rect.top / window.innerHeight) * 10 * direction;
      section.querySelectorAll('.card, .leadership-card, .project-card').forEach(card => {
        card.style.transform = `translateY(${offset * 0.4}px)`;
      });
    }
  });
}, { passive: true });

function addRipple(e) {
  const card = e.currentTarget;

  const old = card.querySelector('.ripple');
  if (old) old.remove();

  const ripple = document.createElement('span');
  ripple.classList.add('ripple');

  const rect = card.getBoundingClientRect();
  const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
  const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;

  Object.assign(ripple.style, {
    position:      'absolute',
    width:         '8px',
    height:        '8px',
    borderRadius:  '50%',
    background:    'rgba(255,143,171,0.35)',
    left:          x + 'px',
    top:           y + 'px',
    transform:     'translate(-50%, -50%) scale(0)',
    pointerEvents: 'none',
    animation:     'rippleOut 0.55s ease forwards',
  });

  card.style.position = 'relative';
  card.style.overflow  = 'hidden';
  card.appendChild(ripple);

  setTimeout(() => ripple.remove(), 600);
}

document.querySelectorAll('.card, .leadership-card, .project-card, .workshop-card')
  .forEach(card => {
    card.addEventListener('mousedown', addRipple);
    card.addEventListener('touchstart', addRipple, { passive: true });
  });

const style = document.createElement('style');
style.textContent = `
  @keyframes rippleOut {
    to { transform: translate(-50%, -50%) scale(28); opacity: 0; }
  }
`;
document.head.appendChild(style);

const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 300);
}, { passive: true });
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});