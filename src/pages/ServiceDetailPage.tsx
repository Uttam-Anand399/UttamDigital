import { useParams, Navigate, Link } from 'react-router-dom';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CTASection } from '@/components/sections/CTASection';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { useSEO } from '@/hooks/useSEO';
import { useReveal } from '@/hooks/useReveal';
import { getService, services } from '@/data/services';
import { business, contactLinks } from '@/data/business';
import { Check, ArrowRight, Phone, MessageCircle } from 'lucide-react';
import type { Crumb } from '@/lib/types';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getService(slug) : undefined;
  const { ref, visible } = useReveal();

  useSEO({
    title: service
      ? `${service.heroHeading} — Uttam Digital | Bettiah, Bihar`
      : 'Service — Uttam Digital',
    description: service?.heroSubheading ?? '',
    canonicalPath: `/services/${slug}`,
    jsonLd: service
      ? {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          description: service.shortDescription,
          url: `${business.website}/services/${service.slug}`,
          provider: { '@type': 'Organization', name: business.name },
          areaServed: business.serviceAreas.join(', '),
        }
      : undefined,
  });

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const crumbs: Crumb[] = [
    { label: 'Services', href: '/services' },
    { label: service.shortTitle, href: `/services/${service.slug}` },
  ];

  const Icon = service.icon;
  const relatedServices = services.filter((s) => s.slug !== service.slug).slice(0, 4);

  return (
    <>
      <div className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-electric-950">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'radial-gradient(circle at 25% 30%, rgba(59,107,255,0.3) 0%, transparent 50%)',
        }} />
        <div className="container-px relative py-12">
          <div className="mb-6">
            <div className="flex flex-wrap items-center gap-2 text-sm text-navy-300">
              <Link to="/" className="hover:text-electric-400">Home</Link>
              <span>/</span>
              <Link to="/services" className="hover:text-electric-400">Services</Link>
              <span>/</span>
              <span className="font-semibold text-white">{service.shortTitle}</span>
            </div>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-electric-500 to-electric-700 text-white shadow-xl shadow-electric-600/30">
                <Icon className="h-8 w-8" />
              </div>
              <h1 className="text-4xl font-extrabold text-white sm:text-5xl">
                {service.heroHeading}
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-navy-200">
                {service.heroSubheading}
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <ButtonLink to={service.ctaLink} variant="gold">
                  {service.cta}
                </ButtonLink>
                <a
                  href={contactLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary border-white/25 bg-white/10 text-white hover:bg-white/20 hover:border-white/40"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="section-padding">
        <div className="container-px">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
                Overview
              </h2>
              <p className="mt-5 text-[17px] leading-relaxed text-navy-700">
                {service.description}
              </p>

              <h2 className="mt-12 text-2xl font-extrabold text-navy-900 sm:text-3xl">
                What's Included
              </h2>
              <div
                ref={ref}
                className={`reveal ${visible ? 'is-visible' : ''} mt-6 grid gap-3 sm:grid-cols-2`}
              >
                {service.features.map((feature, index) => (
                  <div
                    key={feature}
                    className="flex items-start gap-3 rounded-xl border border-navy-100 bg-white p-4 shadow-card"
                    style={{ transitionDelay: `${(index % 2) * 80}ms` }}
                  >
                    <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-electric-100">
                      <Check className="h-4 w-4 text-electric-700" />
                    </div>
                    <span className="text-[15px] font-medium text-navy-700">{feature}</span>
                  </div>
                ))}
              </div>

              {service.slug === 'digital-marketing' && (
                <div className="mt-8 rounded-2xl border border-gold-200 bg-gold-50 p-6">
                  <p className="text-[15px] leading-relaxed text-navy-800">
                    <strong>Important note:</strong> Marketing results depend on market
                    conditions, competition, budget, offer and execution. We do not guarantee
                    specific rankings, leads, sales or ROI. We focus on practical strategies
                    that give your business the best opportunity to grow.
                  </p>
                </div>
              )}

              {service.slug === 'google-business-profile' && (
                <div className="mt-8 rounded-2xl border border-gold-200 bg-gold-50 p-6">
                  <p className="text-[15px] leading-relaxed text-navy-800">
                    <strong>Important note:</strong> We do not promise guaranteed Google
                    rankings. Profile optimization improves your chances of appearing in
                    relevant local searches, but search results depend on many factors
                    including competition and Google's algorithms.
                  </p>
                </div>
              )}

              {service.slug === 'ecommerce-website-development' && (
                <div className="mt-8 rounded-2xl border border-gold-200 bg-gold-50 p-6">
                  <p className="text-[15px] leading-relaxed text-navy-800">
                    <strong>Payment gateway note:</strong> Payment gateway integration is
                    available based on the selected platform and provider. We do not claim
                    a payment gateway is already configured — it will be set up as part of
                    your project based on your chosen provider.
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <div className="card-premium p-7">
                  <h3 className="mb-4 text-lg font-bold text-navy-900">Suitable For</h3>
                  <div className="flex flex-wrap gap-2">
                    {service.suitableFor.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-navy-50 px-3 py-1.5 text-sm font-medium text-navy-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-gradient-to-br from-navy-900 to-electric-950 p-7 text-white shadow-premium">
                  <h3 className="text-lg font-bold text-white">Ready to Get Started?</h3>
                  <p className="mt-2 text-sm text-navy-200">
                    Get a free consultation about {service.shortTitle.toLowerCase()} for your business.
                  </p>
                  <div className="mt-5 space-y-3">
                    <ButtonLink to={service.ctaLink} variant="gold" className="w-full text-sm">
                      {service.cta}
                    </ButtonLink>
                    <a
                      href={contactLinks.phone}
                      className="flex items-center justify-center gap-2 rounded-xl border border-white/20 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                    >
                      <Phone className="h-4 w-4" />
                      {business.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {serviceFaqs[service.slug] && (
        <section className="section-padding bg-navy-50/40">
          <div className="container-px">
            <h2 className="mb-8 text-center text-3xl font-extrabold text-navy-900">
              Frequently Asked Questions
            </h2>
            <FAQAccordion items={serviceFaqs[service.slug]} />
          </div>
        </section>
      )}

      <section className="section-padding">
        <div className="container-px">
          <h2 className="mb-8 text-2xl font-extrabold text-navy-900">
            Explore Other Services
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedServices.map((s) => {
              const RelatedIcon = s.icon;
              return (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className="card-premium group p-6"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-electric-600 transition-colors group-hover:bg-electric-50">
                    <RelatedIcon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-1.5 text-base font-bold text-navy-900 group-hover:text-electric-700">
                    {s.shortTitle}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-electric-600 transition-all group-hover:gap-2">
                    Learn More <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        title={service.cta}
        subtitle={`Let's discuss how ${service.shortTitle} can help your business grow.`}
        primaryCTA={service.cta}
      />
    </>
  );
}

const serviceFaqs: Record<string, { question: string; answer: string }[]> = {
  'website-development': [
    {
      question: 'How long does it take to build a website?',
      answer:
        'The timeline depends on the complexity of the website and the content ready. A simple business website can typically be built in 1-2 weeks, while more complex websites take longer. We provide a clear timeline after understanding your requirements.',
    },
    {
      question: 'Will my website work on mobile phones?',
      answer:
        'Yes. Every website we build is responsive and mobile-first, meaning it is designed to look and work great on smartphones, tablets and desktop computers.',
    },
    {
      question: 'Can I update my website content later?',
      answer:
        'Yes. We can set up your website so you can easily update content yourself, or we can handle updates for you as part of an ongoing support arrangement.',
    },
    {
      question: 'Do you provide hosting and domain setup?',
      answer:
        'We guide you through hosting and domain setup as part of the project. We help you choose reliable, affordable options that suit your business.',
    },
  ],
  'ecommerce-website-development': [
    {
      question: 'Which payment gateway do you use?',
      answer:
        'Payment gateway integration is available based on the selected platform and provider. We help you choose and set up a payment gateway that works for your business and your customers.',
    },
    {
      question: 'Can I manage my products myself?',
      answer:
        'Yes. Your ecommerce store includes a dashboard where you can add, edit and manage products, categories, prices and inventory.',
    },
    {
      question: 'Will my online store work on mobile?',
      answer:
        'Yes. All our ecommerce websites are mobile responsive, providing a smooth shopping experience on smartphones and tablets.',
    },
  ],
  'digital-marketing': [
    {
      question: 'Do you guarantee #1 ranking on Google?',
      answer:
        'No. No legitimate agency can guarantee a specific Google ranking. Search results depend on many factors including competition, content quality, and Google\'s algorithms. We focus on practical strategies that improve your visibility over time.',
    },
    {
      question: 'Can you guarantee leads or sales?',
      answer:
        'No. Marketing results depend on market conditions, competition, budget, offer and execution. We help you make the most of these factors, but we do not make false guarantees.',
    },
    {
      question: 'What marketing services do you offer?',
      answer:
        'We offer SEO, local SEO, Google Business Profile optimization, social media marketing, paid advertising guidance, lead generation strategies, content strategy and landing pages.',
    },
  ],
  'google-business-profile': [
    {
      question: 'Do you guarantee Google rankings?',
      answer:
        'No. We do not promise guaranteed Google rankings. Profile optimization improves your chances of appearing in relevant local searches, but search results depend on many factors including competition and Google\'s algorithms.',
    },
    {
      question: 'Is Google Business Profile free?',
      answer:
        'Yes, creating a Google Business Profile is free. We help you set up, optimize and manage it to get the best results from it.',
    },
    {
      question: 'How long does it take to see results?',
      answer:
        'Your profile can appear on Google relatively quickly after setup and verification. However, improved local search visibility builds over time with consistent optimization and activity.',
    },
  ],
  'whatsapp-business-solutions': [
    {
      question: 'Is WhatsApp Business free?',
      answer:
        'Yes, the WhatsApp Business app is free to download and use. We help you set it up, optimize it and create automation workflows for your business.',
    },
    {
      question: 'Can you set up automated responses?',
      answer:
        'Yes. We set up automated greeting messages, away messages, FAQ responses and more advanced automation workflows depending on your needs.',
    },
  ],
  'business-automation': [
    {
      question: 'What processes can be automated?',
      answer:
        'Lead capture, follow-ups, appointment reminders, inquiry management, internal notifications, form-to-spreadsheet workflows, CRM workflows, WhatsApp workflows and reporting — automation depends on your actual workflow and available integrations.',
    },
    {
      question: 'Do I need special software for automation?',
      answer:
        'It depends on your existing tools and what you want to automate. We work with what you already use where possible and recommend additional tools only when necessary.',
    },
  ],
  'ai-solutions': [
    {
      question: 'What can AI actually do for my business?',
      answer:
        'Practical applications include AI chatbots for customer support, AI content workflows, lead qualification, document processing and automation. We focus on real use cases, not hype.',
    },
    {
      question: 'Do I need to understand AI to use it?',
      answer:
        'No. We handle the setup and configuration. You simply use the tools and enjoy the time savings. We explain everything in plain language.',
    },
  ],
  'branding-design': [
    {
      question: 'What design materials can you create?',
      answer:
        'Logos, visiting cards, posters, banners, brochures, social media creatives, business profile graphics and marketing materials.',
    },
    {
      question: 'Do you provide the source files?',
      answer:
        'Yes, we provide the final designs in the formats you need. We can discuss source file delivery based on your project requirements.',
    },
  ],
  'social-media-management': [
    {
      question: 'Which social media platforms do you manage?',
      answer:
        'We manage platforms relevant to your business — typically Facebook, Instagram, and others based on where your audience is active.',
    },
    {
      question: 'How often do you post?',
      answer:
        'Posting frequency depends on your strategy and package. We create a content plan that suits your business and audience.',
    },
  ],
  'online-ordering-booking': [
    {
      question: 'What types of booking systems do you build?',
      answer:
        'Online ordering for restaurants, appointment booking for salons and clinics, table reservations, service scheduling and more — tailored to your specific business.',
    },
    {
      question: 'Can the booking system send WhatsApp notifications?',
      answer:
        'Yes. We can integrate WhatsApp notifications so you and your customers receive booking confirmations and reminders automatically.',
    },
  ],
};
