import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, Minimize2, Maximize2, Shield, CornerDownLeft, Play } from 'lucide-react';
import { cyberAudio } from '../utils/audio';

const CyberTerminal = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', content: '========================================================================' },
    { type: 'system', content: 'ANSHAL CYBERNETIC SHELL v4.2 // OFFENSIVE SECURITY DOSSIER' },
    { type: 'system', content: 'Type "help" to display operational commands or "whoami" for operator bio.' },
    { type: 'system', content: '========================================================================' },
  ]);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [isScanning, setIsScanning] = useState(false);

  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const trimmed = input.trim();
      if (!trimmed) return;

      cyberAudio.playKeypress();
      setCommandHistory((prev) => [...prev, trimmed]);
      setHistoryIdx(-1);

      // Append user command
      const newHistory = [...history, { type: 'prompt', content: `anshal@pentest-rig:~$ ${trimmed}` }];
      const cmdParts = trimmed.toLowerCase().split(' ');
      const mainCmd = cmdParts[0];

      switch (mainCmd) {
        case 'help':
        case 'ls':
          newHistory.push({
            type: 'output',
            content: `AVAILABLE COMMANDS:
  whoami         - View operative background & profile summary
  skills         - List security tools, languages, frameworks & soft skills
  projects       - Display Casper, SysTraceAI, and NeuroDesk
  certs          - View TryHackMe & Deloitte Australia certificates
  thm            - Display TryHackMe Top 2% (#43283) & Platinum League stats
  scan [ip]      - Execute simulated high-speed network reconnaissance scan
  cat flag.txt   - Examine encrypted CTF flag artifact
  clear          - Clear terminal history
  contact        - Display GitHub & secure communications channels
  exit           - Close terminal interface`
          });
          break;

        case 'whoami':
          newHistory.push({
            type: 'output',
            content: `OPERATIVE: Anshal
FOCUS: Vulnerability Assessment & Penetration Testing | Web Application Security
EXPERIENCE:
  • Performed vulnerability assessments on web applications
  • Identified XSS and SQL injection flaws in test environments
  • Solved 191 rooms on TryHackMe (Top 2%, Global Rank #43,283)
  • Secured 1st position in the Platinum League on TryHackMe
STACK: Python, Flask, React, Next.js, Express.js, Django, C++, C, PHP, SQL, AWS, MySQL`
          });
          break;

        case 'skills':
          newHistory.push({
            type: 'output',
            content: `[+] SECURITY TOOLS:
    • Wireshark, Burp Suite, Nmap, Nessus
[+] SECURITY CONCEPTS:
    • OWASP Top 10, Vulnerability Assessment, Penetration Testing, Network Security
[+] LANGUAGES:
    • C++, JavaScript, C, PHP, Python, SQL
[+] FRAMEWORKS:
    • Flask, Next.js, Express.js, Django (plus React.js)
[+] SOFT SKILLS:
    • Problem-Solving, Team Player, Project Management, Adaptability`
          });
          break;

        case 'projects':
          newHistory.push({
            type: 'output',
            content: `[01] Casper - Automated Penetration Tester (Sep 2026 - Present)
     --> AI-driven pentesting agent combining LLM reasoning with security tools for authorized targets.
     --> Tech: Python, Flask, React, AWS Bedrock, MySQL, Ollama
     --> Repo: https://github.com/Anshalll/ai_auto_pentesting
[02] SysTraceAI - Endpoint Security Intelligence & Monitoring (Sep 2026 - Present)
     --> Monitors processes, services, resource usage & network connections using trust analysis and AI.
     --> Tech: Python, Flask, React, AWS, MySQL
     --> Repo: https://github.com/Anshalll/SysTrace-AI
[03] NeuroDesk - Modern AI Learning Platform (Feb 2026 - Present)
     --> Cohort-based AI learning platform for paid programmes, live sessions, lectures, quizzes & assignments.
     --> Tech: Python, Flask, AWS, MySQL, React.js, JavaScript
     --> Repo: https://github.com/Anshalll/neurodesk`
          });
          break;

        case 'certs':
          newHistory.push({
            type: 'output',
            content: `EARNED CERTIFICATES:
  [✓] Jr. Penetration Tester | TryHackMe                 (Oct 2026)
  [✓] Pre Security Certificate | TryHackMe               (Oct 2026)
  [✓] Cyber Job Simulation, Deloitte Australia | Forage  (Jun 2026)`
          });
          break;

        case 'thm':
          newHistory.push({
            type: 'output',
            content: `TRYHACKME ACHIEVEMENTS:
  Global Rank: #43,283 (Top 2% of all users)
  Rooms Completed: 191
  League Standing: 1st Position in Platinum League
  Certificates: Jr. Penetration Tester (Oct 2026), Pre Security Certificate (Oct 2026)`
          });
          break;

        case 'scan':
          const target = cmdParts[1] || '192.168.1.1';
          setIsScanning(true);
          newHistory.push({
            type: 'scanning',
            content: `[+] Launching raw socket SYN probe on ${target}...
[*] Sweeping TCP ports 1-1024 [Threads: 16]...
[!] PORT 22/tcp   OPEN [OpenSSH 8.9p1]
[!] PORT 80/tcp   OPEN [nginx/1.18.0]
[!] PORT 443/tcp  OPEN [TLSv1.3 SSL]
[!] PORT 3306/tcp OPEN [MySQL 8.0.32]
[+] Scan concluded in 0.42s. 4 ports discovered open.`
          });
          break;

        case 'cat':
          if (cmdParts[1] === 'flag.txt') {
            cyberAudio.playSuccess();
            newHistory.push({
              type: 'success',
              content: `🚩 FLAG{4nsh4l_thm_t0p_2_p3rc3nt_191_r00ms_pl4t1num_1st_2026}
[+] Congratulations! You discovered the hidden CTF flag. Operative clearance verified.`
            });
          } else {
            newHistory.push({
              type: 'error',
              content: `cat: ${cmdParts[1] || 'filename'}: No such file or directory. Try 'cat flag.txt'`
            });
          }
          break;

        case 'sudo':
          newHistory.push({
            type: 'error',
            content: `[!] operative is not in the sudoers file. This incident will be reported to DEFCON command.`
          });
          break;

        case 'clear':
          setHistory([]);
          setInput('');
          return;

        case 'contact':
          newHistory.push({
            type: 'output',
            content: `COMMUNICATIONS CHANNELS:
  Email: anshal.secops@proton.me
  GitHub: https://github.com/Anshalll
  TryHackMe: Top 2% (#43,283) • 191 Rooms • Platinum League #1
  PGP Fingerprint: 4B8F 90C1 2D6E 7F12 8A43  EE56 1234 ABCD 5678 90EF`
          });
          break;

        case 'exit':
          onClose();
          return;

        default:
          newHistory.push({
            type: 'error',
            content: `command not found: "${trimmed}". Type "help" to view valid commands.`
          });
          break;
      }

      setHistory(newHistory);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIdx = historyIdx + 1 < commandHistory.length ? historyIdx + 1 : historyIdx;
        setHistoryIdx(nextIdx);
        setInput(commandHistory[commandHistory.length - 1 - nextIdx] || '');
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(commandHistory[commandHistory.length - 1 - nextIdx] || '');
      } else {
        setHistoryIdx(-1);
        setInput('');
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md">
      <div className="w-full max-w-4xl h-[70vh] rounded-xl bg-[#09090b] border border-[#7f1d1d] shadow-[0_0_50px_rgba(239,68,68,0.2)] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Terminal Title Bar */}
        <div className="bg-[#111114] px-4 py-2.5 border-b border-[#3f272a] flex items-center justify-between font-mono text-xs text-[#f87171]">
          <div className="flex items-center gap-2">
            <TerminalIcon className="w-4 h-4 text-[#f87171]" />
            <span className="font-bold tracking-wider">anshal@pentest-rig: ~ (bash interactive)</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] text-[#71717a]">SESSION: ENCRYPTED // TTY1</span>
            <button
              onClick={() => {
                cyberAudio.playBeep(600, 0.05);
                onClose();
              }}
              className="p-1 rounded hover:bg-red-950 text-red-400 hover:text-red-200 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Terminal Output History */}
        <div 
          onClick={() => inputRef.current?.focus()}
          className="flex-1 p-4 sm:p-6 font-mono text-xs sm:text-sm overflow-y-auto space-y-2 select-text"
        >
          {history.map((item, idx) => {
            if (item.type === 'system') {
              return <div key={idx} className="text-[#71717a]">{item.content}</div>;
            }
            if (item.type === 'prompt') {
              return <div key={idx} className="text-white font-bold">{item.content}</div>;
            }
            if (item.type === 'error') {
              return <div key={idx} className="text-red-400">{item.content}</div>;
            }
            if (item.type === 'success') {
              return <div key={idx} className="text-[#f87171] font-bold">{item.content}</div>;
            }
            return (
              <div key={idx} className="text-[#fca5a5] whitespace-pre-wrap leading-relaxed">
                {item.content}
              </div>
            );
          })}

          <div ref={bottomRef} />
        </div>

        {/* Interactive Prompt Line */}
        <div className="bg-[#111114] px-4 py-3 border-t border-[#3f272a] flex items-center gap-2 font-mono text-xs sm:text-sm">
          <span className="text-[#f87171] font-bold">anshal@pentest-rig:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleCommand}
            placeholder="Type 'help' for command manual..."
            className="flex-1 bg-transparent text-[#fca5a5] focus:outline-none font-mono placeholder:text-[#7f1d1d]"
            autoFocus
          />
          <button 
            onClick={() => handleCommand({ key: 'Enter' })}
            className="text-[#f87171] hover:text-white p-1"
          >
            <CornerDownLeft className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default CyberTerminal;
