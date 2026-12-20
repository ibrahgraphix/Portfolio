export type ProjectCategory = 'Web Systems' | 'E-commerce' | 'Mobile Apps' | 'Client Websites';

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: 'client' | 'api' | 'data' | 'service';
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface TechChoice {
  name: string;
  reason: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  featured: boolean;
  year: string;
  timeline: string;
  role: string;
  client: string;
  summary: string;
  impactLine: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  isConfidential?: boolean;
  confidentialNote?: string;
  image?: string;
  imageAlt?: string;
  overview: string;
  problem: string;
  responsibilities: string[];
  solution: string;
  features: string[];
  architecture: {
    caption: string;
    nodes: ArchitectureNode[];
    edges: ArchitectureEdge[];
  };
  techChoices: TechChoice[];
  challenges: ProjectChallenge[];
  outcome: string;
  // Optional verifiable metrics — left empty until real numbers are supplied.
  metrics: ProjectMetric[];
  learned: string[];
  galleryCaptions: string[];
  clientSites?: Array<{
    name: string;
    kind: string;
    description: string;
  }>;
}

export const projectCategories: Array<'All' | ProjectCategory> = [
  'All',
  'Web Systems',
  'E-commerce',
  'Mobile Apps',
  'Client Websites',
];

export const projects: Project[] = [
  {
    slug: 'ujenzi-link',
    title: 'Ujenzi-Link',
    shortTitle: 'Ujenzi-Link',
    category: 'Web Systems',
    featured: true,
    year: '2026',
    timeline: 'Aug - Sep 2026',
    role: 'Full Stack Developer',
    client: 'Plan Moja Company Ltd, Tanzania',
    summary:
      'Web platform connecting construction customers with suppliers, contractors, technicians, and consultants across Tanzania.',
    impactLine:
      'Unified fragmented construction discovery into one searchable directory filtered by provider category and location.',
    stack: ['React (TSX)', 'Node.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'ImageKit'],
    liveUrl: 'https://ujenzi-link.com',
    image: '/src/assets/images/ujenzi1.png',
    imageAlt: 'Ujenzi-Link construction marketplace platform homepage',
    overview:
      'Ujenzi-Link is a live web platform built for Plan Moja Company Ltd in Tanzania. It brings construction industry providers—suppliers, contractors, technicians, and consultants—into a single organized marketplace so customers can discover, evaluate, and reach out directly.',
    problem:
      'Finding trustworthy construction service providers and material suppliers in Tanzania typically relies on scattered word-of-mouth referrals and unstructured social media listings. Customers lacked a single place to filter options by trade and location before making contact.',
    responsibilities: [
      'Designed and built the responsive React and TypeScript frontend for browsing and filtering providers.',
      'Implemented backend integration with Node.js and Supabase for structured provider profiles and search queries.',
      'Integrated ImageKit to serve optimized, fast-loading media assets across varied mobile connection speeds.',
      'Styled a clear, utilitarian interface with Tailwind CSS focused on fast discovery and direct inquiry.',
    ],
    solution:
      'A structured directory platform categorized by construction role and geographic location. Customers filter by trade and area, inspect clean provider profiles, and connect directly without unnecessary intermediaries.',
    features: [
      'Multi-category directory covering suppliers, contractors, technicians, and consultants',
      'Location-aware search and filtering tailored to Tanzanian regions and towns',
      'Structured provider profile pages with service scope and direct contact actions',
      'Optimized image delivery pipeline via ImageKit for crisp, lightweight media loading',
      'Mobile-first responsive layout engineered for on-site and low-bandwidth browsing',
      'Clean administrative data structure backed by Supabase PostgreSQL',
    ],
    architecture: {
      caption: 'High-level request and media delivery flow for Ujenzi-Link.',
      nodes: [
        {id: 'client', label: 'React Client', sublabel: 'TSX · Tailwind CSS', layer: 'client'},
        {id: 'api', label: 'Node.js API', sublabel: 'TypeScript · REST', layer: 'api'},
        {id: 'db', label: 'Supabase', sublabel: 'PostgreSQL · Auth', layer: 'data'},
        {id: 'media', label: 'ImageKit', sublabel: 'CDN · Transforms', layer: 'service'},
      ],
      edges: [
        {from: 'client', to: 'api', label: 'Search & filters'},
        {from: 'api', to: 'db', label: 'SQL queries'},
        {from: 'client', to: 'media', label: 'Optimized assets'},
      ],
    },
    techChoices: [
      {name: 'React (TSX) + TypeScript', reason: 'Strong typing across complex filter parameters and provider schemas.'},
      {name: 'Node.js', reason: 'Consistent TypeScript tooling and straightforward REST endpoint handling.'},
      {name: 'Supabase', reason: 'Managed PostgreSQL with clean relational queries for category and location filtering.'},
      {name: 'Tailwind CSS', reason: 'Fast iteration on a clean, responsive layout with minimal CSS overhead.'},
      {name: 'ImageKit', reason: 'Automatic image resizing and compression to keep mobile page loads snappy.'},
    ],
    challenges: [
      {
        challenge: 'Keeping image-heavy provider listings fast on mobile networks.',
        solution: 'Offloaded resizing, format conversion, and CDN caching to ImageKit instead of serving raw uploads.',
      },
      {
        challenge: 'Modeling diverse provider types (suppliers vs. individual technicians) cleanly.',
        solution: 'Used a flexible relational schema anchored on shared searchable attributes with category-specific details.',
      },
    ],
    outcome:
      'Delivered and launched live at ujenzi-link.com for Plan Moja Company Ltd, giving Tanzanian builders and customers a single, accessible entry point to find and contact construction providers.',
    metrics: [],
    learned: [
      'Designing search and filter UX for practical real-world discovery rather than decorative complexity.',
      'Optimizing asset delivery early to maintain responsiveness on real mobile devices.',
      'Translating local market workflows into clean relational data structures.',
    ],
    galleryCaptions: [
      'Directory discovery view with category and location filters',
      'Structured provider profile and direct contact flow',
      'Conceptual architecture and media optimization pipeline',
    ],
  },
  {
    slug: 'accounting-manager',
    title: 'Accounting Manager',
    shortTitle: 'Accounting Manager',
    category: 'Web Systems',
    featured: true,
    year: '2026',
    timeline: 'Nov 2026 - Present',
    role: 'Full Stack Developer',
    client: 'Construction finance platform',
    summary:
      'Centralized accounting platform for multi-company construction businesses—double-entry books, payroll, bank reconciliation, and financial reports.',
    impactLine:
      'Replaced disconnected spreadsheets with one system that tracks transactions, projects, sites, and profitability.',
    stack: ['React', 'TypeScript', 'REST API', 'PostgreSQL', 'Cloudflare R2'],
    image: '/src/assets/images/Accounting1.png',
    imageAlt: 'Accounting Manager financial dashboard for construction companies',
    overview:
      'Accounting Manager is a centralized accounting and financial management platform for construction businesses operating across multiple companies, projects, and sites. It provides a unified environment for business transactions, double-entry accounting records, payroll processing, bank statement reconciliation, and financial report generation—designed around multi-company operations where every transaction ties back to an individual company, project, and site.',
    problem:
      'Construction groups running several companies and sites typically manage finances through disconnected spreadsheets and manual processes—making it nearly impossible to track transactions, reconcile accounts, monitor project profitability, or keep accurate records.',
    responsibilities: [
      'Built the React frontend for transaction entry, reconciliation workflows, and financial reporting views.',
      'Developed REST API services enforcing double-entry accounting rules and multi-company scoping.',
      'Modeled the PostgreSQL schema around companies, projects, sites, accounts, and journal entries.',
      'Integrated Cloudflare R2 for private storage of financial documents and attachments.',
    ],
    solution:
      'A double-entry accounting core where every financial event posts balanced journal entries scoped to company, project, and site—giving the business one trustworthy ledger instead of scattered spreadsheets.',
    features: [
      'Double-entry bookkeeping engine with enforced debit/credit balance',
      'Multi-company, project, and site dimensions on every transaction',
      'Payroll processing integrated with the same ledger',
      'Bank statement reconciliation workflows',
      'Financial report generation across entities and periods',
      'Private document storage on Cloudflare R2 for invoices and statements',
    ],
    architecture: {
      caption: 'React client, REST API, PostgreSQL ledger, and private R2 document storage.',
      nodes: [
        {id: 'client', label: 'React Frontend', sublabel: 'TSX · Dashboards', layer: 'client'},
        {id: 'api', label: 'REST API', sublabel: 'Accounting rules', layer: 'api'},
        {id: 'db', label: 'PostgreSQL', sublabel: 'Ledger · Entities', layer: 'data'},
        {id: 'r2', label: 'Cloudflare R2', sublabel: 'Private documents', layer: 'service'},
      ],
      edges: [
        {from: 'client', to: 'api', label: 'Transactions & reports'},
        {from: 'api', to: 'db', label: 'Balanced entries'},
        {from: 'api', to: 'r2', label: 'Document storage'},
      ],
    },
    techChoices: [
      {name: 'React + TypeScript', reason: 'Dense, data-heavy interfaces for ledgers, reconciliation, and reports.'},
      {name: 'REST API', reason: 'Clear service boundary enforcing accounting invariants server-side.'},
      {name: 'PostgreSQL', reason: 'Relational rigor for balanced entries, foreign keys, and multi-entity reporting.'},
      {name: 'Cloudflare R2', reason: 'S3-compatible private storage without egress fees for document-heavy workflows.'},
    ],
    challenges: [
      {
        challenge: 'Keeping books correct when transactions span companies, projects, and sites.',
        solution: 'Made entity dimensions first-class columns on journal entries and validated scoping in the API layer.',
      },
      {
        challenge: 'Guaranteeing every entry stays balanced under concurrent writes.',
        solution: 'Enforced debit-equals-credit inside database transactions and rejected unbalanced payloads at the API boundary.',
      },
    ],
    outcome:
      'Delivered a working accounting platform that gives construction groups one ledger for transactions, payroll, reconciliation, and reporting across every company, project, and site.',
    metrics: [],
    learned: [
      'Why accounting systems live or die on invariant enforcement, not UI polish.',
      'Designing multi-entity data models that stay queryable at report time.',
    ],
    galleryCaptions: [
      'Financial dashboard across companies and projects',
      'Double-entry transaction and reconciliation flow',
      'Multi-entity PostgreSQL ledger architecture',
    ],
  },
  {
    slug: 'tours-booking-system',
    title: 'Tours Booking System (Tours Connect)',
    shortTitle: 'Tours Connect',
    category: 'Web Systems',
    featured: true,
    year: '2025',
    timeline: 'Sep - Dec 2025',
    role: 'Full Stack Developer',
    client: 'Product build for tour operators',
    summary:
      'End-to-end tour listing, customer booking, and payment tracking platform backed by a Golang API and Supabase.',
    impactLine:
      'Brought itinerary publishing, booking management, and payment tracking into one cohesive operational workflow.',
    stack: ['React (JSX)', 'Golang', 'Supabase'],
    liveUrl: 'https://tourconnect-sepia.vercel.app/',
    image: '/src/assets/images/Tour1.png',
    imageAlt: 'Tours Connect tour booking platform',
    overview:
      'Tours Connect is an end-to-end booking and tours management application designed for tour companies. It connects a public-facing tour catalog with structured customer bookings and payment status tracking.',
    problem:
      'Independent tour operators frequently juggle inquiries across email, spreadsheets, and messaging apps, making it difficult to keep tour availability, booking records, and payment statuses aligned in one place.',
    responsibilities: [
      'Built the customer and management frontend using React for tour browsing and booking workflows.',
      'Engineered backend REST API endpoints in Golang to handle tour listings, booking lifecycle, and payment state tracking.',
      'Modeled relational tables and persistence in Supabase PostgreSQL.',
      'Deployed and tested the live web application for smooth end-to-end booking flows.',
    ],
    solution:
      'A unified web platform pairing a straightforward React interface with a fast Golang service layer and Supabase database. Operators manage listings and track payments while customers browse tours and submit structured bookings.',
    features: [
      'Structured tour listing catalog with itinerary details and pricing',
      'End-to-end customer booking flow with clear confirmation states',
      'Payment status tracking linked directly to each booking record',
      'Golang backend API designed for predictable performance and clean error handling',
      'Centralized database persistence powered by Supabase',
      'Responsive experience across desktop management and mobile traveller views',
    ],
    architecture: {
      caption: 'Three-tier booking and payment tracking architecture for Tours Connect.',
      nodes: [
        {id: 'client', label: 'React Frontend', sublabel: 'JSX · Booking UI', layer: 'client'},
        {id: 'api', label: 'Golang API', sublabel: 'REST · Business logic', layer: 'api'},
        {id: 'db', label: 'Supabase', sublabel: 'PostgreSQL · Bookings', layer: 'data'},
        {id: 'host', label: 'Vercel Hosting', sublabel: 'Frontend Delivery', layer: 'service'},
        {id: 'render', label: 'Render', sublabel: 'Backend Deployment', layer: 'service'},
      ],
      edges: [
        {from: 'host', to: 'client', label: 'Static bundle'},
        {from: 'client', to: 'render', label: 'JSON REST'},
        {from: 'render', to: 'api', label: 'Golang service'},
        {from: 'api', to: 'db', label: 'Persist records'},
      ],
    },
    techChoices: [
      {name: 'React (JSX)', reason: 'Component-driven UI for reusable tour cards, booking forms, and status views.'},
      {name: 'Golang', reason: 'Strong concurrency model, fast compilation, and explicit error handling for booking logic.'},
      {name: 'Supabase', reason: 'Reliable PostgreSQL foundation for relational links between tours, bookings, and payments.'},
    ],
    challenges: [
      {
        challenge: 'Keeping booking records and payment states consistent across multi-step updates.',
        solution: 'Modeled explicit state transitions inside the Go API before committing updates to Supabase.',
      },
      {
        challenge: 'Maintaining a clean boundary between frontend state and backend validation.',
        solution: 'Defined clear REST payload contracts and surfaced structured validation messages to the UI.',
      },
    ],
    outcome:
      'Shipped a live working web application demonstrating full-stack coordination between a React frontend, a Go backend service, and a managed PostgreSQL database.',
    metrics: [],
    learned: [
      'Structuring REST APIs in Go with clear separation between handlers, validation, and data access.',
      'Designing booking workflows that naturally handle pending, confirmed, and payment-tracked states.',
    ],
    galleryCaptions: [
      'Tour listing catalog and itinerary overview',
      'Structured booking flow and payment state view',
      'Golang API and Supabase architecture map',
    ],
  },
  {
    slug: 'jessi-collections-store',
    title: 'Jessi Collections Store',
    shortTitle: 'Jessi Collections',
    category: 'E-commerce',
    featured: false,
    year: '2026',
    timeline: 'Mar - Apr 2026',
    role: 'Full Stack Developer',
    client: 'Jessi Collections fashion brand',
    summary:
      'Contemporary fashion storefront with visual product browsing, fast search, and category filtering.',
    impactLine:
      'Gave a social-media-only fashion brand a proper storefront where shoppers can actually browse and compare.',
    stack: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    liveUrl: 'https://jessi.co.tz/',
    image: '/src/assets/images/jessi1.png',
    imageAlt: 'Jessi Collections fashion storefront',
    overview:
      'Jessi Collections Store is a digital storefront for a contemporary fashion brand. It gives shoppers a calm, mobile-friendly place to explore apparel and accessories visually, search quickly for specific items, and filter collections by category—replacing the friction of scrolling a social media feed.',
    problem:
      'Selling fashion purely through social media makes it hard for customers to browse what is currently available, compare styles side by side, or find a category without digging through older posts.',
    responsibilities: [
      'Built the responsive React storefront with TypeScript-typed product and collection data.',
      'Implemented fast client-side search and category filtering across the catalog.',
      'Integrated Supabase for product data and structured content management.',
      'Styled a minimal, editorial interface with Tailwind CSS that keeps garments front and center.',
    ],
    solution:
      'A lightweight storefront organized around visual discovery: clean grids, instant search, and category filters—so the clothes, not the chrome, carry the experience.',
    features: [
      'Visual product catalog with category-based collections',
      'Instant search across product names and descriptions',
      'Mobile-first layouts tuned for browsing on phones',
      'Product detail views with clear imagery and pricing',
      'Supabase-backed content so the catalog stays easy to update',
      'Restrained editorial styling that suits a fashion brand',
    ],
    architecture: {
      caption: 'Static-first storefront reading product data from Supabase.',
      nodes: [
        {id: 'client', label: 'React Storefront', sublabel: 'TSX · Tailwind CSS', layer: 'client'},
        {id: 'api', label: 'Node.js API', sublabel: 'REST · Catalog', layer: 'api'},
        {id: 'cdn', label: 'Edge Hosting', sublabel: 'Static delivery', layer: 'service'},
        {id: 'db', label: 'Supabase', sublabel: 'PostgreSQL · Content', layer: 'data'},
      ],
      edges: [
        {from: 'cdn', to: 'client', label: 'Fast bundle'},
        {from: 'client', to: 'api', label: 'Catalog queries'},
        {from: 'api', to: 'db', label: 'Read content'},
      ],
    },
    techChoices: [
      {name: 'React + TypeScript', reason: 'Type-safe catalog components and predictable filtering state.'},
      {name: 'Tailwind CSS', reason: 'Fast iteration on a minimal, fashion-appropriate visual system.'},
      {name: 'Supabase', reason: 'Simple managed content storage without standing up a CMS.'},
    ],
    challenges: [
      {
        challenge: 'Making a visual catalog feel fast on mobile connections.',
        solution: 'Kept the bundle lean, prioritized above-the-fold imagery, and avoided heavy animation on product grids.',
      },
      {
        challenge: 'Replacing infinite social-feed scrolling with real findability.',
        solution: 'Invested in search and category filters as first-class navigation, not an afterthought.',
      },
    ],
    outcome:
      'Delivered a polished storefront that gives Jessi Collections a permanent, browsable home for its products beyond social media.',
    metrics: [],
    learned: [
      'Designing for product photography first—layout should disappear behind the garments.',
      'When a CMS is overkill, a typed data layer plus Supabase is enough.',
    ],
    galleryCaptions: [
      'Editorial storefront landing view',
      'Category filtering and product grid',
      'Mobile-first shopping experience',
    ],
  },
  {
    slug: 'fashion-designer-website',
    title: 'Fashion Designer Website',
    shortTitle: 'Fashion Designer',
    category: 'Client Websites',
    featured: false,
    year: '2026',
    timeline: 'Jan - Feb 2026',
    role: 'Full Stack Developer',
    client: 'Gaza Boe fashion designer',
    summary:
      'Refined portfolio website for a fashion designer with generous visual space and a direct path to book consultations.',
    impactLine:
      'Gave a fashion designer a calm, high-contrast showcase that lets garments lead and bookings feel effortless.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://gaza-boe.vercel.app/',
    image: '/src/assets/images/gaza1.png',
    imageAlt: 'Fashion designer portfolio website with garment showcase',
    overview:
      'Fashion Designer Website is a portfolio site built for designer Gaza Boe. It gives garments, fabrics, and studio craftsmanship generous breathing room—paired with an easy path for clients to book private consultations.',
    problem:
      'Creative designers need a calm, high-contrast digital showcase. Cluttered templates distract prospective clients from the work itself and make booking a fitting feel like an afterthought.',
    responsibilities: [
      'Designed and built the React and TypeScript portfolio with an editorial, image-first layout.',
      'Created collection and garment presentation views with generous whitespace.',
      'Implemented a straightforward consultation booking path for prospective clients.',
      'Polished typography, contrast, and responsive behavior with Tailwind CSS.',
    ],
    solution:
      'A restrained, gallery-like site where photography and typography do the talking—navigation stays minimal and the consultation call-to-action is always within reach.',
    features: [
      'Editorial portfolio layout prioritizing garment photography',
      'Collection and studio-craftsmanship showcase sections',
      'Direct consultation booking flow for clients',
      'High-contrast, typography-led visual system',
      'Fully responsive experience across desktop and mobile',
      'Fast, lightweight build with no framework bloat',
    ],
    architecture: {
      caption: 'Minimal static portfolio—content and imagery delivered at the edge.',
      nodes: [
        {id: 'client', label: 'React Portfolio', sublabel: 'TSX · Tailwind', layer: 'client'},
        {id: 'cdn', label: 'Edge Hosting', sublabel: 'Static · HTTPS', layer: 'service'},
        {id: 'book', label: 'Booking Link', sublabel: 'Consultation CTA', layer: 'service'},
      ],
      edges: [
        {from: 'cdn', to: 'client', label: 'Fast delivery'},
        {from: 'client', to: 'book', label: 'Book fitting'},
      ],
    },
    techChoices: [
      {name: 'React + TypeScript', reason: 'Structured, maintainable sections for collections and studio content.'},
      {name: 'Tailwind CSS', reason: 'Precise control over whitespace and typographic rhythm.'},
    ],
    challenges: [
      {
        challenge: 'Keeping the design quiet enough for fashion photography to lead.',
        solution: 'Removed decorative noise—neutral palette, generous spacing, and typography as the only ornament.',
      },
      {
        challenge: 'Making a high-end portfolio still convert into bookings.',
        solution: 'Placed a persistent, understated consultation CTA rather than a loud sales banner.',
      },
    ],
    outcome:
      'Delivered an elegant portfolio site that presents the designer\u2019s work professionally and turns interest into consultation bookings.',
    metrics: [],
    learned: [
      'Restraint is a feature—great portfolio design is mostly what you remove.',
      'Conversion and aesthetics are not opposites when the CTA is placed with intent.',
    ],
    galleryCaptions: [
      'Editorial portfolio hero and collection views',
      'Garment showcase with generous whitespace',
      'Consultation booking flow',
    ],
  },
  {
    slug: 'alibhai-points',
    title: 'Alibhai Points',
    shortTitle: 'Alibhai Points',
    category: 'Mobile Apps',
    featured: false,
    year: '2025',
    timeline: 'Nov - Dec 2025',
    role: 'Full Stack Developer',
    client: 'Alibhai loyalty program',
    summary:
      'Customer loyalty platform with a mobile app and API layer for points, redemptions, expirations, and admin controls.',
    impactLine:
      'Automated points accrual, expiry, and inactivity handling so loyalty operations run without manual tracking.',
    stack: ['React Native', 'TypeScript', 'Node.js', 'Supabase', 'PostgreSQL'],
    image: '/src/assets/images/AlibhaiPoints.jpeg',
    imageAlt: 'Alibhai Points loyalty rewards mobile application',
    overview:
      'Alibhai Points is a full-stack customer loyalty application built to power a points-based rewards program. It gives customers a simple mobile interface for earning and redeeming points, while an API layer and admin controls handle the operational side—balances, expirations, inactivity rules, and reporting.',
    problem:
      'Running a loyalty program means tracking points accurately, expiring stale balances, handling inactive accounts, and giving administrators control—usually across spreadsheets that cannot keep up with real purchase activity.',
    responsibilities: [
      'Built the React Native customer app for viewing balances, earning history, and redeeming points.',
      'Developed Node.js API endpoints for points transactions, redemptions, and administrative operations.',
      'Implemented scheduled database processing for point expiry and customer-inactivity handling.',
      'Designed admin-facing controls for managing program rules and reviewing account activity.',
    ],
    solution:
      'A points ledger backed by PostgreSQL where every earn and redeem event is a transactional record, paired with scheduled jobs that enforce expiry rules automatically and a clean mobile UI that keeps the customer experience effortless.',
    features: [
      'Points accrual and redemption flows with transactional balance updates',
      'Automatic point-expiry and customer-inactivity processing via scheduled jobs',
      'Admin dashboard for program rules, account review, and manual adjustments',
      'Customer mobile app showing balances, history, and available rewards',
      'Audit-friendly ledger design where every point movement is traceable',
      'Supabase authentication and role-based access for staff vs. customers',
    ],
    architecture: {
      caption: 'Customer app, admin API, and scheduled jobs sharing one points ledger.',
      nodes: [
        {id: 'client', label: 'React Native App', sublabel: 'Customer mobile UI', layer: 'client'},
        {id: 'api', label: 'Node.js API', sublabel: 'REST · Admin ops', layer: 'api'},
        {id: 'db', label: 'Supabase', sublabel: 'PostgreSQL · Points ledger', layer: 'data'},
        {id: 'cron', label: 'Scheduled Jobs', sublabel: 'Expiry · Inactivity', layer: 'service'},
      ],
      edges: [
        {from: 'client', to: 'api', label: 'Earn & redeem'},
        {from: 'api', to: 'db', label: 'Ledger transactions'},
        {from: 'cron', to: 'db', label: 'Scheduled expiry'},
      ],
    },
    techChoices: [
      {name: 'React Native', reason: 'Native-feel loyalty experience for customers on their own phones.'},
      {name: 'Node.js', reason: 'Consistent API layer for transactions, admin operations, and job triggers.'},
      {name: 'Supabase', reason: 'Managed PostgreSQL plus auth and scheduled-function support in one platform.'},
      {name: 'PostgreSQL', reason: 'ACID transactions guarantee point balances never drift from the ledger.'},
    ],
    challenges: [
      {
        challenge: 'Preventing balance drift when earn, redeem, and expiry events race each other.',
        solution: 'Made every points change an immutable ledger entry applied inside database transactions.',
      },
      {
        challenge: 'Running expiry and inactivity rules reliably without manual intervention.',
        solution: 'Implemented scheduled jobs that scan and apply program rules on a fixed cadence.',
      },
    ],
    outcome:
      'Shipped a working loyalty system that automates the tedious parts of rewards programs—expiry, inactivity, and balance integrity—while keeping the customer side simple.',
    metrics: [],
    learned: [
      'Why financial-style ledger patterns matter even for non-financial point systems.',
      'Designing scheduled background processing that stays correct under retries and downtime.',
    ],
    galleryCaptions: [
      'Customer loyalty mobile interface',
      'Points ledger and redemption workflow',
      'Scheduled expiry and admin control architecture',
    ],
  },
  {
    slug: 'theonutra',
    title: 'Theonutra',
    shortTitle: 'Theonutra',
    category: 'Mobile Apps',
    featured: false,
    year: '2026',
    timeline: 'Jun - Jul 2026',
    role: 'Full Stack Developer',
    client: 'Theonutra Company, East Africa',
    summary:
      'Full-stack mobile platform powering product distribution, distributor accounts, orders, and payments across East Africa.',
    impactLine:
      'Replaced fragmented, spreadsheet-driven distribution tracking with one centralized digital operation.',
    stack: ['React Native', 'TypeScript', 'Supabase', 'Node.js', 'PostgreSQL'],
    image: '/src/assets/images/Theoutra.jpeg',
    imageAlt: 'Theonutra distribution management mobile application',
    overview:
      'Theonutra is a full-stack mobile application built for Theonutra Company to run its product distribution and distributor network across East Africa. It gives the business one centralized platform for managing distribution activities, customer orders, payment-related operations, distributor accounts, and performance visibility.',
    problem:
      'Managing product distribution across multiple East African markets meant fragmented records, manual order tracking, and almost no visibility into payments or business performance until reports were reconciled by hand.',
    responsibilities: [
      'Built the React Native mobile interface for distributors and operations staff.',
      'Developed Node.js API services handling orders, payments, and distributor account workflows.',
      'Modeled and maintained the Supabase PostgreSQL schema for transactional integrity across markets.',
      'Shaped reporting views that surface distributor and business performance at a glance.',
    ],
    solution:
      'A single mobile-first platform where every order, payment, and distributor account lives in one relational system—giving the company real-time operational visibility instead of delayed manual reports.',
    features: [
      'Distributor account management with role-scoped access per market',
      'Order creation, tracking, and status updates from the field',
      'Payment-related operations linked directly to order records',
      'Performance dashboards aggregating activity across East African markets',
      'Offline-tolerant mobile flows suited to field sales environments',
      'Supabase-backed relational schema enforcing consistency across transactions',
    ],
    architecture: {
      caption: 'Mobile app to Node.js API to Supabase data layer for Theonutra operations.',
      nodes: [
        {id: 'client', label: 'React Native App', sublabel: 'iOS · Android', layer: 'client'},
        {id: 'api', label: 'Node.js API', sublabel: 'REST · Business logic', layer: 'api'},
        {id: 'db', label: 'Supabase', sublabel: 'PostgreSQL · Auth', layer: 'data'},
        {id: 'pay', label: 'Payment Services', sublabel: 'Mobile money · Cards', layer: 'service'},
      ],
      edges: [
        {from: 'client', to: 'api', label: 'Orders & accounts'},
        {from: 'api', to: 'db', label: 'Transactional writes'},
        {from: 'api', to: 'pay', label: 'Payment operations'},
      ],
    },
    techChoices: [
      {name: 'React Native', reason: 'One codebase covering both distributor and staff mobile clients.'},
      {name: 'Node.js', reason: 'TypeScript-consistent API layer for order, payment, and account logic.'},
      {name: 'Supabase', reason: 'Managed PostgreSQL with built-in auth and realtime updates for field teams.'},
      {name: 'PostgreSQL', reason: 'Relational integrity for multi-market orders, payments, and distributor records.'},
    ],
    challenges: [
      {
        challenge: 'Keeping order and payment states consistent across intermittent mobile connectivity.',
        solution: 'Designed idempotent API operations and queued sync patterns so retried requests never duplicate records.',
      },
      {
        challenge: 'Supporting distributor operations across markets with different payment behaviors.',
        solution: 'Abstracted payment flows behind service interfaces so market-specific providers could plug in cleanly.',
      },
    ],
    outcome:
      'Delivered a working distribution platform giving Theonutra Company centralized control over orders, payments, and distributor performance across East Africa.',
    metrics: [],
    learned: [
      'Designing mobile data flows that survive real-world connectivity gaps.',
      'Modeling multi-tenant distributor operations without fragmenting the data model.',
    ],
    galleryCaptions: [
      'Distributor and operations mobile interface',
      'Order, payment, and account workflow',
      'Multi-market Supabase data architecture',
    ],
  },
  {
    slug: 'tours-expert',
    title: 'Tanzania Tour Expert',
    shortTitle: 'Tour Expert',
    category: 'Client Websites',
    featured: false,
    year: '2025',
    timeline: 'May 2025',
    role: 'Full Stack Developer',
    client: 'Tanzania Tour Expert',
    summary:
      'Responsive tourism website showcasing Tanzanian tour packages, destinations, and travel experiences with WhatsApp enquiries.',
    impactLine:
      'Turned tour information into an interactive, mobile-friendly site that feeds enquiries straight into WhatsApp.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    image: '/src/assets/images/expert1.png',
    imageAlt: 'Tanzania Tour Expert website showing tour packages',
    overview:
      'Tanzania Tour Expert is a responsive tourism website that presents the company\u2019s tour packages, destinations, and travel experiences through a structured digital experience. Visitors can explore packages with pricing and itineraries, discover destinations, read the FAQ, and submit enquiries that open WhatsApp with a prefilled message.',
    problem:
      'A tourism business needs more than a static page—visitors want to compare packages, check what is included, and reach the team quickly without phone tag or waiting for email replies.',
    responsibilities: [
      'Built the responsive React and TypeScript frontend with Vite for fast page loads.',
      'Designed tour package views covering duration, routes, itineraries, and included/excluded services.',
      'Implemented destination discovery sections with imagery-led layouts.',
      'Built an enquiry form that composes a formatted WhatsApp message and opens a chat directly.',
    ],
    solution:
      'A scroll-aware single-page experience with animated section transitions, a mobile navigation menu, expandable FAQs, and a WhatsApp-native enquiry flow—matching how travellers actually plan trips.',
    features: [
      'Tour package listings with pricing, duration, routes, and itineraries',
      'Included vs. excluded services clearly separated per package',
      'Destination showcase with descriptive travel content',
      'Enquiry form generating a prefilled WhatsApp message',
      'Expandable FAQ section and About/Contact views',
      'Responsive navigation with scroll-aware behavior and mobile menu',
    ],
    architecture: {
      caption: 'Static React SPA deployed at the edge; enquiries route through WhatsApp.',
      nodes: [
        {id: 'client', label: 'React SPA', sublabel: 'TSX · Vite · Tailwind', layer: 'client'},
        {id: 'cdn', label: 'Edge Hosting', sublabel: 'HTTPS · CDN', layer: 'service'},
        {id: 'wa', label: 'WhatsApp', sublabel: 'Prefilled enquiry', layer: 'service'},
      ],
      edges: [
        {from: 'cdn', to: 'client', label: 'Static bundle'},
        {from: 'client', to: 'wa', label: 'Formatted message'},
      ],
    },
    techChoices: [
      {name: 'React + TypeScript', reason: 'Component-driven sections for packages, destinations, and FAQ content.'},
      {name: 'Vite', reason: 'Fast dev server and optimized production builds for a content-heavy site.'},
      {name: 'Tailwind CSS', reason: 'Consistent spacing and responsive layouts without bespoke CSS sprawl.'},
      {name: 'WhatsApp deep links', reason: 'Enquiries land in the channel Tanzanian travellers actually use.'},
    ],
    challenges: [
      {
        challenge: 'Presenting detailed itineraries without overwhelming casual browsers.',
        solution: 'Layered information—cards for scanning, expandable detail for committed readers.',
      },
      {
        challenge: 'Turning form submissions into zero-friction contact.',
        solution: 'Composed a structured WhatsApp message server-side of nothing—pure client-side formatting—so leads arrive pre-qualified.',
      },
    ],
    outcome:
      'Shipped a live tourism site that presents packages professionally and converts interest into WhatsApp conversations automatically.',
    metrics: [],
    learned: [
      'Matching contact flows to the channel the audience already lives in.',
      'Designing content hierarchies for scannable travel information.',
    ],
    galleryCaptions: [
      'Tour package showcase with pricing and itineraries',
      'Destination discovery and FAQ sections',
      'Mobile navigation and WhatsApp enquiry flow',
    ],
  },
  {
    slug: 'mtaamarket',
    title: 'MtaaMarket E-commerce Web App',
    shortTitle: 'MtaaMarket',
    category: 'E-commerce',
    featured: true,
    year: '2026',
    timeline: 'Feb - Mar 2026',
    role: 'Full Stack Developer',
    client: 'Marketplace web app for Tanzania',
    summary:
      'Two-sided e-commerce web platform designed to connect local sellers and buyers across Tanzania.',
    impactLine:
      'Created a streamlined storefront and listing experience bridging local Tanzanian merchants with online buyers.',
    stack: ['React (TSX)', 'Node.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    image: '/src/assets/images/Mtaa1.png',
    imageAlt: 'MtaaMarket local marketplace storefront',
    overview:
      'MtaaMarket is an e-commerce web application built to connect buyers and sellers in Tanzania. It focuses on straightforward product discovery, clear listing presentation, and dependable seller-to-buyer flows.',
    problem:
      'Many local sellers rely on informal chat threads to showcase inventory, which limits discoverability and makes browsing across categories cumbersome for buyers.',
    responsibilities: [
      'Architected the React and TypeScript storefront and seller listing flows.',
      'Built backend API services with Node.js and Supabase to manage product catalogs and user accounts.',
      'Implemented responsive category navigation and product detail views with Tailwind CSS.',
      'Structured clean TypeScript interfaces shared across product and order data models.',
    ],
    solution:
      'A focused web marketplace that gives sellers a structured place to present products and buyers a calm, fast catalog to browse, inspect items, and initiate purchases.',
    features: [
      'Organized product catalog with category filtering and clear pricing',
      'Detailed product pages tailored for straightforward buyer decisions',
      'Seller-side listing workflow for publishing and managing inventory',
      'Type-safe React and Node.js application architecture',
      'Relational storage for users, listings, and inquiries via Supabase',
      'Clean responsive UI optimized for both mobile and desktop shoppers',
    ],
    architecture: {
      caption: 'Marketplace architecture connecting buyers and sellers through TypeScript services.',
      nodes: [
        {id: 'client', label: 'React Storefront', sublabel: 'TSX · Tailwind CSS', layer: 'client'},
        {id: 'api', label: 'Node.js Backend', sublabel: 'TypeScript · REST', layer: 'api'},
        {id: 'db', label: 'Supabase', sublabel: 'PostgreSQL · Storage', layer: 'data'},
      ],
      edges: [
        {from: 'client', to: 'api', label: 'Catalog & listings'},
        {from: 'api', to: 'db', label: 'Read / Write'},
      ],
    },
    techChoices: [
      {name: 'React (TSX)', reason: 'Predictable UI state for catalog browsing, filters, and listing forms.'},
      {name: 'Node.js + TypeScript', reason: 'Unified language across frontend and backend for faster, safer iteration.'},
      {name: 'Supabase', reason: 'Quick relational database setup with built-in authentication primitives.'},
      {name: 'Tailwind CSS', reason: 'Clean editorial spacing and consistent mobile-first grid layouts.'},
    ],
    challenges: [
      {
        challenge: 'Supporting both buyer browsing and seller listing management without cluttering the interface.',
        solution: 'Separated storefront discovery from seller management views with focused navigation paths.',
      },
      {
        challenge: 'Maintaining consistent product metadata across different seller categories.',
        solution: 'Enforced validated TypeScript schemas for core listing fields before saving to Supabase.',
      },
    ],
    outcome:
      'Built a cohesive, end-to-end marketplace application tailored to local Tanzanian commerce, establishing strong reusable patterns for catalog and two-sided platform engineering.',
    metrics: [],
    learned: [
      'Balancing buyer simplicity with practical seller tooling in a two-sided marketplace.',
      'Enforcing clean schema contracts early to simplify catalog filtering.',
    ],
    galleryCaptions: [
      'Curated marketplace storefront and product grid',
      'Clean item detail view and seller listing flow',
      'End-to-end TypeScript and Supabase architecture',
    ],
  },
  {
    slug: 'golden-fork',
    title: 'Golden Fork Restaurant',
    shortTitle: 'Golden Fork',
    category: 'Client Websites',
    featured: false,
    year: '2025',
    timeline: 'Sep 2025',
    role: 'Full Stack Developer',
    client: 'Golden Fork Restaurant',
    summary:
      'Modern restaurant website with a dynamic menu, online table reservations, and signature dish showcases.',
    impactLine:
      'Gave the restaurant a professional online presence that sells the dining experience before guests arrive.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    image: '/src/assets/images/fork1.png',
    imageAlt: 'Golden Fork restaurant website with menu and reservations',
    overview:
      'Golden Fork Restaurant got a modern website that presents its menu dynamically, lets guests reserve tables online, and showcases the restaurant\u2019s signature dishes and ambiance to attract new diners.',
    problem:
      'The restaurant needed a professional online presence that could display a changing menu, accept reservations, and convey the dining experience—before guests even arrive.',
    responsibilities: [
      'Built the React and TypeScript frontend with dynamic menu rendering.',
      'Implemented an online table reservation flow for guests.',
      'Designed showcase sections for signature dishes and restaurant ambiance.',
      'Created a responsive, appetite-appealing interface with Tailwind CSS.',
    ],
    solution:
      'A warm, image-forward site where the menu updates without a rebuild, reservations happen in a few taps, and the photography does the persuading.',
    features: [
      'Dynamic menu presentation that stays current without redeploying',
      'Online table reservation flow',
      'Signature dish and ambiance showcase sections',
      'Mobile-friendly design for on-the-go diners',
      'Clear calls-to-action for booking and directions',
      'Fast-loading pages optimized for local discovery',
    ],
    architecture: {
      caption: 'Content-driven restaurant site with reservation and menu flows.',
      nodes: [
        {id: 'client', label: 'React Site', sublabel: 'TSX · Tailwind', layer: 'client'},
        {id: 'cdn', label: 'Edge Hosting', sublabel: 'Static · HTTPS', layer: 'service'},
        {id: 'res', label: 'Reservation Flow', sublabel: 'Table booking', layer: 'service'},
      ],
      edges: [
        {from: 'cdn', to: 'client', label: 'Fast delivery'},
        {from: 'client', to: 'res', label: 'Book a table'},
      ],
    },
    techChoices: [
      {name: 'React + TypeScript', reason: 'Component-driven menu sections and reusable reservation UI.'},
      {name: 'Tailwind CSS', reason: 'Warm, consistent styling tuned for food photography.'},
    ],
    challenges: [
      {
        challenge: 'Keeping a frequently changing menu maintainable.',
        solution: 'Drove menu content from structured data so updates are content edits, not code changes.',
      },
      {
        challenge: 'Converting hungry browsers into booked tables.',
        solution: 'Placed reservation CTAs contextually—beside dishes and in the header—matching the decision moment.',
      },
    ],
    outcome:
      'Launched a restaurant website that presents the menu professionally, accepts reservations online, and gives diners a taste of the experience before they visit.',
    metrics: [],
    learned: [
      'Hospitality sites succeed when information and imagery carry the sales pitch.',
      'Small businesses benefit most from boring reliability, not technical novelty.',
    ],
    galleryCaptions: [
      'Restaurant homepage with signature dishes',
      'Dynamic menu presentation',
      'Online reservation flow',
    ],
  },
  {
    slug: 'flame-counselling-system',
    title: 'FLAME Counselling System',
    shortTitle: 'FLAME Counselling',
    category: 'Web Systems',
    featured: false,
    year: '2026',
    timeline: 'Jan - Mar 2026',
    role: 'Full Stack Developer Intern',
    client: 'FLAME University, Pune, India',
    summary:
      'Internal web system supporting student counselling appointments, scheduling, calendar integration, and activity tracking.',
    impactLine:
      'Streamlined scheduling and administrative coordination for university counselling workflows using sanitized, privacy-aware architecture.',
    stack: ['React (TSX)', 'Node.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
    isConfidential: true,
    confidentialNote: 'Internal system - details generalized for confidentiality',
    image: '/src/assets/images/FlameCounsel1.png',
    imageAlt: 'FLAME counselling system scheduling interface',
    overview:
      'An internal university web system built to support student counselling services. It organizes appointment booking, counsellor scheduling, calendar coordination, and high-level activity tracking.',
    problem:
      'Managing recurring appointments, availability windows, and administrative tracking across manual tools creates scheduling friction and overhead for university staff.',
    responsibilities: [
      'Contributed full-stack features using React, TypeScript, Node.js, and PostgreSQL.',
      'Implemented appointment booking and scheduling flows alongside calendar integration.',
      'Built clear activity tracking interfaces tailored to staff workflows.',
      'Worked within a cross-functional university team following privacy-conscious practices.',
    ],
    solution:
      'A role-structured web application that centralizes slot availability, appointment lifecycle updates, calendar syncing, and operational reporting behind authenticated access.',
    features: [
      'Appointment booking flow aligned to real-time availability rules',
      'Schedule management views for organizing sessions and open slots',
      'Calendar integration to keep staff timetables synchronized',
      'Structured activity tracking for internal operational oversight',
      'Relational PostgreSQL schema designed around data integrity and access boundaries',
      'Privacy-aware design with strict separation from public surfaces',
    ],
    architecture: {
      caption: 'Generalized internal architecture diagram. No real user data or internal identifiers are shown.',
      nodes: [
        {id: 'client', label: 'Web Portal', sublabel: 'React (TSX) · Tailwind', layer: 'client'},
        {id: 'api', label: 'Application API', sublabel: 'Node.js · TypeScript', layer: 'api'},
        {id: 'db', label: 'PostgreSQL', sublabel: 'Structured Records', layer: 'data'},
        {id: 'cal', label: 'Calendar Service', sublabel: 'Schedule Sync', layer: 'service'},
      ],
      edges: [
        {from: 'client', to: 'api', label: 'Authenticated REST'},
        {from: 'api', to: 'db', label: 'Parameterized SQL'},
        {from: 'api', to: 'cal', label: 'Event sync'},
      ],
    },
    techChoices: [
      {name: 'React (TSX) + TypeScript', reason: 'Type-safe scheduling views and predictable form validation.'},
      {name: 'Node.js', reason: 'Reliable backend orchestration for booking rules and calendar sync.'},
      {name: 'PostgreSQL', reason: 'Strong transactional integrity for preventing conflicting time slots.'},
      {name: 'Tailwind CSS', reason: 'Accessible, calm interface suited to daily administrative use.'},
    ],
    challenges: [
      {
        challenge: 'Handling overlapping slot constraints reliably across scheduling actions.',
        solution: 'Validated availability windows server-side against PostgreSQL before confirming bookings.',
      },
      {
        challenge: 'Building for a sensitive domain where confidentiality is essential.',
        solution: 'Kept all data strictly scoped behind internal access boundaries and minimized exposed fields.',
      },
    ],
    outcome:
      'Reduced manual coordination overhead for university staff by consolidating booking, scheduling, and activity tracking into an active internal platform.',
    metrics: [],
    learned: [
      'Collaborating in a cross-functional team on a live, privacy-sensitive university system.',
      'Modeling scheduling constraints cleanly in PostgreSQL to avoid edge-case conflicts.',
    ],
    galleryCaptions: [
      'Sanitized scheduling interface concept (no real data)',
      'Generalized appointment and calendar integration flow',
      'High-level architecture separating portal, API, and database',
    ],
  },
  {
    slug: 'web-testing-automation',
    title: 'Web Testing Automation',
    shortTitle: 'Web Automation',
    category: 'Web Systems',
    featured: false,
    year: '2025',
    timeline: 'Apr - May 2025',
    role: 'Developer',
    client: 'Independent automation tooling',
    summary:
      'Python and Selenium automation suite that logs in, fills forms, navigates pages, and runs repetitive web tasks automatically.',
    impactLine:
      'Turned hours of manual clicking into reliable scripted runs—faster, repeatable, and far less error-prone.',
    stack: ['Python', 'Selenium', 'WebDriver'],
    image: '/src/assets/images/Automation1.png',
    imageAlt: 'Web testing automation scripts and browser workflows',
    overview:
      'Web Testing Automation is a Python and Selenium toolkit that automates repetitive tasks on websites—logging in, filling forms, navigating pages, and performing actions automatically. It is useful both for automated website testing and for routine tasks that would otherwise be done by hand.',
    problem:
      'Repetitive web work—regression checks, form submissions, data entry across pages—consumes hours of manual effort, is slow, and invites human error every single run.',
    responsibilities: [
      'Designed reusable Selenium WebDriver scripts for login, form filling, and page navigation flows.',
      'Built a simple, configurable runner so tasks can be scripted without deep Python knowledge.',
      'Added waits, retries, and error handling so runs stay reliable on real websites.',
      'Applied the suite to both test verification and recurring operational tasks.',
    ],
    solution:
      'A small automation framework where each workflow is a readable script—browser setup, explicit waits, and clear failure reporting—so repetitive jobs run unattended and deterministically.',
    features: [
      'Automated login and authenticated session handling',
      'Form filling and multi-page navigation scripts',
      'Explicit waits and retry logic for flaky web behavior',
      'Reusable page-object style structure for maintainable scripts',
      'Clear pass/fail reporting for test-style verification',
      'Simple configuration for running tasks on demand',
    ],
    architecture: {
      caption: 'Python scripts driving a real browser through Selenium WebDriver.',
      nodes: [
        {id: 'scripts', label: 'Python Scripts', sublabel: 'Selenium · Workflows', layer: 'client'},
        {id: 'driver', label: 'WebDriver', sublabel: 'Browser control', layer: 'api'},
        {id: 'site', label: 'Target Websites', sublabel: 'Forms · Pages', layer: 'service'},
      ],
      edges: [
        {from: 'scripts', to: 'driver', label: 'Commands'},
        {from: 'driver', to: 'site', label: 'DOM actions'},
      ],
    },
    techChoices: [
      {name: 'Python', reason: 'Readable scripting with the richest browser-automation ecosystem.'},
      {name: 'Selenium', reason: 'Mature WebDriver standard supporting real browsers end to end.'},
    ],
    challenges: [
      {
        challenge: 'Websites change constantly, breaking brittle selectors.',
        solution: 'Centralized locators and preferred stable attributes, with explicit waits instead of fixed sleeps.',
      },
      {
        challenge: 'Making automation dependable enough to trust unattended.',
        solution: 'Added retries, clear failure screenshots, and step-level logging so failures are diagnosable.',
      },
    ],
    outcome:
      'Delivered a working automation toolkit that replaces repetitive manual web work with fast, repeatable scripted runs.',
    metrics: [],
    learned: [
      'The hard part of automation is reliability, not the happy path.',
      'Explicit waits and good locators matter more than framework choice.',
    ],
    galleryCaptions: [
      'Automated login and form workflow',
      'Browser automation script structure',
      'Test run reporting and failure handling',
    ],
  },
  {
    slug: 'tas-client-websites',
    title: 'Freelance Client Websites',
    shortTitle: 'TAS Client Sites',
    category: 'Client Websites',
    featured: false,
    year: '2024 - 2026',
    timeline: 'Ongoing',
    role: 'Freelance Founder & Lead Developer',
    client: 'Tanzania Apps Solutions (TAS) clients',
    summary:
      'Collection of live business websites designed and shipped through Tanzania Apps Solutions across tourism, hospitality, retail, and fashion.',
    impactLine:
      'Helped four Tanzanian brands establish credible, mobile-friendly web presences tailored to their customers.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'HTML/CSS', 'Selenium (Python)'],
    liveUrl: 'https://tanzaniaappssolutions.vercel.app',
    image: '/src/assets/images/TAS1.png',
    imageAlt: 'Tanzania Apps Solutions client website delivery studio',
    overview:
      'Through Tanzania Apps Solutions (TAS), my freelance technology services brand based in Arusha, I partner directly with local businesses to design, build, and launch websites, web systems, and mobile apps.',
    problem:
      'Small and growing businesses in Tanzania often lack reliable, fast-loading websites tailored to their specific brand identity and mobile-first customer audience.',
    responsibilities: [
      'Led client discovery, scope definition, and content organization for each brand.',
      'Designed and built responsive web interfaces suited to each business vertical.',
      'Managed deployment, cross-device checks, and basic QA before handover.',
    ],
    solution:
      'Bespoke, lightweight web sites tailored to tourism, dining, retail, and creative portfolios—each focused on clear messaging, mobile usability, and direct customer contact.',
    features: [
      'Ujenzi-Link — construction marketplace connecting suppliers, contractors, and customers',
      'Jessi Collections Store — fashion retail storefront with search and category filtering',
      'Fashion Designer Website — editorial portfolio for a fashion designer',
      'Tanzania Tour Expert — tourism website with tour packages and WhatsApp enquiries',
      'Mobile-responsive layouts built for dependable performance on everyday phones',
      'Consistent quality checks prior to client launch',
    ],
    architecture: {
      caption: 'Typical static/jamstack delivery model used across TAS client websites.',
      nodes: [
        {id: 'client', label: 'Responsive Web UI', sublabel: 'React · Tailwind / CSS', layer: 'client'},
        {id: 'cdn', label: 'Edge Hosting', sublabel: 'Vercel · HTTPS', layer: 'service'},
        {id: 'qa', label: 'QA Verification', sublabel: 'Cross-device checks', layer: 'api'},
      ],
      edges: [
        {from: 'qa', to: 'cdn', label: 'Verified deploy'},
        {from: 'cdn', to: 'client', label: 'Fast static delivery'},
      ],
    },
    techChoices: [
      {name: 'React & Tailwind CSS', reason: 'Rapid delivery of bespoke, maintainable layouts tailored to each client brand.'},
      {name: 'TypeScript / HTML & CSS', reason: 'Clean, predictable codebases that stay easy to hand over and update.'},
      {name: 'Vercel', reason: 'Zero-config HTTPS, global edge caching, and simple preview deployments for client reviews.'},
    ],
    challenges: [
      {
        challenge: 'Translating varied non-technical client briefs into clear, realistic web scopes.',
        solution: 'Focused each launch on core customer actions first—discovery, clarity, and direct contact.',
      },
      {
        challenge: 'Ensuring visual polish across older and newer mobile viewports.',
        solution: 'Designed mobile-first and checked core user journeys across multiple screen widths before launch.',
      },
    ],
    outcome:
      'Shipped four distinct business websites across tourism, hospitality, retail, and fashion under the Tanzania Apps Solutions portfolio.',
    metrics: [],
    learned: [
      'Managing client expectations, timelines, and clear communication alongside hands-on engineering.',
      'Adapting visual tone to match each industry without falling back on generic templates.',
    ],
    galleryCaptions: [
      'Tanzania Apps Solutions client delivery approach',
      'Portfolio overview linking to live client showcase',
    ],
    clientSites: [
      {
        name: 'Ujenzi-Link',
        kind: 'Web Platform',
        description: 'Construction marketplace connecting suppliers, contractors, technicians, and customers across Tanzania.',
      },
      {
        name: 'Jessi Collections Store',
        kind: 'E-commerce',
        description: 'Fashion retail storefront with visual catalog, search, and category filtering.',
      },
      {
        name: 'Fashion Designer Website',
        kind: 'Fashion Portfolio',
        description: 'Editorial portfolio website for a fashion designer highlighting collections and consultation bookings.',
      },
      {
        name: 'Tanzania Tour Expert',
        kind: 'Tourism',
        description: 'Tourism website showcasing Tanzanian tour packages, destinations, and WhatsApp enquiries.',
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return {prev: null, next: null};
  return {
    prev: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
}
