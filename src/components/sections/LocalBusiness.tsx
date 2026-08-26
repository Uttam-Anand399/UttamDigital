import { ButtonLink } from '@/components/ui/ButtonLink';
import { MapPin, Globe, MessageCircle, Share2, ShoppingCart, CalendarCheck, TrendingUp } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const highlights = [
  { icon: MapPin, label: 'Google Business Profile' },
  { icon: Globe, label: 'Website' },
  { icon: MessageCircle, label: 'WhatsApp' },
  { icon: Share2, label: 'Social Media' },
  { icon: ShoppingCart, label: 'Online Ordering' },
  { icon: CalendarCheck, label: 'Booking' },
  { icon: TrendingUp, label: 'Digital Marketing' },
];

export function LocalBusiness() {
  const { ref, visible } = useReveal();

  return (
    <section className="section-padding bg-white">
      <div className="container-px">
        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''} grid items-center gap-12 lg:grid-cols-2`}
        >
          <div>
            <span className="mb-3 inline-block text-sm font-bold uppercase tracking-wider text-electric-600">
              For Local Businesses
            </span>
            <h2 className="text-3xl font-extrabold text-navy-900 sm:text-4xl lg:text-5xl">
              Take Your Local Business Online
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-navy-600">
              Your customers are already searching online. Uttam Digital helps local
              businesses create a professional digital presence so customers can discover,
              trust and contact them more easily.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-navy-500">
              Whether you run a shop, restaurant, salon, clinic, coaching institute or
              any business in Bettiah, West Champaran or anywhere in India — we help you
              go digital the right way.
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-full border border-navy-100 bg-navy-50/50 px-4 py-2 text-sm font-semibold text-navy-700 transition-colors hover:border-electric-200 hover:bg-electric-50"
                  >
                    <Icon className="h-4 w-4 text-electric-600" />
                    {item.label}
                  </span>
                );
              })}
            </div>

            <div className="mt-8">
              <ButtonLink to="/contact" variant="primary">
                Make My Business Digital
              </ButtonLink>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-electric-950 p-8 shadow-premium">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
                  <MapPin className="mb-3 h-7 w-7 text-gold-400" />
                  <h3 className="text-sm font-bold text-white">Local Visibility</h3>
                  <p className="mt-1 text-xs text-navy-300">
                    Get found by customers searching in Bettiah and nearby areas.
                  </p>
                </div>
                <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
                  <Globe className="mb-3 h-7 w-7 text-electric-400" />
                  <h3 className="text-sm font-bold text-white">Professional Website</h3>
                  <p className="mt-1 text-xs text-navy-300">
                    A website that builds trust and works on every device.
                  </p>
                </div>
                <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
                  <MessageCircle className="mb-3 h-7 w-7 text-[#25D366]" />
                  <h3 className="text-sm font-bold text-white">WhatsApp Ready</h3>
                  <p className="mt-1 text-xs text-navy-300">
                    Let customers reach you on the app they already use.
                  </p>
                </div>
                <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
                  <TrendingUp className="mb-3 h-7 w-7 text-gold-400" />
                  <h3 className="text-sm font-bold text-white">Growth Ready</h3>
                  <p className="mt-1 text-xs text-navy-300">
                    Marketing and SEO foundations built in from the start.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
