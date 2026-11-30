import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './BrandIcons';

const projects = [
  {
    title: 'Casper',
    subtitle: 'Automated penetration testing',
    description: 'An AI-assisted penetration testing agent that combines LLM reasoning with security tools for reconnaissance, assessment, and reporting.',
    stack: ['Python', 'Flask', 'React', 'AWS Bedrock', 'MySQL'],
    url: 'https://github.com/Anshalll/ai_auto_pentesting'
  },
  {
    title: 'SysTraceAI',
    subtitle: 'Endpoint security intelligence',
    description: 'A monitoring platform that analyzes processes, services, network activity, and resource usage to surface unusual endpoint behavior.',
    stack: ['Python', 'Flask', 'React', 'AWS', 'MySQL'],
    url: 'https://github.com/Anshalll/SysTrace-AI'
  },
  {
    title: 'NeuroDesk',
    subtitle: 'AI-powered learning platform',
    description: 'A cohort-based learning platform for paid skill programmes, lectures, assignments, quizzes, and instructor-led sessions.',
    stack: ['Python', 'Flask', 'AWS', 'MySQL', 'React'],
    url: 'https://github.com/Anshalll/neurodesk'
  }
];

const ProjectsSection = () => (
  <section id="projects" className="py-20 px-4 sm:px-6 border-t border-[#27272a] bg-[#09090b]">
    <div className="max-w-6xl mx-auto">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold text-[#f87171]">Projects</p>
        <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">Selected work</h2>
      </div>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
        {projects.map((project) => (
          <article key={project.title} className="flex flex-col rounded-xl border border-[#3f272a] bg-gradient-to-br from-[#191416] via-[#111114] to-[#0d0d0f] p-6 shadow-[0_12px_30px_rgba(0,0,0,0.22)]">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#f87171]">{project.subtitle}</p>
            <h3 className="mt-3 text-xl font-bold text-white">{project.title}</h3>
            <p className="mt-3 text-sm leading-6 text-[#a1a1aa] flex-1">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span key={item} className="rounded-md bg-[#211518] px-2 py-1 text-xs text-[#fca5a5]">{item}</span>
              ))}
            </div>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 pt-5 border-t border-[#332326] inline-flex items-center justify-between text-sm font-semibold text-[#f87171]"
            >
              <span className="inline-flex items-center gap-2"><GithubIcon className="w-4 h-4" /> View repository</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
