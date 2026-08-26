import { Target, Cpu, MessageSquareText, PiggyBank, HeartHandshake, Layers } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useReveal } from '@/hooks/useReveal';

const features = [
  {
    icon: Target,
    title: 'Business-Focused Approach',
    description: 'We start with your business goals, not just technology. Every solution is built around what your business actually needs.',
  },
  {
    icon: Cpu,
    title: 'Modern Technology',
    description: 'We use current, reliable tools and platforms so your digital presence is fast, secure and built to last.',
  },
  {
    icon: MessageSquareText,
    title: 'Transparent Communication',
    description: 'Clear timelines, honest updates and no confusing jargon. You always know what is happening with your project.',
  },
  {
    icon: PiggyBank,
    title: 'Affordable Solutions',
    description: 'Professional quality priced for local businesses, startups and growing companies — not just big budgets.',
  },
  {
    icon: HeartHandshake,
    title: 'Long-Term Support',
    description: 'We do not disappear after delivery. Ongoing support keeps your digital presence running smoothly.',
  },
  {
    icon: Layers,
    title: 'One Digital Partner',
    description: 'Websites, marketing, automation, AI, branding — one partner for all your digital needs instead of juggling multiple vendors.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-white">
      <div className="container-px">
        <SectionHeading
          eyebrow="Why Us"
          title="Why Choose Uttam Digital?"
          subtitle="We are not just service providers — we are your digital growth partner."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <FeatureCard
                key={feature.title}
                icon={Icon}
                title={feature.title}
                description={feature.description}
                index={index}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
  index,
}: {
  icon: typeof Target;
  title: string;
  description: string;
  index: number;
}) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} card-premium p-7`}
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
    >
      <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 text-navy-900 shadow-lg shadow-gold-500/20">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mb-2.5 text-lg font-bold text-navy-900">{title}</h3>
      <p className="text-[15px] leading-relaxed text-navy-600">{description}</p>
    </div>
  );
}
