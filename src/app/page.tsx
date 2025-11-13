import { Header } from '@/components/landing/header';
import { HeroSection } from '@/components/landing/hero-section';
import { BenefitsSection } from '@/components/landing/benefits-section';
import { TestimonialsSection } from '@/components/landing/testimonials-section';
import { CtaSection } from '@/components/landing/cta-section';
import { FaqSection } from '@/components/landing/faq-section';
import { FeaturesSection } from '@/components/landing/features-section';
import { IncludedItemsSection } from '@/components/landing/included-items-section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background overflow-x-hidden">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <BenefitsSection />
        <IncludedItemsSection />
        <TestimonialsSection />
        <CtaSection />
        <FaqSection />
      </main>
    </div>
  );
}
