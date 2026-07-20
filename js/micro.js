// ============================================================
// LENSCRAFT STUDIO — MICRO-INTERACTIONS ENGINE
// Ripple system, scroll reveals, magnetic hover, stepper bounce,
// CTA pulse, calendar ripple, confetti upgrade, and more.
// ============================================================

const micro = {

  // ── INIT ────────────────────────────────────────────────────
  init: function() {
    this.initRippleButtons();
    this.initScrollReveal();
    this.initMagneticCards();
    this.initCalendarRipple();
    this.initStepperBounce();
    this.initCTAPulse();
    this.initToastEnhanced();
    this.initImageParallax();
    this.initNavTabIndicator();
    this.watchForScreenChanges();
    this.upgradeConfetti();
  },

  // ── RIPPLE SYSTEM ───────────────────────────────────────────
  // Adds a physical water-ripple effect on button/card clicks
  initRippleButtons: function() {
    document.body.addEventListener('pointerdown', (e) => {
      const el = e.target.closest('.btn, .ripple, .chip, .nav-tab');
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Compute max distance for ripple size
      const maxR = Math.max(
        Math.hypot(x, y),
        Math.hypot(x - rect.width, y),
        Math.hypot(x, y - rect.height),
        Math.hypot(x - rect.width, y - rect.height)
      );

      const ripple = document.createElement('span');
      const size = maxR * 2;
      const half = size / 2;

      Object.assign(ripple.style, {
        position: 'absolute',
        left: `${x - half}px`,
        top: `${y - half}px`,
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        background: el.classList.contains('btn-primary')
          ? 'rgba(255,255,255,0.18)'
          : 'rgba(201,168,76,0.15)',
        pointerEvents: 'none',
        transform: 'scale(0)',
        opacity: '0.6',
        transition: 'transform 500ms cubic-bezier(0.22,1,0.36,1), opacity 500ms ease',
        zIndex: '999',
      });

      // Ensure el is positioned
      const pos = getComputedStyle(el).position;
      if (pos === 'static') el.style.position = 'relative';
      el.style.overflow = 'hidden';

      el.appendChild(ripple);
      // Trigger reflow
      void ripple.offsetWidth;
      ripple.style.transform = 'scale(1)';
      ripple.style.opacity = '0';

      ripple.addEventListener('transitionend', () => ripple.remove(), { once: true });
    });
  },

  // ── SCROLL REVEAL ───────────────────────────────────────────
  // IntersectionObserver that adds `.visible` to `.reveal` elements
  initScrollReveal: function() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -30px 0px'
    });

    // Observe existing reveal elements
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Re-observe when DOM changes (new screens render)
    this._revealObserver = observer;
  },

  // Re-observe after screen renders
  observeNewRevealElements: function() {
    if (!this._revealObserver) return;
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
      this._revealObserver.observe(el);
    });
  },

  // ── MAGNETIC CARD HOVER ──────────────────────────────────────
  // Subtle 3D tilt on card hover
  initMagneticCards: function() {
    const applyMagnetic = (selector, intensity = 6) => {
      document.querySelectorAll(selector).forEach(card => {
        if (card._hasMagnetic) return;
        card._hasMagnetic = true;

        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const rx = ((e.clientY - cy) / (rect.height / 2)) * -intensity;
          const ry = ((e.clientX - cx) / (rect.width / 2)) * intensity;

          card.style.transform =
            `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
          card.style.transition = 'transform 80ms ease';
          card.style.boxShadow = `${ry * 0.5}px ${rx * -0.5}px 30px rgba(0,0,0,0.5), 0 0 0 1px rgba(201,168,76,0.12)`;
        });

        card.addEventListener('mouseleave', () => {
          card.style.transition = 'transform 500ms cubic-bezier(0.22,1,0.36,1), box-shadow 500ms ease';
          card.style.transform = '';
          card.style.boxShadow = '';
        });
      });
    };

    // Apply to service/package cards on desktop only (avoids mobile weirdness)
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (!isMobile) {
      applyMagnetic('.services-editorial-card', 4);
      applyMagnetic('.package-card-h', 5);
      applyMagnetic('.photographer-card', 4);
    }
  },

  // ── CALENDAR RIPPLE ──────────────────────────────────────────
  initCalendarRipple: function() {
    document.addEventListener('click', (e) => {
      const day = e.target.closest('.cal-day.available');
      if (!day) return;

      day.classList.add('rippling');
      setTimeout(() => day.classList.remove('rippling'), 450);
    });
  },

  // ── STEPPER BOUNCE ───────────────────────────────────────────
  initStepperBounce: function() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.stepper-btn');
      if (!btn) return;

      // Animate the value display
      const stepper = btn.closest('.stepper');
      if (!stepper) return;
      const valEl = stepper.querySelector('.stepper-val');
      if (!valEl) return;

      valEl.classList.remove('popping');
      void valEl.offsetWidth; // reflow
      valEl.classList.add('popping');
      valEl.addEventListener('animationend', () => valEl.classList.remove('popping'), { once: true });
    });
  },

  // ── CTA PULSE ────────────────────────────────────────────────
  // Adds a pulsing glow to bottom-bar continue buttons when enabled
  initCTAPulse: function() {
    const ctaBtns = [
      'ph-btn-continue',
      'dt-btn-continue',
      'addons-btn-continue',
      'bs-btn-continue',
      'pay-btn-confirm',
      'pkg-btn-continue',
    ];

    // Watch each button — add pulse class when enabled
    const watch = () => {
      ctaBtns.forEach(id => {
        const btn = document.getElementById(id);
        if (!btn) return;

        if (!btn.disabled) {
          btn.classList.add('cta-ready');
        } else {
          btn.classList.remove('cta-ready');
        }
      });
    };

    // Observe mutations
    const observer = new MutationObserver(watch);
    observer.observe(document.body, {
      attributes: true,
      subtree: true,
      attributeFilter: ['disabled'],
    });

    watch();
  },

  // ── ENHANCED TOAST ───────────────────────────────────────────
  // Patches the toast container to position at right on desktop
  initToastEnhanced: function() {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    if (isDesktop) {
      Object.assign(container.style, {
        top: '24px',
        left: 'auto',
        right: '24px',
        maxWidth: '380px',
      });
    }
  },

  // ── IMAGE PARALLAX ───────────────────────────────────────────
  // Subtle parallax on the home hero image on mouse move
  initImageParallax: function() {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile) return;

    document.addEventListener('mousemove', (e) => {
      const heroImg = document.querySelector('#screen-home.active .home-hero-img');
      if (!heroImg) return;

      const mx = (e.clientX / window.innerWidth - 0.5) * 6;
      const my = (e.clientY / window.innerHeight - 0.5) * 4;

      heroImg.style.transform = `scale(1.06) translate(${mx}px, ${my}px)`;
      heroImg.style.transition = 'transform 600ms cubic-bezier(0.22,1,0.36,1)';
    });
  },

  // ── NAV TAB ACTIVE INDICATOR ────────────────────────────────
  // Animated sliding pill/dot indicator for desktop side-nav
  initNavTabIndicator: function() {
    const nav = document.getElementById('bottom-nav');
    if (!nav) return;

    const tabs = nav.querySelectorAll('.nav-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Bounce the icon
        const icon = tab.querySelector('.nav-icon');
        if (icon) {
          icon.style.transform = 'scale(0.85) translateY(2px)';
          setTimeout(() => { icon.style.transform = ''; }, 120);
        }
      });
    });
  },

  // ── WATCH FOR SCREEN CHANGES ────────────────────────────────
  // Re-apply magnetic and observe new reveal elements when screens mount
  watchForScreenChanges: function() {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;

    const screenObserver = new MutationObserver((mutations) => {
      let hasRelevantChange = false;
      mutations.forEach(m => {
        if (m.type === 'attributes' && m.attributeName === 'class') {
          hasRelevantChange = true;
        }
      });
      if (!hasRelevantChange) return;

      // Re-apply magnetic to newly rendered cards
      if (!isMobile) {
        setTimeout(() => {
          this.initMagneticCards();
        }, 200);
      }

      // Re-observe scroll reveal elements
      setTimeout(() => this.observeNewRevealElements(), 100);
    });

    screenObserver.observe(document.getElementById('screen-stack') || document.body, {
      attributes: true,
      subtree: true,
      attributeFilter: ['class'],
    });
  },

  // ── CONFETTI UPGRADE ─────────────────────────────────────────
  // Patches the confetti generator to use CSS custom properties for
  // randomized spin directions and better physics
  upgradeConfetti: function() {
    // Patch the confirmation screen confetti
    const origConfirmOnEnter = screens['confirmation'] && screens['confirmation'].onEnter;
    if (!origConfirmOnEnter) return;

    screens['confirmation'].onEnter = function() {
      // Call the original
      origConfirmOnEnter.call(this);

      // Enhance confetti pieces
      const container = document.getElementById('confetti-container');
      if (!container) return;

      // Clear and re-create with more variety
      container.innerHTML = '';
      const colors = ['#C9A84C', '#F7EAC8', '#4CAF7D', '#5BA8E0', '#EDD68A', '#fff', '#A88730'];
      const shapes = ['2px', '4px', 'var(--r-full)'];

      for (let i = 0; i < 60; i++) {
        const conf = document.createElement('div');
        conf.className = 'confetti-piece';

        const spinDir = Math.random() > 0.5 ? 1 : -1;
        const spinDeg = (360 + Math.random() * 360) * spinDir;

        Object.assign(conf.style, {
          left: `${10 + Math.random() * 80}%`,
          top: `${-5 + Math.random() * 10}%`,
          background: colors[Math.floor(Math.random() * colors.length)],
          width: `${4 + Math.random() * 6}px`,
          height: `${4 + Math.random() * 10}px`,
          borderRadius: shapes[Math.floor(Math.random() * shapes.length)],
          '--dur': `${0.9 + Math.random() * 0.8}s`,
          '--delay': `${Math.random() * 0.4}s`,
          '--spin': `${spinDeg}deg`,
        });

        container.appendChild(conf);
      }
    };
  },

  // ── QUICK UTILITIES ──────────────────────────────────────────

  // Add a visual "pop" to an element (one-shot attention)
  pop: function(el) {
    if (!el) return;
    el.style.transform = 'scale(1.06)';
    el.style.transition = 'transform 200ms cubic-bezier(0.34,1.56,0.64,1)';
    setTimeout(() => {
      el.style.transform = '';
      el.style.transition = '';
    }, 220);
  },

  // Animate a number counting up
  countUp: function(el, from, to, duration = 600) {
    if (!el) return;
    const start = performance.now();
    const update = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      // Ease out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(from + (to - from) * eased);
      el.textContent = current.toLocaleString('en-IN');
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = to.toLocaleString('en-IN');
    };
    requestAnimationFrame(update);
  },

  // Smooth scroll to an element within its container
  scrollTo: function(el, container) {
    if (!el || !container) return;
    const offset = el.offsetTop - container.offsetTop - 40;
    container.scrollTo({ top: offset, behavior: 'smooth' });
  },
};

// ── ENHANCED SCREEN ENTER HOOKS ───────────────────────────────

// Patch home screen to add reveal classes and count-up
const _origHomeEnter = screens['home'] && screens['home'].onEnter;
if (_origHomeEnter) {
  screens['home'].onEnter = function(isBack) {
    _origHomeEnter.call(this, isBack);
    // Short delay for DOM to settle
    setTimeout(() => {
      micro.observeNewRevealElements();
      micro.initMagneticCards();
    }, 80);
  };
}

// Patch services screen
const _origServicesEnter = screens['services'] && screens['services'].onEnter;
if (_origServicesEnter) {
  screens['services'].onEnter = function(isBack) {
    _origServicesEnter.call(this, isBack);
    setTimeout(() => {
      micro.observeNewRevealElements();
      micro.initMagneticCards();
    }, 80);
  };
}

// Patch photographer screen — re-apply magnetic after render
const _origPhEnter = screens['photographer'] && screens['photographer'].onEnter;
if (_origPhEnter) {
  screens['photographer'].onEnter = function(isBack) {
    _origPhEnter.call(this, isBack);
    setTimeout(() => micro.initMagneticCards(), 100);
  };
}

// Patch booking-summary to animate total
const _origBSEnter = screens['booking-summary'] && screens['booking-summary'].onEnter;
if (_origBSEnter) {
  screens['booking-summary'].onEnter = function(isBack) {
    _origBSEnter.call(this, isBack);
    // Animate the final total number
    setTimeout(() => {
      const finalEl = document.getElementById('bs-final-val');
      if (finalEl) micro.pop(finalEl);
    }, 400);
  };
}

// Patch payment screen to position toast
const _origPayEnter = screens['payment'] && screens['payment'].onEnter;
if (_origPayEnter) {
  screens['payment'].onEnter = function(isBack) {
    _origPayEnter.call(this, isBack);
    micro.initToastEnhanced();
  };
}

// ── ADDITIONAL MICRO: CAL DAY ripple via JS ───────────────────

// Enhance calendar date selection with a number flip animation
const _origDTRender = screens['datetime-picker'] && screens['datetime-picker'].renderCalendar;
if (_origDTRender) {
  screens['datetime-picker'].renderCalendar = function() {
    _origDTRender.call(this);

    // Add ripple to each available day
    document.querySelectorAll('.cal-day.available').forEach(day => {
      if (day._hasRipple) return;
      day._hasRipple = true;
      day.addEventListener('click', () => {
        day.classList.add('rippling');
        setTimeout(() => day.classList.remove('rippling'), 450);
      });
    });
  };
}

// ── STEPPER VALUE POP ─────────────────────────────────────────

// Enhance the addon stepper buttons to pop the value on change
const _origAddonsRender = screens['addons'] && screens['addons'].render;
if (_origAddonsRender) {
  screens['addons'].render = function() {
    _origAddonsRender.call(this);

    // Re-bind stepper buttons with bounce
    document.querySelectorAll('.stepper-btn').forEach(btn => {
      const origClick = btn.onclick;
      btn.addEventListener('click', () => {
        const stepper = btn.closest('.stepper');
        const valEl = stepper && stepper.querySelector('.stepper-val');
        if (valEl) {
          valEl.classList.remove('popping');
          void valEl.offsetWidth;
          valEl.classList.add('popping');
          valEl.addEventListener('animationend', () => valEl.classList.remove('popping'), { once: true });
        }
      }, { capture: true });
    });
  };
}

// ── BOOT ─────────────────────────────────────────────────────
// Initialize after DOMContentLoaded
window.addEventListener('DOMContentLoaded', () => {
  // Small delay to let router.init() finish
  setTimeout(() => micro.init(), 50);
});
