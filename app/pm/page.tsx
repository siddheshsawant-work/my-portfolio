import type { Metadata } from 'next';
import Portfolio from '@/components/Portfolio';
import { profiles } from '@/content/profiles';

const profile = profiles.pm;

export const metadata: Metadata = {
  title: profile.metaTitle,
  description: profile.metaDescription,
};

export default function Page() {
  return <Portfolio profileKey="pm" />;
}
