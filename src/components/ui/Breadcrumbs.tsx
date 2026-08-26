import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import type { Crumb } from '@/lib/types';

interface BreadcrumbsProps {
  items: Crumb[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-navy-500">
        <li>
          <Link to="/" className="flex items-center gap-1 hover:text-electric-600 transition-colors">
            <Home className="h-4 w-4" />
            <span className="sr-only">Home</span>
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={item.href} className="flex items-center gap-2">
            <ChevronRight className="h-4 w-4 text-navy-300" />
            {index === items.length - 1 ? (
              <span className="font-semibold text-navy-900" aria-current="page">
                {item.label}
              </span>
            ) : (
              <Link to={item.href} className="hover:text-electric-600 transition-colors">
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
