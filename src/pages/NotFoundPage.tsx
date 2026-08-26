import { ButtonLink } from '@/components/ui/ButtonLink';
import { useSEO } from '@/hooks/useSEO';
import { Home, MessageCircle } from 'lucide-react';

export function NotFoundPage() {
  useSEO({
    title: 'Page Not Found — Uttam Digital',
    description: "The page you're looking for doesn't exist or may have been moved.",
    canonicalPath: '/404',
  });

  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-navy-50/30 py-20">
      <div className="container-px">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-8xl font-extrabold text-electric-600 sm:text-9xl">404</p>
          <h1 className="mt-6 text-3xl font-extrabold text-navy-900 sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-navy-600">
            The page you're looking for doesn't exist or may have been moved.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink to="/" variant="primary">
              <Home className="h-5 w-5" />
              Back to Home
            </ButtonLink>
            <ButtonLink to="/contact" variant="secondary">
              <MessageCircle className="h-5 w-5" />
              Contact Uttam Digital
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
