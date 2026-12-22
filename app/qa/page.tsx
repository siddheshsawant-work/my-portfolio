import type { Metadata } from 'next';
import Portfolio from '@/components/Portfolio';
import { profiles } from '@/content/profiles';

const profile = profiles.qa;

export const metadata: Metadata = {
  title: profile.metaTitle,
  description: profile.metaDescription,
  keywords: ['QA Manager', 'QA Lead', 'Test Strategy', 'Test Automation', 'Playwright', 'ISTQB', 'SaaS', 'Mumbai'],
};

export default function Page() {
  return <Portfolio profileKey="qa" />;
}
