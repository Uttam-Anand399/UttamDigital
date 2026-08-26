import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { CTASection } from '@/components/sections/CTASection';
import { useSEO } from '@/hooks/useSEO';
import { services } from '@/data/services';
import { business } from '@/data/business';
import type { Crumb } from '@/lib/types';

const crumbs: Crumb[] = [{ label: 'Services', href: '/services' }];

export function ServicesPage() {
  useSEO({
    title: 'Our Digital Services — Uttam Digital | Bettiah, Bihar',
    description:
      'Website development, ecommerce, digital marketing, social media management, Google Business Profile, WhatsApp solutions, automation, AI and branding services.',
    canonicalPath: '/services',
    jsonLd: {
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
          provider: { '@type': 'Organization', name: business.name },
        },
      })),
    },
  });

  return (
    <>
      <div className="border-b border-navy-50 bg-navy-50/30">
        <div className="container-px py-10">
          <Breadcrumbs items={crumbs} />
          <span className="mb-3 inline-block text-sm font-bold uppercase tracking-wider text-electric-600">
            Services
          </span>
          <h1 className="text-4xl font-extrabold text-navy-900 sm:text-5xl">
            Our Digital Solutions
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-navy-600">
            Everything your business needs to build, manage and grow its digital presence —
            from websites and ecommerce to marketing, automation and AI.
          </p>
        </div>
      </div>

      <section className="section-padding">
        <div className="container-px">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Not Sure Which Service You Need?"
        subtitle="Get in touch and we will help you figure out the right digital solution for your business."
        primaryCTA="Get Free Consultation"
      />
    </>
  );
}
