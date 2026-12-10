
import {useState} from 'react';
import {motion} from 'motion/react';
import {SKILLS_DATA, type SkillCategory} from '../data/portfolioData';

const FILTER_TABS: {id: SkillCategory; label: string}[] = [
  {id: 'all', label: 'All Skills'},
  {id: 'ai-data', label: 'AI & Data'},
  {id: 'web', label: 'Web'},
  {id: 'tools', label: 'Version Control'},
];

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');

  const visibleSkills =
    activeCategory === 'all'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="scroll-mt-24 border-b border-[#E8DCCB] bg-[#F7F1E8]">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-[#8B6246]">03. Technical Skills</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#3B2A20] sm:text-3xl">
              Languages, web technologies, and AI foundations.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter technical skills"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E8DCCB] bg-[#FDFBF7] p-1 self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`min-h-10 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B6246] ${
                    isActive
                      ? 'bg-[#8B6246] text-white'
                      : 'text-[#6F5B4B] hover:bg-[#EFE4D6] hover:text-[#3B2A20]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((skill, index) => (
            <motion.article
              key={skill.id}
              initial={{opacity: 0, y: 12}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-40px'}}
              transition={{
                duration: 0.3,
                delay: index * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-2xl border border-[#E8DCCB] bg-[#FDFBF7] p-6 transition-colors duration-150 hover:border-[#C7A98D]"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-medium text-[#8A7766] tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-xs font-medium text-[#8A7766]">
                    {skill.categoryLabel}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#3B2A20]">
                  {skill.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6F5B4B]">
                  {skill.summary}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
