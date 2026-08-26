import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { serviceList } from '@/data/services';
import { useReveal } from '@/hooks/useReveal';

export function ServicesSection() {
  const { ref, visible } = useReveal();

  return (
    <section className="section-padding bg-navy-50/40">
      <div className="container-px">
        <SectionHeading
          eyebrow="What We Do"
          title="Our Digital Solutions"
          subtitle="Everything your business needs to build, manage and grow its digital presence."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {serviceList.map((service, index) => (
            <ServiceCard key={service.slug} service={service} index={index} />
          ))}
        </div>

        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''} mt-12 text-center`}
        >
          <Link to="/services" className="btn-primary">
            View All Services
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
