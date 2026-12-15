import blogStats from './blog-stats.json';

export const profile = {
  name: 'Mochammad Farros Fatchur Roji',
  shortName: 'Farros',
  title: 'System Architect & Security Researcher',
  email: 'hello@farrosfr.com',
  cvPath: '/CV_Farros_2026.pdf',
  website: 'https://farrosfr.com',
  github: 'https://github.com/farrosfr',
  linkedin: 'https://linkedin.com/in/farrosfr',
  x: 'https://x.com/farrosfr_',
  medium: 'https://farrosfr.medium.com',
  whatsapp: '6289676943666',
  /**
   * Static availability signal. Used by the AvailabilityBadge component
   * on the home page and /contact. To go from "available" to "busy" or
   * to update the next slot, just edit the values below and rebuild.
   *
   *   status:    'available' | 'limited' | 'busy'
   *   label:     short headline (3-5 words)
   *   nextSlot:  optional, e.g. 'From July 2026' or 'Currently full'
   */
  availability: {
    status: 'available' as 'available' | 'limited' | 'busy',
    label: 'Available for new work',
    nextSlot: 'Booking engagements starting Q3 2026',
  },
  summary:
    'Statistics graduate from ITS Surabaya. I build web apps, run data pipelines, and test systems for security bugs before launch.',
};

// Project screenshots live in /src/assets/projects/. The data layer only
// stores the filename; the consuming .astro component uses import.meta.glob
// (which works correctly in .astro context) to resolve ImageMetadata, then
// passes it to <Image /> from astro:assets for AVIF/WebP + srcset + lazy.
export type ProjectEntry = {
  name: string;
  domain: string;
  category: string;
  /** Top-level filter bucket for the /web-porto filter chips. */
  filterCategory: 'commerce' | 'education' | 'energy' | 'other';
  description: string;
  /** Longer form description surfaced in the project lightbox. */
  details: string;
  /** Optional stack/tech list, surfaced in the project lightbox. */
  stack?: string[];
  outcome: string;
  href: string;
  image: string;
  size: 'small' | 'medium' | 'large';
  featured?: boolean;
};

export const services = [
  {
    title: 'App & Web Architecture',
    slug: 'web-architecture',
    description: 'Fast web apps, Rust & TypeScript backends, and practical AI workflow automation.',
    detailedDescription: 'I build static-first websites with Astro and TypeScript, backend services in Rust, and custom AI workflow integrations. Focus is on fast load times, clean code, and systems that are easy to maintain.',
    features: ['Astro, TypeScript & Rust architecture', 'Clean semantic UI & Core Web Vitals', 'Custom AI agents & workflow automation', 'Headless CMS & API integrations'],
    image: '/services/app-architecture.svg',
    category: 'App',
    cta: 'Discuss your project',
    priceRange: 'Project-based, typically $400–$2,000',
    duration: '2–6 weeks per engagement',
    process: [
      { step: '01', title: 'Discovery call', description: 'We map your goals, audience, and current bottlenecks in a 30-minute conversation. No slides, just your stack and where you want to go.' },
      { step: '02', title: 'Architecture brief', description: 'You get a written document covering recommended framework, hosting, data model, and a phased delivery plan within 3 business days.' },
      { step: '03', title: 'Build & iterate', description: 'Weekly demos against a shared preview URL. You approve section-by-section, so there are no big reveal surprises at the end.' },
      { step: '04', title: 'Launch & handoff', description: 'Deployment to your domain, monitoring wired up, and a short walkthrough so your team can own the system after launch.' },
    ],
    deliverables: [
      'Production platform deployed to your domain with HTTPS',
      'Source code in your own Git repository',
      'Lighthouse score report (target: 95+ on all four metrics)',
      'Architecture & content schema documentation',
      '30-day post-launch bug fix window',
    ],
    goodFit: [
      'You have a slow or hard-to-update marketing/product platform',
      'You want SEO and Core Web Vitals you can actually measure',
      'You want clean AI or API workflow automation without bloated SaaS',
      'You are launching a new product and want a fast, resilient foundation',
    ],
    notGoodFit: [
      'You need a fully custom CMS with complex role-based workflows',
      'You want a custom-trained foundation model from scratch',
      'The site is content-first but you need a publishing team of 20+',
    ],
    faqs: [
      { question: 'Do you work with existing sites or only new builds?', answer: 'Both. For existing sites I usually propose a phased migration where the new architecture lives at a new path or subdomain first, then the old site is redirected once parity is confirmed.' },
      { question: 'Which frameworks do you recommend?', answer: 'Astro for content-first and marketing sites, TypeScript or Rust (Axum) for APIs and backend services, and minimal tooling everywhere else. I will always tell you when a heavier framework is unnecessary.' },
      { question: 'Can you integrate with our existing CMS, CRM, or LLM APIs?', answer: 'Yes. Common pairings include Sanity, Strapi, PostgreSQL, and hosted/local LLM APIs connected via clean webhooks and automated pipelines.' },
      { question: 'What happens after launch?', answer: 'You get a 30-day bug fix window and optional monthly care plans for hosting, dependency updates, and small feature iterations.' },
    ],
  },
  {
    title: 'Security Audits & Hardening',
    slug: 'security-review',
    description: 'Offensive web application testing, attack surface reviews, and Linux server hardening.',
    detailedDescription: 'Hands-on security testing of web applications, APIs, and Linux servers to find vulnerabilities, misconfigurations, and exploit paths before attackers do. Includes practical server and DNS hardening.',
    features: ['Web application & API pentesting', 'Attack surface & code security review', 'Linux VPS, Docker & Nginx hardening', 'DNS, SPF/DKIM/DMARC & risk roadmap'],
    image: '/services/security-audits.svg',
    category: 'Security',
    cta: 'Secure your assets',
    priceRange: 'Project-based, typically $350–$1,800',
    duration: '1–4 weeks per engagement',
    process: [
      { step: '01', title: 'Scope definition', description: 'We agree on the targets in writing: which apps, which infrastructure, and which kinds of issues you want surfaced. No vague "test everything" briefs.' },
      { step: '02', title: 'Recon & threat model', description: 'I map the attack surface, identify the most likely attacker profiles, and produce a short threat model that drives the rest of the engagement.' },
      { step: '03', title: 'Hands-on testing', description: 'Manual and assisted testing against the agreed scope, with weekly progress notes so you are never surprised by what the final report says.' },
      { step: '04', title: 'Report & hardening', description: 'A written report prioritised by impact, remediation guidance mapped to your stack, and a live walkthrough with your engineering team.' },
    ],
    deliverables: [
      'Written report ranked by severity and exploitability',
      'Reproduction steps for every confirmed finding',
      'Remediation & server hardening guidance mapped to your stack',
      'A 30-minute walkthrough call with your engineering team',
      'Optional re-test 30 days after fixes land',
    ],
    goodFit: [
      'You ship a web product and want an attacker-mindset review before launch',
      'Your team has limited offensive security or Linux hardening experience',
      'You want a written artefact to share with investors, partners, or auditors',
      'You prefer a focused, high-signal engagement over a long retainer',
    ],
    notGoodFit: [
      'You need a continuous 24/7 monitoring or SOC offering',
      'You are looking for compliance certification (SOC 2, ISO 27001) execution',
      'Your environment requires on-site physical access testing',
    ],
    faqs: [
      { question: 'Do you run automated scanners or is this manual?', answer: 'Both, but the value is in the manual review. Automated scanners produce most of their findings from public signature databases; the manual layer is what catches business-logic and chained-vulnerability issues.' },
      { question: 'Will the report name a CVSS score for each issue?', answer: 'Yes, with a caveat: severity is rated by exploitability and business impact, not just the raw CVSS. I find that a CVSS-only ranking often buries the issues that actually matter to your product.' },
      { question: 'Can you sign an NDA?', answer: 'Yes. I am happy to sign your mutual NDA before any scope document is exchanged, and the report itself is delivered only to the contacts you nominate.' },
      { question: 'Do you also harden Linux servers and Docker setups?', answer: 'Yes. Beyond reporting vulnerabilities, I can harden Linux VPS hosts, reverse proxies, firewall rules, SSH access, and email DNS records (SPF, DKIM, DMARC).' },
    ],
  },
  {
    title: 'Data Engineering & ETL',
    slug: 'data-engineering',
    description: 'Automated Python & SQL ETL pipelines, relational data modeling, and clean reporting warehouses.',
    detailedDescription: 'I write reliable ETL pipelines in Python and SQL, design relational schemas, and connect data warehouses to BI dashboards without brittle spreadsheets or manual exports.',
    features: ['ETL pipeline automation (Python, SQL)', 'Relational schema & warehouse modeling', 'BI dashboard & reporting integration', 'Data quality checks & scheduled backfills'],
    image: '/services/data-engineering.svg',
    category: 'Data',
    cta: 'Optimize your data',
    priceRange: 'Project-based, typically $500–$2,500',
    duration: '3–8 weeks per engagement',
    process: [
      { step: '01', title: 'Data audit', description: 'We inventory your current sources, schemas, and reporting tools. I produce a one-page map that names every moving piece and where it tends to break.' },
      { step: '02', title: 'Pipeline design', description: 'A written design for the new flows, including source-of-truth decisions, retry/back-off strategy, and the BI tool that will own reporting.' },
      { step: '03', title: 'Build & backfill', description: 'I build the pipelines in your own repo and run a one-time backfill so your dashboards have historical context on day one.' },
      { step: '04', title: 'Hand-off & monitoring', description: 'Runbooks, monitoring hooks, and a recorded walkthrough for the team that will own the pipelines after handoff.' },
    ],
    deliverables: [
      'ETL pipeline code in your repository',
      'One-time historical backfill completed',
      'Runbook covering common failure modes',
      'Monitoring or alerting hooks into your existing stack',
      'Recorded walkthrough for the operating team',
    ],
    goodFit: [
      'You have a reporting stack that is held together by manual exports',
      'Your team spends more time fixing data issues than analysing it',
      'You are moving from a monolith database to a warehouse-style layout',
      'You want to retire an ETL tool that is no longer maintainable',
    ],
    notGoodFit: [
      'You need a real-time streaming architecture (Kafka, Flink, etc.)',
      'You want a fully managed SaaS data platform rolled out across the company',
      'You are still deciding on your BI tool and want a vendor selection sprint',
    ],
    faqs: [
      { question: 'Which warehouses and BI tools do you work with?', answer: 'On the warehouse side it is mostly PostgreSQL, BigQuery, and Snowflake. For BI: Metabase, Apache Superset, Tableau, Power BI, and IBM Cognos for older enterprise setups.' },
      { question: 'Do you write pipelines in Python or in a managed tool?', answer: 'Both. I default to Python with SQL where you need full control, and to dbt or Airflow where the team already has the operational muscle. The choice is driven by your team, not mine.' },
      { question: 'Can you take over an existing broken pipeline?', answer: 'Yes, that is a common starting point. The first week is usually a triage where I document what is actually broken and propose a phased recovery plan.' },
      { question: 'How do you handle sensitive data?', answer: 'I work in your environment, not mine. Secrets stay in your secret manager, sample data is used where possible, and I can sign an NDA or work under your existing DPA.' },
    ],
  },
];

export const heroMetrics = [
  { label: 'Production Sites', value: '10+' },
  { label: 'Articles', value: `${blogStats.totalArticles}` },
  { label: 'Astro Theme', value: '1' },
  { label: 'Tech Experience', value: '5y+' },
];

export const capabilities = [
  'Astro, TypeScript, Tailwind, and static-first web products',
  'AI-assisted workflows, automation systems, and practical tool integrations',
  'VPS, hosting, corporate email, website, and e-commerce operations',
  'ETL architecture, PostgreSQL, SQL Server, NoSQL, dashboards, and reporting',
  'Browser extensions, privacy tooling, and red-team security writing',
  'Rust backend services with Axum, Tokio, PostgreSQL, and SQLx',
];

export const experience = [
  {
    date: 'Apr 2023 - Present',
    role: 'System Architect',
    company: 'Solar Nusantara',
    location: 'Yogyakarta (Hybrid)',
    content:
      'Leads architecture and engineering across internal ERP/CRM (app.sonus.id), B2B & association commerce (sonushub.id, shop.kiw.co.id, ecommerce.aesi.or.id), corporate platforms, and Linux/mail infrastructure.',
    bullets: [
      'Architected and built internal ERP & CRM (app.sonus.id) in Rust (Axum) and PostgreSQL covering CRM/BOQ, SCM procurement and warehouse, Finance/Treasury, PMO, HR/attendance, and a WhatsApp bot.',
      'Designed and shipped B2B and association commerce platforms including sonushub.id, shop.kiw.co.id, and ecommerce.aesi.or.id.',
      'Built and maintains corporate and energy platforms including solar-nusantara.id, aesi.or.id, sonus-epc.id, sonus-hub.id, and indonesia-terang.id.',
      'Owns Linux VPS hosting, corporate email, database administration, and network reliability across operations.',
    ],
  },
  {
    date: '2024 - Present',
    role: 'Independent Solutions Architect',
    company: 'Client Engagements',
    location: 'Remote',
    content:
      'Delivers production web systems as an external vendor for enterprise and state-owned subsidiary initiatives, including Slowliv (with PT SSU, a PLN subsidiary) and BNI ATM Training (for PT Multipolar Technology Tbk).',
    bullets: [
      'Built Slowliv (slowliv.com) in collaboration with PT SSU (PLN subsidiary) — a multi-vendor agribusiness marketplace for PLN retirees (purnabakti PLN) using Astro SSR and PostgreSQL.',
      'Integrated Slowliv directly with production shipping APIs (Lalamove, Paxel, RajaOngkir) and ongoing payment gateway workflows.',
      'Developed the BNI ATM Training microsite (atmtrainingbnicenter.com) as an independent vendor for PT Multipolar Technology Tbk.',
    ],
  },
  {
    date: 'Sep 2023 - Present',
    role: 'Cybersecurity Writer',
    company: 'Substack (blog.farrosfr.com) & Medium',
    location: 'Remote',
    content:
      'Publishes practical cybersecurity notes and red-team research on blog.farrosfr.com (Substack) and Medium publications including InfoSec Write-ups, System Weakness, and OSINT Team.',
    bullets: [
      'Published 100+ technical and cybersecurity articles across Substack (blog.farrosfr.com) and Medium.',
      'Covers offensive web/API security, OSINT, active directory, and defensive hardening.',
    ],
  },
  {
    date: 'Sep 2019 - Mar 2023',
    role: 'Data Engineer',
    company: 'PT Multipolar Technology Tbk',
    location: 'Tangerang',
    content:
      'Served on a Big Data team building ETL flows, data warehouse mappings, internal dashboards, and reporting systems for client analytics.',
    bullets: [
      'Worked with PostgreSQL, SQL Server, NoSQL, Talend, SSIS, IBM Cognos, DevExpress, Tableau, Power BI, Superset, R, and Python.',
      'Collaborated on data platform applications used for enterprise analysis and reporting.',
    ],
  },
];

export const projects: ProjectEntry[] = [
  {
    name: 'Solar Nusantara',
    domain: 'Renewable Energy',
    category: 'Energy',
    filterCategory: 'energy',
    description: 'Renewable energy company website and operational digital presence.',
    details: 'Corporate site for Solar Nusantara, a renewable energy services and operations company. Public-facing service explanations, project portfolio, and an enquiry flow for EPC and O&M work.',
    stack: ['Astro', 'TypeScript'],
    outcome: 'Brand site, energy services, infrastructure visibility',
    href: 'https://solar-nusantara.id',
    image: 'solar-nusantara-id.png',
    size: 'medium',
    featured: true,
  },
  {
    name: 'KIW Commerce',
    domain: 'Industrial E-commerce',
    category: 'E-commerce',
    filterCategory: 'commerce',
    description: 'Procurement platform for industrial, energy, and utility materials.',
    details: 'A B2B/B2G procurement platform for industrial and energy-sector buyers. Built around long-form product specs, request-for-quote flows, and account-based pricing. Focus on reducing the friction of large-catalog technical purchasing.',
    stack: ['Astro', 'TypeScript', 'PostgreSQL'],
    outcome: 'Product catalog, procurement flow, B2B/B2G commerce',
    href: 'https://shop.kiw.co.id',
    image: 'shop-kiw-co-id.png',
    size: 'large',
    featured: true,
  },
  {
    name: 'Zenix Theme',
    domain: 'Astro Theme Directory',
    category: 'Astro',
    filterCategory: 'other',
    description: 'High-performance, minimalist Astro theme for technical personal brands.',
    details: 'A free, open-source Astro theme built around content-first design and a small component surface. Ships with dark mode, a 3-col service grid, a writing section, and a contact form. Designed to be cloned and re-skinned without touching the framework layer.',
    stack: ['Astro', 'TypeScript', 'UnoCSS', 'MDX'],
    outcome: 'Published on official Astro theme directory',
    href: 'https://zenix.farrosfr.com',
    image: 'zenix-farros-co.png',
    size: 'small',
    featured: true,
  },
  {
    name: 'SonusHUB',
    domain: 'B2B Marketplace',
    category: 'Marketplace',
    filterCategory: 'commerce',
    description: 'Marketplace for electrical and renewable energy materials.',
    details: 'A B2B marketplace for sourcing electrical and renewable energy materials, with a focus on supplier discovery, RFQ flows, and category navigation across hundreds of SKUs.',
    stack: ['Astro', 'TypeScript'],
    outcome: 'Marketplace experience, supplier navigation, commerce handoff',
    href: 'https://sonushub.id',
    image: 'sonushub-id.png',
    size: 'medium',
    featured: true,
  },
  {
    name: 'AESI Marketplace',
    domain: 'Solar Association Commerce',
    category: 'E-commerce',
    filterCategory: 'commerce',
    description: 'Marketplace experience for Indonesia solar energy association commerce needs.',
    details: 'Marketplace storefront for the Indonesian Solar Energy Association (AESI), giving member companies a shared commerce surface for solar products, services, and partner offers. Designed for low-bandwidth browsing and WhatsApp handoff.',
    stack: ['Astro', 'TypeScript', 'Tailwind CSS'],
    outcome: 'Association storefront and product discovery',
    href: 'https://ecommerce.aesi.or.id',
    image: 'ecommerce-aesi-or-id.png',
    size: 'small',
    featured: true,
  },
  {
    name: 'Slowliv',
    domain: 'Sustainable Agribusiness',
    category: 'Marketplace',
    filterCategory: 'commerce',
    description: 'Multi-vendor marketplace for fresh agricultural produce, hydroponics, and certified local food products.',
    details: 'A sustainable commerce platform built in collaboration with PT SSU (PLN subsidiary) empowering PLN retiree entrepreneurs (mitra purnabakti) and local UMKM producers. Built with Astro SSR and PostgreSQL, featuring direct production shipping API integrations (Lalamove, Paxel, RajaOngkir), store pickup PIN verification, and payment gateway workflows.',
    stack: ['Astro SSR', 'TypeScript', 'PostgreSQL', 'Tailwind CSS', 'Lalamove & Paxel APIs'],
    outcome: 'Multi-vendor marketplace, direct Lalamove/Paxel/RajaOngkir shipping APIs, store pickup PIN verification',
    href: 'https://slowliv.com',
    image: 'slowliv-com.png',
    size: 'large',
    featured: true,
  },
  {
    name: 'AESI',
    domain: 'Solar Association',
    category: 'Association',
    filterCategory: 'other',
    description: 'Main web presence for Asosiasi Energi Surya Indonesia.',
    details: 'Public information site for the Indonesian Solar Energy Association: member directory, news, event calendar, and policy briefs. Designed to be a long-form reading experience for industry stakeholders.',
    stack: ['WordPress'],
    outcome: 'Association identity, member access, public information',
    href: 'https://aesi.or.id',
    image: 'aesi-or-id.png',
    size: 'small',
    featured: true,
  },
  {
    name: 'Gladys',
    domain: 'AI Education',
    category: 'Education',
    filterCategory: 'education',
    description: 'AI education companion website for helping high school students explore majors and career paths.',
    details: 'Landing site for an AI companion that helps Indonesian high-school students explore majors, career paths, and study tracks. Conversational UX in Bahasa Indonesia, with a soft conversion funnel toward the parent product.',
    stack: ['Astro', 'TypeScript'],
    outcome: 'Education landing page, service positioning, conversion flow',
    href: 'https://tentang.gladys.id',
    image: 'tentang-gladys-id.png',
    size: 'medium',
    featured: true,
  },
  {
    name: 'Ngajiin',
    domain: 'Education Platform',
    category: 'Education',
    filterCategory: 'education',
    description: 'Islamic learning platform for streamlined student management and progress tracking.',
    details: 'A web platform for Islamic learning programs, focused on simplifying student onboarding, lesson scheduling, and progress reporting for parents and teachers. Lightweight, mobile-first, and built for low-end devices on Indonesian networks.',
    stack: ['Astro', 'TypeScript'],
    outcome: 'Learning management, student monitoring',
    href: 'https://ngajiin.web.id',
    image: 'ngajiin-web-id.png',
    size: 'small',
    featured: true,
  },
  {
    name: 'WINUS finance',
    domain: 'winus.finance',
    category: 'Financial Education & Community',
    filterCategory: 'education',
    description: 'Open capital market research and financial education platform with real-time IDX quotes, curriculum modules, and DCA simulation tools.',
    details: 'A comprehensive financial education platform and investor community for the Indonesian capital market. Features 4 modular learning tracks from financial statement analysis to risk management, an interactive compound interest/DCA calculator, and a real-time IDX ticker stream.',
    stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'Cloudflare'],
    outcome: 'Interactive DCA calculator, real-time IDX ticker, modular stock curriculum, investor discussion stream',
    href: 'https://winus.finance',
    image: 'winus-finance.png',
    size: 'medium',
  },
  {
    name: 'WINCIFDON',
    domain: 'Family Digital Hub',
    category: 'Digital Ecosystem',
    filterCategory: 'other',
    description: 'Unified digital ecosystem and multi-venture portal connecting family initiatives, media, and tech research.',
    details: 'A centralized digital ecosystem platform designed and developed to unify family ventures across Islamic educational dakwah (DakwaBilHal), healthy living advocacy (PejuangSerat), financial literacy (Mindset Milyader), and technology research (Farros Tech / Red Team). Features headless Decap CMS integration for modular content authoring.',
    stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'Decap CMS'],
    outcome: 'Multi-venture portal, CMS content architecture, family identity hub',
    href: 'https://wincifdon.com',
    image: 'wincifdon-com.png',
    size: 'medium',
  },
  {
    name: 'Sonus EPC',
    domain: 'Clean Energy EPC',
    category: 'Energy',
    filterCategory: 'energy',
    description: 'Clean and renewable energy solutions website for EPC services.',
    details: 'Marketing site for the EPC (engineering, procurement, construction) arm of the Sonus group, covering solar and BESS project delivery. Long-form project pages and a heavy emphasis on technical credibility.',
    stack: ['Astro'],
    outcome: 'Service communication and project positioning',
    href: 'https://sonus-epc.id',
    image: 'sonus-epc-id.png',
    size: 'small',
  },
  {
    name: 'Indonesia Terang',
    domain: 'Sustainability',
    category: 'Energy',
    filterCategory: 'energy',
    description: 'Energy and sustainability platform for impact-oriented reporting.',
    details: 'A sustainability and impact-reporting platform for Indonesian energy access programs. Designed for editorial-style storytelling around projects, with a focus on data visualisations of energy access and emissions impact.',
    stack: ['Astro'],
    outcome: 'Sustainability communication and reporting presence',
    href: 'https://indonesia-terang.id',
    image: 'indonesia-terang-id.png',
    size: 'small',
  },
  {
    name: 'Kidiko',
    domain: 'AI Education',
    category: 'Education',
    filterCategory: 'education',
    description: 'AI learning platform for WhatsApp-based student questions and teacher monitoring.',
    details: 'A WhatsApp-native AI learning companion for K-12 students, with a teacher dashboard for monitoring engagement and outcomes. Web landing page targets school procurement and parent sign-up.',
    stack: ['Astro', 'TypeScript'],
    outcome: 'AI product page, education positioning, conversion flow',
    href: 'https://kidiko.id',
    image: 'kidiko-id.png',
    size: 'small',
  },
  {
    name: 'Aurora Nutrima',
    domain: 'Industrial Catering',
    category: 'Industrial Services',
    filterCategory: 'commerce',
    description: 'Industrial catering website for business-scale food service operations.',
    details: 'Corporate site for an industrial catering operator serving factory sites, mining camps, and remote work locations. Service descriptions, certifications, and an enquiry flow for B2B contracts.',
    stack: ['WordPress'],
    outcome: 'Service trust, client communication, lead generation',
    href: 'https://aurora-nutrima.id',
    image: 'aurora-nutrima-id.png',
    size: 'small',
  },
  {
    name: 'SonusHUB Profile',
    domain: 'Electrical Materials',
    category: 'Marketplace',
    filterCategory: 'commerce',
    description: 'B2B material platform for electrical and renewable energy needs.',
    details: 'Sister site to SonusHUB, focused on profile pages for partner brands and material categories. Acts as a lead-generation front door for the parent marketplace.',
    stack: ['Astro', 'TypeScript'],
    outcome: 'Lead generation, product positioning, partner trust',
    href: 'https://sonus-hub.id',
    image: 'sonus-hub-id.png',
    size: 'small',
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const featuredWork = [
  {
    name: 'Zenix',
    type: 'Astro Theme',
    href: 'https://astro.build/themes/details/zenix/',
    description: 'Free Astro theme published on the official Astro theme directory.',
  },
  {
    name: 'Collab-Step',
    type: 'AI Agent Skill',
    href: 'https://www.agensi.io/skills/collab-step',
    description: 'Published AI agent skill enforcing single-step execution with human validation gates.',
  },
  {
    name: 'Blog',
    type: 'Writing',
    href: 'https://blog.farrosfr.com',
    description: 'Field notes and research on cybersecurity, red teaming, and engineering.',
  },
];

export const certificates = [
  { year: '2026', name: 'Advent of Cyber 2025', issuer: 'TryHackMe', group: 'Cybersecurity' },
  { year: '2026', name: 'Certified Cybersecurity Educator Professional (CCEP)', issuer: 'Red Team Leaders', group: 'Cybersecurity' },
  { year: '2026', name: 'AI Security', issuer: 'TryHackMe', group: 'Cybersecurity' },
  { year: '2026', name: 'Hacker Holidays', issuer: 'TryHackMe', group: 'Cybersecurity' },
  { year: '2026', name: 'Intermediate SQL Server', issuer: 'DataCamp', group: 'Data/SQL' },
  { year: '2026', name: 'Introduction to SQL Server', issuer: 'DataCamp', group: 'Data/SQL' },
  { year: '2025', name: 'Cyber Security 101', issuer: 'TryHackMe', group: 'Cybersecurity' },
  { year: '2025', name: 'Introduction to Cyber Security', issuer: 'TryHackMe', group: 'Cybersecurity' },
  { year: '2025', name: 'Cybersecurity for Small and Medium Size Business', issuer: 'EC-Council', group: 'Cybersecurity' },
  { year: '2025', name: 'Introduction to Cybersecurity', issuer: 'Cisco', group: 'Cybersecurity' },
  { year: '2025', name: 'Pre Security', issuer: 'TryHackMe', group: 'Cybersecurity' },
  { year: '2024', name: 'Foundations of Prompt Engineering', issuer: 'AWS', group: 'AI' },
  { year: '2024', name: 'Introduction to Generative AI', issuer: 'AWS', group: 'AI' },
  { year: '2024', name: 'Working with the OpenAI API', issuer: 'DataCamp', group: 'AI' },
  { year: '2024', name: 'Responsive Web Design', issuer: 'freeCodeCamp', group: 'Web Development' },
  { year: '2024', name: 'Introduction to Information Security', issuer: 'Cyber Academy Indonesia', group: 'Cybersecurity' },
  { year: '2019', name: 'R Programming for Data Science', issuer: 'idata1011 Data Science Community', group: 'Data/SQL' },
];

export const awards = [
  {
    title: 'Finalist of Open Covid-19 Competition with Artificial Intelligence',
    issuer: 'BISA AI',
    date: 'May 2020',
    description: 'Research journal on Twitter social network analysis for Covid-19 topics.',
  },
  {
    title: '1st Winner of Challenge 3 Data Waste Hackathon',
    issuer: 'Second Muse',
    date: 'Oct 2019',
    description: 'Built Yo Waste, a platform for garbage price data and city waste prediction education.',
  },
  {
    title: 'Digital Talent Internet of Things Scholarship Awardee',
    issuer: 'Ministry of Research, Technology and Higher Education Indonesia',
    date: 'Aug 2019',
    description: 'IoT scholarship associated with Institut Teknologi Sepuluh Nopember.',
  },
  {
    title: 'Grand Finalist Data Mining GemasTIK 11th',
    issuer: 'Ministry of Research, Technology and Higher Education Indonesia',
    date: 'Nov 2018',
    description: 'Journal series classification using KNN for final-stage analysis.',
  },
];

export const navItems = [
  { name: 'Web Porto', href: '/web-porto/' },
  { name: 'Writing', href: '/writing' },
  { name: 'CV', href: '/cv' },
  { name: 'Contact', href: '/contact' },
];

// Long-form essays published in this repo (see src/content/writing).
// Surfaced in the search palette so visitors can jump straight to a
// specific piece. Keep the list in sync with the content collection.
export const essayItems: Array<{ title: string; description: string; slug: string; type: string }> = [
  {
    title: 'Building for the long term when every dependency wants to break',
    description: 'Why I default to static-first architectures, small dependency trees, and a bias for boring tools.',
    slug: 'building-for-the-long-term',
    type: 'Essay',
  },
  {
    title: 'Practical red-team notes: what offensive work taught me about defensive defaults',
    description: 'The four boring defensive defaults that survive contact with an attacker mindset.',
    slug: 'practical-red-team-notes',
    type: 'Essay',
  },
  {
    title: 'Data engineering without a team: what one person can realistically own',
    description: 'An honest scope-reduction list for one-person data operations and the smallest stack that survives.',
    slug: 'data-engineering-without-a-team',
    type: 'Essay',
  },
];

export const searchItems = [
  { title: 'Services', description: 'View professional advisory services.', href: '/#services', type: 'Services' },
  { title: 'Writing', description: 'Notes on security, data, and engineering from farrosfr.com.', href: '/writing', type: 'Writing' },
  { title: 'Web Portfolio', description: 'See the full website portfolio.', href: '/web-porto/', type: 'Portfolio' },
  { title: 'Contact', description: 'Send a message or find direct lines (email, WhatsApp, social).', href: '/contact', type: 'Contact' },
  ...services.map((item) => ({ title: item.title, description: item.description, href: `/services/${item.slug}`, type: 'Service' })),
  { title: 'View CV', description: 'Open the designed web CV page.', href: '/cv', type: 'CV' },
  { title: 'Download PDF', description: 'Download the 2026 CV PDF.', href: profile.cvPath, type: 'Document' },
  { title: 'Certificates', description: 'Review highlighted certificates and credentials.', href: '/cv#certificates', type: 'CV' },
  { title: 'Writing', description: 'Read cybersecurity and engineering notes.', href: profile.medium, type: 'Writing' },
  { title: 'Send message', description: 'Open the contact form.', href: '/contact', type: 'Contact' },
  ...featuredWork.map((item) => ({ title: item.name, description: item.description, href: item.href, type: item.type })),
  ...projects.map((item) => ({ title: item.name, description: item.description, href: item.href, type: item.category })),
  ...essayItems.map((item) => ({ title: item.title, description: item.description, href: `/essays/${item.slug}/`, type: item.type })),
];
