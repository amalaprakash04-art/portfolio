/* ============================================================
   AMALA HARINI G — Portfolio JavaScript
   Handles: custom cursor, nav scroll, reveal animations,
   mobile menu, smooth interactions.
   ============================================================ */

// ── CUSTOM CURSOR ──────────────────────────────────────────
const cursor      = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');

let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

// Smooth trailing cursor
function animateTrail() {
  trailX += (mouseX - trailX) * 0.12;
  trailY += (mouseY - trailY) * 0.12;
  cursorTrail.style.left = trailX + 'px';
  cursorTrail.style.top  = trailY + 'px';
  requestAnimationFrame(animateTrail);
}
animateTrail();

// Scale cursor on hover of interactive elements
document.querySelectorAll('a, button, .exp-card, .skill-block, .ach-item').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width  = '20px';
    cursor.style.height = '20px';
    cursorTrail.style.width  = '60px';
    cursorTrail.style.height = '60px';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width  = '10px';
    cursor.style.height = '10px';
    cursorTrail.style.width  = '36px';
    cursorTrail.style.height = '36px';
  });
});

// Hide cursor when mouse leaves window
document.addEventListener('mouseleave', () => {
  cursor.style.opacity = '0';
  cursorTrail.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
  cursor.style.opacity = '1';
  cursorTrail.style.opacity = '1';
});


// ── NAVBAR SCROLL EFFECT ───────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });


// ── MOBILE MENU ────────────────────────────────────────────
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

hamburger.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('open', menuOpen);

  // Animate hamburger bars
  const spans = hamburger.querySelectorAll('span');
  if (menuOpen) {
    spans[0].style.transform = 'translateY(6.5px) rotate(45deg)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'translateY(-6.5px) rotate(-45deg)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity   = '1';
    spans[2].style.transform = '';
  }
});

// Close menu on link click
document.querySelectorAll('.mm-link').forEach(link => {
  link.addEventListener('click', () => {
    menuOpen = false;
    mobileMenu.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity   = '1';
    spans[2].style.transform = '';
  });
});


// ── SCROLL REVEAL ──────────────────────────────────────────
const revealEls = document.querySelectorAll('[data-reveal]');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children in the same parent
      const siblings = entry.target.parentElement
        ? [...entry.target.parentElement.querySelectorAll('[data-reveal]')]
        : [entry.target];
      const idx = siblings.indexOf(entry.target);

      setTimeout(() => {
        entry.target.classList.add('visible');
      }, idx * 80);

      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -60px 0px'
});

revealEls.forEach(el => observer.observe(el));


// ── SMOOTH SECTION SCROLL (offset for fixed nav) ──────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


// ── CARD TILT (subtle 3D on exp cards) ────────────────────
document.querySelectorAll('.exp-card, .skill-block').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const cx   = rect.left + rect.width  / 2;
    const cy   = rect.top  + rect.height / 2;
    const dx   = (e.clientX - cx) / (rect.width  / 2);
    const dy   = (e.clientY - cy) / (rect.height / 2);
    card.style.transform = `translateY(-4px) rotateX(${-dy * 4}deg) rotateY(${dx * 4}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});


// ── HERO NAME LETTER STAGGER ──────────────────────────────
// Animate each word in hero name on load
window.addEventListener('DOMContentLoaded', () => {
  const heroRevealEls = document.querySelectorAll('.hero [data-reveal]');
  heroRevealEls.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('visible');
    }, 300 + i * 180);
  });
});


// ── STAT NUMBER COUNT-UP ──────────────────────────────────
const statNums = document.querySelectorAll('.stat-num');
const statsSection = document.getElementById('about');

const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    statNums.forEach(el => {
      const target = el.textContent.trim();
      // Only animate numeric targets
      const num = parseInt(target);
      if (isNaN(num)) return;
      let current = 0;
      const duration = 1200;
      const step = duration / num;
      const timer = setInterval(() => {
        current++;
        el.textContent = current + (target.includes('+') ? '+' : '');
        if (current >= num) clearInterval(timer);
      }, step);
    });
    statsObserver.disconnect();
  }
}, { threshold: 0.5 });

if (statsSection) statsObserver.observe(statsSection);


// ── PARALLAX ON HERO BG SPOTLIGHTS ────────────────────────
const s1 = document.querySelector('.spotlight-1');
const s2 = document.querySelector('.spotlight-2');

window.addEventListener('mousemove', (e) => {
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;
  if (s1) s1.style.transform = `translate(${x * 30}px, ${y * 20}px)`;
  if (s2) s2.style.transform = `translate(${-x * 20}px, ${-y * 15}px)`;
}, { passive: true });
