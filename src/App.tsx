import {useEffect, useState} from 'react';
import {MotionConfig} from 'motion/react';
import {AboutEducationSection} from './components/AboutEducationSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {ProjectsSection} from './components/ProjectsSection';
import {ResumeSection} from './components/ResumeSection';
import {SkillsSection} from './components/SkillsSection';

export default function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setResumeModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenResume = () => {
    const resumeSection = document.getElementById('resume');
    if (resumeSection) {
      resumeSection.scrollIntoView({behavior: 'smooth'});
    }
    setResumeModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F1E8] text-[#3B2A20]">
        <Navbar onOpenResume={handleOpenResume} />
        <main>
          <HeroSection />
          <AboutEducationSection />
          <SkillsSection />
          <ProjectsSection />
          <ResumeSection
            isModalOpen={resumeModalOpen}
            onOpenModal={() => setResumeModalOpen(true)}
            onCloseModal={() => setResumeModalOpen(false)}
          />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
