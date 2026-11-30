import React from 'react';
import { Shield, Code2, Wrench } from 'lucide-react';

const groups = [
  {
    icon: Shield,
    title: 'Security',
    text: 'Web application testing, OWASP Top 10, vulnerability assessment, network security, and penetration testing.',
    items: ['Burp Suite', 'Nmap', 'Wireshark', 'Nessus', 'XSS', 'SQL injection']
  },
  {
    icon: Code2,
    title: 'Development',
    text: 'Full-stack software engineering across backend services, modern web interfaces, and AI-powered applications.',
    items: ['Python', 'C++', 'JavaScript', 'Flask', 'React', 'Next.js', 'Django', 'SQL']
  },
  {
    icon: Wrench,
    title: 'Cloud & Tools',
    text: 'Cloud infrastructure and practical tooling for security automation, monitoring, and application deployment.',
    items: ['AWS', 'AWS Bedrock', 'Ollama', 'MySQL', 'Git', 'Linux']
  }
];

const SkillsSection = () => (
  <section id="skills" className="py-20 px-4 sm:px-6 border-t border-[#27272a] bg-gradient-to-b from-[#101012] to-[#09090b]">
    <div className="max-w-6xl mx-auto">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold text-[#f87171]">Skills</p>
        <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">What I work with</h2>
      </div>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
        {groups.map(({ icon: Icon, title, text, items }) => (
          <article key={title} className="rounded-xl border border-[#3f272a] bg-gradient-to-br from-[#191416] to-[#101012] p-6 shadow-[0_12px_30px_rgba(0,0,0,0.2)]">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#7f1d1d] to-[#2b1114] flex items-center justify-center">
              <Icon className="w-5 h-5 text-[#fca5a5]" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-white">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-[#a1a1aa]">{text}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {items.map((item) => (
                <span key={item} className="px-2.5 py-1 rounded-md bg-[#211518] text-xs text-[#fca5a5] border border-[#492329]">
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
