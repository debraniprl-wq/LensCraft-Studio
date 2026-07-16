// ============================================================
// LENSCRAFT STUDIO — MOCK DATA
// All services, packages, photographers, slots, bookings
// ============================================================

const LC_DATA = {

  // ── STUDIO INFO ─────────────────────────────────────────
  studio: {
    name: 'LensCraft Studio',
    tagline: 'Capturing Timeless Moments',
    city: 'Ranchi, Jharkhand',
    phone: '+91 6512-345678',
    email: 'hello@lenscraft.in',
    instagram: '@lenscraftranchi',
    rating: 4.9,
    totalReviews: 847,
    yearsActive: 8,
    sessionsDone: 3200
  },

  // ── SERVICE CATEGORIES ──────────────────────────────────
  categories: [
    { id: 'portrait',    label: 'Portraits',       icon: 'user',      color: '#7B5EA7', image: 'assets/svc_portrait.png' },
    { id: 'prewedding',  label: 'Pre-Wedding',     icon: 'heart',     color: '#C9786A', image: 'assets/svc_prewedding.png' },
    { id: 'family',      label: 'Family',           icon: 'users',     color: '#5E9E7E', image: 'assets/svc_family.png' },
    { id: 'corporate',   label: 'Corporate',        icon: 'briefcase', color: '#5A7FB5', image: 'assets/svc_corporate.png' },
    { id: 'events',      label: 'Events',           icon: 'star',      color: '#C9A84C', image: 'assets/svc_events.png' },
    { id: 'product',     label: 'Product',          icon: 'camera',    color: '#6A8FA0', image: 'assets/svc_product.png' }
  ],

  // ── PACKAGES ────────────────────────────────────────────
  packages: [
    {
      id: 'pkg_port_01',
      category: 'portrait',
      name: 'Studio Portrait Session',
      tagline: 'Professional portraits that define you',
      rating: 4.9,
      reviews: 218,
      duration: '2 Hours',
      image: 'assets/svc_portrait.png',
      heroGradient: 'linear-gradient(135deg, #3D2060 0%, #7B5EA7 50%, #4A3080 100%)',
      tiers: [
        { id: 'silver', label: 'Silver', desc: '30 edited digital photos • 1 backdrop • 1 outfit', price: 3500 },
        { id: 'gold',   label: 'Gold',   desc: '60 edited digital photos • 3 backdrops • 2 outfits', price: 5500 },
        { id: 'plat',   label: 'Platinum', desc: '100 edited + album • All backdrops • Unlimited outfits', price: 8500 }
      ],
      inclusions: [
        { icon: 'camera',    title: 'Studio Setup',    desc: 'Professional lighting & backdrops' },
        { icon: 'edit',      title: 'Expert Editing',  desc: 'Colour grading & retouching' },
        { icon: 'download',  title: 'Digital Delivery', desc: 'High-res files via Google Drive' },
        { icon: 'clock',     title: 'Quick Turnaround', desc: 'Edited photos within 5 working days' }
      ]
    },
    {
      id: 'pkg_pre_01',
      category: 'prewedding',
      name: 'Golden Hour Pre-Wedding',
      tagline: 'Your love story, beautifully told',
      rating: 5.0,
      reviews: 194,
      duration: '4 Hours',
      image: 'assets/svc_prewedding.png',
      heroGradient: 'linear-gradient(135deg, #6B2E2E 0%, #C9786A 50%, #8B4A30 100%)',
      tiers: [
        { id: 'classic',   label: 'Classic',  desc: '100 edited photos • 1 location • Video teaser', price: 12000 },
        { id: 'premium',   label: 'Premium',  desc: '200 edited photos • 2 locations • Full video', price: 18000 },
        { id: 'cinematic', label: 'Cinematic', desc: '300 photos • 3 locations • Drone • Album', price: 28000 }
      ],
      inclusions: [
        { icon: 'map-pin',   title: 'Location Scouting', desc: 'We find the perfect backdrops in Ranchi' },
        { icon: 'video',     title: 'Videography',       desc: 'Cinematic short film of your love story' },
        { icon: 'book-open', title: 'Printed Album',     desc: 'Premium flush-mount album (Platinum)' },
        { icon: 'sun',       title: 'Golden Hour Magic',  desc: 'Scheduled for the best natural light' }
      ]
    },
    {
      id: 'pkg_fam_01',
      category: 'family',
      name: 'Family Forever Session',
      tagline: 'Memories that last generations',
      rating: 4.8,
      reviews: 156,
      duration: '2.5 Hours',
      image: 'assets/svc_family.png',
      heroGradient: 'linear-gradient(135deg, #1E4D3A 0%, #5E9E7E 50%, #2E6A50 100%)',
      tiers: [
        { id: 'classic', label: 'Classic',  desc: '40 edited photos • Indoor studio • 1 setup', price: 4500 },
        { id: 'premium', label: 'Premium',  desc: '80 edited photos • Indoor + outdoor • 2 setups', price: 7000 },
        { id: 'deluxe',  label: 'Deluxe',   desc: '120 photos + album • Full day • Any location', price: 11000 }
      ],
      inclusions: [
        { icon: 'users',   title: 'Up to 8 Members',   desc: 'Extended family groups welcome' },
        { icon: 'image',   title: 'Wall Art Ready',    desc: 'Files optimised for large prints' },
        { icon: 'gift',    title: 'Gift Prints',       desc: 'Complimentary 5×7 prints (Deluxe)' },
        { icon: 'smile',   title: 'Fun Environment',   desc: 'Kids-friendly studio & props' }
      ]
    },
    {
      id: 'pkg_corp_01',
      category: 'corporate',
      name: 'Executive Headshot Suite',
      tagline: 'First impressions that open doors',
      rating: 4.9,
      reviews: 203,
      duration: '1.5 Hours',
      image: 'assets/svc_corporate.png',
      heroGradient: 'linear-gradient(135deg, #1A2E4A 0%, #5A7FB5 50%, #2A4A70 100%)',
      tiers: [
        { id: 'solo',  label: 'Solo',       desc: '20 edited headshots • 1 outfit • 2 backgrounds', price: 2800 },
        { id: 'exec',  label: 'Executive',  desc: '40 edited headshots • 3 outfits • All backgrounds', price: 4200 },
        { id: 'team',  label: 'Team (5+)',  desc: 'Team headshots • Same-day delivery • LinkedIn ready', price: 12000 }
      ],
      inclusions: [
        { icon: 'linkedin', title: 'LinkedIn Optimised', desc: 'Perfect aspect ratio for professional profiles' },
        { icon: 'zap',      title: 'Express Editing',    desc: 'Delivered within 48 hours' },
        { icon: 'monitor',  title: 'Web-Ready Files',    desc: 'Multiple sizes for all digital uses' },
        { icon: 'shield',   title: 'Commercial License', desc: 'Full rights for business use' }
      ]
    },
    {
      id: 'pkg_evt_01',
      category: 'events',
      name: 'Event Coverage Pro',
      tagline: 'Every milestone, perfectly preserved',
      rating: 4.7,
      reviews: 89,
      duration: '6 Hours',
      image: 'assets/svc_events.png',
      heroGradient: 'linear-gradient(135deg, #3D3000 0%, #C9A84C 50%, #6B5500 100%)',
      tiers: [
        { id: 'half', label: 'Half Day (4h)', desc: '200 edited photos • 1 photographer', price: 9000 },
        { id: 'full', label: 'Full Day (8h)', desc: '400 edited photos • 2 photographers', price: 15000 },
        { id: 'prem', label: 'Premium (8h)', desc: '500 photos + video + drone + album', price: 25000 }
      ],
      inclusions: [
        { icon: 'users',      title: 'Multiple Shooters', desc: '2 photographers for full coverage' },
        { icon: 'video',      title: 'Highlight Reel',    desc: '3-5 min event highlight video' },
        { icon: 'airplay',    title: 'Live Photo Wall',   desc: 'Real-time photo slideshow on-venue' },
        { icon: 'award',      title: 'Premium Albums',    desc: 'Flush-mount coffee table books' }
      ]
    },
    {
      id: 'pkg_prod_01',
      category: 'product',
      name: 'Product Photography Suite',
      tagline: 'Visuals that drive sales',
      rating: 4.8,
      reviews: 67,
      duration: '3 Hours',
      image: 'assets/svc_product.png',
      heroGradient: 'linear-gradient(135deg, #1A3040 0%, #6A8FA0 50%, #2A4A60 100%)',
      tiers: [
        { id: 'starter', label: 'Starter (10 items)', desc: '3 angles per product • White/dark bg', price: 4000 },
        { id: 'growth',  label: 'Growth (25 items)',  desc: '5 angles + lifestyle shots', price: 8500 },
        { id: 'brand',   label: 'Brand (50 items)',   desc: '360° shots + video loops + Instagram ready', price: 15000 }
      ],
      inclusions: [
        { icon: 'package',   title: 'Product Styling',   desc: 'Professional prop and layout setup' },
        { icon: 'layers',    title: 'Multiple Angles',    desc: 'Up to 5 angles per product' },
        { icon: 'shopping-bag', title: 'E-commerce Ready', desc: 'Amazon, Flipkart, Shopify optimised' },
        { icon: 'film',      title: 'Video Loops',        desc: '15-sec promo loops (Brand plan)' }
      ]
    },
    // ---- NEW PORTRAIT PACKAGES ----
    {
      id: 'pkg_port_02',
      category: 'portrait',
      name: 'Outdoor Natural Light',
      tagline: 'Sun-kissed photos in beautiful locations',
      rating: 4.8,
      reviews: 145,
      duration: '1.5 Hours',
      image: 'assets/svc_portrait.png',
      heroGradient: 'linear-gradient(135deg, #A88730 0%, #C9A84C 50%, #EDD68A 100%)',
      tiers: [
        { id: 'standard', label: 'Standard', desc: '25 edited photos • 1 location', price: 3000 },
        { id: 'pro',   label: 'Pro',   desc: '50 edited photos • 2 locations', price: 5000 }
      ],
      inclusions: [
        { icon: 'sun', title: 'Natural Lighting', desc: 'Shot during golden hour' },
        { icon: 'map-pin', title: 'Location Guide', desc: 'List of top outdoor spots' },
        { icon: 'edit', title: 'Vibrant Edits', desc: 'Colour corrected & retouched' }
      ]
    },
    {
      id: 'pkg_port_03',
      category: 'portrait',
      name: 'Creative Fashion Editorial',
      tagline: 'High-end styling and dramatic lighting',
      rating: 5.0,
      reviews: 89,
      duration: '3 Hours',
      image: 'assets/svc_portrait.png',
      heroGradient: 'linear-gradient(135deg, #181818 0%, #3D3830 50%, #0D0D0D 100%)',
      tiers: [
        { id: 'editorial', label: 'Editorial', desc: '30 high-end retouched photos', price: 8000 },
        { id: 'campaign',   label: 'Campaign',   desc: '60 photos • Lookbook layout', price: 15000 }
      ],
      inclusions: [
        { icon: 'star', title: 'Magazine Quality', desc: 'High-end skin retouching' },
        { icon: 'user', title: 'Styling Assist', desc: 'Pose and outfit guidance' },
        { icon: 'camera', title: 'Creative Sets', desc: 'Gels and dramatic shadows' }
      ]
    },
    // ---- NEW PRE-WEDDING PACKAGES ----
    {
      id: 'pkg_pre_02',
      category: 'prewedding',
      name: 'Studio Concept Pre-Wedding',
      tagline: 'Themed indoor sets without weather worries',
      rating: 4.9,
      reviews: 112,
      duration: '3 Hours',
      image: 'assets/svc_prewedding.png',
      heroGradient: 'linear-gradient(135deg, #4A2040 0%, #7B3E6A 50%, #3D1A30 100%)',
      tiers: [
        { id: 'basic', label: 'Basic', desc: '2 indoor sets • 50 edited photos', price: 10000 },
        { id: 'grand', label: 'Grand', desc: '4 indoor sets • 100 photos • Reel', price: 16000 }
      ],
      inclusions: [
        { icon: 'home', title: 'AC Studio', desc: 'Comfortable indoor environment' },
        { icon: 'heart', title: 'Props Included', desc: 'Vintage & modern themed props' },
        { icon: 'video', title: 'Instagram Reel', desc: '30s behind-the-scenes video' }
      ]
    },
    // ---- NEW FAMILY PACKAGES ----
    {
      id: 'pkg_fam_02',
      category: 'family',
      name: 'Maternity & Newborn Combo',
      tagline: 'Documenting your beautiful journey',
      rating: 5.0,
      reviews: 230,
      duration: 'Two Sessions',
      image: 'assets/svc_family.png',
      heroGradient: 'linear-gradient(135deg, #A86A8F 0%, #D89FBF 50%, #8A4A6F 100%)',
      tiers: [
        { id: 'essential', label: 'Essential', desc: '1 Maternity session + 1 Newborn session', price: 12000 },
        { id: 'cherish', label: 'Cherish', desc: 'Includes premium printed photobook', price: 18000 }
      ],
      inclusions: [
        { icon: 'heart', title: 'Safe Environment', desc: 'Baby-safe studio heating & props' },
        { icon: 'camera', title: 'Maternity Gowns', desc: 'Access to studio wardrobe' },
        { icon: 'book-open', title: 'Combined Album', desc: 'A single storybook of both sessions' }
      ]
    },
    // ---- NEW CORPORATE PACKAGES ----
    {
      id: 'pkg_corp_02',
      category: 'corporate',
      name: 'Office Lifestyle & Culture',
      tagline: 'Showcase your workspace and team spirit',
      rating: 4.8,
      reviews: 75,
      duration: '4 Hours',
      image: 'assets/svc_corporate.png',
      heroGradient: 'linear-gradient(135deg, #2A303A 0%, #4A5A6A 50%, #1A202A 100%)',
      tiers: [
        { id: 'startup', label: 'Startup', desc: 'Office interiors & candid team working', price: 15000 },
        { id: 'enterprise', label: 'Enterprise', desc: 'Full day coverage + leadership portraits', price: 28000 }
      ],
      inclusions: [
        { icon: 'briefcase', title: 'Brand Aligned', desc: 'Edited to match your brand colors' },
        { icon: 'users', title: 'Candid Moments', desc: 'Natural working environment shots' },
        { icon: 'monitor', title: 'Website Ready', desc: 'High-res horizontal shots for banners' }
      ]
    },
    // ---- NEW EVENTS PACKAGES ----
    {
      id: 'pkg_evt_02',
      category: 'events',
      name: 'Intimate Gathering & Birthdays',
      tagline: 'Perfect for small, private celebrations',
      rating: 4.9,
      reviews: 310,
      duration: '3 Hours',
      image: 'assets/svc_events.png',
      heroGradient: 'linear-gradient(135deg, #A84030 0%, #E86A50 50%, #8A2010 100%)',
      tiers: [
        { id: 'mini', label: 'Mini', desc: '1 photographer • 150 photos', price: 6000 },
        { id: 'party', label: 'Party', desc: '1 photographer + 1 videographer', price: 12000 }
      ],
      inclusions: [
        { icon: 'gift', title: 'Focus on Details', desc: 'Decor, cake, and candid reactions' },
        { icon: 'users', title: 'Group Portraits', desc: 'Organised family & friends shots' },
        { icon: 'download', title: 'Quick Link', desc: 'Shareable gallery for guests' }
      ]
    },
    // ---- NEW PRODUCT PACKAGES ----
    {
      id: 'pkg_prod_02',
      category: 'product',
      name: 'Food & Beverage Styling',
      tagline: 'Mouth-watering shots for menus and social media',
      rating: 5.0,
      reviews: 142,
      duration: 'Half Day',
      image: 'assets/svc_product.png',
      heroGradient: 'linear-gradient(135deg, #D88A30 0%, #F8B05A 50%, #A85A10 100%)',
      tiers: [
        { id: 'menu', label: 'Menu Basics', desc: '15 dishes • Clean background', price: 8000 },
        { id: 'social', label: 'Social Media', desc: '30 styled shots • Action shots (pours, dips)', price: 16000 }
      ],
      inclusions: [
        { icon: 'coffee', title: 'Food Styling', desc: 'Fresh ingredients & prop arranging' },
        { icon: 'sun', title: 'Lighting Craft', desc: 'Soft directional light for texture' },
        { icon: 'monitor', title: 'Social Cropping', desc: '1:1 and 4:5 ratios provided' }
      ]
    }
  ],

  // ── PHOTOGRAPHERS ───────────────────────────────────────
  photographers: [
    {
      id: 'ph_01',
      name: 'Arjun Verma',
      specialization: 'Portrait & Wedding',
      experience: '8 years',
      rating: 5.0,
      shoots: 620,
      bio: 'Arjun is a seasoned storyteller with a cinematic eye. His portraits capture raw emotion with a timeless aesthetic. Former National Geographic contributor.',
      initials: 'AV',
      color: '#7B5EA7',
      portfolioColors: ['#3D2060','#7B5EA7','#C9A84C','#4A3080','#9E7FCC','#5A3090']
    },
    {
      id: 'ph_02',
      name: 'Priya Sharma',
      specialization: 'Pre-Wedding & Fashion',
      experience: '6 years',
      rating: 4.9,
      shoots: 410,
      bio: 'Priya brings a fashion editorial sensibility to every shoot. Her soft, romantic style has graced numerous regional wedding magazines.',
      initials: 'PS',
      color: '#C9786A',
      portfolioColors: ['#6B2E2E','#C9786A','#F5D0C0','#8B4A30','#E8A090','#4A2020']
    },
    {
      id: 'ph_03',
      name: 'Rishi Gupta',
      specialization: 'Corporate & Events',
      experience: '10 years',
      rating: 4.8,
      shoots: 890,
      bio: 'Rishi\'s sharp, clean approach to corporate photography has served over 200 businesses in Jharkhand. Trusted by Fortune 500 regional offices.',
      initials: 'RG',
      color: '#5A7FB5',
      portfolioColors: ['#1A2E4A','#5A7FB5','#E8F0FF','#2A4A70','#8AB0D8','#0A1A30']
    },
    {
      id: 'ph_04',
      name: 'Kavya Nair',
      specialization: 'Family & Kids',
      experience: '5 years',
      rating: 4.9,
      shoots: 340,
      bio: 'Kavya has a magical ability to bring out genuine smiles and laughter. Her family sessions feel like play dates, not photo shoots.',
      initials: 'KN',
      color: '#5E9E7E',
      portfolioColors: ['#1E4D3A','#5E9E7E','#C0F0D8','#2E6A50','#90D0B0','#0E3020']
    },
    {
      id: 'ph_05',
      name: 'Dev Mishra',
      specialization: 'Product & Commercial',
      experience: '7 years',
      rating: 4.7,
      shoots: 520,
      bio: 'Dev\'s meticulous attention to detail and lighting expertise makes products look irresistible. His work has boosted e-commerce conversion by 40% for clients.',
      initials: 'DM',
      color: '#6A8FA0',
      portfolioColors: ['#1A3040','#6A8FA0','#C0E0F0','#2A4A60','#90C0D8','#0A2030']
    }
  ],

  // ── TIME SLOTS ──────────────────────────────────────────
  timeSlots: [
    { id: 'ts_01', label: '08:00 AM', available: true },
    { id: 'ts_02', label: '09:30 AM', available: false },
    { id: 'ts_03', label: '11:00 AM', available: true },
    { id: 'ts_04', label: '12:30 PM', available: false },
    { id: 'ts_05', label: '02:00 PM', available: true },
    { id: 'ts_06', label: '03:30 PM', available: true },
    { id: 'ts_07', label: '05:00 PM', available: false },
    { id: 'ts_08', label: '06:30 PM', available: true },
  ],

  // ── ADD-ONS ─────────────────────────────────────────────
  addons: [
    {
      id: 'ao_makeup',
      name: 'Professional Makeup Artist',
      desc: 'Bridal/fashion makeup by certified artists. Includes touch-ups throughout the session.',
      pricePerUnit: 2500,
      priceLabel: '₹2,500 per person',
      icon: 'sparkles',
      iconBg: '#3D1A3A',
      iconColor: '#D090E0',
      hasQty: true,
      maxQty: 4
    },
    {
      id: 'ao_extra_edits',
      name: 'Extra Edited Photos',
      desc: 'Get 20 additional professionally edited photos beyond your package limit.',
      pricePerUnit: 800,
      priceLabel: '₹800 per pack of 20',
      icon: 'image',
      iconBg: '#1A2E4A',
      iconColor: '#5A7FB5',
      hasQty: true,
      maxQty: 5
    },
    {
      id: 'ao_prints',
      name: 'Premium Print Package',
      desc: '10 large-format prints (8×12") with UV lamination in a luxury box.',
      pricePerUnit: 3200,
      priceLabel: '₹3,200 per set',
      icon: 'printer',
      iconBg: '#2A1A00',
      iconColor: '#C9A84C',
      hasQty: false,
      maxQty: 1
    },
    {
      id: 'ao_video',
      name: 'Behind-the-Scenes Reel',
      desc: '60-second cinematic reel of your session — perfect for Instagram & memories.',
      pricePerUnit: 1800,
      priceLabel: '₹1,800 flat',
      icon: 'film',
      iconBg: '#1A3020',
      iconColor: '#5E9E7E',
      hasQty: false,
      maxQty: 1
    }
  ],

  // ── PROMO CODES ─────────────────────────────────────────
  promoCodes: {
    'LENS10': { discount: 10, type: 'percent', label: '10% off' },
    'FIRST15': { discount: 15, type: 'percent', label: '15% off for first-timers' },
    'SAVE500': { discount: 500, type: 'flat', label: '₹500 off' },
    'RANCHI20': { discount: 20, type: 'percent', label: '20% off — Ranchi special' }
  },

  // ── NOTIFICATIONS ───────────────────────────────────────
  notifications: [
    {
      id: 'n_01',
      type: 'booking_confirmed',
      title: 'Booking Confirmed! 🎉',
      body: 'Your Pre-Wedding session on Jul 20 at 11:00 AM is confirmed. Booking ID: LC-2024-0891',
      time: '2 min ago',
      unread: true,
      action: 'history'
    },
    {
      id: 'n_02',
      type: 'reminder',
      title: 'Session Tomorrow',
      body: 'Reminder: Your Portrait Session is tomorrow at 02:00 PM. Please arrive 15 minutes early.',
      time: '1 day ago',
      unread: true,
      action: 'history'
    },
    {
      id: 'n_03',
      type: 'photos_ready',
      title: 'Your Photos Are Ready! 📸',
      body: 'Your edited photos from the July 10 Family Session are ready. Tap to view & download.',
      time: '3 days ago',
      unread: false,
      action: 'history'
    },
    {
      id: 'n_04',
      type: 'promo',
      title: 'Exclusive Offer: RANCHI20',
      body: 'Use code RANCHI20 to get 20% off your next booking. Valid till Jul 31.',
      time: '5 days ago',
      unread: false,
      action: 'home'
    },
    {
      id: 'n_05',
      type: 'review',
      title: 'How was your session?',
      body: 'Rate your Corporate Headshot experience with Rishi Gupta.',
      time: '1 week ago',
      unread: false,
      action: 'history'
    }
  ],

  // ── SAMPLE BOOKINGS ─────────────────────────────────────
  sampleBookings: [
    {
      id: 'LC-2024-0891',
      status: 'upcoming',
      service: 'Pre-Wedding Shoot',
      package: 'Golden Hour Pre-Wedding — Premium',
      photographer: 'Arjun Verma',
      date: 'Sunday, 20 July 2025',
      time: '11:00 AM',
      duration: '4 Hours',
      location: 'LensCraft Studio + Dimna Lake',
      amount: 18000,
      paid: 9000,
      balance: 9000
    },
    {
      id: 'LC-2024-0756',
      status: 'completed',
      service: 'Family Session',
      package: 'Family Forever — Premium',
      photographer: 'Kavya Nair',
      date: 'Saturday, 10 July 2025',
      time: '02:00 PM',
      duration: '2.5 Hours',
      location: 'LensCraft Studio',
      amount: 7000,
      paid: 7000,
      balance: 0
    },
    {
      id: 'LC-2024-0621',
      status: 'completed',
      service: 'Corporate Headshots',
      package: 'Executive Headshot — Solo',
      photographer: 'Rishi Gupta',
      date: 'Friday, 28 June 2025',
      time: '10:00 AM',
      duration: '1.5 Hours',
      location: 'LensCraft Studio',
      amount: 2800,
      paid: 2800,
      balance: 0
    },
    {
      id: 'LC-2024-0512',
      status: 'cancelled',
      service: 'Portrait Session',
      package: 'Studio Portrait — Gold',
      photographer: 'Priya Sharma',
      date: 'Monday, 15 June 2025',
      time: '09:30 AM',
      duration: '2 Hours',
      location: 'LensCraft Studio',
      amount: 5500,
      paid: 2750,
      refund: 2750
    }
  ],

  // ── MONTHS ──────────────────────────────────────────────
  months: ['January','February','March','April','May','June','July','August','September','October','November','December'],
  days:   ['Su','Mo','Tu','We','Th','Fr','Sa']
};
