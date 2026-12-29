export type Project = {
  index: string;
  slug: string; // per-project link: /#slug. Keep stable once shared
  title: string;
  lead: string;
  body: string;
  qaNote?: string;
  tags: string[];
  category: string[];
  status?: string;
};

export const FILTER_TABS = ['All', 'AI-Assisted Engineering', 'Program Management', 'QA & Testing'] as const;

export const projects: Project[] = [
  {
    index: '01',
    slug: 'tso360',
    title: 'TSO360',
    lead: 'Full-Stack Internal Service Desk Platform',
    body: 'Personally designed, built, and shipped using React/Next.js, PostgreSQL, GCP, Google Workspace SSO. Replaced Jira Service Desk (~$40K/year, 200+ users), now used by 500+ users org-wide with built-in time logging, Snowflake API sync, resourcing dashboards, and analytics.',
    qaNote: 'QA planning and leadership: defined the test strategy and led QA through to the production release.',
    tags: ['React', 'Next.js', 'PostgreSQL', 'GCP', 'Claude', 'Snowflake API', 'Workspace SSO'],
    category: ['AI-Assisted Engineering', 'Program Management', 'QA & Testing'],
    status: 'Live, in production',
  },
  {
    index: '02',
    slug: 'salesforce-dashboards',
    title: 'Salesforce Dashboards & Websites',
    lead: 'Custom Reporting Beyond Native Limits',
    body: 'Managed the Salesforce dashboards and built custom internal reporting websites with Claude through an AI-assisted workflow, using the Salesforce MCP to pull data beyond native Salesforce reporting/dashboard limits. Deployed on GCP, version-controlled on GitHub.',
    tags: ['React', 'Node.js', 'Salesforce MCP', 'Claude', 'GCP', 'GitHub'],
    category: ['AI-Assisted Engineering', 'Program Management'],
    status: 'Live, in production',
  },
  {
    index: '08',
    slug: 'sports-card-art-engine',
    title: 'Sports Card Art Engine',
    lead: 'Structured Prompts for Collectible Card Art',
    body: 'Built an engine that turns design choices (30 styles, 24 palettes, 10 layouts and 3 rarity tiers) into image prompts for FLUX.1 and Qwen-Image. The model draws only the background; names, stats and photos are rendered in code so text stays crisp, and every prompt bars text and logos.',
    tags: ['Next.js', 'TypeScript', 'Prompt Engineering', 'FLUX.1', 'Qwen-Image', 'FastAPI', 'Hugging Face'],
    category: ['AI-Assisted Engineering'],
    status: 'Live, in production',
  },
  {
    index: '03',
    slug: 'healthcheck-application',
    title: 'Healthcheck Application',
    lead: 'Release Management',
    body: "Managed the release cycle for an internal stack health monitoring app that evaluates API usage, security configuration, content modeling, content quality and asset management across customer stacks.",
    tags: ['Release Management', 'Program Management', 'GCP'],
    category: ['Program Management'],
    status: 'Live, in production',
  },
  {
    index: '04',
    slug: 'solution-library',
    title: 'Solution Library',
    lead: 'Reusable Architecture Program',
    body: 'Built and ran a searchable repository of reviewed architectural guides, improving solution consistency across the team and cutting duplicated effort on recurring customer use cases.',
    tags: ['Program Management', 'Technical Documentation', 'Architecture'],
    category: ['Program Management'],
    status: 'Live, in production',
  },
  {
    index: '05',
    slug: 'qa-automation-frameworks',
    title: 'QA Automation Frameworks',
    lead: 'Reusable Automation Built with Claude Skills',
    body: 'Used Claude skills to build multiple reusable automation frameworks, eliminating ~90% of manual effort for standard QA test cases and significantly accelerating regression cycles. Expanded Playwright coverage and introduced GitHub Copilot into QA workflows.',
    tags: ['Claude', 'Playwright', 'GitHub Copilot'],
    category: ['QA & Testing', 'AI-Assisted Engineering'],
  },
  {
    index: '06',
    slug: 'shift-left-qa-freeze',
    title: 'Shift-Left & QA Freeze',
    lead: 'Release Quality Process',
    body: 'Embedded QA from the requirements stage, reducing rework cycles by ~30% across concurrent product streams. Introduced a dedicated QA freeze after code freeze to build and harden automation ahead of release, reducing last-mile defect leakage.',
    tags: ['Shift-Left', 'Test Strategy', 'Release Gating'],
    category: ['QA & Testing'],
  },
  {
    index: '07',
    slug: 'qa-metrics-dashboards',
    title: 'QA Metrics & Release Health Dashboards',
    lead: 'Decision-Ready Quality Visibility',
    body: 'Designed and shipped custom dashboards with Claude and MCP for QA metrics and release health, giving visibility beyond what Jira and Discovery supported, with no additional engineering headcount.',
    tags: ['Claude', 'MCP', 'QA Metrics'],
    category: ['QA & Testing', 'AI-Assisted Engineering'],
  },
];
