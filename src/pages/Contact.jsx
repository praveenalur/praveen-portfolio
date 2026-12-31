import { useState } from 'react';
import { Link } from 'react-router-dom';
import { btnGhost, btnPrimary, card } from '../components/ui';
import { profile } from '../data';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className={`${card} relative overflow-hidden px-6 py-20 text-center md:py-28`}>
        <div className="pointer-events-none absolute inset-x-0 -top-32 mx-auto h-80 w-3/5 rounded-full bg-accent/20 blur-3xl" />
        <h1 className="relative text-5xl font-bold tracking-[-0.03em] sm:text-7xl">Get in touch.</h1>
        <p className="relative mx-auto mt-6 max-w-xl text-white/70">
          Have an internship opening, a question about a project or a bug I can reproduce?
        </p>
        <div className="relative mt-10 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${profile.email}`} className={btnPrimary}>Email me ↗</a>
          <Link to="/work" className={btnGhost}>Browse my work</Link>
          <button type="button" disabled className={btnGhost}>Resume (coming soon)</button>
        </div>
        <div className="relative mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-muted">
          <span>{profile.email}</span>
          <button type="button" onClick={copy} className="font-medium text-white underline underline-offset-4">
            {copied ? 'Copied' : 'Copy'}
          </button>
          <span aria-hidden="true" className="text-line">|</span>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="hover:text-white">{profile.phone}</a>
        </div>
        <div className="relative mt-16 flex flex-wrap justify-center gap-8 border-t border-line pt-10 text-sm font-medium text-muted">
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-accent">GitHub ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent">LinkedIn ↗</a>
        </div>
      </div>
    </section>
  );
}
