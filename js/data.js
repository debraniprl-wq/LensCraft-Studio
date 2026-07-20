// ============================================================
// LENSCRAFT STUDIO — MOCK DATA  (Expanded v2)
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
    totalReviews: 1247,
    yearsActive: 8,
    sessionsDone: 4800
  },

  // ── SERVICE CATEGORIES ──────────────────────────────────
  categories: [
    { id: 'portrait',    label: 'Portraits',      icon: 'user',       color: '#7B5EA7', image: 'assets/svc_portrait.png' },
    { id: 'prewedding',  label: 'Pre-Wedding',    icon: 'heart',      color: '#C9786A', image: 'assets/svc_prewedding.png' },
    { id: 'wedding',     label: 'Wedding',        icon: 'ring',       color: '#C9A84C', image: 'assets/svc_events.png' },
    { id: 'family',      label: 'Family',         icon: 'users',      color: '#5E9E7E', image: 'assets/svc_family.png' },
    { id: 'corporate',   label: 'Corporate',      icon: 'briefcase',  color: '#5A7FB5', image: 'assets/svc_corporate.png' },
    { id: 'events',      label: 'Events',         icon: 'star',       color: '#E88A40', image: 'assets/svc_events_dedicated.png' },
    { id: 'product',     label: 'Product',        icon: 'camera',     color: '#6A8FA0', image: 'assets/svc_product.png' },
    { id: 'fashion',     label: 'Fashion',        icon: 'sparkles',   color: '#C078B0', image: 'assets/svc_fashion.png' },
    { id: 'newborn',     label: 'Newborn',        icon: 'baby',       color: '#E8A090', image: 'assets/svc_newborn.png' },
  ],

  // ── PACKAGES ────────────────────────────────────────────
  packages: [
    // ─ PORTRAITS ─
    {
      id: 'pkg_port_01',
      category: 'portrait',
      name: 'Studio Portrait Session',
      tagline: 'Professional portraits that define you',
      badge: 'Best Seller',
      rating: 4.9, reviews: 312,
      duration: '2 Hours',
      image: 'assets/svc_portrait.png',
      heroGradient: 'linear-gradient(135deg, #3D2060 0%, #7B5EA7 50%, #4A3080 100%)',
      tiers: [
        { id: 'silver', label: 'Silver',   desc: '30 edited digital photos • 1 backdrop • 1 outfit',              price: 3500 },
        { id: 'gold',   label: 'Gold',     desc: '60 edited digital photos • 3 backdrops • 2 outfits',            price: 5500 },
        { id: 'plat',   label: 'Platinum', desc: '100 edited + album • All backdrops • Unlimited outfits',        price: 8500 }
      ],
      inclusions: [
        { icon: 'camera',    title: 'Studio Setup',      desc: 'Professional lighting & backdrops' },
        { icon: 'edit',      title: 'Expert Editing',    desc: 'Colour grading & retouching' },
        { icon: 'download',  title: 'Digital Delivery',  desc: 'High-res files via Google Drive' },
        { icon: 'clock',     title: 'Quick Turnaround',  desc: 'Edited photos within 5 working days' },
        { icon: 'image',     title: 'Contact Sheets',    desc: 'All raw selects shared for your pick' }
      ]
    },
    {
      id: 'pkg_port_02',
      category: 'portrait',
      name: 'Outdoor Natural Light',
      tagline: 'Sun-kissed photos in scenic Ranchi locations',
      badge: 'Popular',
      rating: 4.8, reviews: 198,
      duration: '1.5 Hours',
      image: 'assets/svc_portrait.png',
      heroGradient: 'linear-gradient(135deg, #A88730 0%, #C9A84C 50%, #EDD68A 100%)',
      tiers: [
        { id: 'standard', label: 'Standard', desc: '25 edited photos • 1 location • Basic retouch',   price: 3000 },
        { id: 'pro',      label: 'Pro',      desc: '50 edited photos • 2 locations • Full retouch',   price: 5000 },
        { id: 'signature', label: 'Signature', desc: '80 photos • 3 locations • Magazine-grade edit', price: 8000 }
      ],
      inclusions: [
        { icon: 'sun',     title: 'Golden Hour',      desc: 'Scheduled for perfect natural light' },
        { icon: 'map-pin', title: 'Location Scouted', desc: 'Tagore Hill, Nakshatra Van, Jubilee Park' },
        { icon: 'edit',    title: 'Vibrant Edits',    desc: 'Colour corrected & skin-smoothed' },
        { icon: 'share-2', title: 'Social Ready',     desc: 'Web + print res both provided' }
      ]
    },
    {
      id: 'pkg_port_03',
      category: 'portrait',
      name: 'Creative Fashion Editorial',
      tagline: 'High-end styling and dramatic studio lighting',
      badge: 'Premium',
      rating: 5.0, reviews: 97,
      duration: '3 Hours',
      image: 'assets/svc_portrait.png',
      heroGradient: 'linear-gradient(135deg, #181818 0%, #3D3830 50%, #0D0D0D 100%)',
      tiers: [
        { id: 'editorial', label: 'Editorial', desc: '30 high-end retouched photos • Gels & shadows',   price: 8000  },
        { id: 'campaign',  label: 'Campaign',  desc: '60 photos • Lookbook layout • Creative direction', price: 15000 },
        { id: 'cover',     label: 'Cover Shoot', desc: '100 photos • 2 looks • Full styling team',      price: 25000 }
      ],
      inclusions: [
        { icon: 'star',   title: 'Magazine Quality',  desc: 'High-end skin retouching & compositing' },
        { icon: 'user',   title: 'Pose Direction',    desc: 'Professional model-style guidance' },
        { icon: 'camera', title: 'Creative Sets',     desc: 'Coloured gels, fog, dramatic shadows' },
        { icon: 'zap',    title: 'Fast Turnaround',   desc: 'Gallery ready in 3 working days' }
      ]
    },

    // ─ PRE-WEDDING ─
    {
      id: 'pkg_pre_01',
      category: 'prewedding',
      name: 'Golden Hour Pre-Wedding',
      tagline: 'Your love story, beautifully told outdoors',
      badge: '⭐ Top Rated',
      rating: 5.0, reviews: 241,
      duration: '4 Hours',
      image: 'assets/svc_prewedding.png',
      heroGradient: 'linear-gradient(135deg, #6B2E2E 0%, #C9786A 50%, #8B4A30 100%)',
      tiers: [
        { id: 'classic',   label: 'Classic',   desc: '100 edited photos • 1 location • Video teaser',          price: 12000 },
        { id: 'premium',   label: 'Premium',   desc: '200 edited photos • 2 locations • Full video',           price: 18000 },
        { id: 'cinematic', label: 'Cinematic', desc: '300 photos • 3 locations • Drone • Flush Album',         price: 28000 }
      ],
      inclusions: [
        { icon: 'map-pin',   title: 'Location Scouting', desc: 'Dimna Lake, Hundru Falls, Pahari Mandir' },
        { icon: 'video',     title: 'Videography',       desc: 'Cinematic short film included' },
        { icon: 'book-open', title: 'Printed Album',     desc: 'Premium flush-mount album (Cinematic)' },
        { icon: 'sun',       title: 'Golden Hour Magic', desc: 'Scheduled for best natural light' },
        { icon: 'airplay',   title: 'Drone Shots',       desc: 'Aerial views for epic wide frames' }
      ]
    },
    {
      id: 'pkg_pre_02',
      category: 'prewedding',
      name: 'Studio Concept Pre-Wedding',
      tagline: 'Themed indoor sets without weather worries',
      badge: 'New',
      rating: 4.9, reviews: 134,
      duration: '3 Hours',
      image: 'assets/svc_prewedding.png',
      heroGradient: 'linear-gradient(135deg, #4A2040 0%, #7B3E6A 50%, #3D1A30 100%)',
      tiers: [
        { id: 'basic', label: 'Basic', desc: '2 indoor sets • 50 edited photos',              price: 10000 },
        { id: 'grand', label: 'Grand', desc: '4 indoor sets • 100 photos • Instagram Reel',   price: 16000 },
        { id: 'royal', label: 'Royal', desc: '6 sets • 160 photos • Short film + Reel',       price: 24000 }
      ],
      inclusions: [
        { icon: 'home',  title: 'AC Studio',       desc: 'Comfortable temperature-controlled space' },
        { icon: 'heart', title: 'Props Included',  desc: 'Vintage & modern themed props' },
        { icon: 'video', title: 'Instagram Reel',  desc: '30-sec behind-the-scenes content' },
        { icon: 'star',  title: 'Theme Guidance',  desc: 'Our team helps design your concept' }
      ]
    },

    // ─ WEDDING ─
    {
      id: 'pkg_wed_01',
      category: 'wedding',
      name: 'Full Wedding Coverage',
      tagline: 'Every ritual, every tear, every smile — captured',
      badge: 'All Inclusive',
      rating: 5.0, reviews: 189,
      duration: '12 Hours',
      image: 'assets/svc_events.png',
      heroGradient: 'linear-gradient(135deg, #4A2010 0%, #C9A84C 50%, #3D1A00 100%)',
      tiers: [
        { id: 'essential', label: 'Essential',   desc: '2 photographers • 500 photos • 1 videographer',           price: 45000 },
        { id: 'grandeur',  label: 'Grandeur',    desc: '3 photographers • 800 photos • 2 videographers • Drone',  price: 75000 },
        { id: 'legacy',    label: 'Legacy',      desc: 'Full team • 1200+ photos • Cinematic film • Album',       price: 120000 }
      ],
      inclusions: [
        { icon: 'users',      title: 'Full Team',        desc: 'Photographers + videographers + drone pilot' },
        { icon: 'video',      title: 'Highlight Film',   desc: '10–15 min cinematic wedding film' },
        { icon: 'book-open',  title: 'Premium Album',    desc: '40-page flush-mount coffee table book' },
        { icon: 'airplay',    title: 'Drone Coverage',   desc: 'Aerial mandap and venue views' },
        { icon: 'clock',      title: 'Live Event Wall',  desc: 'Same-day slideshow on projector' }
      ]
    },
    {
      id: 'pkg_wed_02',
      category: 'wedding',
      name: 'Engagement & Ring Ceremony',
      tagline: 'Capture the moment you said yes',
      badge: null,
      rating: 4.9, reviews: 155,
      duration: '4 Hours',
      image: 'assets/svc_events.png',
      heroGradient: 'linear-gradient(135deg, #6B2E2E 0%, #D4898A 50%, #4A1A1A 100%)',
      tiers: [
        { id: 'simple',   label: 'Simple',   desc: '1 photographer • 200 photos',             price: 15000 },
        { id: 'cinematic',label: 'Cinematic',desc: '1 photographer + 1 videographer • Reel',  price: 24000 },
        { id: 'deluxe',   label: 'Deluxe',   desc: '2 shooters • Drone • Album • BTS reel',   price: 38000 }
      ],
      inclusions: [
        { icon: 'heart',  title: 'Candid Moments', desc: 'Emotion-driven storytelling shots' },
        { icon: 'video',  title: 'Short Film',     desc: 'Beautiful 3-min cinematic video' },
        { icon: 'star',   title: 'Ring Close-ups', desc: 'Macro detail shots of the ring' },
        { icon: 'share-2',title: 'Social Reels',   desc: 'Vertical cut optimised for Instagram' }
      ]
    },

    // ─ FAMILY ─
    {
      id: 'pkg_fam_01',
      category: 'family',
      name: 'Family Forever Session',
      tagline: 'Memories that last generations',
      badge: 'Best Seller',
      rating: 4.8, reviews: 203,
      duration: '2.5 Hours',
      image: 'assets/svc_family.png',
      heroGradient: 'linear-gradient(135deg, #1E4D3A 0%, #5E9E7E 50%, #2E6A50 100%)',
      tiers: [
        { id: 'classic', label: 'Classic', desc: '40 edited photos • Indoor studio • 1 setup',        price: 4500 },
        { id: 'premium', label: 'Premium', desc: '80 edited photos • Indoor + outdoor • 2 setups',    price: 7000 },
        { id: 'deluxe',  label: 'Deluxe',  desc: '120 photos + album • Full day • Any location',      price: 11000 }
      ],
      inclusions: [
        { icon: 'users',  title: 'Up to 12 Members', desc: 'Extended family groups welcome' },
        { icon: 'image',  title: 'Wall Art Ready',   desc: 'Files optimised for large prints' },
        { icon: 'gift',   title: 'Gift Prints',      desc: 'Complimentary 5×7 prints (Deluxe)' },
        { icon: 'smile',  title: 'Fun Environment',  desc: 'Kids-friendly studio & props' }
      ]
    },
    {
      id: 'pkg_fam_02',
      category: 'family',
      name: 'Maternity & Bump Session',
      tagline: 'Celebrating the glow of motherhood',
      badge: 'Trending',
      rating: 5.0, reviews: 178,
      duration: '1.5 Hours',
      image: 'assets/svc_family.png',
      heroGradient: 'linear-gradient(135deg, #A86A8F 0%, #D89FBF 50%, #8A4A6F 100%)',
      tiers: [
        { id: 'bloom',  label: 'Bloom',   desc: '30 edited photos • Studio • Gown provided',   price: 5000 },
        { id: 'glow',   label: 'Glow',    desc: '60 photos • Studio + outdoor • Partner incl', price: 8500 },
        { id: 'cherish',label: 'Cherish', desc: '100 photos • Premium gown • Printed canvas',  price: 14000 }
      ],
      inclusions: [
        { icon: 'heart',     title: 'Maternity Gowns', desc: 'Access to 20+ studio wardrobe gowns' },
        { icon: 'camera',    title: 'Belly Focus',     desc: 'Artistic bump photography compositions' },
        { icon: 'book-open', title: 'Canvas Print',    desc: 'Large canvas included (Cherish tier)' },
        { icon: 'star',      title: 'Partner Welcome', desc: 'Couple shots included in Glow+' }
      ]
    },

    // ─ NEWBORN ─
    {
      id: 'pkg_new_01',
      category: 'newborn',
      name: 'Newborn Dream Session',
      tagline: 'The tiniest moments are the most precious',
      badge: '❤️ Fan Favourite',
      rating: 5.0, reviews: 294,
      duration: '3 Hours',
      image: 'assets/svc_newborn.png',
      heroGradient: 'linear-gradient(135deg, #D0B8A8 0%, #E8D8C8 50%, #B89888 100%)',
      tiers: [
        { id: 'sweet',   label: 'Sweet',    desc: '30 posed newborn photos • 2 setups',              price: 6000  },
        { id: 'family',  label: 'Family',   desc: '60 photos • Includes parents & siblings',          price: 9500  },
        { id: 'forever', label: 'Forever',  desc: '100 photos + album + framed canvas print',         price: 16000 }
      ],
      inclusions: [
        { icon: 'heart',  title: 'Baby-Safe Studio',  desc: 'Heated room, safe posing techniques' },
        { icon: 'star',   title: 'Props & Wraps',     desc: '50+ premium wraps, baskets, headbands' },
        { icon: 'image',  title: 'Sibling Shots',     desc: 'Big brother/sister moments captured' },
        { icon: 'clock',  title: 'Flexible Timing',   desc: 'Sessions timed around baby\'s sleep' }
      ]
    },

    // ─ CORPORATE ─
    {
      id: 'pkg_corp_01',
      category: 'corporate',
      name: 'Executive Headshot Suite',
      tagline: 'First impressions that open doors',
      badge: 'LinkedIn Ready',
      rating: 4.9, reviews: 267,
      duration: '1.5 Hours',
      image: 'assets/svc_corporate.png',
      heroGradient: 'linear-gradient(135deg, #1A2E4A 0%, #5A7FB5 50%, #2A4A70 100%)',
      tiers: [
        { id: 'solo',  label: 'Solo',       desc: '20 edited headshots • 1 outfit • 2 backgrounds',        price: 2800  },
        { id: 'exec',  label: 'Executive',  desc: '40 edited headshots • 3 outfits • All backgrounds',     price: 4200  },
        { id: 'team',  label: 'Team (5+)',  desc: 'Team headshots • Same-day delivery • LinkedIn ready',   price: 12000 }
      ],
      inclusions: [
        { icon: 'zap',     title: 'Express Editing',    desc: 'Delivered within 48 hours' },
        { icon: 'monitor', title: 'Web-Ready Files',    desc: 'Multiple sizes for all digital uses' },
        { icon: 'shield',  title: 'Commercial License', desc: 'Full rights for business use' },
        { icon: 'star',    title: 'Retouching Included',desc: 'Skin, colour and shadow corrected' }
      ]
    },
    {
      id: 'pkg_corp_02',
      category: 'corporate',
      name: 'Office Lifestyle & Culture',
      tagline: 'Showcase your workspace, team and brand',
      badge: 'Brand Builder',
      rating: 4.8, reviews: 92,
      duration: '4 Hours',
      image: 'assets/svc_corporate.png',
      heroGradient: 'linear-gradient(135deg, #2A303A 0%, #4A5A6A 50%, #1A202A 100%)',
      tiers: [
        { id: 'startup',    label: 'Startup',    desc: 'Office interiors & candid team shots • 80 photos',   price: 15000 },
        { id: 'scale',      label: 'Scale',      desc: 'Half-day • 150 photos • Products + team',            price: 22000 },
        { id: 'enterprise', label: 'Enterprise', desc: 'Full day • 300+ photos • Leadership portraits',      price: 38000 }
      ],
      inclusions: [
        { icon: 'briefcase', title: 'Brand Aligned',  desc: 'Edited to match your brand colors' },
        { icon: 'users',     title: 'Candid Culture', desc: 'Natural working environment shots' },
        { icon: 'monitor',   title: 'Website Ready',  desc: 'High-res banners & thumbnail sizes' },
        { icon: 'film',      title: 'Promo Clip',     desc: '60-sec brand video (Enterprise)' }
      ]
    },

    // ─ EVENTS ─
    {
      id: 'pkg_evt_01',
      category: 'events',
      name: 'Event Coverage Pro',
      tagline: 'Every milestone, perfectly preserved',
      badge: 'Multi-Shooter',
      rating: 4.7, reviews: 118,
      duration: '6–8 Hours',
      image: 'assets/svc_events_dedicated.png',
      heroGradient: 'linear-gradient(135deg, #3D3000 0%, #C9A84C 50%, #6B5500 100%)',
      tiers: [
        { id: 'half', label: 'Half Day (4h)',  desc: '200 edited photos • 1 photographer',                 price: 9000  },
        { id: 'full', label: 'Full Day (8h)',  desc: '400 edited photos • 2 photographers',                price: 15000 },
        { id: 'prem', label: 'Premium (8h)',   desc: '500 photos + video + drone + album',                 price: 25000 }
      ],
      inclusions: [
        { icon: 'users',   title: 'Multiple Shooters', desc: '2 photographers for full coverage' },
        { icon: 'video',   title: 'Highlight Reel',   desc: '3–5 min event highlight video' },
        { icon: 'airplay', title: 'Live Photo Wall',  desc: 'Real-time photo slideshow on-venue' },
        { icon: 'award',   title: 'Premium Albums',   desc: 'Flush-mount coffee table books' }
      ]
    },
    {
      id: 'pkg_evt_02',
      category: 'events',
      name: 'Birthday & Intimate Gathering',
      tagline: 'Perfect for private celebrations under 100 guests',
      badge: 'Popular',
      rating: 4.9, reviews: 342,
      duration: '3 Hours',
      image: 'assets/svc_events_dedicated.png',
      heroGradient: 'linear-gradient(135deg, #A84030 0%, #E86A50 50%, #8A2010 100%)',
      tiers: [
        { id: 'mini',  label: 'Mini',  desc: '1 photographer • 150 photos',               price: 6000  },
        { id: 'party', label: 'Party', desc: '1 photographer + 1 videographer • Reel',    price: 12000 },
        { id: 'grand', label: 'Grand', desc: '2 shooters + drone + same-day teaser',      price: 20000 }
      ],
      inclusions: [
        { icon: 'gift',     title: 'Decor Focused', desc: 'Cake, balloons, candid reactions' },
        { icon: 'users',    title: 'Group Portraits',desc: 'Organised family & friends shots' },
        { icon: 'download', title: 'Guest Gallery',  desc: 'Shareable link for all guests' },
        { icon: 'video',    title: 'Highlight Reel', desc: '60-sec party reel for Instagram' }
      ]
    },

    // ─ PRODUCT ─
    {
      id: 'pkg_prod_01',
      category: 'product',
      name: 'Product Photography Suite',
      tagline: 'Visuals that drive sales and brand trust',
      badge: 'E-Commerce Ready',
      rating: 4.8, reviews: 89,
      duration: '3 Hours',
      image: 'assets/svc_product.png',
      heroGradient: 'linear-gradient(135deg, #1A3040 0%, #6A8FA0 50%, #2A4A60 100%)',
      tiers: [
        { id: 'starter', label: 'Starter (10)',  desc: '3 angles per product • White/dark bg',                 price: 4000  },
        { id: 'growth',  label: 'Growth (25)',   desc: '5 angles + lifestyle shots',                           price: 8500  },
        { id: 'brand',   label: 'Brand (50+)',   desc: '360° shots + video loops + social-ready crops',        price: 15000 }
      ],
      inclusions: [
        { icon: 'package',     title: 'Product Styling',  desc: 'Professional prop and layout setup' },
        { icon: 'layers',      title: 'Multiple Angles',  desc: 'Up to 5 angles per product' },
        { icon: 'shopping-bag',title: 'E-com Ready',      desc: 'Amazon, Flipkart, Shopify optimised' },
        { icon: 'film',        title: 'Video Loops',      desc: '15-sec promo loops (Brand plan)' }
      ]
    },
    {
      id: 'pkg_prod_02',
      category: 'product',
      name: 'Food & Beverage Styling',
      tagline: 'Mouth-watering shots for menus and social media',
      badge: 'Restaurant Fav',
      rating: 5.0, reviews: 167,
      duration: 'Half Day',
      image: 'assets/svc_product.png',
      heroGradient: 'linear-gradient(135deg, #D88A30 0%, #F8B05A 50%, #A85A10 100%)',
      tiers: [
        { id: 'menu',   label: 'Menu Basics',   desc: '15 dishes • Clean background • 2 angles',           price: 8000  },
        { id: 'social', label: 'Social Media',  desc: '30 styled shots • Action shots (pours, dips)',      price: 16000 },
        { id: 'brand',  label: 'Brand Film',    desc: '50 photos + 3 hero video clips • Full props',       price: 28000 }
      ],
      inclusions: [
        { icon: 'coffee',  title: 'Food Styling', desc: 'Fresh ingredients & prop arranging' },
        { icon: 'sun',     title: 'Lighting Craft',desc: 'Soft directional light for texture' },
        { icon: 'monitor', title: 'Social Crops', desc: '1:1 and 4:5 ratios for all platforms' },
        { icon: 'film',    title: 'Video Pours',  desc: 'Slow-mo pour/drizzle action shots' }
      ]
    },

    // ─ FASHION ─
    {
      id: 'pkg_fas_01',
      category: 'fashion',
      name: 'Fashion Lookbook',
      tagline: 'For models, designers and influencers',
      badge: 'Influencer Pick',
      rating: 4.9, reviews: 124,
      duration: '4 Hours',
      image: 'assets/svc_fashion.png',
      heroGradient: 'linear-gradient(135deg, #3A1040 0%, #8B3A8A 50%, #2A0A30 100%)',
      tiers: [
        { id: 'reel',    label: 'Reel Package', desc: '5 outfit looks • 40 photos + 3 reels',   price: 12000 },
        { id: 'book',    label: 'Lookbook',     desc: '10 looks • 100 photos • Printed book',   price: 22000 },
        { id: 'collab',  label: 'Collab Shoot', desc: 'Brand collab • 15 looks • Video + print',price: 35000 }
      ],
      inclusions: [
        { icon: 'star',   title: 'Pose Coaching',  desc: 'Professional model direction throughout' },
        { icon: 'camera', title: 'Studio + Street',desc: 'Mix of controlled and outdoor environments' },
        { icon: 'film',   title: 'Reels Included', desc: '30–60 sec short-form video content' },
        { icon: 'image',  title: 'Lookbook Print', desc: 'A4 luxury printed portfolio (Lookbook+)' }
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
      shoots: 820,
      bio: 'Arjun is a seasoned storyteller with a cinematic eye. His portraits capture raw emotion with a timeless aesthetic. Former National Geographic contributor with work across 12 countries.',
      initials: 'AV',
      color: '#7B5EA7',
      portfolioColors: ['#3D2060','#7B5EA7','#C9A84C','#4A3080','#9E7FCC','#5A3090'],
      badges: ['Wedding', 'Portrait', 'Pre-Wedding']
    },
    {
      id: 'ph_02',
      name: 'Priya Sharma',
      specialization: 'Pre-Wedding & Fashion',
      experience: '6 years',
      rating: 4.9,
      shoots: 540,
      bio: 'Priya brings a fashion editorial sensibility to every shoot. Her soft, romantic style has graced numerous regional wedding magazines. Trained in Paris and Mumbai.',
      initials: 'PS',
      color: '#C9786A',
      portfolioColors: ['#6B2E2E','#C9786A','#F5D0C0','#8B4A30','#E8A090','#4A2020'],
      badges: ['Fashion', 'Pre-Wedding', 'Portrait']
    },
    {
      id: 'ph_03',
      name: 'Rishi Gupta',
      specialization: 'Corporate & Events',
      experience: '10 years',
      rating: 4.8,
      shoots: 1100,
      bio: 'Rishi\'s sharp, clean approach to corporate photography has served 300+ businesses across Jharkhand. Trusted by Fortune 500 regional offices and government agencies.',
      initials: 'RG',
      color: '#5A7FB5',
      portfolioColors: ['#1A2E4A','#5A7FB5','#E8F0FF','#2A4A70','#8AB0D8','#0A1A30'],
      badges: ['Corporate', 'Events', 'Headshots']
    },
    {
      id: 'ph_04',
      name: 'Kavya Nair',
      specialization: 'Family, Kids & Newborn',
      experience: '5 years',
      rating: 4.9,
      shoots: 460,
      bio: 'Kavya has a magical ability to bring out genuine smiles. Her family sessions feel like play dates, not photo shoots. Certified newborn posing specialist from BANPAS.',
      initials: 'KN',
      color: '#5E9E7E',
      portfolioColors: ['#1E4D3A','#5E9E7E','#C0F0D8','#2E6A50','#90D0B0','#0E3020'],
      badges: ['Family', 'Newborn', 'Maternity']
    },
    {
      id: 'ph_05',
      name: 'Dev Mishra',
      specialization: 'Product & Commercial',
      experience: '7 years',
      rating: 4.7,
      shoots: 680,
      bio: 'Dev\'s meticulous attention to detail and lighting expertise makes products look irresistible. His work has boosted e-commerce conversion by 40% for multiple D2C brands.',
      initials: 'DM',
      color: '#6A8FA0',
      portfolioColors: ['#1A3040','#6A8FA0','#C0E0F0','#2A4A60','#90C0D8','#0A2030'],
      badges: ['Product', 'Food', 'Commercial']
    },
    {
      id: 'ph_06',
      name: 'Sneha Pandey',
      specialization: 'Wedding & Events',
      experience: '9 years',
      rating: 5.0,
      shoots: 970,
      bio: 'Sneha\'s documentary-style wedding photography preserves moments as they unfold. Known for her emotional storytelling and ability to stay invisible while capturing everything.',
      initials: 'SP',
      color: '#C9A84C',
      portfolioColors: ['#4A3800','#C9A84C','#F8E898','#7A6020','#E8D070','#2A2000'],
      badges: ['Wedding', 'Events', 'Documentary']
    },
    {
      id: 'ph_07',
      name: 'Rohit Khanna',
      specialization: 'Fashion & Outdoor',
      experience: '4 years',
      rating: 4.8,
      shoots: 310,
      bio: 'Rohit is LensCraft\'s youngest and most daring photographer. His bold compositions and colour-forward editing have earned him features in Vogue India (digital) and Harper\'s Bazaar.',
      initials: 'RK',
      color: '#C078B0',
      portfolioColors: ['#3A1040','#8B3A8A','#D890D8','#2A0A30','#C060B0','#4A1A50'],
      badges: ['Fashion', 'Portrait', 'Editorial']
    },
    {
      id: 'ph_08',
      name: 'Meera Joshi',
      specialization: 'Maternity & Newborn',
      experience: '6 years',
      rating: 5.0,
      shoots: 390,
      bio: 'Meera specialises in the delicate, fleeting moments of new life. Her gentle approach and certified newborn safety training make her the most-booked specialist in the studio.',
      initials: 'MJ',
      color: '#E8A090',
      portfolioColors: ['#A86A8F','#D89FBF','#F8D0E8','#8A4A6F','#E890B0','#5A2A40'],
      badges: ['Newborn', 'Maternity', 'Family']
    }
  ],

  // ── TIME SLOTS ──────────────────────────────────────────
  timeSlots: [
    { id: 'ts_01', label: '07:30 AM', available: true  },
    { id: 'ts_02', label: '09:00 AM', available: false },
    { id: 'ts_03', label: '10:30 AM', available: true  },
    { id: 'ts_04', label: '12:00 PM', available: true  },
    { id: 'ts_05', label: '01:30 PM', available: false },
    { id: 'ts_06', label: '03:00 PM', available: true  },
    { id: 'ts_07', label: '04:30 PM', available: true  },
    { id: 'ts_08', label: '05:00 PM', available: false },
    { id: 'ts_09', label: '06:00 PM', available: true  },
    { id: 'ts_10', label: '07:30 PM', available: true  },
  ],

  // ── ADD-ONS ─────────────────────────────────────────────
  addons: [
    {
      id: 'ao_makeup',
      name: 'Professional Makeup Artist',
      desc: 'Bridal/fashion makeup by certified artists. Includes touch-ups throughout the session.',
      pricePerUnit: 2500, priceLabel: '₹2,500 per person',
      icon: 'sparkles', iconBg: '#3D1A3A', iconColor: '#D090E0',
      hasQty: true, maxQty: 4
    },
    {
      id: 'ao_hairstyle',
      name: 'Professional Hair Styling',
      desc: 'Blowout, waves, updos or any style — by experienced hair artists at the studio.',
      pricePerUnit: 1500, priceLabel: '₹1,500 per person',
      icon: 'star', iconBg: '#2A1A3A', iconColor: '#B090E0',
      hasQty: true, maxQty: 4
    },
    {
      id: 'ao_extra_edits',
      name: 'Extra Edited Photos (+20)',
      desc: 'Get 20 additional professionally edited photos beyond your package limit.',
      pricePerUnit: 800, priceLabel: '₹800 per pack of 20',
      icon: 'image', iconBg: '#1A2E4A', iconColor: '#5A7FB5',
      hasQty: true, maxQty: 5
    },
    {
      id: 'ao_express',
      name: 'Express 24-Hour Delivery',
      desc: 'Rush edit — receive your complete edited gallery within 24 hours of the session.',
      pricePerUnit: 2000, priceLabel: '₹2,000 flat',
      icon: 'zap', iconBg: '#2A2000', iconColor: '#C9A84C',
      hasQty: false, maxQty: 1
    },
    {
      id: 'ao_prints',
      name: 'Premium Print Package',
      desc: '10 large-format prints (8×12″) with UV lamination in a luxury gift box.',
      pricePerUnit: 3200, priceLabel: '₹3,200 per set',
      icon: 'printer', iconBg: '#2A1A00', iconColor: '#C9A84C',
      hasQty: false, maxQty: 1
    },
    {
      id: 'ao_album',
      name: 'Flush-Mount Photo Album',
      desc: 'Premium 20-page flush-mount album with lay-flat binding — perfect coffee table showpiece.',
      pricePerUnit: 5500, priceLabel: '₹5,500 per album',
      icon: 'book-open', iconBg: '#1A2A10', iconColor: '#5E9E7E',
      hasQty: false, maxQty: 1
    },
    {
      id: 'ao_video',
      name: 'Behind-the-Scenes Reel',
      desc: '60-second cinematic reel of your session — perfect for Instagram & lasting memories.',
      pricePerUnit: 1800, priceLabel: '₹1,800 flat',
      icon: 'film', iconBg: '#1A3020', iconColor: '#5E9E7E',
      hasQty: false, maxQty: 1
    },
    {
      id: 'ao_drone',
      name: 'Drone Aerial Photography',
      desc: 'Add breathtaking aerial shots of your venue or outdoor location. DJI Mavic 3 Pro used.',
      pricePerUnit: 4000, priceLabel: '₹4,000 flat',
      icon: 'airplay', iconBg: '#1A1A3A', iconColor: '#5A7FB5',
      hasQty: false, maxQty: 1
    }
  ],

  // ── PROMO CODES ─────────────────────────────────────────
  promoCodes: {
    'LENS10':    { discount: 10,   type: 'percent', label: '10% off any booking' },
    'FIRST15':   { discount: 15,   type: 'percent', label: '15% off for first-timers' },
    'SAVE500':   { discount: 500,  type: 'flat',    label: '₹500 off your total' },
    'RANCHI20':  { discount: 20,   type: 'percent', label: '20% off — Ranchi Pride special' },
    'WEDDING25': { discount: 25,   type: 'percent', label: '25% off wedding packages' },
    'NEWBORN':   { discount: 1000, type: 'flat',    label: '₹1,000 off newborn sessions' }
  },

  // ── NOTIFICATIONS ───────────────────────────────────────
  notifications: [
    {
      id: 'n_01', type: 'booking_confirmed',
      title: 'Booking Confirmed! 🎉',
      body: 'Your Pre-Wedding session on Jul 20 at 11:00 AM is confirmed. Booking ID: LC-2024-0891',
      time: '2 min ago', unread: true, action: 'history'
    },
    {
      id: 'n_02', type: 'reminder',
      title: 'Session Tomorrow ⏰',
      body: 'Reminder: Your Portrait Session is tomorrow at 02:00 PM. Please arrive 15 minutes early.',
      time: '1 day ago', unread: true, action: 'history'
    },
    {
      id: 'n_03', type: 'photos_ready',
      title: 'Your Photos Are Ready! 📸',
      body: 'Your edited photos from the July 10 Family Session are ready to download. 80 photos in gallery.',
      time: '3 days ago', unread: false, action: 'history'
    },
    {
      id: 'n_04', type: 'promo',
      title: 'Exclusive Offer: RANCHI20',
      body: 'Use code RANCHI20 to get 20% off your next booking. Valid till Jul 31.',
      time: '5 days ago', unread: false, action: 'home'
    },
    {
      id: 'n_05', type: 'review',
      title: 'How was your session?',
      body: 'Rate your Corporate Headshot experience with Rishi Gupta. Your feedback shapes our team.',
      time: '1 week ago', unread: false, action: 'history'
    },
    {
      id: 'n_06', type: 'promo',
      title: 'New: Drone Add-on Available',
      body: 'Aerial photography is now available as an add-on for pre-wedding and event packages!',
      time: '2 weeks ago', unread: false, action: 'services'
    },
    {
      id: 'n_07', type: 'booking_confirmed',
      title: 'Reschedule Confirmed',
      body: 'Your Family Session has been moved to August 3 at 10:30 AM. Same photographer: Kavya Nair.',
      time: '3 weeks ago', unread: false, action: 'history'
    },
    {
      id: 'n_08', type: 'photos_ready',
      title: 'Bonus Edit Delivered',
      body: 'Your extra 20 edited photos from the Corporate shoot are ready. Check your gallery link.',
      time: '1 month ago', unread: false, action: 'history'
    }
  ],

  // ── SAMPLE BOOKINGS ─────────────────────────────────────
  sampleBookings: [
    {
      id: 'LC-2024-0891',
      status: 'upcoming',
      service: 'Pre-Wedding Shoot',
      package: 'Golden Hour Pre-Wedding — Cinematic',
      photographer: 'Arjun Verma',
      date: 'Sunday, 20 July 2025',
      time: '11:00 AM',
      duration: '4 Hours',
      location: 'Dimna Lake, Jamshedpur',
      amount: 28000, paid: 14000, balance: 14000
    },
    {
      id: 'LC-2024-0923',
      status: 'upcoming',
      service: 'Newborn Session',
      package: 'Newborn Dream — Family',
      photographer: 'Meera Joshi',
      date: 'Friday, 25 July 2025',
      time: '10:30 AM',
      duration: '3 Hours',
      location: 'LensCraft Studio',
      amount: 9500, paid: 5000, balance: 4500
    },
    {
      id: 'LC-2024-0756',
      status: 'completed',
      service: 'Family Session',
      package: 'Family Forever — Deluxe',
      photographer: 'Kavya Nair',
      date: 'Saturday, 10 July 2025',
      time: '02:00 PM',
      duration: '2.5 Hours',
      location: 'LensCraft Studio',
      amount: 11000, paid: 11000, balance: 0
    },
    {
      id: 'LC-2024-0621',
      status: 'completed',
      service: 'Corporate Headshots',
      package: 'Executive Headshot — Team',
      photographer: 'Rishi Gupta',
      date: 'Friday, 28 June 2025',
      time: '10:00 AM',
      duration: '1.5 Hours',
      location: 'LensCraft Studio',
      amount: 12000, paid: 12000, balance: 0
    },
    {
      id: 'LC-2024-0512',
      status: 'cancelled',
      service: 'Portrait Session',
      package: 'Studio Portrait — Gold',
      photographer: 'Priya Sharma',
      date: 'Monday, 15 June 2025',
      time: '09:00 AM',
      duration: '2 Hours',
      location: 'LensCraft Studio',
      amount: 5500, paid: 2750, refund: 2750
    }
  ],

  // ── MONTHS ──────────────────────────────────────────────
  months: ['January','February','March','April','May','June','July','August','September','October','November','December'],
  days:   ['Su','Mo','Tu','We','Th','Fr','Sa']
};
