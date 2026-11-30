import React from 'react';
import { Award, CheckCircle2 } from 'lucide-react';

const certificates = [
  ['Jr. Penetration Tester', 'TryHackMe', 'October 2026'],
  ['Pre Security', 'TryHackMe', 'October 2026'],
  ['Cyber Job Simulation', 'Deloitte Australia / Forage', 'June 2026']
];

const AchievementsSection = () => (
  <section id="certs" className="py-20 px-4 sm:px-6 border-t border-[#27272a] bg-gradient-to-b from-[#101012] to-[#09090b] mytext">
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10">
        <div>
          <p className="text-sm font-semibold text-[#f87171]">Achievements</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">Experience &amp; credentials</h2>
          <p className="mt-4 text-[#a1a1aa] leading-7">
            Ranked in the top 2% on TryHackMe and consistently practicing web application security, network assessment, and penetration testing.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#3f272a] bg-gradient-to-br from-[#241316] to-[#111114] p-5">
            <div className="text-3xl font-bold text-[#f87171]">#38,740</div>
            <div className="mt-1 text-sm text-[#a1a1aa]">Global ranking</div>
          </div>
          <div className="rounded-xl border border-[#3f272a] bg-gradient-to-br from-[#241316] to-[#111114] p-5">
            <div className="text-3xl font-bold text-[#f87171]">201</div>
            <div className="mt-1 text-sm text-[#a1a1aa]">Rooms solved</div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
        {certificates.map(([title, issuer, date]) => (
          <article key={title} className="rounded-xl border border-[#3f272a] bg-gradient-to-br from-[#191416] to-[#101012] p-5">
            <div className="flex items-start justify-between">
              <Award className="w-5 h-5 text-[#f87171]" />
              <CheckCircle2 className="w-4 h-4 text-[#f87171]" />
            </div>
            <h3 className="mt-5 font-bold text-white">{title}</h3>
            <p className="mt-1 text-sm text-[#a1a1aa]">{issuer}</p>
            <p className="mt-4 text-xs text-[#71717a]">{date}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default AchievementsSection;
