import { Link, NavLink } from 'react-router-dom';
import { profile } from '../data';

const links = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Work' },
  { to: '/contact', label: 'Contact' },
];

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-ink font-sans text-white antialiased">
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-4 px-6 py-4 md:px-12">
        <Link to="/" className="flex items-center gap-3 font-medium">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-accent/60 text-xs font-bold text-accent">PA</span>
          <span className="hidden sm:inline">Praveen</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 rounded-full border border-line bg-panel/80 p-1.5 backdrop-blur">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm transition ${isActive ? 'bg-white/10 text-white' : 'text-muted hover:text-white'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/contact" className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-ink hover:brightness-110">
          Say hi
        </Link>
      </header>
      <main className="pt-24">{children}</main>
      <footer className="mx-auto max-w-6xl px-6 py-10 text-center text-sm text-muted">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </div>
  );
}
