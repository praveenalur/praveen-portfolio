import { Link } from 'react-router-dom';
import Clock from '../components/Clock';
import { Eyebrow, Pill, btnGhost, btnPrimary, card } from '../components/ui';
import { profile, projects, skills, stats } from '../data';

const Hero = () => (
  <section className="relative flex min-h-[calc(100vh-6rem)] flex-col items-center justify-center overflow-hidden px-6 text-center">
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(30,245,106,0.14),transparent_60%)]" />
    <p className="relative text-sm tracking-[0.3em] text-muted">Hi, I'm</p>
    <h1 className="relative mt-4 bg-[linear-gradient(180deg,#fff_35%,#1ef56a_100%)] bg-clip-text text-6xl font-bold leading-none tracking-[-0.04em] text-transparent sm:text-7xl lg:text-8xl">
      Praveen Alur
    </h1>
    <p className="relative mt-8 text-lg text-white/80 sm:text-2xl">
      Computer science (AI) student <span className="mx-2 text-muted">·</span> AI engineer
    </p>
    <p className="relative mt-5 max-w-2xl text-muted">
      I'm a final-year CSE (AI) student at KLE Technological University. I build real-time computer vision pipelines, reinforcement learning agents and Python backends.
    </p>
    <div className="relative mt-10 flex flex-wrap justify-center gap-3">
      <Link to="/work" className={btnPrimary}>View work →</Link>
      <a href={profile.github} target="_blank" rel="noreferrer" className={btnGhost}>GitHub ↗</a>
    </div>
    <div className="relative mt-8 flex flex-wrap justify-center gap-2">
      <Pill>
        <span aria-hidden="true" className="mr-2 inline-block h-2 w-2 rounded-full bg-accent" />
        Open to opportunities
      </Pill>
      <Pill>{profile.location}</Pill>
      <Pill>B.E CSE (AI) · 2023 to 2027</Pill>
    </div>
  </section>
);

const About = () => (
  <section className="mx-auto max-w-6xl px-6 py-24">
    <Eyebrow>About me</Eyebrow>
    <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <div className={`${card} p-8 md:col-span-2 lg:row-span-2`}>
        <div className="flex items-center gap-4">
          <span className="grid h-14 w-14 place-items-center rounded-full border border-accent/60 font-bold text-accent">PA</span>
          <div>
            <p className="text-xl font-bold">Praveen Alur</p>
            <p className="text-sm text-muted">AI engineer · {profile.location.split(',')[0]}</p>
          </div>
        </div>
        <div className="mt-6 space-y-4 leading-relaxed text-white/80">
          <p>
            I'm a final-year computer science (AI) undergraduate at KLE Technological University. I love working on Python backends with Django, PostgreSQL, HTML, CSS and JavaScript, and on machine learning and deep learning models.
          </p>
          <p>
            My go-to tools are PyTorch, MediaPipe and OpenCV for computer vision, plus reinforcement learning, RAG and NLP. During my internship at Spicer India I built a real-time step recognition system for a factory assembly line.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {['Python', 'Django', 'PyTorch', 'Computer vision', 'Reinforcement learning', 'LLMs & RAG', 'NLP'].map((t) => (
            <Pill key={t}>{t}</Pill>
          ))}
        </div>
      </div>

      <div className={`${card} p-6`}>
        <p className="text-sm text-muted">Education</p>
        <p className="mt-3 text-xl font-bold leading-snug">KLE Technological University</p>
        <p className="mt-1 text-white/80">B.E. Computer Science (AI)</p>
        <p className="mt-4 text-sm text-muted">Core coursework: operating systems, DBMS, OOP and computer networks.</p>
        <p className="mt-4 text-sm text-muted">2023 to 2027</p>
      </div>

      <div className={`${card} p-6`}>
        <p className="text-sm text-muted">Currently</p>
        <p className="mt-3 text-xl font-bold">Final-year student</p>
        <p className="mt-2 text-sm text-muted">Building real-time vision systems and RL agents. Open to AI and backend roles.</p>
      </div>

      <div className="rounded-3xl bg-accent p-6 text-ink">
        <p className="text-2xl font-bold leading-tight tracking-tight">Building AI systems from camera feed to deployed app.</p>
        <Link to="/work" className="mt-8 inline-block rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white">
          See all projects →
        </Link>
      </div>

      <div className={`${card} flex flex-col items-center justify-center p-6`}>
        <Clock />
      </div>
    </div>

    <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className={`${card} p-6`}>
          <p className="text-4xl font-bold text-accent">{s.value}</p>
          <p className="mt-2 text-sm text-muted">{s.label}</p>
        </div>
      ))}
    </div>
  </section>
);

const Selected = () => (
  <section className="mx-auto max-w-6xl px-6 py-24">
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div>
        <Eyebrow>Selected projects</Eyebrow>
        <h2 className="mt-6 text-4xl font-bold leading-none tracking-[-0.03em] sm:text-5xl">
          Three builds, from factory floors to inventory.
        </h2>
      </div>
      <Link to="/work" className="border-b border-white/40 pb-1 font-medium hover:border-accent">
        View all project details →
      </Link>
    </div>
    <div className="mt-12 grid gap-4 md:grid-cols-3">
      {projects.map((p) => (
        <a
          key={p.title}
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className={`${card} group flex flex-col p-6 transition hover:border-accent/50`}
        >
          <span className="text-sm text-accent">{p.tag}</span>
          <h3 className="mt-3 text-xl font-bold">{p.title}</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.summary}</p>
          <span className="mt-6 text-sm font-medium group-hover:text-accent">View on GitHub ↗</span>
        </a>
      ))}
    </div>
  </section>
);

const Skills = () => (
  <section className="mx-auto max-w-6xl px-6 py-24">
    <Eyebrow>Skills and stack</Eyebrow>
    <h2 className="mt-6 text-4xl font-bold leading-none tracking-[-0.03em] sm:text-5xl">What I work with.</h2>
    <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {skills.map((s) => (
        <div key={s.title} className={`${card} p-6`}>
          <h3 className="font-bold">{s.title}</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {s.items.map((i) => <Pill key={i}>{i}</Pill>)}
          </div>
        </div>
      ))}
    </div>
  </section>
);

const Cta = () => (
  <section className="mx-auto max-w-6xl px-6 pb-24">
    <div className={`${card} flex flex-wrap items-center justify-between gap-6 p-8`}>
      <p className="max-w-xl text-xl font-bold sm:text-2xl">Have an internship opening or a project to discuss?</p>
      <Link to="/contact" className={btnPrimary}>Get in touch →</Link>
    </div>
  </section>
);

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Selected />
      <Skills />
      <Cta />
    </>
  );
}
