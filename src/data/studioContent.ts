import studioDeskImg from '../assets/images/studio_desk_detail_1795712548376.jpg';
import studioWorkspaceImg from '../assets/images/studio_workspace_collab_1795712550687.jpg';
import kineticTypeImg from '../assets/images/project_kinetictype_1796907655403.jpg';
import vibeBillImg from '../assets/images/project_vibebill_1796907655252.jpg';
import dataAnalyticsImg from '../assets/images/project_data_analytics_1796907657108.jpg';
import assistifySteveImg from '../assets/images/project_assistifysteve_1796907658066.jpg';
import taskAdjustImg from '../assets/images/project_taskadjust_1796907657816.jpg';
import scriptToSceneImg from '../assets/images/project_script_to_scene_1796907659032.jpg';

export interface NavItem {
  id: 'home' | 'studio' | 'work' | 'services' | 'process' | 'contact';
  label: string;
  href: string;
  routePath: string;
  sectionId?: string;
}

export type ProjectCategory =
  | 'Operations & FinTech'
  | 'AI & Creative'
  | 'Interactive Labs'
  | 'Brand & Portfolios';

export interface ProjectHighlight {
  value: string;
  label: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  filterCategory: ProjectCategory;
  category: string;
  year: string;
  featured: boolean;
  shortDescription: string;
  ctaVariant: 'light' | 'dark';
  aspectClass: string;
  imageSrc?: string;
  artworkVariant?: 'taskscript' | 'taskpulse';
  imageAlt: string;
  liveUrl: string;
  liveUrlLabel: string;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  highlights: ProjectHighlight[];
  deliverables: string[];
  serviceKey: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  idealFor: string;
  summary: string;
  outcome: string;
  deliverables: string[];
  ctaLabel: string;
  serviceValue: string;
  timeline: string;
}

export interface ProcessStep {
  number: string;
  phase: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const STUDIO_EMAIL = 'steve@webvi.be';
export const STUDIO_BOOKING_URL = 'https://cal.com/webvibe/book';
export const STUDIO_SITE_URL = 'https://webvi.be';
export const STUDIO_TIMEZONE = 'Asia/Manila';

export const NAV_LINKS: NavItem[] = [
  { id: 'home', label: 'Home', href: '/', routePath: '/' },
  { id: 'studio', label: 'Studio', href: '/#studio', routePath: '/', sectionId: 'studio' },
  { id: 'work', label: 'Work', href: '/work', routePath: '/work' },
  { id: 'services', label: 'Services', href: '/#services', routePath: '/', sectionId: 'services' },
  { id: 'process', label: 'Process', href: '/#process', routePath: '/', sectionId: 'process' },
];

export const FOOTER_LINKS: NavItem[] = [
  ...NAV_LINKS,
  { id: 'contact', label: 'Contact', href: '/#contact', routePath: '/', sectionId: 'contact' },
];

export const STUDIO_PHOTOS = {
  desk: {
    src: studioDeskImg,
    alt: 'WebVibe Creative PH desk with typography grid wireframes, ceramic espresso cup, and sketchbook',
    caption: 'Editorial typography & grid systems crafted in-house',
  },
  workspace: {
    src: studioWorkspaceImg,
    alt: 'WebVibe Creative PH creative directors collaborating over website wireframes in a sunlit oak studio',
    caption: 'Direct senior collaboration from strategy through launch',
  },
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'data-analytics-101',
    slug: 'data-analytics-101',
    title: 'Data Analytics 101',
    filterCategory: 'Interactive Labs',
    category: 'Interactive EdTech Web Lab',
    year: '2026',
    featured: true,
    shortDescription:
      'An interactive web laboratory for mastering spreadsheet transformation and SQL fundamentals through four hands-on modules—with a live in-browser Excel engine, real-time charts, cloud sync, and verifiable result reports.',
    ctaVariant: 'dark',
    aspectClass: 'aspect-[4/3]',
    imageSrc: dataAnalyticsImg,
    imageAlt:
      'Data Analytics 101 interactive SQL and spreadsheet laboratory displayed on an aluminum laptop on an oak desk',
    liveUrl: 'https://data-analytics-101.webvi.be/',
    liveUrlLabel: 'data-analytics-101.webvi.be',
    summary:
      'Data Analytics 101 is an interactive web laboratory for mastering spreadsheet transformation and SQL fundamentals through four hands-on modules—featuring a live in-browser Excel engine with real-time Bar and Pie chart visualization, interactive SQL query labs, per-account cloud progress sync, verifiable PDF/PNG module result reports, and an Instructor Access Control panel.',
    challenge:
      'Aspiring analysts and trainees often struggle when switching between disconnected spreadsheet tools, local SQL setups, and static quiz forms that give no immediate visual feedback or verifiable proof of completion.',
    solution:
      'We engineered a unified, browser-native learning laboratory combining a live spreadsheet transformation engine, real-time Bar/Pie visualization, interactive SQL sandboxes, per-account cloud sync, downloadable PDF/PNG score certificates, and an Instructor Access Control panel.',
    outcome:
      'Gives trainees hands-on browser feedback without local installs while issuing verifiable PDF/PNG completion reports for instructors and cohorts.',
    highlights: [
      { value: '4 Modules', label: 'Hands-on spreadsheet & SQL labs' },
      { value: 'In-Browser', label: 'Live Excel engine & chart visualization' },
      { value: 'PDF / PNG', label: 'Verifiable module reports & cloud sync' },
    ],
    deliverables: [
      'In-Browser Spreadsheet & Chart Engine',
      'Interactive SQL Query Execution Labs',
      'Per-Account Cloud Progress Sync',
      'Verifiable PDF/PNG Reports & Instructor Panel',
    ],
    serviceKey: 'Website Design & Build',
  },
  {
    id: 'vibebill',
    slug: 'vibebill',
    title: 'VibeBill',
    filterCategory: 'Operations & FinTech',
    category: 'Billing & Statement Portal',
    year: '2026',
    featured: true,
    shortDescription:
      'Fast, print-ready billing and Statement of Account portal for VA Level III trainers—with split-tranche tracking, multi-batch cohorts, EWT calculation, tax-free reimbursements, and QR Ph remittance.',
    ctaVariant: 'light',
    aspectClass: 'aspect-[4/3]',
    imageSrc: vibeBillImg,
    imageAlt:
      'VibeBill print-ready Statement of Account and billing breakdown displayed on a sleek tablet over pale limestone',
    liveUrl: 'https://billing.webvi.be/',
    liveUrlLabel: 'billing.webvi.be',
    summary:
      'VibeBill is a fast, print-ready billing and Statement of Account portal built specifically for VA Level III trainers—handling split-tranche tracking, multi-batch cohorts, Expanded Withholding Tax (EWT) calculation, tax-free reimbursements, and instant QR Ph remittance.',
    challenge:
      'Training coordinators and Level III coaches needed an error-free way to reconcile multi-batch cohort payouts, split payment tranches, withholding tax deductions, and non-taxable reimbursements without fragile manual spreadsheets.',
    solution:
      'We built a dedicated billing portal that structures cohort line items, automates EWT and tax-free reimbursement math, formats clean print-ready Statements of Account, and embeds QR Ph payment details directly on every statement.',
    outcome:
      'Turns multi-batch cohort reconciliation into an instant, print-ready billing workflow with accurate EWT breakdowns and scannable QR Ph remittance.',
    highlights: [
      { value: 'Print-Ready', label: 'Formatted Statement of Account output' },
      { value: 'EWT + Split', label: 'Automated tranche & withholding math' },
      { value: 'QR Ph', label: 'Built-in remittance & cohort tracking' },
    ],
    deliverables: [
      'Split-Tranche & Multi-Batch Cohort Ledger',
      'Automated EWT & Reimbursement Calculator',
      'Print-Ready Statement of Account Layout',
      'QR Ph Remittance Integration',
    ],
    serviceKey: 'Website Design & Build',
  },
  {
    id: 'kinetictype',
    slug: 'kinetictype',
    title: 'KineticType',
    filterCategory: 'Interactive Labs',
    category: 'Typing Benchmark & Hardware Utility',
    year: '2026',
    featured: true,
    shortDescription:
      'A high-precision typing speed benchmark, blind typing arena, and 109-key mechanical keyboard diagnostic tester with live telemetry, switch audio, and downloadable history.',
    ctaVariant: 'dark',
    aspectClass: 'aspect-[4/3]',
    imageSrc: kineticTypeImg,
    imageAlt:
      'KineticType custom matte charcoal mechanical keyboard photographed overhead in studio light',
    liveUrl: 'https://kinetictype.webvi.be/',
    liveUrlLabel: 'kinetictype.webvi.be',
    summary:
      'KineticType is a high-precision typing speed benchmark, blind typing arena, and full 109-key mechanical keyboard diagnostic tester engineered with real-time WPM and accuracy telemetry, synthesized switch audio profiles, and downloadable session history.',
    challenge:
      'Enthusiasts and keyboard builders typically jump between separate sites to test raw typing speed, practice touch-typing without visual prompts, and diagnose chattering or dead switches on 109-key layouts.',
    solution:
      'We designed a responsive, low-latency browser workspace uniting a precision WPM benchmark, a distraction-free blind typing arena, and a full 109-key diagnostic matrix with tactile switch audio and exportable session logs.',
    outcome:
      'Consolidates speed benchmarking, blind practice, and hardware switch testing into one fast browser utility with exportable session history.',
    highlights: [
      { value: '109-Key', label: 'Full mechanical switch diagnostic matrix' },
      { value: 'Live Stats', label: 'Real-time WPM, accuracy & key telemetry' },
      { value: 'Exportable', label: 'Downloadable history & switch audio' },
    ],
    deliverables: [
      'High-Precision WPM & Accuracy Benchmark',
      'Blind Typing Practice Arena',
      '109-Key Hardware Diagnostic Tester',
      'Synthesized Switch Audio & History Export',
    ],
    serviceKey: 'Website Design & Build',
  },
  {
    id: 'assistifysteve-portfolio',
    slug: 'assistifysteve-portfolio',
    title: 'AssistifySteve Portfolio',
    filterCategory: 'Brand & Portfolios',
    category: 'Executive VA & Coaching Flagship',
    year: '2026',
    featured: true,
    shortDescription:
      'Production-grade portfolio for AssistifySteve, IT & Administrative Virtual Assistant and TESDA Level III Certified Coach—crafted around "Simplify. Organize. Automate. Assistified."',
    ctaVariant: 'light',
    aspectClass: 'aspect-[4/3]',
    imageSrc: assistifySteveImg,
    imageAlt:
      'AssistifySteve executive personal portfolio layout displayed on a studio monitor on travertine stone',
    liveUrl: 'https://assistifysteve.webvi.be/',
    liveUrlLabel: 'assistifysteve.webvi.be',
    summary:
      'A production-grade personal flagship for AssistifySteve—IT & Administrative Virtual Assistant and TESDA Level III Certified Coach—translating technical operations mastery and coaching credentials into an authoritative, conversion-focused web presence.',
    challenge:
      'Balancing dual audiences—busy founders seeking reliable IT/administrative automation and trainees evaluating TESDA Level III coaching—without muddying the core positioning or booking path.',
    solution:
      'We structured a clear editorial hierarchy anchored by the signature ethos "Simplify. Organize. Automate. Assistified.", pairing service clarity, certification credibility, and frictionless client inquiry pathways.',
    outcome:
      'Presents executive VA capabilities and TESDA Level III coaching under one fast flagship with clear conversion paths for both founders and trainees.',
    highlights: [
      { value: 'TESDA III', label: 'Certified Coach & IT/Admin positioning' },
      { value: 'Dual Focus', label: 'Client automation & training clarity' },
      { value: 'Sub-Second', label: 'Lightweight responsive architecture' },
    ],
    deliverables: [
      'Positioning & Editorial Copy Architecture',
      'Custom Responsive Portfolio System',
      'Service & Credentials Presentation',
      'Conversion-Ready Contact & Discovery Flow',
    ],
    serviceKey: 'Website Design & Build',
  },
  {
    id: 'taskadjust',
    slug: 'taskadjust',
    title: 'TaskAdjust',
    filterCategory: 'Operations & FinTech',
    category: 'Financial Proration Engine',
    year: '2026',
    featured: false,
    shortDescription:
      'Internal financial engine to calculate contract cancellations, retainer prorations, client refunds, and billable overtime with automated invoice and spreadsheet exports.',
    ctaVariant: 'light',
    aspectClass: 'aspect-[4/3]',
    imageSrc: taskAdjustImg,
    imageAlt:
      'TaskAdjust financial proration and ledger calculation interface displayed on a tablet beside precision stationery',
    liveUrl: 'https://taskadjust.webvi.be/',
    liveUrlLabel: 'taskadjust.webvi.be',
    summary:
      'TaskAdjust is an internal financial calculation engine built to remove guesswork from mid-cycle contract changes—computing exact contract cancellations, retainer prorations, client refunds, and billable overtime with automated invoice and spreadsheet exports.',
    challenge:
      'Mid-month retainer upgrades, early contract cancellations, and overtime adjustments previously required error-prone manual date math and hand-built billing summaries.',
    solution:
      'We engineered a deterministic rule-based calculator that handles calendar-day prorations, refund breakdowns, and overtime multipliers instantly, outputting clean invoice-ready summaries and spreadsheet exports.',
    outcome:
      'Eliminates manual billing errors on mid-month cancellations, retainer changes, and overtime reconciliations with ready-to-send spreadsheet exports.',
    highlights: [
      { value: 'Proration', label: 'Automated retainer & cancellation math' },
      { value: 'Overtime', label: 'Exact refund & billable hour rules' },
      { value: '1-Click', label: 'Invoice & spreadsheet export pipeline' },
    ],
    deliverables: [
      'Proration & Refund Calculation Engine',
      'Overtime & Cancellation Rule Modeling',
      'Automated Invoice Summary Generation',
      'Clean Spreadsheet Export Formats',
    ],
    serviceKey: 'Website Design & Build',
  },
  {
    id: 'taskscript',
    slug: 'taskscript',
    title: 'TaskScript',
    filterCategory: 'AI & Creative',
    category: 'AI Prompt & SOP Repository',
    year: '2026',
    featured: false,
    shortDescription:
      'Centralized prompt and SOP repository giving virtual assistants and project managers 1-click access to standardized AI workflows across every department.',
    ctaVariant: 'dark',
    aspectClass: 'aspect-[4/3]',
    artworkVariant: 'taskscript',
    imageAlt:
      'TaskScript centralized AI prompt and SOP workflow repository interface preview',
    liveUrl: 'https://taskscript.webvi.be/',
    liveUrlLabel: 'taskscript.webvi.be',
    summary:
      'TaskScript is a centralized prompt and Standard Operating Procedure (SOP) repository built for distributed teams—giving virtual assistants and project managers 1-click access to vetted, standardized AI workflows across every department.',
    challenge:
      'Prompt templates and operational SOPs scattered across docs and chat threads lead to inconsistent outputs and slow onboarding for new virtual assistants.',
    solution:
      'We built a fast, searchable workflow library organized by department with variable placeholders, copy-ready prompt blocks, and consistent execution guidelines accessible in one click.',
    outcome:
      'Standardizes daily AI output across remote VA and project management teams with one-click prompt access and faster team onboarding.',
    highlights: [
      { value: '1-Click', label: 'Instant standardized prompt copy' },
      { value: 'Cross-Team', label: 'Department-indexed SOP library' },
      { value: 'Repeatable', label: 'Consistent AI workflow execution' },
    ],
    deliverables: [
      'Department-Organized Prompt Architecture',
      'Fast Search & Workflow Filtering',
      '1-Click Copy & Variable Templates',
      'Lightweight Team Reference UI',
    ],
    serviceKey: 'Website Design & Build',
  },
  {
    id: 'taskpulse',
    slug: 'taskpulse',
    title: 'TaskPulse',
    filterCategory: 'Operations & FinTech',
    category: 'Client Health & Automation Hub',
    year: '2026',
    featured: false,
    shortDescription:
      'Client health tracker and touchpoint automation hub designed to monitor check-in cadences, flag overdue accounts, and generate tailored Gmail drafts directly from Sheets.',
    ctaVariant: 'light',
    aspectClass: 'aspect-[4/3]',
    artworkVariant: 'taskpulse',
    imageAlt:
      'TaskPulse client health cadence monitor and Gmail draft automation preview',
    liveUrl: 'https://taskpulse.webvi.be/',
    liveUrlLabel: 'taskpulse.webvi.be',
    summary:
      'TaskPulse is a client health tracker and touchpoint automation hub built to keep account communication proactive—monitoring check-in cadences, flagging overdue accounts automatically, and generating tailored Gmail drafts straight from structured Sheets data.',
    challenge:
      'Growing service operations easily lose visibility on quiet or overdue client accounts when follow-ups depend on manual calendar checks and copy-pasted status emails.',
    solution:
      'We crafted an operations dashboard and Google Sheets-connected workflow that tracks cadence thresholds, highlights accounts needing attention, and drafts personalized Gmail check-ins ready for review.',
    outcome:
      'Replaces manual calendar auditing with automated overdue client alerts and ready-to-send Gmail follow-up drafts synced from Sheets.',
    highlights: [
      { value: 'Cadence', label: 'Automated overdue account detection' },
      { value: 'Gmail Sync', label: 'Tailored outreach draft generation' },
      { value: 'Sheets-Fed', label: 'Live structured account health view' },
    ],
    deliverables: [
      'Client Check-In Cadence Monitoring',
      'Overdue Account Triage Indicators',
      'Google Sheets Data Integration',
      'Automated Gmail Draft Composer',
    ],
    serviceKey: 'Website Design & Build',
  },
  {
    id: 'a-script-2-scene',
    slug: 'a-script-2-scene',
    title: 'A Script 2 Scene',
    filterCategory: 'AI & Creative',
    category: 'AI Storyboard & Video Studio',
    year: '2026',
    featured: false,
    shortDescription:
      'Interactive studio for prompt engineering, negative prompting, 5-scene JSON structuring, video scripting, and voiceover workflows.',
    ctaVariant: 'dark',
    aspectClass: 'aspect-[4/3]',
    imageSrc: scriptToSceneImg,
    imageAlt:
      'A Script 2 Scene 5-scene storyboard and video scripting workspace displayed on an editorial studio monitor',
    liveUrl: 'https://script-to-scene.webvi.be/',
    liveUrlLabel: 'script-to-scene.webvi.be',
    summary:
      'A Script 2 Scene is an interactive creative production studio uniting structured prompt engineering, negative prompting controls, 5-scene JSON storyboarding, video scripting, and voiceover preparation in a single visual workflow.',
    challenge:
      'Creators building multi-scene AI video narratives waste hours manually aligning visual prompts, negative constraints, scene-by-scene JSON payloads, and narration scripts across separate tools.',
    solution:
      'We designed a streamlined 5-scene studio workspace where creators craft visual prompts, isolate negative constraints, inspect structured JSON scene definitions, and refine synchronized voiceover scripts side by side.',
    outcome:
      'Brings prompt craft, negative constraints, 5-scene JSON outputs, and voiceover preparation into one cohesive pre-production workflow.',
    highlights: [
      { value: '5-Scene', label: 'Structured JSON storyboard pipeline' },
      { value: 'Prompt + VO', label: 'Negative prompts & voiceover sync' },
      { value: 'Production', label: 'Export-ready multi-scene scripts' },
    ],
    deliverables: [
      'Interactive Prompt & Negative Prompt Builder',
      '5-Scene JSON Storyboard Structuring',
      'Synchronized Video & Voiceover Scripting',
      'Clean Multi-Scene Export Workflow',
    ],
    serviceKey: 'Website Design & Build',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'design-build',
    index: '01',
    title: 'Website Design & Build',
    idealFor: 'Founders & teams launching a flagship site, portal, or custom web app',
    summary:
      'Flagship marketing sites, interactive web apps, and client portals crafted from first principles—engineered for speed, clarity, and measurable conversion.',
    outcome: 'Built to position your brand as the clear category leader.',
    deliverables: [
      'Positioning, information architecture & wireframe prototypes',
      'Custom responsive visual system with purposeful micro-interactions',
      'Production React / modern web engineering & deployment',
      'Core Web Vitals optimization & technical SEO foundation',
    ],
    ctaLabel: 'Plan a new website',
    serviceValue: 'Website Design & Build',
    timeline: '4–6 weeks',
  },
  {
    id: 'refresh',
    index: '02',
    title: 'Website Refresh',
    idealFor: 'Existing businesses whose site feels dated or loses mobile conversions',
    summary:
      'Transform a dated or underperforming site without starting from zero. We sharpen typography, streamline mobile journeys, and unblock conversion friction.',
    outcome: 'Immediate uplift in brand perception and enquiry rate.',
    deliverables: [
      'UX & conversion audit of existing pages',
      'Visual modernization & responsive layout polish',
      'Sharper headlines, hierarchy & enquiry calls-to-action',
    ],
    ctaLabel: 'Talk about a refresh',
    serviceValue: 'Website Refresh',
    timeline: '2–3 weeks',
  },
  {
    id: 'care',
    index: '03',
    title: 'Ongoing Website Care',
    idealFor: 'Teams needing steady iteration, new landing pages, and clean maintenance',
    summary:
      'A senior design and engineering partner on retainer—handling iterative landing pages, performance monitoring, backups, and swift content updates.',
    outcome: 'Your digital flagship stays sharp long after launch day.',
    deliverables: [
      'Dedicated monthly design & development hours',
      'Proactive uptime, speed checks & security updates',
      'Direct async Slack/email access with 24-hour turnaround',
    ],
    ctaLabel: 'Explore ongoing care',
    serviceValue: 'Ongoing Website Care',
    timeline: 'Monthly retainer',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    phase: 'Discover',
    title: 'Strategy & Positioning',
    description:
      'We align on your commercial goals, audience psychology, and competitive landscape before opening a single design canvas.',
    deliverable: 'Creative brief & sitemap',
  },
  {
    number: '02',
    phase: 'Plan',
    title: 'Direction & Fixed Scope',
    description:
      'You receive a clear written timeline, visual mood direction, and fixed transparent pricing with zero agency surprises.',
    deliverable: 'Wireframes & fixed quote',
  },
  {
    number: '03',
    phase: 'Create',
    title: 'Design & Engineering',
    description:
      'We craft interactive prototypes and production code in tight weekly loops—reviewing live URLs across desktop and mobile.',
    deliverable: 'Live staging site',
  },
  {
    number: '04',
    phase: 'Launch',
    title: 'Go Live & Momentum',
    description:
      'Rigorous QA, analytics, SEO checks, and smooth DNS deployment followed by walkthrough guides and ongoing support.',
    deliverable: 'Production launch & care',
  },
];

export const STUDIO_PROFILE = {
  location: 'Based in the Philippines · Collaborating worldwide',
  founded: 'Independent Boutique Studio · webvi.be',
  philosophy:
    'We partner with a focused roster of founders and teams each quarter so every project gets senior craft—never passed down to junior tiers or generic templates.',
  principles: [
    {
      title: 'Direct Senior Collaboration',
      detail:
        'Work directly with the strategist, designer, and engineer shaping your site from kickoff to launch.',
    },
    {
      title: 'Conversion-First Craft',
      detail:
        'Visual restraint, crisp typography, and purposeful micro-interactions designed to make the next step effortless.',
    },
    {
      title: 'Sub-Second Engineering',
      detail:
        'Clean semantic markup, accessible controls, and lightweight media engineered for instant mobile loads.',
    },
    {
      title: 'Async-Friendly Across Time Zones',
      detail:
        'Structured weekly walkthroughs, shared live previews, and responsive communication across North America, Europe, and APAC.',
    },
  ],
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-timeline',
    question: 'How long does a typical website or web app build take?',
    answer:
      'A focused Website Refresh typically ships in 2–3 weeks, while custom Website Design & Build engagements run 4–6 weeks from strategy kickoff to production launch. Complex interactive tools or client portals are scoped in clear weekly milestones upfront.',
  },
  {
    id: 'faq-pricing',
    question: 'How do you price projects—hourly billing or fixed scope?',
    answer:
      'Every project starts with a fixed written scope, milestone schedule, and transparent price before design begins—so you never face surprise agency overages. Ongoing iteration after launch is available via optional monthly care retainers.',
  },
  {
    id: 'faq-kickoff',
    question: 'What do we need prepared before starting a project?',
    answer:
      'You do not need finished copy or finalized wireframes. Share your core offer, target customers, examples of work you admire, and any existing site URL—we help shape positioning, page structure, copy clarity, and launch engineering together.',
  },
  {
    id: 'faq-ownership',
    question: 'Do we own the codebase, custom domain, and hosting after launch?',
    answer:
      'Yes, 100%. We deploy clean, standard React/TypeScript code directly to your GitHub repository, Cloudflare, Vercel, or GitHub Pages setup with zero proprietary platform lock-in.',
  },
  {
    id: 'faq-timezones',
    question: 'How does collaboration work across North America, Europe, and APAC time zones?',
    answer:
      'We pair quick 15-minute live alignment calls via Cal.com with async Loom walkthroughs and shared live staging URLs every week—keeping momentum fast without filling your calendar.',
  },
];

