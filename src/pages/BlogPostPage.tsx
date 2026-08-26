import { useParams, Navigate, Link } from 'react-router-dom';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { BlogCard } from '@/components/ui/BlogCard';
import { CTASection } from '@/components/sections/CTASection';
import { useSEO } from '@/hooks/useSEO';
import { getPost, getRelatedPosts, blogPosts } from '@/data/blog';
import { business } from '@/data/business';
import { formatDate } from '@/lib/format';
import { CalendarDays, Clock, ArrowLeft, ArrowRight } from 'lucide-react';
import type { Crumb } from '@/lib/types';

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPost(slug) : undefined;

  useSEO({
    title: post ? `${post.title} — Uttam Digital Blog` : 'Article — Uttam Digital',
    description: post?.excerpt ?? '',
    canonicalPath: `/blog/${slug}`,
    jsonLd: post
      ? {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          author: { '@type': 'Organization', name: business.name },
          publisher: { '@type': 'Organization', name: business.name },
          url: `${business.website}/blog/${post.slug}`,
        }
      : undefined,
  });

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const crumbs: Crumb[] = [
    { label: 'Blog', href: '/blog' },
    { label: post.title.slice(0, 40) + (post.title.length > 40 ? '...' : ''), href: `/blog/${post.slug}` },
  ];

  const relatedPosts = getRelatedPosts(post.slug);
  const currentIndex = blogPosts.findIndex((p) => p.slug === post.slug);
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  return (
    <>
      <div className="border-b border-navy-50 bg-navy-50/30">
        <div className="container-px py-10">
          <Breadcrumbs items={crumbs} />
          <span className="mb-4 inline-block rounded-full bg-electric-100 px-3 py-1 text-sm font-bold text-electric-700">
            {post.category}
          </span>
          <h1 className="text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-navy-500">
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" />
              {formatDate(post.date)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {post.readingTime}
            </span>
            <span className="text-navy-400">By Uttam Digital</span>
          </div>
        </div>
      </div>

      <article className="section-padding">
        <div className="container-px">
          <div className="mx-auto max-w-3xl">
            <div className="rounded-2xl bg-gradient-to-br from-navy-800 to-electric-950 p-12 text-center">
              <p className="text-xl font-semibold text-white/50">{post.title}</p>
            </div>

            <div className="mt-10 space-y-6">
              <p className="text-xl font-semibold leading-relaxed text-navy-900">
                {post.excerpt}
              </p>
              {post.content.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[17px] leading-[1.8] text-navy-700"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-12 border-t border-navy-100 pt-8">
              <p className="text-sm text-navy-500">
                This article is for informational purposes only and reflects the views of
                Uttam Digital at the time of writing. Results and approaches may vary based
                on your specific business and market conditions.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-between">
              {prevPost ? (
                <Link
                  to={`/blog/${prevPost.slug}`}
                  className="group flex items-center gap-3 rounded-xl border border-navy-100 p-4 transition-colors hover:border-electric-200 hover:bg-electric-50/40"
                >
                  <ArrowLeft className="h-5 w-5 text-electric-600 transition-transform group-hover:-translate-x-1" />
                  <div>
                    <p className="text-xs text-navy-500">Previous</p>
                    <p className="text-sm font-semibold text-navy-900">{prevPost.title}</p>
                  </div>
                </Link>
              ) : (
                <div />
              )}
              {nextPost ? (
                <Link
                  to={`/blog/${nextPost.slug}`}
                  className="group flex items-center justify-end gap-3 rounded-xl border border-navy-100 p-4 text-right transition-colors hover:border-electric-200 hover:bg-electric-50/40"
                >
                  <div>
                    <p className="text-xs text-navy-500">Next</p>
                    <p className="text-sm font-semibold text-navy-900">{nextPost.title}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-electric-600 transition-transform group-hover:translate-x-1" />
                </Link>
              ) : (
                <div />
              )}
            </div>
          </div>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="section-padding bg-navy-50/40">
          <div className="container-px">
            <h2 className="mb-8 text-2xl font-extrabold text-navy-900">
              Related Articles
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((p, index) => (
                <BlogCard key={p.slug} post={p} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        title="Ready to Put These Ideas Into Action?"
        subtitle="We can help you apply these insights to your business. Get in touch for a free consultation."
      />
    </>
  );
}
