export const card = 'rounded-3xl border border-line bg-panel';
export const btnPrimary = 'inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-ink transition hover:brightness-110';
export const btnGhost = 'inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-medium transition hover:bg-white/5 disabled:opacity-50';

export function Eyebrow({ children }) {
  return (
    <p className="flex items-center gap-2 text-sm font-medium">
      <span aria-hidden="true" className="text-accent">✳</span>
      {children}
    </p>
  );
}

export function Pill({ children }) {
  return <span className="rounded-full border border-line bg-panel px-3 py-1.5 text-sm text-muted">{children}</span>;
}
