// ============================================================
// LENSCRAFT STUDIO — APP LOGIC
// Router, State, UI Builders, and Event Handlers
// ============================================================

// ── STATE MANAGEMENT ────────────────────────────────────────
const state = {
  user: {
    name: 'Debasish',
    phone: '+91 9876543210',
    email: 'debasish@example.com',
    loggedIn: false
  },
  
  booking: {
    category: null,     // category id
    package: null,      // package id
    tier: null,         // tier id
    photographer: null, // photographer id
    date: null,         // Date object
    slot: null,         // timeSlot id
    addons: {},         // { addon_id: quantity }
    promoCode: null     // promoCode string
  },
  
  myBookings: [...LC_DATA.sampleBookings],
  
  resetBooking: function() {
    this.booking = {
      category: null, package: null, tier: null,
      photographer: null, date: null, slot: null,
      addons: {}, promoCode: null
    };
  }
};

// ── ROUTER ──────────────────────────────────────────────────
const router = {
  stack: ['splash'], // Start at splash
  history: [],       // For back button
  
  init: function() {
    // Bind all navigation links
    document.body.addEventListener('click', (e) => {
      const link = e.target.closest('[data-go]');
      if (link) {
        e.preventDefault();
        const target = link.getAttribute('data-go');
        if (target === 'back') {
          this.pop();
        } else {
          this.push(target);
        }
      }
    });
    
    // Bind bottom nav
    document.querySelectorAll('.nav-tab').forEach(tab => {
      tab.addEventListener('click', (e) => {
        const target = e.currentTarget.getAttribute('data-nav');
        if (target && target !== this.current()) {
          // Bottom nav skips transition history usually, but we'll do a simple push
          this.push(target, true);
        }
      });
    });
    
    // Initial route setup
    this.activateScreen('splash', false);
    
    // Splash screen — cinematic fade-out then push onboarding
    setTimeout(() => {
       const splashEl = document.getElementById('screen-splash');
       splashEl.classList.add('splash-fade-out');
       setTimeout(() => {
         this.push('onboarding');
         splashEl.classList.remove('active');
       }, 850);
    }, 2600);
  },
  
  current: function() {
    return this.stack[this.stack.length - 1];
  },
  
  push: function(screenId, isRootNav = false) {
    const currentScreenId = this.current();
    if (screenId === currentScreenId) return;
    
    // Call unmount hook on current screen if needed
    if (screens[currentScreenId] && screens[currentScreenId].onLeave) {
      screens[currentScreenId].onLeave();
    }
    
    if (isRootNav) {
      this.stack = [screenId]; // Reset stack for root tabs
      this.history = [];
    } else {
      this.stack.push(screenId);
      this.history.push(currentScreenId);
    }
    
    // Call mount hook on new screen
    if (screens[screenId] && screens[screenId].onEnter) {
      screens[screenId].onEnter();
    }
    
    this.activateScreen(screenId, !isRootNav, 'push');
    this.updateBottomNav(screenId);
  },
  
  pop: function() {
    if (this.stack.length <= 1) return; // Cannot go back further
    
    const currentScreenId = this.stack.pop();
    const prevScreenId = this.history.pop();
    
    // Call unmount hook
    if (screens[currentScreenId] && screens[currentScreenId].onLeave) {
      screens[currentScreenId].onLeave();
    }
    
    // Call mount hook on returning screen (with isBack=true)
    if (screens[prevScreenId] && screens[prevScreenId].onEnter) {
      screens[prevScreenId].onEnter(true);
    }
    
    this.activateScreen(prevScreenId, true, 'pop', currentScreenId);
    this.updateBottomNav(prevScreenId);
  },
  
  activateScreen: function(targetId, animate = true, direction = 'push', prevId = null) {
    const targetEl = document.getElementById(`screen-${targetId}`);
    if (!targetEl) return console.error(`Screen not found: ${targetId}`);
    
    // Manage transitions
    if (!animate) {
      document.querySelectorAll('.screen').forEach(s => {
        s.classList.remove('active', 'slide-out');
        s.classList.add('no-transition');
      });
      targetEl.classList.add('active');
      // Trigger reflow
      void targetEl.offsetWidth;
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('no-transition'));
    } else {
      if (direction === 'push') {
        const currentEl = document.getElementById(`screen-${this.history[this.history.length - 1]}`);
        if (currentEl) currentEl.classList.add('slide-out');
        targetEl.classList.add('active');
        targetEl.classList.remove('slide-out');
      } else if (direction === 'pop') {
        const prevEl = document.getElementById(`screen-${prevId}`);
        if (prevEl) prevEl.classList.remove('active');
        targetEl.classList.remove('slide-out');
        targetEl.classList.add('active'); // ensure it's active
      }
    }
  },
  
  updateBottomNav: function(screenId) {
    const nav = document.getElementById('bottom-nav');
    const rootScreens = ['home', 'services', 'history', 'notifications', 'profile'];
    
    if (rootScreens.includes(screenId)) {
      nav.classList.remove('hidden');
      document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
      const activeTab = document.querySelector(`.nav-tab[data-nav="${screenId}"]`);
      if (activeTab) activeTab.classList.add('active');
    } else {
      nav.classList.add('hidden');
    }
  }
};

// ── UTILITIES ───────────────────────────────────────────────
const utils = {
  formatCurrency: (amount) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  },
  
  formatDate: (dateObj) => {
    if (!dateObj) return '';
    return dateObj.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  },
  
  formatShortDate: (dateObj) => {
    if (!dateObj) return '';
    return dateObj.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
  },
  
  generateBookingId: () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 4; i++) result += chars.charAt(Math.floor(Math.random() * chars.length));
    return `LC-2026-${result}`;
  },
  
  showToast: (message, type = 'success', duration = 3000) => {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let iconSvg = '';
    if (type === 'success') {
      iconSvg = `<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
    } else if (type === 'gold') {
      iconSvg = `<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="var(--gold-300)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
    } else {
      iconSvg = `<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="var(--error)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;
    }
    
    toast.innerHTML = `${iconSvg}<span>${message}</span>`;
    container.appendChild(toast);
    
    setTimeout(() => {
      if (toast.parentNode) toast.remove();
    }, duration);
  },
  
  openModal: (modalId) => {
    const overlay = document.getElementById('modal-overlay');
    const modal = document.getElementById(modalId);
    if (!overlay || !modal) return;
    
    overlay.classList.add('active');
    modal.classList.add('open');
    
    // Close on overlay click
    overlay.onclick = (e) => {
      if (e.target === overlay) utils.closeModal(modalId);
    };
  },
  
  closeModal: (modalId) => {
    const overlay = document.getElementById('modal-overlay');
    const modal = document.getElementById(modalId);
    if (!overlay || !modal) return;
    
    modal.classList.remove('open');
    overlay.classList.remove('active');
    overlay.onclick = null;
  }
};

// ── SCREEN DEFINITIONS & LOGIC ──────────────────────────────
const screens = {};

// 1. Splash
screens['splash'] = {
  // handled in router.init timer
};

// 2. Onboarding
screens['onboarding'] = {
  currentSlide: 0,
  slides: [
    {
      img: 'assets/splash_bg.png',
      title: 'Capture Timeless Moments',
      desc: 'Experience premium photography services crafted to preserve your most precious memories.'
    },
    {
      img: 'assets/svc_prewedding.png',
      title: 'Expert Photographers',
      desc: 'Choose from our roster of award-winning professionals specializing in various photography styles.'
    },
    {
      img: 'assets/svc_family.png',
      title: 'Seamless Booking',
      desc: 'Book your session, manage add-ons, and track your deliverables effortlessly in one place.'
    }
  ],
  
  onEnter: function() {
    this.render();
  },
  
  render: function() {
    const container = document.getElementById('onboard-slides');
    const dotsContainer = document.getElementById('onboard-dots');
    if (!container || !dotsContainer) return;
    
    // Initialize slides if they don't exist yet
    if (container.children.length === 0) {
      this.slides.forEach((slide, idx) => {
        const el = document.createElement('div');
        el.className = 'onboard-slide';
        if (slide.img) {
          el.innerHTML = `<img src="${slide.img}" class="onboard-slide-img"><div class="onboard-slide-overlay"></div>`;
        } else {
          const bgStyle = slide.bgClass === 'bg-gold-gradient' 
            ? 'background: linear-gradient(135deg, #2A2010 0%, #0F0F0F 100%);'
            : 'background: linear-gradient(135deg, #10152A 0%, #0F0F0F 100%);';
          el.innerHTML = `<div class="onboard-slide-bg" style="${bgStyle}"></div><div class="onboard-slide-overlay"></div>`;
        }
        container.appendChild(el);
      });
    }

    // Update active/prev/next classes on slide elements
    const slideNodes = container.querySelectorAll('.onboard-slide');
    slideNodes.forEach((node, idx) => {
      node.classList.remove('active', 'prev');
      if (idx === this.currentSlide) {
        node.classList.add('active');
      } else if (idx < this.currentSlide) {
        node.classList.add('prev');
      }
    });

    // Render dots container
    dotsContainer.innerHTML = '';
    this.slides.forEach((slide, idx) => {
      const dot = document.createElement('div');
      dot.className = `onboard-dot ${idx === this.currentSlide ? 'active' : ''}`;
      // Allow clicking dots directly
      dot.onclick = () => {
        this.currentSlide = idx;
        this.render();
      };
      dotsContainer.appendChild(dot);
    });

    // Update text
    const titleEl = document.getElementById('onboard-title');
    const descEl = document.getElementById('onboard-desc');
    
    // Add text fade reveal
    titleEl.style.opacity = '0';
    titleEl.style.transform = 'translateY(10px)';
    titleEl.style.transition = 'none';
    
    descEl.style.opacity = '0';
    descEl.style.transform = 'translateY(10px)';
    descEl.style.transition = 'none';
    
    // Trigger reflow
    void titleEl.offsetHeight;
    
    titleEl.style.transition = 'opacity 0.5s ease, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
    titleEl.style.opacity = '1';
    titleEl.style.transform = 'translateY(0)';
    
    descEl.style.transition = 'opacity 0.5s ease 0.1s, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.1s';
    descEl.style.opacity = '1';
    descEl.style.transform = 'translateY(0)';

    titleEl.textContent = this.slides[this.currentSlide].title;
    descEl.textContent = this.slides[this.currentSlide].desc;
    
    // Update buttons
    const nextBtn = document.getElementById('onboard-next');
    if (this.currentSlide === this.slides.length - 1) {
      nextBtn.innerHTML = 'Get Started <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
      nextBtn.onclick = () => router.push('login');
    } else {
      nextBtn.innerHTML = 'Next <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
      nextBtn.onclick = () => {
        this.currentSlide++;
        this.render();
      };
    }
  }
};

// ── AUTH REGISTRY (localStorage) ──────────────────────────
const authRegistry = {
  // Return all registered users from localStorage
  getAll: function() {
    try {
      return JSON.parse(localStorage.getItem('lc_users') || '[]');
    } catch { return []; }
  },

  // Save an array of users back
  saveAll: function(users) {
    localStorage.setItem('lc_users', JSON.stringify(users));
  },

  // Register a new user — returns { ok, error }
  register: function({ phone, name, email }) {
    const users = this.getAll();
    if (users.find(u => u.phone === phone)) {
      return { ok: false, error: 'This number is already registered. Please log in.' };
    }
    users.push({ phone, name, email: email || '' });
    this.saveAll(users);
    return { ok: true };
  },

  // Check if a phone is registered — returns user object or null
  find: function(phone) {
    return this.getAll().find(u => u.phone === phone) || null;
  }
};

// 3. Login
screens['login'] = {
  step: 1,           // 1: form, 2: otp
  mode: 'register',  // register FIRST by default
  pendingPhone: '',
  pendingUser: null,

  onEnter: function() {
    this.step = 1;
    this.pendingPhone = '';
    this.pendingUser = null;
    this.render();

    // Tab bindings — Register tab first
    document.getElementById('login-tab-register').onclick = () => {
      if (this.mode !== 'register') { this.mode = 'register'; this.step = 1; this.render(); }
    };
    document.getElementById('login-tab-login').onclick = () => {
      if (this.mode !== 'login') { this.mode = 'login'; this.step = 1; this.render(); }
    };
  },

  render: function() {
    const title = document.getElementById('login-title');
    const formContainer = document.getElementById('login-form-container');

    // Sync tab active state
    document.getElementById('login-tab-register').className = `login-tab ${this.mode === 'register' ? 'active' : ''}`;
    document.getElementById('login-tab-login').className   = `login-tab ${this.mode === 'login'    ? 'active' : ''}`;

    // ── STEP 1: phone / name form ───────────────────────────
    if (this.step === 1) {
      title.textContent = this.mode === 'register' ? 'Create Account' : 'Welcome Back';

      const extraFields = this.mode === 'register' ? `
        <div class="input-group">
          <label class="input-label">Full Name</label>
          <input type="text" class="input-field" placeholder="John Doe" id="login-name" autocomplete="name">
        </div>
        <div class="input-group">
          <label class="input-label">Email Address <span style="color:var(--text-muted);font-weight:400">(optional)</span></label>
          <input type="email" class="input-field" placeholder="john@example.com" id="login-email" autocomplete="email">
        </div>
      ` : '';

      // Login mode: show a subtle "not registered?" nudge
      const loginHint = this.mode === 'login' ? `
        <div id="login-gate-msg" style="display:none; margin-top:6px; padding:12px 14px;
          background:rgba(224,82,82,0.08); border:1px solid rgba(224,82,82,0.25);
          border-radius:var(--r-md); font-size:13px; color:var(--error); line-height:1.55;">
        </div>
      ` : '';

      formContainer.innerHTML = `
        <div class="login-form anim-fade-in">
          ${extraFields}
          <div class="input-group">
            <label class="input-label">Mobile Number</label>
            <div class="phone-input-row">
              <div class="country-code">+91</div>
              <input type="tel" class="input-field" placeholder="98765 43210"
                id="login-phone" maxlength="10" autocomplete="tel" style="flex:1;">
            </div>
          </div>
          ${loginHint}
          <button class="btn btn-primary btn-lg mt-2 w-full" id="login-btn-send">
            ${this.mode === 'register' ? 'Continue' : 'Send OTP'}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
          ${this.mode === 'login' ? `
            <p style="text-align:center;font-size:13px;color:var(--text-muted);margin-top:var(--sp-4)">
              Don't have an account?
              <button onclick="screens['login'].switchTo('register')"
                style="color:var(--gold-300);font-weight:600;font-size:13px;background:none;border:none;cursor:pointer;padding:0">
                Register now
              </button>
            </p>
          ` : `
            <p style="text-align:center;font-size:13px;color:var(--text-muted);margin-top:var(--sp-4)">
              Already have an account?
              <button onclick="screens['login'].switchTo('login')"
                style="color:var(--gold-300);font-weight:600;font-size:13px;background:none;border:none;cursor:pointer;padding:0">
                Log in
              </button>
            </p>
          `}
        </div>
      `;

      document.getElementById('login-btn-send').onclick = () => {
        const phone = (document.getElementById('login-phone').value || '').replace(/\D/g,'').slice(-10);

        if (phone.length < 10) {
          utils.showToast('Please enter a valid 10-digit mobile number', 'error');
          return;
        }

        if (this.mode === 'register') {
          const name = (document.getElementById('login-name')?.value || '').trim();
          if (!name) { utils.showToast('Please enter your full name', 'error'); return; }
          const email = (document.getElementById('login-email')?.value || '').trim();

          // Check if already registered
          if (authRegistry.find(phone)) {
            utils.showToast('Number already registered — please log in', 'error');
            this.switchTo('login');
            return;
          }

          this.pendingPhone = phone;
          this.pendingUser = { name, email, phone };

        } else {
          // LOGIN — gate check
          const user = authRegistry.find(phone);
          const gateMsg = document.getElementById('login-gate-msg');

          if (!user) {
            if (gateMsg) {
              gateMsg.style.display = 'block';
              gateMsg.innerHTML = `
                <strong>Number not registered.</strong><br>
                Please <button onclick="screens['login'].switchTo('register')"
                  style="color:var(--error);font-weight:700;text-decoration:underline;
                  background:none;border:none;cursor:pointer;font-size:13px;padding:0">
                  create an account
                </button> first before logging in.
              `;
            }
            utils.showToast('Please register before logging in', 'error');
            return;
          }

          this.pendingPhone = phone;
          this.pendingUser = user;
        }

        // Animate button → spinner, then show OTP step
        const btn = document.getElementById('login-btn-send');
        btn.innerHTML = '<div class="spinner"></div>';
        btn.disabled = true;

        setTimeout(() => {
          this.step = 2;
          this.render();
          utils.showToast('OTP sent to +91 ' + phone, 'success');
        }, 900);
      };

    // ── STEP 2: OTP verification ────────────────────────────
    } else if (this.step === 2) {
      title.textContent = 'Verify Mobile';

      formContainer.innerHTML = `
        <div class="login-form anim-fade-in">
          <p class="text-secondary fs-14 mb-4">
            Enter the 4-digit code sent to<br>
            <span class="text-primary fw-600">+91 ${this.pendingPhone}</span>
            <button onclick="screens['login'].step=1;screens['login'].render()"
              style="margin-left:8px;font-size:12px;color:var(--gold-300);font-weight:600;
              background:none;border:none;cursor:pointer;">
              Change
            </button>
          </p>
          <div class="otp-row mb-4">
            <input type="number" class="otp-input" maxlength="1" id="otp-1">
            <input type="number" class="otp-input" maxlength="1" id="otp-2">
            <input type="number" class="otp-input" maxlength="1" id="otp-3">
            <input type="number" class="otp-input" maxlength="1" id="otp-4">
          </div>
          <button class="btn btn-primary btn-lg w-full mb-4" id="login-btn-verify">
            Verify &amp; ${this.mode === 'register' ? 'Create Account' : 'Log In'}
          </button>
          <div class="resend-row">
            Didn't receive code?
            <button class="resend-btn" id="resend-otp-btn">Resend OTP</button>
          </div>

          <p style="text-align:center;font-size:12px;color:var(--text-muted);margin-top:var(--sp-5);line-height:1.6">
            For demo purposes, any 4-digit code works.
          </p>
        </div>
      `;

      // OTP auto-focus chain
      const otpInputs = document.querySelectorAll('.otp-input');
      otpInputs.forEach((input, i) => {
        input.addEventListener('input', function() {
          this.value = this.value.slice(-1); // single digit
          if (this.value && i < 3) otpInputs[i + 1].focus();
        });
        input.addEventListener('keydown', function(e) {
          if (e.key === 'Backspace' && !this.value && i > 0) otpInputs[i - 1].focus();
        });
      });
      setTimeout(() => otpInputs[0].focus(), 120);

      // Resend
      document.getElementById('resend-otp-btn').onclick = () => {
        utils.showToast('OTP resent to +91 ' + this.pendingPhone, 'success');
      };

      // Verify button
      document.getElementById('login-btn-verify').onclick = () => {
        const code = Array.from(otpInputs).map(i => i.value).join('');
        if (code.length < 4) {
          utils.showToast('Please enter the complete 4-digit OTP', 'error');
          return;
        }

        const btn = document.getElementById('login-btn-verify');
        btn.innerHTML = '<div class="spinner"></div>';
        btn.disabled = true;

        setTimeout(() => {
          if (this.mode === 'register') {
            // Persist to registry
            authRegistry.register(this.pendingUser);
            state.user.name  = this.pendingUser.name;
            state.user.email = this.pendingUser.email;
            state.user.phone = '+91 ' + this.pendingPhone;
            state.user.loggedIn = true;
            utils.showToast('Account created! Welcome, ' + this.pendingUser.name + ' 🎉', 'success');
          } else {
            state.user.name  = this.pendingUser.name  || state.user.name;
            state.user.email = this.pendingUser.email || state.user.email;
            state.user.phone = '+91 ' + this.pendingPhone;
            state.user.loggedIn = true;
            utils.showToast('Welcome back, ' + this.pendingUser.name + '!', 'success');
          }

          // Update home avatar initials
          const avatarEl = document.querySelector('.avatar-gradient[data-go="profile"]');
          if (avatarEl) avatarEl.textContent = (state.user.name || 'G')[0].toUpperCase();

          router.push('home', true);
        }, 1100);
      };
    }
  },

  // Helper to programmatically switch tabs
  switchTo: function(mode) {
    this.mode = mode;
    this.step = 1;
    this.pendingPhone = '';
    this.pendingUser = null;
    this.render();
  }
};

// 4. Home
screens['home'] = {
  onEnter: function() {
    this.render();
  },
  
  render: function() {
    document.getElementById('home-user-name').textContent = state.user.name;
    
    // Unread badge
    const unreadCount = LC_DATA.notifications.filter(n => n.unread).length;
    const badge = document.getElementById('home-notif-badge');
    if (unreadCount > 0) {
      badge.style.display = 'block';
    } else {
      badge.style.display = 'none';
    }
    
    // Categories
    const catContainer = document.getElementById('home-categories');
    catContainer.innerHTML = '';
    LC_DATA.categories.forEach((cat, idx) => {
      const el = document.createElement('div');
      el.className = 'chip';
      el.style.animation = `fadeIn 0.4s ease ${idx * 0.1}s both`;
      el.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${cat.color}" stroke-width="2.5"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg> <span style="font-weight:600;">${cat.label}</span>`;
      el.style.color = cat.color;
      el.style.borderColor = `${cat.color}35`;
      el.onclick = () => {
        // Go to services, pre-filtered
        state.filterCategory = cat.id;
        router.push('services');
      };
      catContainer.appendChild(el);
    });
    
    // Featured Packages
    const pkgContainer = document.getElementById('home-featured-pkg');
    pkgContainer.innerHTML = '';
    const featuredPkgs = [LC_DATA.packages[0], LC_DATA.packages[1], LC_DATA.packages[2]]; // Take first 3
    
    featuredPkgs.forEach((pkg, idx) => {
      const el = document.createElement('div');
      el.className = 'package-card-h';
      el.style.animation = `fadeSlideUp 0.5s var(--ease-out) ${0.2 + idx * 0.1}s both`;
      
      const imgHtml = pkg.image 
        ? `<img src="${pkg.image}" class="package-card-img">`
        : `<div class="package-card-img-placeholder" style="background:${pkg.heroGradient}"><svg width="32" height="32" stroke="rgba(255,255,255,0.5)" fill="none"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg></div>`;
      
      const startPrice = utils.formatCurrency(pkg.tiers[0].price);
      const cat = LC_DATA.categories.find(c => c.id === pkg.category);
      const catColor = cat ? cat.color : 'var(--gold-300)';
      
      el.style.borderColor = `${catColor}35`;
      el.style.setProperty('--gold-300', catColor);
      
      el.innerHTML = `
        ${imgHtml}
        <div class="package-card-body">
          <span style="font-size:9px; font-weight:700; color:${catColor}; text-transform:uppercase; letter-spacing:0.8px;">${cat ? cat.label : ''}</span>
          <h4 style="margin-top:2px;">${pkg.name}</h4>
          <div class="meta flex items-center justify-between">
            <span class="flex items-center gap-2"><svg width="12" height="12" viewBox="0 0 24 24" fill="${catColor}" stroke="${catColor}" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg> <span style="font-weight:600; color:var(--text-primary);">${pkg.rating}</span></span>
            <span style="color:${catColor}; font-weight:600;">From ${startPrice}</span>
          </div>
        </div>
      `;
      
      el.onclick = () => {
        state.booking.package = pkg.id;
        state.booking.category = pkg.category;
        router.push('package-detail');
      };
      
      pkgContainer.appendChild(el);
    });
    
    // Upcoming Booking
    const upcomingContainer = document.getElementById('home-upcoming-booking');
    const upcoming = state.myBookings.find(b => b.status === 'upcoming');
    
    if (upcoming) {
      upcomingContainer.innerHTML = `
        <div class="upcoming-booking anim-slide-up" style="animation-delay: 0.5s">
          <div class="upcoming-booking-header">
            <span class="upcoming-booking-label">Upcoming Session</span>
            <span class="upcoming-booking-id">${upcoming.id}</span>
          </div>
          <div class="upcoming-booking-main">
            <div class="upcoming-booking-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
            </div>
            <div class="upcoming-booking-info">
              <h4>${upcoming.service}</h4>
              <p>with ${upcoming.photographer}</p>
              <div class="date">${upcoming.date} • ${upcoming.time}</div>
            </div>
          </div>
          <div class="upcoming-booking-actions">
            <button class="btn btn-secondary btn-sm flex-1" onclick="router.push('history')">View Details</button>
            <button class="btn btn-primary btn-sm flex-1" onclick="utils.showToast('Reminder added', 'success')">Set Reminder</button>
          </div>
        </div>
      `;
    } else {
      upcomingContainer.innerHTML = '';
    }
  }
};

// 5. Services
screens['services'] = {
  onEnter: function() {
    this.render();
  },

  render: function() {
    const filterContainer = document.getElementById('services-filters-editorial');
    const gridContainer   = document.getElementById('services-grid-editorial');
    if (!filterContainer || !gridContainer) return;

    // ── Render category filter list (editorial typography) ──────────────────────
    const allCount = LC_DATA.packages.length;
    filterContainer.innerHTML = '';
    
    // Add "All"
    const allLink = document.createElement('div');
    allLink.className = `services-filter-link ${!state.filterCategory ? 'active' : ''}`;
    allLink.setAttribute('data-id', 'all');
    allLink.textContent = `All (${allCount})`;
    allLink.style.setProperty('--gold-300', 'var(--text-gold)');
    allLink.onclick = () => {
      state.filterCategory = null;
      this.render();
      const mainContent = document.querySelector('#screen-services .screen-content');
      if (mainContent) mainContent.scrollTop = 0;
    };
    filterContainer.appendChild(allLink);
    
    LC_DATA.categories.forEach(cat => {
      const count = LC_DATA.packages.filter(p => p.category === cat.id).length;
      if (count === 0) return;
      
      const link = document.createElement('div');
      const isActive = state.filterCategory === cat.id;
      link.className = `services-filter-link ${isActive ? 'active' : ''}`;
      link.setAttribute('data-id', cat.id);
      link.textContent = `${cat.label} (${count})`;
      link.style.setProperty('--gold-300', cat.color);
      if (isActive) {
        link.style.color = cat.color;
      }
      link.onclick = () => {
        state.filterCategory = cat.id;
        this.render();
        const mainContent = document.querySelector('#screen-services .screen-content');
        if (mainContent) mainContent.scrollTop = 0;
      };
      filterContainer.appendChild(link);
    });

    // ── Build package list ────────────────────────────────
    gridContainer.innerHTML = '';
    let pkgs = LC_DATA.packages;
    if (state.filterCategory) {
      pkgs = pkgs.filter(p => p.category === state.filterCategory);
    }

    if (pkgs.length === 0) {
      gridContainer.innerHTML = `
        <div class="services-empty">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="1.5">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <h3>No packages found</h3>
          <p>Try a different category above.</p>
        </div>`;
      return;
    }

    // ── Uniform Grid Layout Cards ──────────────────────────────
    pkgs.forEach((pkg, idx) => {
      const card = document.createElement('div');
      
      // All cards same size (uniform aspect ratio and grid cell span)
      card.className = `services-editorial-card anim-slide-up`;
      card.style.animationDelay = `${0.05 + idx * 0.06}s`;

      const cat = LC_DATA.categories.find(c => c.id === pkg.category);
      const catColor = cat ? cat.color : 'var(--gold-300)';
      
      // Inject theme colors into the element custom properties
      card.style.setProperty('--gold-300', catColor);
      card.style.borderColor = `${catColor}33`;
      card.style.background = `linear-gradient(180deg, var(--bg-surface) 0%, ${catColor}08 100%)`;

      const minPrice = utils.formatCurrency(pkg.tiers[0].price);
      const maxPrice = utils.formatCurrency(pkg.tiers[pkg.tiers.length - 1].price);
      const imgHtml = pkg.image
        ? `<img src="${pkg.image}" class="services-editorial-card-img" alt="${pkg.name}">`
        : `<div class="services-editorial-card-img" style="background:${pkg.heroGradient}"></div>`;

      card.innerHTML = `
        <div class="services-editorial-card-media">
          ${imgHtml}
          ${pkg.badge ? `<span class="badge" style="background:${catColor}20; border:1px solid ${catColor}50; color:${catColor}; font-weight:600; text-transform:uppercase; letter-spacing:0.5px;">${pkg.badge}</span>` : ''}
        </div>
        <div class="services-editorial-card-body">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:10px; font-weight:700; letter-spacing:1px; color:${catColor}; text-transform:uppercase;">${cat ? cat.label : ''}</span>
            <span class="services-editorial-card-price" style="color:${catColor}; font-weight:600;">${minPrice} – ${maxPrice}</span>
          </div>
          <h3 class="services-editorial-card-title" style="margin-top:2px;">${pkg.name}</h3>
          <p class="services-editorial-card-tagline">${pkg.tagline}</p>
          <div class="services-editorial-card-meta">
            <div class="services-editorial-card-meta-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              <span>${pkg.duration}</span>
            </div>
            <div class="services-editorial-card-meta-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="${catColor}" stroke-width="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
              <span>${pkg.rating} (${pkg.reviews})</span>
            </div>
            <div class="services-editorial-card-meta-item">
              <span>${pkg.tiers.length} Tiers</span>
            </div>
          </div>
        </div>
      `;

      card.onclick = () => {
        state.booking.package = pkg.id;
        state.booking.category = pkg.category;
        router.push('package-detail');
      };
      gridContainer.appendChild(card);
    });
  }
};


// 6. Package Detail
screens['package-detail'] = {
  onEnter: function() {
    // If no package selected, go back
    if (!state.booking.package) return router.pop();
    
    // Default select first tier if none selected
    const pkg = LC_DATA.packages.find(p => p.id === state.booking.package);
    if (!state.booking.tier) {
      state.booking.tier = pkg.tiers[0].id;
    }
    
    this.render();
  },
  
  onLeave: function() {
    // Keep tier selected in state
  },
  
  render: function() {
    const pkg = LC_DATA.packages.find(p => p.id === state.booking.package);
    if (!pkg) return;
    
    const cat = LC_DATA.categories.find(c => c.id === pkg.category);
    
    // Header setup
    document.getElementById('pkg-hero-content').innerHTML = pkg.image
      ? `<img src="${pkg.image}" class="pkg-hero-img">`
      : `<div style="width:100%; height:100%; background:${pkg.heroGradient}"></div>`;
      
    document.getElementById('pkg-cat').textContent = cat.label;
    document.getElementById('pkg-title').textContent = pkg.name;
    document.getElementById('pkg-rating').innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="var(--gold-300)" stroke="var(--gold-300)" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg> ${pkg.rating} <span class="reviews">(${pkg.reviews} reviews)</span>`;
    document.getElementById('pkg-duration').textContent = pkg.duration;
    
    // Render Tiers
    const tiersContainer = document.getElementById('pkg-tiers');
    tiersContainer.innerHTML = '';
    pkg.tiers.forEach(tier => {
      const isSelected = state.booking.tier === tier.id;
      const el = document.createElement('div');
      el.className = `pricing-tier ${isSelected ? 'selected' : ''}`;
      
      el.innerHTML = `
        <div class="tier-info">
          <h4>${tier.label} — ${utils.formatCurrency(tier.price)}</h4>
          <p>${tier.desc}</p>
        </div>
        <div class="tier-check">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </div>
      `;
      
      el.onclick = () => {
        state.booking.tier = tier.id;
        this.render(); // Re-render to update selection
        this.updateBottomBar(pkg);
      };
      
      tiersContainer.appendChild(el);
    });
    
    // Render Inclusions
    const inclContainer = document.getElementById('pkg-inclusions');
    inclContainer.innerHTML = '';
    pkg.inclusions.forEach(incl => {
      // Very basic icon mapping for demo
      let iconPath = '';
      if(incl.icon === 'camera') iconPath = '<rect x="3" y="8" width="18" height="14" rx="2" ry="2"></rect><path d="M16 8v-2a2 2 0 0 0-2-2H10a2 2 0 0 0-2 2v2"></path><circle cx="12" cy="15" r="3"></circle>';
      else if(incl.icon === 'edit') iconPath = '<path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>';
      else iconPath = '<circle cx="12" cy="12" r="10"></circle><polyline points="12 16 12 12 12 8"></polyline>';
      
      inclContainer.innerHTML += `
        <div class="inclusion-item">
          <div class="inclusion-icon"><svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${iconPath}</svg></div>
          <div class="inclusion-text">
            <h5>${incl.title}</h5>
            <p>${incl.desc}</p>
          </div>
        </div>
      `;
    });
    
    this.updateBottomBar(pkg);
  },
  
  updateBottomBar: function(pkg) {
    const tier = pkg.tiers.find(t => t.id === state.booking.tier);
    document.getElementById('pkg-bottom-price').textContent = utils.formatCurrency(tier.price);
    
    const btn = document.getElementById('pkg-btn-continue');
    btn.onclick = () => {
      router.push('photographer');
    };
  }
};

// 7. Photographer Selection
screens['photographer'] = {
  onEnter: function() {
    this.render();
  },
  
  render: function() {
    const container = document.getElementById('photographer-list');
    container.innerHTML = '';
    
    LC_DATA.photographers.forEach((ph, idx) => {
      const isSelected = state.booking.photographer === ph.id;
      const el = document.createElement('div');
      el.className = `photographer-card anim-slide-up ${isSelected ? 'selected' : ''}`;
      el.style.animationDelay = `${idx * 0.1}s`;
      
      el.innerHTML = `
        <div class="photographer-avatar-placeholder" style="color: ${ph.color}; border-color: ${ph.color}40">${ph.initials}</div>
        <div class="photographer-info">
          <h4>${ph.name}</h4>
          <div class="spec">${ph.specialization}</div>
          <div class="photographer-meta">
            <span class="flex items-center gap-1"><svg width="12" height="12" viewBox="0 0 24 24" fill="var(--gold-300)" stroke="var(--gold-300)" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg> ${ph.rating}</span>
            <span>${ph.experience} exp.</span>
          </div>
          <div class="portfolio-btn" data-id="${ph.id}">
            View Portfolio <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </div>
        <div class="photographer-check">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </div>
      `;
      
      // Select logic
      el.onclick = (e) => {
        // Prevent selection if clicking portfolio button
        if (e.target.closest('.portfolio-btn')) return;
        state.booking.photographer = ph.id;
        this.render();
      };
      
      container.appendChild(el);
    });
    
    // Bind portfolio buttons
    container.querySelectorAll('.portfolio-btn').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        this.showPortfolio(btn.getAttribute('data-id'));
      };
    });
    
    // Bottom bar
    const continueBtn = document.getElementById('ph-btn-continue');
    if (state.booking.photographer) {
      continueBtn.disabled = false;
      continueBtn.onclick = () => router.push('datetime-picker');
    } else {
      continueBtn.disabled = true;
    }
  },
  
  showPortfolio: function(phId) {
    const ph = LC_DATA.photographers.find(p => p.id === phId);
    if (!ph) return;
    
    document.getElementById('modal-ph-name').textContent = `${ph.name}'s Portfolio`;
    document.getElementById('modal-ph-bio').textContent = ph.bio;
    
    const grid = document.getElementById('modal-ph-grid');
    grid.innerHTML = '';
    
    // Generate placeholder colored blocks for portfolio
    ph.portfolioColors.forEach(color => {
      grid.innerHTML += `
        <div class="portfolio-item">
          <div class="portfolio-item-ph" style="background:${color}"></div>
        </div>
      `;
    });
    
    utils.openModal('modal-portfolio');
  }
};

// ... Remaining screens to follow in next file ...
