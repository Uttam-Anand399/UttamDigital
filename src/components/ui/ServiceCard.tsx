import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Service } from '@/data/services';
import { useReveal } from '@/hooks/useReveal';

interface ServiceCardProps {
  service: Pick<Service, 'slug' | 'title' | 'shortDescription' | 'icon'>;
  index?: number;
}

export function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const { ref, visible } = useReveal();
  const Icon = service.icon;

  return (
    <Link
      ref={ref as unknown as React.Ref<HTMLAnchorElement>}
      to={`/services/${service.slug}`}
      className={`reveal ${visible ? 'is-visible' : ''} card-premium group flex flex-col p-7`}
      style={{ transitionDelay: `${(index % 4) * 80}ms` }}
    >
      <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-electric-500 to-electric-700 text-white shadow-lg shadow-electric-600/20 transition-transform duration-300 group-hover:scale-110">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="mb-2 text-xl font-bold text-navy-900 transition-colors group-hover:text-electric-700">
        {service.title}
      </h3>
      <p className="mb-6 flex-1 text-[15px] leading-relaxed text-navy-600">
        {service.shortDescription}
      </p>
      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-electric-600 transition-all group-hover:gap-3">
        Learn More
        <ArrowRight className="h-4 w-4" />
      </span>
    </Link>
  );
}
