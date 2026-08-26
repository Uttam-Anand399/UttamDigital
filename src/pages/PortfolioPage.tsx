import { useState } from 'react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PortfolioCard } from '@/components/ui/PortfolioCard';
import { CTASection } from '@/components/sections/CTASection';
import { useSEO } from '@/hooks/useSEO';
import { portfolioItems, portfolioCategories } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';
import { Info } from 'lucide-react';
import type { Crumb } from '@/lib/types';

const crumbs: Crumb[] = [{ label: 'Portfolio', href: '/portfolio' }];

export function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const { ref, visible } = useReveal();

  useSEO({
    title: 'Portfolio — Uttam Digital | Concept Projects & Demo Work',
    description:
      'Explore concept and demo projects by Uttam Digital including websites, ecommerce, branding, social media, marketing, automation and AI solutions.',
    canonicalPath: '/portfolio',
  });

  const filteredItems =
    activeCategory === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <>
      <div className="border-b border-navy-50 bg-navy-50/30">
        <div className="container-px py-10">
          <Breadcrumbs items={crumbs} />
          <span className="mb-3 inline-block text-sm font-bold uppercase tracking-wider text-electric-600">
            Portfolio
          </span>
          <h1 className="text-4xl font-extrabold text-navy-900 sm:text-5xl">
            Our Work & Concepts
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-navy-600">
            A collection of concept and demo projects showcasing the type of work Uttam
            Digital can build for your business.
          </p>
        </div>
      </div>

      <section className="section-padding">
        <div className="container-px">
          <div
            ref={ref}
            className={`reveal ${visible ? 'is-visible' : ''} mb-8 flex items-start gap-3 rounded-2xl border border-electric-100 bg-electric-50/60 p-5`}
          >
            <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-electric-600" />
            <p className="text-sm leading-relaxed text-navy-700">
              The projects below are labeled as <strong>Concept Projects</strong> — they
              demonstrate the type and quality of work we can deliver. As we complete real
              client projects, genuine portfolio items will be added here.
            </p>
          </div>

          <div className="mb-10 flex flex-wrap gap-2">
            {portfolioCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  activeCategory === category
                    ? 'bg-electric-600 text-white shadow-lg shadow-electric-600/20'
                    : 'bg-navy-50 text-navy-700 hover:bg-navy-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, index) => (
              <PortfolioCard key={item.slug} item={item} index={index} />
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-16">
              <p className="text-lg text-navy-500">
                No projects in this category yet. Check back soon!
              </p>
            </div>
          )}
        </div>
      </section>

      <CTASection
        title="Want a Project Like These?"
        subtitle="We can build something similar — or completely custom — for your business. Let's discuss your idea."
        primaryCTA="Start My Project"
      />
    </>
  );
}
