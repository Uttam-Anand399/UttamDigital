import { Hero } from '@/components/sections/Hero';
import { TrustStrip } from '@/components/sections/TrustStrip';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { LocalBusiness } from '@/components/sections/LocalBusiness';
import { Testimonials } from '@/components/sections/Testimonials';
import { CTASection } from '@/components/sections/CTASection';
import { useSEO } from '@/hooks/useSEO';
import { business } from '@/data/business';
import { services } from '@/data/services';

export function HomePage() {
  useSEO({
    title: 'UTTAM DIGITAL — Build Online. Grow Faster. | Digital Solutions Agency in Bettiah',
    description:
      'Uttam Digital is a digital solutions agency in Bettiah, Bihar helping businesses build a professional online presence, reach more customers and grow with technology.',
    canonicalPath: '/',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: business.name,
        description: business.description,
        url: business.website,
        telephone: business.phoneE164,
        email: business.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: business.address.line1,
          addressLocality: business.address.city,
          addressRegion: 'Bihar',
          postalCode: '845438',
          addressCountry: 'IN',
        },
        areaServed: business.serviceAreas.join(', '),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: business.name,
        url: business.website,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: services.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'Service',
            name: s.title,
            description: s.shortDescription,
            url: `${business.website}/services/${s.slug}`,
          },
        })),
      },
    ],
  });

  return (
    <>
      <Hero />
      <TrustStrip />
      <ServicesSection />
      <WhyChooseUs />
      <HowItWorks />
      <LocalBusiness />
      <Testimonials />
      <CTASection />
    </>
  );
}
