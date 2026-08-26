import { SectionHeading } from '@/components/ui/SectionHeading';
import { useReveal } from '@/hooks/useReveal';

const steps = [
  {
    number: '01',
    title: 'Understand',
    description: 'We understand your business, goals and requirements.',
  },
  {
    number: '02',
    title: 'Plan',
    description: 'We create the right digital strategy and solution.',
  },
  {
    number: '03',
    title: 'Build',
    description: 'We design and develop your digital solution.',
  },
  {
    number: '04',
    title: 'Grow',
    description: 'We help you maintain, optimize and improve your digital presence.',
  },
];

export function HowItWorks() {
  return (
    <section className="section-padding bg-navy-950">
      <div className="container-px">
        <SectionHeading
          eyebrow="Process"
          title="How It Works"
          subtitle="A clear, simple process from first conversation to ongoing growth."
          light
        />

        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-electric-500/30 to-transparent lg:block" />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <StepCard
                key={step.number}
                number={step.number}
                title={step.title}
                description={step.description}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StepCard({
  number,
  title,
  description,
  index,
}: {
  number: string;
  title: string;
  description: string;
  index: number;
}) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} relative text-center`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-electric-500 to-electric-700 text-2xl font-extrabold text-white shadow-xl shadow-electric-600/30">
        {number}
      </div>
      <h3 className="mb-2.5 text-xl font-bold text-white">{title}</h3>
      <p className="text-[15px] leading-relaxed text-navy-300">{description}</p>
    </div>
  );
}
