import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { AssociatesSection } from '@/components/sections/AssociatesSection';
import BuildathonPartnerSection from '@/components/sections/BuildathonPartnerSection';
import { QuantumSpeedupSection } from '@/components/sections/QuantumSpeedupSection';
import { TechnologyStatementSection } from '@/components/sections/TechnologyStatementSection';
import { CapabilitiesSection } from '@/components/sections/CapabilitiesSection';
import { FromTheLabSection } from '@/components/sections/FromTheLabSection';
import { VenturesSection } from '@/components/sections/VenturesSection';
import { EventsSection } from '@/components/sections/EventsSection';
import { loadEvents } from '@/lib/community';
import { RoomsSection } from '@/components/sections/RoomsSection';
import { NewsletterSection } from '@/components/sections/NewsletterSection';
import { AskAiSection } from '@/components/sections/AskAiSection';
import { latestPosts } from '@/lib/blog';
// TODO: re-enable once the real Discord invite is set in content/site.ts:
// import { DiscordCtaSection } from '@/components/sections/DiscordCtaSection';

export const metadata: Metadata = {
  title: 'QuantumX Foundation - Building the Post-Quantum Era',
  description:
    'We are a deep-tech initiative building an open, accessible, and reliable quantum future. Explore our post-quantum cryptography, quantum tooling, research, and community programs.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'QuantumX Foundation - Building the Foundations of the Post-Quantum Era',
    description:
      'We are a deep-tech initiative building an open, accessible, and reliable quantum future.',
    url: 'https://quantumx.foundation/',
    images: [
      {
        url: '/images/brand/og-cover.png',
        width: 1200,
        height: 630,
        alt: 'QuantumX Foundation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'QuantumX Foundation - Building the Foundations of the Post-Quantum Era',
    description:
      'We are a deep-tech initiative building an open, accessible, and reliable quantum future.',
    images: ['/images/brand/og-cover.png'],
  },
};

export default async function HomePage() {
  return (
    <main>
      <HeroSection />
      <BuildathonPartnerSection
        className="bg-background px-6 pt-section md:px-10"
        inner="mx-auto w-full max-w-6xl"
      />
      <AssociatesSection />
      <QuantumSpeedupSection />
      <TechnologyStatementSection />
      <CapabilitiesSection />
      <FromTheLabSection posts={latestPosts(3)} />
      <VenturesSection />
      <EventsSection events={await loadEvents()} />
      <RoomsSection />
      {/* <DiscordCtaSection /> */}
      <NewsletterSection />
      <AskAiSection />
    </main>
  );
}
