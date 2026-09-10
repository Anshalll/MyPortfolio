import React, { useEffect, useState } from "react";
import BinaryRain from "@/components/BinaryRain";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Terminal,
  ShieldAlert,
  Lock,
  Server,
  ChevronRight,
  ExternalLink,
  Code,
  Crosshair,
  Wifi,
  Database,
  Award,
  Mail,
  Download,
  Cloud,
  Linkedin,
} from "lucide-react";
import {
  SiGithub,
  SiTryhackme,
  SiPython,
  SiReact,
  SiMongodb,
  SiRedis,
  SiMysql,
  SiJavascript,
} from "react-icons/si";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut", staggerChildren: 0.2 },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden font-sans">
      <BinaryRain />
      <div className="scanline" />
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary transform origin-left z-50 shadow-[0_0_10px_var(--primary)]"
        style={{ scaleX }}
      />
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-background/80 backdrop-blur-md border-b border-white/5 py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="font-mono text-primary font-bold text-xl tracking-tighter flex items-center gap-2">
            <Terminal className="w-5 h-5" />
            <span>root@portfolio:~#</span>
          </div>
          <div className="hidden md:flex gap-6 font-mono text-sm">
            <a
              href="#about"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              ./about.sh
            </a>
            <a
              href="#projects"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              ./projects.sh
            </a>
            <a
              href="#skills"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              ./skills.sh
            </a>
            <a
              href="#contact"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              ./contact.sh
            </a>
          </div>
        </div>
      </nav>
      <main className="container mx-auto px-6 pt-32 pb-24 space-y-32 font-semibold">
        {/* Hero Section */}
        <motion.section
          id="about"
          className="min-h-[70vh] flex flex-col justify-center"
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
        >
          <div className="max-w-3xl z-1 space-y-6">
            <motion.div
              variants={childVariants}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-sm"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              System Online. Access Granted.
            </motion.div>

            <motion.h1
              variants={childVariants}
              className="text-5xl md:text-7xl font-bold font-mono tracking-tight !text-white"
              style={{ color: "#ffffff" }}
            >
              Anshal Kumar
            </motion.h1>

            <motion.h2
              variants={childVariants}
              className="text-2xl md:text-3xl !text-white font-mono font-semibold"
              style={{ color: "#ffffff", textShadow: "0 0 10px rgba(255, 255, 255, 0.16)" }}
            >
              <span className="text-primary">{">"}</span> Cybersecurity Student
              | Penetration Tester | AI Security Researcher
            </motion.h2>

            <motion.p
              variants={childVariants}
              className="text-lg text-muted-foreground/80 leading-relaxed max-w-2xl border-l-2 border-primary/30 pl-4"
            >
              Specializing in web application penetration testing, AI-powered
              security tools, and network security.
            </motion.p>

            <motion.div
              variants={childVariants}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Button
                size="lg"
                className="font-mono bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() =>
                  document
                    .getElementById("projects")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                data-testid="button-view-projects"
              >
                <Crosshair className="mr-2 h-4 w-4" /> View Projects
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="font-mono border-primary/30 hover:bg-primary/10"
                data-testid="button-download-cv"
              >
                <Download className="mr-2 h-4 w-4" /> Download CV
              </Button>
            </motion.div>
          </div>
        </motion.section>

        {/* Projects Section */}
        <motion.section
          id="projects"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
          className="space-y-12 z-2"
        >
          <div className="space-y-2">
            <h3 className="text-3xl font-mono flex items-center gap-3 bg-[color:var(--elevate-1)] font-bold">
              <ShieldAlert className="text-primary" />
              <span className="text-muted-foreground">01.</span> Executing
              Payloads
            </h3>
            <p className="text-muted-foreground font-mono">
              Recent projects & research.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ProjectCard
              title="Intruds"
              subtitle="AI-Powered Intrusion Detection System"
              period="March 20–25"
              description="Designed and developed an AI-driven Intrusion Detection System capable of identifying malicious network activity in real time using machine learning and deep learning techniques. Analyzes network traffic patterns and detects anomalies associated with cyber attacks such as DDoS, brute-force attempts, and unauthorized access."
              tags={[
                "Machine Learning",
                "Deep Learning",
                "Network Security",
                "Python",
              ]}
              icon={<ShieldAlert className="h-6 w-6" />}
              index={1}
            />
            <ProjectCard
              title="NetCS"
              subtitle="AI-Based Network Traffic Classification System"
              period="March 25–30"
              description="Developed an AI-based network traffic classification system to automatically identify and categorize network activity into classes such as normal traffic, DDoS attacks, botnet activity, and data exfiltration. Leverages machine learning algorithms to analyze packet-level and flow-level features for intelligent traffic monitoring and threat detection."
              tags={["ML", "Traffic Analysis", "DDoS Detection", "Python"]}
              icon={<Wifi className="h-6 w-6" />}
              index={2}
            />
            <ProjectCard
              title="Penav"
              subtitle="Autonomous Vulnerability Scanner (AI Pentester)"
              period="April 12–25"
              description="Designed and developed an autonomous AI-driven vulnerability scanning system capable of identifying and analyzing security weaknesses in web applications without manual intervention. Simulates real-world penetration testing techniques by crawling web applications, mapping endpoints, and intelligently generating attack payloads."
              tags={["AI", "Web App Security", "Pentesting", "Python"]}
              icon={<Code className="h-6 w-6" />}
              index={3}
            />
          </div>
        </motion.section>

        {/* Skills & Certs Section */}
        <motion.section
          id="skills"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
          className="space-y-12 z-2"
        >
          <div className=" space-y-2">
            <h3 className="text-3xl font-mono font-bold flex items-center gap-3">
              <Server className="text-primary" />
              <span className="text-muted-foreground">02.</span> Arsenal &
              Certifications
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div variants={childVariants} className="space-y-6">
              <Card className="bg-card/50 border-white/5 backdrop-blur-sm overflow-hidden relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardHeader>
                  <CardTitle className="font-mono text-xl">
                    Technical Arsenal
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <SkillGroup
                    title="Security Skills"
                    skills={[
                      "Web App Pentesting",
                      "Network Security",
                      "Linux",
                      "Vulnerability Assessment",
                      "Intrusion Detection",
                    ]}
                  />
                  <SkillGroup
                    title="Tools"
                    skills={[
                      "Nmap",
                      "Burp Suite",
                      "Wireshark",
                      "Metasploit",
                      "many more...",
                    ]}
                  />

                  <div className="space-y-2">
                    <h4 className="font-mono text-sm text-primary">
                      Programming & Databases
                    </h4>
                    <div className="flex flex-wrap gap-4 text-2xl text-muted-foreground">
                      <SiPython
                        className="hover:text-primary transition-colors cursor-pointer"
                        title="Python"
                      />
                      <SiJavascript
                        className="hover:text-primary transition-colors cursor-pointer"
                        title="JavaScript"
                      />
                      <SiReact
                        className="hover:text-primary transition-colors cursor-pointer"
                        title="React.js"
                      />
                      <SiMongodb
                        className="hover:text-primary transition-colors cursor-pointer"
                        title="MongoDB"
                      />
                      <SiRedis
                        className="hover:text-primary transition-colors cursor-pointer"
                        title="Redis"
                      />
                      <SiMysql
                        className="hover:text-primary transition-colors cursor-pointer"
                        title="MySQL"
                      />
                      <Cloud
                        className="hover:text-primary transition-colors cursor-pointer"
                        title="AWS Cloud"
                      />
                      <SiGithub
                        className="hover:text-primary transition-colors cursor-pointer"
                        title="Git/GitHub"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={childVariants} className="space-y-6">
              <Card className="bg-card/50 border-white/5 backdrop-blur-sm relative group overflow-hidden h-full">
                <div className="absolute inset-0 bg-gradient-to-bl from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardHeader>
                  <CardTitle className="font-mono text-xl">
                    Certifications (In Progress)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 border border-primary/20 rounded-lg bg-black/20 flex items-start gap-4">
                    <Award className="w-8 h-8 text-primary shrink-0" />
                    <div>
                      <h4 className="font-bold">eJPT</h4>
                      <p className="text-sm text-muted-foreground">
                        eLearnSecurity Junior Penetration Tester
                      </p>
                      <div className="mt-2 text-xs font-mono text-primary flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                        Status: Preparing
                      </div>
                    </div>
                  </div>
                  <div className="p-4 border border-primary/20 rounded-lg bg-black/20 flex items-start gap-4">
                    <Award className="w-8 h-8 text-primary shrink-0" />
                    <div>
                      <h4 className="font-bold">JNCIA-Junos</h4>
                      <p className="text-sm text-muted-foreground">
                        Juniper Networks Certified Associate
                      </p>
                      <div className="mt-2 text-xs font-mono text-primary flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                        Status: Preparing
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.section>

        {/* TryHackMe Stats Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
        >
          <Card className="bg-black/40 border-primary/30 backdrop-blur-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <SiTryhackme className="w-48 h-48" />
            </div>
            <CardHeader className="relative z-10">
              <CardTitle className="font-mono flex items-center gap-2 text-2xl">
                <SiTryhackme className="text-primary" />
                TryHackMe Profile
              </CardTitle>
              <CardDescription className="font-mono">
                Live statistics and rankings.
              </CardDescription>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatBox label="Global Rank" value="#170,000" />
                <StatBox label="Percentile" value="Top 8%" />
                <StatBox label="Rooms Completed" value="65+" />
                <StatBox label="Streaks" value="30 Days" />
              </div>
            </CardContent>
            <CardFooter className="relative z-10 pt-4">
              <Button
                variant="outline"
                className="font-mono border-primary/30 hover:bg-primary hover:text-primary-foreground transition-all"
              >
                View Public Profile <ExternalLink className="ml-2 w-4 h-4" />
              </Button>
            </CardFooter>
          </Card>
        </motion.section>

        {/* Contact Section */}
        <motion.section
          id="contact"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
          className="pb-20"
        >
          <div className="space-y-2 mb-8 text-center">
            <h3 className="text-3xl font-mono font-bold flex items-center justify-center gap-3">
              <Lock className="text-primary" />
              <span className="text-muted-foreground">03.</span> Establish
              Connection
            </h3>
            <p className="text-muted-foreground font-mono">
              Open for opportunities, CTF teams, and collaborations.
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-center items-center gap-6 mt-12">
            <ContactLink
              href="mailto:your.email@example.com"
              icon={<Mail />}
              label="your.email@example.com"
            />
            <ContactLink
              href="https://github.com/yourusername"
              icon={<SiGithub />}
              label="GitHub"
            />
            <ContactLink
              href="https://linkedin.com/in/yourusername"
              icon={<Linkedin />}
              label="LinkedIn"
            />
            <ContactLink
              href="https://tryhackme.com/p/yourusername"
              icon={<SiTryhackme />}
              label="TryHackMe"
            />
          </div>

          <div className="mt-32 text-center text-sm font-mono text-muted-foreground/50 flex flex-col items-center justify-center">
            <div className="w-px h-16 bg-gradient-to-b from-primary/50 to-transparent mb-4" />
            <p>Built with React & Framer Motion</p>
            <p>End of line.</p>
          </div>
        </motion.section>
      </main>
    </div>
  );
}

// Components

function ProjectCard({
  title,
  subtitle,
  period,
  description,
  tags,
  icon,
  index,
}: any) {
  return (
    <motion.div variants={childVariants} custom={index}>
      <Card className="h-full bg-card/50 border-white/5 backdrop-blur-sm hover:border-primary/50 transition-colors duration-300 flex flex-col group relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[50px] group-hover:bg-primary/20 transition-all duration-500 -mr-16 -mt-16" />
        <CardHeader>
          <div className="mb-4 text-primary p-3 bg-primary/10 w-fit rounded-lg ring-1 ring-primary/20 group-hover:ring-primary/50 transition-all">
            {icon}
          </div>
          <CardTitle className="font-mono text-2xl group-hover:text-primary transition-colors">
            {title}
          </CardTitle>
          <CardDescription className="text-xs font-mono text-primary/80">
            {period}
          </CardDescription>
          <h4 className="font-semibold text-sm mt-2">{subtitle}</h4>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        </CardContent>
        <CardFooter className="flex flex-wrap gap-2 pt-6">
          {tags.map((tag: string) => (
            <Badge
              key={tag}
              variant="secondary"
              className="bg-white/5 hover:bg-primary/20 text-xs font-mono border-white/10"
            >
              {tag}
            </Badge>
          ))}
        </CardFooter>
      </Card>
    </motion.div>
  );
}

function SkillGroup({ title, skills }: { title: string; skills: string[] }) {
  return (
    <div className="space-y-2">
      <h4 className="font-mono text-sm text-primary flex items-center gap-2">
        <ChevronRight className="w-4 h-4" /> {title}
      </h4>
      <div className="flex flex-wrap gap-2 pl-6">
        {skills.map((skill) => (
          <Badge
            key={skill}
            variant="outline"
            className="border-primary/20 text-muted-foreground hover:text-foreground hover:border-primary transition-colors cursor-default"
          >
            {skill}
          </Badge>
        ))}
      </div>
    </div>
  );
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-4 border border-white/10 rounded-lg bg-black/20 flex flex-col items-center justify-center text-center">
      <span className="text-2xl font-bold font-mono text-white mb-1">
        {value}
      </span>
      <span className="text-xs text-muted-foreground uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}

function ContactLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 px-6 py-3 rounded-lg border border-white/10 bg-card/50 hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 font-mono text-sm group"
      data-testid={`link-${label.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
    >
      <span className="text-muted-foreground group-hover:text-primary transition-colors">
        {icon}
      </span>
      <span className="group-hover:text-primary-foreground transition-colors">
        {label}
      </span>
    </a>
  );
}
