import {PORTFOLIO_PROFILE} from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-[#E2E8F0] bg-[#F8F9FB]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-[#0F172A]">
            {PORTFOLIO_PROFILE.name}
          </p>
          <p className="text-xs text-[#64748B]">
            {PORTFOLIO_PROFILE.program} · {PORTFOLIO_PROFILE.university}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#475569]">
          <a href="#home" className="transition-colors hover:text-[#0F172A]">
            Home
          </a>
          <a href="#about" className="transition-colors hover:text-[#0F172A]">
            About
          </a>
          <a href="#education" className="transition-colors hover:text-[#0F172A]">
            Education
          </a>
          <a href="#skills" className="transition-colors hover:text-[#0F172A]">
            Skills
          </a>
          <a href="#projects" className="transition-colors hover:text-[#0F172A]">
            Projects
          </a>
          <a href="#resume" className="transition-colors hover:text-[#0F172A]">
            Resume
          </a>
          <a href="#contact" className="transition-colors hover:text-[#0F172A]">
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
