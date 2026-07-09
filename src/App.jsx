import { useEffect, useMemo, useState } from 'react';
import emailjs from '@emailjs/browser';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FaArrowRight,
  FaArrowUp,
  FaBars,
  FaDownload,
  FaGithub,
  FaLinkedin,
  FaMoon,
  FaPaperPlane,
  FaSun,
  FaXmark,
} from 'react-icons/fa6';
import {
  achievements,
  certifications,
  contactLinks,
  experience,
  owner,
  projects,
  skillGroups,
  stats,
  techIcons,
  typingRoles,
} from './data/portfolio';

const navItems = ['About', 'Skills', 'Projects', 'Experience', 'Contact'];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

function useTyping(words) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex];
    const doneTyping = !deleting && text === word;
    const doneDeleting = deleting && text === '';
    const delay = doneTyping ? 1300 : deleting ? 45 : 90;

    const timer = setTimeout(() => {
      if (doneTyping) {
        setDeleting(true);
      } else if (doneDeleting) {
        setDeleting(false);
        setWordIndex((index) => (index + 1) % words.length);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [deleting, text, wordIndex, words]);

  return text;
}

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="section-shell">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="section-title">{title}</h2>
      </motion.div>
      {children}
    </section>
  );
}

function Header({ theme, setTheme }) {
  const [open, setOpen] = useState(false);

  const goTo = (item) => {
    setOpen(false);
    document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-midnight/75 backdrop-blur-2xl dark:bg-midnight/75 light:bg-white/70">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-3" aria-label="Go to top">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-electric to-violet font-bold text-white shadow-glow">
            HP
          </span>
          <span className="hidden text-left sm:block">
            <span className="block text-sm font-bold text-white light:text-slate-950">{owner.name}</span>
            <span className="block text-xs text-slate-400 light:text-slate-600">Backend Portfolio</span>
          </span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <button key={item} onClick={() => goTo(item)} className="nav-link">
              {item}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
            {theme === 'dark' ? <FaSun /> : <FaMoon />}
          </button>
          <button className="icon-button md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">
            {open ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-4 mb-4 rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur-2xl md:hidden light:bg-white/80"
          >
            {navItems.map((item) => (
              <button key={item} onClick={() => goTo(item)} className="block w-full rounded-xl px-4 py-3 text-left text-sm font-semibold text-slate-200 light:text-slate-700">
                {item}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function ParticleBackground() {
  const particles = useMemo(
    () =>
      Array.from({ length: 38 }, (_, index) => ({
        id: index,
        left: `${(index * 23) % 100}%`,
        top: `${(index * 41) % 100}%`,
        delay: `${(index % 9) * 0.35}s`,
        size: `${3 + (index % 5)}px`,
      })),
    [],
  );

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.22),transparent_36%),radial-gradient(circle_at_80%_20%,rgba(139,92,246,0.24),transparent_32%),linear-gradient(135deg,#070b18_0%,#10152a_54%,#090b13_100%)] light:bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.18),transparent_34%),radial-gradient(circle_at_80%_20%,rgba(124,58,237,0.16),transparent_30%),linear-gradient(135deg,#f8fbff_0%,#eef4ff_54%,#ffffff_100%)]" />
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="particle"
          style={{ left: particle.left, top: particle.top, animationDelay: particle.delay, width: particle.size, height: particle.size }}
        />
      ))}
    </div>
  );
}

function Hero() {
  const typed = useTyping(typingRoles);
  const IconSet = techIcons;

  return (
    <section className="relative min-h-screen overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.06fr_0.94fr]">
        <motion.div initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
          <div className="glass-chip mb-6 w-fit">Open to backend engineering roles</div>
          <h1 className="text-4xl font-extrabold leading-tight text-white light:text-slate-950 sm:text-6xl lg:text-7xl">
            {owner.name}
            <span className="block gradient-text">Backend systems with product polish.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300 light:text-slate-700">{owner.tagline}</p>
          <div className="mt-6 min-h-10 text-xl font-bold text-electric sm:text-2xl">
            <span>{typed}</span>
            <span className="ml-1 animate-pulse">|</span>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="/resume.pdf" download className="primary-button">
              <FaDownload /> Download Resume
            </a>
            <a href="#projects" className="secondary-button">
              View Projects <FaArrowRight />
            </a>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="glass-card p-5">
                <p className="text-2xl font-extrabold text-white light:text-slate-950">{stat.value}</p>
                <p className="mt-1 text-sm text-slate-400 light:text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }} className="relative">
          <div className="glass-card relative mx-auto max-w-md overflow-hidden p-6 shadow-glow">
            <div className="absolute right-5 top-5 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400" />
              <span className="h-3 w-3 rounded-full bg-amber-300" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
            </div>
            <div className="mt-8 rounded-3xl border border-white/10 bg-slate-950/70 p-5 font-mono text-sm text-slate-200 light:bg-slate-900">
              <p><span className="text-violet-300">class</span> HariharanP {'{'}</p>
              <p className="pl-4"><span className="text-electric">role</span>: "Java Backend Developer"</p>
              <p className="pl-4"><span className="text-electric">stack</span>: ["Spring Boot", "MongoDB"]</p>
              <p className="pl-4"><span className="text-electric">focus</span>: "REST APIs + AI"</p>
              <p>{'}'}</p>
            </div>
            <div className="mt-6 grid grid-cols-5 gap-3">
              {IconSet.map((Icon, index) => (
                <div key={index} className="grid aspect-square place-items-center rounded-2xl border border-white/10 bg-white/10 text-2xl text-electric light:bg-white">
                  <Icon />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section id="about" eyebrow="About Me" title="A backend developer who enjoys building reliable systems.">
      <motion.div className="glass-card mt-8 grid gap-6 p-6 lg:grid-cols-[1.3fr_0.7fr]" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
        <p className="text-base leading-8 text-slate-300 light:text-slate-700">
          I am a passionate Java Backend Developer with around one year of professional experience in developing scalable backend applications using Java and Spring Boot. I enjoy solving real-world problems, building REST APIs, working with databases, and learning modern technologies such as AI, Machine Learning, Microservices, Kafka, and Cloud. I am actively seeking opportunities where I can contribute while continuously improving my technical skills.
        </p>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5 light:bg-slate-50">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-electric">Career Objective</p>
          <p className="mt-3 text-slate-300 light:text-slate-700">
            Seeking a challenging Software Engineer position where I can contribute to backend development while expanding my expertise in Java, Spring Boot, AI, and cloud technologies.
          </p>
        </div>
      </motion.div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Practical stack for backend delivery.">
      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((group, index) => (
          <motion.div key={group.title} className="glass-card p-5" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: index * 0.04 }}>
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-electric/15 text-electric">
                <group.icon />
              </span>
              <h3 className="text-lg font-bold text-white light:text-slate-950">{group.title}</h3>
            </div>
            <div className="space-y-4">
              {group.skills.map(([skill, value]) => (
                <div key={skill}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-semibold text-slate-200 light:text-slate-800">{skill}</span>
                    <span className="text-slate-400 light:text-slate-500">{value}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10 light:bg-slate-200">
                    <motion.div className="h-full rounded-full bg-gradient-to-r from-electric to-violet" initial={{ width: 0 }} whileInView={{ width: `${value}%` }} viewport={{ once: true }} transition={{ duration: 0.9 }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Selected work with backend impact.">
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {projects.map((project) => (
          <motion.article key={project.name} className="project-card group" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} whileHover={{ y: -8 }}>
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-electric/25 to-violet/25 text-3xl text-electric">
              <project.icon />
            </div>
            <h3 className="text-xl font-bold text-white light:text-slate-950">{project.name}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300 light:text-slate-700">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="tag">{tech}</span>
              ))}
            </div>
            <ul className="mt-5 space-y-2 text-sm text-slate-300 light:text-slate-700">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-electric" /> {feature}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Timeline of hands-on backend work.">
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.85fr]">
        <div className="space-y-5">
          {experience.map((item) => (
            <motion.div key={item.role} className="glass-card relative p-6" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-electric via-violet to-transparent" />
              <div className="pl-8">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-electric">{item.duration}</p>
                <h3 className="mt-2 text-2xl font-bold text-white light:text-slate-950">{item.role}</h3>
                <ul className="mt-5 grid gap-3 text-sm text-slate-300 light:text-slate-700 sm:grid-cols-2">
                  {item.responsibilities.map((responsibility) => (
                    <li key={responsibility} className="rounded-2xl border border-white/10 bg-white/5 p-3 light:bg-white">
                      {responsibility}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div className="glass-card p-6" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <h3 className="text-xl font-bold text-white light:text-slate-950">Education</h3>
          <p className="mt-3 text-slate-300 light:text-slate-700">M.Sc Software Engineering</p>
          <h3 className="mt-8 text-xl font-bold text-white light:text-slate-950">Achievements</h3>
          <ul className="mt-4 space-y-3">
            {achievements.map((achievement) => (
              <li key={achievement} className="flex gap-3 text-sm text-slate-300 light:text-slate-700">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-violet" /> {achievement}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </Section>
  );
}

function Extras() {
  return (
    <section className="section-shell grid gap-6 lg:grid-cols-2">
      <motion.div className="glass-card p-6" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
        <p className="eyebrow">GitHub</p>
        <h2 className="mt-3 text-2xl font-bold text-white light:text-slate-950">Contribution activity</h2>
        <div className="mt-6 grid grid-cols-12 gap-2">
          {Array.from({ length: 84 }, (_, index) => (
            <span key={index} className={`aspect-square rounded ${index % 7 === 0 ? 'bg-violet' : index % 5 === 0 ? 'bg-electric' : index % 3 === 0 ? 'bg-electric/40' : 'bg-white/10 light:bg-slate-200'}`} />
          ))}
        </div>
        <a href={owner.github} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-electric">
          <FaGithub /> View GitHub profile
        </a>
      </motion.div>
      <motion.div className="glass-card p-6" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
        <p className="eyebrow">Certifications</p>
        <h2 className="mt-3 text-2xl font-bold text-white light:text-slate-950">Learning roadmap</h2>
        <div className="mt-6 space-y-3">
          {certifications.map((certification) => (
            <div key={certification} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300 light:bg-white light:text-slate-700">
              {certification}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState('');

  const sendEmail = async (event) => {
    event.preventDefault();
    setStatus('Sending...');
    try {
      await emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', event.currentTarget, 'YOUR_PUBLIC_KEY');
      setStatus('Message sent successfully.');
      event.currentTarget.reset();
    } catch {
      setStatus('EmailJS is ready. Add your service, template, and public key to enable sending.');
    }
  };

  return (
    <Section id="contact" eyebrow="Contact" title="Let us build something reliable.">
      <div className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-4">
          {contactLinks.map((link) => (
            <a key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="glass-card flex items-center gap-4 p-4 transition hover:-translate-y-1 hover:border-electric/40">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-electric/15 text-electric">
                <link.icon />
              </span>
              <span>
                <span className="block text-sm font-semibold text-white light:text-slate-950">{link.label}</span>
                <span className="block text-sm text-slate-400 light:text-slate-600">{link.value}</span>
              </span>
            </a>
          ))}
        </div>
        <form onSubmit={sendEmail} className="glass-card grid gap-4 p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <input name="from_name" required placeholder="Your name" className="field" />
            <input name="reply_to" type="email" required placeholder="Email address" className="field" />
          </div>
          <input name="subject" required placeholder="Subject" className="field" />
          <textarea name="message" required rows="6" placeholder="Message" className="field resize-none" />
          <button className="primary-button w-fit" type="submit">
            <FaPaperPlane /> Send Message
          </button>
          {status && <p className="text-sm text-slate-300 light:text-slate-600">{status}</p>}
        </form>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-slate-400 light:text-slate-600">© {new Date().getFullYear()} {owner.name}. Built with React, Tailwind CSS, and Framer Motion.</p>
        <div className="flex gap-3">
          <a className="icon-button" href={owner.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a className="icon-button" href={owner.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div className="fixed inset-0 z-[100] grid place-items-center bg-midnight" exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
            <div className="text-center">
              <div className="mx-auto h-16 w-16 rounded-full border-4 border-electric/20 border-t-electric animate-spin" />
              <p className="mt-5 font-semibold text-white">Loading portfolio</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <ParticleBackground />
      <Header theme={theme} setTheme={setTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Extras />
        <Contact />
      </main>
      <Footer />
      <AnimatePresence>
        {showTop && (
          <motion.button
            className="fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-electric to-violet text-white shadow-glow"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            aria-label="Scroll to top"
          >
            <FaArrowUp />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
