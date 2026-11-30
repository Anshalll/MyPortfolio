import React, { useState } from 'react';
import { Terminal, Shield, Menu, X } from 'lucide-react';
import { cyberAudio } from '../utils/audio';

const Navbar = ({ activeSection, onNavigate, onToggleTerminal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'intel', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certs', label: 'Achievements' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id) => {
    cyberAudio.playBeep(900, 0.04);
    if (id === 'terminal') {
      onToggleTerminal();
    } else {
      onNavigate(id);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#27272a] bg-[#09090b]/90 backdrop-blur-md">
      {/* Main Navbar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo / Prompt */}
        <div 
          onClick={() => handleNavClick('intel')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#7f1d1d] to-[#1c0b0d] border border-[#7f1d1d] flex items-center justify-center">
            <Shield className="w-5 h-5 text-[#f87171]" />
          </div>
          <div>
            <div className="font-heading text-base font-bold text-white">
              Anshal
            </div>
            <div className="text-xs text-[#a1a1aa]">
              Cybersecurity & Development
            </div>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`px-3 py-1.5 text-xs font-mono rounded transition-all duration-200 cursor-pointer ${
                activeSection === item.id
                  ? 'text-[#f87171]'
                  : 'text-[#a1a1aa] hover:text-[#f87171]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center space-x-2.5">
          {/* Terminal Launcher */}
          <button
            onClick={() => {
              cyberAudio.playBeep(1100, 0.08);
              onToggleTerminal();
            }}
            className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-lg bg-gradient-to-r from-[#991b1b] to-[#ef4444] hover:from-[#b91c1c] hover:to-[#f87171] text-white text-xs font-semibold transition-colors shadow-[0_0_18px_rgba(239,68,68,0.2)]"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>CLI_TERMINAL</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded border border-[#3f2023] text-[#a1a1aa] hover:text-[#f87171]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#27272a] bg-[#111114] px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="w-full text-left px-4 py-2.5 rounded font-mono text-sm text-[#a1a1aa] hover:text-[#f87171] hover:bg-[#1b1113] flex items-center justify-between border border-transparent hover:border-[#7f1d1d]"
            >
              <span>{item.label}</span>
              <span className="text-xs text-[#f87171]">&gt;</span>
            </button>
          ))}
          <div className="pt-2">
            <button
              onClick={() => {
                onToggleTerminal();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 rounded bg-gradient-to-r from-[#991b1b] to-[#ef4444] text-white font-mono text-sm font-bold flex items-center justify-center gap-2"
            >
              <Terminal className="w-4 h-4" />
              LAUNCH INTERACTIVE TERMINAL
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
