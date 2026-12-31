import { profile } from '../data';
import { Pill, card } from './ui';

export default function ProjectCard({ project, index }) {
  const flip = index % 2 === 1;
  return (
    <article className={`${card} grid gap-8 p-6 md:grid-cols-2 md:p-10`}>
      <div className={`aspect-video overflow-hidden rounded-2xl border border-dashed border-line bg-ink ${flip ? 'md:order-2' : ''}`}>
        {project.image ? (
          <img src={project.image} alt={`${project.title} screenshot`} className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full place-items-center text-sm text-muted">Screenshot coming soon</div>
        )}
      </div>
      <div className="flex flex-col justify-center">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="text-accent">{project.tag}</span>
          {project.period && <span className="text-muted">{project.period}</span>}
        </div>
        <h3 className="mt-3 text-3xl font-bold tracking-tight">{project.title}</h3>
        {project.subtitle && <p className="mt-1 text-sm text-muted">{project.subtitle}</p>}
        <p className="mt-5 text-white/80">{project.summary}</p>
        <ul className="mt-5 space-y-2 text-sm leading-relaxed text-muted">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3">
              <span aria-hidden="true" className="text-accent">→</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((t) => <Pill key={t}>{t}</Pill>)}
        </div>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="mt-8 w-fit border-b border-white/40 pb-1 font-medium hover:border-accent hover:text-accent"
        >
          View on GitHub ↗
        </a>
      </div>
    </article>
  );
}
