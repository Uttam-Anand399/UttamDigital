import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { PortfolioItem } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

interface PortfolioCardProps {
  item: PortfolioItem;
  index?: number;
}

export function PortfolioCard({ item, index = 0 }: PortfolioCardProps) {
  const { ref, visible } = useReveal();

  const typeLabel = item.type === 'demo' ? 'Demo Project' : 'Concept Project';
  const typeColor = item.type === 'demo' ? 'bg-gold-100 text-gold-800' : 'bg-electric-50 text-electric-700';

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} card-premium group flex flex-col overflow-hidden`}
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
    >
      <div className="relative flex h-48 items-center justify-center bg-gradient-to-br from-navy-800 via-navy-900 to-electric-950">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
        }} />
        <span className="text-3xl font-extrabold text-white/30 group-hover:text-white/50 transition-colors">
          {item.category}
        </span>
        <span className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-bold ${typeColor}`}>
          {typeLabel}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-2 text-lg font-bold text-navy-900 transition-colors group-hover:text-electric-700">
          {item.title}
        </h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-navy-600">
          {item.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-navy-50 px-2.5 py-1 text-xs font-medium text-navy-600"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
