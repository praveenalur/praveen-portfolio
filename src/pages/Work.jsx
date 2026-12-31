import ProjectCard from '../components/ProjectCard';
import { Eyebrow } from '../components/ui';
import { projects } from '../data';

export default function Work() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <Eyebrow>Work</Eyebrow>
      <h1 className="mt-6 text-5xl font-bold leading-[0.95] tracking-[-0.03em] sm:text-7xl">Projects and internship.</h1>
      <p className="mt-6 max-w-2xl text-muted">
        Industrial computer vision, reinforcement learning and backend engineering. Every project links to my GitHub.
      </p>
      <div className="mt-16 space-y-8">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
