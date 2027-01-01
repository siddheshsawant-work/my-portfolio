import { stats as allStats, type Stat } from '@/content/stats';
import { type FILTER_TABS } from '@/content/projects';

export type ProfileKey = 'default' | 'qa' | 'pm';

export type Profile = {
  key: ProfileKey;
  path: string;
  label: string;
  metaTitle: string;
  metaDescription: string;
  hero: {
    eyebrow: string;
    lines: [string, string];
    tagline: string;
    intro: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
    stats: Stat[];
  };
  skillOrder: string[];
  openTo: string;
  resumeDocId: string;
  projectsTab: (typeof FILTER_TABS)[number];
};

const RESUME_DOC_ID = '1lFYCXB-JZQagrjDSvF6-t5vnhYEA2z5BDhj6duGdP8g';
const PM_RESUME_DOC_ID = '11M65mvsef81kSHxvrwvVWKxpvwpFwwQYNFxam05tB5w';

const stat = (label: string): Stat => {
  const found = allStats.find((s) => s.label === label);
  if (!found) throw new Error(`Unknown stat: ${label}`);
  return found;
};

const MBA_QA =
  "I hold an MBA in Information Technology and Systems Management alongside my engineering degree, and I've kept building on that with ISTQB Foundation and AI Testing certifications. I'm open to QA Lead and QA Manager roles at product-driven companies, especially in SaaS and e-commerce.";

const MBA_PM =
  "I hold an MBA in Information Technology and Systems Management alongside my engineering degree, and I've kept building on that with certifications in Generative AI and program management. I'm open to Program Management and Technical Program Management roles at product-driven companies, especially in SaaS and e-commerce.";

export const profiles: Record<ProfileKey, Profile> = {
  default: {
    key: 'default',
    path: '/',
    label: 'Full profile',
    metaTitle: 'Siddhesh Sawant | QA Manager & Technical Program Manager',
    metaDescription:
      '13+ years across SaaS, QA leadership, and technical program delivery. QA Manager & Technical Program Manager based in Mumbai, India. Open to new opportunities.',
    hero: {
      eyebrow: 'QA Leadership + Program Management',
      lines: [
        'QA Manager | Technical Program Manager | SaaS, CMS & E-Commerce',
        'Platform Delivery | AI-Augmented Dev & QA | ISTQB® ×2 | PSM™ I',
      ],
      tagline: 'I lead QA teams, run programs and build the tools that make both better.',
      intro:
        'Based in Mumbai, India. 13+ years across QA leadership, technical program delivery in SaaS and E-Commerce Platforms. Open to new opportunities.',
    },
    about: {
      heading: 'I lead quality, run the programs and build what the team needs.',
      paragraphs: [
        "I'm a QA Manager and Technical Program Manager based in Mumbai with 13+ years across SaaS and e-commerce platforms. I combine hands-on quality leadership with cross-functional program delivery, using AI tooling to give leadership real confidence in what ships.",
        'I led a QA team of 11 engineers across 50+ customer-facing releases, owning test strategy, release gating and sign-off from planning through production. That spans manual best practices, SEO, load and performance testing, and automation frameworks including Playwright and Robot Framework.',
        'In parallel, I owned internal technical programs, Salesforce reporting and dashboards, and structured stakeholder programs. I also managed external client accounts, coordinating across product and engineering teams to drive delivery from kickoff through go-live.',
        'What makes me a little different is how I use AI. Using Claude and MCP, I unlock data workflows beyond what standard platforms allow and have shipped production-grade internal tools from scratch: full-stack platforms on React, Next.js and PostgreSQL, deployed on GCP. I also built a model-agnostic AI image-generation engine with a custom prompt framework and built-in IP-safety constraints.',
        "I hold an MBA in Information Technology and Systems Management alongside my engineering degree, and I've kept building on that with certifications in Generative AI, ISTQB AI Testing and program management. I'm open to QA Leadership and Program Management roles at product-driven companies, especially in SaaS and e-commerce.",
      ],
      stats: allStats,
    },
    skillOrder: ['01', '02', '03', '04', '05', '06'],
    openTo: 'QA Lead/Manager, Program/Product Manager',
    resumeDocId: RESUME_DOC_ID,
    projectsTab: 'All',
  },

  qa: {
    key: 'qa',
    path: '/qa',
    label: 'QA profile',
    metaTitle: 'Siddhesh Sawant | QA Manager',
    metaDescription:
      'QA Manager with 13+ years in SaaS and e-commerce. Led a team of 11 engineers across 50+ customer-facing releases. Test strategy, automation, release gating and AI-augmented QA. Based in Mumbai, India.',
    hero: {
      eyebrow: 'QA Leadership',
      lines: [
        'QA Manager | Test Strategy & Release Gating | SaaS, CMS & E-Commerce',
        'Platform Delivery | Automation & AI-Augmented QA | ISTQB® ×2 | PSM™ I',
      ],
      tagline: 'I lead QA teams that give leadership real confidence in what ships.',
      intro:
        'Based in Mumbai, India. 13+ years in quality engineering, leading a team of 11 across 50+ customer-facing releases in SaaS and E-Commerce. Open to QA Lead and QA Manager roles.',
    },
    about: {
      heading: 'I build QA teams and release processes that leadership can trust.',
      paragraphs: [
        "I'm a QA Manager based in Mumbai with 13+ years across SaaS and e-commerce platforms. I combine hands-on quality leadership with release ownership, using AI tooling to give leadership real confidence in what ships.",
        'I led a QA team of 11 engineers across 50+ customer-facing releases, owning test strategy, release gating and sign-off from planning through production. That spans manual best practices, SEO, load and performance testing, and automation frameworks including Playwright and Robot Framework.',
        'As Team Lead I brought QA in at the requirements stage, before code, and acted as the final release gatekeeper for Contentstack Marketplace apps. As Associate Manager I introduced a dedicated QA freeze after code freeze to build and harden automation ahead of release, and owned hiring, performance reviews and QA strategy across concurrent product releases.',
        "I bring AI into the QA workflow deliberately: expanded Playwright coverage, GitHub Copilot in the automation workflow, and a formal AI testing practice through ISTQB AI Testing. When the team needs something off-the-shelf tools can't give, I build it myself with Claude and MCP.",
        MBA_QA,
      ],
      stats: [
        stat('Years of Experience'),
        stat('QA Engineers Led'),
        stat('Customer-Facing Releases'),
        { value: '×2', label: 'ISTQB Certifications' },
      ],
    },
    skillOrder: ['01', '03', '02', '05', '04', '06'],
    openTo: 'QA Lead / QA Manager',
    resumeDocId: RESUME_DOC_ID,
    projectsTab: 'QA & Testing',
  },

  pm: {
    key: 'pm',
    path: '/pm',
    label: 'PM profile',
    metaTitle: 'Siddhesh Sawant | Technical Program Manager',
    metaDescription:
      'Technical Program Manager with 13+ years in SaaS and e-commerce. Ran up to 8 programs in parallel, shipped internal platforms used by 500+ people. Based in Mumbai, India.',
    hero: {
      eyebrow: 'Technical Program Management',
      lines: [
        'Technical Program Manager | PSM™ I | SaaS, CMS & E-Commerce',
        'Platform Delivery | Stakeholder Alignment | Release Ownership | AI-Augmented Tooling',
      ],
      tagline: 'I run the programs and build the tools that keep them moving.',
      intro:
        'Based in Mumbai, India. 13+ years in SaaS and E-Commerce, 3+ of them running up to 8 programs in parallel. Open to Program Manager and Technical Program Manager roles.',
    },
    about: {
      heading: 'I run programs end to end and build the tools they need.',
      paragraphs: [
        "I'm a Technical Program Manager based in Mumbai with 13+ years across SaaS and e-commerce platforms. My quality-engineering background means I know where delivery risk actually hides, and I use AI tooling to give leadership real visibility into what is happening and what is coming next.",
        'I owned internal technical programs, Salesforce reporting and dashboards, and structured stakeholder programs, running up to 8 at once. I also managed external client accounts, coordinating across product and engineering teams to drive delivery from kickoff through go-live.',
        'Those programs included internal advisory boards that brought product and field teams together, release management for an internal health-check application, a reviewed solution library that cut duplicated effort, and a portfolio of technically complex customer engagements.',
        'What makes me a little different is how I use AI. Using Claude and MCP, I unlock data workflows beyond what standard platforms allow and have shipped production-grade internal tools from scratch: a full-stack service desk platform on React, Next.js and PostgreSQL, deployed on GCP, now used by 500+ people org-wide.',
        MBA_PM,
      ],
      stats: [
        stat('Years of Experience'),
        stat('Programs Run Simultaneously'),
        stat('Years Managing Programs in Parallel'),
        stat('Annual Cost Saved'),
        { value: '500+', label: 'Users on the Platform I Shipped' },
        stat('QA Engineers Led'),
      ],
    },
    skillOrder: ['02', '03', '04', '06', '05', '01'],
    openTo: 'Technical Program Manager, Program/Product Manager',
    resumeDocId: PM_RESUME_DOC_ID,
    projectsTab: 'Program Management',
  },
};
