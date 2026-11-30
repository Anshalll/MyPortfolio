import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import AchievementsSection from './components/AchievementsSection';
import ContactSection from './components/ContactSection';
import CyberTerminal from './components/CyberTerminal';
import { ArrowUp } from 'lucide-react';
import { cyberAudio } from './utils/audio';

function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('intel');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);

      const sections = ['intel', 'skills', 'projects', 'certs', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleTerminal = () => {
    setTerminalOpen((prev) => !prev);
  };

  return (
    <div className="relative min-h-screen bg-[#080809] text-[#f4f4f5] selection:bg-[#7f1d1d] selection:text-white">

      {/* Navigation Bar */}
      <Navbar 
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onToggleTerminal={handleToggleTerminal}
      />

      {/* Main Content Sections */}
      <main className="relative z-10 mytext">
        <Hero 
          onOpenTerminal={() => setTerminalOpen(true)}
          onScrollTo={scrollToSection}
        />
        <SkillsSection />
        <ProjectsSection />
        <AchievementsSection />
        <ContactSection />
      </main>

      {/* Interactive Cyber CLI Terminal Modal */}
      <CyberTerminal 
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-40">
        {showBackToTop && (
          <button
            onClick={() => {
              cyberAudio.playBeep(700, 0.04);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            title="Scroll to top"
            className="p-3 rounded-full bg-[#18181b] border border-[#7f1d1d] text-[#f87171] shadow-[0_0_24px_rgba(239,68,68,0.2)] cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

      </div>

    </div>
  );
}

export default App;