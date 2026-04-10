// ==========================================
// STACKLY - app.js
// ==========================================

// ---- SPLASH SCREEN ----
(function () {
  const splash = document.getElementById('splash');
  if (!splash) return;
  setTimeout(() => {
    splash.classList.add('hide');
    setTimeout(() => splash.remove(), 700);
  }, 2400);
})();

// ---- LOGO REFRESH (with splash) ----
function bindLogoRefresh(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('click', function (e) {
    e.preventDefault();
    showSplashThenReload();
  });
}
function showSplashThenReload() {
  const s = document.createElement('div');
  s.id = 'splash';
  s.innerHTML = `<div class="splash-inner">
    <div class="splash-logo"><span class="logo-s">S</span><span class="logo-rest">tackly</span></div>
    <p class="splash-tagline">Initializing Stackly<span class="dots"><span>.</span><span>.</span><span>.</span></span></p>
    <div class="splash-bar"><div class="splash-fill"></div></div>
  </div>`;
  document.body.appendChild(s);
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 2200);
}
bindLogoRefresh('logo-link');
bindLogoRefresh('footer-logo-link');

// ---- HEADER SCROLL ----
(function () {
  const header = document.getElementById('main-header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  });
})();

// ---- HAMBURGER MENU ----
(function () {
  const btn = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  if (!btn || !mobileNav) return;
  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });
  // Close on nav link click
  mobileNav.querySelectorAll('.nav-btn').forEach(link => {
    link.addEventListener('click', () => {
      btn.classList.remove('open');
      mobileNav.classList.remove('open');
    });
  });
})();

// ---- ACTIVE NAV ON SCROLL ----
(function () {
  const sections = document.querySelectorAll('section[id]');
  const navBtns = document.querySelectorAll('.nav-btn[data-section]');
  if (!sections.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navBtns.forEach(btn => {
          btn.classList.toggle('active', btn.dataset.section === id);
        });
      }
    });
  }, { threshold: 0.35, rootMargin: '-80px 0px -20% 0px' });
  sections.forEach(s => observer.observe(s));
})();

// ---- 404 REDIRECT ----
function goTo404() {
  window.location.href = '404.html';
}

// ---- BROWSER HISTORY (hash-based nav) ----
(function () {
  const allNavBtns = document.querySelectorAll('.nav-btn[data-section]');
  allNavBtns.forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      const sec = this.dataset.section;
      const target = document.getElementById(sec);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        history.pushState({ section: sec }, '', '#' + sec);
      }
    });
  });

  // Handle popstate (back/forward arrows)
  window.addEventListener('popstate', (e) => {
    const hash = window.location.hash.replace('#', '');
    const target = hash ? document.getElementById(hash) : null;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  // Initial hash handling
  if (window.location.hash) {
    const id = window.location.hash.replace('#', '');
    const el = document.getElementById(id);
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 600);
  }
})();