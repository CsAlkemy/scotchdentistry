// Refined brand mark — a geometric tooth with a subtle "shine" detail.
// `tone` switches the wordmark colors for light vs. dark backgrounds.
export default function Logo({ tone = 'light', className = '' }) {
  const dark = tone === 'dark'
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 ring-1 ring-white/10">
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M16 4.4c-2.6 0-3.9 1.4-6.4 1.4-2 0-3.2-.7-4.3.5-1.6 1.7-1.3 6.2-.2 10.4.7 2.7 1.6 6.3 2.8 8.6.9 1.8 1.7 2.7 2.6 2.4 1-.3 1.3-2 1.8-4.3.4-2 .9-3.5 1.7-3.5s1.3 1.5 1.7 3.5c.5 2.3.8 4 1.8 4.3.9.3 1.7-.6 2.6-2.4 1.2-2.3 2.1-5.9 2.8-8.6 1.1-4.2 1.4-8.7-.2-10.4-1.1-1.2-2.3-.5-4.3-.5-2.5 0-3.8-1.4-6.4-1.4Z"
            fill="#fff"
          />
          <path
            d="M11 8.6c-1.3.2-2.2 1.1-2.4 2.6"
            stroke="#9fd2dd"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="leading-tight">
        <span
          className={`block font-display text-lg font-semibold tracking-tight ${
            dark ? 'text-white' : 'text-brand-900'
          }`}
        >
          Dr. Tomas Torres
        </span>
        <span
          className={`block whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.16em] ${
            dark ? 'text-brand-200' : 'text-brand-500'
          }`}
        >
          Caring &amp; Compassionate Dental Care
        </span>
      </span>
    </span>
  )
}
