import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ContactForm } from '@/components/ContactForm';
import { useSEO } from '@/hooks/useSEO';
import { useReveal } from '@/hooks/useReveal';
import { business, contactLinks } from '@/data/business';
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react';
import type { Crumb } from '@/lib/types';

const crumbs: Crumb[] = [{ label: 'Contact', href: '/contact' }];

export function ContactPage() {
  useSEO({
    title: "Contact Us — Uttam Digital | Let's Build Your Digital Presence",
    description:
      'Contact Uttam Digital for website development, ecommerce, digital marketing, automation and AI solutions. Based in Bettiah, Bihar — serving businesses across India.',
    canonicalPath: '/contact',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact Uttam Digital',
      url: `${business.website}/contact`,
    },
  });

  const { ref, visible } = useReveal();

  return (
    <>
      <div className="border-b border-navy-50 bg-navy-50/30">
        <div className="container-px py-10">
          <Breadcrumbs items={crumbs} />
          <span className="mb-3 inline-block text-sm font-bold uppercase tracking-wider text-electric-600">
            Contact
          </span>
          <h1 className="text-4xl font-extrabold text-navy-900 sm:text-5xl">
            Let's Build Your Digital Presence
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-navy-600">
            Tell us about your business and what you need. We will get back to you with
            the right digital solution.
          </p>
        </div>
      </div>

      <section className="section-padding">
        <div className="container-px">
          <div className="grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <div
                ref={ref}
                className={`reveal ${visible ? 'is-visible' : ''} space-y-5`}
              >
                <ContactInfoCard
                  icon={Phone}
                  title="Phone"
                  value={business.phone}
                  href={contactLinks.phone}
                />
                <ContactInfoCard
                  icon={MessageCircle}
                  title="WhatsApp"
                  value={business.phone}
                  href={contactLinks.whatsapp}
                  external
                />
                <ContactInfoCard
                  icon={Mail}
                  title="Email"
                  value={business.email}
                  href={contactLinks.email}
                />
                <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 text-electric-600">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-navy-900">Address</h3>
                  </div>
                  <p className="text-[15px] leading-relaxed text-navy-600">
                    {business.address.line1},<br />
                    {business.address.line2},<br />
                    {business.address.line3}
                  </p>
                </div>
                <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 text-electric-600">
                      <Clock className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-navy-900">Service Hours</h3>
                  </div>
                  <p className="text-[15px] leading-relaxed text-navy-600">
                    Monday — Saturday<br />
                    9:00 AM — 7:00 PM IST
                  </p>
                </div>

                <a
                  href={contactLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full"
                >
                  <MessageCircle className="h-5 w-5" />
                  Chat With Us
                </a>
              </div>
            </div>

            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy-50/40">
        <div className="container-px">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
              Find Us on the Map
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-navy-600">
              {business.address.full}
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-navy-100 shadow-card">
            <iframe
              title="Uttam Digital location map"
              src="https://www.google.com/maps?q=Bettiah,West+Champaran,Bihar+845438&output=embed"
              width="100%"
              height="400"
              loading="lazy"
              style={{ border: 0 }}
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="mt-3 text-center text-xs text-navy-400">
            Map shows the Bettiah area. Contact us for exact directions if needed.
          </p>
        </div>
      </section>
    </>
  );
}

function ContactInfoCard({
  icon: Icon,
  title,
  value,
  href,
  external = false,
}: {
  icon: typeof Phone;
  title: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="group flex items-center gap-4 rounded-2xl border border-navy-100 bg-white p-6 shadow-card transition-all hover:border-electric-200 hover:shadow-card-hover"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-electric-500 to-electric-700 text-white shadow-lg shadow-electric-600/20 transition-transform group-hover:scale-110">
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <p className="text-sm font-semibold text-navy-500">{title}</p>
        <p className="text-base font-bold text-navy-900">{value}</p>
      </div>
    </a>
  );
}
