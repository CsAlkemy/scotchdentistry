import { Link } from 'react-router-dom'

// Compact hero used at the top of inner pages.
export default function PageHero({ eyebrow, title, subtitle, crumbs = [] }) {
  return (
    <section className="relative overflow-hidden bg-brand-900 pt-32 pb-16 text-white sm:pt-40 sm:pb-20">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, white 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
      <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-brand-600/40 blur-3xl" />
      <div className="container-x relative">
        {crumbs.length > 0 && (
          <nav className="mb-4 flex items-center gap-2 text-xs text-brand-300">
            <Link to="/" className="hover:text-white">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-2">
                <span>/</span>
                {c.to ? (
                  <Link to={c.to} className="hover:text-white">{c.label}</Link>
                ) : (
                  <span className="text-brand-100">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <p className="eyebrow text-accent-300">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-5 max-w-2xl text-lg text-brand-200">{subtitle}</p>}
      </div>

      {/* soft curve into the page body */}
      <svg
        className="absolute inset-x-0 bottom-0 h-10 w-full text-white sm:h-14"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 80V40c240 36 480 36 720 18S1200 4 1440 22v58H0Z" fill="currentColor" />
      </svg>
    </section>
  )
}
