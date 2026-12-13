// Set to true once your /projects/<id>/{cover,full}.webp mockups are placed in D:\PortoFero2027\public\projects\.
export const USE_CLIENT_MOCKUPS = true;

export const CLIENT_FILTER_CATEGORIES = [
  { key: 'Recent', label: 'Recent' },
  { key: 'Design Studio', label: 'Design Studio', dot: 'dot-blue' },
  { key: 'E-Catalog', label: 'E-Catalog', dot: 'dot-green' },
  { key: 'Business & Services', label: 'Business & Services', dot: 'dot-yellow' },
  { key: 'Art Portfolio', label: 'Art Portfolio', dot: 'dot-red' }
];

export const CLIENTS = [
  {
    slug: 'artedesto',
    recentRank: 5,
    title: 'Arte Design Studio',
    location: 'Bandung, Indonesia',
    category: 'Design Studio',
    accent: 'blue',
    tagBadge: 'LUXURY RESIDENCE',
    domainPreview: 'artedesto.com',
    liveUrl: 'https://artedesto.com',
    thumbnail: '/projects/artedesto/cover.webp',
    fullMockup: '/projects/artedesto/full.webp',
    tagline:
      'Luxury residential architecture portfolio built for Principal Architect Rheinhard Ronny Lay in Indonesia.',
    summary:
      'Official portfolio website for Principal Architect Rheinhard Ronny Lay at Arte Design Studio (artedesto). Tailored to present luxury residential estates, private residences, and mansions across Indonesia with sharp typography, cinematic reels, and direct WhatsApp consultation scheduling.',
    highlights: [
      'Principal Architect showcase highlighting luxury residential and private mansion builds',
      'Curated architectural gallery paired with a cinematic video reel',
      'Direct appointment & consultation booking flow integrated with WhatsApp'
    ],
    stack: ['Vue.js', 'Tailwind CSS', 'Vercel', 'Cloudflare DNS'],
    sections: [
      { label: '01 · HERO SHOWCASE', title: 'Principal Architect Showcase (Rheinhard Ronny Lay)' },
      { label: '02 · ARCHITECTURE REEL', title: 'Luxury Residential Gallery & Cinematic Reel' },
      { label: '03 · CONSULTATION FLOW', title: 'Direct Appointment Booking via WhatsApp' }
    ]
  },
  {
    slug: 'gaweoemah',
    recentRank: 7,
    title: 'Gawe Oemah',
    location: 'Bontang, East Kalimantan',
    category: 'Design Studio',
    accent: 'blue',
    tagBadge: 'DESIGN & BUILD',
    domainPreview: 'gaweoemah.com',
    liveUrl: 'https://gaweoemah.com',
    thumbnail: '/projects/gaweoemah/cover.webp',
    fullMockup: '/projects/gaweoemah/full.webp',
    tagline:
      'Official platform for a Design, Build & Interior architecture studio based in Bontang, East Kalimantan.',
    summary:
      'Official digital platform for Gawe Oemah (Design & Build) in Bontang, East Kalimantan centered on the promise "Building a Home Made Effortless". Features a multi-sector portfolio spanning Residential, Commercial, and Industrial work (YS House, Studio GO, DD House), a transparent 6-stage build workflow, and direct consultation links.',
    highlights: [
      'Structured project catalog covering Residential, Commercial, and Industrial works',
      'Clear 6-stage Design & Build workflow from initial concept to turnkey handover',
      'Mobile-ready studio inquiry routing directly to WhatsApp consultation'
    ],
    stack: ['Vue.js', 'Tailwind CSS', 'Vercel'],
    sections: [
      { label: '01 · STUDIO HERO', title: 'Hero — "Building a Home Made Effortless" (Bontang, East Kalimantan)' },
      { label: '02 · WORK CATALOG', title: 'Project Catalog (YS House, Studio GO, DD House)' },
      { label: '03 · WORKFLOW & CONTACT', title: '6-Stage Design & Build Process & Direct WhatsApp Inquiry' }
    ]
  },
  {
    slug: 'udien',
    recentRank: 6,
    title: 'Istana Degan • Udien Barang Antique',
    location: 'Semarang, Indonesia',
    category: 'E-Catalog',
    accent: 'green',
    tagBadge: 'ANTIQUES CATALOG',
    domainPreview: 'udienbarangantique.com',
    liveUrl: 'https://udienbarangantique.com',
    thumbnail: '/projects/udien/cover.webp',
    fullMockup: '/projects/udien/full.webp',
    tagline:
      'Curated digital showcase of rare vintage and antique collectibles for Istana Degan in West Semarang.',
    summary:
      'Digital catalog showcasing rare antiques and vintage collectibles for "Istana Degan • Udien Barang Antique" in West Semarang. Presents organized inventory across carvings, ceramics, porcelain, vintage enamel signage, and antique clocks alongside an official BCA account verification banner for safe collector transactions and direct WhatsApp inquiries.',
    highlights: [
      'Category browsing for carvings, ceramics, porcelain, vintage signs, and clocks',
      'Verified BCA bank account banner to safeguard high-trust collector transactions',
      'Fast, lightweight catalog pages with one-tap WhatsApp condition inquiries'
    ],
    stack: ['HTML5', 'Tailwind CSS', 'JavaScript', 'WhatsApp Direct'],
    sections: [
      { label: '01 · HERITAGE HEADER', title: 'Istana Degan Header & Official BCA Account Verification' },
      { label: '02 · COLLECTIBLE ARCHIVE', title: 'Curated Inventory (Woodwork, Ceramics, Vintage Signs, Clocks)' },
      { label: '03 · COLLECTOR INQUIRY', title: 'Piece Condition Details & Direct WhatsApp Inquiry' }
    ]
  },
  {
    slug: 'tanari',
    recentRank: 3,
    title: 'Tanari Kitchenset',
    location: 'Citayam, Depok',
    category: 'Business & Services',
    accent: 'yellow',
    tagBadge: 'CUSTOM INTERIOR',
    domainPreview: 'tanari-kitchenset.netlify.app',
    liveUrl: 'https://tanari-kitchenset.netlify.app/',
    thumbnail: '/projects/tanari/cover.webp',
    fullMockup: '/projects/tanari/full.webp',
    tagline:
      'Custom kitchen set & bespoke interior landing page for Tanari Workshop in Citayam, Depok.',
    summary:
      'Promotional landing page for Tanari Kitchenset workshop located on Jl. Lurah Ripan, Citayam, Depok. Showcases bespoke kitchen sets, custom wardrobes, and TV backdrops with transparent quote requests and on-site measurement scheduling via WhatsApp.',
    highlights: [
      'Service spotlight covering custom kitchen sets, wardrobes, and TV backdrops',
      'Workshop location highlights tailored for Depok & Greater Jakarta homeowners',
      'Conversion-oriented CTA flow for price estimation and site survey booking'
    ],
    stack: ['HTML5', 'Tailwind CSS', 'Netlify'],
    sections: [
      { label: '01 · WORKSHOP HERO', title: 'Hero — Depok Custom Kitchen Set & Interior Specialist' },
      { label: '02 · SERVICE CATALOG', title: 'Core Services: Kitchen Sets, Wardrobes & TV Backdrops' },
      { label: '03 · SURVEY BOOKING', title: 'Citayam-Depok Workshop Info & WhatsApp Consultation' }
    ]
  },
  {
    slug: 'bangunrumah',
    recentRank: 4,
    title: 'JasaRumah.Bandung',
    location: 'Bandung & Cimahi',
    category: 'Business & Services',
    accent: 'yellow',
    tagBadge: 'CONTRACTOR BANDUNG',
    domainPreview: 'jasarumahbandung.netlify.app',
    liveUrl: 'https://jasarumahbandung.netlify.app/',
    thumbnail: '/projects/bangunrumah/cover.webp',
    fullMockup: '/projects/bangunrumah/full.webp',
    tagline:
      'Commercial landing page for residential construction and renovation across Bandung with upfront pricing.',
    summary:
      'Commercial service site for JasaRumah.Bandung (JRB.) serving residential new builds and home renovations across Bandung and Cimahi. Highlights upfront starting rates (from 4.5M IDR/m²), 4 primary service pillars, a structured 4-step workflow, and a free survey booking form.',
    highlights: [
      'Upfront pricing transparency starting from 4.5M IDR/m² build estimates',
      'Four-service architecture covering New Builds, Renovations, Interior & Design',
      'Structured 4-stage execution roadmap paired with a free on-site survey form'
    ],
    stack: ['HTML5', 'Tailwind CSS', 'JavaScript', 'Netlify'],
    sections: [
      { label: '01 · CONTRACTOR HERO', title: 'JasaRumah.Bandung Hero & Transparent 4.5M/m² Starting Estimate' },
      { label: '02 · FOUR PILLARS', title: 'Core Services (New Build, Renovation, Interior & Architecture)' },
      { label: '03 · PROCESS & SURVEY', title: '4-Step Execution Workflow & Free Site Survey Form' }
    ]
  },
  {
    slug: 'weddingbandungku',
    recentRank: 2,
    title: 'Wedding Bandung Ku',
    location: 'Gedebage, Bandung',
    category: 'Business & Services',
    accent: 'yellow',
    tagBadge: 'WEDDING ORGANIZER',
    domainPreview: 'weddingbandungku.com',
    liveUrl: 'https://weddingbandungku.com',
    thumbnail: '/projects/weddingbandungku/cover.webp',
    fullMockup: '/projects/weddingbandungku/full.webp',
    tagline:
      'Commercial showcase for a Bandung wedding organizer featuring transparent tiered package comparisons.',
    summary:
      'Official website for Wedding Bandung Ku (Premium Wedding Organizer in Gedebage, Bandung). Presents clear side-by-side comparisons across 3 tiered wedding packages (Intimate 55M, Grand 65M, Royal 89M), 6 integrated service modules, wedding highlight reels, and schedule inquiries via WhatsApp.',
    highlights: [
      'Side-by-side comparison of Intimate (55M), Grand (65M), and Royal (89M) packages',
      'Comprehensive 6-service breakdown covering coordination, decor, and production',
      'Embedded event showcase reel with instant date consultation via WhatsApp'
    ],
    stack: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    sections: [
      { label: '01 · EDITORIAL HERO', title: 'Hero — "Premium Wedding Organizer — Bandung"' },
      { label: '02 · WEDDING PACKAGES', title: 'Transparent Tier Comparison (Intimate 55M, Grand 65M, Royal 89M)' },
      { label: '03 · SHOWCASE & BOOKING', title: 'Wedding Film Highlights & WhatsApp Date Consultation' }
    ]
  },
  {
    slug: 'padakaryadesign',
    recentRank: 8,
    title: 'Padakarya Design',
    location: 'Bali, Indonesia',
    category: 'Design Studio',
    accent: 'blue',
    tagBadge: 'DESIGN & BUILD BALI',
    domainPreview: 'padakaryadesign.com',
    liveUrl: 'https://padakaryadesign.com',
    thumbnail: '/projects/Padakarya/cover.webp',
    fullMockup: '/projects/Padakarya/full.webp',
    tagline:
      'Tropical Bali architecture, interior, landscape & construction (Design & Build) portfolio spanning 15 case studies.',
    summary:
      'Official portfolio website for Padakarya Design (rooted in CV Pada Karya since 2013) in Bali, uniting Padakarya Design & Padakarya Construction in one ecosystem. Showcases 15 complete case studies powered by 180+ WebP-optimized assets, an infinite auto-scroll project carousel, case-study detail pages with a 3-discipline DED filter (Architecture, Structure, MEP), Presentation Deck mode, watermarked zoom/pan Lightbox, view-only Google Drive portfolio PDF link, and direct WhatsApp consultation.',
    highlights: [
      '15 tropical Bali villa case studies backed by 180+ WebP assets & an infinite auto-scroll carousel',
      'Case study detail view featuring a 3-discipline DED filter (Architecture, Structure, MEP) & Presentation Deck mode',
      'Watermarked zoom/pan Lightbox, view-only Google Drive PDF link & direct WhatsApp consultation'
    ],
    stack: ['Vue.js', 'Tailwind CSS', 'Vite', 'Netlify'],
    sections: [
      {
        label: '01 · PARALLAX HERO',
        title: 'Parallax Hero "Integrated Design & Build Partner" & 15-Project Auto-Scroll Carousel'
      },
      {
        label: '02 · CASE STUDIES',
        title: 'Case Study Pages (DED Filter: Architecture / Structure / MEP & Presentation Deck Mode)'
      },
      {
        label: '03 · WORKFLOW & DECK',
        title: 'Watermarked Zoom Lightbox, 5-Stage Workflow & View-Only Portfolio Link'
      }
    ]
  },
  {
    slug: 'mileniumsupercar',
    recentRank: 9,
    title: 'Milenium Supercar',
    location: 'Bintaro, South Tangerang',
    category: 'E-Catalog',
    accent: 'green',
    tagBadge: 'LUXURY SUPERCAR',
    domainPreview: 'mileniumsupercar.com',
    liveUrl: 'https://mileniumsupercar.com',
    thumbnail: '/projects/SupercarMilenium/cover.webp',
    fullMockup: '/projects/SupercarMilenium/full.webp',
    tagline:
      'Dynamic showroom catalog in Bursa Mobil Bintaro complete with a mobile-first Admin CRUD Dashboard.',
    summary:
      'Official digital showroom catalog for Milenium Supercar at Bursa Mobil Bintaro Blocks 11–13 Sector 7, South Tangerang. Combines a cinematic hero reel, real-time unit listings with READY/SOLD status badges, multi-photo gallery modals, showroom location & per-unit WhatsApp links, plus a dedicated mobile-first /admin dashboard with auto WebP compression managing up to 35 units.',
    highlights: [
      'Real-time luxury inventory with READY/SOLD status and multi-photo modal galleries',
      'Mobile-first /admin CRUD dashboard with client-side WebP image compression',
      'Direct showroom Google Maps integration and per-unit WhatsApp sales routing'
    ],
    stack: ['Vue.js', 'Tailwind CSS', 'Firebase', 'Cloudinary', 'Netlify'],
    sections: [
      { label: '01 · SHOWROOM HERO', title: 'Cinematic Video Hero & Real-Time Inventory (READY / SOLD)' },
      { label: '02 · UNIT GALLERIES', title: 'Multi-Photo Vehicle Modals & Bintaro Showroom Gallery' },
      { label: '03 · ADMIN PORTAL', title: 'Mobile-First Admin CRUD Dashboard & Auto WebP Compression' }
    ]
  },
  {
    slug: 'r-japan-illustrator',
    recentRank: 1,
    title: 'R — Japan Illustrator',
    location: 'Japan',
    category: 'Art Portfolio',
    accent: 'red',
    tagBadge: 'PERSONAL ART PORTFOLIO',
    domainPreview: 'r-illustrator — japan',
    liveUrl: '',
    thumbnail: '/projects/R_ilust/cover.webp',
    fullMockup: '/projects/R_ilust/full.webp',
    tagline:
      'Minimalist commission portfolio for an illustrator based in Japan — my very first international client.',
    summary:
      'Crafted an uncluttered gallery portfolio for an independent illustrator in Japan, marking my very first paid freelance project and international collaboration with artwork kept front and center.',
    highlights: [
      'Very first paid freelance & international client breakthrough',
      'Minimalist dark framing engineered to let illustrations stand out cleanly',
      'End-to-end remote scoping, bilingual feedback iteration, and deployment'
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    sections: [
      { label: '01 · ARTIST INTRO', title: 'Minimalist Illustrator Header & Commission Status' },
      { label: '02 · ARTWORK ARCHIVE', title: 'Curated Illustration Gallery & Character Works' },
      { label: '03 · COMMISSIONS', title: 'Commission Guidelines & International Contact Flow' }
    ]
  }
];
