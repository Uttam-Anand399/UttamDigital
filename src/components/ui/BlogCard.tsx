import { Link } from 'react-router-dom';
import { CalendarDays, Clock, ArrowRight } from 'lucide-react';
import type { BlogPost } from '@/data/blog';
import { formatDate } from '@/lib/format';
import { useReveal } from '@/hooks/useReveal';

interface BlogCardProps {
  post: BlogPost;
  index?: number;
}

export function BlogCard({ post, index = 0 }: BlogCardProps) {
  const { ref, visible } = useReveal();

  return (
    <Link
      ref={ref as unknown as React.Ref<HTMLAnchorElement>}
      to={`/blog/${post.slug}`}
      className={`reveal ${visible ? 'is-visible' : ''} card-premium group flex flex-col overflow-hidden`}
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
    >
      <div className="relative flex h-40 items-center justify-center bg-gradient-to-br from-navy-700 to-electric-800">
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-navy-900">
          {post.category}
        </span>
        <span className="text-2xl font-bold text-white/40 px-4 text-center">
          {post.title.slice(0, 60)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-2 text-lg font-bold leading-snug text-navy-900 transition-colors group-hover:text-electric-700">
          {post.title}
        </h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-navy-600">
          {post.excerpt}
        </p>
        <div className="flex items-center gap-4 text-xs text-navy-500">
          <span className="flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5" />
            {formatDate(post.date)}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {post.readingTime}
          </span>
        </div>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-electric-600 transition-all group-hover:gap-3">
          Read More
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
