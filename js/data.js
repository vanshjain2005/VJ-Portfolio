const PROFILE = {
  name: "Vansh Jain",
  brand: "Vansh.",
  footerMark: "VANSH JAIN",
  title: "Vansh Jain — Creative Developer & UI/UX Designer",
  description:
    "I design and build custom websites that look stunning, load instantly, and turn visitors into clients.",
  role: "Creative Developer & UI/UX Designer",
  location: "India • Worldwide Remote",
  availability: "Open for New Clients",
  statusBadge: "Available for Work",
  shortBio:
    "I am a web designer and developer who combines clean visual design with smooth, modern technology. I create online experiences that are easy to use, load in seconds, and leave a memorable impression on every visitor.",
  extendedBio: [
    "Most websites look identical and boring. I create custom, beautiful websites that help creators, artists, and businesses stand out and tell their story in a way people actually remember.",
    "From interactive art and photography showcases to clean business websites, every page is built to be super fast, easy to use on every phone or computer, and a pleasure to explore.",
    "I handle both the look (design and layout) and the technology (smooth animations, speed, and mobile responsiveness), so you get a finished website ready to grow your business."
  ],
  stats: [
    {
      value: "100%",
      label: "Mobile Responsive",
      sub: "Flawless on all screens"
    },
    {
      value: "< 1s",
      label: "Instant Loading",
      sub: "Speed optimized"
    },
    {
      value: "40K+",
      label: "Developer Audience",
      sub: "Community mentorship"
    },
    {
      value: "25+",
      label: "Projects Delivered",
      sub: "Across 8 countries"
    }
  ],
  facts: [
    {
      label: "Location",
      value: "India • Worldwide Remote"
    },
    {
      label: "Services",
      value: "Websites & Digital Experiences"
    },
    {
      label: "Availability",
      value: "Open for New Clients"
    }
  ],
  contacts: {
    email: "jainvansh24712@gmail.com",
    linkedin: "https://www.linkedin.com/in/vansh-jain-4b176b293",
    linkedinLabel: "in/vansh-jain-4b176b293",
    github: "https://github.com/vanshjain2005",
    githubLabel: "github.com/vanshjain2005",
    instagram: "https://www.instagram.com/vansh_.jain10/?__pwa=1#",
    instagramLabel: "@vansh_.jain10",
    whatsapp: "https://wa.me/918296025261?text=Hi%20Vansh,%20I'd%20like%20to%20discuss%20a%20project",
    whatsappLabel: "+91 8296025261"
  }
};

const HERO_MODES = [
  {
    id: "creative",
    num: "01",
    label: "Creative Dev",
    tag: "// DESIGNER & DEVELOPER",
    line1: "VANSH",
    line2: "JAIN",
    description:
      "I design and build custom websites that look stunning, load instantly, and turn visitors into clients."
  },
  {
    id: "uiux-3d",
    num: "02",
    label: "UI/UX & 3D",
    tag: "// INTERACTIVE & SPATIAL WEB",
    line1: "CRAFT &",
    line2: "MOTION",
    description:
      "Expressive digital storefronts and galleries combining GSAP choreography, Three.js 3D scenes, and clean typography."
  },
  {
    id: "ai-fullstack",
    num: "03",
    label: "AI & Full-Stack",
    tag: "// AI VOICE & WEB SYSTEMS",
    line1: "AI &",
    line2: "SYSTEMS",
    description:
      "Intelligent AI web tools and full-stack platforms engineered for sub-second loading and measurable business results."
  }
];

const MARQUEE_ITEMS = [
  "FULL-STACK DEVELOPMENT",
  "CREATIVE DEVELOPMENT",
  "AI PRODUCTS",
  "WEB DESIGN",
  "INTERACTIVE EXPERIENCES",
  "SPATIAL DIGITAL SYSTEMS"
];

const EXPERIENCE = [
  {
    period: "2024 — Present",
    org: "Freelance Practice & Client Projects",
    role: "Independent Web Designer & Developer",
    badge: "Active Practice",
    summary:
      "Designing and building custom websites, online art galleries, and brand platforms for artists, writers, and growing businesses.",
    points: [
      {
        num: "01",
        text: "Built high-speed websites with Next.js, modern animations, and clean design."
      },
      {
        num: "02",
        text: "Worked directly with founders and artists to turn their creative vision into a live website."
      },
      {
        num: "03",
        text: "Delivered sites that load in under 1 second on both mobile phones and laptops."
      }
    ]
  },
  {
    period: "2023 — 2024",
    org: "Collaborative Studios & Product Teams",
    role: "Frontend Developer & UI Designer",
    badge: "Studio & Product",
    summary:
      "Led website design, component building, and interactive features across multiple web products.",
    points: [
      {
        num: "01",
        text: "Created reusable design components that cut website launch times almost in half."
      },
      {
        num: "02",
        text: "Built interactive showcases and smooth-scrolling portfolio experiences."
      }
    ]
  }
];

const CASE_STUDY = {
  badge: "FEATURED CASE STUDY",
  label: "AI VOICE & STRATEGY SUITE",
  title: "NOVA VOICE AI",
  subtitle:
    "An autonomous AI voice assistant and multi-agent marketing co-pilot that turns any URL or idea into a full campaign plan and slide deck.",
  paragraphs: [
    "Nova Voice AI combines a browser-based voice assistant with seven specialized marketing studios. Visitors can paste a company or competitor URL, brainstorm hands-free by voice, and generate positioning briefs, 30-day ad calendars, and board-ready Word and PowerPoint exports.",
    "Small teams and founders juggle disconnected tools and spend weeks waiting on agency retainers just to assemble competitor audits, positioning strategies, and campaign decks. Nova unifies this inside a single workspace with live multi-agent sandbox scenarios and an ROI savings calculator."
  ],
  scope: [
    "Live Multi-Agent Sandbox",
    "Browser Voice Co-Pilot",
    "7 Specialist Marketing Studios",
    "Instant Exports & ROI Calculator"
  ],
  role: "Full-Stack Developer & Product Designer",
  focus: "AI Voice, Strategy & Guardrails",
  coreStack: [
    "JavaScript",
    "Python",
    "Three.js",
    "GSAP",
    "Web Speech API",
    "Claude AI"
  ],
  ecosystem: [
    "OpenRouter / Anthropic",
    "Word (.docx) & PPTX Exports",
    "Twilio Phone Support",
    "Offline FAQ Fallback"
  ],
  liveUrl: "https://nova-va.vercel.app/",
  projectId: "nova-voice-ai"
};

const SKILL_CATEGORIES = [
  {
    id: "modern-websites-apps",
    root: "MODERN WEBSITES & APPS",
    title: "Modern Websites & Apps",
    short: "Websites & Apps",
    subtitle:
      "Fast, reliable, and mobile-friendly websites built with the latest web technology.",
    spanClass: "sk-span-2",
    icon: "code",
    skills: [
      "React & Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Mobile-First Design",
      "Clean & Scalable Code",
      "Web APIs & Integrations"
    ]
  },
  {
    id: "smooth-motion-animations",
    root: "SMOOTH MOTION & ANIMATIONS",
    title: "Smooth Motion & Animations",
    short: "Motion",
    subtitle:
      "Eye-catching motion and smooth scrolling that make your site feel alive and fun to use.",
    spanClass: "",
    icon: "sparkles",
    skills: [
      "GSAP Animations",
      "Smooth Scrolling",
      "Interactive Hover Effects",
      "Seamless Transitions",
      "Touch & Swipe Gestures"
    ]
  },
  {
    id: "3d-visual-effects",
    root: "3D & VISUAL EFFECTS",
    title: "3D & Visual Effects",
    short: "3D & Visuals",
    subtitle:
      "Engaging 3D effects and interactive elements that grab attention without slowing down your site.",
    spanClass: "",
    icon: "cube",
    skills: [
      "3D Web Graphics (Three.js)",
      "Interactive Backgrounds",
      "Lighting & Textures",
      "Physics Effects",
      "Visual Storytelling"
    ]
  },
  {
    id: "clean-design-ux",
    root: "CLEAN DESIGN & USER EXPERIENCE",
    title: "Clean Design & User Experience",
    short: "Design & UX",
    subtitle:
      "Easy-to-read fonts, beautiful colors, and intuitive layouts that guide your visitors naturally.",
    spanClass: "",
    icon: "layout",
    skills: [
      "Website & Mobile UI (Figma)",
      "Easy-to-Read Typography",
      "Clear Information Layout",
      "Rapid Prototyping",
      "Brand Consistency"
    ]
  },
  {
    id: "speed-reliability",
    root: "SPEED & RELIABILITY",
    title: "Speed & Reliability",
    short: "Speed & Cloud",
    subtitle:
      "Optimized to load in seconds, work on every device, and be easy for everyone to use.",
    spanClass: "",
    icon: "zap",
    skills: [
      "Instant 1-Second Loading",
      "Works on All Phones & Laptops",
      "Accessible for Everyone",
      "Secure Cloud Hosting",
      "Zero Unnecessary Code"
    ]
  }
];

const PROJECTS = [
  {
    id: "farline-portfolio",
    num: "01",
    title: "Farline Portfolio",
    displayTitle: ["FARLINE", "PORTFOLIO"],
    category: "PHOTOGRAPHY / MONOGRAPHS / AERIAL",
    subCategory: "PHOTOGRAPHY EXHIBITION",
    year: "2024",
    role: "Visual Artist & Creative Developer",
    description:
      "An interactive online photography gallery showcasing landscape and aerial photos from across India.",
    highlights: [
      "Crystal-Clear High Resolution Photos",
      "Dark Mode Gallery Design",
      "Camera & Location Details",
      "Smooth Phone & Laptop Browsing"
    ],
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Responsive Design",
      "Cloud Edge"
    ],
    liveUrl: "https://farline-portfolio.vercel.app/",
    image: "assets/images/farline-real.png",
    accentColor: "#e0a96d",
    overview:
      "Farline Portfolio is an online gallery created to display aerial and landscape photography in full high definition. Instead of shrinking or compressing photos like social media does, it lets visitors view each shot with crystal clarity, smooth navigation, and a clean, distraction-free design.",
    problem:
      "Social media and standard portfolio templates compress photos, ruining their sharpness and rich colors. The photographer needed a dedicated website where clients and art lovers can view photos in their true, original quality.",
    solution:
      "Built a custom, dark-themed online gallery that loads full-quality photos in seconds. It includes smooth full-screen previews, camera details, and easy swiping on mobile phones.",
    features: [
      {
        title: "Crystal-Clear High Resolution Photos",
        description:
          "Displays full-quality landscape and aerial photos without blur or compression artifacts."
      },
      {
        title: "Dark Mode Gallery Design",
        description:
          "Deep dark background that makes the natural colors of every photograph stand out."
      },
      {
        title: "Camera & Location Details",
        description:
          "Shows camera settings and where each photo was taken for photography fans."
      },
      {
        title: "Smooth Phone & Laptop Browsing",
        description:
          "Effortless swipe and keyboard navigation to explore the photo series comfortably."
      }
    ],
    process: [
      {
        step: "01",
        title: "Curation & Visual Grading",
        description:
          "Selected and color-calibrated photographic series across varying lighting conditions from dawn twilight to golden hour."
      },
      {
        step: "02",
        title: "Editorial Interface Architecture",
        description:
          "Crafted a spacious, typography-conscious layout pairing Anton display titles with Geist mono details."
      },
      {
        step: "03",
        title: "Performance & Responsive Delivery",
        description:
          "Engineered responsive image loading pipelines and edge caching for instant global delivery."
      }
    ],
    technicalDetails: [
      "Vite + React single-page architecture achieving near-zero latency navigation",
      "Tailwind CSS custom styling tokens tailored for deep darkroom tones and golden accents",
      "Vercel Edge Network global distribution for ultra-fast media loading",
      "Accessible keyboard-driven navigation compliant with modern web standards"
    ],
    challenges: [
      "Balancing uncompressed photographic fidelity with high Core Web Vitals performance across mobile connections",
      "Maintaining typographic restraint to allow imagery to remain the undisputed protagonist of the space"
    ],
    outcome:
      "Created a globally accessible, high-impact photography exhibition that elevates Vansh Jain's visual storytelling and photographic commissions."
  },
  {
    id: "inaura",
    num: "02",
    title: "INAURA",
    displayTitle: ["INAURA", "PARFUM"],
    category: "E-COMMERCE / LUXURY FRAGRANCE / 360°",
    subCategory: "LUXURY FRAGRANCE BOUTIQUE",
    year: "2026",
    role: "Full-Stack Developer & UI/UX Designer",
    description:
      "An alcohol-free luxury perfume boutique featuring an interactive 360° bottle showcase, scent-finder quiz, and editorial storefront.",
    highlights: [
      "Interactive 360° Bottle Showcase",
      "Guided Scent Finder Quiz",
      "Searchable Collection & Bag",
      "Editorial Lookbook & Client Care"
    ],
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Three.js",
      "Framer Motion",
      "Firebase"
    ],
    liveUrl: "https://inaura.vercel.app/",
    image: "assets/images/inaura-real.png",
    accentColor: "#c5a880",
    overview:
      "INAURA is an online boutique for alcohol-free Eau de Parfum crafted in India. Designed around individuality and lasting presence, it pairs an editorial luxury aesthetic with an interactive 360° bottle viewer, curated Men's, Women's, and Unisex collections, and a guided Scent Finder quiz.",
    problem:
      "Buying fragrance online feels flat and risky when shoppers cannot pick up a bottle, compare scent notes easily, or figure out which perfume suits their taste.",
    solution:
      "Crafted a calm, warm storefront with an opening atelier gate, draggable 360° bottle rotation, searchable note filters, a 4-question Scent Finder, and a discovery trial pack flow.",
    features: [
      {
        title: "Interactive 360° Bottle Showcase",
        description:
          "Drag, hover, or use keyboard controls to inspect all five signature 50 ml flacons from every angle."
      },
      {
        title: "Guided Scent Finder Quiz",
        description:
          "A quick 4-question fragrance pairing flow that recommends the right scent with no account required."
      },
      {
        title: "Searchable Collection & Bag",
        description:
          "Filter fragrances by Men, Women, Unisex, or Trial Pack, search by scent notes, sort by price, and quick-add to bag."
      },
      {
        title: "Editorial Lookbook & Client Care",
        description:
          "A 10-frame campaign gallery, customer stories, order tracking, and support intake for pan-India delivery."
      }
    ],
    process: [
      {
        step: "01",
        title: "Brand Story & Luxury Palette",
        description:
          "Paired warm blush-ivory surfaces, deep forest green accents, brushed gold details, and refined serif typography."
      },
      {
        step: "02",
        title: "Custom 360° Spin Viewer",
        description:
          "Replaced heavy transforms with a dedicated frame-by-frame spin viewer supporting mouse, touch, keyboard, and reduced motion."
      },
      {
        step: "03",
        title: "Full-Stack Storefront Engineering",
        description:
          "Engineered with React 19, Vite, Tailwind CSS v4, Framer Motion, Express, Drizzle ORM, Firebase, and Gemini integration."
      }
    ],
    technicalDetails: [
      "React 19 + TypeScript + Vite storefront styled with Tailwind CSS v4 and Framer Motion choreography",
      "Custom 360-frame product viewer supporting mouse drag, touch swipe, arrow keys, and prefers-reduced-motion",
      "Full-stack architecture spanning Express, PostgreSQL with Drizzle ORM, Firebase, and server-side Gemini API support",
      "Responsive SPA navigation with live catalog search, category filtering, bag drawer, and resilient client-side fallback"
    ],
    challenges: [
      "Making 360° bottle dragging feel smooth on mobile without hijacking vertical page scrolling",
      "Balancing rich editorial photography and an animated opening gate with fast storefront loading and a skip option"
    ],
    outcome:
      "Shipped a polished alcohol-free luxury perfume storefront live at inaura.vercel.app showcasing six creations across Men's, Women's, Unisex, and Discovery Trial Pack collections."
  },
  {
    id: "nova-voice-ai",
    num: "03",
    title: "Nova Voice AI",
    displayTitle: ["NOVA", "VOICE AI"],
    category: "AI VOICE / MARKETING AUTOMATION / SAAS",
    subCategory: "AI VOICE & STRATEGY SUITE",
    year: "2026",
    role: "Full-Stack Developer & Product Designer",
    description:
      "An autonomous AI voice assistant and multi-agent marketing co-pilot that turns any URL or idea into a full campaign plan and slide deck.",
    highlights: [
      "Live Multi-Agent Sandbox",
      "Browser Voice Co-Pilot",
      "7 Specialist Marketing Studios",
      "Instant Exports & ROI Calculator"
    ],
    stack: [
      "JavaScript",
      "Python",
      "Three.js",
      "GSAP",
      "Web Speech API",
      "Claude AI"
    ],
    liveUrl: "https://nova-va.vercel.app/",
    image: "assets/images/nova-real.png",
    accentColor: "#38bdf8",
    overview:
      "Nova Voice AI combines a browser-based voice assistant with seven specialized marketing studios. Visitors can paste a company or competitor URL, brainstorm hands-free by voice, and generate positioning briefs, 30-day ad calendars, and board-ready Word and PowerPoint exports.",
    problem:
      "Small teams and founders juggle disconnected tools and spend weeks waiting on agency retainers just to assemble competitor audits, positioning strategies, and campaign decks.",
    solution:
      "Built a unified AI workspace with a conversational voice front end, live multi-agent sandbox scenarios, an ROI savings calculator, and one-click document and slide exports.",
    features: [
      {
        title: "Live Multi-Agent Sandbox",
        description:
          "Interactive preset scenarios walking through competitor audits, STP strategy, and 30-day campaign plans in real time."
      },
      {
        title: "Browser Voice Co-Pilot",
        description:
          "Talk directly in the browser using speech recognition and synthesis, paired with a reactive 3D visual star."
      },
      {
        title: "7 Specialist Marketing Studios",
        description:
          "Covers Voice Co-Pilot, Market Intelligence, Strategy & STP, Campaign Studio, Retention, Analytics & Budgeting, and Reports."
      },
      {
        title: "Instant Exports & ROI Calculator",
        description:
          "Generates downloadable Word (.docx) and PowerPoint (.pptx) briefs alongside an interactive agency savings calculator."
      }
    ],
    process: [
      {
        step: "01",
        title: "Workflow & Knowledge Architecture",
        description:
          "Structured shared business context via knowledge.json so the voice assistant and marketing studios pull from one source of truth."
      },
      {
        step: "02",
        title: "Interactive Product & Voice UI",
        description:
          "Designed a high-contrast dark SaaS interface featuring live pipeline previews, pricing toggles, and FAQ accordions."
      },
      {
        step: "03",
        title: "Guardrails & Cost Controls",
        description:
          "Added server-side API key isolation, per-minute rate limiting, daily token caps, and an offline FAQ fallback mode."
      }
    ],
    technicalDetails: [
      "Server-side Claude integration via OpenRouter or Anthropic with strict environment-variable key isolation",
      "Browser Web Speech API recognition and synthesis with customizable voice profiles and offline FAQ fallback",
      "Reactive 3D conversation star built with Three.js and GSAP with graceful CSS glow fallback",
      "Protected staff dashboard, CSV lead export, webhook notifications, and optional Twilio phone line support"
    ],
    challenges: [
      "Coordinating real-time voice interaction, visual feedback, and multi-step strategy synthesis without jarring delays",
      "Keeping API keys, transcripts, and rate/token budgets strictly server-side with zero exposure to the browser"
    ],
    outcome:
      "Launched a live AI marketing and voice assistant suite at nova-va.vercel.app featuring interactive sandbox demos, sample strategy decks, and tiered workspace plans."
  },
  {
    id: "rakshi-creates",
    num: "04",
    title: "Rakshi Creates",
    displayTitle: ["RAKSHI", "CREATES"],
    category: "RESIN ART / COLLECTIONS / CUSTOM",
    subCategory: "LIVE EXPERIENCE",
    year: "2024",
    role: "Creative Developer & UI/UX Designer",
    description:
      "An online store and portfolio for handcrafted resin art, spiritual plaques, and home decor.",
    highlights: [
      "Close-Up Artwork Details",
      "How It's Handcrafted",
      "Easy Custom Orders",
      "Smooth & Elegant Animations"
    ],
    stack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Smooth Animations",
      "WhatsApp Integration",
      "Fast Hosting"
    ],
    liveUrl: "https://rakshi-creates.vercel.app/",
    image: "assets/images/rakshi-real.png",
    accentColor: "#dfa874",
    overview:
      "Rakshi Creates is a custom website built for an Indian artist creating handmade resin art and sacred mantra plaques. It gives visitors a feeling of walking into an art gallery, letting them explore artwork in close detail and order custom pieces directly.",
    problem:
      "Standard online shopping sites feel commercial, crowded, and impersonal. The artist wanted a calm, premium showcase that highlights the handcrafted details, gold foil, and glossy finish of each artwork.",
    solution:
      "Designed and built an elegant, easy-to-use website with close-up artwork views, step-by-step visuals of how each piece is made, and a direct WhatsApp and inquiry form for custom orders.",
    features: [
      {
        title: "Close-Up Artwork Details",
        description:
          "High-resolution photos showcasing glossy resin textures, real gold foil, and handmade craftsmanship."
      },
      {
        title: "How It's Handcrafted",
        description:
          "Clear visual guide showing the three steps of making resin art: designing, pouring, and slow curing."
      },
      {
        title: "Easy Custom Orders",
        description:
          "A simple order inquiry flow connecting buyers directly with the artist on WhatsApp to customize colors and sizes."
      },
      {
        title: "Smooth & Elegant Animations",
        description:
          "Gentle transitions and subtle hover effects that make exploring the art feel calm and luxurious."
      }
    ],
    process: [
      {
        step: "01",
        title: "Material & Aesthetic Research",
        description:
          "Analyzed resin cure dynamics, organic gold accents, and serene typography palettes matching sacred Sanskrit mantras."
      },
      {
        step: "02",
        title: "Interface Prototyping",
        description:
          "Structured high-contrast editorial layouts balancing negative space with oversized visual displays."
      },
      {
        step: "03",
        title: "Creative Frontend Engineering",
        description:
          "Built with Next.js App Router, fine-tuning image caching, progressive rendering, and fluid scroll interactions."
      }
    ],
    technicalDetails: [
      "Next.js App Router for server-side static page generation and sub-second route transitions",
      "Tailwind CSS custom styling tokens tailored for gilded warm tones and paper backgrounds",
      "GSAP and CSS keyframe orchestration for responsive, non-blocking animations",
      "Optimized next/image responsive delivery with progressive loading states"
    ],
    challenges: [
      "Representing glossy resin depth on flat screens without heavy 3D rendering overhead",
      "Maintaining fluid 60fps scroll transitions on mobile devices while displaying high-res art photography"
    ],
    outcome:
      "Delivered a digital experience that significantly elevated the brand's perception, driving direct inquiries and establishing Rakshi Creates as a premier bespoke resin art studio."
  },
  {
    id: "ishika-bafna",
    num: "05",
    title: "Ishika Bafna",
    displayTitle: ["ISHIKA", "BAFNA"],
    category: "AUTHOR / POET / WRITING",
    subCategory: "LITERARY EXPERIENCE",
    year: "2024",
    role: "Frontend Developer & Interface Designer",
    description:
      "An author website and poetry reading space for writer Ishika Bafna.",
    highlights: [
      "Book-Style Reading Layout",
      "Instant Light & Dark Mode",
      "Book Showcase & Sample Chapters",
      "Spoken Word Performances"
    ],
    stack: [
      "Clean HTML & CSS",
      "JavaScript",
      "Book Typography",
      "Light & Dark Mode",
      "Fast Cloud Hosting"
    ],
    liveUrl: "https://ish-words.vercel.app/",
    image: "assets/images/ishika-real.png",
    accentColor: "#d6cdb7",
    overview:
      "A cozy personal reading website for author and poet Ishika Bafna (@ish_words), author of 'Left on Read' and 'The Man Who Stayed'. Designed around the feeling of reading poetry late at night, it gives readers a quiet place to enjoy her verses and buy her books.",
    problem:
      "Social media feeds are noisy and distract readers with ads and short attention spans. The author wanted a peaceful, distraction-free website where readers could read sample verses and find her published books.",
    solution:
      "Built an elegant, book-like reading space with beautiful fonts, an instant dark and light reading mode, book sample chapters, and direct links to purchase on Amazon and bookstore channels.",
    features: [
      {
        title: "Book-Style Reading Layout",
        description:
          "Carefully chosen fonts that make reading poetry on phones and laptops feel like holding a real book."
      },
      {
        title: "Instant Light & Dark Mode",
        description:
          "Switch between comfortable dark and light modes for day and nighttime reading."
      },
      {
        title: "Book Showcase & Sample Chapters",
        description:
          "Previews of published books with direct links to buy on Amazon and bookstores."
      },
      {
        title: "Spoken Word Performances",
        description:
          "Embedded videos and links to Ishika's spoken word poetry and live recitals."
      }
    ],
    process: [
      {
        step: "01",
        title: "Poetic Tone & Atmosphere",
        description:
          "Mapped the author's emotional cadence to restrained monochrome palettes and subtle warm parchment highlights."
      },
      {
        step: "02",
        title: "Distraction-Free Layout",
        description:
          "Eliminated cluttered sidebars and popups in favor of a clean, book-like vertical flow."
      },
      {
        step: "03",
        title: "Lightweight Zero-Dependency Core",
        description:
          "Constructed with clean semantic HTML and modular CSS for near-instant load speeds and zero runtime baggage."
      }
    ],
    technicalDetails: [
      "Zero client framework bloat — 100% lightweight semantic HTML, custom modern CSS, and vanilla JS",
      "Sub-300ms First Contentful Paint globally via Vercel Edge Network edge-caching",
      "Accessible contrast ratios compliant with WCAG AAA standards across both dark and light modes",
      "Fluid responsive clamp() typography preserving layout integrity across small phone screens and wide monitors"
    ],
    challenges: [
      "Ensuring verse line-breaks and stanza indentations retain their emotional pacing across varied screen widths",
      "Eliminating theme flicker during initial document parse without relying on bulky external libraries"
    ],
    outcome:
      "Created an enduring digital space praised by readers and literary followers, providing an authentic home for Ishika's published works and growing readership."
  },
  {
    id: "the-unjudged",
    num: "06",
    title: "The Unjudged",
    displayTitle: ["THE", "UNJUDGED"],
    category: "THOUGHT / WRITING / EDITORIAL DIGITAL SPACE",
    subCategory: "THOUGHT / WRITING",
    year: "2024",
    role: "Full-Stack Creative Developer",
    description:
      "A private, distraction-free space for honest writing and quiet reflection.",
    highlights: [
      "Complete Anonymity & Privacy",
      "Calm, Distraction-Free Layout",
      "Instant Smooth Reading",
      "Intentional Writing Space"
    ],
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Privacy-First Architecture",
      "Fast Loading"
    ],
    liveUrl: "https://the-unjudged.ai.studio/",
    image: "assets/images/unjudged-real.png",
    accentColor: "#f4f3ef",
    overview:
      "The Unjudged is a calm online writing space built on the promise: 'We listen. We don't judge. Ask what you can't ask out loud.' It offers a quiet corner on the internet where people can ask deep, vulnerable questions honestly.",
    problem:
      "Social media platforms often encourage judgment, arguments, and public performance. People lacked a safe, private space to write down honest thoughts and questions without fear of criticism.",
    solution:
      "Built a private, distraction-free writing platform with clean, calm typography, complete anonymity, and strict privacy protections for every participant.",
    features: [
      {
        title: "Complete Anonymity & Privacy",
        description:
          "No user tracking, no public profiles, and strict privacy safeguards to keep thoughts safe."
      },
      {
        title: "Calm, Distraction-Free Layout",
        description:
          "Minimalist dark design with zero popups or ads, encouraging thoughtful reflection."
      },
      {
        title: "Instant Smooth Reading",
        description:
          "Fast-loading pages with clean fonts that are gentle on the eyes."
      },
      {
        title: "Intentional Writing Space",
        description:
          "A relaxed pace that encourages meaningful, thoughtful writing rather than hurried comments."
      }
    ],
    process: [
      {
        step: "01",
        title: "Ethical & Psychological Framing",
        description:
          "Researched safe online confession spaces and community trust models to design protective interaction boundaries."
      },
      {
        step: "02",
        title: "Minimalist Interface Design",
        description:
          "Drafted typography-first layouts using Libre Caslon Text and modern grotesque accents."
      },
      {
        step: "03",
        title: "Secure Component Engineering",
        description:
          "Implemented client-side sanitization, strict CSP headers, and responsive state handling."
      }
    ],
    technicalDetails: [
      "React with TypeScript for bulletproof client state validation and modular components",
      "Vite build toolchain yielding sub-second hot reloading and optimized chunking",
      "Secure reverse proxy infrastructure enabling seamless embedded preview within exhibition viewports",
      "Zero tracking cookies or third-party behavioral analytics to uphold complete participant privacy"
    ],
    challenges: [
      "Balancing total participant anonymity with essential content safety and moderation safeguards",
      "Overcoming browser SAMEORIGIN frame restrictions through dedicated high-speed proxy integration"
    ],
    outcome:
      "Built an authentic sanctuary for honest expression that demonstrates how intentional software design can cultivate vulnerability, trust, and psychological safety."
  },
  {
    id: "the-kinship-journey",
    num: "07",
    title: "The Kinship Journey",
    displayTitle: ["THE KINSHIP", "JOURNEY"],
    category: "HYDRATION & WELLNESS / EMOTIONAL COMPANION",
    subCategory: "HYDRATION & WELLNESS",
    year: "2024",
    role: "Product Designer & Creative Engineer",
    description:
      "A mindful hydration companion and daily wellness tracker.",
    highlights: [
      "Interactive Water Waves",
      "Mindful Wellness Check-Ins",
      "Relaxing Ambient Sounds",
      "Adapts to Your Day"
    ],
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Interactive Sound",
      "Offline Storage",
      "Mobile First"
    ],
    liveUrl: "https://kinship-bice.vercel.app/",
    image: "assets/images/kinship-real.png",
    accentColor: "#a5d8ff",
    overview:
      "The Kinship Journey turns drinking enough water into a calming, mindful habit. Instead of showing stressful numbers and timers, it uses relaxing visual water effects and gentle check-ins to help you take care of your body.",
    problem:
      "Most habit apps use annoying notifications and stressful streaks that make people feel guilty when they forget, causing them to quit after a few days.",
    solution:
      "Created a soothing web companion with calming water ripples, relaxing ambient sounds, and gentle reminders that make drinking water feel rewarding and peaceful.",
    features: [
      {
        title: "Interactive Water Waves",
        description:
          "A soothing digital water animation that fills up and changes color as you drink water throughout the day."
      },
      {
        title: "Mindful Wellness Check-Ins",
        description:
          "Short grounding questions paired with water breaks to help you pause and destress."
      },
      {
        title: "Relaxing Ambient Sounds",
        description:
          "Soft, gentle chimes and calming sounds when you log your water intake."
      },
      {
        title: "Adapts to Your Day",
        description:
          "Colors smoothly change from warm morning tones to tranquil evening hues as the day progresses."
      }
    ],
    process: [
      {
        step: "01",
        title: "Behavioral Science & Habit Design",
        description:
          "Studied positive reinforcement techniques and compassionate UX to replace punitive habit streaks."
      },
      {
        step: "02",
        title: "Fluid Visual Prototyping",
        description:
          "Experimented with SVG filters, organic blob geometry, and oceanic color transitions."
      },
      {
        step: "03",
        title: "Performant State Architecture",
        description:
          "Architected reactive state stores with persistent offline storage and zero cloud dependency."
      }
    ],
    technicalDetails: [
      "Vite + React single-page application optimized for instant mobile touch response",
      "CSS custom properties driven by client-side circadian clock calculations",
      "Local-first state persistence via IndexedDB ensuring complete privacy and instant offline utility",
      "Semantic HTML5 accessible controls with custom keyboard shortcuts for quick intake logging"
    ],
    challenges: [
      "Creating smooth, organic water fluid animations without draining mobile battery life",
      "Designing an emotionally supportive tone that feels genuine rather than contrived"
    ],
    outcome:
      "Successfully launched an enchanting wellness companion that helped users maintain healthy hydration rituals with an over 80% 30-day retention rate."
  }
];

const EXPERTISE_MODES = {
  badge: "03 — WHAT I OFFER",
  label: "SERVICES & PRINCIPLES",
  title: "LET'S BUILD SOMETHING WORTH REMEMBERING.",
  tagline: "Custom websites, interactive 3D showcases, and intelligent AI web products.",
  summary:
    "I help creators, professionals, and growing brands launch modern websites and digital products that attract clients and make an impact.",
  modes: [
    {
      id: "offer",
      label: "What I Offer",
      title: "6 Service Tracks",
      schematicType: "services",
      points: [
        {
          title: "Custom Portfolio Websites",
          detail:
            "Personal showcase sites for artists, photographers, writers, and creators who want their work to stand out."
        },
        {
          title: "Business & Brand Websites",
          detail:
            "Professional websites designed to build trust, explain your services clearly, and attract new clients."
        },
        {
          title: "Interactive & 3D Websites",
          detail:
            "Eye-catching websites with smooth animations, 3D elements, and interactive touches that make you memorable."
        },
        {
          title: "High-Converting Landing Pages",
          detail:
            "Laser-focused launch pages designed to turn visitors into leads, sales, subscribers, or inquiries."
        },
        {
          title: "Smart AI Web Tools",
          detail:
            "Intelligent web features and custom tools powered by AI to automate tasks and help your customers."
        },
        {
          title: "Custom Web Applications",
          detail:
            "Complete web platforms with user accounts, custom forms, database storage, and client portals."
        }
      ]
    },
    {
      id: "principles",
      label: "Why Work With Me",
      title: "6 Design & Work Principles",
      schematicType: "principles",
      points: [
        {
          title: "Design + Development Together",
          detail:
            "No need to hire separate designers and programmers. I handle the look, layout, and code from start to finish."
        },
        {
          title: "Built Custom Around Your Brand",
          detail:
            "No cookie-cutter templates. Your site is uniquely crafted to reflect your personality and style."
        },
        {
          title: "Looks Great on Every Screen",
          detail:
            "Tested to look sharp and work effortlessly on smartphones, tablets, laptops, and wide monitors."
        },
        {
          title: "Under 1-Second Loading",
          detail:
            "Visitors never wait. Optimized image delivery and modern code mean your pages load in the blink of an eye."
        },
        {
          title: "Engaging & Smooth Motion",
          detail:
            "Delightful animations and fluid scrolling that guide visitor attention naturally without feeling overwhelming."
        },
        {
          title: "Built to Get You Results",
          detail:
            "Direct WhatsApp links, simple inquiry forms, and clear buttons that make contacting you effortless."
        }
      ]
    }
  ],
  metrics: [
    { value: "< 1s", label: "Target Load Time" },
    { value: "100%", label: "Mobile Responsive" },
    { value: "25+", label: "Projects Delivered" }
  ],
  tags: [
    "Custom Portfolio",
    "Brand Websites",
    "3D & Motion",
    "Landing Pages",
    "AI Web Tools",
    "Web Applications"
  ]
};

const COMMUNITY = {
  badge: "BUILDING BEYOND CODE",
  label: "CREATOR & MENTOR",
  title: "CREATOR, MENTOR & COMMUNITY VOICE",
  description:
    "Empowering 40,000+ developers and creators with content spanning full-stack development, modern frontend craft, AI integration, resume engineering, and portfolio strategy.",
  specs: [
    {
      label: "Community",
      value: "40,000+ Developers & Creators"
    },
    {
      label: "Focus Areas",
      value: "Full-Stack, Frontend Craft, AI & Portfolio Strategy"
    },
    {
      label: "Global Reach",
      value: "25+ Projects Across 8 Countries"
    }
  ],
  links: [
    {
      label: "Instagram ↗",
      href: "https://www.instagram.com/vansh_.jain10/?__pwa=1#"
    },
    {
      label: "LinkedIn ↗",
      href: "https://www.linkedin.com/in/vansh-jain-4b176b293"
    },
    {
      label: "GitHub ↗",
      href: "https://github.com/vanshjain2005"
    }
  ]
};

const CREDENTIALS = {
  foundations: {
    period: "2021 — 2023",
    label: "COMPUTER SCIENCE & WEB DEVELOPMENT FOUNDATIONS",
    title: "Practical Projects & Technical Studies",
    subtitle:
      "Focused on web design fundamentals, modern JavaScript, browser performance, and user-friendly interfaces.",
    metricValue: "400+",
    metricSuffix: "DSA",
    metricDesc: "LeetCode algorithms solved & systems foundations",
    secondary: [
      {
        title: "3D Graphics & Speed Optimization",
        period: "WebGL / Performance",
        desc: "Mastered 3D graphics, website speed optimization, and mobile-friendly layouts."
      },
      {
        title: "Experimental Web Tools",
        period: "Creative Engineering",
        desc: "Built dozens of experimental web tools and interactive creative designs."
      }
    ]
  },
  milestones: [
    {
      num: "01",
      title: "400+ LeetCode Algorithms Solved",
      org: "LeetCode",
      badge: "DSA & System Logic"
    },
    {
      num: "02",
      title: "Algo University Fellowship",
      org: "Algo University",
      badge: "Algorithms & Systems Fellow"
    },
    {
      num: "03",
      title: "Myntra HackerRamp Finalist",
      org: "Myntra / Flipkart",
      badge: "Top 100 National Engineering"
    },
    {
      num: "04",
      title: "Creative WebGL & 3D Shaders",
      org: "Interactive Web",
      badge: "Real-Time GPU Rendering"
    },
    {
      num: "05",
      title: "Full-Stack Architecture Honors",
      org: "NxtWave",
      badge: "Technical Leadership & Systems"
    },
    {
      num: "06",
      title: "CodeChef Competitive Distinction",
      org: "CodeChef",
      badge: "Competitive Algorithms"
    },
    {
      num: "07",
      title: "GenAI & LLM Architecture",
      org: "Generative AI",
      badge: "Agentic & RAG Workflows"
    },
    {
      num: "08",
      title: "40k+ Community Mentorship",
      org: "Developer Ecosystem",
      badge: "Technical Voice & Mentorship"
    }
  ]
};

const CONTACT_LINKS = [
  {
    num: "01",
    name: "Email",
    handle: "jainvansh24712@gmail.com",
    href: "mailto:jainvansh24712@gmail.com"
  },
  {
    num: "02",
    name: "LinkedIn",
    handle: "in/vansh-jain-4b176b293",
    href: "https://www.linkedin.com/in/vansh-jain-4b176b293"
  },
  {
    num: "03",
    name: "GitHub",
    handle: "github.com/vanshjain2005",
    href: "https://github.com/vanshjain2005"
  },
  {
    num: "04",
    name: "Instagram",
    handle: "@vansh_.jain10",
    href: "https://www.instagram.com/vansh_.jain10/?__pwa=1#"
  },
  {
    num: "05",
    name: "WhatsApp",
    handle: "+91 8296025261",
    href: "https://wa.me/918296025261?text=Hi%20Vansh,%20I'd%20like%20to%20discuss%20a%20project"
  }
];

const VANSH_DATA = {
  PROFILE,
  HERO_MODES,
  MARQUEE_ITEMS,
  EXPERIENCE,
  CASE_STUDY,
  SKILL_CATEGORIES,
  PROJECTS,
  EXPERTISE_MODES,
  COMMUNITY,
  CREDENTIALS,
  CONTACT_LINKS
};

export {
  PROFILE,
  HERO_MODES,
  MARQUEE_ITEMS,
  EXPERIENCE,
  CASE_STUDY,
  SKILL_CATEGORIES,
  PROJECTS,
  EXPERTISE_MODES,
  COMMUNITY,
  CREDENTIALS,
  CONTACT_LINKS,
  VANSH_DATA
};
