import {motion} from 'motion/react';
import {ArrowDownRight, ArrowRight} from 'lucide-react';
import {OVERVIEW_HIGHLIGHTS, PORTFOLIO_PROFILE} from '../data/portfolioData';
import {ResilientImage} from './ResilientImage';

const RIBBON_ITEMS = [
  'Artificial Intelligence',
  'Machine Learning',
  'Python',
  'Web Engineering',
  'Reva University',
  'SQL & Data',
  'Git & GitHub',
];

export function HeroSection() {
  return (
    <section id="home" className="scroll-mt-20 border-b border-[#E2E8F0] bg-[#F8F9FB]">
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-14 lg:px-8 lg:pt-20 lg:pb-20">
        {/* Split-screen Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="text-sm font-medium text-[#2563EB]">
                {PORTFOLIO_PROFILE.program} · {PORTFOLIO_PROFILE.university}
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.35rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#0F172A]">
                Hi, I&apos;m {PORTFOLIO_PROFILE.name}.
                <span className="mt-2 block text-[#334155] font-semibold text-[clamp(1.65rem,2.8vw,2.5rem)] leading-[1.18]">
                  {PORTFOLIO_PROFILE.tagline}
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
                {PORTFOLIO_PROFILE.heroLead}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] transition-colors duration-150 hover:border-[#94A3B8] hover:bg-[#F1F5F9] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>Contact Details</span>
                <ArrowRight className="h-4 w-4 text-[#475569]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Visual Container */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <div className="relative h-72 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white sm:h-88 lg:h-full lg:min-h-[380px]">
              <ResilientImage
                src={PORTFOLIO_PROFILE.heroImage.src}
                alt={PORTFOLIO_PROFILE.heroImage.alt}
                fallbackTitle="Artificial Intelligence & Machine Learning"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Structural Strip Below Hero Split */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-[#E2E8F0] rounded-2xl border border-[#E2E8F0] bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {OVERVIEW_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.label}
              className={`p-5 sm:p-6 ${
                idx === 1 ? 'sm:border-l sm:border-[#E2E8F0] lg:border-l-0' : ''
              } ${
                idx >= 2 ? 'sm:border-t sm:border-[#E2E8F0] lg:border-t-0' : ''
              }`}
            >
              <p className="text-xs font-medium text-[#64748B]">{item.label}</p>
              <p className="mt-1.5 font-display text-base font-semibold tracking-tight text-[#0F172A] tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Ribbon */}
      <div className="overflow-hidden border-t border-[#E2E8F0] bg-white py-3.5">
        <div className="animate-marquee flex w-max items-center gap-8 text-xs font-medium tracking-wide text-[#64748B]">
          {[...RIBBON_ITEMS, ...RIBBON_ITEMS, ...RIBBON_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#CBD5E1]">
                /
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
