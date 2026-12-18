'use client';

import { useState, useRef, useEffect } from 'react';
import { VscTerminal, VscClose } from 'react-icons/vsc';

import { THEME_KEYS } from '@/lib/themes';
import styles from '@/styles/Terminal.module.css';

interface TerminalLine {
  type: 'input' | 'output' | 'error';
  content: string;
}

const commands: Record<string, () => string[]> = {
  help: () => [
    'Available commands:',
    '  help        - Show this help message',
    '  about       - About me and background',
    '  skills      - Technical skills and stack',
    '  education   - Academic degrees and courses',
    '  experience  - Professional work experience',
    '  projects    - View featured applications',
    '  contact     - Contact channels and email',
    '  theme       - Change theme (usage: theme <name>)',
    '  themes      - List available themes',
    '  clear       - Clear terminal',
    '  date        - Show current date',
    '  whoami      - Current session user',
    '  ls          - List directory contents',
    '  pwd         - Print working directory',
    '  echo        - Echo text (usage: echo <text>)',
  ],
  about: () => [
    'About Me:',
    '  Passion Fuels Purpose!',
    '  A skilled web developer and UI/UX designer dedicated to creating beautiful,',
    '  functional, and user-centered digital experiences.',
    '  Committed to solving problems and creating intuitive, enjoyable applications.',
  ],
  skills: () => [
    'Technical Skills:',
    '  Languages:   TypeScript, JavaScript, HTML5, CSS3',
    '  Frontend:    React.js, Next.js, Redux, Tailwind CSS, Framer Motion',
    '  Backend:     Node.js, Express, REST APIs, Context API',
    '  Database:    MongoDB, Firebase / Firestore',
    '  Tools:       VS Code, Git, GitHub, Vercel, Webpack',
  ],
  education: () => [
    'Education:',
    '  1. Bachelors in Computer Science (2021-2024)',
    '     Abbottabad University of Science and Technology (AUST)',
    '',
    '  2. Diploma in Information & Technology, Computer Science (2022–2023)',
    '     Institute of Computer Languages Abbottabad',
    '',
    '  3. FSC-Pre Engineering (2019-2020)',
    '     Modern School System Boys College Abbottabad',
    '',
    '  4. SSC Matriculation (2017-2018)',
    '     The Educators Abbottabad Campus',
    '',
  ],
  experience: () => [
    'Work Experience:',
    '  • Full Stack Developer @ Inventocube (May 2025 - Present | Onsite - Karachi, Pakistan)',
    '    - Own end-to-end feature development across React.js, Next.js, Node.js, and TypeScript, covering UI delivery, API integration, debugging, and release support.',
    '  • Build reusable components and backend-connected workflows with focus on maintainability, performance, and production quality.',
    '  • Collaborate with product, design, and engineering stakeholders on shipped features, code reviews, and architecture decisions.',
    '',
    '  • Web Application Developer @ Ethisol (Jan 2024 - Apr 2025 | Remote, Pakistan)',
    '    - Delivered client-facing web products across workflow automation, publishing, and brand/e-commerce domains using modern JavaScript frameworks and backend integrations.',
    '    - Contributed to platforms serving 6,500+ users across 93 clients, with 62 API integrations, Lighthouse improvements from the 50s to the 80s and 90s, and conversion gains up to 62%.',
    '    - Improved usability, performance, and reliability through API integration, debugging, release discipline, and maintainable implementation.',
    '',
    '  • Front-End Developer @ Ethisol (Mar 2022 - Jan 2024 | Remote, Pakistan)',
    '    - Converted Figma and Adobe XD designs into responsive, production-ready interfaces using React.js, Next.js, HTML, CSS, and JavaScript.',
    '    - Built reusable UI components and improved performance, responsiveness, and cross-browser consistency across multiple client projects.',
    '',
    '  • Programming Intern @ AICP (Oct 2023 - Dec 2023 | Remote, Pakistan)',
    '    - Contributed to the development of enterprise-level applications by assisting in design, feature implementation, and system optimization.',
    '',
    '  • Web Dev Intern @ Codsoft (Sep 2023 - Oct 2023 | Remote, Pakistan)',
    '    - Successfully completed a Web Development internship at Codsoft, gaining practical experience in building responsive and user-friendly web applications.',
  ],
  projects: () => [
    'Featured Projects:',
    '  1. Hey Kiddora',
    '     - Kids Toys & Games Store',
    '',
    '  2. Studify',
    '     - A Platform for Students to Learn',
    '',
    '  3. Omer Perfumes',
    '     - Branded Perfume Products',
    '',
    '  4. Digital Experts',
    '     - Digital Marketing & Web Development Agency',
    '',
    '  5. Noren Automotive',
    '     - Automotive Parts & Services Platform',
    '',
    '  6. Uxtrinsic',
    '     - Team Management & Workflow Automation Platform',
    '',
    '  7. Potentials Dev+',
    '     - Web Development & Digital Experience Agency',
    '',
    '  8. Glamur Paints',
    '     - Paint Products & Services Platform',
    '',
    '  9. Literary Publisher',
    '     - Online Book Publishing Platform',
    '',
    '  10. United Ummah',
    '     - Islamic Community & Digital Platform',
    '',
    '  11. Replica Copy Industries',
    '     - Online Book Publishing Platform',
    '',
    'Visit the projects.js tab for live links and source code.',
  ],
  contact: () => [
    'Contact Information:',
    '  Email:    sohailasghar1120@gmail.com',
    '  GitHub:   github.com/sohailasgharworkofficial',
    '  Status:   Open for freelance projects and full-time opportunities.',
  ],
  themes: () => [
    'Available themes:',
    ...THEME_KEYS.map((theme, i) => `  ${theme}${i === 0 ? '  (default)' : ''}`),
    '',
    'Use "theme <name>" to change theme.',
  ],
  date: () => [new Date().toString()],
  whoami: () => ['developer@portfolio ~ building modern web applications'],
  ls: () => [
    'home.tsx',
    'about.html',
    'contact.css',
    'projects.js',
    'education.json',
    'github.md',
  ],
  pwd: () => ['/home/developer/portfolio'],
};

const processCommand = (input: string): TerminalLine[] => {
  const trimmed = input.trim();
  const lines: TerminalLine[] = [{ type: 'input', content: `$ ${trimmed}` }];

  if (!trimmed) {
    return lines;
  }

  const parts = trimmed.split(' ');
  const cmd = parts[0].toLowerCase();
  const args = parts.slice(1);

  if (cmd === 'clear') {
    return [];
  }

  if (cmd === 'theme' && args[0]) {
    if ((THEME_KEYS as string[]).includes(args[0])) {
      document.documentElement.setAttribute('data-theme', args[0]);
      localStorage.setItem('theme', args[0]);
      lines.push({ type: 'output', content: `Theme changed to ${args[0]}` });
    } else {
      lines.push({ type: 'error', content: `Unknown theme: ${args[0]}. Type "themes" for available options.` });
    }
    return lines;
  }

  if (cmd === 'theme') {
    lines.push({ type: 'error', content: 'Usage: theme <name>. Type "themes" for available options.' });
    return lines;
  }

  if (cmd === 'echo') {
    lines.push({ type: 'output', content: args.join(' ') });
    return lines;
  }

  if (commands[cmd]) {
    const output = commands[cmd]();
    output.forEach(line => {
      lines.push({ type: 'output', content: line });
    });
  } else {
    lines.push({ type: 'error', content: `Command not found: ${cmd}. Type "help" for available commands.` });
  }

  return lines;
};

interface TerminalProps {
  onToggle: () => void;
}

const Terminal = ({ onToggle }: TerminalProps) => {
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: 'output', content: 'Welcome to the interactive terminal!' },
    { type: 'output', content: 'Type "help" for available commands (about, education, experience, projects, contact, themes).' },
    { type: 'output', content: '' },
  ]);
  const [input, setInput] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [lines]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();

    if (trimmed === 'clear') {
      setLines([]);
    } else {
      const newLines = processCommand(input);
      setLines(prev => [...prev, ...newLines]);
    }

    if (trimmed) {
      setCommandHistory(prev => [...prev, trimmed]);
    }
    setHistoryIndex(-1);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex < commandHistory.length - 1 ? historyIndex + 1 : historyIndex;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex] || '');
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex] || '');
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  const handleTerminalClick = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className={styles.terminal}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <VscTerminal className={styles.terminalIcon} />
          <span>Terminal</span>
        </div>
        <div className={styles.headerRight}>
          <button onClick={onToggle} className={styles.headerBtn} title="Close">
            <VscClose size={14} />
          </button>
        </div>
      </div>
      <div className={styles.body} ref={terminalRef} onClick={handleTerminalClick}>
        {lines.map((line, index) => (
          <div
            key={index}
            className={`${styles.line} ${
              line.type === 'error' ? styles.error : line.type === 'input' ? styles.input : ''
            }`}
          >
            {line.content}
          </div>
        ))}
        <form onSubmit={handleSubmit} className={styles.inputLine}>
          <span className={styles.prompt}>$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className={styles.input}
            autoComplete="off"
            spellCheck={false}
          />
        </form>
      </div>
    </div>
  );
};

export default Terminal;