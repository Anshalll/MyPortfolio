import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

const Hero = ({ onOpenTerminal, onScrollTo }) => (
  <section id="intel" className="relative min-h-[78vh] flex items-center px-4 sm:px-6 py-16 sm:py-20 bg-[radial-gradient(ellipse_at_15%_20%,rgba(127,29,29,0.32),transparent_42%),linear-gradient(135deg,#16090b_0%,#09090b_58%,#080809_100%)] mytext">
    <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-12 items-center">
      <div>
        <p className="text-sm font-semibold text-[#f87171] mb-4">Cybersecurity &amp; Full-Stack Development</p>
        <h1 className="text-4xl sm:text-6xl font-bold text-white leading-[1.05] max-w-3xl">
          I build secure systems and practical security tools.
        </h1>
        <p className="mt-6 text-lg text-[#a1a1aa] leading-relaxed max-w-2xl">
          Anshal is a cybersecurity practitioner focused on penetration testing, web application security,
          and AI-powered security products.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={() => onScrollTo('projects')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-[#991b1b] to-[#ef4444] text-white font-semibold text-sm hover:from-[#b91c1c] hover:to-[#f87171] transition-all shadow-[0_8px_24px_rgba(185,28,28,0.28)]"
          >
            View projects <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={onOpenTerminal}
            className="px-5 py-3 rounded-lg border border-[#3f3f46] bg-[#18181b] text-[#e4e4e7] font-semibold text-sm hover:border-[#b91c1c] transition-colors"
          >
            Open terminal
          </button>
        </div>

        <div className="mt-10 grid grid-cols-3 max-w-xl gap-3">
          <div className="border-l-2 border-[#b91c1c] pl-4">
            <div className="text-xl font-bold text-white">Top 2%</div>
            <div className="text-xs text-[#a1a1aa] mt-1">TryHackMe</div>
          </div>
          <div className="border-l-2 border-[#b91c1c] pl-4">
            <div className="text-xl font-bold text-white">201</div>
            <div className="text-xs text-[#a1a1aa] mt-1">Rooms completed</div>
          </div>
          <div className="border-l-2 border-[#b91c1c] pl-4">
            <div className="text-xl font-bold text-white">3</div>
            <div className="text-xs text-[#a1a1aa] mt-1">Featured projects</div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[340px]">
        <div className="rounded-2xl border border-[#3f2023] bg-gradient-to-br from-[#1a1113] via-[#111114] to-[#09090b] p-3 shadow-[0_16px_50px_rgba(127,29,29,0.2)]">
          <img
            src="/profile.png"
            alt="Anshal"
            className="w-full aspect-[4/5] object-cover rounded-xl"
          />
          <div className="px-2 pb-2 pt-4">
            <div className="font-bold text-white">Anshal</div>
            <div className="mt-1 flex items-center gap-1.5 text-sm text-[#a1a1aa]">
              <MapPin className="w-3.5 h-3.5" /> Available for opportunities
            </div>
            <div className="mt-4 flex gap-2">
              <a href="https://github.com/Anshalll" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg border border-[#3f3f46] text-[#a1a1aa] hover:text-[#f87171]" aria-label="GitHub">
                <GithubIcon className="w-4 h-4" />
              </a>
              <a href="https://www.linkedin.com/in/anshal-kumar-007563296" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg border border-[#3f3f46] text-[#a1a1aa] hover:text-[#f87171]" aria-label="LinkedIn">
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
