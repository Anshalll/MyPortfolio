import React from 'react';
import { Mail, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

const ContactSection = () => (
  <section id="contact" className="py-20 px-4 sm:px-6 border-t border-[#27272a] bg-[radial-gradient(ellipse_at_90%_10%,rgba(127,29,29,0.24),transparent_38%),linear-gradient(140deg,#111012_0%,#09090b_65%)]">
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-sm font-semibold text-[#f87171]">Contact</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">Let’s work together</h2>
          <p className="mt-4 max-w-xl text-[#a1a1aa] leading-7">
            Open to penetration testing work, security research, vulnerability assessments, and full-stack development opportunities.
          </p>
        </div>
        <div className="space-y-3">
          <a href="mailto:anshalkumar900@gmail.com" className="flex items-center justify-between rounded-xl border border-[#3f272a] bg-gradient-to-r from-[#191416] to-[#111114] px-5 py-4 text-sm text-[#e4e4e7] hover:border-[#b91c1c]">
            <span className="flex items-center gap-3"><Mail className="w-4 h-4 text-[#f87171]" /> Mail me</span>
            <ArrowUpRight className="w-4 h-4 text-[#a1a1aa]" />
          </a>
          <a href="https://github.com/Anshalll" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl border border-[#3f272a] bg-gradient-to-r from-[#191416] to-[#111114] px-5 py-4 text-sm text-[#e4e4e7] hover:border-[#b91c1c]">
            <span className="flex items-center gap-3"><GithubIcon className="w-4 h-4 text-[#f87171]" /> Github</span>
            <ArrowUpRight className="w-4 h-4 text-[#a1a1aa]" />
          </a>
          <a href="https://www.linkedin.com/in/anshal-kumar-007563296" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl border border-[#3f272a] bg-gradient-to-r from-[#191416] to-[#111114] px-5 py-4 text-sm text-[#e4e4e7] hover:border-[#b91c1c]">
            <span className="flex items-center gap-3"><LinkedinIcon className="w-4 h-4 text-[#f87171]" /> LinkedIn</span>
            <ArrowUpRight className="w-4 h-4 text-[#a1a1aa]" />
          </a>
        </div>
      </div>
      <footer className="mt-16 pt-6 border-t border-[#332326] text-sm text-[#71717a]">
        © {new Date().getFullYear()} Anshal
      </footer>
    </div>
  </section>
);

export default ContactSection;
