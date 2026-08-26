import { ButtonLink } from '@/components/ui/ButtonLink';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CTASection } from '@/components/sections/CTASection';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useSEO } from '@/hooks/useSEO';
import { useReveal } from '@/hooks/useReveal';
import { business } from '@/data/business';
import { Target, Eye, Heart, MapPin, Users, Sparkles } from 'lucide-react';
import type { Crumb } from '@/lib/types';

const crumbs: Crumb[] = [{ label: 'About', href: '/about' }];

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description:
      'To help every business — no matter how small or local — build a professional digital presence that attracts customers and supports growth.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description:
      'To be the trusted digital partner for businesses in Bettiah, West Champaran and across India, making digital technology accessible and practical.',
  },
  {
    icon: Heart,
    title: 'Our Values',
    description:
      'Honesty, transparency and genuine commitment to every business we work with. We do not make promises we cannot keep.',
  },
];

export function AboutPage() {
  useSEO({
    title: 'About Us — Uttam Digital | Digital Solutions Agency in Bettiah',
    description:
      'Uttam Digital is a digital solutions and technology agency based in Bettiah, Bihar. We help businesses build, manage and grow their digital presence.',
    canonicalPath: '/about',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About Uttam Digital',
      url: `${business.website}/about`,
    },
  });

  const { ref, visible } = useReveal();

  return (
    <>
      <div className="border-b border-navy-50 bg-navy-50/30">
        <div className="container-px py-10">
          <Breadcrumbs items={crumbs} />
          <span className="mb-3 inline-block text-sm font-bold uppercase tracking-wider text-electric-600">
            About Us
          </span>
          <h1 className="text-4xl font-extrabold text-navy-900 sm:text-5xl">
            Your Digital Growth Partner
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-navy-600">
            Uttam Digital is a digital solutions and technology agency based in Bettiah,
            Bihar. We help businesses establish a professional online presence and use
            digital technology to attract customers, improve operations and grow.
          </p>
        </div>
      </div>

      <section className="section-padding">
        <div className="container-px">
          <div
            ref={ref}
            className={`reveal ${visible ? 'is-visible' : ''} grid gap-5 sm:grid-cols-3`}
          >
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="card-premium p-8"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-electric-500 to-electric-700 text-white shadow-lg shadow-electric-600/20">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-navy-900">{value.title}</h3>
                  <p className="text-[15px] leading-relaxed text-navy-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy-50/40">
        <div className="container-px">
          <SectionHeading
            eyebrow="Who We Serve"
            title="Built for Every Business"
            subtitle="From local shops in Bettiah to growing companies across India — we serve businesses of all sizes."
          />

          <div className="mx-auto mt-12 max-w-4xl grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              'Local shops',
              'Restaurants & cafes',
              'Hotels',
              'Salons & beauty parlours',
              'Coaching institutes',
              'Clinics & doctors',
              'Manufacturers & wholesalers',
              'Retail businesses',
              'Real estate businesses',
              'Service providers',
              'Startups',
              'Small & medium businesses',
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl border border-navy-100 bg-white p-4 text-[15px] font-medium text-navy-700"
              >
                <Users className="h-5 w-5 flex-shrink-0 text-electric-600" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-px">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-3 inline-block text-sm font-bold uppercase tracking-wider text-electric-600">
                Based in Bettiah
              </span>
              <h2 className="text-3xl font-extrabold text-navy-900 sm:text-4xl">
                Rooted in Bihar, Serving Across India
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-navy-600">
                Uttam Digital is based in Bettiah, West Champaran, Bihar. We understand the
                local business landscape and the unique challenges businesses in our region face.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-navy-500">
                While our primary focus is Bettiah and West Champaran, we also serve
                businesses throughout India through remote and online services. Distance is
                not a barrier when it comes to digital growth.
              </p>

              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-navy-100 bg-navy-50/50 p-5">
                <MapPin className="h-6 w-6 flex-shrink-0 text-electric-600" />
                <div>
                  <p className="text-sm font-bold text-navy-900">Our Location</p>
                  <p className="text-sm text-navy-600">{business.address.full}</p>
                </div>
              </div>

              <div className="mt-6">
                <ButtonLink to="/contact" variant="primary">
                  <Sparkles className="h-5 w-5" />
                  Get in Touch
                </ButtonLink>
              </div>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-navy-900 to-electric-950 p-10 text-center shadow-premium">
              <p className="text-5xl font-extrabold text-gold-400">{business.tagline}</p>
              <p className="mt-4 text-2xl font-bold text-white">{business.secondaryMessage}</p>
              <p className="mt-6 text-[15px] leading-relaxed text-navy-300">
                We do not just build websites or run campaigns. We help businesses use
                digital technology as a practical tool for growth — whether that means
                getting found on Google, selling online, automating repetitive work or
                building a brand that customers trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Let's Work Together"
        subtitle="Whether you are just starting or looking to upgrade your digital presence, we are here to help."
      />
    </>
  );
}
