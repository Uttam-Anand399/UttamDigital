import { Briefcase, Wallet, Clock, Headphones } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const trustItems = [
  {
    icon: Briefcase,
    title: 'Professional Solutions',
    description: 'Built with modern technology and professional standards.',
  },
  {
    icon: Wallet,
    title: 'Affordable for Growing Businesses',
    description: 'Solutions priced for startups and local businesses.',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description: 'Clear timelines and reliable project completion.',
  },
  {
    icon: Headphones,
    title: 'Ongoing Support',
    description: 'Support that continues after your project is delivered.',
  },
];

export function TrustStrip() {
  const { ref, visible } = useReveal();

  return (
    <section className="border-b border-navy-50 bg-white py-12 sm:py-14">
      <div className="container-px">
        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''} grid gap-5 sm:grid-cols-2 lg:grid-cols-4`}
        >
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col items-center rounded-2xl border border-navy-50 bg-navy-50/30 p-6 text-center transition-all hover:border-electric-100 hover:bg-electric-50/40 hover:shadow-card"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-electric-500 to-electric-700 text-white shadow-lg shadow-electric-600/20">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-1.5 text-base font-bold text-navy-900">{item.title}</h3>
                <p className="text-sm leading-relaxed text-navy-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
