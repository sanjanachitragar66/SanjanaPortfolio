
import {useState} from 'react';
import {CheckCircle2, Download, Eye, FileText, X} from 'lucide-react';
import {
  EDUCATION_DETAILS,
  PORTFOLIO_PROFILE,
  PROJECTS_DATA,
  SKILLS_DATA,
} from '../data/portfolioData';

interface ResumeSectionProps {
  isModalOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
}

export function ResumeSection({
  isModalOpen,
  onOpenModal,
  onCloseModal,
}: ResumeSectionProps) {
  const [downloadNotice, setDownloadNotice] = useState(false);

  const handleDownloadPlaceholder = () => {
    const content = [
      `${PORTFOLIO_PROFILE.name.toUpperCase()} — RESUME PLACEHOLDER`,
      '==================================================',
      '',
      'NOTE: This is a placeholder resume document. Replace with final PDF when ready.',
      '',
      'EDUCATION',
      `${EDUCATION_DETAILS.degree} in ${EDUCATION_DETAILS.specialization}`,
      `${EDUCATION_DETAILS.institution}`,
      '',
      'TECHNICAL SKILLS',
      SKILLS_DATA.map((skill) => `- ${skill.name}`).join('\n'),
      '',
      'PROJECTS',
      PROJECTS_DATA.map(
        (project) =>
          `- ${project.title}: ${project.description} (GitHub: ${project.githubPlaceholderUrl})`,
      ).join('\n'),
      '',
      'CONTACT (PLACEHOLDERS)',
      '- Email: email@placeholder.com',
      '- GitHub: github.com/sanjana-placeholder',
      '- LinkedIn: linkedin.com/in/sanjana-placeholder',
    ].join('\n');

    const blob = new Blob([content], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Sanjana_Resume_Placeholder.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadNotice(true);
    window.setTimeout(() => setDownloadNotice(false), 4000);
  };

  return (
    <section id="resume" className="scroll-mt-24 border-b border-[#E8DCCB] bg-[#F7F1E8]">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-8 rounded-2xl border border-[#E8DCCB] bg-[#FDFBF7] p-8 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#8B6246]">05. Resume</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#3B2A20] sm:text-3xl">
              Curriculum Vitae &amp; Academic Overview
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#6F5B4B] sm:text-base">
              A placeholder resume preview is currently available while the final PDF document is being prepared. You can inspect the structured overview or download the placeholder summary below.
            </p>

            {downloadNotice && (
              <div
                role="status"
                className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#56805A]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  Placeholder resume file downloaded (Sanjana_Resume_Placeholder.txt).
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenModal}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#8B6246] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#6F4E37] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B6246]"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>View Resume</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPlaceholder}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#D8C8B5] bg-[#FDFBF7] px-5 py-3 text-sm font-semibold text-[#3B2A20] transition-colors duration-150 hover:border-[#A98467] hover:bg-[#EFE4D6] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B6246]"
            >
              <Download className="h-4 w-4 text-[#6F4E37]" aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>
      </div>

      {/* Resume Preview Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B2A20]/55 p-4 backdrop-blur-xs"
          onClick={onCloseModal}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E8DCCB] bg-[#FDFBF7] p-6 shadow-xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E8DCCB] pb-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E8DCCB] bg-[#F7F1E8] text-[#8B6246]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#8B6246]">
                    Resume Placeholder Preview
                  </p>
                  <h3
                    id="resume-modal-title"
                    className="mt-0.5 font-display text-2xl font-bold tracking-tight text-[#3B2A20]"
                  >
                    {PORTFOLIO_PROFILE.name}
                  </h3>
                  <p className="text-sm text-[#6F5B4B]">
                    {PORTFOLIO_PROFILE.program} · {PORTFOLIO_PROFILE.university}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onCloseModal}
                aria-label="Close resume preview"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E8DCCB] text-[#6F5B4B] transition-colors hover:bg-[#EFE4D6] hover:text-[#3B2A20] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 rounded-xl border border-[#E8DCCB] bg-[#F7F1E8] p-4 text-xs leading-relaxed text-[#6F5B4B]">
              This preview reflects your confirmed academic details, technical skills, and project titles. Connect your final PDF resume file when ready.
            </div>

            <div className="mt-6 space-y-6 text-sm">
              <div>
                <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-[#8A7766]">
                  Education
                </h4>
                <p className="mt-2 font-semibold text-[#3B2A20]">
                  {EDUCATION_DETAILS.degree} — {EDUCATION_DETAILS.specialization}
                </p>
                <p className="text-[#6F5B4B]">{EDUCATION_DETAILS.institution}</p>
              </div>

              <div className="border-t border-[#E8DCCB] pt-5">
                <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-[#8A7766]">
                  Technical Skills
                </h4>
                <p className="mt-2 text-[#6F4E37]">
                  {SKILLS_DATA.map((skill) => skill.name).join(' · ')}
                </p>
              </div>

              <div className="border-t border-[#E8DCCB] pt-5">
                <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-[#8A7766]">
                  Projects
                </h4>
                <div className="mt-3 space-y-3">
                  {PROJECTS_DATA.map((project) => (
                    <div key={project.id}>
                      <p className="font-semibold text-[#3B2A20]">{project.title}</p>
                      <p className="mt-0.5 text-[#6F5B4B]">{project.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[#E8DCCB] pt-5">
              <button
                type="button"
                onClick={onCloseModal}
                className="min-h-10 rounded-lg border border-[#D8C8B5] bg-[#FDFBF7] px-4 py-2 text-xs font-semibold text-[#3B2A20] transition-colors hover:bg-[#EFE4D6] cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleDownloadPlaceholder}
                className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#8B6246] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#6F4E37] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Placeholder</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
