import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Clock } from 'lucide-react';
import Seo from '@/components/site/Seo';
import Reveal from '@/components/site/Reveal';
import QuestionList from '@/components/site/QuestionList';
import CtaSection from '@/components/home/CtaSection';
import { getPost, relatedPosts } from '@/lib/blog';
import { IMAGES } from '@/lib/blog/site';

const formatDate = (value) =>
  new Date(value).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' });

function Block({ block }) {
  if (block.type === 'h2') {
    return (
      <h2 className="mt-10 font-heading text-[22px] font-semibold leading-snug text-brand-navy sm:text-2xl">
        {block.text}
      </h2>
    );
  }
  if (block.type === 'h3') {
    return (
      <h3 className="mt-7 font-heading text-[17px] font-semibold text-brand-navy">{block.text}</h3>
    );
  }
  if (block.type === 'ul') {
    return (
      <ul className="mt-4 space-y-2">
        {block.items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-brand-ink/75">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" />
            {item}
          </li>
        ))}
      </ul>
    );
  }
  if (block.type === 'quote') {
    return (
      <blockquote className="mt-6 border-l-2 border-brand-orange pl-5 font-heading text-[16px] leading-relaxed text-brand-navy">
        {block.text}
      </blockquote>
    );
  }
  return <p className="mt-4 text-[14.5px] leading-[1.75] text-brand-ink/75">{block.text}</p>;
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);

  useEffect(() => {
    if (post) return undefined;
    const meta = document.createElement('meta');
    meta.setAttribute('name', 'prerender-status-code');
    meta.setAttribute('content', '404');
    document.head.appendChild(meta);
    return () => meta.remove();
  }, [post]);

  if (!post) {
    return (
      <section className="bg-white pb-20 pt-40">
        <div className="container-bodh max-w-xl text-center">
          <p className="label-mono text-brand-royal">Guide not found</p>
          <h1 className="mt-4 font-heading text-3xl font-semibold text-brand-navy">
            We have not published this guide yet.
          </h1>
          <p className="mt-4 font-body text-[14px] leading-relaxed text-brand-ink/70">
            The guide you are looking for does not exist. Browse the published guides or send us the
            question you were trying to answer.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            <Link
              to="/blog"
              className="rounded-full bg-brand-orange px-5 py-3 font-body text-[13px] font-bold text-white hover:bg-brand-deep"
            >
              All guides
            </Link>
            <Link
              to="/raise-request"
              className="rounded-full border border-brand-navy/15 px-5 py-3 font-body text-[13px] font-semibold text-brand-navy hover:border-brand-orange/50"
            >
              Raise a request
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const related = relatedPosts(post.slug);

  return (
    <>
      <Seo
        title={`${post.title} | Bodh Logistics`}
        description={post.description}
        path={`/blog/${post.slug}`}
        type="article"
        image={IMAGES.warehouse}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Guides', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
        jsonLd={{
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          articleSection: post.category,
          author: { '@type': 'Organization', name: 'Bodh Logistics' },
          publisher: { '@type': 'Organization', name: 'Bodh Logistics' },
          mainEntityOfPage: `https://bodh-logisticscom.base44.app/blog/${post.slug}`,
        }}
      />

      <article>
        <header className="relative isolate overflow-hidden bg-brand-navy pb-16 pt-32 text-white sm:pb-20 sm:pt-40">
          <div className="pointer-events-none absolute inset-0 -z-10 hairline-grid opacity-60" />
          <div className="container-bodh relative max-w-4xl">
            <p className="mb-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-white/35">
              <Link to="/" className="hover:text-white/70">
                Home
              </Link>
              <span>/</span>
              <Link to="/blog" className="hover:text-white/70">
                Guides
              </Link>
            </p>

            <p className="label-mono text-brand-orange">{post.category}</p>
            <h1 className="mt-5 max-w-3xl text-balance text-[clamp(1.9rem,4.4vw,3rem)] font-bold leading-[1.06] tracking-[-0.025em]">
              {post.title}
            </h1>
            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/65 sm:text-base">
              {post.intro}
            </p>
            <div className="mt-7 flex items-center gap-4 font-body text-[12px] text-white/45">
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {post.readMins} min read
              </span>
              <span>{formatDate(post.date)}</span>
            </div>
          </div>
        </header>

        <div className="bg-white py-16 sm:py-20">
          <div className="container-bodh max-w-3xl">
            {post.blocks.map((block, index) => (
              <Block key={`${block.type}-${index}`} block={block} />
            ))}

            {post.faqs ? (
              <div className="mt-14">
                <h2 className="font-heading text-[22px] font-semibold text-brand-navy">
                  Questions about this guide
                </h2>
                <div className="mt-5">
                  <QuestionList items={post.faqs} />
                </div>
              </div>
            ) : null}

            <div className="mt-14 rounded-2xl border border-brand-navy/10 bg-brand-grey p-6 sm:p-8">
              <h2 className="font-heading text-xl font-semibold text-brand-navy">
                Need this handled for your consignment?
              </h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-brand-ink/65">
                Send the product links or the cargo details and we will come back with a written
                quotation before anything is purchased or booked.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  to="/raise-request"
                  className="rounded-full bg-brand-orange px-5 py-3 font-body text-[13px] font-bold text-white hover:bg-brand-deep"
                >
                  Raise a request
                </Link>
                <Link
                  to="/shopping-from-india-to-bhutan"
                  className="rounded-full border border-brand-navy/15 bg-white px-5 py-3 font-body text-[13px] font-semibold text-brand-navy hover:border-brand-orange/50"
                >
                  Shopping from India to Bhutan
                </Link>
              </div>
            </div>

            <Link
              to="/blog"
              className="mt-10 inline-flex items-center gap-2 font-body text-[13px] font-bold text-brand-navy"
            >
              <ArrowLeft className="h-4 w-4" />
              All guides
            </Link>
          </div>
        </div>

        <section className="bg-brand-grey py-16 sm:py-20">
          <div className="container-bodh">
            <h2 className="font-heading text-2xl font-semibold text-brand-navy">Related guides</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <Reveal key={item.slug} delay={index * 0.05}>
                  <Link
                    to={`/blog/${item.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-brand-navy/10 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_26px_60px_-40px_rgba(16,43,78,0.4)]"
                  >
                    <p className="label-mono text-brand-royal">{item.category}</p>
                    <h3 className="mt-3 font-heading text-[15px] font-semibold leading-snug text-brand-navy">
                      {item.title}
                    </h3>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-body text-[12.5px] font-bold text-brand-royal">
                      Read
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </article>

      <CtaSection />
    </>
  );
}