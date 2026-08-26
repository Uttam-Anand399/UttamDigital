import { useState } from 'react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { BlogCard } from '@/components/ui/BlogCard';
import { CTASection } from '@/components/sections/CTASection';
import { useSEO } from '@/hooks/useSEO';
import { blogPosts, blogCategories } from '@/data/blog';
import type { Crumb } from '@/lib/types';

const crumbs: Crumb[] = [{ label: 'Blog', href: '/blog' }];

export function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  useSEO({
    title: 'Blog — Uttam Digital | Digital Growth Tips for Businesses',
    description:
      'Practical articles on digital marketing, website development, local SEO, Google Business Profile, ecommerce, AI automation and business growth.',
    canonicalPath: '/blog',
  });

  const categories = ['All', ...blogCategories];
  const filteredPosts =
    activeCategory === 'All'
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory);

  return (
    <>
      <div className="border-b border-navy-50 bg-navy-50/30">
        <div className="container-px py-10">
          <Breadcrumbs items={crumbs} />
          <span className="mb-3 inline-block text-sm font-bold uppercase tracking-wider text-electric-600">
            Blog
          </span>
          <h1 className="text-4xl font-extrabold text-navy-900 sm:text-5xl">
            Insights & Articles
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-navy-600">
            Practical, useful articles to help your business understand and navigate the
            digital world — written for real businesses, not just tech experts.
          </p>
        </div>
      </div>

      <section className="section-padding">
        <div className="container-px">
          <div className="mb-10 flex flex-wrap gap-2">
            {categories.map((category) => (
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
            {filteredPosts.map((post, index) => (
              <BlogCard key={post.slug} post={post} index={index} />
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-lg text-navy-500">
                No articles in this category yet. Check back soon!
              </p>
            </div>
          )}
        </div>
      </section>

      <CTASection
        title="Need Help With Your Digital Presence?"
        subtitle="Reading is a great start. Taking action is even better. Let's talk about your business."
        primaryCTA="Get Free Consultation"
      />
    </>
  );
}
