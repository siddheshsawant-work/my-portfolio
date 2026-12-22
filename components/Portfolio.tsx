import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Experience from '@/components/sections/Experience';
import Projects from '@/components/sections/Projects';
import Credentials from '@/components/sections/Credentials';
import Resume from '@/components/sections/Resume';
import Contact from '@/components/sections/Contact';
import { profiles, type ProfileKey } from '@/content/profiles';

export default function Portfolio({ profileKey }: { profileKey: ProfileKey }) {
  const profile = profiles[profileKey];
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <Header />
      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        <Skills order={profile.skillOrder} />
        <Experience focus={profileKey} />
        <Projects initialTab={profile.projectsTab} />
        <Credentials />
        <Resume docId={profile.resumeDocId} />
        <Contact openTo={profile.openTo} />
      </main>
      <Footer profile={profileKey} />
    </div>
  );
}
