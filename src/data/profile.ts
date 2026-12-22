export type ExperienceTrack = 'all' | 'bi' | 'sales' | 'it';

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  track: Exclude<ExperienceTrack, 'all'>;
  trackLabel: string;
  highlight?: string;
  bullets: string[];
}

export interface CorePillar {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  icon: 'chart' | 'operations' | 'strategy';
}

export interface SkillGroup {
  title: string;
  summary: string;
  skills: string[];
}

export interface CredentialItem {
  title: string;
  institution: string;
  type: 'Education' | 'Certification';
}

export interface LanguageItem {
  name: string;
  level: string;
}

export const PROFILE = {
  fullName: 'Amr Mohamed Yousef Korayem',
  displayName: 'Amr Korayem',
  brandSignature: 'A KORAYEM',
  headline: 'Business Intelligence (BI) & Sales Operations Expert',
  cvSubtitle:
    'Power BI & Business Intelligence Expert · Data Analytics Trainer · Sales & Business Development Manager',
  sloganLead: 'Data is everywhere.',
  sloganAccent: 'Insight is rare.',
  heroSummary:
    'Turning complex commercial and sales data into measurable revenue growth—backed by 20 years uniting Telecom & IT engineering, 10+ years of Sales Leadership, and executive Business Intelligence.',
  location: 'Cairo, Egypt',
  phoneDisplay: '+20 100 173 7945',
  phoneHref: 'tel:+201001737945',
  whatsappHref: 'https://wa.me/201001737945',
  email: 'amr.m.korayem@gmail.com',
  emailHref: 'mailto:amr.m.korayem@gmail.com',
  linkedinLabel: 'linkedin.com/in/amr-korayem-8b080420',
  linkedinHref: 'https://linkedin.com/in/amr-korayem-8b080420',
  cvPdfPath: '/assets/aistudio/Amr_Korayem_CV_December_2026_55465352.pdf',
  cvDownloadName: 'Amr_Korayem_CV_December_2026.pdf',
  targetRoles: [
    'Business Intelligence Expert',
    'Sales Operations Manager',
    'Revenue & Commercial Operations Manager',
    'Commercial Analyst',
    'Market Intelligence Analyst',
    'Demand Planning (S&OP)',
  ],
};

export const HERO_METRICS = [
  {
    value: '20 Years',
    label: 'IT, Telecom & Commercial Career',
    context: '2007 – Present · Egypt',
  },
  {
    value: '2× Revenue',
    label: 'Company Revenue Growth',
    context: 'Tiara Supplies · 4-Year Tenure',
  },
  {
    value: '10+ Years',
    label: 'Sales & Team Leadership',
    context: 'B2B, Pricing & Market Launch',
  },
  {
    value: '~25 / mo',
    label: 'Dental X-Ray Units Scaled',
    context: 'From Zero Recognition in 6 Mo',
  },
];

export const CORE_PILLARS: CorePillar[] = [
  {
    index: '01',
    title: 'Business Intelligence & Data Analytics',
    subtitle: 'Executive Clarity From Raw Data',
    description:
      'Designing end-to-end BI ecosystems—from ETL pipelines and Star Schema models to executive Power BI, Tableau, and Excel decision dashboards.',
    capabilities: [
      'Power BI & Advanced DAX',
      'Star Schema Data Modeling',
      'SQL Extraction & Cleaning',
      'Executive KPI Reporting',
    ],
    icon: 'chart',
  },
  {
    index: '02',
    title: 'Sales & Revenue Operations',
    subtitle: 'Predictable Commercial Execution',
    description:
      'Translating real-world sales execution into structured forecasting, territory visibility, profitability tracking, and disciplined operational cadence.',
    capabilities: [
      'Sales Ops & KPI Governance',
      'Demand Planning (S&OP)',
      'CAC & LTV Tracking',
      'Digital Channel Workflows',
    ],
    icon: 'operations',
  },
  {
    index: '03',
    title: 'Commercial Strategy & Market Intelligence',
    subtitle: 'Bridging Engineering & Revenue',
    description:
      'Combining analytical rigor with frontline B2B negotiation to sharpen pricing architecture, competitive positioning, and rapid market-entry growth.',
    capabilities: [
      'Pricing Strategy Analysis',
      'Competitor Intelligence',
      'Zero-to-One Market Launch',
      'Corporate Training & Coaching',
    ],
    icon: 'strategy',
  },
];

export const CAREER_BRIDGE = [
  {
    era: '2007 – 2015',
    phase: 'Engineering & IT Foundation',
    summary:
      'Led enterprise networking, system integration, and technical team training as Presales & Technical Team Manager.',
  },
  {
    era: '2015 – 2026',
    phase: 'Sales Leadership & Operations',
    summary:
      'Directed Swiss implant pricing, scaled a new imaging brand from zero, and doubled company revenue through BI-led sales ops.',
  },
  {
    era: '2026 – Present',
    phase: 'BI, RevOps & Data Instruction',
    summary:
      'Delivering Power BI dashboards, commercial business models, AI-assisted reporting workflows, and applied analytics training.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'independent-2026',
    role: 'Freelance Data Analyst Instructor, IT Consultant & AI Content Creator',
    company: 'Independent',
    period: 'April 2026 – Present',
    location: 'Egypt',
    track: 'bi',
    trackLabel: 'BI & Analytics',
    bullets: [
      'Designing and delivering practical Data Analytics training programs (Power BI, Advanced Excel, Tableau) focused on turning real-world commercial and sales data into actionable business case studies.',
      'Building and mentoring trainees on practical data modeling, interactive dashboard creation, and translating raw business data into actionable insights.',
      'Building Power BI dashboards, Tableau reports, and Excel-based business models across diverse industries.',
      'Leveraging AI-assisted workflows to streamline data preparation, accelerate KPI summaries, and speed up production of structured technical and educational content.',
      'Producing AI-powered educational and technical content, combining data storytelling with modern digital tools.',
    ],
  },
  {
    id: 'tiara-2022',
    role: 'Sales & Digital Operations Manager',
    company: 'Tiara Professional Supplies',
    period: 'March 2022 – February 2026',
    location: 'Egypt',
    track: 'sales',
    trackLabel: 'Sales & Digital Ops',
    highlight: 'Key Achievement: Doubled company revenue over a 4-year tenure.',
    bullets: [
      'Integrated Power BI and Advanced Excel into management operations—building KPI dashboards, monitoring product profitability, and driving data-backed decisions.',
      'Managed digital sales channels including web platforms and WhatsApp Business workflows.',
      'Conducted market and competitor analysis to optimize pricing strategies and product positioning across digital channels (Web & WhatsApp Business).',
      'Acted as internal mentor and coach, upskilling the sales team on product technicalities and clinical value propositions.',
    ],
  },
  {
    id: 'artech-2021',
    role: 'Sales Manager — Market Launch Specialist',
    company: 'Artech for Dental Supplies & Equipment',
    period: 'March 2021 – September 2021',
    location: 'Egypt',
    track: 'sales',
    trackLabel: 'Market Launch',
    highlight:
      'Key Achievement: Built brand recognition from zero to an established market presence within 6 months.',
    bullets: [
      'Launched an unrecognized Chinese dental imaging brand into a highly competitive Egyptian market.',
      'Scaled monthly unit sales of dental X-Ray imaging sensors to around 25 units/month, overcoming deep market skepticism through trust-building, clinical education, and hands-on demonstrations.',
      'Developed a rapid market-entry strategy combining technical product training, objection handling, and relationship-led selling—converting initial resistance into consistent repeat orders.',
    ],
  },
  {
    id: 'premium-2015',
    role: 'Sales Manager — Dental Division',
    company: 'Premium Dental Solutions',
    period: 'October 2015 – April 2020',
    location: 'Egypt',
    track: 'sales',
    trackLabel: 'Sales Leadership',
    bullets: [
      'Directed operations and pricing architecture for Straumann (Swiss Dental Implants) in direct collaboration with international HQ.',
      'Mentored and trained the sales team on advanced technical selling skills, consistently exceeding revenue targets year over year.',
      'Combined engineering background with clinical equipment expertise to provide technical consulting and diagnostic support for dental scanners and imaging machinery.',
    ],
  },
  {
    id: 'accit-2007',
    role: 'Presales & Technical Team Manager',
    company: 'ACCIT',
    period: '2007 – 2015',
    location: 'Egypt',
    track: 'it',
    trackLabel: 'IT & Telecom Foundation',
    bullets: [
      'Led large-scale IT deployment and networking projects—preparing comprehensive technical proposals for E-Learning infrastructure and enterprise systems.',
      'Formally trained and managed technical support teams on system integration, software troubleshooting, and infrastructure standards.',
      'Deployed and trained customers on Learning Management Systems (Moodle LMS), building a strong foundation in EdTech and knowledge management.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Data & BI Tools',
    summary: 'End-to-end modeling, querying, visualization, and executive reporting.',
    skills: [
      'Power BI (Desktop & Service)',
      'Power Query',
      'DAX (Advanced)',
      'Data Modeling (Star Schema)',
      'ETL Pipelines',
      'Paginated Reports (RDL)',
      'SQL (Extraction & Analysis)',
      'Data Cleaning',
      'Time Intelligence',
      'Data Storytelling',
      'Microsoft Excel (Advanced)',
      'Power Pivot',
      'Financial Modeling',
      'Tableau',
      'AI-Assisted Reporting',
    ],
  },
  {
    title: 'Operations & Strategy',
    summary: 'Translating commercial metrics into pricing power and repeatable growth.',
    skills: [
      'Sales Operations Management',
      'Revenue Operations (RevOps)',
      'Demand Planning (S&OP)',
      'KPI Tracking & Analysis',
      'Pricing Strategy Analysis',
      'Competitor Intelligence',
      'Market Dynamics & Trends',
      'CAC & LTV Tracking',
      'Business Dashboards',
      'CRM & Pipeline Hygiene',
      'Digital Channels (Web & WhatsApp)',
    ],
  },
  {
    title: 'Leadership, Business & IT',
    summary: 'Two decades uniting engineering rigor, team enablement, and B2B selling.',
    skills: [
      'Curriculum Design',
      'Corporate Mentoring',
      'Team Coaching',
      'B2B Technical Selling',
      'Market Launch Strategy',
      'Marketing & Positioning',
      'Enterprise Networking (CCNA)',
      'Virtualization (VMware / Citrix)',
      'LMS Platforms (Moodle)',
      'IT Infrastructure Support',
    ],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    title: 'B.Sc. Electronics & Communications Engineering',
    institution: 'Alexandria University',
    type: 'Education',
  },
  {
    title: 'Professional Certificate in Business Administration',
    institution: 'Arab Academy for Science & Technology (AAST)',
    type: 'Education',
  },
  {
    title: 'Management Excellence Diploma — Marketing, HR & Finance',
    institution: 'Dr. Ehab Mosallam',
    type: 'Certification',
  },
  {
    title: 'Power BI Data Analyst — Professional Coursework',
    institution: 'Dashboards & Data Modeling',
    type: 'Certification',
  },
  {
    title: 'PMP — Project Management Professional',
    institution: '70 Hours Formal Training',
    type: 'Certification',
  },
  {
    title: 'CCNA — Cisco Certified Network Associate',
    institution: 'Enterprise Networking',
    type: 'Certification',
  },
];

export const LANGUAGES: LanguageItem[] = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'Professional Working Proficiency' },
  { name: 'German', level: 'Beginner' },
];
