/**
 * CATALYS — Centralized Studio Content Configuration
 * ---------------------------------------------------------------------------
 * STRICT ZERO-FAKE-DATA ARCHITECTURE:
 * Add your real projects, metrics, client logos, reviews, and social URLs
 * below. Every section across the site automatically updates—or stays cleanly
 * hidden—based on the real arrays exported from this file.
 */

export interface SocialLink {
  label: string;
  /** Add your full profile URL (e.g., "https://x.com/yourhandle") to activate this link in the UI. */
  url?: string;
}

export interface EditorialPillar {
  id: string;
  title: string;
  description: string;
}

export interface SiteConfig {
  name: string;
  monogram: string;
  /** Stacked brand lines rendered in the monumental footer (first character pure white, remainder muted gray). */
  footerBrandLines: string[];
  heroPrefix: string;
  heroRotatingWords: string[];
  manifestoEyebrow: string;
  manifestoLead: string;
  manifestoBody: string;
  pillarsEyebrow: string;
  pillars: EditorialPillar[];
  contactEmail: string;
  contactHeadline: string;
  contactSubcopy: string;
  workHeadline: string;
  reviewsHeadline: string;
  socials: SocialLink[];
}

export interface ServiceCategory {
  id: string;
  title: string;
  deliverables: string[];
}

export interface Project {
  id: string;
  title: string;
  /** Optional concise subtitle shown beneath the project title in spotlight/modal views. */
  subtitle?: string;
  /** Optional project category shown in the case study modal. */
  category?: string;
  /** Optional short status/achievement label shown top-left (e.g., "v6.0.0 · Open Source"). */
  badge?: string;
  /** Unboxed service tags shown cleanly beneath the project title and used for /work filtering. */
  tags: string[];
  /** Optional static cover image path in `/public/images/...`. When omitted and `liveUrl` is set, a live site preview renders automatically. */
  image?: string;
  shortDescription: string;
  /** Detailed feature & design highlights displayed in the Project Detail modal. */
  highlights?: string[];
  /** Technical stack list displayed in the Project Detail modal. */
  techStack?: string[];
  /** Optional extended fields displayed inside the Project Detail modal. */
  client?: string;
  year?: string;
  deliverables?: string[];
  outcome?: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface Metric {
  id: string;
  /** Numeric target for scroll count-up animation (e.g., 12). */
  value: number;
  /** Optional prefix (e.g., "$"). */
  prefix?: string;
  /** Optional suffix (e.g., "+", "%", "x"). */
  suffix?: string;
  /** Explicit label with context (e.g., "Production Launches Shipped"). */
  label: string;
  /** Optional timeframe or qualifier. */
  context?: string;
}

export interface ClientLogo {
  id: string;
  name: string;
  /** Optional path to a monochrome SVG/PNG logo in `/public/images/logos/...`. */
  logoSrc?: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  company: string;
  quote: string;
  /** Optional portrait path in `/public/images/avatars/...`. */
  avatarSrc?: string;
  /** Optional monochrome client logo path. */
  companyLogoSrc?: string;
}

export const siteConfig: SiteConfig = {
  name: 'CATALYS',
  monogram: 'CTY',
  footerBrandLines: ['Catalys', 'Design', 'Studio.'],
  heroPrefix: 'The design partner for',
  heroRotatingWords: ['founders.', 'startups.', 'disruptors.'],
  manifestoEyebrow: 'THE STUDIO',
  manifestoLead:
    'CATALYS is a design and engineering practice defined by vision, intention, and obsession—built for teams that refuse to blend in.',
  manifestoBody:
    'We bridge full-stack web engineering with kinetic motion and creative direction so every interaction, product surface, and launch moment feels deliberate and unmistakable.',
  pillarsEyebrow: 'WHY CATALYS',
  pillars: [
    {
      id: 'vision',
      title: 'Vision',
      description:
        'Our instinct is clarity. We distill complex product ideas into sharp visual and technical architecture—turning early conviction into digital experiences built to endure.',
    },
    {
      id: 'intention',
      title: 'Intention',
      description:
        'Nothing ships by accident. From type rhythm and motion timing to backend structure and performance budgets, every decision serves a measurable purpose.',
    },
    {
      id: 'obsession',
      title: 'Obsession',
      description:
        'Craft lives in the details most teams overlook. We refine interactions, transitions, and code quality until the final product speaks for itself.',
    },
  ],
  contactEmail: 'gokasrujanreddy@gmail.com',
  contactHeadline: "Let's Kickstart Your Vision",
  contactSubcopy:
    'The first conversation is where clarity begins. Share what you are building and we will follow up directly.',
  workHeadline: 'Selected works.',
  reviewsHeadline: 'Client perspectives.',
  socials: [
    // Fill in your real profile URLs below to display them in the Footer:
    { label: 'X (Twitter)', url: '' },
    { label: 'GitHub', url: '' },
    { label: 'Instagram', url: '' },
  ],
};

export const services: ServiceCategory[] = [
  {
    id: 'web-development',
    title: 'Web Development',
    deliverables: [
      'Full-Stack Engineering',
      'Interactive Web Applications',
      'Design Systems & UI Architecture',
      'Frontend Performance Optimization',
      'API & Backend Development',
      'Responsive Marketing Sites',
      'Technical Prototyping',
      'CMS & Custom Integrations',
    ],
  },
  {
    id: 'motion-direction',
    title: 'Motion & Direction',
    deliverables: [
      'Motion Design Systems',
      'Creative Direction',
      'Kinetic Typography',
      'Interaction Prototyping',
      'Product Launch Visuals',
      'Art Direction',
      'Micro-Interaction Choreography',
      'Brand Film & Reel Direction',
    ],
  },
];

/**
 * REAL PROJECTS
 * ---------------------------------------------------------------------------
 * Add additional real projects here anytime—the Home and /work grids scale
 * automatically without empty placeholder slots.
 */
export const projects: Project[] = [
  {
    id: 'project-rewind',
    title: 'Project Rewind',
    subtitle: 'Official Product Website & Distribution Portal',
    category: 'Developer Tool / Windows Product Showcase & Web UI',
    badge: 'v6.0.0 · Open Source',
    tags: ['Developer Tool', 'Product Showcase', 'Web UI'],
    shortDescription:
      'Landing page, distribution portal, and embedded React web interface for Project Rewind (v6.0.0)—an open-source, 100% offline Windows 10/11 session "time machine" and workflow recall engine built to prevent work loss from crashes, restarts, or power cuts.',
    highlights: [
      'Showcases one-click restoration of desktop apps, File Explorer folders, browser tabs, and PDFs alongside Adaptive Snap Layouts (50/50, 60/40, 3-Pane Focus Grid).',
      'Highlights 24h / 1h / 15m timeline scrubbing, natural-language & clip: clipboard time-capsule search (SQLite WAL + FTS5), #tag pinned moments (Ctrl+Shift+M), and Daily Recaps.',
      'Emphasizes privacy-first local architecture: zero cloud uploads, Windows DPAPI encryption, and automatic blocking of password managers and Incognito windows.',
    ],
    techStack: [
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Framer Motion 12',
      'Vite 6',
      '.NET 10 (WebView2 JSON-RPC bridge)',
      'SQLite',
      'Chromium MV3',
    ],
    liveUrl: 'https://project-rewind.wasmer.app/',
    repoUrl: 'https://github.com/srujanreddie/project-rewind',
  },
  {
    id: 'krishiveyra',
    title: 'KrishiVeyra',
    subtitle: 'AI Precision Agriculture Web App',
    category: 'Agritech / AI Web Application',
    badge: 'Agritech · AI',
    tags: ['AI Web App', 'Agritech', 'Mobile-First'],
    shortDescription:
      'A precision agriculture web app designed as a digital agronomist for farmers, extension officers, and rural agro-dealers—featuring an interactive 3D smartphone product showcase and low-bandwidth optimization.',
    highlights: [
      'AI Plant Doctor: Upload crop photos to diagnose pathogens and receive organic or chemical treatment recommendations.',
      'Medicine & Dosage Guide: Translates chemical ratios into practical, easy-to-measure farm metrics such as spoon-per-pump measurements.',
      'Weather Radar & Farm Diary: Evaluates safe spray windows against wind/rain and logs sowing dates, inputs, and yields with PDF export.',
      'Live Mandi Rates & Kisan Helpline: Real-time APMC market prices compared against MSP, plus multilingual AI chat support.',
      'Built for 2G/3G networks using local canvas image compression, text-to-speech, and a high-contrast UI supporting regional Indian languages.',
    ],
    liveUrl: 'https://krishiveyra.ai.studio/',
  },
  {
    id: 'cse-sem-1-vault',
    title: 'CSE Sem 1 Noticeboard & Vault',
    subtitle: 'Academic Tracker & Cohort Noticeboard',
    category: 'EdTech / Student Productivity SaaS Dashboard',
    badge: 'SaaS Dashboard',
    tags: ['EdTech', 'SaaS Dashboard', 'Web UI'],
    shortDescription:
      'A dark-mode academic tracker and cohort noticeboard web app built for a university CSE class (Section B · Room E-139 · CSE Cohort 2026-27) to manage assignments, exams, deadlines, and reference notes in one place.',
    highlights: [
      'Multi-Mode Workspace: Switches between Noticeboard and Checklist views with quick-access Predictor, Notes, and Share Portal actions.',
      'Bento Metrics & Threat Radar: 2-column analytics featuring Workload Distribution (Assignments, Exams, Reference Notes counters) and Threat Radar Clean status indicators for upcoming deadlines.',
      'Search, Date & Filter Controls: Real-time search, date selector, category filters (All, Assignments, Exams, Materials), plus Hide Checked, Starred, and Print utilities.',
      'Visual Design: Near-black SaaS dashboard aesthetic with crisp white contrast cards, neon lime-green and soft lavender accents, and geometric sans-serif typography.',
    ],
    liveUrl: 'https://bash-b.vercel.app/',
  },
  {
    id: 'restore-beauty-salon',
    title: 'Restore Beauty Salon For Women',
    subtitle: 'Local Business & Appointment Booking Website',
    category: 'Editorial Business Website & Appointment Booking',
    badge: '5.0 Rated · Booking',
    tags: ['Business Website', 'Appointment Booking', 'Editorial'],
    shortDescription:
      'A production business website and appointment-booking landing page for Restore Beauty Salon For Women—a women-only salon and cosmetology studio in Pragathi Nagar, Hyderabad led by CIDESCO International Certified cosmetologist K. Shirisha.',
    highlights: [
      'Trust & Conversion Hero: Highlights 5.0 Rated · 200+ Verified Reviews · CIDESCO Certified credentials, studio hours (8:00 AM – 10:00 PM), WhatsApp Book Now, and direct inquiry triggers.',
      'Interactive Service Menu & Accordion: Expandable treatment categories (Facials & Skin Rejuvenation, Hair Care, Grooming, Waxing & Lash Styling, Bridal, Spa & Reflexology Rituals) plus a two-part visual Restore Salon Menu.',
      'Verified Testimonials Carousel & Local Footer: Interactive 01 / 03 review switcher (200+ Justdial Verified), direct phone/WhatsApp links, street landmark address, and accepted payment options (UPI, Cards, Cash).',
      'Visual Design: Warm editorial wellness aesthetic pairing white/apricot-peach/cream surfaces with coral-terracotta CTAs and bold uppercase display typography.',
    ],
    client: 'Restore Beauty Salon For Women',
    liveUrl: 'https://restorebeauty.vercel.app/',
  },
  {
    id: 'pulsedrop',
    title: 'PulseDrop',
    subtitle: 'Samsung to iPhone Proximity File Sharing',
    category: 'Peer-to-Peer Utility / Cross-Device Web App & Native Blueprint',
    badge: 'P2P · Cross-Device',
    tags: ['P2P Utility', 'Cross-Device', 'Web App'],
    shortDescription:
      'A proximity file-sharing web app (PulseDrop — Samsung to iPhone Proximity File Sharing) with a live radar discovery stage, cryptographic trust checks, real-time diagnostics, and native Flutter/shader blueprint documentation.',
    highlights: [
      'Live Proximity Radar & Controls: Concentric radar UI (Listening for nearby PulseDrop devices), receiving visibility modes (Receiving Off, Paired Devices, Everyone (10m) countdown), editable broadcast name, BLE radio status strip, and Light/Dark mode toggle.',
      'File & Snippet Transfers: Drag-and-drop multi-file sharing (photos, videos, PDFs, archives) and live UTF-8 text/URL snippet sharing with SHA-256 verification and transfer history.',
      'Security & Diagnostics Tab: Live ECDSA-P256 TOFU trust store with 4-digit SAS verification, RTT ping & throughput probes, real disk preflight checks, path sanitization tester (../../etc/passwd, CON.txt), and a 6-point Samsung ↔ iPhone hardware verification matrix.',
      'Native Blueprint Tab: Built-in code viewer for Flutter/Android/iOS configs, custom fragment shaders (proximity_ripple.frag, progress_ring.frag), and CI workflow (build.yml).',
      'Visual Design: Clean light/dark SaaS interface with royal blue radar rings/CTAs, charcoal status indicators, and monospace cryptographic/telemetry typography.',
    ],
    liveUrl: 'https://pulsedrops.ai.studio/',
  },
];

/**
 * REAL METRICS (Optional — section stays hidden while empty)
 */
export const metrics: Metric[] = [];

/**
 * REAL CLIENT LOGOS (Optional — marquee & wall stay hidden while empty)
 */
export const clientLogos: ClientLogo[] = [];

/**
 * REAL CLIENT REVIEWS (Optional — nav link & sections stay hidden while empty)
 */
export const reviews: Review[] = [];
