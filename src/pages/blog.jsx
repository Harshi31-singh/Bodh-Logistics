import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock } from 'lucide-react';
import Seo from '@/components/site/Seo';
import PageHero from '@/components/site/PageHero';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';
import CtaSection from '@/components/home/CtaSection';
import { BLOG_POSTS } from '@/lib/blog';
import { IMAGES } from '@/lib/blog/site';

const formatDate = (value) =>
  new Date(value).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

export default function Blog() {
  return (
    <>
      <Seo
        title="Guides: Shopping, Sourcing and Shipping from India to Bhutan | Bodh Logistics"
        description="Practical guides for buying from Indian websites, sourcing from Indian factories, importing wholesale and shipping from India to Bhutan — written by the team that handles the work."
        path="/blog"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Guides', path: '/blog' },
        ]}
        jsonLd={{
          '@type': 'Blog',
          name: 'Bodh Logistics guides',
          description:
            'Guides on shopping from India, sourcing from Indian factories and shipping to Bhutan.',
          blogPost: BLOG_POSTS.map((post) => ({
            '@type': 'BlogPosting',
            headline: post.title,
            url: `https://bodh-logisticscom.base44.app/blog/${post.slug}`,
            datePublished: post.date,
          })),
        }}
      />

      <PageHero
        breadcrumb="Guides"
        eyebrow="Bodh Logistics guides"
        title="Shopping, sourcing and shipping from India — explained."
        description="Practical guides for Bhutanese customers and businesses: how ordering from Indian websites actually works, how factory sourcing is compared, and what decides the cost of moving cargo into Bhutan."
        image={IMAGES.warehouse}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-bodh">
          <SectionHeading
            eyebrow="All guides"
            title="Start with the question you are actually asking."
            description="Each guide covers one topic end to end, with the detail that usually goes missing between an enquiry and a quotation."
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {BLOG_POSTS.map((post, index) => (
              <Reveal key={post.slug} delay={index * 0.05}>
                <Link
                  to={`/blog/${post.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-brand-navy/10 bg-brand-grey p-6 transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-[0_28px_60px_-40px_rgba(16,43,78,0.45)] sm:p-7"
                >
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-brand-light px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-brand-deep">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1.5 font-body text-[11.5px] text-brand-ink/45">
                      <Clock className="h-3 w-3" />
                      {post.readMins} min read
                    </span>
                  </div>
                  <h2 className="mt-4 font-heading text-[18px] font-semibold leading-snug text-brand-navy sm:text-xl">
                    {post.title}
                  </h2>
                  <p className="mt-2.5 flex-1 text-[13px] leading-relaxed text-brand-ink/60">
                    {post.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-ink/40">
                      {formatDate(post.date)}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-body text-[12.5px] font-bold text-brand-royal">
                      Read
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}