import {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {ArrowUpRight, Check, Copy, ExternalLink, FolderGit2, X} from 'lucide-react';
import {PROJECTS_DATA, type ProjectItem} from '../data/portfolioData';
import {ResilientImage} from './ResilientImage';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [githubNoticeProject, setGithubNoticeProject] = useState<ProjectItem | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
        setGithubNoticeProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleCopyPlaceholderUrl = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      setCopiedUrl(false);
    }
  };

  return (
    <section id="projects" className="scroll-mt-24 border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#2563EB]">04. Projects</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
            Selected academic and foundational builds.
          </h2>
          <p className="mt-3 text-base text-[#475569]">
            Repository links below are currently placeholders and will be updated with direct GitHub URLs.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PROJECTS_DATA.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-50px'}}
              transition={{
                duration: 0.4,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8F9FB]"
            >
              <div className="aspect-4/3 w-full overflow-hidden border-b border-[#E2E8F0] bg-white">
                <ResilientImage
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  className="h-full w-full object-cover transition-transform duration-300 ease-out hover:scale-[1.02]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#64748B]">
                    <span className="font-mono tabular-nums text-[#2563EB]">
                      {project.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.subtitle}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#0F172A]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                    {project.description}
                  </p>

                  {/* Clean unboxed technology list */}
                  <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#334155]">
                    {project.stack.map((tech, techIndex) => (
                      <span key={tech} className="inline-flex items-center gap-2.5">
                        <span>{tech}</span>
                        {techIndex < project.stack.length - 1 && (
                          <span aria-hidden="true" className="text-[#CBD5E1]">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#E2E8F0] pt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#0F172A] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#1E293B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <span>Project Details</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setCopiedUrl(false);
                      setGithubNoticeProject(project);
                    }}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F172A] transition-colors duration-150 hover:border-[#94A3B8] hover:bg-[#F1F5F9] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <FolderGit2 className="h-4 w-4 text-[#475569]" aria-hidden="true" />
                    <span>GitHub (Placeholder)</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/55 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#2563EB]">
                  Project {selectedProject.index} · {selectedProject.subtitle}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0F172A]"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 aspect-4/3 w-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8F9FB]">
              <ResilientImage
                src={selectedProject.imageSrc}
                alt={selectedProject.imageAlt}
                fallbackTitle={selectedProject.title}
                className="h-full w-full object-cover"
              />
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#475569] sm:text-base">
              {selectedProject.extendedDetails}
            </p>

            <div className="mt-6 border-t border-[#E2E8F0] pt-5">
              <p className="text-xs font-semibold text-[#0F172A]">Focus Areas</p>
              <ul className="mt-3 space-y-2 text-sm text-[#475569]">
                {selectedProject.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-5">
              <p className="font-mono text-xs text-[#64748B]">
                {selectedProject.stack.join(' · ')}
              </p>

              <button
                type="button"
                onClick={() => {
                  const target = selectedProject;
                  setSelectedProject(null);
                  setCopiedUrl(false);
                  setGithubNoticeProject(target);
                }}
                className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View GitHub Placeholder</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* GitHub Placeholder Modal */}
      {githubNoticeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="github-placeholder-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/55 p-4 backdrop-blur-xs"
          onClick={() => setGithubNoticeProject(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#2563EB]">
                  GitHub Link Placeholder
                </p>
                <h3
                  id="github-placeholder-title"
                  className="mt-1 font-display text-xl font-bold tracking-tight text-[#0F172A]"
                >
                  {githubNoticeProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setGithubNoticeProject(null)}
                aria-label="Close GitHub placeholder dialog"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#475569] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              This repository link is currently a placeholder. Once your project is hosted on GitHub, replace the link in the portfolio data with your live repository URL.
            </p>

            <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8F9FB] px-3.5 py-2.5">
              <code className="truncate font-mono text-xs text-[#334155]">
                {githubNoticeProject.githubPlaceholderUrl}
              </code>
              <button
                type="button"
                onClick={() =>
                  handleCopyPlaceholderUrl(githubNoticeProject.githubPlaceholderUrl)
                }
                className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9] cursor-pointer"
              >
                {copiedUrl ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#475569]" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
