import {motion} from 'motion/react';
import {GraduationCap} from 'lucide-react';
import {EDUCATION_DETAILS, PORTFOLIO_PROFILE} from '../data/portfolioData';

export function AboutEducationSection() {
  return (
    <section className="border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* About Me */}
          <motion.div
            id="about"
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
            className="scroll-mt-24 lg:col-span-7"
          >
            <p className="text-sm font-medium text-[#2563EB]">01. About Me</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              An engineering student curious about technology and intelligent systems.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#475569]">
              {PORTFOLIO_PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            id="education"
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="scroll-mt-24 lg:col-span-5"
          >
            <p className="text-sm font-medium text-[#2563EB]">02. Education</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Academic Foundation
            </h2>

            <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-[#F8F9FB] p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#64748B]">
                    Undergraduate Degree · Engineering
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#0F172A]">
                    {EDUCATION_DETAILS.degree}
                  </h3>
                  <p className="mt-1 text-base font-semibold text-[#2563EB]">
                    {EDUCATION_DETAILS.specialization}
                  </p>
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#2563EB]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>

              <div className="mt-5 border-t border-[#E2E8F0] pt-5">
                <p className="text-sm font-semibold text-[#0F172A]">
                  {EDUCATION_DETAILS.institution}
                </p>

                <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
                  {EDUCATION_DETAILS.focusAreas.map((area) => (
                    <li key={area} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#94A3B8]"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
