
import {PORTFOLIO_PROFILE} from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-[#E8DCCB] bg-[#EFE4D6]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-[#3B2A20]">
            {PORTFOLIO_PROFILE.name}
          </p>
          <p className="text-xs text-[#6F5B4B]">
            {PORTFOLIO_PROFILE.program} · {PORTFOLIO_PROFILE.university}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#6F4E37]"
        >
          <a href="#home" className="transition-colors hover:text-[#3B2A20]">
            Home
          </a>
          <a href="#about" className="transition-colors hover:text-[#3B2A20]">
            About
          </a>
          <a href="#education" className="transition-colors hover:text-[#3B2A20]">
            Education
          </a>
          <a href="#skills" className="transition-colors hover:text-[#3B2A20]">
            Skills
          </a>
          <a href="#projects" className="transition-colors hover:text-[#3B2A20]">
            Projects
          </a>
          <a href="#resume" className="transition-colors hover:text-[#3B2A20]">
            Resume
          </a>
          <a href="#contact" className="transition-colors hover:text-[#3B2A20]">
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
