import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Ship, ShoppingBag, Factory, ChevronDown } from 'lucide-react';
import { IMAGES, SERVICE_PHRASES } from '@/lib/blog/site';

const HEADLINE = ['India', 'to', 'the', 'World.', 'Simplified.'];

const NODES = [
  { icon: ShoppingBag, label: 'Shop from India', to: '/services/shop-from-india' },
  { icon: Factory, label: 'Factory Sourcing', to: '/services/factory-sourcing' },
  { icon: Ship, label: 'International Logistics', to: '/services/international-logistics' },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const [phrase, setPhrase] = useState(0);

  useEffect(() => {
    if (reduce) return undefined;
    const timer = setInterval(() => {
      setPhrase((current) => (current + 1) % SERVICE_PHRASES.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [reduce]);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.09, delayChildren: 0.15 } },
  };

  const word = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: '0.5em', filter: 'blur(8px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-brand-navy pb-10 pt-28 text-white sm:pb-14">
      <motion.div
        className="absolute inset-0 -z-10"
        initial={reduce ? { scale: 1 } : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={IMAGES.hero}
          alt="Container terminal at dusk with stacked shipping containers and cranes"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-navy via-brand-navy/85 to-brand-navy/35" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-navy via-transparent to-brand-navy/70" />
      <div className="pointer-events-none absolute inset-0 -z-10 hairline-grid opacity-70" />

      <div className="container-bodh relative">
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-7 flex items-center gap-3"
        >
          <span className="flex h-1.5 w-1.5 items-center justify-center rounded-full bg-brand-orange" />
          <p className="label-mono text-white/60">
            India <span className="mx-2 text-brand-orange">→</span> Global
          </p>
          <span className="hidden h-px w-16 bg-white/20 sm:block" />
          <p className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-white/35 sm:block">
            Commerce · Sourcing · Freight
          </p>
        </motion.div>

        <motion.h1
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-4xl text-balance font-display text-[clamp(2.6rem,7.6vw,5.2rem)] font-bold leading-[0.98] tracking-[-0.03em]"
        >
          {HEADLINE.map((item, index) => (
            <motion.span
              key={item}
              variants={word}
              className={`mr-[0.28em] inline-block ${
                item === 'Simplified.' ? 'text-brand-orange' : 'text-white'
              }`}
            >
              {item}
            </motion.span>
          ))}
        </motion.h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="max-w-xl text-[15px] leading-relaxed text-white/70 sm:text-base">
              Your trusted connection to Indian products, manufacturers, and international
              logistics. Purchase, source, and ship through one integrated platform.
            </p>

            <div className="mt-5 flex h-7 items-center overflow-hidden font-heading text-sm font-medium text-white/45 sm:text-base">
              <span className="mr-2 hidden text-white/25 sm:inline">Now:</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={phrase}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -14 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className="text-white"
                >
                  {SERVICE_PHRASES[phrase]}
                </motion.span>
              </AnimatePresence>
            </div>

            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-3.5 font-body text-sm font-bold text-brand-navy transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-16px_rgba(242,140,56,0.95)]"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/get-quote"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 font-body text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Get a Quote
              </Link>
              <Link
                to="/track-shipment"
                className="inline-flex items-center gap-2 px-2 py-3.5 font-body text-sm font-semibold text-white/70 transition-colors hover:text-white"
              >
                Track Shipment
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.65 }}
            className="grid gap-px overflow-hidden rounded-2xl border border-white/12 bg-white/5 backdrop-blur-md sm:grid-cols-3 lg:grid-cols-1"
          >
            {NODES.map(({ icon: Icon, label, to }) => (
              <Link
                key={to}
                to={to}
                className="group flex items-center gap-3 px-5 py-4 transition-colors hover:bg-white/10"
              >
                <Icon className="h-4 w-4 text-brand-orange" />
                <span className="font-heading text-[13px] font-medium text-white/85">{label}</span>
                <ArrowRight className="ml-auto h-3.5 w-3.5 -translate-x-1 text-white/25 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
              </Link>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="container-bodh relative mt-12 hidden items-center justify-between border-t border-white/10 pt-5 sm:flex">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/35">
          One account · Three services · Full visibility
        </p>
        <a
          href="#services"
          className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/35 transition-colors hover:text-white/70"
        >
          Scroll
          <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}