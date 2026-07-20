// ============================================================
// LENSCRAFT STUDIO — APP LOGIC (Part 2)
// Screens 8-18 and Bootstrapper
// ============================================================

// 8. Date & Time Picker
screens['datetime-picker'] = {
  currentMonth: new Date(2025, 6, 1), // July 2025 for demo
  
  onEnter: function() {
    if (!state.booking.date) {
      // Default to July 15, 2025
      state.booking.date = new Date(2025, 6, 15);
    }
    this.render();
  },
  
  render: function() {
    this.renderCalendar();
    this.renderSlots();
    
    const continueBtn = document.getElementById('dt-btn-continue');
    if (state.booking.date && state.booking.slot) {
      continueBtn.disabled = false;
      continueBtn.onclick = () => router.push('addons');
    } else {
      continueBtn.disabled = true;
    }
  },
  
  renderCalendar: function() {
    const header = document.getElementById('cal-month-year');
    const grid = document.getElementById('cal-grid');
    
    header.textContent = `${LC_DATA.months[this.currentMonth.getMonth()]} ${this.currentMonth.getFullYear()}`;
    
    grid.innerHTML = '';
    
    // First day of month
    const firstDay = new Date(this.currentMonth.getFullYear(), this.currentMonth.getMonth(), 1).getDay();
    // Days in month
    const daysInMonth = new Date(this.currentMonth.getFullYear(), this.currentMonth.getMonth() + 1, 0).getDate();
    
    // Empty slots before 1st
    for (let i = 0; i < firstDay; i++) {
      grid.innerHTML += `<div class="cal-day empty"></div>`;
    }
    
    const today = new Date(2025, 6, 13); // Mock today
    
    for (let i = 1; i <= daysInMonth; i++) {
      const el = document.createElement('div');
      const date = new Date(this.currentMonth.getFullYear(), this.currentMonth.getMonth(), i);
      
      let classNames = 'cal-day';
      if (date < today) {
        classNames += ' past';
      } else {
        classNames += ' available';
        // Randomly block some days
        if (i === 18 || i === 24) classNames = classNames.replace('available', 'booked');
      }
      
      if (date.getTime() === today.getTime()) classNames += ' today';
      
      if (state.booking.date && date.getTime() === state.booking.date.getTime()) {
        classNames += ' selected';
      }
      
      el.className = classNames;
      el.textContent = i;
      
      if (!classNames.includes('past') && !classNames.includes('booked')) {
        el.onclick = () => {
          state.booking.date = date;
          state.booking.slot = null; // Reset slot on date change
          this.render();
        };
      }
      
      grid.appendChild(el);
    }
    
    document.getElementById('cal-prev').onclick = () => {
      this.currentMonth.setMonth(this.currentMonth.getMonth() - 1);
      this.render();
    };
    document.getElementById('cal-next').onclick = () => {
      this.currentMonth.setMonth(this.currentMonth.getMonth() + 1);
      this.render();
    };
  },
  
  renderSlots: function() {
    const slotsGrid = document.getElementById('slots-grid');
    const slotsHeader = document.getElementById('slots-header');
    slotsGrid.innerHTML = '';
    
    if (!state.booking.date) {
      slotsHeader.innerHTML = '<p>Please select a date first.</p>';
      return;
    }
    
    slotsHeader.innerHTML = `<h3>Available Time Slots</h3><p>For ${utils.formatShortDate(state.booking.date)}</p>`;
    
    LC_DATA.timeSlots.forEach(slot => {
      const el = document.createElement('div');
      
      let classNames = 'slot-chip';
      if (slot.available) classNames += ' available';
      else classNames += ' booked';
      
      if (state.booking.slot === slot.id) classNames += ' selected';
      
      el.className = classNames;
      el.textContent = slot.label;
      
      if (slot.available) {
        el.onclick = () => {
          state.booking.slot = slot.id;
          this.render();
        };
      }
      
      slotsGrid.appendChild(el);
    });
  }
};

// 9. Add-ons
screens['addons'] = {
  onEnter: function() {
    this.render();
  },
  
  render: function() {
    const container = document.getElementById('addons-list');
    container.innerHTML = '';
    
    LC_DATA.addons.forEach(addon => {
      const qty = state.booking.addons[addon.id] || 0;
      const isSelected = qty > 0;
      
      const el = document.createElement('div');
      el.className = `addon-card anim-slide-up ${isSelected ? 'selected' : ''}`;
      
      // Basic SVG mapping
      let svg = '';
      if(addon.icon==='sparkles') svg = '<path d="M12 3l2 5h5l-4 4 1.5 5.5L12 15l-4.5 2.5L9 12 5 8h5z"/>';
      else if(addon.icon==='image') svg = '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline>';
      else if(addon.icon==='printer') svg = '<polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect>';
      else svg = '<rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line><line x1="2" y1="7" x2="7" y2="7"></line><line x1="2" y1="17" x2="7" y2="17"></line><line x1="17" y1="17" x2="22" y2="17"></line><line x1="17" y1="7" x2="22" y2="7"></line>';
      
      let actionHtml = '';
      if (addon.hasQty) {
        actionHtml = `
          <div class="stepper">
            <button class="stepper-btn ${qty > 0 ? 'gold' : ''}" data-action="minus" data-id="${addon.id}">-</button>
            <span class="stepper-val">${qty}</span>
            <button class="stepper-btn" data-action="plus" data-id="${addon.id}">+</button>
          </div>
        `;
      } else {
        actionHtml = `
          <div class="add-toggle">
            <span style="font-size:12px; color:var(--text-muted); font-weight:600">${isSelected ? 'ADDED' : 'ADD'}</span>
            <input type="checkbox" class="toggle" ${isSelected ? 'checked' : ''} data-id="${addon.id}">
          </div>
        `;
      }
      
      el.innerHTML = `
        <div class="addon-icon" style="background:${addon.iconBg}">
          <svg viewBox="0 0 24 24" fill="none" stroke="${addon.iconColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${svg}</svg>
        </div>
        <div class="addon-body">
          <h4>${addon.name}</h4>
          <p>${addon.desc}</p>
          <div class="addon-footer">
            <span class="text-gold fw-600 fs-13">${addon.priceLabel}</span>
            ${actionHtml}
          </div>
        </div>
      `;
      
      container.appendChild(el);
    });
    
    // Bind stepper events
    container.querySelectorAll('.stepper-btn').forEach(btn => {
      btn.onclick = (e) => {
        const id = btn.getAttribute('data-id');
        const action = btn.getAttribute('data-action');
        const addon = LC_DATA.addons.find(a => a.id === id);
        let qty = state.booking.addons[id] || 0;
        
        if (action === 'plus' && qty < addon.maxQty) qty++;
        if (action === 'minus' && qty > 0) qty--;
        
        if (qty === 0) delete state.booking.addons[id];
        else state.booking.addons[id] = qty;
        
        this.render();
        this.updateTotal();
      };
    });
    
    // Bind toggle events
    container.querySelectorAll('.toggle').forEach(tgl => {
      tgl.onchange = (e) => {
        const id = tgl.getAttribute('data-id');
        if (tgl.checked) state.booking.addons[id] = 1;
        else delete state.booking.addons[id];
        this.render();
        this.updateTotal();
      };
    });
    
    this.updateTotal();
    
    document.getElementById('addons-btn-continue').onclick = () => {
      router.push('booking-summary');
    };
  },
  
  updateTotal: function() {
    let total = 0;
    // Pkg tier
    const pkg = LC_DATA.packages.find(p => p.id === state.booking.package);
    if (pkg) {
      const tier = pkg.tiers.find(t => t.id === state.booking.tier);
      if (tier) total += tier.price;
    }
    // Addons
    Object.keys(state.booking.addons).forEach(id => {
      const addon = LC_DATA.addons.find(a => a.id === id);
      if (addon) total += (addon.pricePerUnit * state.booking.addons[id]);
    });
    
    document.getElementById('addons-total').textContent = utils.formatCurrency(total);
  }
};

// 10. Booking Summary
screens['booking-summary'] = {
  totalObj: { subtotal: 0, addons: 0, discount: 0, tax: 0, final: 0 },
  
  onEnter: function() {
    this.render();
  },
  
  render: function() {
    const pkg = LC_DATA.packages.find(p => p.id === state.booking.package);
    const tier = pkg.tiers.find(t => t.id === state.booking.tier);
    const ph = LC_DATA.photographers.find(p => p.id === state.booking.photographer);
    const slot = LC_DATA.timeSlots.find(s => s.id === state.booking.slot);
    
    // Setup Section
    document.getElementById('bs-pkg-name').textContent = `${pkg.name} — ${tier.label}`;
    document.getElementById('bs-pkg-duration').textContent = pkg.duration;
    document.getElementById('bs-ph-name').textContent = ph.name;
    document.getElementById('bs-date-time').textContent = `${utils.formatShortDate(state.booking.date)} • ${slot.label}`;
    
    // Add-ons Section
    const addonContainer = document.getElementById('bs-addons-list');
    addonContainer.innerHTML = '';
    let addonsTotal = 0;
    
    const addonKeys = Object.keys(state.booking.addons);
    if (addonKeys.length === 0) {
      addonContainer.innerHTML = '<div class="summary-row"><span class="label">No add-ons selected</span></div>';
    } else {
      addonKeys.forEach(id => {
        const addon = LC_DATA.addons.find(a => a.id === id);
        const qty = state.booking.addons[id];
        const cost = addon.pricePerUnit * qty;
        addonsTotal += cost;
        
        addonContainer.innerHTML += `
          <div class="summary-row">
            <span class="label">${addon.name} ${qty > 1 ? `(x${qty})` : ''}</span>
            <span class="value">${utils.formatCurrency(cost)}</span>
          </div>
        `;
      });
    }
    
    // Promo setup
    document.getElementById('promo-btn').onclick = () => {
      const code = document.getElementById('promo-input').value.toUpperCase();
      if (!code) return;
      if (LC_DATA.promoCodes[code]) {
        state.booking.promoCode = code;
        utils.showToast(`Promo ${code} applied!`, 'success');
        this.calculateTotals(tier.price, addonsTotal);
      } else {
        utils.showToast('Invalid promo code', 'error');
      }
    };
    
    this.calculateTotals(tier.price, addonsTotal);
    
    document.getElementById('bs-btn-continue').onclick = () => {
      router.push('payment');
    };
  },
  
  calculateTotals: function(pkgPrice, addonsPrice) {
    const subtotal = pkgPrice + addonsPrice;
    let discount = 0;
    
    if (state.booking.promoCode) {
      const promo = LC_DATA.promoCodes[state.booking.promoCode];
      if (promo.type === 'percent') discount = subtotal * (promo.discount / 100);
      else discount = promo.discount;
      
      document.getElementById('bs-discount-row').classList.remove('hidden');
      document.getElementById('bs-discount-label').textContent = `Discount (${state.booking.promoCode})`;
      document.getElementById('bs-discount-val').textContent = `- ${utils.formatCurrency(discount)}`;
    } else {
      document.getElementById('bs-discount-row').classList.add('hidden');
    }
    
    const taxable = subtotal - discount;
    const tax = taxable * 0.18; // 18% GST
    const final = taxable + tax;
    
    this.totalObj = { subtotal, addons: addonsPrice, discount, tax, final };
    
    document.getElementById('bs-subtotal-val').textContent = utils.formatCurrency(subtotal);
    document.getElementById('bs-tax-val').textContent = utils.formatCurrency(tax);
    document.getElementById('bs-final-val').textContent = utils.formatCurrency(final);
  }
};

// 11. Payment
screens['payment'] = {
  onEnter: function() {
    this.render();
  },
  
  render: function() {
    const finalAmount = screens['booking-summary'].totalObj.final;
    document.getElementById('pay-amount').textContent = utils.formatCurrency(finalAmount);
    
    // Tabs
    const tabs = document.querySelectorAll('.payment-tab');
    const panes = document.querySelectorAll('.payment-pane');
    
    tabs.forEach(tab => {
      tab.onclick = () => {
        tabs.forEach(t => t.classList.remove('active'));
        panes.forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(`pane-${tab.getAttribute('data-target')}`).classList.add('active');
      };
    });
    
    // UPI apps
    document.querySelectorAll('.upi-app').forEach(app => {
      app.onclick = () => {
        document.querySelectorAll('.upi-app').forEach(a => a.classList.remove('selected'));
        app.classList.add('selected');
      };
    });
    
    document.getElementById('pay-btn-confirm').onclick = () => {
      this.processPayment();
    };
  },
  
  processPayment: function() {
    document.getElementById('pay-form-content').classList.add('hidden');
    document.getElementById('pay-processing').classList.remove('hidden');
    
    setTimeout(() => {
      // Save booking to history
      const pkg = LC_DATA.packages.find(p => p.id === state.booking.package);
      const tier = pkg.tiers.find(t => t.id === state.booking.tier);
      const ph = LC_DATA.photographers.find(p => p.id === state.booking.photographer);
      const slot = LC_DATA.timeSlots.find(s => s.id === state.booking.slot);
      const bookingId = utils.generateBookingId();
      
      const newBooking = {
        id: bookingId,
        status: 'upcoming',
        service: pkg.name,
        package: `${pkg.name} — ${tier.label}`,
        photographer: ph.name,
        date: utils.formatDate(state.booking.date),
        time: slot.label,
        duration: pkg.duration,
        location: 'LensCraft Studio',
        amount: screens['booking-summary'].totalObj.final,
        paid: screens['booking-summary'].totalObj.final,
        balance: 0
      };
      
      state.myBookings.unshift(newBooking);
      state.booking.lastId = bookingId; // for confirmation screen
      
      router.push('confirmation');
      
      // Reset flow
      setTimeout(() => {
        state.resetBooking();
        document.getElementById('pay-form-content').classList.remove('hidden');
        document.getElementById('pay-processing').classList.add('hidden');
      }, 1000);
    }, 2500);
  }
};

// 12. Confirmation
screens['confirmation'] = {
  onEnter: function() {
    this.render();
    
    // Confetti
    const hero = document.getElementById('confetti-container');
    hero.innerHTML = '';
    const colors = ['#C9A84C', '#F7EAC8', '#4CAF7D', '#5BA8E0'];
    for(let i=0; i<40; i++) {
      const conf = document.createElement('div');
      conf.className = 'confetti-piece';
      conf.style.left = Math.random() * 100 + '%';
      conf.style.top = -10 + (Math.random() * 20) + 'px';
      conf.style.background = colors[Math.floor(Math.random() * colors.length)];
      conf.style.animationDelay = (Math.random() * 0.5) + 's';
      conf.style.animationDuration = (0.8 + Math.random() * 0.5) + 's';
      hero.appendChild(conf);
    }
  },
  
  render: function() {
    const bId = state.booking.lastId || 'LC-2026-X8Y9';
    document.getElementById('conf-booking-id').textContent = bId;
    
    document.getElementById('conf-copy-btn').onclick = () => {
      utils.showToast('Booking ID copied to clipboard');
    };
    
    document.getElementById('conf-btn-home').onclick = () => {
      router.push('home', true);
    };
  }
};

// 13. History
screens['history'] = {
  tab: 'upcoming',
  
  onEnter: function() {
    this.render();
  },
  
  render: function() {
    // Tabs
    document.querySelectorAll('.history-tab').forEach(t => {
      t.className = `history-tab ${t.getAttribute('data-tab') === this.tab ? 'active' : ''}`;
      t.onclick = () => {
        this.tab = t.getAttribute('data-tab');
        this.render();
      };
    });
    
    const container = document.getElementById('history-list');
    container.innerHTML = '';
    
    const filtered = state.myBookings.filter(b => b.status === this.tab);
    
    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
          <div>
            <h3>No Bookings Found</h3>
            <p>You have no ${this.tab} bookings at the moment.</p>
          </div>
        </div>
      `;
      return;
    }
    
    filtered.forEach((b, idx) => {
      const el = document.createElement('div');
      el.className = 'history-card anim-slide-up';
      el.style.animationDelay = `${idx * 0.1}s`;
      
      let badgeHtml = '';
      if (b.status === 'upcoming') badgeHtml = '<span class="badge badge-gold">Upcoming</span>';
      else if (b.status === 'completed') badgeHtml = '<span class="badge badge-success">Completed</span>';
      else badgeHtml = '<span class="badge badge-error">Cancelled</span>';
      
      let actionHtml = '';
      if (b.status === 'upcoming') {
        actionHtml = `
          <button class="btn btn-xs btn-secondary" onclick="appEvents.handleReschedule('${b.id}')">Reschedule</button>
          <button class="btn btn-xs btn-danger" onclick="appEvents.handleCancel('${b.id}')">Cancel</button>
        `;
      } else if (b.status === 'completed') {
        actionHtml = `<button class="btn btn-xs btn-ghost">Download Photos</button>`;
      }
      
      el.innerHTML = `
        <div class="history-card-header">
          <span class="id">${b.id}</span>
          ${badgeHtml}
        </div>
        <div class="history-card-body">
          <h4>${b.package}</h4>
          <div class="history-card-meta">
            <span><svg viewBox="0 0 24 24" fill="none" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg> ${b.date} • ${b.time}</span>
            <span><svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg> ${b.photographer}</span>
          </div>
        </div>
        <div class="history-card-footer">
          <span class="fs-14 fw-600">${utils.formatCurrency(b.amount)}</span>
          <div class="flex gap-2">${actionHtml}</div>
        </div>
      `;
      
      container.appendChild(el);
    });
  }
};

// 14. Cancellation
screens['cancellation'] = {
  reason: null,
  
  onEnter: function() {
    this.render();
  },
  
  render: function() {
    const container = document.getElementById('cancel-reason-list');
    const reasons = [
      'Change of plans / scheduling conflict',
      'Found another photographer',
      'Medical emergency or illness',
      'Booked by mistake',
      'Other reason'
    ];
    
    container.innerHTML = '';
    reasons.forEach(r => {
      const isSelected = this.reason === r;
      const el = document.createElement('div');
      el.className = `cancel-reason ${isSelected ? 'selected' : ''}`;
      el.innerHTML = `
        <div class="cancel-reason-radio"><div class="dot"></div></div>
        <span>${r}</span>
      `;
      el.onclick = () => { this.reason = r; this.render(); };
      container.appendChild(el);
    });
    
    const btn = document.getElementById('cancel-btn-confirm');
    btn.disabled = !this.reason;
    btn.onclick = () => {
      if(state.targetBookingId) {
        const bk = state.myBookings.find(b => b.id === state.targetBookingId);
        if(bk) bk.status = 'cancelled';
      }
      utils.showToast('Booking Cancelled', 'gold');
      router.pop();
    };
  }
};

// 15. Notifications
screens['notifications'] = {
  onEnter: function() {
    this.render();
  },
  
  render: function() {
    const container = document.getElementById('notif-list');
    container.innerHTML = '';
    
    LC_DATA.notifications.forEach(n => {
      const el = document.createElement('div');
      el.className = `notif-item ${n.unread ? 'unread' : ''}`;
      
      let svg = '', color = '';
      if(n.type === 'booking_confirmed') { svg = '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>'; color = 'var(--success)'; }
      else if(n.type === 'reminder') { svg = '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>'; color = 'var(--warning)'; }
      else if(n.type === 'photos_ready') { svg = '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline>'; color = 'var(--info)'; }
      else if(n.type === 'promo') { svg = '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line>'; color = 'var(--gold-300)'; }
      else { svg = '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>'; color = 'var(--text-primary)'; }
      
      el.innerHTML = `
        <div class="notif-icon-wrap" style="background:${color}20"><svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2">${svg}</svg></div>
        <div class="notif-body">
          <div class="flex justify-between items-start">
            <h5>${n.title}</h5>
            ${n.unread ? '<div class="unread-dot"></div>' : ''}
          </div>
          <p>${n.body}</p>
          <div class="notif-time">${n.time}</div>
        </div>
      `;
      
      el.onclick = () => {
        n.unread = false;
        router.push(n.action, true);
      };
      
      container.appendChild(el);
    });
    
    document.getElementById('notif-mark-read').onclick = () => {
      LC_DATA.notifications.forEach(n => n.unread = false);
      this.render();
      router.updateBottomNav('notifications'); // clear badge
    };
  }
};

// 16. Profile
screens['profile'] = {
  
  // ── Shared sheet helpers ───────────────────────────────────
  openSheet: function(sheetId) {
    document.getElementById('profile-sheet-overlay').classList.add('active');
    document.getElementById(sheetId).classList.add('open');
    // Close on overlay tap
    document.getElementById('profile-sheet-overlay').onclick = () => this.closeSheet(sheetId);
  },
  
  closeSheet: function(sheetId) {
    document.getElementById('profile-sheet-overlay').classList.remove('active');
    document.getElementById(sheetId).classList.remove('open');
    document.getElementById('profile-sheet-overlay').onclick = null;
  },
  
  // ── onEnter ────────────────────────────────────────────────
  onEnter: function() {
    this.render();
    this.bindPersonalInfo();
    this.bindPaymentMethods();
    this.bindLanguage();
    this.bindAvatar();
    this.bindPushNotification();
    this.bindSettingsRows();
  },
  
  // ── Render ─────────────────────────────────────────────────
  render: function() {
    document.getElementById('profile-name').textContent = state.user.name;
    document.getElementById('profile-email').textContent = state.user.email;
    document.getElementById('profile-phone').textContent = state.user.phone;
    
    // Update profile avatar initial
    const initial = (state.user.name || 'G').charAt(0).toUpperCase();
    document.querySelector('#screen-profile .profile-avatar').textContent = initial;
    document.getElementById('avatar-preview').textContent = initial;
    
    // Apply saved avatar bg color if any
    if (state.user.avatarBg) {
      document.querySelector('#screen-profile .profile-avatar').style.background = state.user.avatarBg;
      document.getElementById('avatar-preview').style.background = state.user.avatarBg;
    }
    
    const completed = state.myBookings.filter(b => b.status === 'completed').length;
    document.getElementById('profile-sessions-count').textContent = completed;
    
    document.getElementById('profile-btn-logout').onclick = () => {
      state.user.loggedIn = false;
      // After logout, user is already registered — take them to Login tab
      router.push('login', true);
      setTimeout(() => {
        if (screens['login']) screens['login'].switchTo('login');
      }, 100);
    };
  },
  
  // ── 1. Personal Information ────────────────────────────────
  bindPersonalInfo: function() {
    document.getElementById('pi-save-btn').onclick = () => {
      const name  = document.getElementById('edit-name').value.trim();
      const email = document.getElementById('edit-email').value.trim();
      const phone = document.getElementById('edit-phone').value.trim();
      
      if (!name) { utils.showToast('Name cannot be empty', 'error'); return; }
      if (email && !email.includes('@')) { utils.showToast('Please enter a valid email', 'error'); return; }
      
      state.user.name  = name  || state.user.name;
      state.user.email = email || state.user.email;
      if (phone) state.user.phone = '+91 ' + phone.replace(/^(\+91\s?)/, '');
      
      this.render();
      this.closeSheet('sheet-personal-info');
      utils.showToast('Profile updated successfully', 'success');
    };
    
    document.getElementById('pi-cancel-btn').onclick = () => this.closeSheet('sheet-personal-info');
  },
  
  // ── 2. Payment Methods ─────────────────────────────────────
  bindPaymentMethods: function() {
    document.getElementById('pm-close-btn').onclick = () => this.closeSheet('sheet-payment-methods');
    document.getElementById('pm-add-btn').onclick = () => {
      this.closeSheet('sheet-payment-methods');
      utils.showToast('Add new method coming soon', 'gold');
    };
  },
  
  // ── 3. Language ─────────────────────────────────────────────
  bindLanguage: function() {
    const languages = [
      { code: 'en-UK', name: 'English', native: 'English (UK)' },
      { code: 'en-US', name: 'English', native: 'English (US)' },
      { code: 'hi',    name: 'Hindi',   native: 'हिन्दी' },
      { code: 'bn',    name: 'Bengali', native: 'বাংলা' },
      { code: 'ta',    name: 'Tamil',   native: 'தமிழ்' },
      { code: 'te',    name: 'Telugu',  native: 'తెలుగు' },
      { code: 'mr',    name: 'Marathi', native: 'मराठी' },
    ];
    
    const renderLangOptions = () => {
      const list = document.getElementById('lang-options-list');
      list.innerHTML = '';
      languages.forEach(lang => {
        const el = document.createElement('div');
        el.className = `lang-option ${state.user.lang === lang.code ? 'selected' : ''}`;
        el.innerHTML = `
          <div>
            <div class="lang-option-name">${lang.name}</div>
            <div class="lang-option-native">${lang.native}</div>
          </div>
          <svg class="lang-option-check" viewBox="0 0 24 24" fill="none" stroke="var(--gold-300)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        `;
        el.onclick = () => {
          state.user.lang = lang.code;
          // Update Language row subtitle
          const langRow = document.querySelector('#screen-profile .settings-row:last-child p');
          if (langRow) langRow.textContent = lang.native;
          renderLangOptions();
          setTimeout(() => {
            this.closeSheet('sheet-language');
            utils.showToast(`Language set to ${lang.name}`, 'success');
          }, 300);
        };
        list.appendChild(el);
      });
    };
    
    // Init default lang
    if (!state.user.lang) state.user.lang = 'en-UK';
    renderLangOptions();
    
    document.getElementById('lang-close-btn').onclick = () => this.closeSheet('sheet-language');
  },
  
  // ── 4. Avatar Color Picker ─────────────────────────────────
  bindAvatar: function() {
    const colors = [
      '#1A1A2E', '#16213E', '#2E1A47', '#1A2E1A', '#2E1A1A',
      '#1A2E2E', '#2A1E0F', '#0F1F2A', '#1E0F2A', '#0F2A1A',
    ];
    
    let selectedColor = state.user.avatarBg || colors[0];
    
    const grid = document.getElementById('avatar-color-grid');
    grid.innerHTML = '';
    colors.forEach(color => {
      const swatch = document.createElement('div');
      swatch.className = `avatar-color-swatch ${selectedColor === color ? 'selected' : ''}`;
      swatch.style.background = color;
      swatch.onclick = () => {
        selectedColor = color;
        document.getElementById('avatar-preview').style.background = color;
        grid.querySelectorAll('.avatar-color-swatch').forEach(s => s.classList.remove('selected'));
        swatch.classList.add('selected');
      };
      grid.appendChild(swatch);
    });
    
    document.getElementById('av-save-btn').onclick = () => {
      state.user.avatarBg = selectedColor;
      this.render();
      this.closeSheet('sheet-avatar');
      utils.showToast('Avatar updated', 'success');
    };
    document.getElementById('av-cancel-btn').onclick = () => this.closeSheet('sheet-avatar');
  },
  
  // ── 5. Push Notification Toggle ────────────────────────────
  bindPushNotification: function() {
    const toggle = document.querySelector('#screen-profile .toggle');
    if (!toggle) return;
    if (state.user.pushNotif === undefined) state.user.pushNotif = true;
    toggle.checked = state.user.pushNotif;
    
    toggle.onchange = () => {
      state.user.pushNotif = toggle.checked;
      utils.showToast(toggle.checked ? 'Notifications enabled' : 'Notifications disabled', toggle.checked ? 'success' : 'gold');
    };
  },
  
  // ── 6. Clickable Settings Rows ────────────────────────────
  bindSettingsRows: function() {
    const rows = document.querySelectorAll('#screen-profile .settings-row');
    rows.forEach(row => {
      const title = row.querySelector('h5')?.textContent || '';
      row.onclick = (e) => {
        // Don't trigger row click for toggle interaction
        if (e.target.type === 'checkbox' || e.target.classList.contains('toggle')) return;
        
        if (title === 'Personal Information') {
          document.getElementById('edit-name').value  = state.user.name;
          document.getElementById('edit-email').value = state.user.email;
          // strip +91 prefix for phone input
          document.getElementById('edit-phone').value = state.user.phone.replace(/^\+91\s?/, '');
          this.openSheet('sheet-personal-info');
          
        } else if (title === 'Payment Methods') {
          this.openSheet('sheet-payment-methods');
          
        } else if (title === 'Language') {
          this.openSheet('sheet-language');
          
        } else if (title === 'Push Notifications') {
          // Toggle directly
          const toggle = row.querySelector('.toggle');
          if (toggle) { toggle.checked = !toggle.checked; toggle.dispatchEvent(new Event('change')); }
        }
      };
    });
    
    // Avatar edit button
    const avatarEdit = document.querySelector('#screen-profile .profile-avatar-edit');
    if (avatarEdit) {
      avatarEdit.onclick = () => {
        // Refresh preview initial
        document.getElementById('avatar-preview').textContent = (state.user.name || 'G').charAt(0).toUpperCase();
        this.openSheet('sheet-avatar');
      };
    }
  }
};


// Handlers for specific actions
const appEvents = {
  handleReschedule: function(id) {
    state.targetBookingId = id;
    utils.showToast('Please select a new date & time', 'gold');
    state.resetBooking();
    // Simulate prepopulating data from booking
    const bk = state.myBookings.find(b => b.id === id);
    if(bk) {
      // Very crude mapping back for demo purposes
      state.booking.package = 'pkg_port_01'; 
      router.push('datetime-picker');
    }
  },
  
  handleCancel: function(id) {
    state.targetBookingId = id;
    router.push('cancellation');
  }
};

// ── INIT APP ────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  router.init();
});
